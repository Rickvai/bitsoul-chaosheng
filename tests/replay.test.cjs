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
 for(let i=0;i<4;i++){
   store.clear();reset();historyBook={};site=tab=i;paused=false;dragID=null;switchControl(true)
   const g=moonCast(i,0)
   assert.ok(![chumMain[i],chumSecond[i]].includes(g.id))
   for(let n=0;n<6;n++){
     weightRoll=[.7,.5,.3,.32,.89,.95][n]
     beginLesson({...g,repeatBait:true});earlyGrip(tapToken)
     advance(()=>!!canAmbush())
     const id=lesson.chum.id
     assert.equal(id,n%2===0?chumMain[i]:chumSecond[i])
     const before=chumRecord(id),prev=bag
     tap('Space')
     advance(()=>play==='bite'&&age>.18);tap('Space')
     advance(()=>play==='net',90);advance(()=>landingPass.band===2);tap('Space')
     advance(()=>play==='won',10)
     assert.equal(duel.shoalPoints,n<2?120:65);assert.equal(bag,prev+1)
     const kg=duel.kg
     historyBook={};read()
     assert.equal(chumRecord(id).n,1+Math.floor(n/2))
     assert.equal(chumRecord(id).kg,Math.max(before?.kg||0,kg))
     assert.equal(chumCount(),Math.min(n+1,2))
     out.rows.push({id,kg,best:chumRecord(id).kg,n:chumRecord(id).n,award:duel.shoalPoints})
   }
 }
}
new Function(...Object.keys(globals),body+'\n;('+probe.toString()+')()')(...Object.values(globals))
assert.equal(new Set(out.rows.map(r=>r.id)).size,8)
assert.equal(out.rows.length,24)
console.log('PASS 24 consecutive landings, 8 hunters, 16 repeat bonuses, best retained and replaced',hash)
