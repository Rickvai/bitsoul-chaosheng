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
 const invalid=[]
 for(let i=0;i<4;i++)for(let slot=0;slot<9;slot++)for(const index of [0,1,2])for(const mode of ['skip','premature','late','start','middle','last','hold','lost','wrong','cancel','quota']){
  weightRoll=[.03,.5,.97][index]
  store.clear();reset();historyBook={};site=tab=i;paused=false;dragID=null;t=index*3.36;switchControl(mode!=='hold')
  const g=moonCast(i,slot)
  historyBook[g.id]={count:1,max:.1}
  const pre=bag,preTotal=total
  beginLesson({...g,runBook:true});earlyGrip(mode==='hold'?'Space':tapToken)
  const r=lesson.runSea,key=r.sign<0?'ArrowLeft':'ArrowRight',wrong=r.sign<0?'ArrowRight':'ArrowLeft'
  advance(()=>age>.83)
  tap(mode==='wrong'?wrong:key)
  advance(()=>play==='bite')
  const q=tandemRig()
  assert.equal(!!q,mode!=='wrong')
  if(q){
   assert.equal(twinMouth(q,q.open-.0001),false);assert.equal(twinMouth(q,q.open),true)
   assert.equal(twinMouth(q,q.close),false)
  }
  const how={skip:0,premature:.142,late:(q?.close||0)+.02,start:(q?.open||0)+.01,middle:.882,last:(q?.close||0)-.025,hold:.842,lost:.921,wrong:.61,cancel:.52,quota:1.463}[mode]
  advance(()=>age>=how)
  if(mode==='cancel'){
   assert.ok(queuePin(765,720));clearPin();pinRelease(765)
  } else if(mode!=='skip')tap(mode==='hold'?'ArrowUp':'Space')
  const earned=['start','middle','last','hold','quota','lost'].includes(mode)
  advance(()=>play==='fight')
  const f=duel
  assert.equal(!!f.tandem,earned,JSON.stringify({id:g.id,mode,how,history:lesson.id}))
  assert.equal(!!f.struck,!['skip','cancel'].includes(mode))
  assert.equal(bag,pre)
  if(mode==='lost'){
   up();advance(()=>play==='lost',85)
   assert.equal(bag,pre)
   assert.equal(twinRecord(g.id),null)
   assert.equal(historyBook[q.id],undefined)
   out.aborted=(out.aborted||0)+1
   continue
  }
  // A missed twin strike still leaves an ordinary fish on this line.
  // Recover it with the return and the net.
  if(!f.pulseSet){
   advance(()=>onReturn(f))
   tap('Space')
  }
  const quota=store.set
  if(mode==='quota')store.set=()=>{throw Error('write blocked')}
  advance(()=>play==='net'||play==='lost',100)
  if(play==='net'){
   advance(()=>landingPass.band===2)
   if(mode==='hold')release('Space')
   else tap('Space')
   advance(()=>play==='won',8)
  }
  const row={i,slot,id:g.id,index,mode,pair:f.tandem?.id,kg:f.kg,second:f.tandem?.kg,force:f.tandem?.peak,work:f.tandem?.stroke,side:r.sign,
     seconds:f.time,win:play==='won',fail:f.fail,weight:mass,bag:bag-pre,bonus:f.tandem?.bonus,points,mark:!!twinRecord(g.id)}
  out.rows.push(row)
  if(!row.win||row.mark!==earned||row.bag!==(earned?2:1)||total-preTotal!==points||row.weight!==row.kg){out.failure.push(row);store.set=quota;continue}
  if(earned){
   assert.ok(f.tandem.peak>0&&f.tandem.peak<=5.6&&f.tandem.stroke>.04)
   assert.ok(f.tandem.landed&&f.tandem.saved&&f.twinSheet&&q.id!==g.id)
   assert.equal(f.twinSheet.other,q.id)
   assert.equal(twinRecord(g.id).second,f.tandem.kg)
   assert.equal(historyBook[q.id].count,1)
   assert.equal(historyBook[q.id].max,f.tandem.kg)
   assert.equal(historyBook[g.id].count,2)
   assert.equal(tandemCredit(f),0);twinStamp(f,historyBook[g.id])
   assert.equal(historyBook[q.id].count,1)
   const old=historyBook[g.id].twinLine
   for(const bad of [{kg:NaN},{other:null},{other:500},{other:g.id},{second:'3'},{second:0},{second:100},{side:23},{trace:null},{trace:[]},{pivot:-1}]){
    historyBook[g.id].twinLine={...old,...bad}
    assert.equal(twinRecord(g.id),null)
    out.rejected=(out.rejected||0)+1
   }
   historyBook[g.id].twinLine=old
  }
  historyBook={};read();store.set=quota
  if(mode==='quota'){assert.equal(twinRecord(g.id),null);out.noStorage=(out.noStorage||0)+1}
  else {assert.equal(!!twinRecord(g.id),earned);out.reload++}
 }
}
new Function(...Object.keys(globals),body+'\n;('+probe.toString()+')()')(...Object.values(globals))
console.log('trials',out.rows.length,'marked',out.rows.filter(a=>a.mark).length,'aborted',out.aborted,'failed',out.failure.length,'reload',out.reload,'rejected',out.rejected,'quota',out.noStorage,JSON.stringify(out.failure.slice(0,2)))
assert.deepEqual([out.rows.length,out.aborted,out.failure.length,out.rows.filter(a=>a.mark).length,out.reload,out.rejected,out.noStorage],[1080,108,0,540,972,5940,108])
console.log('PASS tandem handline and jaw boundaries',hash)
