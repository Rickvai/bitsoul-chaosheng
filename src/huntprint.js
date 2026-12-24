// A view from the shoal. Every mark is placed in the coordinates of
// the print. Nothing samples the running game clock or its random stream.
function shoalPrint(id,i,p){
 const c=document.createElement('canvas');
 c.width=3840;c.height=2160;
 const g=c.getContext('2d',{alpha:false,willReadFrequently:true});
 g.scale(8/3,8/3);g.lineCap=g.lineJoin='round';g.imageSmoothingQuality='high';
 const [deep,near,blue,foam,beam,gilt,pigment]=[
  ['#051f2b','#0b4c55','#228e85','#89d6c0','#ffe7ad','#efbb72',[10,65,68]],
  ['#081f31','#0c435e','#2c889e','#8cd5d5','#fff0be','#ffb86a',[8,55,77]],
  ['#141e35','#273d56','#59788a','#e9a067','#ffd38e','#ff955d',[20,47,71]],
  ['#09152b','#182e56','#385b85','#80acc2','#d5eded','#f2c989',[25,41,75]]
 ][i];
 const paper='#fff5d9',red='#c43b21';
 function mixInk(r,colors){colors.forEach((k,n)=>r.addColorStop(n/(colors.length-1),k));return r}
 const wash=(x,y,u,v,...colors)=>mixInk(g.createLinearGradient(x,y,u,v),colors);
 const fill=(path,color,wd=0)=>{
  const a=typeof path==='string'?new Path2D(path):path;
  if(wd){g.strokeStyle=color;g.lineWidth=wd;g.stroke(a)}
  else{g.fillStyle=color;g.fill(a)}
 };
 const oval=(x,y,w,h,color)=>{
  const a=new Path2D();a.ellipse(x,y,w,h,0,0,ta);fill(a,color)
 };
 function type(s,x,y,size,color,font=kai,align='center'){
  g.textBaseline='middle';g.textAlign=align;g.font=size+'px '+font;g.fillStyle=color;g.fillText(s,x,y)
 }
 const right=p.side>0;
 g.save();if(!right){g.translate(1440,0);g.scale(-1,1)}
 // Looking through the curved window of light on the surface.
 g.fillStyle=mixInk(g.createRadialGradient(851,64,16,804,60,894),[beam,foam,blue,near,deep]);
 g.fillRect(0,0,1440,810);
 for(const [start,x,end,width,a] of [[701,12,572,108,.16],[757,240,595,141,.16],[795,374,615,61,.2],[818,513,628,31,.21],[848,705,790,122,.33],[862,845,770,22,.21],[878,966,654,56,.18],[904,1152,709,127,.21],[941,1330,514,61,.18],[975,1475,426,54,.17]]){
  g.save();g.globalAlpha=a*.71;
  const s=new Path2D();s.moveTo(start,74);s.lineTo(x,end);s.lineTo(x+width,end);s.lineTo(start+.14*width,73);
  fill(s,wash(start,74,x+width*.5,end,beam,beam+'a8',foam+'00'));g.restore()
 }
 g.save();g.translate(855,61);g.scale(1,.46);
 const windowLight=mixInk(g.createRadialGradient(0,0,0,0,0,344),[paper,beam,foam+'80',foam+'00']);
 oval(0,0,348,345,windowLight);g.restore();
 oval(858,66,45,39,paper);
 // Tapered washes make the moving surface, leaving the light unpainted.
 for(let n=0;n<7;n++){
  const x=833+129*sin(n*2.9),y=-18+n*23;
  g.save();g.translate(x,y);g.rotate(-.034+.036*sin(n*2.51));g.scale((n%2?-1:1)*(.86+.25*cos(n*4.3)),.78+.47*sin(n*2.51));
  const a='M-910 10 Q-715 -22 -593 -14 C-490 0 -423 -36 -289 -5 Q-186 18 -65 -4 Q-133 30 -334 14 Q-501 7 -521 28 Q-654 15 -695 29 Q-835 -5 -910 10';
  const b='M-35 3 Q64 -8 92 -2 C154 10 200 -36 295 -21 Q373 -8 464 -9 Q577 -21 776 6 Q646 0 534 29 C392 -4 289 7 252 21 Q187 -5 111 18 Q54 6 -35 3';
  fill(a,wash(-804,0,-42,3,near+'00',n%2?blue+'72':paper+'77',paper+'36'));
  fill(b,wash(24,0,712,0,paper+'b6',n%2?blue+'66':beam+'62',near+'00'));
  fill('M-235 -10 Q-199 11 -96 -10 Q-186 16 -235 -10 M-34 15 Q55 8 112 28 Q67 17 -34 15 M192 -24 Q265 -42 276 -30 Q238 -37 192 -24',paper+'bf');
  g.restore()
 }
 g.fillStyle=mixInk(g.createRadialGradient(111,122,13,111,122,339),[deep+'b9',deep+'00']);g.fillRect(0,0,462,466);
 // Two underwater washes define the spiral and give the silver bellies
 // a dark ground. The school leaves a clear break beside the hunter.
 fill('M-20 56 C147 215 183 373 372 467 C565 571 830 686 1141 447 C1328 304 1395 276 1460 205 L1460 824H-20Z',wash(0,94,92,779,near+'00',near+'75',deep));
 fill('M-20 334 C286 688 868 929 1292 441 Q1375 322 1459 287 L1460 827 H-20Z',wash(0,364,0,755,blue+'00',deep+'a8'));
 for(let j=0;j<9;j++){
  const d=new Path2D();d.moveTo(-20,j*4+574);
  d.bezierCurveTo(233,332+j*7,750,969-j*7,1222,609+j*16);
  d.quadraticCurveTo(1368,502+j*13,1453,518+j*11);
  fill(d,wash(0,570,1440,550,deep+'00',foam+'55',foam+'00',j===1?gilt+'db':foam+'83',foam+'00'),j%3?.83:1.48)
 }
 // Every small fish has a separate stroke down its flank and a split
 // tail. Place the schools by travel distance, not a rectangular stamp.
 function fry(x,y,len,angle,k,lit){
  g.save();g.translate(x,y);g.rotate(angle);
  const turn=cos(angle)<0?-1:1;
  g.scale(len/100,turn*len/100*(.73+.22*sin(k*2.3)));
  const cut='M-50 -12 Q-39 -8 -31 -2 Q-20 -3 -8 -8 L-11 -13 L-2 -9 Q31 -16 50 -1 Q33 9 19 10 L12 15 L15 10 Q-9 12 -31 2 Q-39 6 -50 12 L-45 0Z';
  fill(cut,lit?wash(0,-12,0,11,deep,near,foam,paper,paper):near);
  if(lit)fill('M-40 -6 Q-27 -1 -9 -7 Q17 -16 37 -7 Q17 -14 -9 -5 Q-27 0 -40 -6',foam+'ca');
  fill('M-33 0 Q-1 -4 38 0 Q-5 -1 -33 0',lit?gilt:foam+'89');
  if(lit&&len>49){
   fill('M20 -8 Q25 -2 19 9 Q29 1 20 -8 M12 0 Q4 1 -3 8 Q8 5 12 0',near+'bb');
   oval(36,-2,2.1,2.1,deep)
  }
  g.restore()
 }
 for(let r=0;r<3;r++){
  const n=[14,12,9][r];
  for(let j=0;j<n;j++){
   const k=r*17+j,u=(j+.076*cos(k*3.5))/n;
   const a=3.21+u*2.11;
   const x=737+(537-r*55+14*sin(k*5))*cos(a);
   const y=374+(222-r*35)*sin(a)+11*cos(4.5*k);
   g.globalAlpha=.35+r*.18;
   if(j>1||r<2)fry(x,y,26+15*(1-u)+8*cos(k*3),Math.atan2(215*cos(a),-575*sin(a))+.13*sin(k),k,false)
  }
 }
 g.globalAlpha=1;
 for(let j=0;j<6;j++){
  const s=new Path2D();s.moveTo(1299+j*16,204);
  s.bezierCurveTo(1380+j*11,550,895,718+j*17,480,537+j*12);
  fill(s,wash(550,538,1327,254,foam+'00',(j%3?foam:gilt)+'88',foam+'00'),j%3?.9:1.65)
 }
 // Anatomy registered to each cropped 800 by 400 transfer. Close the
 // operculum, darken the jaw and set the iris after lifting the plate.
 function finish(a,j,w,h){
  const registration={
   19:[718,188,15,'M621 148 Q579 212 656 273 Q606 218 621 148 M717 248 Q738 217 782 204 Q744 218 717 248','M698 146 Q589 64 369 102 M641 154 Q616 196 649 239 M476 208 Q525 196 565 225'],
   33:[721,187,16,'M603 160 Q568 256 648 301 Q595 256 603 160 M721 270 Q762 236 795 231 Q738 240 721 270','M365 67 Q572 26 706 131 M618 145 Q588 235 643 267 M391 216 Q479 185 559 224'],
   4:[722,186,14,'M631 146 Q574 250 648 296 Q596 241 631 146 M739 241 Q742 212 776 202 Q750 214 739 241','M300 115 Q534 15 728 153 M620 181 Q594 234 633 279 M425 179 Q522 149 595 198'],
   24:[710,166,15,'M613 142 Q561 224 625 293 Q583 224 613 142 M699 266 Q724 223 783 204 Q746 220 699 266','M358 87 Q560 35 717 131 M641 141 Q601 234 643 260 M411 235 Q475 196 546 227'],
   18:[720,187,15,'M608 157 Q553 230 655 286 Q578 228 608 157 M722 251 Q747 215 792 218 Q755 220 722 251','M309 105 Q523 32 715 131 M635 158 Q584 220 657 253 M406 208 Q507 183 558 228'],
   25:[716,188,15,'M606 150 Q566 230 647 287 Q586 218 606 150 M721 258 Q756 217 793 212 Q742 217 721 258','M334 102 Q555 33 718 130 M635 154 Q606 223 657 261 M374 195 Q465 169 554 208'],
   2:[741,227,11,'M630 172 Q582 254 655 281 Q609 245 630 172 M747 272 Q750 252 788 239 Q772 243 747 272','M305 106 Q448 51 658 93 M655 187 Q617 243 682 262 M500 217 Q571 197 625 220'],
   1:[686,158,11,'M589 125 Q542 230 624 264 Q567 218 589 125 M670 230 Q727 150 789 151 Q733 161 670 230','M199 131 Q454 31 698 125 M607 157 Q568 216 644 242 M417 183 Q506 162 559 201']
  }[j];
  if(!registration)return;
  const [x,y,r,edge,glint]=registration;
  a.save();a.scale(w/800,h/400);a.lineJoin=a.lineCap='round';
  a.fillStyle=deep+'8c';a.fill(new Path2D(edge));
  a.lineWidth=1.34;a.strokeStyle=paper+'93';a.stroke(new Path2D(glint));
  a.fillStyle=mixInk(a.createLinearGradient(0,54,0,252),[beam+'49',beam+'13',beam+'00']);
  a.fill(new Path2D('M194 -15 Q238 132 339 218 Q202 124 176 0 M355 -5 Q373 53 398 93 Q459 130 519 124 Q557 89 597 76 Q546 108 521 134 Q466 132 404 102 Q446 175 510 216 Q444 188 384 99 Q309 87 275 87 Q331 73 378 90 Q365 79 332 -10 M523 123 Q547 166 615 199 Q571 179 516 137 M613 46 Q596 139 709 194 Q629 157 596 57'));
  // Short paired crescents follow the changing radius of the lateral line.
  const ridge=({1:181,2:211,4:188,18:199,19:186,24:204,25:185,33:198})[j];
  for(let row=0;row<5;row++){
   const hi=new Path2D(),lo=new Path2D();
   for(let n=0;n<23;n++){
    const q=(n+.5*(row%2))/23;
    const u=206+348*q+row*7;
    const v=ridge+24*(1-q)-24*sin(q*pi*.68)+row*8.7;
    const k=sin(pi*q);
    lo.moveTo(u-3,v-4*k);lo.quadraticCurveTo(u+4*k,v-2,u,v+4*k);
    hi.moveTo(u,v+4*k);hi.quadraticCurveTo(u+2*k,v+4*k,u+4,v+6*k)
   }
   a.lineWidth=1.12;a.strokeStyle=deep+'45';a.stroke(lo);
   a.strokeStyle=paper+'64';a.lineWidth=.9;a.stroke(hi)
  }
  a.translate(x,y);a.scale(r*.92,r*(w/h)*.445);
  const iris=(radius,col,u=0,v=0)=>{
   a.fillStyle=col;a.beginPath();a.arc(u,v,radius,0,ta);a.fill()
  };
  iris(1.27,deep+'aa');iris(1.07,mixInk(a.createLinearGradient(0,-1,0,1),[deep,near,gilt]));
  iris(.76,'#071c25',.084,-.005);iris(.136,paper,-.22,-.41);
  a.lineWidth=.079;a.strokeStyle=beam+'c8';a.beginPath();a.arc(0,0,.92,.52,2.04);a.stroke();
  a.fillStyle=deep+'bb';a.fill(new Path2D('M-1.34 -.23 Q-.4 -1 1.3 -.65 Q-.37 -1.74 -1.34 -.23'));a.restore()
 }
 // Ink transfer from the actual species. Glaze only the painted area.
 function print(j,x,y,w,h,angle,accent){
  const tile=inkPlate(j,accent),k=min(w/tile[3],h/tile[4]);
  const face=tile[0],a=face.getContext('2d'),dx=face.width,dy=face.height;
  a.setTransform(1,0,0,1,0,0);a.globalAlpha=1;a.globalCompositeOperation='source-atop';
  const shade=mixInk(a.createLinearGradient(0,0,0,dy),[beam+'64',foam+'22',deep+'23',near+'17',deep+'4a']);
  a.fillStyle=shade;a.fillRect(0,0,dx,dy);
  if(j===id)finish(a,j,dx,dy);
  g.save();g.translate(x,y);g.rotate(angle);g.drawImage(...tile,-dx*k/2,-dy*k/2,dx*k,dy*k);g.restore();face.width=0
 }
 print(id,609,400,795,341,-.313,pigment);
 print(p.prey,1057,199,157,68,-.213,[25,64,72]);
 for(let r=0;r<3;r++){
  const count=[9,10,9][r];
  for(let n=0;n<count;n++){
   const k=n+31*r,u=(n+.28*r)/count,a=-.52+u*(2.32+.34*r);
   const rx=425+77*r,ry=203+r*48;
   const x=755+(rx+19*sin(k*3.5))*cos(a),y=365+ry*sin(a)+14*cos(k*1.85);
   const angle=Math.atan2(ry*cos(a),-rx*sin(a))+.16*sin(k*2.2);
   g.globalAlpha=cl(.68+.10*r+.14*cos(k*3.1));
   fry(x,y,(46+13*r+13*cos(4.2*k))*(1+.41*u),angle,k,true)
  }
 }
 // The bottom of the frame sits just above the reef. Each flexible
 // frond doubles back with the same current as the passing school.
 g.globalAlpha=1;
 const leaf='M0 5 C-21 -79 -3 -110 -60 -148 Q-103 -177 -85 -227 Q-95 -179 -47 -156 C8 -128 16 -45 16 0Z';
 const vein='M3 0 C-18 -98 -4 -119 -57 -151 Q-97 -178 -87 -209';
 for(const [x,y,a,s,m] of [[1482,852,-.59,1.35,1],[1372,840,-.9,.94,1],[1280,876,-.38,.99,1],[1429,828,-.31,1.24,1],[1330,852,-1.12,1.04,1],[1331,852,-.33,.83,-1],[1444,867,-.44,1.15,1]]){
  g.save();g.translate(x,y);g.rotate(a);g.scale(m*s,s);
  fill(leaf,wash(0,0,0,-220,deep,near+'ca',blue+'a0'));
  fill(vein,wash(0,0,0,-207,deep,foam+'7e'),.95);g.restore()
 }
 g.restore();
 // Leave the inscription and vermilion seal upright on either tack.
 const tx=right?112:1328;
 for(let j=0;j<3;j++){
  type('群猎图'[j],tx,110+83*j,82,paper,brush);
  type(ports[i].n[j],tx+(right?72:-72),91+31*j,27,beam)
 }
 g.save();g.translate(tx,350);g.rotate(-.052);
 g.fillStyle=red;g.fillRect(-24,-24,48,48);
 g.strokeStyle=paper;g.lineWidth=1.4;g.strokeRect(-20,-20,40,40);type('潮',0,1,35,paper,brush);g.restore();
 const edge=right?78:1362,align=right?'left':'right';
 type(catalog[id][0],edge,700,53,paper,kai,align);
 type(p.kg.toFixed(2)+' kg    ·    水深 '+p.depth.toFixed(1)+' m',edge,758,27,gilt,kai,align);
 return c
}
