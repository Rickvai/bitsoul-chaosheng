// A moving waterline is used only while the lens goes through the surface.
// Its broad contour uses the same metre-scale field as the hull and hook.
function splitWater(visitor,f){
 const q=cl(f);
 if(q>=1){underwater(visitor,true);return}
 const base=H+79-(H+158)*q*q*(3-2*q),time=tideTime();
 if(base>H+56)return;
 if(base< -56){underwater(visitor,true);return}
 const rim=new Path2D();
 for(let x=-16;x<=W+16;x+=8){
  const u=(x-720)/720;
  const z=boat.z+1.2+.17*cos(3.15*u);
  const wave=elevation(boat.x+u*1.64,z,time);
  const y=base-155*wave+u*105*boat.roll+2.4*sin(x*.041-time*5.7)+1.05*cos(x*.108+time*5.19);
  if(x===-16)rim.moveTo(x,y);else rim.lineTo(x,y)
 }
 const mask=new Path2D(rim);
 mask.lineTo(W+16,H+70);mask.lineTo(-16,H+70);mask.closePath();
 C.save();C.clip(mask);
 underwater(visitor,true);
 C.lineWidth=27;C.strokeStyle='#00273924';C.stroke(rim);
 C.lineWidth=12;C.strokeStyle='#16384054';C.stroke(rim);
 C.restore();
 const white=['#fff6d2','#e4fbff','#ffe4b4','#e1eaff'][site];
 const edge=grad(0,0,W,0,white+'a7','#c0edeebd',white,'#c4eeed68',white+'cf');
 C.save();C.lineWidth=2.7;C.strokeStyle=edge;C.stroke(rim);
 C.translate(0,2.1);C.strokeStyle='#12384682';C.lineWidth=1.35;C.stroke(rim);C.restore()
}
// Body axes point along the keel. The head pivots about the nape, so both
// mandibles and the baitfish can share one measured tip through a pitch-up.
function ternBeak(pitch,nod){
 const neck=pitch+nod;
 return [12*cos(pitch)+3*sin(pitch)+35*cos(neck)+sin(neck),
         12*sin(pitch)-3*cos(pitch)+35*sin(neck)-cos(neck)]
}
// A high wrist initiates the braking flare. Flight feathers trail the wrist
// during the change of stroke. The inner and outer wing share a C1 curve.
function ternWing(side,phase,bank,flare,ink,mirror,detail){
 const [light,pearl,smoke,slate,cap]=ink;
 const near=side>0,lag=sin(phase-.69),beat=sin(phase);
 const shoulder=mix(.19-.84*beat,1.08,flare)-side*bank;
 const hand=mix(.27-.99*lag,1.29,flare)-side*.78*bank;
 const flex=(.51-.49*cos(phase))*(1-flare);
 const spread=C.canvas===V?1:.835;
 const arm=(near?38:36)*spread,reach=(near?44:41)*spread;
 const sweep=side*(.52+.19*flare);
 const wx=6-sweep*arm*cos(shoulder)-4*flex;
 const wy=-arm*sin(shoulder)+side*2;
 const tx=wx-23-12*flex-10*flare-sweep*reach*cos(hand);
 const ty=wy-reach*sin(hand);
 const fold=cl((abs(wy)+abs(ty-wy))/35);
 const w=8+fold*15,turn=side*(1-fold)*10;
 const root=near?-2:-4;
 const span=(q,l=0)=>{
  const a=q<=.49;
  const u=a?q/.49:(q-.49)/.51,v=1-u;
  const x=a?7*v*v*v+3*v*v*u*(7+(wx-7)*.32)+3*v*u*u*(wx-(tx-7)*.093)+u*u*u*wx:
    wx*v*v*v+3*v*v*u*(wx+(tx-7)*.097)+3*v*u*u*(tx-.56*(tx-wx))+u*u*u*tx;
  const y=a?root*v*v*v+3*v*v*u*(root+.27*(wy-root))+3*v*u*u*(wy-(ty-root)*.15)+u*u*u*wy:
    wy*v*v*v+3*v*v*u*(wy+(ty-root)*.156)+3*v*u*u*(ty-.32*(ty-wy))+u*u*u*ty;
  const chord=a?.91+.14*sin(pi*u*.75):1.009*(1-u*u)*(1-.15*u);
  return [x-w*chord*l,y+chord*(turn+1.2+u*(a?.7:-.8))*l]
 };
 const contour=(a,b)=>{
  const p=new Path2D();
  p.moveTo(...span(0,a));
  const n=detail?28:14;
  for(let i=1;i<=n;i++)p.lineTo(...span(i/n,a));
  for(let i=n-1;i>=0;i--)p.lineTo(...span(i/n,b));
  p.closePath();return p
 };
 const panel=contour(0,1);
 const underside=!near;
 path(panel,mirror?smoke:grad(4,root,tx,ty,near?smoke:slate,underside?pearl:light,
      underside?smoke:pearl,slate,cap),cap+'ba',.46);
 if(mirror)return;
 C.save();C.clip(panel);
 // Downstream vanes overlap in order, with a narrow pale trailing edge.
 if(detail){
  for(let i=0;i<8;i++){
   const k=i/8,end=.989-.278*k-.163*k*k;
   const a=span(.526-.117*k,.09+.51*k),b=span(end,.93);
   const vane=new Path2D();
   vane.moveTo(...a);
   vane.quadraticCurveTo(...span(.78-.194*k,.093+.96*k),...b);
   vane.quadraticCurveTo(...span(.75-.166*k,.55+.76*k),...span(.45,.21+.49*k));
   path(vane,i%2?cap+'2c':slate+'5e',light+'9f',.36)
  }
  for(let j=0;j<7;j++){
   const q=.49-j*.059;
   const vane=new Path2D();vane.moveTo(...span(q,.32));
   vane.quadraticCurveTo(...span(q+.002,.83),...span(q-.045,.994));
   vane.quadraticCurveTo(...span(q-.058,.78),...span(q-.064,.47));
   path(vane,j%3?light+'29':smoke+'47',slate+'57',.35)
  }
 }
 const mantle=new Path2D();mantle.moveTo(...span(0,-.12));
 for(let i=1;i<=13;i++)mantle.lineTo(...span(i/18,-.18));
 mantle.quadraticCurveTo(...span(.61,.35),...span(.53,.31));
 for(let i=8;i>0;i--){
  const q=.53*i/8;
  mantle.quadraticCurveTo(...span(q-.049,.58+.27*(1-q*2)),...span(q-.067,.41+.35*(1-q*2)))
 }
 path(mantle,grad(0,root,wx,wy,near?slate:smoke,smoke,underside?pearl:light),light+'75',.53);
 if(detail){
  const arch=new Path2D();
  arch.moveTo(...span(.035,.59));
  arch.bezierCurveTo(...span(.11,.53),...span(.38,.45),...span(.46,.15));
  arch.quadraticCurveTo(...span(.19,.13),...span(.035,.59));
  path(arch,light+'4e')
 }
 path(contour(-.08,.073),light+'b5');
 C.restore()
}
function seaTern(x,y,scale,heading,phase,bank,pitch,tuck=0,mirror=false,coast=site,nod=0){
 const ink=[
  ['#fff8df','#ebe9d9','#afc6c6','#5c8191','#12293b','#dd552d'],
  ['#fffde9','#e5ece6','#b0cdd3','#527588','#152838','#dc482d'],
  ['#fff2ce','#ffdbb0','#c49780','#865a59','#322331','#f9712d'],
  ['#e8f6ff','#ccdfee','#89acca','#4d6986','#12223d','#d97357']
 ][coast];
 const [light,pearl,smoke,slate,cap,red]=ink;
 const detail=!mirror&&scale>.93&&(C.canvas!==V||!!glow);
 C.save();C.translate(x,y);C.scale(scale*heading,scale);C.rotate(pitch);
 C.lineJoin='round';C.lineCap='round';
 ternWing(-1,phase,bank,tuck,ink,mirror,detail);
 // Spread the outer rectrices as the bird brakes. The short central
 // feathers stay attached to the rump when the fork rolls.
 C.save();C.translate(-18,.3);C.rotate(.09*sin(phase-.68)+.25*bank+.17*tuck);
 C.scale(1,.83+.5*tuck+.25*abs(bank));
 path('M8 -4 C-8 -4 -16 -4 -34 -11 Q-28 -5 -20 -1 L-25 1 -21 1.8 Q-30 7 -37 11 C-23 9 -9 5 7 3Z',
      mirror?smoke:grad(-16,-9,-18,8,pearl,slate,smoke,light),cap+'bb',.52);
 if(!mirror){
  path('M3 -2 Q-7 -2 -33 -11 Q-17 -3 -12 -2 L-21 -3 Q-15 0 -5 2Z',light+'b5');
  path('M-33 9 Q-11 4 2 2 Q-8 6 -33 9',light)
 }
 C.restore();
 if(!mirror&&tuck>.02){
  C.save();C.translate(-8,7);C.rotate(-.75*tuck+.13*bank);
  path('M1 -1 Q-5 3 -12 1 L-17 3 -13 1 -18 0 -12 -.2 -3 -2Z',red,cap+'ad',.45);
  C.restore()
 }
 path('M-29 0 Q-22 -2 -17 -5 C-7 -10 6 -7 13 -8 Q20 -9 23 -5 C26 2 15 11 4 11 Q-7 10 -18 4Z',
    mirror?pearl:grad(1,-9,0,12,slate,smoke,pearl,light,smoke),cap+'cc',.59);
 if(!mirror){
  path('M-23 -.4 Q-5 -8 11 -2 C2 5 -18 3 -23 -.4',grad(-12,-5,-11,4,slate,pearl));
  path('M-13 3 Q-4 8 15 3 Q6 12 -5 7 Z',light+'ca');
  path('M-19 0 C-14 -1 -11 -2 -5 -1 Q-16 1 -19 0 M-11 1 Q-4 .4 2 2 L-9 2Z',light+'a1')
 }
 C.save();C.translate(12,-3);C.rotate(nod);
 path('M-9 -2 Q-3 -4 1 -7 C8 -12 16 -9 18 -2 Q19 2 15 4 C10 5 4 11 -3 9 Q1 4 -9 -2',
   mirror?light:grad(5,-8,7,9,slate,pearl,light,pearl));
 path('M-3 -4 C4 -11 13 -13 18 -3.5 L18 -1 C12 -4 8 .2 4 -1.6 Q3 -2 -3 -1 L0 -3Z',
   mirror?cap:grad(8,-9,9,0,slate,cap,cap),cap,.55);
 path('M16 -3.4 Q22 -3 35 -1 Q23 .7 16 .4 L14 -1Z',red,cap,.45);
 path('M16 -.9 L35 -1 L30 -1.8 L33 -1.1 L29 -.26Z',cap);
 if(!mirror){
  path('M-1 8 Q7 7 15 3.9 Q13 5 6 7.5 C3 8.3 1 8.9 -1 8Z',slate+'88');
  path('M17 -2.8 Q20 -3 29 -1.5 L18 -1.8 Z','#ffca76');
  path('M-.5 4 Q7 0 16 1 Q10 5 5 5 L7 4 L0 7Z',light+'cb');
  oval(10.7,-3.45,2.17,2.02,light+'ac');
  oval(10.66,-3.75,1.94,1.98,'#0b1823');
  oval(11.19,-4.43,.47,.48,light)
 }
 C.restore();
 ternWing(1,phase,bank,tuck,ink,mirror,detail);
 C.restore()
}
function ternDip(x,y,u,dir){
 if(u<0||u>1.36)return;
 const glint=['#ffebc4','#e9fbff','#ffd48a','#b3dfff'][site];
 C.save();C.translate(x+u*20*port().flow,y);C.scale(dir,1);
 const r=4+167*u/(1+.76*u),a=cl(1-u/1.32);
 if(a<=0){C.restore();return}
 C.globalAlpha*=a;
 oval(6*u,0,r*1.09,.135*r,'#16374780',2.2*a);
 for(let j=0;j<3;j++){
  if(u<j*.076)continue;
  const rad=r*(1-j*.18),off=.7*j+.75*u;
  C.beginPath();C.ellipse(5*u,j-2,rad,rad*.143,0,off,2.93+off);
  C.moveTo(5*u+rad*cos(3.13+off),j-2+rad*.143*sin(3.13+off));
  C.ellipse(5*u,j-2,rad,rad*.143,0,3.13+off,5.85+off);
  C.strokeStyle=glint;C.lineWidth=(1.86-.42*j)*a;C.stroke()
 }
 for(let s of [-1,1])for(let j=0;j<3;j++){
  const life=.32+j*.076+.038*s;
  if(u>life)continue;
  const dx=s*(2+u*(63+63*j)),dy=-574*u*(life-u);
  C.globalAlpha=.78*cl(1-u/life);
  C.beginPath();C.moveTo(dx,dy);
  C.quadraticCurveTo(.81*dx,dy+3,.57*dx,dy+6+7*cos(u*6));
  C.strokeStyle=glint;C.lineWidth=1.89-.27*j;C.stroke()
 }
 C.restore()
}
function ternFlight(u,straight,coast){
 const d=ports[coast].flow<0?-1:1,v=u-1.22;
 const wave=u*10.2+.48*sin(4*u);
 if(straight)return {x:720+d*((555+38*v)*v-18),y:189+48*sin(3.7*u-.65)+4*sin(wave),
  size:.8+.25*exp(-v*v*3),d,wave,bank:.36*sin(u*3.2),pitch:.094*sin(u*4.1),brake:0,nod:.08*cos(3*u)};
 const focus=exp(-v*v*(v<0?10.55:22.1));
 const brake=exp(-((v+.134)**4)*112);
 const dive=exp(-((v+.17)**2)*11.3),rise=exp(-((v-.263)**2)*21);
 const pitch=.1+.804*dive-.67*rise-.32*focus;
 const nod=.086+.258*dive+.173*focus+.23*rise;
 const bank=.39*sin(u*3.1-.77)-.075;
 const touch=[528,531,523,537][coast];
 const size=.85+.72*exp(-v*v*6)+.14*cl(v);
 const tip=ternBeak(pitch,nod);
 const delta=v*(78+(v<0?914:587)*v*v/(.323+v*v));
 // The trajectory is anchored to the tip, including the neck motion.
 // There is exactly one instant of contact and no negative clearance.
 const x=720+d*(delta-7-27*focus);
 const sky=99+14*sin(2.3*u)+84*(1-exp(-9*max(0,v-.36)**2));
 const y=touch-(1-focus)*(touch-sky)-size*tip[1]*focus;
 // After the power stroke, coast on outstretched wings for a beat.
 const glide=q=>.5*(q+sqrt(q*q+.0025));
 const stroke=14.51*(v-.94*(glide(v-.197)-glide(v-.614)))-.65;
 return {x,y,size,d,wave:stroke,bank,pitch,brake,nod,touch}
}
function ternPass(u,straight=false){
 if(u<0||u>3.74)return;
 const f=ternFlight(u,straight,site);
 const {x,y,size,d,wave,bank,pitch,brake,nod,touch}=f;
 if(x< -185||x>W+185)return;
 const v=u-1.22,tip=ternBeak(pitch,nod);
 C.save();C.globalAlpha*=cl(u/.45)*cl((3.71-u)*3)*.96;
 if(!straight){
  const contact=ternFlight(1.22,false,site);
  const point=ternBeak(contact.pitch,contact.nod);
  const hit=contact.x+d*contact.size*point[0];
  const close=cl(1-(touch-y)/193);
  if(close>0){
   C.save();C.translate(x,touch+.51*(touch-y));C.scale(1,-.51);
   C.globalAlpha*=.44*close;
   const bands=new Path2D();
   for(let j=-7;j<9;j++){
    const h=j*13+3.9*sin(u*6.3+1.6*j);
    bands.rect(-186,h,372,9+1.9*cos(j+u*7))
   }
   C.clip(bands);
   seaTern(0,0,size,d,wave,bank,pitch,brake,true,site,nod);
   C.restore()
  }
  ternDip(hit,touch,v,d)
 }
 seaTern(x,y,size,d,wave,bank,pitch,brake,false,site,nod);
 if(!straight&&v>0){
  C.save();C.translate(x,y);C.scale(d*size,size);
  C.translate(...tip);C.rotate(.98+.33*cos(v*11)-.96*exp(-v*12));
  C.globalAlpha*=cl(v*21);
  path('M-6 0 Q-4 -5 10 -.8 L16 -4 14 0 16 3.3 10 .8 Q-4 4 -6 0',
      grad(0,-3,0,2.5,'#275273','#a6d4c9','#fff5cd','#7496a6'),'#24405b',.46);
  oval(-3.51,-.43,.78,.78,'#172d41');C.restore()
 }
 C.restore()
}
function ternCrossing(){
 if(play==='sail'&&riding(lesson)){
  const group=lesson.ternGroup;
  if(lesson.escortBird)ternPass(age+.17,true);
  if(group)for(let j=0;j<3;j++){
   const u=age*.32-.117*j,d=port().flow<0?-1:1;
   seaTern(720+d*(u*1130-483-j*110),183+36*j+27*cos(4*u+j*3.1),
    .83+.1*j,d,age*(9.8+j)+3*j,.42*cos(4*u+j),.12*cos(12*u+j))
  }
 }else if(play==='fight'&&duel?.struck){
  ternPass(duel.time)
 }
}
function ternRest(count){
 const phase=age*1.4;
 if(count>=3){
  for(let i=0;i<2;i++)seaTern(163+100*i+9*sin(phase+i),152+13*i+4*cos(phase),
    .67,i?1:-1,7.8*age+3*i,.45*cos(phase+i),-.05+.13*sin(phase+i))
 }
 seaTern(203+23*sin(.75*phase),172+7*sin(phase-.46),1.33,1,
  8.4*age+.65*sin(phase),.28*cos(phase),-.03+.22*sin(phase*.74))
}
// A glint travelling up the actual hooked leader, not a floating meter.
function tightening(q,topX,X,Y){
 const u=cl(q,0,1);
 if(!u||u===1)return;
 const rx=mix(X,topX,u),ry=mix(Y,-15,u);
 C.save();
 const g=C.createLinearGradient(rx,ry+44,rx,ry-172);
 g.addColorStop(0,'#ffedb000');g.addColorStop(.1,'#fff5ceeb');g.addColorStop(.27,'#ffdd9640');g.addColorStop(.41,'#ffdd9600');
 C.strokeStyle=g;C.lineWidth=3.1;C.stroke();
 C.restore()
}
