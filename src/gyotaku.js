// The stroke, transfer and eye all use the same fish, atlas and pose.
// This transient portrait belongs to the catch, not the best-in-species log.
const tideInkShader=`
  // Transfer the live mesh in its last airborne pose, from the tail to the gill.
  // Pigment follows the original scales and fin rays. No paper/grain texture.
  if(transferInk.x>0.0){
    float seam=uv.x + .060*sin(uv.y*5.3+uv.x) + .017*sin(uv.y*15.0+uv.x*7.1);
    float fill=1.0-smoothstep(transferInk.x-.09,transferInk.x+.045,seam);
    float tone=dot(color,vec3(.265,.59,.145));
    float lit=smoothstep(.08,.96,tone);
    vec3 pigment=mix(vec3(.025,.119,.157),vec3(.052,.315,.343),smoothstep(.04,.56,lit));
    pigment=mix(pigment,vec3(.878,.898,.790),smoothstep(.36,1.08,lit));
    float spine=smoothstep(.44,.57,uv.y)*(1.-smoothstep(.62,.76,uv.y));
    float goldBand=spine*smoothstep(.06,.29,color.r-color.b)*.60;
    pigment=mix(pigment,vec3(.89,.616,.276),goldBand);
    pigment+=vec3(.22,.102,.019)*smoothstep(.64,.94,lit)*smoothstep(.09,.26,color.g-color.b);
    float rim0=1.-smoothstep(.0,.015,abs(seam-transferInk.x+.02));
    if(d2<1.38){
      // The eye is painted by the player, in UV coordinates, even as the animal turns.
      float r=sqrt(d2);
      vec3 baseEye=mix(vec3(.049,.173,.175),vec3(.68,.51,.27),smoothstep(.43,.86,r));
      baseEye=mix(baseEye,vec3(.066,.196,.20),smoothstep(.71,1.,r));
      vec3 filled=mix(vec3(.018,.075,.1),vec3(.968,.636,.192),smoothstep(.54,.64,r));
      filled=mix(filled,vec3(.055,.141,.15),smoothstep(.77,.95,r));
      filled+=vec3(.97,.97,.93)*(1.-smoothstep(.156,.222,length(eye-vec2(-.255,-.27))));
      filled+=vec3(.64,.51,.29)*(1.-smoothstep(.0,.09,length(eye-vec2(.32,.18))));
      float push=1.-smoothstep(transferInk.y*1.35-.16,transferInk.y*1.35+.03,r+.09);
      pigment=mix(pigment,mix(baseEye,filled,push),1.-smoothstep(.89,1.13,r));
    }
    color=mix(color,pigment,fill)+vec3(.29,.20,.067)*rim0;
    float dr=sqrt(d2);
    float aureole=1.-smoothstep(.02,.16,abs(dr-1.0-transferInk.y*1.35));
    float sheen=exp(-1.65*d2)+.33*exp(-.21*d2);
    color+=vec3(.59,.45,.20)*transferInk.z*(sheen+.68*aureole);
  }
`
function createCatchPrint(state,skies,label,smallLink,cast,quietPrint){
 const print={reset,show,paint:paintNew,back:backToWater,dot:dotEye,adjustLift,splash,save:savePicture}
 function reset(){
  Object.assign(print,{active:false,printAge:-1,eye:0,gleam:0,ink:0,pose:null,lock:null,hires:false,still:false,
   paperAt:null,stampAt:null,freeze:null,plate:null,failed:false})
 }
 reset()
 return print

 function show(){
  if(play!=='won'||age<.44||print.active||!state.imprint||paused)return
  print.active=true;print.paperAt=age;print.printAge=0;hit=[];invalidate()
 }
 function splash(){
  if(quietPrint?.matches||!print.pose?.large)return
  const x=site===2?655:720
  crestJets(C,x-315,418,age-.04,-1,.91)
  crestJets(C,x+260,421,age-.50,1,.58)
 }
 function backToWater(){
  reset();hit=[];invalidate()
 }
 function dotEye(){
  if(print.stampAt!==null||print.paperAt===null||age-print.paperAt<1.48&&!quietPrint?.matches)return
  print.stampAt=age;print.still=false;hit=[];invalidate()
 }
 function adjustLift(f){
  const p=print.printAge
  if(quietPrint?.matches)return
  if(p<0){
   if(!f.large)return
   // The wrist yields to the weight, then the tail breaks the surface again.
   const a=age
   const kick=gripEase(a,.04,.235)*(1-gripEase(a,.235,.65))
   const settle=gripEase(a,.44,.67)*(1-gripEase(a,.67,1.13))
   f.fishY-=48*kick-14*settle
   f.tilt-=.172*kick-.067*settle
   f.fishX+=45*kick
   f.span*=1+.072*kick
  }else{
   const load=gripEase(p,0,.125)*(1-gripEase(p,.125,.23))
   const u=cl((p-.13)/.47),arc=1-(1-u)*(1-u)
   f.fishY+=23*load-(f.large?130:94)*arc
   f.tilt+=.062*load-(f.large?.36:.23)*sin(pi*u*.9)-.07*arc
   f.span*=1+.215*arc;f.h*=1+.215*arc
   f.fishX+=(site===2&&f.large?60:14)*arc-18*load
   if(!f.large){f.netAlpha*=1-gripEase(p,.26,.55);f.netY+=67*arc}
   f.stroke.bend=mix(f.stroke.bend,.34,arc)
   f.stroke.tail=mix(f.stroke.tail,-.41,arc)
   f.stroke.spring=mix(f.stroke.spring,.25,arc)
  }
 }
 // Several narrow sheets of water, each torn loose at a different velocity.
 function crestJets(g,x,y,u,side,s){
  if(u<=0||u>1.12)return
  g.save();g.translate(x,y);g.scale(side*s,s);g.lineCap='round'
  for(let i=0;i<9;i++){
   const p=(u-.012*i)/(.56+.18*cos(i*3.16)+.023*i)
   if(p<=0||p>=1)continue
   const dx=100+18*i,vy=38+100*(.5+.5*sin(i*2.20+.7))
   const point=q=>[q*dx+2*i,-4*q*(1-q)*vy+q*q*12]
   const [a,b]=point(p),[c,d]=point(max(0,p-.034))
   g.globalAlpha=sin(pi*sqrt(p))*.92
   const r=1.8+.87*cos(i*2.8)
   g.beginPath();g.moveTo(c,d);g.lineTo(a,b);g.lineWidth=r*1.6;g.strokeStyle='#eafffa';g.stroke()
   if(p<.61&&i%2===0){
    g.beginPath();g.moveTo(0,3)
    for(let j=1;j<=16;j++)g.lineTo(...point(p*.83*j/16))
    for(let j=16;j>=0;j--){let [a,b]=point(p*.83*j/16);g.lineTo(a,b+(1-j/16)*12)}
    g.fillStyle='#d2fff5';g.globalAlpha*=.66*(1-gripEase(p,.20,.61));g.fill()
   }
  }
  const q=cl(u/1.08)
  g.globalAlpha=sin(pi*sqrt(q))*.92
  for(let i=0;i<3;i++){
   const rx=(182+64*i)*sqrt(q)
   g.beginPath();g.ellipse(0,6+i*4,rx,rx*.111,.021,.07,.98+i*.41)
   g.lineWidth=3.9-i;g.strokeStyle=i===0?'#f8ffed':'#b7ebdb';g.stroke()
  }
  g.restore()
 }
 function brushEye(plate,w,h,after){
  const coords=print.eyes?.[selected]
  if(!coords||after<0)return
  const [x,y,r]=coords,crop=plate.crop
  const cx=((x-crop.x)/crop.w-.5)*w,cy=((y-crop.y)/crop.h-.5)*h
  const radius=r*w/crop.w
  function dot(x0,y0,size,colour){
   C.beginPath();C.arc(x0,y0,size,0,ta)
   C.fillStyle=colour;C.fill()
  }
  C.save()
  C.translate(cx,cy)
  C.scale(radius,radius)
  C.globalAlpha*=gripEase(after,0,.13)
  dot(0,0,.93,'#08232b')
  dot(0,0,.76,'#efa845')
  dot(0,0,.57,'#051c23')
  dot(-.24,-.22,.179+.075*print.gleam,'#fff9e6')
  dot(.26,.21,.065,'#ffdfaa')
  C.restore()
 }
 function drawPrintFish(q,after){
  const k=gripEase(q,.55,1.36),p=print.freeze
  print.ink=gripEase(q,.55,1.40)*1.23
  print.eye=gripEase(after,0,.16)
  print.gleam=gripEase(after,.11,.19)*(1-gripEase(after,.19,.37))
  // Each atlas cell has different margins. The painted height, not
  // the transparent cell, limits the portrait for deep and flat species.
  const w=mix(p.fishW,p.target,k),dy=p.originY*w/p.fishW
  C.save()
  C.translate(mix(p.fishX,746,k),mix(p.fishY,297,k))
  C.rotate(mix(p.tilt,p.angle,k))
  if(swimmer)swimmer(selected,0,dy,w,p.phase,p.yaw,p.roll,0,-1,0,p.stroke)
  else{
   if(k<1)fishArt(selected,0,dy,w,p.phase,p.yaw,p.roll)
   if(k>0){
    const plate=print.plate??(print.plate=inkPlate(selected,[8,54,60]))
    const span=min(.86*w,932,348*plate[3]/plate[4]),h=span*plate[4]/plate[3]
    C.globalAlpha=k
    C.drawImage(...plate,-span/2,-h/2,span,h)
    brushEye(plate,span,h,after)
   }
  }
  C.restore()
 }
 function printPicture(q,after,exporting){
  const trip=[tideNames[+flood],skies[state.weather],baits[state.bait],state.meters.toFixed(1)+' 米'].join('   ·   ')
  const proof=state.imprint
  if(globalThis.chaoshengFish?.print(C,selected,{
   q,after,exporting,mass,brush,kai,trip,port:port().n,name:catalog[selected][0],
   record:after>=0?proof.merit:'',title:proof.title
  }))return
  renderScroll(q,after,exporting)
  drawPrintFish(q,after)
  sealText(q,after,exporting)
 }
 function savePicture(){
  if(!print.active||print.stampAt===null||!print.freeze)return
  const prev=C,canvas=document.createElement('canvas'),a=document.createElement('a')
  canvas.width=2880;canvas.height=1620
  try{
   C=canvas.getContext('2d',{alpha:false});C.scale(2,2);print.hires=true
   printPicture(3,2,true)
   a.href=canvas.toDataURL('image/png')
   if(!a.href.startsWith('data:image/png'))throw Error('PNG unavailable')
   a.download=port().n+'·'+catalog[selected][0]+'·'+mass.toFixed(2)+'kg.png'
   document.body.appendChild(a);a.click();print.failed=false
  }catch{print.failed=true}
  finally{a.remove();C=prev;print.hires=false;canvas.width=0;invalidate()}
 }
 function paintNew(){
  const still=quietPrint?.matches
  const q=still?2:age-print.paperAt,after=print.stampAt===null?-1:still?1:age-print.stampAt
  if(print.freeze&&q<1.39&&print.freeze.large){
   C.save();sideRail(landingFrame(0));C.restore()
   crestJets(C,371,428,q-.125,-1,1.24)
  }
  if(!print.freeze){
   print.printAge=min(.55,q)
   landing(false,0)
   if(!still&&print.pose?.large)crestJets(C,371,428,q-.125,-1,1.24)
   if(q<.55)return
   const p=print.pose
   if(!p){backToWater();return}
   const ratio=flankHeight[selected]*.001
   const target=min(1050/p.fit,340/ratio,1240)
   const angle=-cl((437-target*ratio)/(target*p.fit),.035,.119)
   print.freeze={...p,target,angle}
   print.lock=t
  }
  printPicture(q,after,false)
  if(q<1.48)return
  if(after<0){
   C.save();C.globalAlpha=gripEase(q,1.48,1.76)
   label('轻点画面，为鱼点睛',720,761,36,gold,brush)
   C.restore();button(720,405,1440,810,dotEye)
   if(q>1.8)print.still=true
  }else if(after>.43){
   C.save();C.globalAlpha=gripEase(after,.43,.72)
   smallLink('回到船上',324,762,266,backToWater)
   const hot=button(720,760,295,93,savePicture)
   label(print.failed?'导出失败，重试':'保存鱼拓',720,762,print.failed?33:39,hot?ivory:gold,brush)
   smallLink('再钓一尾',1116,762,266,cast)
   C.restore()
   if(after>.78)print.still=true
  }
 }
 // Two washes meet on the original waterline. The image is continuous
 // even in the middle of the transfer and the moving fish stays in front.
 function renderScroll(q,after,exporting){
  const g=C, full=exporting||q>1.68
  const k=gripEase(q,.39,1.39)
  const tide=gripEase(q,.36,1.58)
  const wash=(a,b,...colours)=>grad(0,a,0,b,...colours)
  const disc=(x,y,r,col)=>{
   if(r<=0)return
   g.beginPath();g.arc(x,y,r,0,ta);g.fillStyle=col;g.fill()
  }
  const edgeX=mix(-660,1850,k)
  function arcEdge(dx){
   g.beginPath();g.moveTo(-700,-77);g.lineTo(edgeX+dx+380,-77)
   g.bezierCurveTo(edgeX+dx-155,160,edgeX+dx+228,312,edgeX+dx-47,474)
   g.bezierCurveTo(edgeX+dx-222,578,edgeX+dx-36,718,edgeX+dx-303,902)
   g.lineTo(-700,902);g.closePath()
  }
  g.save()
  if(!full){
   for(const [off,col] of [[94,'#acedea55'],[59,'#39a2a1b2'],[33,'#124e60a1'],[17,'#d6a45d'],[13,'#fff8e2']]){
    arcEdge(off);g.fillStyle=col;g.fill()
   }
   arcEdge(0);g.clip()
  }
  rect(0,0,W,H,wash(0,H,'#f5e5bf','#fff4d9','#fbf3db','#c5dbcd'))
  const swell=gripEase(q,.59,1.44)
  const sunY=213+(1-swell)*146
  const palettes=[['#eb8052','#f9ac6f','#ffde96'],['#bf6e57','#ef9a71','#f3cd95'],['#dc5137','#f39350','#f8cd84'],['#dfbd74','#f6d689','#fff3c3']]
  disc(1026,sunY,153,wash(sunY-160,sunY+155,...palettes[site]))
  path('M785 204 Q937 179 1073 190 Q1270 200 1446 166 L1446 179 Q1261 200 1138 201 Q953 186 785 204','#fff1d6ab')
  path('M1035 237 Q1210 205 1444 219 L1444 225 Q1213 213 1035 237','#fff2c693')
  // Folded basalt peaks of the original lagoon appear behind the fish.
  const mountain='M-25 279 Q30 277 61 260 L94 272 Q167 237 202 255 L277 226 L320 238 L347 216 L366 218 L402 179 L432 173 L469 111 L480 99 L488 98 L496 146 L511 163 L526 134 L535 138 L549 178 Q572 182 598 231 L614 226 Q642 253 659 254 L700 284 Q725 264 753 273 L796 258 L819 261 L858 252 L907 283 L974 294 L1304 298 L1460 255 L1460 660 L-25 660Z'
  for(let j=0;j<3;j++){
   g.save();g.translate([126,0,-90][j],88+j*44-(1-tide)*19)
   g.scale([1.01,1,1.12][j],.84)
   path(mountain,wash(109,290,...[['#618d8c89','#f5eacf00'],['#408283c2','#9dccc333'],['#15506494','#b2dbca21']][j]))
   g.clip(new Path2D(mountain))
   path('M285 233 Q352 249 438 202 L416 222 Q496 178 485 106 Q472 164 455 174 L459 155 Q437 183 395 189 L409 199 Q374 210 285 233Z M486 102 Q467 214 373 237 Q449 228 474 195 L516 253 Q475 141 486 102Z M522 142 Q523 161 503 216 Q523 203 528 184 L539 212Z','#164b562e')
   for(let i=0;i<8;i++){
    g.save();g.translate(486+i*58-180,80+i%3*21);g.rotate(.32-i*.11)
    path('M0 0 Q-14 156 -114 263 L-34 194 L-83 266 Q-46 222 6 9 L40 98Z','#fff7da49');g.restore()
   }
   g.restore()
  }
  path('M0 342 Q240 298 432 349 L382 357 Q223 320 0 364 M888 334 Q1150 303 1440 294 Q1273 321 888 334','#fbf5dcab')
  // Each on-time release adds a bird, up to a small flock.
  for(let i=0;i<min(6,duel.releaseCount||0);i++){
   const b=gripEase(q,.80+.095*i,1.20+.095*i)
   if(!b)continue
   g.save();g.globalAlpha=b*.94
   g.translate([593,676,747,799,511,441][i]-(1-b)*115,[88,63,87,48,67,52][i]+(1-b)*50)
   const r=[.58,.78,.89,.45,.63,.49][i];g.scale(r,r);g.rotate(i%2?.19:-.22)
   path('M-39 -12 Q-17 -16 1 0 Q19 -17 46 -16 Q11 -6 4 6 L5 9 L-1 6 L-3 9 L-4 5 Q-18 -9 -39 -12','#123c46')
   g.restore()
  }
  // A small white sail recalls the boat just outside the reef.
  g.save();g.translate(1311,382)
  path('M-43 -80 L-14 -128 L-19 -85 Z M-12 -116 L-12 -85 L8 -85 Z','#fff8e7')
  path('M-48 -81 Q-32 -78 12 -83 L4 -77 L-36 -75Z','#296568')
  line(-14,-131,-14,-78,'#805a32',1.7);g.restore()
  path('M-8 362 Q317 285 620 397 T1094 393 Q1317 347 1450 351 L1450 815 H-8Z',wash(352,620,'#c4dfd1','#6aaea8','#196971'))
  path('M-8 379 Q193 293 456 383 C670 456 871 540 1140 395 Q1350 319 1460 372 L1460 819 H-8Z',wash(367,610,'#63ada5','#248181','#0f4f5b'))
  // Water curls under the tail. The outer line leaves a clean field for the inscription.
  const current='M-24 401 C112 335 218 483 358 510 C598 557 762 550 960 500 S1270 355 1472 422'
  path('M170 411 Q228 448 300 440 Q246 456 214 440 C254 471 317 478 372 450 Q341 472 300 476 Q413 504 481 470 Q446 510 417 513 Q215 501 170 411Z','#acf2e135')
  path('M136 420 Q238 459 285 490 C347 533 512 505 557 486 C508 526 388 541 284 506 Q209 449 136 420Z','#e5f1d691')
  path('M239 455 Q309 490 358 471 Q335 491 296 482 Q338 505 420 483 C376 503 287 500 239 455Z','#fef9df')
  for(let i=0;i<7;i++){
   g.save();g.translate(0,(i+.075*i*i)*5+13*(1-tide))
   if(!i||i===4)path(current+' L1472 842 H-24Z',i===0?wash(350,650,'#136b72','#205963','#15404e'):wash(411,805,'#125560','#073843','#082531'))
   path(current,null,i===0?'#ffedc0':i===4?'#eac18a':i%3===1?'#96cec07b':'#ece5c657',i===0?3.2:i===4?1.9:1.1)
   g.restore()
  }
  // Tapered traces and foam threads at the ends of the tide, no grain layer.
  for(let i=0;i<6;i++){
   g.save();g.translate(-8,485+46*i);g.rotate(.06*i)
   path('M-10 0 Q95 -37 231 10 Q64 -28 -10 9 M95 9 C122 0 176 9 247 25 Q174 0 95 9','#7cc0ab40');g.restore()
   g.save();g.translate(1452,527+43*i);g.scale(-1,.86);g.rotate(.1*i)
   path('M0 12 C175 -49 219 16 330 22 Q198 19 181 6 Q95 -17 0 20Z','#6cb4a935');g.restore()
  }
  g.restore()
 }
 function sealText(q,after,exporting){
  const g=C
  if(q<1.09)return
  const letter=(s,x,y,px,col=ink,f=kai,align='center')=>{
   g.font=px+'px '+f;g.fillStyle=col;g.textAlign=align;g.textBaseline='middle';g.fillText(s,x,y)
  }
  g.save()
  const name=Array.from(catalog[selected][0])
  // Keep the whole name in one face, including rare characters absent
  // from the brush font. Long titles read right to left in two columns.
  const type=/[魟魣鰤鱵鲀鲉鲯鲹鳀]/.test(catalog[selected][0])?kai:brush
  const split=name.length===8?3:name.length>5?Math.ceil(name.length/2):name.length
  const row=min(109,249/max(split,name.length-split)),fontSize=min(111,row*.98)
  for(let i=0;i<name.length;i++){
   const lag=.19*i/max(1,name.length-1)
   const x=split===name.length?127:i<split?155:77
   const k=gripEase(q,1.12+lag,1.37+lag),y=60+row*(i<split?i:i-split)
   g.save();g.beginPath();g.rect(x-74,y-9,148,k*(row+22));g.clip()
   letter(name[i],x,y+row*.52,fontSize,'#102f39',type)
   g.restore()
  }
  const note=gripEase(q,1.32,1.61)
  g.globalAlpha=note
  const place=port().n
  for(let j=0;j<place.length;j++)letter(place[j],226,99+39*j,32,'#347276',kai)
  g.save();g.translate(1301,109);g.rotate(-.035)
  rect(-25,-43,50,86,'#ae3c24')
  path('M-20 -38 H20 V38 H-20Z',null,'#f8e1af',1.5)
  letter('潮',0,-16,30,'#fff2d0',brush)
  letter('生',0,17,30,'#fff2d0',brush)
  g.restore()
  const j=gripEase(q,1.32,1.62)
  g.globalAlpha=j
  g.save()
  if(exporting)g.translate(0,20)
  g.translate(425,0);g.scale(.93,1);g.translate(-425,0)
  letter(mass.toFixed(2),427,649+12*(1-j),85,'#ffdf99',kai,'right')
  g.restore()
  if(exporting)g.translate(0,20)
  letter('kg',444,662,38,'#e6cd99',kai,'left')
  line(540,617,540,688,'#d9bc80ae',1.6)
  const trip=skies[state.weather]+' · '+tideNames[+flood]+' · '+baits[state.bait]+' · '+state.meters.toFixed(1)+' 米'
  function fact(text,y,px,col){
   g.font=px+'px '+kai
   letter(text,582,y,px*min(1,475/g.measureText(text).width),col,kai,'left')
  }
  fact(trip,636,32,'#ffefd2')
  fact(state.imprint.merit,683,31,'#b8ded0')
  if(after>=0){
   const d=gripEase(after,.19,.45),relax=gripEase(after,.45,.56)
   if(d){
    g.save();g.globalAlpha=d
    g.translate(1172,636-26*(1-d))
    g.rotate(-.079-.065*(1-d))
    const s=1+.56*(1-d)-.08*(1-relax);g.scale(s,s)
    rect(-68,-66,136,132,'#ac351d');rect(-62,-60,124,120,'#f4d7a4');rect(-59,-57,118,114,'#b03923')
    const mark=state.imprint,title=mark.title||'留念'
    const gain=(round(mass*100)-round(mark.oldKg*100))/100
    const sub=mark.first?'第'+state.seen+'种':mark.better?'+'+gain.toFixed(2):'第'+state.log[selected].count+'尾'
    Array.from(title).forEach((c,i)=>letter(c,-28+56*i,-23,48,'#ffeccb',brush))
    g.font='37px '+kai
    letter(sub,0,25,37*min(1,106/g.measureText(sub).width),'#ffe6b9',kai)
    g.restore()
   }
  }
  g.restore()
 }
}
