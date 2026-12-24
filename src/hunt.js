// A moving bait ball. The boat can only catch it by drifting into casting
// range. Frame-independent navigation, in metres, updated by the hull clock.
let hunt=null, huntRun=0;
const trails=[[2,5,8],[2,5,8],[1,4,7],[2,3,6]], glideTime=2.12;
function trackCount(id){
 const n=historyBook[id]?.track;return Number.isSafeInteger(n)&&n>0?n:0
}
function trailProgress(){
 return trails[site].filter(n=>trackCount(port().fish[n])).length
}
function beginHunt(){
 reset();go('sail');
 Object.assign(boat,{x:0,z:0,turn:0,speed:0,coast:0,desired:0,live:true,spot:null,ports:[]});
 const route=trails[site],fish=port().fish;
 const slot=route.reduce((a,b)=>trackCount(fish[b])<trackCount(fish[a])?b:a);
 hunt={id:fish[slot],layer:Math.floor(slot/3),bait:slot%3,attempt:0,run:huntRun++,slot};
 nextShoal(hunt,boat);wash(.21)
}
function nextShoal(h,b){
 const dir=(h.run+site+h.attempt++)%2?-1:1;
 const pace=.88+.105*h.layer+.06*sin(h.attempt+site);
 Object.assign(h,{dir,elapsed:0,failure:'',wait:0,slide:0,lead:4.65,pace,
  origin:b.x-dir*2.55,front:b.z+30+h.layer*2.1,phase:(h.run+h.attempt)*1.37,
  x:b.x-dir*2.55,z:b.z+30+h.layer*2.1,signal:false});
 b.desired=0
}
function shoalX(h,u){
 return h.origin+h.dir*(u*h.pace+.57*sin(h.phase+u*.71))+.16*u*port().flow
}
// With a linear speed decay the remaining distance is v*t/2. Water
// continues to carry the hull. A visual lead cue never steers the rudder.
function approach(h,b){
 const span=h.slide?glideTime-h.slide:glideTime;
 const distance=b.speed*span*.5;
 const drift=port().flow*.42;
 const coast=b.turn*b.speed*.175;
 const dz=h.z+.34*span-b.z-distance-h.lead;
 const run=h.slide?0:max(0,dz/3.69);
 const dx=shoalX(h,h.elapsed+span+run)-b.x-drift*(span+run)-coast;
 h.guide=dx;h.remaining=dz;h.error=Math.hypot(dx,dz)
}
function killEngine(){
 const h=hunt;
 if(!h||age<.5||h.slide||h.wait||play!=='sail')return;
 h.slide=step;h.start=boat.speed;boat.desired=0;
 wash(.092);pluck(196,.043,.45,91)
}
function steerHunt(b,w,dt){
 const h=hunt;
 h.elapsed+=dt;
 h.x=shoalX(h,h.elapsed);h.z=h.front+.34*h.elapsed;
 if(h.wait){
  h.wait=max(0,h.wait-dt);
  if(!h.wait){nextShoal(h,b);wash(.1)}
 }
 if(h.slide)h.slide=min(glideTime,h.slide+dt);
 b.turn=apr(b.turn,h.slide||h.wait?0:b.desired,5,dt);
 b.speed=h.slide?h.start*(1-h.slide/glideTime):apr(b.speed,h.wait?.8:4.05-.53*abs(b.turn),2.38,dt);
 b.x+=(b.speed*.96*b.turn+port().flow*.42)*dt;
 b.z+=dt*b.speed;
 w.yaw=apr(w.yaw,b.turn,8.5,dt);
 trimHull(b,w,dt);bowHistory(b,w);
 approach(h,b);
 if(h.wait)return;
 const window=!h.slide&&h.error<1.75;
 if(window&&!h.signal)pluck(659,.068,.45,880);
 h.signal=window;
 if(h.slide===glideTime||(!h.slide&&b.z>h.z-1.9)){
  const gap=Math.hypot(h.x-b.x,h.z-b.z-h.lead);
  if(h.slide&&gap<=3.85){
   const score=gap<=1.75?360:210;
   hunt=null;weight=h.layer===2?2:1;
   moor({hunted:true,score,gap,id:h.id,x:h.x,z:h.z,layer:h.layer,bait:h.bait});
   pluck(523,.093,.66,784);return
  }
  h.failure=!h.slide?'船冲散了饵群':h.z-b.z-h.lead>3?'收油太早了':h.z-b.z-h.lead< -2?'收油晚了':'还差一点，往'+(h.x<b.x?'左':'右')+'多带一把';
  h.slide=0;h.wait=2.04;b.desired=0;wash(.21)
 }
}
function huntHUD(){
 const h=hunt;
 const delta=h.guide||0, near=abs(delta)<1.05;
 const left=delta<0,readyNow=h.error<=3.85,exact=h.error<=1.75;
 const light=exact?jade:readyNow?gold:ivory;
 const title=h.failure||(h.slide?'随浪滑行':exact?'现在收油':readyNow&&h.remaining<0?'收油！':near?'松舵，等船靠近':(left?'向左':'向右')+'抢到'+(site===3?'银光':'燕鸥')+'前面');
 rect(0,562,W,248,grad(0,562,0,810,'#041e2900','#011621e8'));
 shade(720,142,469,116,.71);
 tx(title,720,117,36,h.wait?coral:light,brush);
 tx(h.wait?'留意另一群的动向':catalog[h.id][0]+'   ·   '+layers[h.layer]+'    /    追获 '+trailProgress()+' / 3',720,172,23,gold);
 for(let s of [-1,1]){
  const x=720+s*510;
  tx(s<0?'‹  左 舵':'右 舵  ›',x,679,37,s===boat.desired?gold:ivory,brush);
  tx(h.slide||h.wait?'':touchHints()?(s<0?'按住左侧':'按住右侧'):s<0?'按住左侧   A':'按住右侧   D',x,740,23)
 }
 if(h.wait)return;
 if(h.slide){
  tx((boat.speed*1.944).toFixed(1)+' 节',720,677,38,ivory,brush);
  tx('等船停稳',720,747,24,gold);return
 }
 const guide=cl(delta/10,-1,1)*164;
 line(555,603,885,603,'#ffe8b380',1.8);
 for(let i of [-1,1])line(720+i*18,595,720+i*18,611,gold,2);
 C.save();C.translate(720+guide,603);C.rotate(.7854);rect(-7,-7,14,14,near?jade:ivory);C.restore();
 if(age>.5)action(exact?'收 油 入 位':'收 油 滑 行',720,681,267,killEngine,readyNow);
 tx(readyNow?(touchHints()?'现在点收油':'现在按空格')+(exact?'   ·   正好到位':'   ·   已进钓程'):h.remaining>0?'再开 '+h.remaining.toFixed(1)+' 米，等红印亮起':near?'趁现在':'先对准鱼群',720,758,24,light)
}

// Long tapering primary feathers, forked tail, dark cap. The two wings
// beat out of phase in a bank and pull in as the bill leads the dive.
function ternAt(x,y,heading,roll,beat,pitch,size,dive){
 const underside=['#8cabad','#8396a0','#ce9372'][site],edge=['#294455','#314455','#482f38'][site];
 const sun=['#fffae5','#f5f8f4','#ffdb9f'][site];
 C.save();C.translate(x,y);C.scale(heading<0?-size:size,size);C.rotate(pitch);
 const span=.56+.44*abs(heading);
 const wing=(far)=>{
  C.save();
  const up=cl(beat+(far?-roll:roll)+(far?-.16:.13),-1,1);
  C.translate(far?1:-3,far?-3:0);
  C.transform(far?.68:1,.12*roll,-.13+(far?.22:-.36)+.23*up-.42*dive,(far?-.21:.19)*roll+up*.75-.13,0,0);
  const tone=grad(0,0,-25,54,far?underside:sun,far?edge:underside);
  path('M-7 3 Q-17 15 -12 31 Q-23 44 -43 55 Q-16 52 1 33 Q9 12 4 -2 Z',tone,edge,.8);
  path('M-43 55 Q-26 49 -12 31 L-16 40 L-7 33 Q-20 49 -43 55',edge);
  path('M-37 53 Q-13 45 -3 31 Q4 14 3 3',null,sun,1.1);
  path('M-7 8 Q-8 16 -7 27 L-1 25 Q2 16 0 6Z',far?'#cce5e329':'#fffade66');
  C.restore()
 };
 wing(true);
 C.save();C.scale(span,1);
 path('M-17 2L-42 -5L-25 3L-41 12L-14 6 Q-2 11 12 3L25 0 Q19 -12 9 -6Q-2 -4 -17 2Z',grad(0,-6,0,10,sun,sun,underside),edge,.83);
 path('M8 -4 Q19 -13 25 -1L21 0 Q17 -3 12 -2Z',edge);
 path('M23 -2 L39 2L23 1Z','#b45934',edge,.48);
 oval(19,-2.6,1.16,1.05,'#1b2433');C.restore();wing(false);C.restore()
}
function paintHunt(){
 const h=hunt,b=boat,d=h.z-b.z;
 if(d<.5||h.wait)return;
 const sx=720+(h.x-b.x)*990/(d+3.5)-b.turn*35;
 const sy=(site===0?343:382)+996/(d+4.1);
 const scale=cl(15.1/(d+3),.48,1.67);
 const tide=h.elapsed,dir=h.dir,night=site===3;
 const silver=['#fff9da','#e4ffff','#ffdeaa','#badfea'][site];
 C.save();C.translate(sx,sy);
 // The forage patch and its contact rings have a common world anchor.
 feedingWater({...h,layer:1},scale,0);
 C.scale(scale,scale);
 for(let j=0;j<(night?5:3);j++){
  const u=(tide*.47+j*.376)%1;
  const x=dir*(u*214-126+j*31),y=11*sin(j*5)+6*cos(j+3*tide);
  const a=sin(u*pi);
  C.save();C.translate(x,y);C.scale(dir,1);C.globalAlpha=(night?.84:.65)*a;
  if(night){
   const v=C.createRadialGradient(0,0,1,0,0,98);v.addColorStop(0,'#70fffcce');v.addColorStop(.36,'#43d7dd88');v.addColorStop(1,'#228dc200');
   C.save();C.scale(1,.21);rect(-98,-98,196,196,v);C.restore()
  }
  path('M-102 10 Q-5 6 18 -2 Q-6 3 -39 1 Q-25 4 -18 4 Q-49 8 -102 10',silver);
  path('M-57 -4 Q-19 -9 21 -2 Q-11 -12 -57 -4',silver);
  path('M-30 -6 Q-15 -18 5 -2 Q-7 -5 -30 -6','#082e39b8',silver,1);C.restore()
 }
 if(!night)for(let j=0;j<4;j++){
  const u=(tide*(.166+.008*j)+.21*j+.24)%1;
  const dive=pow(max(0,cos(ta*u)),6);
  const x=dir*(j*58-39+185*sin(ta*u));
  const y=-(1-dive)*(170+j*36+15*cos(ta*u*2)) -8;
  feedingRing(dir*(j*58-39),-2,5*u,dir,1.59,silver);
  const k=ta*u,bank=.64*sin(k),beat=sin(tide*(7+j*.43)+j*2.7);
  ternAt(x,y,dir*cos(k),bank,mix(beat,.52,dive),-.085-1.16*sin(k)*pow(max(0,cos(k)),2),.57+.31*cos(k)+.11*(j%2),dive)
 }
 C.restore();
 if(!night){
  const u=(tide/8.5+.043)%1;
  if(u<.62){
   const f=u/.62,ang=f*pi;
   const x=720+dir*(f*1900-950);
   const y=288+69*sin(ang*1.46)-.09*(sx-720)*dir;
   ternAt(x,y,dir,.36*cos(ang),-.30+.79*sin(6*tide),.078*cos(ang*2),.65+.84*sin(ang),0)
  }
 }
}
