'use strict';
const stage = document.querySelector('#stage'),
  ui = document.querySelector('#ui'),
  notice = document.querySelector('#notice');
const key = 'godborn-seal-1',
  read = () => {
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch {
      return null;
    }
  };
let hero = read(),
  screenName = 'title',
  fight = null,
  mode = 'title',
  page = 0,
  chosen = 0,
  origin = 0,
  phys = 0,
  scrollTop = 0,
  toastT,
  activeTab = '',
  paused = false,
  helpBack = null;
function fit() {
  stage.style.transform =
    'translate(-50%,-50%) scale(' + Math.min(innerWidth / 1280, innerHeight / 720) + ')';
}
window.onresize = fit;
fit();
function toast(s) {
  notice.textContent = s;
  notice.style.opacity = 1;
  clearTimeout(toastT);
  toastT = setTimeout(() => (notice.style.opacity = 0), 2000);
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(hero));
  } catch {
    toast('Storage unavailable. This run will last until you close the game.');
  }
}
function sym(n) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 100 100"><path fill-rule="evenodd" d="' +
    icons[n] +
    '"/></svg>'
  );
}
function btn(t, id, cls = '', disabled = false, style = '') {
  return (
    '<button class="' +
    cls +
    '" data-a="' +
    id +
    '" ' +
    (disabled ? 'disabled' : '') +
    ' style="' +
    style +
    '">' +
    t +
    '</button>'
  );
}
function at(x, y, w, t, id, cls = '', h = 0) {
  return btn(
    t,
    id,
    'at ' + cls,
    false,
    'left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;' + (h ? 'height:' + h + 'px' : ''),
  );
}
function dialog(s, w = 770, cl = '') {
  return (
    '<div class="fill scrim"><div class="panel col ' +
    cl +
    '" style="width:' +
    w +
    'px">' +
    s +
    '</div></div>'
  );
}
function flex(s, cls = '') {
  return '<div class="flex ' + cls + '">' + s + '</div>';
}
function row(s) {
  return '<div class="row">' + s + '</div>';
}
function tag(s) {
  return '<span class="tag">' + s + '</span>';
}
function turn(t) {
  return '<h2>' + t + '</h2>';
}
function title() {
  mode = 'title';
  screenName = 'title';
  fight = null;
  ui.innerHTML =
    '<div class="fill" style="background:linear-gradient(90deg,#45280d50,transparent)"><div class="panel intro col at" style="top:115px;left:82px">' +
    tag('A tale of the hundred winters') +
    '<h1>GODBORN</h1><div class="rule tag">The Broken Seal</div><p class="line">The city bought a century of peace.<br>Tonight the debt falls due.</p>' +
    btn(
      hero ? 'Continue · ' + (hero.ending ? 'Epilogue' : hero.level + 1) + '' : 'Enter the city',
      hero ? 'city' : 'new',
      'red big',
    ) +
    flex(
      (hero ? btn('New story', 'reset', 'grow') : '') +
        btn('How to play', 'help', 'grow') +
        btn(muted ? 'Sound off' : 'Sound on', 'mute'),
    ) +
    '</div></div>';
}
function setup() {
  mode = 'setup';
  ui.innerHTML = dialog(
    row(turn('Who were you before the arena?') + btn('Back', 'title')) +
      '<div class="grid">' +
      origins
        .map(([n, p], i) =>
          btn(
            '<span>' + n + '<small>' + p + '</small></span>',
            'org:' + i,
            'card ' + (i === origin ? 'on' : ''),
          ),
        )
        .join('') +
      '</div>' +
      tag('Build') +
      '<div class="tabs">' +
      ['Balanced', 'Tall · reach & stride', 'Heavy · health & poise']
        .map((n, i) => btn(n, 'body:' + i, phys === i ? 'on' : ''))
        .join('') +
      '</div>' +
      btn('Take the oath', 'begin', 'red'),
    915,
  );
}
function intro() {
  mode = 'intro';
  sound('bell');
  ui.innerHTML = dialog(
    tag('Port Ilyra   /   The last night of summer') +
      '<h1>The ferryman’s coin</h1><p class="line">' +
      origins[hero.origin][2] +
      ' At the foot of your bed lies a clay coin. A small thumbprint stains its edge. Nera used to mark her bread that way.</p><p class="line">Your sister has been dead for a year.</p><p class="line">Outside, the arena bell tolls. A hundred shutters close. On the back of the coin, in her hand, four words.</p><h2><i>“Come before it rings.”</i></h2>' +
      btn('Walk to the forum', 'city', 'red'),
    825,
  );
}
function gameHeader(t) {
  return (
    '<div class="top">' +
    flex(btn('‹ City', 'city') + turn(t)) +
    flex(
      '<b>' +
        hero.coins +
        ' gold</b>' +
        btn('Guide', 'help') +
        btn(muted ? 'Sound off' : 'Sound on', 'mute'),
    ) +
    '</div>'
  );
}
function town() {
  screenName = mode = 'city';
  fight = null;
  paused = false;
  let h = hero,
    l = chapters[h.level],
    a = stats(h);
  ui.innerHTML =
    '<div class="top">' +
    flex('<span class="title">ILYRA</span>' + tag('Day ' + h.day) + '<b>' + h.coins + ' gold</b>') +
    flex(
      '<span>' +
        a.hp +
        ' HP · ' +
        a.sp +
        ' STA</span>' +
        btn('Journal', 'journal') +
        btn('Guide', 'help') +
        btn('Menu', 'title'),
    ) +
    '</div>' +
    [
      [218, 325, 'Forge', 'forge'],
      [640, 267, 'Arena', 'arena'],
      [1094, 327, 'Temple', 'temple'],
      [239, 542, 'Market', 'market'],
      [637, 527, 'Forum', 'forum'],
      [1062, 554, 'Villa', 'bag'],
    ]
      .map(([x, y, n, id]) =>
        at(x - 99, y - 29, 198, n, id, 'cityBtn ' + (id === 'arena' ? 'red' : ''), 57),
      )
      .join('') +
    '<div class="footer row">' +
    flex(
      tag(h.ending ? 'Epilogue' : 'Chapter ' + (h.level + 1)) +
        '<strong>' +
        l[0] +
        '</strong> · ' +
        l[1],
    ) +
    flex(
      btn('Train' + (h.xp ? ' · ' + h.xp : ''), 'train') +
        btn('Equipment', 'bag') +
        btn(h.ending ? 'Enter again' : 'Face ' + l[1], 'arena', 'red'),
    ) +
    '</div>';
}
const menus = {
  market: [
    'The market',
    [
      ['sword', 'Weapons', 'Choose from fourteen families', 'weapons'],
      ['helm', 'Armour', 'Fit each side separately', 'armour'],
      ['ring', 'Relics', 'Trade removable artifacts', 'relics'],
      ['star', 'Under the arch', 'Cursed artifacts', 'black'],
      ['swap', 'Sell equipment', 'Turn spoils into gold', 'sell'],
    ],
  ],
  temple: [
    'Temple of Salt',
    [
      ['star', 'Ink keeper', 'Permanent tattoos · never traded', 'tattoo'],
      ['heart', 'Blessing', 'Gain 50 HP for the next duel · 35 gold', 'bless'],
      ['ring', 'Relic merchant', 'Rings, cuffs and heirlooms', 'relics'],
    ],
  ],
  forum: [
    'The forum',
    [
      ['mask', 'Tavern', 'Learn the next opponent’s secret', 'tavern'],
      ['sword', 'Training court', 'Spend points on attributes', 'train'],
      ['star', 'Chronicle', 'Read the recovered pages', 'journal'],
    ],
  ],
  forge: [
    'The forge',
    [
      ['axe', 'Workbench', 'Repair and temper owned gear', 'smith'],
      ['sword', 'Weapon rack', 'Buy a new weapon', 'weapons'],
      ['helm', 'Armoury', 'Buy armour', 'armour'],
    ],
  ],
};
function menu(id) {
  mode = id;
  let [n, items] = menus[id];
  ui.innerHTML = dialog(
    row(turn(n) + btn('‹ City', 'city')) +
      items
        .map(([i, t, s, k]) =>
          btn(
            sym(i) + '<span>' + t + '<small>' + s + '</small></span>',
            k,
            'card',
            k === 'bless' && hero.bless,
          ),
        )
        .join(''),
    610,
  );
}
function chapter() {
  mode = 'arena';
  let h = hero,
    l = chapters[h.level];
  ui.innerHTML = dialog(
    row(tag('Duel ' + (h.level + 1) + ' / ' + chapters.length) + btn('‹ City', 'city')) +
      '<h1>' +
      l[0] +
      '</h1>' +
      turn(l[1] + ' · ' + l[2]) +
      '<p class="line"><i>“' +
      l[4] +
      '”</i></p><hr>' +
      row(
        '<b>' +
          kinds[l[3]][0] +
          '</b><span>' +
          enemyHP(h.level) +
          ' HP</span><span>Victory · ' +
          reward() +
          ' gold</span>',
      ) +
      '<p>' +
      (h.intel ? l[6] : 'Only one fighter leaves alive. Your progress is saved before the duel.') +
      '</p>' +
      (h.level === 0
        ? '<p class="small">Tap your fighter to open the wheel. Choose the winged foot, then a spot on the ground. Confirm with Move. Get close and strike. End the turn with 3 AP to parry.</p>'
        : '') +
      flex(btn('Equipment', 'bag') + btn('Fight', 'fight', 'red grow')),
    780,
  );
}
function train() {
  mode = 'train';
  let h = hero,
    a = stats(h);
  ui.innerHTML = dialog(
    row(turn('Training court') + btn('‹ City', 'city')) +
      tag(h.xp + ' training points · ' + a.hp + ' HP · ' + a.sp + ' stamina') +
      four
        .map((n, i) =>
          row(
            '<span><b>' +
              n +
              ' ' +
              h.stats[i] +
              '</b><br><small>' +
              [
                'More damage per hit',
                'Longer steps and easier parries',
                'More maximum health',
                'More stamina',
              ][i] +
              '</small></span>' +
              btn('Train +', 'stat:' + i, '', !h.xp),
          ),
        )
        .join('') +
      '<hr><p>Weapon mastery · ' +
      (Object.entries(h.mastery)
        .map(([k, v]) => kinds[k][0] + ' ' + Math.floor(v / 4))
        .join(' · ') || 'No ranks yet') +
      '</p><small>Four hits earn a rank. Each rank adds 2 damage, up to rank 20. Victories earn training points.</small>',
    650,
  );
}
function journal() {
  mode = 'journal';
  ui.innerHTML = dialog(
    row(turn('Nera’s ledger') + btn('‹ City', 'city')) +
      '<div class="scroll col" style="height:430px">' +
      tag(hero.wins + ' victories · ' + hero.losses + ' defeats') +
      '<p>One coin, a thumbprint, and a message from your sister. “Come before it rings.”</p>' +
      chapters
        .slice(0, hero.ending ? 13 : hero.level)
        .map((l) => '<hr><b>' + l[0] + '</b><p>' + l[5] + '</p>')
        .join('') +
      '</div>' +
      btn('Return to the ring', 'arena', 'red'),
  );
}
function help() {
  if (mode !== 'help') helpBack = mode;
  mode = 'help';
  ui.innerHTML = dialog(
    row(turn('Field manual') + btn('Return', 'closehelp', 'red')) +
      '<div class="scroll col" style="height:476px">' +
      [
        [
          'The wheel',
          'Tap your fighter. Swords attack, the sandal moves, the shield guards and the bolt opens tactics. Tap the centre to close. No grid or measured distances.',
        ],
        [
          'Distance',
          'Walk or run, then tap the sand. Check the cost and press Move. Walking preserves stamina. Short weapons punish long spears up close. Pick up a dropped weapon by moving beside it and choosing Take.',
        ],
        [
          'Strikes',
          'Choose a move and tap the body. An injured area takes up to 90% more damage. The green zone is guarded. Select a different limb or strike through it. A heavy hit breaks balance.',
        ],
        [
          'Survival',
          'End with at least 3 AP to react. Tap Parry as the pointer enters the gold segment. One attempt per incoming attack. The window shrinks as foes improve. A guard protects a whole band until your next turn.',
        ],
        [
          'The crowd',
          'Cheer once for stamina. Provoke once to open the opponent’s guard at the cost of a harder incoming blow. Zero balance causes a fall.',
        ],
        [
          'The city',
          'Victory gives gold, two training points and a choice of spoils. Equip your purchases at the villa. Equipment wears down. Only unequipped, removable items can be sold. Tattoos are permanent.',
        ],
        [
          'The oath',
          'A defeat returns you to Ilyra before the duel. City progress saves on this device. Leaving a duel restarts it.',
        ],
      ]
        .map(([n, p]) => '<b>' + n + '</b><p>' + p + '</p>')
        .join('') +
      '</div>',
    840,
  );
}
const shopnames = {
  weapons: 'Weapons',
  armour: 'Armour',
  relics: 'Relics',
  black: 'Black market',
  tattoo: 'Ink keeper',
  bag: 'Villa · Equipment',
  sell: 'Sell gear',
  smith: 'Forge',
};
function itIcon(g) {
  return g.r != null
    ? g.slot === 'Tattoo'
      ? 'star'
      : 'ring'
    : g.n != null
      ? ['helm', 'chest', 'leg'][zone(g.n)]
      : [2, 5, 6, 13].includes(g.k)
        ? 'axe'
        : g.k === 4
          ? 'bow'
          : 'sword';
}
function wornAt(i) {
  return Object.keys(hero.eq).find((k) => hero.eq[k] === i);
}
function details(o) {
  let g = gear(o);
  return (
    g.desc ||
    (g.n != null
      ? 'Protection<br>Cut ' + g.res[0] + '% · Pierce ' + g.res[1] + '%<br>Crush ' + g.res[2] + '%'
      : g.power +
        ' ' +
        ['cut', 'pierce', 'crush'][g.type] +
        ' damage<br>' +
        g.ap +
        ' AP · ' +
        g.cost +
        ' stamina<br>' +
        g.impact +
        ' balance damage<br>' +
        [
          'Close',
          'Short',
          'Short',
          'Long',
          'Ranged',
          'Short',
          'Medium',
          'Ranged',
          'Long',
          'Close',
          'Close',
          'Medium',
          'Medium',
          'Short',
        ][g.k] +
        ' reach' +
        (g.min > 0 ? ' · Blind spot' : '')) +
      '<br>' +
      g.weight.toFixed(1) +
      ' kg · ' +
      o.d +
      '% condition' +
      (o.up ? '<br>Tempered +' + o.up + ' (+' + o.up * 10 + '%)' : '')
  );
}
function ownedList() {
  return ['bag', 'sell', 'smith'].includes(mode);
}
function price(o) {
  return Math.max(1, Math.round((gear(o).price * 0.56 * o.d) / 100));
}
function stock() {
  let own = ownedList(),
    h = hero,
    limit = Math.min(7, 1 + Math.floor(h.level / 2));
  return (
    own ? h.bag.map((o, i) => ({ o, i })) : Object.keys(db).map((id) => ({ o: item(id), i: id }))
  ).filter(({ o, i }) => {
    let g = gear(o),
      cat = g.k != null ? 'Weapons' : g.n != null ? 'Armour' : 'Relics';
    if (own)
      return (
        (!activeTab || activeTab === cat || (activeTab === 'Worn' && wornAt(i))) &&
        (mode !== 'sell' || (!wornAt(i) && g.slot !== 'Tattoo')) &&
        (mode !== 'smith' || !g.desc)
      );
    if (g.t != null && g.t > limit) return false;
    if (mode === 'weapons') return g.k != null && (!activeTab || activeTab === g.family);
    if (mode === 'armour') return g.n != null && (!activeTab || g.slot.startsWith(activeTab));
    if (g.r == null) return false;
    if (mode === 'tattoo') return g.slot === 'Tattoo';
    if (mode === 'black') return g.r >= 12 && g.r <= 16;
    return g.slot !== 'Tattoo' && (g.r < 12 || g.r > 16) && ((g.r + h.day) % 5 !== 0 || g.r === 5);
  });
}
function shop(id, reset = false) {
  if (reset) {
    activeTab = '';
    chosen = 0;
    scrollTop = 0;
  } else scrollTop = ui.querySelector('.grid')?.scrollTop || 0;
  mode = id;
  let h = hero,
    v = stats(h),
    own = ownedList(),
    list = stock(),
    entry = list[chosen] || list[(chosen = 0)],
    opts = own
      ? [
          'Weapons',
          'Armour',
          ...(mode === 'smith' ? [] : ['Relics']),
          ...(mode === 'bag' ? ['Worn'] : []),
        ]
      : id === 'armour'
        ? parts
        : id === 'weapons'
          ? kinds.map((k) => k[0])
          : [];
  let buttons = list
    .map(({ o, i }, j) => {
      let g = gear(o);
      return btn(
        sym(itIcon(g)) +
          '<span>' +
          g.name +
          '<small>' +
          (!own
            ? g.price + ' gold · ' + g.slot
            : id === 'sell'
              ? price(o) + ' gold'
              : (wornAt(i) ? 'Equipped · ' : '') + (g.desc ? g.slot : o.d + '% condition')) +
          '</small></span>',
        'choose:' + j,
        'card ' + (chosen === j ? 'on' : ''),
      );
    })
    .join('');
  let right = '<p>No items available.</p>';
  if (entry) {
    let { o, i } = entry,
      g = gear(o),
      used = wornAt(i),
      perm = g.slot === 'Tattoo',
      actions = '';
    if (!own)
      actions =
        g.desc && h.bag.some((v) => v.id === g.id)
          ? tag('Already owned')
          : btn(
              perm ? 'Inscribe forever · ' + g.price : 'Buy · ' + g.price + ' gold',
              'buy',
              'red',
              h.coins < g.price,
            );
    else if (id === 'sell') actions = btn('Sell · ' + price(o) + ' gold', 'sellone', 'red');
    else if (id === 'smith')
      actions =
        btn(
          'Repair · ' + repairCost(o) + ' gold',
          'repair',
          '',
          o.d === 100 || h.coins < repairCost(o),
        ) +
        btn(
          o.up >= 3 ? 'Fully tempered' : 'Temper · ' + (o.up + 1) * 48 + ' gold',
          'temper',
          'red',
          o.up >= 3 || h.coins < (o.up + 1) * 48,
        );
    else if (perm) actions = tag('Permanent ink');
    else if (used)
      actions = btn(
        g.slot === 'Weapon' ? 'Active weapon' : 'Unequip',
        'unwear',
        '',
        g.slot === 'Weapon',
      );
    else if (['Anklet', 'Ring', 'Bracelet', 'Earring'].includes(g.slot))
      actions = flex(btn('Wear left', 'wear:L', 'grow') + btn('Wear right', 'wear:R', 'grow'));
    else actions = btn('Equip', 'wear', 'red');
    right =
      '<span class="seal">' +
      sym(itIcon(g)) +
      '</span>' +
      tag(g.slot) +
      (used ? '<small>Equipped · ' + used + '</small>' : '') +
      turn(g.name) +
      '<p>' +
      details(o) +
      '</p>' +
      actions;
  }
  ui.innerHTML =
    '<div class="fill" style="background:#f9e4c0f5">' +
    gameHeader(shopnames[id]) +
    '<div class="col" style="padding:16px 27px;height:644px">' +
    row(
      (opts.length
        ? '<select id="filter"><option value="">All items</option>' +
          opts
            .map((n) => '<option ' + (n === activeTab ? 'selected' : '') + '>' + n + '</option>')
            .join('') +
          '</select>'
        : tag(id === 'tattoo' ? 'Permanent · cannot be sold' : 'Stock changes each day')) +
        '<span>' +
        v.hp +
        ' HP · ' +
        v.sp +
        ' STA · ' +
        v.kg.toFixed(1) +
        ' kg worn</span>' +
        flex(
          btn('Equip', 'bag') +
            btn('Sell', 'sell') +
            btn('Market', 'market') +
            btn('Arena', 'arena', 'red'),
        ),
    ) +
    '<div class="flex grow" style="min-height:0;align-items:stretch"><div class="grid scroll grow">' +
    (buttons || '<p>Nothing here. Try another filter or unequip an item.</p>') +
    '</div><div class="detail col">' +
    right +
    '</div></div></div></div>';
  ui.querySelector('.grid').scrollTop = scrollTop;
}
function repairCost(o) {
  return Math.ceil((100 - o.d) * gear(o).price * (hero.origin === 3 ? 0.002 : 0.004));
}
function trade(a, v) {
  let e = stock()[chosen];
  if (!e) return;
  let { o, i } = e,
    g = gear(o),
    h = hero;
  if (a === 'buy') {
    if (h.coins < g.price) return;
    if (g.slot === 'Tattoo' && v !== 'yes') {
      ui.innerHTML = dialog(
        turn(g.name) +
          '<p>This ink stays with you forever. It cannot be removed or sold.</p>' +
          flex(btn('Back', 'tattoo') + btn('Confirm · ' + g.price + ' gold', 'buy:yes', 'red')),
      );
      return;
    }
    h.coins -= g.price;
    h.bag.push(o);
    if (g.slot === 'Tattoo') h.eq[g.name] = h.bag.length - 1;
    toast(g.slot === 'Tattoo' ? 'Ink bound' : 'Purchased · Equip at the villa');
  } else if (a === 'sellone' && !wornAt(i) && g.slot !== 'Tattoo') {
    h.coins += price(o);
    h.bag.splice(i, 1);
    for (let k in h.eq) if (h.eq[k] > i) h.eq[k]--;
  } else if (a === 'wear') {
    h.eq[g.slot + (v || '')] = i;
    toast(g.name + ' equipped');
  } else if (a === 'unwear' && g.slot !== 'Weapon' && g.slot !== 'Tattoo') delete h.eq[wornAt(i)];
  else if (a === 'repair') {
    h.coins -= repairCost(o);
    o.d = 100;
  } else if (a === 'temper') {
    h.coins -= 48 * ++o.up;
  }
  sound('buy');
  save();
  shop(mode);
}
function act(id) {
  let [a, v] = id.split(':'),
    h = hero;
  wake();
  sound();
  if (a === 'mute') {
    muted = !muted;
    try {
      localStorage.setItem('seal-muted', muted ? '1' : '0');
    } catch {}
    if (muted) silence();
    else wake();
    if (fight) return pauseMenu();
    if (mode === 'title') title();
    else if (shopnames[mode]) shop(mode);
    else town();
    return;
  }
  if (a === 'help') return help();
  if (a === 'closehelp') {
    if (fight) return pauseMenu();
    if (shopnames[helpBack]) return shop(helpBack);
    return helpBack === 'title' ? title() : town();
  }
  if (fight) return duelAct(a, v);
  if (shopnames[a]) return shop(a, true);
  if (menus[a]) return menu(a);
  switch (a) {
    case 'title':
      title();
      break;
    case 'reset':
      ui.innerHTML = dialog(
        turn('Start a new story?') +
          '<p>Your current story will be replaced when you take the oath.</p>' +
          flex(btn('Cancel', 'title') + btn('New story', 'new', 'red')),
      );
      break;
    case 'new':
      setup();
      break;
    case 'org':
      origin = +v;
      setup();
      break;
    case 'body':
      phys = +v;
      setup();
      break;
    case 'begin':
      hero = newHero(origin, phys);
      save();
      intro();
      break;
    case 'city':
      town();
      break;
    case 'arena':
      chapter();
      break;
    case 'train':
      train();
      break;
    case 'stat':
      if (h.xp > 0) {
        h.stats[v] += h.origin === 0 && !h.training ? 2 : 1;
        h.training++;
        h.xp--;
        save();
        train();
      }
      break;
    case 'journal':
      journal();
      break;
    case 'choose':
      chosen = +v;
      shop(mode);
      break;
    case 'tavern':
      h.intel = true;
      save();
      ui.innerHTML = dialog(
        tag('At the Salt Cup') +
          turn(chapters[h.level][1]) +
          '<p>' +
          chapters[h.level][6] +
          '</p>' +
          flex(btn('‹ City', 'city') + btn('Arena', 'arena', 'red')),
      );
      break;
    case 'bless':
      if (h.coins < 35) return toast('You need 35 gold');
      h.coins -= 35;
      h.bless = true;
      save();
      town();
      toast('Blessed · 50 extra HP for the next duel');
      break;
    case 'fight':
      startFight();
      break;
    default:
      if (shopnames[mode]) trade(a, v);
  }
}
ui.onclick = (e) => {
  let b = e.target.closest('button');
  if (b && !b.disabled) act(b.dataset.a);
};
ui.onchange = (e) => {
  if (e.target.id === 'filter') {
    activeTab = e.target.value;
    chosen = 0;
    ui.querySelector('.grid').scrollTop = 0;
    shop(mode);
  }
};
window.backGame = () => {
  if (mode === 'help') act('closehelp');
  else if (fight) {
    if (paused) duelAct('resume');
    else if (!fight.busy) pauseMenu();
  } else if (mode === 'title' || mode === 'city') title();
  else if (hero) town();
  else title();
};
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') backGame();
  if (e.code === 'Space' && fight?.qte) parry();
});
