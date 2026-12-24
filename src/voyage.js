// One persistent logbook. Previewing the chart never spends a cast or a tide.
const wakeKey='chaosheng.voyage1';
let crossing=null,chart=false,course=0,autopilot=null,castHint=null,seaBook={turn:0,best:0,medals:0,log:null},saving=true;
function rememberSea(){
 try{localStorage.setItem(tideKey(wakeKey),JSON.stringify(seaBook));saving=true}
 catch{saving=false}
}
function recallSea(){
 let v;
 try{v=JSON.parse(localStorage.getItem(tideKey(wakeKey)))}
 catch{return}
 const nat=(x,n)=>Number.isInteger(x)&&x>=0&&x<=n;
 // Even at the fastest legal pull rhythm a complete three-leg haul stays under 12k.
 if(!v||!nat(v.turn,1e8)||!nat(v.best,12000)||!nat(v.medals,15))return;
 if(!v.turn&&(v.best||v.medals))return;
 // A corrupt active trip must not wipe the player's valid lifetime record.
 seaBook={turn:v.turn,best:v.best,medals:v.medals,log:null};
 const a=v.log;
 if(!a||!nat(a.start,3)||!nat(a.port,3)||!nat(a.strikes,2)||!nat(a.score,12000)||
    !Array.isArray(a.fish)||a.fish.length>3||!['plot','home','broken','done'].includes(a.state))return;
 const n=a.fish.length,plot=a.state==='plot',done=a.state==='done',broken=a.state==='broken';
 if(done!==(n===3)||broken!==(a.strikes===2)||(a.state==='home'&&n===0))return;
 if(!plot&&(!v.turn||v.best<a.score||typeof a.newBest!=='boolean'||
    a.newBest&&(v.best!==a.score||!a.score)))return;
 if(done&&(!(v.medals&(1<<a.start))||typeof a.firstSeal!=='boolean'))return;
 // Settling advances the tide once. Replay from the departure port on the old tide.
 const tide=v.turn-(plot?0:1),trip={start:a.start,port:a.start,fish:[]};
 let sum=0;
 for(let i=0;i<n;i++){
  const r=a.fish[i];
  if(!r||r.port!==trip.port||!nat(r.id,catalog.length-1)||!nat(r.seal,1)||!nat(r.sum,4000)||!Number.isFinite(r.kg))return;
  const p=passageOptions(trip,tide)[r.seal];
  // Before the deeper final lane was introduced, bait 1 could award a midwater
  // fish instead. Only an already settled record can contain that third fish.
  const oldFinish=done&&i===2&&p.seal&&p.bait===1&&trip.port!==2&&r.id===ports[trip.port].fish[4];
  if(r.id!==p.id&&!oldFinish)return;
  const size=r.kg/(catalog[r.id][1]*(p.seal?1.42:1));
  if(size<.56-1e-8||size>1.39+1e-8)return;
  // landed() can add 44 for prompt timing and 80 for a first catch. A combo
  // requires >.27 s between pulls and a fight ends after 80 s.
  // A bank earns once per burst. Older logs predate directional play.
  const guided=r.guided===undefined?0:r.guided;
  if(!nat(guided,29)||guided&&catalog[r.id][2]===2)return;
  const finish=r.finish===undefined?0:r.finish;
  if(![0,30,60,90].includes(finish))return;
  const extra=r.sum-125-(p.seal?320:120)-90*i-guided*30-finish;
  if(![0,44,80,124].some(bonus=>{
    const chain=Math.round((extra-52-24*Math.sqrt(r.kg)-bonus)/8);
    return nat(chain,300)&&extra===Math.round(52+24*Math.sqrt(r.kg)+chain*8+bonus)
  }))return;
  trip.fish.push({id:r.id,kg:r.kg,port:r.port,seal:r.seal,sum:r.sum,...(guided?{guided}:{}),...(finish?{finish}:{})});
  if(i<2)trip.port=p.next;
  sum+=r.sum
 }
 if(trip.port!==a.port||a.score!==(broken?Math.floor(sum/2):sum+(done?400:0)))return;
 trip.state=a.state;trip.score=a.score;trip.strikes=a.strikes;
 if(!plot)trip.newBest=a.newBest;
 if(done)trip.firstSeal=a.firstSeal;
 seaBook.log=trip
}
function chartOpen(){
 const a=seaBook.log;
 if(a){crossing=a;site=a.port}
 else crossing={start:site,port:site,strikes:0,score:0,fish:[],state:'plot'};
 chart=true;course=0;pageMap=journal=mission=paused=false;castHint=null;autopilot=null;
 up();invalidate()
}
function chartClose(){
 if(!chart||!crossing)return;
 const result=crossing?.state!=='plot';
 if(result){seaBook.log=null;rememberSea()}
 crossing=null;chart=false;reset();invalidate()
}
function atChart(){
 const a=crossing;
 reset();crossing=a;site=a.port;course=0;chart=true;invalidate()
}
function cashOut(state){
 const a=crossing;if(!a||a.state!=='plot')return;
 a.state=state;
 if(state==='broken')a.score=Math.floor(a.score/2);
 if(state==='done'){
  const bit=1<<a.start;
  a.firstSeal=!(seaBook.medals&bit);
  seaBook.medals|=bit;
  a.score+=400
 }
 a.newBest=a.score>seaBook.best;
 seaBook.best=max(seaBook.best,a.score);
 seaBook.turn++;seaBook.log=a;rememberSea()
}
function retryPassage(){
 let start=crossing.start;
 chartClose();site=start;chartOpen()
}
function passageOptions(a=crossing,turn=seaBook.turn){
 const leg=a.fish.length,seed=turn+leg*5+a.port*2+a.start*4;
 const unvisited=[1,2,3].map(n=>(a.port+n)%4).filter(n=>!a.fish.some(r=>r.port===n));
 return [0,1].map(seal=>{
  const bait=(seed+2*seal+leg)%3;
  let layer=seal?1+(seed+leg+Math.floor(seed/3))%2:(leg===2&&seed%2?1:0);
  // The original parity tied cut bait to midwater outside the offshore finale.
  // Allow all deep species on the last leg without changing the port sequence.
  if(seal&&leg===2&&(a.port===2||bait===1))layer=2;
  const id=ports[a.port].fish[layer*3+bait];
  const next=unvisited[(seal+leg+Math.floor(seed/3))%unvisited.length];
  return {seal,layer,bait,id,next,x:seal?5.9:-5.9,z:seal?18:16,dist:19}
 })
}
function beginPassage(){
 if(!chart||!crossing)return;
 if(crossing.state!=='plot'){retryPassage();return}
 const a=crossing;
 chart=false;seaBook.log=a;rememberSea();crossing=null;
 sailOut();crossing=a;site=a.port;
 boat.ports=passageOptions();autopilot=boat.ports[course];
 castHint=null;invalidate()
}
function passageAim(n){
 if(!crossing||play!=='sail')return;
 course=n;autopilot=boat.ports[n];boat.desired=0;pluck(n?523:392,.046,.22)
}
function passageFail(){
 if(!crossing||crossing.state!=='plot')return;
 const a=crossing;
 a.strikes++;
 if(a.strikes>=2)cashOut('broken');
 seaBook.log=a;rememberSea()
}
function passageCatch(){
 const a=crossing,p=boat.spot;
 if(!a||!p||a.state!=='plot')return;
 const hitTarget=selected===p.id;
 const extra=hitTarget?(p.seal?320:120)+a.fish.length*90:0;
 points+=extra;
 report=hitTarget?(p.seal?'逆流擒获':'顺流中鱼')+'   ·   远航加分  +'+extra:'过路鱼也入谱   ·   放流后再追'+catalog[p.id][0];
 if(hitTarget){
  a.score+=points;
  a.fish.push({id:selected,kg:mass,port:site,seal:p.seal,sum:points,...(duel.guided?{guided:duel.guided}:{}),...(duel.finish?{finish:duel.finish}:{})});
  if(a.fish.length===3)cashOut('done');else a.port=p.next;
  seaBook.log=a;rememberSea()
 }
}
function voyageReturn(){
 if(lesson?.reef&&!lesson.branch){sightReturn();return}
 if(lesson){
  const next=afterCatchGoal();
  // Transfer only an uninterrupted grip on the next cast, never a tap
  // from the previous fish. Releasing or suspending clears waitGrip.
  const press=play==='release'&&riding(lesson)?lesson.waitGrip:null;
  if(next.fromNet&&riding(lesson)&&riding(next)&&next.site===site&&play==='release'){
   const current={x:boat.x,z:boat.z},ride=duel.rush&&!duel.pod?duel.rush:0;
   beginLesson({...next,ride,current})
  }else if(!followTide(next))beginLesson(next);
  if(press&&riding(lesson))earlyGrip(press.key,press.x,press.y);
  return
 }
 if(duel?.tracked){beginHunt();return}
 if(!crossing){
  if(trophy!==null&&historyBook[port().fish[trophy]]?.mark)trophy=null;
  castHint=null;ready();
  if(trophy===null)flavor=mission?target()%3:(flavor+1)%3;
  return
 }
 if(boat.spot?.id===selected){atChart();return}
 ready();flavor=boat.spot.bait;note('换回'+baits[flavor]+'  ·  目标在'+layers[boat.spot.layer])
}
function selectLane(i){course=i;pluck(i?523:392,.05,.42);invalidate()}
function chartKey(k){
 if(k==='Escape'||k==='KeyH'||k==='KeyV'){chartClose();return}
 if(crossing.state==='plot'){
  if(['ArrowLeft','KeyA'].includes(k))selectLane(0);
  if(['ArrowRight','KeyD'].includes(k))selectLane(1);
  if(k==='KeyC'&&crossing.fish.length)cashOut('home')
 }
 if(['Space','Enter','KeyN'].includes(k))beginPassage()
}
function washPanel(cx,cy,rx,ry,alpha){
 C.save();C.translate(cx,cy);C.scale(rx,ry);
 const g=C.createRadialGradient(0,0,.05,0,0,1);
 g.addColorStop(0,'rgba(145,231,207,'+alpha+')');g.addColorStop(1,'rgba(75,175,164,0)');
 rect(-1,-1,2,2,g);C.restore()
}
function routeInk(x,y,w,choice,active){
 C.save();C.translate(x,y);
 // Tidal contours converge under the fish. No random surface or paper noise.
 for(let j=0;j<6;j++){
  const b=j*7;
  path('M'+(-w+4*b)+' '+(37+b)+' Q-127 '+(109-b)+' -47 '+(54+b*.38)+' T'+(w-b)+' '+(24+b),null,choice?'#e8b3713a':'#83d4c83f',1.1)
 }
 if(active)washPanel(0,-28,w*1.08,157,.22);
 C.restore()
}
function drawChart(){
 const a=crossing,leg=a.fish.length,brief=a.state==='plot',loss=a.state==='broken';
 hit=[];
 rect(0,0,W,H,grad(0,0,0,H,'#032538df','#062c3cf8','#071e2afb'));
 // A compass rose with a graduated rim, well outside text and hit targets.
 C.save();C.translate(720,368);
 for(let r of [244,253,294,337])oval(0,0,r,r,'#efd2941c',1);
 for(let i=0;i<72;i++){C.rotate(pi/36);line(0,246,0,246+(i%6?6:19),'#efd29435',1.1)}
 for(let i=0;i<4;i++){C.rotate(pi/2);path('M0 46L11 0L0 7L-11 0Z','#f2cf8942')}
 C.restore();
 tx('‹   回 港',132,66,27,ivory,brush);button(136,66,209,97,chartClose);
 tx('最高航分   '+seaBook.best,1252,66,23,gold);
 const head=brief?'逐 潮 远 航':loss?'风 起 收 帆':a.state==='home'?'满 载 而 归':'三 海 归 来';
 tx(head,720,73,56,ivory,brush);seal(889,73,brief?'航':loss?'风':'归');
 const info=brief?['一','二','三'][leg]+'  /  三     '+port().n+'   ·   已得 '+a.score+' 分    ·    可失手 '+(2-a.strikes)+' 次':(a.newBest?'新纪录   ·   ':'')+'第 '+seaBook.turn+' 航    ·    '+a.score+' 分';
 tx(info,720,148,25,gold);
 if(brief){
  const choices=passageOptions();
  choices.forEach((p,i)=>{
   const x=i?1038:402,on=i===course;
   routeInk(x,369,251,i,on);
   button(x,367,554,387,()=>selectLane(i));
   if(on){line(x-102,193,x+102,193,gold,2);seal(x+119,225,'择')}
   tx(i?'逆 流':'顺 流',x,226,33,on?gold:ivory,brush);
   printFish(p.id,x,335,391,153);
   tx(catalog[p.id][0],x,463,38,ivory,brush);
   tx(layers[p.layer]+'  ·  '+baits[p.bait]+'  ·  '+(p.seal?'短咬口':'长咬口')+'  +'+((p.seal?320:120)+leg*90),x,517,24,on?gold:ivory);
   tx(leg===2?'收官后另加 400 分':'下站   '+ports[p.next].n,x,561,22,'#add1cc')
  });
  tx('选一股潮，跟船追鱼。两次失手只带回一半航分，鱼谱照常保留。',720,619,23,ivory);
  if(leg)action(touchHints()?'带分返港':'带分返港  C',234,692,267,()=>cashOut('home'));
  action('追 '+(course?'逆':'顺')+' 流 出 海',720,693,285,beginPassage,true);
  tx(touchHints()?'点鱼选航线':'A / D   选航线',1193,694,22,gold);
 }else{
  if(!leg){
   tx('这一趟空手而归',720,318,46,ivory,brush);
   tx('试试顺流。轻点水面，等鱼吞钩再提线。',720,421,27,ivory)
  }
  a.fish.forEach((p,i)=>{
    const x=720+410*(i-(leg-1)*.5);
    routeInk(x,366,180,p.seal,true);
    tx(ports[p.port].n,x,235,27,'#addecc');printFish(p.id,x,342,322,148);
    tx(catalog[p.id][0],x,467,36,ivory,brush);tx(p.kg.toFixed(2)+' kg   /   +'+p.sum,x,520,24,gold)
  });
  tx(loss?'两次失手，保住一半航分':a.state==='done'?(a.firstSeal?'点亮'+ports[a.start].n+'海灯   ·   ':'')+'走完三海，另得 400 分':'见好就收，航分入册',720,596,27,gold);
  action('再 走 一 航',720,691,272,retryPassage,true)
 }
 const lit=ports.filter((_,i)=>seaBook.medals&(1<<i)).map(p=>p.n);
 tx(!saving?'浏览器未能保存   ·   请在本页完成本航':lit.length?'海灯   ·   '+lit.join('    /    '):'从不同海域出发，走完三站，点亮四盏海灯',720,765,21,'#bbd6cf');
}

// The current determines which neighbour drifts into the scent trail.
let pursuit=null;
function neighbour(bait,place=port()){return (bait+(place.flow>0?2:1))%3}
function schoolVisitor(){
 if(castHint!==null||crossing||mission||boat.spot||pursuit||!rope||rope.depth<.82)return null;
 return port().fish[level*3+neighbour(flavor)]
}
function encounter(){return inChum()?.id??(lesson?.chum?.line===rope?lesson.chum.prey:null)??pursuit?.id??spot()}
function showRival(){
 return !held&&(play==='nibble'||play==='drop')&&schoolVisitor()!==null
}
function tempt(){
 const id=schoolVisitor();
 if(id===null||!showRival())return false;
 // A flick during the probing phase produces a collectible catch.
 pursuit={id,late:play==='nibble',from:spot(),layer:level};
 go('drop');waiting=0;lastPulse=-1;faint=0;
 pluck(390,.042,.34,658,.46);
 return true
}
function tryGuide(hand){
 let f=duel;
 if(!f.burst)return false;
 held=false;
 if(f.kind===2)return true;
 const ok=f.steerLine(hand);
 if(ok){
  fromSide=side;transfer=side===hand?0:.26;side=hand;pump=.21;
  pluck(ok>0?494:156,.068,.39,ok>0?740:79,.62*hand)
 }
 return true
}
function collectTurn(rec){
 let earned=(duel.guided||0)*30;
 if(pursuit){
  earned+=pursuit.late?120:40;
  if(pursuit.late)rec.mark=true
 }
 if(duel.guided)rec.guided=Math.max(Number(rec.guided)||0,duel.guided);
 if(!crossing&&!mission){
  let result=[];
  if(pursuit)result.push(pursuit.late?'夺饵印  +120':'引来追鱼  +40');
  if(duel.guided)result.push('侧引 × '+duel.guided+'   +'+duel.guided*30);
  if(result.length)report=result.join('    ·    ')
 }
 return earned
}
let pullOrigin=null;
function haulMotion(e,y){
 const f=duel,r=pullOrigin;
 if(!r||r.pointer!==e.pointerId||!held||paused||play!=='fight'||f!==r.f||f.burst>0||f.tension>.79||f.timer>.54)return;
 const m=.37*cl((y-r.y-18)/112);
 if(m>r.swept){
  f.pending+=m-r.swept;r.swept=m;
  if(!r.done&&m>.28){r.done=true;note('长收   ·   多拉一截');pluck(229,.04,.15,302)}
 }
}
function takeLine(f,alternate){
 if(f.counter>0&&alternate&&!f.burst&&f.tension<.7){
  f.pending+=f.guide>0?.56:.33;f.counter=0;f.reversals=(f.reversals||0)+1;
  f.energy=max(0,f.energy-.042);
  note('回身收线   ·   多收一截');pluck(523,.062,.51,659)
 }
}

let vista=false, surfBus, lastGain=-1, lastWave=-20;
function voiceAt(node,pan){
 if(!pan||!soundCtx.createStereoPanner){node.connect(soundCtx.destination);return}
 const out=soundCtx.createStereoPanner();out.pan.value=cl(pan,-1,1);node.connect(out);out.connect(soundCtx.destination)
}
// Prepare the two channels once, then drive only gain changes at state transitions.
function surfLevel(){
 if(!soundCtx||!visible())return;
 if(!surfBus){
  const b=soundCtx.createBuffer(2,192000,24000);
  let seed=41917;
  for(let c=0;c<2;c++){
   const v=b.getChannelData(c);let ground=0,body=0,crest=0;
   for(let k=0;k<v.length;k++){
    seed=(1664525*seed+1013904223)>>>0;
    const p=k/192000,x=seed/2147483648-1;
    const d=ta*p+.39*c,h=.51+.29*sin(d*2)+.18*sin(d*3-.95)+.077*sin(d*5+.56*c);
    ground+=.017*(x-ground);body+=.084*(x-body);crest+=.34*(x-crest);
    const edge=cl(min(p,1-p)*110);
    v[k]=edge*(ground*.72+(.26+h)*(.48*(body-ground)+(.09+.23*h*h)*(crest-body)))
   }
  }
  const source=soundCtx.createBufferSource();surfBus=soundCtx.createGain();
  surfBus.gain.value=0;source.buffer=b;source.loop=true;source.connect(surfBus);surfBus.connect(soundCtx.destination);source.start()
 }
 const next=muted||paused||journal||chart||pageMap?0:vista?.39:play==='sail'?.25:deep>.54?.021:play==='fight'?.15:.097;
 if(lastGain!==next){surfBus.gain.setTargetAtTime(next,soundCtx.currentTime,next===0?.018:.23);lastGain=next}
 if(music){const level=vista?.074:deep>.54?.158:.26;if(music.volume!==level)music.volume=level}
}
function portAction(x,y,txt,kind,callback,expanded=false){
 const hot=expanded?button(x,y+46,351,188,callback):button(x,y,291,87,callback),color=hot?gold:ivory;
 const left=x-95;
 if(hot)shade(x,y,226,71,.54);
 C.save();C.translate(left,y);C.lineJoin='round';
 const goldInk=hot?'#ffe5a6':'#ebc388';
 switch(kind){
  case 'tern':path('M-23 -12Q-9 -14 1 0Q11 -10 24 -7Q12 -5 3 7L-1 7Q-9 -8 -23 -12Z M-3 5L-8 10 M3 7L4 13',goldInk,goldInk,1.7);break;
  case 'wind':path('M-20 -7Q-14 -12 -7 -7T7 -7T21 -7M-20 1Q-14 -4 -7 1T7 1T21 1M-20 9Q-14 4 -7 9T7 9T21 9',null,goldInk,2);break;
  case 'line':path('M4 -21V-4C4 1 15 4 10 13C5 22 -12 18 -12 5L-6 9',null,goldInk,2.4);oval(4,-8,3.4,3.4,goldInk,1.7);break;
  case 'fish':path('M-12 0Q0 -17 20 0Q0 17 -12 0L-21 -8L-19 0L-21 8Z M9 -7Q4 0 9 7',null,goldInk,1.8);oval(13,-1,1.5,1.5,goldInk);break;
  case 'sail':path('M-19 9Q-2 13 20 7L12 15H-10Z M-1 8V-19M-5 -13Q-12 -7 -13 5L-5 4Z M3 -16Q6 -6 16 3L3 5Z',null,goldInk,1.9);break;
  case 'seal':C.rotate(-.09);rect(-16,-16,32,32,'#a53425');C.strokeStyle='#f1b786';C.lineWidth=1.5;C.strokeRect(-14,-14,28,28);tx('试',0,0,25,ivory,brush);break;
  case 'book':path('M0 -10Q-6 -15 -18 -13L-18 12Q-6 10 0 15Q5 10 18 12V-13Q6 -15 0 -10V15M5 -5L13 -7M5 1L13 -1',null,goldInk,1.8)
 }
 C.restore();
 tx(txt,x-54,y,28,color,kai,'left');
 if(hot)line(x-56,y+24,x+113,y+24,'#ffdc945c',1.45)
}
function stillWater(){
 if(!vista)return false;
 if(!podSilent&&(podCount()||wingsAt())){hit=[];podView();return true}
 hit=[];button(720,405,1440,810,()=>closePod());
 const delta=t-lastWave;
 if(delta<2.5){C.save();C.globalAlpha=cl((2.5-delta)*1.4);shade(720,742,278,57,.61);tx('轻触画面回港',720,742,23,ivory);C.restore()}
 return true
}


