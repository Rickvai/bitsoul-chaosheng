// Sight fishing. A touch asks the crew to put the lure in front of the
// fish. Pulling the lure up during pursuit is an optional, physical jig.
function sightMark(id){
 const r=historyBook[id];
 return !!(r&&Number.isSafeInteger(r.sighted)&&r.sighted>0&&r.sighted<=r.count)
}
function sightCount(index=site){return ports[index].fish.filter(sightMark).length}
function sightGoal(i=site,start=0){
 const groups=[0,1,2].map(j=>3*i+(j+start)%3);
 return groups.find(p=>folioFish(p).some(id=>!historyBook[id]))??
   groups.find(p=>folioFish(p).some(id=>!sightMark(id)))??groups[0]
}
function sightFromPhoto(){
 if(!folio?.shot||crossing||mission||hunt)return;
 const p=folio.page;
 openCove(sightGoal(Math.floor(p/3),p%3+1))
}
function openCove(page=sightGoal(),watch=false,scroll=false,keepWater=false){
 if(!Number.isInteger(page)||page<0||page>=12)return;
 if(keepWater&&cove?.trail)stopWatch(true);
 reset();site=tab=Math.floor(page/3);ready();go('pool');deep=1;
 const fish=folioFish(page).map((id,j)=>{
  const x=[337,1100,666][j],y=[226,305,463][j];
  const w=cl(418+22*Math.log(catalog[id][1]+.37),384,526);
  return {id,j,x,y,w,span:w,dir:j===1?-1:1,spin:j*2.1,yaw:0,pitch:0,roll:0,ox:x,oy:y}
 });
 const focus=fish.find(q=>!historyBook[q.id])||fish.find(q=>!sightMark(q.id))||fish[0];
 cove={page,fish,clock:0,focus:focus.j,aim:-1,x:731,y:174,vx:0,vy:0,drag:null,
  chase:0,tug:0,rise:0,whale:watch&&sightCount()>=3,photo:null,clear:false,call:0};
 if(scroll&&sightCount()===9)showScroll();
 else if(cove.whale)seaCall();
 hit=[];invalidate()
}
function seaCall(){
 if(!cove?.whale||!soundCtx||muted)return;
 // An original glissando, harmonics follow a single soft envelope.
 const now=soundCtx.currentTime,second=cove.call%2;
 for(let j=1;j<=3;j++){
  const o=soundCtx.createOscillator(),a=soundCtx.createGain(),s=now+.04*j;
  o.type='sine';o.frequency.setValueAtTime((second?156:91)*j,s);
  o.frequency.exponentialRampToValueAtTime((second?102:169)*j,s+1.08);
  o.frequency.exponentialRampToValueAtTime((second?118:135)*j,s+2.35);
  a.gain.setValueAtTime(.0001,s);a.gain.exponentialRampToValueAtTime(.066/j,s+.47);
  a.gain.exponentialRampToValueAtTime(.0001,s+2.78);
  o.connect(a);voiceAt(a,second?.39:-.35);o.start(s);o.stop(s+2.8);
  (cove.tones||(cove.tones=[])).push({a,o});
  o.onended=()=>{o.disconnect();a.disconnect();if(cove?.tones)cove.tones=cove.tones.filter(v=>v.o!==o)}
 }
}
function stopWatch(keepWater=false){
 if(!keepWater)gardenSea.release();
 if(cove?.photo)cove.photo.width=0;
 for(const {a,o} of cove?.tones||[]){
  const now=soundCtx.currentTime;
  a.gain.cancelScheduledValues(now);a.gain.setTargetAtTime(0,now,.033);o.stop(now+.18)
 }
 cove=null
}
function sightPick(index){
 const a=cove;
 if(!a||a.whale||a.scroll||a.trail||play!=='pool'||!a.fish[index])return;
 if(a.led!=null&&a.fish[index].id!==a.led)return;
 if(a.escort)a.escort.key=null;
 a.focus=index;
 if(a.aim===index)return;
 a.aim=index;a.pulled=false;a.chase=0;a.tug=0;a.rise=0;
 const f=a.fish[index],slot=port().fish.indexOf(f.id);
 level=Math.floor(slot/3);flavor=slot%3;weight=level===2?2:1;
 a.depth=level?port().bed*(level===1?.48:.84):2.08;
 rope=new Line;
 pluck(440+index*80,.036,.43,716,(f.x-720)/825)
}
function sightAt(a,x,y){
 let near=-1,d=1;
 for(const f of a.fish){
  const label=abs(x-f.x)<132&&y-f.y>=54&&y-f.y<=134;
  const r=Math.min(label?.75:1,Math.hypot((x-f.x)/(.54*f.w),(y-f.y-13)/max(108,.25*f.w)));
  if(r<d){near=f.j;d=r}
 }
 return near
}
function sightPointer(key,x,y,down,from){
 const a=cove;
 if(!a||a.whale||a.scroll||play!=='pool')return;
 if(a.trail){pathPoint(key,x,y,down);return}
 if(!down&&a.drag?.key!==key)return;
 const near=sightAt(a,x,y);
 // Across scenes only accept a continuous hold over one fish, never a swipe.
 if(from&&(near<0||near!==sightAt(a,from.startX,from.startY)))return;
 if(down)a.drag={key,x,y,startY:y};
 const g=a.drag;
 if(g?.escort){g.x=x;g.y=g.startY=y;g.escort=false;return}
 if(near>=0&&(down||a.aim<0))sightPick(near);
 if(!down&&a.aim>=0&&a.chase<(a.pair?pairWindow:1.12)){
  const delta=g.y-y;
  if(a.pair)a.rise=cl(g.startY-y,0,140);
  else if(abs(delta)<215)a.rise=cl(a.rise+delta,0,140);
  if(a.rise>48)sightJig()
 }
 g.x=x;g.y=y
}
function sightJig(){
 const a=cove;
 if(!a||a.whale||a.scroll||a.aim<0||play!=='pool'||a.pulled||a.chase>(a.pair?pairWindow:1.12))return;
 a.tug=.74;a.pulled=true;
 if(a.pair)a.pair.lift=a.chase;
 pluck(548,.038,.33,847)
}
function sightInput(k){
 const a=cove;
 if(a.trail){pathInput(k);return}
 if(k==='KeyL'&&pathReady()){startTidepath();return}
 if(k==='Escape'||k==='KeyH'){
  if(a.whale||a.scroll)openCove(a.page);
  else reset();
  return
 }
 if(a.scroll){
  if(k==='KeyS')saveWhale();
  if(k==='KeyC')a.clear=!a.clear;
  return
 }
 if(a.whale){
  if(k==='KeyS'&&a.photo)saveWhale();
  if(k==='KeyR'&&a.photo)openCove(a.page,true);
  if(k==='Space'||k==='Enter')snapWhale();
  if(k==='KeyC'&&!a.photo)a.clear=!a.clear;
  return
 }
 if(play==='bite'){
  if(['Enter','Space','KeyA','KeyD','ArrowRight','ArrowLeft','Digit'+(a.aim+1)].includes(k))sightHook(k);
  return
 }
 if(k==='KeyZ'&&sightCount()===9){showScroll();return}
 if(k==='KeyW'&&sightCount()>=3){openCove(a.page,true);return}
 if(k==='ArrowRight'||k==='ArrowLeft'){changeShoal(k==='ArrowRight'?1:-1);return}
 if(k==='ArrowUp'){sightJig();return}
 if(/^Digit[123]$/.test(k))sightPick(Number(k.slice(-1))-1);
 if(k==='Enter'||k==='Space')sightPick(a.focus);
 if(a.aim>=0&&['Enter','Space','Digit1','Digit2','Digit3'].includes(k))a.press=k
}
function changeShoal(d){openCove(3*site+(cove.page%3+3+d)%3)}
function sightHook(key,point=cove?.drag){
 if(!cove||play!=='bite'||!lesson?.reef)return;
 cove=null;gardenSea.release();
 lesson.input=key;lesson.pressed=true;guideAction();
 if(point&&typeof key==='number')catchGrip(key,point.x,point.y);
 side=-1;hit=[];invalidate()
}
function sightBite(a,f){
 selected=f.id;
 const big=!!(a.pair&&a.led===selected&&a.pulled);
 mass=catalog[selected][1]*(big?1.43+.21*random():.56+.83*random());
 lesson={site,id:selected,name:catalog[selected][0],slot:port().fish.indexOf(selected),layer:level,
  depth:a.depth,bait:flavor,reef:true,page:a.page,led:a.led===selected,stroke:a.stroke&&a.led===selected,jigged:!!a.pulled,skilled:known()>0,holding:false,pressed:false};
 if(a.pair){lesson.pair=true;lesson.largePair=big;lesson.jigged=big&&!a.pair.assisted}
 go('bite');biteLength=4.8;
 pluck(619,.064,.55,916,(f.x-720)/860);hit=[];
 const key=a.drag?.key??a.press;
 if(key!=null)sightHook(key)
}
function sightWin(rec){
 const old=sightCount(),id=selected,previous=guidedMark(id)?rec.led:0;
 rec.sighted=(sightMark(id)?rec.sighted:0)+1;
 const n=sightCount();
 duel.metWhale=old<3&&n===3;
 duel.scroll=old<9&&n===9;
 duel.pathNew=pathReady()&&(duel.metWhale||rec.count===1&&localCatch()===6);
 if(lesson.jigged){points+=100;rec.lured=true}
 if(lesson.led){
  rec.led=previous+1;
  if(lesson.stroke)points+=120
  if(lesson.largePair&&lesson.id===id&&port().fish.includes(id)){
   const prior=pairRecord(id);
   rec.pair=max(prior,mass);
   duel.paired=!!pairRecord(id);
   duel.freshPair=duel.paired&&!prior
  }
 }
 if(duel.metWhale)pluck(277,.072,1.85,554);
 const lead=duel.scroll?'九种鱼齐了，收下九鱼图':duel.pathNew?(duel.drawn?'已解锁鲸湾寻鱼':duel.metWhale?'鲸群来了，右侧可跟蝠鲼寻鱼':'本港已钓六种，右侧可跟蝠鲼寻鱼'):duel.metWhale?'鲸群来了，跟它潜入海里':n<3?'看鱼下钩   '+n+' / 3   ·   观鲸':lesson.led?'鲸湾寻鱼   '+port().fish.filter(guidedMark).length+' / 9':n===9?'九种齐了，去别处看看':'看鱼下钩   '+n+' / 9    ·    '+(n>old?'新鱼种':'已钓过');
 const gains=[];
 if(lesson.stroke)gains.push('一笔连游 +120');
 else if(lesson.led)gains.push('逐群点选');
 if(lesson.jigged)gains.push('提饵 +100');
 if(duel.drawn)gains.push('长收 +70');
 if(duel.releases)gains.push('放线 +'+duel.releases*50);
 if(duel.paired&&!duel.scroll){
  const count=pairCount();
  return [...gains,(duel.freshPair?'新':'')+'双鱼笺  '+count+' / 9'].join('   ·   ')
 }
 return [...gains,lead].join('   ·   ')
}
function sightReturn(){
 const p=lesson.page,grip=play==='release'&&lesson.waitGrip;
 const next=folioFish(p).some(id=>!historyBook[id]||localCatch()===9&&!sightMark(id))?p:sightGoal(site,p%3+1);
 openCove(next,!!duel?.metWhale,!!duel?.scroll);
 if(grip&&grip.key===dragID&&V.hasPointerCapture(grip.key))sightPointer(grip.key,grip.x,grip.y,true,grip)
}
function followShell(a){
 const g=a.escort,key=g.key;
 if(key==null||a.clock<1.03||a.aim>=0)return;
 g.key=null;
 if(typeof key==='number'){
  if(key!==dragID||!V.hasPointerCapture(key))return;
  const f=a.fish[a.focus];
  a.drag={key,x:f.x,y:f.y,startY:f.y,escort:true}
 }else a.press=key;
 sightPick(a.focus)
}
function passTurtle(a){
 const g=a.escort,u=a.clock;
 if(u>=2.98)return;
 // Keep the prior fish moving on their last headings while we pass them.
 if(g.leaving&&u<.52){
  const fade=1-pairEase(u/.52);
  for(const q of g.leaving){
   C.save();C.globalAlpha=fade;C.translate(q.x+(q.vx||0)*u,q.y+(q.vy||0)*u+u*u*187);C.rotate(q.tilt);
   if(!swimmer)C.scale(cos(q.turn),1);
   fishArt(q.id,0,0,q.w*(1+.18*u),q.phase+u*3,q.turn,.066*sin(q.phase*.62),.14);C.restore()
  }
 }
 const d=pairEase(u/3),s=sin(pi*d),turn=pairEase(u/1.2);
 C.save();
 C.globalAlpha=1-pairEase((u-2.49)/.48);
 drawSeaTurtle(C,g.x-107*u-408*d,mix(g.y,150,turn)-22*s+9*sin(3*u),g.w*(1-.58*turn),g.clock+u,-1,site,.04+.18*sin(2.2*u));
 C.restore()
}
function coveNose(f){
 const n=flankNose(f.id,f.w,0,f.spin,swimmer?f.yaw:0,f.roll);
 return {x:f.dir*n.x,y:n.y}
}
function schoolStep(dt){
 const a=cove;
 if(!a||a.photo)return;
 a.clock+=dt;t+=dt;age+=dt;
 const u=a.clock;
 if(a.trail){stepTidepath(dt);return}
 if(a.whale){
  if(Math.floor(u/7.5)>a.call){a.call++;seaCall()}
  if(a.auto&&u%15<1.45&&u%15>=1.36)snapWhale();
  return
 }
 if(a.escort)followShell(a);
 const bite=play==='bite',f=a.fish[a.aim];
 if(bite&&age>biteLength){
  lesson=null;go('pool');a.aim=-1;a.drag=null;a.pulled=false;a.chase=0;
  a.press=null;a.led=null;a.stroke=false;a.pair=null;a.hint=u+2.7;pluck(360,.033,.54,230);return
 }
 let x=728+29*sin(u*.85),y=171+13*sin(u*1.5);
 if(f){
  a.chase+=dt;a.tug=max(0,a.tug-dt);
  const lift=a.tug>0?sin(pi*pow(1-a.tug/.74,.65)):0;
  x=f.ox+f.dir*(f.span*.38+97+12*sin(u*2.03));
  y=f.oy-11+13*sin(u*2.48)-lift*86;
  if(a.drag&&a.chase<.58){x+=cl(a.drag.x-x,-62,62)*(1-a.chase/.58);y+=cl(a.drag.y-y,-69,69)*(1-a.chase/.58)}
  if(bite){x+=f.dir*34*sin(age*4.5);y-=11*sin(age*7)}
  // Advance a real line at 120 Hz in short batches during the approach.
  // The visual edit from the boat to below water omits the long free fall.
  for(let n=0;n<14&&rope.depth<a.depth;n++)rope.sink(step,t,port().flow,masses[weight],port().bed,true,0,boat.x,boat.z);
  if(rope.depth>=a.depth)rope.sink(dt,t,port().flow,masses[weight],port().bed,false,0,boat.x,boat.z)
 }else if(a.drag){x=cl(a.drag.x,88,1350);y=cl(a.drag.y,116,616)}
 if(a.pair&&f){
  chaseLure(a,dt);
  if(!bite&&a.chase>=pairBite&&rope.depth>=a.depth*.84)sightBite(a,f);
  return
 }
 const k=132,drag=19;
 a.vx+=dt*(k*(x-a.x)+port().flow*870-drag*a.vx);
 a.vy+=dt*(k*(y-a.y)-drag*a.vy);
 a.x+=a.vx*dt;a.y+=a.vy*dt;
 const grab=f?cl((a.chase-(a.pulled?.91:1.12))/.48):0;
 const lock=grab*grab*(3-2*grab);
 for(const b of a.fish){
  const target=b===f,j=b.j,r=u*(.83+.13*j)+j*1.8;
  b.spin+=dt*(2.45+(target?3.6+3.2*grab:0)+.6*sin(r));
  b.w=apr(b.w,b.span*(target?1.15:.97+.045*sin(.54*r)),3.7,dt);
  b.yaw=.17*sin(r*.89);b.roll=.09*cos(b.spin*.56);
  let px=b.ox+51*sin(r),py=b.oy+19*cos(1.67*r);
  if(target){
   const n=coveNose(b);
   const ease=cl(a.chase*1.3);
   px=mix(px,a.x-n.x-b.dir*(68+13*sin(u*7)),ease);
   py=mix(py,a.y-n.y+10*sin(u*5),ease);
   b.x=mix(apr(b.x,px,5.2,dt),a.x-n.x,lock);
   b.y=mix(apr(b.y,py,5.2,dt),a.y-n.y,lock)
  }else{
   b.x=apr(b.x,px,3.2,dt);b.y=apr(b.y,py,3.2,dt)
  }
 }
 if(!bite&&f&&grab>=1&&rope.depth>=a.depth*.84)sightBite(a,f)
}
function drawReef(){
 const a=cove,u=a.clock+(a.pair?.lastClock||0);
 C.save();
 gardenSea(C,u+(a.escort?.clock||0),site);
 if(a.pair&&a.chase<1.25){
  const px=(u*49+1030)%2470-520;
  C.save();C.globalAlpha=(site===3?.78:.68)*(1-pairEase(a.chase/1.25));
  baleenPaint(C,px,171+17*sin(.6*u),.354,.38*u,site,false);
  baleenPaint(C,px+74,101+8*sin(.7*u),.144,.38*u,site,true);C.restore()
 }
 if(a.whale){
  whalePass(C,u,site)
 }else{
  const f=a.fish[a.aim],strike=play==='bite',fade=cl(a.chase*1.72);
  if(a.escort){
   passTurtle(a);
   C.globalAlpha=pairEase((u-.47)/.51)
  }
  const bend=cl(rope.bend*338/max(1,rope.depth),-181,181);
  const sway=sin(u*1.3)*11;
  const lineOpacity=a.escort?pairEase((u-1.04)/.43):1;
  C.save();C.globalAlpha*=lineOpacity;C.beginPath();C.moveTo(a.x-bend-sway-52*port().flow-a.vx*.13,-5);
  C.quadraticCurveTo(a.x-.29*bend+14*port().flow,123,a.x,a.y);
  C.lineWidth=1.55;C.strokeStyle=grad(0,35,0,147,'#e1f9df00','#e1f9dfbf');C.stroke();C.restore();
  function drawOne(q){
   const active=f===q,lone=!f,dim=!active&&!lone;
   const x=q.x,y=q.y;
   C.save();C.translate(x,y);C.scale(q.dir,1);
   if(dim)C.globalAlpha=1-.31*fade;
   shade(0,18,q.w*.49,q.w*.166,.155);
   fishArt(q.id,0,0,q.w,q.spin,q.yaw,q.roll,dim?.55*fade:0);
   C.restore();
   if(!lone)return;
   const got=sightMark(q.id),hot=abs(hover[0]-x)<q.w*.48&&abs(hover[1]-y)<95;
   const yy=y+cl(q.w*(flankHeight[q.id]*.00041+.043),64,95)+16;
   const name=catalog[q.id][0],key=touchHints()?'':(q.j+1)+'  ';
   const small=pocketHUD(),size=small?(max(innerWidth,innerHeight)<486?48:39):name.length>6?24:28;
   shade(x,yy,112+10*name.length,44,.61);
   const fresh=!historyBook[q.id];
   tx(key+name,x,yy,size,hot||fresh?gold:got?jade:ivory);
   if(fresh){
    const left=x-(name.length*size+key.length*13)*.5-(small?31:30);
    C.save();C.translate(left,yy);C.scale(small?1.13:.81,small?1.13:.81);seal(0,0,'新');C.restore()
   }
   if(got){
    const left=x-(name.length*size+key.length*13)*.5-(small?31:25);
    C.save();C.translate(left,yy);C.scale(small?1.13:.74,small?1.13:.74);seal(0,0,'引');C.restore()
   }
  }
  if(a.pair){
   drawShoalRefuge(C,a.pair.dance,a.pair,a);
   drawChasers(a.pair,a);pairLiftSign(a)
  }
  else{
   for(const q of a.fish)if(q!==f)drawOne(q);
   if(f)drawOne(f)
  }
  const swallow=strike?cl(age*11):0;
  C.save();C.globalAlpha*=lineOpacity;tackle(a.x,a.y,f?flavor:0,1.24,swallow,true);C.restore();
  if(f&&!strike){
   const beat=cl(a.chase/(a.pair?pairBite:a.pulled?1.39:1.60));
   C.save();C.translate(a.x,a.y);C.rotate(-pi/2);
   C.beginPath();C.arc(0,0,36,0,ta*beat);C.lineWidth=2.15;C.strokeStyle=a.pulled?jade:gold;C.stroke();C.restore()
  }
 }
 if(a.escort)C.globalAlpha=1;
 if(typeof gardenFront==='function')gardenFront(C,u+(a.escort?.clock||0),site);
 C.restore()
}
function showScroll(){
 if(!cove||cove.whale||sightCount()!==9||play!=='pool')return;
 if(cove.photo)return;
 const canvas=document.createElement('canvas'),prev=C;
 canvas.width=3600;canvas.height=2025;
 try{
  C=canvas.getContext('2d',{alpha:false});C.scale(2.5,2.5);
  drawScroll(C,site)
 }finally{C=prev}
 cove.photo=canvas;cove.scroll=true;cove.drag=null;
 gardenSea.release();hit=[];invalidate()
}
function snapWhale(){
 const a=cove;if(!a?.whale||a.photo)return;
 if(a.clock%15>7.3&&a.clock%15<12){
  if(!a.auto)pluck(425,.034,.45,620);
  a.auto=true;return
 }
 a.auto=false;
 const canvas=document.createElement('canvas'),prev=C;
 canvas.width=2560;canvas.height=1440;
 try{C=canvas.getContext('2d',{alpha:false});C.scale(canvas.width/W,canvas.height/H);drawReef()}
 finally{C=prev}
 a.clear=false;a.photo=canvas;hit=[];pluck(880,.055,.42,1234);invalidate()
}
function saveWhale(){
 if(!cove?.photo)return;
 const link=document.createElement('a');
 link.download='潮生·'+port().n+(cove.scroll?'·九鱼图.png':'·鲸游.png');link.href=cove.photo.toDataURL('image/png');
 document.body.appendChild(link);link.click();link.remove()
}
function drawCove(){
 if(cove.trail){drawTidepath();return}
 const a=cove,n=sightCount(),f=a.fish[a.aim],struck=play==='bite';
 C.save();
 if(a.scroll&&!a.clear){
  rect(0,0,W,H,grad(0,0,W,H,'#1e4248','#071b25','#0f2f38'));
  C.drawImage(a.photo,125,12,1190,669.375);
  tx('‹   回鱼群',167,743,28);button(167,742,247,109,()=>openCove(a.page));
  tx(port().n+'   ·   九鱼图',720,737,34,ivory,brush);
  action('保存图片',1235,743,248,saveWhale,true);
  button(720,347,1190,669,()=>a.clear=true);
  C.restore();return
 }
 if(a.photo)C.drawImage(a.photo,0,0,W,H);else drawReef();
 if(a.clear){
  button(720,405,1440,810,()=>{a.clear=false;invalidate()});C.restore();return
 }
 rect(0,0,W,143,grad(0,0,0,143,'#021d2ac2','#041c2700'));
 rect(0,603,W,207,grad(0,603,0,810,'#011b2400','#031b2ad4','#031823f5'));
 tx(a.whale?'‹    鱼 群':'‹    回 港',118,56,28);
 button(118,54,210,102,()=>a.whale?openCove(a.page):reset());
 if(a.whale){
  tx(port().n+'    ·    鲸 游',720,58,36,ivory,brush);
  if(a.photo){
   action(touchHints()?'再拍一次':'再拍一次  R',210,728,261,()=>openCove(a.page,true));
   tx('2560  ×  1440',720,728,24);
   action(touchHints()?'保存图片':'保存图片  S',1228,728,271,saveWhale,true)
  }else{
   const away=a.clock%15>7.3&&a.clock%15<12;
   if(a.auto)tx('等鲸游回，自动拍下',720,740,29,ivory);
   else action(away?'等 鲸 入 镜':touchHints()?'拍 下 来':'拍 下 来   空格',720,740,309,snapWhale,true);
   action('隐藏界面',1228,728,246,()=>a.clear=true);
   if(pathReady())action(touchHints()?'鲸湾寻鱼':'鲸湾寻鱼  L',212,728,279,startTidepath,true);
   else tx('本港再钓 '+(6-localCatch())+' 种可寻鱼',222,728,27,gold)
  }
  C.restore();return
 }
 if(pathReady()&&!struck&&!f)action(touchHints()?'鲸湾寻鱼':'鲸湾寻鱼  L',360,54,228,startTidepath,true);
 tx(a.pair?'双 鱼 争 饵':a.escort?'海 龟 领 路':port().n+'    ·    '+folioTitles[a.page],720,54,32,ivory,brush);
 if(a.pair){
  tx('双鱼笺  '+pairCount()+' / 9',1297,54,28,gold)
 }else if(n===9&&!struck){
  action('九鱼图',1101,53,179,showScroll);
  action('去看鲸',1312,53,187,()=>openCove(a.page,true))
 }else if(n>=3&&!struck){
  action(touchHints()?'去看鲸  ›':'去看鲸    W',1299,53,234,()=>openCove(a.page,true))
 }else tx('引鱼   '+n+' / 9',1297,54,25,gold);
 if(!struck&&!a.pair){
  for(const d of [-1,1]){
   const x=720+529*d;
   action(d<0?'‹   上一群':'下一群   ›',x,721,236,()=>changeShoal(d))
  }
 }
 let tip,hint;
 if(struck){
  tip='提线！';hint=lastControl==='mouse'?'按住左键，别松手':touchHints()?'按住水面，别松手':'按住空格，别松手';
  line(511,708,929,708,'#d8fdda5e',3);
  line(511,708,511+418*cl(1-age/biteLength),708,gold,4)
 }else if(a.pair){
  const pass=a.chase>pairWindow;
  tip=a.pulled?'大鱼追上来了':a.pair.direct?'大鱼正在靠近':pass?'小鱼追上来了':directHints()?'上划，引大鱼':'按 ↑ 引大鱼';
  hint=a.pulled||a.pair.direct?'保持按住，钓起得双鱼笺':pass?'保持按住，等它咬牢':'也可一直按住钓小鱼'
 }else if(a.escort?.key!=null){
  tip='跟上海龟';hint='继续按住，入网再松手'
 }else if(f){
  tip=catalog[f.id][0]+(a.pulled?'   追上来了':'   在追饵');
  hint=a.pulled?'提饵成功，钓到加 100 分':a.escort?'继续按住，入网再松手':a.chase>1.12?'准备提线，保持按住':directHints()?'按住等它咬，往上划提饵能加分':'按住等它咬，按 ↑ 提饵加分'
 }else{
  tip=a.hint>a.clock?'鱼松口了，再选一条':directHints()?'按住一条鱼，等它上钩':'按住一条鱼，或按住数字键';
  const all=localCatch();
  hint=n===9?'本港九种鱼都已引来，可赏九鱼图':n>=3?(all<6?'本港再钓 '+(6-all)+' 种新鱼，解锁鲸湾寻鱼':'引鱼 '+n+' / 9   ·   集齐九种，绘成九鱼图'):
   all<6?'钓「新」鱼   ·   看鲸 '+n+' / 3   ·   蝠鲼 '+all+' / 6':'在这里再钓 '+(3-n)+' 种没盖「引」印的鱼看鲸'
 }
 tx(tip,720,668,tip.length>12?37:43,struck?gold:ivory,brush);
 tx(hint,720,752,26,struck?ivory:gold);C.restore()
}
