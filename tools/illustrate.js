// Draw the flood-tide field guide. Geometry and the shader landmarks come
// from the same cross sections. Coordinates are local to a 336 x 184 cell.
// Order follows floodFish. Depth, shoulder, fork, dorsal, mouth, iris,
// countershading (back, flank, belly), fins and field marks.
const studies=[
 [50,.59,30,22,6,9,'283749 92a99d fff3cb edae22 gilt'],
 [19,.52,35,14,-3,7,'1c4961 86c4c7 f8fff8 629786 mirror'],
 [13,.45,33,13,-3,5,'225353 65c4bd dcf4ff 3e9586 needle'],
 [31,.57,33,17,-1,8,'354b49 95b59e f7efd7 566e60 mullet'],
 [56,.56,42,23,1,8,'355675 a0bac1 ffe89e f4af24 pompano'],
 [28,.53,43,18,2,6,'14335b 51a1bd e6f7fb 24537a mackerel'],
 [30,.64,12,31,8,5,'39252e bb8462 f3c789 82544c bamboo'],
 [34,.55,19,19,9,8,'434b57 bda98a fff2ce c47f43 drum'],
 [29,.71,4,29,-9,9,'422f25 9e9664 f4e2b5 8b5932 goby'],

 [50,.58,5,23,7,9,'ac371a ff841b ffc65d ff7015 clown'],
 [53,.54,19,23,8,8,'141a62 225fe0 77c4fc ffc31c tang'],
 [64,.57,3,17,15,8,'93500b eead09 fff3a0 f7ba17 butterfly'],
 [57,.60,15,28,17,8,'494039 eee1c3 fffbea f5bd18 banner'],
 [56,.57,18,20,6,8,'303a44 a7b7bf fbf6d9 485d65 stone'],
 [44,.57,1,24,-6,9,'56362e c89760 fce2a1 9d673c honey'],
 [40,.62,33,22,1,8,'963b44 f37b58 ffe7a7 f1a725 snapper'],
 [51,.53,12,21,11,7,'36454a abb2a2 f2dbac d28b36 sweet'],
 [52,.59,13,19,-7,8,'273944 8e947d fce4a9 247b93 trigger'],

 [24,.5,37,18,0,7,'163563 51a89d f5fbeb b59832 scad'],
 [39,.54,46,26,1,7,'101743 3367a8 e4eff3 283d7b albacore'],
 [26,.53,40,37,1,6,'101c56 1b62ad d4edfe 223e8c marlin'],
 [25,.55,31,14,2,7,'2d3036 896f47 e5d5a9 48372b cobia'],
 [46,.55,45,28,1,11,'0a1744 4476a6 f6f6e2 df9824 bigeye'],
 [56,.63,38,28,14,8,'234767 77bdb9 e5faff 436984 thread'],
 [30,.50,44,42,1,8,'141d37 385474 e2f0f3 344965 sword'],
 [36,.54,40,23,-2,7,'21465e 688f96 ffd5ad a94636 amber'],
 [23,.46,27,12,-5,8,'1a1e2b 586574 c3b59c 453e45 oil'],

 [27,.52,35,18,0,7,'1e394b 698fac f3fcfb 5b8a9f herring'],
 [33,.54,45,24,1,7,'12183d 285599 e4e9fc 234783 bonito'],
 [37,.57,29,23,-12,10,'203d43 93bba6 f1eacd 4b866a tarpon'],
 [49,.58,29,19,4,14,'991b2a f34e39 ffc08a cb221e alfonsino'],
 [55,.55,3,26,4,10,'4a4431 ada14c f4edb4 a2763d dory'],
 [49,.58,6,17,3,10,'191c29 55625a fdf9de 485245 puffer'],
 [48,.56,6,22,-6,9,'364033 71998b f7daa9 23867e file'],
 [64,.58,0,0,0,5,'5b2f2a c08058 f8c28d 783824 ray'],
 [41,.66,0,20,-6,8,'24372f 628460 ffd086 977133 grouper']
]

function fieldGuide(sheet,only=-1){
 const W=336,H=184,scale=3
 const C=sheet.getContext('2d'),marks=[]
 sheet.width=6*W;sheet.height=6*H
 const tile=document.createElement('canvas')
 tile.width=W*scale;tile.height=H*scale
 const g=tile.getContext('2d',{willReadFrequently:true})
 const {sin,cos,PI,pow,abs,min,max}=Math
 function oval(x,y,w,h,c,a=0){
  g.beginPath();g.ellipse(x,y,w,h,a,0,PI*2);g.fillStyle=c;g.fill()
 }
 function path(d,fill,line,size=1){
  const p=typeof d==='string'?new Path2D(d):d
  if(fill){g.fillStyle=fill;g.fill(p)}
  if(line){g.lineWidth=size;g.strokeStyle=line;g.stroke(p)}
  return p
 }
 function glaze(x,y,X,Y,...colors){
  const s=g.createLinearGradient(x,y,X,Y)
  colors.forEach((c,i)=>s.addColorStop(i/(colors.length-1),c))
  return s
 }
 function line(x,y,X,Y,c,w=.8){
  g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=w;g.strokeStyle=c;g.stroke()
 }
 for(const [i,[D,peak,notch,crest,mouth,R,palette]] of studies.entries()){
  if(only>=0&&i!==only)continue
  g.setTransform(scale,0,0,scale,0,0);g.clearRect(0,0,W,H);g.save()
  g.lineJoin='round';g.lineCap='round'
  const [back,side,belly,fin,kind]=palette.split(' ').map((c,i)=>i<4?'#'+c:c)
  const is=(...keys)=>keys.includes(kind)
  const bill=is('sword','marlin','needle')
  const speedy=is('bigeye','albacore','bonito','marlin','sword','mackerel')
  const tall=is('banner','file','tang','trigger','butterfly','dory')
  const round=is('goby','clown','drum','honey','grouper','bamboo','puffer','file','dory','butterfly')
  const left=is('ray')?123:is('bamboo')?91:tall?59:53
  const right=is('ray')?299:is('sword')?216:is('marlin')?261:bill?251:is('pompano','clown','butterfly','banner','dory')?296:319
  const length=right-left,cy=is('banner','thread','dory')?101:is('bamboo')?102:92
  const ink='#102133',cream='#fff6d6'
  const X=u=>left+length*u
  const mid=u=>cy+mouth*pow(u,4)-(is('tarpon','puffer')?0:D*.076)*sin(u*PI)
  const girth=u=>{
   const v=u<peak?u/peak:(1-u)/(1-peak)
   const rate=u<peak?(speedy?1.22:round?.91:1.08):(tall?.74:is('bamboo','goby','grouper')?.54:.79)
   return (D-(u<peak?D*.20:2.7))*pow(max(0,sin(v*PI/2)),rate)+(u<peak?D*.20:2.7)
  }
  const Y=(u,k)=>{
   const crown=is('stone','dory','trigger','gilt','sweet')?.24:is('bamboo','goby','mullet')?-.13:0
   const keel=is('pompano','clown','puffer','thread')?.15:0
   const accent=(k<0?crown:keel)*sin(PI*u)*sin(PI*u*u)
   return mid(u)+girth(u)*k*(1+accent)
  }
  const contour=(k,start=0,end=1,m=50)=>Array.from({length:m+1},(_,n)=>{
   const u=start+(end-start)*n/m
   return X(u)+' '+Y(u,k)
  }).join(' L')
  const body='M'+contour(-1)+' Q'+(right+4)+' '+mid(1)+' '+contour(1,1,0)+'Z'
  function fan(x,y,X,Y,tip,h,rays=16,shade=fin){
   const d=new Path2D()
   d.moveTo(x,y)
   const pts=[]
   for(let j=0;j<=rays;j++){
    const u=j/rays,dx=x+(X-x)*u+(tip-x-(X-x)*.58)*(.45+.55*sin(u*PI))
    const dy=y+(Y-y)*u+h*(.25+.75*sin(u*PI*.84))*(j%2?.91:1)
    pts.push([dx,dy]);d.lineTo(dx,dy)
   }
   d.lineTo(X,Y);d.closePath()
   path(d,glaze(x,y,x,y+h,back,shade,shade+'cd',cream+'dc'),back+'bc',.85)
   for(let j=0;j<pts.length;j+=2){
    const u=j/rays,[a,b]=pts[j]
    line(x+(X-x)*u,y+(Y-y)*u,a,b,back+'aa',1)
    line(x+(X-x)*u+1,y+(Y-y)*u,a+.75,b,cream+'99',.62)
   }
  }
  function tail(){
   const h=min(72,24+D*.66+notch*(speedy?.51:.16)),lo=cy+h,hi=cy-h
   let shape='M'+(left+8)+' '+(cy-6)+' Q38 '+(cy-7)+' 8 '+hi+' Q17 '+(cy-19)+' '+(7+notch)+' '+cy+' Q16 '+(cy+24)+' 9 '+lo+' Q36 '+(cy+9)+' '+(left+8)+' '+(cy+6)+'Z'
   if(round)shape='M'+(left+7)+' '+(cy-7)+' Q34 '+(cy-14)+' 16 '+(cy-h*.63)+' Q-2 '+cy+' 16 '+(cy+h*.63)+' Q31 '+(cy+16)+' '+(left+7)+' '+(cy+7)+'Z'
   if(is('bamboo'))shape='M100 96Q44 57 6 56Q39 85 60 90L51 94Q70 104 96 110Z'
   if(is('ray'))shape='M148 84C111 87 59 104 8 120C53 113 105 100 147 104Z'
   if(!round&&notch>=28){
    const tip=speedy?8:12,cut=7+notch*(speedy?.77:.68)
    shape='M'+(left+8)+' '+(cy-6)+' Q39 '+(cy-9)+' '+tip+' '+hi+' Q'+(tip+1)+' '+(hi+27)+' '+cut+' '+cy+' Q'+(tip-1)+' '+(lo-26)+' '+(tip-3)+' '+lo+' Q38 '+(cy+9)+' '+(left+8)+' '+(cy+7)+'Z'
   }
   if(is('sword'))shape='M63 86C35 83 28 45 11 29Q16 67 37 92Q16 120 12 153C31 136 36 101 63 98Z'
   if(is('marlin'))shape='M66 87Q40 82 6 23Q12 62 41 92Q11 127 6 161Q38 105 66 97Z'
   const p=path(shape,glaze(7,hi,19,lo,back,fin,fin+'c4',fin,back),back,1.3)
   g.save();g.clip(p)
   for(let j=-17;j<=17;j++){
    const y=cy+h*j/13
    line(left+5,cy+j*.47,5,y,back+'99',1.5)
    line(left+5,cy+j*.47,6,y+1,cream+'97',.7)
   }
   if(is('clown','trigger','puffer'))path('M20 50Q2 90 20 140',null,ink,7)
   if(is('honey','sweet','grouper','goby','dory')){
    for(let j=0;j<12;j++)oval(16+j%3*10,cy-21+14*(j/3|0)+j%2*2,2.8,2.1,back)
   }
   g.restore()
  }
  tail()
  // Adults have a distinct pair of dorsals, without the tuna finlets.
  // Use the same local frame as the baked landmark table.
  if(is('sword','marlin')){
   const blade=(shape,x,y,tipX,tipY,w,count)=>{
    const clip=path(shape,glaze(x,y,tipX,tipY,back,fin,side,back),back,1.3)
    g.save();g.clip(clip)
    for(let j=0;j<count;j++){
     const u=j/count
     line(x-u*w,y,tipX-u*w*1.24,tipY,cream+'53',.94)
     line(x-u*w-1.1,y,tipX-u*w*1.24-1.1,tipY,back+'90',.74)
    }
    g.restore()
   }
   if(is('sword')){
    blade('M171 73C166 41 141 19 113 11Q136 35 126 51Q122 59 111 69Z',171,73,113,11,68,18)
    blade('M112 111Q104 136 73 145Q90 128 87 108Z',112,111,73,145,26,9)
    path('M80 85L60 66Q68 78 65 88ZM79 99L61 115Q68 106 64 96Z',fin,back,1)
   }else{
    blade('M210 76Q197 37 174 28Q161 50 139 55Q112 58 91 74L96 84Z',210,77,174,28,133,36)
    blade('M137 105Q128 132 93 141Q109 125 105 105Z',137,109,93,141,48,12)
    path('M89 86L66 66Q72 80 66 90ZM88 97L66 115Q74 105 69 94Z',fin,back,1)
    path('M197 108Q177 128 136 132Q171 122 183 108Z',fin,back,1)
   }
  }
  if(!is('ray','marlin','sword')){
   const ridge=round||tall||is('stone','gilt','sweet','snapper')
   fan(X(.16),Y(.16,-.78),X(ridge?.75:.64),Y(ridge?.75:.64,-.80),X(.32),-crest-7,ridge?32:16)
   fan(X(.15),Y(.15,.74),X(tall?.67:.43),Y(tall?.67:.43,.69),X(.21),min(31,crest+5),20)
   if(is('gilt','stone','sweet','snapper','goby')){
    for(let r=0;r<13;r++){
     const u=.67-.031*r,x=X(u),a=Y(u,-.78),b=Y(u,-1)-5-6*sin(r*.47)
     path('M'+x+' '+a+' L'+(x-5)+' '+b+' l6 6 L'+(x+4)+' '+a,fin,back+'86',.6)
    }
   }
   if(is('banner','dory','thread')){
    const count=is('dory')?9:is('banner')?1:4
    for(let n=0;n<count;n++){
     const base=X(.60-n*.036),high=Y(.60,-.82)
     path('M'+base+' '+high+'Q'+(base-14)+' '+(7+n*3)+' '+(base-102+n*6)+' '+(5+n*3)+' Q'+(base-29)+' '+(9+n*4)+' '+(base+6)+' '+high,kind==='banner'?cream:fin,back,1)
    }
   }
   if(speedy||is('scad','amber','cobia','tarpon','bamboo','goby','mullet','puffer','file')){
    if(!is('puffer','file'))fan(X(.36),Y(.36,-.75),X(.69),Y(.69,-.82),X(.51),-crest-10,12,back)
    if(speedy)for(let n=0;n<6;n++)for(const sign of [1,-1]){
     const u=.025+.032*n,x=X(u),y=Y(u,sign*.91)
     path('M'+x+' '+y+'l-5 '+(sign*7)+' 10 '+(-sign*6)+'Z',is('bonito')?fin:'#e8b444',back,.5)
    }
   }
   if(is('file','trigger'))path('M201 52L176 9L191 52Z',fin,back,1.5)
   if(!is('needle','puffer','bamboo','file','trigger')){
    fan(X(.55),Y(.55,.73),X(.68),Y(.68,.67),X(.46),min(33,crest+8),10)
   }
  }
  const silhouette=is('ray')?'M120 94Q156 60 167 14Q201 11 247 48Q264 75 299 92Q269 108 247 135Q207 170 165 167Q160 119 120 94Z':body
  const base=path(silhouette,glaze(0,cy-D,0,cy+D,back,side,side,belly,cream),back,1.35)
  g.save();g.clip(base)
  // Continuous bands follow the flank, tapering at both the jaw and peduncle.
  function stripe(k,c,w,start=0,end=1){path('M'+contour(k,start,end),null,c,w)}
  function bars(n,c,w,slant=.05,start=.11,step=.78/n){
   for(let j=0;j<n;j++){
    const q=start+j*step,b=X(q),x=X(q+slant)
    path('M'+b+' 8Q'+(b-9)+' '+cy+' '+x+' 176',null,c,w*(.84+.14*cos(j*2)))
   }
  }
  function spot(u,y,rad,inside,edge){
   const x=X(u),z=Y(u,y)
   if(edge)oval(x,z,rad+1.6,rad+1.6,edge)
   oval(x,z,rad,rad,inside)
  }
  const pewter='#162541',pearl='#fffce9'
  if(is('clown')){
   for(const [q,width] of [[.14,15],[.44,32],[.80,19]]){
    const x=X(q)
    const d='M'+x+' 20C'+(x-20)+' 83 '+(x+19)+' 80 '+(x-2)+' 165'
    path(d,null,pewter,width+7);path(d,null,pearl,width)
   }
  }else if(is('tang')){
   path('M41 86Q122 8 197 38Q246 28 270 66Q225 53 204 93Q190 131 173 105Q144 70 41 91Z','#0a1443')
   oval(150,63,34,11,'#185ebd',-.12);stripe(-.85,pewter,6)
  }else if(is('butterfly','banner')){
   bars(2,pewter,39,.21,.22,.34);bars(1,pewter,16,.07,.83)
   if(is('butterfly'))spot(.23,-.53,12,pewter,pearl)
  }else if(is('stone','bamboo','trigger')){
   bars(is('trigger')?2:6,'#102034ca',is('bamboo')?21:16,is('trigger')?.30:-.08,is('trigger')?.13:.16)
   if(is('trigger')){stripe(.24,'#36b5c9',5);bars(1,pewter,15,.21,.74)}
  }else if(is('cobia','oil')){
   stripe(.06,pewter,13);stripe(.35,cream,2.4);stripe(-.38,cream,2.1)
  }else if(is('marlin')){
   for(let j=0;j<15;j++){
    const u=.10+j*.043
    for(let k=0;k<5;k++)oval(X(u)-k*.68,Y(u,-.89+k*.183),1.65,2.1,'#57d5f3cb',.23)
   }
  }else if(is('mackerel','bonito')){
   for(let j=0;j<17;j++){
    const u=.09+j*.039
    if(is('mackerel'))spot(u,-.24+.11*sin(j*2),2.8,'#152975','#83edd9')
    else line(X(u),Y(u,-1),X(u)-8,Y(u,-.12-.29*cos(j)),'#0c1249bf',4)
   }
  }else if(is('honey','grouper','sweet','ray','goby','puffer')){
   if(is('goby','grouper'))bars(5,back+'6f',22,-.02)
   for(let j=0;j<10;j++)for(let k=0;k<16;k++){
    const u=.024+k*.057+.012*sin(k*17+j*5),v=(j-5)*.18+.05*cos(j*47+k)
    if(u>.80&&v<0||is('puffer')&&v>.03||is('ray')&&(j+k)%2)continue
    spot(u,v,1.1+(1+.8*cos(k*21+j*14))*(is('honey')?2.6:1.5),is('honey')?'#933a1bcb':is('ray','puffer')?cream:back+'c8')
   }
   if(is('puffer'))spot(.60,0,12,pewter,cream)
  }else if(is('dory'))spot(.52,-.06,17,'#2a211f',cream)
  else if(is('mullet','drum','herring','gilt','tarpon')){
   for(let j=-4;j<=3;j++)stripe(j*.17,back+'83',1.45,.06,.77)
   if(is('gilt','herring'))spot(.73,-.47,4,back)
  }else if(is('pompano','thread','scad','amber','snapper')){
   stripe(-.16,is('amber')?'#f3a64e':'#ffcd43',6)
   if(is('thread','pompano'))bars(4,back+'72',9,.08,.21,.16)
  }else if(is('mirror','needle'))stripe(.08,pearl,6)
  else if(is('file'))bars(5,pewter+'88',11,.10)
  else if(is('bigeye','albacore'))stripe(.10,'#cfdbb1',1.5)
  if(is('sword')){
   // Smooth adult skin, with a continuous reflected band along the shoulder.
   stripe(-.27,glaze(51,90,188,90,'#64d7fc00','#71d6fb9c','#7ac8fd00'),6,.02,.8)
   stripe(-.16,'#afd5ea93',1.1,.11,.69)
   stripe(.28,'#273b573f',3.6,.04,.75)
  }else if(!is('ray','clown','tang','puffer','bamboo')){
   const pitch=is('tarpon','gilt','stone','snapper','alfonsino')?6.8:speedy?4.6:5.6
   for(let l=-7;l<=6;l++){
    for(let j=0;j<length*.77/pitch;j++){
     const u=.034+pitch*(j+.5*(l&1))/length,v=l/8,x=X(u),y=Y(u,v)
     const h=girth(u)/13
     const light=sin(PI*u)*(.53+.30*cos(l*1.33+u*14)+.14*sin(23*u-l))
     oval(x-1.4,y,pitch*.46,h*.9,'rgba(234,252,255,'+(.09+.23*light)+')')
     g.globalAlpha=.52+.36*light
     path('M'+x+' '+(y-h)+'q'+(-pitch*.85)+' '+h+' 0 '+(2*h),null,back+'64',.84)
     path('M'+(x-.6)+' '+y+'q-1 '+(.8*h)+' 1.5 '+h,null,cream+'99',.8)
    }
   }
  }
  g.globalAlpha=1
  path(silhouette,glaze(0,cy-D,0,cy+D,back+'c7',back+'18',cream+'09',side+'17',back+'50'))
  if(is('ray')){
   for(let j=0;j<18;j++){
    const angle=j*.071
    for(const d of [-1,1])path('M123 92 Q'+(184-j*2)+' '+(92+d*32)+' '+(167+90*sin(angle))+' '+(92+d*75*cos(angle)),null,cream+'5a',1)
   }
  }
  g.globalCompositeOperation='screen'
  stripe(-.39,glaze(0,30,240,70,'#acdcff03','#abdbff54','#fff0d812'),D*.29)
  if(!is('ray')){
   stripe(-.49,glaze(30,92,274,86,cream+'00',cream+'9a','#b3e4ff06'),1.8,.09,.8)
   stripe(.41,glaze(40,92,261,91,cream+'00',cream+'8e','#eef8ff11'),1.4,.12,.71)
  }
  stripe(.64,'#fff6e622',D*.21)
  g.globalCompositeOperation='source-over'
  stripe(-.96,back+'ba',2);stripe(-.81,cream+'5a',1.25)
  stripe(.93,back+'a2',1);stripe(.08,back+'6c',1,.02,.79)
  g.restore()
  if(is('sword','marlin')){
   const count=is('sword')?1:2
   for(let j=0;j<count;j++){
    const y=cy+(j-(count-1)/2)*5
    path('M42 '+y+'q14 -3 35 0q-20 2 -35 0Z',back,side,.8)
    line(46,y-.4,65,y-1,'#b5deffbc',.66)
   }
  }
  const eyeX=right-(is('ray')?53:tall?39:is('goby')?30:35),eyeY=mid(.86)-min(21,D*(is('ray')?.25:is('goby')?.58:.36))
  const jaw=mid(1)
  const cheek=right-length*.247
  if(!is('ray')){
   g.save();g.clip(base)
   const d='M'+(cheek+10)+' '+Y(.78,-.96)+' Q'+(cheek-16)+' '+(cy+5)+' '+(cheek+13)+' '+Y(.78,1)
   path(d,null,back+'c0',4);path(d,null,cream+'a4',1.42)
   const cheekLight=glaze(cheek,cy-D,eyeX,cy+D*.64,back+'40',cream+'09',belly+'e5')
   path('M'+cheek+' '+cy+' Q'+(eyeX-20)+' '+(eyeY+7)+' '+(right+3)+' '+(jaw+3)+' Q'+(eyeX-8)+' '+Y(.79,1.24)+' '+cheek+' '+cy,cheekLight)
   for(let j=0;j<4;j++)path('M'+(cheek+5+j*4)+' '+(cy+7)+'q5 9 17 11',null,j%2?cream+'ae':back+'9e',1)
   line(eyeX+4,eyeY+R,right-3,jaw,back,.9)
   g.restore()
   if(bill){
    if(is('sword')){
     path('M206 85Q236 89 331 84L216 95Z',glaze(221,85,222,95,back,side,cream),back,1.1)
     line(218,91,308,86,'#cdf0ff',1)
    }else if(is('marlin')){
     path('M253 88Q275 92 330 81L260 94Z',side,back,1.1)
    }else path('M'+(right-4)+' '+(jaw-4)+' L331 '+(jaw-8)+' L'+right+' '+(jaw+2),side,back,1)
   }
   path('M'+(right+1)+' '+jaw+'q-18 -2 -29 5',null,cream,4)
   path('M'+(right+1)+' '+jaw+'q-18 -2 -29 5',null,back,1.85)
   oval(right-2,jaw-4,1.5,1.1,back)
  }
  for(const s of is('ray')?[1,-1]:[1]){
   const y=cy+s*(eyeY-cy)
   oval(eyeX-2,y+1,R+3,R+2,back+'af')
   oval(eyeX,y,R+1,R+1,ink);oval(eyeX,y,R,R,glaze(eyeX,y-R,eyeX,y+R,cream,fin,'#eed396'))
   oval(eyeX+.5,y,R*.69,R*.70,glaze(eyeX,y-R,eyeX,y+R,'#44768d','#06101e','#1c2942'))
   if(!is('ray'))path('M'+(eyeX-R)+' '+(y-1.15*R)+'q'+R+' '+(-.66*R)+' '+(R*2.16)+' 2',null,back+'c3',1.6)
   oval(eyeX-R*.26,y-R*.29,R*.16,R*.16,'#f7ffff')
   oval(eyeX+R*.41,y+R*.18,R*.12,R*.11,'#83e2ff')
  }
  const ax=cheek,ay=cy+D*.14,bx=ax-(is('albacore')?132:is('thread')?88:is('marlin')?72:54),by=ay+(is('albacore','tarpon','thread')?24:is('sword')?39:is('marlin')?22:D*.30)
  if(!is('ray')){
   const wing='M'+ax+' '+(ay-6)+' Q'+(ax-17)+' '+(ay+3)+' '+bx+' '+by+' Q'+(ax-17)+' '+(by+9)+' '+(ax+2)+' '+(ay+5)+'Z'
   const flap=path(wing,glaze(ax,ay,bx,by,back,fin+'e8',fin+'ac',cream+'ab'),back+'ba',1.1)
   g.save();g.clip(flap)
   for(let j=0;j<10;j++)line(ax,ay+j*1.7-6,bx,by+j*2.4,j%2?cream+'b3':back+'77',.9)
   g.restore()
  }
  g.restore()
  const x=(i%6)*W,y=Math.floor(i/6)*H
  C.imageSmoothingQuality='high';C.drawImage(tile,x,y,W,H)
  const pixels=C.getImageData(x,y,W,H).data
  let top=H,bottom=0,x0=W,x1=0
  for(let p=0;p<pixels.length;p+=4)if(pixels[p+3]>32){
   const v=Math.floor(p/4/W),u=(p/4)%W
   top=min(v,top);bottom=max(v,bottom);x0=min(u,x0);x1=max(u,x1)
  }
  const stations=[.19,.4,.62,.8].map(f=>min(1,max(0,(f*W-left)/length)))
  const row=[...stations.map(u=>y+mid(u)),...stations.map(u=>girth(u)),x+eyeX,y+eyeY,R,speedy?.86:.49,round?31:45,round?.102:.082]
  marks[i]={row:row.map(v=>+v.toFixed(2)),fin:[x+ax,y+ay,x+bx,y+by,8].map(v=>+v.toFixed(2)),
   lip:[(right-W*.5)*.9/W,(jaw-H*.5)*.89/W].map(v=>+v.toFixed(5)),
   height:Math.round((bottom-top)*891/W),offset:Math.round((top+bottom-H)*445/W),bounds:[x0,top,x1,bottom]}
 }
 return marks
}
