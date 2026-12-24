// The gold strand is a plan view of the boat's actual path. Samples are
// taken by travelled distance rather than frame number. One best run per fish.
function mapRun(){
 const r=lesson?.runSea;
 if(!r||play!=='sail'||r.met||!r.trace)return;
 const z=boat.z-r.start;
 const n=r.trace.length;
 if(z>=n*.90&&n<21)r.trace.push(round((boat.x-r.origin)*100))
}
function viewSilver(id,one=null){
 const p=one||twinRecord(id)||silverMark(id)
 if(!p||!visible()||paused||rubbing)return;
 const i=ports.findIndex(q=>q.fish.includes(id));
 if(i<0)return;
 const two=Number.isInteger(p.other)
 const name=ports[i].n+'·'+catalog[id][0]+(two?'与'+catalog[p.other][0]+'·双鱼图':'·银浪图')+'.png'
 rubbing={silver:true,two,id,index:i,canvas:silverPrint(id,i,p),name};
 invalidate()
}
function toggleTwin(){
 const id=rubbing.id
 const next=rubbing.two?silverMark(id):twinRecord(id)
 if(next){closePrint();viewSilver(id,next)}
}
function replaySilver(key=null){
 if(!rubbing?.silver||!visible()||paused)return
 const {index,id}=rubbing;
 closePrint();journal=true;tab=index;shown=ports[index].fish.indexOf(id)
 bookSilver(id,key,720,742)
}
function silverPrint(id,i,p){
 const c=document.createElement('canvas')
 c.width=3840;c.height=2160;
 const g=c.getContext('2d',{alpha:false,willReadFrequently:true})
 g.scale(8/3,8/3);g.lineWidth=1;g.lineJoin='round';g.lineCap='round'
 g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high'
 const [night,mid,verge,sun,air,cream,pigment]=[
  ['#082c37','#126269','#51ada0','#f05c35','#ffcd97','#fff4d8',[7,44,49]],
  ['#062d43','#245c7a','#64abc0','#f7824a','#acd9d7','#fff5dd',[8,44,68]],
  ['#3a212b','#98453e','#d37a51','#ce3026','#ffb775','#fff1c8',[58,28,20]],
  ['#101f3d','#344979','#5c90b8','#ffb648','#889fca','#fff2c5',[13,30,68]]
 ][i];
 const wash=(x,y,X,Y,...colors)=>{
  const a=g.createLinearGradient(x,y,X,Y);
  colors.forEach((v,j)=>a.addColorStop(j/(colors.length-1),v))
  return a
 }
 const paint=(d,fill,pen,w)=>{
  const h=typeof d==='string'?new Path2D(d):d
  if(fill){g.fillStyle=fill;g.fill(h)}
  if(pen){g.strokeStyle=pen;g.lineWidth=w;g.stroke(h)}
 }
 const disc=(x,y,r,fill)=>{
  g.beginPath();g.arc(x,y,r,0,2*pi);g.fillStyle=fill;g.fill()
 }
 const char=(s,x,y,size,color,font=kai,anchor='center')=>{
  g.textAlign=anchor;g.textBaseline='middle';g.font=size+'px '+font;
  g.fillStyle=color;g.fillText(s,x,y)
 }
 const gilt='#f4ca83',type='#172e38'
 g.fillStyle=wash(0,0,50,390,air,cream,cream);g.fillRect(0,0,W,H)
 const right=p.side>0,two=Number.isInteger(p.other);
 const sunX=right?910:554
 disc(sunX,231,164,wash(0,62,0,396,i===3?cream:sun,i===3?'#ffc970':'#f79950',cream))
 for(let j=0;j<5;j++){
  g.save();g.translate(sunX+[-98,86,-348,374,12][j],117+[0,47,119,73,83][j]);g.scale(j%2?-.7:1,.61)
  paint('M-375 3Q-267 4 -226 -5Q-188 -12 -138 -11Q-73 -10 -35 -19Q6 -30 45 -22Q97 -12 198 -17Q111 -9 52 -16Q10 -23 -26 -12Q-68 1 -135 -2Q-194 -4 -238 2Q-269 7 -375 3',cream+'c4')
  g.restore()
 }
 // Far bluffs and the exposed rock faces between successive washes.
 const bluff='M-22 259 Q26 269 73 231 Q115 210 147 237 L177 224 L211 181 L243 144 Q258 134 275 148 L287 164 L297 161 Q315 168 323 199 Q330 220 358 229 L369 223 Q401 193 427 224 Q465 279 515 270 Q607 228 693 292 Q748 307 852 320L867 505H-22Z'
 for(let j=0;j<5;j++){
  g.save();g.translate(j%2?1441:-1,76+j*31);
  g.scale((j%2?-1:1)*[1.1,1.03,.72,.83,.53][j],1)
  const edge=wash(0,144,0,372,mid+['42','4c','72','92','da'][j],verge+'3f',cream+'00')
  paint(bluff,edge)
  paint('M58 241L106 225L154 242Q109 230 85 250L18 278Z M204 192L243 145L229 185L252 146L248 189L204 232L216 204L190 226Z M306 179L323 199L342 243L333 224Z',night+'12')
  g.restore()
 }
 // Painted flights travel with the bend in the course.
 for(let j=0;j<6;j++){
  g.save();g.translate((right?408:720)+j*48,[137,106,97,114,118,102][j]);
  g.rotate(-.13+j*.033);let k=[.47,.66,1,.87,.48,.34][j];g.scale(k,k)
  paint(j%2?'M-28 -15 Q-9 -11 0 0 Q10 -10 32 -8 Q10 -6 1 5 Q-11 -8 -28 -15':'M-30 -8 Q-15 -9 0 -1 Q13 -18 24 -16 Q14 -14 1 5 Q-12 -6 -30 -8',night+'d4');g.restore()
 }
 const front=right?-1:1;
 g.save();g.translate(front>0?0:1440,0);g.scale(front,1)
 const planes=[
  'M-5 412Q119 343 308 412T726 403 Q926 358 1120 431T1460 380',
  'M-5 402Q121 470 272 434Q519 388 770 473Q1101 531 1244 430Q1362 350 1450 394',
  'M-5 483 C243 275 462 533 679 540 S1120 540 1253 459 Q1352 402 1455 467'
 ]
 planes.forEach((d,n)=>{
  paint(d+'L1455 810H-5Z',wash(0,384+n*45,0,615,verge,n?mid:cream),cream,2.4)
  for(let j=1;j<6;j++){
   g.save();g.translate(0,j*(1.5+j*.58));paint(d,null,j===3?gilt:cream+'74',j===1?1.6:.83);g.restore()
  }
 })
 g.restore()
 // Print a new plate for each fish. Keep the two silhouettes clear
 // of each other, including the bill of a marlin and the tip of an eel.
 function printFish(j,x,y,w,h,angle,mirror,color){
  const face=inkPlate(j,color),k=min(w/face[3],h/face[4]);
  g.save();g.translate(right?x:1440-x,y);g.scale(right?1:-1,1);
  g.rotate(angle);g.scale(mirror?-1:1,1)
  g.drawImage(...face,-face[3]*k/2,-face[4]*k/2,face[3]*k,face[4]*k)
  g.restore();face[0].width=0
 }
 if(two){
  printFish(id,498,309,633,292,-.232,false,pigment)
  printFish(p.other,1032,368,397,202,.226,true,pigment.map((u,n)=>u+[33,11,0][n]))
 }else printFish(id,720,345,883,382,-.174,false,pigment)
 g.save();g.translate(right?0:1440,0);g.scale(right?1:-1,1)
 // Curling sea ribbon, hard top contour and translucent underside.
 const swell='M-9 403 C112 353 202 439 268 503 C431 655 636 579 844 532 C1114 470 1238 694 1453 499'
 paint(swell+' L1453 814H-9Z',wash(0,497,0,713,mid,night,night),cream,6)
 for(let j=0;j<11;j++){
  g.save();g.translate(0,j*j*.43+j*2.4);g.scale(1,1-.004*j);
  paint(swell,null,j===1||j===4?gilt:j%3===0?cream+'8e':verge+'da',j===0?2.25:1);g.restore()
 }
 paint('M-15 364 C105 335 212 408 302 536 C252 499 204 408 79 393 Q-4 393 -12 427Z',wash(42,349,87,454,cream,verge,mid))
 paint('M-12 355C111 311 225 452 261 482 Q157 403 132 397 Q178 423 195 451 Q123 376 47 385 Q105 399 112 425Q49 383 0 410 M89 377 Q77 357 26 365 Q80 348 116 383Z',cream)
 // Tiny schooling fish, reflected in the transparent water along the trough.
 for(let j=0;j<9;j++){
  g.save()
  const u=j/8
  g.translate(910+58*j,(two?516:486)+45*sin(u*2.9)-36*u+13*cos(j*4.2))
  g.rotate(-.22+.57*cos(u*3.2)+.1*cos(5*j));const k=.63+.24*cos(j*4.2)
  g.scale(k,k)
  paint('M-26 -7 Q-23 0 -26 7L-15 1Q6 9 23 -1Q9 -10 -15 -1Z',wash(0,-6,0,6,night,mid,cream,cream))
  paint('M-14 0 Q-3 -2 17 -1Q-6 2 -14 0',gilt)
  g.restore()
 }
 g.restore()
 // The measured path strip, each point samples .9 metres
 // forward, with lateral deviation exaggerated for readability.
 const trace=p.trace
 const y=664
 const coords=trace.map((a,k)=>[255+929*k/(trace.length-1),y-a*.066]);
 const curve=new Path2D();curve.moveTo(...coords[0]);
 for(let k=1;k<coords.length-1;k++){
  const a=coords[k],b=coords[k+1];curve.quadraticCurveTo(...a,(a[0]+b[0])/2,(a[1]+b[1])/2)
 }
 curve.lineTo(...coords.at(-1))
 paint(curve,null,night,8)
 paint(curve,null,gilt,3.1)
 for(const [x,v] of [coords[0],coords.at(-1)]){
  disc(x,v,9,night);disc(x,v,7,gilt);disc(x,v,4,night);disc(x,v,2,cream)
 }
 const x=255+929*p.pivot/18
 const a=coords[cl(round(p.pivot/.9),0,trace.length-1)]
 g.save();g.translate(x,a[1]);g.rotate(-.18*p.side)
 paint('M-22 -4Q-8 -8 28 -1Q19 5 -17 6Z',gilt,cream,1.1)
 paint('M-14 -2L17 -1L-11 3Z',night);g.restore()
 const title=right?1264:176;
 for(let j=0;j<3;j++)char((two?'双鱼图':'银浪图')[j],title,89+j*68,63,type,brush)
 const label=right?1184:256
 for(let j=0;j<3;j++)char(ports[i].n[j],label,94+j*32,26,night)
 g.fillStyle='#b12d1a';g.fillRect(title-21,270,42,42);
 char('潮',title,292,31,cream,brush)
 if(two){
  for(const [j,x,kg] of [[id,312,p.kg],[p.other,1128,p.second]]){
   const s=catalog[j][0]
   char(s,x,724,min(43,336/s.length),cream,brush)
   char(kg.toFixed(2)+' kg',x,773,29,gilt)
  }
  char('合计  '+(p.kg+p.second).toFixed(2)+' kg',720,727,38,cream)
  char((right?'右':'左')+'转航迹',720,771,26,gilt)
  return c
 }
 char(catalog[id][0],113,741,48,cream,brush,'left')
 char((right?'右':'左')+'转航迹    ·    '+p.kg.toFixed(2)+' kg',720,739,33,gilt)
 char('银浪入谱   '+ports[i].fish.filter(k=>silverMark(k)).length+' / 9',1320,739,28,cream,kai,'right')
 return c
}
