// The bite is one of three opportunities to secure a catch.
// State lives on the original, still-down grip. An old cast cannot arm a new one.
function canSet(g=lesson){
 return !!(riding(g)&&g.skilled&&!g.sounder&&g.folio==null&&g.waitGrip)
}
function setWindow(g=lesson){return canSet(g)?(tandemRig(g)?.close??.86)+.21:firstPull(g)?1.18:.68}
function startSet(){
 if(!readyPull())return;
 const a=lesson.waitGrip;
 a.bite={x:a.x,y:a.y,at:t,line:rope}
}
function snapSet(k,x,y){
 if(paused||journal||bay||folio||cove||rubbing||!visible()||play!=='bite'||!readyPull())return;
 const a=lesson.waitGrip,start=a.bite;
 if(a.key!==k||!start||start.line!==rope||age>=setWindow())return;
 if(typeof k==='number'){
  if(k!==dragID||!Number.isFinite(x)||!Number.isFinite(y)||!Number.isFinite(start.x)||!Number.isFinite(start.y))return;
  const rise=start.y-y,cross=abs(start.x-x);
  if(rise<cl(start.y*.39,38,72)||rise<cross*1.26)return;
 }else if(!/^(Space|Enter|Digit[123]|KeyF|KeyY|TapLine)$/.test(k))return;
 // No early animation: an input arriving on the first bright frame
 // waits only for the jaw to close over the lure.
 if(!start.request){start.request=true;start.snapAt=age}
}
function takeSet(){
 const a=lesson?.waitGrip;
 if(!readyPull()||!a.bite?.request||a.bite.line!==rope||age<.135||a.bite.snapAt>=setWindow())return false;
 if(typeof a.key==='number'&&dragID!==a.key){lesson.waitGrip=null;return false}
 const first=firstPull()
 gripOnBite(true);
 if(play!=='fight')return false;
 duel.pulseSet=true
 if(first){grade=false;return true}
 duel.struck=true;takeTwin(lesson,a.bite);
 // Grade belongs to the regular quick hook. A set has its own fixed
 // reward, with no additional timing bonus or free length of line.
 grade=false;
 pluck(470,.038,.26,1040,-.29);
 return true
}
function ternMark(id){
 const s=historyBook[id];
 return !!(s&&s.tern===1&&Number.isSafeInteger(s.count)&&s.count>0)
}
function ternCount(i=site){return ports[i].fish.filter(ternMark).length}
function ternGoal(i,except=-1){
 // Favor an unseen deeper catch, then an unmarked one. Never cross ports
 // or select the same species just landed.
 const p=ports[i],order=[6,4,7,5,8,2,3,1,0].filter(j=>p.fish[j]!==except);
 const slot=order.find(j=>!historyBook[p.fish[j]])??order.find(j=>!ternMark(p.fish[j]))??
  order.reduce((a,b)=>historyBook[p.fish[a]].count<=historyBook[p.fish[b]].count?a:b);
 return ternCast(i,slot)
}
function ternCast(i,slot){
 const p=ports[i],layer=Math.floor(slot/3),id=p.fish[slot];
 return {site:i,id,slot,layer,bait:slot%3,depth:layer?p.bed*(layer===1?.48:.84):2.08,name:catalog[id][0],escortBird:true}
}
function ternStamp(f,rec){
 if(!f.struck||!riding(lesson)||lesson.sounder||lesson.folio!=null||lesson.id!==selected||
    lesson.site!==site||port().fish[lesson.slot]!==selected||f.ternTrip)return;
 const fresh=!ternMark(selected);
 rec.tern=1;
 f.ternTrip={count:ternCount(),fresh,next:ternGoal(site,selected)};
 points+=80
}
function ternLeave(key=null){
 if(paused||cove||rubbing||folio||bay||vista||crossing||mission||chart||pageMap||!visible())return;
 let trip;
 if(journal&&shown>=0&&known())trip=ternCast(tab,shown);
 else if(!journal&&play==='won'&&age>=.52)trip=duel?.ternTrip?.next;
 if(!trip)return;
 const carry=!journal&&!duel.pod?duel.rush||0:0;
 journal=false;shown=-1;beginLesson(trip);
 if(carry)lesson.ride=carry;
 if(key!==null)earlyGrip(key);
 hit=[];invalidate()
}
function ternCard(id){
 if(!known()||mission||crossing)return;
 const n=ternCount(tab);
 tx((ternMark(id)?'再试扬线':'去练扬线')+(lastControl==='keys'?'   F':'  ›'),200,215,32,'#923b25',brush);
 line(106,244,295,244,'#943d277f',1.6);
 tx(n>=3?'群鸥同行   '+n+' / 9':'燕鸥印   '+n+' / 3',200,275,25,ink);
 button(200,242,271,139,()=>ternLeave())
}
function ternOffer(){
 const trip=duel?.ternTrip;
 if(!trip||age<.52)return;
 const {count,fresh,next}=trip;
 const x=202;
 shade(x,259,290,100,.83);
 ternRest(count);
 const hot=button(x,215,354,212,()=>ternLeave());
 const n=next.name;
 tx('跟鸥钓'+n+(lastControl==='keys'?'  F':'  ›'),x,243,min(pocketHUD()?38:32,328/(4.3+n.length)),hot?gold:ivory,brush);
 const goal=count<3?(fresh?'燕鸥印 '+count+'/3 · 集齐同行':'换种鱼，集满三印'):count===9?'一港九印齐了':'群鸥同行  '+count+' / 9';
 tx(goal,x,292,pocketHUD()?30:24,gold)
}
function ternCue(g){
 const key=directHints()?'上划':'按 ↑';
 if(play==='nibble')return ['等它咬住','咬住时'+key+'，引燕鸥',ivory];
 if(play==='bite')return [key+'引燕鸥','回身时再提线',gold];
 if(play==='fight'&&g.holding&&duel.struck&&duel.time<1.17&&!duel.burst)return ['燕鸥来了！','继续按住，入网多得 80 分',gold]
}
function ternHint(){
 const d=duel?.ternTrip;
 return d?'扬线 +80':''
}
function ternSound(f){
 if(!f.struck||f.dipped||f.time<1.22)return;
 f.dipped=true;
 if(!soundCtx||muted||!visible()||paused||soundCtx.state!=='running')return;
 wash(.086);
 // A short, bending two-part call follows the feeding splash.
 const pan=port().flow<0?-1:1;
 const start=soundCtx.currentTime;
 for(let i=0;i<2;i++){
  const o=soundCtx.createOscillator(),a=soundCtx.createGain(),u=start+.13+.125*i;
  o.type='triangle';
  o.frequency.setValueAtTime(i?1517:1394,u);
  o.frequency.linearRampToValueAtTime(i?1922:1676,u+.031);
  o.frequency.exponentialRampToValueAtTime(i?1135:1432,u+(i?.197:.101));
  a.gain.setValueAtTime(.00001,u);
  a.gain.linearRampToValueAtTime(i?.012:.01,u+.027);
  a.gain.exponentialRampToValueAtTime(.00001,u+(i?.25:.115));
  o.connect(a);voiceAt(a,pan*(.05+.2*i));o.start(u);o.stop(u+.26)
 }
}
