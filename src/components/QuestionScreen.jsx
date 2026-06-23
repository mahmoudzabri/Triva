import { ArrowLeft, Eye, Image as ImageIcon, Shuffle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import HighlightedCountryMap from "./HighlightedCountryMap.jsx";
import Scoreboard from "./Scoreboard.jsx";
import Timer from "./Timer.jsx";

export default function QuestionScreen({
  question,
  teams,
  subtractWrong,
  scoreboardProps,
  onPlaySound,
  canChangeQuestion,
  onChangeQuestion,
  onCorrect,
  onNobody,
  onWrong,
  onStealCorrect
}) {
  const [answerVisible, setAnswerVisible] = useState(false);
  const [fullImageVisible, setFullImageVisible] = useState(false);
  const [wrongTeams, setWrongTeams] = useState([]);

  useEffect(() => {
    setAnswerVisible(false);
    setFullImageVisible(false);
    setWrongTeams([]);
  }, [question.id]);

  const stealTeams = useMemo(
    () =>
      teams.filter((team) => {
        const opponentId = team.id === "team1" ? "team2" : "team1";
        return team.stealReady && wrongTeams.includes(opponentId);
      }),
    [teams, wrongTeams]
  );

  function markWrong(teamId) {
    if (wrongTeams.includes(teamId)) return;
    setWrongTeams((current) => [...current, teamId]);
    onWrong(teamId);
  }

  function answerCorrect(teamId) {
    onPlaySound("correct");
    onCorrect(teamId);
  }

  function nobodyAnswered() {
    onPlaySound("wrong");
    onNobody();
  }

  return (
    <section className="game-layout">
      <div className="question-panel">
        <Timer key={question.id} seconds={10} autoStart onEnd={() => onPlaySound("timer")} />

        <div className="question-card">
          <p className="question-meta">{question.category} for {question.points}</p>
          <h2>{question.question}</h2>

          {question.type === "image" && <img className="question-image" src={question.image} alt="Question visual" />}

          {question.type === "highlighted-country" && (
            <HighlightedCountryMap countryId={question.countryId} />
          )}

          {question.type === "zoom" && (
            <div className="zoom-frame">
              <img
                className="question-image"
                src={fullImageVisible ? question.fullImage : question.zoomedImage}
                alt={fullImageVisible ? "Full reveal" : "Zoomed-in clue"}
              />
              <button className="soft-button" type="button" onClick={() => setFullImageVisible(true)}>
                <ImageIcon size={18} /> Reveal Full Image
              </button>
            </div>
          )}

          {!answerVisible ? (
            <div className="question-actions">
              <button className="primary-button" type="button" onClick={() => setAnswerVisible(true)}>
                <Eye size={20} /> Show Answer
              </button>
              <button className="soft-button" type="button" disabled={!canChangeQuestion} onClick={onChangeQuestion}>
                <Shuffle size={18} /> Change Question
              </button>
            </div>
          ) : (
            <div className="answer-panel">
              <p className="eyebrow">Answer</p>
              <strong>{question.answer}</strong>
            </div>
          )}
        </div>

        {answerVisible && (
          <div className="result-panel">
            <button className="correct-button" type="button" onClick={() => answerCorrect("team1")}>
              {teams[0].name} got it correct
            </button>
            <button className="correct-button" type="button" onClick={() => answerCorrect("team2")}>
              {teams[1].name} got it correct
            </button>
            <button className="soft-button" type="button" onClick={nobodyAnswered}>Nobody got it</button>
            <button className="soft-button" type="button" onClick={onNobody}>
              <ArrowLeft size={18} /> Back to board
            </button>
          </div>
        )}

        {answerVisible && (
          <div className="wrong-panel">
            <span>{subtractWrong ? "Wrong answer penalty" : "Mark a wrong answer for steal"}</span>
            {teams.map((team) => (
              <button
                className="danger-button"
                type="button"
                key={team.id}
                disabled={wrongTeams.includes(team.id)}
                onClick={() => markWrong(team.id)}
              >
                {team.name} wrong
              </button>
            ))}
          </div>
        )}

        {answerVisible && stealTeams.length > 0 && (
          <div className="steal-panel">
            <span>Steal Available</span>
            {stealTeams.map((team) => (
              <button className="primary-button" type="button" key={team.id} onClick={() => onStealCorrect(team.id)}>
                {team.name} stole the question
              </button>
            ))}
          </div>
        )}
      </div>

      <Scoreboard {...scoreboardProps} />
    </section>
  );
}
