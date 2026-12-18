function bar(x, y, v, m, col, t, reverse = false, w = 340, h = 27) {
  start(x, y);
  let p = new Path2D();
  p.moveTo(0, 0);
  p.lineTo(10, -h / 2);
  p.lineTo(w - 10, -h / 2);
  p.lineTo(w, 0);
  p.lineTo(w - 10, h / 2);
  p.lineTo(10, h / 2);
  p.closePath();
  draw(p, t ? '#61472d' : '#9e78563d', ink, 1.3);
  c.save();
  c.clip(p);
  let fill = w * clamp(v / m, 0, 1);
  c.fillStyle = col;
  c.fillRect(reverse ? w - fill : 0, -h / 2, fill, h);
  c.restore();
  if (t) {
    c.shadowBlur = 3;
    c.shadowColor = '#291406';
    label(t, w / 2, y - y + 1, 22, '#fff1cf');
    c.shadowBlur = 0;
  }
  end();
}
function hud() {
  let f = fight;
  for (let u of [f.p, f.e]) {
    let left = !u.foe,
      x = left ? 84 : 1117,
      b = left ? 186 : 680;
    wreath(x, 68, 58);
    start(x, 70, 0, left ? 1.08 : -1.08, 1.08);
    face(u);
    end();
    label(left ? 'LEON' : chapters[hero.level][1].toUpperCase(), b + 170, 24, 19, ink);
    bar(b, 57, u.hp, u.maxhp, wine, u.hp + '/' + u.maxhp, !left);
    icon('heart', b - 19, 57, 23, wine);
    bar(b, 91, u.sp, u.maxsp, olive, u.sp + '/' + u.maxsp, !left);
    icon('bolt', b - 19, 91, 23, olive);
    bar(b + 58, 119, u.bal, u.stability, '#85633b', null, !left, 224, 7);
  }
  label(f.ap + ' AP', 599, 50, 29);
  line(550, 77, 648, 77, ink);
  label(f.ap >= 3 ? 'Parry · 3' : 'No parry', 599, 96, 18, f.ap >= 3 ? olive : wine);
}
function sector(a, b, r, R, f, col = ink) {
  let p = new Path2D();
  p.arc(0, 0, R, a, b);
  p.arc(0, 0, r, b, a, true);
  p.closePath();
  draw(p, f, col, 1.6);
}
const centers = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];
function wheel() {
  let f = fight;
  start(171, 466);
  oval(0, 0, 101, 230 / 2 - 14, paper);
  for (let i = 0; i < 4; i++) {
    let t = centers[i],
      on = f.sub === i;
    sector(t - tau / 8, t + tau / 8, 24, 96, on ? wine : paper);
    icon(
      ['attack', 'boot', 'shield', 'bolt'][i],
      Math.cos(t) * 60,
      Math.sin(t) * 60,
      41,
      on ? paper : ink,
    );
  }
  icon('cross', 0, 0, 23);
  let g = f.sub;
  if (g >= 0) {
    let arr = options()[g],
      startA = centers[g] - tau / 4;
    for (let i = 0; i < arr.length; i++) {
      let [n, k, a, s] = arr[i],
        span = Math.PI / arr.length,
        ang = startA + span * i,
        mid = ang + span / 2;
      let ok = pay(a, s, false);
      sector(ang + 0.009, ang + span - 0.009, 106, 161, ok ? '#ffebc6' : '#e0c294');
      let dx = Math.cos(mid) * 132,
        dy = Math.sin(mid) * 132;
      icon(k, dx, dy - 10, 29, ok ? ink : '#9c7654');
      label(a + ' AP', dx, dy + 13, 15, wine);
    }
  }
  end();
  label(g < 0 ? 'Choose an action' : ['Attack', 'Move', 'Guard', 'Tactics'][g], 171, 276, 23, wine);
  if (g >= 0)
    label(
      options()
        [g].map((o) => o[0])
        .join(' · '),
      27,
      667,
      18,
      ink,
      'left',
    );
}
function selectWheel(dx, dy) {
  let f = fight,
    r = Math.hypot(dx, dy),
    theta = Math.atan2(dy, dx);
  if (r < 26 || r > 170) return closeMenu();
  if (r < 104) {
    f.sub = (Math.round(theta / (Math.PI / 2)) + 5) % 4;
    sound();
    return;
  }
  if (f.sub < 0) return;
  let diff =
    Math.atan2(Math.sin(theta - centers[f.sub]), Math.cos(theta - centers[f.sub])) + Math.PI / 2;
  if (diff < 0 || diff >= Math.PI) return;
  menuAction(f.sub, Math.floor((diff / Math.PI) * options()[f.sub].length));
}
const partXY = [
  [0, -117],
  [0, -62],
  [0, -16],
  [-34, -82],
  [34, -82],
  [-61, -72],
  [61, -72],
  [-96, -57],
  [96, -57],
  [-124, -48],
  [124, -48],
  [-31, 33],
  [31, 33],
  [-50, 91],
  [50, 91],
  [-65, 132],
  [65, 132],
];
function targetView() {
  let f = fight,
    e = f.e,
    z = f.part,
    g = e.guard,
    A = e.arm;
  let origin = 440,
    cy = 415,
    k = 1.89;
  c.fillStyle = '#fce9c392';
  c.fillRect(0, 130, 1280, 600);
  oval(origin, cy, 278, 278, null, '#76482c88', 1.2);
  c.strokeStyle = '#76482c90';
  c.strokeRect(origin - 238, cy - 233, 476, 482);
  start(origin, cy, 0, k);
  let S = e.skin;
  for (let j = 0; j < 2; j++) {
    let d = j ? 1 : -1;
    limb([d * 16, -6], [d * 40, 62], 18, 10, S, A[11 + j]);
    limb([d * 40, 62], [d * 59, 126], 13, 7, S, A[13 + j]);
    start(d * 59, 126, 0, d, 1);
    path('M-8 -4L8 -3L23 6L23 11H-10Z', A[15 + j] || S);
    line(-9, 10, 22, 10, ink, 3);
    line(4, -2, 12, 10, ink, 3);
    end();
    limb([d * 28, -83], [d * 79, -66], 13, 8, S, A[5 + j]);
    limb([d * 79, -66], [d * 115, -52], 10, 6, S, A[7 + j] || '#8e5533');
    oval(d * 32, -82, 14, 13, A[3 + j] || S);
    start(d * 124, -48, 0, d, 1);
    path(
      'M-10 -5L1 -7L5 -11Q8 -13 8 -10L6 -6L17 -5Q21 -3 17 -1Q22 1 17 3L13 5L10 7L1 7L-9 4Z',
      A[9 + j] || S,
      ink,
      1.1,
    );
    path('M8 -2L17 -1M7 0L17 2M6 3L13 5', null, ink, 0.75);
    end();
  }
  path('M-12 -110L-13 -95L-34 -88L-23 -49L-23 -8H23L23 -49L34 -88L13 -95L12 -110Z', A[1] || S);
  path('M-23 -65Q-8 -61 0 -65Q8 -61 23 -65M0 -63V-22M-9 -44H9M-8 -34H8', null, '#815438', 0.8);
  path('M-29 -16L-43 17Q0 24 43 17L29 -16Z', e.cloth);
  path('M-30 -16H30V-7H-30Z', A[2] || '#653b24');
  oval(0, -11, 5, 5, gold);
  path('M-35 16L-24 -5M-12 18L-9 -6M12 18L9 -6M35 16L24 -5', null, ink, 1);
  path('M-23 -90L18 -16L26 -16L-13 -91Z', '#865333');
  start(0, -116, 0, 0.9);
  face(e, true);
  end();
  for (let i = 0; i < 17; i++) {
    let [x, y] = partXY[i],
      protectedArea = zone(i) === g;
    if (e.wounds[i]) oval(x, y, 13, 15, 'rgba(156,35,22,' + (0.32 + e.wounds[i] * 0.095) + ')', null);
    if (protectedArea && [0, 1, 11, 12].includes(i)) {
      oval(x, y, 14, 14, '#465432bb', null);
      icon('shield', x, y, 18, paper);
    }
  }
  let [x, y] = partXY[z];
  oval(x, y, 14, 14, '#ad3a3377', wine, 1.8);
  oval(x, y, 4, 4, paper, wine, 1);
  end();
  let blocked = zone(z) === g;
  line(origin + x * k, cy + y * k, 750, 282, wine, 1.5);
  label('SELECT A TARGET', 771, 190, 19, wine, 'left');
  label(slots[z], 770, 246, 46, ink, 'left');
  line(766, 282, 1170, 282);
  label(
    blocked
      ? 'Guarded · 64% reduction'
      : e.wounds[z]
        ? 'Wounded · +' + 18 * e.wounds[z] + '% damage'
        : 'Open target',
    770,
    322,
    25,
    blocked ? olive : wine,
    'left',
  );
  label(
    'Armour · ' +
      (e.res[z]?.[f.p.weapon.type] || 0) +
      '%    /    ' +
      (g < 0 ? 'Unguarded' : bands[g] + ' guard'),
    770,
    367,
    21,
    ink,
    'left',
    'normal',
  );
  label(
    f.target[0] + '   ·   ' + f.target[2] + ' AP   ·   ' + costSp(f.target[3]) + ' STA',
    770,
    413,
    22,
    ink,
    'left',
  );
  label('Tap a body part, then strike.', 770, 453, 21, ink, 'left', 'italic');
  label(f.ap - f.target[2] + ' AP left after strike', 770, 492, 20, olive, 'left');
  start(964, 663, -2.35, 2.22);
  weapon(f.index === 3 ? 10 : f.p.weapon.k);
  path('M-68 -19H-8Q7 -15 8 3L-2 22H-68Z', f.p.skin);
  path('M-32 -20H-20V22H-32Z', gold);
  end();
}
function reactionView(now) {
  let q = fight.qte,
    r = clamp((now - q.t) / q.d, 0, 1);
  c.fillStyle = '#29140426';
  c.fillRect(0, 0, 1280, 720);
  start(640, 437);
  oval(0, 0, 112, 112, paper, ink, 2);
  sector(0, tau, 88, 107, wine);
  sector(q.low * tau - Math.PI / 2, q.high * tau - Math.PI / 2, 87, 108, '#e9b43e');
  start(0, 0, r * tau);
  path('M0 -83L-12 -119H12Z', paper, ink, 2);
  end();
  icon('sword', 0, -34, 46);
  label('PARRY', 0, 10, 25);
  label('3 AP', 0, 41, 21, wine);
  end();
  label('Tap when the pointer reaches gold', 640, 600, 23);
}
function pose(u, t) {
  let a = u.anim,
    s = clamp(a ? (t - a.start) / a.d : 1, 0, 1),
    n = Math.sin(s * Math.PI);
  let x = a?.x != null ? a.old + (a.x - a.old) * s : u.x;
  let val = (k) => (a?.k === k ? n : 0);
  return {
    x,
    swing: val('swing'),
    kick: val('kick'),
    hit: val('hit'),
    walk: a?.k === 'run' ? 1 : 0,
    drop: u.fell ? clamp((t - u.fell) / 410, 0, 1) * (u.hp ? 0.58 : 1) : 0,
    block: u.guard >= 0 ? 0.4 : 0,
    jump: val('jump'),
  };
}
function scene(t) {
  let f = fight,
    p = f.p,
    e = f.e;
  bg([4, 5, 10].includes(hero.level) ? gates : hero.level > 5 ? sky : arena);
  let P = pose(p, t),
    E = pose(e, t),
    delta = Math.abs(P.x - E.x),
    d = P.x < E.x ? 1 : -1;
  let zoom = f.target ? clamp((t - f.zoom) / 280, 0, 1) : 0;
  if (zoom >= 1) {
    targetView();
    hud();
    return;
  }
  let span = 1154,
    unitPx = Math.min(100, (span - 270) / (delta + 1.3)),
    mid = 640;
  f.view += ((f.menu >= 0 ? 1 : 0) - f.view) * 0.25;
  mid += f.view * 139;
  let half = ((delta * unitPx + 198) / 2) * (1 - 0.14 * f.view),
    px = mid - d * half,
    ex = mid + d * half;
  let sc = clamp(unitPx / 88, 0.65, 1.14) * (1 - 0.11 * f.view);
  e.close = p.close = delta < 2.4;
  Object.assign(f, { px, ex, sc, unitPx, dir: d, movesPerPx: delta / (half * 2) });
  if (zoom) {
    start(ex, 410, 0, 1 + zoom * 1.2);
    c.translate(-ex, -410);
  }
  line(26, 586, 1254, 586, ink, 1);
  function wx(x) {
    return px + (x - P.x) * unitPx + clamp((x - P.x) * d, 0, 1) * d * 198;
  }
  if (f.move != null) {
    for (let z of [0, 20]) {
      let ax = wx(z);
      if (ax > 0 && ax < 1280) {
        line(ax, 558, ax, 592, wine, 2);
        label('Edge', ax, 536, 16, wine);
      }
    }
  }
  for (let x of f.light) oval(wx(x), 586, unitPx, 11, '#a9443133', wine, 2);
  for (let o of f.drops) {
    start(wx(o.x), 580, 0, 0.7);
    weapon(o.w.k);
    end();
  }
  body(e, ex, 586, sc, -d, t / 1000, E);
  body(p, px, 586, sc * (hero.body === 1 ? 1.06 : 1), d, t / 1000, P);
  if (f.missile) {
    let m = f.missile,
      v = clamp((t - m.start) / m.d, 0, 1),
      a = m.from.foe ? ex : px,
      b = m.from.foe ? px : ex;
    start(
      a + (b - a) * v,
      395 - 43 * Math.sin(Math.PI * v),
      m.spin ? v * tau : 0,
      (a < b ? 1 : -1) * 0.8,
      0.8,
    );
    weapon(m.k);
    end();
  }
  if (f.quake) {
    let progress = clamp((t - f.quake) / 600, 0, 1);
    for (let i = 0; i < 4; i++) {
      let x = ex + (px - ex) * progress + i * 28 * d;
      line(x - 12, 582, x, 559 + i * 6, wine, 3);
      line(x, 559 + i * 6, x + 13, 582, wine, 2);
    }
  }
  if (f.bolt) {
    for (let x of f.light) {
      start(wx(x), 583);
      path('M0 0L-24 -164L16 -149L-16 -330L33 -322L0 -439', null, '#93641a', 5);
      end();
    }
  }
  if (zoom) {
    end();
    c.fillStyle = 'rgba(255,235,197,' + zoom + ')';
    c.fillRect(0, 0, 1280, 720);
  }
  hud();
  if (!f.busy && f.menu < 0 && f.move == null) {
    label('Turn ' + f.round + '   ·   ' + p.weapon.name, 640, 163, 21);
    if ([4, 5].includes(hero.level) && f.round % 2 === 1)
      label('Ground wave approaching', 975, 174, 19, wine);

    if (has(3)) label('Incoming · ' + bands[f.plan], 640, 193, 18, wine);
  }
  if (f.menu >= 0) wheel();
  if (!f.busy && f.menu < 0 && f.move == null) {
    for (let u of [p, e]) {
      let x = u === p ? px : ex;
      let name =
        u === p
          ? p.guard < 0
            ? ''
            : bands[p.guard] + ' guard'
          : e.down
            ? 'Fallen'
            : e.guard < 0
              ? ''
              : bands[e.guard] + ' guard';
      if (name) {
        label(name, x, 616, 18, olive);
        icon('shield', x - 74, 616, 19, olive);
      }
    }
  }
  if (f.menu < 0 && !f.target) {
    for (let [i, r] of p.ids
      .filter((x) => x != null)
      .slice(0, 5)
      .entries()) {
      oval(279 + i * 43, 156, 17, 17, paper, olive);
      icon(db['r' + r].slot === 'Tattoo' ? 'star' : 'ring', 279 + i * 43, 156, 22, olive);
    }
  }
  if (f.preview) {
    let [to, ap, sp] = f.preview,
      x = clamp(f.px + (to - f.p.x) * ((to - f.p.x) * d < 0 ? f.unitPx : 1 / f.movesPerPx), 105, 1175);
    line(x, 578, x, 540, olive, 2);
    oval(x, 585, 13, 4, olive);
    c.fillStyle = paper;
    c.fillRect(x - 103, 504, 206, 40);
    c.strokeStyle = ink;
    c.strokeRect(x - 103, 504, 206, 40);
    label(ap + ' AP  ·  ' + costSp(sp) + ' STA', x, 525, 20, ink);
  }
  if (f.move != null) {
    c.setLineDash([4, 7]);
    line(25, 609, 1255, 609, olive, 2);
    c.setLineDash([]);
  }
  if (f.menu < 0 && !f.target && !f.qte) {
    label(
      f.preview ? 'Tap again to adjust, or confirm your move.' : f.log,
      614,
      653,
      f.log.length > 57 ? 18 : 22,
      ink,
      'center',
      'italic',
    );
    label(
      'Balance ' +
        p.bal +
        '/' +
        p.stability +
        '   ·   ' +
        (legal(p, p.weapon, dist()) ? 'In reach' : dist() < p.weapon.min ? 'Too close' : 'Out of reach'),
      620,
      689,
      18,
      olive,
    );
  }
  f.fx = f.fx.filter((o) => t - o.t < 880);
  for (let o of f.fx) {
    let a = clamp((t - o.t) / 880, 0, 1);
    c.globalAlpha = 1 - a * a;
    label(o.s, o.u === p ? px : ex, 543 - sc * 278 - a * 48, 28, o.col);
    c.globalAlpha = 1;
  }
  if (f.qte) reactionView(t);
}
canvas.onpointerdown = (ev) => {
  wake();
  let f = fight;
  if (!f || paused) return;
  let b = canvas.getBoundingClientRect(),
    x = (1280 * (ev.clientX - b.left)) / b.width,
    y = (720 * (ev.clientY - b.top)) / b.height;
  if (f.qte) return parry();
  if (f.busy) return;
  if (f.target) {
    let nearest = Infinity;
    partXY.forEach(([a, b], i) => {
      let d = Math.hypot(x - 440 - a * 1.89, y - 415 - b * 1.89);
      if (d < nearest && d < 84) {
        nearest = d;
        f.part = i;
      }
    });
    sound();
    return;
  }
  if (f.menu >= 0) return selectWheel(x - 171, y - 466);
  if (f.move != null && y > 165) {
    let dx = x - f.px,
      step = dx * f.movesPerPx;
    if (dx * f.dir < 0) step = dx / f.unitPx;
    f.preview = moveQuote(f.p.x + step);
    battleUI();
    return;
  }
  if (Math.abs(x - f.px) < 140 * f.sc && y > 190 && y < 629) {
    f.menu = 0;
    f.sub = -1;
    sound();
    return;
  }
  toast('Tap your fighter to choose an action.');
};
let prev = 0,
  lastbg = '';
function frame(t) {
  requestAnimationFrame(frame);
  if (document.hidden || t - prev < 15) return;
  prev = t;
  c.lineCap = c.lineJoin = 'round';
  if (fight) {
    lastbg = '';
    if (!paused) scene(t);
  } else if (lastbg !== screenName && city.naturalWidth) {
    bg(city);
    lastbg = screenName;
  }
}
title();
requestAnimationFrame(frame);
