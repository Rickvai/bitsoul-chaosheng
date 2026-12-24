// Migration, in 15 seconds. World coordinates in 1440 x 810. The silhouette,
// pigment washes and ridges all follow the same flexing spine, tip to tail.
function whalePass(ctx,seconds,siteIndex){
 const u=((seconds+5.5)%15+15)%15/15;
 const a=6.283185307179586*u;
 const m=720+2420*(u-.5)+316*Math.sin(a);
 const size=.866-.193*Math.cos(a);
 const bay=siteIndex&3;
 const y=420+27*Math.sin(a+.1)+4*Math.sin(3*a+.32);
 const rise=.5-.5*Math.cos(a+.34);
 const juvenileY=y-231+13*Math.sin(2*a+.8)-24*rise**22;
 // A calf stays by the shoulder, occasionally moving into the shaft of light.
 baleenPaint(ctx,m+size*(118+69*Math.cos(a*2+.54)),juvenileY,
   size*(.392+.023*Math.sin(a*2)),a,bay,true);
 baleenPaint(ctx,m,y,size,a,bay,false)
}
const baleenPaint=(()=>{
 const {sin,cos,sqrt,abs,atan2}=Math;
 // Surface light, reflected blue, local ink, deep shadow, subdermal grey,
 // throat, white markings, grazing highlights, transmitted light.
 const color=[
  ['#a7d9c7','#478894','#17394d','#071e2c','#628c98','#a4c3bf','#d6e1cf','#fff0bf','#55bcb4'],
  ['#d3e1d3','#618f98','#233c51','#0d2031','#718ea2','#b7cace','#e0e7df','#ffedce','#7dbab9'],
  ['#f6c79f','#977583','#323047','#121e36','#7f7a94','#b4b1b8','#e9d1bf','#ffe7b0','#db9889'],
  ['#8ebbcf','#416a8c','#162e51','#071830','#3a657f','#7da1bc','#c0d9d9','#d3eeff','#3986b1']
 ];
 const templates=new Map(),flat=new Map();
 const spineX=new Float64Array(51),spineY=new Float64Array(51);
 const tilt=new Float64Array(51),lift=new Float64Array(51);
 function shape(s){
  let p=flat.get(s);
  if(!p){p=new Path2D(s);flat.set(s,p)}
  return p
 }
 function form(s){
  let data=templates.get(s);
  if(!data){
   const values=s.match(/[MLQCZ]|-?(?:\d*\.)?\d+/g);
   data=values.map(v=>v==='M'?-1e4:v==='L'?-2e4:v==='Q'?-3e4:v==='C'?-4e4:v==='Z'?-5e4:+v);
   templates.set(s,data)
  }
  // Transform control points. The small array is shared by both animals.
  let j=0;
  const path=new Path2D();
  while(j<data.length){
   const key=data[j++];
   if(key===-5e4){path.closePath();continue}
   const count=key===-4e4?6:key===-3e4?4:2;
   for(let k=0;k<count;k+=2){
    const x=data[j++],y=data[j++];
    const i=Math.max(0,Math.min(49,(x/20)|0)),f=x*.05-i,g=1-f;
    out[k]=(spineX[i]-tilt[i]*y)*g+(spineX[i+1]-tilt[i+1]*y)*f;
    out[k+1]=(spineY[i]+lift[i]*y)*g+(spineY[i+1]+lift[i+1]*y)*f
   }
   if(key===-1e4)path.moveTo(out[0],out[1]);
   else if(key===-2e4)path.lineTo(out[0],out[1]);
   else if(key===-3e4)path.quadraticCurveTo(out[0],out[1],out[2],out[3]);
   else path.bezierCurveTo(out[0],out[1],out[2],out[3],out[4],out[5])
  }
  return path
 }
 const out=new Float64Array(6);
 function backbone(beat,glide,breath){
  let offset=0,last=0;
  for(let i=0;i<=50;i++){
   const x=i*20,q=Math.max(0,(x-350)/550);
   // A travelling bend rolls into the caudal peduncle. Conserve segment
   // length as the back flexes. The skull never stretches or shears.
   const h=glide*q*q*(sin(beat-1.8*q)+.075*sin(2*beat-3.6*q+.7));
   if(i)offset+=sqrt(Math.max(25,400-(h-last)*(h-last)));
   spineY[i]=last=h;spineX[i]=offset
  }
  for(let i=0;i<=50;i++){
   const a=Math.max(0,i-1),b=Math.min(50,i+1);
   const k=(spineY[b]-spineY[a])/(20*(b-a));
   tilt[i]=k;
   lift[i]=sqrt(Math.max(.05,1-k*k))+breath*.015*Math.max(0,1-abs(i-19)/8)
  }
 }
 // Scattered ridges and three rows of sensory tubercles, with a distinct
 // rim, dark core and cast shadow on each. Positions are anatomical.
 const knobs=[[12,-19,3.1],[29,-27,4.5],[57,-31,3.4],[81,-35,4.5],[111,-38,4.2],[143,-45,3.8],
  [55,-15,3.8],[82,-20,4.8],[105,-20,3.8],[122,-26,4.6],[150,-27,3.2],[174,-31,3.8],
  [31,-7,3.7],[58,-5,3.1],[91,-8,3.7],[135,-9,3.3],[172,-14,2.4],
  [13,22,3],[25,27,4],[42,34,3],[74,42,3.7],[93,43,2.2]];
 return function paintWhale(c,x,y,s,a,site,calf){
  if(x-675*s>1440||x+527*s<0)return;
  const [sky,surf,shade,depth,steel,pearl,salt,tip,water]=color[site];
  const ink=calf?shade:depth;
  const back=calf?['#315467','#374d63','#4e4355','#1f3c5d'][site]:shade;
  const beat=calf?5*a+.64*sin(2*a+.2)+2.2:3*a+.58*sin(a-.2)+.6;
  const breath=sin(a*2.0+.72+(calf?1.2:0));
  const roll=sin(a*2+.42+(calf?3.14:0));
  const glide=(calf?93:81)*(1+.19*sin(a+.84)+.13*cos(2*a));
  const pitch=.078*cos(a+.72)+.024*sin(beat+.44)+(calf?.147*sin(2*a-.72):0);
  backbone(beat,glide,breath);
  c.save();c.translate(x,y);c.rotate(pitch);c.scale(-s,calf?s*1.09:s);c.translate(-503,0);
  c.lineJoin='round';c.lineCap='round';
  const inheritedAlpha=c.globalAlpha;
  if(calf)c.globalAlpha*=.94;
  const linear=(x,y,x2,y2,...inks)=>{
   const p=c.createLinearGradient(x,y,x2,y2);inks.forEach((v,i)=>p.addColorStop(i/(inks.length-1),v));return p
  };
  const light=(x,y,r,first,end)=>{
   const l=c.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,first);l.addColorStop(1,end);return l
  };
  const paint=(p,f,e,w=1)=>{
   if(f){c.fillStyle=f;c.fill(p)}
   if(e){c.strokeStyle=e;c.lineWidth=w;c.stroke(p)}
  };
  const brush=(p,f,e,w)=>paint(shape(p),f,e,w);
  const flex=(p,f,e,w)=>paint(form(p),f,e,w);
  const disc=(x,y,rx,ry,f,ang=0)=>{
   c.fillStyle=f;c.beginPath();c.ellipse(x,y,rx,ry,ang,0,6.283185307179586);c.fill()
  };
  // Far pectoral blade seen foreshortened under the throat.
  c.save();c.translate(289,53);c.rotate(.62+.24*roll+.13*sin(beat+.27)+(calf?.31:0));c.scale(.58,.61);
  brush('M-22 5 Q-40 38 -21 68 Q-23 82 -9 95 Q-10 112 12 121 Q13 136 39 149 Q43 162 63 167 Q69 181 93 187 Q99 197 127 201 Q141 211 161 207 C200 222 236 217 255 206 Q261 201 249 197 Q175 178 109 107 C63 54 38 18 17 -9Z',
    linear(45,95,11,185,ink,back,steel,surf),ink+'af',1.7);
  brush('M2 105 Q13 136 58 155 Q80 175 111 184 Q183 219 253 203 Q209 222 160 207 Q130 208 98 191 Q44 176 2 105',pearl+'55');
  c.restore();
  // Broad, horizontal flukes. The near lobe turns towards the camera and
  // the far lobe turns away. Both feather a little behind the final stroke.
  c.save();c.translate(spineX[44],spineY[44]);
  c.rotate(atan2(tilt[44],lift[44])+.24*cos(beat-2.32));
  const bank=.434+.13*roll+.065*cos(beat-1.88);
  c.transform(1,.064*sin(beat-2.41),.15+.065*roll,bank,0,0);
  brush('M-18 -8 C-4 -21 -5 -48 8 -73 Q26 -115 93 -150 Q124 -166 136 -162 Q101 -138 92 -114 Q81 -99 84 -96 Q78 -90 81 -87 Q76 -83 77 -75 Q70 -67 72 -53 Q68 -47 71 -41 Q67 -26 73 -21 L73 -12 L81 -7 L77 3 L62 7 L-18 10Z',
    linear(-13,-52,77,-40,sky,steel,back,ink),ink+'c6',1.2);
  brush('M-4 -29 C6 -105 90 -152 126 -160 Q20 -103 -4 -29 M11 -46 Q46 -119 96 -135 Q51 -106 11 -46',sky+'ac');
  brush('M-20 -6 C3 -7 10 -11 40 -4 L60 3 L85 -4 L91 12 L98 16 L108 34 L117 40 L121 48 L134 53 L138 61 L165 74 L168 79 Q199 94 230 96 C194 117 164 141 113 137 Q59 129 30 98 C11 78 7 48 -6 30 L-21 13Z',
    linear(75,-9,46,123,ink,back,surf,steel),ink+'ae',1.6);
  brush('M6 24 Q35 99 99 113 C137 126 187 112 222 97 Q169 139 117 130 C70 128 18 94 6 24 M55 24 Q83 77 159 100 Q104 89 75 63Z',pearl+'62');
  brush('M-12 0 Q25 -8 55 5 Q14 5 34 61 Q7 12 -12 0 M67 14 Q91 53 138 78 L132 62 Q153 79 189 93 Q113 91 67 14',ink+'64');
  brush('M44 104 Q115 155 210 103 Q124 160 44 104',salt+'96');
  c.restore();
  const torso=form('M0 6 Q-2 -8 11 -15 L17 -16 Q20 -26 32 -26 L52 -29 Q60 -32 65 -30 L80 -34 Q84 -38 92 -35 Q124 -39 154 -47 Q180 -52 202 -58 Q208 -63 221 -62 Q233 -68 249 -64 C323 -94 392 -98 468 -87 Q537 -78 587 -67 Q603 -72 617 -72 Q636 -72 648 -78 Q666 -91 683 -88 Q670 -78 676 -63 Q677 -52 704 -46 C752 -38 810 -14 887 -12 Q901 -8 907 1 L886 12 Q811 15 733 47 C664 70 553 98 445 103 C351 114 228 117 143 88 C81 68 40 48 14 32 Q-2 22 0 6Z');
  const bodyTone=linear(333,-93,351,102,sky,surf,back,ink,back,steel);
  paint(torso,bodyTone,ink+'63',1.13);
  c.save();c.clip(torso);
  // Dark pigment along the caudal keel sits below the surface reflection.
  c.fillStyle=linear(649,0,896,0,back+'00',back+'81',ink+'e8');
  c.fillRect(640,-186,310,383);
  // Thin washes follow the larger muscle groups. Leave the dark saddle
  // intact beneath the reflected light and keep the lower lip unbroken.
  flex('M-6 -17 L304 -126 L567 -124 L709 -67 Q561 -77 530 -50 Q492 -35 398 -50 Q289 -54 182 -21 Q71 -2 -6 -17',linear(345,-94,355,-14,sky+'ae',surf+'8b',water+'00'));
  flex('M242 -24 C407 -50 459 -27 535 -50 Q622 -68 728 -18 C643 -7 579 -15 500 -3 C388 18 324 -32 242 -24',back+'5c');
  flex('M142 -17 Q197 -58 304 -65 Q230 -41 211 -19 Q185 -13 142 -17 M327 -37 C383 -72 471 -68 546 -55 Q435 -78 327 -37 M495 -36 Q556 -50 651 -45 Q563 -45 495 -36',sky+'25');
  flex('M307 -74 Q338 -84 392 -80 Q325 -76 293 -58 L269 -60Z M511 -73 Q577 -58 599 -61 L557 -56Z M674 -78 Q663 -58 689 -47 L650 -56 L665 -67Z',sky+'48');
  flex('M371 26 Q484 47 582 20 Q747 -23 875 -10 Q769 -9 677 31 Q579 70 459 77 Q400 70 371 26',ink+'69');
  flex('M280 18 Q421 63 494 56 Q534 59 658 33 Q582 83 477 92 Q316 117 280 18',steel+'32');
  flex('M486 35 Q572 24 630 11 L680 9 Q750 -3 827 -5 C712 -2 596 41 486 35 M477 47 Q588 42 627 24 Q586 47 477 47',steel+'35');
  flex('M652 31 Q783 -1 875 1 Q789 0 702 29 L746 17 Q712 22 652 31 M722 42 Q835 2 890 7 L906 41 L733 63Z',steel+'40');
  flex('M433 96 Q497 79 509 80 L526 74 Q512 76 570 65 Q631 43 698 41 L680 48 L719 37 Q782 22 791 24 Q604 113 445 107Z',pearl+'80');
  // The white field is interrupted by long slate markings distally, very
  // different in scale from the irregular short ridges on the rostrum.
  const ventral=form('M-10 -3 Q36 1 72 1 Q147 1 217 22 L242 24 Q284 29 317 49 Q364 67 412 57 L403 62 Q432 54 448 60 L491 60 L475 65 Q500 57 537 58 L527 62 Q558 59 571 54 L603 49 L596 54 L639 52 Q599 69 560 76 Q631 62 692 57 C502 157 99 153 -10 19Z');
  paint(ventral,linear(197,7,176,109,steel,pearl,salt,pearl,steel));
  c.save();c.clip(ventral);
  flex('M14 11 Q113 38 164 54 Q230 79 377 97 Q441 90 526 81 Q418 122 189 104 Q-11 28 14 11',linear(216,31,216,106,salt+'66',tip+'41',sky+'53'));
  flex('M394 83 Q494 54 536 65 Q488 74 418 82 Q453 76 394 83 M455 90 Q489 74 569 65 Q503 83 455 90 M483 91 Q513 86 523 84 Q519 86 483 91 M565 71 L587 72 L561 81Z',back+'83');
  // Converging rorqual throat folds. Shadow and a fine crown follow the
  // same long curve, tapering and compressing under the fin.
  for(let i=0;i<14;i++){
   const f=i/13,h=sin(i*5.6)*1.2;
   const bx=15+i*3.9,by=8+i*2.16;
   const ax=84+38*f,ay=8+65*f+h;
   const mx=278-24*f,my=44+70*f;
   const ex=539-222*f*f,ey=71+52*f+h;
   c.beginPath();c.moveTo(bx,by);c.bezierCurveTo(ax,ay,mx,my,ex,ey);
   c.bezierCurveTo(mx,my+3.1,ax+3,ay+1.4,bx,by);
   c.fillStyle=i<3?back+'c2':back+'81';c.fill();
   c.beginPath();c.moveTo(bx,by+.55);c.bezierCurveTo(ax,ay+2.3,mx,my+4,ex,ey+.5);
   c.bezierCurveTo(mx,my+5,ax+3,ay+3.3,bx,by+.55);c.fillStyle=salt+'c9';c.fill()
  }
  // Soft broken washes on the keel; darker island markings follow
  // the direction of the ridges rather than crossing the throat.
  brush('M50 27 Q110 44 125 47 Q95 38 110 39 Q142 50 184 59 Q146 46 94 35 L114 43 Q66 24 50 27 M87 55 Q118 65 168 75 Q150 75 178 83 Q128 74 87 55',steel+'78');
  brush('M20 16 Q59 26 87 30 Q39 25 20 16 M61 33 L78 35 L89 42 L74 36 M137 54 Q164 60 177 63 Q158 61 137 54 M162 73 Q215 83 272 89 Q234 89 215 85 L205 87Z',ink+'48');
  brush('M98 28 Q133 33 153 39 L168 38 Q181 46 197 48 Q185 47 164 42 L166 45 M78 48 Q102 59 124 65 Q107 60 92 58Z',ink+'38');
  brush('M15 13 Q63 17 117 21 L95 22 Q38 18 15 13 M95 51 Q149 65 169 65 L179 69 Q152 68 95 51',pearl+'aa');
  flex('M221 20 Q274 60 383 83 Q446 99 520 82 L474 123 L222 120Z',light(348,66,127,ink+'be',ink+'00'));
  c.restore();
  // Cylindrical falloff over the cheek and temple.
  brush('M8 -8 Q153 -37 239 -56 Q267 -58 334 -52 Q279 -36 270 -14 Q238 10 214 16 Q145 -1 36 3Z',linear(97,-50,108,7,sky+'95',surf+'92',ink+'8d'));
  brush('M57 -4 C103 -17 169 -12 202 -30 Q232 -41 260 -39 Q239 -34 228 -25 C190 -2 123 -12 57 -4 M159 -38 Q196 -54 216 -47 Q193 -49 159 -38',sky+'24');
  brush('M189 -2 Q223 -14 235 -28 Q271 -49 320 -44 Q256 -37 241 -4 L218 7Z M9 3 Q125 -3 225 16 Q209 4 101 -7 Q60 -9 9 3',ink+'66');
  // Surface light slides over the back as the body crosses the sunlit
  // water. It follows the form even in the bent rear third.
  const lit=280+196*sin(a-.96)+45*roll;
  flex('M-4 -3 L-5 -121 L870 -125 L908 -4 Q750 -32 660 -17 Q574 -21 541 -27 Q413 -41 334 -27 C285 -4 207 -28 152 -10 Q83 -3 -4 -3',light(lit,-96,169,tip+'75',water+'00'));
  flex('M-2 -16 Q93 -12 161 -47 Q203 -63 262 -73 Q331 -118 635 -105 L603 -88 Q424 -102 415 -84 C357 -87 297 -71 264 -63 L248 -61 Q215 -62 166 -40 Q115 -37 87 -30 L40 -26Z',sky+'6d');
  // Light caustics have closed, tapered edges, never glitter points.
  c.save();
  for(let j=0;j<5;j++){
   const z=a*2.0+j*3.12;
   const drift=13*sin(z),start=139+j*88+18*sin(a+.9*j),k=-59-.039*(start-125)+drift;
   const hi=k+9*cos(1.4*j+a),low=k+12*cos(z);
   c.beginPath();c.moveTo(start-71,k+14);
   c.bezierCurveTo(start-36,k+9,start-31,hi,start+20,hi);
   c.quadraticCurveTo(start+61,hi+3,start+78,low-7);
   c.quadraticCurveTo(start+58,hi+6,start+22,hi+2.1);
   c.bezierCurveTo(start-15,hi+1,start-35,k+12,start-71,k+14);
   c.globalAlpha=inheritedAlpha*(calf?.46:.61)*(.32+.20*sin(z-1));
   c.fillStyle=tip;c.fill()
  }
  c.restore();
  // Small pale scars, aligned with the skin rather than the frame.
  brush('M170 5 Q169 13 182 22 Q166 14 170 5 M159 2 Q164 14 170 15 Q161 15 159 2 M222 -29 L245 -44 Q237 -35 222 -29 M245 30 Q271 36 299 35 Q279 40 245 30 M85 -15 L96 -12 L90 -12Z',pearl+'5f');
  // Longer descending pressure strokes in the flank break up large
  // fields of pigment. Bend these strokes with the dorsal muscles.
  flex('M293 -28 C358 -65 404 -40 471 -54 Q460 -47 478 -50 Q398 -26 293 -28 M449 -32 C494 -35 542 -60 616 -54 Q575 -54 539 -41 L554 -45 Q490 -21 449 -32',steel+'31');
  flex('M315 8 Q359 -24 467 -12 Q535 -6 591 -19 C546 3 474 -8 461 -2 Q380 -5 315 8 M397 28 C496 6 582 22 680 -20 Q614 12 562 12 C506 20 448 10 397 28',surf+'24');
  flex('M376 38 Q429 62 569 34 C456 65 401 53 376 38 M670 -24 Q756 -3 818 -8 Q788 -9 749 -10 Q696 -12 670 -24',steel+'32');
  flex('M256 -43 C333 -51 334 -65 432 -64 L377 -55 Q412 -64 485 -53 Q437 -54 423 -52 L431 -50 Q336 -54 305 -43Z',sky+'1c');
  flex('M350 -8 Q425 -21 548 -18 Q485 -14 450 -9 Q386 -15 350 -8 M519 -23 Q552 -42 604 -34 Q556 -34 519 -23 M551 18 Q616 20 699 -9 Q628 20 551 18',sky+'1e');
  // End the flank washes with long dry-brush strokes. No stippling.
  flex('M353 -60 L433 -66 Q392 -61 353 -60 M389 -58 Q413 -63 433 -62 L413 -61 M555 20 Q626 15 668 3 Q622 17 555 20 M461 46 L493 45 Q484 46 461 46 M582 -2 Q651 -19 677 -31 Q636 -11 582 -2',sky+'36');
  flex('M401 -70 Q433 -69 481 -73 Q436 -71 401 -70 M534 -49 Q587 -53 597 -55 L576 -51 Q548 -48 534 -49 M569 1 Q637 -15 668 -28 Q606 -2 569 1 M420 -3 Q497 -5 538 -10 Q463 -4 420 -3',pearl+'45');
  flex('M114 -31 Q163 -47 230 -46 Q306 -62 351 -62 Q279 -59 219 -34 Q263 -59 148 -35Z M231 -39 L284 -56 L267 -45 L254 -46Z',sky+'2f');
  flex('M471 80 Q538 65 615 51 L588 56 L599 51 L557 56 L573 50 L526 61 L529 59 L459 72Z M498 82 Q533 73 563 72 Q535 80 498 82Z',ink+'70');
  flex('M279 -43 Q309 -50 337 -71 L338 -63 Q319 -50 279 -43 M373 -78 Q422 -70 449 -76 Q431 -67 373 -78 M459 -74 Q483 -79 506 -78 L481 -73Z',sky+'3f');
  // A slanted shaft travels across the shoulder without affecting
  // pixels outside the contour.
  const sun=site%2?-1:1;
  const cross=364-105*sin(a)+36*cos(2*a);
  c.fillStyle=linear(cross-144,-120*sun,cross+144,120*sun,sky+'00',sky+'0b',sky+'21',sky+'07',sky+'00');
  c.fillRect(0,-124,862,248);
  c.restore();
  // The raised peduncle runs into the fluke saddle.
  flex('M774 -24 C818 -18 848 -16 880 -10 Q906 -9 920 -4 Q915 5 896 11 C851 17 815 19 774 31 Q826 6 802 -5Z',linear(788,0,922,0,ink+'00',back+'65',back+'08'));
  flex('M735 -8 Q859 -6 916 -1 C847 -3 793 -1 735 -8 M823 15 Q850 11 893 4 Q854 13 823 15',steel+'41');
  // One continuous edge along the skull and crest of the shoulder.
  flex('M13 -16 Q35 -30 77 -32 Q142 -41 158 -47 Q208 -62 221 -60 M249 -64 C323 -94 392 -98 468 -87 Q537 -78 587 -67 M618 -72 Q642 -73 649 -78 Q666 -90 683 -88 M704 -46 C752 -38 810 -14 887 -12',
    null,linear(18,-12,585,-76,sky+'b1',tip+'dc',sky,sky+'6b'),1.33);
  // Blowhole ridges sit on the high part of the paired rostral arches.
  brush('M197 -51 C218 -57 224 -70 249 -62 Q231 -61 223 -54 Q217 -58 197 -51',back+'a8');
  brush('M203 -56 Q215 -68 232 -63 Q219 -63 203 -56 M218 -57 Q234 -68 248 -62 Q237 -62 218 -57',sky);
  // Lips and the angular fold running back into the cheek.
  brush('M5 -5 C18 3 74 -4 134 4 Q187 9 212 16 Q224 21 232 11 Q228 27 210 23 C168 12 117 8 84 9 Q27 9 16 6 Q8 4 5 -5',ink);
  brush('M5 -2 C32 7 60 -1 119 4 Q186 10 205 16 Q148 7 121 8 C68 6 8 13 5 -2',steel+'aa');
  brush('M6 7 Q43 12 84 9 Q158 11 193 22 Q93 9 72 14 Q34 14 6 7',salt);
  brush('M178 25 Q200 29 209 26 Q231 25 243 15 Q235 34 209 31 L192 28Z',steel+'bd');
  brush('M12 29 Q74 62 135 80 Q188 102 298 106 Q172 109 94 66 Q42 47 12 29',pearl+'89');
  for(let k=0;k<knobs.length;k++){
   const [p,q,r]=knobs[k];
   const upper=k<6,lip=k>=17;
   if(calf&&k%3===2)continue;
   c.save();c.translate(p,q+(upper?1:lip?5:0));c.rotate(-.13+.12*sin(3.29*k));
   c.scale(r*1.19,(calf?.51:.72)*r);
   brush('M-1.31 .33 Q-.71 -.75 .21 -.5 L2.1 .55 Q1.3 .16 .9 .87 Q.21 1.3 -1.31 .33',lip?steel+'86':ink+'87');
   brush('M-1.42 .56 C-1.1 -.32 -.69 -1.35 .13 -.89 Q.67 -.67 .97 -.13 Q.3 -.48 -.6 .26Z',upper?sky+'cb':lip?pearl:sky+'a2');
   brush('M-1 .07 Q-.66 -1.28 .46 -.71 Q-.31 -.67 -1 .07',tip+'c3');
   c.restore()
  }
  // Under the beam only the forward crown of each nodule catches light.
  brush('M15 -13 Q40 -20 72 -20 Q26 -18 15 -13 M94 -22 Q130 -34 154 -36 Q115 -27 94 -22 M128 -17 Q158 -23 173 -20 Q138 -20 128 -17 M40 -7 Q89 -8 123 -4 Q75 -7 40 -7',sky+'57');
  brush('M45 -13 Q76 -21 124 -23 Q94 -20 45 -13 M68 -7 Q140 -12 179 -23 Q147 -11 68 -7 M128 -32 Q185 -47 206 -48 Q172 -42 128 -32',back+'65');
  // The eye is small and deeply seated, just aft of the corner of the jaw.
  brush('M217 4 Q239 -21 268 -10 Q253 -10 242 2 Q231 7 217 4 M232 20 Q249 24 268 4 Q256 26 232 20',steel+'57');
  brush('M227 7 Q240 -6 259 0 Q248 0 243 12 Q238 15 227 7',ink);
  brush('M229 6 Q237 -4 254 -1 Q241 -7 229 6 M231 13 Q244 18 253 6 Q249 17 231 13',pearl+'98');
  disc(240,6,6.3,4.84,steel);
  disc(240,6,5,4.17,ink);
  disc(239,6.6,4.2,3.65,'#987c4e');
  disc(238.7,6.1,3.06,2.7,'#071824');
  disc(237.6,4.8,1.26,.87,salt);
  brush('M232 7 L236 4 Q244 0 251 4 Q246 3 244 4 Q237 3 232 7 M235 11 Q240 13 245 9 Q242 14 235 11',sky+'a4');
  brush('M217 19 Q241 26 260 8 Q245 27 217 19 M260 9 Q276 3 281 -3 Q275 5 260 9 M224 -1 Q247 -14 264 -9 Q247 -16 224 -1',steel+'9b');
  brush('M217 9 Q233 23 250 13 Q238 24 217 9 M208 -3 Q226 -19 251 -19 Q226 -15 208 -3 M233 -27 Q256 -36 276 -35 Q266 -36 233 -27',ink+'7c');
  // Long pectoral fin, with a rounded shoulder, tuberculate leading edge
  // and a flexed blade. Its stroke is not locked to the flukes.
  const sweep=calf?-.22+.21*sin(3*a-.66):.103*sin(2*a+.95);
  c.save();c.translate(309,39);c.rotate(sweep+.04*sin(beat-.36));
  c.transform(1,.07*roll,-.058*roll,.95+.11*sin(a*2-.84),0,0);
  brush('M-22 7 Q8 -6 61 36 Q112 91 197 166 L167 178 C82 153 14 101 -22 7',light(63,71,143,ink+'cc',ink+'00'));
  const fin=shape('M-10 -14 Q-23 -4 -13 23 Q-12 45 3 59 Q2 67 18 81 Q17 96 42 107 Q43 120 61 128 Q61 143 88 150 Q93 161 114 166 Q116 176 144 182 Q154 193 173 196 Q187 205 213 207 Q226 215 252 213 Q262 209 248 202 Q222 189 186 149 C145 105 134 82 99 56 Q83 45 63 20 Q29 -21 -10 -14Z');
  paint(fin,linear(131,92,63,154,back,steel,pearl,salt,sky),ink+'8f',1.05);
  c.save();c.clip(fin);
  brush('M-21 3 Q27 2 53 44 Q65 47 82 77 Q126 87 146 124 Q180 165 232 193 Q204 188 175 158 Q167 157 151 147 Q137 130 108 115 Q107 109 83 102 Q78 90 65 92 Q37 72 -15 48Z',linear(24,20,105,124,ink+'d2',back+'a0',steel+'81'));
  brush('M-15 0 Q-29 16 44 68 Q42 65 70 82 Q96 84 124 108 Q76 70 53 34 Q31 -6 -15 0 M62 40 Q86 59 114 92 Q80 51 62 40',back+'a1');
  brush('M19 66 C53 86 64 105 92 111 Q113 116 148 143 L176 152 Q211 190 251 203 Q201 192 169 164 L181 177 Q154 163 140 148 Q114 134 106 134 L110 139 Q56 107 19 66 M58 111 Q96 147 127 156 Q91 152 58 111',pearl+'ab');
  brush('M61 126 Q72 136 89 141 L81 132 Q117 157 134 158 L146 170 Q186 190 204 189 L212 197 Q229 201 255 206 L258 236 L121 207Z',salt+'ac');
  brush('M15 83 Q58 113 71 136 Q57 132 46 115 L48 123 L36 116 Q24 104 15 83 M97 149 Q127 165 151 179 Q126 177 97 149 M175 187 L192 194 L183 193Z',steel+'88');
  brush('M24 74 Q38 91 53 95 Q41 95 24 74 M58 100 C85 123 105 126 130 143 Q89 124 58 100 M169 160 Q199 188 235 202 Q190 187 169 160',salt+'b7');
  brush('M12 55 Q32 62 43 80 L37 77 L49 89 L35 79 L39 86 Q19 76 12 55 M58 97 Q78 108 86 116 L83 116 L95 125 Q76 113 58 97 M132 165 L147 169 L163 179 L150 176 Q137 173 132 165',back+'82');
  brush('M59 60 Q92 96 133 110 Q93 92 59 60 M123 119 Q158 138 173 155 Q145 132 123 119 M55 90 L92 109 Q63 96 55 90',sky+'8c');
  brush('M31 103 Q46 115 57 116 Q75 128 73 136 Q62 124 49 119 L47 121 M102 153 Q116 163 144 170 Q126 168 109 162Z',steel+'78');
  c.restore();
  brush('M3 59 Q2 67 18 81 Q17 96 42 107 Q43 120 61 128 Q61 143 88 150 Q93 161 114 166 Q116 176 144 182 M173 196 Q187 205 213 207 Q226 215 252 213',null,linear(8,70,220,197,steel,salt,tip,salt),1.8);
  // The soft root returns into the body; no joint line against the flank.
  brush('M-37 9 Q-10 -45 50 -25 Q68 -5 88 43 L35 19 L-3 51Z',light(12,4,55,ink+'e6',ink+'00'));
  brush('M-27 16 Q-14 -19 15 -11 C39 -6 55 12 68 32 Q14 -17 -27 16',steel+'86');
  c.restore();
  c.restore();
 }
})();
