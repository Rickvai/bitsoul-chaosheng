// Follow a running fish without lifting the finger. The contact belongs
// to a single grab, to this Fight, and to one particular surge.
function canScull(f){
 return play==='fight'&&lesson?.folio==null&&inviteRun(f)&&lesson.holding&&
  lesson.input!=null&&!paused&&!journal&&!rubbing&&!cove&&!bay&&!folio&&visible()
}
function scullWindow(f){
 return f.burst>0?f.run:f.next>0&&f.next<=.59&&f.energy>.05?f.run+1:0
}
function scullStart(f,key,x,y){
 if(!canScull(f)||dragID!==key||lesson.input!==key||!Number.isFinite(x+y))return;
 f.palm={key,x,y,run:0,request:0}
}
function scullMove(key,x,y){
 const f=duel,p=f?.palm;
 if(!p||p.key!==key||key!==dragID||lesson?.input!==key||!canScull(f)||!Number.isFinite(x+y))return false;
 const run=scullWindow(f);
 if(!run){
  if(f.pilotRun&&f.pilotRun===f.run&&!f.pilotCatch)return false;
  p.x=x;p.y=y;p.request=0;p.run=0;
  return false
 }
 if(run!==p.run){p.run=run;p.request=0}
 const dx=x-p.x,dy=y-p.y;
 if(!p.request&&(abs(dx)<17||abs(dy)>abs(dx)*1.1)){
  if(abs(dy)>23){p.x=x;p.y=y}
  return false
 }
 const distance=dx<0?p.x:W-p.x;
 const reach=cl(distance*.68,36,148);
 p.request=Math.sign(dx)*cl((abs(dx)-12)/reach);
 if(f.anchor){
  f.anchor.x=x;f.anchor.y=y;f.anchor.peak=0
 }
 return true
}
// Direction keys are a short, latched stroke when the primary grip is
// already down. Their release must never lift the net or let go of Space.
const scullKeys=new Set();
function scullKey(k){
 if(scullKeys.has(k))return true;
 if(!['KeyA','KeyD','ArrowLeft','ArrowRight'].includes(k)||play!=='fight'||
    !lesson?.holding||!riding(lesson)||!lesson.input||lesson.input===k||
    !/^(Space|Enter|Digit[123]|KeyF)$/.test(lesson.input))return false;
 scullKeys.add(k);
 if(canScull(duel)){
  const run=scullWindow(duel);
  if(run)duel.palm={key:lesson.input,run,request:(k==='KeyA'||k==='ArrowLeft')?-1:1}
 }
 return true
}
function scullOff(f){
 f.palm=null;
 if(!f.pilotCatch){f.pilotRun=0;f.pilotTime=0;f.pilotBack=0}
}
function scullInput(f,dt){
 const p=f.palm;
 if(!p&&!f.scull&&!f.giveReach)return;
 const round=scullWindow(f);
 const tracked=p&&canScull(f)&&lesson.input===p.key&&
  (typeof p.key!=='number'||dragID===p.key)&&p.run===round&&round;
 const target=tracked?p.request:0;
 const sway=(f.scull||0)+(target-(f.scull||0))*(1-exp(-dt*(target?15:8)));
 f.scull=abs(sway)>.0001?sway:0;
 // The hands can yield a small, finite length along the pull; this
 // changes spring extension, never the length wound onto the boat.
 const sign=f.burst?f.turn:-f.turn;
 const reach=f.burst?cl(f.scull*sign)*(.145+.065*f.strength):0;
 const old=f.giveReach||0;
 f.giveReach=old+(reach-old)*(1-exp(-dt*(reach>old?19:9)));
 if(f.giveReach<.00001)f.giveReach=0;
 f.giveRate=cl((f.giveReach-old)/dt,-1,1.3);
 if(!f.giveReach)f.giveRate=0
}
function scullStep(f,dt){
 if(!f.palm||f.visitor||!canScull(f))return;
 const p=f.palm;
 if(p.key!==lesson.input||p.run!==f.run||!f.run||f.gave===f.run)return;
 if(f.burst){
  if(p.request*f.turn<.39||f.scull*f.turn<.31){
   f.pilotTime=0;f.pilotRun=0;return
  }
  f.pilotTime=(f.pilotTime||0)+dt;
  if(f.pilotTime>=.069)f.pilotRun=f.run;
  return
 }
 // takeLine consumes the usual reversal on the very first pull. A hand
 // sliding back has its own clock that still advances after that pull.
 if(!f.pilotRun||f.pilotRun!==f.run||p.request*f.turn<.39)return;
 f.pilotBack=(f.pilotBack||0)+dt;
 if(f.pilotBack<.125)return;
 f.pilotCatch=f.run;
 f.pilotDir=f.turn;
 f.invite=null;
 f.visitor={...giantGoal(),schoolRun:true,born:f.time,side:f.turn};
 p.request=0
}
function scullScore(f,rec){
 if(!f.pilotCatch||f.pilotScored||!riding(lesson)||!f.visitor||!f.visitor.schoolRun||
   f.idx!==selected||f.visitor.site!==site)return;
 f.pilotScored=true;
 rec.pilots=min(rec.count,pilotCount(rec)+1);
 points+=100
}
function pilotCount(s){
 return s&&Number.isSafeInteger(s.pilots)&&s.pilots>0&&s.pilots<=s.count?s.pilots:0
}
function scullPrompt(f){
 if(f?.pilotCatch&&f.visitor&&f.time-f.visitor.born<1.62)
  return [f.visitor.name+'跟来了！','按住收鱼，入网多得 100 分',jade];
 if(f.pilotRun&&f.pilotRun===f.run&&!f.pilotCatch&&!f.burst)return ['回身了','按住收回这把线',jade];
 if(!canScull(f)||f.invite||f.gave===f.run&&f.run||!scullWindow(f))return;
 const dir=f.burst?f.turn:-f.turn;
 const side=dir<0?'左':'右';
 const move=directHints()?'往'+side+'滑':'按 '+(dir<0?'←':'→');
 const held=f.pilotRun&&f.pilotRun===f.run;
 if(held)return ['跟上了','继续按住，等它回身',jade];
 if(!f.burst)return ['它要往'+side+'冲',move+'引大鱼，一直按住也能钓',gold];
 const wrong=(f.scull||0)*dir<-.28;
 return [(wrong?'换个方向，':'')+move+'引大鱼','不动也能收鱼',gold]
}
function scullResult(f){
 const marks=[ternHint(),f.pilotScored?'遛鱼 +100':''].filter(Boolean);
 return marks.join('   ·   ')||(grade?'正口':'中钩')
}
