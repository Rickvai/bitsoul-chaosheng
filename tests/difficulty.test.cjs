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

 const stats={}
 for(const mode of ['idle','mash','spam','net','bite','turn','bite+turn','turn+net','bite+net','all','late']){
  const s=stats[mode]={won:0,lost:0,anyTurn:0,bite:0,turn:0,net:0,examples:[],uncredited:0}
  for(let i=0;i<4;i++)for(let slot=0;slot<9;slot++)for(const roll of [.04,.5,.96]){
   store.clear();reset();historyBook={};site=tab=i;paused=false;dragID=null;t=roll*8.42;switchControl(true)
   Math.random=()=>roll
   const goal=moonCast(i,slot)
   historyBook[goal.id]={count:1,max:.1}
   const before=bag,prior=JSON.stringify(historyBook)
   beginLesson(goal);earlyGrip(tapToken)
   let ticks=0,last='',elapsed=0,turnAvailable=false
   while(play!=='won'&&play!=='lost'&&++ticks<150/step){
    stepGame(step)
    if(!['nibble','bite','fight','net'].includes(play))continue
    if(play==='fight'&&onReturn(duel))turnAvailable=true
    if(mode==='spam'&&ticks%60===0)tap('Space')
    if(mode==='mash'&&ticks%15===0)tap('Space')
    if(mode==='idle'||mode==='mash')continue
    const sig=pullSignal()
    if(sig?.state!=='now'){elapsed=0;continue}
    if(last===sig.kind)continue
    if(mode!=='all'&&mode!=='late'&&!mode.includes(sig.kind))continue
    elapsed+=step
    if(elapsed>=(mode==='late'?.63:.26)){tap('Space');last=sig.kind;elapsed=0}
   }
   assert.ok(['won','lost'].includes(play),JSON.stringify({mode,play,i,slot,roll}))
   const active=!!duel.pulseSet,lift=!!duel.liftBack?.took,net=duel.finish>0
   s[play]++;s.anyTurn+=+turnAvailable;s.bite+=+active;s.turn+=+lift;s.net+=+net
   if(play==='lost'){
    assert.equal(before,bag)
    assert.equal(prior,JSON.stringify(historyBook))
    if(s.examples.length<3)s.examples.push([i,slot,roll,active,lift,net,notice])
   } else if(+active+ +lift+ +net<2)s.uncredited++
  }
  console.log(mode,'caught',s.won,'lost',s.lost)
 }
 out.stats=stats
}
new Function(...Object.keys(globals),body+'\n;('+probe.toString()+')()')(...Object.values(globals))

for(const [mode,s] of Object.entries(out.stats)){
 const target=['all','bite+net','bite+turn','turn+net','late'].includes(mode)?108:0
 assert.equal(s.won,target,mode)
 assert.equal(s.lost,108-target,mode)
 assert.equal(s.uncredited,0,mode)
 assert.equal(s.anyTurn,108,mode)
}
console.log('PASS 1188 returning casts, including idle, repeated taps and one-miss recovery')
