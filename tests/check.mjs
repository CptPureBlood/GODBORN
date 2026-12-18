import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const element={style:{},getContext(){return new Proxy({},{get:()=>()=>{}})},querySelector(){return {scrollTop:0}},getBoundingClientRect(){return {left:0,top:0,width:1280,height:720}}}
const world={console,performance,innerHeight:720,innerWidth:1280,document:{querySelector:()=>element,addEventListener(){}},window:{},Image:class{},Path2D:class{arc(){} lineTo(){} moveTo(){} closePath(){} ellipse(){}},requestAnimationFrame(){},setTimeout(cb){queueMicrotask(cb)},clearTimeout(){},localStorage:{getItem(){return null},setItem(){}},assert}
vm.createContext(world)
for(const file of ['data','sound','art','game','battle','render'])vm.runInContext(fs.readFileSync('web/'+file+'.js','utf8'),world,{filename:file})
await vm.runInContext(`(async()=>{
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
})()`,world)
