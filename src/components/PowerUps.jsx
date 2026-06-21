import { Repeat2, ShieldQuestion, Sparkles } from "lucide-react";

export default function PowerUps({ team, onDouble, onSkip, onSteal }) {
  const used = team.powerUpsUsed || {};

  return (
    <div className="power-grid">
      <button
        type="button"
        className={team.doubleActive ? "power-button active" : "power-button"}
        disabled={used.double}
        onClick={() => onDouble(team.id)}
        title="Double Points"
      >
        <Sparkles size={16} /> {used.double && !team.doubleActive ? "Used" : "2x"}
      </button>
      <button type="button" className="power-button" disabled={used.skip} onClick={() => onSkip(team.id)} title="Skip Opponent">
        <Repeat2 size={16} /> {used.skip ? "Used" : "Skip"}
      </button>
      <button
        type="button"
        className={team.stealReady ? "power-button active" : "power-button"}
        disabled={used.steal}
        onClick={() => onSteal(team.id)}
        title="Steal Question"
      >
        <ShieldQuestion size={16} /> {used.steal && !team.stealReady ? "Used" : "Steal"}
      </button>
    </div>
  );
}
