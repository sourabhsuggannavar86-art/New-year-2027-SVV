// Original synthesized celebration music; no external audio files needed.
(() => {
  const button = document.getElementById('sound');
  let ctx, timer, playing = false, step = 0;
  const melody = [523.25, 659.25, 783.99, 1046.5, 880, 783.99, 659.25, 783.99, 698.46, 880, 1046.5, 1174.66, 1046.5, 880, 783.99, 659.25];
  function note(freq, time, duration, volume) {
    const osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = 'sine'; osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(volume, time + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(time); osc.stop(time + duration + 0.02);
  }
  function tick() {
    if (!playing) return;
    const t = ctx.currentTime + 0.02;
    note(melody[step % melody.length], t, 0.38, 0.12);
    if (step % 4 === 0) note([261.63, 196, 220, 196][Math.floor(step / 4) % 4], t, 0.65, 0.07);
    step++;
  }
  button.addEventListener('click', async (event) => {
    event.preventDefault(); event.stopImmediatePropagation();
    if (playing) {
      playing = false; clearInterval(timer); await ctx.suspend();
      button.textContent = '♪ sound off'; return;
    }
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) throw new Error('Audio unavailable');
      if (!ctx) ctx = new Audio();
      await ctx.resume(); playing = true; step = 0;
      button.textContent = '♪ sound on'; tick(); timer = setInterval(tick, 240);
    } catch (e) { button.textContent = '♪ audio unavailable'; }
  }, true);
})();
