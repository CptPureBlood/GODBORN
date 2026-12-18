// Synthesized lute, frame drum and metallic impact partials. No external samples.
let ac,
  master,
  musicTimer,
  beat = 0,
  muted = false,
  noiseBuffer;
try {
  muted = localStorage.getItem('seal-muted') === '1';
} catch {}
function wake() {
  if (muted || document.hidden) return;
  try {
    if (!ac) {
      ac = new AudioContext();
      master = ac.createGain();
      master.gain.value = 0.42;
      master.connect(ac.destination);
      noiseBuffer = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      let a = noiseBuffer.getChannelData(0);
      for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1;
      musicTimer = setInterval(score, 225);
    }
    if (ac.state === 'suspended') ac.resume();
  } catch {}
}
function note(hz, amp, life, delay = 0, kind = 'sine', to = 0) {
  if (!ac || muted || ac.state !== 'running') return;
  let t = ac.currentTime + delay,
    g = ac.createGain(),
    v;
  if (kind === 'noise') {
    v = ac.createBufferSource();
    v.buffer = noiseBuffer;
    let f = ac.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = hz;
    if (to) f.frequency.exponentialRampToValueAtTime(to, t + life);
    v.connect(f);
    f.connect(g);
  } else {
    v = ac.createOscillator();
    v.type = kind;
    v.frequency.value = hz;
    if (to) v.frequency.exponentialRampToValueAtTime(to, t + life);
    v.connect(g);
  }
  g.connect(master);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(amp, t + 0.009);
  g.gain.exponentialRampToValueAtTime(0.0001, t + life);
  v.start(t);
  v.stop(t + life + 0.01);
}
function lute(h, v = 0.1, t = 0) {
  note(h, v, 1.25, t, 'triangle');
  note(h * 2.007, v * 0.55, 0.59, t);
  note(h * 3, v * 0.18, 0.31, t);
  note(h, v * 0.27, 0.9, t + 0.16);
}
function score() {
  if (muted || !ac || document.hidden || ac.state !== 'running') return;
  let battle = typeof fight != 'undefined' && fight,
    i = beat++ % 64,
    b = [146.83, 130.81, 116.54, 110][i >> 4],
    k = i % 16;
  if (!(k % 8)) {
    lute(b, 0.135);
    note(b / 2, 0.15, 2.4);
    lute(b * 1.5, 0.055, 0.042);
  }
  if (battle) {
    if (hero.level >= 4 && k % 4 === 0) {
      note(b * 0.75, 0.086, 1.4);
      note(b * 1.33, 0.05, 1.2, 0.2);
    }
    if (k === 15 && hero.level >= 7) lute(b * 3, 0.06);
    if ([0, 3, 6, 8, 12, 14].includes(k)) {
      note(110, 0.25, 0.33, 0, 'sine', 43);
      note(280, 0.27, 0.17, 0, 'noise');
    }
    if (k % 4 === 2) lute(b * (k === 14 ? 2.66 : 2), 0.085);
  } else {
    let m = [2, 0, 3, 0, 2.5, 0, 0, 2.25, 0, 0, 2, 3, 0, 0, 0, 0][k];
    if (m) lute(b * m, 0.095);
  }
}
function sound(s) {
  if (s === 'hit') {
    note(147, 0.7, 0.24, 0, 'sine', 42);
    note(980, 0.55, 0.23, 0, 'noise', 160);
    note(1800, 0.075, 0.23);
  } else if (s === 'parry') {
    [771, 1230, 2077, 3180].forEach((f, i) => note(f, 0.21 / (i + 1), 0.7));
    note(4000, 0.35, 0.14, 0, 'noise');
  } else if (s === 'swing') note(240, 0.48, 0.26, 0, 'noise', 4200);
  else if (s === 'step') note(225, 0.45, 0.18, 0, 'noise');
  else if (s === 'crowd') {
    for (let i = 0; i < 5; i++) note(520 + i * 70, 0.21, 0.92, i * 0.1, 'noise', 1100);
  } else if (s === 'buy') {
    lute(622, 0.17);
    lute(932, 0.14, 0.09);
  } else if (s === 'win' || s === 'loss') {
    (s === 'win' ? [220, 330, 440, 554, 660, 880] : [294, 220, 174, 146]).forEach((f, i) =>
      lute(f, 0.23, i * 0.17),
    );
  } else if (s === 'bell') {
    [1, 2.01, 2.71, 4.16, 5.43].forEach((v, i) => note(196 * v, 0.22 / (i + 1), 3.3 - i * 0.41));
  } else if (s === 'warn') {
    note(330, 0.28, 0.32);
    note(660, 0.23, 0.35, 0.08);
  } else note(495, 0.07, 0.13, 0, 'triangle', 327);
}
window.silence = () => {
  if (ac) ac.suspend();
};
document.addEventListener('visibilitychange', () => (document.hidden ? silence() : wake()));
