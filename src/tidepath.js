// Three schools, one destination. Input builds a short route, the ray swims
// it in simulation time. Neither seeing a school nor finding a fish pays out.
function pathReady(i=site){return localCatch(i)>=6&&sightCount(i)>=3}
function guidedMark(id){
 const r=historyBook[id];
 return sightMark(id)&&Number.isSafeInteger(r.led)&&r.led>0&&r.led<=r.sighted
}
function pairRecord(id){
 const rec=historyBook[id],base=catalog[id]?.[1];
 return guidedMark(id)&&Number.isFinite(rec.pair)&&rec.pair<=rec.max&&
  rec.pair>=base*1.42&&rec.pair<=base*1.65?rec.pair:0
}
function pairCount(i=site){return ports[i].fish.filter(pairRecord).length}

// The second visit is a choice of individuals. The lure moves on the line,
// then either the small fish takes it or the large one intercepts it.
const pairWindow=1.68,pairBite=2.55;
function pairEase(t){const f=cl(t);return f*f*(3-2*f)}
// Staging controls in canvas units. These are authored families, not measured
// species data. A predatory burst can start late and finish close to the bait
// or come out of a long oblique run. Both decelerate at the same bite time.
//                idle Hz*2pi, run-in s, arc, bank, depth, final kick
const pursuitStyles=[
 [4.96,.47, 22,.23,-17,4.2], // small pelagics: two searching flicks
 [3.29,.36,  9,.13, -6,3.8], // barracuda: line up before a short dash
 [3.68,.65,-38,.38,-12,5.1], // surface hunters: bank down from a crest
 [3.04,.58, 33,.41,  5,4.6], // bream: round approach, show the flank
 [3.43,.80,-15,.27, -4,5.7], // blue water: carry speed into the rise
 [2.32,.40, 12,.29, 29,4.7], // ambush: hold low, spring up
 [2.81,.63, 17,.48, 21,4.2], // bottom dwellers: roll into the turn
 [3.83,.56, 31,.32,  8,5.5]  // ribbon bodies: winding climb
];
// A ribbonfish and a barracuda fight alike on the line but swim differently.
const pursuitFamily=[0,1,2,3,4,5,2,5,6,7,4,6,0,0,1,2,3,3,3,2,0,5,6,7,5,4,3,6,4,1,4,1,3,4,6,5];
function chaseLure(a,dt){
 const p=a.pair,t=a.chase;
 if(p.direct&&!a.pulled&&t>=.68){
  p.lift=t;a.pulled=true;p.assisted=true;
  pluck(468,.029,.44,624)
 }
 // Preserve an early upward gesture while the line is still above the water.
 // Only transmit it after the falling lure has taken up the slack.
 const lift=p.lift===null?0:max(0,t-max(.48,p.lift));
 const rise=pairEase(lift/.38);
 const lower=pairEase(t/.76);
 const x=720+31*sin(1.48*t)+port().flow*38;
 const y=-18+lower*(408+13*sin(3*t))-rise*(129+41*sin(4.4*lift)*exp(-.88*lift));
 a.vx+=(144*(x-a.x)-20*a.vx)*dt;
 a.vy+=(144*(y-a.y)-20*a.vy)*dt;
 a.x+=a.vx*dt;a.y+=a.vy*dt;
}
// Both jaws are measured in the deformed mesh's coordinate system. A lifted
// lure changes the pursuit path; it never scales or swaps a fish at contact.
function chaserPose(p,a,big){
 const t=a?.chase||0,u=p.phase+t,d=big?-p.dir:p.dir,id=p.id;
 const k=pursuitFamily[id]??catalog[id][2],s=pursuitStyles[k];
 const cadence=s[0]*(big?.91:1.16)/(1+.008*sqrt(catalog[id][1]));
 const phase=id*1.13+(big?2.08:0),r=sin(u*1.24+phase);
 const arrive=pairEase(u/(big?1.26:1.02)),cruise=pairEase((t-.12)/(big?1.59:1.43));
 const lifted=p.lift!=null,react=t-max(.48,p.lift??pairWindow);
 const rise=lifted?pairEase((react-.06)/.51):0;
 const on=a&&a.pulled===big;
 const escape=on?0:max(0,(big?t-pairWindow:react)-.065);
 const bankOut=pairEase(escape/.43),leave=pairEase(escape/(big?.96:1.05));
 // Preload the tail on approach. Spin is an integrated phase, so speeding
 // up the stroke does not jump across frames or reset when the lure moves.
 const run=s[1]*(big?1:.90),runClock=t-pairBite+run;
 const close=on?pairEase((runClock+.018)/run):0;
 const kick=on?pairEase((runClock+.13)/(run+.065)):0;
 const sweep=sin(pi*cruise),drive=sin(pi*close);
 const shimmy=k===0?sin(ta*cruise)*sweep:k===7?sin(ta*cruise+1.3)*sweep:0;
 const spin=phase+cadence*u+2.6*cruise+2.1*arrive+s[5]*kick+
            (big?rise*2.8:0)+3.6*bankOut+4*leave+.31*shimmy;
 const w=(big?648:418)*(.82+.18*arrive+.012*r+.042*cruise-.19*leave);
 const lean=big?1:-1;
 const yaw=.133*r-(big?.10:0)+s[3]*lean*(sweep-.65*drive)+.77*bankOut;
 const roll=.093*sin(spin*.71)+s[3]*lean*(sweep+.38*drive)+.29*bankOut;
 const aim=big?-.09-.26*rise:.089+.066*cruise;
 const pitch=mix(aim+.035*r+.081*shimmy+s[2]*.0035*sin(ta*cruise)
                 -lean*.074*drive,big?.96:1.12,bankOut);
 const nose=flankNose(id,w,pitch,spin,yaw,roll);
 const restX=720-d*((big?366:313)+17*sin(u*1.2+phase));
 const restY=(big?408:241)+13*r+s[4]*.6;
 const x0=720-d*(big?1070:max(483,d*(720-(p.origin?.x??restX))));
 const y0=big?490:p.origin?.y??restY;
 let x=mix(x0,restX,arrive),y=mix(y0,restY,arrive);
 if(a){
  // Hold separate lanes until the line is committed. A bank precedes the
  // retreat. Even a last-moment lift leaves the small fish a clear way out.
  // The longest snouts must still clear the hook's 36-unit timing ring
  // before commitment. Round the limit so the approach has no hard stop.
  const lane=(big?323:255)+(k===5?16:k===0?-14:0);
  const edge=(big?79:74)+nose.x-lane;
  const hold=lane+.5*(edge+sqrt(edge*edge+100));
  const gateX=720-d*hold+.59*(a.x-720);
  const gateY=(big?444-71*rise:331)+s[4];
  x=mix(mix(x,gateX,cruise)+d*11*shimmy,a.x-d*nose.x,close);
  y=mix(mix(y,gateY,cruise)+s[2]*sweep+21*shimmy,a.y-nose.y,close);
  x+=d*leave*(big?150:84);
  y+=leave*(big?507:598)
 }
 // Keep the depth channel active throughout the rise: zero haze would
 // disable depth shading in the fish shader a frame before the strike.
 const haze=.02+(big?.16*(1-rise):0)+leave*.54+.18*(1-arrive);
 const opacity=arrive*(1-pairEase((leave-.07)/.78));
 return {id,x,y,w,spin,yaw,roll,pitch,d,opacity,nose,haze}
}
function drawChasers(p,a){
 for(const big of [true,false]){
  const q=chaserPose(p,a,big);
  if(q.opacity<.006)continue;
  C.save();C.globalAlpha*=q.opacity;
  C.translate(q.x,q.y);C.scale(q.d,1);C.rotate(q.pitch);
  shade(0,q.w*.085,q.w*.55,q.w*.195,.19);
  fishArt(q.id,0,0,q.w,q.spin,q.yaw,q.roll,q.haze);
  C.restore()
 }
}
function pairLiftSign(a){
 if(a.pair.direct||a.pulled||a.chase>pairWindow||play==='bite')return;
 const fade=pairEase(a.chase/.51)*pairEase((pairWindow-a.chase)/.28);
 C.save();C.translate(a.x,a.y-102-11*sin(a.chase*5));
 C.globalAlpha=.85*fade;C.lineCap='round';C.lineJoin='round';
 C.beginPath();C.moveTo(-16,0);C.lineTo(0,-18);C.lineTo(16,0);
 C.strokeStyle='#063541';C.lineWidth=8;C.stroke();
 C.strokeStyle=gold;C.lineWidth=4.5;C.stroke();C.restore()
}
function tideChoices(){
 const ids=beginnerPath[site].map(k=>port().fish[k]);
 // Uncaught species first, then unsealed fish. Old shelves have no led field.
 const rank=id=>!historyBook[id]?0:!sightMark(id)?1:!guidedMark(id)?2:3;
 return ids.sort((a,b)=>rank(a)-rank(b)||Number(!!pairRecord(a))-Number(!!pairRecord(b))||
  (historyBook[a]?.count||0)-(historyBook[b]?.count||0)).slice(0,3)
}
function startTidepath(){
 if(!pathReady()||paused||!(play==='pool'&&cove&&!cove.photo&&!cove.clear||play==='won'&&lesson?.reef&&age>=.52))return;
 const page=cove?.page??lesson.page,watch=!!(cove?.whale||cove?.trail?.watch);
 openCove(page);
 const targets=tideChoices().map((id,j)=>({
  id,j,x:[296,720,1144][j],y:[312,467,281][j],age:0,lit:false,active:false,order:0
 }));
 const a=cove.trail={targets,watch,pair:port().fish.some(guidedMark),next:0,queue:[],id:null,dance:makeShoalDance(site),
  ray:{x:281,y:537,vx:0,vy:0,dir:1,roll:0,angle:0,phase:0},path:[],wake:0,done:0,streak:false};
 stepShoalDance(a.dance,0,0,targets,a.ray);
 pluck(294,.043,1.12,392,-.55);hit=[];invalidate()
}
function pathQueue(q,stroke=null){
 const a=cove.trail;
 if(!q||q.order||a.done)return;
 if(a.id==null)a.id=q.id;
 a.queue.push(q);q.order=a.queue.length;
 q.active=a.next===q.order-1;
 pluck([392,493.88,587.33][q.order-1],.041,.79,undefined,(q.x-720)/670);
 if(stroke&&++stroke.tagged===3)a.streak=true
}
function previewPair(a){
 return {id:a.id,phase:a.done,origin:a.queue[2],dir:a.queue[2].j===2?-1:1,lift:null,dance:a.dance}
}
function pairTouch(a,x,y){
 const p=previewPair(a);
 for(const big of [false,true]){
  const q=chaserPose(p,null,big),dx=x-q.x,dy=y-q.y;
  const u=dx*q.d*cos(q.pitch)+dy*sin(q.pitch),v=dy*cos(q.pitch)-dx*q.d*sin(q.pitch);
  if(q.opacity>.1&&Math.hypot(u/(q.w*.51),v/max(96,.00056*flankHeight[q.id]*q.w))<1)return big?2:1
 }
 return 0
}
function pathLaunch(key,x,y,direct=false){
 const a=cove.trail;
 if(a.done<.55)return;
 const id=a.id,lastClock=cove.clock;
 openCove(folioPage(id),false,false,a.pair);
 const f=cove.fish.find(f=>f.id===id);
 cove.led=id;cove.stroke=a.streak;
 if(a.pair){
  cove.pair={...previewPair(a),direct,lastClock};
  cove.x=720;cove.y=-18
 }
 if(typeof key==='number')cove.drag={key,x,y,startY:y};
 else cove.press=key;
 sightPick(f.j)
}
function pathInput(k){
 const a=cove.trail;
 if(k==='Escape'||k==='KeyH'){openCove(cove.page,a.watch);return}
 if(k==='KeyR'){startTidepath();return}
 const press=k==='Enter'||k==='Space';
 if(a.done){if(press)pathLaunch(k);return}
 if((k==='ArrowLeft'||k==='ArrowRight')&&!a.sweep&&!a.queue.length){
  const first=k==='ArrowRight'?0:2;
  a.sweep={key:k,first,tagged:0,began:cove.clock};
  pathQueue(a.targets[first],a.sweep);return
 }
 if(/^Digit[123]$/.test(k))pathQueue(a.targets[Number(k.slice(-1))-1]);
 if(press)pathQueue(a.targets.find(q=>!q.order))
}
function pathPoint(key,x,y,down){
 const a=cove.trail;
 if(a.done){
  if(down){
   const which=a.pair?pairTouch(a,x,y):0;
   if(which||abs(x-720)<381&&abs(y-377)<187||abs(x-720)<291&&y>646)pathLaunch(key,x,y,which===2)
  }
  return
 }
 if(down)cove.drag={key,x,y,tagged:0};
 const g=cove.drag;if(!g||g.key!==key)return;
 // Intersect the whole pointer segment with the schools, even at 30 Hz.
 // A stroke that starts with a tap and is lifted cannot join the next one.
 const dx=x-g.x,dy=(y-g.y)*1.27,l=dx*dx+dy*dy;
 const hits=[];
 for(const q of a.targets)if(!q.order){
  const u=q.x-g.x,v=(q.y+18-g.y)*1.27;
  const f=l?cl((u*dx+v*dy)/l):0;
  if((u-dx*f)**2+(v-dy*f)**2<177**2)hits.push({f,q})
 }
 hits.sort((a,b)=>a.f-b.f);
 for(const p of hits)pathQueue(p.q,g);
 g.x=x;g.y=y
}
function stepTidepath(dt){
 const a=cove.trail,r=a.ray,u=cove.clock;
 for(const q of a.targets){
  const j=q.j;
  q.x=296+j*424+24*sin(.58*u+2.2*j+site*.4);
  q.y=[312,467,281][j]+16*cos(.92*u+1.68*j);
  if(q.lit)q.age+=dt
 }
 if(a.done)a.done+=dt;
 const s=a.sweep;
 if(s&&a.queue.length<3&&u-s.began>=.58*a.queue.length){
  pathQueue(a.targets[s.first?2-a.queue.length:a.queue.length],s)
 }
 const q=a.queue[a.next],last=a.queue[a.next-1];
 const x=q?q.x:a.done?720+r.dir*1020:last?last.x+sin(u*.82)*84:281+76*sin(u*.71);
 const y=q?q.y:a.done?225:last?last.y+59+24*cos(u):529+15*sin(1.17*u);
 const dx=x-r.x,dy=y-r.y,dist=Math.hypot(dx,dy);
 const velocity=min(q||a.done?514:173,dist*3.24)/max(1,dist);
 r.vx=apr(r.vx,velocity*dx,5.2,dt);
 r.vy=apr(r.vy,velocity*dy,5.2,dt);
 r.x+=dt*r.vx;r.y+=dt*r.vy;
 const speed=Math.hypot(r.vx,r.vy);
 // Keep a continuous heading through a change of tack. Body roll precedes
 // the new stroke, then decays as the glide aligns with the next school.
 const theta=speed>50||q&&speed>8?Math.atan2(r.vy,r.vx):r.angle;
 const turn=Math.atan2(sin(theta-r.angle),cos(theta-r.angle));
 r.angle+=cl(turn*6,-5.7,5.7)*dt;
 r.dir=cos(r.angle)>=0?1:-1;
 r.roll=apr(r.roll,cl(turn*.37,-.43,.43),5.7,dt);
 r.phase+=dt*(.86+speed*.00133);
 if(q&&dist<52){
  q.active=false;q.lit=true;a.next++;
  const tone=[523.25,659.26,784][a.next-1];
  pluck(tone,.052,1.26,tone*.998,(q.x-720)/840);
  if(a.next===3){
   a.done=dt;hit=[];pluck(392,.036,1.73,493.88);invalidate()
  }else if(a.queue[a.next])a.queue[a.next].active=true
 }
 stepShoalDance(a.dance,dt,u,a.targets,r,a.pair&&a.done);
 a.wake+=dt;
 if(a.wake>=.032){
  a.wake=0;a.path.push({x:r.x,y:r.y,s:speed,roll:r.roll});
  if(a.path.length>32)a.path.shift()
 }
}
function tideRibbon(a){
 const list=a.path;
 if(list.length<4)return;
 C.save();
 const first=list[0],last=list[list.length-1];
 const color=grad(first.x,first.y,last.x,last.y,'#adfff000','#d2ffdf55','#aadfee00');
 if(Math.hypot(last.x-first.x,last.y-first.y)>24){
  for(const side of [-1,1]){
   const ribbon=new Path2D(),edge=[];
   for(let i=1;i<list.length;i++){
    const p=list[max(0,i-2)],q=list[i],r=list[min(i+1,list.length-1)],u=i/list.length;
    const dx=r.x-p.x,dy=r.y-p.y,d=max(1,Math.hypot(dx,dy));
    const w=sin(pi*u)*cl(q.s/310);
    const f=side*(20+41*(1-u)+q.roll*8)/d;
    const x=q.x-dy*f,y=q.y+dx*f;
    if(i===1)ribbon.moveTo(x,y);else ribbon.lineTo(x,y);
    edge.push([x-dy*3.1*w/d,y+dx*3.1*w/d])
   }
   for(let i=edge.length-1;i>=0;i--)ribbon.lineTo(...edge[i]);
   C.fillStyle=color;C.fill(ribbon)
  }
 }
 C.restore()
}
function paintTidepath(){
 const a=cove.trail,r=a.ray,u=cove.clock,done=a.done;
 C.save();gardenSea(C,u,site);
 const px=(u*49+1030)%2470-520;
 C.save();C.globalAlpha=site===3?.78:.68;
 baleenPaint(C,px,171+17*sin(.6*u),.354,.38*u,site,false);
 baleenPaint(C,px+74,101+8*sin(.7*u),.144,.38*u,site,true);
 C.restore();
 if(a.pair&&done)C.globalAlpha=1-pairEase((done-.22)/1.04);
 drawShoalDance(C,a.dance,u,false,a.pair&&done?previewPair(a):null);
 tideRibbon(a);
 for(const q of a.targets){
  if(q.lit&&q.age>1.2)continue;
  const ripple=q.lit?q.age:0,s=1+sin(2.1*u+q.j)*.044;
  C.save();C.translate(q.x,q.y);
  C.globalAlpha=q.lit?cl(1-ripple/1.2):q.order?.82:.55;
  C.rotate(.10*sin(.86*u+q.j));C.scale(s+ripple*.54,s+ripple*.97);
  C.strokeStyle=grad(-142,0,142,0,'#ffe6a12f',q.order?'#ffda84':'#cff7e7','#ffde8da6');
  C.lineWidth=q.active?3:1.8;
  C.beginPath();C.ellipse(0,0,151,68,0,.25+u*.22,5.83+u*.22);C.stroke();
  C.restore()
 }
 if(r.x>-245&&r.x<1685){
  // Use the ray's own skeleton during the full turn, including a vertical dive.
  drawManta(C,r.x,r.y,338,r.phase,1,site,r.angle+r.roll*.17,r.roll)
 }
 drawShoalDance(C,a.dance,u,true);
 if(done&&a.pair){
  C.globalAlpha=1;
  drawChasers(previewPair(a),null)
 }else if(done){
  const k=cl(done/1.14),g=k*k*(3-2*k);
  const q=a.queue[2],x=mix(q.x,720+35*sin(done),g),y=mix(q.y,373+14*cos(1.4*done),g);
  const width=mix(158,625,g);
  C.save();C.translate(x,y);C.scale(q.j===2?-1:1,1);
  shade(0,38,width*.63,width*.217,.26*g);
  fishArt(a.id,0,0,width,done*3.25,.22*cos(1.54*done),.08*sin(done*1.8),.78*(1-g));C.restore()
 }
 gardenFront(C,u,site);
 C.restore()
}
function drawTidepath(){
 const a=cove.trail,done=a.done,chosen=a.id!=null?catalog[a.id][0]:'';
 paintTidepath();
 rect(0,0,W,146,grad(0,0,0,146,'#011723ee','#07263500'));
 rect(0,589,W,221,grad(0,589,0,810,'#06182700','#031b2adb','#031823fa'));
 const back=()=>pathInput('Escape');
 tx(a.watch?'‹   回鲸湾':'‹   回鱼群',123,54,32);button(123,54,224,105,back);
 tx(a.pair&&done?'双 鱼 争 饵':'鲸 湾 寻 鱼',720,54,39,ivory,brush);
 tx(done&&a.pair?'双鱼笺  '+pairCount()+' / 9':'经过   '+a.next+' / 3',1288,54,32,gold);
 if(done){
  const gain=a.pair?(directHints()?'按住想钓的鱼，或从下方上划提饵':'按住空格钓小鱼，再按 ↑ 引大鱼'):a.streak?'一笔连游，钓起再加 120 分':'一直按住，等鱼入网再松手';
  shade(720,578,max(230,chosen.length*39),62,.59);
  tx(chosen,720,574,48,ivory,brush);
  tx(gain,720,656,32,gold);
  if(done>.55){
   C.save();C.translate(720,731);C.scale(1.66,1);
   path('M-128 -24 L-111 -27 L-125 -30 Q-52 -33 13 -31 L126 -27 L118 -19 L129 -15 L121 10 L130 18 L112 20 L122 25 Q-54 32 -128 26 L-112 21 L-128 16 L-117 -21Z','#a33d27');
   C.restore();
   tx(lastControl==='mouse'?'按住左键下钩':touchHints()?'按住下钩':'按住这里或空格下钩',720,731,36,ivory,brush)
  }
  action('再选一次',1230,731,242,()=>pathInput('KeyR'));
  return
 }
 for(const q of a.targets){
  if(q.lit)continue;
  const label=q.order?(q.active?'游向这里':'第 '+q.order+' 群'):a.id==null?catalog[q.id][0]:'';
  const prefix=touchHints()||q.order?'':q.j+1+'  ';
  if(label||prefix){
   const y=q.y+105;
   shade(q.x,y,102+17*label.length,47,.63);
   tx(prefix+label,q.x,y,label.length>6?29:33,q.order?gold:ivory,kai)
   if(a.id==null&&a.pair&&pairRecord(q.id)){
    C.save();C.translate(q.x,q.y-75);C.scale(.86,.86);seal(0,0,'双');C.restore()
   }
  }
 }
 const seeking=a.queue.length===3;
 const title=!chosen?(a.pair?'先选鱼种，再引大鱼':'先点鱼群，选想钓的鱼'):seeking?'跟着蝠鲼，寻找'+chosen:'再点 '+(3-a.queue.length)+' 群银鱼';
 const tip=!chosen?(lastControl==='mouse'?'按住左键划过三群，钓起多得 120 分':touchHints()?'也能一笔划过三群，钓起多得 120 分':'数字键选鱼，按住左或右方向键连游加 120 分'):seeking?(a.streak?'一笔连游   ·   钓起多得 120 分':'逐群点选   ·   下次一笔划完可加分'):'目标   ·   '+chosen;
 tx(title,720,676,title.length>12?39:45,ivory,brush);
 tx(tip,720,752,31,gold)
}
