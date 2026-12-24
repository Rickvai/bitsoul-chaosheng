// The lift hands over its last pose at age zero. Time since the lift
// drives the entire stroke so pausing cannot throw net and body out of sync.
function catchStroke(seconds,kg,id,large){
 const style=catalog[id][2],load=cl(sqrt(kg)*.22);
 const flat=id===8||id===70,slender=style===7||id===9;
 const power=flat?.57:style===5?.78:slender?1.08:1;
 const period=.87+.39*load+.037*(id%5)+(flat?.16:0);
 const q=seconds/period;
 // Contract behind the gills, reverse into the tail, then relax.
 // The first effort is a doublet. Later flicks are short and spaced out.
 const interval=3.4+(id%7)*.116;
 const loop=Math.floor(q/interval),u=q-loop*interval;
 const gain=loop===0?1:.45+.09*sin(loop*2.14+id);
 const lobe=(s,start,peak,end)=>gripEase(s,start,peak)*(1-gripEase(s,peak,end));
 const flex=s=>gain*(lobe(s,.03,.176,.287)-.86*lobe(s,.191,.342,.49)
    +.38*lobe(s,.37,.49,.68)-.53*lobe(s,.745,.88,.982)
    +.35*lobe(s,.89,1.03,1.21)+.24*lobe(s,2.03,2.14,2.28)-.14*lobe(s,2.16,2.29,2.42));
 const bend=power*flex(u),tail=power*flex(u-(slender?.099:.063));
 const spring=power*flex(u-.127);
 const drive=cl(.82*abs(bend)+.53*abs(tail));
 const elapsed=gripEase(q,0,.23);
 // Carry completed phase across the quiet end of each cycle.
 const strokes=loop*1.75+gripEase(u,.035,.58)+.51*gripEase(u,.75,1.23)+.24*gripEase(u,2.02,2.43);
 const phase=.97*q+(3.8*period-.97)*.16*(1-exp(-q/.16))+5.28*strokes;
 const breath=.5+.5*sin(5.8*q+id*1.73-.36*drive);
 const splash=large?cl((u-.31)/.84):0;
 return {bend,tail,spring,drive,phase,breath,elapsed,load,splash,gain}
}
// Share geometry between the moving scoop, portrait, and live release.
// Wake left at the actual load point. A lifted bag drains downwards;
// a large, partly immersed fish sends a second crest back from its tail.
function landingRecoil(frame){
 const {large,fishX,span,fit,surface,netX,strength,shine,foam,clock}=frame
 if(clock<0||clock>1.58)return
 const stern=large?fishX-span*fit*.34:netX
 C.save()
 C.lineCap='round'
 for(let j=0;j<2;j++){
  const u=(clock-(j?.32:.03))/(.88+.31*strength)
  if(u<=0||u>=1)continue
  const v=sqrt(u),rx=(large?59:91)+v*(141+81*strength)
  const ry=rx*(large?.136:.107)
  const x=stern-(large?41:0)*v+(j?23:0), y=surface+(large?24:5)+u*16
  const force=sin(pi*v)*(1-u)*(j?.60:1)
  for(const dir of [-1,1]){
   const a=dir===1?.09:pi+.08
   C.beginPath()
   C.ellipse(x,y,rx,ry,-.025,a,a+(large?1.51:2.53))
   C.globalAlpha=force*.6
   C.lineWidth=4.8-2*u;C.strokeStyle=foam;C.stroke()
   C.globalAlpha=force*.97
   C.lineWidth=1.65;C.strokeStyle=shine;C.stroke()
  }
  if(large&&j===0){
   // The first tail beat throws a few coherent jets, each following
   // its own flight time. They disappear on contact with the surface.
   for(let i=0;i<5;i++){
    const q=(clock-.115-i*.013)/(.38+.045*i)
    if(q<=0||q>=1)continue
    const dx=55+22*i, rise=(i%2?54:88)+16*strength-i*5
    const drop=(p)=>[stern-dx*p-i*7,y-4*rise*p*(1-p)+p*7]
    const [xx,yy]=drop(q),[bx,by]=drop(max(0,q-.058))
    C.beginPath();C.moveTo(bx,by);C.lineTo(xx,yy)
    C.lineWidth=3.9-.27*i;C.globalAlpha=.88*sin(pi*q)
    C.strokeStyle=shine;C.stroke()
   }
  }
 }
 C.restore()
}
function landingFrame(u){
  // Only the bamboo and its ties are rigid. Form the bag from the load
  // each frame so a submerged empty dipper and a catch don't hang alike.
  const rig = landing.rig || (landing.rig = (() => {
    const knot = new Path2D();
    const hoop = new Path2D();
    hoop.ellipse(0,0,249,55,0,0,Math.PI*2);
    const front = new Path2D();
    front.ellipse(0,0,249,55,0,0,Math.PI);
    for(let i=1;i<26;i++){
      const a=i*Math.PI/26,X=249*Math.cos(a),Y=55*Math.sin(a);
      knot.moveTo(X-2,Y-4);
      knot.quadraticCurveTo(X+2,Y-3,X+2,Y+5);
    }
    return {hoop,front,knot,h:flankHeight,y:flankOffset};
  })());
  const ease=(a,b)=>gripEase(u,a,b);
  const large=mass>=5 || selected===6 || selected===10;
  const night=site===3;
  const shine=['#ffedba','#e1f7ee',lineTrip?'#fffce0':'#ffd29a','#c6e6f1'][site];
  const foam=['#aee4d8','#a5e4e9',lineTrip?'#b6f2ee':'#ec9c86','#87b8d8'][site];
  const dip=ease(.015,.49),leave=ease(.37,1.07),run=large?ease(.17,.92):ease(.31,.90);
  const strength=cl(sqrt(mass)*.34),floatY=-17*elevation(boat.x,boat.z+2.5,t);
  // A short pulse at the end of the haul travels from the throat of the
  // hoop to the seam, then decays on the same clock as the fish. Holding
  // or pausing the result cannot accumulate integration error.
  const lifting=play==='net'&&landingPass?.stage==='lift';
  const clock=lifting?landingPass.timer-(.78+.23*duel.strength):
    play==='won'?age:play==='release'&&Number.isFinite(landingFrame.at)?t-landingFrame.at:4;
  const load=large?cl(.24*sqrt(mass)):strength;
  const response=(delay,rate,loss)=>{
    const a=max(0,clock-delay);
    return a>1.9?0:sin(a*rate*(1-.22*load))*exp(-a*loss)
  };
  const halt=response(-.233,20,4.75),swing=response(-.154,18,4.12);
  const ripple=response(-.074,17,4.08);
  const sag=(.62+.57*load)*(15*ripple-6*halt)*(1-dip);
  const flex=(.56+.65*load)*(swing-.48*halt)*(1-dip);
  const surge=large?(1-run)*(.74+.42*load)*(18*swing-8*ripple):0;
  const base=large?410+floatY:349+strength*9+floatY+(9*halt+4*swing)*(1-dip);
  const surface=large?base:489+floatY;
  const netX=720-61*dip-232*leave-6*flex,netY=base+140*dip+65*leave;
  const angle=-.058+.009*sin(t*1.7)+.029*strength+.248*dip+.046*flex;
  const netAlpha=1-ease(.41,.78);
  const s=cell(selected),fit=min(1,.53*s[3]/s[4]);
  const span=min((large?747:422+strength*55)/fit,(large?211:155)*1000/rig.h[selected]);
  const h=span*rig.h[selected]*.001;
  // Keep the belly behind the near rail. The fish remains in the cradle
  // until the returning water supports it and the nose can clear the rim.
  const liftOff=ease(.205,.46),bearing=1-liftOff;
  // A knife-thin saury and a curled eel need the rail below the eye.
  const seat=min(53-.205*h+7*strength,18+.152*h)-(selected===23?20:selected===9?16:0);
  // Leave visible water between a long bill and the sail on the horizon.
  const berth=large&&lineTrip&&site===2?655:720;
  const fishX=berth+(large?233*run+surge:244*run-54*dip*bearing-14*flex)+4*sin(t*1.11);
  const fishY=large?base-8+23*dip+145*leave+.66*surge:
    mix(netY+seat+.69*sag,surface-.136*h+leave*111,liftOff);
  const tilt=(large?-.054-.0033*surge:angle-.04-.156*liftOff-.054*flex)+run*.28+.012*sin(t*2.4);
  const frame={rig,large,night,shine,foam,dip,leave,run,base,surface,netX,netY,angle,netAlpha,fit,span,h,fishX,fishY,tilt,strength,bearing,sag,flex,clock,surge};
  if(lineTrip&&play==='won'){
   const stroke=frame.stroke=catchStroke(age,mass,selected,large);
   const {bend,tail,spring,load}=stroke;
   const light=cl(h/92,.45,1);
   frame.fishX+=(large?15:7)*(tail-.67*bend);
   frame.fishY-=light*((large?17:19)*max(0,bend)-5*spring+3.7*abs(tail));
   const recoil=(6+12*load)*response(0,18,4.9)
   frame.fishY+=recoil*(large?.82:1)
   frame.tilt+=(large?.052:.083)*(.77*tail-.52*spring+.42*bend);
   if(!large){
    // The bag takes the impact while the rim and handle stay joined.
    frame.netY+=4*spring+recoil*.66;
    frame.angle+=.022*spring;
    frame.press=(6+6*load)*abs(spring)-4*abs(bend)+recoil*.34;
    frame.sway=11*(spring-.56*tail);
    frame.flex+=.30*spring;
   }
  }
  return frame
}
function netPocket(frame,wet){
  const {strength,bearing,h,angle}=frame;
  const weight=play==='net'&&landingPass?.stage!=='lift'?0:bearing*(1-wet);
  const depth=79+weight*(2+.153*h+24*strength+frame.sag)+(frame.press||0);
  const shift=depth*sin(angle)*.89+weight*(2.3*sin(t*3.71)-18*frame.flex)+(frame.sway||0);
  // Store only the most recent geometry. At rest the mesh need not be
  // tessellated again for motions smaller than a fraction of a pixel.
  const old=frame.rig.pocket;
  if(old&&abs(old.depth-depth)<.17&&abs(old.shift-shift)<.21&&old.weight===weight)return old;
  const pouch=new Path2D(),lower=new Path2D(),seam=new Path2D();
  for(const [p,end] of [[pouch,2*pi],[lower,0]]){
    p.ellipse(0,0,249,55,0,pi,end,!end);
    p.bezierCurveTo(236,depth*.83,165+shift,depth,shift,depth);
    p.bezierCurveTo(shift-165,depth,-236,depth*.83,-249,0);p.closePath()
  }
  // The near and far halves meet at the same shallow U-shaped seam.
  // Space knots by arc angle so the diamonds foreshorten at both ends.
  const front=new Path2D(),back=new Path2D();
  for(let side=-1;side<=1;side+=2){
    const mesh=side===1?front:back;
    for(let i=0;i<=26;i++)for(let twist=-1;twist<=1;twist+=2){
      const a=pi*i/26;
      mesh.moveTo(249*cos(a),side*55*sin(a));
      for(let j=1;j<=6;j++){
        const v=j/6,q=a+twist*v*(side===1?.315:.61);
        const lateral=1-2*cl(q/pi),u=abs(lateral),s=1-u;
        // Sample the same cubic as the binding, including the weight
        // shift. Threads turn inwards and terminate on this seam.
        const foot=shift*s*s*(1+2*u)+lateral*(495*s*s+708*s*u+249*u*u);
        const rise=depth*s*(s*s+3*s*u+2.49*u*u);
        mesh.lineTo(mix(249*cos(q),foot,v),mix(side*55*sin(q),rise,v))
      }
    }
  }
  seam.moveTo(-249,0);
  seam.bezierCurveTo(-236,depth*.83,shift-165,depth,shift,depth);
  seam.bezierCurveTo(165+shift,depth,236,depth*.83,249,0);
  return frame.rig.pocket={pouch,lower,seam,front,back,depth,shift,weight}
}
function bambooFrame(frame,front=false,wet=0){
  const {rig,netAlpha,netX,netY,angle,large,night,shine}=frame;
  if(large||netAlpha<=0)return;
  const pocket=frame.pocket||(frame.pocket=netPocket(frame,wet));
  const {depth,shift,weight}=pocket;
  function onHoop(){
    C.save();C.globalAlpha*=netAlpha*(1-wet*(front?.39:.56))*(1-.58*frame.dip);
    C.translate(netX,netY);C.rotate(angle);
  }

  if(!front){
    onHoop();
    // Pitch the handle towards the near gunwale. Keep the cap offscreen.
    C.save();
    // Lift the shaft clear of the incoming shoal. On a lone portrait,
    // keep it below the left caption. Stay continuous across release.
    const clear=duel?.nearby?.length===2;
    const lower=clear?0:play==='won'?gripEase(age,0,.31):play==='release'?1:0;
    C.translate(-249,0);C.rotate(.108-.422*wet-.276*lower);C.translate(249,0);
    // The ferrule is rigid. The cane bows most midway to the grip.
    const bow=(11+22*frame.strength)*weight+29*frame.flex+(frame.press||0)*.72;
    const cane=new Path2D();
    cane.moveTo(-1010,118);cane.quadraticCurveTo(-635,49-bow,-249,-8);
    cane.lineTo(-240,7);cane.quadraticCurveTo(-632,74-bow,-1010,156);cane.closePath();
    path(cane,grad(-552,40-bow*.42,-548,65-bow*.42,night?'#70918f':'#c8a668',night?'#344b4d':'#71512c','#281e17'),'#132f32',2);
    const grain=(y,w,col)=>{
      C.beginPath();C.moveTo(-1010,118+38*y);C.quadraticCurveTo(-635,49-bow+25*y,-249,-8+16*y);
      C.strokeStyle=col;C.lineWidth=w;C.stroke()
    };
    grain(.12,2.1,night?'#a7c9d8bb':'#ffe8acbf');grain(.38,1.2,'#271e187d');
    grain(.72,1.4,night?'#96bccb6e':'#efbf7159');
    for(const q of [.29,.586]){
      const s=1-q,x=-1010*s*s-1270*s*q-249*q*q,y=118*s*s+2*(49-bow)*s*q-8*q*q;
      const d=38*s*s+50*s*q+16*q*q;
      line(x,y,x+4,y+d,night?'#1c3235':'#3b2a1b',7);
      line(x+.6,y,x+4.6,y+d,night?'#a7bab7':'#ba9054',3);
      line(x,y+2,x+1.2,y+7,shine,2.8)
    }
    C.transform(1,bow/405,0,1,0,249*bow/405);
    path('M-309 2 L-292 -2 L-286 16 L-306 19Z',grad(-305,2,-301,17,shine,night?'#487080':'#906c3b','#2a231e'),'#182e33',1.6);
    line(-301,3,-297,16,shine,1.25);
    for(let i=0;i<9;i++){let a=-289+i*4,b=-.16*(a+250);line(a,b-8,a+5,b+9,i%2?'#342d22':'#c89554',3.7)}
    C.restore();
    C.save();C.clip(pocket.pouch);
    rect(-254,-62,508,depth+66,grad(0,-50,0,depth,'#1e484c36','#092029ae','#041c23c8'));
    path(pocket.back,null,'#041e2394',2.7);
    path(pocket.back,null,night?'#adcdd760':'#dfd6b450',1.05);
    shade(shift+7,depth-18,197,36,.86*weight);
    C.restore();
    path(rig.hoop,null,'#2b221b',8);
    path(rig.hoop,null,night?'#798f90':'#b78249',5.4);
    path(rig.hoop,null,shine,1.15);
    shade(shift+10,54,186,31,.84*weight);
    C.restore();
  }else{
    onHoop();
    C.save();C.clip(pocket.lower);
    rect(-252,0,504,depth+2,grad(0,38,0,depth,'#142929b3','#13363745','#03293562'));
    path(pocket.front,null,'#09272ab4',2.94);
    path(pocket.front,null,grad(0,42,0,depth,night?'#bcebf7be':'#ffdc9dce','#b4ccbec7','#83a7a483'),1.36);
    C.restore();
    path(pocket.seam,null,'#08252aab',3.3);
    path(pocket.seam,null,night?'#84b5c0a1':'#c6bf99b5',1.28);
    path(rig.front,null,'#372d21',10);
    path(rig.front,null,grad(-117,10,115,59,night?'#637f8c':'#b77d3b',night?'#93bbc3':'#da9b4e',night?'#465f75':'#81411d'),7.2);
    C.save();C.translate(0,-1.65);path(rig.front,null,shine,1.45);C.restore();
    path(rig.knot,null,'#423225',4.5);
    path(rig.knot,null,'#d5bb8a',2.2);
    if(lineTrip&&play==='net'&&landingPass.stage==='sweep'&&landingPass.band){
     C.globalAlpha=1;
     path(rig.front,null,'#ffedac',4.7)
    }
    C.restore();
    netWater(frame,pocket,wet);
  }
}
// Water stays on the gravity axis as the hoop rolls. Intersect the seam
// with the surface first, so a taut pocket never rises through dry air
// and a hanging thread always starts on the moving webbing.
function netWater(frame,pocket,wet){
  const {netX,netY,netAlpha,surface,angle,clock,shine,foam}=frame;
  const {depth,shift,weight}=pocket;
  const cs=cos(angle),sn=sin(angle),dark=flankPaint[site][0];
  const level=surface+13*wet+4*cos(t*2.13);
  const immersion=netY+shift*sn+depth*cs-level;
  const cross=gripEase(immersion,-14,16)*(1-gripEase(immersion,93,158));
  const lift=play==='net'&&landingPass.stage==='lift';
  if(cross>.005){
    const pressure=(lift?.9:.46)*(1-gripEase(frame.dip,.35,.97));
    const x=netX+cs*shift-sn*depth;
    const r=cl(79+sqrt(max(0,immersion))*19,56,236);
    C.save();C.globalAlpha*=netAlpha*cross;
    const base=C.globalAlpha;
    // Only the submerged strip takes on the colour of the sea. Leave a
    // broken ridge on each side, open in the middle for the timing ties.
    C.save();C.translate(netX,netY);C.rotate(angle);C.clip(pocket.pouch);
    C.rotate(-angle);C.translate(-netX,-netY);
    C.beginPath();C.moveTo(x-286,level+196);
    for(let i=-16;i<=16;i++){
      const dx=i*18;
      C.lineTo(x+dx,level+3.8*sin(.057*dx-3.84*t)+2.2*cos(.126*dx+2.76*t))
    }
    C.lineTo(x+288,level+196);C.closePath();
    C.fillStyle=grad(x,level-3,x,level+76,foam+'38',dark+'57',dark+'9b');C.fill();C.restore();
    for(let side of [-1,1]){
      const flap=sin(3.82*t+side*1.34);
      const height=3+pressure*(7+4*flap);
      const y=level+side*(2+3*flap);
      C.save();C.translate(x,y);C.scale(side,1);
      C.beginPath();C.moveTo(.28*r,6);C.bezierCurveTo(.73*r,4,.82*r,-height,r+12,0);
      C.quadraticCurveTo(r+34,4,r+71,1);
      C.quadraticCurveTo(r+55,15,.28*r,6);
      C.globalAlpha=base*(.28+.38*pressure);
      C.fillStyle=grad(0,-height,0,10,shine,foam,dark+'20');C.fill();
      C.beginPath();C.moveTo(.51*r,3);
      C.bezierCurveTo(.83*r,2,.79*r,-height,r+15,1);
      C.quadraticCurveTo(.87*r,-height*.44,.51*r,3);C.fillStyle=shine;C.fill();
      C.restore()
    }
    C.restore()
  }
  if(weight<.04||play==='release'||clock>.86)return;
  const life=1-gripEase(clock,.19,.86);
  for(let j=0;j<2;j++){
    const v=j?.146:.266,dir=j?1:-1,s=1-v;
    const X=shift*s*s*(1+2*v)+dir*v*(495*s*s+708*s*v+249*v*v);
    const Y=depth*s*(s*s+3*s*v+2.49*v*v);
    const x=netX+X*cs-Y*sn,y=netY+X*sn+Y*cs;
    const gap=surface+7+2.3*sin(2*t+j)-y;
    if(gap<1)continue;
    const drain=1-gripEase(clock,-.28,.025+.092*j);
    const age=clock+.165+j*.144;
    const lifeSpan=.318+.057*j;
    const phase=(age+lifeSpan*2)%lifeSpan;
    const a=(1-drain)*min(gap,1240*phase*phase);
    const b=min(gap,a+3+min(17,phase*65)+drain*gap);
    const h=1.24+drain*(j?5.8:3.9);
    C.save();C.globalAlpha*=life*weight*gripEase(gap,1,8);
    C.translate(x,y);
    if(a<gap){
      const w=dir*drain*2;
      C.beginPath();C.moveTo(-h,a);C.quadraticCurveTo(-.8,.14*(b-a)+a,w-1.7,b-1.5);
      C.quadraticCurveTo(w,b+2.6,w+1.4,b-1.4);C.quadraticCurveTo(.4,.17*(b-a)+a,h,a);
      C.fillStyle=grad(-h,a,h,b,shine+'e0',foam+'8f',shine+'c5');C.fill()
    }
    const contact=phase-sqrt(gap/1240);
    const travel=cl(contact/.22);
    const r=6+31*travel;
    C.globalAlpha*=max(.49*drain,gripEase(contact,0,.028)*(1-travel))*.86;
    C.beginPath();C.ellipse(0,gap,r,.176*r,.04,.17,pi*1.56);
    C.strokeStyle=j?shine:foam;C.lineWidth=1.75;C.stroke();
    C.restore()
  }
}
// A heavy tail displaces water at the peduncle. Keep the crest low
// when the fish rests beside the hull and carry it into the first kick.
function railWash(frame){
 const {shine,foam,fishX,fishY,h,tilt,surface,fit,span,clock,run}=frame;
 const f=play==='net'?landingPass?.fish:null;
 const width=f?f.width*fit:span*fit;
 const x=(f?f.x:fishX)-width*.326;
 const half=f?f.width*flankHeight[selected]*.0005:h*.5;
 const p=f?f.angle:tilt;
 const beat=f?f.spin:t*3.8+(duel.stillSpin||0)+age*age*8*(play==='release'?1:0);
 const center=f?f.y+f.width*flankOffset[selected]*.001*cos(p):fishY;
 const level=f?center+(1-2*f.wet)*(1.12*half+.41*width*abs(sin(p))+4):surface+.15*half;
 const rise=gripEase(clock,-.81,-.46)*(1-gripEase(clock,.01,.58));
 const impulse=cl(.31+.71*rise+.43*run);
 const contact=(f?gripEase(1-f.wet,.1,.42):1-gripEase((fishY-level)/max(24,h),.15,.55));
 if(contact<.01)return;
 const A=sin(beat-.77),B=cos(beat-.77);
 const y=level-5*A-cl(p*width*.19,-11,11)+2.6*sin(t*3.48);
 const back=cl(width*.19,64,146);
 const lift=impulse*(13+11*abs(B));
 C.save();C.translate(x,y);C.scale(back/109,1);
 C.globalAlpha*=contact*(.53+.47*impulse);
 const dark=flankPaint[site][0];
 C.beginPath();C.moveTo(-178,3);
 C.bezierCurveTo(-98,7,-62,-.98*lift,-36,-.9*lift);
 C.bezierCurveTo(-25,-lift*.85,-29,5,32,-5);
 C.quadraticCurveTo(53,-8,88,4);C.quadraticCurveTo(-21,23,-178,3);
 C.fillStyle=grad(0,-lift,0,10,shine,foam+'ca',dark+'20');C.fill();
 C.beginPath();C.moveTo(-91,-.13*lift);C.bezierCurveTo(-62,-.36*lift,-49,-1.05*lift,-36,-.9*lift);
 C.bezierCurveTo(-29,-.82*lift,-30,-.18*lift,1,-1);
 C.bezierCurveTo(-30,1,-31,-.68*lift,-39,-.68*lift);
 C.quadraticCurveTo(-54,-.58*lift,-91,-.13*lift);
 C.fillStyle=shine;C.fill();
 C.beginPath();C.moveTo(-132,8+2*A);C.quadraticCurveTo(-88,22+3*A,27,13);
 C.quadraticCurveTo(-92,27+3*A,-132,8+2*A);
 C.globalAlpha*=.54;C.fillStyle=foam;C.fill();
 C.restore()
}
function sideRail(frame){
 const {night,shine,foam,base}=frame;
 railWash(frame);
 // The inner face turns away from the viewer. Carry the waterline up the
 // stem and let the shaft rise with the hull, not with the fish's roll.
 const alpha=C.globalAlpha;
 const bob=.68*(base-410)+2.5*sin(1.5*t+.53),wash=3*sin(t*3.16+.6);
 const dusk=site===2&&!lineTrip;
 const cool=night?'#6994a7':dusk?'#b4674e':'#986338';
 const ink=night?'#0a1b26':'#231f1a',rim=night?'#a4b5bc':dusk?'#f0a161':'#e2b675';
 const rail=night?'#2f485d':dusk?'#643335':'#574334';
 C.save();C.translate(0,bob);C.lineJoin='round';
 shade(1325,478,248,32,night?.43:.58);
 // Deflected reflections meet the same submerged edge at the stem.
 C.save();
 for(let j=0;j<4;j++){
  const x=1124+29*j+12*sin(t*2.37+j*3.2),y=478+5.5*j+wash;
  C.globalAlpha=alpha*(.42-.079*j);
  C.beginPath();C.moveTo(x,y+1);C.quadraticCurveTo(1241,y+11-j,1458,y-9);
  C.quadraticCurveTo(1317,y+16,x,y+1);C.fillStyle=j===1?cool:ink;C.fill()
 }
 C.restore();
 // Two courses of clinker planking, a narrow inside return and exposed
 // end grain at the scarf. Bow continues beyond the right display edge.
 path('M1104 477 Q1213 373 1457 344 L1457 462 C1381 480 1286 490 1172 481 Q1112 479 1104 477Z',
  grad(1270,383,1288,485,rail,night?'#162c40':'#443329',night?'#0c2735':'#202728','#0d2932'),ink,2.4);
 path('M1105 477 Q1252 424 1457 413 L1457 449 Q1254 451 1105 477Z',
  grad(1307,417,1311,467,night?'#345267':'#664534',rail,'#17272b'));
 path('M1115 474 Q1254 422 1457 412 M1154 479 Q1316 446 1457 447',null,ink,3);
 path('M1125 470 Q1257 424 1457 414 M1221 469 Q1335 449 1457 449',null,cool,1.2);
 path('M1149 456 Q1220 420 1300 409 Q1230 427 1149 456 M1214 450 Q1314 431 1360 433 Q1304 434 1214 450 M1349 460 Q1433 448 1452 454 L1387 459Z',rim+'39');
 path('M1104 477 Q1210 363 1458 341 L1458 378 Q1234 399 1104 477Z',
  grad(1240,377,1266,436,ink,rail,'#161f24',ink),ink,2.2);
 path('M1186 414 Q1292 365 1455 350 L1455 358 Q1294 373 1186 414Z',cool+'ab');
 path('M1104 477 Q1218 380 1458 362 L1458 383 Q1243 397 1104 477Z',
  grad(1250,381,1261,417,rim,cool,rail),ink,1.6);
 path('M1104 477 Q1218 380 1458 362 M1124 464 Q1210 382 1365 357',null,shine,2.1);
 path('M1155 446 Q1284 388 1448 376',null,ink+'a0',1.15);
 // Rope binding follows the sloping rail. The small iron heads are inset.
 for(let i=0;i<5;i++){
  const x=1320+6*i,y=365-1.16*i;
  C.beginPath();C.moveTo(x,y);C.quadraticCurveTo(x+3,y-3,x+6,y+9);
  C.lineTo(x+13,y+35);C.lineWidth=6.1;C.strokeStyle=ink;C.stroke();
  C.lineWidth=4.25;C.strokeStyle=i%2?cool:rim;C.stroke();
  line(x+3.3,y+1,x+6,y+8,shine,1.1)
 }
 for(const x of [1205,1288,1401]){
  const y=453-(x-1205)*.163;
  oval(x,y,2.6,2.1,ink);line(x-1.4,y+.53,x+.72,y-.6,cool,1)
 }
 C.save();
 C.beginPath();C.moveTo(1066,479+wash);C.bezierCurveTo(1122,475+wash,1153,481,1225,478+wash);
 C.quadraticCurveTo(1340,474-wash,1450,461);C.lineTo(1450,477);
 C.quadraticCurveTo(1204,505+wash,1066,479+wash);
 C.fillStyle=flankPaint[site][0];C.globalAlpha=alpha*.5;C.fill();
 C.beginPath();C.moveTo(1059,482+wash);C.quadraticCurveTo(1114,482+wash,1138,473);
 C.quadraticCurveTo(1117,485+wash,1059,482+wash);
 C.moveTo(1132,477);C.quadraticCurveTo(1224,484+wash,1284,477-wash);
 C.quadraticCurveTo(1195,490,1132,477);
 C.moveTo(1306,477);C.quadraticCurveTo(1388,477+wash,1456,459);
 C.quadraticCurveTo(1370,483,1306,477);
 C.fillStyle=foam;C.globalAlpha=alpha*.59;C.fill();
 C.beginPath();C.moveTo(1078,485+wash);C.quadraticCurveTo(1124,479,1158,478+wash);
 C.quadraticCurveTo(1110,484+wash,1078,485+wash);
 C.fillStyle=shine;C.globalAlpha=alpha*.81;C.fill();C.restore();C.restore()
}
// The last body length belongs to the player. No score, book entry or voyage
// leg is committed until the fish is secure. This clock stops with the fight.
let landingPass=null;
function startLanding(){
 const old=gripPose.last?.f===duel?gripPose.last:null;
 const from=old?.flank?.pose||{x:fx,y:fy,width:236,angle:0,wet:.76,yaw:.08,spin:1};
 const large=mass>=5||selected===6||selected===10;
 const strength=duel.strength;
 const type=catalog[selected][2];
 held=false;pullOrigin=null;duel.finish=0;duel.missedNet=false;
 landingPass={
  from,large,grip:old?.[1]||null,spin:from.spin,x:720,y:520,
  learning:riding(lesson)&&!lesson.sounder&&!podCount(),coast:0,
  aim:720,wet:0,timer:0,duration:2.43+.43*strength+.11*(type%3),
  attempt:0,grab:lesson?.holding&&lesson.input!=null?{key:lesson.input,x:720,aim:720,carried:true}:null,stage:'sweep',fish:{...from},delta:360,band:0,
  // Strong turns and the surface current alter the final approach.
  lead:cl(duel.angle*235+port().flow*58,-65,65),type
 };
 go('net');
 advanceLanding(0)
}
function holdLanding(key,x){
 const n=landingPass;
 if(play!=='net'||paused||n.stage!=='sweep'||n.grab||n.timer<.37)return;
 n.grab={key,x,aim:n.aim}
}
function moveLanding(key,x){
 const n=landingPass;
 if(play!=='net'||paused||!n.grab||n.grab.key!==key||n.large||lesson)return;
 n.aim=cl(n.grab.aim+(x-n.grab.x)*.92,533,939)
}
function netKey(k){
 const n=landingPass;
 if(['Space','Enter'].includes(k)){holdLanding(k,720);return true}
 if(!['KeyA','ArrowLeft','KeyD','ArrowRight'].includes(k))return false;
 if(!n.large&&n.stage==='sweep'&&n.timer>.37)n.aim=cl(n.aim+(['KeyA','ArrowLeft'].includes(k)?-64:64),533,939);
 return true
}
function endLanding(key,valid){
 const n=landingPass;
 if(!n?.grab||n.grab.key!==key)return;
 n.grab=null;
 if(valid&&play==='net'&&!paused&&visible()&&n.stage==='sweep'){
  if(lesson&&!n.band){note('还没到位，等它靠近');return}
  pickUp(n,false)
 }
}
function pickUp(n,assist){
 n.grab=null;
 const center=n.band===2,inside=n.band>0;
 // A missed sweep is recoverable only if both pulls already held.
 const unsecured=assist&&rhythmCast()&&pullHits()<2
 const catchNow=!unsecured&&(inside||assist);
 const bonus=assist||!inside?0:n.attempt?30:center?90:60;
 const offset=cl((fx-720)/650,-1,1);
 n.before={...n.fish};
 n.beginX=n.x;n.beginY=n.y;n.timer=0;
 if(catchNow){
  n.stage='lift';duel.finish=bonus;
  duel.assistedNet=!!(lesson&&assist&&!bonus);
  resonanceNet(true,offset)
 }else{
  n.stage=n.attempt||unsecured?'dive':'miss';duel.missedNet=true;
  if(unsecured)duel.missedPulls=true
  resonanceNet(false,offset);
  splash(19,.68)
 }
}
function finishText(){
 return duel.finish===90?'天成印  +90':duel.finish===60?(mass>=5||selected===6||selected===10?'稳住鱼身  +60':'顺势入网  +60'):duel.finish===30?'回身接住  +30':duel.assistedNet?'抬网未加分':''
}
// Physics uses a centre-of-mass estimate. The painted hull, leader and crest
// are then projected into the same logical canvas without reading GPU pixels.
function advanceLanding(dt){
 const n=landingPass,f=n.fish,big=n.large;
 // Once the belly has cleared the scoring centre, the net cradles the
 // first few fish. Keep the wave, roll and tail on their original clocks.
 if(n.learning&&n.stage==='sweep'&&!n.followThrough&&(n.coast>0||n.band===1&&n.delta>=62)){
  n.coast+=dt;
  const support=gripEase(n.coast,0,.075)*(1-gripEase(n.coast,.708,.808));
  n.timer+=dt*(1-.968*support)
 }else n.timer+=dt;
 const h=elevation(boat.x+(n.x-720)*.004,boat.z+2.5,t);
 const lift=boat.bob*.5-48*h,glide=gripEase;
 const targetY=(big?447:493)+lift;
 const a=n.timer;
 if(n.stage==='sweep'){
  const u=cl(a/n.duration),settle=glide(a,0,n.attempt?.5:.74);
  const approach=glide(u,.16,1);
  const bend=sin(pi*approach);
  const kick=sin((n.type%4+1)*pi*u)*bend;
  // Keep the hoop still unless the player moves it. A fish comes back
  // head first. It accelerates as the tail loads and eases into a glide.
  const speed=5.15+1.28*sin(u*pi)+.42*(n.type%4);
  n.spin+=dt*speed;
  n.x=apr(n.x,n.aim,13,dt);
  n.y=targetY+(n.attempt?0:(1-settle)*198+16*sin(settle*pi));
  n.wet=n.attempt?1:glide(settle,.4,.93);
  // A long bill reaches the rail before the jaw. Carry the fish's body
  // farther along the same sweep so its actual mouth crosses the mark.
  const extraRun=big?max(0,.248-flankMeasure(selected).mx)*(570+76*duel.strength):0;
  const end=big?132+extraRun:154,run=big?347:394;
  const targetX=720-run+(run+end)*approach+n.lead*bend+kick*15+14*h;
  const entryY=big?11:-65;
  const crossingZ=targetY+(big?5:6)+cl(1-approach*1.50)*entryY+9*kick;
  f.x=mix(n.from.x,targetX,settle);
  f.y=mix(n.from.y,crossingZ,settle);
  const yaw=abs(n.from.yaw);
  const facing=yaw>1.57;
  const turn=glide(settle,.12,.91);
  const yawLift=.14*sin(t*2.13)+.1*bend;
  f.yaw=mix(n.from.yaw,yawLift,turn);
  f.angle=mix(n.from.angle,-.035-.046*bend+.052*sin(t*2.77)-h*.28,settle);
  f.wet=mix(n.from.wet,cl(.88-.45*approach-.48*h+.045*kick,.24,.96),settle);
  if(facing)f.wet=max(f.wet,glide(turn,.19,.4)*(1-glide(turn,.61,.91)));
  f.width=mix(n.from.width,(big?570+76*duel.strength:366+80*duel.strength)*(1+.057*approach),settle);
  f.spin=n.spin;
  // Use the actual head position at the rail, and the belly for a net.
  const lead=big?flankNose(selected,f.width,f.angle,f.spin,f.yaw).x:0;
  n.delta=f.x+lead-(big?1004:n.x);
  const margin=lesson?(big?121:145):(big?88:104);
  n.band=(!big&&n.wet<.95)||u<.34||f.wet>.795?0:abs(n.delta)<=(big?40:46)?2:abs(n.delta)<=margin?1:0;
  // A broad head can hover near centre until the automatic lift. Extend
  // only the ordinary catch at that deadline, never the precision score.
  if(n.learning&&a>=n.duration+.68&&n.grab&&!n.expired&&(n.followThrough||(!n.coast&&n.band))){
   n.followThrough=true;n.coast+=dt;
   if(n.coast<.65){n.band=1;return}
  }
  // The first outward pass ends the offer. Bobbing back across the rim
  // cannot reopen an offer after the "fish secure" message.
  if(n.learning&&n.coast>0&&!n.band)n.expired=true;
  if(n.expired)n.band=0;
  // Waiting takes the unscored, gentle landing. Never auto-grant a seal.
  // The tail can start to starboard of the hoop. During the turn-in this
  // is incoming travel, not a missed pass. Only arm on the outward leg.
  const passed=u>.50&&n.delta>128;
  if(((u>=1||passed)&&!n.grab)||a>=n.duration+.68){
   // A slow or short-billed fish can still overlap the hoop at timeout.
   // Surface trips require an actual input, even on that last frame.
   if(lineTrip)n.band=0;
   pickUp(n,!lineTrip)
  }
 }else if(n.stage==='miss'||n.stage==='dive'){
  const u=cl(a/.67),wake=sin(pi*u),sink=glide(u,.02,.78);
  f.x=n.before.x+46*wake-127*sink;
  f.y=n.before.y+39*sink;
  f.angle=n.before.angle+.34*wake;
  f.wet=mix(n.before.wet,1,sink);
  f.spin=n.spin+=dt*10;
  n.y=targetY-39*wake;n.wet=1-.61*wake;
  if(u===1){
   if(n.stage==='dive'){
    if(lineTrip)lineTrip.lost('鱼从船边溜走了')
    else snap(duel.missedPulls?'差一次，鱼从网边溜了':'两次错过，鱼挣脱了')
    return
   }
   n.attempt=1;n.stage='sweep';n.timer=0;n.duration+=.44;
   n.lead*=-.42;n.aim=720;n.from={...f}
  }
 }else{
  const u=cl(a/(.78+.23*duel.strength)),load=glide(u,.02,.98);
  const frame=landingFrame(0),angle=frame.tilt,dy=-frame.rig.y[selected]*frame.span*.001;
  const settle=glide(u,.015,.67);
  // Once success is committed, the fish kicks into the wet webbing.
  // The heavier body changes direction more slowly and the shaft loads
  // first. The line is projected from the new jaw below, as in the sweep.
  const pulse=sin(pi*glide(u,0,.92));
  const speed=1-.24*frame.strength;
  const kick=pulse*sin(u*17.1*speed);
  const drag=pulse*(.58+.61*frame.strength);
  const dip=sin(ta*u)*(1-u)*20+drag*(9+8*kick);
  n.x=mix(n.beginX,frame.netX,load)+drag*7;
  n.y=mix(n.beginY,frame.netY,load)+dip;
  n.wet=1-glide(u,.11,.71);
  f.x=mix(n.before.x,n.x,settle)+load*(frame.fishX-frame.netX-dy*sin(angle))+(big?22:12)*kick;
  f.y=mix(n.before.y,frame.fishY+dy*cos(angle),load)+(big?.25:1)*dip+(big?10:-5)*kick;
  f.angle=mix(n.before.angle,angle,load)+.047*sin(ta*u)*(1-u)-(big?.077:.084)*kick;
  f.yaw=mix(n.before.yaw,.12*sin(t*1.75),load)+kick*(big?.21:.31);
  f.wet=mix(n.before.wet,big?cl(.5+(frame.fishY-frame.base)/max(frame.h,24)):0,glide(u,.06,.79));
  f.width=mix(n.before.width,frame.span,load);
  f.spin=n.spin+=dt*(3.8+3.1*(1-u)+pulse*speed*(4.2-3.9*kick));
  if(u===1){duel.stillSpin=f.spin-t*3.8;landingFrame.at=t;landed();return}
 }
 const lip=flankNose(selected,f.width,f.angle,f.spin,f.yaw);
 fx=f.x+lip.x;fy=f.y+lip.y;
 stress=apr(stress,n.stage==='lift'?.07:n.stage==='miss'?.8:.25+.23*f.wet,10,dt)
}

// A physical guide on the implement replaces a floating timing bar.
function guideBinding(n,frame,entry){
 const lit=n.band===2?jade:n.band===1?ivory:gold;
 C.save();C.globalAlpha=entry;
 if(!n.large){
  C.translate(n.x,n.y);C.rotate(frame.angle);
  for(let i=-3;i<=3;i++){
   const x=i*8,y=sqrt(1-(x/249)**2)*55;
   line(x-2,y-5,x+1,y+6,'#362d1e',6.4);
   line(x-2,y-5,x+1,y+6,lit,3.8)
  }
 }else{
  C.translate(1004,n.y+59);
  for(let j=-1;j<=1;j+=2){
   const x=83*j;
   path('M'+x+' 12 l'+(-14*j)+' 0 l0 -7',null,lit,3.3)
  }
  line(0,3,0,14,lit,3)
 }
 C.restore()
}
// The moving leader and the boil give the net its timing cue. Keep the fish
// below the surface until the player has committed to a successful lift.
function landingBoil(n,alpha){
 const ready=n.stage==='sweep'&&n.band>0
 const width=ready?94:75
 const x=mix(fx,n.fish.x,.33),y=fy+2
 C.save()
 C.globalAlpha*=alpha
 C.translate(x,y)
 C.rotate(.025*sin(t*4.9))
 C.lineCap='round'
 const gain=C.globalAlpha
 for(let i=0;i<3;i++){
  const u=(t*1.15+i/3)%1,w=width*(.46+u),h=w*.18
  C.globalAlpha=gain*sin(pi*u)*.85
  C.beginPath()
  C.moveTo(-w,-h*.16)
  C.bezierCurveTo(-w*.78,h*1.25,w*.45,h*1.1,w,h*.16)
  C.moveTo(w*.89,-h*.46)
  C.quadraticCurveTo(w*.34,-h*1.39,-w*.47,-h*.79)
  C.strokeStyle='#003c508a';C.lineWidth=4;C.stroke()
  C.strokeStyle=ready?'#fff2ab':'#d3fbf4';C.lineWidth=2;C.stroke()
 }
 C.globalAlpha=gain
 const kick=sin(8*t)*6
 C.beginPath()
 C.moveTo(-68,2)
 C.bezierCurveTo(-32,-3,-22,-21+kick,0,-5)
 C.quadraticCurveTo(19,2,48,-3)
 C.bezierCurveTo(18,9,-16,13,-68,2)
 C.fillStyle=grad(0,-14,0,11,'#fff9d7','#97e5df','#00476022')
 C.fill()
 C.restore()
}
function paintLanding(){
 if(duel?.tandem)return pairScoop()
 const n=landingPass,f=n.fish,big=n.large,frame=landingFrame(0);
 const entering=gripEase(age,.12,.64);
 const exiting=n.stage==='lift'?gripEase(n.timer,.03,.7):0;
 const present=entering*(1-exiting);
 const lift=n.stage==='lift',miss=n.stage==='miss'||n.stage==='dive';
 const aim=n.stage==='sweep'&&n.band>0;
 const started=n.grab!==null;
 const signal=aim?(n.band===2?jade:ivory):gold;
 frame.netX=n.x;frame.netY=n.y;frame.netAlpha=entering;
 frame.angle+=n.wet*(.05+.06*boat.roll+.015*sin(t*2.6));
 if(lift&&!big){
  const u=cl(n.timer/(.78+.23*duel.strength)),pull=sin(pi*u);
  frame.press=13*pull*pull*(.63+.74*frame.strength);
  frame.sway=pull*(.56*(f.x-n.x)-12*sin(12*u));
  frame.angle+=pull*(.023+.034*frame.strength-.026*cos(11*u))
 }
 if(lineTrip&&big)lineTrip.scoop(frame,n,false)
 else if(!big)bambooFrame(frame,false,n.wet);
 const reveal=lineTrip?(lift?gripEase(n.timer,.06,.29):0):1;
 if(reveal<1)landingBoil(n,1-reveal)
 if(reveal>0){
  C.save();C.globalAlpha*=reveal;
  if(lineTrip&&lift)lineTrip.catchView.lift(frame,n)
  else drawNetFish(selected,f.x,f.y,f.width,f.angle,f.spin,f.wet,f.yaw);
  C.restore()
 }
 if(lineTrip&&big)lineTrip.scoop(frame,n,true)
 if(!big)bambooFrame(frame,true,n.wet);
 else {
  C.save();C.globalAlpha=entering;sideRail(frame);C.restore()
 }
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
  gripMonofilament(first,{x:fx,y:fy},18+114*slack,17*boat.turn,.75);
  C.restore();
  hand(arm.x,arm.y,1,arm.s,arm.a,arm.o,end,true)
 }
 if(frontLeft)frontLeft();
 if(lineTrip)return
 if(!lift)guideBinding(n,frame,present);
 rect(0,565,W,245,grad(0,565,0,H,'#071f2700','#031c29b8','#031922ed'));
 const rhythmCue=pullSignal()
 if(rhythmCue){paintPullSignal(rhythmCue);return}
 const motion=big?'松线':'抬网';
 const mouse=lastControl==='mouse',tap=lastControl==='touch'||!lastControl&&touchHints();
 const release=pinAllowed()?(lastControl==='keys'?'按空格':'轻点'):started?'松手':mouse?'点左键':tap?'轻点':'按空格';
 // The sweep is a live estimate. Only pickUp commits the award at release.
 const preview=aim?'此刻'+release+'可得  +'+(n.attempt?30:n.band===2?90:60):'';
 if(lesson&&!lift&&!miss){
  if(rhythmCast()&&pullHits()<2&&(n.expired||!aim&&n.coast>0)){
   shade(720,675,472,100,.46)
   tx('错过收网了',720,656,43,coral,brush)
   tx('下一次，等圈合上再收',720,732,27,ivory)
   return
  }
  const late=n.learning&&!aim&&n.coast>0;
  const text=pinAllowed()?(late?'鱼已接住':aim?release+'，'+motion+'！':big?'等鱼靠舷':'等鱼入网'):late?'鱼已接住':aim?release+'，'+motion+'！':started?(big?'按住，等它靠舷':'按住，等它入网'):(big?'等鱼靠舷':'等鱼入网');
  const detail=pinAllowed()?(late?'下次看准时机能加分':aim?preview+(duel.pilotCatch&&duel.struck&&n.band===2?'   ·   一气呵成':''):duel.pilotCatch&&duel.struck?'瞄准正中，争取一气呵成':'看见「'+motion+'」再'+release):late?(started?'下次早一点松手，就能加分':'下次见提示就'+release+'，能加分'):aim?(n.learning?preview+'    ·    海豚连钓 '+((lesson.ride||0)+1)+' / 3':preview):started?'看见「松手」就放开，能加分':flash>0?notice:rhythmCast()&&pullHits()<2?'还差一次，等它入网再收':'看准时机能加分，稍等也能接住';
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
