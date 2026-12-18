const has = (r) => fight.p.ids.includes(r),
  dist = () => Math.abs(fight.p.x - fight.e.x);
const reward = () => 155 + hero.level * 36,
  enemyHP = (l) => 178 + l * 41 + l * l * 5 + (l > 10 ? 250 : 0);
const wait = (n) => new Promise((r) => setTimeout(r, n));
const gearColors = [
  '#92633f',
  '#b08146',
  '#887e69',
  '#a99e86',
  '#57474a',
  '#c99245',
  '#80695f',
  '#d2b575',
];
const bands = ['High', 'Middle', 'Low'];
function unit(foe) {
  let h = hero,
    l = h.level,
    j = chapters[l][3],
    s = stats(h),
    a = {},
    res = {};
  let obj = h.bag[h.eq.Weapon],
    wp = foe ? db['w' + j + '-' + Math.floor(l / 2)] : gear(obj);
  if (foe) {
    for (let i of [
      13,
      14,
      ...(l >= 2 ? [1, 3, 4, 5, 6] : []),
      ...(l >= 3 ? [0, 11, 12] : []),
      ...(l >= 7 ? [7, 8, 15, 16] : []),
    ]) {
      a[i] = gearColors[(l + 1) % 8];
      res[i] = [18 + l, 14 + l, 11 + l];
    }
    if (l === 4 || l === 11) delete a[0];
  } else
    for (let o of equipped(h)) {
      let g = gear(o);
      if (g.n != null) {
        a[g.n] = gearColors[g.t];
        res[g.n] = g.res.map((v) => v * (1 + o.up * 0.1) * (0.4 + o.d * 0.006));
      }
    }
  let hp = foe ? enemyHP(l) : s.hp + (h.bless ? 50 : 0),
    sp = foe ? 92 + l * 6 : s.sp;
  return {
    ...s,
    hp,
    sp,
    maxhp: hp,
    maxsp: sp,
    foe,
    boss: foe ? l : -1,
    x: foe ? 13 : 7,
    bal: foe ? 100 + l * 3 : s.stability,
    stability: foe ? 100 + l * 3 : s.stability,
    arm: a,
    res,
    weapon: wp,
    home: wp,
    guard: foe ? 1 : -1,
    wounds: Array(17).fill(0),
    skin: foe ? ['#d6985c', '#b96d41', '#c98a59', '#ebb373', '#995f3b'][l % 5] : '#e7a268',
    hair: foe && l >= 9 ? '#e5d4b3' : '#49301c',
    cloth: foe ? [olive, '#4b6663', '#7d502f', '#52405b'][l % 4] : '#a03e29',
    tat: !foe && (s.ids.some((k) => db['r' + k]?.slot === 'Tattoo') || h.origin === 7),
    brace: !foe && s.ids.some((k) => db['r' + k]?.slot === 'Bracelet'),
    beard: foe && l !== 1 && l !== 3 && l !== 8,
  };
}
function startFight() {
  save();
  sound('bell');
  screenName = mode = 'battle';
  paused = false;
  let p = unit(false),
    e = unit(true);
  fight = {
    p,
    e,
    ap: p.ap,
    round: 1,
    menu: -1,
    sub: -1,
    log: hero.level === 0 ? 'Tap your fighter, choose the sandal and move.' : chapters[hero.level][6],
    drops: [],
    hits: {},
    spent: 0,
    steps: 0,
    plan: 0,
    light: [],
    last: null,
    view: 0,
    active: 0,
    marks: [],
    fx: [],
    busy: false,
  };
  forecast();
  battleUI();
}
function forecast() {
  let f = fight;
  f.plan = pick([0, 1, 1, 2]);
  if (hero.level === 11)
    f.light = [
      clamp(f.p.x + Math.random() * 2 - 1, 0.4, 19.6),
      1 + Math.random() * 18,
      1 + Math.random() * 18,
    ];
}
function battleUI() {
  let f = fight;
  if (!f || paused) return;
  mode = 'battle';
  ui.innerHTML = '';
  if (f.qte || f.busy) return;
  let t = at(1201, 11, 63, sym('pause'), 'pause', 'hudbtn', 56);
  if (f.target) {
    ui.innerHTML =
      t +
      at(34, 630, 167, '‹ Cancel', 'cancel', '', 59) +
      at(1048, 623, 188, 'Strike', 'strike', 'red big', 65);
    return;
  }
  t +=
    at(1061, 638, 193, 'End turn  ›', 'end', 'red', 62) +
    at(113, 127, 55, sym('crowd'), 'cheer', 'hudbtn') +
    at(177, 127, 55, sym('mask'), 'provoke', 'hudbtn');
  if (f.move != null) {
    t = at(30, 630, 145, 'Cancel', 'cancel', '', 56);
    if (f.preview) t += at(1052, 632, 202, 'Move · ' + f.preview[1] + ' AP', 'confirmmove', 'red', 60);
  }
  ui.innerHTML = t;
}
function pauseMenu() {
  if (!fight || fight.busy) return;
  paused = true;
  mode = 'pause';
  ui.innerHTML = dialog(
    tag('Duel paused') +
      turn(chapters[hero.level][0]) +
      btn('Resume', 'resume', 'red') +
      flex(btn('Guide', 'help', 'grow') + btn(muted ? 'Sound off' : 'Sound on', 'mute', 'grow')) +
      btn('Leave duel · return to city', 'abandon'),
    510,
  );
}
function closeMenu() {
  Object.assign(fight, { menu: -1, sub: -1, move: null, preview: null, target: null, zoom: 0 });
  battleUI();
}
function hint(s) {
  fight.log = s;
  battleUI();
}
function costSp(n) {
  return Math.ceil(n * (has(16) ? 1.5 : 1));
}
function pay(a, s = 0, apply = true) {
  let f = fight,
    p = f.p;
  s = costSp(s);
  if (f.ap < a) {
    toast('Need ' + a + ' AP');
    return false;
  }
  if (s > p.sp && (!has(6) || s - p.sp >= p.hp)) {
    toast('Not enough stamina. Rest or end turn.');
    return false;
  }
  if (apply) {
    f.ap -= a;
    p.hp -= Math.max(0, s - p.sp);
    p.sp = Math.max(0, p.sp - s);
  }
  return true;
}
function options() {
  let f = fight,
    w = f.p.weapon;
  return [
    [
      ['Quick', 'sword', Math.max(2, w.ap - 1), Math.ceil(w.cost * 0.7), 0.72],
      ['Strike', 'arc', w.ap, w.cost, 1],
      ['Heavy', 'axe', w.ap + 2 - (has(1) ? 1 : 0), w.cost + 5, 1.52],
      ['Kick', 'boot', 3, 7, 0.46],
      ['Throw', 'bow', 4, 11, 1.14],
    ],
    [
      ['Walk', 'boot', 1, 1],
      ['Run', 'run', 1, 4],
      ['Leap', 'jump', has(10) ? 1 : 2, 7],
    ],
    [
      ['High', 'head', 2, 2],
      ['Middle', 'chest', 2, 2],
      ['Low', 'leg', 2, 2],
      ['Rest', 'rest', 3, 0],
    ],
    [
      ['Swap', 'swap', 2, 0],
      ['Take', 'sword', 1, 0],
      ['Brace', 'shield', 2, 3],
      ...(has(8) && !f.echo ? [['Echo', 'star', 0, 0]] : []),
    ],
  ];
}
function legal(u, w, d) {
  return d >= w.min - 0.04 && d <= w.max + (u.foe ? 0 : u.reach) + 0.08;
}
function attackMenu(i) {
  let f = fight,
    w = f.p.weapon,
    op = options()[0][i];
  if (i === 4 && [4, 10].includes(w.k)) return toast('Cannot throw this weapon');
  let range = i === 3 ? { min: 0, max: 1.5 } : i === 4 ? { min: 1.8, max: 12 } : w;
  if (!legal(f.p, range, dist()))
    return toast(dist() < range.min ? 'Too close. Step back or kick.' : 'Out of reach. Move closer.');
  if (!pay(op[2], op[3], false)) return;
  Object.assign(f, { target: op, index: i, part: i === 3 ? 11 : 1, zoom: performance.now(), menu: -1 });
  battleUI();
}
function menuAction(g, i) {
  let f = fight,
    p = f.p,
    op = options()[g][i];
  if (!op || f.busy) return;
  if (!g) return attackMenu(i);
  if (g === 1) {
    closeMenu();
    f.move = i;
    return hint(op[0] + ' · Tap the ground to choose your destination.');
  }
  if (g === 2) {
    if (!pay(op[2], op[3])) return;
    if (i === 3) {
      p.sp = Math.min(p.maxsp, p.sp + (has(15) ? 14 : 38));
      p.bal = Math.min(p.stability, p.bal + 20);
      f.log = 'Breath steadied.';
    } else {
      p.guard = i;
      f.log = bands[i] + ' guard · protected until your next turn.';
    }
  }
  if (g === 3) {
    if (i === 0) {
      let arr = hero.bag.map(gear).filter((k) => k.k != null && !f.drops.some((d) => d.w.id === k.id));
      let next = arr[(arr.findIndex((g) => g.id === p.weapon.id) + 1) % arr.length];
      if (!next || next === p.weapon) return toast('No spare weapon');
      if (!pay(2)) return;
      p.weapon = next;
      f.log = 'Drawn · ' + p.weapon.name;
    } else if (i === 1) {
      let k = f.drops.findIndex((d) => Math.abs(d.x - p.x) < 1.45);
      if (k < 0) return toast('Stand beside a dropped weapon');
      if (!pay(1)) return;
      p.weapon = f.drops.splice(k, 1)[0].w;
      f.log = 'Recovered · ' + p.weapon.name;
    } else if (i === 2) {
      if (!pay(2, 3)) return;
      f.brace = true;
      p.bal = Math.min(p.stability, p.bal + 30);
      f.log = 'Braced against impact.';
    } else {
      f.echo = true;
      f.ap += 3;
      f.log = 'Time bends · +3 AP';
    }
  }
  closeMenu();
  sound('parry');
}
function duelAct(a, v) {
  let f = fight;
  if (a === 'abandon') {
    hero = read() || hero;
    town();
    return;
  }
  if (a === 'loot') return loot(+v);
  if (a === 'retry') return startFight();
  if (a === 'resume') {
    paused = false;
    battleUI();
    return;
  }
  if (a === 'pause') return pauseMenu();
  if (f.busy) return;
  if (a === 'cancel') {
    closeMenu();
    return;
  }
  if (a === 'end') return enemyTurn();
  if (a === 'strike') return strike();
  if (a === 'confirmmove' && f.preview) return travel(f.preview[0]);
  if (a === 'cheer' || a === 'provoke') {
    if (f[a]) return toast('Once per duel');
    if (!pay(1)) return;
    f[a] = true;
    sound('crowd');
    if (a === 'cheer') {
      f.p.sp = Math.min(f.p.maxsp, f.p.sp + 32);
      hint('The stands roar · stamina restored.');
    } else {
      f.e.guard = -1;
      f.angry = true;
      hint('Guard open. The next enemy blow hits harder.');
    }
  }
}
function moveQuote(x) {
  let f = fight,
    p = f.p,
    e = f.e,
    m = f.move,
    d = Math.sign(e.x - p.x),
    lim = p.stride * (1 - 0.13 * Math.min(3, p.wounds[11] + p.wounds[12])) * (m === 1 ? 1.6 : 1);
  x = clamp(x, 0.25, 19.75);
  if (m === 2) {
    x = clamp(x, p.x - 3 * lim, p.x + 3 * lim);
    if (has(0) && dist() < 2.7 && (x - e.x) * d >= 0) x = e.x + d * 0.88;
  }
  if (m !== 2 || Math.abs(x - e.x) < 0.68) x = d > 0 ? Math.min(e.x - 0.68, x) : Math.max(e.x + 0.68, x);
  x = clamp(x, 0.25, 19.75);
  let n = Math.max(1, Math.ceil(Math.abs(x - p.x) / lim - 0.001));
  return [x, m === 2 ? (has(10) ? 1 : 2) : n, m === 2 ? 7 : n * (m ? 4 : 1)];
}
async function anim(u, k, d = 420, x = null) {
  let a = { k, start: performance.now(), d, x, old: u.x };
  u.anim = a;
  if (x != null) u.x = x;
  if (k === 'run' || k === 'jump') sound('step');
  else if (k === 'swing') sound('swing');
  await wait(d);
  if (u.anim === a) u.anim = null;
}
async function travel(x) {
  let f = fight,
    p = f.p,
    [to, ap, sp] = moveQuote(x),
    m = f.move;
  if (Math.abs(to - p.x) < 0.07) return toast('Pick another point on the sand.');
  if (!pay(ap, sp)) return;
  f.steps += Math.abs(to - p.x);
  f.busy = true;
  closeMenu();
  await anim(p, m === 2 ? 'jump' : 'run', m === 2 ? 485 : clamp(215 * ap, 340, 950), to);
  f.jumped = m === 2;
  f.busy = false;
  hint(
    'Moved · ' +
      ap +
      ' AP spent. ' +
      (legal(p, p.weapon, dist()) ? 'Weapon in reach.' : 'Check your reach.'),
  );
}
function pop(u, s, col = wine) {
  fight.fx.push({ u, s, col, t: performance.now() });
}
function deal(u, raw, z, type, impact, guard = true) {
  let f = fight,
    b = zone(z),
    covered = guard && u.guard === b;
  let harm = Math.round(
    raw * (1 + (u.wounds[z] || 0) * 0.18) * (1 - (u.res[z]?.[type] || 0) / 100) * (covered ? 0.36 : 1),
  );
  if (!u.foe && has(12)) harm = Math.round(harm * 1.4);
  if (!u.foe && z >= 0) {
    let o = hero.bag[hero.eq[slots[z]]];
    if (o) o.d = Math.max(1, o.d - 4);
  }
  if (harm > 0 && !covered) u.wounds[z] = Math.min(5, u.wounds[z] + 1);
  u.hp = Math.max(0, u.hp - harm);
  u.bal = Math.max(
    0,
    u.bal - Math.round(impact * (covered ? 0.45 : 1) * (!u.foe && f.brace ? 0.25 : 1)),
  );
  if (!u.foe && !u.hp && has(9) && !f.revived) {
    u.hp = 1;
    f.revived = true;
  }
  if (!u.bal) {
    u.down = true;
    u.guard = -1;
  }
  if (!u.hp || u.down) u.fell = performance.now();
  sound('hit');
  pop(u, (covered ? 'Guard  ' : '') + '−' + harm);
  return harm;
}
function finalCheck() {
  let f = fight;
  if (!f || f.ended) return true;
  if (f.p.hp && f.e.hp) return false;
  finishDuel(!f.e.hp);
  return true;
}
async function missile(from, k, spin = false) {
  let f = fight;
  from.air = true;
  f.missile = { from, k, start: performance.now(), d: 330, spin };
  sound('swing');
  await wait(330);
  if (has(5) && from === f.p && from.weapon.k !== 4) {
    f.missile = { from: f.e, k, start: performance.now(), d: 275, spin: true };
    await wait(275);
  }
  f.missile = null;
  from.air = false;
}
async function strike() {
  let f = fight,
    p = f.p,
    e = f.e,
    z = f.part,
    [name, ic, ap, sp, mul] = f.target,
    w = p.weapon,
    idx = f.index,
    l = hero.level;
  if (!pay(ap, sp)) return;
  f.busy = true;
  closeMenu();
  await anim(p, idx === 3 ? 'kick' : 'swing', 320);
  if (idx === 4 || ([4, 7].includes(w.k) && idx !== 3)) await missile(p, w.k === 4 ? 7 : w.k, idx === 4);
  let obj = hero.bag.find((o) => o.id === w.id),
    base = idx === 3 ? 23 : w.power;
  let n =
    (base +
      3 * p.str +
      Math.floor(hero.level * 0.8) +
      2 * Math.min(20, Math.floor((hero.mastery[w.k] || 0) / 4))) *
    (idx === 3 ? 1 : mul) *
    (0.94 + Math.random() * 0.12);
  if (obj) {
    n *= (1 + obj.up * 0.1) * (0.65 + obj.d * 0.0035);
    obj.d = Math.max(1, obj.d - 1);
  }
  if (has(11)) n += Math.min(30, 4 * f.steps);
  f.steps = 0;
  if (has(17) && !f.spent) n += 12;
  if (has(12)) n *= 1.5;
  if (e.down) n *= 1.4;
  if (Math.random() < 0.09 + p.agi * 0.008) n *= has(13) ? 3 : 1.5;
  if (has(13) && Math.random() < 0.2) n = 0;
  if (z === 0) n *= 1.2;
  if (l === 8 && f.last && f.last.split(':')[0] === String(idx)) n *= 0.65;
  f.last = idx + ':' + z;
  f.spent++;
  if ((idx === 4 || (w.k === 7 && idx !== 3)) && !has(5)) {
    f.drops.push({ w, x: e.x });
    p.weapon = db['w10-0'];
  }
  let harm = deal(e, n, z, idx === 3 ? 2 : w.type, idx === 3 ? 45 : w.impact * mul);
  if (has(2) && harm) p.sp = Math.min(p.maxsp, p.sp + 5);
  if (has(15)) p.hp = Math.min(p.maxhp, p.hp + Math.floor(harm * 0.2));
  if (harm && e.down && !f.disarmed && e.weapon.k !== 10) {
    f.disarmed = true;
    f.drops.push({ x: e.x, w: e.weapon });
    e.weapon = db['w10-0'];
    pop(e, 'Disarmed', olive);
  }
  if (harm) f.hits[w.k] = (f.hits[w.k] || 0) + 1;
  let dest = idx === 3 ? clamp(e.x + 1.6 * Math.sign(e.x - p.x), 0.2, 19.8) : null;
  await anim(e, 'hit', 290, dest);
  if (finalCheck()) return;
  if (!e.down) e.guard = zone(z);
  f.busy = false;
  hint(name + ' · ' + slots[z] + ' −' + harm + ' HP' + (e.down ? ' · Knocked down!' : '.'));
}
function parry() {
  let q = fight?.qte;
  if (!q || q.done) return;
  let frac = (performance.now() - q.t) / q.d;
  q.done = true;
  q.ok = frac >= q.low && frac <= q.high;
  fight.ap -= 3;
  sound(q.ok ? 'parry' : 'step');
  q.resolve();
}
async function reaction() {
  let f = fight,
    l = hero.level;
  if (f.ap < 3) return false;
  sound('warn');
  let d = 1650 - l * 32,
    windowMs = Math.max(150, 720 - 48 * l + f.p.agi * 16),
    low = 0.32 + Math.random() * 0.2;
  let q = (f.qte = { t: performance.now(), d, low, high: low + windowMs / d });
  await new Promise((resolve) => {
    q.resolve = resolve;
    setTimeout(() => {
      if (!q.done) {
        q.done = true;
        f.ap -= 3;
        resolve();
      }
    }, d);
  });
  f.qte = null;
  return q.ok;
}
async function enemyTurn() {
  let f = fight,
    p = f.p,
    e = f.e,
    l = hero.level,
    w = e.weapon;
  f.busy = true;
  closeMenu();
  f.log = chapters[l][1] + ' takes the initiative.';
  if (l === 11) {
    f.bolt = true;
    sound('hit');
    await wait(320);
    f.bolt = false;
  }
  if (l === 11 && f.light.some((x) => Math.abs(p.x - x) < 1.02)) {
    deal(p, 52, 1, 2, 20, false);
    await anim(p, 'hit');
    if (finalCheck()) return;
  }
  if (l === 9) p.sp = Math.max(0, p.sp - 6 * f.round);
  if (l === 12 && f.round % 3 === 0) {
    e.hp = Math.min(e.maxhp, e.hp + 180);
    pop(e, '+180', olive);
  }
  let wave = (l === 5 || l === 4) && f.round % 2 === 1;
  if (!e.down && e.weapon.k === 10) {
    let take = f.drops.findIndex((o) => Math.abs(o.x - e.x) < 1.5);
    if (take >= 0) {
      w = e.weapon = f.drops.splice(take, 1)[0].w;
      pop(e, 'Recovered', olive);
    }
  }
  if (e.down) {
    await wait(520);
    e.down = false;
    e.fell = 0;
    e.bal = e.stability;
    f.log = 'They lose the turn getting up.';
  } else {
    let sign = Math.sign(e.x - p.x);
    if (l === 6 && p.x > 2 && p.x < 18) await anim(e, 'jump', 540, p.x - sign * 0.89);
    if (!wave && !legal(e, w, dist())) {
      let d = dist(),
        next = d > w.max ? Math.max(w.max - 0.25, d - 3.2 - l * 0.17) : w.min + 0.45;
      await anim(e, 'run', 580, clamp(p.x + sign * next, 0.1, 19.9));
    }
    if (wave) {
      f.quake = performance.now();
      sound('hit');
      if (!f.jumped) await wait(470);
    }
    if (wave && f.jumped) {
      f.log = 'You clear the ground wave.';
      await anim(p, 'jump');
    } else if (wave || legal(e, w, dist()) || dist() < 1.4) {
      let z = wave
        ? 11
        : pick(f.plan === 0 ? [0] : f.plan === 1 ? [1, 1, 5, 6, 7, 8] : [11, 12, 13, 14]);
      f.log = wave ? 'The ground buckles!' : chapters[l][1] + ' attacks · ' + slots[z];
      await wait(280);
      let stop = await reaction();
      await anim(e, wave ? 'swing' : !legal(e, w, dist()) ? 'kick' : 'swing', 310);
      if ([4, 7].includes(w.k)) await missile(e, 7);
      if (stop) {
        f.log = 'Perfect parry. Their balance breaks.';
        pop(p, 'Parry', olive);
        e.bal = Math.max(0, e.bal - 30);
        if (!e.bal) {
          e.down = true;
          e.fell = performance.now();
        }
        await anim(e, 'hit', 270);
      } else {
        let n =
          (30 + l * 5.1 + Math.min(13, w.power * 0.19)) *
          (f.angry ? 1.35 : 1) *
          (l === 7 ? 1 + f.round * 0.13 : 1) *
          (l === 10 && f.round % 2 === 0 ? 1.38 : 1);
        if (e.sp < w.cost) n *= 0.55;
        n *= 1 - Math.min(0.32, 0.055 * (e.wounds[5] + e.wounds[6] + e.wounds[7] + e.wounds[8]));
        let harm = deal(p, n, z, w.type, wave ? 105 : w.impact + 11);
        f.log = 'Hit · ' + slots[z] + ' −' + harm + ' HP';
        let to = wave && !has(7) && !f.brace ? clamp(p.x - sign * 2, 0.1, 19.9) : null;
        await anim(p, 'hit', 305, to);
        if (finalCheck()) return;
      }
      e.sp = Math.max(0, e.sp - w.cost);
    } else f.log = 'They advance but cannot reach you.';
  }
  f.quake = 0;
  f.round++;
  f.ap = p.ap - (p.down ? 3 : 0);
  if (p.down) {
    await wait(400);
    p.down = false;
    p.fell = 0;
    p.bal = p.stability;
    f.log = 'You get back up · 3 AP spent.';
  }
  p.guard = -1;
  p.sp = Math.min(p.maxsp, p.sp + 16);
  p.bal = Math.min(p.stability, p.bal + 9);
  e.sp = Math.min(e.maxsp, e.sp + 8);
  if (e.guard < 0 && !e.down) e.guard = pick([0, 1, 2]);
  f.spent = 0;
  f.jumped = f.brace = f.angry = false;
  f.busy = false;
  forecast();
  battleUI();
}
async function finishDuel(win) {
  let f = fight,
    h = hero,
    l = h.level,
    r = chapters[l];
  f.busy = f.ended = true;
  sound(win ? 'win' : 'loss');
  await wait(850);
  if (!win) {
    h.losses++;
    h.bless = false;
    save();
    ui.innerHTML = dialog(
      tag('Your story ends here') +
        turn('The bell rings twice') +
        '<p>' +
        r[6] +
        '</p>' +
        flex(btn('City', 'abandon') + btn('Retry the duel', 'retry', 'red grow')),
    );
    return;
  }
  let id = [0, 1, 5, 2, 7, 4, 8, 11, 10, 3, 9, 16, 14][l];
  f.loot = [
    'w' + r[3] + '-' + Math.min(7, 1 + Math.floor(l / 2)),
    'a' + [13, 7, 1, 0, 3, 6, 15, 4, 5, 12, 2, 1, 0][l] + '-' + Math.min(7, l + 1),
    'r' + id,
  ];
  ui.innerHTML = dialog(
    tag('Victory · ' + reward() + ' gold · 2 training points') +
      turn(r[0]) +
      '<p>' +
      r[5] +
      '</p>' +
      tag('Choose one prize') +
      flex(
        f.loot
          .map((id, i) =>
            btn(
              sym(itIcon(db[id])) +
                '<br>' +
                db[id].name +
                '<br><small>' +
                (db[id].desc
                  ? h.bag.some((o) => o.id === id)
                    ? 'Duplicate · +120 gold'
                    : db[id].desc
                  : db[id].power
                    ? db[id].power + ' damage'
                    : 'Armour') +
                '</small>',
              'loot:' + i,
              'grow',
              false,
              'min-height:150px',
            ),
          )
          .join(''),
      ),
    960,
  );
}
function loot(i) {
  let h = hero,
    id = fight.loot[i];
  if (!id) return;
  if (db[id].desc && h.bag.some((o) => o.id === id)) h.coins += 120;
  else {
    h.bag.push(item(id));
    if (db[id].slot === 'Tattoo') h.eq[id] = h.bag.length - 1;
  }
  for (let [k, v] of Object.entries(fight.hits)) h.mastery[k] = (h.mastery[k] || 0) + v;
  h.wins++;
  h.coins += reward();
  h.xp += 2;
  h.day++;
  h.bless = h.intel = false;
  if (h.level < chapters.length - 1) h.level++;
  else h.ending = true;
  save();
  town();
  if (h.ending)
    ui.innerHTML = dialog(
      tag('The broken seal   /   Epilogue') +
        '<h1>A city grows old</h1><p class="line">On the first winter morning, Ilyra counts a hundred birthdays. No one remembers how to bake a cake. You teach them to press a thumb into the dough.</p>' +
        tag(h.wins + ' victories · ' + h.losses + ' defeats') +
        btn('Return to Ilyra', 'city', 'red'),
    );
}
