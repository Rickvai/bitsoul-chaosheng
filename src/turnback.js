// The change of direction starts in Fight.update, on a fixed tick. A tap
// belongs to this one return, not to an interval on a UI animation.
function onReturn(f){
 return !!(f&&play==='fight'&&duel===f&&riding(lesson)&&!lesson.sounder&&lesson.folio==null&&
  !f.burst&&!f.fail&&!f.win&&f.run>0&&!f.liftBack&&f.time-f.turnedAt<=1.10&&
  f.next>.53&&lesson.holding&&lesson.input!=null&&!paused&&!journal&&visible())
}
function liftOnReturn(f){
 if(!onReturn(f))return false;
 f.liftBack={at:f.time,side:f.turn,run:f.run,extension:0,work:0,stroke:0};
 return true
}
function returnPull(f,dt){
 const a=f.liftBack;
 if(!a||a.rest)return;
 const time=f.time-a.at;
 const can=play==='fight'&&lesson?.holding&&!f.burst&&f.run===a.run&&!a.cancelled;
 if(!can)a.cancelled=true;
 // Lift moves the anchor, not the book-keeping length. Ease off under
 // load, then let the hand settle. Positive work only on an outward stroke.
 const before=a.extension;
 const arc=can?gripEase(time,0,.238)*(1-gripEase(time,.30,.70)):0;
 const desired=arc*(.238-.071*f.strength);
 const response=cl((.82-f.tension)/.31);
 a.extension+=cl(desired-before,-.91*dt,1.41*response*dt);
 a.stroke=Math.max(a.stroke,a.extension);
 if(time>.71&&a.extension<=.0001){a.rest=true;a.extension=0}
 const load=cl(f.tension)*31;
 if(can&&a.extension>before){
  const dw=load*(a.extension-before);
  a.work+=dw;
  f.energy=max(0,f.energy-dw*.050/(1+.62*f.strength))
 }
 if(can&&!a.took&&a.stroke>=.035&&a.work>.14)a.took=f.time
}
function turnFinger(pointer,x,y){
 const f=duel,a=f?.returnHold;
 if(!a||a.id!==pointer||dragID!==pointer||lesson?.input!==pointer||!onReturn(f))return;
 if(a.y-y>41&&abs(x-a.x)<(a.y-y)*.76)liftOnReturn(f)
}
function turnStep(f,old){
 if(old&&!f.burst){
  f.turnedAt=f.time;
  if(onReturn(f)&&typeof lesson.input==='number'){
   const pos=lesson.handAt||lesson.waitGrip||f.anchor;
   if(pos)f.returnHold={id:lesson.input,x:pos.x,y:pos.y}
  }
 }
}
function turnCue(f){
 if(f?.liftBack?.took&&f.time-f.liftBack.took<1.25&&lesson.holding){
  return ['借力提线！','接住这尾，得 60 分、拍跃鲸',jade]
 }
 if(!onReturn(f))return;
 const key=lastControl==='keys',tap=pinAllowed(),small=pocketHUD();
 const verb=key?'按 ↑':tap?'点一下':'向上滑';
 // Line is relaxing. The gold wash traces the live return instead of
 // showing a second progress bar.
 const elapsed=cl((f.time-f.turnedAt)/1.10);
 const x=720+(f.turn>0?-1:1)*303;
 C.save();C.translate(x,654);
 C.globalAlpha=.84;
 C.beginPath();C.arc(0,0,28,-pi*.5,pi*(1.5-elapsed*2));
 C.strokeStyle=gold;C.lineWidth=3;C.stroke();
 if(tap&&!key){
  oval(0,0,8,8,ivory);oval(0,0,10+11*((elapsed*2)%1),10+11*((elapsed*2)%1),gold,1.3)
 }else{
  const lift=4*sin(elapsed*2*pi);line(0,15+lift,0,-14+lift,ivory,3);
  line(-10,-4+lift,0,-14+lift,ivory,3);line(10,-4+lift,0,-14+lift,ivory,3)
 }
 C.restore();
 return ['回身了，'+verb,small?'提线看鲸，也能等入网':'提线能见鲸，也可以等它入网',gold]
}
function whaleMark(id){
 const a=historyBook[id],m=a?.whale;
 if(!m||!Number.isSafeInteger(a.count)||a.count<1||!Number.isFinite(m.kg)||m.kg<=0||m.kg>a.max||
    !Number.isInteger(m.cm)||m.cm<4||m.cm>24||![1,-1].includes(m.side))return null;
 return m
}
function earnBreach(f,rec){
 const lift=f.liftBack;
 if(!lift?.took||f.idx!==selected||!riding(lesson)||f.surfaced||f.fail||!f.win)return;
 const mark={kg:f.kg,cm:round(lift.stroke*100),side:lift.side||f.turn};
 if(mark.cm<4)return;
 f.surfaced=mark;
 const old=whaleMark(selected);
 if(!old||mark.kg>old.kg)rec.whale=mark;
 points+=60
}
