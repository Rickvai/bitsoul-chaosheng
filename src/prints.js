// The four commissions are earned only on a targeted cast. Shelf entries
// from earlier voyages retain their ordinary weight record and their marks.
let rubbing=null;
const largeSlots=[5,5,7,2];
function giantGoal(i=site){
 const p=ports[i],slot=largeSlots[i],id=p.fish[slot],layer=Math.floor(slot/3);
 return {site:i,id,slot,giant:true,layer,bait:slot%3,depth:layer?p.bed*(layer===1?.48:.84):2.08,name:catalog[id][0]}
}
function restartLesson(){if(lesson?.reef){openCove(lesson.page);return}beginLesson(lesson?.practice?practiceGoal(lesson.id):lesson?.folio!=null?folioGoal(lesson.folio,lesson.id):lesson?.race?{...giantGoal(),race:lesson.race}:lesson?.giant?{...giantGoal(),rematchKg:lesson.rematchKg}:nextGoal())}
function impression(id){
 const rec=historyBook[id],r=rec?.giant;
 if(!r||!largeSlots.some((slot,i)=>ports[i].fish[slot]===id))return null;
 return r&&Number.isFinite(r.kg)&&r.kg<=rec.max&&r.kg>=catalog[id][1]*1.18&&r.kg<=catalog[id][1]*1.51&&
  Number.isSafeInteger(r.pulls)&&r.pulls>0&&Number.isSafeInteger(r.turns)&&r.turns>=0&&
  Number.isSafeInteger(r.count)&&r.count>0&&r.count<=rec.count?r:null
}
function printCount(){return largeSlots.reduce((n,j,i)=>n+Number(!!impression(ports[i].fish[j])),0)}
// Same fish, same starting line, same forcing. Only the fight is timed.
// The old path is sampled at 10 Hz in centimetres; the solver stays at 120.
// A personal record belongs to one fish and cannot cross weight classes.
function paceText(ticks){return (round(ticks*100/120)/100).toFixed(2)}
function tideTime(){return t+(lesson?.offset||0)}
function challengeRecord(id,r=impression(id)){
 const p=r?.pace;
 if(!p||p.v!==1||p.id!==id||p.kg!==r.kg||!Number.isSafeInteger(p.ticks)||
    p.ticks<60||p.ticks>9600||!Number.isFinite(p.phase)||p.phase<0||p.phase>1e8||
    !Number.isFinite(p.depth)||p.depth<3.2||p.depth>50||
    !Number.isFinite(p.x)||abs(p.x)>11||!Number.isFinite(p.z)||p.z<0||p.z>36||
    abs(p.turn)!==1||typeof p.turn!=='number'||!Array.isArray(p.path)||
    p.path.length!==Math.ceil(p.ticks/12)+1||p.path[0]!==round((p.depth-.09)*100)||
    !p.path.every((n,j)=>Number.isSafeInteger(n)&&n>=0&&n<=9500&&(!j||abs(n-p.path[j-1])<=38)))return null;
 return p
}
function startPace(f,prior){
 if(prior){
  boat.x=prior.x;boat.z=prior.z;
  // Change the swell under cover of the dive. A replay must not reset
  // the global clock used by audio envelopes, birds or hand motion.
  lesson.offset=prior.phase-t
 }
 f.pace={v:1,id:f.idx,kg:f.kg,depth:f.r,turn:f.turn,x:boat.x,z:boat.z,
  phase:prior?.phase??tideTime(),ticks:0,path:[round(f.left*100)]}
}
function recordPace(f){
 const p=f.pace;
 p.ticks++;
 if(p.ticks%12===0||f.win)p.path.push(max(0,round(f.left*100)))
}
function racePrint(){
 const id=rubbing?.id;
 if(id===undefined)return;
 const rec=impression(id),prior=challengeRecord(id,rec);
 if(!rec||(!prior&&rec.pace!==undefined))return;
 const i=ports.findIndex(p=>p.fish.includes(id)),goal={...giantGoal(i),race:prior,rematchKg:rec.kg};
 closePrint();
 if(journal){journal=false;shown=-1}
 if(play==='won'&&lesson&&age>=.52){
  lesson.branch=goal;act(1)
 }else beginLesson(goal)
}
function paceResult(){
 const p=duel.pace,prior=lesson.race;
 if(!p)return '';
 const time=paceText(p.ticks)+' 秒';
 if(!prior)return '搏鱼用时  '+time+(mass===impression(selected)?.kg?'   ·   点「赏鱼拓」再战这尾鱼':'   ·   鱼拓保留最重的一尾');
 const d=prior.ticks-p.ticks;
 return '本场  '+time+'    ·    '+(d===0?'追平纪录':(d>0?'新纪录，快了 ':'还差 ')+paceText(abs(d))+' 秒')
}
function paintPace(f,prior){
 const signal=jade;
 const p=f.pace,a=prior.path,ix=min(a.length-2,Math.floor(p.ticks/12));
 const start=ix*12,end=min(prior.ticks,start+12);
 const left=mix(a[ix],a[ix+1],cl((p.ticks-start)/(end-start)))/100;
 const x=metres=>538+364*cl(1-metres/prior.depth);
 const record=p.ticks>=prior.ticks?902:x(left),now=x(f.left);
 line(538,697,902,697,'#e2e5db50',3);
 line(538,716,902,716,'#e2e5db50',2);
 line(538,697,now,697,signal,4);
 line(538,716,record,716,gold,2);
 oval(now,697,6,6,signal);C.save();C.translate(record,716);C.rotate(Math.PI*.25);rect(-4,-4,8,8,gold);C.restore();
 tx('本场  '+paceText(p.ticks),500,699,24,signal,kai,'right');
 tx('最佳  '+paceText(prior.ticks),940,710,24,gold,kai,'left')
}
function stampCatch(rec,bonus){
 const prev=impression(selected);
 const now={kg:mass,pulls:duel.pulls,turns:duel.turns||0,count:(prev?.count||0)+1,pace:duel.pace};
 const prior=challengeRecord(selected,prev);
 if(prior&&prev.kg===mass&&now.pace.ticks>=prior.ticks)Object.assign(now,{pulls:prev.pulls,turns:prev.turns,pace:prior});
 rec.giant=prev&&prev.kg>mass?{...prev,count:now.count}:now;
 if(duel.turns)rec.returnMark=true;
 const n=printCount();
 for(let d=1;d<4;d++){
  const next=giantGoal((site+d)%4);
  if(!impression(next.id)){lesson.branch=next;break}
 }
 if(lesson.race)lesson.branch={...giantGoal(),race:rec.giant.pace};
 report=lesson.race?'同重再战   ·   '+port().n+(bonus?'   ·   技巧共 +'+bonus:''):(prev?(prev.kg<mass?'大物新纪录':'再获大物'):'新拓入册')+'    ·    '+(n===4?'四海集齐':'大物鱼拓  '+n+' / 4')+
  (bonus?'    ·    '+(duel.turns?'回身快收 × '+duel.turns+'   ':'顺势放线   ')+'共 +'+bonus:'')+
  (lesson.branch?'    ·    下一站  '+ports[lesson.branch.site].n:'')
}
function chasePrint(key=null){
 if(duel?.visitor){boardVisitor(key);return}
 lesson.branch=giantGoal();act(1)
}
function printChoice(){
 if(duel?.paired){
  action('赏 双 鱼 笺  ›',1185,692,250,()=>openPairPrint(selected),!!duel.freshPair);
  tx('本港   '+pairCount()+' / 9',1185,743,23,gold)
 }else if(lesson.giant&&duel?.scrollId!=null){
  action('赏 逐 浪 图  ›',1185,692,250,()=>openWake(duel.scrollId),true);
  tx((duel.keptWake?'保留最重一对':'两尾入画')+'   ·   '+wakeNumber(site)+' / 9',1185,743,23,gold)
 }else if(lesson.giant){
  action('赏 鱼 拓  ›',1185,692,230,()=>openPrint(selected));
  tx(challengeRecord(selected)?'保存   /   再战':'可存为图片',1185,743,21,gold)
 }else if(duel?.visitor){
  const board=()=>boardVisitor();
  if(age>=.52){
   button(1192,369,423,246,board);
   button(1185,713,315,150,board)
  }
  action('跟 钓 大 鱼  ›',1185,692,248,board,true);
  tx((pinAllowed()?(lastControl==='keys'?'按 G':'点它追钓'):touchHints()?'按住追它':'按住 G')+(duel.pilotScored?'   ·   得画':'   ·   见飞鱼'),1185,743,22,gold)
 }else{
  const g=giantGoal();
  if(firstHaul()&&outsideNet()){
   action('追大物  ›',1185,692,230,chasePrint);
   return
  }
  action('追 大 物  ›',1185,692,230,chasePrint);
  tx(g.name+'  ·  '+(impression(g.id)?'挑战纪录':'得鱼拓'),1185,743,21,gold)
 }
}
function closePrint(){
 if(!rubbing)return;
 rubbing.canvas.width=0;rubbing=null;invalidate()
}
function openPrint(id){
 if(!historyBook[id]||rubbing)return;
 const i=ports.findIndex(p=>p.fish.includes(id));
 rubbing={id,canvas:makePrint(id,i),name:ports[i].n+'·'+catalog[id][0]+'·鱼拓.png'};
 pluck(440,.047,.43,659);invalidate()
}
function openPairPrint(id){
 const kg=pairRecord(id);
 if(!kg||rubbing)return;
 const index=ports.findIndex(p=>p.fish.includes(id)),canvas=document.createElement('canvas');
 if(index===-1)return;
 canvas.width=3600;canvas.height=2025;
 const ctx=canvas.getContext('2d',{alpha:false});
 ctx.scale(2.5,2.5);drawScroll(ctx,index,{id,kg});
 rubbing={id,canvas,pair:true,index,name:ports[index].n+'·'+catalog[id][0]+'·双鱼笺.png'};
 pluck(523,.036,1.41,659);invalidate()
}
function savePrint(){
 const r=rubbing;
 if(!r)return;
 // Keep the native download tied to the tap. A background idle encoder
 // can outlive transient user activation while the display is asleep.
 const a=document.createElement('a');
 a.href=r.canvas.toDataURL('image/png');a.download=r.name;
 document.body.appendChild(a);a.click();a.remove()
}
function showPrint(){
 rect(0,0,W,H,grad(0,0,0,H,'#1c4141','#08252d','#04181e'));
 C.drawImage(rubbing.canvas,136,20,1168,657);
 action('‹  返 回',221,742,202,closePrint);
 const rival=challengeRecord(rubbing.id);
 if(rubbing.chum){
  action(lastControl==='keys'?'再撒一把  J':'再撒一把  ›',720,742,312,()=>castAgain(),true)
 }else if(rubbing.silver){
  const both=!!twinRecord(rubbing.id)
  if(both)action((rubbing.two?'看单鱼图':'看双鱼图')+(lastControl==='keys'?'  T':''),470,742,230,toggleTwin)
  action(lastControl==='keys'?'再追银浪   Y':'再追银浪  ›',both?810:720,742,312,()=>replaySilver(),true)
 }else if(rubbing.wake){
  action('看大物鱼拓  ›',720,742,308,()=>{const id=giantGoal(rubbing.index).id;closePrint();openPrint(id)})
 }else if(rubbing.pair){
  tx(ports[rubbing.index].n+'   ·   双鱼笺   '+pairCount(rubbing.index)+' / 9',720,742,33,ivory,brush)
 }else if(rival){
  action('再战    '+paceText(rival.ticks)+' 秒   ›',720,742,344,racePrint,true)
 }else if(impression(rubbing.id)?.pace===undefined&&impression(rubbing.id)){
  action('重钓    '+impression(rubbing.id).kg.toFixed(2)+' kg   ›',720,742,344,racePrint,true)
 }else tx('海鱼谱    ·    '+known()+' / 72     大物鱼拓    ·    '+printCount()+' / 4',720,742,24,ivory);
 action('存为图片',1183,742,224,savePrint,true)
}
// Print from native samples. Intersect each level with a grid edge only once,
// join adjacent crossings, then fit a closed quadratic stroke to each loop.
// The empty outer row keeps every contour closed, even for long fins.
function inkPlate(id,pigment){
 const [src,x,y,w,h]=cell(id),tile=document.createElement('canvas');
 const a=tile.width=round(w)+2,b=tile.height=round(h)+2,n=a*b;
 const scan=tile.getContext('2d',{willReadFrequently:true});
 scan.drawImage(src,x,y,w,h,1,1,a-2,b-2);
 const d=scan.getImageData(0,0,a,b).data;
 tile.width=0;
 const alpha=new Float32Array(n),light=new Float32Array(n);
 let left=a,right=0,top=b,base=0;
 for(let i=0;i<n;i++){
  const k=i*4,m=alpha[i]=d[k+3]/255;
  if(m<.1)continue;
  const u=i%a,v=(i/a)|0;
  left=min(left,u);right=max(right,u);top=min(top,v);base=max(base,v);
  light[i]=cl((.26*d[k]+.65*d[k+1]+.09*d[k+2])*.00474-.102+.026*sin(u*8/a)) * cl(m*2.3)
 }
 // Every shared edge can have exactly two neighbours. Reuse the same
 // packed working set between pigments; nothing is kept by the game loop.
 const front=new Int32Array(n*2),back=new Int32Array(n*2),px=new Float32Array(n*2),py=new Float32Array(n*2);
 const edge=(a,b)=>{
  if(front[a])back[a]=b;else front[a]=b;
  if(front[b])back[b]=a;else front[b]=a
 };
 function trace(plane,cut,minArea){
  front.fill(0);
  for(let j=0;j<b-1;j++)for(let i=j*a;i<j*a+a-1;i++){
   const tl=plane[i],tr=plane[i+1],bl=plane[i+a],br=plane[i+a+1];
   const m=+(tl>=cut)+2*(tr>=cut)+4*(br>=cut)+8*(bl>=cut);
   if(m===0||m===15)continue;
   const t=i*2,r=t+3,bt=t+2*a,l=t+1;
   switch(m){
    case 1:case 14:edge(t,l);break;
    case 2:case 13:edge(t,r);break;
    case 3:case 12:edge(l,r);break;
    case 4:case 11:edge(r,bt);break;
    case 6:case 9:edge(t,bt);break;
    case 7:case 8:edge(l,bt);break;
    default:
     if((tl-cut)*(br-cut)>(tr-cut)*(bl-cut)){edge(t,r);edge(bt,l)}
     else{edge(t,l);edge(r,bt)}
   }
  }
  const shape=new Path2D();
  for(let first=2;first<n*2;first++){
   if(!front[first])continue;
   let k=first,last=-1,count=0,area=0;
   do{
    const idx=k>>1,v=k&1,f=(cut-plane[idx])/(plane[idx+(v?a:1)]-plane[idx]);
    const X=idx%a+(v?0:f),Y=((idx/a)|0)+(v?f:0);
    if(count)area+=px[count-1]*Y-py[count-1]*X;
    px[count]=X;py[count]=Y;count++;
    const to=front[k]===last?back[k]:front[k];
    front[k]=0;last=k;k=to
   }while(k!==first&&k>0&&count<n*2);
   area+=px[count-1]*py[0]-py[count-1]*px[0];
   if(k!==first||count<5||abs(area)<minArea*2)continue;
   shape.moveTo((px[count-1]+px[0])*.5,(py[count-1]+py[0])*.5);
   for(let i=0;i<count;i++){
    const j=i+1===count?0:i+1;
    shape.quadraticCurveTo(px[i],py[i],(px[i]+px[j])*.5,(py[i]+py[j])*.5)
   }
   shape.closePath()
  }
  return shape
 }
 const plate=document.createElement('canvas');
 const dx=right-left+1,dy=base-top+1,scale=min(2050/dx,948/dy);
 plate.width=round(dx*scale);plate.height=round(dy*scale);
 const g=plate.getContext('2d');
 g.setTransform(plate.width/dx,0,0,plate.height/dy,(.5-left)*plate.width/dx,(.5-top)*plate.height/dy);
 const silhouette=trace(alpha,.405,2);
 g.fillStyle='#091f28';g.fill(silhouette,'evenodd');
 g.save();g.clip(silhouette,'evenodd');
 const grade=[.1,.19,.28,.37,.46,.55,.64,.73,.82,.91];
 g.globalAlpha=.82;
 for(const cut of grade){
  const u=cut+.047;
  const color=v=>'rgb('+pigment.map((c,k)=>round([9,24,28][k]+[237,211,184][k]*v*v+c*4*v*(1-v))).join(',')+')';
  const wash=g.createLinearGradient(0,top,0,base);
  wash.addColorStop(0,color(u*.90));wash.addColorStop(.57,color(u));wash.addColorStop(1,color(min(.99,u+.07)));
  g.fillStyle=wash;g.fill(trace(light,cut,w<400?1.45:3.6),'evenodd')
 }
 g.restore();
 g.lineWidth=.86/scale;g.strokeStyle='#11353fc4';g.stroke(silhouette);
 const cut=[plate,0,0,plate.width,plate.height]
 // Remember where the trimmed print sits in the atlas. Keep drawImage's
 // five positional arguments unchanged for the existing field guide.
 cut.crop={x:x+left-1,y:y+top-1,w:dx,h:dy}
 return cut
}
// Fine pen work for the four trophy plates. All coordinates are on a
// 920 by 500 study, aligned to the registered fish centre at (459,249).
function inscribe(g,id,hue){
 const study={
  1:[742,205,10,'M151 256 C283 242 499 202 641 190 M629 235 Q591 224 530 236 Q583 242 597 255 M637 226 Q648 257 671 262 M682 206 Q664 253 703 258 M705 226 Q727 229 739 222 M741 232 Q794 200 841 191 M754 244 Q810 201 843 194 M760 238 L850 229 M775 191 Q803 188 849 191 M116 236 L67 200 M115 302 L83 358 M527 183 Q533 170 518 163',
   'M174 275 Q346 237 585 227 M656 205 Q639 230 663 250 M687 218 Q679 236 697 249 M752 235 Q785 215 805 206 M762 244 Q798 244 842 234 M111 245 L82 209 M113 307 L92 341'],
  19:[756,213,12.5,'M221 233 Q274 245 351 209 M286 244 C494 198 503 169 589 181 M424 166 Q618 110 761 190 M509 252 Q564 232 613 248 Q630 255 616 261 M624 215 Q649 174 681 181 M625 216 Q669 256 673 270 M627 226 Q670 297 702 296 M697 199 Q675 278 718 280 M749 252 Q775 243 810 227 M773 265 Q799 230 818 224 M792 254 Q814 236 827 237 M81 223 Q128 249 163 248 M103 344 L164 301 M321 206 L286 189 M331 129 L365 157 M453 128 L477 149 M510 87 L550 138 M565 330 L550 379',
   'M126 234 L161 245 M227 262 C355 250 498 179 577 183 M519 254 Q572 238 607 254 M633 217 Q662 240 674 262 M693 211 Q675 265 695 274 M731 232 Q752 241 766 233 M761 252 L793 236 M767 268 Q789 268 810 247 M291 178 L306 185 M478 112 L511 143 M528 99 L562 138 M577 333 L552 387'],
  30:[767,216,12,'M65 159 Q90 173 114 198 M121 372 Q145 324 151 299 M192 271 C325 236 413 149 516 145 M514 141 Q673 120 821 207 M389 173 Q418 136 321 95 M579 102 L616 136 M429 232 Q586 202 641 236 M431 235 Q548 243 598 268 M675 181 C628 227 644 305 700 318 M715 202 Q683 279 723 290 M766 253 Q788 242 828 217 M780 266 Q817 227 837 215 M803 246 L842 236 M203 285 Q316 302 414 347 M408 353 L367 401',
   'M94 178 Q132 242 157 249 M218 278 Q297 268 385 284 M375 124 L420 150 M547 112 L578 136 M459 235 Q532 230 595 260 M678 187 Q637 228 664 285 M714 211 Q696 266 718 282 M736 219 Q743 235 761 235 M779 256 L806 233 M808 249 L838 238 M611 363 L597 390'],
  33:[702,216,12,'M154 176 Q189 190 233 230 M183 386 L251 290 M246 274 Q335 252 402 260 M304 247 C412 129 572 55 720 189 M392 146 Q390 105 354 91 M449 262 C493 241 558 248 592 267 M585 254 Q605 235 582 267 M616 192 Q582 240 608 277 Q635 315 661 324 M625 213 Q613 223 610 248 L636 289 M650 214 L656 272 Q664 308 707 297 M685 271 Q729 251 754 244 M712 294 Q736 262 759 253 M726 292 Q747 269 761 271 M370 404 L429 361 M535 161 Q561 146 581 137',
   'M177 194 L235 246 M205 350 L235 307 M271 273 Q355 250 397 267 M425 245 Q499 143 592 183 M455 263 Q511 242 557 262 M378 101 L426 126 M619 199 Q586 250 624 289 M647 232 Q645 301 679 303 M677 228 Q698 245 715 226 M706 280 Q712 267 738 257 M731 289 L753 275 M570 373 L589 350']
 }[id];
 if(!study)return;
 const [x,y,r,edge,glaze]=study;
 g.save();g.globalCompositeOperation='source-atop';g.translate(620,401);g.scale(1440/1168,1440/1168);g.translate(-459,-249);
 g.lineCap='round';g.lineJoin='round';
 if(id===19){
  // The varnish belongs to this small part of the printed plate. Mix it
  // once, in plate coordinates, independent of WebKit's rendering tiles.
  const t=g.getTransform(),left=1472,top=368,w=512,h=336;
  const tile=document.createElement('canvas');tile.width=w;tile.height=h;
  const mask=tile.getContext('2d',{willReadFrequently:true});
  mask.setTransform(t.a,0,0,t.d,t.e-left,t.f-top);
  const plate=g.getImageData(left,top,w,h),rgb=plate.data;
  const tint=(outline,[x0,y0,x1,y1],inks)=>{
   const colors=inks.map(hex=>hex.slice(1).match(/../g).map(s=>parseInt(s,16)));
   mask.clearRect(590,150,280,190);mask.fill(new Path2D(outline));
   const coverage=mask.getImageData(0,0,w,h).data;
   const dx=x1-x0,dy=y1-y0,len=dx*dx+dy*dy;
   const stride=dx/(t.a*len);
   for(let j=0,k=0;j<h;j++){
    const start=(((left+.5-t.e)/t.a-x0)*dx+((top+j+.5-t.f)/t.d-y0)*dy)/len;
    for(let i=0;i<w;i++,k+=4){
     if(!coverage[k+3]||!rgb[k+3])continue;
     const u=cl(start+stride*i)*(colors.length-1),a=min(colors.length-2,Math.floor(u));
     const p=colors[a],q=colors[a+1],f=u-a;
     const alpha=coverage[k+3]*mix(p[3],q[3],f)/65025;
     for(let c=0;c<3;c++)rgb[k+c]=round(mix(rgb[k+c],mix(p[c],q[c],f),alpha))
    }
   }
  };
  tint('M627 215 Q652 178 681 182 L700 195 Q680 226 679 272 L666 253 Q655 236 627 215',[672,182,666,265],['#143941a1','#688c80c4','#e7e4cde0']);
  tint('M700 198 Q715 195 740 218 Q753 239 778 220 Q791 221 807 214 Q788 233 743 249 Q736 262 751 269 Q723 284 702 274 Q680 259 700 198',[706,201,728,269],['#396861ad','#a5ba9ea8','#fff1d8cc']);
  tint('M637 226 Q665 260 680 271 Q696 287 727 280 Q682 312 637 226',[669,263,701,278],['#d9d8ba87','#faeecce0']);
  tint('M692 207 Q683 240 687 261 Q680 249 682 239 Z M630 215 Q649 219 669 248 L644 226 Z M717 231 Q753 251 788 224 Q754 242 717 231',[647,225,733,247],['#173839ae','#19443b80']);
  tint('M637 214 Q657 188 672 188 Q654 194 637 214 M702 217 Q696 252 706 264 Q691 251 702 217 M712 245 Q729 249 744 245 Q728 253 712 245',[641,209,720,255],['#fdebc9bc','#fff5d6c7']);
  g.putImageData(plate,left,top);tile.width=0
 }
 // Individual crescent scales follow the changing radius of the flank.
 const [sx,sy,ex,ey,rise,pitch]=({19:[260,268,601,190,15,10.8],1:[243,256,569,207,7,10],33:[339,259,532,201,35,8],30:[244,265,433,194,15,10]})[id];
 for(let row=0;row<4;row++){
  for(let u=.016*(row%2);u<1;u+=pitch/(ex-sx)){
   const fade=sin(u*Math.PI)*(.17+.055*sin(9*u+row));
   if(fade<.054)continue;
   const px=sx+(ex-sx)*u+row*1.6,py=sy+(ey-sy)*u+rise*sin(Math.PI*u)+row*7.1;
   g.beginPath();g.moveTo(px+2,py-4);g.quadraticCurveTo(px-4,py+1,px+3,py+4);
   g.strokeStyle='rgba(14,45,51,'+fade+')';g.lineWidth=1.12;g.stroke();
   g.beginPath();g.moveTo(px+.55,py+.6);g.quadraticCurveTo(px+1,py+2,px+4.3,py+2.9);
   g.strokeStyle='rgba(255,247,213,'+(fade*1.65)+')';g.lineWidth=.91;g.stroke()
  }
 }
 g.strokeStyle='#0b232cb0';g.lineWidth=1.16;g.stroke(new Path2D(edge));
 g.strokeStyle='#fff7dcad';g.lineWidth=.95;g.stroke(new Path2D(glaze));
 // Gyotaku eyes are finished after lifting the paper.
 g.translate(x,y);g.scale(r,r);
 const dot=(radius,col,dx=0,dy=0)=>{
  g.fillStyle=col;g.beginPath();g.arc(dx,dy,radius,0,Math.PI*2);g.fill()
 };
 dot(1.12,'#102a32');dot(1.02,'#ccae76');dot(.93,hue);dot(.72,'#061923');
 g.strokeStyle='#f5d6a8';g.lineWidth=.075;g.beginPath();g.arc(0,0,.85,.1,2.21);g.stroke();
 dot(.135,'#fffbe8',.33,-.45);dot(.06,'#fffbe8',.08,-.34);
 g.restore()
}
function makePrint(id,i){
 const p=ports[i],name=catalog[id][0],s=historyBook[id],r=impression(id);
 const canvas=document.createElement('canvas');canvas.width=2880;canvas.height=1620;
 const g=canvas.getContext('2d');g.scale(2,2);g.imageSmoothingQuality='high';
 const color=['#205350','#235369','#703e2c','#23365a'][i],verm='#ac3924';
 const label=(str,x,y,sz,inkColor=color,font=kai,align='center')=>{
  g.textAlign=align;g.textBaseline='middle';g.font=sz+'px '+font;g.fillStyle=inkColor;g.fillText(str,x,y)
 };
 const pen=(path,hex,w=1)=>{g.strokeStyle=hex;g.lineWidth=w;g.stroke(new Path2D(path))};
 const paper=g.createLinearGradient(0,0,1000,810);
 paper.addColorStop(0,'#f6ecd6');paper.addColorStop(.53,'#fff9e9');paper.addColorStop(1,'#efe1c9');
 g.fillStyle=paper;g.fillRect(0,0,1440,810);
 g.strokeStyle='#ad894f99';g.lineWidth=1;g.strokeRect(31,31,1378,748);
 const light=g.createLinearGradient(0,130,0,450);
 light.addColorStop(0,['#df784f','#78afa9','#d35138','#697ba5'][i]);light.addColorStop(1,'#fff3c900');
 g.fillStyle=light;g.beginPath();g.arc(397,305,145,0,Math.PI*2);g.fill();
 // Headlands in two washes. Keep clear paper above the dorsal line.
 const promontory=['M78 283Q155 276 195 234L207 236L235 219L247 223Q268 204 290 231L308 237L344 269L375 267L412 281L78 286Z',
  'M78 283L155 274L201 243L213 246L236 193L244 202L252 255L261 245L273 260L314 277L406 283Z',
  'M78 283L254 259L303 276L342 268L370 277L464 284Z',
  'M78 283L142 267L194 209L213 201L234 225L257 225L302 263L341 265L390 281Z'][i];
 g.save();g.translate(66,4);g.fillStyle=color+'1f';g.fill(new Path2D(promontory));g.restore();
 g.fillStyle=color+'38';g.fill(new Path2D(promontory));
 pen('M83 290 Q186 288 276 290 M152 297 Q203 295 358 297 M305 288 L478 288','#ac814899',1.2);
 g.save();
 if(longMark(s))g.translate(16,35);
 g.fillStyle=color+'ba';
 g.fill(new Path2D('M479 140q14 -4 25 5q7 -11 24 -12q-16 5 -24 17q-11 -9 -25 -10 M531 123q8 -1 14 3q6 -7 16 -8q-9 4 -16 11q-6 -4 -14 -6'));
 g.restore();
 // Echo the swell as sparse gilded hairlines beneath the belly.
 for(let n=0;n<8;n++){
  pen('M'+(420+28*n)+' 618 C 800 '+(616-7*n)+' 875 '+(260+n*28)+' 1166 '+(214+n*34),'#ac814860',n===0?2:1)
 }
 pen('M84 666 H1356 M1170 96 V607','#ac814890',1);
 const cut=inkPlate(id,[[8,46,43],[14,39,55],[62,24,6],[22,28,65]][i]);
 const scale=min(988/cut[3],430/cut[4]),w=cut[3]*scale,h=cut[4]*scale;
 // Composite the pen strokes onto the silhouette only. The fins
 // may taper to subpixel width and must never leak onto the paper.
 let layer,gf=g;
 if(largeSlots[i]===p.fish.indexOf(id)){
  layer=document.createElement('canvas');layer.width=2160;layer.height=1100;
  gf=layer.getContext('2d');gf.setTransform(2,0,0,2,-160,-250);gf.imageSmoothingQuality='high'
 }
 gf.save();gf.translate(620,401);gf.rotate(-.085);
 gf.drawImage(...cut,-w/2,-h/2,w,h);gf.restore();cut[0].width=0;
 if(layer){
  inscribe(gf,id,color);g.drawImage(layer,80,125,1080,550);layer.width=0
 }
 const sz=min(94,423/name.length);
 for(let k=0;k<name.length;k++)label(name[k],1266,113+sz*k,sz,ink,brush);
 const stamp=(x,y,str)=>{
  g.save();g.translate(x,y);g.rotate(-.043);
  g.fillStyle=verm;g.fillRect(-31,-31,62,62);g.strokeStyle='#fff2d8';g.lineWidth=1.2;g.strokeRect(-27,-27,54,54);
  label(str,0,0,44,'#fff2d8',brush);g.restore()
 };
 stamp(1266,138+sz*name.length,r?'魁':'渔');
 if(s.returnMark&&r)stamp(1342,138+sz*name.length,'捷');
 const rank=String((flood?37:1)+9*i+p.fish.indexOf(id)).padStart(2,'0');
 label('卷    '+['一','二','三','四'][i]+'      /      '+rank,1000,102,21,color,kai);
 if(r&&s.returnMark)label('回身快收',1278,637,22,verm,kai);
 if(longMark(s)){
  if(Array.isArray(s.strand)&&s.strand.length===72&&s.strand.every(v=>Number.isInteger(v)&&v>=0&&v<=255)){
   // Keep the peaks of the spring trace. A tapered nib makes the rising
   // and falling strokes distinct without a measurement grid on the print.
   g.save();g.translate(271,128);
   const line=new Path2D();
   const tip=j=>j*4.47,v=j=>-64*s.strand[j]/255;
   for(let j=0;j<72;j++){
    const y=v(j);
    if(!j)line.moveTo(0,y);
    else line.quadraticCurveTo(tip(j-1),v(j-1),(tip(j-1)+tip(j))/2,(v(j-1)+y)/2)
   }
   const dye=g.createLinearGradient(0,0,317,0);
   dye.addColorStop(0,color+'26');dye.addColorStop(.21,color+'be');dye.addColorStop(.78,color+'ad');dye.addColorStop(1,color+'12');
   g.lineWidth=2.5;g.strokeStyle=dye;g.stroke(line);g.lineWidth=.8;g.translate(0,6);g.strokeStyle='#aa7b4780';g.stroke(line);
   g.restore()
  }
  stamp(655,100,'引');
  label('长收  '+round(100*longMark(s))+' 厘米',782,102,25,verm,kai)
 }
 label('潮 生',89,101,45,ink,brush,'left');
 label(p.n+'    /    '+p.sky,95,157,23,color,kai,'left');
 label('手 线 海 钓    ·    '+(r?'大 物 鱼 拓':'海 鱼 谱'),91,722,26,color,kai,'left');
 const best=challengeRecord(id,r);
 label(r?'大物纪录   '+r.pulls+' 把   ·   '+(best?'最快 '+paceText(best.ticks)+' 秒':'共 '+r.count+' 尾'):'个人纪录   ·   共 '+s.count+' 尾',719,722,25,color);
 label((r?r.kg:s.max).toFixed(2)+' kg',1346,720,51,ink,kai,'right');
 return canvas
}
