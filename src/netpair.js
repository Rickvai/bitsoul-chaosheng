// The two snoods share a single loaded hoop. Support is measured at each
// species' painted centreline, independent of atlas trim or jaw position.
function pairHoop(u){
 const g=landingFrame(u);
 g.giant=g.large;
 g.large=false;
 g.strength=cl(.34*sqrt((g.giant?0:mass)+duel.tandem.kg));
 g.surface=(g.giant?393:489)-17*elevation(boat.x,boat.z+2.5,t);
 g.netX-=g.giant?188:0;
 g.netY=g.surface-(g.giant?98:139)+9*g.strength+(g.giant?91:140)*g.dip+65*g.leave+8*g.flex;
 g.h=g.giant?91:139;
 if(g.giant)g.angle+=.162*(1-g.dip);
 return g
}
function pairRim(g,front,wet){
 if(!g.giant){bambooFrame(g,front,wet);return}
 C.save();C.translate(g.netX,g.netY);C.scale(.736,.736);C.translate(-g.netX,-g.netY);
 bambooFrame(g,front,wet);C.restore()
}
// A tuna or billfish stays supported by the sea at the rail. The lighter
// catch travels in a dipper held beyond it, a little higher in perspective.
function pairRail(g,spin){
 const width=g.span*(1-.29*g.leave),angle=g.tilt;
 const offset=width*flankOffset[selected]*.001;
 const h=width*flankHeight[selected]*.001;
 const center=g.fishY-11+2.2*sin(t*2.32+g.fishX*.019);
 const wet=cl(.5+.5*(center-g.base)/(.56*h+.41*width*g.fit*abs(sin(angle))+4));
 return {id:selected,x:g.fishX+offset*sin(angle),y:center-offset*cos(angle),width,
  angle,spin,wet,yaw:.12*sin(t*1.75),roll:.12*cos(t*1.54),arc:0}
}
function pairSeat(g,u,second,spin){
 if(g.giant&&!second)return pairRail(g,spin);
 const id=second?duel.tandem.id:selected;
 const s=cl(sqrt(second?duel.tandem.kg:mass)*.33);
 const fit=flankMeasure(id).fit;
 const w=min((second?229+53*s:354+86*s)/fit,(second?76:116)*1000/flankHeight[id]);
 const run=gripEase(u,second?.358:.292,second?.9:.9),float=gripEase(u,second?.277:.188,second?.507:.443);
 const width=w*(1-(second?.36:.21)*g.leave),h=width*flankHeight[id]*.001;
 const beat=sin(spin),lag=sin(spin-.7);
 const pitch=g.angle+(second?-.088:-.049)+(second?.041:.021)*lag-.23*float+(second?.09:.27)*run;
 // Let the small fish lie across the off-side meshes. For a long snout
 // the near rim passes below the eye, not through the lateral line.
 const ribbon=id===9||id===23;
 const dx=second?(g.giant?0:-102):ribbon?51:37;
 const dy=(second?(g.giant?5:-34):ribbon?4:19)+g.sag*.68;
 const restX=g.netX+dx*cos(g.angle)-dy*sin(g.angle)-11*g.flex+3*lag;
 const restY=g.netY+dy*cos(g.angle)+dx*sin(g.angle)+2.4*beat;
 const centerX=mix(restX,(g.giant?483:674)+dx+(second?321:392)*run+8*lag,float);
 const centerY=mix(restY,g.surface+(second?(g.giant?-12:-28):11)+(second?47:122)*run+4*beat,float);
 const offset=width*flankOffset[id]*.001;
 const yaw=(.108+.19*run)*sin(spin*.61);
 const radius=.56*h+.41*width*fit*abs(sin(pitch))+4;
 const plane=g.surface+(second&&!g.giant?-30:0)*(1-.52*g.leave);
 const wet=cl(.5+.5*(centerY-plane)/radius);
 return {id,x:centerX+offset*sin(pitch),y:centerY-offset*cos(pitch),width,angle:pitch,
  spin,wet,yaw,roll:.119*cos(spin*.68),arc:0}
}
function pairMerge(p,q,k){
 for(const key of ['x','y','width','angle','wet','yaw','roll','arc']){
  const a=p[key]??(key==='roll'?.145*sin(p.spin*.68):0);
  p[key]=mix(a,q[key]||0,k)
 }
 return p
}
function pairFlank(p,opacity=1){
 const {id,x,y,width,angle,spin,yaw,roll,arc}=p;
 const jaw=flankNose(id,width,angle,spin,yaw,roll,arc);
 if(!swimmer){
  // Canvas turns are foreshortened in the local frame before pitch.
  // Project the jaw through that same transform, including the handover.
  const a=cos(angle),b=sin(angle);
  p.forespan=.21+.79*abs(cos(yaw));
  const dx=(jaw.x*a+jaw.y*b)*(p.forespan-1);
  jaw.x+=dx*a;jaw.y+=dx*b
 }
 p.lip={x:x+jaw.x,y:y+jaw.y};
 flankNear(p,yaw,roll,opacity*(1-.91*gripEase(p.wet,.67,.99)*(1-gripEase(abs(cos(yaw)),.12,.75))))
}
function pairBasket(rel,u){
 const g=pairHoop(u),s=duel.stillSpin||0;
 const a=pairSeat(g,u,false,t*3.8+s+u*u*8);
 const b=pairSeat(g,u,true,t*5.3+1.4+u*u*11);
 const wet=gripEase(u,.14,.47);
 C.save();C.lineCap=C.lineJoin='round';
 pairRim(g,false,wet);
 pairFlank(b,1-gripEase(u,.57,.97));
 if(g.giant)pairRim(g,true,wet);
 pairFlank(a,1-gripEase(u,.62,1.03));
 if(g.giant)sideRail(g);else pairRim(g,true,wet);
 C.restore()
}
function pairScoop(){
 const n=landingPass,f=n.fish,big=n.large,frame=pairHoop(0);
 const entering=gripEase(age,.12,.64);
 const exiting=n.stage==='lift'?gripEase(n.timer,.03,.7):0;
 const present=entering*(1-exiting);
 const lift=n.stage==='lift',miss=n.stage==='miss'||n.stage==='dive';
 const aim=n.stage==='sweep'&&n.band>0;
 const started=n.grab!==null;
 const signal=aim?(n.band===2?jade:ivory):gold;
 const u=lift?cl(n.timer/(.78+.23*duel.strength)):0;
 const load=gripEase(u,.02,.98),pull=sin(pi*u);
 const anchor=lift?n.before:f;
 const previous=gripPose.last?.f===duel?gripPose.last.flank?.pair?.pose:null;
 const j=duel.tandem.id,reach=gripEase(age,.02,.82);
 // Rather than crossing the whole hoop twice the second fish circles
 // on the far side. The slack snood takes up behind the primary.
 const loop=cl((676-anchor.x)/361);
 const b={id:j,x:anchor.x-(big?232:144)+13*sin(t*3.4)+235*loop,y:anchor.y-(big?71:61)+6*cos(t*3.1)-17*loop,
  width:min(244/flankMeasure(j).fit,86000/flankHeight[j]),angle:.04+.052*sin(t*3),
  spin:t*5.3+1.4,wet:cl(anchor.wet+.07,.26,.88),yaw:.18*sin(t*2.36),roll:.12*cos(t*3.7),arc:0};
 if(previous&&reach<1){
  pairMerge(b,previous,1-reach);
  // Keep the departing tail ridge and the bow wave on the same wet
  // plane. The apparent submerged jaw depends on both at handover.
  const fade=1-gripEase(age,0,.28);
  b.bow=(previous.bow||0)*fade;b.range=(previous.range||0)*fade;
  if(previous.press){
   b.press=previous.press*fade;b.caudal=previous.caudal;b.flowSign=previous.flowSign
  }
  const phase=previous.spin-(t-age)*5.3-1.4;
  b.spin+=(phase-round(phase/ta)*ta)*(1-reach);
  const swing=sin(pi*reach);
  b.y-=35*swing*swing;
  b.wet=max(b.wet,gripEase(abs(sin(b.yaw)),.71,.998)*swing);
  b.arc+=.48*sin(pi*reach)*sin(b.yaw)
 }
 const a={...anchor,id:selected,spin:f.spin,roll:.145*sin(f.spin*.68),arc:(anchor.arc||0)*(1-reach)};
 a.press=(a.press||0)*(1-reach);a.bow=(a.bow||0)*(1-reach);
 const targetY=frame.netY;
 frame.netX=n.x-(big?188:0);
 frame.netY=mix((lift?n.beginY:n.y)-(big?59:0),targetY,load)+pull*(18+8*cos(11*u));
 frame.netAlpha=entering;
 frame.angle+=n.wet*(.05+.06*boat.roll+.015*sin(t*2.6))+pull*(.023+.034*frame.strength-.026*cos(11*u));
 frame.press=13*pull*pull*(.63+.74*frame.strength);
 frame.sway=pull*(.56*(f.x-n.x)-12*sin(12*u));
 if(lift){
  if(big)Object.assign(a,f,{arc:0,press:0,bow:0});
  pairMerge(a,pairSeat(frame,0,false,a.spin),gripEase(u,big?.45:.01,big?1:.55));
  pairMerge(b,pairSeat(frame,0,true,b.spin),gripEase(u,.044,.617));
  a.y+=pull*7*sin(u*14);a.yaw+=pull*.22*sin(u*14);
  b.y-=pull*9*sin(u*17);b.angle+=pull*.121*sin(u*17)
 }
 C.save();C.lineCap=C.lineJoin='round';
 pairRim(frame,false,n.wet);
 pairFlank(b);
 if(big)pairRim(frame,true,n.wet);
 pairFlank(a);
 if(big){C.globalAlpha=entering;sideRail(frame)}
 else pairRim(frame,true,n.wet);
 C.restore();
 // Keep the old thumb on the braid until the opposite thumb closes.
 const oldGrip=gripPose.last?.f===duel?gripPose.last:null;
 const start=n.grip||{x:1126,y:439,s:.43,a:.09,o:.19};
 const transferLeft=oldGrip?.holder===-1;
 const contact=transferLeft?gripEase(age,.007,.229):0;
 const receive=transferLeft?gripEase(age,.207,.279):1;
 const right=gripBetween(start,{x:754,y:377+boat.bob,s:.449,a:.01,o:.015},contact);
 const retract=gripEase(exiting,.12,1);
 const arm=gripBetween(right,{x:1170+(big?52:0)+148*retract,
  y:370+(big?-28:20)+boat.bob+7*sin(t*2)+638*retract,
  s:.37,a:.062+.017*cos(t*1.98)+.16*retract,o:.016+.71*gripEase(exiting,.04,.43)},
  transferLeft?gripEase(age,.264,.68):entering);
 arm.load=stress;
 gripFrameArm(arm,1);
 const end=gripDigits(arm,1);
 let first=end,frontLeft=null;
 if(age<.63&&oldGrip?.[-1]){
  const loose=gripEase(age,transferLeft?.277:0,.625);
  const hold=gripBetween(oldGrip[-1],{x:696,y:355+boat.bob,s:.454,a:.042,o:.015},contact);
  const left=gripBetween(hold,{x:109,y:1010,s:.38,a:-.16,o:.87},loose);
  left.load=(1-receive)*stress;
  gripFrameArm(left,-1);
  const lead=gripDigits(left,-1);
  const sag=43-38*contact+45*loose;
  const slack=transferLeft?end:lead;
  const side=transferLeft?-1:1;
  C.save();C.globalAlpha=.66*(1-gripEase(age,0,.21))*(1-oldGrip.coupling);
  C.beginPath();C.moveTo(slack.x,slack.y);
  C.bezierCurveTo(slack.x+45*side,slack.y+61,slack.x+35*side,695,720-side*367,827);
  C.lineWidth=1.61;C.strokeStyle=site===3?'#b7d5de':'#efd09d';C.stroke();
  C.restore();
  hand(left.x,left.y,-1,left.s,left.a,left.o,lead);
  C.save();C.globalAlpha=(1-loose)*.66*abs(1-2*receive);
  C.beginPath();C.moveTo(lead.x,lead.y);
  C.quadraticCurveTo((lead.x+end.x)*.5,(lead.y+end.y)*.5+sag,end.x,end.y);
  C.lineWidth=1.47;C.strokeStyle=site===3?'#bed9e3':'#f8dea7';C.stroke();C.restore();
  if(receive<1)first={x:mix(lead.x,end.x,receive),y:mix(lead.y,end.y,receive)+2*sag*receive*(1-receive)};
  frontLeft=()=>hand(left.x,left.y,-1,left.s,left.a,left.o,lead,true)
 }
 if(exiting<1){
  hand(arm.x,arm.y,1,arm.s,arm.a,arm.o,end);
  // The released leader falls slack. The wrist actually leaves the frame.
  const slack=gripEase(exiting,.095,.44);
  C.save();C.globalAlpha=1-slack;
  const d=gripEase(age,0,.32),p=oldGrip?.flank?.pair?.branch;
  const x=mix(first.x,(a.lip.x+b.lip.x)*.5,.78),y=min(first.y+14,min(a.lip.y,b.lip.y)-36);
  const fork=p?{x:mix(p.x,x,d),y:mix(p.y,y,d)}:{x,y};
  gripMonofilament(first,fork,6+54*slack,12*boat.turn,.75);
  gripMonofilament(fork,a.lip,11+50*slack,5*boat.turn,.72);
  gripMonofilament(fork,b.lip,14+53*slack,-4*boat.turn,.61);
  C.restore();
  hand(arm.x,arm.y,1,arm.s,arm.a,arm.o,end,true)
 }
 if(frontLeft)frontLeft();
 if(!lift)guideBinding(n,frame,present);
 rect(0,565,W,245,grad(0,565,0,H,'#071f2700','#031c29b8','#031922ed'));
 const motion=big?'松线':'抬网';
 const mouse=lastControl==='mouse',tap=lastControl==='touch'||!lastControl&&touchHints();
 const release=pinAllowed()?(lastControl==='keys'?'按空格':'轻点'):started?'松手':mouse?'点左键':tap?'轻点':'按空格';
 // The sweep is a live estimate. Only pickUp commits the award at release.
 const preview=aim?'此刻'+release+'可得  +'+(n.attempt?30:n.band===2?90:60):'';
 if(lesson&&!lift&&!miss){
  const late=n.learning&&!aim&&n.coast>0;
  const text=pinAllowed()?(late?'鱼已接住':aim?release+'，'+motion+'！':big?'等鱼靠舷':'等鱼入网'):late?'鱼已接住':aim?release+'，'+motion+'！':started?(big?'按住，等它靠舷':'按住，等它入网'):(big?'等鱼靠舷':'等鱼入网');
  const detail=pinAllowed()?(late?'下次看准时机能加分':aim?preview+(duel.pilotCatch&&duel.struck&&n.band===2?'   ·   一气呵成':''):duel.pilotCatch&&duel.struck?'瞄准正中，争取一气呵成':'看见「'+motion+'」再'+release):late?(started?'下次早一点松手，就能加分':'下次见提示就'+release+'，能加分'):aim?(n.learning?preview+'    ·    海豚连钓 '+((lesson.ride||0)+1)+' / 3':preview):started?'看见「松手」就放开，能加分':flash>0?notice:'看准时机能加分，稍等也能接住';
  shade(720,675,472,100,.46);tx(text,720,656,43,aim?jade:ivory,brush);tx(detail,720,732,25,aim?gold:ivory);
  return
 }
 const status=lift?(finishText()||(big?'鱼已靠舷':'鱼已入网')):miss?n.stage==='dive'?'它挣开了':(big?'它转身了，再等一回':'擦着网沿游走了，再来一次'):
  aim?release+'，'+motion+'！':
  n.delta>0&&n.timer>.93?'别追，等它回身':big?'等鱼头靠近船舷':'等鱼身游到网心';
 shade(720,675,472,100,.41);
 tx(status,720,656,41,miss?coral:signal,brush);
 if(!lift&&!miss){
  const detail=big?'看鱼头，靠舷时'+release+'松线':
   started?(mouse||tap?'左右拖动网口，松手抬网':'方向键移网，松开空格抬网'):
   mouse||tap?release+'抬网    ·    也能左右拖网，松手抬起':'空格抬网    ·    ←  →  移动网口';
  tx(n.attempt?'最后一次，失手会跑鱼    ·    '+motion+'成功加 30 分':aim?preview+'    ·    正中可得天成印':detail,720,732,24,ivory)
 }
}
