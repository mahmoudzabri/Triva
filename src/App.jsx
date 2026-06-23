import { useEffect, useMemo, useState } from "react";
import { Maximize2, RotateCcw, Volume2, VolumeX } from "lucide-react";
import CategorySelection from "./components/CategorySelection.jsx";
import GameBoard from "./components/GameBoard.jsx";
import QuestionScreen from "./components/QuestionScreen.jsx";
import {
  POINT_VALUES,
  categories,
  getQuestionById,
  getSourceQuestionId
} from "./data/questions.js";
import {
  clearGameState,
  loadGameState,
  loadLastBoard,
  saveGameState,
  saveLastBoard
} from "./lib/storage.js";
import { playTone } from "./lib/sound.js";

const initialState = {
  phase: "setup",
  selectedCategoryIds: [],
  boardQuestionIds: {},
  usedQuestionIds: [],
  currentQuestionId: null,
  currentTurn: "team1",
  subtractWrong: false,
  muted: false,
  teams: [
    {
      id: "team1",
      name: "Team 1",
      score: 0,
      doubleActive: false,
      skipNext: false,
      stealReady: false,
      powerUpsUsed: { double: false, skip: false, steal: false }
    },
    {
      id: "team2",
      name: "Team 2",
      score: 0,
      doubleActive: false,
      skipNext: false,
      stealReady: false,
      powerUpsUsed: { double: false, skip: false, steal: false }
    }
  ]
};

function createTimeSeededRandom() {
  const cryptoSeed = globalThis.crypto?.getRandomValues
    ? globalThis.crypto.getRandomValues(new Uint32Array(1))[0]
    : 0;
  let seed = (Date.now() ^ Math.floor(globalThis.performance?.now?.() || 0) ^ cryptoSeed) >>> 0;

  return () => {
    seed += 0x6d2b79f5;
    let value = seed;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(items, random) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function drawCategoryQuestionIds(category, random) {
  const selectedBankKeys = new Set();

  return [...new Set(POINT_VALUES)].flatMap((points) => {
    const count = POINT_VALUES.filter((value) => value === points).length;
    const available = shuffle(
      category.questions
        .map((question, index) => ({
          question,
          sourceId: `${category.id}-${index}`,
          bankKey: question.bankKey || `${category.id}-${index}`
        }))
        .filter(({ question }) => question.points === points),
      random
    );

    const selected = [];
    for (const candidate of available) {
      if (selectedBankKeys.has(candidate.bankKey)) continue;
      selectedBankKeys.add(candidate.bankKey);
      selected.push(candidate.sourceId);
      if (selected.length === count) break;
    }
    return selected;
  });
}

function getQuestionSetSignature(questionIds) {
  return questionIds.map(getSourceQuestionId).sort().join("|");
}

function createBoardQuestionIds(categoryIds, previousBoard = {}) {
  const random = createTimeSeededRandom();

  const board = categoryIds.reduce((nextBoard, categoryId) => {
    const category = categories.find((item) => item.id === categoryId);
    if (!category) return nextBoard;

    const previousSignature = getQuestionSetSignature(previousBoard[categoryId] || []);
    let questionIds = [];

    for (let attempt = 0; attempt < 8; attempt += 1) {
      questionIds = drawCategoryQuestionIds(category, random);
      if (getQuestionSetSignature(questionIds) !== previousSignature) break;
    }

    nextBoard[categoryId] = questionIds;

    return nextBoard;
  }, {});

  console.log("[Trivia Showdown] Generated randomized board:", board);
  return board;
}

function normalizeState(state) {
  const selectedCategoryIds = state.selectedCategoryIds || [];
  const hasSavedBoard =
    state.boardQuestionIds && Object.keys(state.boardQuestionIds).length > 0;

  return {
    ...initialState,
    ...state,
    selectedCategoryIds,
    boardQuestionIds: hasSavedBoard
      ? state.boardQuestionIds
      : createBoardQuestionIds(selectedCategoryIds),
    teams: initialState.teams.map((team) => {
      const savedTeam = (state.teams || []).find((saved) => saved.id === team.id) || {};
      return {
        ...team,
        ...savedTeam,
        powerUpsUsed: {
          double: Boolean(savedTeam.powerUpsUsed?.double),
          skip: Boolean(savedTeam.powerUpsUsed?.skip),
          steal: Boolean(savedTeam.powerUpsUsed?.steal)
        }
      };
    })
  };
}

export default function App() {
  const [game, setGame] = useState(() => normalizeState(loadGameState(initialState)));

  useEffect(() => {
    saveGameState(game);
  }, [game]);

  const selectedCategories = useMemo(
    () =>
      categories
        .filter((category) => game.selectedCategoryIds.includes(category.id))
        .map((category) => ({
          ...category,
          questions: (game.boardQuestionIds[category.id] || [])
            .map((questionId) => getQuestionById(questionId))
            .filter(Boolean)
        })),
    [game.boardQuestionIds, game.selectedCategoryIds]
  );

  const currentQuestion = game.currentQuestionId ? getQuestionById(game.currentQuestionId) : null;
  const canChangeCurrentQuestion = currentQuestion ? getReplacementQuestionId(game, currentQuestion) !== null : false;

  function updateTeam(teamId, updater) {
    setGame((current) => ({
      ...current,
      teams: current.teams.map((team) => (team.id === teamId ? updater(team) : team))
    }));
  }

  function updateScore(teamId, amount) {
    updateTeam(teamId, (team) => ({ ...team, score: team.score + amount }));
  }

  function startGame(categoryIds) {
    const boardQuestionIds = createBoardQuestionIds(categoryIds, loadLastBoard());
    saveLastBoard(boardQuestionIds);

    setGame((current) => ({
      ...initialState,
      muted: current.muted,
      selectedCategoryIds: categoryIds,
      boardQuestionIds,
      phase: "board"
    }));
  }

  function selectQuestion(questionId) {
    setGame((current) => ({
      ...current,
      currentQuestionId: questionId,
      phase: "question"
    }));
  }

  function getReplacementQuestionId(state, question) {
    const category = categories.find((item) => item.id === question.categoryId);
    if (!category) return null;

    const boardQuestionIds = Object.values(state.boardQuestionIds).flat();
    const blockedSourceIds = new Set(
      [...boardQuestionIds, ...state.usedQuestionIds, state.currentQuestionId]
        .filter(Boolean)
        .map(getSourceQuestionId)
    );
    const blockedBankKeys = new Set(
      [...boardQuestionIds, ...state.usedQuestionIds, state.currentQuestionId]
        .filter(Boolean)
        .map((questionId) => getQuestionById(questionId))
        .filter(Boolean)
        .map((item) => item.bankKey || item.sourceQuestionId)
    );

    const available = category.questions
      .map((item, index) => ({
        item,
        sourceId: `${category.id}-${index}`,
        bankKey: item.bankKey || `${category.id}-${index}`
      }))
      .filter(({ item, sourceId, bankKey }) =>
        item.points === question.points &&
        !blockedSourceIds.has(sourceId) &&
        !blockedBankKeys.has(bankKey)
      );

    if (!available.length) return null;
    const random = createTimeSeededRandom();
    const replacement = shuffle(available, random)[0];
    return replacement.sourceId;
  }

  function changeCurrentQuestion() {
    setGame((current) => {
      const question = getQuestionById(current.currentQuestionId);
      if (!question) return current;

      const replacementId = getReplacementQuestionId(current, question);
      if (!replacementId) return current;

      return {
        ...current,
        currentQuestionId: replacementId,
        usedQuestionIds: current.usedQuestionIds.includes(current.currentQuestionId)
          ? current.usedQuestionIds
          : [...current.usedQuestionIds, current.currentQuestionId],
        boardQuestionIds: {
          ...current.boardQuestionIds,
          [question.categoryId]: (current.boardQuestionIds[question.categoryId] || []).map((questionId) =>
            questionId === current.currentQuestionId ? replacementId : questionId
          )
        }
      };
    });
  }

  function getNextTurn(currentTurn, teams) {
    const nextId = currentTurn === "team1" ? "team2" : "team1";
    const nextTeam = teams.find((team) => team.id === nextId);
    if (nextTeam?.skipNext) {
      return {
        nextTurn: currentTurn,
        teams: teams.map((team) => (team.id === nextId ? { ...team, skipNext: false } : team))
      };
    }
    return { nextTurn: nextId, teams };
  }

  function finishQuestion({ winnerId = null, subtractTeamId = null, stolenById = null } = {}) {
    setGame((current) => {
      const question = getQuestionById(current.currentQuestionId);
      let teams = current.teams;

      if (subtractTeamId && question) {
        teams = teams.map((team) =>
          team.id === subtractTeamId ? { ...team, score: team.score - question.points } : team
        );
      }

      const scoringTeamId = stolenById || winnerId;
      if (scoringTeamId && question) {
        teams = teams.map((team) => {
          if (team.id !== scoringTeamId) return team;
          const multiplier = team.doubleActive ? 2 : 1;
          return {
            ...team,
            score: team.score + question.points * multiplier,
            doubleActive: false,
            stealReady: stolenById ? false : team.stealReady
          };
        });
      }

      if (stolenById) {
        teams = teams.map((team) => (team.id === stolenById ? { ...team, stealReady: false } : team));
      }

      const turnUpdate = getNextTurn(current.currentTurn, teams);

      return {
        ...current,
        teams: turnUpdate.teams,
        usedQuestionIds: current.usedQuestionIds.includes(current.currentQuestionId)
          ? current.usedQuestionIds
          : [...current.usedQuestionIds, current.currentQuestionId],
        currentQuestionId: null,
        currentTurn: turnUpdate.nextTurn,
        phase: "board"
      };
    });
  }

  function markQuestionUsedAndReturn() {
    finishQuestion();
  }

  function setTeamName(teamId, name) {
    updateTeam(teamId, (team) => ({ ...team, name: name || team.name }));
  }

  function toggleDouble(teamId) {
    updateTeam(teamId, (team) => {
      if (team.powerUpsUsed.double) return team;
      return {
        ...team,
        doubleActive: true,
        powerUpsUsed: { ...team.powerUpsUsed, double: true }
      };
    });
  }

  function skipOpponent(teamId) {
    const opponentId = teamId === "team1" ? "team2" : "team1";
    const team = game.teams.find((item) => item.id === teamId);
    if (team?.powerUpsUsed.skip) return;
    updateTeam(teamId, (item) => ({
      ...item,
      powerUpsUsed: { ...item.powerUpsUsed, skip: true }
    }));
    updateTeam(opponentId, (team) => ({ ...team, skipNext: true }));
  }

  function toggleSteal(teamId) {
    updateTeam(teamId, (team) => {
      if (team.powerUpsUsed.steal) return team;
      return {
        ...team,
        stealReady: true,
        powerUpsUsed: { ...team.powerUpsUsed, steal: true }
      };
    });
  }

  function switchTurn() {
    setGame((current) => ({ ...current, currentTurn: current.currentTurn === "team1" ? "team2" : "team1" }));
  }

  function toggleMute() {
    setGame((current) => ({ ...current, muted: !current.muted }));
  }

  function toggleSubtractWrong() {
    setGame((current) => ({ ...current, subtractWrong: !current.subtractWrong }));
  }

  function resetGame() {
    if (!window.confirm("Reset the whole game? Scores, answered questions, and selected categories will be cleared.")) return;
    clearGameState();
    setGame((current) => ({ ...initialState, muted: current.muted }));
  }

  function newGame() {
    if (!window.confirm("Start a new game and return to category selection?")) return;
    clearGameState();
    setGame((current) => ({ ...initialState, muted: current.muted, phase: "setup" }));
  }

  function enterFullscreen() {
    const root = document.documentElement;
    if (!document.fullscreenElement && root.requestFullscreen) root.requestFullscreen();
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen();
  }

  const scoreboardProps = {
    teams: game.teams,
    currentTurn: game.currentTurn,
    subtractWrong: game.subtractWrong,
    onScoreChange: updateScore,
    onNameChange: setTeamName,
    onDouble: toggleDouble,
    onSkip: skipOpponent,
    onSteal: toggleSteal,
    onSwitchTurn: switchTurn,
    onToggleSubtractWrong: toggleSubtractWrong
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Live trivia board</p>
          <h1>Trivia Showdown</h1>
        </div>
        <div className="topbar-actions">
          <button className="icon-button" type="button" onClick={toggleMute} title={game.muted ? "Unmute" : "Mute"}>
            {game.muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
          <button className="icon-button" type="button" onClick={enterFullscreen} title="Fullscreen">
            <Maximize2 size={20} />
          </button>
          <button className="soft-button" type="button" onClick={newGame}>New Game</button>
          <button className="danger-button" type="button" onClick={resetGame}>
            <RotateCcw size={18} /> Reset Game
          </button>
        </div>
      </header>

      {game.phase === "setup" && <CategorySelection onStart={startGame} />}

      {game.phase === "board" && (
        <GameBoard
          categories={selectedCategories}
          usedQuestionIds={game.usedQuestionIds}
          scoreboardProps={scoreboardProps}
          onQuestionSelect={selectQuestion}
        />
      )}

      {game.phase === "question" && currentQuestion && (
        <QuestionScreen
          question={currentQuestion}
          teams={game.teams}
          muted={game.muted}
          subtractWrong={game.subtractWrong}
          scoreboardProps={scoreboardProps}
          onPlaySound={(name) => playTone(name, game.muted)}
          canChangeQuestion={canChangeCurrentQuestion}
          onChangeQuestion={changeCurrentQuestion}
          onCorrect={(teamId) => finishQuestion({ winnerId: teamId })}
          onNobody={markQuestionUsedAndReturn}
          onWrong={(teamId) => {
            if (game.subtractWrong) updateScore(teamId, -currentQuestion.points);
            playTone("wrong", game.muted);
          }}
          onStealCorrect={(teamId) => finishQuestion({ stolenById: teamId })}
        />
      )}

    </main>
  );
}
