// A snapshot is a time in a live encounter. Its record stays with this
// species. No wall-clock, extra storage key, RNG, or additional game tick.
let passageWhale=null;
function showBreach(id){
 const where=ports.findIndex(p=>p.fish.includes(id));
 const fromLog=journal&&where===tab&&ports[tab].fish[shown]===id;
 const fromNet=!journal&&play==='won'&&age>=.52&&selected===id&&duel.surfaced;
 if(passageWhale||!(fromLog||fromNet)||paused||crossing||mission||rubbing||folio||cove||bay||!visible())return;
 const mark=whaleMark(id);
 if(!mark)return;
 const rec=fromNet?duel.surfaced:mark;
 passageWhale={where,id,rec,fromLog,at:0,hold:null,still:null,lock:performance.now()+220};
 hit=[];invalidate()
}
function breachCount(i){
 return ports[i].fish.filter(id=>whaleMark(id)).length
}
function doubleCount(i){
 return ports[i].fish.filter(id=>whaleMark(id)&&historyBook[id].twin===1).length
}
function whaleNote(id){
 if(!whaleMark(id)||crossing||mission)return;
 const done=historyBook[id].twin===1;
 tx((done?'再拍双鲸':'去拍跃鲸')+(lastControl==='keys'?'   W':'  ›'),200,362,31,'#923b25',brush);
 line(105,390,293,390,'#943d277f',1.6);
 tx('双鲸印   '+doubleCount(tab)+' / 9',200,421,23,ink);
 button(200,375,262,120,()=>showBreach(id))
}
function whaleCall(f){
 if(!f?.surfaced||age<.15)return;
 const u=(age+.04)%6.5;
 C.save();C.globalAlpha=gripEase(age,.15,.66);
 C.translate(1087,site===0?362:393);C.scale(.265,.265);
 const pose=breachPose(u,false,site);
 pose.x-=503;pose.y-=pose.edge;pose.edge=0;
 paintBreachAnimal(pose,site,u,true);
 C.restore();
 if(age<.52)return;
 const x=1168,y=158,hot=button(x,186,338,146,()=>showBreach(selected));
 tideWash(x,y,239,89,.44);inkSeal(x-117,y-1,33,'鲸');
 tx('拍跃鲸'+(lastControl==='keys'?'  W':'  ›'),x,y,pocketHUD()?41:34,hot?gold:ivory,brush)
}
function whaleAt(a,key){
 if(!a||a.still||a.hold!==null||performance.now()<a.lock||!visible())return;
 a.hold=key;invalidate()
}
function whaleOff(a,key,commit){
 if(a.hold!==key)return;
 a.hold=null;
 if(commit&&visible()&&!a.still)snapBreach(a);
 invalidate()
}
function whaleKey(a,k){
 if(k==='Escape'){if(a.still)whaleAgain(a);else closeBreach();return}
 if(k==='KeyW'){closeBreach();return}
 if(k==='KeyM'){muted=!muted;unlock();return}
 if(a.still){
  if(k==='KeyR')whaleAgain(a);
  if(k==='KeyS')saveBreach(a);
 }else if(k==='Space'||k==='Enter')whaleAt(a,k)
}
function closeBreach(){
 if(passageWhale.still)passageWhale.still.width=0;
 passageWhale=null;hit=[];invalidate()
}
function whaleAgain(a){
 if(!a.still||performance.now()<a.lock)return;
 a.still.width=0;a.still=null;a.hold=null;a.at=.50;a.lock=performance.now()+170;
 hit=[];invalidate()
}
function saveBreach(a){
 if(!a.still||performance.now()<a.lock)return;
 const link=document.createElement('a');
 link.download=ports[a.where].n+'·'+catalog[a.id][0]+'·'+(a.double?'双鲸同跃':'听潮')+'.png';
 link.href=a.still.toDataURL('image/png');document.body.appendChild(link);link.click();link.remove()
}
function snapBreach(a){
 if(a.still||performance.now()<a.lock)return;
 const c=document.createElement('canvas');
 c.width=3840;c.height=2160;
 a.double=bothLeaping(a);
 const before=C;
 try{
  C=c.getContext('2d',{alpha:false});
  C.scale(8/3,8/3);C.lineCap='round';C.lineJoin='round';C.imageSmoothingQuality='high';
  whaleSeascape(a,true)
 }finally{C=before}
 a.still=c;a.lock=performance.now()+310;
 a.unsaved=false;
 if(a.double&&whaleMark(a.id)){
  historyBook[a.id].twin=1;
  a.unsaved=!write()
 }
 hit=[];invalidate()
}
function bothLeaping(a){
 return [false,true].every(calf=>breachPose(a.at,calf,a.where).high)
}
// Velocities in m/s projected into the scene. Pitch follows angular
// momentum, not the velocity vector. Water, wake and flipper share u.
function breachPose(at,calf,i){
 const u=(at%6.5-(calf?3.01:2.62))*.652;
 const k=calf?.36:.745;
 const px=calf?55:53;
 const h=calf?1.91:2.88;
 const vy=9.81*u;
 const rise=px*(h-4.905*u*u);
 const direction=calf?-1:1;
 const x=(calf?1167:494)+direction*px*(calf?1.40:2.08)*u;
 const edge=(calf?511:551)+4.8*sin(at*2.18+(calf?.42:0))+2.2*sin(at*3.12);
 const angle=-.69+.95*cl(u,-.49,1.09)+.032*(i-1);
 const phase=(calf?2.67:.32)+.72*u;
 const y=edge-rise;
 return {x,y,edge,phase,direction,k,u,calf,angle,vy,high:rise>(calf?49:84)}
}
function breachWash(x,y,k,u,flank,index){
 if(u<0||u>2.38)return;
 const surface=inkPalette[index],crest=index===3?'#b7dcff':'#fff8d9',foam=index===3?'#6ab6d2':'#ccebe1';
 const pulse=gripEase(u,0,.17)*(1-gripEase(u,.62,2.31));
 C.save();C.translate(x,y);C.scale(k*flank,k);
 C.globalAlpha*=pulse;
 const width=125+sqrt(u)*183;
 for(let j=0;j<6;j++){
  const a=width*(.51+j*.111);
  C.beginPath();C.ellipse(0,j*.7,a,a*.116,.018*sin(u+j),j*.81+u,j*.81+u+3.84);
  C.strokeStyle=j%2?crest+'c2':surface[3]+'a9';C.lineWidth=1.21+1.57*sin(j+1)**2;C.stroke()
 }
 // The lead edge fans out under gravity. Paint the hollow behind
 // the crest with two translucent washes and torn, tapered highlights.
 for(const d of [1,-1]){
  C.save();C.scale(d,1);
  const h=cl(1.88*u-.94*u*u);
  const span=76+191*gripEase(u,0,1.49);
  for(let b=0;b<3;b++){
   const sharp=b===0,light=b===2;
   const level=(d>0?114:139)*h*(1-.21*b);
   const edge=(j)=>{
    const p=j/35;
    return [(p-.18)*(span+41*b)+10*sin(1.148*j+2*u+b),
     -level*(.82*(1-p)*(.79+.17*cos((j+u*2)*.45+b))+.16*sin(pi*p)+.16*sin(j*1.29+d+b+u))-.6]
   };
   C.beginPath();C.moveTo(-64,4);
   for(let j=0;j<36;j++){
    const [x,y]=edge(j),r=1+j%5;
    C.quadraticCurveTo(x-16,y+r*3,x,y);
    C.quadraticCurveTo(x-4,y+9,x+6,y+9+r)
   }
   C.lineTo(span+28,16);C.lineTo(-62,14);C.closePath();
   C.fillStyle=grad(0,-level-5,0,16,crest+'f2',foam+(light?'eb':'bd'),surface[3]+(sharp?'69':'8a'),surface[4]+'00');C.fill()
  }
  for(let j=0;j<18;j++){
   const z=j*2.3691+d;
   const rise=u*(187+64*cos(z))-142*u*u;
   if(rise<1)continue;
   const x0=9+j*4.3+u*(98+74*sin(z));
   const len=(17+39*cos(z)**2)*cl(rise/56);
   C.beginPath();C.moveTo(x0,-rise);
   C.quadraticCurveTo(x0-8,-rise+.16*len,x0-16,-rise+len);
   C.quadraticCurveTo(x0-13,-rise+.17*len,x0,-rise);
   C.fillStyle=j%2?foam+'bd':crest+'e4';C.fill()
  }
  for(let j=0;j<9;j++){
   const z=u*1.72+j*1.2;
   const len=(1+.38*cos(z))*(61+j*9),x=j*13-36+19*cos(z);
   C.save();C.translate(x,4+j*2.44+7*sin(z));C.scale(len*.008,1);
   path('M-72 0 C-33 -13 18 -6 57 -7 Q39 -5 14 -2 Q52 -2 117 2 Q18 2 -17 1 Q5 -1 22 -3Z',j%3===0?surface[5]+'9c':foam+'bb');C.restore()
  }
  C.restore()
 }
 C.restore()
}
function paintBreachAnimal(q,i,at,small=false){
 const {x,y,edge,k,u,angle,phase,direction:d}=q;
 if(u< -1.81||u>2.42)return;
 const [paper,,sun,a,b,dark,deep,ray]=inkPalette[i];
 const main=()=>{C.translate(x,y);C.scale(d,1);C.rotate(angle);baleenPaint(C,0,0,k,phase,i,q.calf)};
 const x0=x-u*(q.calf?77:110.24)*d;
 
 const early=gripEase(u,-1.72,-1.08)*(1-gripEase(u,-.83,-.3));
 C.save();
 if(early){
  C.save();C.globalAlpha*=early;
  for(let n=0;n<5;n++){
   const spread=(80+n*49+26*sin(u*7+n))*k;
   oval(x0,edge+n,spread,spread*.105,n%2?paper+'84':deep+'5c',2.4)
  }
  C.restore()
 }
 const under=gripEase(u,-1.6,-.94)*(1-gripEase(u,.84,1.7));
 if(under>0&&y<edge+620*k){
  C.save();C.globalAlpha*=under*.44;
  oval(x,edge+18,377*k,28*k,deep+'88',0,-.04);
  if(!small){
   C.save();C.translate(0,edge*1.44);C.scale(1,-.44);
   C.beginPath();C.rect(-50,edge-432,1550,427);C.clip();
   C.globalAlpha*=.31;main();C.restore()
  }
  C.restore();
  C.save();C.beginPath();C.moveTo(-1500,-1400);C.lineTo(2000,-1400);C.lineTo(2000,edge);
  for(let n=100;n>=-100;n--){
   const px=n*18;
   C.lineTo(px,edge+3.6*sin(.028*px+at*3.8)+3.1*cos(.063*px-at*3))
  }
  C.closePath();C.clip();
  main();C.restore()
 }
 // Small sheets running off the belly. Terminate each stroke
 // at the moving contact plane, and stop after landing.
 if(!small&&u>-.92&&u<.85){
  const alpha=gripEase(u,-.92,-.47)*(1-gripEase(u,.2,.84));
  C.save();C.globalAlpha*=alpha;C.translate(x,y);C.scale(d*k,k);
  for(let j=0;j<26;j++){
   const g=j*1.71+phase,v=-256+j*16+11*cos(g);
   const fall=64+28*cos(g*2.21)+22*sin(2*u+j*.85);
   const xx=v*cos(angle)-fall*sin(angle),yy=v*sin(angle)+fall*cos(angle);
   const travel=cl((edge-y)/k-yy,0,120);
   const len=min(travel,(77+61*cos(j*4.25))*gripEase(u,-.82,-.13));
   if(len<8)continue;
   C.beginPath();C.moveTo(xx,yy);
   C.quadraticCurveTo(xx-2,yy+len*.39,xx-14,yy+len);
   C.quadraticCurveTo(xx-2,yy+len*.35,xx+2.25,yy);
   C.fillStyle=grad(xx,yy,xx,yy+len,paper+'00',paper+'90',a+'0b');C.fill()
  }
  C.restore()
 }
 breachWash(x0-d*184*k,edge,k*1.14,u+1.09,d,i);
 breachWash(x0+d*138*k,edge+3,k*1.43,u-.47,-d,i);
 C.restore()
}
function whaleTide(a){
 const at=a.at,i=a.where,[paper,,sun,wash,tide,dark,deep,ray]=inkPalette[i];
 const glint=i===3?'#b5ecff':'#fff3bb';
 for(let j=0;j<9;j++){
  const y=461+j*45;
  const drift=at*1.14+.63*j;
  const wave=x=>y+(10+2*j)*sin(x*.0071+drift)+7*sin(x*.0102-drift*1.7)+4*cos(x*.0031+drift);
  const shape=new Path2D();shape.moveTo(-21,wave(-21));
  for(let x=-20;x<=1480;x+=20)shape.lineTo(x,wave(x));
  const face=new Path2D(shape);face.lineTo(1500,900);face.lineTo(-40,900);face.closePath();
  C.fillStyle=grad(0,y-14,0,y+116,tide+(j<3?'05':'33'),dark+'60',deep+'99');C.fill(face);
  C.strokeStyle=grad(0,0,W,0,wash+'16',wash+'8b',glint+'a0',wash+'88',wash+'1b');
  C.lineWidth=1.38;C.stroke(shape);
  for(let n=0;n<8;n++){
   const x=(n*307+j*163)%1700-108;
   C.save();C.translate(x,wave(x)+2);C.rotate(Math.atan((wave(x+1)-wave(x-1))*.5));
   C.scale(.39+.58*sin(x+.55*at)**2,.38+.46*cos(n*1.52+drift)**2);
   path('M-119 6 Q-72 0 -2 0 T127 9 Q59 8 15 4 Q-39 0 -119 6',grad(-98,0,99,2,wash+'00',glint+'99',wash+'00'));C.restore()
  }
 }
}
function whaleSeascape(a,print){
 const i=a.where,u=a.at;
 const [paper,mist,sun,wash,sea,dark,deep,ray]=inkPalette[i];
 const plate=[bg,fogArt,oceanArt,moonArt][i];
 C.save();C.drawImage(plate,0,0,1440,810);
 const sky=i===3?paper:deep;
 for(let j=0;j<6;j++){
  const x=(162+j*64+u*19)%1700,y=98+33*sin(j*.77+u*.28);
  C.save();C.translate(x,y);C.rotate(.24*sin(u+j));C.scale(1,.75+.44*sin(u*3.8+j));
  path('M-15 -5Q-6 -5 0 0Q6 -4 18 -6Q6 -2 1 4Q-4 -1 -15 -5',sky+'bc');C.restore()
 }
 rect(0,405,W,405,grad(0,405,0,810,deep+'00',sea+'31',deep+'97'));
 whaleTide(a);
 paintBreachAnimal(breachPose(u,true,i),i,u);
 paintBreachAnimal(breachPose(u,false,i),i,u);
 // A bright, travelling lip over the submerged reflection.
 for(let j=0;j<6;j++){
  const y=568+j*39;
  const p=j*.59+u*1.57;
  const rim=new Path2D();rim.moveTo(-22,y);
  for(let x=-22;x<1500;x+=18)rim.lineTo(x,y+11*cos(x*.013-p)+8*sin(x*.0062+p*.7));
  rim.lineTo(1500,851);rim.lineTo(-22,851);rim.closePath();
  path(rim,grad(0,y-14,0,y+28,wash+'43',sea+'39',deep+'11',deep+'00'));
 }
 if(print){
  rect(0,639,1440,180,grad(0,639,0,813,deep+'00',deep+'a2',deep+'ce'));
  C.save();C.translate(1341,93);
  for(const [j,ch] of [...(a.double?'双鲸同跃':'海上听潮')].entries())inkText(ch,0,j*47,46,sky,brush);
  inkSeal(0,202,38,'海');
  C.restore();
  inkText(ports[i].n+'   ·   '+catalog[a.id][0]+'   '+a.rec.kg.toFixed(2)+' kg    ·    提线 '+a.rec.cm+' 厘米',720,739,31,ivory,kai)
 }
 C.restore()
}
function whaleView(a){
 const deepShade='#041b27',locked=!!a.still,keys=lastControl==='keys',small=pocketHUD();
 if(locked)C.drawImage(a.still,0,0,W,H);else whaleSeascape(a,false);
 const text=small?38:29;
 rect(0,0,W,139,grad(0,0,0,139,'#041d2aae','#051c2d69','#04192200'));inkText(a.fromLog?'‹  鱼谱':'‹  鱼获',123,54,text,ivory);
 button(123,51,242,101,closeBreach);
 
 if(locked){
  const title=a.double?(a.unsaved?'双鲸同跃  ·  仅记本局':'双鲸同跃    ·    本港 '+doubleCount(a.where)+' / 9'):'看浪头，两头鲸一起跃起时再拍';
  inkText(title,720,55,text,ivory);
  
  action(keys?'再拍   R':'再拍一次',183,733,235,()=>whaleAgain(a));
  action(keys?'保存   S':'保存图片',1256,733,239,()=>saveBreach(a),true)
 }else{
  const together=bothLeaping(a);
  const verb=keys?'按住空格':'按住水面';
  inkText(ports[a.where].n+'    ·    等双鲸同跃',720,55,text,ivory);
  rect(0,528,1440,282,grad(0,528,0,810,deepShade+'00',deepShade+'88',deepShade+'ed'));
  inkText(a.hold!==null?'松开拍下':together?'拍下来！':keys?'按空格拍照':'点水面拍照',720,683,small?49:43,together?gold:ivory,brush);
  inkText(a.hold!==null?'慢镜中    ·    等两头鲸都跃起':verb+'放慢，松开拍下',720,746,text,ivory)
 }
}
