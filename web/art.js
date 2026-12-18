const sky = new Image(),
  gates = new Image();
sky.src = 'sky.webp';
gates.src = 'gates.webp';
const canvas = document.querySelector('#paint'),
  c = canvas.getContext('2d'),
  city = new Image(),
  arena = new Image();
city.src = 'city.webp';
arena.src = 'arena.webp';
c.setTransform(1.25, 0, 0, 1.25, 0, 0);
const ink = '#361f12',
  paper = '#ffe9bf',
  wine = '#862f22',
  olive = '#48502a',
  gold = '#d6a254',
  tau = Math.PI * 2;
const icons = {
  sword: 'M4 87L21 70L13 62L19 56L30 64L74 11L95 4L89 26L37 71L44 81L38 88L29 79L11 96Z',
  shield: 'M50 4 Q67 18 91 18 Q93 75 50 96 Q7 75 9 18 Q33 18 50 4 M50 15V85Q79 65 81 27Z',
  bolt: 'M58 2L13 60H44L33 98L89 35H56L69 2Z',
  boot: 'M35 65L50 31L91 34L75 75Q30 97 9 87Q4 67 35 65 M43 30L5 7Q12 26 30 30L7 28Q14 42 39 42Z',
  axe: 'M13 89L65 8L76 16L24 96Z M38 13Q57 35 96 34L85 65Q60 60 28 35Z',
  heart: 'M50 91C43 81 -13 45 12 18Q28 2 50 25Q70 2 88 18C115 46 60 80 50 91Z',
  helm: 'M12 54Q7 6 50 6Q93 6 90 54H72L80 87L60 96L55 48H45L39 96L20 87L28 54Z',
  head: 'M30 92L36 68C-14 -11 74 -6 74 29L86 53H76Q77 78 55 73L59 92Z',
  chest: 'M5 25L32 11Q49 41 68 11L95 25L87 51L75 43L78 93H22L25 43L13 51Z',
  leg: 'M21 9H80L73 94H56L49 44L44 94H24Z',
  run: 'M56 14a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M12 43L28 23L59 28L76 44L91 30L98 37L79 59L59 49L50 61L70 67L51 98L41 91L52 75L32 71L11 89L2 80L26 59L41 36L33 35L20 49Z',
  jump: 'M6 80Q36 -12 83 44L93 28V70L51 56L70 52Q45 18 6 80',
  star: 'M50 2L61 37L97 50L61 61L50 98L39 61L3 50L39 37Z',
  rest: 'M8 17H57L30 55H55V66H5L34 28H8ZM57 48H98L76 80H95V91H52L77 59H57Z',
  swap: 'M5 32L29 7V24H85V39H29V55ZM95 68L71 44V61H15V76H71V93Z',
  bow: 'M12 10Q93 10 89 91L81 89Q86 18 12 17Z M11 11L89 90L85 94L7 15Z M12 86L75 23L65 18L95 5L82 35L78 30L20 95Z',
  arc: 'M7 90Q96 67 71 6Q135 64 7 90 M14 72Q65 53 57 21Q84 58 14 72',
  ring: 'M50 13a40 40 0 1 0 .1 0M50 24a29 29 0 1 1 -.1 0M35 12L50 1L65 12L50 30Z',
  crowd:
    'M40 41a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M37 90V66L13 32L20 26L43 54H57L80 26L87 32L63 66V90ZM6 48H14L30 69V90H16V72ZM94 48H86L70 69V90H84V72Z M40 18H46V3H40ZM57 18H63V3H57Z',
  mask: 'M9 13Q50 30 91 13Q93 82 50 96Q7 82 9 13M20 39Q30 31 43 44Q29 53 20 39M57 44Q70 31 80 39Q71 53 57 44M24 58Q50 92 76 58Q50 69 24 58',
  cross: 'M17 25L26 16L50 40L74 16L84 25L60 50L84 75L74 84L50 60L26 84L16 75L40 50Z',
  play: 'M24 9V91L90 50Z',
  pause: 'M19 10H40V90H19ZM60 10H81V90H60Z',
};
icons.attack =
  icons.sword + ' M96 87L79 70L87 62L81 56L70 64L26 11L5 4L11 26L63 71L56 81L62 88L71 79L89 96Z';
const shapes = {};
function start(x, y, a = 0, s = 1, v = s) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.scale(s, v);
}
function end() {
  c.restore();
}
function draw(p, f, s = ink, w = 1.7) {
  if (f) {
    c.fillStyle = f;
    c.fill(p);
  }
  if (s) {
    c.lineWidth = w;
    c.strokeStyle = s;
    c.stroke(p);
  }
}
function path(d, ...arg) {
  draw(shapes[d] || (shapes[d] = new Path2D(d)), ...arg);
}
function oval(x, y, w, h, ...a) {
  let p = new Path2D();
  p.ellipse(x, y, w, h, 0, 0, tau);
  draw(p, ...a);
}
function line(x, y, a, b, col = ink, w = 1) {
  c.strokeStyle = col;
  c.lineWidth = w;
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(a, b);
  c.stroke();
}
function icon(i, x, y, size, f = ink) {
  start(x - size / 2, y - size / 2, 0, size / 100);
  path(icons[i] || icons.star, f, null);
  end();
}
function label(t, x, y, n = 22, f = ink, align = 'center', font = 'bold') {
  c.fillStyle = f;
  c.font = font + ' ' + n + 'px Georgia,serif';
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(t, x, y);
}
function bg(img) {
  if (img.naturalWidth) c.drawImage(img, 0, 0, 1280, 720);
  else {
    c.fillStyle = paper;
    c.fillRect(0, 0, 1280, 720);
  }
}
function wreath(x, y, r) {
  start(x, y, 0, r / 50);
  for (let dir of [-1, 1]) {
    start(0, 0, 0, dir, 1);
    path('M-9 51Q73 25 16 -45', null, olive, 1.4);
    for (let i = 0; i < 13; i++) {
      let t = i / 13,
        u = 1 - t;
      start(
        -9 * u * u + 146 * t * u + 16 * t * t,
        51 * u * u + 50 * t * u - 45 * t * t,
        Math.atan2(82 - 139 * t, 26 + 44 * t) + (i % 2 ? 0.43 : -0.43),
      );
      path('M0 0Q-6 -8 0 -15Q5 -7 0 0', olive, null);
      end();
    }
    end();
  }
  end();
}
function face(f, front = false) {
  let S = f.skin,
    H = f.hair,
    hat = f.arm[0],
    bull = f.boss === 4;
  if (f.boss >= 5 && f.boss !== 6) {
    path('M-20 -22Q-50 -12 -33 36L-12 13L-4 -20Z', H);
    for (let i = 0; i < 4; i++)
      line(-20 - i * 2, -15, -30 - i * 2, 17 + i, H === ink ? gold : '#826647', 1);
  }
  if (!front) {
    path(
      'M-15 5Q-32 -14 -19 -29Q-9 -40 12 -31Q21 -28 20 -15L26 -5L20 -3L18 10Q14 15 2 12L-3 23L-21 13Z',
      S,
    );
    oval(-10, -6, 5, 7, S, ink, 1);
    path(
      'M-12 -8Q-7 -11 -9 -4 M5 -17L20 -14 M7 -11Q11 -13 17 -10L10 -9M12 2L19 2 M4 8L-2 3',
      null,
      ink,
      1.45,
    );
    oval(14, -10, 1.6, 2, ink, null);
    path('M15 -6L20 -5 M8 8L14 9 M-7 7L-3 12', null, '#925633', 0.8);
    if (f.beard) path('M-7 -4Q-4 3 10 -2L21 -1L19 3L10 2L16 5L20 4L14 26Q-10 18 -7 -4', H);
    if (!f.foe || f.boss >= 5) oval(-10, 2, 3.6, 5.3, null, gold, 2.4);
  } else {
    for (let s of [-1, 1]) oval(21 * s, -6, 5, 8, S);
    path('M-22 -21Q0 -48 22 -21L18 6L7 17H-7L-18 6Z', S);
    if (f.beard) path('M-20 -6Q-13 6 0 1Q13 6 20 -6L15 14L0 25L-15 14Z', H);
    for (let s of [-1, 1]) {
      start(0, 0, 0, s, 1);
      path('M3 -12L17 -16M5 -9L15 -10', null, ink, 1.7);
      oval(10, -9, 2, 2, ink);
      end();
    }
    path('M-2 -8L-4 -1L2 0M-6 6L6 6', null, ink, 1.3);
  }
  for (let i = 0; i < 14; i++) {
    let a = -3.39 + i * 0.25,
      xx = (front ? 0 : -4) + Math.cos(a) * 19,
      yy = -20 + 12 * Math.sin(a) + Math.cos(i * 7) * 1.8;
    oval(xx, yy, 6 + (i % 3), 6, H, ink, 1);
  }
  for (let i = 0; i < 13; i++) {
    let a = -3.39 + i * 0.25;
    start((front ? 0 : -4) + Math.cos(a) * 19, -20 + 12 * Math.sin(a), a);
    path('M-2 4C7 6 6 -7 -1 -4Q-6 -1 -1 1', null, '#c998665e', 1.2);
    end();
  }
  if ([1, 3, 8].includes(f.boss))
    path('M-21 -34Q-43 -52 -49 -19Q-44 2 -57 12Q-29 2 -32 -18L-17 -24Z', H);
  if (f.boss >= 9) path('M-25 -18L-30 -42L-13 -32L-5 -49L5 -31L19 -43L21 -19Z', gold);
  if (f.boss === 7 || f.boss === 8) path('M-21 -37L-44 -48Q-22 -71 12 -55L19 -35Z', wine);

  if (f.foe || hat) {
    path('M-26 -22Q-3 -26 23 -21L23 -14Q0 -19 -26 -14Z', f.cloth);
  }
  if (hat && f.boss < 9) {
    path('M-27 -12Q-28 -44 1 -43Q24 -42 26 -14L17 -16L16 6L9 4L11 -17L-13 -16L-12 7L-25 1Z', hat);
    path('M-28 -19L25 -20', null, gold, 3);
  }
  if (bull) {
    for (let s of [-1, 1]) {
      start(0, 0, 0, s, 1);
      path('M12 -33Q43 -27 47 -56Q51 -26 20 -21Z', paper);
      end();
    }
    oval(9, 2, 17, 10, '#9f6344');
    oval(16, 9, 5, 6, null, gold, 3);
  }
}
function weapon(k = 1) {
  if (k === 10) return;
  const spear = [3, 7, 8].includes(k),
    l = spear ? 147 : k === 0 ? 41 : k === 11 ? 99 : 75;
  if (k === 4) {
    path('M32 -74Q-36 0 32 74L0 0Z', null, '#6c3719', 4);
    line(0, 0, 90, 0, ink, 2);
    icon('sword', 90, 0, 14);
    return;
  }
  line(spear ? -58 : -22, 0, l, 0, ink, 8);
  line(spear ? -58 : -22, 0, l, 0, '#995924', 5);
  if (spear) {
    start(l, 0);
    path('M-7 -5L9 -9L49 0L9 9L-7 5Z', '#c7b599');
    line(-7, 0, 43, 0);
    if (k === 8) {
      path('M-4 0L0 -17H36M-4 0L0 17H36', null, ink, 4);
    }
    end();
  } else if ([2, 5, 6, 12, 13].includes(k)) {
    start(l, 0);
    if (k === 12) {
      line(-5, 0, 34, 6, ink, 3);
      oval(40, 6, 14, 15, '#866043');
    } else if (k === 13) oval(-3, 0, 24, 12, '#925c34');
    else if (k === 5) path('M-14 -27H13V27H-14Z', '#827157');
    else
      for (let j = 0; j < (k === 6 ? 2 : 1); j++) {
        start(0, 0, j * Math.PI);
        path('M-10 5L-22 -25Q0 -36 16 -26L5 5Z', '#bfa57f');
        end();
      }
    end();
  } else {
    start(15, 0, 0, (l - 10) / 65, 1);
    path(k === 9 ? 'M0 5Q72 13 59 -34Q48 -5 0 -7Z' : 'M0 -7L51 -6L72 0L51 6L0 7Z', '#e5d2b1');
    line(0, 0, 53, 0, '#80563c');
    end();
    path('M10 -13H17V13H10Z', gold);
    oval(-21, 0, 5, 5, gold);
  }
}
// Two-link inverse kinematics for planted feet and blade hand.
function joint(a, b, l, m, bend) {
  let x = b[0] - a[0],
    y = b[1] - a[1],
    d = clamp(Math.hypot(x, y), 1, l + m - 0.1),
    t = Math.atan2(y, x) + bend * Math.acos(clamp((l * l + d * d - m * m) / (2 * d * l), -1, 1));
  return [a[0] + Math.cos(t) * l, a[1] + Math.sin(t) * l];
}
function limb(a, b, w, h, f, plate) {
  let dx = b[0] - a[0],
    dy = b[1] - a[1],
    L = Math.hypot(dx, dy);
  start(...a, Math.atan2(dy, dx), L / 60, w / 10);
  path('M-4 -8Q10 -14 34 -9L60 -7Q68 0 60 7Q23 12 0 9Q-10 4 -4 -8', f, ink, 1.55);
  path('M0 7Q22 3 42 6L58 7Q20 11 0 7', '#9c552f45', null);
  if (plate) {
    path('M5 -12L55 -9V9L5 12Z', plate);
    line(10, -11, 10, 11, gold, 2);
    line(50, -9, 50, 9, gold, 2);
  }
  end();
  oval(...b, h, h, f, null);
}
function body(f, x, y, scale, dir, t, pose = {}) {
  let { walk = 0, swing = 0, hit = 0, kick = 0, drop = 0, block = 0, jump = 0 } = pose;
  let breath = Math.sin(t * 3 + (f.foe ? 3 : 0)),
    S = f.skin,
    A = f.arm,
    C = f.cloth;
  oval(x, y + 1, 95 * scale, 6 * scale, '#4f2b1740', null);
  start(x, y - 68 * jump * scale, 0, dir * scale, scale);
  c.translate(13 * drop, -89 * drop);
  c.rotate(-1.36 * drop);
  if (f.boss >= 5) {
    start(-10, -218, 0.1 + hit * 0.3 + 0.035 * Math.sin(t * 3));
    path('M0 0Q-42 11 -51 74Q-54 121 -98 144Q-56 158 -27 130L3 90Z', C);
    path('M-6 14Q-45 65 -40 109M-27 94Q-52 136 -73 139', null, '#5c3924', 1.1);
    end();
  }
  let stride = walk ? Math.sin(t * 15) : 1,
    hx = swing * 29 - hit * 13,
    hy = -133 + breath * 1.6 + (walk ? Math.abs(stride) * 5 : 0) + block * 10;
  for (let j = 0; j < 2; j++) {
    let s = j ? 1 : -1,
      a = [hx + 12 * s, hy],
      b = [
        s * (walk ? stride * 44 : 74) - kick * j * 37,
        -10 - (walk ? Math.max(0, s * Math.cos(t * 15)) * 22 : 0) - jump * j * 38,
      ];
    if (!j && kick) b = [-70 + 202 * kick, -10 - 101 * kick];
    let m = joint(a, b, 77, 77, -1),
      i = 11 + j;
    limb(a, m, 19, 11, S, A[i]);
    limb(m, b, 14, 8, S, A[i + 2]);
    start(...b, !j ? -kick : 0.02);
    path('M-9 -7L7 -5Q15 2 25 3Q32 9 24 10H-10Q-13 2 -9 -7Z', A[15 + j] || S);
    path('M-10 7H27V11H-10ZM3 -5L11 8H15L8 -6Z', '#704021');
    line(19, 3, 21, 7, ink, 1);
    end();
    if (!A[13 + j]) {
      start(...b, Math.atan2(m[1] - b[1], m[0] - b[0]) + Math.PI / 2);
      path('M-10 -24L10 -18M-10 -10L10 -18M-10 -10L9 -5', null, '#693713', 3.3);
      end();
    }
  }
  start(hx, hy, 0.1 + swing * 0.22 - hit * 0.26);
  let spear = [3, 7, 8].includes(f.weapon.k);
  function arm(j) {
    let gripAngle =
      (spear ? (f.close ? -1.17 : -0.43) : f.weapon.k === 4 ? -0.15 : -0.97) +
      swing * (spear ? (f.close ? 0.82 : 0.19) : 0.77) -
      (spear ? 0 : block * 0.7);
    let hand = [
      (spear ? 28 : 52) + swing * 46 - block * 9,
      (spear ? -33 : -48) - swing * 24 + block * 12,
    ];
    let a = [j ? -15 : 17, -80],
      b = j
        ? hand
        : spear
          ? [hand[0] + 63 * Math.cos(gripAngle), hand[1] + 63 * Math.sin(gripAngle)]
          : [69, -85 + block * (f.guard === 0 ? -48 : f.guard === 2 ? 93 : 9)];
    if (walk && !j) b = [2 + stride * 25, -20];
    let m = joint(a, b, 48, 47, 1);
    limb(a, m, 14, 8, S, A[5 + j]);
    limb(m, b, 11, 7, S, A[7 + j] || '#99613c');
    oval(...a, 14, 13, A[3 + j] || S, null);
    if (A[3 + j]) oval(...a, 18, 15, A[3 + j]);
    if (j && (f.tat || !f.foe)) {
      start(...a);
      path('M1 0Q-2 -3 -3 1C-2 6 6 5 5 0C4 -9 -8 -7 -8 1C-6 10 5 9 9 5', null, '#353f37', 1.65);
      end();
    }
    if (j && f.brace) oval(b[0] - 10, b[1] + 4, 4, 10, gold);
    start(...b, gripAngle);
    if (j && !f.air) weapon(f.weapon.k);
    oval(0, 0, 10, 10, A[9 + j] || S);
    for (let l = -4; l < 7; l += 4) line(l, -7, l, 1, '#704326', 1);
    end();
  }
  arm(0);
  path('M-24 0L-30 -68Q-34 -92 -15 -97L-8 -104L10 -104L25 -93Q44 -83 33 -59L23 -28L23 0Z', A[1] || S);
  path('M-9 -61Q11 -54 17 -64L18 -23 M-6 -49L6 -47M-7 -36L5 -34 M21 -63L31 -60', null, '#653315', 1.15);
  if (f.foe) path('M-19 -96L-10 -98L28 -16L20 -9Z', '#724126');
  start(4, -112, -0.08 + hit * 0.25);
  face(f);
  end();
  if (A[1]) {
    path('M-19 -90Q-1 -59 26 -86M-12 -56Q-3 -48 24 -54M-12 -41Q2 -33 22 -38', null, gold, 2);
    icon('star', 9, -66, 14, gold);
  }
  if (f.ids?.includes(3) && !f.foe) {
    path('M-14 -98Q4 -37 22 -92', null, gold, 2);
    oval(7, -68, 4, 6, gold);
  }
  path('M-25 -12H25L49 31Q2 44 -49 31Z', C);
  for (let i = -2; i <= 2; i++) line(i * 9, -4, i * 15, 34, '#542d1b', 1.4);
  path('M-27 -15H27V-3H-27Z', A[2] || '#6f4325');
  oval(13, -9, 8, 8, gold);
  arm(1);
  end();
  end();
}
