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
 applyTide(false)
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

 // Visit every book tile through key input. One shelf must hold both
 // sets of catches, including after a reload and a round trip at sea.
 assert.equal(catalog.length,72)
 // Keep the bill tip separate from the jaw. The swordfish has a longer
 // bill, so its jaw sits further back than the marlin's in the same cell.
 const jawX=id=>snout(id)[0]*336/.9+168
 const billLength=id=>floodPlates[id-36].bounds[2]-jawX(id)
 const billId=name=>catalog.findIndex(([n])=>n===name)
 const sword=billId('剑鱼'),marlin=billId('蓝枪鱼')
 assert.ok(billLength(sword)>billLength(marlin)+30&&billLength(marlin)>55)
 for(const id of [sword,marlin]){
  const localEye=floodPlates[id-36].row[8]%336
  assert.ok(jawX(id)>localEye+15&&jawX(id)<localEye+46)
 }
 assert.equal(new Set(catalog.map(v=>v[0])).size,72)
 assert.equal(new Set([...firstSchools.flat(),...floodSchools.flat()]).size,72)
 for(const {row,fin,height,bounds:[l,u,r,b]} of floodPlates){
  assert.ok(l>0&&u>0&&r<335&&b<183)
  assert.ok(height>50&&row.length===14&&fin.length===5)
 }
 for(const tide of [false,true]){
  reset()
  if(flood!==tide)tap('KeyQ')
  assert.equal(flood,tide)
  assert.equal(known(),tide?36:0)
  for(let i=0;i<4;i++)for(let slot=0;slot<9;slot++){
   const id=ports[i].fish[slot],before=known()
   reset();switchControl(true);tap('KeyB')
   assert.ok(journal)
   for(let k=0;k<4&&tab!==i;k++)tap('ArrowRight')
   tap('Digit'+(slot+1))
   assert.equal(shown,slot)
   tap('Enter')
   assert.equal(play,'sail')
   assert.equal(lesson.id,id)
   assert.ok(pinLive())
   tap('KeyQ')
   assert.equal(flood,tide)
   advance(()=>play==='bite'&&age>.21)
   tap('Space')
   advance(()=>play==='fight'&&onReturn(duel))
   tap('Space')
   advance(()=>play==='net'||play==='lost',100)
   assert.equal(play,'net',catalog[id][0])
   advance(()=>landingPass?.stage!=='sweep'||landingPass.band===2)
   assert.equal(landingPass?.band,2,catalog[id][0]+' missed the center of the net')
   tap('Space')
   advance(()=>play==='won')
   assert.equal(selected,id)
   assert.equal(pullHits(),3)
   assert.equal(historyBook[id].count,1)
   assert.equal(known(),before+1)
   assert.ok([flankHeight[id],flankOffset[id],flankMeasure(id).mx,...snout(id)].every(Number.isFinite))
   out.rows.push({id,site:i,slot,tide,name:catalog[id][0]})
  }
  assert.equal(localCatch(),9)
  historyBook={};read()
  assert.equal(known(),tide?72:36)
 }
 reset()
 tap('KeyB');tap('KeyQ')
 assert.equal(flood,false);assert.equal(known(),72)
 assert.ok(journal&&shown===-1)
 tap('KeyQ')
 assert.ok(flood)
 applyTide(false);restoreTide()
 assert.ok(flood)
 const old=JSON.parse(store.get('chaosheng.shelf2'))
 store.set('chaosheng.shelf2',JSON.stringify({...old,72:{count:2,max:300},'-1':{count:2,max:1},71:{count:0,max:1}}))
 historyBook={};read()
 assert.equal(known(),71);assert.equal(historyBook[71],undefined)
}
new Function(...Object.keys(globals),body+'\n;('+probe.toString()+')()')(...Object.values(globals))
assert.equal(new Set(out.rows.map(v=>v.id)).size,72)
console.log('PASS 72 targeted catches, three timings each, old and new shelves, invalid records',hash)
