// A visible feeding school and an alternative course. Only a successful
// intercept is eligible for a bigger specimen, once the line is actually set.
function offerRun(g,main){
 if(!riding(g)||g.repeatBait||g.escortBird||g.sounder||g.sculling||g.folio!=null||!known()||
    g.ternGroup&&!g.fromNet&&!g.runBook||g.rematchKg||g.schoolRun||!main)return
 if(g.current){
  boat.x=g.current.x;boat.z=g.current.z;
  main.z=boat.z+12
 }
 const n=historyBook[g.id]?.count||0;
 const sign=g.fromNet===1?-1:g.fromNet===2?1:(site+g.slot+n)%2?1:-1;
 main.x=main.base=cl(boat.x-sign*2.60,-10,10);
 const lead=cl(boat.x+sign*5.10,-10.38,10.38);
 const other={...main,x:lead,base:lead,z:boat.z+20.6,dist:21,dir:-sign,argent:true};
 g.runSea={origin:boat.x,trace:[],start:boat.z,other,main,sign,commit:null,met:false,opened:.12,until:2.07};
 boat.ports.push(other)
}
function freshWater(g=lesson){
 return play==='sail'&&g?.runSea&&g.runSea.other===boat.ports[1]&&
  !paused&&!journal&&!chart&&!crossing&&!cove&&!folio&&!rubbing&&!passageWhale&&visible()?g.runSea:null
}
function silverSide(d){
 const r=freshWater();
 if(!r||r.commit||r.sign!==d||age<r.opened||age>r.until||autopilot!==r.main)return false
 r.commit={at:age,atZ:boat.z,atX:boat.x};
 autopilot=r.other;
 return true
}
function slideSilver(key,x,y){
 const r=freshWater(),a=lesson?.waitGrip;
 if(!r||r.commit||!a||a.key!==key||key!==dragID||pinAllowed()||age<.10)return
 const origin=a.bow||(a.bow=[a.x,a.y]);
 const move=x-origin[0];
 if(abs(move)>43&&abs(move)>abs(y-origin[1])*.94) silverSide(Math.sign(move))
}
function trackSilver(s){
 const r=freshWater()
 if(!r||!r.commit||r.other!==s||autopilot!==s)return
 const error=Math.hypot(boat.x-s.x,boat.z-s.z);
 if(error>2.42||abs(boat.x-s.x)>1.65)return
 r.met=true;rigSideBait(r);
 r.gap=error;r.residual=abs(boat.x-s.x);
 r.time=age;r.length=boat.z-r.commit.atZ
}
function silverMass(raw){
 const r=lesson?.runSea;
 if(!r?.met||r.other!==boat.spot||selected!==lesson.id||!r.commit||r.rolled)return raw
 r.rolled=true;r.line=rope;
 const base=catalog[selected][1];
 // One draw. Bait, depth and species remain as chosen. Deep-feeding
 // adults occupy a different size range in this encounter.
 const value=cl((raw/base-.56)/.83);
 r.mass=base*(1.10+.53*value);
 return r.mass
}
function haulSilver(f,rec){
 const r=lesson?.runSea;
 if(!r?.met||f.idx!==selected||f.kg!==r.mass||f.silver||!f.win||f.fail||!r.rolled)return
 if(r.trace.length!==21)return;
 f.silver={kg:r.mass,side:r.sign,pivot:round((r.commit.atZ-r.start)*100)/100,trace:r.trace.slice()}
 if(!silverMark(selected)||rec.silver.kg<r.mass)rec.silver=f.silver
}
function silverMark(id){
 const s=historyBook[id];return validSilver(s?.silver,s,id)
}
function validSilver(v,s,id){
 const base=catalog[id]?.[1];
 return s&&Number.isSafeInteger(s.count)&&s.count>0&&Number.isFinite(v?.kg)&&
    Number.isFinite(v.pivot)&&v.pivot>=0&&v.pivot<=10&&Array.isArray(v.trace)&&v.trace.length===21&&
    v.trace.every(a=>Number.isSafeInteger(a)&&abs(a)<=1050)&&
    v.kg<=s.max&&v.kg>=base*1.099999&&v.kg<=base*1.630001&&(v.side===-1||v.side===1)?v:null
}
function silverCard(id){
 if(!historyBook[id]||crossing||mission)return
 const m=silverMark(id),two=m&&twinRecord(id);
 const hot=button(1190,375,304,111,()=>m?viewSilver(id):bookSilver(id));
 tx((two?'赏双鱼图':m?'赏银浪图':'去追银浪')+(lastControl==='keys'?'   Y':'  ›'),1190,351,31,hot?'#b35628':'#933d26',brush);
 line(1085,378,1296,378,'#943d277f',1.6);
 tx(two?'双鱼入谱   '+twinCount(tab)+'/9':m?m.kg.toFixed(2)+' kg    ·    本港 '+ports[tab].fish.filter(k=>silverMark(k)).length+'/9':'跟着飞跃的鱼群',1190,407,24,ink)
}
function bookSilver(id,key=null,x=1190,y=374){
 if(!journal||shown<0||paused||crossing||mission||!historyBook[id]||!visible()||ports[tab].fish[shown]!==id)return
 const g=moonCast(tab,shown)
 journal=false;shown=-1;beginLesson({...g,runBook:true})
 if(pinAllowed())earlyGrip(tapToken);
 else{
  earlyGrip(key??dragID,x,y)
  if(!chosenControl&&key==null&&lesson.waitGrip)lesson.waitGrip.easy={x,y}
 }
 hit=[];invalidate()
}
function silverHint(g){
 const r=g.runSea
 if(!r||!(play==='sail'||play==='drop'&&age<1.35&&r.met))return null
 const key=lastControl==='keys',tap=pinAllowed(),name=g.name;
 const side=r.sign<0?'左':'右';
 if(play==='drop')return ['赶上鱼群了！',layers[g.layer]+'   ·   '+baits[g.bait]+'   ·   留意上方的钩',jade]
 if(r.commit)return ['追着银浪走',name+'   ·   '+(tap?'试试一线钓两尾':'按住，试试钓两尾'),jade]
 if(age>r.until||!g.waitGrip)return null
 const verb=key?(r.sign<0?'按 ←':'按 →'):tap?'点'+side+'侧':'向'+side+'滑';
 return ['去钓'+name,verb+'追银浪，试试钓两尾',gold]
}
// Silver-sided forage fish break the water in sequence. Body and glint
// follow the tangent of the flight. A ring remains at each contact.
function silverSpray(p,x,y,scale,r){
 const glow=['#ffedb3','#e5fffb','#ffdeb1','#b7ebff'][site];
 const light=['#fff9de','#e3fffa','#fff0ba','#d3f9ff'][site];
 const sign=-r.sign,lead=!!r.commit;
 const q=age*.82,bias=lead?1:1-gripEase(age,r.until,r.until+.36)
 if(!bias)return
 C.save()
 C.globalAlpha*=bias;
 C.translate(x,y-21*elevation(p.x,p.z,t));
 C.scale(sign*scale,scale)
 const sea=grad(0,-1,0,32,glow+'10',glow+'40',glow+'00')
 oval(0,10,175,16,sea)
 for(let j=0;j<9;j++){
  const u=(q+.79+.39*j)%1,flight=.446+.012*(j%4)
  const width=38+6*(j%4),a=(j%3)*.28+.76;
  const cx=108*sin(j*2.68+.23),water=11*cos(j*1.98)+6*sin(t*2.4-j)
  const arc=u/flight,d=57+11*(j%3),h=29+7*(j%4);
  const base=cx-d,tip=cx+d;
  feedingRing(base,water,u*2.19,1,a,light)
  feedingRing(tip,water,(u-flight)*2.03,1,a,light)
  const contact=u<.35?u:u-flight
  if(contact>=0&&contact<.30){
   const a=contact/.30
   C.save()
   C.globalAlpha*=.87*(1-a)
   C.translate(u<.35?base:tip,water+2)
   C.scale(.6+a, .45+1.55*sin(a*pi))
   const foam=grad(0,-10,0,6,light,'#a1fff7d2','#5cb4bc00')
   path('M-29 2Q-7 1 -18 -9Q-4 -1 -7 -14Q-4 -8 -1 -11Q1 -18 4 -19Q0 -11 4 -6Q9 -11 16 -11Q7 -6 8 -3Q16 -7 23 -5Q13 -1 30 2Q10 11 -29 2',foam)
   C.restore()
  }
  if(arc<1){
   const px=base+2*d*arc,py=water-4*h*arc*(1-arc)
   C.save()
   C.translate(px,py);C.rotate(Math.atan2(4*h*(2*arc-1),2*d));
   C.scale(width/42,a);
   const metal=grad(0,-6,0,6,'#102e43','#39828b',light,'#88c4c5');
   const bend=sin(arc*7+j)*3;
   C.beginPath();C.moveTo(-12,0);C.quadraticCurveTo(3,-10,19,-1);C.quadraticCurveTo(11,7,-12,1)
   C.lineTo(-22,6+bend);C.lineTo(-19,bend);C.lineTo(-23,-6+bend);C.closePath()
   C.fillStyle=metal;C.fill();
   path('M-7 0Q5 -2 17 -1Q7 1 -7 0',light)
   oval(12,-1,1.4,1.4,'#0d3644')
   C.restore()
   C.save()
   C.translate(px,water+3);C.globalAlpha*=.39;C.scale(1,.14)
   path('M-18 0Q1 -14 17 0Q1 8 -18 0','#03293b')
   C.restore()
  }
 }
 C.restore()
 if(lead)return
 C.save()
 C.globalAlpha*=bias*(lead?1-gripEase(age-r.commit.at,.28,.85):1)
 const cx=cl(x+36*r.sign,120,1320),cy=y+54
 C.translate(cx,cy)
 const paper=grad(-111,0,121,0,light+'00',light+'e6',light,light+'d9',light+'00')
 path('M-123 -16Q-68 -24 100 -23L84 -19L122 -17L110 -8L119 2L97 11L115 16Q20 25 -109 20L-88 14L-121 16L-112 2L-127 -4L-95 -11Z',paper)
 tx('银 浪',0,0,pocketHUD()?37:33,'#0b444d',brush)
 C.restore()
}
