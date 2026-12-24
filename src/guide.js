// A single thumb can follow a whole outing. Goals are derived from real
// catches, including catches made in the other modes and on older saves.
let lesson=null,cove=null,bay=null,bayExitAt=0;
const beginnerPath=[[0,1,3,5,2,4,8,7,6],[0,4,3,1,2,7,6,8,5],[0,1,3,4,2,5,6,8,7],[0,1,3,2,4,6,5,7,8]];
function localCatch(i=site){return ports[i].fish.filter(id=>historyBook[id]).length}
// The first three landings are a choice of fish, with no separate quest log.
// Use the very same visit records as the underwater turtle encounter.
let openWharf=false;
function inShallows(){
 return play==='title'&&!challenges&&!openWharf&&!journal&&!bay&&!folio&&!cove&&!paused&&
  !vista&&!chart&&!rubbing&&!pageMap&&localCatch()<3
}
function shoalChoices(){
 const p=port();
 const slots=beginnerPath[site].filter(j=>!historyBook[p.fish[j]]);
 const best=nextGoal().slot,rank=slots.indexOf(best);
 if(rank>0)slots.unshift(...slots.splice(rank,1));
 return slots.slice(0,3).map(slot=>{
  const id=p.fish[slot],layer=Math.floor(slot/3);
  return {site,slot,id,layer,bait:slot%3,depth:layer?p.bed*(layer===1?.48:.84):2.08,name:catalog[id][0]}
 })
}
function beginShallows(which,key=null){
 if(!inShallows())return;
 const g=shoalChoices()[which];if(!g)return;
 beginLesson(g);
 if(key!==null)earlyGrip(key)
}
function flipWharf(){
 openWharf=!openWharf;
 hit=[];invalidate();pluck(openWharf?392:523,.039,.28,784)
}
function firstHarbor(){
 const n=localCatch(),compact=pocketHUD(),tiny=compact&&squareHUD();
 const choices=shoalChoices();
 rect(0,514,W,296,grad(0,514,0,810,'#03142175','#031b2aa0','#051925e3'));
 tideWash(720,616,440,88,.5);
 for(let j=0;j<3;j++){
  const x=410+j*310;
  button(x,475,300,204,()=>beginShallows(j));
  const name=choices[j].name,number=lastControl==='keys'?j+1+'  ':'';
  tideWash(x,552,195,37,.43);
  tx(number+name,x,544,min(tiny?48:compact?39:31,275/(name.length+number.length*.55)),ivory,kai)
 }
 const instruction=lastControl==='keys'?'按住数字键选鱼，入网再松手':lastControl==='mouse'?'按住一条鱼，入网再松手':'按住想钓的鱼，入网再松手';
 tx(known()?(tapMode||easyLaunch()?lastControl==='keys'?'按提示敲空格，三次中两次':'看到提示再点，三次中两次':lastControl==='keys'?'按住空格，提示时按 ↑':'按住再上划，三次中两次'):easyLaunch()?'轻点出海，入网再点一下':tapMode?(lastControl==='keys'?'按数字键选鱼，入网按空格':'轻点一条鱼，入网再点一下'):instruction,720,762,tiny?45:compact?36:28,ivory);
 tx(['钓三种鱼，见海龟','再钓两种，见海龟','再钓一种，见海龟'][n],720,611,tiny?50:compact?42:35,gold,brush);
 const label=n?'钓'+choices[0].name:'轻 松 出 海';
 action(n&&label.length>6?'接 着 出 海':label,720,694,302,()=>beginShallows(0),true);
 const a=198;
 for(const sign of [-1,1]){
  const x=a+sign*128;
  button(x,683,106,127,()=>swap(sign));
  line(x-sign*10,668,x+sign*9,684,ivory,2.6);line(x+sign*9,684,x-sign*10,700,ivory,2.6)
 }
 tx(port().n,a,681,compact?46:38,ivory,brush);
 button(a,681,147,110,()=>swap(1));
 for(let i=0;i<4;i++){C.save();C.translate(a-45+i*30,733);C.rotate(.7854);rect(-4,-4,8,8,i===site?gold:'#d8ebda86');C.restore()}
 const hot=button(1220,692,301,130,flipWharf);
 tx('更多玩法  ›',1220,688,tiny?49:compact?39:32,hot?gold:ivory);
 if(!glow)shallowsFish(choices)
}
function shallowsFish(rows){
 // The same three meshes, poses and atlas samples are drawn every frame.
 // Defer only the copies; each strip still composites in its original order.
 const focus=hover[1]>373&&hover[1]<577?hover[0]:-1;
 // Fall back to individual copies for a future oversized render target.
 const blits=swimmer&&V.width<=1920&&rows.map((g,j)=>{
  const phase=t*(1.1+j*.23)+j*3.9,active=abs(focus-(410+j*310))<150;
  return swimmer(g.id,0,0,active?254:232,2.76*phase,.31*sin(.54*phase),.13*cos(phase),active?.01:.08,j)
 });
 C.save();
 C.beginPath();C.rect(0,350,W,164);C.clip();
 rect(0,350,W,164,grad(0,350,0,514,'#081f2600','#06232b33','#03142175'));
 for(let j=0;j<3;j++){
  const g=rows[j],phase=t*(1.1+j*.23)+j*3.9;
  const cx=410+j*310,dir=j===2?-1:1;
  const x=cx+sin(phase*.59)*16,y=438+7*sin(phase);
  const active=abs(focus-cx)<150;
  tideWash(cx,438,222,76,active?.7:.41);
  C.save();C.translate(x,y);
  C.scale(dir,1);C.rotate(.043*sin(phase));
  if(blits)blits[j]();
  else fishArt(g.id,0,0,active?254:232,2.76*phase,.31*sin(.54*phase),.13*cos(phase),active?.01:.08);
  C.restore();
  C.save();C.translate(x,y+32);C.scale(dir,1);
  for(let k=0;k<2;k++){
   const a=phase*.65+k*pi,dx=cos(a)*13-13*k;
   C.beginPath();C.moveTo(dx-122,9+k*6);C.quadraticCurveTo(dx-49,12+sin(a)*4,dx+64+28*sin(a),7+k*5);
   C.strokeStyle=grad(-140,0,100,0,'#b2f4ee00',active?'#ffe3a7ac':'#a7e0db85','#cdebdc00');C.lineWidth=1.35;C.stroke()
  }
  C.restore()
 }
 C.restore()
}
function firstHaul(){
 return riding(lesson)&&!lesson.sounder&&lesson.folio==null&&!duel?.visitor&&!duel?.drawn&&!duel?.pod&&!duel?.offered&&localCatch()<3
}
function youngCatch(){
 const n=localCatch();
 return n===1?'再钓两种，见海龟':'再钓一种，见海龟'
}
function nextGoal(i=site,advance=false,skip=-1,preferLayer=true){
 if(advance&&localCatch(i)===9)for(let step=1;step<=3;step++){
  const candidate=(i+step)%4;
  if(localCatch(candidate)<9){i=candidate;break}
 }
 const count=localCatch(i);
 if(preferLayer&&count>0&&count<3){
  const next=unvisitedWater(i);
  if(next&&next.id!==skip)return next
 }
 const slot=beginnerPath[i].filter(j=>ports[i].fish[j]!==skip).reduce((a,b)=>{
  const n=j=>historyBook[ports[i].fish[j]]?.count||0;
  return n(b)<n(a)?b:a
 });
 const p=ports[i],id=p.fish[slot],layer=Math.floor(slot/3);
 return {site:i,slot,id,layer,bait:slot%3,depth:layer?p.bed*(layer===1?.48:.84):2.08,name:catalog[id][0]}
}
// One tide, three catches. The local group follows the boat while the
// angler makes clean landings. No real-time deadline on the results page.
function podCount(i=site){
 return ports[i].fish.reduce((n,id)=>{
  const h=historyBook[id];
  return n+(Number.isSafeInteger(h?.pods)&&h.pods>0&&h.pods<=h.count?h.pods:0)
 },0)
}
// The encounter belongs to the fish that was actually brought aboard.
// No second save or wall clock. A visitor from another coast cannot count.
function sounding(i=site){
 if(!podCount(i))return null;
 const p=ports[i],marks=[];
 let goal=null;
 for(let layer=0;layer<3;layer++){
  const list=beginnerPath[i].filter(slot=>Math.floor(slot/3)===layer);
  const stamped=list.find(slot=>historyBook[p.fish[slot]]?.sounder===1);
  if(stamped!=null){marks.push(p.fish[stamped]);continue}
  if(goal)continue;
  const count=slot=>historyBook[p.fish[slot]]?.count||0;
  const slot=list.reduce((a,b)=>count(b)<count(a)?b:a);
  const id=p.fish[slot];
  goal={site:i,id,slot,layer,bait:slot%3,depth:layer?p.bed*(layer===1?.48:.84):2.08,name:catalog[id][0],sounder:true}
 }
 return {marks,goal}
}
function soundLanding(rec){
 const g=lesson;
 if(!g?.sounder||g.id!==selected||g.site!==site||port().fish[g.slot]!==selected||!podCount()||duel.sounded)return;
 rec.sounder=1;
 const route=sounding();
 duel.sounded=route.marks.length;
 lesson.branch=route.goal;
 if(!route.goal){
  pluck(660,.061,.92,988,-.23);
  pluck(988,.034,.84,1318,.31)
 }
}
function soundText(g){
 if(!g?.sounder)return '';
 if(play==='won'||play==='release'){
  if(duel.sounded===3)return '三层齐了    ·    海豚等你下水';
  return layers[g.layer]+'已找到    ·    海豚带路  '+duel.sounded+' / 3'
 }
 return '海豚带路   ·   '+layers[g.layer]+'    '+(g.layer+1)+' / 3    ·    '+g.name
}
function soundTrip(){
 const r=sounding();
 if(!r||play!=='title'||paused||challenges||vista||pageMap||journal||chart||rubbing||cove||bay||folio)return;
 if(r.goal)beginLesson(r.goal);else diveWithPod()
}
function riding(g){return !!(g&&!g.giant&&!g.practice&&!g.race&&!g.reef)}
function noteRush(rec,fin){
 if(!riding(lesson))return;
 const f=duel;
 f.rush=fin>=60?(lesson.ride||0)+1:0;
 f.pod=f.rush===3;
 if(f.pod){
  const old=Number.isSafeInteger(rec.pods)&&rec.pods>0&&rec.pods<rec.count?rec.pods:0;
  rec.pods=old+1;points+=150;
  pluck(988,.037,.92,1318);
 }else if(f.rush===2)pluck(880,.042,.72,1109)
}
function afterCatchGoal(){
 if(lesson?.branch)return lesson.branch;
 const next=layerGuide();
 if(next)return next;
 // Stay with the school until the third landing, even when this
 // coast is complete and another harbor still has undiscovered fish.
 if(riding(lesson)&&duel?.rush&&!duel.pod)return nextGoal(site,false,selected);
 return nextGoal(site,true)
}
function followTide(g){
 if(!riding(lesson)||!riding(g)||!duel?.rush||duel.pod||g.site!==site||g.id===selected)return false;
 const ride=duel.rush;
 // Keep the actual mooring and running surface solution. Change only
 // the bait, sinker and target on board. Do not teleport the boat.
 lesson={...g,skilled:true,ride};
 flavor=g.bait;weight=g.layer===2?2:1;autopilot=null;
 boat.spot={...g,x:boat.x,z:boat.z,dist:0};
 castLesson();
 return true
}
function tideLine(){
 if(duel.pod)return '三尾连钓  +150    ·    回港找海豚';
 if(duel.rush===2)return '再稳接一尾，海豚就来了';
 if(duel.rush)return '连钓  1 / 3    ·    再接两尾见海豚';
 return '稳接  0 / 3    ·    连续稳接见海豚'
}
function rushText(g){
 if(g?.sounder)return soundText(g);
 if(g?.reef)return '看鱼下钩    ·    '+(play==='won'||play==='release'?'引鱼 '+sightCount()+' / 9':g.name);
 if(!riding(g))return '';
 if(play==='won'&&duel?.shoal)return '群猎图   ·   已收 '+chumCount()+' / 8'
 if(play==='won'&&duel?.tandem?.landed)return '一线双鱼   ·   本港 '+twinCount()+' / 9';
 if(play==='won'||play==='release')return firstHaul()?youngCatch():tideLine();
 if(play==='sail'&&g.runSea)return g.ride?'连钓  '+g.ride+' / 3':(g.runBook?'银浪入谱   '+ports[site].fish.filter(id=>silverMark(id)).length+' / 9':g.name);
 if(!g.ride)return '';
 return g.name+'    ·    连钓  '+g.ride+' / 3    ·    '+(g.ride===2?'这尾接稳就见海豚':'鱼群还在船边')
}
// The follower reacts to the disturbance from a live hand-off. Track the
// run in simulation time so a dropped frame cannot discard an input.
function inviteRun(f){
 return riding(lesson)&&!lesson.sounder&&lesson.skilled&&!f.visitor&&!f.fail&&!f.win
}
function loosenForWake(f){
 if(!inviteRun(f)||f.invite||(!f.burst&&f.next>.42))return;
 f.invite={run:f.run+(f.burst?0:1),at:f.time}
}
function closeOnWake(f){
 const a=f.invite;
 if(!a||lesson.holding||!inviteRun(f))return;
 if(a.run!==f.run||f.burst>.18||f.time-a.at<.085||(!f.burst&&!(f.wakeTime>0))){
  if(a.run===f.run&&f.burst>.18)f.hasty=f.run;
  f.invite=null;return
 }
 a.grasp=f.time
}
function followCurrent(f,old){
 if(!inviteRun(f))return;
 if(f.burst&&!old)f.wakeTime=0;
 if(!f.burst&&old)f.wakeTime=1.32;
 else f.wakeTime=max(0,(f.wakeTime||0)-step);
 const a=f.invite;
 if(!a||f.run!==a.run||f.burst)return;
 if(!f.wakeTime&&!a.grasp){f.invite=null;return}
 if(a.grasp==null)return;
 if(!lesson.holding||lesson.input==null){f.invite=null;return}
 if(f.time-a.grasp<.14)return;
 const prey=giantGoal();
 f.visitor={...prey,schoolRun:true,born:f.time,side:f.turn};
 f.invite=null;
 pluck(523,.036,.55,784,-.57*f.turn);
 pluck(784,.042,.87,1175,.24*f.turn)
}
function runTip(g,f){
 if(f.visitor&&f.time-f.visitor.born<1.55)return ['大鱼跟来了！','继续收线，入网后可追大鱼',gold];
 if(!inviteRun(f))return;
 if(!g.holding&&f.invite){
  if(f.wakeTime||f.burst>0&&f.burst<=.18)return ['回身了，按住！','收紧鱼线，把大鱼引过来',jade];
  return [f.gave===f.run?'顺势放线  +50':'放它游一段','先别按，等「回身了」亮起',gold]
 }
 if(g.holding&&!f.invite){
  if(f.hasty===f.run&&f.burst>.18)return ['按早了，松手！','让它再游一段',gold];
  if(f.burst&&f.gave!==f.run)return ['按住收鱼','想引大鱼？松手，回身再按',gold];
  if(!f.burst&&f.next<=.42)return ['按住收鱼','想引大鱼？松手，回身再按',gold];
  if(f.next>.42&&f.next<.98)return ['它要冲了','按住就能收鱼，松手能引大鱼',ivory]
 }
}
function wingsAt(i=site){
 const id=ports[i].fish[largeSlots[i]],h=historyBook[id],n=h?.schoolRuns;
 return Number.isSafeInteger(n)&&n>0&&n<=h.count&&n<=(impression(id)?.count||0)?n:0
}
function wingCount(){return ports.reduce((n,p,i)=>n+Number(!!wingsAt(i)),0)}
function markVisit(rec){
 const previous=wingsAt();
 rec.schoolRuns=previous+1;
 const n=wingCount();
 duel.wings=true;
 saveWake(duel);
 report=duetReady()?'飞鱼伴豚   '+duetTotal()+' / 4    ·    点右边去合影':(previous?'跟船大物':'飞鱼领航  ·  已解锁')+'    '+n+' / 4    ·    '+(n===4?'四海齐了':'回港点「观飞鱼」');
 pluck(659,.05,1.25,1318)
}
function boardVisitor(key=null){
 const f=duel,g=f?.visitor;
 if(!g||play!=='won'||age<.52||!riding(lesson)||g.site!==site||paused||journal||bay||folio||rubbing||!visible())return;
 // Stay on the same mooring. The new fish is a separate fight, with
 // its own hook, line, net, weight and record. Passing costs nothing.
 const kilos=catalog[g.id][1]*(1.42+.08*random());
 lesson={...g,rematchKg:kilos,skilled:true};
 if(f.pilotScored)lesson.following={id:f.idx,port:site,weight:f.kg,dir:f.pilotDir};
 if(f.flourish&&lesson.following)lesson.following.flourish=1;
 flavor=g.bait;weight=g.layer===2?2:1;autopilot=null;
 boat.spot={id:g.id,x:boat.x,z:boat.z,layer:g.layer,bait:g.bait,dist:0};
 castLesson();hit=[];
 if(key!=null)earlyGrip(key)
}

function beginLesson(goal=nextGoal()){
 reset();site=tab=goal.site;go('sail');
 lesson={...goal,early:false,holding:false,missed:0,skilled:goal.giant||known()>0};
 lesson.ternGroup=riding(lesson)&&!lesson.sounder&&ternCount()>=3;
 flavor=goal.bait;weight=goal.layer===2?2:1;
 Object.assign(boat,{x:0,z:0,turn:0,speed:0,coast:0,desired:0,live:true,spot:null});
 const base=port().flow>0?2.6:-2.6;
 autopilot={...goal,x:base,base,z:12,dist:12};
 boat.ports=[autopilot];offerRun(lesson,autopilot);wash(.19)
}
// Carry a real, unbroken grip through the approach. Releasing, cancelling
// the pointer or leaving the game clears it before the hook can set.
function earlyGrip(key,x=720,y=405){
 if(!lesson||paused||bay||journal||folio||rubbing)return;
 const next=play==='release'&&riding(lesson)&&!lesson.branch?.giant;
 if(!next&&(!(riding(lesson)||lesson.schoolRun)||!['sail','drop','nibble'].includes(play)))return;
 lesson.waitGrip={key,x,y}
}
function gripOnBite(active=false){
 const g=lesson,a=g?.waitGrip;
 if(!a||!(riding(g)||g.schoolRun)||play!=='bite'||age<(active?.135:.68))return;
 if(typeof a.key==='number'&&a.key!==dragID){g.waitGrip=null;return}
 g.waitGrip=null;g.input=a.key;g.pressed=true;
 if(typeof a.key==='number')g.handAt={x:a.x,y:a.y};
 guideAction(true);
 if(typeof a.key==='number')catchGrip(a.key,a.x,a.y)
}
function castLesson(){
 ready();drop();held=false;lesson.early=false;lesson.holding=lesson.pressed=false;lesson.input=null;lesson.missed=0;lesson.sinking=true;soakBait()
}
function guideAction(fromGrip=false){
 if(play==='sail'||play==='drop')return;
 if(play==='nibble'){lesson.early=true;return}
 if(play==='bite'){
  // An actual re-grip on the bite counts, a timeout never does.
  const manual=!fromGrip&&rhythmCast()&&age<setWindow()
  hook();lesson.holding=true
  if(manual)duel.manualSet=true
  return
 }
 if(play==='fight'){
  const f=duel;
  closeOnWake(f);
  // Regripping during a second surge keeps the hook set, even if the
  // helper has to wait for the fish to turn before it can safely pull.
  if(lesson.giant&&!lesson.holding&&f.gave&&f.secured!==f.gave){
   f.secured=f.gave;f.regripAt=f.time
  }
  if(lesson.giant&&!lesson.holding&&f.gave===f.run&&f.returned!==f.run&&
     !f.burst&&f.counter>0&&f.tension<.7){
   f.returned=f.run;f.lastReturn=f.time;f.turns=(f.turns||0)+1;f.counter=0;
   beginQuick(f);
   pluck(698,.055,.48,1047);note(f.turns===1?'回身快收  +80':'回身快收')
  }
  lesson.holding=true;return
 }
 if(play==='lost'){
  if(lesson.reef){openCove(lesson.page);return}
  lesson.ride=0;castLesson()
  if(rhythmCast()){
   lesson.tapRun=null;lesson.tooSoon=null
   if(pinAllowed())earlyGrip(tapToken)
   else if(dragID!==null)earlyGrip(dragID,...hover)
  }
  return}
}
// One voluntary decision after the first fish. Only a real release
// on a live run earns credit, never a pointer cancellation or a pause.
function letRun(key){
 if(!lesson?.skilled||!lesson.holding||lesson.input!==key||paused||play!=='fight')return;
 if(duel.invite?.grasp!=null)duel.invite=null;
 loosenForWake(duel);
 if(!duel.burst||duel.gave===duel.run)return;
 duel.gave=duel.run;duel.releases=(duel.releases||0)+1;duel.loose=0;
 note(lesson.giant&&duel.releases>1?'顺势放线':'顺势放线  +50');pluck(523,.052,.38,784)
}
// Hand-over-hand recovery after the player regrips on a turn.
// These values describe an assisted game animation, not measured fishing gear.
function beginQuick(f){
 // A tired fish yields for longer. A new run still ends this opportunity.
 f.quickSpan=2.4+1.15*f.span+5.4*(1-f.energy);
 f.quick=1;f.quickRate=0;f.quickLine=0
}
function assistedGrip(f){
 if((lesson.holding||f.gave===f.run)&&f.burst&&!f.guide&&f.bank()&&f.span-f.burst>=.15)f.guide=1;
 const loose=f.burst>0||f.tension>.74||f.next<.14;
 // The faster hand-offs last only while the player keeps the line.
 if(f.quick){
  const left=f.lastReturn+f.quickSpan-f.time;
  f.quick=!lesson.holding||f.burst||f.next<.14?0:clamp(left/.66);
  if(!f.quick)f.quickRate=0
 }
 const q=f.quick||0;
 if(lesson.holding&&!loose&&(!q||f.left>.5)&&(!f.pulls||f.timer>=.48-.112*q)&&f.pending<.03){
  const hand=f.last===-1?1:-1;
  if(f.haul(hand,q>0||f.energy<=.05)){
   // Extend the stroke into the slack instead of adding line between pulls.
   if(q)f.pending=Math.min(1.22,f.left-.48,f.pending+q*.13*clamp((.71-f.tension)/.35));
   f.chain=0;if(!lesson.giant)takeLine(f,true);fromSide=side;transfer=side===hand?0:.29;side=hand;pump=.31
  }
 }
 held=!!(lesson.holding&&!loose&&f.pending>.02)
}
// Call only in place of the standard 2.42 m/s take-up, before spring force.
function quickStroke(f,dt){
 // The hand slows as the fish loads the line. Pull through the same
 // finite stroke and spring as in an ordinary hand-off.
 const room=clamp((.82-f.tension)/.34);
 const speed=2.42+f.quick*room*1.26;
 const dx=Math.min(f.pending,dt*speed);
 f.quickRate=dx/dt;f.quickLine+=dx;
 // Close in, the fish keeps working against a short leader even
 // between strokes. Slack without motion or pressure does no work.
 const close=clamp((3.1-f.left)/2.35);
 const effort=clamp(f.tension/.23+Math.abs(f.v)/1.8);
 const load=clamp(f.tension/.58);
 const work=dx*f.fatigue*load*(.48+.92*close)+dt*.32*close*effort;
 f.energy=Math.max(0,f.energy-f.quick*work);
 return dx
}
// One optional, finite extension during a guided fight. The input asks
// for travel. Only travel actually taken up by the hands can earn a mark.
function canDraw(f){
 return !!(lesson?.holding&&!lesson.giant&&f&&play==='fight'&&!paused&&!journal&&!f.win&&!f.fail&&
  !f.burst&&f.next>.13&&f.left>.67)
}
function catchGrip(pointer,x,y){
 const f=duel;
 if(f&&lesson?.input===pointer)lesson.handAt={x,y};
 // Returning to a running fish gives this finger a fresh origin. It still
 // has to make a valid lift before the turn closes.
 if(f&&lesson?.input===pointer&&typeof pointer==='number'&&onReturn(f))
  f.returnHold={id:pointer,x,y}
 if(f&&play==='fight')scullStart(f,pointer,x,y);
 if(lesson?.input!==pointer||!canDraw(f)||f.drawn)return;
 f.anchor={pointer,x,y,base:f.drawMeters||0,peak:0}
}
function requestDraw(f,amount){
 if(!canDraw(f))return;
 f.drawRequest=max(f.drawRequest||0,min(.48,amount));
 f.drawUntil=f.time+1.12
}
function drawFinger(pointer,x,y){
 const f=duel,a=f?.anchor;
 if(!a||a.pointer!==pointer||pointer!==dragID||lesson?.input!==pointer||play!=='fight')return;
 if(!canDraw(f)){
  a.x=x;a.y=y;a.base=f.drawMeters||0;a.peak=0;return
 }
 const dy=y-a.y;
 if(dy<20||dy<abs(x-a.x)*.84||dy<=a.peak)return;
 // A hold near the lower edge can finish without leaving the canvas.
 const reach=cl(H-a.y-31,84,119);
 a.peak=dy;
 requestDraw(f,a.base+.48*cl((dy-20)/reach))
}
function drawKey(){
 if(canDraw(duel)&&!duel.drawn&&(lesson.input==='Space'||lesson.input==='Enter'||lesson.reef&&/^Digit[123]$/.test(lesson.input)))requestDraw(duel,.48)
}
function dropGrip(){
 if(!duel?.anchor&&!duel?.drawRequest)return;
 duel.anchor=null;duel.drawRequest=0
}
function drawStroke(f,dt,stroke){
 // Squeezing through excessive tension, pulling against a run, or
 // releasing the pointer cannot bank extra distance for use later.
 if(f.burst||f.next<=.13||f.time>f.drawUntil||!lesson?.holding||f.left<.68){
  f.drawRequest=0;return 0
 }
 if(!f.last||f.timer<.035||f.tension>=.76)return 0; // Keep the anchor while the spring unloads.
 const remaining=f.drawRequest-(f.drawMeters||0);
 const rate=(1.92+.24*cl(f.pending/.25))*cl((.76-f.tension)/.36);
 const dx=max(0,min(remaining,rate*dt,dt*4.48-stroke,f.left-stroke-.54));
 if(dx<=0)return 0;
 f.drawMeters=(f.drawMeters||0)+dx;
 f.drawHand=f.last;f.drawTime=f.time;f.drawRun=f.run;
 // A long braced pull asks the fish to work against the elastic line.
 // Do not generate fatigue by taking up slack on a loose line.
 f.energy=max(0,f.energy-dx*f.fatigue*cl((f.tension-.045)/.24)*3.1);
 if(!f.drawn&&f.drawMeters>=.20){
  f.drawn=true;pluck(438,.04,.25,659,f.last*.23)
 }
 if(dx>=remaining-1e-8)f.drawRequest=0;
 return dx
}
function longMark(s){return Number.isFinite(s?.longest)&&s.longest>=.20&&s.longest<=.48001?s.longest:0}
function longCount(){let n=0;for(let i=0;i<catalog.length;i++)if(longMark(historyBook[i]))n++;return n}
// A compact trace on the print follows the actual loads of the winning cast.
// Collect at 20 Hz. Store 72 peaks only when that species sets a new mark.
function sampleGrip(f){
 if(!f.strand)f.strand=[];
 if(f.strand.length<=f.time*20&&f.strand.length<1601)f.strand.push(cl(f.tension))
}
function saveStrand(f){
 const src=f.strand||[],stride=src.length/72;
 return Array.from({length:72},(_,n)=>{
  let peak=0;
  for(let k=Math.floor(n*stride);k<Math.ceil((n+1)*stride)&&k<src.length;k++)peak=max(peak,src[k]);
  return round(255*peak)
 })
}
function practiceGoal(id){
 const site=ports.findIndex(p=>p.fish.includes(id)),slot=ports[site].fish.indexOf(id),layer=Math.floor(slot/3);
 return {site,id,slot,layer,bait:slot%3,practice:true,depth:layer?ports[site].bed*(layer===1?.48:.84):2.08,name:catalog[id][0]}
}
function practiceShown(){
 if(!journal||shown<0||crossing)return;
 const goal=practiceGoal(ports[tab].fish[shown]);
 journal=false;shown=-1;beginLesson(goal)
}
function practiceNext(id){
 const order=beginnerPath.flatMap((row,i)=>row.map(slot=>ports[i].fish[slot]));
 if(!longMark(historyBook[id]))return practiceGoal(id);
 for(let j=1;j<order.length;j++){
  const other=order[(order.indexOf(id)+j)%order.length];
  if(!longMark(historyBook[other]))return practiceGoal(other)
 }
 return null
}
function finishDraw(f,rec){
 if(!f.drawn||!lesson||lesson.giant)return 0;
 const m=f.drawMeters,previous=longMark(rec);
 if(m>previous){rec.strand=saveStrand(f);rec.longest=m}
 f.drawBonus=70;
 return f.drawBonus
}
function drawMessage(f){
 if(!f.drawn)return '';
 return '长收 '+round(f.drawMeters*100)+' 厘米  +'+f.drawBonus+'   ·   '
}
function drawPrompt(g,f){
 if(g.giant||!g.holding||!canDraw(f)||f.drawn)return '';
 return lastControl==='mouse'?'按住左键往下拖，能多收一截':directHints()?'手指往下滑，能多收一截':g.reef?'按住时再按 ↓，可长收':'按住空格再按下方向键，可长收'
}
function drawRibbon(f){
 const a=f.anchor;
 if(!a||!f.drawMeters||a.peak<24||f.time-f.drawTime>.28)return;
 const amount=f.drawMeters-a.base;
 const x=cl(a.x+(a.x<720?68:-68),65,1375),y=cl(a.y,141,628),h=cl(amount/.48)*124;
 if(h<4||abs(x-720)<285&&y+h>540)return;
 const fade=cl(1-(f.time-f.drawTime)/.28);
 C.save();C.globalAlpha=fade;
 line(x,y,x,y+h,'#072d38aa',5);
 line(x,y,x,y+h,f.drawn?gold:jade,2.4);
 for(let i=1;i<=4;i++){
  const k=i*25;
  if(k<h)line(x-4,y+k,x+4,y+k,ivory,1.6)
 }
 C.translate(x,y+h);C.rotate(.7854);rect(-5,-5,10,10,f.drawn?gold:jade);C.restore()
}
function guideHUD(){
 const g=lesson,press=lastControl==='mouse'?'按住左键':directHints()?'按住水面':'按住空格';
 const rhythmCue=pullSignal()
 if(rhythmCue){
  rect(0,518,W,292,grad(0,518,0,810,'#04162200','#031c295c','#031922db'))
  paintPullSignal(rhythmCue)
  return
 }
 let tip='',hint='',signal=ivory;
 if(play==='sail'){
  tip=(g.race?'再战   ':g.giant?'追大物   ':'去钓')+g.name;
  hint=g.waitGrip?'一路按住，入网再松手':g.race?'同一尾   '+g.race.kg.toFixed(2)+' kg    ·    挑战 '+paceText(g.race.ticks)+' 秒':g.giant?'钓起它，留下一张鱼拓':g.practice?'长收 20 厘米，接住鱼得印':'船正驶向鱼群'
 }else if(play==='drop'){
  tip=g.schoolRun?'跟钓'+g.name:g.waitGrip?'按住等鱼咬钩':g.sinking?(g.ride?'追钓'+g.name:'正在放线'):'等它咬住';
  hint=g.missed?'鱼又回来了，看到「提线」再按':g.ride&&g.sinking?'就地放线   ·   '+layers[g.layer]+'   '+baits[g.bait]:g.sinking?baits[g.bait]+'   ·   '+layers[g.layer]+(g.layer?'    '+rope.depth.toFixed(1)+' 米':''):'留意水下的鱼'
 }else if(play==='nibble'){
  tip=g.waitGrip?'保持按住':g.pressed?'先松手，等它咬住':g.early?'别急，饵还在':'它在试饵';hint=g.waitGrip?'鱼在试饵，咬稳再收线':'等「提线」亮起再按'
  if(g.schoolRun)hint=g.waitGrip?'继续按住，入网再松手':press+'，等它来咬钩';
 }else if(play==='bite'){
  tip=g.waitGrip?'咬住了！':g.pressed?'先松手，再按住':'提线！';hint=g.waitGrip?'继续按住，开始收线':g.pressed?'松开再按，才能钩住鱼':g.practice?(directHints()?'按住，再往下滑一把':'按住空格，再按下方向键'):press+'，别松手';signal=gold
 }else if(play==='fight'){
  const f=duel,run=f.burst>0;
  const paid=!g.giant||!f.releases,award=g.giant&&f.releases>1?'顺势放线':'顺势放线  +50';
  tip=!g.holding?'按住收线':run?'按住收鱼':'继续按住';
  hint=run&&g.holding?'鱼在冲，手线会自动放松':g.holding?'还剩 '+f.left.toFixed(1)+' 米':press+'，双手就会交替收线';
  signal=run?gold:jade;
  if(g.holding&&f.energy<=.05&&f.left>3&&!run)tip='鱼累了，按住快收';
  if(g.giant&&f.returned===f.run&&f.run&&g.holding&&f.time-f.lastReturn<.78){
   tip=f.turns===1?'回身快收  +80':'回身快收';hint='继续按住，收回余线'
   }else if(g.giant&&f.quick>.02&&g.holding&&!f.burst&&f.next>.67){
   tip='快收  '+f.quickLine.toFixed(1)+' 米';hint='保持按住    ·    还剩 '+f.left.toFixed(1)+' 米';signal=jade
  }else if(g.giant&&f.gave===f.run&&!f.burst&&f.counter>0&&!g.holding){
   tip='现在按住，快收！';hint='趁它转身，多收一截'
  }else if(g.giant&&!g.holding&&f.timer>3.45){
   tip='快按住，别让它逃了';hint='按住就能稳住鱼线';signal=gold
  }else if(g.skilled&&f.burst&&f.gave!==f.run&&g.holding){
   tip=paid?'鱼在冲，松手加分':'松手，等它回身';hint='也可以一直按住'
  }else if(g.skilled&&f.burst&&f.gave===f.run&&!g.holding){
   tip=award;hint='等它游回来，重新按住'
  }else if(g.skilled&&f.next<.75&&f.next>0&&g.holding){
   tip='它要冲了';hint=paid?'等它冲出去，松手能加分':'松手再抓准回身时机'
  }else if(g.skilled&&f.releases&&f.counter>.1){
   tip=g.holding?'顺势收回':'再按住收线';hint=award
  }
  if(!g.giant&&g.holding){
   if(f.drawn&&f.drawRun===f.run&&f.time-f.drawTime<1.4&&!run){
    tip='长收  '+round(f.drawMeters*100)+' 厘米';hint='继续按住，接住鱼加 70 分';signal=gold
   }else if(!run&&(!g.skilled||f.next>.75)&&f.left>1.4){
    const advice=f.drawRequest&&!f.drawn?'稳住，手会接着收':f.drawMeters&&!f.drawn?'往下滑，收够 20 厘米':drawPrompt(g,f);
    if(advice)hint=advice
   }
   drawRibbon(f)
  }
  const read=runTip(g,f);
  if(read)[tip,hint,signal]=read;
 }
 if(g.escortBird&&play==='sail'){
  tip='跟燕鸥去钓'+g.name;hint=g.waitGrip?'继续按住，等它咬钩':press+'，跟着燕鸥出海'
 }
 if(g.sculling&&play==='sail'){
  tip='跟着'+g.name+'遛鱼';hint=g.waitGrip?'等它冲，再顺势带线':press+'，等它咬钩'
 }
 if(canSet(g)||play==='fight'&&duel.struck){
  const cue=ternCue(g);if(cue)[tip,hint,signal]=cue
 }
 if(play==='fight'){
  const cue=scullPrompt(duel);
  if(cue)[tip,hint,signal]=cue
 }
 if(pinAllowed(g)){
  const cue=pinPrompt(g);
  if(cue)[tip,hint,signal]=cue
 }
 rect(0,569,W,241,grad(0,569,0,810,'#04162200','#031c29bf','#031922ec'));
 shade(720,679,508,116,.59);
 if(play==='fight'){
  const cue=turnCue(duel);
  if(cue)[tip,hint,signal]=cue
 }
 const route=chumPrompt(g)||tandemPrompt(g)||silverHint(g);if(route)[tip,hint,signal]=route;
 if(rhythmCast(g)&&!route){
  if(play==='drop'&&g.waitGrip)hint='咬钩、回身、收网，三次中两次'
  if(play==='fight'&&g.holding&&!duel.liftBack&&!duel.burst&&!duel.visitor&&!duel.palm){
   if(!pullHits())hint='咬钩错过了，回身和收网要抓住'
   else if(duel.time>1.4)hint='等它回身，还差一次'
  }
 }
 tx(tip,720,657,46,signal,brush);
 tx(hint,720,g.race&&play==='fight'?754:742,g.giant?26:28,ivory);
 const twin=play==='bite'?tandemRig(g):null
 const f=canAmbush()?cl((3.36-g.chum.wet)/1.96):play==='fight'?cl(duel.left/(g.depth+1.18)):twin?(twinMouth(twin,age)?(twin.close-age)/(twin.close-twin.open):-1):play==='bite'?cl(1-age/(canSet(g)?setWindow(g):biteLength)):play==='sail'?cl((boat.z-(g.runSea?.start||0))/(g.runSea?.commit?18.18:9.65)):-1;
 if(g.race&&play==='fight')paintPace(duel,g.race);
 else if(f>=0){
  line(544,706,896,706,'#fff5d842',3);line(544,706,544+352*f,706,signal,4)
 }
 if(paused)help()
}

// Each folio is a small, self-contained goal. Ownership is always derived
// from the existing log. We never write placeholder catches to unlock photos.
let folio=null,portraits=null;
const folioTitles=['初见银潮','一湾流金','沙上花影','珊瑚来信','雾中逐浪','石隙微光','飞过晴空','破浪而来','深蓝之下','月落银梭','夜探丹礁','海底望月'];
const folioVerses=['晨风掀开海面，三尾银光游进来','落日沉入浅湾，鳞片还留着光','潮水退远，沙底开出一朵花','珊瑚枝头，有谁捎来一封信','远帆藏进雾里，近处听见潮声','一线天光，落在礁石的缝隙','海上起风，浪尖生出一双翅膀','云影一动，长风便追到了身后','游过最后一束光，海忽然安静','月亮才升起，水里已有万千片','礁石睡了，红衣的客人还醒着','这一夜，海把月亮送到掌心'];
const folioKey='chaosheng.portraits1';
function folioFish(page){
 const i=Math.floor(page/3),k=page%3*3;
 return beginnerPath[i].slice(k,k+3).map(j=>ports[i].fish[j])
}
function folioPage(id){
 const i=ports.findIndex(p=>p.fish.includes(id));
 return i*3+Math.floor(beginnerPath[i].indexOf(ports[i].fish.indexOf(id))/3)
}
function folioCount(page){return folioFish(page).filter(id=>historyBook[id]).length}
function folioGoal(page,target){
 const site=Math.floor(page/3),p=ports[site];
 const id=folioFish(page).find(n=>!historyBook[n]&&(target==null||target===n));
 if(id==null)return null;
 const slot=p.fish.indexOf(id),layer=Math.floor(slot/3);
 return {site,slot,id,layer,bait:slot%3,depth:layer?p.bed*(layer===1?.48:.84):2.08,name:catalog[id][0],folio:page}
}
function nextPortrait(){
 if(!riding(lesson)||lesson.branch||lesson.sounder)return null;
 if(lesson.folio!=null)return lesson.folio;
 if(duel?.pod&&!duel.offered)return folioPage(selected);
 return null
}
function folioReady(){let page=nextPortrait();return page!=null&&folioCount(page)===3&&!portraitAt(page)}
function folioWin(bonus,goal){
 const page=folioPage(selected),n=folioCount(page);
 if(lesson.practice){
  lesson.branch=practiceNext(selected);
  return drawMessage(duel)+(bonus?'顺势放线 +'+bonus+'   ·   ':'')+'长收印  '+longCount()+' / 72   ·   '+(!lesson.branch?'四海印齐':lesson.branch.id===selected?'再试一次，提线后往下拉':'下一尾  '+lesson.branch.name)
 }
 if(lesson.folio!=null)lesson.branch=folioGoal(lesson.folio);
 const next=lesson.branch||goal;
 const reward=drawMessage(duel)+(bonus?'顺势放线 +'+bonus+'    ·    ':'');
 if(known()===catalog.length)return reward+'海鱼谱已集齐    ·    十二封海笺可合影';
 return reward+'海笺  '+n+' / 3    ·    '+(n===3?(portraitAt(page)?'已合影':'三鱼齐了，去合影'):'再钓 '+(3-n)+' 种可合影')+(folioReady()?'':'    ·    下一尾   '+next.name)
}
function nextCastHint(){
 if(firstHaul())return '';
 if(duel.pilotScored&&duel.visitor)return '跟钓'+duel.visitor.name+'，两尾一起入画';
 if(duel?.turtleArrival)return layerMask()===7?'海龟来了！':'跟海龟下水，还能去找水母';
 if(riding(lesson)&&localCatch()===3&&!lesson.sounder&&!duel?.visitor&&!duel?.drawn&&!duel?.offered&&lesson.folio==null)
  return '想看鲸，点右边「选鱼看鲸」';
 if(duel?.sounded===3)return '和三条鱼一起潜游，划动水面为海豚领路';
 if(duel?.sounded&&lesson.branch)return '下一站   '+layers[lesson.branch.layer]+'  ·  '+lesson.branch.name+'    集齐三层与海豚潜游';
 if(!riding(lesson)||lesson.folio!=null||folioReady())return '';
 if(duel.pod&&duetReady())return duel.drawn?'飞鱼和海豚都来了，回港点「飞鱼伴豚」':'飞鱼和海豚都来了，点右侧「飞鱼伴豚」';
 if(duel.visitor)return duel.rush&&!duel.pod?'接着追钓见海豚，跟上大鱼见飞鱼':'按住右边的大鱼，钓起它就能看飞鱼';
 if(duel.pod)return sounding()?.goal?'回港按住海豚，跟它到三层海水找鱼':'回港点海豚，邀三条鱼一同潜游';
 if(!duel.rush&&!duel.offered&&!portraitAt(folioPage(selected))&&folioCount(folioPage(selected))===3)return '三种齐了    ·    点左边「去拍合影」';
 if(pinAllowed()&&!duel.rush)return '入网时点一下，稳接三尾见海豚';
 if(!podCount()&&!duel.rush)return '按住就能钓到    ·    入网时松手才算稳接';
 if(!wingsAt())return pinAllowed()?'想引大鱼，照鱼冲的方向点一下':'想引大鱼？鱼冲时松手，回身再按';
 return ''
}
function lessonLabel(){
 if(duel?.turtleArrival)return '去 看 海 龟';
 if(duel?.sounded===3)return '与 豚 潜 游';
 if(duel?.sounded&&lesson.branch)return '跟去'+layers[lesson.branch.layer]+'  ›';
 if(lesson.reef&&!lesson.branch)return duel.scroll?'赏 九 鱼 图':duel.metWhale?'去 看 鲸':'再 选 一 尾';
 if(folioReady())return '去 拍 合 影';
 if(lesson.practice&&lesson.branch)return lesson.branch.id===selected?'再 试 一 次':'练 下 一 尾';
 if(lesson.giant)return '放 流 续 钓';
 const next=afterCatchGoal(),name=next.name;
 if(next.waterGuide)return name.length>4?'去钓'+layers[next.layer]:'钓'+name;
 if(duel?.rush&&!duel.pod&&next.site===site&&next.id!==selected)return name.length>4?'就 地 追 钓':'追钓'+name;
 return name.length>5||known()===catalog.length?'放 流 续 钓':'放流，钓'+name
}
function folioHome(){
 if(play==='won')return folioPage(selected);
 const start=site*3;
 for(let j=start;j<start+3;j++)if(!portraitAt(j)&&folioCount(j))return j;
 for(let j=start;j<start+3;j++)if(!folioCount(j))return j;
 return start
}
function folioLink(x,y){
 const page=folioHome(),n=folioCount(page),captured=portraitAt(page);
 const hot=button(x,y,310,96,()=>openFolio(page));
 shade(x,y,225,79,.71);
 C.save();C.translate(x-96,y);C.lineJoin='round';
 path('M-21 -13H21V13H-21Z M-21 -13L0 2L21 -13 M-21 13L-5 -2M21 13L5 -2',null,gold,2);
 oval(0,1,4,4,'#bf4229');C.restore();
 tx(captured?'回看合影':n===3?'去拍合影':'海笺  '+n+'/3',x+21,y-2,29,hot||n===3?gold:ivory);
 if(play==='title')tx(n===3?'海笺    '+folioMarks()+' / 12':'集三种，拍合影',x+16,y+36,22,ivory)
}
// Album entries store only the three poses, not camera images or logbook data.
function folioFit(f){
 return abs(cos(f.yaw))>.83&&f.x-f.w*.48>=160&&f.x+f.w*.48<=1280&&f.y-f.w*.24>=157&&f.y+f.w*.24<=639
}
function inFrame(fish){
 return fish.filter((f,i)=>folioFit(f)&&!fish.some((g,j)=>i!==j&&
  abs(f.x-g.x)<(f.w+g.w)*.41&&abs(f.y-g.y)<(f.w+g.w)*.188)).length
}
function portraitAt(page){
 if(folioCount(page)<3)return null;
 if(!portraits){
  try{const db=JSON.parse(localStorage.getItem(tideKey(folioKey)));portraits=db&&typeof db==='object'&&!Array.isArray(db)?db:{}}catch{portraits={}}
 }
 const a=portraits[page],ids=folioFish(page);
 return Array.isArray(a)&&a.length===3&&a.every((f,j)=>f&&f.id===ids[j]&&f.w===photoWidth(j)&&
  [f.x,f.y,f.beat,f.yaw,f.roll,f.time].every(Number.isFinite)&&abs(f.beat)<1e7&&abs(f.yaw)<4&&abs(f.roll)<.3)&&inFrame(a)===3?a:null
}
function folioMarks(){let n=0;for(let p=0;p<12;p++)if(portraitAt(p))n++;return n}
function photoWidth(i){return [454,431,470][i]}
function closeFolio(){
 if(!folio)return;
 if(folio.shot)folio.shot.canvas.width=0;
 folio=null;hit=[];invalidate()
}
function openFolio(page=folioHome(),retake=false){
 closeFolio();
 const ready=folioCount(page)===3;
 folio={page,ready,clock:0,wave:0,assist:0,auto:false,shot:null,
  fish:folioFish(page).map((id,i)=>({id,x:[228,1190,675][i],y:[296,300,492][i],w:photoWidth(i),vx:0,vy:0,beat:2*i,yaw:i===1?pi:0,roll:0}))};
 const memory=portraitAt(page);
 if(!retake&&memory)showPortrait(memory,true);
 invalidate()
}
function folioGather(x,y,auto=false){
 const a=folio;
 if(!a.ready||a.shot)return;
 a.auto=auto;a.pulse=a.clock;a.px=x;a.py=y;
 a.dx=cl((x-720)*.38,-55,55);a.dy=cl((y-398)*.45,-11,11);
 a.assist=4.6;
 pluck(392,.034,.39,587)
}
function updateFolio(dt){
 const a=folio;
 if(a.shot)return;
 a.clock+=dt;
 if(!a.ready)return; // Silhouettes rest until the trio is complete.
 a.assist=max(0,a.assist-dt);
 const u=a.clock,guide=a.assist>0;
 // A moving attraction point with damped acceleration. A gentle,
 // periodic crossing leaves a hands-off opportunity on every pass.
 for(const [i,f] of a.fish.entries()){
  const phase=u*(.73+i*.046)+i*.14;
  const row=a.page%3,side=row===1?1:-1;
  const cx=[[462,965,710],[488,964,724],[503,947,820]][row][i];
  const x=cx+(guide?a.dx+sin(phase+i)*19:[-283,274,339][i]*cos(phase));
  const cy=398+side*(i===2?-104:104);
  const y=cl(cy+(guide?a.dy:0)+11*sin(u*1.09+i)+9*sin(a.page*3+i*2),273,522);
  const k=guide?5.3:3.3;
  f.vx+=((x-f.x)*k*k-2*k*f.vx)*dt;f.vy+=((y-f.y)*k*k-2*k*f.vy)*dt;
  f.x+=f.vx*dt;f.y+=f.vy*dt;
  const pose=i===1||i===2&&(a.page%3===2||a.dx>22)?pi:0;
  const turn=guide?pose:pi*cl((-f.vx+26)/52);
  f.yaw=apr(f.yaw,turn+.15*sin(phase*1.8+i),4,dt);
  f.beat+=dt*(2.65+i*.34+abs(f.vx)*.012);f.roll=apr(f.roll,.049*cos(f.beat*.42)+f.vy*.0009,4.3,dt)
 }
 if(a.auto&&u-a.pulse>1.22&&inFrame(a.fish)===3)snapFolio()
}
function snapFolio(){
 const a=folio;
 if(!a.ready||a.shot)return;
 if(inFrame(a.fish)<3){a.miss=a.clock+2.3;pluck(293,.03,.26,440);return}
 const memory=a.fish.map(({id,x,y,w,beat,yaw,roll})=>({id,x,y,w,beat,yaw,roll,time:a.clock}));
 portraits[a.page]=memory;
 try{localStorage.setItem(tideKey(folioKey),JSON.stringify(portraits))}catch{a.session=true}
 a.auto=false;
 showPortrait(memory,false);
 if(play==='won'&&lesson&&!lesson.giant&&folioPage(selected)===a.page){
  report='已合影   '+folioMarks()+' / 12    ·    '+(known()===catalog.length?'海鱼谱已集齐':'下一尾   '+nextGoal(site,true).name)
 }
 pluck(523,.062,.61,1047);invalidate()
}
function folioPrimary(){
 const a=folio;
 if(a.shot){if(performance.now()>=a.shot.guard)openFolio(a.page,true)}
 else if(a.ready)snapFolio();
 else beginLesson(folioGoal(a.page))
}
function folioKeyDown(k){
 const a=folio;
 if(k==='Escape'||k==='KeyL')closeFolio();
 else if(k==='ArrowLeft'||k==='ArrowRight')openFolio((a.page+(k==='ArrowLeft'?11:1))%12);
 else if(k==='KeyA')folioGather(720,398,true); // Keyboard assist.
 else if(k==='KeyS'&&a.shot)savePortrait();
 else if(k==='KeyD'&&a.shot)sightFromPhoto();
 else if(k==='Space'||k==='Enter')folioPrimary()
}
function savePortrait(){
 const a=document.createElement('a');
 a.href=folio.shot.canvas.toDataURL('image/png');a.download='潮生·'+folioTitles[folio.page]+'.png';
 document.body.appendChild(a);a.click();a.remove()
}

// Only a single shadow per species. Preserve fine fins and forked tails.
const folioMasks=[];
function folioShadow(id,x,y){
 if(!folioMasks[id]){
  const [im,l,b,w,h]=cell(id),q=document.createElement('canvas');
  const k=min(840/w,348/h);
  q.width=round(w*k);q.height=round(h*k);
  const g=q.getContext('2d');
  g.drawImage(im,l,b,w,h,0,0,q.width,q.height);
  g.globalCompositeOperation='source-in';
  const water=g.createLinearGradient(0,0,0,q.height);
  water.addColorStop(0,'#0a3642');water.addColorStop(.63,'#104854');water.addColorStop(1,'#2e7275');
  g.fillStyle=water;g.fillRect(0,0,q.width,q.height);
  folioMasks[id]=q
 }
 const q=folioMasks[id],w=q.width*.43,h=q.height*.43;
 C.save();C.globalAlpha=.71;C.drawImage(q,x-w/2,y-h/2,w,h);C.restore()
}
function folioSea(page,u){
 const i=Math.floor(page/3);
 C.save();
 if(page%2){C.translate(W,0);C.scale(-1,1)}
 const zoom=1+(page%3)*.043;
 C.drawImage(trench,720-720*zoom,405-405*zoom,W*zoom,H*zoom);
 if(i===1)rect(0,0,W,H,grad(0,30,0,H,'#dce4cf72','#13425445','#151d36a1'));
 if(i===2)rect(0,0,W,H,grad(0,30,0,H,'#ff973393','#b4674840','#672f47af'));
 if(i===3)rect(0,0,W,H,grad(0,50,0,H,'#1423468c','#08194999','#081531c6'));
 // A continuous transverse intensity falloff avoids polygonal shaft edges.
 if(i===0)rect(0,0,W,H,grad(0,0,0,H,'#3048510f','#34576536','#162f3f19'));
 C.globalCompositeOperation='screen';
 for(let j=0;j<6;j++){
  C.save();
  const x=1254-j*j*18+sin(u*.52+j)*14;
  C.translate(x,22);C.transform(1,0,-.85-j*.061,1,0,0);
  const w=31+18*cos(u*.41+j)+j*5;
  C.scale(w,562+j*41);
  const beam=C.createRadialGradient(0,.28,0,0,.28,1);
  beam.addColorStop(0,i===3?'#95dcfb26':'#ffefc02b');
  beam.addColorStop(.55,'#c6fff80e');beam.addColorStop(1,'#abfff900');
  rect(-1,0,2,1.3,beam);C.restore()
 }
 C.restore();
 rect(0,0,W,H,grad(0,0,0,H,'#03212a52','#063d4600','#00142441'));
 // One distant, cohesive school banking in the current.
 C.save();
 C.translate(705+316*sin(u*.15+page),610+13*cos(u*.57));
 C.scale(cos(u*.15+page)<0?-1:1,1);
 for(let j=0;j<13;j++){
  C.save();C.translate(200-j*35,18*cos(3.5*j)+9*cos(u*1.4+j*.3)-j*1.75);
  const k=.63+.26*cos(j*1.4);C.scale(k,k);
  path('M17 0Q5 -8 -10 0L-17 -4L-16 5L-10 1Q4 6 17 0Z','#07384d57');C.restore()
 }
 C.restore()
}
function folioSwimmers(fish){
 for(const f of fish){
  const {id,x,y,w,yaw,beat,roll}=f;
  shade(x,y+16,.58*w,.218*w,.24);
  fishArt(id,x,y,w,beat,yaw,roll)
 }
}
function showPortrait(memory,old){
 const a=folio,q=document.createElement('canvas'),prev=C;
 a.clock=memory[0].time;
 q.width=2880;q.height=1620;a.shot={canvas:q,count:3,old,guard:old?0:performance.now()+360};
 try{
  C=q.getContext('2d');C.scale(2,2);
  folioSea(a.page,memory[0].time);
  folioSwimmers(memory);
  rect(0,0,W,169,grad(0,0,0,169,'#06212b92','#05202a00'));
  rect(0,565,W,245,grad(0,565,0,H,'#08233300','#042330dc'));
  C.strokeStyle='#ffeece96';C.lineWidth=1;C.strokeRect(24,24,W-48,H-48);
  const title=folioTitles[a.page];
  tx(title,143,95,50,ivory,brush,'left');seal(375,93,'海');
  tx(ports[Math.floor(a.page/3)].n+'    /    '+folioFish(a.page).map(n=>catalog[n][0]).join('   ·   '),1349,95,24,ivory,kai,'right');
  tx(folioVerses[a.page],720,702,37,ivory,brush);
  tx('潮 生     ·     海 笺     '+String(a.page+1).padStart(2,'0'),720,756,21,gold)
 }finally{C=prev}
}
function folioArrows(){
 for(const d of [-1,1]){
  const x=720+d*640,hovering=button(x,402,137,250,()=>openFolio((folio.page+12+d)%12));
  shade(x,402,76,116,.44);
  line(x-d*10,379,x+d*13,402,hovering?gold:ivory,3);line(x-d*10,425,x+d*13,402,hovering?gold:ivory,3)
 }
}
function drawFolio(){
 const a=folio,p=a.page,ids=folioFish(p),clock=a.clock;
 const head=ports[Math.floor(p/3)].n+'     /     海笺   '+(p+1)+' / 12';
 if(a.shot){
  rect(0,0,W,H,grad(0,0,0,H,'#173d43','#081d2b'));
  C.drawImage(a.shot.canvas,136,20,1168,657);
  action('重拍一张',707,738,202,folioPrimary);
  if(!crossing&&!mission&&!hunt)action('看鱼下钩',946,738,234,sightFromPhoto,true);
  action('保存图片',1236,738,228,()=>{if(performance.now()>=a.shot.guard)savePortrait()});
  tx(a.session?'仅记本局，请存图':folioMarks()===12?'十二笺已集齐':'已合影   '+folioMarks()+' / 12',424,738,23,gold)
 }else{
  folioSea(p,clock);
  rect(0,0,W,182,grad(0,0,0,182,'#06202abe','#06202a00'));
  rect(0,537,W,273,grad(0,537,0,H,'#05223100','#052232e9'));
  tx(head,720,44,24,ivory);
  tx(folioTitles[p],720,106,56,ivory,brush);seal(862,103,'笺');
  tx('已合影   '+folioMarks()+' / 12',1315,52,22,ivory);
  if(a.ready){
   const n=inFrame(a.fish);
   folioSwimmers(a.fish);
   if(a.assist>0){
    C.save();
    for(let j=0;j<2;j++){
     const phase=(clock-a.pulse+j*.36)%1.3;
     C.globalAlpha=.78*(1-phase/1.3);
     oval(a.px,a.py,63*phase+2,43*phase+2,ivory,1.7)
    }
    C.restore()
   }
   for(let ix of [-1,1])for(let iy of [-1,1]){
    const x=720+ix*560,y=398+iy*241,tint=n===3?gold:'#ffefd1d6';
    line(x,y,x-ix*48,y,tint,3);line(x,y,x,y-iy*48,tint,3)
   }
   shade(720,660,544,68,.68);
   tx(a.auto?'等它们靠近，自动按快门':n===3?'三尾入镜，拍！':a.miss>clock?'还有鱼在框外，点水引它回来':n+' / 3 入镜    ·    点水引鱼靠近',720,659,31,n===3?gold:ivory);
   action(a.auto?'等 鱼 入 镜':'按 下 快 门',720,738,275,folioPrimary,true);
   action('自动合影',1236,738,237,()=>folioGather(720,398,true))
  }else{
   const goal=folioGoal(p);
   ids.forEach((id,j)=>{
    const x=313+j*407,y=342+10*sin(clock*1.2+j*1.6),got=historyBook[id];
    if(got)fishArt(id,x,y,420,clock*2.1+j,.13*sin(clock*.68+j),.046*sin(clock+j));
    else folioShadow(id,x,y);
    shade(x,509,212,112,.53);
    tx(catalog[id][0],x,484,36,ivory,brush);
    if(got)tx('已钓到    '+got.max.toFixed(2)+' kg',x,536,24,jade);
    else{
     const hot=button(x,395,388,388,()=>beginLesson(folioGoal(p,id)));
     tx('去钓它    ›',x,536,26,hot?ivory:gold)
    }
   });
   shade(720,654,532,70,.68);
   tx('还差 '+(3-folioCount(p))+' 种就能拍合影    ·    也可点鱼选目标',720,653,27,ivory);
   action('去钓'+goal.name,720,738,max(254,goal.name.length*34+121),folioPrimary,true)
  }
 }
 folioArrows();
 if(a.shot)tx('下一笺',1360,470,23,ivory);
 action('‹   返 回',172,738,210,closeFolio)
}
