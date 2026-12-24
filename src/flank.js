// Close to the gunwale, the same animated mesh appears on both sides of a
// moving waterline. The dry, submerged and reflected passes share one draw.
const flankPaint=[
 ['#042f36','#6ccebd','#ffedbe'],['#083344','#78cad3','#e5f8ee'],
 ['#091c39','#749bba','#ffd2a3'],['#04152c','#5180a3','#cadff1']
];
// Projected dimensions in thousandths of a fishArt span, excluding atlas
// transparency. The origin is kept at the atlas centre for the net rig.
const flankHeight=[273,203,299,346,329,326,332,330,329,206,313,326,196,251,110,410,422,385,353,330,411,448,343,263,325,304,419,334,372,239,348,289,336,359,232,303];
const flankOffset=[-7,14,0,1,3,0,-3,-6,2,-37,-9,-5,37,34,41,9,8,8,31,17,17,2,33,23,-16,-30,-20,-23,-30,-23,-29,-25,-33,-34,-31,-33];
// The atlas cell and the painted mouth do not deform. Cache these
// measurements without retaining the image or reading live GPU pixels.
const flankGeometry=[],flankDepth=[.122,.116,.092,.165];
// Centreline at the narrow root of the tail in the two source atlases.
// The sail, eel and jack in particular sit well off the atlas midline.
const flankRoot=[114,111,119,337,325,339,588,569,560,798,779,765,
 123,125,126,132,324,325,328,322,532,530,536,555,739,730,733,729,930,926,929,927,1133,1126,1120,1125];
for(const m of floodPlates){
 flankHeight.push(m.height);flankOffset.push(m.offset);flankRoot.push(m.row[0])
}
function flankMeasure(id){
 let shape=flankGeometry[id];
 if(shape)return shape;
 const a=cell(id),mouth=snout(id),jaw=flankJaw[id];
 const eel=id===23?1:id===9?.75:0;
 const swift=[0,2,4,6,10,25,28,29,30,31,33].includes(id)?.92:0;
 const fin=(1-gripEase(.17,.018,.204))*(1-eel),ray=.8288;
 const power=mix(ray*ray,ray,eel*.79)*mix(1,ray*ray,swift*.91);
 const edge=fin*1.15*(id===8?.5:1);
 return flankGeometry[id]={
  root:(a[2]+.5*a[4]-flankRoot[id]*(id>=36?1:a[0].naturalWidth/(id<12?1774:1254)))/a[3],
  power,edge,eel,delay:.17*(5.14+3.66*eel-1.28*swift)-.73*fin,
  bend:(.136+.019*eel-(id===8?.044:0))*power+.028*edge,
  fit:min(1,.53*a[3]/a[4]),flat:min(.86,.36*a[3]/a[4]),
  mx:mouth[0]+(jaw?jaw[0]:0),my:mouth[1]+(jaw?jaw[1]:0)
 }
}
// A shallow water wedge grows along the actual intersection, never at
// the mesh centre when a fish is diving, turning edge-on or in flight.
function flankWash(p,fold,origin,blit,level,center,axis,h,span,cross,radiusX,gain){
 const {x,spin,wet,bow}=p;
 const side=axis<0?-1:1;
 const [dark,salt,warm]=flankPaint[site];
 const fan=sin(spin+.18),drive=bow*(.82+.18*abs(cos(spin+.18)));
 const curl=gripEase(abs(axis),.37,.89);
 const near=(1-gripEase(p.range,.22,.94))*curl;
 const shade=gain*near*(1-gripEase(wet,.56,.91));
 if(shade<.018||radiusX<10)return true;
 const half=min(radiusX*1.025,span),front=cross+side*half;
 const back=mix(cross-side*half,p.caudal??cross,p.press||0);
 const A=x+back,B=x+front,M=x+cross;
 const low=fold(back),high=fold(front),mid=fold(cross);
 const pitch=cl((center-level)/h,-.45,.44);
 const pad=cl(h*.139,6,19)*(.73+.43*drive);
 const spread=side*min(38,half*(.22+.16*drive));
 const tear=sin(x*.021+t*5.8);
 C.save();
 // A broken reflected patch, shortened by viewing angle. Reproject the
 // original mesh once through several water facets, without a GPU read.
 const silver=shade*gripEase(wet,.058,.201)*(1-gripEase(wet,.47,.83));
 if(silver>.07&&half>29){
  const flatten=.56+.06*tear+.12*pitch;
  const trail=side*(9+16*drive);
  C.save();C.beginPath();
  for(let i=0;i<4;i++){
   const z=5.1+i*(5.45+.91*i),s=sin(t*4.2+i*2.61+x*.012);
   const middle=M+.127*s*half-trail*z*.033;
   const width=half*(.89+.108*s-.06*i),row=mid+z;
   C.moveTo(middle-width,row+s*2);
   C.bezierCurveTo(middle-width*.4,row-s*6-4,middle+width*.19,row+s*2,middle+width,row-2);
   C.quadraticCurveTo(middle,row+8.1+s*3,middle-width,row+s*2)
  }
  C.clip();C.globalAlpha=silver*(.34+.06*drive);
  C.transform(1,0,side*.18*drive,-flatten,-side*.18*drive*level,
   level*(1+flatten)+6+2.5*tear);
  origin();blit();C.restore()
 }
 // A thin run-up against the loaded flank rises above the undisturbed
 // surface, rolls towards the camera and loses its edge at the tail.
 const step=side*half,sz=min(1.35,h*.013),wave=sin(spin*.53+t*.74),slope=sin(p.angle);
 const rise=(u,q)=>{
  const a=fold(u),face=center+u*slope+.129*h;
  return a-q*(cl(a-face,0,min(h*.176,14))+2.4+1.35*drive+1.86*sin(t*6.4+u*.112))
 };
 const K=A+step*(.36+.08*wave),L=A+step*(.8+.12*wave),N=A+step*(1.28+.09*wave),P=A+step*(1.68+.09*wave);
 const k=rise(K-x,.61),l=rise(L-x,.94),n=rise(N-x,1),m=rise(P-x,.64);
 const lip=high+.6,exit=low+pad*.34;
 const spanY=mid+pad*.92;
 C.beginPath();C.moveTo(A,exit);
 C.bezierCurveTo(A+step*.17,low-1,K-step*.1,k-2,K,k);
 C.bezierCurveTo(K+step*.13,k+1.3,L-step*.12,l+1,L,l);
 C.bezierCurveTo(L+step*.16,l-3,N-step*.22,n+2,N,n);
 C.bezierCurveTo(N+step*.1,n-1,P-step*.15,m-5,P,m);
 C.quadraticCurveTo(P+step*.13,m+5,B+side*9,lip-3);
 C.bezierCurveTo(B-spread,lip+pad*1.42,M,spanY+pad*.44,A-spread*.86,exit+fan*3);
 C.quadraticCurveTo(A,exit-1,A,exit);
 C.globalAlpha=shade*(.31+.12*drive);C.fillStyle=dark;C.fill();
 C.beginPath();C.moveTo(K,k-1.1);
 C.bezierCurveTo(K+step*.11,k+1.6,L-step*.11,l+2,L,l);
 C.bezierCurveTo(L+step*.19,l-3,N-step*.12,n+4,N,n);
 C.bezierCurveTo(N+step*.09,n-1,P-step*.1,m-5,P,m);
 C.quadraticCurveTo(P+step*.12,m+5,B+side*8,lip-2);
 C.quadraticCurveTo(B-spread*.25,lip+4,N,n+4.1);
 C.bezierCurveTo(N-step*.21,n+7,L+step*.35,l+4,L-step*.36,l+8);
 C.quadraticCurveTo(L+step*.09,l+4.9,K,k-1.1);
 C.moveTo(B+side*14,lip-6.3);
 C.bezierCurveTo(B+side*9,lip+4,B-step*.18,lip+7,M-spread,spanY+pad*.28);
 C.bezierCurveTo(N,spanY+pad*.71,B+side*17,lip+7,B+side*14,lip-6.3);
 C.globalAlpha=shade*(.164+.078*drive);C.fillStyle=salt;C.fill();
 // The caudal fin pushes a short water wedge during each half-beat.
 // Longer ribbons are the older shed wakes, handled by flankWake.
 const surge=fan*min(10,pad*.88)*(1-(p.press||0)),tail=A-spread*(1+drive);
 C.beginPath();C.moveTo(K,k+3);
 C.bezierCurveTo(A,k+4,A+side*8,exit+surge-1,tail,exit+surge*1.33);
 C.bezierCurveTo(A,exit+surge+4,A+spread,exit+1,K,k+3);
 C.moveTo(A,exit+surge*.27);
 C.quadraticCurveTo(A-spread,exit+surge*.7+4,tail-spread*.56,exit+surge*.74-1);
 C.quadraticCurveTo(A-spread*.76,exit+surge+6,A,exit+surge*.27);
 C.globalAlpha=shade*(.27+.29*drive);C.fillStyle=salt;C.fill();
 // A few narrow glints break at the changes of slope.
 C.beginPath();C.moveTo(K-step*.19,k+4);
 C.quadraticCurveTo(K,k-2,K+step*.28,l+1.7);
 C.quadraticCurveTo(K,k+1,K-step*.19,k+4);
 C.moveTo(N-step*.19,n+1);
 C.quadraticCurveTo(N+step*.15,n-4.7-1.6*tear,P+side*4,m+1.2);
 C.quadraticCurveTo(N+step*.21,n-.78,N-step*.19,n+1);
 C.moveTo(B+side*9,lip-4);
 C.quadraticCurveTo(B,lip+4.8,P,lip+1);
 C.quadraticCurveTo(B,lip+1.8,B+side*9,lip-4);
 C.moveTo(L+step*.17,l+4.3+wave);
 C.quadraticCurveTo(L,l+.9,L-step*.42,l+6.2);
 C.quadraticCurveTo(L,l+2.1+sz,L+step*.17,l+4.3+wave);
 C.moveTo(P,lip+7);
 C.quadraticCurveTo(N,spanY+2,M-step*.24,spanY+3+tear);
 C.quadraticCurveTo(N,spanY+3.5+wave,P,lip+7);
 C.moveTo(A+spread*.38,exit);
 C.quadraticCurveTo(A-spread*.68,exit+surge,tail,exit+surge*1.28);
 C.quadraticCurveTo(A-spread*.46,exit+surge-2*sz,A+spread*.38,exit);
 C.globalAlpha=shade*(.68+.22*drive);C.fillStyle=warm;C.fill();
 C.restore();
 return true
}
// WebGL can be unavailable on low-power clients. Project the same
// circular backbone there during a turn, with the near head drawn last.
// Adjacent ribs share their end point and the gill-to-mouth span is rigid.
function flankCanvasTurn(p,yaw,scale){
 const [image,x,y,w,h]=cell(p.id),size=p.width*flankMeasure(p.id).flat;
 const arc=p.arc,s=sin(yaw),heading=cos(yaw),rib=[];
 const head=heading<0?-scale:scale;
 // A side painting has no hidden face. Limit the projected curvature
 // before the inner ribs reverse order and reveal a cut through the fin.
 const correction=.40*scale;
 const lip=.29*head,dx=.79/4;
 let a=0,b=0;
 for(let i=0;i<=5;i++){
  const u=i===5?1:dx*i,theta=(.79-u)*arc;
  const z=(1-cos(theta))/arc;
  const X=i===5?.5*head:mix((u-.5)*head,lip-heading*sin(theta)/arc+.97*s*z,correction);
  const Y=i===5?0:.21*abs(z)*scale;
  if(i){
   const start=(i-1)*dx,L=u-start;
   const overlap=i===5?0:min(.006,1.35/w);
   rib.push([(X-a)/L,(Y-b)/L,a*size,b*size,x+w*start,
    w*(L+overlap),size*(L+overlap)])
  }
  a=X;b=Y
 }
 const high=size*h/w;
 const blit=()=>{
  for(const [A,B,X,Y,l,d,m] of rib){
   C.save();C.transform(A,B,0,1,X,Y);
   C.drawImage(image,l,y,d,h,0,-high*.5,m,high);
   C.restore()
  }
 };
 blit();return blit
}
function flankNear(p,yaw,roll,opacity,reflection=0,plane=0){
 const {id,x,y,width,angle,spin}=p;
 const wet=cl(p.wet),fit=flankMeasure(id).fit;
 const axis=cos(yaw),beam=width*fit,body=abs(axis),cs=cos(angle),sn=sin(angle);
 const h=width*flankHeight[id]*.001,center=y+width*flankOffset[id]*.001*cs;
 const span=beam*(.39*body+.042)*abs(cs)+.45*h*abs(sn);
 const radius=.56*h*abs(cs)+.41*beam*abs(sn)*body+4;
 const level=center+(1-2*wet)*radius;
 const [dark,salt,warm]=flankPaint[site];
 const range=p.range||0,bow=p.bow||0;
 const shadeGain=opacity*(.165+.25*wet)*(1-.33*cl(reflection))*(1-.86*range);
 const floorY=reflection>0?plane:mix(center+h*.32,level+8,.45);
 // Reuse the same radial shadow at each compositing alpha. Canvas
 // gradients are evaluated in the transform of the fill operation.
 const tint=round(255*shadeGain*C.globalAlpha);
 const shadows=flankNear.shadows||(flankNear.shadows=[]);
 let shadow=shadows[tint];
 if(!shadow){
  shadow=shadows[tint]=C.createRadialGradient(0,0,0,0,0,1);
  shadow.addColorStop(0,'rgba(5,25,31,'+tint/255+')');shadow.addColorStop(1,'#05191f00')
 }
 C.save();C.transform(max(21,span*1.05),0,0,15+h*.157,x,floorY);
 C.fillStyle=shadow;C.fillRect(-1,-1,2,2);C.restore();
 const power=C.globalAlpha*opacity;
 if(power<=.009)return;
 const lit=gripEase(1-wet,0,.27);
 const split=wet>.006&&wet<.994;
 const film=(.442+.16*(1-wet)+.24*range)*(site===3?.94:1);
 const pressure=.74+.26*body;
 const undulation=cl(span/94),divisor=max(21,span),trough=bow*min(13,h*.11);
 // As the fin loads, the displaced water rides up the narrow root.
 // Clip both halves and the crest against this same compact wave.
 const slope=p.press?cl(beam*.17,25,77):0;
 const ridge=dx=>{
  const z=(dx-p.caudal)/slope;
  if(abs(z)>=1)return 0;
  const w=1-z*z;
  return -w*w*p.press*min(17,4+h*.127)
 };
 const fold=dx=>{
  const q=dx*axis/divisor;
  const plough=1-cl(abs(q-.69)*1.66);
  return level+undulation*(3.3*sin(dx*.036+x*.013-3.51*t)+
      1.75*sin(.068*dx+1.9*t+.031*x)+1.12*cos(dx*.121-5.44*t)-
      trough*plough*plough)+(slope?ridge(dx):0)
 };
 const origin=()=>{
  C.translate(x,y);C.rotate(angle);
  if(!swimmer&&!p.arc)C.scale((axis<0?-1:1)*(p.forespan??1),1)
 };
 const bound=width*.62+18;
 let skin;
 if(split){
  skin=new Path2D();skin.moveTo(x-bound,y-bound);
  // Uniform x spacing permits an angle-addition recurrence. Re-seed
  // each frame, retaining every original waterline sample and its phase.
  const n=Math.ceil(bound*.35),stepX=2*bound/n;
  const a=-bound*.036+x*.013-3.51*t,b=-.068*bound+1.9*t+.031*x,d=-bound*.121-5.44*t;
  const ca=cos(.036*stepX),sa=sin(.036*stepX),cb=cos(.068*stepX),sb=sin(.068*stepX);
  const cd=cos(.121*stepX),sd=sin(.121*stepX);
  let ac=cos(a),as=sin(a),bc=cos(b),bs=sin(b),dc=cos(d),ds=sin(d);
  for(let i=0;i<=n;i++){
   const u=bound*(2*i/n-1),plough=1-cl(abs(u*axis/divisor-.69)*1.66);
   skin.lineTo(x+u,level+undulation*(3.3*as+1.75*bs+1.12*dc-trough*plough*plough)+.38+(slope?ridge(u):0));
   const nextA=ac*ca-as*sa,nextB=bc*cb-bs*sb,nextD=dc*cd-ds*sd;
   as=as*ca+ac*sa;bs=bs*cb+bc*sb;ds=ds*cd+dc*sd;
   ac=nextA;bc=nextB;dc=nextD
  }
  skin.lineTo(x+bound,y-bound);skin.closePath()
 }
 // Change apparent depth only under the crest. Both portions reuse the
 // same mesh draw. A submerged leader follows the refracted jaw.
 const pressed=p.lip&&wet>.006&&gripEase(wet,0,.38);
 C.save();
 if(skin){
  const below=new Path2D(skin);below.rect(x-bound,y-bound,bound*2,bound*2);
  C.clip(below,'evenodd')
 }
 if(pressed){
  const tilt=(.041*sin(x*.017+2.7*t)+.022*port().flow)*pressed;
  const squeeze=(.122+.066*range+.047*bow)*pressed;
  const pivot=mix(level,center,gripEase(wet,.86,1));
  C.transform(1,0,tilt,1-squeeze,-tilt*pivot,squeeze*pivot);
  if(p.lip){
   const d=(p.lip.y-pivot)*gripEase(p.lip.y-fold(p.lip.x-x),-.35,3.2);
   p.lip.x+=tilt*d;p.lip.y-=squeeze*d
  }
 }
 C.globalAlpha=power*(wet<=.006?1:film);
 origin();
 const blit=!p.arc?fishArt(id,0,0,width,spin,yaw,roll,range*.16):
  swimmer?swimmer(id,0,0,width,spin,yaw,roll,range*.16,-1,p.arc):flankCanvasTurn(p,yaw,p.forespan);
 C.restore();
 const airborne=reflection*(1-gripEase(wet,.012,.153));
 if(airborne>.015&&typeof blit==='function'){
  // Only the airborne portion has a readable image in the moving facets.
  // Gather a few broad broken strokes, foreshortened towards the camera.
  C.save();
  C.beginPath();
  const at=plane+cl((plane-center)*.116,0,23);
  for(let k=0;k<5;k++){
   const dx=sin(t*3.42+k*7.1)*.13*span;
   const Y=at+1.04*k*k;
   const s=span*(.65+.25*cos(k+t*3));
   C.moveTo(x+dx-s,Y);C.quadraticCurveTo(x,Y-4,x+dx+s,Y+1);
   C.quadraticCurveTo(x,Y+2+1.3*k,x+dx-s,Y);C.closePath()
  }
  C.clip();
  C.globalAlpha=power*airborne*.34;
  C.translate(0,at+.31*center+9);C.scale(1,-.31);origin();blit();
  C.restore()
 }
 if(!split||typeof blit!=='function')return;
 // A shared crest clips the exposed scales and carries the meniscus light.
 C.save();C.clip(skin);origin();
 C.globalAlpha=power;blit();
 C.restore();
 const crest=power*lit*gripEase(wet,0,.28)*pressure;
 if(slope){
  const u=p.caudal,d=p.flowSign,L=slope*d;
  const low=fold(u-L),high=fold(u),toe=fold(u+L);
  C.save();C.translate(x+u,0);
  C.beginPath();C.moveTo(-L,low+1);
  C.bezierCurveTo(-.62*L,low,-.55*L,high,0,high-.65);
  C.bezierCurveTo(.33*L,high-1,.44*L,toe,L,toe-1);
  C.quadraticCurveTo(.22*L,toe+8,-.38*L,low+3);
  C.globalAlpha=power*p.press*.62;
  C.fillStyle=grad(0,high-2,0,(toe+low)*.5+7,warm,salt,dark+'34');C.fill();
  C.beginPath();C.moveTo(-L*.77,low);
  C.bezierCurveTo(-.54*L,low-2,-.32*L,high-4,.14*L,high-.81);
  C.quadraticCurveTo(-.22*L,high-1,-L*.77,low);
  C.globalAlpha=power*p.press*.88;C.fillStyle=warm;C.fill();C.restore()
 }
 // A steep body crosses the water at one end. Keep the highlight local
 // rather than extending a straight stripe over empty water.
 const dx=sn*(level-center)*span*span/(sn*sn*span*span+h*h*.16);
 const cross=cl(dx,-.72*span,.72*span);
 const radiusX=span*sqrt(max(.005,4*wet*(1-wet)))*h/(h+1.6*abs(sn)*span);
 if(p.lip&&range<.6&&flankWash(p,fold,origin,blit,level,center,axis,h,span,cross,radiusX,crest))return;
 C.save();
 for(let i=-3;i<=3;i++){
  const u=cross+(i*.275+.063*sin(t*3.4+i*1.7))*radiusX;
  const dim=.5+.5*cos(.093*u+t*2.8);
  const w=(.04+.135*dim)*radiusX;
  if(w<1.5)continue;
  const y0=fold(u-w),y1=fold(u+w),m=2*fold(u)-.5*(y0+y1);
  C.beginPath();C.moveTo(x+u-w,y0+.7);
  C.quadraticCurveTo(x+u,m+2.1,x+u+w,y1+.7);
  C.quadraticCurveTo(x+u,m+4.6,x+u-w,y0+.7);
  C.globalAlpha=crest*.69;C.fillStyle=dark;C.fill();
  C.beginPath();C.moveTo(x+u-w,y0);
  C.quadraticCurveTo(x+u,m-1.4,x+u+w,y1);
  C.quadraticCurveTo(x+u,m+1.65,x+u-w,y0);
  C.globalAlpha=crest*(.45+.45*dim);
  C.fillStyle=dim>.45?warm:salt;C.fill()
 }
 C.restore()
}
// In these open-mouth paintings the geometric mean of the upper and lower
// jaw lies in transparent water. Attach the leader to the painted lip.
const flankJaw={1:[0,.012],9:[-.006,-.015],29:[-.003,.011],30:[-.004,.006],33:[-.005,.004]};
function flankNose(id,width,angle,spin,yaw,roll=.145*sin(spin*.68),arc=0){
 const {mx,my,fit,flat}=flankMeasure(id);
 let headX,headY;
 if(swimmer){
  const sy=sin(yaw),cy=cos(yaw);
  // This is the projected mesh at the mouth, not the rectangular atlas
  // edge. A roll rotates its vertical offset in and out of the screen.
  // On a mahi's downturned jaw the contact is on the upper lip as
  // the flank turns inwards. At broadside use the original landmark.
  const inset=arc&&id===2?gripEase(abs(sy),.32,.73):0;
  const u=mx-.0045*inset,v=my-.0026*inset;
  const proj=width*fit/(1+.4*(u*sy+v*sin(roll)*cy));
  headX=(u*cy-v*sin(roll)*sy)*proj;
  headY=v*cos(roll)*proj
 }else{
  const span=width*flat;
  headX=(cos(yaw)<0?-1:1)*mx*span/.9;
  headY=my*span/.89
 }
 return {x:headX*cos(angle)-headY*sin(angle),y:headX*sin(angle)+headY*cos(angle)}
}
function drawNetFish(id,x,y,width,angle,spin,wet,yaw){
 // During the lift the hoop can clear the water before the bag empties.
 // Keep the belly on the local water plane until it actually rises out.
 if(play==='net'&&!landingPass.large&&landingPass.stage==='lift'){
  const center=y+width*flankOffset[id]*.001*cos(angle);
  const radius=.56*width*flankHeight[id]*.001+.41*width*flankMeasure(id).fit*abs(sin(angle))+4;
  const level=489-17*elevation(boat.x,boat.z+2.5,t);
  wet=mix(wet,cl(.5+(center-level)*.5/radius),gripEase(landingPass.timer,.015,.17))
 }
 const p={id,x,y,width,angle,spin,wet,yaw};
 const facing=abs(cos(yaw));
 flankNear(p,yaw,.145*sin(spin*.68),1-.94*gripEase(wet,.67,.99)*(1-gripEase(facing,.12,.75)));
 // Once the hoop is in reach, let the last tail beats cross its rim.
 // The displaced water stays behind after the fish is lifted.
 if(play!=='net'||!duel||gripPose.last?.f!==duel)return;
 const k=gripPose.last.flank;
 if(!k)return;
 const beat=Math.floor((spin+2.1)/pi);
 if(beat!==k.beat&&wet>.23&&facing>.56&&t>k.time){
  const span=width*flankMeasure(id).fit;
  const tail=x-.335*span*cos(yaw)*cos(angle),sign=beat%2?1:-1;
  const h=width*flankHeight[id]*.001;
  const Y=y+width*flankOffset[id]*.001+(1-2*wet)*h*.53;
  k.ripples.push({x:tail,y:Y+sign*5,axis:-cos(yaw),sign,
   gain:.64*(1-gripEase(wet,.67,1)),duration:.61,impact:false,born:t})
 }
 k.beat=beat;k.time=t;
 flankWake(k)
}

// One-frame bridge for the sea pass, which runs before the fish draw.
// A paused, changed or stale pose must never leave a wake on another cast.
function flankContact(f){
 const r=gripPose.last;
 if(!f||play!=='fight'||r?.f!==f)return null;
 const c=r.flank?.contact;
 if(!c||t-c.time>.13||t<c.time||!Number.isFinite(c.x+c.y+c.amount+c.axis+c.jet+c.lift))return null;
 return c
}
// Tail cadence, body pitch, tendency to sound, tail impulse. These are
// movement families from the fight simulation, not mass measurements.
const flankDrive=[
 [1.17,.114,.12,.68],[1.09,.083,.07,.96],[1.05,.096,.08,1],
 [.83,.144,.26,.81],[.92,.076,.13,1.13],[.88,.127,.44,.91],
 [.69,.085,.51,.73],[1.31,.129,.35,.97]
];
function gripFish(f,r){
 const id=selected,kind=f.kind,shape=flankDrive[kind];
 const k=r.flank||(r.flank={ripples:[],beat:0,air:false,time:t,pose:null,spin:r.spin,last:r.spin});
 const dt=cl(t-k.time,0,.1),flow=port().flow;
 const weight=cl(sqrt(mass)/5.8),load=cl(r.force),drag=cl(r.drag);
 const surge=cl(f.surge),phase=f.burst>0?cl(1-f.burst/f.span):0;
 const pull=f.pulls?sin(pi*cl(f.timer/.415)):0;
 const air=f.leap>0,flight=gripEase(f.leap,0,.43);
 const returning=k.air&&!air;
 if(returning)k.landing=t;
 const settling=k.landing==null?0:1-gripEase(t-k.landing,0,.60);
 const plunge=sin(pi*settling);
 // Cancel an anticipated run smoothly if the last haul tires the fish.
 const want=1-gripEase(f.next,.06,.54);
 const prep=k.prep=f.next===99?max(0,(k.prep||0)-dt*3.3):want;
 // During the start the head changes course first, while the caudal
 // peduncle is still pressing water on its original side. Let the bend
 // outlast the turn and unwind into the first propulsive stroke.
 const head=f.turn*(1-2*prep),bank=1-abs(head);
 const start=f.burst?f.span-f.burst:0;
 const driveTime=.121+.055*weight+.03*(kind===7);
 const kicking=f.burst>0&&kind!==2;
 const release=kicking?gripEase(start,0,driveTime):0;
 const thrust=kicking&&start<driveTime?4*release*(1-release):0;
 const wind=gripEase(prep,.04,.70)*(1-(kind===2?1:.42)*gripEase(prep,.73,1));
 const bend=kicking?.58*(1-release):wind;
 const arc=bend>(swimmer?.012:.088)?(f.burst?-1:1)*f.turn*bend*(2.38+.38*(kind===7)-.37*(kind===4)):0;
 const work=cl(.12+.18*load+.16*abs(f.v)+.52*surge+.22*pull+.13*drag);
 k.spin+=(r.spin-k.last)*shape[0]*(1-.14*weight+.22*work-.3*flight);
 k.last=r.spin;
 const spin=k.spin;
 const steer=f.trim*.16,coil=kind===3||kind===7?1:0;
 const side=.135+.082*sin(.61*spin)+.29*coil*surge+.065*work;
 const yaw=pi*.5-f.turn*(pi*.5-side+prep*(pi+2*side));
 const dir=cos(yaw);
 // The returning yellowfin banks in the light as pressure comes off the leader.
 // The same body motion stays visible with all action prompts switched off.
 const bankOut=f.rushing!=null&&k.release!=null?
   gripEase(f.time-k.release,-.29,.05)*(1-gripEase(f.time-k.release,.05,.76)):0
 const roll=(.193+.142*work)*sin(spin*.63)+steer+.24*flight*sin(phase*pi*2)+.36*bankOut+
  .21*coil*surge*sin(phase*ta)+.12*drag-.14*pull-.13*bend+.13*thrust;
 const pitch=dir*(shape[1]*sin(spin*.56)-.074*load-.135*pull+
  shape[2]*surge+.087*f.v/(1+abs(f.v))-.886*flight*cos(phase*pi)+.145*plunge+.052*bend-.063*thrust);
 // Line paid out is not optical depth. Retrieval, banking and the
 // species' dive response change the viewing path. A deep fish always
 // stays under the film, even in the strongest surge.
 const range=gripEase(f.r,2.5,16),near=1-gripEase(f.r,1.25,10);
 const column=max(0,(.75-.17*abs(f.angle))*f.r+.8*shape[2]*surge-.74*pull-.44*load);
 const transmission=exp(-column*flankDepth[site]);
 const contrast=(.215+.78*sqrt(transmission)+.128*work)*(1-(swimmer?.08:.34)*gripEase(bank,.37,.95));
 const opacity=cl(mix(contrast,1,flight)+.2*bankOut);
 const shapeInfo=flankMeasure(id),fit=shapeInfo.fit;
 const width=(322+182*weight)*(.73+.215*near+.047*load+.05*pull+.077*flight);
 const tip=flankNose(id,width,pitch,spin,yaw,roll,arc);
 const forespan=swimmer?1:.21+.79*abs(dir);
 if(!swimmer){
  const dx=(tip.x*cos(pitch)+tip.y*sin(pitch))*(forespan-1);
  tip.x+=dx*cos(pitch);tip.y+=dx*sin(pitch)
 }
 const surface=fy+3.1*sin(t*3.25+fx*.018)-range*.185*width*flankHeight[id]*.001;
 const h=width*flankHeight[id]*.001,c=cos(pitch),s=sin(pitch);
 const radius=.56*h*abs(c)+.41*width*fit*abs(s*dir)+4;
 const attack=cl(.404+.45*(1-near)+.74*range+.11*bank+.35*shape[2]*surge-
   .115*surge-.053*load-.094*pull+.052*sin(t*2.92)+.44*plunge+(swimmer?-.085:.08)*bank+.047*bend+.079*thrust-.31*bankOut);
 const jump=f.leap*(137+25*weight);
 const center=surface+(attack*2-1)*mix(radius,.55*h+4,flight)-jump;
 const wet=cl(.5+(center-surface)/max(1,2*radius));
 const y=center-width*flankOffset[id]*.001*c;
 let x=fx-tip.x*(.71-.24*range)+dir*(6*drag+10*surge)-12*flow;
 if(f.burst)k.release=f.time+f.burst;
 const settle=k.release==null?0:1-gripEase(f.time-k.release,0,.85);
 const carry=prep>0?-f.turn*gripEase(prep,.08,.97)*.76:
  f.turn*settle*(.76+.30*gripEase(f.burst?phase:1,0,.62));
 x+=carry*min(125,width*fit*.38);
 // The first tail impulse is not the oscillation of the line endpoint.
 // Preserve the launch direction through the loading stroke, then let
 // current and a yielding grip change the remainder of the run.
 if(f.burst&&!air){
  if(k.stroke!==f.run){
   k.stroke=f.run;k.push=k.pose?.x??x;
   k.span=[112,192,0,130,188,95,86,144][kind]*(.94+.15*weight)
  }
  const give=cl((f.scull||0)*f.turn)*cl(5*(f.giveReach||0));
  const travel=(1-(1-phase)**2)*(k.span+25*give);
  const draw=cl(f.turn*(x-k.push),-32,264);
  x=k.push+f.turn*mix(travel,draw,(kind===7||kind===3?.31:.17)*gripEase(phase,0,.44));
  k.recover=x
 }else if(k.recover!=null&&settle)x=mix(x,k.recover,settle);
 // The launch and apex share one horizontal momentum, independent of the
 // line endpoint. Carry that solution through the first re-entry frame.
 if(air){
  if(k.run!==f.run){
   k.run=f.run;k.launch=k.pose?.x??x;k.axis=f.turn;
   k.travel=min(226,116+.198*width+19*weight)
  }
  x=k.launch+k.axis*k.travel*phase*(1.035-.035*phase);
  k.reentry=x
 }else if(k.reentry!=null)x=mix(x,k.reentry,settling);
 const lip={x:x+tip.x,y:y+tip.y};
 // Evaluate the caudal root on the same arc as the mesh. Shed a wake
 // at the point that actually crossed the surface, not its later pose.
 const socket=.62,curveA=arc*socket;
 const stem=arc?.29-sin(curveA)/arc:.29-socket;
 const flex=arc?(1-cos(curveA))/arc:0;
 // Evaluate the neutral ray on the existing GPU spine at u=.17.
 // Keep the painted 2D fallback's root on its own foreshortened axis.
 const beatRay=sin(spin+shapeInfo.delay),travel=shapeInfo.bend*beatRay;
 const curl=(.043*shapeInfo.power+.005*shapeInfo.edge)*beatRay*beatRay;
 const py=shapeInfo.root+(.145+.17*shapeInfo.eel)*travel+.011*shapeInfo.edge*beatRay;
 const bendZ=travel*cos(roll)+py*sin(roll);
 const az=flex*.97+bendZ*cos(curveA)-curl*sin(curveA);
 const ax=stem+bendZ*sin(curveA)+curl*cos(curveA);
 const ay=-.24*abs(flex)+py*cos(roll)-sin(roll)*travel;
 const pr=.90*width*fit/(1-.36*(az*dir-ax*sin(yaw)));
 const flat=shapeInfo.flat*width,face=dir<0?-forespan:forespan;
 const across=swimmer?(ax*dir+az*sin(yaw))*pr:
  mix(-.33*face,.29*face+(stem-.29)*dir+.97*flex*sin(yaw),arc?.40*forespan:0)*flat;
 const ordinate=swimmer?ay*pr:(shapeInfo.root-.21*abs(flex)*forespan)*flat;
 const tailX=x+across*c+ordinate*s;
 const tailY=y+across*s-ordinate*c;
 const tailDepth=cl((tailY-surface)/(.57*h+3),-1,1);
 const tailTouch=(1-range)*(1-abs(tailDepth)*.91);
 k.tailX=tailX;k.tailY=tailY;
 // Pressure depends on the amount of caudal fin that can still reach
 // the surface. The wake stays at the old world position after release.
 const flush=(1-range)*(1-gripEase(abs(tailDepth),.38,1))*
  gripEase(wet,.025,.25)*(1-gripEase(wet,.68,.96));
 const kick=flush*thrust;
 const surfacePower=(1-range)*(1-gripEase(wet,.79,1))*(1-.75*bank);
 const p=k.pose={id,x,y,width,angle:pitch,spin,wet,yaw,range,bow:work,lip,arc,forespan};
 const loadTail=kicking?.46*(1-gripEase(start,driveTime*.5,driveTime*1.9)):.75*wind;
 const press=cl(flush*loadTail+.8*kick);
 if(press>.02){
  p.caudal=tailX-x;p.press=press;p.flowSign=dir<0?1:-1
 }
 const axis=cl(dir,-1,1),beat=Math.floor((spin+1.55)/pi);
 const flying=air&&wet<.04;
 const crash=air&&phase>.5&&lip.y>surface-5&&k.impact!==f.run;
 const skim=air&&phase<.5&&phase>.06&&tailDepth<.33&&k.exited!==f.run;
 if(dt>0){
  const wake=(x,y,axis,sign,gain,duration,impact=0)=>{
   k.ripples.push({x,y,axis,sign,gain,duration,impact,born:t})
  };
  // The first sweep rolls up water on the original side of the turn.
  // The second sweep sheds a longer, backward jet after the launch.
  if(k.turnSeed!==f.run&&prep>.21){
   k.turnSeed=f.run;
   if(tailTouch>.13&&wet>.045&&wet<.98){
    k.ripples.push({x:tailX,y:surface,axis:-f.turn,sign:-1,gain:tailTouch*.67,
     duration:.72,eddy:true,born:t})
   }
  }
  if(k.kickSeed!==f.run&&kicking&&release>.24&&kick>.058){
   k.kickSeed=f.run;
   k.ripples.push({x:tailX,y:surface,axis:-f.turn,sign:1,gain:flush*(.69+.27*shape[3]),
     duration:.84+.28*weight,jet:true,born:t,span:cl(width*fit*.41,63,187)})
  }
  if(crash||returning&&k.impact!==f.run){
   k.impact=f.run;k.hit={x:lip.x,y:surface,time:t};
   wake(lip.x,surface,dir,1,.79+.25*weight,.95,2);
   wake(lip.x,surface,-dir,-1,.56+.24*weight,1.19,1)
  }
  if(skim){
   k.exited=f.run;k.break={x:tailX,y:surface,time:t};
   wake(tailX,surface,-dir,1,.68+.26*weight,.91,1);
   wake(tailX,surface,dir,-1,.41+.18*weight,.67,1)
  }
  if(beat!==k.beat&&tailTouch>.075&&abs(dir)>.48&&!flying&&wet>.018&&wet<.995&&
     prep<.16&&(!kicking||start>.26)){
   const sign=beat%2?1:-1;
   wake(tailX,surface+sign*4.1,-dir,sign,cl(tailTouch*(.6+.65*work+.28*weight)*shape[3]),.62+.23*work)
  }
  if((f.burst>0&&k.splashRun!==f.run)||returning){
   k.splashRun=f.run;
   // The existing spray is emitted by the physics step before the next
   // paint. Seat only a just-born sheet, never the old drops in flight.
   const fan=bubbles[bubbles.length-1];
   if(fan&&t-fan.born<.054&&!fan.seated){
    fan.seated=true;
    fan.x=returning&&k.hit?k.hit.x:air?tailX:mix(fx,tailX,cl(surfacePower+flush*.64));
    fan.y=returning&&k.hit?k.hit.y:surface;
    const amp=returning?.93:air?1.42:mix(.25,1,surfacePower);
    for(const q of fan.sheets){q.width*=amp;q.rise*=amp;q.flight*=amp}
   }
  }
  k.beat=beat;k.time=t;k.air=air
 }
 const impact=k.hit?1-gripEase(t-k.hit.time,0,.45):0;
 const exit=k.break?1-gripEase(t-k.break.time,0,.37):0;
 const cx=mix(fx,x+.19*width*fit*dir,cl(surfacePower*.9));
 const origin=impact>0?k.hit:exit>0?k.break:null;
 const contact=k.contact={x:origin?.x??mix(cx,tailX,kick),y:origin?.y??surface,time:t,axis,
  lift:flying?1:flight,jet:max(surfacePower*work*cl(wet*4),kick),
  amount:cl(max(impact*1.31,exit*.84,1.26*kick,flying?0:.085+.115*load+surfacePower*work),0,1.4)};
 if(f.tandem)runPairFish(f,r);
 flankWake(k);
 if(opacity>.018)flankNear(p,yaw,roll,opacity,flight,surface);
 // At re-entry the lips can plunge before the centroid. Shorten the
 // bright leader to its actual crossing, even though the tail is airborne.
 const exposed=gripEase(surface-lip.y,-5,2)*gripEase(opacity,.09,.44);
 const hand=r[r.holder],plane=mix(surface,fy,range);
 const refracted=cl((lip.y-plane)/max(112,lip.y-hand.y),0,.6);
 const waterX=mix(lip.x,hand.x,refracted*.57);
 const anchor={x:mix(waterX,fx,range*(1-exposed)),y:mix(plane,lip.y,exposed)};
 if(exposed<.96&&opacity>.08){
  C.save();C.globalAlpha=(.48-.12*range)*opacity;
  line(anchor.x,anchor.y,lip.x,lip.y,flankPaint[site][2],1.12);C.restore()
 }
 k.entry=anchor;k.exposed=exposed;
 return anchor
}
// The short sheet curls over as it falls. The wider current keeps
// moving after the crest is gone. Both start at the same tail contact.
function flankJet(e,d,u,opacity,shear,dark,salt,warm){
 const span=e.span,reach=span*(.23+1.23*sqrt(u));
 const x=e.x+d*shear+e.axis*span*(.67*u-.25*u*u);
 const rise=max(0,d*(182+64*e.gain-511*d));
 const bank=3+reach*.133;
 C.save();C.translate(x,e.y);C.scale(e.axis*reach,1);
 // An opening V with unequal banks. Leave the middle clear for the
 // existing refracted wave surface instead of painting a solid fan.
 C.beginPath();C.moveTo(-.51,2);
 C.bezierCurveTo(.14,bank*.34,.54,bank*1.28,1.14,bank*.42);
 C.bezierCurveTo(.69,bank*1.39,.22,bank*.83,-.51,2);
 C.moveTo(-.27,0);
 C.bezierCurveTo(.06,-bank*.11,.76,-bank*1.16,.91,-bank*.34);
 C.bezierCurveTo(.68,-bank*.86,.32,-bank*.12,-.27,0);
 C.globalAlpha=.62*opacity;C.fillStyle=salt;C.fill();
 C.beginPath();C.moveTo(-.26,3);
 C.bezierCurveTo(.27,bank*.58,.43,bank*1.24,.98,bank*.73);
 C.bezierCurveTo(.47,bank*1.04,.25,bank*.38,-.26,3);
 C.moveTo(-.27,0);C.quadraticCurveTo(.51,-bank*.92,.69,-bank*.62);
 C.quadraticCurveTo(.43,-bank*.63,-.27,0);
 C.globalAlpha=.83*opacity;C.fillStyle=warm;C.fill();
 if(rise>1){
  const a=rise,b=.31+.72*u;
  C.beginPath();C.moveTo(-.24,3);
  C.bezierCurveTo(.15,-a*.23,b-.29,-a*1.07,b,-a);
  C.bezierCurveTo(b+.12,-a*.95,b-.06,-a*.27,b+.51,2);
  C.quadraticCurveTo(.18,bank*.78,-.24,3);
  C.globalAlpha=.67*opacity;C.fillStyle=grad(0,-a,0,8,warm,salt,dark+'48');C.fill();
  C.beginPath();C.moveTo(-.21,2);
  C.bezierCurveTo(.24,-a*.35,b-.22,-a*1.23,b+.064,-a*.96);
  C.bezierCurveTo(b-.13,-a*.95,b-.28,-a*.44,-.21,2);
  C.moveTo(b+.026,-a*.83);C.quadraticCurveTo(b+.15,-a*.31,b+.39,-.094*a);
  C.quadraticCurveTo(b+.21,-.15*a,b+.026,-a*.83);
  C.globalAlpha=.92*opacity;C.fillStyle=warm;C.fill()
 }
 C.restore()
}
function flankWake(k){
 if(!k.ripples.length)return;
 const [dark,salt,warm]=flankPaint[site];
 const shear=port().flow*37;
 for(let i=k.ripples.length-1;i>=0;i--){
  const e=k.ripples[i],d=t-e.born,u=d/e.duration;
  if(u>=1){k.ripples.splice(i,1);continue}
  const v=sqrt(u),opacity=gripEase(u,0,.09)*(1-u)*(1-u*.68)*e.gain;
  if(e.jet){flankJet(e,d,u,opacity,shear,dark,salt,warm);continue}
  const drift=e.impact?9:39;
  const reach=(e.impact?168:96)*(.56+.56*e.gain)*v+6;
  const Y=e.y+e.sign*(3+v*(e.impact?18:8));
  const X=e.x+d*(e.axis*drift+shear);
  if(e.impact&&u<.68)flankSpray(e,d,u,opacity);
  C.save();C.transform(e.axis<0?-1:1,0,0,e.sign,X,Y);
  if(e.eddy){
   // A shallow elliptical roll. Its front edge catches sky light and
   // the opposite bank trails off into the ambient facets.
   const w=(.82+v*.4)*reach,b=(.13+.052*e.gain)*reach;
   C.beginPath();C.moveTo(-w*.83,-b*.4);
   C.bezierCurveTo(-w*.49,b*1.51,w*.72,b*1.05,w*1.13,-b*.21);
   C.bezierCurveTo(w*.61,b*.49,-w*.25,b*.99,-w*.83,-b*.4);
   C.globalAlpha=.57*opacity;C.fillStyle=salt;C.fill();
   C.beginPath();C.moveTo(-w*.94,-b*.82);
   C.bezierCurveTo(-w*.55,b*1.48,w*.43,b*.81,w*.55,b*.07);
   C.bezierCurveTo(w*.68,-b*.57,w*.07,-b*.48,w*.036,-b*.14);
   C.bezierCurveTo(w*.30,-b*.45,w*.59,-b*.09,w*.32,b*.13);
   C.bezierCurveTo(-w*.07,b*.57,-w*.70,b*.22,-w*.94,-b*.82);
   C.globalAlpha=opacity*.78;C.fillStyle=warm;C.fill();
   C.restore();continue
  }
  // The trailing edge leaves a short sheet at each reversal. It rises
  // and collapses at its release point, independent of the next beat.
  if(!e.impact&&play==='fight'&&d<.42&&e.gain>.36){
   const charge=gripEase(e.gain,.30,.91);
   const crest=d*(97+69*charge-396*d);
   if(crest>0){
    const w=12+(.74+.38*charge)*91*d;
    const r=-e.sign*crest;
    const shine=opacity*(.49+.45*charge)*gripEase(crest,0,6);
    C.beginPath();C.moveTo(-6,2);
    C.bezierCurveTo(w*.41,1,w*.43,r*.88,w,r);
    C.bezierCurveTo(w*.87,r*.68,w*.82,1,w*1.45,3);
    C.quadraticCurveTo(w*.11,8,-6,2);
    C.globalAlpha=shine*.35;C.fillStyle=salt;C.fill();
    C.beginPath();C.moveTo(-5,2);
    C.bezierCurveTo(w*.36,1,w*.4,r-.6,w,r);
    C.bezierCurveTo(w*.62,r+1.42*e.sign,w*.51,1,-5,2);
    C.moveTo(.83*w,r*.13);C.quadraticCurveTo(w*1.18,r*.64,w*1.62,r*.42);
    C.quadraticCurveTo(w*1.23,r*.47,w*.83,r*.13);
    C.globalAlpha=shine*.84;C.fillStyle=warm;C.fill()
   }
  }
  // A tail beat sheds an alternating curved ribbon. Impact sheets break
  // into two opposing crests and drift independently of the moving fish.
  for(let j=0;j<(e.impact?2:1);j++){
   const length=reach*(j?.68:1),w=(1-u*.65)*(1.68+e.gain*3.9);
   const left=-length*(e.impact?.87:.26),right=length*(j?.71:1);
   const bend=(2+v*11)*(j?.64:1)+2.3*sin(t*5+e.x*.18);
   const b=-j*(6+v*9);
   C.beginPath();C.moveTo(left,b-bend*.75);
   C.bezierCurveTo(left*.53,b+bend*.82,right*.71,b+bend,right,b-bend);
   C.bezierCurveTo(right*.55,b+bend-w*.52,left*.12,b+bend-w*1.7,left,b-bend*.75);
   C.globalAlpha=opacity*(j?.5:.89);C.fillStyle=salt;C.fill();
   C.globalAlpha=opacity*.69;C.strokeStyle=dark;C.lineWidth=.74;C.stroke();
   C.beginPath();C.moveTo(left*.49,b+.4*bend);C.quadraticCurveTo(0,b+bend*.69,right*.54,b+.07*bend);
   C.globalAlpha=opacity*(j?.43:.92);C.strokeStyle=warm;C.lineWidth=.9+w*.32;C.stroke()
  }
  C.restore()
 }
}
// Short-lived sheets unroll from the take-off and head-entry points.
// Each rib has a different horizontal and vertical velocity, with the
// return stroke determined by gravity. No random spray points.
function flankSpray(e,d,u,opacity){
 const [dark,salt,warm]=flankPaint[site],impact=e.impact===2;
 const kick=(impact?1.18:.89)*(.71+.34*e.gain);
 const width=(19+181*d)*kick;
 const rise=max(0,d*(kick*293-486*d));
 if(rise<1)return;
 C.save();C.transform(e.axis<0?-1:1,0,0,1,e.x+d*port().flow*27,e.y+.9);
 const base=cl(opacity*1.26);
 for(let i=0;i<4;i++){
  const s=(i+.6)*.244;
  const A=width*(.13+.68*s);
  const x=A+d*(32+23*s),y=rise*(1.18-.6*s+.15*sin(e.born*8+i*3.9));
  const edge=max(0,y*(1-.97*u));
  const toe=A+.28*width;
  C.beginPath();C.moveTo(A*.62,2);
  C.bezierCurveTo(A*.8,-edge*.20,x-.152*width,-edge*.82,x,-edge);
  C.bezierCurveTo(x-.085*width,-edge*.38,toe,-1,toe+.31*width,1);
  C.quadraticCurveTo(A+.16*width,6+3*i,A*.62,2);
  C.globalAlpha=base*(.4-.036*i);C.fillStyle=i===3?dark:salt;C.fill();
  C.beginPath();C.moveTo(A*.62,2);
  C.bezierCurveTo(A*.8,-edge*.20,x-.152*width,-edge*.82,x,-edge);
  C.quadraticCurveTo(x-.106*width,-edge*.64,A*.62,2);
  C.globalAlpha=base*(.88-.11*i);C.fillStyle=i===2?salt:warm;C.fill()
 }
 C.restore()
}
function gripWater(force){
 const k=gripPose.last?.flank;
 if(!k)return;
 const warm=flankPaint[site][2];
 C.save();
 // Surface tension pins a short, moving glint to the line entry.
 const air=play==='fight'?k.exposed:0;
 const tie=play==='fight'&&k.entry?k.entry:{x:fx,y:fy};
 const pressure=cl(force);
 C.translate(tie.x,tie.y);C.rotate(.06*sin(t*3.4)+.027*port().flow);
 C.globalAlpha=(.63+.28*pressure)*(1-air);
 const left=9+9*pressure+2*sin(t*3.4),right=15+7*pressure+4*cos(6*t);
 C.beginPath();C.moveTo(-left,-2);
 C.bezierCurveTo(-4,2,4,4+2*pressure,right,-3);
 C.quadraticCurveTo(3,7+2*pressure,-left,-2);
 C.fillStyle=warm;C.fill();
 C.restore()
}
