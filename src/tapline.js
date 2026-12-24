// Explicitly selected at the port. A retained grip belongs to this cast,
// never to an arbitrary touch, a timer, a saved game or the next round.
const tapToken='TapLine',tapPref='chaosheng.control';
let tapMode=false,tapContact=null,chosenControl=false;
try{
 const type=localStorage.getItem(tapPref);
 tapMode=type==='tap';chosenControl=tapMode||type==='hold'
}catch{}
function easyLaunch(){
 return !chosenControl&&!tapMode&&inShallows()&&lastControl!=='keys'
}
function pinAllowed(g=lesson){
 return !!(tapMode&&g&&((riding(g)&&g.folio==null&&!g.sounder)||g.schoolRun))
}
function pinLive(g=lesson){
 return pinAllowed(g)&&(g.waitGrip?.key===tapToken||g.holding&&g.input===tapToken)
}
function switchControl(next){
 if(play!=='title'||journal||cove||bay||rubbing||challenges||pageMap||paused||chart||vista||folio)return;
 tapMode=next;tapContact=null;chosenControl=true;
 try{localStorage.setItem(tapPref,next?'tap':'hold')}catch{}
 hit=[];invalidate()
}
function controlChoice(){
 const small=pocketHUD(),y=54;
 const left=online?311:120;
 shade(left+67,y,225,83,.61);
 for(let j=0;j<2;j++){
  const x=left+136*j,on=!!j===tapMode;
  const hot=button(x,y,135,98,()=>switchControl(!!j));
  C.save();C.translate(x,y);
  if(on){
   path('M-61 -20L-48 -22Q-2 -25 39 -22L59 -19L54 -14L62 -14L60 18Q21 24 -42 22L-63 18L-54 15L-60 11Z','#fff1d0');
   path('M-49 20Q-9 25 43 20L57 22L19 25L-39 24Z','#f7ca83')
  }
  tx(j?'轻点':'按住',0,-1,small?35:29,on?'#87311c':hot?gold:ivory,on?brush:kai);
  C.restore()
 }
 if(lastControl==='keys')tx('C',left+229,y,22,ivory)
}
function clearPin(){
 tapContact=null;
 if(landingPass?.grab?.key===tapToken)landingPass.grab=null
}
function tapReady(){
 return pinAllowed()&&visible()&&!paused&&!journal&&!bay&&!cove&&!folio&&!rubbing&&!chart&&!vista&&!pageMap
}
// Input is committed on release. A tap started in one phase can't hook a
// fish or earn a lift if the angler hasn't seen that opportunity yet.
function queuePin(key,x){
 if(!tapReady()||!['sail','drop','nibble','bite','fight','net'].includes(play))return false;
 if(typeof key==='string'&&!['Enter','Space','ArrowUp','KeyA','KeyD','ArrowLeft','ArrowRight','ArrowDown'].includes(key))return false;
 if(tapContact||lesson.waitGrip&&lesson.waitGrip.key!==tapToken)return true;
 const side=typeof key==='number'?(x<690?-1:x>750?1:0):key==='KeyA'||key==='ArrowLeft'?-1:key==='KeyD'||key==='ArrowRight'?1:0;
 const run=play==='fight'?scullWindow(duel):0;
 tapContact={key,g:lesson,state:play,run,side,net:landingPass,fish:duel,ready:play==='net'&&!!landingPass.band};
 if(play==='sail'&&canScatter()&&age>=.14&&age<=2.11&&(!lesson.runSea||typeof key==='string'||abs(x-720)<145))tapContact.sow=true
 if(play==='drop'&&canAmbush())tapContact.ambush=lesson.chum
 if(play==='sail'&&freshWater()&&age>=lesson.runSea.opened)tapContact.course=true;
 if(play==='fight'&&onReturn(duel))tapContact.turn=duel.run;
 return true
}
function spendPin(a){
 if(!tapReady()||a.g!==lesson||play!==a.state)return;
 const k=a.key,primary=typeof k==='number'||k==='Space'||k==='Enter';
 if((primary||k==='ArrowUp')&&rushedPull())return
 if(primary)noteEarly(a)
 if(primary&&a.sow&&scatterBait(a.side||1))return
 if(primary&&a.ambush&&a.ambush===lesson?.chum&&takeAmbush())return
 if(play==='sail'&&a.course&&a.side)silverSide(a.side);
 if(play==='net'){
  const n=landingPass;
  if(!primary||n!==a.net||n.stage!=='sweep')return;
  if(a.ready&&n.band){pickUp(n,false);return}
  if(!n.band)note(n.large?'等它靠舷再点':'等它入网再点');
  return
 }
 if(play==='fight'){
  if(a.fish!==duel||duel.fail||duel.win)return;
  if(!lesson.holding&&primary){
   lesson.input=tapToken;lesson.pressed=true;guideAction();return
  }
  if(!pinLive())return;
  if((primary||k==='ArrowUp')&&a.turn===duel.run&&liftOnReturn(duel))return;
  if(a.side&&a.run&&a.run===scullWindow(duel)&&canScull(duel)){
   duel.palm={key:tapToken,run:a.run,request:a.side}
  }else if(k==='ArrowDown'&&canDraw(duel)&&!duel.drawn)requestDraw(duel,.48);
  return
 }
 if(play==='bite'){
  if(!primary&&k!=='ArrowUp')return;
  if(pinLive()){snapSet(tapToken);return}
  lesson.input=tapToken;lesson.pressed=true;guideAction();return
 }
 if(primary&&!lesson.waitGrip)earlyGrip(tapToken)
}
function pinRelease(key){
 // A short first press on a fish or the sail button continues hands-free.
 // Only an actual pointerup reaches this branch. Never persist an inferred
 // choice or affect a held cast, a selected preference, or a saved voyage.
 const g=lesson?.waitGrip;
 if(g?.easy&&g.key===key&&play==='sail'&&age<.46&&visible()&&!paused&&!chosenControl&&
    Math.hypot(g.x-g.easy.x,g.y-g.easy.y)<56){
  tapMode=true;g.key=tapToken;g.easy=null;invalidate();return true
 }
 if(tapContact?.key===key){
  const a=tapContact;tapContact=null;spendPin(a);return true
 }
 if(!tapReady())return false;
 const a=lesson.waitGrip;
 if(a?.key===key&&['release','sail','drop','nibble','bite'].includes(play)){
  a.key=tapToken;return true
 }
 if(pinLive()&&['release','sail','drop','nibble','bite','fight','net'].includes(play))return true;
 return false
}
// Send a short wash toward the hand that can give line. The witness
// follows the real turn and the fixed-step response, not a UI timer.
function tapBearing(f,sign,matched){
 const run=f.burst>0;
 const strength=matched?cl(abs(f.scull)*1.6):0;
 const glow=matched?jade:gold;
 const q=f.time*1.57%1;
 const x=720+sign*(333+20*strength),y=588+6*sin(4*f.time);
 C.save();C.translate(x,y);C.scale(sign,1);
 C.globalAlpha=.78;
 shade(0,0,162,69,.59);
 const swash=grad(-113,0,97,0,glow+'00',glow+'78',glow);
 C.globalAlpha=matched?.83:.66+.27*sin(pi*q);
 path('M-123 2Q-24 11 46 -6L39 -19Q64 -11 87 -11Q59 -1 40 15L48 3Q-11 14 -75 9L-34 9Z',swash);
 path('M-73 15Q-2 18 26 12Q-23 21 -73 15',glow);
 if(!matched){
  C.globalAlpha=.88*sin(pi*q);C.translate(-118+149*q,4-7*q*q);
  path('M-44 2Q-19 0 4 -2Q12 1 5 2Q-8 3 -44 2',ivory)
 }else if(run){
  C.globalAlpha=.71*strength;
  path('M72 -20Q89 -9 73 5Q83 -10 72 -20Z',ivory)
 }
 C.restore()
}
function pinPrompt(g){
 const keys=lastControl==='keys',tap=keys?'按空格':'轻点',again=keys?'按空格继续':'点一下继续';
 if(!pinLive(g)){
  if(g.waitGrip||g.holding)return ['可以松手了','靠船时再'+tap,ivory];
  return [again,play==='fight'?'重新接住手线':'继续等鱼咬钩',ivory]
 }
 if(play==='sail')return ['去钓'+g.name,rhythmCast()?'咬钩、回身、收网，三次中两次':'不用按住，入网时再'+tap,ivory];
 if(play==='drop')return [g.schoolRun?'跟钓'+g.name:g.sinking?'正在放线':'等它咬住',layers[g.layer]+'   ·   '+baits[g.bait]+(g.layer?'   '+rope.depth.toFixed(1)+' 米':''),ivory];
 if(play==='nibble')return ['它在试饵',canSet(g)?'咬住时'+tap+'，引燕鸥':'等它咬稳，手线会收紧',ivory];
 if(play==='bite')return canSet(g)?[tap+'引燕鸥','看准时机，三次中两次',gold]:['咬住了！','等鱼入网时再'+tap,gold];
 if(play!=='fight')return null;
 const f=duel;
 const meters='余线 '+f.left.toFixed(1)+' 米';
 if(f.pilotCatch&&f.visitor&&f.time-f.visitor.born<1.84)return [f.visitor.name+'跟来了！',f.struck?'瞄准网心，争取一气呵成':'接住这尾，再去跟钓',jade];
 if(canScull(f)&&scullWindow(f)){
  const dir=f.burst?f.turn:-f.turn;
  const side=dir<0?'左':'右';
  const how=keys?'按 '+(dir<0?'←':'→'):'点'+side+'侧';
  const requested=f.palm?.run===scullWindow(f)?f.palm.request:0;
  tapBearing(f,dir,requested===dir);
  if(requested===dir)return [f.burst?'跟上了！':'准备接线','等它回身   ·   '+meters,jade];
  return [(requested?'换方向，':'')+how+'引大鱼',f.burst?'它正往'+side+'冲   ·   '+meters:'它要往'+side+'冲，等它回身',gold]
 }
 if(f.struck&&f.time<1.37)return ['燕鸥来了！','接住这尾多得 80 分',gold];
 if(f.pilotCatch&&f.struck)return ['还差网心',meters+'   ·   看准时机接鱼',jade];
 return [f.burst?'它在冲刺':'正在收线',meters+'   ·   靠船时再'+tap,f.burst?gold:jade]
}
// A single stamp belongs to a single fish. Never add marks earned on
// separate catches or give a timing reward to an assisted lift.
function hasFlourish(s){
 return s?.flourish===1&&s.tern===1&&pilotCount(s)>0&&Number.isSafeInteger(s.clean)&&s.clean>0&&s.clean<=s.count
}
function markFlourish(f,s){
 if(!f.ternTrip||!f.pilotScored||f.finish!==90||f.assistedNet||f.idx!==selected||!riding(lesson))return;
 s.flourish=1;f.flourish=hasFlourish(s)
}
function flourishSeal(x,y,size,stamp){
 C.save();C.translate(x,y);C.rotate(-.072);C.scale(size/64,size/64);
 path('M-30 -31Q-9 -33 29 -31L32 -27L31 29L28 31L-28 32L-32 29L-32 -28Z',stamp?'#aa3626':'#a73e2a');
 path('M-27 -27Q3 -28 27 -27L27 26L-27 27Z',null,'#ffe6ae',1.35);
 for(const [i,v] of [...'一气呵成'].entries())tx(v,i<2?12:-12,i%2?11:-12,23,'#fff4dd',brush);
 C.restore()
}
function flourishResult(f,x){
 if(!f.flourish){seal(x,135,'渔');return}
 const slide=gripEase(age,.04,.44);
 C.save();C.globalAlpha=slide;flourishSeal(x+13,135-18*(1-slide),65+27*(1-slide),true);C.restore()
}
function flourishCard(id){
 const s=historyBook[id];
 if(!s||!pilotCount(s)&&!ternMark(id))return;
 const count=ports[tab].fish.filter(i=>hasFlourish(historyBook[i])).length;
 if(hasFlourish(s))flourishSeal(527,165,49,false);
 tx(hasFlourish(s)?'一气呵成   ·   本港 '+count+' / 9':'同一尾扬线、遛鱼、天成入网，得「一气呵成」',hasFlourish(s)?748:720,164,hasFlourish(s)?29:22,'#963724',kai)
}
