import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function Timer({ seconds = 10, autoStart = true, onEnd }) {
  const [timeLeft, setTimeLeft] = useState(seconds);
  const [running, setRunning] = useState(autoStart);
  const firedRef = useRef(false);

  useEffect(() => {
    if (!running) return undefined;
    const interval = window.setInterval(() => {
      setTimeLeft((current) => Math.max(current - 1, 0));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [running]);

  useEffect(() => {
    if (timeLeft === 0 && !firedRef.current) {
      firedRef.current = true;
      setRunning(false);
      onEnd?.();
    }
  }, [onEnd, timeLeft]);

  function resetTimer() {
    firedRef.current = false;
    setRunning(autoStart);
    setTimeLeft(seconds);
  }

  return (
    <div className="timer-bar">
      <div className="timer-clock">{timeLeft}s</div>
      <div className="timer-track">
        <span style={{ width: `${(timeLeft / seconds) * 100}%` }} />
      </div>
      <div className="timer-actions">
        <button className="icon-button small" type="button" onClick={() => setRunning(true)} title="Start">
          <Play size={16} />
        </button>
        <button className="icon-button small" type="button" onClick={() => setRunning(false)} title="Pause">
          <Pause size={16} />
        </button>
        <button className="icon-button small" type="button" onClick={resetTimer} title="Reset timer">
          <RotateCcw size={16} />
        </button>
      </div>
    </div>
  );
}
