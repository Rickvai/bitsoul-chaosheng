// An encounter is preserved only if both fish are landed in succession.
// The lead fish owns the sheet, so a later single catch never overwrites it.
function wakeRecord(id){
 const s=historyBook[id],r=s?.wake;
 if(!r||r.id!==id||!pilotCount(s)||!Number.isInteger(r.port)||r.port<0||r.port>3||
    !ports[r.port].fish.includes(id)||r.big!==giantGoal(r.port).id||
    !historyBook[r.big]?.schoolRuns||![1,-1].includes(r.dir))return null;
 return Number.isFinite(r.weight)&&r.weight>0&&r.weight<=s.max&&
  Number.isFinite(r.trophy)&&r.trophy>=catalog[r.big][1]*1.42&&
  r.trophy<=catalog[r.big][1]*1.51&&r.trophy<=historyBook[r.big].max?r:null
}
function saveWake(f){
 const first=lesson?.following;
 if(!first||!lesson.schoolRun||!lesson.giant||!f.wings||
    selected!==giantGoal().id||first.port!==site||!port().fish.includes(first.id))return;
 const s=historyBook[first.id];
 if(!pilotCount(s)||s.max<first.weight||first.weight<=0)return;
 const old=wakeRecord(first.id);
 f.keptWake=!!old&&old.weight+old.trophy>=first.weight+mass;
 if(!f.keptWake){
  s.wake={...first,big:selected,trophy:mass};
  if(!wakeRecord(first.id)){if(old)s.wake=old;else delete s.wake;return}
 }
 f.scrollId=first.id
}
function wakeNumber(i){return ports[i].fish.filter(id=>wakeRecord(id)).length}
function openWake(id){
 const rec=wakeRecord(id);
 if(!rec||rubbing||paused||!visible())return;
 rubbing={id,canvas:paintWake(rec),wake:true,index:rec.port,name:ports[rec.port].n+'·'+catalog[id][0]+'与'+catalog[rec.big][0]+'·逐浪图.png'};
 pluck(523,.042,.73,784);invalidate()
}
function wakeCard(id){
 if(!known()||mission||crossing)return;
 const earned=wakeRecord(id);
 tx((earned?'赏逐浪图':'去遛鱼')+(lastControl==='keys'?'   Z':'  ›'),1190,215,32,'#923b25',brush);
 line(1085,244,1296,244,'#943d277f',1.6);
 tx(earned?'逐浪图  '+wakeNumber(tab)+' / 9':'跟钓'+catalog[giantGoal(tab).id][0]+'得画',1190,275,25,ink);
 button(1190,242,319,139,()=>wakeTarget(id))
}
function wakeTarget(id){
 if(!known()||!journal||shown<0||ports[tab].fish[shown]!==id||crossing||mission||paused)return;
 if(wakeRecord(id)){openWake(id);return}
 const goal=ternCast(tab,shown);
 goal.escortBird=false;goal.sculling=true;
 journal=false;shown=-1;beginLesson(goal);hit=[];invalidate()
}
function paintWake(rec){
 const canvas=document.createElement('canvas');
 canvas.width=3600;canvas.height=2025;
 const g=canvas.getContext('2d',{alpha:false});
 g.scale(2.5,2.5);g.lineJoin='round';g.lineCap='round';g.imageSmoothingQuality='high';
 const i=rec.port;
 const [paper,sky,sea,deep,verm,glint]=[
  ['#fff9e9','#f3dec1','#3f9289','#083e47','#be4429','#f5d68f'],
  ['#fffcef','#d8e1d6','#508e91','#123849','#b4442c','#f0d196'],
  ['#fff4dc','#f8cfaa','#457b85','#152f47','#c44622','#ffd68e'],
  ['#fbf6e8','#b6cad2','#486c8c','#142344','#af3b27','#f1cb83']
 ][i],slate='#15373d';
 const fill=(p,c,w=0)=>{
  const a=typeof p==='string'?new Path2D(p):p;
  if(w){g.strokeStyle=c;g.lineWidth=w;g.stroke(a)}else{g.fillStyle=c;g.fill(a)}
 };
 const wash=(x,y,u,v,...c)=>{
  const a=g.createLinearGradient(x,y,u,v);
  c.forEach((k,j)=>a.addColorStop(j/(c.length-1),k));return a
 };
 const type=(s,x,y,r,c,font=kai,align='center')=>{
  g.font=r+'px '+font;g.fillStyle=c;g.textAlign=align;g.textBaseline='middle';g.fillText(s,x,y)
 };
 g.fillStyle=wash(0,0,86,555,sky,paper,paper);g.fillRect(0,0,W,H);
 const sun=new Path2D();sun.arc(240,203,102,0,ta);
 fill(sun,i===3?'#fff6d5':wash(240,103,240,308,verm,'#eb834f','#f6bf80'));
 fill('M14 192 C128 195 156 181 222 188 Q262 197 325 189 Q261 202 181 195 C161 194 140 197 14 192 M211 229 Q273 225 332 214 Q367 207 494 209 C398 213 400 211 339 222 Q310 229 211 229',paper+'bc');
 const coast='M-4 270 L24 262 Q58 244 74 250 C92 247 118 207 147 202 Q178 199 196 219 L217 226 L237 247 Q258 241 281 260 L323 285 Q365 274 380 254 L408 240 Q444 234 465 264 C526 279 570 321 623 307 Q721 261 779 328 L820 410 H-4Z';
 for(let n=0;n<3;n++){
  g.save();g.translate(n===1?1440:0,66+n*64);
  g.scale(n===1?-1.19:n===0?1.21:.72,1);
  fill(coast,wash(0,212,0,378,deep+(n===2?'9a':'54'),sea+'30',paper+'00'));
  fill('M18 268 Q72 239 147 202 Q115 230 128 242 Q98 274 31 282 M141 271 Q154 235 191 220 Q172 243 170 252 Q160 266 141 271 M331 285 L408 240 L377 273Z',deep+'11');g.restore()
 }
 // A long, broken line of geese echoes the veer of the two fish.
 for(let n=0;n<6;n++){
  g.save();g.translate([363,414,477,535,589,645][n],[154,136,119,98,137,147][n]);
  const a=[.38,.56,.81,.91,.43,.22][n];g.scale(a,a);g.rotate(-.17+.05*n);
  fill(n%3===1?'M-24 -24Q-11 -23 -1 0Q13 -17 29 -14Q14 -14 3 4L-3 6Q-14 -19 -24 -24':'M-36 -9 Q-12 -9 0 0 Q12 -10 30 -4 Q14 -7 0 6 Q-17 -6 -36 -9',deep+'c9');g.restore()
 }
 const bank='M-6 409 C105 391 212 560 432 564 S818 498 949 465 C1091 428 1165 340 1253 364 C1204 371 1175 410 1192 424 C1212 440 1248 381 1288 409 Q1323 418 1334 451 L1446 387 V820 H-6Z';
 fill(bank,wash(590,397,659,735,sea+'42',sea,deep));
 const curl=(x,y,sc,a)=>{
  g.save();g.translate(x,y);g.scale(sc,sc);g.rotate(a);
  fill('M-190 38 C-21 -10 138 -126 209 -63 Q170 -76 160 -49 C150 -22 207 -54 230 -30 Q189 -35 161 -12 C136 4 123 -8 123 -21 Q128 -73 182 -70 C114 -92 -48 31 -190 38',paper+'a9');
  fill('M-180 44 C-29 17 84 -68 170 -67 M-8 31 C66 12 88 -23 116 -33 Q98 21 187 -1',glint+'cb',1.7);
  g.restore()
 };
 for(let k=0;k<11;k++){
  const wave=new Path2D();
  wave.moveTo(-40,412+k*18);
  wave.bezierCurveTo(222,466+13*k,258,689-3*k,760,526+11*k);
  wave.bezierCurveTo(1014,444+13*k,1079,410+19*k,1185,371+17*k);
  const hue=k%3===0?glint:paper;
  fill(wave,wash(782,403,1175-k*11,403,hue+'a7',hue+'85',hue+'00'),k%4===0?2.1:.92)
 }
 curl(870,508,1.04,-.22);curl(24,497,.58,.48);
 fill('M828 504 C1016 460 1158 287 1261 365 Q1247 358 1227 367 Q1219 356 1199 368 C1148 377 1137 417 1127 414 Q1110 401 1062 428 C966 468 940 500 828 504',wash(842,440,1234,390,paper+'00',paper+'db',paper));
 fill('M970 498 Q1028 473 1054 448 C1023 485 971 524 848 535 Q928 528 970 498 M1151 409 C1191 352 1252 349 1286 386 Q1204 350 1151 409 M1132 430 C1166 439 1165 433 1192 412 Q1192 443 1132 430',paper+'c3');
 for(let n=0;n<6;n++){
  const wing=new Path2D();
  wing.moveTo(824+n*45,568+n*6);
  wing.bezierCurveTo(1102,512+18*n,1176,374+17*n,1251,387+7*n);
  wing.bezierCurveTo(1335,399+8*n,1305,493+13*n,1463,393+n*12);
  fill(wing,wash(921,468,1410,452,sea+'00',paper+'cc',glint+'96'),n===0?2:1)
 }
 fill('M-8 514 C168 494 267 625 520 617 C790 608 859 503 1145 540 Q1333 564 1460 446 V835 H-8Z',wash(0,496,4,740,sea+'aa',deep+'ec',deep));
 for(let n=0;n<10;n++){
  const a=new Path2D();
  a.moveTo(-10,536+n*10);
  a.bezierCurveTo(192,558+n*7,364,719+n*2,668,605+n*6);
  a.bezierCurveTo(923,514+n*11,1153,677+n*7,1466,461+n*17);
  fill(a,n===0?paper+'bd':n%3===0?glint+'87':sea+'a9',n%4===0?1.75:.88)
 }
 // The original atlas is contour-traced at print resolution. Preserve
 // silhouette proportions for flatfish and long pelagic species alike.
 const body=(id,x,y,ww,hh,a,pigment)=>{
  const plate=inkPlate(id,pigment),scale=min(ww/plate[3],hh/plate[4]);
  const w=plate[3]*scale,h=plate[4]*scale;
  g.save();g.translate(x,y);g.rotate(a);
  g.drawImage(...plate,-w*.5,-h*.5,w,h);
  g.restore();plate[0].width=0
 };
 // The bright arcs are carried by the same line as the surge.
 const strand=wash(206,477,1060,171,sea+'00',sea+'77','#ae763e9e','#c0864700');
 for(let n=0;n<5;n++){
  const a=new Path2D();a.moveTo(-6,424+n*9);
  a.bezierCurveTo(164,411+12*n,184,563+17*n,441,508+6*n);
  a.bezierCurveTo(751,425+n*11,846+n*20,114+n*21,1125,185+n*5);
  fill(a,strand,n===0?2:1.04)
 }
 body(rec.big,544,407,720,266,-.238,[[11,54,54],[10,53,62],[14,37,63],[24,28,64]][i]);
 body(rec.id,1028,170,285,124,-.21,[73,49,19]);
 g.save();g.translate(147,496);g.rotate(.16);
 fill('M-200 -32 Q-120 -104 84 -1 Q141 34 263 34 C122 58 43 13 -54 9 Q-168 -19 -200 -32',wash(-26,-30,4,108,paper+'98',sea+'a2',sea+'00'));
 fill('M-211 -17 Q-98 -100 79 -4 Q129 23 248 37 Q144 39 55 -7 T-211 -17',paper);
 fill('M-200 -40 Q-100 -109 55 -26 Q136 27 183 17 Q134 25 48 -23 Q-85 -98 -200 -40 M19 -16 Q108 42 202 42 Q105 51 19 -16',glint);
 g.restore();
 // Signature in the unoccupied sky.
 for(const [k,c] of [...'逐浪图'].entries())type(c,1321,102+k*79,77,slate,brush);
 if(rec.flourish===1&&hasFlourish(historyBook[rec.id])){
  const prev=C;
  try{
   C=g;
   seaTern(764,122,1.38,1,-1.17,.27,.36,.13,false,i);
   flourishSeal(1321,331,65,true)
  }finally{C=prev}
 }else{
  g.save();g.translate(1321,329);g.rotate(-.046);g.fillStyle=verm;g.fillRect(-25,-25,50,50);
  g.strokeStyle=paper;g.lineWidth=1.3;g.strokeRect(-21,-21,42,42);type('潮',0,0,36,paper,brush);g.restore()
 }
 for(const [k,c] of [...ports[i].n].entries())type(c,1249,88+k*34,28,slate);
 const order=1+9*i+ports[i].fish.indexOf(rec.id);
 type('第 '+String(order).padStart(2,'0')+' 幅',1260,694,24,glint);
 type(ports[i].sky+'   ·   '+(rec.dir<0?'左引':'右引'),1260,743,23,paper);
 const list=[[rec.big,rec.trophy],[rec.id,rec.weight]];
 list.forEach(([id,kg],k)=>{
  const x=94+501*k;
  type(k?'迎浪引路':'随线追来',x,704,22,glint,kai,'left');
  type(catalog[id][0],x,751,min(43,354/catalog[id][0].length),paper,brush,'left');
  type(kg.toFixed(2)+' kg',x+343,704,25,paper,kai,'right')
 });
 fill('M514 692V754M1037 692V754',glint+'88',1.4);
 return canvas
}
