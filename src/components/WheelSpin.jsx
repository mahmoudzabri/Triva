import { X } from "lucide-react";
import { useMemo, useState } from "react";

const outcomes = [
  { label: "Gain 100 points", type: "gain", points: 100 },
  { label: "Gain 300 points", type: "gain", points: 300 },
  { label: "Gain 500 points", type: "gain", points: 500 },
  { label: "Steal 200 points", type: "steal", points: 200 },
  { label: "Skip opponent's next turn", type: "skip" },
  { label: "Lose 300 points", type: "lose", points: 300 }
];

export default function WheelSpin({ team, onApply, onPlaySound, onClose }) {
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [rotation, setRotation] = useState(0);

  const wheelStyle = useMemo(
    () => ({
      transform: `rotate(${rotation}deg)`,
      background: "conic-gradient(#ffd24a 0 60deg, #72e2ef 60deg 120deg, #0f9ec9 120deg 180deg, #fdf7ff 180deg 240deg, #8bf0c7 240deg 300deg, #ff8d8d 300deg 360deg)"
    }),
    [rotation]
  );

  function spin() {
    if (spinning) return;
    setSpinning(true);
    setResult(null);
    onPlaySound("wheel");
    const index = Math.floor(Math.random() * outcomes.length);
    const nextRotation = rotation + 1440 + index * 60 + 30;
    setRotation(nextRotation);

    window.setTimeout(() => {
      const outcome = outcomes[index];
      setResult(outcome);
      setSpinning(false);
      onApply(outcome);
    }, 1800);
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="wheel-modal">
        <button className="icon-button close-button" type="button" onClick={onClose} title="Close">
          <X size={20} />
        </button>
        <p className="eyebrow">Wheel spin</p>
        <h2>{team.name}</h2>

        <div className="wheel-wrap">
          <div className="wheel-pointer" />
          <div className="wheel" style={wheelStyle}>
            {outcomes.map((outcome, index) => (
              <span key={outcome.label} style={{ transform: `rotate(${index * 60 + 30}deg)` }}>
                {index + 1}
              </span>
            ))}
          </div>
        </div>

        <div className="wheel-outcomes">
          {outcomes.map((outcome, index) => (
            <span key={outcome.label}>{index + 1}. {outcome.label}</span>
          ))}
        </div>

        {result && <strong className="wheel-result">{result.label}</strong>}

        <button className="primary-button" type="button" disabled={spinning} onClick={spin}>
          {spinning ? "Spinning..." : "Spin"}
        </button>
      </div>
    </div>
  );
}
