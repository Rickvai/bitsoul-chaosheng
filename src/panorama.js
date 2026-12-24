// One native plate. The four sections share a single horizon and wave
// equation. The silhouettes and records are taken from this player's log.
function brightestCatch(i){
 let keep;
 for(const id of ports[i].fish){
  const m=historyBook[id]?.max;
  if(Number.isFinite(m)&&m>0&&(!keep||keep.kg<m))keep={id,kg:m}
 }
 return keep
}
function showSeasons(){
 const a=bay;
 if(!a||a.pilot||a.photo||a.clear||moonPorts()!==4||performance.now()<a.freezeUntil)return;
 const records=ports.map((_,i)=>brightestCatch(i));
 if(!records.every(Boolean))return;
 const paper=document.createElement('canvas');
 paper.width=3840;paper.height=2160;
 const prev=C;
 try{
  C=paper.getContext('2d',{alpha:false});
  C.scale(8/3,8/3);C.lineJoin='round';C.lineCap='round';C.imageSmoothingQuality='high';
  fourSeas(records)
 }finally{C=prev}
 a.scroll=true;a.photo=paper;a.pointer=null;a.freezeUntil=performance.now()+350;hit=[];
 pluck(523,.055,1.2,1046,-.2);pluck(784,.04,1.9,1175,.2);invalidate()
}
function fourSeas(records){
 const paper='#fff8e6',dark='#193d43',gilt='#f5d390',stamp='#af3c27';
 const sets=[
  ['#f2c69b','#ffedcb','#86c6b7','#116260','#07373a',[15,69,58]],
  ['#c3d8d4','#f6f2d9','#97bac0','#306577','#143949',[26,54,68]],
  ['#ef9c6e','#fff2c6','#82aca7','#326974','#183446',[55,47,53]],
  ['#415878','#abc1c1','#739cb0','#315379','#142842',[21,44,78]]
 ];
 rect(0,0,1440,810,paper);
 const write=(v,x,y,px,col,font=brush,align='center')=>{
  C.fillStyle=col;C.font=px+'px '+font;C.textAlign=align;C.textBaseline='middle';C.fillText(v,x,y)
 };
 const birds=(x,y,s,lean)=>{
  C.save();C.translate(x,y);C.rotate(lean);C.scale(s,s);
  path('M-21 -7Q-9 -9 0 0Q8 -12 20 -10Q7 -8 0 4Q-10 -6 -21 -7',dark);C.restore()
 };
 const wave=(x,p)=>473+39*sin(.011*x-.72)+24*cos(.018*x+.67)+p*(1+.19*cos(x*.014))+15*cos(.0097*x+p*.031);
 for(let i=0;i<4;i++){
  const [sky,mist,sea,blue,ink,pigment]=sets[i];
  const l=32+316*i,r=l+310,c=l+155,base=221;
  C.save();C.beginPath();C.rect(l,32,310,746);C.clip();
  rect(l,32,310,746,grad(0,32,0,774,sky,mist,mist,paper,sea,blue,ink));
  const L=c+[26,-43,39,30][i],Y=[137,112,171,137][i],R=[66,56,85,67][i];
  oval(L,Y,R,R,i===3?'#fff2bd':i===1?'#fffbe2c7':grad(0,Y-R,0,Y+R,'#c34a32','#ed7b48','#f9bc79'));
  // Thin distant cloud banks travel through the sun.
  for(let j=0;j<3;j++){
   C.save();C.translate(L-59+(-1)**j*83,Y-26+j*31);C.scale(j===0?1:-1,.71+j*.13);
   path('M-117 6Q-36 3 -15 -1Q-6 -4 9 -3Q20 -2 35 1Q68 2 129 1Q85 5 14 4L-41 5Z',mist+'d1');
   C.restore()
  }
  for(let j=0;j<4;j++){
   const a=new Path2D(),b=base+20*j;
   a.moveTo(l-12,355);
   for(let x=l-12;x<=r+14;x+=3){
    const ang=x*.019+j*2.84;
    const h=(31+27*sin(ang)+13*cos(ang*2.47)+7*sin(ang*4.7)+3*cos(ang*7.39))*[.86,1,.72,.48][j];
    a.lineTo(x,b-h+(i===1?13:0))
   }
   a.lineTo(r+14,355);a.closePath();
   path(a,grad(0,b-72,0,b+20,blue+['50','76','a1','db'][j],blue+'00'))
  }
  if(i!==3)for(let k=0;k<(i===1?2:4);k++)birds(c-100+k*28+(i===1?151:0),[100,120,68][i]+(k%3)*12+7*sin(i+k),.31+.12*(k%2),.27*sin(k*2.9));
  if(i%2){
   // Headlands at opposing ends of the diptych. Flat washes on the sunward facets.
   C.save();C.translate(c+(i===1?92:-92),281);C.scale(i===1?1:-1,1);
   path('M-88 5L-60 -2L-55 -10L-30 -16L-18 -21L-8 -34L15 -32L34 -22L47 -23L69 -6V6Z',grad(0,-34,0,6,ink,blue));
   path('M-61 -1L-27 -15L-35 -4L-21 -10L-8 -33L-18 -10L-2 -16L-15 -4L-7 -4L-43 0Z',sea+'95');
   path('M-96 9L51 7L0 12L35 14L-46 19L-9 15L-66 13L-21 11Z',blue+'80');
   if(i===1){
    path('M-4 -31Q4 -41 -6 -52L-23 -62L-7 -55Q-5 -63 -17 -71L-4 -65L-6 -74Q5 -66 -2 -55Q17 -61 21 -71Q20 -60 1 -52Q6 -40 2 -31Z',ink);
    for(const [x,y,s] of [[-25,-61,.9],[20,-70,.84],[-13,-75,1.1],[9,-81,.7],[-45,-55,.54],[28,-51,.73]]){
     C.save();C.translate(x,y);C.scale(s,s);
     path('M-26 2Q-24 -3 -16 -3Q-16 -9 -7 -7Q4 -14 10 -6Q19 -7 20 -2L29 1Q18 3 7 2L-9 5L-6 2Z',ink);
     path('M-16 -4Q-11 -9 -7 -7Q2 -14 10 -6L1 -7L-7 -4Z',blue);C.restore()
    }
   }else{
    line(3,-80,3,-114,ink,1.3);
    for(let j=0;j<5;j++){
     C.save();C.translate(3,-32-j*13);C.scale(1-j*.1,1);
     rect(-12,-13,24,14,ink);rect(-10,-11,20,1.8,sea+'98');
     for(let k=-7;k<=7;k+=7)rect(k-1,-7,2,4,j%2?gilt:'#ffea9e');
     path('M-25 -16Q-14 -12 0 -24Q14 -12 25 -16L19 -11L0 -12L-20 -11Z',ink);C.restore()
    }
    oval(3,-110,2,2,ink);
   }
   C.restore()
  }else{
  // Reed sail and its shadow at the waterline.
  C.save();C.translate(c+(i===2?-72:58),276+7*i);
  C.scale(i===2?-.53:.78,i===2?.53:.78);
  path('M-52 2L-24 4L2 2L58 -4Q48 7 22 10L-24 11Z',ink);
  path('M-47 14L34 13L-2 17L44 18L-17 21L6 19L-36 18L1 16Z',blue+'70');
  line(-4,2,-4,-91,ink,1.3);
  line(30,0,30,-48,ink,1.15);
  for(let k=0;k<5;k++){
   const y=-78+14*k;
   const edge=-29-13*sin(.48*k);
   const s=new Path2D();s.moveTo(-5,y-5);s.lineTo(edge,y+3);s.quadraticCurveTo(edge-3,y+11,edge-1,y+16);s.lineTo(-5,y+8);s.closePath();
   path(s,i===2?ink:'#b3472c')
  }
  path('M28 -43 Q10 -33 9 -7 L28 -9Z',i===2?blue:'#d57a41');
  C.restore();
  }
  // A ribbon of seawater with alternating broad washes and hairlines.
  for(let k=0;k<=38;k++){
   const p=k<5?-27+k*7:(k-5)*5.6;
   const q=new Path2D();
   for(let x=l-8;x<=r+8;x+=4){
    const y=wave(x,p)+(k===0?-8:0);if(x===l-8)q.moveTo(x,y);else q.lineTo(x,y)
   }
   if([0,2,4,12,24].includes(k)){
    q.lineTo(r+14,804);q.lineTo(l-14,804);q.closePath();
    path(q,grad(0,418+p,0,718,sea+['85','bb','ff'][min(2,k/2)],blue,ink))
   }else path(q,null,k<5?paper:k%6===0?gilt+'b5':paper+'71',k<5?2.7:k%6===0?1.37:.77)
  }
  const {id,kg}=records[i],plate=inkPlate(id,pigment);
  const scale=min(281/plate[3],150/plate[4]);
  const w=plate[3]*scale,h=plate[4]*scale;
  C.save();C.translate(c,401+13*sin(i*2.3));C.rotate([-.28,.21,-.19,-.34][i]);
  if(i===1||i===3)C.scale(-1,1);
  C.drawImage(...plate,-w/2,-h/2,w,h);
  C.restore();plate[0].width=0;
  rect(l,565,310,214,grad(0,565,0,633,ink+'00',ink));
  line(l+28,672,r-28,672,gilt+'85',.9);
  const name=catalog[id][0];
  write(ports[i].n,l+28,647,26,gilt,brush,'left');
  write(ports[i].sky,r-27,647,22,paper,kai,'right');
  write(name,c,708,min(35,269/name.length),paper);
  write(kg.toFixed(2)+' kg',c,748,23,gilt,kai);C.restore()
 }
 for(const [k,c] of [...'四海同辉'].entries())write(c,1356,103+k*71,57,dark);
 C.save();C.translate(1357,390);C.rotate(-.05);
 rect(-23,-23,46,46,stamp);C.strokeStyle=paper;C.lineWidth=1;C.strokeRect(-19,-19,38,38);
 write('潮',0,0,33,paper);C.restore();
 for(const [k,c] of [...'手线海钓记'].entries())write(c,1355,596+k*33,26,dark,kai)
}
