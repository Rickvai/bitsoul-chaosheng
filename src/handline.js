// A surface-only trip. Choose the animal once, after the bait settles.
// Campaign and previous single-species records remain independent.
function createHandlineTrip(){
 const storeKey='chaosheng.surface.v1'
 const state={
  help:true,record:0,count:0,best:false,saved:true,seed:0,target:0,
  grip:null,bank:0,arrows:new Set(),hint:'',until:0,loss:'',explain:'',
  raised:0,drawn:0,area:2,weather:0,high:false,turn:0,log:{},page:null,
  sinkKey:null,manual:false,meters:0,delay:0,seen:0,first:false,bait:0,feint:false,
  setTime:0,setNeed:0,baitAt:-2,imprint:null
 }
 const skies=['风平','阵雨','起风']
 const signs=['水面平静','鱼群上浮','鱼群下潜']
 const weatherAt=i=>([1,2,0,0][i]+Math.floor(state.turn/3))%3
 const active=()=>['drop','nibble','bite','fight','net'].includes(play)
 const free=()=>!!(duel&&(duel.warn||duel.rushing))
 const orders=createOrders(state,weatherAt,readyTrip,save)
 const catchView=createCatchView(orders,readyTrip)
 const chart=createSurfaceLog(state,skies,weatherAt,label,primary,readyTrip,save)
 const quietPrint=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')
 const print=createCatchPrint(state,skies,label,smallLink,cast,quietPrint)
 function clear(){
  if(play==='fight'&&duel)duel.releasedWarning=false
  state.grip=null
  state.setTime=0
  state.bank=0
  state.arrows.clear()
  if(play==='drop'&&state.sinkKey!==null)stopLine()
  state.sinkKey=null
  held=false
 }
 function message(text,seconds=.68){
  state.hint=text
  state.until=t+seconds
 }
 function save(){
  const {log,area,high,turn,help,bait}=state
  try{
   localStorage.setItem(storeKey,JSON.stringify({log,area,high,turn,help,bait,orders:orders.record()}))
   state.saved=true
  }catch{state.saved=false}
 }
 function readLog(){
  let data
  try{data=JSON.parse(localStorage.getItem(storeKey))}catch{}
  if(!data||typeof data!=='object')data={}
  orders.read(data.orders)
  if(Number.isInteger(data.area)&&ports[data.area])state.area=data.area
  state.high=data.high===true
  if(Number.isInteger(data.bait)&&data.bait>=0&&data.bait<3)state.bait=data.bait
  if(Number.isSafeInteger(data.turn)&&data.turn>=0&&data.turn<1e9)state.turn=data.turn
  state.help=data.help!==false
  for(let id=0;id<catalog.length;id++){
   const item=data.log?.[id]
   if(!item||!Number.isInteger(item.count)||item.count<1||item.count>1e8||
      !Number.isFinite(item.best)||item.best<.01||item.best>60||
      !Number.isFinite(item.meters)||item.meters<0||item.meters>32||
      !Number.isInteger(item.weather)||!skies[item.weather])continue
   state.log[id]={best:item.best,meters:item.meters,weather:item.weather,count:item.count}
   const trip=readSurfaceTrip(item.trip,item.best)
   if(trip)state.log[id].trip=trip
   state.count+=item.count
   state.record=max(state.record,item.best)
   state.seen++
  }
 }
 function readyTrip(){
  print.reset()
  clear()
  state.page=null
  applyTide(state.high)
  lesson=null
  site=tab=state.area
  state.weather=weatherAt(site)
  ready()
  selected=-1
  mass=0
  level=0
  flavor=state.bait
  weight=2
  paused=false
  bubbles.length=0
  Object.assign(boat,{x:0,z:12,speed:0,turn:0,desired:0,ports:[],live:false,coast:0,spot:null})
  state.until=state.raised=state.drawn=state.meters=state.target=0
  state.loss=state.explain=''
  state.imprint=null
  state.manual=false
  gripPose.last=null
  fx=650;fy=516
  hit=[]
  invalidate()
 }
 function chooseBait(index){
  if(play!=='ready'||paused||!Number.isInteger(index)||index<0||index>2)return
  flavor=state.bait=index
  state.baitAt=t
  save()
  invalidate()
 }
 function cast(key){
  readyTrip()
  orders.begin()
  state.sinkKey=key
  state.seed=random()
  state.delay=1.14+random()*1.62
  // A visitor can mouth the bait once without taking it.
  state.feint=random()<.33
  state.target=port().bed
  drop()
  lastPulse=-1
 }
 function stopLine(){
  // A tap automatically finds water. A longer hold pays out until release.
  state.sinkKey=null
  state.manual=state.manual||age>=.25
  if(state.manual)state.target=cl(rope.depth,1,port().bed)
  else state.target=orders.target()??port().bed*[.44,.29,.66][state.weather]
  held=false
 }
 function resolveCast(){
  state.turn++
  if(state.turn%6===0)state.high=!state.high
  save()
 }
 function land(){
  if(play!=='net'||landingPass.stage!=='lift')return
  clear()
  const before=state.log[selected]
  state.first=!before
  state.best=!before||round(mass*100)>round(before.best*100)
  if(!before)state.seen++
  state.log[selected]={
   count:(before?.count||0)+1,
   best:state.best?mass:before.best,
   meters:state.best?state.meters:before.meters,
   weather:state.best?state.weather:before.weather
  }
  const entry=state.log[selected]
  const found=port().fish.filter(id=>state.log[id]).length
  const proof=state.imprint=catchImprint(selected,mass,before?.best||0,entry.count,state.seen,port(),flood,found,duel)
  if(state.best)entry.trip={bait:state.bait,oldKg:proof.oldKg,merit:proof.merit}
  else if(before.trip)entry.trip=before.trip
  state.record=max(state.record,mass)
  state.count++
  orders.caught(selected,state.meters)
  resolveCast()
  go('won')
  hit=[]
 }
 function lost(reason){
  if(play==='lost'||play==='won')return
  clear()
  orders.m.eligible=false
  state.loss=reason
  state.explain=reason.includes('断')||reason.includes('太猛')?'手线猛地一紧就松开，力道缓了再收':
   reason.includes('礁')?'收线时往侧面带，别让鱼钻进礁缝':
   reason.includes('船边')?'等网沿亮起，点一下收鱼':
   reason.includes('松得')?'咬钩时按住收线，等鱼冲再松手':
   reason.includes('早')?'轻颤是试饵，等线绷直再按住':
   reason.includes('吐')?'线绷直时按住收线':'鱼松劲了就按住，别让线垂下去'
  state.until=0
  deep=0;stress=0
  resolveCast()
  go('lost')
  hit=[]
  invalidate()
 }
 function takeBait(){
  state.meters=cl(rope.depth,0,port().bed)
  const fish=chooseSeaFish(site,flood,state.weather,state.meters,random(),random(),state.bait)
  selected=fish.id
  mass=fish.kg
  level=Math.floor(port().fish.indexOf(selected)/3)
  // Any press inside the gold signal can set the hook. A late, valid
  // press gets the entire squeeze time, even as the window closes.
  biteLength=1.46-.24*state.seed
  state.setNeed=.155+.045*state.seed
  state.setTime=0
  go('bite')
  stress=.92
  pump=.24
  splash(9,.56)
 }
 function engage(){
  duel=new HandFight(mass,state.seed,selected,state.meters,port().flow)
  duel.lens=false
  held=true
  side=-1
  pump=.24;stress=.5
  state.until=0
  go('fight')
  splash(13,.72)
 }
 function step(dt){
  if(!paused&&!document.hidden&&!print.active&&!state.page)
   orders.tick(dt,play==='ready'||play==='lost'||play==='won')
  steer(dt)
  const wave=elevation(boat.x,boat.z,t)*(state.weather===2?1.27:1)
  if(play==='drop'||play==='nibble'||play==='bite'){
   if(state.sinkKey!==null&&age>.25)state.manual=true
   // Integrate the original segmented line, not elapsed time, for depth.
   const descending=play==='drop'&&rope.depth<state.target-.02
   const count=descending?2:1
   for(let i=count-1;i>=0;i--)
    rope.sink(dt,t-i*dt/count,port().flow,masses[weight],port().bed,
      descending&&rope.depth<state.target,0,boat.x,boat.z)
   if(play==='drop'){
    held=descending
    if(state.sinkKey===null&&rope.depth>=state.target-.12)waiting+=dt
    if(waiting>state.delay){go('nibble');lastPulse=-1;held=false}
   }else if(play==='nibble'){
    const pulse=Math.floor(age/.39)
    if(pulse!==lastPulse){lastPulse=pulse;stress=.49;pump=.13}
    if(state.feint&&age>.46){
     state.feint=false
     waiting=0
     state.delay=.92+state.seed*.99
     go('drop')
    }else if(age>.77+state.seed*.33)takeBait()
   }else if(state.grip){
    state.setTime+=dt
    if(state.setTime>=state.setNeed)return engage()
   }else if(age>biteLength)return lost('它吐掉了饵')
   const take=play==='bite'
   stress=apr(stress,take?.96:.08,10,dt)
   const tug=take?68+12*sin(age*22):play==='nibble'?stress*42:0
   fx=apr(fx,724+cl(rope.bend*22,-144,144)+sin(t*2.2)*10+tug,13,dt)
   fy=apr(fy,543-wave*103-53*stress,15,dt)
  }else if(play==='fight'){
   const f=duel,run=f.run
   const steerKey=Number(state.arrows.has('ArrowRight'))-Number(state.arrows.has('ArrowLeft'))
   held=!!state.grip
   f.advance(dt,held,steerKey||state.bank,port().flow,wave)
   countRush(f,run)
   if(f.last&&f.last!==side){fromSide=side;side=f.last;transfer=.28}
   stress=apr(stress,f.tension,16,dt)
   const warning=f.warn?gripEase(.5-f.next,0,.5):0
   fx=apr(fx,720+f.angle*266+f.scull*46-f.turn*warning*56,9,dt)
   fy=apr(fy,557-min(f.r,24)*4.55-wave*68+11*sin(f.time*2.1)-warning*28,11,dt)
   if(f.run!==run)splash(f.finalRun?31:21,f.finalRun?1.24:.88)
   if(f.fail)return lost(f.fail)
   if(f.win){
    clear()
    startLanding()
    landingPass.duration+=.68
    state.until=0
   }
  }else if(play==='net'){
   advanceLanding(dt)
  }
 }
 function toggle(){
  clear()
  paused=!paused
  last=acc=due=0
  hit=[]
  invalidate()
 }
 function toggleHelp(){state.help=!state.help;save();invalidate()}
 function toggleSound(){
  muted=!muted
  if(muted)quietSea()
  else unlock()
  invalidate()
 }
 function stroke(direction){
  if(play!=='fight'||!state.grip||!duel.stroke(direction))return
  if(direction<0)state.raised=t
  else state.drawn=t
  message(direction<0?'提线':'长收',.48)
 }
 function press(key,x,y){
  if(paused||state.grip)return
  if(play==='ready'||play==='lost'||play==='won'){
   if(play==='ready'||age>.44||play==='lost')cast(key)
   return
  }
  if(play==='drop'){
   if(state.sinkKey===null&&rope.depth<port().bed-.1){
    state.manual=true
    state.sinkKey=key
    state.target=port().bed
    waiting=0
   }
   return
  }
  if(play==='nibble')return lost('提得太早了')
  if(play==='net'){
   const n=landingPass
   if(n.stage!=='sweep'||n.timer<.34)return
   if(n.band)pickUp(n,false)
   else if(n.timer>.84)pickUp(n,false)
   return
  }
  if(play==='fight'||play==='bite'){
   state.grip={key,x,y}
   held=true
  }
 }
 function release(key){
  if(state.page?.turnGrip?.key===key)state.page.turnGrip=null
  if(play==='drop'&&key===state.sinkKey)stopLine()
  if(state.grip?.key===key){
   if(play==='bite'&&!paused)return lost('松得太早了')
   if(play==='fight'&&duel.warn&&held&&!paused)duel.releasedWarning=true
   state.grip=null
   state.bank=0
   held=false
  }
 }
 function pointerDown(e){
  if(!visible()||!mounted||!e.isPrimary||e.button!==0)return
  e.preventDefault()
  inputTouch=e.pointerType!=='mouse'
  lastControl=inputTouch?'touch':'mouse'
  if(!muted)unlock()
  V.focus({preventScroll:true})
  if(!hit.length)paint(0,true)
  const [x,y]=position(e)
  const target=hit.slice().reverse().find(b=>x>=b.x&&y>=b.y&&x<=b.x+b.w&&y<=b.y+b.h)
  if(!target&&state.page?.study&&state.page.detail>=0){
   state.page.turnGrip={key:e.pointerId,x,y,yaw:state.page.yaw,pitch:state.page.pitch}
   V.setPointerCapture(e.pointerId)
   return
  }
  if(target){
   if(target.fn===cast)V.setPointerCapture(e.pointerId)
   target.fn(e.pointerId);hit=[]
  }
  else if(!paused&&active()){
   V.setPointerCapture(e.pointerId)
   press(e.pointerId,x,y)
  }
  invalidate()
 }
 function move(e){
  const [x,y]=position(e)
  hover=[x,y]
  const g=state.page?.turnGrip
  if(g?.key===e.pointerId&&state.page.study&&state.page.detail>=0){
   state.page.yaw=g.yaw+(x-g.x)*.0053
   state.page.pitch=cl(g.pitch+(y-g.y)*.005,-1.56,1.56)
   invalidate()
   return
  }
  const grip=state.grip
  if(!grip||grip.key!==e.pointerId||paused||play!=='fight')return
  const dx=x-grip.x,dy=y-grip.y
  state.bank=cl(dx/155,-1,1)
  if(abs(dy)>68&&abs(dy)>abs(dx)*.8){
   stroke(Math.sign(dy))
   grip.x=x;grip.y=y
  }
 }
 function keyDown(e){
  if(!mounted||!visible()||e.altKey||e.metaKey||e.ctrlKey||e.repeat)return
  const k=e.code
  const baitKey=play==='ready'&&!paused&&/^Digit[1-3]$/.test(k)
  if(!baitKey&&!['KeyJ','KeyN','KeyK','KeyB','KeyG','KeyT','KeyF','KeyH','KeyM','KeyR','Escape','KeyP','Space','Enter','ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(k)&&!(state.page&&/^Digit[1-9]$/.test(k)))return
  e.preventDefault()
  lastControl='keys'
  if(!muted)unlock()
  if(state.page){chart.key(k);return}
  if(print.active){
   if(k==='Escape'||k==='KeyP')print.back()
   else if(k==='Space'||k==='Enter'){
    if(print.stampAt===null)print.dot()
    else if(print.still)print.save()
   }
   return
  }
  if(!active()&&!paused){
   if(k==='KeyJ'){if(play!=='ready')readyTrip();orders.act();return}
   if(k==='KeyN'&&orders.m.open&&!orders.m.active){orders.next();return}
   if(k==='KeyK'&&orders.m.open){if(orders.m.active)orders.sail(orders.m.active);else orders.accept();return}
  }
  if(k==='KeyT'&&play==='won'&&!paused){print.show();return}
  if(baitKey)return chooseBait(Number(k.at(-1))-1)
  if(play==='ready'&&!paused&&k==='KeyF')return chooseBait((state.bait+1)%3)
  if(!active()&&!paused&&(k==='KeyG'||k==='KeyB'))chart.open(k==='KeyG'?'sea':'book')
  else if(k==='KeyH')toggleHelp()
  else if(k==='KeyM')toggleSound()
  else if(k==='Escape'||k==='KeyP')toggle()
  else if(paused){
   if(k==='Enter'||k==='Space')toggle()
   if(k==='KeyR')readyTrip()
  }else if(k==='Space'||k==='Enter')press(k,720,613)
  else if(k==='ArrowLeft'||k==='ArrowRight')state.arrows.add(k)
  else if(k==='ArrowUp'||k==='ArrowDown')stroke(k==='ArrowUp'?-1:1)
  invalidate()
 }
 function init(){
  muted=true
  readLog()
  readyTrip()
  V.addEventListener('pointerdown',pointerDown)
  V.addEventListener('pointermove',move)
  V.addEventListener('contextmenu',e=>e.preventDefault())
  V.addEventListener('pointerup',e=>release(e.pointerId))
  for(const event of ['pointercancel','lostpointercapture']){
   V.addEventListener(event,e=>{
    if(state.page?.turnGrip?.key===e.pointerId)state.page.turnGrip=null
    if(state.sinkKey===e.pointerId||state.grip?.key===e.pointerId){clear();if(active()&&!paused)toggle()}
   })
  }
  window.addEventListener('keydown',keyDown)
  window.addEventListener('keyup',e=>{release(e.code);state.arrows.delete(e.code)})
 }

 function contact(f,r){
  // Only the surface contact point is visible. The hidden pose supplies the
  // hand-over and the very first frame of the net animation, never fish art.
  const lip={x:fx,y:fy}
  const k=r.flank||(r.flank={ripples:[],beat:0,time:t})
  k.time=t
  k.pose={id:selected,x:fx-66,y:fy+22,width:230,angle:0,spin:r.spin,wet:1,yaw:.12,lip}
  k.entry=lip
  k.exposed=0
  if(f.rushing)k.lastRun=t
  const easing=k.lastRun!=null&&!f.rushing?1-gripEase(t-k.lastRun,.08,.88):0
  const force=f.warn?gripEase(.54-f.next,0,.4):f.rushing?.74:0
  if(force>.02||easing>.02){
   C.save()
   const twinkle=f.warn?1:0
   C.globalAlpha=.85*max(easing,force)
   C.beginPath()
   C.ellipse(fx,fy,30+46*easing+14*force,7+8*easing,-.03,.14,ta-.19)
   C.strokeStyle='#0b273caa';C.lineWidth=5;C.stroke()
   C.strokeStyle=easing?'#b3f5e1':twinkle?'#ffbd79':'#ffe7b9';C.lineWidth=2.7;C.stroke()
   C.restore()
  }
  if(force>.01){
   C.save()
   C.translate(fx,fy)
   const side=f.angle<0?-1:1
   C.scale(side,1)
   C.globalAlpha=.28+.59*force
   for(let i=0;i<3;i++){
    const span=(55+i*30)*(.5+.52*force)
    const slope=(i-1.3)*.17
    C.beginPath()
    C.moveTo(3,-1+i)
    C.quadraticCurveTo(-span*.43,-2+slope*span*.42,-span,slope*span+4*sin(t*4+i))
    C.strokeStyle=i===1?'#fff4cf':'#bce2ed'
    C.lineWidth=i===1?2.6:1.6
    C.stroke()
   }
   C.restore()
  }
  return lip
 }
 function surfaceCue(){
  if(play!=='bite'&&play!=='nibble')return
  const taking=play==='bite'
  const signal=taking?.82+.17*sin(age*12):stress*.76
  C.save()
  C.translate(fx,fy)
  C.globalAlpha=signal
  const setting=taking&&!!state.grip
  const set=setting?cl(state.setTime/state.setNeed):0
  const radius=taking?(setting?49-set*19:48+22*(1-cl(age/biteLength))):31
  C.beginPath()
  C.ellipse(0,0,radius,radius*.26,-.035,0,ta)
  if(site===2){
   C.strokeStyle='#023a4eb8'
   C.lineWidth=taking?7:4
   C.stroke()
  }
  C.strokeStyle=setting?'#fffbe3':taking?'#ffdc8c':'#d0f4ed'
  C.lineWidth=setting?5:taking?3.2:1.7
  C.stroke()
  if(taking){
   for(const s of [-1,1]){
    const x=(radius+17)*s
    C.beginPath()
    C.moveTo(x+11*s,-8);C.lineTo(x,0);C.lineTo(x+11*s,8)
    if(site===2){C.strokeStyle='#05334bbd';C.lineWidth=8;C.stroke()}
    C.strokeStyle='#ffeaab';C.lineWidth=4;C.stroke()
   }
  }
  C.restore()
 }
 // Only the foreground overlay changes between assisted and unassisted play.
 function wrist(f,r,h,a,b){
  // Keep the entry point and its wake visible when the line starts running.
  const dt=cl(t-(r.openTime??t),0,.1)
  r.openTime=t
  const q=r.openAmount=apr(r.openAmount||0,held?0:1,8,dt)
  const lift=state.raised?sin(pi*gripEase(t-state.raised,0,.47)):0
  const haul=state.drawn?sin(pi*gripEase(t-state.drawn,0,.71)):0
  const anticipate=f.warn?sin(pi*gripEase(.51-f.next,0,.58)):0
  for(const p of [a,b]){
   const side=p===a?h:-h
   const weight=p===a?1:.52+.4*r.coupling
   const reach=side<0?226:1214
   p.x=mix(p.x,reach,q*.89)+side*weight*(16*lift+22*haul)
   p.y+=q*35+weight*(66*haul-62*lift+22*anticipate)
   p.a+=side*(.055*haul-.045*lift+.037*anticipate)
   p.o=mix(p.o,p===a?.24:.85,q*.72)
   gripFrameArm(p,side)
  }
 }
 function highlight(f,taut){
  const strain=cl((taut-.57)*2.3)
  const warning=f.warn?gripEase(.53-f.next,0,.19):0
  const intensity=max(warning,strain)
  if(intensity<.01)return
  C.save()
  C.globalAlpha*=intensity
  C.lineWidth=5
  C.strokeStyle='#e88e3c66'
  C.stroke()
  C.strokeStyle=taut>.93?'#ffa171':'#ffdf96'
  C.lineWidth=2.3
  C.stroke()
  C.restore()
 }
 // Seat the leading edge on the same world-space jaw used by advanceLanding.
 // Behind and in front of the fish are separate passes of the original mesh.
 function scoop(frame,n,front){
  const lifting=n.stage==='lift'
  const u=lifting?gripEase(n.timer,.05,.9):0
  const reaching=gripEase(age,.25,1.32)
  const x=1004-249*1.145+76*(1-reaching)
  const y=n.y+23+86*(1-reaching)+14*u
  const mesh={...frame,large:false,angle:.032+boat.roll*.04,netX:0,netY:y,
   surface:y-22,netAlpha:reaching*(1-gripEase(u,.42,1)),press:21*sin(pi*u)}
  C.save()
  C.translate(x,0);C.scale(-1.145,1)
  bambooFrame(mesh,front,.61*(1-u))
  if(front&&n.stage==='sweep'&&reaching>.96){
   C.translate(0,y);C.rotate(mesh.angle)
   const gleam=n.band?'#fff2bf':'#ddac67'
   C.beginPath();C.ellipse(0,0,249,55,0,pi-.74,pi)
   C.lineWidth=n.band?5:2;C.strokeStyle=gleam;C.stroke()
  }
  C.restore()
 }
 function label(text,x,y,size,colour=ivory,font=kai,align='center'){
  C.save()
  C.textAlign=align;C.textBaseline='middle';C.fillStyle=colour
  if(colour!==ink){C.shadowColor='#081923b3';C.shadowBlur=6;C.shadowOffsetY=2}
  const fontSize=pocketHUD()&&size>=29&&size<40?max(size,36):size
  C.font=fontSize+'px '+font
  C.fillText(text,x,y)
  C.restore()
 }
 function primary(text,y,fn){
  const hot=button(720,y,334,105,fn)
  C.save()
  C.translate(720,y)
  path('M-160 -33 L-120 -37 Q-30 -39 82 -37 L157 -34 L142 -30 L165 -27 L155 -21 L154 18 L163 30 L142 31 L148 35 Q65 40 -95 36 L-162 32 L-150 28 L-163 24 L-157 9 L-160 -22 L-150 -28 Z',
   hot?'#c64e2b':grad(0,-35,0,37,'#be4c2b','#96341f'))
  path('M-135 -33 Q-53 -37 123 -33 M-122 33 Q14 35 132 32',null,'#ffc78a91',1.6)
  label(text,0,1,40,ivory,brush)
  C.restore()
 }
 function menu(){
  button(1345,66,166,114,toggle)
  rect(0,0,W,121,grad(0,0,0,121,'#081e3542','#081e3500'))
  const a=play==='ready'||play==='won'||play==='lost'
  if(a){
   for(let i=-1;i<=1;i++)line(1324,62+12*i,1366-abs(i)*7,62+12*i,ivory,3.5)
   button(1162,62,175,112,()=>chart.open('book'))
   label('鱼谱',1162,62,34,ivory,kai)
   button(991,62,158,112,()=>chart.open('sea'))
   label('海域',991,62,34,ivory,kai)
  }else for(const x of [1335,1353])line(x,46,x,77,ivory,5)
 }
 function panel(){
  rect(0,0,W,H,grad(0,0,0,H,'#04182254','#04182290','#041822a6'))
  tideWash(720,374,646,571,.83)
  tideWash(720,304,530,248,.38)
  label(active()?'歇一歇':'手线海钓',720,102,60,ivory,brush)
  const touch=lastControl!=='keys'
  const rules=touch?[
   ['放线','点选鱼饵，轻点自动，长按定深'],
   ['咬钩','线轻颤先等，绷直再按住'],
   ['冲刺','猛拽就松手，力道一缓再收'],
   ['控线','横拖控向，上划提线，下拉长收'],
   ['靠舷','网沿亮起，点一下收鱼']
  ]:[
   ['放线','1 2 3 选饵，轻按空格自动放线'],
   ['咬钩','线绷直按住空格，鱼冲就松开'],
   ['控线','左右键控向，上键提线，下键长收'],
   ['靠舷','网沿亮起，按空格收鱼'],
   ['键盘','G 海域   B 鱼谱   H 提示   M 声音']
  ]
  for(let i=0;i<rules.length;i++){
   const y=193+i*61
   label(rules[i][0],pocketHUD()?350:397,y,34,gold,brush)
   label(rules[i][1],pocketHUD()?439:488,y,32,ivory,kai,'left')
  }
  for(const [x,title,on,fn] of [[526,'动作提示',state.help,toggleHelp],[925,'声音',!muted,toggleSound]]){
   button(x,530,334,89,fn)
   label(title+'   '+(on?'开':'关'),x,530,34,on?jade:ivory)
   line(x-124,563,x+124,563,'#fff4d25c',1.5)
  }
  primary(active()?'继  续':'返  回',657,toggle)
  if(active()){
   label('结束本次垂钓',720,755,30)
   button(720,753,295,80,readyTrip)
  }else label(port().n+'   ·   '+skies[state.weather]+'   ·   '+tideNames[+flood],720,755,30,gold)
 }
 function baitRow(){
  // Reuse the bait on the actual hook, including the shrimp's feelers
  // and the moving silver strip on the lure. No extra image atlas.
  const y=566
  tideWash(720,y,489,97,.48)
  for(let i=0;i<3;i++){
   const x=720+(i-1)*207
   const active=state.bait===i
   const hover=button(x,y,202,96,()=>chooseBait(i))
   const pulse=active?1-gripEase(t-state.baitAt,0,.29):0
   C.save()
   C.translate(x,y)
   if(active||hover){
    path('M-95 -29 Q-51 -36 80 -32 L95 -30 L87 -26 L97 -22 L93 21 L96 29 Q18 35 -91 31 L-99 25 L-92 21 Z',
     active?'#ffedbd':'#061e31a6')
    if(active)path('M-84 27 Q-10 30 83 26',null,'#ae652c96',1.7)
   }
   C.save()
   C.translate(-29,-9-pulse*8)
   C.rotate(-.1-.14*pulse)
   const zoom=(i===1?1.67:1.45)*(1+.12*pulse)
   C.scale(zoom,zoom)
   if(tackle.art)baitDress(i,.22,pulse,0,sin(t*3.6)*.46)
   C.restore()
   label(baits[i],36,0,i===2?32:34,active?ink:ivory)
   C.restore()
  }
 }
 function startView(){
  C.save()
  if(site===2)C.translate(-170,-15)
  tideWash(345,202,264,278,site===2?.48:.43)
  label('潮',353,135,116,ivory,brush)
  label('生',350,242,112,ivory,brush)
  for(let i=0;i<3;i++)label(port().n[i],259,114+i*35,31,gold)
  seal(258,232,'海')
  C.restore()
  rect(0,492,W,318,site===2?grad(0,492,0,H,'#051c2d00','#023f4a14','#0649582a','#062d439e'):grad(0,492,0,H,'#051c2d00','#031c2a6b','#041824bd'))
  tideWash(720,487,355,68,site===2?.63:.5)
  if(site===2)tideWash(720,772,409,96,.45)
  label(skies[state.weather]+'  ·  '+tideNames[+flood]+'  ·  水深 '+port().bed+' 米',720,486,31,ivory)
  baitRow()
  primary('放  线',678,cast)
  label('轻点自动   ·   按住放线，松手定深',720,763,30)
 }
 function catchSeal(x,y,s,k=1){
  C.save()
  C.translate(x,y);C.rotate(-.072);C.scale(k,k)
  path('M-27 -48 Q-8 -51 25 -48 L27 -23 L26 45 Q23 50 18 49 L-24 48 Q-29 31 -27 2 Z','#a5301e')
  path('M-22 -43 L20 -42 L21 43 L-21 42 Z',null,'#ffd69e',1.8)
  C.fillStyle='#ffe7bd';C.font='34px '+brush;C.textBaseline='middle';C.textAlign='center'
  C.fillText(s[0],0,-18);C.fillText(s[1],0,19)
  C.restore()
 }
 function smallLink(text,x,y,w,fn){
  const hot=button(x,y,w,80,fn)
  label(text,x,y,33,hot?gold:ivory)
 }
 // The name, scale reading and seal have separate beats. Input always
 // unlocks at the original 440 ms, including on a personal record.
 function result(){
  if(play==='won')return showMoment()
  rect(0,0,W,H,'#07182740')
  rect(0,499,W,311,grad(0,499,0,H,'#02182900','#061b2bd0','#031825ed'))
  tideWash(720,393,620,237,.74)
  label(state.loss,720,349,63,ivory,brush)
  label(state.explain,720,447,35,gold)
  if(state.high!==flood||weatherAt(site)!==state.weather)
   label('下一投  '+skies[weatherAt(site)]+' · '+tideNames[+state.high],720,586,29,gold)
  primary('再试一次',690,cast)
  label('返回选饵',720,770,29)
  button(720,770,238,70,readyTrip)
 }
 function showMoment(){
  const s=state.imprint,marked=!!s.title
  const clock=quietPrint?.matches?2:max(0,age-(marked ? .34 : .15))*(marked?1:1.55)
  const a=gripEase(clock,.01,.21),b=gripEase(clock,.155,.405)
  const d=gripEase(clock,.32,.54),press=gripEase(clock,.375,.565)
  const name=catalog[selected][0]
  landing(false,0)
  print.splash()
  C.save()
  C.globalAlpha=a
  tideWash(720,136,491,180,.66)
  tideWash(720,150,344,147,.29)
  label(name,720,93+10*(1-a),name.length>6?49:58,ivory,brush)
  C.globalAlpha=b
  const px=marked?87:73, number=mass.toFixed(2), y=179+10*(1-b)
  C.font=px+'px '+kai
  const half=C.measureText(number).width/2, x=marked?651:683
  label(number,x,y,px,'#ffda8e',kai)
  label('kg',x+half+14,y+10,42,'#ffda8e',kai,'left')
  if(marked){
   // A fine gold stroke follows the measured width of the lettering.
   // On contact the seal compresses once, then settles in the paper.
   const length=half*2+75,edge=x-half-4,tip=edge+length*gripEase(clock,.21,.55)
   if(tip>edge+1){
    C.globalAlpha=.84*b
    path('M'+edge+' 230 Q'+(edge+tip)/2+' 233 '+tip+' 227 Q'+(edge+tip)/2+' 236 '+edge+' 230','#f9d091')
   }
   C.globalAlpha=press
   const settle=gripEase(clock,.565,.69)
   catchSeal(x+half+126,169-18*(1-press),s.title,.83+.41*(1-press)+.07*settle)
  }
  C.restore()
  rect(0,450,W,360,grad(0,450,0,H,'#041d2900','#031e2ee2','#021725ee'))
  C.save()
  C.globalAlpha=b
  label(s.note,720,552+12*(1-b),s.note.length>22?40:43,ivory,kai)
  C.globalAlpha=d
  label(s.detail+(!state.saved?'   ·   仅本局':''),720,610,32,gold)
  C.restore()
  if(age<.44)return
  primary('再钓一尾',690,cast)
  smallLink('返回选饵',570,770,251,readyTrip)
  button(720,379,820,238,print.show)
  const hot=button(870,766,265,78,print.show)
  label('留作鱼拓',870,766,36,hot?ivory:gold,brush)
  if(state.high!==flood||weatherAt(site)!==state.weather)
   label('下一投  '+skies[weatherAt(site)]+' · '+tideNames[+state.high],1100,688,29,gold)
 }
 function callout(text,colour,kind){
  const y=708
  tideWash(720,y,466,152,.59)
  const strong=kind==='open'||kind==='take'
  if(strong){
   const u=sin(t*9)*4
   for(const sign of [-1,1]){
    const x=720+sign*(text.length*28+45+u)
    const tilt=kind==='open'?1:-1
    path('M'+x+' '+(y-13)+' l'+(tilt*sign*15)+' 13 l'+(-tilt*sign*15)+' 13',null,colour,4)
   }
  }
  label(text,720,y,strong?55:45,colour,brush)
 }
 function playing(){
  if(play==='net')paintLanding()
  surfaceCue()
  if(play==='drop'||play==='bite'||play==='nibble'){
   tideWash(720,82,266,117,.52)
   label(rope.depth.toFixed(1)+' 米',720,62,38,ivory)
   if(play==='drop'&&state.help){
    label(skies[state.weather]+' · '+(state.weather?signs[state.weather]:tideNames[+flood]),720,113,29,gold)
   }
  }
  if(!state.help)return
  const key=lastControl==='keys'
  const down=key?'按住空格':'按住收线'
  if(play==='fight'){
   const f=duel
   tideWash(720,58,203,80,.28)
   label(f.left.toFixed(1)+' m',720,60,36)
   if(free()){
    if(held)callout(key?'松开空格':'松手放线','#ffba85','open')
    else callout('等力道缓下来',ivory)
   }else if(!held)callout(down,gold,'take')
   else if(t<state.until)callout(state.hint,jade)
   else if(age<1)callout('继续按住',jade)
   else if(!f.finalRun&&f.run===0)callout('鱼冲时松手',ivory)
   else if(f.damage>.38)callout('线绷紧了',gold)
  }else if(play==='drop'){
   if(state.sinkKey!==null)callout(rope.depth>=port().bed-.12?'到底了，松手':'松手定深',gold)
   else if(waiting>.12)callout('等鱼咬钩',ivory)
   else callout(state.manual?'正在下沉':'按住可再放深',ivory)
  }else if(play==='nibble')callout('轻颤，先等',ivory)
  else if(play==='bite')callout(state.grip?'继续按住':down,state.grip?ivory:gold,'take')
  else if(play==='net'){
   const n=landingPass
   if(n.stage==='lift')callout('收住了',jade)
   else if(n.stage==='miss')callout('还有一次',gold)
   else if(n.stage==='sweep'){
    if(n.band)callout(key?'空格收鱼':'点一下收鱼',gold,'take')
    else if(n.timer>.13)callout(n.attempt?'最后一次，等鱼入网':'等鱼入网',ivory)
   }
  }
 }
 function paintTrip(){
  if(print.active){print.paint();return}
  if(state.page){chart.paint();return}
  if(play==='won'&&paused)landing(false,0)
  if(paused){
   if(play==='net')paintLanding()
   panel()
   return
  }
  if(play==='ready')startView()
  else if(play==='won'||play==='lost')result()
  else playing()
  menu()
  catchView.paint()
 }
 return {init,step,orders,catchView,paint:paintTrip,land,lost,clear,state,wrist,highlight,scoop,contact,print}
}
