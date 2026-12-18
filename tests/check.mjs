import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const element = {
  style: {},
  getContext() {
    return new Proxy({}, { get: () => () => {} });
  },
  querySelector() {
    return { scrollTop: 0 };
  },
  getBoundingClientRect() {
    return { left: 0, top: 0, width: 1280, height: 720 };
  },
};
const world = {
  console,
  performance,
  innerHeight: 720,
  innerWidth: 1280,
  document: { querySelector: () => element, addEventListener() {} },
  window: {},
  Image: class {},
  Path2D: class {
    arc() {}
    lineTo() {}
    moveTo() {}
    closePath() {}
    ellipse() {}
  },
  requestAnimationFrame() {},
  setTimeout(cb) {
    queueMicrotask(cb);
  },
  clearTimeout() {},
  localStorage: {
    getItem() {
      return null;
    },
    setItem() {},
  },
  assert,
};
vm.createContext(world);
for (const file of ['data', 'sound', 'art', 'game', 'battle', 'render'])
  vm.runInContext(fs.readFileSync('web/' + file + '.js', 'utf8'), world, { filename: file });
await vm.runInContext(
  `(async()=>{
assert.equal(slots.length,17)
assert.equal(Object.values(db).filter(g=>g.k!=null).length,112)
act('new');act('begin');act('city');act('market');act('weapons');act('buy');act('bag');
assert.equal(hero.bag.length,4)
act('sell');act('sellone');assert.equal(hero.bag.length,3)
hero.coins=500;act('tattoo');act('buy');act('buy:yes');act('sell')
assert(!stock().some(e=>gear(e.o).slot==='Tattoo'))
act('arena');act('fight')
scene(performance.now())
assert(!legal(fight.p,fight.p.weapon,dist()))
fight.move=1;await travel(11.8);assert(legal(fight.p,fight.p.weapon,dist()))
attackMenu(1);targetView();let before=fight.e.hp;await strike();assert(fight.e.hp<before)
await enemyTurn();assert.equal(fight.round,2)
assert.equal(fight.ap,10)
for(let i=0;i<chapters.length;i++){
 hero.level=i;startFight();scene(performance.now())
 fight.sub=0;wheel();fight.p.x=11.9;fight.e.hp=1;attackMenu(1);fight.part=11
 await strike();await Promise.resolve()
 assert(fight.ended);loot(0)
}
assert(hero.ending);assert.equal(hero.wins,13)
console.log('Equipment, tattoos, movement, attacks, turns and all 13 victory transitions passed.')
// Play a second campaign using actions and ordinary damage. No direct stat or HP changes.
let seed=335;Math.random=()=>((seed=seed*16807%2147483647)-1)/2147483646
act('new');act('org:5');act('begin');act('city')
for(let level=0;level<chapters.length;level++){
 assert.equal(hero.level,level)
 while(hero.xp)act('stat:'+(hero.xp%2===0?'0':'2'))
 act('weapons')
 let candidates=stock().map(({o},i)=>({g:gear(o),i})).filter(({g})=>g.k===1&&g.price<=hero.coins&&!hero.bag.some(v=>v.id===g.id))
 if(candidates.length){
  let it=candidates.pop()
  act('choose:'+it.i);act('buy');act('bag');act('choose:'+(hero.bag.length-1));act('wear')
 }
 act('arena');act('fight')
 for(let t=0;t<24&&!fight.ended;t++){
  let p=fight.p
  if(!legal(p,p.weapon,dist())){
   fight.move=1
   await travel(fight.e.x+Math.sign(p.x-fight.e.x)*.85)
  }
  while(!fight.ended&&fight.ap>=4&&p.sp>=9&&legal(p,p.weapon,dist())){
   attackMenu(1)
   assert(fight.target)
   fight.part=fight.e.guard===0?11:0
   await strike()
  }
  if(!fight.ended)await enemyTurn()
 }
 assert(fight.ended&&fight.p.hp>0,chapters[level][1])
 await Promise.resolve()
 console.log(chapters[level][1],fight.round,'rounds',fight.p.hp,'HP')
 loot(1)
 act("bag");act("choose:"+(hero.bag.length-1));act("wear")
}
assert(hero.ending)
})()`,
  world,
);
