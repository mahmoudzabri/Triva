import { useEffect, useMemo, useState } from "react";
import { Maximize2, RotateCcw, Volume2, VolumeX } from "lucide-react";
import CategorySelection from "./components/CategorySelection.jsx";
import GameBoard from "./components/GameBoard.jsx";
import QuestionScreen from "./components/QuestionScreen.jsx";
import WheelSpin from "./components/WheelSpin.jsx";
import { categories, getQuestionById } from "./data/questions.js";
import { clearGameState, loadGameState, saveGameState } from "./lib/storage.js";
import { playTone } from "./lib/sound.js";

const initialState = {
  phase: "setup",
  selectedCategoryIds: [],
  usedQuestionIds: [],
  currentQuestionId: null,
  currentTurn: "team1",
  subtractWrong: false,
  muted: false,
  teams: [
    { id: "team1", name: "Team 1", score: 0, doubleActive: false, skipNext: false, stealReady: false },
    { id: "team2", name: "Team 2", score: 0, doubleActive: false, skipNext: false, stealReady: false }
  ]
};

function normalizeState(state) {
  return {
    ...initialState,
    ...state,
    teams: initialState.teams.map((team) => ({
      ...team,
      ...(state.teams || []).find((saved) => saved.id === team.id)
    }))
  };
}

export default function App() {
  const [game, setGame] = useState(() => normalizeState(loadGameState(initialState)));
  const [wheelTeamId, setWheelTeamId] = useState(null);

  useEffect(() => {
    saveGameState(game);
  }, [game]);

  const selectedCategories = useMemo(
    () => categories.filter((category) => game.selectedCategoryIds.includes(category.id)),
    [game.selectedCategoryIds]
  );

  const currentQuestion = game.currentQuestionId ? getQuestionById(game.currentQuestionId) : null;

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
    setGame((current) => ({
      ...initialState,
      muted: current.muted,
      selectedCategoryIds: categoryIds,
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
    updateTeam(teamId, (team) => ({ ...team, doubleActive: !team.doubleActive }));
  }

  function skipOpponent(teamId) {
    const opponentId = teamId === "team1" ? "team2" : "team1";
    updateTeam(opponentId, (team) => ({ ...team, skipNext: true }));
  }

  function toggleSteal(teamId) {
    updateTeam(teamId, (team) => ({ ...team, stealReady: !team.stealReady }));
  }

  function switchTurn() {
    setGame((current) => ({ ...current, currentTurn: current.currentTurn === "team1" ? "team2" : "team1" }));
  }

  function applyWheelResult(teamId, outcome) {
    const opponentId = teamId === "team1" ? "team2" : "team1";

    setGame((current) => {
      let teams = current.teams.map((team) => ({ ...team }));
      const team = teams.find((item) => item.id === teamId);
      const opponent = teams.find((item) => item.id === opponentId);

      if (outcome.type === "gain") team.score += outcome.points;
      if (outcome.type === "lose") team.score -= outcome.points;
      if (outcome.type === "steal") {
        const stealAmount = Math.min(outcome.points, Math.max(opponent.score, 0));
        opponent.score -= stealAmount;
        team.score += stealAmount;
      }
      if (outcome.type === "skip") opponent.skipNext = true;

      return { ...current, teams };
    });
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
    onWheel: setWheelTeamId,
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
          onCorrect={(teamId) => finishQuestion({ winnerId: teamId })}
          onNobody={markQuestionUsedAndReturn}
          onWrong={(teamId) => {
            if (game.subtractWrong) updateScore(teamId, -currentQuestion.points);
            playTone("wrong", game.muted);
          }}
          onStealCorrect={(teamId) => finishQuestion({ stolenById: teamId })}
        />
      )}

      {wheelTeamId && (
        <WheelSpin
          team={game.teams.find((team) => team.id === wheelTeamId)}
          muted={game.muted}
          onPlaySound={(name) => playTone(name, game.muted)}
          onApply={(outcome) => applyWheelResult(wheelTeamId, outcome)}
          onClose={() => setWheelTeamId(null)}
        />
      )}
    </main>
  );
}
