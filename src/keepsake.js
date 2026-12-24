// Use the two decimals actually displayed to the angler. Never transfer a
// personal record or a size threshold between different species.
function catchImprint(id,kg,oldKg,n,firstIndex,coast,high,found,fight){
 const change=(Math.round(kg*100)-Math.round(oldKg*100))/100
 const threshold=Math.round(catalog[id][1]*130)+1
 const giant=Math.round(kg*100)>=threshold
 const first=oldKg===0,better=change>0
 const {run,finish,missedNet,releaseCount}=fight
 const clean=run>0&&releaseCount===run
 const how=missedNet?'第二次下网，救回来了':clean?run+' 次冲刺，全都及时松了手':
  finish===90?'一网正中':finish===60?'一网收住':''
 const title=first?'初遇':better?'新高':giant?'大物':''
 const progress=coast.n+' · '+tideNames[+high]+'   '+found+' / 9'
 const merit=how?(clean&&!missedNet?how:run+' 次冲刺，'+how):'搏鱼 '+fight.time.toFixed(1)+' 秒'
 let note,detail
 if(first){
  note=firstIndex===catalog.length?'七十二种海鱼，全都钓到了':found===9?'这一潮的 9 种鱼，集齐了':'鱼谱里的第 '+firstIndex+' 种鱼'
  detail=progress+(giant?'   ·   同种大物':how?'   ·   '+how:'')
 }else if(better){
  note='比原纪录 '+oldKg.toFixed(2)+' kg 重了 '+change.toFixed(2)+' kg'
  detail=(giant?'同种大物   ·   ':'')+merit
 }else if(giant){
  note='重到 '+(threshold/100).toFixed(2)+' kg 就算同种里的大物'
  detail=merit
 }else{
  note=how==='一网正中'?'它冲了 '+run+' 次，你一网正中':how||'这是你钓到的第 '+n+' 尾'+catalog[id][0]
  detail='第 '+n+' 尾   ·   个人最重 '+oldKg.toFixed(2)+' kg'
 }
 return {title,giant,note,detail,merit,first,better,oldKg}
}

// Release events must belong to an actual grip during this wind-up.
// Blur, menus, cancelled pointers and a held-open palm earn no credit.
function countRush(f,run){
 if(f.run!==run){
  if(f.releasedWarning&&!held)f.releaseCount=(f.releaseCount||0)+1
  f.releasedWarning=false
 }else if(!f.warn||held)f.releasedWarning=false
}

function readSurfaceTrip(trip,best){
 if(!trip||!Number.isInteger(trip.bait)||trip.bait<0||trip.bait>=baits.length||
  !Number.isFinite(trip.oldKg)||trip.oldKg<0||trip.oldKg>=best||
  typeof trip.merit!=='string'||trip.merit.length>32||/[\x00-\x1f]/.test(trip.merit))return
 return {bait:trip.bait,oldKg:trip.oldKg,merit:trip.merit}
}
