// Positions are in the 1440x810 view. Knots carry velocity, so the wrist
// can still be rising when the last minnow slips past the thumb.
const chumKnots=[
 [0,554,938,-200,-2250,.54,-.17,.23],
 [.116,475,499,15,0,.529,-.051,.437],
 [.184,509,522,0,0,.543,-.133,.382],
 [.30,448,451,-493,-1268,.414,.119,.588],
 [.403,418,387,0,0,.367,.183,.982],
 [.508,426,438,453,1051,.389,.067,.89],
 [.728,547,967,367,2041,.516,-.194,.46]
];
const chumBaits=[
 // Species, palm position, length, pitch, let go, landing, spread,
 // angular speed and two release tangents in screen units per second.
 [12,41,-47,339,-.319,.282,.813,-47,-5,-3.31,-194.5,-182.5],
 [13,56,0,342,.026,.30,.86,0,0,4.45,-2.01,18.49],
 [12,41,43,314,.29,.318,.907,47,5,-5.74,147.16,-218.76]
];
function chumWrist(a,d){
 const k=chumKnots;
 let i=1;while(i<k.length-1&&a>k[i][0])i++;
 const v=k[i-1],w=k[i],h=w[0]-v[0],u=cl((a-v[0])/h),s=u*u*(3-2*u);
 const at=j=>mix(v[j],w[j],s);
 const arc=j=>at(j)+u*(1-u)*h*((1-u)*v[j+2]-u*w[j+2]);
 const arm={x:720+d*arc(1),y:arc(2),s:at(5),a:d*at(6),o:at(7),load:.33*(1-gripEase(a,.22,.34))};
 return gripFrameArm(arm,d)
}
function chumSeed(v,a,d,arm){
 const [id,dx,dy,length,angle,letGo,impact,fan,fall,tumble]=v;
 const p=a<=letGo&&arm?arm:chumWrist(letGo,d);
 const c=cos(p.a),s=sin(p.a),x0=p.x-p.s*(d*dx*c+dy*s),y0=p.y+p.s*(dy*c-d*dx*s);
 const x1=720+d*(300+fan),y1=431+fall;
 const duration=impact-letGo,u=cl((a-letGo)/duration);
 // Ballistic motion in camera space. Forward travel changes both image
 // scale and apparent acceleration. All three trajectories share gravity.
 const depth=2.22+.0019*fan,z=1+(depth-1)*u,alpha=u*depth/z;
 // Roll off the finger pads in sequence. The outgoing tangent already
 // includes the shortened distance from the eye to the near hand.
 const slip=min(0,a-letGo)*gripEase(a-letGo,-.067,0);
 const x=mix(x0,x1,alpha)+d*slip*v[10];
 const y=mix(y0,y1,alpha)+slip*v[11]-.5*9.81*430*duration*duration*u*(1-u)/z;
 const width=p.s*length/z;
 return {id,x,y,width,angle:p.a-d*(angle+tumble*duration*u),yaw:.16+.47*sin(u*3.74+dx),roll:.19*sin(u*8+dy),u,x1,y1,elapsed:a-impact,air:a-letGo}
}
function chumRipples(x,y,u,r,d,warm,salt){
 if(u<=0||u>=1)return;
 const length=r*(.126+.874*(1-(1-u)*(1-u)));
 C.save();C.translate(x+d*u*7,y);C.scale(d,1);
 for(let k=0;k<3;k++){
  const a=.17+k*2.127+.24*u,b=a+1.64+.26*sin(k+u*3),r=length*(1-.066*k);
  C.beginPath();C.ellipse(0,0,r,.19*r,0,a,b);
  C.globalAlpha=gripEase(u,0,.105)*(1-gripEase(u,.17,1))*(.88-.119*k);
  C.strokeStyle='#0c303c9b';C.lineWidth=3.9-1.7*u;C.stroke();
  C.save();C.translate(0,-.95);C.strokeStyle=k===1?salt:warm;C.lineWidth=1.8-.9*u;C.stroke();C.restore()
 }
 C.restore()
}
function chumContact(x,y,dt,d,force,light,salt){
 if(dt<0||dt>.55)return;
 const q=dt/.55;
 const xx=x+port().flow*24*dt-d*boat.turn*45*dt,yy=y+(3+boat.speed*8.1)*dt;
 chumRipples(xx,yy,q,79*force,d,light,salt);
 const s=cl(dt/.293),h=4*s*(1-s);
 if(!h)return;
 C.save();C.translate(xx,yy);C.scale(d*force,force);C.globalAlpha=(1-s*s)*.94;
 shade(0,1,38,6,.47);
 const z=31*h,r=14+19*s;
 C.beginPath();C.moveTo(-r,2);C.quadraticCurveTo(-9,-1,-r-4,-z);
 C.quadraticCurveTo(-9,-z*.34,-4,-z*.57);C.quadraticCurveTo(3,0,r-2,-z*.85);
 C.quadraticCurveTo(10,0,r,1);C.quadraticCurveTo(5,6,-r,2);
 C.fillStyle=grad(0,-z,0,3,light,salt+'d9','#12495557');C.fill();
 C.beginPath();C.moveTo(-r,1);C.quadraticCurveTo(-8,4,1,1);C.quadraticCurveTo(8,-1,r,1);
 C.strokeStyle=light;C.lineWidth=1.64;C.stroke();
 for(let k=0;k<2;k++){
  const a=(k===0?-1:1),L=(21+22*s)*a,H=-z*(1.37+.26*k);
  C.beginPath();C.moveTo(L,H);C.quadraticCurveTo(L-6*a,H+5,L-8*a,H+11);
  C.quadraticCurveTo(L-2*a,H+7,L,H);C.fillStyle=light;C.fill()
 }
 C.restore()
}
function chumRush(q,a,d,light,salt){
 if(a<.84)return;
 for(let k=0;k<4;k++){
  const age=a-.842-.086*k,u=cl(age/.462);
  if(!u||u===1)continue;
  const side=k%2?-d:d,lean=k%2?.27:-.22;
  const arc=sin(pi*u),y=430+(k-1.5)*8+(1-u)*21+5*boat.speed*age;
  const x=720+d*(300+17*sin(3*k))-side*(131-205*u)+port().flow*age*23;
  const width=min((69+k*5)/flankMeasure(q.prey).fit,27000/flankHeight[q.prey]);
  const h=flankHeight[q.prey]*width*.001;
  const leap=k%3===0?1:.43,beat=sin(11*u+k);
  const wet=cl(1-.93*leap*arc*arc+.046*beat),roll=.32*sin(5*u+k);
  const p={id:q.prey,x,y:y+h*(wet-.5)-4*arc,width,angle:side*(lean*.63+.32*(2*u-1)),spin:7*u+k,wet};
  flankNear(p,side>0?.1:pi-.1,roll,arc*.94);
  chumRipples(720+d*(300+17*sin(3*k)),430+(k-1.5)*8+5*boat.speed*age,(u-.39)/.61,59,side,light,salt)
 }
}
function chumCast(q,seconds){
 if(!q||play!=='sail'||!(seconds>0&&seconds<1.60))return;
 const d=q.side,a=seconds;
 const [,salt,light]=flankPaint[site];
 C.save();C.lineCap=C.lineJoin='round';
 const p=a<.728?chumWrist(a,d):null,joint=p&&gripDigits(p,d);
 const finger=front=>hand(p.x,p.y,d,p.s,p.a,p.o,joint,front);
 if(p){
  joint.extend=true;
  joint.curl-=.13*joint.unfold;
  joint.ip+=.084*joint.unfold;
  finger(false)
 }
 for(const v of chumBaits){
  const b=chumSeed(v,a,d,p);
  const {elapsed:dt,x1,y1,width}=b;
  if(dt>.55)continue;
  if(dt<.063){
   const wet=gripEase(dt,-.009,.063);
   if(b.u>.59)shade(b.x,y1+3,width*.47,5,.52*gripEase(b.u,.59,.98));
   C.save();
   if(b.air<0)shade(b.x,b.y+4,width*.42,10,.39);
   C.translate(b.x,b.y+wet*8);C.rotate(b.angle);C.scale(-d,1);
   C.globalAlpha=1-wet;
   fishArt(b.id,0,0,width,1.48+b.u*.7,b.yaw,b.roll);
   C.restore()
  }
  if(dt>=0)chumContact(x1,y1,dt,d,v[7]===0?1:.79,light,salt)
 }
 if(p)finger(true);
 chumRush(q,a,d,light,salt);
 C.restore()
}
