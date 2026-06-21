import { CircleDot, Repeat2, ShieldQuestion, Sparkles } from "lucide-react";

export default function PowerUps({ team, onDouble, onWheel, onSkip, onSteal }) {
  return (
    <div className="power-grid">
      <button type="button" className={team.doubleActive ? "power-button active" : "power-button"} onClick={() => onDouble(team.id)} title="Double Points">
        <Sparkles size={16} /> 2x
      </button>
      <button type="button" className="power-button" onClick={() => onWheel(team.id)} title="Spin the Wheel">
        <CircleDot size={16} /> Wheel
      </button>
      <button type="button" className="power-button" onClick={() => onSkip(team.id)} title="Skip Opponent">
        <Repeat2 size={16} /> Skip
      </button>
      <button type="button" className={team.stealReady ? "power-button active" : "power-button"} onClick={() => onSteal(team.id)} title="Steal Question">
        <ShieldQuestion size={16} /> Steal
      </button>
    </div>
  );
}
