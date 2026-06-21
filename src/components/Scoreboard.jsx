import { Minus, Plus, Shuffle } from "lucide-react";
import PowerUps from "./PowerUps.jsx";

export default function Scoreboard({
  teams,
  currentTurn,
  subtractWrong,
  onScoreChange,
  onNameChange,
  onDouble,
  onWheel,
  onSkip,
  onSteal,
  onSwitchTurn,
  onToggleSubtractWrong
}) {
  return (
    <aside className="scoreboard">
      <div className="turn-panel">
        <p className="eyebrow">Current turn</p>
        <strong>{teams.find((team) => team.id === currentTurn)?.name}</strong>
        <button className="soft-button small" type="button" onClick={onSwitchTurn}>
          <Shuffle size={15} /> Switch
        </button>
      </div>

      <label className="toggle-row">
        <input type="checkbox" checked={subtractWrong} onChange={onToggleSubtractWrong} />
        <span>Subtract points for wrong answers</span>
      </label>

      {teams.map((team) => (
        <section className={`team-card ${team.id === currentTurn ? "on-turn" : ""}`} key={team.id}>
          <input
            className="team-name-input"
            value={team.name}
            aria-label={`${team.name} name`}
            onChange={(event) => onNameChange(team.id, event.target.value)}
          />

          <div className="score-row">
            <button className="icon-button small" type="button" onClick={() => onScoreChange(team.id, -100)} title="Subtract 100">
              <Minus size={16} />
            </button>
            <strong>{team.score}</strong>
            <button className="icon-button small" type="button" onClick={() => onScoreChange(team.id, 100)} title="Add 100">
              <Plus size={16} />
            </button>
          </div>

          <div className="badge-row">
            {team.doubleActive && <span className="status-badge">2x active</span>}
            {team.skipNext && <span className="status-badge warning">{team.name} skips next turn</span>}
            {team.stealReady && <span className="status-badge">Steal ready</span>}
          </div>

          <PowerUps team={team} onDouble={onDouble} onWheel={onWheel} onSkip={onSkip} onSteal={onSteal} />
        </section>
      ))}
    </aside>
  );
}
