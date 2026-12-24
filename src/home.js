// A visit runs on its own clock. Looking at an old catch never advances a fight,
// consumes a landing, changes the streak or awards another fish.
// A quiet invitation over the water once a real pod has visited this harbor.
function soundCall(){
 const r=sounding();if(!r)return;
 if(!glow)soundDolphin();
 const hot=button(1121,351,550,191,soundTrip);
 shade(1234,403,227,78,.73);
 const n=r.marks.length;
 tx((touchHints()?'':'E   ')+(r.goal?'按住跟海豚':'与豚潜游')+'   ›',1234,382,33,hot?gold:ivory,brush);
 tx(r.goal?'三层寻鱼    '+n+' / 3':'带三条鱼游一程',1233,425,28,gold)
}
function soundDolphin(){
 // Keep the water and the sky clear of stale marks on the cached title.
 C.save();C.beginPath();C.rect(788,251,648,224);C.clip();
 const u=(t+.51)%3.53-.61;
 if(u<1.39){
  porpoise(964,405,.489,u,1.13,362,1,true)
 }else{
  const a=(u-1.39)/1.53;
  C.globalAlpha=sin(pi*cl(a))*.74;
  const b=1031-143*a;
  oval(b,407,33+31*a,4+5*a,'#dffff355',1.2);
  oval(b,407,33,6,'#0b3b4688')
 }
 C.restore()
}
function diveWithPod(){
 const r=sounding();
 if(!r||r.goal||r.marks.length!==3||bay||!['title','won'].includes(play))return;
 openBay(site);
 if(!bay)return;
 bay.pilot={x:654,y:345,vx:80,vy:0,head:1,face:1,yaw:0,yawVel:0,pitch:0,phase:0,order:[],beat:0};
 bay.focus=r.marks[0];
 const starts=[[305,215],[1128,324],[412,551]];
 bay.fish=r.marks.map((id,i)=>{
  const [x,y]=starts[i];
  return {id,x,y,hx:x,hy:y,w:[236,253,282][i],turn:i===1?pi:0,dir:i===1?-1:1,phase:i,tilt:0,joined:false}
 });
 bay.freezeUntil=performance.now()+400;
 hit=[];invalidate()
}
function inviteShoal(a,from){
 const m=a.pilot,z=a.lure;
 if(!m||!z)return;
 for(const q of a.fish){
  // Curiosity lasts for the full visit. A fast swipe that crosses a fish
  // between displayed frames counts even if its end point is further away.
  if(q.joined)continue;
  const dx=z.tx-from.x,dy=z.ty-from.y;
  const f=cl(((q.x-from.x)*dx+(q.y-from.y)*dy)/(dx*dx+dy*dy||1));
  if(Math.hypot((from.x+f*dx-q.x)*.65,from.y+f*dy-q.y)>87)continue;
  q.joined=true;q.greet=a.clock;
  a.focus=q.id;m.order.push(q.id);
  const tone=[494,622,831][m.order.length-1];
  pluck(tone,.048,.67,tone*1.5,(q.x-720)/920)
 }
}
function leadShoal(a,dt){
 const m=a.pilot,z=a.lure,u=a.clock;
 const k=z?cl((z.until-u)*.68):0;
 const toX=mix(697+161*sin(.46*u),z?.x??720,k);
 const toY=mix(338+51*sin(.86*u),z?.y??360,k);
 m.vx=apr(m.vx,cl((cl(toX,472,968)-m.x)*2.2,-334,334),5.1,dt);
 m.vy=apr(m.vy,cl((cl(toY,278,451)-m.y)*2.4,-181,181),4.6,dt);
 m.x+=m.vx*dt;m.y+=m.vy*dt;
 m.phase+=dt*(2.53+.008*Math.hypot(m.vx,m.vy));
 if(abs(m.vx)>34)m.face=Math.sign(m.vx);
 const target=m.face===1?0:pi;
 m.yawVel=apr(m.yawVel,cl((target-m.yaw)*9,-5.2,5.2),24,dt);
 m.yaw=cl(m.yaw+m.yawVel*dt,0,pi);
 m.head=cos(m.yaw);
 m.pitch=apr(m.pitch,Math.atan2(m.vy,321),6.5,dt);
 // Approach in three different depth planes. The far fish passes above
 // the back, with the deeper pair holding station below the pectoral fin.
 const ids=m.order;
 for(let i=0;i<3;i++){
  const q=a.fish[i],j=ids.indexOf(q.id);
  const bob=sin(u*1.61+i*2);
  let x=q.hx+63*sin(u*.53+.7*i),y=q.hy+32*bob;
  if(j>=0){
   // The tail and the lower follower occupy separate depth bands,
   // including when the player steers into either lower corner.
   const lateral=[167,-393,-101][j];
   x=m.x+lateral*m.head+23*sin(.86*u+i);
   y=m.y+[-157,10,171][j]+bob*13;
   if(j===1&&abs(m.head)<.92)y-=139*(1-abs(m.head)/.92);
   if(j===0)y=max(148,y)
  }
  x=cl(x,162,1278);y=cl(y,147,577);
  const speed=cl((x-q.x)*2.35,-487,487),vy=cl((y-q.y)*2.64,-273,273);
  q.x+=speed*dt;q.y+=vy*dt;
  q.tilt=apr(q.tilt,cl(vy*.00137,-.33,.33)*cos(q.turn),6.6,dt);
  if(abs(speed)>51)q.dir=Math.sign(speed);
  else if(q.joined)q.dir=m.face;
  q.turn=apr(q.turn,q.dir>0?0:pi,6.2,dt);
  q.phase+=dt*(2.8+Math.hypot(speed,vy)*.021)
 }
}
function dolphinTurn(bend,beat,sky,yaw){
 // Project the spine and the transverse axes independently. The nose gets
 // closer as the neck, far flipper and trailing flukes pass behind it.
 const ca=cos(yaw),c=abs(ca),s=abs(sin(yaw)),f=1-c;
 C.save();if(ca<0)C.scale(-1,1);
 if(s<.008){dolphinShape(bend,beat,sky);C.restore();return}
 const a=1-.54*abs(bend),tip=16*bend+6*beat,roll=.66*bend-.34*beat;
 const lift=x=>x<0?.00258*x*x*a+(x< -45?tip*((x+45)/69)**2:0):a*(x<70?.00133*x*x:.278*x-12.9);
 const [sun,silver,slate,deep,tide,shell]=[
  ['#fff3cf','#c4c0ba','#657789','#172d42','#5d9c9c','#edd9c2'],
  ['#fffcee','#d5e3e8','#6e91a4','#142f46','#559eaa','#e2f3e6'],
  ['#ffe4af','#deab9e','#79697a','#212c47','#648e91','#f8c8a4'],
  ['#d1ffff','#8cccdc','#427497','#091c36','#448d99','#a4dad6']
 ][sky];
 // Curves are expressed in stations along the body and in the transverse
 // plane. Preserve the distance between the roots of the paired flippers.
 function contour(color,side,front){
  const p=new Path2D;
  for(let i=0;i<side.length;i+=2){
   const x=side[i];
   side[i]=c*x+f*front[i];side[i+1]=c*(side[i+1]+lift(x))+f*front[i+1]
  }
  p.moveTo(side[0],side[1]);
  for(let i=2;i<side.length;i+=6)p.bezierCurveTo(side[i],side[i+1],side[i+2],side[i+3],side[i+4],side[i+5]);
  p.closePath();if(color){C.fillStyle=color;C.fill(p)}return p
 }
 function paint(x,y,w,h,k,tint){
  C.save();C.translate(x,y);C.rotate(k);C.scale(w,h);
  const g=C.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,tint);g.addColorStop(1,tint.slice(0,7)+'00');
  C.fillStyle=g;C.fillRect(-1,-1,2,2);C.restore()
 }
 const z=.9+.2*roll;
 C.save();C.translate(-109*c,c*(8+lift(-109))+f*(-23+10*beat));C.rotate((-.42*a-.46*bend+.14*beat)*c);
 function blade(side){
  const p=new Path2D,far=side>0;
  const v=side*42*s,edge=far?-13:17;
  const X=(x,w)=>x*c+v*w,Y=(y,d)=>z*y*c+d*f;
  p.moveTo(6*c,-4);
  p.bezierCurveTo(X(far?-6:-11,.37),Y(far?-13:-3,-6),X(far?-29:-20,.86),Y(far?-21:4,-5),X(far?-37:-41,1),Y(edge,-12));
  p.bezierCurveTo(X(-41,1.09),Y(edge+3,-14),X(-27,1.05),Y(far?-12:19,9),X(-20,.09),Y(far?.6:13,9));
  p.quadraticCurveTo(X(-10,.07),Y(far?2:9,8),4*c,3);p.closePath();
  path(p,grad(0,far?-15*c-9*f:-9*f,0,11,slate,deep,slate));
  C.save();C.clip(p);
  paint(X(-20,.56),Y(far?-14:7,-4),24,4,(far?.27:-.4)*c-side*.15*f,silver+'a8');C.restore();
 }
 blade(1);blade(-1);C.restore();
 // Dorsal crest. Its narrow leading ridge stays visible head-on.
 const dorsal=contour(grad(-31*c,-54,-20*c,-17,slate,deep,deep,slate),
  [-45,-15,-27,-22,-24,-24,-25,-34,-26,-42,-37,-49,-44,-49,-49,-49,-46,-53,-41,-54,-17,-59,-9,-31,12,-29,25,-28,28,-22,36,-20],
  [-5,-22,-4,-29,-4,-31,-3,-36,-3,-41,-2,-43,-1,-45,-1,-46,0,-47,1,-45,3,-40,3,-34,4,-29,4,-27,5,-24,5,-22]);
 C.save();C.clip(dorsal);
 paint(-30*c,-47,21,10,.14*c,silver+'80');
 contour(sun+'ae',[-44,-52,-14,-61,-17,-33,10,-29,-13,-32,-11,-57,-44,-52],
  [-1,-44,-1,-46,0,-46,1,-44,1,-42,0,-43,-1,-44]);
 C.restore();
 function fin(far){
  const d=far?1:-1,angle=(far?-.26+.34*roll:.08+.15*beat-.13*bend)*c;
  C.save();C.translate((far?61:54)*c+d*23*s,(far?12+lift(61):8+lift(54))*c+12*f);
  C.rotate(angle);
  // The outside edge leads and the tapered tip follows the bank.
  const X=(x,r)=>x*c+d*r*s;
  const h=(far?.806+.22*roll:.98-.2*roll)*c+(.92+.14*beat)*f;
  C.scale(far?1-.24*c:1,h);
  let p=new Path2D;p.moveTo(X(10,-5),3);
  p.bezierCurveTo(X(12,6),20,X(-10,30),38-10*f,X(-30,43),40-7*f);
  p.bezierCurveTo(X(-36,45),40-7*f,X(-32,43),35-6*f,X(-30,38),33-10*f);
  p.bezierCurveTo(X(-20,29),24-7*f,X(-14,18),13-7*f,X(-14,8),7-3*f);
  p.bezierCurveTo(X(-13,6),-5,X(3,-4),-3,X(10,-5),3);
  if(far){
   // At the bow both fins present the same foil. Subdivide the far
   // leading edge at its midpoint to match the near fin's tip and root.
   const q=(l,r)=>mix(l,r,cl(1-c*2.3));
   const g=X(-16,-5),v=X(7,9),o=X(-8,1),end=X(-27,43);
   const i=X(8,18),b=end+9,h=14-3*f;
   p=new Path2D;p.moveTo(q(g,-5),q(4,3));
   p.bezierCurveTo(q(X(-20,6),6),20,q(end-5,30),q(36,28),end,33);
   p.bezierCurveTo(q((end+b)/2,45),q(28,33),q((end+2*b+i)/4,43),q((79+h)/4,29),q((end+3*b+3*i+v)/8,38),q((106+3*h)/8,23));
   p.bezierCurveTo(q((b+2*i+v)/4,29),q((27+2*h)/4,17),q((i+v)/2,18),q((h+4)/2,6),q(v,8),4);
   p.bezierCurveTo(q((v+2*o)/3,6),q(-4/3,-5),q((g+2*o)/3,-4),q(-4/3,-3),q(g,-5),q(4,3))
  }
  path(p,grad(0,-3,0,36,deep+'00',deep,slate,deep));
  C.clip(p);paint(X(-13,23),23,25,4,-.63*(c-d*f),tide+'9c');
  if(!far){C.globalAlpha*=c;contour(silver+'95',[10,6,7,20,-12,36,-31,39,-7,36,11,10,10,6],
   [-1,10,-12,21,-20,27,-38,31,-18,27,-2,11,-1,10])}
  C.restore()
 }
 fin(true);
 fin(false);
 const body=contour(null,[-113,8,-110,2,-96,-1,-78,-6,-50,-15,-32,-27,-1,-29.1,
   19,-30.6,53,-25.8,74,-24.7,90,-24.7,106,-20.7,111,-9,
   113,-5,113,-3.65,116,-3.72,120,1,117,12,108,14.5,
   93,21,81,22,68,24,38,29.1,15,31,-7,26,-32,21,-45,16,-66,13,
   -86,10,-97,13,-108,12,-111,11.7,-114,10,-113,8],
  [-32,0,-32,-9,-28,-20,-23,-24,-17,-30,-9,-33,0,-33,
    9,-33,17,-30,23,-24,28,-20,32,-9,32,0,
    32,3,32,5,31,9,29,17,25,24,18,28,
    12,32,5,33,0,33,-5,33,-12,32,-18,28,-24,24,-27,19,-29,14,
    -30,11,-31,8,-31.6,5,-32,2,-32,1,-32,0]);
 C.save();C.clip(body);
 C.save();C.translate(11*c,83);C.scale((1.69+.69*(1-a))*c+.54*f,1);
 const dome=C.createRadialGradient(0,0,53,0,0,117);
 for(const [j,col] of [[0,shell],[.1,tide],[.31,'#315568'],[.46,deep],[.566,deep],[.806,slate],[.89,silver],[.963,deep],[1,sun]])dome.addColorStop(j,col);
 C.fillStyle=dome;C.fillRect(-133,-122,274,108);C.restore();
 paint(-102*c,6+lift(-102),57*c+12,21,(-.5*a-.43*bend)*c,deep+'c0');
 paint(-89*c,3+lift(-89),38*c+8,9,(-.46*a-.31*bend)*c,slate+'d2');
 paint(-24*c,-3,41,23,-.68*c,slate+'87');
 contour(grad(3,7,0,34,tide+'05',shell+'55',shell+'bd'),
  [-104,11,-52,3,-27,17,-5,11,19,7,28,1,50,7,83,15,86,2,110,4,119,4,124,5,141,1,152,20,102,27,19,40,-36,31,-80,17,-104,11],
  [-33,9,-22,10,-19,9,-12,7,-4,4,4,4,12,7,19,9,22,10,33,9,33,9,34,9,35,11,35,26,30,35,0,37,-30,35,-35,26,-33,9]);
 paint(67*c,(13+lift(67))*c+19*f,58*c+28*f,18,.15*a*c,shell+'bb');
 C.save();C.globalAlpha*=c;
 contour(tide+'40',[-88,8,-53,8,-2,0,24,4,-8,5,-42,10,-88,8],
  [-31,9,-27,11,-24,18,-21,21,-26,18,-29,12,-31,9]);C.restore();
 contour(sun+'b5',[-100,2,-57,-13,-33,-29,3,-28,-35,-24,-49,-13,-100,2],
  [-31,0,-31,-17,-14,-35,0,-32,-16,-31,-26,-20,-31,0]);
 const hx=91*c,hy=lift(91)*c;
 paint(hx+4*c,hy-6,39*c+34*f,23,.11*c,deep+'ee');
 paint(hx,hy-20,19+3*f,8+5*f,.26*c,silver+'bc');
 paint(hx+8*c,hy+10,39*c+21*f,14,-.23*c,shell+'f4');
 paint((3+26*bend)*c,-21,50*c+13*f,5,.025*c,sun+'94');
 contour(sun+'cb',[74,-24.1,90,-26,104,-19,110,-11,100,-23,89,-21,74,-24.1],
  [-16,-22,-10,-30,10,-30,16,-22,10,-27,-10,-27,-16,-22]);
 contour(sun+'ac',[-8,-28,12,-31,36,-27,62,-25,38,-26,19,-29,-8,-28],
  [0,-32,14,-35,31,-17,31,0,26,-20,16,-31,0,-32]);
 paint(39*c-20*s,13+lift(39),23,11,-.36*c,deep+'b3');
 C.save();C.globalAlpha*=f;paint(39*c+20*s,13+lift(39),23,11,.36*c,deep+'b3');C.restore();
 C.save();C.globalAlpha*=c;
 contour(tide+'63',[-53,14,-19,15,-8,25,22,18,4,24,-31,17,-53,14],
  [-31,9,-27,11,-24,18,-21,21,-26,18,-29,12,-31,9]);
 contour(sun+'b5',[-27,-24,-10,-23,1,-23,25,-24,8,-22,-9,-21,-27,-24],
  [-23,-21,-16,-25,-5,-26,10,-25,3,-24,-9,-27,-23,-21]);C.restore();
 C.restore();
 // A curved rostrum occludes the opposite cheek at three-quarter view.
 const j=lift(119)*c;
 // Keep the mandibular pad inside the cheek in profile, round it as it
 // appears in front of the melon. The mouth line wraps around the beak.
 contour(grad(118*c,-5+j,(118-5*a)*c,13+j,slate,slate,deep+'bd',shell,tide),
 [104,4,109,4,112,-3,114,-4,123,-3.86,134,-3.4,136.8,.1,
  138.4,1.2,137,2,138,2.4,141.6,4.6,138.8,8,132,9.5,
  121,11.6,117,11.4,107,14.5,105,13,103,7,104,4],
 [-13,5,-9,4,-10,-4,0,-4,10,-4,9,4,13,5,
  13,5,12,6,10,7,9,11,6,12,0,12,
  -6,12,-9,11,-10,7,-12,6,-13,5,-13,5]);
 paint(121*c,j+.3,13*c+9*f,4,.26*a*c,silver+'a2');
 paint(105*c,j+5,19*c+8*f,7,.13*a*c,slate+'af');
 C.save();C.globalAlpha*=c;paint(104*c,j+5,11,7,.15,slate+'b1');C.restore();
 contour(sun+'9e',[114,-3.4,122,-4,129,-2,136,0,129,-2.7,123,-2,114,-3.4],
  [-8,1,-4,-4,4,-4,8,1,5,-2,-5,-2,-8,1]);
 contour(shell+'85',[106,9,109,1,126,7,139,2,135,11,114,7,106,9],
  [-11,5,-10,6,10,6,11,5,9,12,-9,12,-11,5]);
 contour(deep,[101,4.2,108,0,122,5.6,138,1.2,130,6,108,2,101,4.2],
  [-15,5,-12,5,12,5,15,5,12,7,-12,7,-15,5]);
 contour(sun+'9c',[119,5.6,128,5,134,4,139,3,133,6,127,6,119,5.6],
  [-9,7,-5,8,5,8,9,7,7,9,-7,9,-9,7]);
 function eye(far){
  const d=far?1:-1,x=92.4*c+d*21.5*s,v=hy+.9;
  C.save();C.globalAlpha*=far?cl(1-3.7*c):1;
  paint(x,v,9,5,-.1,deep+'ea');
  oval(x,v+2.7,3,.45,silver+'67',0,-.22*c);
  oval(x,v,2.35-.53*s,1.54,'#061421',0,-.16*c);
  oval(x+.6*c,v-.76,.61,.35,sun+'d8');C.restore()
 }
 eye(false);if(c<.28)eye(true);
 C.save();C.clip(body);C.globalAlpha*=cl(3*c);fin(false);C.restore();
 C.restore()
}
function drawLeader(a,photo){
 const m=a.pilot,u=a.clock;
 C.save();
 C.translate(m.x,m.y+6*sin(m.phase));
 C.rotate((m.pitch+.048*sin(m.phase))*m.head);
 const s=1.68+.13*cos(u*.66);
 C.scale(s,s);
 C.globalAlpha=.975;
 dolphinTurn(.49*sin(m.phase-.75),sin(m.phase),a.port,m.yaw);
 C.restore();
 if(photo||a.clear)return;
 for(const q of a.fish){
  if(q.joined){
   const e=u-q.greet;
   if(e<.78){
    C.save();C.globalAlpha=cl(1-e/.78);
    oval(q.x,q.y,57+132*e,37+45*e,gold,2.3);
    C.restore()
   }
  }else{
   const b=q.y-59+4*cos(u*3.14);
   C.save();C.translate(q.x,b);C.rotate(pi/4);
   rect(-5,-5,10,10,gold);C.strokeStyle='#ffefbea6';C.lineWidth=1.6;
   C.strokeRect(-9,-9,18,18);C.restore()
  }
 }
}
function pilotView(a){
 const n=a.pilot.order.length;
 tx(a.photo?'潜游合影    ·    2880 × 1620':n===3?'三鱼相随    ·    拖动水面换构图':(touchHints()?'划过带金标的鱼，邀它同行':'划过鱼身或按 1、2、3 邀鱼')+'    '+n+' / 3',720,667,29,n===3?gold:ivory);
 if(a.photo){
  action('再拍一次',209,735,256,()=>{if(performance.now()>a.freezeUntil)bayAgain()});
  action('保存图片',1229,735,257,()=>{if(performance.now()>a.freezeUntil)saveBay()},true)
 }else{
  const f=a.fish.find(q=>q.id===a.focus);
  tx(catalog[f.id][0],211,735,catalog[f.id][0].length>6?31:35,ivory,brush);
  action(touchHints()?'拍 下 来':'拍下来   空格',720,740,271,()=>{if(performance.now()>a.freezeUntil)snapBay()},n===3);
  action('回 港',1231,737,212,()=>{closeBay();reset()})
 }
}
function bayGoal(n){
 return n<3?'再钓 '+(3-n)+' 种，见海龟':n<6?'再钓 '+(6-n)+' 种，见蝠鲼':n<9?'再钓 '+(9-n)+' 种，看鱼阵':'九种齐了   ·   银潮鱼阵'
}
function bayInvitation(){
 if(!historyBook[selected])return;
 const n=localCatch();
 const hot=button(192,390,324,115,()=>openBay(site));
 button(720,373,498,211,()=>openBay(site));
 shade(192,385,247,109,.71);
 tx('随鱼入海  ›',192,359,32,hot?gold:ivory,brush);
 tx(firstHaul()?'已钓  '+n+' / 3 种':n===3?'点这里看海龟':n===6?'看蝠鲼合影':n>3&&n<6?'本港 '+n+' / 6   ·   蝠鲼':bayGoal(n),192,404,22,gold)
}
function bayJournal(index){
 const n=localCatch(index);
 action('随鱼入海',205,760,235,()=>openBay(index),true);
 tx(ports[index].n+'    '+n+' / 9    ·    '+bayGoal(n),683,756,24,ink);
 tx('天成 '+Object.values(historyBook).filter(s=>s.clean).length+'    夺饵 '+Object.values(historyBook).filter(s=>s.mark).length+'    长收 '+longCount(),1201,756,22,ink)
}
function openBay(index){
 if(bay||!localCatch(index)||paused||crossing||mission)return;
 if(play==='won'&&duel?.turtleArrival&&index===site)duel.turtleArrival=false;
 const ids=ports[index].fish.filter(id=>historyBook[id]);
 const focus=journal&&shown>=0?ports[index].fish[shown]:play==='won'?selected:ids[0];
 const slot=ids.indexOf(focus);
 if(slot>0)ids.unshift(ids.splice(slot,1)[0]);
 const n=ids.length,rich=n>=6;
 const starts=n===1?[[520,376]]:n<4?[[506,418],[996,481],[333,240]]:
 [[617,437],[1010,462],[237,356],[902,576],[312,552],[1175,344],[579,584],[743,325],[1201,567]];
 const fish=ids.map((id,i)=>{
  const [x,y]=starts[i],sign=[1,-1,1,-1,1,-1,-1,1,-1][i];
  const size=cl(1+.103*Math.log(catalog[id][1]+.29),.9,1.23);
  const span=(i===0?(rich?350:n===1?494:458):rich?215:n>=4?234:275)*size;
  return {id,x,y,homeX:x,homeY:y,span,w:span,vx:sign*(42+5*(i%4)),vy:0,phase:i*2.17,turn:sign>0?0:pi,sign,tilt:0,depth:0,offset:Math.asin((i%4-1.3)*.28),front:i===0?1:0}
 });
 bay={port:index,fish,clock:0,lure:null,pointer:null,photo:null,clear:false,trail:[],focus:ids[0],
  active:null,freezeUntil:0,from:journal?'鱼谱':play==='won'?'鱼获':'回港'};
 pluck(394,.039,.58,263);hit=[];invalidate()
}
function closeBay(keepSea=false){
 if(!bay)return;
 if(bay.photo)bay.photo.width=0;
 bayExitAt=performance.now()+300;bay=null;if(!keepSea)gardenSea.release();hit=[];invalidate()
}
function turtleAt(a){
 const u=a.clock,deep=a.fish.length>=6;
 return {x:1008-49*sin(.69*u),y:deep?207+19*cos(.72*u):241+29*cos(.72*u),w:deep?332:430}
}
function canTrailTurtle(a){
 return a&&!a.pilot&&!a.clear&&!a.photo&&a.fish.length>=3&&!pathReady(a.port)
}
// A tap scouts a new school. Only an uninterrupted hold takes the first fish.
function trailTurtle(key){
 const a=bay;
 if(!canTrailTurtle(a)||performance.now()<a.freezeUntil)return;
 const p=a.port,guide={...turtleAt(a),key,clock:a.clock,leaving:a.fish};
 closeBay(true);journal=false;shown=-1;openCove(sightGoal(p));
 cove.escort=guide;
 pluck(392,.05,.8,587,-.26);pluck(659,.035,1.1,988,.22)
}
function bayNext(){
 const a=bay;if(!a||a.photo||performance.now()<a.freezeUntil)return;
 const goal=bayDestination(a);
 closeBay();
 if(journal){journal=false;shown=-1}
 if(goal.moonPort){
  reset();site=tab=goal.site;
  if(localCatch()>=3)openBay(site);
  hit=[];invalidate();return
 }
 if(goal.moonTrip){
  beginLesson(goal);
  earlyGrip(dragID==null?'KeyN':dragID);
  return
 }
 if(play==='won'&&riding(lesson)&&!lesson.branch&&goal.site===site&&!folioReady()){
  act(1);return
 }
 beginLesson(goal)
}
function bayPoint(pointer,x,y,down=false){
 const a=bay;
 if(a?.inkSea){inkTouch(a,pointer,x,y,down);return}
 if(!a||a.photo)return;
 if(a.clear&&down){a.clear=false;invalidate();return}
 if(down){
  a.pointer=pointer;
  let found=null,score=1;
  for(const q of a.fish){
   const dx=(x-q.x)/max(64,q.w*.45),dy=(y-q.y)/max(53,q.w*.21);
   if(dx*dx+dy*dy<score){found=q;score=dx*dx+dy*dy}
  }
  if(found)a.focus=found.id
  pluck(found?658:523,.039,.5,found?885:659,cl((x-720)/730,-1,1))
 }
 const X=cl(x,216,1224),Y=cl(y,183,577);
 moonTrail(a,down||!a.moonFrom?{x,y}:a.moonFrom,x,y);
 a.moonFrom={x,y};
 const from=down||!a.lure?{x:X,y:Y}:{x:a.lure.tx,y:a.lure.ty};
 if(!a.lure||(down&&a.pilot))a.lure={x:X,y:Y};
 Object.assign(a.lure,{tx:X,ty:Y,until:a.clock+3.7});
 a.active=a.clock;
 if(a.pilot)inviteShoal(a,from)
}
function bayKey(k){
 const a=bay;if(!a)return;
 if(a.inkSea){inkKey(a,k);return}
 if(k==='KeyK'&&moonCove(a)){openInkSea(a);return}
 if(k==='Escape'||k==='KeyU'||k==='KeyH'){
  if(a.clear)a.clear=false;else closeBay();return
 }
 if(k==='KeyM'){muted=!muted;unlock();return}
 if(k==='KeyC'){a.clear=!a.clear;return}
 if(k==='KeyT'&&canTrailTurtle(a)){trailTurtle(k);return}
 if(a.photo){
  if(k==='KeyS')saveBay();
  if(k==='KeyR')bayAgain();
  return
 }
 if(k==='Space'||k==='Enter'){if(performance.now()>a.freezeUntil)snapBay();return}
 if(k==='KeyI'&&moonCove(a)&&moonPorts()===4){showSeasons();return}
 if(a.pilot&&/^Digit[1-3]$/.test(k)){
  const q=a.fish[Number(k.at(-1))-1];bayPoint(null,q.x,q.y,true);return
 }
 if(moonCove(a)&&/^Digit[1-3]$/.test(k)){
  const q=moonPose(a,Number(k.at(-1))-1);bayPoint(null,q.x,q.y,true);return
 }
 if(k==='KeyN'){if(!a.pilot)bayNext();return}
 const move={ArrowRight:[153,0],ArrowLeft:[-153,0],ArrowDown:[0,99],ArrowUp:[0,-99]}[k];
 if(move)bayPoint(null,(a.lure?.tx??720)+move[0],(a.lure?.ty??392)+move[1],true)
}
// Fish prefer different lanes and approach a hand in short, damped bursts.
// Neighbours inside the forward ellipse slow the leader's followers first.
function bayStep(dt){
 const a=bay;if(a.photo)return;
 if(a.inkSea){inkStep(a,dt);return}
 const u=a.clock+=dt,n=a.fish.length,z=a.lure;
 if(z){
  if(a.pointer!=null)z.until=u+3.7;
  z.x=apr(z.x,z.tx,11,dt);z.y=apr(z.y,z.ty,11,dt);
  const last=a.trail.at(-1);
  if(!last||Math.hypot(z.x-last.x,z.y-last.y)>6)a.trail.push({x:z.x,y:z.y,t:u});
  if(u>z.until)a.lure=null
 }
 while(a.trail.length&&u-a.trail[0].t>.62)a.trail.shift();
 if(a.pilot){leadShoal(a,dt);return}
 const k=z?cl((z.until-u)*.8):0,moons=moonCove(a);
 for(let i=0;i<n;i++){
  const q=a.fish[i],j=q.id,preferred=j===a.focus,scale=q.span/300;
  const stride=.53+.09*(j%4),phase=u*stride+q.offset;
  const boundary=n>4?98:198;
  const side=[1,-1,1,-1,1,-1,-1,1,-1][i];
  let tx=q.homeX+boundary*sin(phase)*side+45*sin(.67*u+i);
  let ty=q.homeY+28*sin(.46*u+i)+19*sin(phase*1.09+j);
  if(z){
   // The lead turns towards the moving patch of light. Each neighbour
   // keeps its own station in the water column on the way over.
   const dx=z.x-q.x,face=abs(dx)<60?q.sign:Math.sign(dx);
   if(preferred){
    tx=mix(tx,z.x-face*q.span*.37,k);
    ty=mix(ty,z.y+9*sin(u*2.71),k)
   }else{
    const px=q.homeX+(z.x-720)*.61;
    const py=q.homeY+(z.y-410)*.48;
    tx=mix(tx,px+43*sin(phase),k);
    ty=mix(ty,py+27*sin(i+.84*u),k)
   }
  }
  let ax=0,ay=0;
  for(const other of a.fish){
   if(other===q)continue;
   const rx=(q.w+other.w)*.46,ry=rx*.35+23;
   const x=(q.x-other.x)/rx,y=(q.y-other.y)/ry;
   if(abs(x)>1.05||abs(y)>1.05)continue;
   const d=Math.hypot(x,y)||.001,avoid=max(0,1.06-d)/d;
   const steer=other.id===a.focus?1.7:preferred?.40:1;
   ax+=x*avoid*442*steer;ay+=y*avoid*428*steer
  }
  // Keep the upper water clear of fish at both companions' shoulder lines.
  if(n>=3){
   const behind=cl(1-abs(q.x-(1008-43*sin(.69*u)))/305);
   const wing=n>=6?cl(1-abs(q.x-(355+41*sin(.63*u)))/273):0;
   ty=max(ty,205+behind*(n>=6?198:243),196+wing*218)
  }
  if(moons)[tx,ty]=moonStage(a,i,tx,ty,k);
  const goalX=cl(tx,q.span*.40+12,1428-q.span*.40);
  const goalY=cl(ty,158,614-q.span*.044);
  const vmax=(z?301:153)*cl(scale,.77,1.27);
  const dx=cl((goalX-q.x)*1.97+ax,-vmax,vmax),dy=cl((goalY-q.y)*2.8+ay,-137,137);
  q.vx=apr(q.vx,dx,3.18,dt);q.vy=apr(q.vy,dy,3.51,dt);
  q.x=cl(q.x+dt*q.vx,q.w*.34+12,1428-q.w*.34);q.y=cl(q.y+dt*q.vy,156,619-q.w*.045);
  if(q.sign*q.vx< -27&&u>.69)q.sign*=-1;
  const face=(q.sign>0?0:pi)+sin(phase)*.21;
  q.turn=apr(q.turn,face,9,dt);
  q.tilt=apr(q.tilt,cl(q.vy*.0027,-.34,.34)*q.sign,4.3,dt);
  q.depth=.5+.5*cos(.84*u+i*1.7);
  q.front=apr(q.front,preferred?1:0,3.2,dt);
  q.w=q.span*(.87+.16*q.depth)*(1+q.front*(i===0?.04:.31));
  q.phase+=dt*(2.37+j%3*.41+Math.hypot(q.vx,q.vy)/q.w*6.8)
 }
}
function bayRing(a){
 const z=a.lure;if(!z)return;
 const opacity=cl(z.until-a.clock);
 C.save();C.globalAlpha=opacity;
 const trail=a.trail;
 for(let i=1;i<trail.length;i++){
  const q=trail[i],prev=trail[i-1],f=cl(1-(a.clock-q.t)/.62);
  C.globalAlpha=.72*f*opacity;
  line(prev.x,prev.y,q.x,q.y,'#ffe6a5',1.8+2.7*f)
 }
 C.translate(z.x,z.y);
 for(let i=0;i<2;i++){
  const f=(a.clock*1.08+i*.5)%1;
  C.globalAlpha=(1-f)*opacity*.75;
  oval(0,0,12+51*f,10+42*f,'#faefb8',1.6,-.28)
 }
 C.globalAlpha=opacity;
 oval(0,0,7,7,'#fff5cb');
 C.restore()
}
function bayScene(a,photo=false){
 const n=a.fish.length,u=a.clock;
 gardenSea(C,u,a.port);
 if(n===9)bayShoal(a);
 if(n>=6)drawManta(C,355+41*sin(.63*u),240+14*sin(.86*u),352,u,1,a.port,-.06);
 if(a.pilot)drawLeader(a,photo);
 else if(n>=3){
  const q=turtleAt(a);
  drawSeaTurtle(C,q.x,q.y,q.w,u,-1,a.port,.04);
 }
 for(let i=n-1;i>=-1;i--){
  const q=i<0?a.fish.find(f=>f.id===a.focus):a.fish[i];
  if(i>=0&&a.focus===q.id)continue;
  C.save();C.translate(q.x,q.y);C.rotate(q.tilt);
  const haze=a.pilot?(q.joined?.027:.111):(i<0?.02:.104)+.12*(1-q.depth);
  if(!swimmer){C.scale(cos(q.turn),1);C.globalAlpha=1-haze}
  fishArt(q.id,0,0,q.w,q.phase,q.turn,.066*sin(q.phase*.62),haze);
  C.restore()
 }
 moonCurtain(a);
 if(!photo)bayRing(a)
}
function snapBay(){
 const a=bay;if(!a||a.photo)return;
 const canvas=document.createElement('canvas'),prev=C;
 canvas.width=2880;canvas.height=1620;
 try{C=canvas.getContext('2d',{alpha:false});C.scale(2,2);a.exporting=true;bayScene(a,true)}
 finally{a.exporting=false;C=prev}
 a.photo=canvas;a.clear=false;a.pointer=null;
 a.freezeUntil=performance.now()+360;hit=[];pluck(933,.042,.47,1224);invalidate()
}
function bayAgain(){
 if(!bay?.photo)return;
 bay.photo.width=0;bay.photo=null;bay.clear=false;bay.scroll=false;
 bay.freezeUntil=performance.now()+360;hit=[];invalidate()
}
function saveBay(){
 const a=bay;if(!a?.photo)return;
 const link=document.createElement('a');
 link.download=a.scroll?'潮生·四海同辉.png':'潮生·'+ports[a.port].n+(a.pilot?'·与豚潜游.png':a.litAt!=null?'·海月同游.png':'·归海.png');link.href=a.photo.toDataURL('image/png');
 document.body.appendChild(link);link.click();link.remove()
}
function drawBay(){
 const a=bay,n=a.fish.length;
 if(a.inkSea){inkView(a);return}
 C.save();
 if(a.scroll&&!a.clear){
  rect(0,0,W,H,grad(0,0,0,H,'#0b3037','#225451','#08212a'));
  C.drawImage(a.photo,144,31,1152,648);
  button(720,347,1152,648,()=>{a.clear=true;invalidate()})
 }else if(a.photo)C.drawImage(a.photo,0,0,W,H);else bayScene(a);
 if(a.clear){button(720,405,1440,810,()=>{a.clear=false;invalidate()});C.restore();return}
 if(!a.scroll){
 rect(0,0,W,138,grad(0,0,0,138,'#001427d6','#001d2700'));
 rect(0,589,W,221,grad(0,589,0,810,'#051a2500','#031b2adc','#031824fc'));
 tx('‹   '+a.from,119,54,28);button(119,54,213,96,closeBay);
 tx(ports[a.port].n+(a.pilot?'   ·   与 豚 潜 游':moonCove(a)?'   ·   海 月 同 游':'   ·   归 海'),720,56,35,ivory,brush);
 tx('隐去题字',1302,54,25);button(1302,54,213,96,()=>a.clear=true);
 }
 if(a.pilot){pilotView(a);C.restore();return}
 if(a.photo){
  action(a.scroll?'回到海里':'再拍一次',210,737,255,()=>{if(performance.now()>a.freezeUntil)bayAgain()});
  tx(a.scroll?'四海同辉    ·    3840 × 2160':(a.litAt!=null?'海月同游':'归海    '+n+' 种')+'    ·    2880 × 1620',720,739,25);
  action('保存图片',1230,737,260,()=>{if(performance.now()>a.freezeUntil)saveBay()},true)
 }else{
  const goal=bayDestination(a),id=a.focus;
  if(canTrailTurtle(a)){
   const q=turtleAt(a);
   const follow=()=>trailTurtle(dragID);
   button(q.x,q.y,q.w*.91,163,follow);
   button(720,649,740,79,follow);
   const prompt=lastControl==='keys'?'按住 T 跟海龟':'按住海龟';
   tx(prompt+(n<6?'，它带你钓新鱼':'，它带你去找鲸')+'   ›',720,663,32,gold);
  }else tx(n+' / 9    ·    '+bayGoal(n),720,663,27,gold);
  tx(catalog[id][0],207,715,33,ivory,brush);
  tx('最大  '+historyBook[id].max.toFixed(2)+' kg',207,759,23);
  const ask=goal.moonTrip?'钓'+layers[goal.layer]+'找水母':goal.site===a.port?(goal.name.length>6?'再钓一尾':'去钓'+goal.name):'去'+ports[goal.site].n;
  action(ask,1230,738,304,bayNext,true);
  action(touchHints()?'拍 下 来':'拍下来   空格',720,738,270,()=>{if(performance.now()>a.freezeUntil)snapBay()});
  if(moonCove(a)){
   if(moonPorts()===4){
    tideWash(1209,130,210,55,.73);
    tx(lastControl==='keys'?'四海同辉  I':'赏四海同辉  ›',1209,131,pocketHUD()?33:27,gold,brush);
    button(1209,142,314,81,showSeasons)
   }
   tideWash(720,111,425,53,.62);
   if(moonLit(a.port))inkInvitation(a);
   else tx(moonLabel(a),720,110,pocketHUD()?32:26,a.litAt!=null?gold:ivory)
  }else if(a.active==null&&a.clock<5.2){
   C.globalAlpha=cl(5.2-a.clock);
   shade(720,111,238,54,.63);
   tx(canTrailTurtle(a)?n+' 种入谱   ·   '+bayGoal(n):touchHints()?'在水里划一下，鱼会跟过来':'拖动引鱼，点鱼看纪录',720,110,24,ivory)
  }
 }
 C.restore()
}
function bayShoal(a){
 const silver=bayShoal.shape||(bayShoal.shape=new Path2D('M-26 -5 L-18 -.85 C-5 -7 9 -5 18 0 Q5 5 -17 1.5 L-25 4 L-22 .1Z'));
 const t=a.clock;
 C.save();
 for(let i=0;i<72;i++){
  const r=1-i/92,p=t*.59+i*.169,b=1+.18*sin(i*11);
  const x=706+r*511*cos(p),y=311+160*r*sin(p)+18*sin(i*4.81+t*1.56);
  C.save();C.translate(x,y);C.scale(-b*sin(p),.75+.22*cos(i));C.rotate(.23*cos(p));
  C.globalAlpha=.31+.22*cos(t*.83+i*.4);
  path(silver,'#cde9d9');
  C.restore()
 }
 C.restore()
}
