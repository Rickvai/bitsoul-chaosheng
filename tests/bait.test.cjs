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
 out.rejected=out.noStorage=out.aborted=0
 for(let i=0;i<4;i++)for(let slot=0;slot<9;slot++)for(const index of [0,1,2])for(const mode of ['no','early','late','success','skip','hold','touch','cancel','abandon','lost','quota']){
  weightRoll=[.03,.5,.97][index]
  store.clear();reset();historyBook={};site=tab=i;paused=false;dragID=null;t=index*3.36;switchControl(mode!=='hold')
  const g=moonCast(i,slot),pre=bag,preTotal=total,hold=mode==='hold'
  beginLesson(g);earlyGrip(hold?'Space':tapToken)
  const act=()=>{if(mode==='touch'){assert.ok(queuePin(5,880));pinRelease(5)}else tap(hold?'ArrowUp':'Space')}
  advance(()=>age>(mode==='abandon'?2.16:.83))
  if(mode!=='no')act()
  const q=lesson.chum
  assert.equal(!!q,!['no','abandon'].includes(mode),[mode,play,age,g.id,!!lesson.waitGrip])
  const earn=['success','touch','hold','lost','quota'].includes(mode)
  if(q){
   assert.notEqual(q.id,g.id)
   advance(()=>play==='drop'&&q.wet>(mode==='early'?1.25:mode==='late'?3.39:1.82))
   if(mode==='cancel'){assert.ok(queuePin(20,720));clearPin();pinRelease(20)}
   else if(mode!=='skip')act()
   assert.equal(q.chosen,earn,mode)
   assert.ok(q.line===rope)
  }
  advance(()=>play==='fight')
  const f=duel,id=earn?q.id:g.id
  assert.equal(f.idx,id);assert.equal(!!f.inlet,earn)
  assert.equal(bag,pre)
  if(mode==='lost'){
   up();advance(()=>play==='lost',85)
   assert.equal(bag,pre);assert.equal(chumRecord(id),null)
   out.aborted++;continue
  }
  const quota=store.set
  if(mode==='quota')store.set=()=>{throw Error('write blocked')}
  advance(()=>play==='net'||play==='lost',100)
  if(play==='net'){
   advance(()=>landingPass.band===2)
   if(hold)release('Space');else tap('Space')
   advance(()=>play==='won',8)
  }
  const row={i,slot,id,mode,kg:f.kg,win:play==='won',bag:bag-pre,fail:f.fail,mark:!!chumRecord(id),depth:f.inlet?.depth,award:f.shoalPoints}
  out.rows.push(row)
  if(!row.win||row.mark!==earn||row.bag!==1||total-preTotal!==points||mass!==f.kg){out.failure.push(row);store.set=quota;continue}
  if(earn){
   assert.equal(historyBook[g.id],undefined)
   assert.equal(chumCount(),1);assert.equal(row.award,120)
   const r=historyBook[id],mark=r.shoal,prev=points
   chumWin(f,r);assert.equal(prev,points)
   for(const bad of [{side:0},{side:'1'},{kg:-1},{kg:NaN},{kg:r.max+1},{prey:id},{prey:-1},{n:1.1},{n:r.count+1},{depth:0},{depth:port().bed+1}]){
    r.shoal={...mark,...bad};assert.equal(chumRecord(id),null);out.rejected++
   }
   r.shoal=mark
  }
  historyBook={};read();store.set=quota
  if(mode==='quota'){assert.equal(chumRecord(id),null);out.noStorage++}
  else{assert.equal(!!chumRecord(id),earn);out.reload++}
 }
}
new Function(...Object.keys(globals),body+'\n;('+probe.toString()+')()')(...Object.values(globals))

const counts=[out.rows.length,out.aborted,out.failure.length,out.rows.filter(a=>a.mark).length,out.reload,out.rejected,out.noStorage]
console.log('trials incl failure, aborted, failed, marked, reload, rejected, quota',counts,JSON.stringify(out.failure.slice(0,3)))
assert.deepEqual(counts,[1080,108,0,432,972,4752,108])
console.log('PASS hunter transfer on same handline',hash)
