// The catch log supplies one real fish per feeding depth. Each is the
// heaviest caught at that depth. No second save and no invented fish mass.
function inkRecords(index){
 const p=ports[index];
 if(!p||!moonLit(index))return null;
 const group=[];
 for(let level=0;level<3;level++){
  let best;
  for(const id of p.fish.slice(3*level,3*level+3)){
   const r=historyBook[id];
   if(Number.isSafeInteger(r?.count)&&r.count>0&&Number.isFinite(r.max)&&r.max>0&&(!best||r.max>best.kg))
    best={id,kg:r.max,level}
  }
  if(!best)return null;
  group.push(best)
 }
 return group
}
function inkInvitation(a){
 const key=lastControl==='keys';
 const local=a.localOnly?'本次点亮':moonPorts()+' / 4 港';
 const hot=button(720,109,518,80,()=>openInkSea(a));
 const txt=local+'    ·    '+(key?'唤鲲入画   K':'唤鲲入画  ›');
 tx(txt,720,110,pocketHUD()?35:29,hot?ivory:gold,brush);
 line(643,136,897,136,grad(643,0,897,0,'#ffda7e00','#ffe0a9bc','#ffda7e00'),1.4)
}
function openInkSea(a){
 if(a!==bay||a.inkSea||!moonCove(a)||a.clear||a.photo||performance.now()<a.freezeUntil)return;
 const fish=inkRecords(a.port);if(!fish)return;
 a.pointer=null;a.moonFrom=null;
 a.inkSea={fish,t:0,choice:-1,since:-10,last:0,seen:0,lean:0,push:0,arc:0,heave:0,x:720,y:342};
 hit=[];invalidate()
}
function returnToSea(a){
 if(a.photo){a.photo.width=0;a.photo=null}
 a.clear=false;a.inkSea=null;a.pointer=null;
 a.freezeUntil=performance.now()+250;hit=[];invalidate()
}
function inkSelect(a,i){
 const s=a.inkSea;
 if(!s||a.clear||a.photo||!s.fish[i])return;
 if(s.choice<0)s.arrived=s.t;
 s.seen|=1<<i;s.since=s.t;s.last=i;s.choice=i;
 if(s.seen===7&&s.shoal==null)s.shoal=s.t;
 s.x=280+440*i;s.y=300;
 hit=[];invalidate()
}
function inkTouch(a,key,x,y,down){
 if(a.clear){if(down){a.clear=false;hit=[];invalidate()}return}
 if(a.photo)return;
 const s=a.inkSea;
 if(down){a.pointer=key;s.trail=null}
 if(y>453&&y<669&&x>59&&x<1381){
  const i=cl(Math.floor((x-60)/440),0,2);
  if(!down&&s.trail!=null&&Math.abs(i-s.trail)===2)inkSelect(a,1);
  if(down||i!==s.choice)inkSelect(a,i)
  s.trail=i
 }
 else s.trail=null;
 if(s.choice>=0&&y<455){s.x=cl(x,180,1260);s.y=cl(y,120,450)}
}
function inkStep(a,dt){
 const s=a.inkSea;
 s.t+=dt;
 const d=s.t-s.since,shift=s.choice<0?0:cl((s.x-720)/540,-1,1);
 s.push+=(shift*.12-s.lean)*11*dt;s.push*=exp(-5*dt);s.lean+=s.push*dt;
 const rise=s.choice<0?0:cl((310-s.y)/210,-1,1)*35;
 s.heave+=(rise-s.arc)*14*dt;s.heave*=exp(-6*dt);s.arc+=s.heave*dt;
 s.beat=d>3?0:sin(pi*d/3)**2
 if(s.pending&&s.t-s.arrived>=1.55&&!a.clear)freezeInk(a)
}
function inkKey(a,k){
 const s=a.inkSea;
 if(k==='KeyM'){muted=!muted;unlock();return}
 if(k==='Escape'||k==='KeyU'||k==='KeyH'){
  if(a.clear)a.clear=false;else if(a.photo)bayAgain();else returnToSea(a);
  return
 }
 if(k==='KeyC'){a.clear=!a.clear;return}
 if(a.clear)return;
 if(a.photo){
  if(k==='KeyS')saveInk(a);
  if(k==='KeyR')bayAgain();
  return
 }
 if(/^Digit[1-3]$/.test(k))inkSelect(a,Number(k.at(-1))-1);
 if(k==='ArrowLeft'||k==='ArrowRight')inkSelect(a,s.choice<0?0:(s.choice+(k==='ArrowRight'?1:2))%3);
 if(k==='Space'||k==='Enter')s.choice<0?inkSelect(a,1):freezeInk(a)
}
function saveInk(a){
 if(!a.inkSea||!a.photo||performance.now()<a.freezeUntil||a.clear)return;
 const link=document.createElement('a'),r=a.inkSea.fish[a.inkSea.choice];
 link.download='潮生·'+ports[a.port].n+'·'+catalog[r.id][0]+'·鲲游图.png';
 link.href=a.photo.toDataURL('image/png');document.body.appendChild(link);link.click();link.remove()
}
function freezeInk(a){
 if(!a.inkSea||a.inkSea.choice<0||a.photo||a.clear||performance.now()<a.freezeUntil)return;
 if(a.inkSea.t-a.inkSea.arrived<1.55){a.inkSea.pending=true;return}
 a.inkSea.pending=false;
 const prev=C,canvas=document.createElement('canvas');
 canvas.width=3840;canvas.height=2160;
 try{
  C=canvas.getContext('2d',{alpha:false});C.scale(8/3,8/3);C.imageSmoothingQuality='high';C.lineCap='round';
  paintInkSea(a,true)
 }finally{C=prev}
 a.photo=canvas;a.pointer=null;a.freezeUntil=performance.now()+340;hit=[];invalidate()
}
function inkView(a){
 const s=a.inkSea;
 C.save();
 if(a.photo&&!a.clear){
  rect(0,0,W,H,'#0a232b');C.drawImage(a.photo,144,25,1152,648);
  button(720,345,1152,650,()=>{a.clear=true;invalidate()});
  action('再拍一次',210,737,235,()=>{if(performance.now()>a.freezeUntil)bayAgain()});
  tx('鲲游图   ·   3840 × 2160',720,739,28,ivory);
  action('保存图片',1230,737,258,()=>saveInk(a),true)
 }else{
  if(a.photo)C.drawImage(a.photo,0,0,W,H);
  else paintInkSea(a,a.clear);
  if(a.clear)button(720,405,W,H,()=>{a.clear=false;invalidate()});
  else{
   const first=s.choice<0;
   action('‹   回海里',178,738,218,()=>returnToSea(a));
   if(first){
    tx(lastControl==='keys'?'按 1、2、3 选领游鱼':'点一条鱼，唤鲲入画',720,738,pocketHUD()?43:34,gold,brush)
   }else{
    const rec=s.fish[s.choice];
    tx(catalog[rec.id][0]+'    ·    '+rec.kg.toFixed(2)+' kg',720,711,pocketHUD()?36:31,ivory,brush);
    tx(s.seen===7?(lastControl==='keys'?'三鱼同游    ·    空格收画':'划过云海，带鲲同游'):(lastControl==='keys'?'左右切换':'点另外的鱼')+'，三鱼同游得印  '+layerCount(s.seen)+' / 3',720,758,pocketHUD()?31:24,gold);
    action(s.pending?'等鲲跃起':'收 入 画 卷',1224,737,266,()=>freezeInk(a),true)
   }
   button(1269,52,246,90,()=>{a.clear=true;invalidate()});
   inkText('隐去题字',1282,49,pocketHUD()?34:25,'#203f44')
  }
 }
 C.restore()
}
function inkText(txt,x,y,px,col,face=kai){
 C.save();C.fillStyle=col;C.font=px+'px '+face;C.textAlign='center';C.textBaseline='middle';C.fillText(txt,x,y);C.restore()
}
const inkPalette=[
 ['#fff5d9','#f3c794','#d94b2e','#81c6ac','#147e78','#08323d','#082537','#f5ce82'],
 ['#fffbea','#c2dbcf','#cc6341','#96c6bb','#437e86','#133b48','#0a2335','#edca80'],
 ['#ffefcf','#f2af80','#c53b25','#77b7b3','#277583','#123453','#171f38','#ffcb71'],
 ['#f6eadd','#a6bfd3','#fcdda4','#96b8d0','#4c89a3','#18345d','#101e3b','#f7df9f']
];
function inkSeal(x,y,s,ch){
 C.save();C.translate(x,y);C.rotate(-.064);C.scale(s/46,s/46);
 path('M-23 -21L-3 -23L22 -22L23 20L17 23L-21 22Z','#ad3626');
 path('M-20 -18L18 -20L19 18L-18 19Z',null,'#fff2cf',1.25);
 inkText(ch,0,0,32,'#fff1d0',brush);C.restore()
}
function inkSky(u,p,i){
 const [paper,mist,sun,a,b,c,d,gold]=p;
 rect(0,0,W,H,grad(0,0,0,530,mist,paper,paper,paper,mist));
 const x=949+27*cos(i*.7),y=221,r=174;
 const g=grad(x,y-r,x,y+r,sun,i===3?paper:'#f49054',mist);
 oval(x,y,r,r,g);
 for(let j=0;j<6;j++){
  const side=j%2===1?-1:1;
  C.save();C.translate(820+side*(145+79*j)+41*sin(.13*u+j*.3),97+42*j);
  C.scale(side*(.57+.16*j),.68+j*.08);
  path('M-293 3Q-119 -3 -61 -1C-13 0 -14 -21 36 -18C52 -18 62 -22 83 -16C100 -6 109 -5 138 -6Q172 -7 193 0Q143 8 -7 7L-160 5Z',paper+'be');
  path('M-184 11Q-5 9 28 11Q11 15 -184 11',paper+'eb');C.restore()
 }
 for(let j=0;j<4;j++){
  C.save();C.translate(j%2?W+20:-20,248+j*61);C.scale(j%2?-1:1,.9+.12*(j%2));
  const path0=new Path2D();path0.moveTo(-60,242);
  for(let n=0;n<=215;n++){
   const x=n*5,m=cl(1-x/950),s=x*.021+j*1.9;
   const z=(45*sin(s)+21*sin(s*2.1)+9*sin(4.8*s)+5*sin(9.5*s)+3*cos(s*15))*m;
   path0.lineTo(x,113-(169-j*27)*m-z)
  }
  path0.lineTo(1090,246);path0.closePath();
  path(path0,grad(0,-96,0,161,c+['5b','78','aa','dd'][j],b+'5b',a+'1a',paper+'00'));
  C.restore()
 }
 // A skein slips across the negative space above the shoal.
 for(let j=0;j<7;j++){
  const x=277+j*43-77*sin(.109*u),y=94-j*7+11*cos(j*1.4);
  const v=.42+.11*sin(j*4),bend=9*sin(3.4*u-j*2);
  C.save();C.translate(x,y);C.scale(v,v);C.rotate(.14*cos(j));
  path('M-28 '+(-13+bend)+'Q-12 -9 0 0Q9 -14 28 '+(-16+bend)+'Q15 -7 2 5Q-12 -5 -28 '+(-13+bend),c);
  C.restore()
 }
}
function inkWaves(u,p,front){
 const [paper,mist,sun,a,b,c,d,gold]=p;
 const level=front?4:0;
 for(let j=level;j<level+4;j++){
  const h=[421,453,480,511,641,662,687,731][j];
  const edge=new Path2D();
  const y=x=>h+(j<4?39:15)*cos(.0068*x-.5*j+.15*u)+14*sin(.013*x+.11*u+j)+8*cos(.019*x-.22*u-j);
  edge.moveTo(-6,H+10);
  for(let x=-6;x<=1452;x+=9)edge.lineTo(x,y(x));
  edge.lineTo(1452,H+10);edge.closePath();
  const top=[a+'94',a,b,b,c+'ce',c,d,d][j];
  path(edge,grad(0,h-50,0,h+178,top,[b,b,c,c,c,d,d,d][j]));
  for(let k=0;k<(front?4:6);k++){
   const ridge=new Path2D(),shift=3*k+k*k*.77;
   for(let x=-6;x<=1452;x+=10){
    const m=shift*(.97+.46*cos(.008*x+.24*u-j));
    ridge.lineTo(x,y(x)+m)
   }
   const color=k===0||k===4?gold:paper;
   if(j<6)path(ridge,null,grad(0,0,1440,0,color+'63',color+(k===0?'ce':'43'),color+'21',color+'9a'),k===0?1.5:.86)
  }
 }
}
// Bone coordinates in the long axis of the kun. The displacement travels
// aft, the pectoral and streamer rays trail the beat by increasing amounts.
function inkKun(s,p,scale,fade){
 const [paper,mist,sun,ice,sea,dark,deep,gold]=p;
 const u=s.t,power=s.beat||0,phase=u*1.45+.5*power;
 C.save();C.globalAlpha=fade;
 C.translate(205+27*cos(.57*u)+237*s.lean,260+18*cos(1.16*u)-s.arc*.82-power*15);
 C.rotate(.071+.034*sin(1.16*u)-s.lean*.30);
 C.scale(scale,scale);
 const boneX=new Float32Array(61),boneY=new Float32Array(61),tangent=new Float32Array(61);
 for(let j=0;j<=60;j++){
  const x=j*20,t=cl(x/940);
  const a=.009+.57*sin(5.28*t)*t+.22*t*sin(phase-t*5.3)+s.lean*.68*t+.082*power*t;
  tangent[j]=a;
  if(j){boneX[j]=boneX[j-1]+20*cos(a);boneY[j]=boneY[j-1]+20*sin(a)}
 }
 const xy=(x,y)=>{
  const n=cl(x*.05,0,59.999),i=n|0,f=n-i,a=mix(tangent[i],tangent[i+1],f);
  return [mix(boneX[i],boneX[i+1],f)-y*sin(a),mix(boneY[i],boneY[i+1],f)+y*cos(a)]
 };
 const shape=(pts,color,stroke,w)=>{
  const q=new Path2D();
  q.moveTo(...xy(pts[0],pts[1]));
  // Subdivide long curves in local space. Moving just four control points
  // lets wide strokes cut across a flexing body and makes the belly kink.
  for(let j=2;j<pts.length;j+=6){
   const span=abs(pts[j+4]-pts[j-2]);
   if(span<108){q.bezierCurveTo(...xy(pts[j],pts[j+1]),...xy(pts[j+2],pts[j+3]),...xy(pts[j+4],pts[j+5]));continue}
   const n=Math.ceil(span/22);
   for(let k=1;k<=n;k++){
    const t=k/n,z=1-t;
    const coord=i=>z*z*z*pts[i-2]+3*z*t*(z*pts[i]+t*pts[i+2])+t*t*t*pts[i+4];
    q.lineTo(...xy(coord(j),coord(j+1)))
   }
  }
  path(q,color,stroke,w);
  return q
 };
 const plume=(pts,color,w=1)=>shape(pts,null,color,w);
 const fan=sin(phase-4)*20;
 // Long split caudal, with separate upper and lower lobes.
 for(const sign of [-1,1]){
  const tip=sign<0?1108:1137,end=sign*(sign<0?160:94)+fan;
  const high=sign*(sign<0?117:71)+fan;
  const lobe=shape([816,-15*sign,941,-13*sign,961,high,tip,end,
   tip-57,end-sign*48,1090,sign*38+fan,968,sign*15,
   908,sign*6,871,sign*28,816,15*sign],
   grad(...xy(870,0),...xy(tip,end),dark,sea,ice,paper+'bf'),dark+'a2',1.4);
  C.save();C.clip(lobe);
  for(let k=0;k<12;k++){
   const f=k/12;plume([882,sign*(1+f*12),980,sign*(8+f*33),1030,end*(.58+.38*f),tip+5-95*(1-f),end*(.32+.68*f)],k%3===0?gold+'cf':paper+'75',k%4?1:1.75)
  }
  C.restore()
 }
 for(let i=0;i<3;i++)plume([740,0,925,25-i*11,1010,77*sin(i+phase*.44),1141,70*cos(i+phase*.59)],gold+'a5',1.2);
 // Far pectoral and translucent dorsal membrane.
 shape([217,57,280,143,388,112,414,186,397,151,449,144,475,180,447,110,435,101,290,42],sea+'b1',gold+'90',1.2);
 const dorsal=sin(phase-.93)*12;
 const fin=shape([220,-83,379,-130,399,-103,549,-169+dorsal,474,-118,543,-123,607,-132,566,-118,594,-101,697,-70,534,-95,415,-43,220,-83],
  grad(300,-177,300,-5,ice+'d1',sea,dark),dark+'92',1.2);
 C.save();C.clip(fin);
 for(let i=0;i<19;i++){
  const x=237+i*16;
  plume([x,-84,x+52,-104,x+61,-103,x+125,-116-28*sin(.18*i)+dorsal],i%5===0?gold:paper+'70',1)
 }
 C.restore();
 const body=shape([4,-9,9,-60,93,-100,195,-112,330,-128,422,-98,533,-77,654,-50,772,-24,878,-20,
  940,-19,953,-22,987,-30,927,-6,940,7,980,35,
  863,2,796,32,684,44,512,68,441,122,291,125,156,128,60,89,19,40,10,29,3,9,4,-9],
  grad(221,-115,190,187,deep,dark,sea,ice,paper),dark,1.5);
 C.save();C.clip(body);
 // Large translucent pigment washes on the flank. No grain pass.
 shape([0,-3,223,-36,206,-11,326,16,453,46,553,-1,765,10,712,12,633,31,541,49,423,78,382,111,241,115,68,109,26,58,0,12],grad(45,8,59,125,dark+'5b',sea+'57',paper+'ca'));
 shape([54,-50,139,-129,343,-58,395,-71,463,-80,575,-28,633,-37,416,14,239,-71,54,-50],grad(140,-120,342,-41,ice+'70',sea+'00'));
 shape([0,16,57,64,130,50,246,73,370,98,432,65,600,50,409,132,338,143,240,145,142,148,30,91,0,16],grad(0,41,0,142,ice,paper,mist));
 for(let k=0;k<13;k++){
  const f=k/13;
  plume([27+9*k,20+k*2,67+11*k,69-9*f,148+19*k,89-45*f,327+k*25,143-k*6],dark+'58',.95+.64*(1-f))
 }
 // Scales follow the bending flank in staggered ranks and taper to the tail.
 for(let k=0;k<9;k++){
  const row=new Path2D();
  for(let j=0;j<35;j++){
   const x=280+j*17+8*(k%2),r=1-(x-280)/783;
   const y=r*(k*14-67)-11*sin(.017*x);
   row.moveTo(...xy(x,y));row.quadraticCurveTo(...xy(x+17,y+7*r),...xy(x+1,y+14*r))
  }
  path(row,null,k<4?ice+'46':gold+'51',1.1)
 }
 for(let j=0;j<5;j++){
  const y=-60+j*9;
  plume([163,y,282,y+23,372,y-42,536,y*.72,705,y*.3-25,765,y*.22,924,y*.19],j===0?gold+'e6':paper+'54',j?1:1.8)
 }
 // Cloud curls are narrow strokes that share the motion of the spine.
 for(const [x,y,r] of [[295,-7,1],[480,-37,.63],[629,-9,.39]]){
  for(let k=0;k<3;k++){
   const a=y+k*3.8;
   plume([x,a+7*r,x+61*r,a-51*r,x+95*r,a+52*r,x+135*r,a+4*r,
    x+151*r,a-24*r,x+110*r,a-31*r,x+107*r,a-11*r,
    x+104*r,a+2*r,x+124*r,a+11*r,x+127*r,a-6*r],gold+(k?'9e':'ee'),k?.86:2.1)
  }
 }
 C.restore();
 plume([9,-17,59,-93,161,-100,224,-107,376,-119,396,-87,546,-72],gold+'ce',2.1);
 plume([5,0,38,26,107,21,169,30],deep,3);
 plume([7,4,42,33,99,24,159,32],paper,2.1);
 shape([33,-13,57,-43,100,-61,162,-42,123,-47,85,-24,33,-13],ice+'5c');
 shape([156,-67,221,-16,207,32,152,58,197,46,242,15,226,-20,212,-44,179,-62,156,-67],deep+'6d');
 for(let i=0;i<4;i++)plume([184+i*8,-56,217+i*7,-32,235+i*6,28,174+i*7,56],i===0?gold:ice+'ae',i===0?2.4:1.4);
 const [ex,ey]=xy(109,-14);
 oval(ex,ey,18,10,deep,0,-.16);oval(ex-3,ey-1,9,8,gold);oval(ex-5,ey,6.8,7.1,deep);oval(ex-8,ey-3,1.9,1.6,paper);
 plume([82,-14,89,-28,113,-32,156,-24],gold,1.7);
 // Near wing sweeps from the shoulder. Keep the root seated throughout.
 const sweep=sin(phase-1.27)*34;
 const wing=shape([201,25,274,20,301,113+sweep,421,123+sweep,
  481,132+sweep,490,149+sweep,530,185+sweep,
  410,144+sweep,430,202+sweep,343,168+sweep,294,154+sweep,242,97,201,25],
  grad(218,40,309,208+sweep,dark,sea,ice+'ed',paper+'c8'),dark+'c8',1.6);
 C.save();C.clip(wing);
 for(let k=0;k<22;k++){
  const f=k/22;
  plume([218+k,44,266+58*f,135+sweep-32*f,348+38*f,143+sweep-25*f,362+182*f,202+sweep-29*f],k%4?paper+'82':gold,k%4?1.1:2.2)
 }
 C.restore();
 plume([213,37,264,53,292,120+sweep,411,128+sweep,469,133+sweep,493,156+sweep,523,179+sweep],gold,2.5);
 for(let i=0;i<3;i++)plume([202,35,341,221+sweep,411,144+sweep,617,173+14*sin(phase+i*.57)],i===1?paper+'d4':gold+'c9',i===1?1.3:1.8);
 C.restore()
}
function inkSail(u,p){
 const [paper,,sun,,,dark,deep,gold]=p;
 const x=121+9*sin(u*.49);
 const wave=z=>421+39*cos(.0068*z+.15*u)+14*sin(.013*z+.11*u)+8*cos(.019*z-.22*u);
 C.save();C.translate(x,wave(x)+3);C.rotate(Math.atan2(wave(x+40)-wave(x-40),80)*.71);
 path('M-46 -12Q5 -6 51 -13Q35 5 -23 1L-37 -2Z',deep);
 path('M-36 -14L29 -16L27 -12L-28 -10Z',gold);
 line(2,-10,2,-75,dark,1.6);
 for(let j=0;j<6;j++){
  const y=-21-8*j;
  const w=27+5*sin(j*.77)-j;
  path('M0 '+y+'L-'+w+' '+(y+3)+'L-'+(w-1)+' '+(y-4)+'L0 '+(y-8)+'Z','#b7442d')
 }
 path('M7 -25L29 -19L7 -48Z',sun);
 C.restore()
}
function paintInkSea(a,print){
 const s=a.inkSea,u=s.t,p=inkPalette[a.port],r=s.fish[max(0,s.choice)];
 const [paper,mist,sun,ice,sea,dark,deep,gold]=p;
 C.save();C.lineJoin='round';C.lineCap='round';
 inkSky(u,p,a.port);
 const up=s.choice<0?0:gripEase(u-s.arrived,0,1.52);
 const growth=.81+.114*up;
 C.save();C.translate(96*(1-up),157*(1-up));
 inkKun(s,p,growth,1);C.restore();
 if(up<1)rect(0,0,W,H,grad(0,45,0,572,paper+'00',paper+Math.round((1-up)*170).toString(16).padStart(2,'0'),mist+'00'));
 inkSail(u,p);
 inkWaves(u,p,false);
 if(s.shoal!=null)inkFlight(s,p);
 for(let j=0;j<3;j++){
  const {id}=s.fish[j],chosen=s.choice===j,m=sizeInk(j,s);
  const x=280+440*j+26*sin(u*.79+j),y=536+10*sin(u*1.2+j*1.45);
  C.save();C.translate(x,y);
  C.rotate(-.07+.063*cos(u*.99+j));
  C.scale(j===1?-1:1,1);

  for(let n=0;n<4;n++){
   const b=4+6*n;
   const edge=new Path2D();edge.moveTo(-208,b+17*sin(u+n*.15));
   edge.bezierCurveTo(-107,b-70,99,b+74+14*sin(u+n*.11),179,b+12);
   path(edge,null,grad(-188,0,179,0,paper+'00',chosen?gold:ice+'be',paper+'00'),n===0?2.5:1)
  }
  C.globalAlpha=s.choice<0||chosen?1:.75;
  const h=cell(id),w=min(m,(chosen?182:159)*h[3]/h[4]);
  fishArt(id,0,0,w,u*(chosen?4.2:2.2)+j,.09*sin(u+j),.08*cos(u+j),.014);
  C.restore();
 }
 inkWaves(u,p,true);
 if(!print&&s.choice<0)for(const [j,f] of s.fish.entries()){
  const x=280+440*j;
  tideWash(x,631,198,56,.60);
  inkText((lastControl==='keys'?j+1+'  ':'')+catalog[f.id][0],x,631,pocketHUD()?38:29,paper,brush)
 }
 for(const [i,ch] of [...'鲲游图'].entries())inkText(ch,1343,145+i*59,57,deep,brush);
 inkSeal(1343,326,43,'潮');
 for(const [i,ch] of [...ports[a.port].n].entries())inkText(ch,1282,133+i*30,25,dark);
 if(s.choice>=0){
  for(const [i,ch] of [...catalog[r.id][0]].entries())inkText(ch,88,103+i*30,26,dark);
  inkSeal(88,147+catalog[r.id][0].length*30,35,s.seen===7?'游':'鱼');
  if(print){
   inkText(ports[a.port].n+'    ·    '+layers[r.level]+'领游    '+catalog[r.id][0]+'    '+r.kg.toFixed(2)+' kg',720,729,33,paper,brush);
   if(s.seen===7){
    C.save();C.translate(1326,725);C.rotate(-.08);
    path('M-37 -35L35 -37L38 33L31 37L-36 34Z','#b03e27');
    path('M-32 -31L30 -32L32 29L-31 30Z',null,paper,1.4);
    for(const [i,ch] of [...'三鱼同游'].entries())inkText(ch,i<2?14:-14,i%2?14:-14,28,paper,brush);
    C.restore()
   }
  }
 }
 C.restore()
}
function sizeInk(i,s){
 return s.choice===i?426+15*sin(pi*cl((s.t-s.since)/1.4)):s.choice<0?370:299
}
// A school rising out of the far swell. A continuous arc carries the
// leaders out first, then each of the smaller followers. No random specks.
function inkFlight(s,p){
 const [paper,,,ice,sea,dark,deep,gold]=p;
 const t=s.t-s.shoal;
 const fish=inkFlight.silhouette||(inkFlight.silhouette=new Path2D('M-36 -9Q-25 -5 -17 -3Q-5 -10 7 -7Q20 -7 31 0Q17 8 5 7Q-9 7 -17 3L-36 10L-29 0Z'));
 for(let i=0;i<16;i++){
  const delay=.125*i+.043*sin(i*1.89);
  if(t<delay)continue;
  const phase=(t-delay)*.244%1,q=sin(pi*phase);
  const x=1216-518*phase+32*sin(i*3.4)+124*s.lean;
  const amplitude=136+33*sin(i*3.41)+29*cos(i*.48)+s.arc*.66;
  const y=461-amplitude*q+13*cos(i*4.22);
  const r=(.37+.14*cos(i*.51))*(.26+.74*q);
  C.save();C.globalAlpha=.93*gripEase(q,0,.35);
  C.translate(x,y);C.scale(-r,r);C.rotate(-Math.atan2(amplitude*pi*cos(phase*pi),518));
  path(fish,i%3?dark:sea,gold,1.9);
  path('M-16 -1Q0 -7 21 -2Q-3 -1 -16 -1',paper);
  oval(18,-1,1.75,1.75,paper);
  C.restore()
 }
}
