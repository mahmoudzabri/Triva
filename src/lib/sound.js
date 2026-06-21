let audioContext;

function getAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioContext;
}

export function playTone(name, muted) {
  if (muted) return;

  const presets = {
    correct: [660, 880, 1040],
    wrong: [260, 180],
    wheel: [330, 440, 550, 660],
    timer: [880, 660, 440]
  };
  const notes = presets[name] || presets.correct;
  const ctx = getAudioContext();

  notes.forEach((frequency, index) => {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = name === "wrong" ? "sawtooth" : "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime + index * 0.1);
    gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + index * 0.1 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + index * 0.1 + 0.14);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(ctx.currentTime + index * 0.1);
    oscillator.stop(ctx.currentTime + index * 0.1 + 0.16);
  });
}
