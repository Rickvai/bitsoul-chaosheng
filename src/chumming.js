// Drop a handful of bait into the drift. All timers run on the same
// 120 Hz clock as the boat. No missed input can change the selected fish.
const chumMain=[19,33,4,24],chumSecond=[18,25,2,1]
function hunterFor(i,prey){
 const main=chumMain[i],alt=chumSecond[i]
 if(prey===main)return alt
 if(prey===alt)return main
 const a=chumRecord(main)?.n||0,b=chumRecord(alt)?.n||0
 return b<a?alt:main
}
function chumFree(){
 return visible()&&!paused&&!journal&&!folio&&!bay&&!rubbing&&!cove&&!mission&&!crossing&&!chart&&!pageMap&&!vista&&!passageWhale
}
function canScatter(g=lesson){
 return play==='sail'&&riding(g)&&!g.fromNet&&!g.ride&&!g.runBook&&!g.escortBird&&!g.sculling&&!g.sounder&&
  !g.schoolRun&&!g.rematchKg&&g.folio==null&&!g.runSea?.commit&&!g.chum&&g.waitGrip&&autopilot&&
  autopilot.id===g.id&&g.site===site&&chumFree()
}
function scatterBait(side=1){
 const g=lesson
 if(!canScatter(g)||age<.14||age>2.11)return false
 const q=g.chum={at:t,prey:g.id,id:hunterFor(site,g.id),site,side:side<0?-1:1,
   wet:0,decided:null,chosen:false,oldDepth:g.depth,oldLayer:g.layer,oldBait:flavor,
   source:autopilot}
 // Follow the bait downstream, leaving room for a complete throwing
 // stroke even if the hand opened just before the approach would end.
 g.runSea=null
 boat.ports.length=1
 autopilot.z=Math.max(autopilot.z,boat.z+11.35)
 return true
}
function soakBait(){
 const q=lesson?.chum
 if(q?.line&&q.line!==rope){
  const g=lesson
  g.layer=Math.floor(g.slot/3);g.bait=flavor=g.slot%3
  g.depth=g.layer?port().bed*(g.layer===1?.48:.84):2.08
  g.chum=null;g.repeatBait=false;return
 }
 if(!q||q.line||q.source!==boat.spot||q.site!==site||q.prey!==lesson.id)return
 q.line=rope
 q.castX=boat.x;q.castZ=boat.z
 lesson.depth=Math.min(2.08,q.oldDepth)
}
function canAmbush(q=lesson?.chum){
 return play==='drop'&&q&&q===lesson?.chum&&q.line===rope&&q.source===boat.spot&&
  q.decided===null&&q.site===site&&lesson.waitGrip&&q.prey===lesson.id&&chumFree()&&
  q.wet>=1.4&&q.wet<3.36
}
function takeAmbush(){
 const q=lesson?.chum
 if(!canAmbush(q))return false
 q.decided=q.wet;q.chosen=true;jig=.68;pump=.24
 q.hookDepth=rope.depth
 return true
}
function chumStep(dt){
 const g=lesson,q=g?.chum
 if(!q||q.settled||q.line!==rope||q.site!==site||q.source!==boat.spot)return false
 if(g.sinking||deep<.36)return true
 q.wet+=dt
 if(canAmbush(q)&&!g.waitGrip.pounce)g.waitGrip.pounce={x:g.waitGrip.x,y:g.waitGrip.y}
 if(q.decided===null&&q.wet>=3.36)q.decided=q.wet
 if(q.decided!==null&&q.wet-q.decided>=.66){
  q.settled=true
  if(q.chosen){
   // Same leader, same piece of bait. The passing hunter has taken the
   // place of the resident at this depth. Do not respawn it in its habitat.
   q.switched=true
   g.id=q.id;g.name=catalog[q.id][0];g.slot=port().fish.indexOf(q.id)
   q.source.id=q.id
   g.depth=Math.max(1.6,rope.depth)
   waiting=.71
  }else{
   g.depth=q.oldDepth
   g.sinking=rope.depth+.13<q.oldDepth
   waiting=g.sinking?0:.69
  }
  return true
 }
 const w=gripEase(q.wet,0,1.31)
 waiting=.08+.46*w
 return true
}
function inChum(){
 const q=lesson?.chum
 return q?.switched&&q.line===rope&&q.source===boat.spot&&q.site===site&&q.id===lesson.id?q:null
}
function chumHook(f){
 const q=inChum()
 if(!q||f.idx!==q.id||!q.chosen||q.prey===q.id)return
 f.inlet={kg:f.kg,depth:round(rope.depth*100)/100,prey:q.prey,side:q.side}
}
function chumRecord(id){
 const r=historyBook[id],p=r?.shoal
 if(!p||!Number.isSafeInteger(r.count)||r.count<1||!Number.isSafeInteger(p.n)||p.n<=0||p.n>r.count)return null
 const i=ports.findIndex(s=>s.fish.includes(id))
 if(i<0||id!==chumMain[i]&&id!==chumSecond[i]||id===p.prey||!ports[i].fish.includes(p.prey))return null
 const base=catalog[id][1]
 return Number.isFinite(p.kg)&&p.kg>=base*.55999&&p.kg<=base*1.39001&&Number.isFinite(r.max)&&p.kg<=r.max&&
  Number.isFinite(p.depth)&&p.depth>0&&p.depth<=ports[i].bed&&Math.abs(p.side)===1&&typeof p.side==='number'?p:null
}
function chumCount(){
 let n=0
 for(let i=0;i<4;i++)for(const id of [chumMain[i],chumSecond[i]])if(chumRecord(id))n++
 return n
}
function chumWin(f,rec){
 const p=f.inlet
 if(!p||f.shoal||f.idx!==selected||f.fail||!f.win||p.kg!==f.kg||!inChum())return
 const best=chumRecord(selected),n=1+(best?.n||0)
 f.shoal={...p,n}
 rec.shoal=best&&best.kg>p.kg?{...best,n}:f.shoal
 f.shoalPoints=best?65:120
 points+=f.shoalPoints
}
function chumPrompt(g){
 const q=g?.chum,keys=lastControl==='keys',tap=pinAllowed(g)
 const move=keys?(tap?'按空格':'按 ↑'):tap?'轻点':'上划'
 if(!q){
  if(!canScatter(g)||age>2.11)return null
  if(g.runSea){
   const r=g.runSea,side=r.sign>0?'右':'左'
   const follow=keys?(r.sign>0?'按 →':'按 ←'):tap?'点'+side+'侧':'向'+side+'滑'
   return ['去钓'+g.name,follow+'追银浪   ·   '+(!keys&&tap?'点船头':move)+'撒饵',gold]
  }
  return ['去钓'+g.name,move+'撒饵引鱼，也可以等入网',ivory]
 }
 if(play==='sail')return t-q.at<.81?['撒一把小鱼','看它们落在哪儿',ivory]:['饵落水了！','看鱼群往哪儿游',jade]
 if(play!=='drop'||q.settled)return null
 const name=catalog[q.id][0]
 if(q.decided!==null)return q.chosen?['它扑过来了！','等'+name+'咬住',jade]:['继续钓'+g.name,'手线会自动收紧',ivory]
 if(q.wet<1.4)return [q.wet<.65?'小鱼聚过来了':name+'来了！','想换鱼，等金字亮起',ivory]
 return [move+'改钓'+name,'等一等，继续钓'+g.name,gold]
}
function chumSwipe(k,x,y){
 if(!lesson?.waitGrip||pinAllowed()||lesson.waitGrip.key!==k||dragID!==k)return
 const q=lesson.chum
 const cast=play==='sail'&&canScatter()
 if(!cast&&!canAmbush(q))return
 const h=lesson.waitGrip,start=cast?(h.castBase??={x:h.x,y:h.y}):h.pounce
 if(!start)return
 const rx=x-start.x,up=start.y-y
 if(up>=56&&up>1.2*abs(rx)){
  if(cast)scatterBait(start.x<695?-1:1)
  else takeAmbush()
 }
}
function viewChum(id,p=null){
 if(!chumFree()&&!journal||rubbing||paused||!visible())return
 const mark=p||chumRecord(id)
 if(!mark)return
 const i=ports.findIndex(o=>o.fish.includes(id))
 rubbing={chum:true,id,prey:mark.prey,index:i,canvas:shoalPrint(id,i,mark),name:ports[i].n+'·'+catalog[id][0]+'·群猎图.png'}
 invalidate()
}
function castAgain(k=null){
 if(!rubbing?.chum||!chumFreeForReplay())return
 const i=rubbing.index,prey=rubbing.prey,old=rubbing.id
 const slot=ports[i].fish.indexOf(prey??chumRecord(old)?.prey)
 if(slot<0)return
 // The first short tap is intentionally not saved. Reopening a print
 // after reload still needs a fresh grip for the tapped replay button.
 if(!chosenControl&&k==null)tapMode=true
 closePrint();journal=false;shown=-1
 beginLesson({...moonCast(i,slot),repeatBait:true})
 earlyGrip(pinAllowed()?tapToken:k??dragID,720,742)
}
function chumFreeForReplay(){
 return visible()&&!paused&&!bay&&!folio&&!cove&&!mission&&!crossing&&!chart&&!vista
}
function chumBook(id){
 const p=chumRecord(id)
 if(!p||crossing||mission)return
 button(720,583,560,88,()=>viewChum(id))
 tx(catalog[id][0]+'   ·   '+(lastControl==='keys'?'群猎图   J':'赏群猎图  ›'),720,584,37,'#8d3324',brush)
}
