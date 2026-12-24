// The second leader rides the same swell. Only the fish renderer owns
// its delayed turn and shed vortices; no input or simulation is advanced.
function runPairFish(f,r){
 const d=f.tandem,k=r.flank,main=k.pose,id=d.id,side=d.side<0?-1:1;
 const q=k.pair||(k.pair={id,ripples:[],time:t,spin:d.phase,lastJet:t-1});
 const dt=cl(t-q.time,0,.1),power=cl(d.kick),w=cl(sqrt(d.kg)/5.8);
 // The fast kick clock drives the tail only. Follow the much slower
 // force envelope of tandemForce for heading and surfacing.
 const m=flankMeasure(id),fit=m.fit,kind=catalog[id][2];
 const phase=f.time*(2.95+.14*(kind%4))-.48;
 const range=.52*gripEase(f.r,2.5,16),near=1-gripEase(f.r,1.25,11);
 const width=min((228+85*w+34*near)*(1-.23*range)/fit,150000/flankHeight[id]);
 const h=width*flankHeight[id]*.001,span=width*fit;
 const swing=-cos(phase-1.22),turn=cl((swing+.86)/1.83);
 const yaw=-pi*.5+side*(turn*2-1)*(pi*.5+.135+.09*sin(d.phase*.53));
 const dir=cos(yaw),bank=4*turn*(1-turn);
 const arc=bank>(swimmer?.018:.09)?side*(sin(phase-1.22)>0?1:-1)*bank*2.23:0;
 q.spin=d.phase+.42*power*sin(d.phase+.4)+.19*bank;
 const spin=q.spin,roll=(.25+.2*power)*sin(.63*spin)-.21*bank;
 const angle=dir*(.094*sin(.55*spin)-.065-.175*power+.085*cos(phase));
 const a=cos(angle),b=sin(angle),forespan=swimmer?1:.21+.79*abs(dir);
 const tip=flankNose(id,width,angle,spin,yaw,roll,arc);
 if(!swimmer){
  const dx=(tip.x*a+tip.y*b)*(forespan-1);
  tip.x+=dx*a;tip.y+=dx*b
 }
 // Compress the projected span as the line sweeps under either wrist.
 // Keep the fish on its own side; solve the eye first, not the tail.
 const gap=.308*main.width*flankMeasure(main.id).fit+.388*span+44;
 const travel=gap+23*sin(phase-1.32)+19*power+52*(d.offset||0);
 const reach=side*(720-main.x)+225-max(0,tip.x*side)*.69;
 const target=main.x+side*min(travel,max(gap*.46,reach));
 const edge=span*.55+31;
 q.origin=mix(q.origin??target,target,1-exp(-dt*8.6));
 const x=cl(q.origin-.31*tip.x,edge,1440-edge);
 const depth=1-gripEase(f.time,.02,.57);
 const wet=cl(.56+.106*cos(phase)+.48*range-.32*power+.11*bank+.22*depth,.24,.94);
 const radius=.56*h*abs(a)+.41*span*abs(b*dir)+4;
 const cross=1-gripEase(side*(x-main.x)/gap,.31,.97);
 q.cross=mix(q.cross??cross,cross,1-exp(-dt*6));
 const surface=min(552,fy+42-103*q.cross+5*sin(3.1*t+.018*x)+8*sin(phase-.73)-range*19);
 const y=surface+(2*wet-1)*radius-width*flankOffset[id]*.001*a;
 const lip={x:x+tip.x,y:y+tip.y};
 const p=q.pose={id,x,y,width,angle,spin,wet,yaw,roll,lip,arc,forespan,range,bow:power};
 const root=arc?.29-sin(arc*.62)/arc:-.33,lateral=arc?(1-cos(arc*.62))/arc:0;
 const tail=x+span*.93*(root*dir+lateral*sin(yaw))*a;
 const drive=(1-gripEase(wet,.57,.93))*(1-range)*(1-.5*bank);
 const beat=Math.floor((spin+1.55)/pi);
 const push=drive*(.23*bank+.77*power);
 if(push>.03){p.caudal=tail-x;p.press=push;p.flowSign=dir<0?1:-1}
 if(dt>0){
  if(push>.38&&t-q.lastJet>.83&&abs(dir)>.66){
   q.lastJet=t;q.ripples.push({x:tail,y:surface,axis:-dir,sign:1,gain:.85*push,duration:.86+.18*w,jet:true,born:t,span:span*.42})
  }else if(q.beat!==beat&&drive>.1&&abs(dir)>.51){
   q.ripples.push({x:tail,y:surface,axis:-dir,sign:beat%2?1:-1,gain:drive*(.51+.29*power),duration:.71,born:t})
  }
  if(bank>.71&&q.bank<=.71&&drive>.12)q.ripples.push({x:tail,y:surface,axis:dir,sign:-1,gain:.54*drive,duration:.68,eddy:true,born:t});
  q.beat=beat;q.bank=bank;q.time=t
 }
 q.lip=lip;q.surface=surface;q.tailX=tail;
 flankWake(q);
 flankNear(p,yaw,roll,cl(1.08-.32*range-.27*wet-.17*depth-.11*bank),0,surface)
}

// Sample the actual loaded spline. The branch must not slide off it
// during a hand exchange, when both endpoints and both tangents move.
function runPairLine(f,r,a,b,x1,y1,x2,y2){
 const q=r.flank?.pair;if(!q?.lip)return;
 const power=cl(.72*f.tandem.kick+.28*cl((f.tandem.load||0)/2.4)),u=.548-.057*power,v=1-u;
 const at=(z,l,m,w)=>v*v*v*z+3*v*v*u*l+3*v*u*u*m+u*u*u*w;
 const x=at(a.x,x1,x2,b.x),y=at(a.y,y1,y2,b.y);
 const end=q.lip,dx=end.x-x,dy=end.y-y,free=(1-power)*(1-cl(r.force)*.69);
 const cx=x+dx*.5+port().flow*14*free,cy=y+dy*.5+free*min(39,.13*abs(dx));
 // Exact quadratic intersection, including slack hanging under load.
 const linear=cy-y,curve=dy-2*linear,z=q.surface-y;
 const split=end.y<=q.surface?1:z<=0?0:cl(z/max(.01,linear+sqrt(max(0,linear*linear+curve*z))));
 const sx=mix(mix(x,cx,split),mix(cx,end.x,split),split);
 const sy=mix(mix(y,cy,split),mix(cy,end.y,split),split);
 q.branch={x,y,u};q.line={cx,cy,sx,sy,end};
 C.save();C.lineCap='round';
 C.beginPath();C.moveTo(x,y);C.quadraticCurveTo(mix(x,cx,split),mix(y,cy,split),sx,sy);
 C.strokeStyle='#082934a8';C.lineWidth=2.6+.36*power;C.stroke();
 C.strokeStyle=site===3?'#dbf3ec':'#ffe1a5';C.lineWidth=1.31+.32*power;C.stroke();
 if(split<1){
  C.beginPath();C.moveTo(sx,sy);C.quadraticCurveTo(mix(cx,end.x,split),mix(cy,end.y,split),end.x,end.y);
  C.strokeStyle=flankPaint[site][2];C.globalAlpha=.72;C.lineWidth=1.24;C.stroke();C.globalAlpha=1
 }
 C.translate(x,y);C.rotate(Math.atan2(dy,dx));
 line(-2,0,7,0,'#142e35',5);line(-1,0,6,0,'#bb7533',3.1);
 line(.5,-1,.5,1,'#ffebb7',1.6);line(4,-1,4,1,'#ffebb7',1.6);
 C.restore()
}
