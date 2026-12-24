// Moon jellies trail the tide in the shallows.
function moonCove(a){return !!(a&&!a.pilot&&a.fish.length>=3&&layerMask(a.port)===7)}
// A light belongs to its real fish record. No expiry, separate account or
// new storage key. Clear water can be replayed after the first discovery.
function moonLit(i){
 return layerMask(i)===7&&ports[i].fish.some(id=>historyBook[id]?.moon===true)
}
function moonPorts(){return ports.reduce((n,_,i)=>n+Number(moonLit(i)),0)}
function moonPassage(a){
 for(let d=1;d<4;d++){
  const i=(a.port+d)%4;
  if(!moonLit(i))return i
 }
 return -1
}
function bayDestination(a){
 if(a.litAt!=null&&!a.pilot){
  const i=moonPassage(a);
  if(i>=0)return {site:i,moonPort:true}
 }
 if(a.fish.length>=3&&!a.pilot){
  const g=unvisitedWater(a.port);
  if(g)return {...g,moonTrip:true}
 }
 return nextGoal(a.port,true)
}
// A short contraction pushes the bell up. Refilling takes longer. Each
// oral arm is driven by a delayed sample of the same pulse, plus drift.
const moonPalette=[
 ['#97fff1','#f7f2e1','#9df0fb','#ffb77b'],
 ['#b8dfff','#fff5ee','#c4ccff','#ffaf97'],
 ['#ffdfab','#fff4d9','#ffb7ac','#ffac66'],
 ['#9accff','#e8fbff','#d0baff','#ffa3bf']
];
function moonPose(a,j){
 const rich=a.fish.length>=6;
 const u=a.clock,f=u*(.57+.079*j)+j*2.13+a.port*.45;
 const phase=(u*(.50+.055*j)+.31*j)%1;
 const wave=gripEase(phase,0,.29)*(1-gripEase(phase,.29,1));
 const clock=a.lamps?.[j],lit=clock!=null,dt=lit?u-clock:80;
 const pulse=cl(wave+.29*sin(dt*7)*exp(-dt*2.9));
 const x=[rich?123:165,rich?631:542,1297][j]+[27,36,22][j]*sin(f*.69)+11*sin(.43*f+.65);
 const y=[rich?371:251,233,363][j]+[22,14,18][j]*cos(.7*f+.14)+9*cos(ta*phase-1.05)-8*pulse;
 const r=[rich?75:103,77,85][j];
 return {x,y,r,pulse,lit,dt,tilt:[-.29,.26,-.18][j]+.145*cos(f),phase:phase*ta}
}
function moonTrail(a,from,x,y){
 if(!moonCove(a)||a.clear||a.photo)return;
 const dx=x-from.x,dy=y-from.y;
 for(let j=0;j<3;j++){
  if(a.lamps?.[j]!=null)continue;
  const m=moonPose(a,j);
  const pct=cl(((m.x-from.x)*dx+(m.y-from.y)*dy)/max(1,dx*dx+dy*dy));
  if(Math.hypot((m.x-from.x-dx*pct)/m.r,(m.y-from.y-dy*pct)/(m.r*.93))>1.1)continue;
  if(!a.lamps)a.lamps=[null,null,null];
  a.lamps[j]=a.clock;
  const n=a.lamps.filter(v=>v!=null).length;
  const key=[392,494,587][n-1];
  pluck(key,.052,1.25,key*2,cl((m.x-720)/700,-1,1));
  if(n===3){
   a.litAt=a.clock;
   if(!moonLit(a.port)){
    const id=ports[a.port].fish.find(id=>historyBook[id]?.count>0);
    historyBook[id].moon=true;
    a.localOnly=!write()
   }
   a.lights=moonPorts();
   pluck(784,.033,2.5,1175,.06)
  }
 }
}
function moonBell(a,j){
 const {x,y,r,pulse,tilt,lit,dt,phase}=moonPose(a,j);
 const u=a.clock,glide=.5+.5*cos(u*1.6+j);
 const [side,pearl,veil,coral]=moonPalette[a.port];
 const heat=lit?gripEase(dt,0,.38):0;
 const rim=lit?'#ffdf95':side;
 const light=lit?'#fff4cf':pearl;
 const width=1-.155*pulse,top=-60-12*pulse,drop=7+9*pulse;
 C.save();C.translate(x,y);C.scale(r/100,r/100);C.rotate(tilt);
 C.lineCap='round';C.lineJoin='round';
 const glass=C.createRadialGradient(0,-14,3,0,0,163);
 glass.addColorStop(0,lit?coral+'7d':veil+'58');
 glass.addColorStop(.53,rim+(lit?'46':'24'));glass.addColorStop(1,rim+'00');
 oval(0,0,164,164,glass);
 if(lit&&dt<1.15){
  C.save();C.globalAlpha*=.78*(1-dt/1.15);
  oval(0,2,96+97*dt,62+97*dt,pearl,1.7);
  C.restore()
 }
 C.scale(width,1);
 const tint=grad(-27,-46,15,44,light+'68',veil+'51',side+'0b',light+'29');
 const rear=new Path2D();
 rear.moveTo(-100,drop);
 rear.bezierCurveTo(-95,top-28,77,top-58,100,drop);
 rear.bezierCurveTo(61,drop-25,-54,drop-28,-100,drop);
 rear.closePath();
 const cap=new Path2D();
 cap.moveTo(-100,drop);cap.bezierCurveTo(-95,top-28,77,top-58,100,drop);
 for(let k=0;k<16;k++){
  const a=k*pi/16,b=(k+1)*pi/16;
  const X=100*cos(b),Y=drop+19*sin(b);
  cap.quadraticCurveTo(50*(cos(a)+cos(b)),Y+5.8,X,Y)
 }
 cap.closePath();
 path(rear,tint,pearl+'a0',1.17);
 oval(0,drop,99,21,side+'20',0,0);
 // Four translucent folded oral arms. A cubic midline and offset,
 // scalloped edges give the folds different thicknesses under shear.
 for(let k=0;k<4;k++){
  const sign=k%2===0?-1:1;
  const sideView=k<2;
  const start=sign*(sideView?26:8),end=(sideView?94:122)+12*cos(k+phase-.8);
  const dx=12*sin(.97*u+k*2.58)-tilt*46;
  const arm=new Path2D(),rib=new Path2D();
  const P=(p,lane)=>{
   const wave=sin(p*10.8-2.2*u+k*1.51);
   const across=(1-p*.72)*sin(pi*(p*.89+.07))*(14+4*wave);
   const sx=start*(1+.73*p)+dx*p*p+sin(3.64*p+phase-1.77*p)*p*13+wave*p*4;
   const Y=-16+(end+6*pulse)*p;
   return [sx+lane*across*(1+.21*cos(p*37+phase)),Y+lane*3*wave]
  };
  arm.moveTo(start,-16);rib.moveTo(start,-16);
  for(let i=1;i<=24;i++){
   arm.lineTo(...P(i/24,1));rib.lineTo(...P(i/24,0))
  }
  for(let i=24;i>=0;i--)arm.lineTo(...P(i/24,-1));
  arm.closePath();
  path(arm,grad(0,-13,0,end,rim+'3f',light+(sideView?'63':'a5'),veil+'6b',light+'20'),pearl+'8d',.97);
  path(rib,null,light+'a5',1.4)
 }
 // Thin folded marginal tentacles stay short on a moon jelly.
 for(let i=1;i<38;i++){
  const k=pi*i/38,p=cos(k)*99,q=drop+19*sin(k);
  const off=cos(k*6+phase)*5+tilt*6;
  C.beginPath();C.moveTo(p,q);C.quadraticCurveTo(p+off,q+6,p*.97+off,q+10+4*sin(i*4.9+phase));
  C.strokeStyle=i%3?light+'83':side+'ca';C.lineWidth=i%3?.82:1.35;C.stroke()
 }
 path(cap,grad(-20,top-19,11,drop+25,light+'a9',rim+'79',veil+'65',side+'25',light+'84'),light+'d0',1.94);
 C.save();C.clip(cap);
 const heart=top*.48;
 for(let s=0;s<16;s++){
  const k=s*ta/16+.04*cos(u*.49),far=sin(k)<0;
  const X=99*cos(k),Y=drop+20*sin(k);
  const vein=new Path2D();vein.moveTo(10*cos(k),heart+11*sin(k));
  vein.bezierCurveTo(X*.53,heart+36*sin(k)-6,X*.87,Y-38+16*sin(k),X,Y);
  path(vein,null,light+(far?'57':'92'),s%2?.83:1.35)
 }
 // The four petaloid horseshoes, foreshortened in the plane of the bell.
 C.save();C.translate(-6,heart);C.scale(1,.63+.075*glide);
 C.rotate(.25+.26*sin(u*.39));
 for(let k=0;k<4;k++){
  C.rotate(pi*.5);C.beginPath();
  C.ellipse(0,-25,14,17,0,pi*.77,pi*2.23);
  C.strokeStyle=lit?coral+'d4':veil+'d8';C.lineWidth=7.2;C.stroke();
  C.strokeStyle=light+'e6';C.lineWidth=2.65;C.stroke()
 }
 C.restore();
 const sheen=new Path2D();
 sheen.moveTo(-88,drop-13);sheen.bezierCurveTo(-76,top*.91,-18,top-26,21,top-12);
 sheen.bezierCurveTo(-26,top-12,-66,top*.86,-88,drop-13);
 path(sheen,light+'c4');
 C.restore();
 for(let k=0;k<2;k++)oval(0,drop+k*3,98-k*1.6,19-k*2,k?light+'80':rim+'df',k?1.3:2.3);
 if(lit){
  C.save();C.globalAlpha*=heat;
  const glow=C.createRadialGradient(-2,heart,6,-2,heart,73);
  glow.addColorStop(0,'#fffbbc9c');glow.addColorStop(.67,'#ffe7974a');glow.addColorStop(1,'#ffe79700');
  oval(-2,heart,76,76,glow);C.restore()
 }
 C.restore()
}
function moonCurtain(a){
 if(!moonCove(a))return;
 if(a.litAt!=null){
  const lead=gripEase(a.clock-a.litAt,0,.95);
  C.save();C.globalAlpha=.36*lead;
  for(let j=0;j<3;j++){
   const q=moonPose(a,j),x=q.x,y=q.y;
   C.save();C.translate(x,y);C.transform(1,0,-.36,1,0,0);
   const shaft=grad(-122,0,100,0,'#fffabe00','#fffabf44','#fff8ca91','#fff8ca1a','#fff8ca00');
   C.beginPath();C.moveTo(-122,-y);C.lineTo(100,-y);
   C.lineTo(96,-47);C.quadraticCurveTo(30,3,-111,-26);
   C.closePath();C.fillStyle=shaft;C.fill();C.restore()
  }
  C.restore()
 }
 for(let i=0;i<3;i++)moonBell(a,i)
}
function moonLabel(a){
 const n=a.lamps?.filter(v=>v!=null).length||0;
 if(n===3){
  if(a.localOnly)return '本次点亮，记得保存合影';
  return a.lights===4?'四海都亮了，拍张合影吧':'点亮 '+a.lights+' / 4 港    ·    拍张合影吧'
 }
 if(!n&&moonLit(a.port))return '本港已点亮   ·   '+moonPorts()+' / 4 港   ·   划过水母再玩';
 return (lastControl==='keys'?'按 1、2、3 唤鲲':'点亮三只水母，唤鲲入画')+'    '+n+' / 3'
}
// Stay clear of the moving bells. On the last touch the camera has a
// short, calm interval to record a portrait. The next drag takes over.
function moonStage(a,i,tx,ty,k){
 const u=a.clock,n=a.fish.length;
 const settling=a.litAt!=null&&a.active<=a.litAt+.33;
 const drift=cl(1-k);
 if(n===3){
  const rx=[650,1010,337][i]+[75,69,46][i]*sin(.68*u+i*3.7);
  const ry=[415,526,522][i]+[22,28,22][i]*cos(.91*u+.2*i);
  const weight=settling?1:drift*.93;
  tx=mix(tx,rx,weight);ty=mix(ty,ry,weight)
 }else if(settling){
  tx=mix(tx,[694,988,372,817,497,1115,238,611,909][i],.83);
  ty=mix(ty,[411,503,422,579,570,417,539,510,399][i],.88)
 }
 const left=cl(1-abs(tx-170)/200),mid=cl(1-abs(tx-553)/226);
 ty=max(ty,cl(left+mid)*160+188);
 return [cl(tx,n>=6?225:242,1142),ty]
}
