// Browse both tides without mutating the active boat or catch.
// Only the launch button applies a new location.
function createSurfaceLog(state,skies,weatherAt,label,primary,readyTrip,save){
 const sheet=()=>state.page
 const entries=()=> (sheet().high?floodSchools:firstSchools)[sheet().area]
 const refresh=()=>{hit=[];invalidate()}
 function open(mode){
  state.page={mode,area:state.area,high:mode==='book'&&play==='won'?flood:state.high,bait:state.bait,detail:-1}
  paused=true
  last=acc=due=0
  refresh()
 }
 function close(){
  if(sheet().detail!==-1&&!sheet().fromCatch)sheet().detail=-1
  else{
   state.page=null
   paused=false
   last=acc=due=0
  }
  refresh()
 }
 function launch(){
  state.area=sheet().area
  state.high=sheet().high
  state.bait=sheet().bait
  save()
  readyTrip()
 }
 function turn(by){
  const p=sheet()
  p.area=(p.area+by+4)%4
  p.detail=-1
  refresh()
 }
 function change(){
  sheet().high=!sheet().high
  sheet().detail=-1
  refresh()
 }
 function nextBait(){
  const p=sheet()
  p.bait=(p.bait+1)%3
  refresh()
 }
 function inspect(id){
  if(!state.log[id])return
  Object.assign(sheet(),{study:false,yaw:.17,pitch:.06,turnGrip:null})
  sheet().detail=id
  refresh()
 }
 function key(k){
  if(sheet().detail>=0&&k==='KeyF'&&globalThis.chaoshengFish?.ensure()){
   sheet().study=!sheet().study
   refresh();return
  }
  if(sheet().fromCatch){
   if(['Enter','Space','Escape','KeyP','KeyB'].includes(k))close()
   return
  }
  if(k==='Escape'||k==='KeyP')close()
  else if(k==='ArrowLeft'||k==='ArrowRight')turn(k==='ArrowLeft'?-1:1)
  else if(k==='KeyG'||k==='KeyB'){
   const mode=k==='KeyG'?'sea':'book'
   if(mode===sheet().mode)close()
   else{sheet().mode=mode;sheet().detail=-1}
  }else if(k==='KeyT')change()
  else if(k==='KeyF'&&sheet().mode==='sea')nextBait()
  else if(k==='Space'||k==='Enter'){
   if(sheet().detail!==-1)close()
   else launch()
  }else if(k.startsWith('Digit')&&sheet().mode==='book')inspect(entries()[Number(k.at(-1))-1])
  refresh()
 }
 function textAction(s,x,y,width,fn,on=false){
  const hover=button(x,y,width,86,fn)
  label(s,x,y,33,on||hover?gold:ivory,kai)
  if(on)line(x-30,y+31,x+30,y+31,gold,2)
 }
 // A continuous folded sheet with tide marks. Keep the shore visible above it.
 function paper(){
  C.save()
  const y=205,h=582
  const wash=grad(0,y,0,h,'#f1dfb9','#f4e8c8','#e0e4c9','#c0d8ca')
  function edge(top,foot){
   C.beginPath()
   C.moveTo(0,top+9)
   C.bezierCurveTo(272,top-17,397,top+18,637,top+3)
   C.bezierCurveTo(965,top-9,1117,top-6,W,top+6)
   C.lineTo(W,foot-6)
   C.bezierCurveTo(1214,foot+13,1059,foot-12,724,foot-3)
   C.bezierCurveTo(412,foot+7,248,foot+9,0,foot-4)
   C.closePath()
  }
  edge(y-6,h+6)
  C.fillStyle='#e1b57190';C.fill()
  edge(y,h)
  C.fillStyle=wash;C.fill()
  C.clip()
  for(let j=0;j<7;j++){
   C.beginPath()
   const b=h-9-j*6
   C.moveTo(0,b-18)
   C.bezierCurveTo(125,b-51+j*4,138,b+1,374,b-3)
   C.bezierCurveTo(595,b+13,636,h+36,1043,h+10)
   C.bezierCurveTo(1194,b+3,1293,b-22-j*7,W,b-17)
   C.lineWidth=j===0?4:1.6;C.strokeStyle='#4d8b9038';C.stroke()
  }
  C.restore()
 }
 // Heavy contour work happens on demand and is released with the page.
 function paintPrint(g,id,info,coast,p,exporting=false){
  const context=[tideNames[+p.high],skies[info.weather]]
  if(info.trip)context.push(baits[info.trip.bait])
  context.push(info.meters.toFixed(1)+' 米')
  if(globalThis.chaoshengFish?.print(g,id,{
   book:true,study:!exporting&&p.study,yaw:p.yaw,pitch:p.pitch,exporting,
   name:catalog[id][0],brush,kai,mass:info.best,port:coast.n,trip:context.join('   ·   '),
   record:'个人最重    ·    累计 '+info.count+' 尾'+(info.trip?'    ·    '+info.trip.merit+(info.trip.oldKg?'    ·    原纪录 '+info.trip.oldKg.toFixed(2)+' kg':''):'')
  }))return
  p.plate??=inkPlate(id,[6,52,60])
  const rect=(x,y,w,h,colour)=>{g.fillStyle=colour;g.fillRect(x,y,w,h)}
  const path=(shape,fill,stroke,width)=>{
   const curve=new Path2D(shape)
   if(fill){g.fillStyle=fill;g.fill(curve)}
   if(stroke){g.lineWidth=width;g.strokeStyle=stroke;g.stroke(curve)}
  }
  const plate=p.plate
  const name=catalog[id][0],meta=info.trip
  const size=min(925/plate[3],305/plate[4])
  const w=plate[3]*size,h=plate[4]*size
  const wash=g.createLinearGradient(0,0,0,H)
  const paperTones=['#f6e8c8','#fff6dc','#f2e4c8','#bfdbd5']
  paperTones.forEach((v,i)=>wash.addColorStop(i/3,v))
  rect(0,0,W,H,wash)
  g.save()
  const sun=g.createLinearGradient(0,163,0,481)
  sun.addColorStop(0,'#ed804c');sun.addColorStop(1,'#f7d596')
  g.beginPath();g.arc(1038,223,132,0,Math.PI*2);g.fillStyle=sun;g.fill()
  // The tide lines are deliberately sparse. The fin silhouette stays intact.
  const contour=g.createLinearGradient(0,0,W,0)
  for(const [stop,colour] of [[0,'#527c7b65'],[.32,'#527c7b65'],[.395,'#527c7b00'],[.605,'#527c7b00'],[.68,'#527c7b65'],[1,'#527c7b65']])
   contour.addColorStop(stop,colour)
  for(let i=0;i<6;i++){
   g.save();g.translate(0,i*12)
   path('M-10 448 Q215 345 452 463 Q709 520 955 463 Q1250 354 1460 439 L1460 823 L-10 823 Z',
     i===0?'#b7d9cf':null,i===0?'#f3deb0':contour,i===0?5:1.5)
   g.restore()
  }
  for(let j=0;j<3;j++){
   g.save();g.translate([515,580,625][j],[126,86,120][j]);g.scale(j===1?.54:.87,j===1?.54:.87)
   path('M-33 -9 Q-10 -9 0 0 Q11 -11 36 -10 Q12 -7 0 6 Q-12 -4 -33 -9',ink);g.restore()
  }
  g.translate(727,316);g.rotate(-.098)
  g.drawImage(...plate,-w/2,-h/2,w,h)
  g.restore()
  const heading=(s,x,y,px,f=kai,c=ink,align='center')=>{
   g.save();g.textAlign=align;g.textBaseline='middle';g.fillStyle=c;g.font=px+'px '+f
   g.fillText(s,x,y);g.restore()
  }
  heading('潮 生    /    海 鱼 拓',95,83,31,kai,'#235260','left')
  heading('个 人 最 重',1325,81,31,kai,'#235260','right')
  const px=name.length>5?51:62
  for(let i=0;i<name.length;i++)heading(name[i],140,169+px*i,px,brush)
  const x=1265,y=337
  g.save();g.translate(x,y);g.rotate(-.032)
  rect(-28,-49,56,98,'#ad3520')
  rect(-23,-44,46,88,'#ffe4b5')
  rect(-21,-42,42,84,'#ad3520')
  heading(coast.n[0],0,-17,32,brush,'#fff3cf')
  heading(coast.n[1],0,19,32,brush,'#fff3cf')
  g.restore()
  heading(info.best.toFixed(2)+' kg',720,537,69,kai)
  const source=[coast.n,tideNames[+p.high],skies[info.weather],info.meters.toFixed(1)+' 米']
  if(meta)source.push(baits[meta.bait])
  heading(source.join('   ·   '),720,614,35)
  const count='累计 '+info.count+' 尾'
  if(meta)heading(meta.merit+(meta.oldKg?'   ·   原纪录 '+meta.oldKg.toFixed(2)+' kg':'   ·   初遇'),720,667,32,kai,'#244e52')
  else heading(count,720,667,32,kai,'#244e52')
  if(meta)heading(count,1325,125,28,kai,'#426660','right')
 }
 function saveImpression(){
  const p=sheet(),id=p.detail,record=state.log[id]
  if(!record||p.inkId!==id)return
  const copy=document.createElement('canvas')
  // Create the high-resolution surface only during an explicit save.
  try{
   copy.width=W*2;copy.height=H*2
   const g=copy.getContext('2d',{alpha:false})
   g.scale(2,2)
   paintPrint(g,id,record,ports[p.area],p,true)
   const a=document.createElement('a')
   a.href=copy.toDataURL('image/png')
   if(!a.href.startsWith('data:image/png'))throw Error('Empty export')
   a.download=ports[p.area].n+'·'+catalog[id][0]+'·'+record.best.toFixed(2)+'kg.png'
   document.body.appendChild(a);a.click();a.remove()
  }catch{p.exportError=true;invalidate()}
  finally{copy.width=copy.height=0}
 }
 function impression(id,info,coast,p){
  if(p.inkId!==id){
   p.plate=null
   p.yaw=.17;p.pitch=.06;p.turnGrip=null
   p.inkId=id
   p.exportError=false
  }
  C.save();paintPrint(C,id,info,coast,p);C.restore()
  if(globalThis.chaoshengFish?.ensure()){
   const mode=button(280,747,344,93,()=>{p.study=!p.study;refresh()})
   label(p.study?'看鱼拓':'转动看鱼',280,747,34,p.study?ivory:ink,mode?brush:kai)
  }
  primary(p.fromCatch?'回到船上':'回到鱼谱',747,close)
  const hot=button(1123,747,296,93,saveImpression)
  label(p.exportError?'导出失败，重试':'保存鱼拓',1138,747,35,p.study?ivory:ink,hot?brush:kai)
  if(!p.exportError)path('M1035 731 V753 M1027 745 L1035 754 L1043 745 M1021 753 V760 H1049 V753',null,p.study?ivory:ink,2.3)
 }
 function paint(){
  const p=sheet(),coast=ports[p.area],w=weatherAt(p.area)
  const book=p.mode==='book'
  if(p.detail>=0)return impression(p.detail,state.log[p.detail],coast,p)
  const art=[bg,fogArt,oceanArt,moonArt][p.area]
  C.drawImage(art,0,0,W,H)
  rect(0,0,W,H,book?grad(0,0,0,H,'#061727be','#081b2e82','#041826e3'):
   grad(0,0,0,H,'#071627ae','#061b2f08','#031523ed'))
  if(book)paper()
  textAction('海域',601,76,173,()=>{p.mode='sea';refresh()},!book)
  textAction('鱼谱',839,76,173,()=>{p.mode='book';refresh()},book)
  textAction('返回',1305,76,169,close)
  const row=book?153:501
  if(!book)tideWash(720,560,543,166,.65)
  for(const side of [-1,1]){
   const x=720+side*(book?265:300)
   button(x,row,132,112,()=>turn(side))
   line(x-9*side,row-16,x+7*side,row,ivory,3)
   line(x+7*side,row,x-9*side,row+16,ivory,3)
  }
  label(coast.n,720,row,book?46:67,ivory,brush)
  if(!book){
   textAction('鱼饵  '+baits[p.bait]+'  ›',223,76,320,nextBait)
   const advice=['可试各层','鱼群上浮','鱼群下潜'][w]
   label(skies[w]+'  ·  '+advice+'  ·  水深 '+coast.bed+' 米',720,579,33,ivory)
  }else{
   const ids=entries()
   label('已收录  '+state.seen+' / 72',271,78,31,gold)
   for(let row=0;row<3;row++)label(layers[row],123,267+row*125,32,ink,brush)
   for(let j=0;j<9;j++){
    const id=ids[j],x=720+(j%3-1)*384,y=267+Math.floor(j/3)*125
    const info=state.log[id]
    if(info){
     button(x,y,365,120,()=>inspect(id))
     if(!globalThis.chaoshengFish?.thumbnail(C,id,x,y-16,invalidate))printFish(id,x,y-16,202,71)
     label(catalog[id][0],x,y+36,29,ink)
    }else{
     C.save()
     C.translate(x,y)
     for(let k=0;k<2;k++){
      C.beginPath()
      C.moveTo(-38+10*k,k*9)
      C.bezierCurveTo(-13+9*k,-14+9*k,-7,13+9*k,42-10*k,9*k-3)
      C.strokeStyle=k?'#245e6970':'#245e69a8';C.lineWidth=2.2;C.stroke()
     }
     C.restore()
    }
    if(j<6)line(x-150,y+62,x+150,y+62,'#123f5042',1.6)
   }
  }
  const band=book?628:642
  textAction('落潮',607,band,188,()=>{if(p.high)change()},!p.high)
  textAction('涨潮',833,band,188,()=>{if(!p.high)change()},p.high)
  const same=p.area===state.area&&p.high===state.high&&p.bait===state.bait
  primary(same?'回到船上':'前往这里',735,same?close:launch)
 }
 return {open,key,paint}
}
