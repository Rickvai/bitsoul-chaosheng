'use strict'
const assert=require('node:assert/strict')
const {readFileSync:read}=require('node:fs')
const {createHash}=require('node:crypto')
const src=read('dist/index.html','utf8')
const hash=createHash('sha256').update(src).digest('hex')
const body=src.split('<script>').at(-1).split('</script>')[0]
assert.ok(body.includes('function chaseLure'))
const events={},store=new Map(),node={getContext:()=>({}),addEventListener(){},decode:()=>new Promise(()=>{})}
const window={addEventListener(k,v){events[k]=v}}
const out={sha:hash,rows:[],failure:[],fallback:0,reload:0}
const globals={highWater:process.env.TIDE==='flood',store,window,parent:window,geometry:require('./mouth.json'),Path2D:class{ellipse(){} moveTo(){} quadraticCurveTo(){} lineTo(){}},document:{addEventListener(){},querySelector:()=>node},Image:class{decode(){return node.decode()}},location:{protocol:'file:'},localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)},Math:Object.assign(Object.create(Math),{random:()=>.5}),out,events,assert}
function probe(){
 applyTide(highWater)
 floodAtlas={naturalWidth:2016}
 atlas={naturalWidth:1774};extraAtlas={naturalWidth:1254};swimmer=true
 for(let j=0;j<36;j++)mouthPoints[j]=geometry[j].nose
 muted=true
 const press=code=>events.keydown({code,preventDefault(){}}),release=code=>events.keyup({code})
 const tap=k=>{press(k);release(k)}
 const advance=(pred,secs=55)=>{
  for(let i=0;i<secs/step&&!pred();i++)stepGame(step)
  assert.ok(pred(),JSON.stringify({play,age,level,flavor,site,selected,notice,deep,report}))
 }

 let weightRoll
 Math.random=()=>weightRoll
 for(let i=0;i<4;i++)for(let slot=0;slot<9;slot++)for(let roll of [.04,.5,.96])for(let mode of ['strike','early','skip','cancel']){
  weightRoll=roll
  store.clear();reset();historyBook={};site=tab=i;paused=false;dragID=null;t=0;switchControl(true)
  const before=bag,goal=moonCast(i,slot)
  beginLesson(goal);earlyGrip(tapToken)
  advance(()=>play==='nibble'&&age>.18)
  const first=pullSignal()
  assert.equal(first?.state,'ready');assert.equal(first.kind,'bite')
  if(mode==='early'){tap('Space');assert.equal(pullSignal().state,'early')}
  advance(()=>play==='bite')
  assert.equal(pullSignal().state,'now')
  paused=true;assert.equal(pullSignal(),null);paused=false
  if(mode==='strike'){tap('Space');assert.equal(pullSignal().state,'hit')}
  if(mode==='cancel'){assert.ok(queuePin(44,720));clearPin();pinRelease(44)}
  advance(()=>play==='fight')
  assert.equal(!!duel.pulseSet,mode==='strike')
  assert.equal(!!duel.struck,false)
  if(mode==='strike'){
   advance(()=>onReturn(duel))
   assert.equal(pullSignal().kind,'turn');assert.equal(pullSignal().state,'now')
   tap('Space')
   assert.equal(pullSignal().state,'hit')
  }
  advance(()=>play==='net',100)
  advance(()=>landingPass.band===2)
  assert.equal(pullSignal().kind,'net');assert.equal(pullSignal().state,'now')
  if(mode!=='skip'){tap('Space');assert.equal(pullSignal().state,'hit')}
  advance(()=>play==='won')
  assert.equal(duel.finish,mode==='skip'?0:90)
  assert.equal(!!duel.assistedNet,mode==='skip')
  assert.equal(pullSignal(),null)
  assert.equal(historyBook[goal.id].count,1);assert.equal(bag-before,1)
  out.rows.push({i,slot,id:goal.id,roll,mode,kg:duel.kg,active:!!duel.pulseSet,lift:!!duel.liftBack?.took,net:duel.finish})
 }
}
new Function(...Object.keys(globals),body+'\n;('+probe.toString()+')()')(...Object.values(globals))
assert.deepEqual([out.rows.length,out.rows.filter(a=>a.active).length,out.rows.filter(a=>a.lift).length,out.rows.filter(a=>a.net===90).length],[432,108,108,324])
console.log('PASS 36 fish, 3 weights, 432 first voyages, 108 each hit / early / cancel / skip, pauses and physical pickups',hash)
