import * as T from 'three'
// Each profile uses snout/tail length 1000. The first group is the
// dorsal and ventral depth, beam, high point, mouth elevation, forehead
// and caudal peduncle. Next are individual eye/gill/jaw landmarks,
// then caudal span and fork, dorsal origin, spines, rays and sail heights.
// The palettes run from back to cheek, abdomen, webs, trim and iris.
const forms={
 3:['真鲷',191,152,88,366,-42,.64,48, 132,30,29,263,76, 161,75,261,12,10,86,57,'873442 d87470 fce6c8 c25853 e6ad7b c28740'],
 5:['赤点石斑',153,130,112,339,11,.47,67, 137,52,25,299,150, 120,-29,260,11,16,67,67,'593536 aa7853 f4d596 914936 f0b653 eaaa5d'],
 17:['黑鲷',183,139,89,374,-33,.61,48, 129,35,29,259,78, 153,67,254,11,11,91,54,'24252f 889398 e2e1d3 3a4247 99a598 bf9d63'],
 18:['大黄鱼',128,106,77,350,-4,.63,36, 113,24,25,243,92, 98,-39,225,10,33,74,36,'45473d c5ad6c f8df94 c9a34a f4d565 d69d45'],
 19:['花鲈',118,112,92,353,17,.64,39, 121,39,23,276,151, 123,31,261,12,13,75,54,'243944 819e9e e9eee1 435d64 9ba8a4 c99147'],
 20:['金鳞鱼',145,132,84,369,2,.58,42, 139,28,45,260,106, 133,90,212,11,13,90,64,'7f1822 d44124 ffba81 d1391e f9cc83 fda458'],
 22:['大泷六线鱼',107,100,89,305,8,.51,49, 115,38,24,246,104, 105,-6,193,19,22,49,66,'233634 716944 d3b671 785530 c7a34a b98031'],
 24:['豹纹鳃棘鲈',131,112,97,344,13,.58,57, 126,42,23,291,155, 110,6,267,8,12,56,61,'822227 da562d ffad67 b63d20 7bcfd1 90cfd6'],
 26:['金线鱼',139,116,76,334,-26,.71,39, 130,25,32,237,85, 140,88,233,10,9,54,48,'9f4649 e99787 f8eed5 d17768 fcdc50 f2a442'],
 27:['青鹦嘴鱼',181,143,103,331,-40,.39,64, 165,58,24,274,69, 132,51,229,9,10,50,51,'154759 3ba994 aed6a6 296691 ea8591 eba445'],
 32:['红鳍笛鲷',181,145,100,338,-13,.63,55, 132,43,27,278,115, 153,37,265,10,14,83,73,'6a2e3a b75b54 f5c4a1 af242f f49474 d48453'],
 34:['裸盖鱼',106,91,84,392,13,.65,36, 112,29,23,244,130, 108,51,255,18,18,63,46,'17202d 445462 949c97 273542 54605d 96876a'],
 35:['黑边石斑',148,123,100,343,6,.51,59, 135,48,26,277,136, 115,-36,246,11,16,73,64,'752d25 c46335 f4bb71 b54427 292427 d88b3b'],
 36:['黄鳍鲷',176,141,84,367,-37,.62,46, 133,37,27,249,73, 145,69,236,11,11,90,54,'273a41 94a79a ffe6ae e6a523 ffda50 d7bc6a'],
 43:['白姑鱼',133,102,77,352,-23,.61,44, 105,27,25,252,87, 101,-27,228,10,26,69,45,'505256 bbc0bd fff1cb a5a07c e9c987 d9b574'],
 45:['眼斑双锯鱼',204,180,114,366,-23,.42,69, 125,47,33,255,65, 145,-80,229,11,15,70,85,'a82a0b f75b06 ffad43 ee5b08 1e1720 984123'],
 46:['蓝刺尾鱼',224,186,81,368,-58,.56,57, 153,76,25,218,49, 162,63,175,9,27,89,89,'102a87 155cf2 60bafa 2256ce 101b40 c0954a'],
 47:['月光蝶鱼',257,222,77,395,-58,.72,64, 165,55,30,251,45, 132,-16,201,12,23,82,86,'a87427 d6b570 f8dd93 e8a125 f9cc35 f5a843'],
 49:['条石鲷',221,154,109,362,-43,.55,64, 146,49,28,252,61, 154,28,211,11,16,83,68,'36424d abb9bd e9e7d5 42576c 192734 e8bd79'],
 50:['棕点石斑鱼',168,132,121,382,1,.46,66, 142,55,25,316,149, 124,-36,272,11,14,83,72,'5e4633 c29664 eace9e 845a3d dbb479 c8904b'],
 51:['黄尾笛鲷',140,115,79,372,-7,.69,44, 131,27,29,260,103, 155,100,249,10,13,62,51,'664549 d37971 f7e1bc e5a032 f7d647 da8c46'],
 52:['花尾胡椒鲷',202,141,94,385,-43,.62,57, 147,39,25,298,83, 134,13,279,12,19,96,65,'354547 9faa99 f8d494 94733d d4b250 b59e5a'],
 63:['太平洋鲱',98,98,63,389,14,.66,29, 104,22,23,220,90, 122,84,390,0,17,79,0,'172e47 6996ab f2efe0 4f6f7d b8c9c0 cdcbad'],
 65:['海鲢',123,110,80,341,41,.62,37, 127,31,33,251,143, 145,102,414,0,17,93,0,'1d3a41 7cabb6 f9f5df 567a6d a8c2a2 e8dbbf'],
 66:['金目鲷',165,141,87,315,2,.58,42, 132,29,52,270,120, 167,107,339,4,14,84,46,'85142d df3425 ffc39a ca2c23 ff8660 ff984b'],
 71:['青石斑鱼',137,124,102,354,17,.51,61, 129,47,25,291,144, 112,-26,269,11,16,71,62,'29362b 797d4d d3b95b 626735 f7c441 cba443']
}
const {PI,sin,cos,abs,pow,exp,sqrt,min,max}=Math, tau=2*PI
const sat=x=>min(1,max(0,x)),mix=(a,b,t)=>a+(b-a)*t
const ease=x=>sat(x)**2*(3-2*sat(x))
const bell=(x,w)=>exp(-(x*x)/(w*w))
const vec=(...a)=>new T.Vector3(...a)
function pigment(id,H,B,ex,ey,G,palette,form){
 const canvas=document.createElement('canvas')
 canvas.width=1600;canvas.height=928
 const ctx=canvas.getContext('2d')
 const [d,f,b]=palette
 let seed=id*19319+928
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 ctx.setTransform(1.6,0,0,-1.6,0,464)
 ctx.lineCap='round'
 function paint(x,y,a,b,stops){
  const grad=ctx.createLinearGradient(x,y,a,b)
  stops.forEach(([t,c])=>grad.addColorStop(t,c));return grad
 }
 function oval(x,y,rx,ry,col,ang=0){
  ctx.beginPath();ctx.ellipse(x,y,rx,ry,ang,0,tau);ctx.fillStyle=col;ctx.fill()
 }
 function curve(coords,col,width,fill=false){
  ctx.beginPath();ctx.moveTo(coords[0],coords[1])
  for(let i=2;i<coords.length;i+=6)ctx.bezierCurveTo(...coords.slice(i,i+6))
  if(fill){ctx.fillStyle=col;ctx.fill()}
  else{ctx.strokeStyle=col;ctx.lineWidth=width;ctx.stroke()}
 }
 ctx.fillStyle=paint(0,H,0,-B,[[0,d],[.46,f],[.94,b]])
 ctx.fillRect(0,-290,1000,580)
 const bar=(x,w,slant,col)=>{
  const j=x+slant
  curve([x-20,H+5,x-8,H*.53,j-12,0,j,-B-8],col,w)
 }
 const streak=(y,w,col,k=.18,start=G)=>{
  const x0=start===G?start-74*(y/B)**2:start
  curve([x0,y,420,y+H*k,585,y+H*k,846,.36*y],col,w)
 }
 const spotGrid=(pitch,rx,col,rim,from=30,to=820,bottom=-.67,top=.98,odd=.32)=>{
  for(let j=-10;j<13;j++)for(let i=0;i*pitch<to-from;i++){
   const x=from+(i+.5*(j&1)+rnd()*.64)*pitch,y=(j+rnd()*.81)*pitch*.82
   const [hi,lo]=form(x)
   if(y<max(lo,B*bottom)||y>min(hi,H*top))continue
   const r=rx*(1-odd*rnd()),a=r*(.75+.37*rnd())
   if(rim)oval(x,y,r+1.55,a+1.55,rim)
   oval(x,y,r,a,col)
  }
 }
 const coal='#101924'
 if(id===3){
  for(let i=0;i<6;i++)streak(78-28*i,6,'#cc633d49')
  spotGrid(36,4.4,'#79ddfa','#236e95',216,773,.03,.91,.43)
  curve([76,35,101,68,138,77,187,53],'#75c4d2',4)
  oval(277,31,13,20,'#63182499')
 }else if(id===17||id===36){
  for(let j=0;j<7;j++){
   const x=257+j*79
   curve([x-10,H,x-28,H*.36,x+12,-B*.12,x+20,-B*.89],id===17?'#151e2827':'#3d545019',29)
   curve([x-14,H,x-23,H*.41,x+6,-B*.19,x+16,-B*.54],id===17?'#151e282a':'#3d54501f',15)
  }
  for(let j=0;j<11;j++)streak(119-j*22,3,'#111e2a66',.09)
  oval(255,36,17,17,'#1e232c90')
 }else if(id===5||id===35||id===50||id===71||id===22){
  const tint={5:'#522d2763',35:'#8c271b85',50:'#4c281eca',71:'#252a1db0',22:'#2c2b2396'}[id]
  const n=id===71?5:6
  for(let j=0;j<n;j++){
   const x=244+j*(563/(n-1))
   const shift=rnd()*33-8
   curve([x-5,H,x-46,H*.41,x+28,-H*.09,x+shift,-B*(.46+rnd()*.22)],tint,22+rnd()*27)
   for(let t=0;t<6;t++)oval(x+rnd()*46-20,H*(.9-.27*t),13+rnd()*24,15+rnd()*18,tint,rnd())
  }
  if(id===5)spotGrid(24,7.7,'#c63b19','#f7a55894',49,815,-.55)
  if(id===50){spotGrid(18,5.8,'#532f1ed9','#f1d29173',36,830,-.88);oval(795,67,29,42,'#26181f')}
  if(id===71)spotGrid(23,4.6,'#c4953cbb',null)
  if(id===35)spotGrid(30,6.1,'#f69748ae',null)
  if(id===22){
   spotGrid(29,7.1,'#c7ac568f',null)
   for(let j=0;j<5;j++)streak(71-j*31,1.7,'#efe09fac',.1)
  }
 }else if(id===18||id===43){
  for(let j=0;j<17;j++)curve([G+25*j,99,G+61+j*27,70,G+76+j*27,53,G+89+j*27,17],'#4f473c54',6)
  streak(-54,14,id===18?'#fed43cae':'#fff3d777',.16,100)
  oval(G+11,7,23,14,'#3d2f2450')
 }else if(id===19){
  spotGrid(34,6.2,'#142737d8',null,180,790,-.03)
  for(let j=0;j<4;j++)streak(-j*22,2.4,'#6f837773')
 }else if(id===20||id===26){
  for(let j=0;j<10;j++)streak(105-j*24,id===20?7:4,id===20?'#ffe1b3':'#ffd454',.03)
  if(id===26){streak(8,13,'#ffe442',.14,146);oval(G+46,83,24,16,'#c9451d')}
  else {bar(240,26,10,'#f6e0b4');oval(223,5,8,58,'#77212c',-.1)}
 }else if(id===24){
  spotGrid(24,5,'#54d7fa','#1d466a',45,826,-.59)
 }else if(id===27){
  for(let i=0;i<2;i++){
   curve([24,-33-i*29,117,-15-i*48,139,-48-i*39,276,-44-i*20],'#dd7970',13)
   curve([150,65+i*18,218,59+i*24,244,45+i*24,326,25+i*21],'#69ffe0',7)
  }
  for(let i=0;i<8;i++)oval(173+12*i,6+10*sin(i*.63),4+rnd()*2,3+rnd()*3,'#dd9294')
 }else if(id===32){
  for(let i=0;i<10;i++)streak(125-25*i,6,'#9224388f',.14)
  curve([21,-35,114,-27,213,-57,292,-53],'#fdab6a',6)
 }else if(id===34||id===63||id===65||id===66){
  for(let i=0;i<6;i++)streak(60-i*21,3.2,id===66?'#b0212e76':'#26425162',.1)
  if(id===63||id===65)streak(-34,11,'#ecfaff88',.06,148)
  if(id===65)oval(G+19,55,18,23,'#101924ab')
 }else if(id===45){
  // The collar wraps behind the orbit and flares over the gill cover.
  for(const [outline,color] of [[11,'#211820'],[0,'#fffbef']]){
   curve([225,213,234,119,245,47,194,-196],color,74+outline)
   curve([745,174,799,36,779,-8,748,-163],color,56+outline)
  }
  for(const k of [7,0]){
   const x=449-k
   curve([x,218,x-18,146,x+11,102,x-48,68,x-113,31,x-95,5,x-49,9,
    x+10,13,x-9,-97,x+10,-198,463,-198,489,-198,528+k,-198,
    551+k,-90,505+k,83,542+k,218],k?'#281c20':'#fffcf4',0,true)
  }
  // Diffuse orange at the cheek, a lighter chin and a warm tint below
  // each band keep the white saddle in the same light as the trunk.
  ctx.fillStyle=paint(0,H,0,-B,[[0,'#7819043a'],[.22,'#ffe2a708'],[.64,'#81250000'],[1,'#ffd99245']])
  ctx.fillRect(0,-B,840,H+B)
  curve([23,-34,58,-57,103,-50,150,-37],'#ffd0748c',3.6)
 }else if(id===46){
  curve([92,46,124,152,317,226,500,211,671,192,723,65,841,52,836,-9,832,-43,811,-46,672,7,593,4,474,50,374,89,280,104,225,94,177,81,157,37,92,46],coal,0,true)
  oval(472,114,132,38,'#2f74ed',-.1)
  curve([707,9,781,31,825,62,878,64,870,12,872,-29,855,-42,797,-36,757,-13,707,9],'#ffe438',0,true)
 }else if(id===47){
  for(let j=0;j<7;j++)streak(-42-j*24,5.3,'#8a593ea1',.015,147)
  bar(171,32,-64,'#61433280')
  oval(626,158,202,145,'#ffffea',-.14)
  oval(625,174,197,137,coal,-.14)
  curve([749,146,816,99,821,15,796,-80],'#f67812',25)
 }else if(id===49){
  for(let j=0;j<7;j++){
   const x=148+j*110,w=54-4*abs(2-j)
   curve([x-24-w*.45,H+12,x-35-w*.6,H*.6,x-w*.51,-B*.14,x+5-w*.33,-B-10,
    x+5-w*.21,-B-10,x+w*.16,-B-10,x+w*.36,-B-10,
    x+w*.72,-B*.1,x+w*.37,H*.53,x-18+w*.58,H+12],'#18202bea',0,true)
  }
 }else if(id===51){
  for(let j=0;j<6;j++)streak(82-j*28,3.8,'#d88726bb',.07)
  streak(1,30,'#ffd348',.22,108);spotGrid(36,5.8,'#ffd545',null,247,750,.3)
 }else if(id===52){
  spotGrid(26,7.6,'#272c2b',null,46,847,-.63)
  for(let i=0;i<4;i++)curve([239,3+i*33,410,100+i*39,567,22+i*42,764,13+i*25],'#3a322c78',10)
  curve([35,-25,83,-19,113,-18,130,-14],'#ec982e',8)
 }
 // Closely nested flanks follow the longitudinal arc of the lateral line.
 const pitch=id===27||id===65?26:id===63||id===20||id===49?18:id===3||id===36||id===17?16:12
 const strong=id===27||id===65,quiet=[45,46,47,24,34].includes(id)
 for(let pass=0;pass<2;pass++){
  ctx.beginPath()
  for(let j=-24;j<24;j++)for(let i=0;i<64;i++){
   const x=G+(i+.5*(j&1))*pitch
   if(x>826)continue
   const [h,l]=form(x),f=j*pitch*.71,y=f*(h-l)/(H+B)+13*sin((x-G)*.006)
   if(f< -B||f>H||y>h||y<l)continue
   const step=pitch*(h-l)/(H+B)*.62
   const x0=x+pass*1.28
   ctx.moveTo(x0,y-step)
   ctx.bezierCurveTo(x0+pitch*.6,y-step*.72,x0+pitch*.6,y+step*.72,x0,y+step)
  }
  ctx.strokeStyle=pass?(id===27?'#ff9c88ce':quiet?'#faedc222':'#fff6de50'):quiet?'#17243218':'#182b404a'
  ctx.lineWidth=strong?1.84:quiet?.57:.85
  ctx.stroke()
 }
 const rise=paint(60,0,830,0,[[0,'#4915160a'],[.21,'#e3936e13'],[.39,'#caecf015'],[.63,'#23645306'],[.96,'#1808171d']])
 ctx.fillStyle=rise;ctx.fillRect(0,-290,1000,580)
 streak(H*.34,quiet?1.35:2.4,quiet?'#14233139':'#14233164',.18)
 streak(H*.34+2,quiet?.95:1.45,quiet?'#ffeac041':'#ffeac073',.18)
 const skin=new T.CanvasTexture(canvas)
 skin.colorSpace=T.SRGBColorSpace
 skin.anisotropy=4
 return skin
}

export function makeFish(id,shade){
 id=Number(id)
 if(!forms[id])throw Error('Unsupported reef species '+id)
 const [name,H,B,W,peak,snout,brow,ped,X,Y,R,G,jawLen,span,fork,origin,spines,rays,h1,h2,swatches]=forms[id]
 const colors=swatches.split(' ').map(c=>'#'+c)
 const [back,side,belly,web,trim,iris]=colors
 const has=(...v)=>v.includes(id)
 const grouper=has(5,24,35,50,71),deep=has(45,46,47,49),drum=has(18,43)
 const speed=has(19,34,51,63,65),beak=id===27
 const root=new T.Group()
 root.name=name
 const cx=has(63,65,66,26,20)?800:deep?824:812
 const gillLine=y=>G-(id===45?62:95)*((y-3)/B)**2+.082*y+1.4*sin(y*.088)
 const form=x=>{
  if(x<peak){
   const r=max(0,sin(PI/2*x/peak)),t=sat(x/peak)
   const dome=pow(r,brow+.15)*(1-.1*bell(x-76,49)*t)
   const forehead=beak?18*bell(x-112,66)*r:0
   const snip=id===47?31*bell(x-63,57)*ease(x/36):0
   return [mix(snout+10,H,dome)+forehead-snip,mix(snout-10,-B,pow(r,.68))+snip*.28,
    W*pow(r,.61)*(1+.12*bell(x-145,85))]
  }
  const t=sat((x-peak)/(cx-peak)),space=cos(PI*.5*t)
  const pinch=ease((x-cx)/44)
  const power=id===45?1.63:deep?1.29:drum?1.04:grouper?1.23:1.56
  return [mix(ped,H,pow(space,power))-pinch*(ped-6),mix(-ped,-B,pow(space,power-.04))+pinch*(ped-6),
   mix(W*.158,W,pow(space,power+.17))*(1-pinch)]
 }
 function width(x,y){
  const [hi,lo,w]=form(x),t=(2*y-hi-lo)/(hi-lo)
  const r=pow(max(0,1-t*t),grouper?.465:.55)
  const dip=bell(x-X,R*1.23)*bell(y-Y,R*1.16)
  const cheek=bell(x-G*.68,52)*bell(y+13,31)
  return r*(w*(1-.083*bell(x-gillLine(y)-2,5.3)) -dip*R*.22+3*cheek)
 }
 const skin=pigment(id,H,B,X,Y,G,colors,form)
 const bones=[],rest=[]
 function joint(label,p,parent=null){
  const bone=new T.Bone()
  bone.name=label
  if(parent!=null){bone.position.copy(p).sub(rest[parent]);bones[parent].add(bone)}
  else{bone.position.copy(p);root.add(bone)}
  bones.push(bone);rest.push(p);return bones.length-1
 }
 const spine=[G+13,421,546,644,730,cx,863,924]
 spine.forEach((x,i)=>joint('Axial_'+i,vec(i?x:0,0,0),i?i-1:null))
 const mandible=joint('Dentary',vec(jawLen,-.13*B,0),0)
 const support={}
 for(const s of [1,-1]){
  const n=s>0?'R':'L'
  support[s]=[joint('Gills_'+n,vec(G*.62,Y,W*s*.7),0),
   joint('Pectoral_'+n,vec(G+21,-.06*B,s*W),0),
   joint('Pelvic_'+n,vec(G+63,-.86*B,s*W*.22),0)]
 }
 root.updateMatrixWorld(true)
 const rig=new T.Skeleton(bones)
 const groups=[],tones=new Map()
 const tint=col=>{
  if(col.isColor)return col
  if(!tones.has(col))tones.set(col,new T.Color(col))
  return tones.get(col)
 }
 const lerp=(a,b,u)=>tint(a).clone().lerp(tint(b),sat(u))
 const grey=k=>new T.Color(k,k,k)
 const bucket=i=>groups[i]??=( {points:[],colors:[],faces:[],uv:[],weights:[],bones:[]} )
 function grid(layer,n,m,fn,invert=false){
  const b=bucket(layer),first=b.points.length/3
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   const [[x,y,z],c='#ffffff',attachment]=fn(i/n,j/m)
   b.points.push(x,y,z);b.colors.push(...tint(c).toArray());b.uv.push(x/1000,.5+y/580)
   if(attachment!==undefined){
    const [a,next,u]=typeof attachment==='number'?[attachment,0,0]:attachment
    b.bones.push(a,next,0,0);b.weights.push(1-u,u,0,0)
   }else{
    let a=0
    while(a<spine.length-2&&x>spine[a+1])a++
    const u=sat((x-spine[a])/(spine[a+1]-spine[a]))
    b.bones.push(a,a+1,0,0);b.weights.push(1-u,u,0,0)
   }
   if(i&&j){
    const e=first+j*(n+1)+i,a=e-n-2,b0=e-n-1,c0=e-1
    if(invert)b.faces.push(a,c0,e,a,e,b0)
    else b.faces.push(a,b0,e,a,e,c0)
   }
  }
 }
 function rod(layer,n,path,radius,color,bind,steps=6){
  const line=Array.from({length:n+1},(_,i)=>vec(...path(i/n)))
  const up=[],cross=[]
  let guide=vec(0,0,1)
  for(let i=0;i<=n;i++){
   const t=line[min(i+1,n)].clone().sub(line[max(0,i-1)]).normalize()
   if(abs(t.dot(guide))>.96)guide=vec(0,1,0)
   const b=vec().crossVectors(t,guide).normalize()
   guide=vec().crossVectors(b,t).normalize()
   up.push(guide);cross.push(b)
  }
  grid(layer,n,steps,(u,v)=>{
   const i=Math.round(n*u),r=typeof radius==='function'?radius(u):radius,a=v*tau
   const p=line[i].clone().addScaledVector(up[i],r*cos(a)).addScaledVector(cross[i],r*sin(a))
   return [p.toArray(),typeof color==='function'?color(u):color,typeof bind==='function'?bind(u):bind]
  },true)
 }
 // Shared ring vertices at the midline prevent a light leak when the
 // camera looks along the jaw. The floor and roof open with the lips.
 const gap=x=>(grouper?6.1:beak?2.6:3.9)*(1-ease(x/jawLen))
 const jaw=x=>[0,mandible,1-ease((x-jawLen*.64)/(.36*jawLen))]
 const jawEnd=min(snout-(deep?9:grouper?32:18),-B*(id===65?.25:grouper?.215:.19))
 const slit=x=>mix(snout,jawEnd,pow(sat(x/jawLen),1.23))+1.5*sin(PI*sat(x/jawLen))
 function section(x,t,lower,s){
  const [hi,lo]=form(x),mid=.5*(hi+lo)
  const edge=mix(slit(x),mid,ease((x-jawLen)/(G*.8-jawLen)))
  const angle=Math.acos(2*sat((edge-lo)/(hi-lo))-1)
  const a=lower?mix(angle,PI,t):t*angle
  let y=mid+.5*(hi-lo)*cos(a)
  const z=(!lower&&t===0)||(lower&&t===1)?0:width(x,y)
  y+=(lower?-1:1)*gap(x)*pow(lower?1-t:t,1.2)
  const lip=(lower?1-t:t)*ease(1-x/26)
  const nose=!lower&&(grouper||id===65)?6:0
  return [x+nose*lip,y,s*z]
 }
 const xAt=u=>u<.39?G*pow(u/.39,1.52):mix(G,cx+44,(u-.39)/.61)
 for(const s of [1,-1])for(const low of [false,true]){
  grid(0,158,24,(u,v)=>{
   const x=xAt(u),p=section(x,v,low,s)
   const socket=bell(x-X,R*1.2)*bell(p[1]-Y,R*1.13)
   const rootShade=.13*bell(x-G-25,42)*bell(p[1]+11,29)
   const wingShade=id===45?.33*bell(x-G-97,93)*bell(p[1]+67,52):0
   return [p,grey(1-.48*socket-rootShade-wingShade),low&&x<=jawLen?jaw(x):undefined]
  },s>0)
 }
 for(const low of [false,true]){
  grid(3,32,8,(u,v)=>{
   const x=jawLen*u,p=section(x,low?0:1,low,1)
   return [[p[0],p[1]+(low?-1:1)*2.1*sin(PI*v),p[2]*(2*v-1)],'#391a1b',low?jaw(x):0]
  },!low)
  const xLip=t=>jawLen*pow(abs(2*t-1),1.52)
  rod(2,56,t=>section(xLip(t),low?0:1,low,t<.5?-1:1),
   t=>.46+(beak?5.8:id===52?5.3:grouper?4:2.96)*sqrt(sin(PI*t)),
   beak?'#f8f1d8':low?lerp(side,belly,.45):lerp(back,side,.59),t=>low?jaw(xLip(t)):0,8)
 }
 for(const s of [1,-1]){
  const [flap]=support[s]
  const point=(x,y,lift=0)=>[x,y,s*(width(x,y)+lift)]
  function gill(u,v){
   const y=mix(-B*.69,H*.49,v),x=mix(G*.54+43*(2*v-1)**2,gillLine(y),u)
   const depth=ease(u/.59)*ease(v/.28)*ease((1-v)/.3)
   return point(x,y,-1.4+depth*(6.7+1.9*sin(PI*u)+1.4*cos(11*u-3*v)))
  }
  const lift=u=>[0,flap,ease(u)]
  grid(1,25,34,(u,v)=>[gill(u,v),grey(.98+.04*sin(PI*v)-.42*ease((u-.93)/.07)),lift(u)],s<0)
  grid(3,5,34,(u,v)=>{
   const p=gill(1,v);p[0]+=u*3;p[2]-=14*u*s
   return [p,lerp('#231f23','#69231b',u),lift(1-u)]
  },s>0)
  rod(2,40,t=>gill(1,t),t=>.15+1.52*sin(t*PI),lerp(side,belly,.43),flap)
  const carve=(l,fn,r,c,z)=>rod(l,33,t=>{
   const [x,y]=fn(t),[h,b]=form(x)
   return point(x,min(h-4,max(b+5,y)),z)
  },t=>.1+r*sqrt(sin(PI*t)),c,0)
  const endX=min(G*.73,jawLen+(grouper?38:18))
  carve(3,t=>[mix(jawLen*.79,endX,t),mix(slit(jawLen*.79),jawEnd-2,t)-3.5*sin(t*PI)],
   1.87,lerp(back,'#231521',.66),.7)
  carve(2,t=>[mix(jawLen*.54,G*.69,t),mix(slit(jawLen*.54)-8,jawEnd-6,t)-9*sin(t*PI)],
   1.52,lerp(side,belly,.61),1.21)
  carve(2,t=>[X+R*(2.22*t-.97),Y+R*(.67+.49*sin(PI*t))],1.55,lerp(side,back,.63),.61)
  carve(2,t=>[G*(.48+.204*t+.048*sin(t*PI)),mix(jawEnd-13,Y-.38*R,t)],
   1.38,lerp(back,side,.53),1.73)
  for(const dx of [.45,.55]){
   const x=dx*X,y=mix(snout,Y,dx)+3
   rod(3,5,t=>point(x+4*t,y+.9*t,.44),t=>1+1.3*sin(t*PI),'#241b1b',0,7)
  }
  // Orient the eye to the tangent of this skull, then recess the
  // sclera under a raised orbital rim. Large berycids have deep lenses.
  const slope=(width(X+R,Y)-width(X-R,Y))/(2*R)
  const tilt=(width(X,Y+R)-width(X,Y-R))/(2*R)
  const normal=vec(-slope,-tilt,s).normalize(),east=vec(1,0,s*slope).normalize()
  const north=vec().crossVectors(normal,east).multiplyScalar(s).normalize()
  const center=vec(...point(X,Y,R*.105))
  const eye=(x,y,z)=>center.clone().addScaledVector(east,x*R).addScaledVector(north,y*R).addScaledVector(normal,z*R).toArray()
  function lens(layer,x,y,z,r,h,c,n=36){
   grid(layer,n,n>30?15:7,(u,v)=>{
    const a=tau*u,q=sin(PI*v)
    return [eye(x+r*q*cos(a),y+r*q*sin(a),z+h*cos(PI*v)),typeof c==='function'?c(u,v):c,0]
   },s>0)
  }
  lens(3,0,0,-.06,1.14,.31,'#221d20')
  rod(2,48,t=>eye(1.02*cos(t*tau),1.02*sin(t*tau),.096),R*.095,t=>id===24?'#61d7ed':lerp(back,belly,.44-.39*sin(t*tau)),0,8)
  lens(6,0,0,.092,.951,.233,(u,v)=>lerp(iris,'#fff8d6',.31-.27*sin(u*tau)+.13*cos(26*tau*u)),96)
  lens(7,-.046,.037,.252,has(20,66)?.793:.692,.166,(u,v)=>lerp('#020813','#17394b',.18+.19*sin(tau*u)))
  lens(8,-.226,.297,.414,.092,.013,'#fdfbfd',14)
  lens(8,-.073,.34,.403,.036,.014,'#c5f9ff',12)
  if(id===46)rod(9,15,t=>point(741+t*70,5+7*sin(PI*t),2),t=>3.1*sin(PI*t),'#fff0b7')
 }
 // Each sail is lofted from its actual dorsal, ventral or side socket.
 // The raised ray and the membrane sample the same motion and surface.
 function fan({count,base,tip,role,sign=1,rootColor=web,edge=trim,thickness=1,scallop=2,rib=.95,bind,radial=false}){
  const pt=(u,v)=>{
   const a=base(u),b=tip(u),f=cos(count*tau*u),k=sin(PI*v)
   const p=[mix(a[0],b[0],v),mix(a[1],b[1],v),mix(a[2],b[2],v)]
   if(radial){p[0]-=(1-f)*v*v*scallop*.5;p[1]+=sign*2.1*k}
   else{p[0]-=sin(PI*v)*2.85;p[1]-=(1-f)*v*v*scallop*sign*.5}
   p[2]+=thickness*((2.4+1.16*f)*k*sin(PI*u)+.6*sin(PI*6*u)*v)
   return p
  }
  const tint=(u,v,ray=false)=>{
   const r=cos(tau*count*u),spot=sin(13*u+4*v)
   const pale=has(45,46,47,35)?belly:trim
   let color=lerp(rootColor,pale,.09+.24*v-.095*r+.065*spot)
   if(role==='first'&&id===20)color=lerp('#a41a1d','#fff1c8',ease((v-.33)/.13)*ease((.63-v)/.15))
   if(role==='tail'&&id===46)color=lerp('#ffdb19','#0f1d47',ease((abs(u-.5)-.29)/.094))
   if(id===47&&role==='second')color=lerp('#181b23','#dd8216',ease((u-.31)/.36))
   if(has(5,24,50,52,71)&&role!=='pelvic'){
    const rings=cos(u*tau*(role==='tail'?12:9)+.57*sin(v*28))*cos(tau*v*4+1.4*sin(u*23))
    const spots=id===24?'#7fc7d4':id===5?'#ae331d':id===71?'#d8a343':'#33271e'
    color.lerp(tintColor(spots),ease((rings-.35)/.4)*.91)
   }
   if(id===35&&role==='first')color.lerp(tintColor('#1a1922'),ease((v-.66)/.16))
   else if(id===45){
    // Pigment follows the rays around the curved free margin, including
    // the leading and trailing edges of the rounded caudal paddle.
    const skirt=role==='tail'?abs(2*u-1)**5:0
    const at=v+.021*cos(7*u)
    const band=ease((at-.76)/.07)*(1-ease((at-.94)/.075))
    color.lerp(tintColor('#100e16'),max(band,.88*ease((skirt-.44)/.45)))
    color.lerp(tintColor('#efc587'),.45*ease((at-.976)/.034))
   }else if(id===46){
    const band=ease((v-.72)/.11)*(1-ease((v-.91)/.08))
    color.lerp(tintColor('#141720'),band)
    if(v>.96)color.lerp(tintColor('#f6e3be'),.83)
   }else if(id===3&&role==='tail'&&u>.5)color.lerp(tintColor('#272733'),ease((v-.8)/.14))
   else if(id===36&&role==='tail')color.lerp(tintColor('#1f2331'),ease((v-.79)/.14))
   else color.lerp(tintColor(edge),ease((v-.74)/.27)*.86)
   if(ray)color.lerp(tintColor(back),.39)
   return color
  }
  const att=(u,v)=>bind?bind(u,v):undefined
  grid(4,count*4,12,(u,v)=>[pt(u,v),tint(u,v),att(u,v)],sign<0)
  for(let j=0;j<=count;j++){
   const u=j/count
   rod(5,10,t=>pt(u,t),t=>rib*(j===0?1.6:1)*(1.18-1.01*t),t=>tint(u,t,true),t=>att(u,t),5)
  }
 }
 const tintColor=tint
 const axial=(x,s)=>[x,form(x)[s===1?0:1]-s*3,0]
 const crestEnd=has(18,43)?417:id===45?460:id===34?441:has(46,47)?441:id===66?420:has(27,63,65)?446:485
 const end=has(63,65)?544:id===66?579:has(46,47)?767:has(18,43,22,34)?750:720
 const split=has(19,34,20,63,65)
 function sail(start,stop,height,count,role,sign){
  const stiff=role==='first'&&spines>0
  const low=role==='anal'
  const foot=u=>axial(mix(start,stop,u),sign)
  const spiny=stiff&&!has(45,46,47,27)
  const terminal=stiff&&!split?(has(45,46,27)?.65:drum?.14:.39):.03
  const sprint=!spines||role==='second'&&split
  const heightAt=u=>{
   if(stiff)return mix(.08,terminal,u)+(spiny?.94:.6)*pow(sin(PI*u),.64)*(1.32-.86*u)
   const jointHeight=has(45,46,27)?.65:drum?.14:.39
   const lead=low?.05:spines&&!split?jointHeight*h1/height:.045
   return mix(lead,.04,u)+pow(sin(PI*u),.81)*(sprint?1.62-1.47*u:1.34-.73*u)
  }
  const startOffset=role==='second'&&!split?32:9
  const finish=stiff&&!split?32:grouper||deep?36:17
  fan({count,base:foot,tip:u=>{
    const pp=foot(u),v=heightAt(u)
    const sweep=mix(startOffset,finish,u)+sin(PI*u)*(low?26:stiff?14:28)
   const x=pp[0]+sweep
   // Follow the back at the swept tip, especially near the narrow wrist.
   // The old height sampled at the root left a gap under the last ray.
   const socket=sign===1?0:1
   const y=mix(pp[1],form(x)[socket]-sign*11,ease((u-.62)/.38))
   return [x,y+sign*(height*v+4),0]
   },role,sign,thickness:1.36,rib:stiff?1.16:.88,scallop:spiny?height*.132:1.48,
   rootColor:id===36&&sign>0?'#605d49':web,edge:beak?'#59eee2':id===24?'#6b2727':trim})
 }
 if(spines){
  sail(origin,crestEnd,h1,spines,'first',1)
  sail(crestEnd+(split?27:0),end,h2,rays,'second',1)
 }else sail(origin,end,h1,rays,'first',1)
 const analFrom=id===66?441:drum?612:has(63,65)?596:deep?426:has(22,34)?461:531
 sail(analFrom,has(63,65)?723:max(705,end-12),drum?46:deep?86:grouper?61:has(66,20)?81:57,
   id===66?27:drum?8:has(22,34,46,47)?22:12,'anal',-1)
 for(const s of [1,-1]){
  const [flap,wing,vent]=support[s]
  const arm=G+10
  const length=has(3,17,36)?242:has(26,51,32)?219:deep?151:grouper?171:180
  const round=deep||grouper||has(22,52,27)
  const offset=u=>[arm+u*20,B*(.08-u*.41),s*(width(arm+u*20,B*(.08-u*.41))+1)]
  fan({count:16,role:'pectoral',base:offset,tip:u=>{
    if(id===45){
     const a=-.76+2.04*u
     return [arm+70+100*cos(a),-46-85*sin(a),s*(W+20+52*cos(a))]
    }
    const x=arm+(round?length*(.46+.59*sin(.7+u*2.41)):length*(1-.772*u))
    const y=round?B*(.12-.81*u)-9*sin(PI*u):B*(-.025-.41*u-.16*sin(PI*u))
    return [x,y,s*(W+(round?56:39)*(1-.63*u)+11*sin(PI*u))]
   },thickness:s*2.3,radial:true,rib:.81,rootColor:id===46?'#183982':has(3,17,36,43)?lerp(side,web,.5):web,
   edge:id===46?'#ffd53f':trim,bind:(u,v)=>[0,wing,ease(v/.6)]})
  const pelvis=has(63,65)?457:arm+has(45,47,46)*31+36
  const reach=id===66?146:deep?112:90
  fan({count:7,role:'pelvic',base:u=>[pelvis+27*u,form(pelvis+27*u)[1]+8,W*.21*s],
   tip:u=>[pelvis+reach*(1-.46*u)+10*sin(PI*u),form(pelvis)[1]-(id===66?83:66)*(1-u),W*s*(.41+.14*sin(PI*u))],
   thickness:s*1.2,sign:-1,rib:1,bind:(u,v)=>[0,vent,ease(v/.75)]})
 }
 const rounded=fork<0
 const tailTip=u=>{
  const t=2*u-1,k=abs(t)
  if(id===45){
   const a=t*1.27
   return [1000+fork*(1-cos(a))/(1-cos(1.27)),span*sin(a)/sin(1.27),0]
  }
  const edge=drum?1000-(id===18?76:58)*k**1.13:rounded?1000+fork*(1-sqrt(max(0,1-k*k))):1000-fork*(1-k**1.61)-(id===26?46:0)
  const y=t*span*(t>0&&id===26?1.25:1)
  return [edge,y,0]
 }
 fan({count:22,role:'tail',base:u=>[cx-16+6*cos(PI*u),ped*(u*2-1)*.92,0],tip:tailTip,
  thickness:1.4,radial:true,rib:1.36,scallop:2.3,rootColor:id===46?'#ffda1c':web})
 if(has(26,47,65)){
  const thread=id===26?tailTip(.947):id===47?[684,224,0]:[524,120,0]
  rod(5,32,t=>[thread[0]+(id===26?1000-thread[0]:203)*t,thread[1]+(id===26?53:-26)*t+(id===26?7:17)*sin(PI*t),5*sin(tau*t)],
   t=>(id===26?4.64:3.18)*(1-t)+.41,id===65?back:'#ffca2c')
 }
 const materialNames=['Mantle','Operculum','Dentition','Creases','Membranes','Rays','Iris','Cornea','Reflection','Keel']
 const metal=has(20,3,17,18,19,36,43,63,65,66)?.39:deep?.13:.21
 for(let i=0;i<groups.length;i++){
  const b=groups[i]
  if(!b)continue
  const mat=new T.MeshStandardMaterial({name:materialNames[i],side:T.DoubleSide,vertexColors:true,map:i<=1?skin:null,
    metalness:i<=1?metal:i===3?.04:.17,roughness:i<=1?.31:i===6||i===7?.14:i===3?.54:.39})
  shade(mat,i)
  const geo=new T.BufferGeometry()
  for(const [label,data,n] of [['position',b.points,3],['color',b.colors,3],['uv',b.uv,2],['skinWeight',b.weights,4]]){
   geo.setAttribute(label,new T.Float32BufferAttribute(data,n))
  }
  geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(b.bones,4))
  geo.setIndex(b.faces);geo.computeVertexNormals();geo.computeBoundingSphere()
  const part=new T.SkinnedMesh(geo,mat)
  part.name=materialNames[i];part.frustumCulled=false;part.bind(rig);root.add(part)
 }
 const tracks=[]
 function animate(index,axis,angle){
  const times=[],values=[]
  for(let j=0;j<=96;j++){
   const t=j/24
   times.push(t);values.push(...new T.Quaternion().setFromAxisAngle(axis,angle(t)).toArray())
  }
  tracks.push(new T.QuaternionKeyframeTrack(bones[index].name+'.quaternion',times,values))
 }
 const up=vec(0,1,0),out=vec(0,0,1),long=vec(1,0,0)
 const beats=deep?6+(id%3):speed?7:grouper?4+(id%2):6
 const phase=t=>t*tau*beats/4+.48*sin(PI*t)+id*.31+(id===45?.66*sin(tau*t):0)
 const breath=t=>tau*t*(grouper?.75:deep?1.25:1)
 for(let j=0;j<spine.length;j++){
  const q=j/(spine.length-1)
  const bend=(deep?.72:grouper?1.15:1)*(.016+.163*q*q)
  animate(j,up,t=>bend*sin(phase(t)-4.9*q*q)*(.77+.23*cos(PI*t)))
 }
 animate(mandible,out,t=>(grouper?.031:.022)*(1+sin(breath(t))))
 for(const s of [1,-1]){
  const [flap,wing,vent]=support[s]
  animate(flap,up,t=>-s*.024*(1+sin(breath(t)-.94)))
  animate(wing,up,t=>id===45?s*(.17*sin(phase(t)+.42+s*.67)-.046):s*((deep?.15:.084)*sin(phase(t)+.42)-.057))
  animate(vent,long,t=>s*.115*sin(phase(t)-.61))
 }
 const clip=new T.AnimationClip('Reef swim',4,tracks)
 const river=new T.AnimationMixer(root)
 river.clipAction(clip).play()
 return {root,clip,river,rig,bones}
}
