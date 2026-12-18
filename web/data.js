// GODBORN · The Broken Seal
const chapters = [
  [
    'The Quay',
    'Dorian',
    'Dock runner',
    3,
    'The ferryman gave me your last coin. He said I should give it back when you die.',
    'A clay coin rolls out of his fist. It bears your own face. Beneath the stands, someone is striking a bell. You hear it twice.',
    'Spears have a blind spot. Get inside his reach.',
  ],
  [
    'The Bread Gate',
    'Lyra',
    'Deserter',
    0,
    'They tell us the bell is for the dead. Listen after it stops.',
    'For a moment the whole crowd mouths the same three words. “One more year.” Your sister Nera is watching from the empty royal box. She drowned last spring.',
    'A dagger is quick. Keep her at the tip of your blade.',
  ],
  [
    'The Iron Oath',
    'Brontes',
    'Legionary',
    5,
    'I buried Nera. You saw me close the vault. That is no child up there.',
    'Under his breastplate lies a page from the civic ledger. Nera signed for a hundred years of life for the city. The price was a hundred deaths in the ring.',
    'Heavy armour covers his middle. Aim for an exposed limb.',
  ],
  [
    'The Victor',
    'Cassia',
    'City champion',
    1,
    'Your sister never signed. I held the seal. I sold us another winter.',
    'She leaves a thumb of red wax on your sword. The city gate swings open onto a stone labyrinth. The cheering stops at the threshold.',
    'Break her balance with a kick before striking.',
  ],
  [
    'No Thread',
    'Asterion',
    'Minotaur',
    6,
    'Why do men who build a prison always put my name above the door?',
    'A child’s chalk line runs along the walls. You follow it to a room full of bronze faces, each one breathing in time with the bell.',
    'Brace or jump when the bull charges.',
  ],
  [
    'The Forge',
    'Hephaestus',
    'God of the forge',
    5,
    'I cast their faces. Kronos made the tongues. Do you want to know whose voice he chose?',
    'The hammer falls silent. In its dented head you find Nera’s tuning fork. She was building something to unmake the bell.',
    'His hammer sends a ground wave. Jump before ending your turn.',
  ],
  [
    'A Stolen Step',
    'Hermes',
    'Keeper of roads',
    0,
    'I carried her across the river. She came back of her own accord.',
    'A knot in the cord around his ankle holds a message. “Do not buy me back. Open the doors.”',
    'He crosses behind you. A longer weapon may miss at close range.',
  ],
  [
    'The Red Field',
    'Ares',
    'God of war',
    2,
    'They wanted peace. I merely showed them how to keep the fighting out of sight.',
    'Under the sand you find an older arena, then another beneath it. Your city has bought its peace many times over.',
    'Every round feeds his rage. Fight quickly.',
  ],
  [
    'The Witness',
    'Athena',
    'Goddess of strategy',
    3,
    'Each time you repeat a stroke you tell me what you fear.',
    'On the back of her shield, a map of the dead. The streets match your own, down to the cracked step beside your door.',
    'She reads your last strike. Alternate moves and targets.',
  ],
  [
    'The Drowned Stairs',
    'Poseidon',
    'Lord of the sea',
    8,
    'I gave her the river. She made it run backwards.',
    'The flood recedes. A hundred sets of wet footprints lead uphill, all but one too faint to follow.',
    'Rising water drains stamina. Save enough to rest.',
  ],
  [
    'The Debt',
    'Hades',
    'Lord of the dead',
    9,
    'She took my keys. The dead are leaving faster than I can name them.',
    'Nera waits beyond his throne, holding open a door with both hands. “Strike the bell,” she says. “Twice for the dead. Once for us.”',
    'His fallen champions strike again. Keep three AP for a reaction.',
  ],
  [
    'The High Court',
    'Zeus',
    'King of Olympus',
    7,
    'Break that promise and your people will grow old. They will never forgive you.',
    'Olympus splits at the third note. The wax seal drops from the sky, and time itself stoops to pick it up.',
    'Lightning falls at random marked points. Leave the red arcs.',
  ],
  [
    'The Last Hour',
    'Kronos',
    'Father of time',
    9,
    'I can put you both back on the quay. She need never step into the boat. Give me one small year.',
    'You let the coin fall. For the first time in a century, the bell gives no answer. Nera opens the last door. Dawn finds you alone at the quay, watching a child measure his new height against a post.',
    'Every third round he recovers part of his lost health. Save a strong combination.',
  ],
];
const origins = [
  ['Freedman', 'Double the first training gain', 'A broken collar and the name you chose.'],
  ['Veteran', 'Two mastery ranks with blades', 'You survived the ash coast.'],
  ['Thief', '+2 agility', 'A fast hand earns its bread.'],
  ['Smith', 'Half-price repairs', 'Your mother taught you the weight of iron.'],
  ['Noble', '+240 gold', 'The family ring bought your entry.'],
  ['Highlander', '+3 strength', 'You grew up carrying stone.'],
  ['Oracle', 'Ember tattoo', 'The ink still remembers the altar.'],
  ['Exile', 'An heirloom spear', 'You kept the spear that closed the gate.'],
];
// family, base, min, reach, stamina, AP, impact, weight, damage type
const kinds = [
  ['Dagger', 24, 0, 1.2, 5, 3, 7, 1, 1],
  ['Gladius', 34, 0, 1.9, 9, 4, 13, 2, 0],
  ['Axe', 45, 0.5, 2, 13, 5, 24, 4, 0],
  ['Spear', 39, 1.3, 3.8, 11, 5, 15, 3, 1],
  ['Bow', 36, 3, 12, 13, 5, 9, 2, 1],
  ['Maul', 61, 0.6, 2.2, 21, 7, 41, 7, 2],
  ['Labrys', 57, 0.6, 2.5, 18, 6, 32, 6, 0],
  ['Javelin', 33, 1.5, 10, 13, 4, 12, 2, 1],
  ['Trident', 46, 1, 3.3, 14, 5, 19, 4, 1],
  ['Sickle', 31, 0, 1.6, 7, 4, 12, 1, 0],
  ['Cestus', 21, 0, 1, 4, 3, 16, 1, 2],
  ['Spatha', 41, 0.3, 2.4, 11, 5, 15, 3, 0],
  ['Flail', 43, 0.5, 2.6, 15, 5, 31, 4, 2],
  ['Club', 33, 0, 1.9, 10, 4, 25, 3, 2],
];
const metals = ['Ash', 'Bronze', 'Iron', 'Steel', 'Obsidian', 'Sunforged', 'Titan', 'Divine'];
const slots = [
  'Head',
  'Chest',
  'Waist',
  ...['Shoulder', 'Upper arm', 'Forearm', 'Hand', 'Thigh', 'Shin', 'Foot'].flatMap((n) => [
    n + ' L',
    n + ' R',
  ]),
];
const parts = [
  'Head',
  'Chest',
  'Waist',
  'Shoulder',
  'Upper arm',
  'Forearm',
  'Hand',
  'Thigh',
  'Shin',
  'Foot',
];
const zone = (i) => (i === 0 ? 0 : i < 9 ? 1 : 2);
const four = ['Strength', 'Agility', 'Vitality', 'Endurance'];
const relicList = [
  ['Hermes’ Whisper', 'Earring', 'Jump across a nearby rival for 2 AP.'],
  ['Titan’s Grip', 'Bracelet', 'Heavy strikes cost 1 less AP.'],
  ['Mark of Ares', 'Tattoo', 'Each hit restores 5 stamina.'],
  ['Medusa’s Eye', 'Necklace', 'See the enemy’s intended target.'],
  ['Shadow Step', 'Anklet', 'Double your stride with every step.'],
  ['Prometheus’ Chain', 'Bracelet', 'Thrown weapons fly back immediately.'],
  ['Blood Pact', 'Tattoo', 'Spend health for missing stamina.'],
  ['Atlas’ Burden', 'Ring', 'Resist all knockback.'],
  ['Echo of Time', 'Earring', 'Reclaim 3 AP once per fight.'],
  ['Hades’ Coin', 'Necklace', 'Survive a killing blow once per fight.'],
  ['Wings of Icarus', 'Tattoo', 'Jumping costs 1 AP.'],
  ['Achilles’ Trail', 'Anklet', 'Movement powers the next hit.'],
  ['Berserker', 'Ring', '+50% damage, but take 40% more.'],
  ['Blind Oracle', 'Talisman', 'Double critical damage, 20% miss chance.'],
  ['Mountain Heart', 'Belt', '+60% health, 30% shorter stride.'],
  ['The Undertaker', 'Talisman', 'Drain 20% of damage. Rest restores less energy.'],
  ['Hermes’ Debt', 'Ring', '+3 AP. Actions use 50% more stamina.'],
  ['Ember', 'Tattoo', 'Your first strike each turn burns for 12 more.'],
  ['Nera’s Knot', 'Belt', 'Gain 25 health and 10 stamina.'],
];
const db = {};
kinds.forEach(([family, power, min, max, cost, ap, impact, weight, type], k) =>
  metals.forEach((m, t) => {
    const id = 'w' + k + '-' + t;
    db[id] = {
      id,
      k,
      t,
      name: m + ' ' + family,
      family,
      slot: 'Weapon',
      price: 40 + 55 * t + t * t * 9 + k * 3,
      power: power + 7 * t,
      min,
      max,
      cost,
      ap,
      impact,
      weight: weight + t * 0.13,
      type,
    };
  }),
);
slots.forEach((slot, n) =>
  metals.forEach((m, t) => {
    let id = 'a' + n + '-' + t,
      weight = [1, 3, 1, 0.9, 0.5, 0.5, 0.4, 1, 0.9, 0.5][parts.findIndex((p) => slot.startsWith(p))];
    db[id] = {
      id,
      n,
      t,
      slot,
      name: (t ? m : 'Leather') + ' ' + slot,
      price: 18 + t * 20 + Math.floor(weight * 6),
      weight: weight * (1 + t * 0.26),
      res: [12 + t * 6, 9 + t * 5, 7 + t * 4].map((x, i) => x + (t % 3 === i ? 8 : 0)),
    };
  }),
);
relicList.forEach(([name, slot, desc], r) => {
  let id = 'r' + r;
  db[id] = { id, r, name, slot, desc, price: r === 18 ? 65 : 125 + (r % 6) * 28, weight: 0 };
});
function item(id) {
  return { id, d: 100, up: 0 };
}
const gear = (o) => db[o.id],
  clamp = (x, a, b) => Math.max(a, Math.min(b, x)),
  pick = (a) => a[Math.floor(Math.random() * a.length)];
function newHero(origin = 0, body = 0) {
  return {
    origin,
    body,
    level: 0,
    coins: origin === 4 ? 470 : 230,
    bag: [
      item('w1-0'),
      item('w7-0'),
      item('r18'),
      ...(origin === 7 ? [item('w3-2')] : []),
      ...(origin === 6 ? [item('r17')] : []),
    ],
    eq: { Weapon: 0, Belt: 2, ...(origin === 6 ? { Tattoo: 3 } : {}) },
    stats: [origin === 5 ? 3 : 0, origin === 2 ? 2 : 0, 0, 0],
    xp: 0,
    mastery: { 1: origin === 1 ? 8 : 0 },
    day: 1,
    intel: false,
    bless: false,
    wins: 0,
    losses: 0,
    training: 0,
    story: 0,
    ending: false,
  };
}
function equipped(h) {
  return Object.values(h.eq)
    .map((i) => h.bag[i])
    .filter(Boolean);
}
function stats(h) {
  let worn = equipped(h),
    ids = worn.map((o) => gear(o).r),
    has = (r) => ids.includes(r),
    kg = worn.reduce((s, o) => s + gear(o).weight, 0);
  let [str, agi, vit, end] = h.stats;
  return {
    ids,
    kg,
    str,
    agi,
    hp: Math.round(
      (320 + vit * 24 + 12 * h.level + (has(18) ? 25 : 0) + (h.body === 2 ? 40 : 0)) *
        (has(14) ? 1.6 : 1),
    ),
    sp: 110 + end * 12 + (has(18) ? 10 : 0),
    ap: 10 + (has(16) ? 3 : 0),
    stride:
      Math.max(0.6, 1.25 + agi * 0.08 - kg * 0.017 + [0, 0.18, -0.09][h.body]) *
      (has(4) ? 2 : 1) *
      (has(14) ? 0.7 : 1),
    reach: h.body === 1 ? 0.18 : 0,
    stability: 100 + Math.floor(kg) + (h.body === 2 ? 30 : 0),
  };
}
