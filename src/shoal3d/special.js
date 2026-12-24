import * as T from 'three'

// Longitudinal stations [snout distance, dorsal contour, ventral contour,
// half beam]. The left eye side of the flounder and the dorsal disc of
// the stingray face the paper. Coordinates are in thousandths of length.
const studies={
 7:['笠鲉','742327 d3572c ffd293 88291e eb8f4a',141,68,32,304,[
 [0,-25,-42,8],[36,17,-66,49],[80,64,-90,74],[147,107,-120,99],[201,102,-139,116],[263,124,-153,123],[361,139,-148,119],[503,121,-112,99],[653,80,-72,58],[761,51,-49,33],[819,54,-52,23]]],
 8:['牙鲆','503323 896740 caac73 5b3925 cea96b',162,54,23,213,[
 [0,8,-8,3],[35,26,-36,12],[94,83,-64,29],[167,128,-93,39],[300,174,-146,48],[455,184,-163,54],[586,159,-153,46],[720,99,-107,32],[800,51,-49,23],[849,42,-37,14]]],
 9:['带鱼','455378 a6c5e5 f2f3ef 395070 ddecfc',48,8,11,94,[
 [0,-5,-11,1],[17,4,-17,5],[48,24,-22,10],[110,36,-30,12],[213,42,-29,12],[391,26,-34,10],[549,13,-38,9],[681,14,-22,8],[806,28,7,4],[930,9,1,1.8],[1000,-18,-19,.38]]],
 10:['灰礁鲨','3c4f5b 8094a0 ecead8 293a48 7d8d95',112,13,9,197,[
 [0,-2,-6,2],[28,7,-20,34],[85,32,-35,56],[155,54,-56,73],[241,72,-74,79],[368,82,-81,74],[526,66,-60,56],[655,39,-32,33],[748,25,-19,19],[786,31,-18,14],[819,44,10,8]]],
 11:['绿鳍鱼','8d2922 e96c3a fbd5a4 8f3428 f99851',170,65,26,268,[
 [0,-32,-53,9],[32,-16,-70,47],[96,28,-93,76],[167,93,-113,92],[247,106,-124,99],[340,101,-111,97],[514,73,-75,69],[702,43,-46,43],[818,27,-27,22],[866,34,-30,17]]],
 16:['银鲳','3d536c b6cfda f1f3ee 50677a c3d8da',128,42,24,217,[
 [0,10,-5,6],[23,61,-43,22],[82,126,-103,37],[202,203,-190,60],[346,238,-228,70],[463,208,-211,65],[579,137,-155,51],[716,65,-78,32],[796,25,-32,18],[840,23,-25,11]]],
 21:['蓑鲉','68322c b05c42 f1cba3 792a1e f4d6b1',171,58,37,284,[
 [0,-29,-52,9],[40,9,-88,49],[110,53,-126,82],[174,105,-145,109],[238,131,-152,123],[357,146,-156,127],[507,125,-130,108],[651,84,-87,67],[761,43,-49,35],[799,43,-47,26]]],
 23:['星鳗','1e303a 535f62 e2d8b8 142636 7d908d',57,13,8,117,[
 [0,6,-4,3],[22,14,-11,13],[57,27,-18,23],[113,35,-24,29],[219,42,-17,30],[337,25,-32,27],[474,4,-47,24],[593,8,-37,20],[713,36,-3,14],[863,25,-1,9],[951,-13,-24,5],[1000,-38,-40,.8]]],
 42:['条纹斑竹鲨','5d4430 c5a26a f1dfb3 674631 b58d59',74,17,8,141,[
 [0,7,-13,6],[32,26,-23,38],[78,37,-30,51],[149,48,-39,54],[238,56,-50,55],[370,52,-46,50],[515,40,-37,37],[652,33,-25,28],[734,29,-19,24],[826,25,-7,11],[914,29,2,6],[994,30,23,3]]],
 44:['斑尾复虾虎鱼','574739 b8a27b e3d1ab 766044 bd9d68',134,59,24,248,[
 [0,1,-24,9],[45,39,-45,46],[107,67,-68,73],[145,75,-76,80],[235,83,-84,89],[376,88,-82,83],[523,77,-79,66],[672,56,-60,36],[789,43,-48,19],[824,48,-54,14]]],
 48:['镰鱼','b6a060 fbf1bb fff7d5 171e28 f4cf39',227,55,29,321,[
 [0,-55,-88,8],[61,-36,-90,19],[99,-23,-93,30],[172,45,-166,51],[264,164,-244,67],[415,242,-258,72],[572,198,-229,62],[710,115,-129,39],[782,45,-54,24],[824,47,-41,14]]],
 53:['叉斑锉鳞鲀','8b713c d5bc85 f9f4e7 32576b b3c7c6',288,111,25,345,[
 [0,16,-13,7],[32,27,-39,34],[130,74,-94,63],[268,147,-150,92],[397,171,-188,107],[507,151,-162,92],[664,100,-87,51],[761,48,-49,27],[815,41,-39,21]]],
 59:['丝鳍鲹','346384 a3cbd7 e9ede4 1d384a 718387',179,67,30,284,[
 [0,-16,-39,9],[57,47,-93,32],[120,145,-156,48],[243,212,-191,63],[337,225,-189,68],[470,167,-151,61],[596,92,-99,44],[741,32,-38,23],[815,18,-22,15],[855,22,-19,10]]],
 62:['棘鳞蛇鲭','171f2d 424d56 9c9884 212f39 606360',114,28,20,229,[
 [0,-7,-24,5],[29,5,-39,23],[98,46,-66,53],[200,75,-83,71],[315,92,-93,75],[469,92,-83,68],[603,74,-62,53],[744,51,-40,37],[853,21,-17,14],[887,24,-19,10]]],
 67:['海鲂','5b4d33 a99458 e4cea0 655638 d9b86b',169,103,35,302,[
 [0,33,-45,8],[56,55,-92,26],[109,102,-142,42],[195,162,-193,55],[271,209,-224,62],[402,235,-239,66],[553,218,-208,63],[672,169,-169,51],[751,74,-86,32],[815,34,-42,17],[843,36,-39,13]]],
 68:['红鳍东方鲀','303b39 74745b f3eddb 99362b c55e46',166,50,25,231,[
 [0,23,-10,9],[28,47,-42,47],[86,80,-89,83],[187,119,-134,117],[295,137,-159,136],[419,131,-161,134],[542,101,-118,108],[672,61,-72,68],[778,29,-34,34],[837,23,-25,18]]],
 69:['绿鳍马面鲀','435351 829787 c9c8af 1b6566 80aa86',282,108,26,357,[
 [0,5,-17,6],[45,29,-41,21],[160,106,-106,42],[280,155,-145,61],[401,154,-178,65],[537,134,-158,58],[667,89,-102,39],[782,36,-48,22],[822,30,-34,15]]],
 70:['赤魟','713c2c a56140 d7a26c 723c27 be7548',87,31,8,121,[
 [0,1,-1,1],[25,41,-41,10],[81,104,-104,28],[136,162,-162,35],[175,187,-187,35],[209,182,-182,30],[253,139,-139,24],[293,75,-75,18],[330,24,-24,13],[360,11,-11,10],[495,6,-6,5],[621,1,-6,3.2],[735,-17,-22,2.4],[836,-9,-12,1.3],[943,12,10,.97],[1000,19,17,.62]]]
}
const {cos,sin,PI,abs,sqrt,max,min,pow,exp}=Math, tau=2*PI
const mix=(a,b,t)=>a+(b-a)*t
const sat=t=>min(1,max(0,t))
function smooth(a,b,t){const u=sat((t-a)/(b-a));return u*u*(3-2*u)}
const bell=(x,w)=>exp(-x*x/(w*w))
const vec=(...v)=>new T.Vector3(...v)
function profile(stations,x,k){
 let i=0
 while(i<stations.length-2&&x>stations[i+1][0])i++
 const a=stations[i],b=stations[i+1],l=stations[max(0,i-1)],r=stations[min(stations.length-1,i+2)]
 const w=b[0]-a[0],u=sat((x-a[0])/w)
 return mix(a[k],b[k],u*u*(3-2*u))+w*u*(1-u)*((1-u)*(b[k]-l[k])/(b[0]-l[0])-u*(r[k]-a[k])/(r[0]-a[0]))
}

// Pigment fields follow each flank in anatomical coordinates. There is no
// screen-space grain. The pigment is packed once, shared with the gill
// plates, and travels with the same joints as the lateral line.
function surface(id,stations,palette,top,bottom,h,stop){
 const W=1152,H=max(144,Math.ceil(h*.68)*2),data=new Uint8Array(W*H*4)
 const [back,mid,light]=palette.map(s=>[s>>16,(s>>8)&255,s&255])
 const scales=[7,8,11,16,21,44,48,53,59,62,67,69].includes(id)
 const spotRadius=id===7?17:id===8?12:id===68?7:0
 function dot(x,y,rx,ry,tone,weight){
  const lo=max(0,Math.floor((x-rx)*W/1000)),hi=min(W,Math.ceil((x+rx)*W/1000))
  const a=max(0,Math.floor((.5+(y-ry)/(2*h))*H)),b=min(H,Math.ceil((.5+(y+ry)/(2*h))*H))
  const r=tone>>16,g=tone>>8&255,bl=tone&255
  for(let j=a;j<b;j++)for(let i=lo;i<hi;i++){
   const p=(1000*(i+.5)/W-x)/rx,q=((2*(j+.5)/H-1)*h-y)/ry
   const t=weight*smooth(1,.61,p*p+q*q),offset=(j*W+i)*4
   data[offset]=mix(data[offset],r,t);data[offset+1]=mix(data[offset+1],g,t);data[offset+2]=mix(data[offset+2],bl,t)
  }
 }
 for(let i=0;i<W;i++){
  const x=1000*(i+.5)/W,up=top(x),low=bottom(x),m=(up+low)*.5,half=max(.2,(up-low)*.5)
  const a=max(0,Math.floor((.5+(low-7)/(2*h))*H)),b=min(H,Math.ceil((.5+(up+7)/(2*h))*H))
  const shimmer=sin(.036*x),arc=(id===8||id===59?1.35:.32)*bell(x-342,128)*half
  if(x>stop+5)break
  for(let j=a;j<b;j++){
   const y=h*(2*(j+.5)/H-1),v=(y-m)/half
   const whorl=sin(x*.044+.055*y+.74*shimmer)+sin(.092*x-.073*y+.8*sin(.12*y))
   const season=sin(.114*y+.023*x+shimmer)
   const tone=v+.032*whorl+.021*season,bright=smooth(.21,-.8,tone),deep=smooth(-.29,.95,tone)
   let r=mix(mix(mid[0],light[0],bright),back[0],deep)
   let g=mix(mix(mid[1],light[1],bright),back[1],deep)
   let b0=mix(mix(mid[2],light[2],bright),back[2],deep)
   let col=0,amount=0,f=0
   if(id===7||id===8){
    f=sin(.032*x+.018*y+.93*season)+.69*whorl+.38*sin(.18*x+.091*y)+.25*sin(.287*y+.107*x)
    if(f>0){col=id===7?0x792517:0x372c20;amount=.65*sat(.85*f)}
    else {col=id===7?0xffb25b:0xc8b182;amount=.43*sat(-f)}
   }else if(id===9){
    f=.5+.5*sin(.037*x-.062*y+season);col=0x6583ba;amount=sat(.21+.38*f)*smooth(-.55,.54,v)
   }else if(id===10){
    col=0xf3f3e8;amount=.72*smooth(-.21,-.4,v+.028*shimmer)
   }else if(id===11){
    f=abs(sin(.142*x+.132*y+.22*whorl)*sin(.137*x-.133*y+.23*season))
    col=0xffbc5c;amount=.35*smooth(.39,.025,f)*smooth(-.42,.44,v)
   }else if(id===16||id===59){
    col=id===16?0xc4e8ef:0x88ccdc;amount=.42*bell(y-arc-22,61)
    if(id===59&&x>192&&x<698){col=0x2b5362;amount=.27*smooth(.18,.78,sin((x+.1*y)*.061))*smooth(-.86,.25,v)}
   }else if(id===21){
    const phi=.082*x+(x<285?.058:-.023)*y+.48*whorl
    col=0xffebca;amount=.95*max(smooth(.43,.78,cos(phi)),.78*smooth(.75,.97,-cos(phi*2.)))
   }else if(id===23){
    col=0xd1ceaf;amount=.55*smooth(-.29,-.8,v)
   }else if(id===42){
    const stripe=cos(.063*x+.21*whorl+.63*sin(.06*y))
    col=0x432e25;amount=(.77+.09*season)*smooth(-.18,.29,stripe)*smooth(-1,-.4,v)
   }else if(id===44){
    const blocks=cos((x+.11*y)*.065+.29*whorl)
    col=0x4c3e2f;amount=max(.79*smooth(.39,.77,blocks)*bell(y,26),.48*smooth(.1,.72,blocks)*smooth(.12,.66,v))
   }else if(id===48){
    const l=x+.25*y,center=522-.25*y+.00076*y*y
    if(l<101){col=0x242127;amount=.91}
    else if(l<159){col=0xed9d27;amount=.98}
    else if(l<292||abs(x-center)<74){col=0x101821;amount=.98}
    else if(l>300&&x<center-72){col=0xfffbe6;amount=.94}
    else {col=0xffcf1d;amount=.93}
   }else if(id===53){
    const cheek=x+.39*(y-111),wedge=x+.65*y
    if(abs(y-8+.18*x)<10&&x<346){col=0xf3ac1c;amount=1}
    else if(y>-37&&abs(cheek-287)<43){col=cos(cheek*.235)>.21?0x2878c3:0x162030;amount=1}
    else if(x>365&&x<715&&y<.31*(x-425)&&wedge>357&&wedge<630){
     col=y<-44&&cos(.12*wedge)>.64?0xf1efe3:0x253345;amount=.95
    }else if(x>500&&y>36){col=0xa49548;amount=.86}
   }else if(id===62){
    col=0x232529;amount=.45+.16*whorl
   }else if(id===67){
    col=0x625026;amount=.47*smooth(.18,.81,sin(.042*x-.014*y+.46*whorl)+.23*season)
   }else if(id===68){
    col=0xf8f4e3;amount=smooth(.14,-.08,tone)
   }else if(id===69){
    col=0x31494b;amount=.52*smooth(.11,.92,cos(.076*x+.31*whorl-.014*y))*smooth(-.85,0,v)
   }else if(id===70){
    col=0xf4ae71;amount=.49*smooth(.63,.96,abs(v))+.15*bell(y,11)+.36*bell(x-106,42)*bell(abs(y)-27,19)
    if(abs(y)>38&&x<320)amount+=.067*sin(.159*x+.114*abs(y)+1.13*sin(x*.02))
   }
   let sheen=3.1*whorl+1.6*season
   if(scales&&x>studies[id][5]){
    const d=sin(.463*x+.71*y+.6*season)*sin(.519*x-.69*y-.45*season)
    sheen+=d*10.8+6*smooth(.69,1,d)
   }
   if(scales&&x>studies[id][5]&&id!==48&&id!==53){
    const distance=y-m*.79-arc-.063*half
    sheen+=19*bell(distance-1.36,1.13)-24*bell(distance+1.09,1.38)
   }
   const idx=(W*j+i)*4
   data[idx]=min(255,max(0,mix(r,col>>16,amount)+sheen))
   data[idx+1]=min(255,max(0,mix(g,col>>8&255,amount)+sheen))
   data[idx+2]=min(255,max(0,mix(b0,col&255,amount)+sheen))
   data[idx+3]=255
  }
 }
 if(spotRadius){
  for(let j=0;j<10;j++)for(let i=0;i<33;i++){
   const x=38+i*25+14*cos(i*1.83+j*2.27), y=(j-4.3)*31+17*sin(3.8*i+1.3*j)
   if(y<bottom(x)+4||y>top(x)-4||id===68&&y<4||x>stop-8)continue
   if(id!==68&&cos(1.57*i+2.66*j)<(id===8?.31:-.13))continue
   const r=spotRadius*(.61+.32*sin(i*3.54+j*1.74))
   if(id!==68)dot(x,y,r*1.29,r*1.13,id===7?0xfea558:0xb49566,.28)
   dot(x,y,r,.82*r,id===7?0x81291d:id===68?0xd1cfaa:0x3a291e,id===68?.78:.54)
  }
 }
 if(id===8)for(const [x,y] of [[214,-35],[318,94],[418,-99],[527,46],[689,-28]]){
  dot(x,y,17,15,0xdac797,.67);dot(x,y,14,12,0x3f3025,.95)
 }
 if(id===23)for(let i=0;i<78;i++){
  const x=48+11.9*i,cy=(top(x)+bottom(x))*.5
  dot(x,cy+1,1.58,1.5,0xfff8dd,1)
  if(i<20)dot(x,cy+12,1.3,1.2,0xe5dec0,.98)
 }
 if(id===42)for(let i=0;i<62;i++)dot(58+13*i,8+21*sin(i*1.713),2.1,1.9,0x352923,.77)
 if(id===44){dot(783,6,26,22,0xd8b06c,.85);dot(783,6,21,17,0x261d1a,.99)}
 if(id===67){dot(455,24,68,71,0xe4cf85,.89);dot(455,24,57,61,0x28221c,.98);dot(456,29,44,46,0x141717,.97)}
 if(id===68){dot(302,36,47,47,0xe8e2c0,1);dot(302,36,40,40,0x141d21,1)}
 if(id===53)for(let k=0;k<3;k++)dot(738+14*k,4,5,15,0x283949,.91)
 const texture=new T.DataTexture(data,W,H,T.RGBAFormat)
 texture.colorSpace=T.SRGBColorSpace
 texture.generateMipmaps=true
 texture.magFilter=T.LinearFilter
 texture.minFilter=T.LinearMipmapLinearFilter
 texture.anisotropy=4
 texture.needsUpdate=true
 return texture
}

export function makeFish(id,shade=()=>{}){
 if(!Object.hasOwn(studies,id))throw new RangeError('Unknown special fish '+id)
 const [name,swatches,ex,ey,r,g,stations]=studies[id]
 const colors=swatches.split(' ').map(hex=>parseInt(hex,16)),[back,mid,belly,rootTint,tipTint]=colors
 const end=stations.at(-1)[0],h=max(...stations.map(a=>max(abs(a[1]),abs(a[2]))))+16
 const ray=id===70,flat=id===8,slender=id===9||id===23,shark=id===10||id===42,winged=id===11||id===21
 const smoothSkin=ray||shark||slender||id===68
 const top=x=>profile(stations,x,1),bottom=x=>profile(stations,x,2)
 const center=x=>(top(x)+bottom(x))*.5
 const scale=r/23
 const orient=(x,v)=>mix(bottom(x),top(x),v)
 const beam=(x,y,s)=>{
  const u=top(x),l=bottom(x),v=(2*y-u-l)/max(.03,u-l)
  const w=max(0,profile(stations,x,3))*sqrt(max(0,1-v*v))
  if(ray)return w*(.1+.76*bell(y,51)+.14*bell(y,118))
  const hollow=(flat&&s===-1?0:.14*bell(x-ex,1.43*r)*bell(y-ey,1.21*r))
  const keel=.046*bell(v+.24,.14)*bell(x-g-55,132)
  return w*(1-hollow+keel)
 }
 const point=(x,y,s,extra=0)=>[x,y,s*(beam(x,y,s)+extra)]
 const pigment=surface(id,stations,colors,top,bottom,h,end)
 const root=new T.Group();root.name='Special_'+id
 const bones=[],origin=[],tracks=[]
 const joint=(label,p,parent,axis,fn)=>{
  const b=new T.Bone()
  b.name=label;b.position.set(...p);origin.push(vec(...p))
  if(parent!==null){b.position.sub(origin[parent]);bones[parent].add(b)}else root.add(b)
  bones.push(b)
  const times=[],values=[],q=new T.Quaternion(),unit=vec(...axis).normalize()
  for(let i=0;i<=96;i++){
   const t=i/24
   q.setFromAxisAngle(unit,fn(t));times.push(t);values.push(q.x,q.y,q.z,q.w)
  }
  tracks.push(new T.QuaternionKeyframeTrack(label+'.quaternion',times,values))
  return bones.length-1
 }
 const column=slender||ray?[0,105,179,253,330,402,466,534,602,670,738,806,875,936,984]:[0,200,330,470,598,703,780,839,896,954]
 const freq=ray?.5:slender?.75:id===44?2:shark?1:id===16||id===59?1.5:1.25
 const travel=t=>tau*freq*t+.46*sin(t*PI)
 column.forEach((x,i)=>{
  const v=x/1000
  const strength=slender?.018+.178*smooth(0,.67,v):ray?.003+.121*smooth(.33,.78,v):(.014+.149*v*v)*(flat?.68:shark?1.12:id===68?.62:.91)
  joint('Spine_'+i,[x,center(min(x,end)),0],i?i-1:null,ray?[0,0,1]:[0,1,0],
   t=>strength*sin(travel(t)-(slender?9.68:ray?8.91:5.34)*v*(.55+.45*v))*(.83+.162*cos(PI*t)))
 })
 const near=x=>{let a=0;while(a<column.length-1&&x>(column[a]+column[a+1])*.5)a++;return a}
 const jaw=joint('Jaw',[ex,.42*bottom(ex),0],0,[0,0,1],t=>ray?0:(slender?.041:id===68?.038:.023)*(.58+.74*sin(PI*2*t)))
 const wings={},flaps={},disc={}
 for(const s of [1,-1]){
  const side=s>0?'Left':'Right'
  if(ray){
   const a=joint('Wing_'+side,[175,38*s,0],1,[1,0,0],t=>s*.21*sin(travel(t)))
   const b=joint('Tip_'+side,[175,116*s,0],a,[1,0,0],t=>s*.34*sin(travel(t)-1.48))
   disc[s]=[a,b]
  }else{
   wings[s]=joint('Pectoral_'+side,point(g+19,orient(g+19,.44),s),near(g+19),[0,1,0],
    t=>s*(winged?.15:shark?.078:.116)*(sin(PI*(winged?1:2)*t+.4)+.32*cos(travel(t))))
   if(!shark)flaps[s]=joint('Gill_'+side,point(g*.64,orient(g,.72),s),near(g*.72),[0,1,0],t=>-s*.026*(1+sin(t*2*PI-.8)))
  }
 }
 root.updateMatrixWorld(true)
 const rig=new T.Skeleton(bones)
 const batches=Array.from({length:10},()=>({pos:[],uv:[],rgb:[],indices:[],bones:[],weights:[],seams:[]}))
 const lut=new Map()
 const color=n=>{
  if(n?.isColor)return n
  if(!lut.has(n))lut.set(n,new T.Color(n))
  return lut.get(n)
 }
 const blend=(a,b,k)=>color(a).clone().lerp(color(b),sat(k))
 const weight=x=>{
  let i=0
  while(i<column.length-2&&x>column[i+1])i++
  return [i,i+1,sat((x-column[i])/(column[i+1]-column[i]))]
 }
 const put=(batch,p,col,attach)=>{
  const [x,y,z]=p
  const [a,b,t]=attach??weight(x)
  batch.pos.push(x,y,z);batch.uv.push(x*.001,.5+y/(2*h))
  const c=color(col)
  batch.rgb.push(c.r,c.g,c.b)
  batch.bones.push(a,b,0,0);batch.weights.push(1-t,t,0,0)
 }
 const grid=(layer,cols,rows,fn,reverse=false,wrap=0)=>{
  const batch=batches[layer],start=batch.pos.length/3
  for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
   const [p,col=0xffffff,binding]=fn(i/cols,j/rows,i,j)
   put(batch,p,col,binding)
   if(!j||!i)continue
   const d=start+j*(cols+1)+i,c=d-1,b=c-cols,a=b-1
   if(reverse)batch.indices.push(a,c,d,a,d,b)
   else batch.indices.push(a,b,d,a,d,c)
  }
  if(wrap===1)for(let j=0;j<=rows;j++)batch.seams.push([start+j*(cols+1),start+j*(cols+1)+cols])
  if(wrap===2)for(let i=0;i<=cols;i++)batch.seams.push([start+i,start+i+rows*(cols+1)])
 }
 const tube=(layer,fn,rad,tint,count=18,segments=6,bind)=>{
  const path=Array.from({length:count+1},(_,i)=>vec(...fn(i/count)))
  const side=[],normal=[]
  let seed=vec(0,0,1)
  for(let i=0;i<=count;i++){
   const tangent=path[min(count,i+1)].clone().sub(path[max(i-1,0)]).normalize()
   if(abs(tangent.dot(seed))>.972)seed=vec(0,1,0)
   const n=tangent.clone().cross(seed).normalize()
   seed=n.clone().cross(tangent).normalize()
   normal.push(n);side.push(seed)
  }
  grid(layer,count,segments,(u,v,i)=>{
   const w=typeof rad==='function'?rad(u):rad
   const pos=path[i].clone().addScaledVector(normal[i],w*cos(tau*v)).addScaledVector(side[i],w*sin(tau*v))
   return [pos.toArray(),typeof tint==='function'?tint(u):tint,bind?.(u)]
  },false,2)
 }
 const oval=(layer,p,axes,col,k=26,binding)=>{
  grid(layer,k,max(7,Math.floor(k*.42)),(u,v)=>{
   const a=tau*u,b=.001+(PI-.002)*v
   const w=vec(...p).addScaledVector(axes[0],cos(a)*sin(b)).addScaledVector(axes[1],sin(a)*sin(b)).addScaledVector(axes[2],cos(b))
   return [w.toArray(),typeof col==='function'?col(u,v):col,binding]
  },true,1)
 }
 const ell=(layer,p,rx,ry,rz,col,k=22)=>oval(layer,p,[vec(rx,0,0),vec(0,ry,0),vec(0,0,rz)],col,k)
 const wingWeight=(x,y)=>{
  const [a,b]=disc[y<0?-1:1],v=abs(y)
  return v>90?[a,b,smooth(90,158,v)]:[near(x),a,smooth(23,90,v)]
 }
 const skinBind=(x,y)=>{
  if(ray&&x<340&&abs(y)>23)return wingWeight(x,y)
  if(!ray&&x<ex*.94&&y<0)return [0,jaw,smooth(.94*ex,.23*ex,x)*smooth(0,.7,y/bottom(x))]
 }
 // Continuous transverse rings, joined at their dorsal seam.
 const sections=slender?214:171
 const station=Array.from({length:sections+1},(_,i)=>end*(.63*i/sections+.185*(1-cos(PI*i/sections))))
 const heights=station.map(x=>[top(x),bottom(x)])
 const asymmetric=ray||flat
 grid(0,sections,ray?52:flat?40:80,(u,v,i)=>{
  if(asymmetric)v*=.5
  const x=station[i],[up,low]=heights[i]
  const y=mix(low,up,.5+.5*cos(tau*v)),s=v<.5?1:-1
  const p=point(x,y,s)
  if(v===0||v===.5||v===1)p[2]=0
  return [p,0xffffff,skinBind(x,y)]
 },true,asymmetric?0:2)
 if(asymmetric){
  // The blind flank is cream. A distinct skin patch, with its own
  // material, shares the exact seam and joint weights of the eye side.
  grid(2,sections,ray?52:40,(u,v,i)=>{
   const x=station[i],[up,low]=heights[i]
   const y=mix(low,up,.5-.5*cos(PI*v))
   const p=point(x,y,-1)
   if(v===0||v===1)p[2]=0
   return [p,blend(ray?0xa9714c:0xb6ae87,0xf7eddb,.51+.47*sin(PI*v)),skinBind(x,y)]
  },true)
 }
 for(const x of [0,end]){
  grid(0,48,2,(u,v)=>{
   const y=center(x)+.499*(top(x)-bottom(x))*cos(tau*u)
   const z=beam(x,y,1)*(u<.5?1:-1)
   return [[x+(x?1:-1)*v, mix(y,center(x),v*.995),z*(1-v*.995)],0xffffff,skinBind(x,y)]
  },x===0,1)
 }
 // Tangent-frame eyes carry independent orbital rim, iris, wet cornea
 // and catchlights. Left-eyed flatfish have both orbits on the same side.
 function eye(x,y,s,rad){
  const eps=max(.54,rad*.1)
  const slopeX=(beam(x+eps,y,s)-beam(x-eps,y,s))/(2*eps)
  const slopeY=(beam(x,y+eps,s)-beam(x,y-eps,s))/(2*eps)
  const n=vec(-slopeX,-slopeY,s).normalize()
  const e=vec(1,0,s*slopeX).normalize(),v=n.clone().cross(e).normalize()
  const pivot=vec(...point(x,y,s,rad*(ray||flat||id===44?.31:.14)))
  const at=(a,b,d)=>pivot.clone().addScaledVector(e,a*rad).addScaledVector(v,b*rad).addScaledVector(n,d*rad).toArray()
  const basis=(a,b,d)=>[e.clone().multiplyScalar(a*rad),v.clone().multiplyScalar(b*rad),n.clone().multiplyScalar(d*rad)]
  const warm=[7,8,11,21,44,67,70].includes(id)
  const edge=warm?0x70411c:0x465763,iris=warm?0xf4c16a:0xb9cccf
  oval(1,at(0,0,-.32),basis(1.32,1.26,.68),0xf5eade,36)
  oval(3,at(0,0,-.05),basis(1.13,1.06,.47),0x192227,36)
  tube(2,t=>at(cos(t*tau)*1.06,sin(t*tau),.055),t=>rad*(.105+.037*sin(t*tau)),t=>blend(edge,iris,.48-.36*sin(t*tau)*s),48,8)
  oval(6,at(0,0,.14),basis(.97,.93,.43),(u,w)=>blend(edge,iris,.54+.29*cos(u*31*tau)+.13*cos(w*6*PI)),86)
  const a=ray?.74:id===67?.76:.66,b=ray?.35:flat?.56:.68
  oval(7,at(-.038,.007,.44),basis(a,b,.27),(u,w)=>blend(0x020910,0x28414f,.05+.13*cos(w*PI)+.06*sin(u*tau)),40)
  oval(8,at(-.255,.24*s,.685),basis(.112,.065,.026),0xfff9de,14)
  oval(8,at(-.09,.29*s,.679),basis(.036,.034,.021),0xfefdf6,10)
 }
 if(ray){
  for(const s of [1,-1]){
   eye(ex,ey*s,1,r)
   const p=point(108,31*s,1,1)
   ell(3,p,11,6,3,0x311c17)
   tube(2,t=>point(108+10*cos(t*tau),31*s+6*sin(t*tau),1,1.2),1.34,0xbc7342,22)
   for(let a=0;a<5;a++){
    tube(3,t=>point(103+a*11+3.2*sin(PI*t),s*(25+14*t),-1,.46),.73,0x652e1b,14)
   }
   tube(3,t=>point(45+t*8,s*(9+9*t),-1,.47),1.45,0x4e2f21)
  }
  tube(3,t=>point(62+6*sin(t*PI),40*t-20,-1,.68),1.16,0x5a2a1c)
  for(let i=0;i<20;i++){
   const x=133+15.1*i,z=beam(x,0,1)
   tube(9,t=>[x+6*t,0,z-1+5.5*t],t=>1.5*(1-t)+.12,0xb8774d,6,5)
  }
  tube(9,t=>[402+110*t,center(402+110*t),8+19*t],t=>3.05*(1-t)+.12,0x654436,25)
  tube(4,t=>[474+241*t,center(474+241*t),5-3*t+sin(PI*t)],t=>.43+1.23*sin(PI*t),0x502c20,31)
 }else{
  if(flat){eye(ex,ey,1,r);eye(124,-5,1,r*.95)}
  for(const side of [1,-1]){
   if(!flat)eye(ex,ey,side,r)
   if(shark){
    for(let i=0;i<5;i++){
     const step=id===10?10.3:6.55
     const gap=t=>{
      const x=g+(i-2)*step+step*.5*sin(PI*t),y=orient(x,.21+(.47-.037*i)*t)
      return point(x,y,side,.19)
     }
     tube(3,gap,t=>.21+1.56*sin(PI*t),0x30241f,22)
     tube(2,t=>{const p=gap(t);p[0]-=1.9;return p},t=>.2+.69*sin(PI*t),0xb9afa3,21)
    }
    if(id===42){
     ell(3,point(ex+24,ey+3,side,.25),5,3,1.4,0x4b3023)
     tube(2,t=>[18+11*t+3*sin(t*PI),-16-27*t,side*(15+6*t)],t=>1.95*(1-t)+.26,0xcea987)
    }
   }else if(id===68||id===69||id===53){
    const slot=t=>point(g-4*t+4*sin(PI*t),orient(g,.45+.18*t),side,.43)
    tube(3,slot,t=>.51+2.65*sin(t*PI),0x382521,24)
    tube(2,t=>{const p=slot(t);p[0]+=3;return p},t=>1.42*sin(t*PI)+.09,mid,24)
   }else{
    const width=slender?g*.14:min(.34*g,1.99*r+24)
    const short=id===16||id===48||id===59
    const plate=(a,b)=>{
     const f=(short?.276:.144)+b*(short?.48:.695)
     const y=orient(g,f)
     const x=g+width*(.09-.53*(2*b-1)**2)-width*(1-a)
     const lift=smooth(0,.64,a)*smooth(0,.19,b)*smooth(1,.82,b)
     return point(x,y,side,scale*(-1.72+lift*(5.71+1.78*cos(7.42*a+b*3.4))))
    }
    const lock=a=>[near(g),flaps[side],smooth(0,.94,a)]
    const blind=flat&&side<0
    grid(blind?2:1,24,34,(u,v)=>[plate(u,v),blend(blind?0xc8b48c:0x778080,blind?0xf5e9cf:0xffffff,.8+.18*sin(PI*v)-.24*smooth(.928,1,u)),lock(u)],side<0)
    grid(3,4,30,(u,v)=>{
     const p=plate(1,v);p[2]-=side*u*11*scale;p[0]+=u*2
     return [p,blend(0x521e1d,0x201c22,1-u),lock(1-u)]
    },side>0)
    for(const a of [.76,.98]){
     tube(a>.9||blind?2:3,t=>plate(a,t),t=>scale*(.06+(a>.9?1.22:.67)*sin(PI*t)),blind?0xc5b38b:a>.9?blend(mid,belly,.35):back,33,6,()=>lock(a))
    }
    const f=t=>point(mix(.57*g,.8*g,t),orient(g,.24+.14*(1-t)-.073*sin(t*PI)),side,scale*.38)
    tube(2,f,t=>scale*(.1+1.51*sin(PI*t)),blend(mid,belly,.42),21)
   }
   const jawLength=shark?ex*1.27:id===48?54:id===16?ex*.27:id===68||id===69||id===53?ex*.39:ex*.94
   const nose=shark?ex*.37:.38
   const mouth=(t,offset=0)=>{
    const x=mix(nose,jawLength,t)
    const f=shark?.09+.105*t:.5-.21*t-.078*sin(t*PI)+(id===67?.074:0)
    const y=orient(x,f)
    const p=point(x,y,side,scale*(.45+offset*.02))
    p[1]+=offset*scale*smooth(0,.25,t)
    return p
   }
   const jBind=t=>[0,jaw,smooth(.88,.03,t)*.74]
   tube(3,t=>mouth(t),t=>scale*(1.34+1.31*sin(PI*t)),0x2b1a1c,36,7,jBind)
   tube(2,t=>mouth(t,-3.07),t=>scale*(.49+2.69*sqrt(sin(PI*t))),blend(mid,belly,.62),32,7,jBind)
   tube(2,t=>mouth(t,2.83),t=>scale*(.29+1.63*sqrt(sin(PI*t))),mid,28,6,jBind)
   if(id===9||id===62||flat)for(let k=0;k<8;k++){
    const f=(k+.8)/11
    const start=mouth(f,1.2)
    tube(2,t=>[start[0]+scale*2.5*t,start[1]-scale*(k<2?8:5)*t,start[2]+side*scale*t],
     t=>.1+scale*1.24*(1-t),0xeadfc8,4,5,()=>jBind(f))
   }
   for(let k=0;k<2;k++){
    const x=ex*(.48+.128*k),y=orient(x,.63+.06*k)
    ell(3,point(x,y,side,.16),scale*(3.02-k),scale*1.49,scale*1.38,0x302321,14)
   }
   if(id===7||id===11||id===21){
    for(let i=0;i<7;i++){
     const x=ex+r*(.73+.51*i),y=orient(x,.92-.081*i)
     const p=point(x,y,side,-1)
     tube(9,t=>[x+38*t,y+(i<3?18:-12)*t,p[2]+side*23*t],t=>.18+7.5*(1-t),t=>blend(back,tipTint,t),9,7)
    }
   }
   if(id===7||id===21||id===48){
    const p=point(ex,ey+r*.92,side,-1)
    const size=id===21?86:id===7?33:27
    tube(4,t=>[ex+13*t-7*sin(t*tau),p[1]+size*t,p[2]+side*20*t],t=>.29+6.43*(1-t),t=>blend(back,tipTint,t),22,8)
   }
  }
 }
 // Fan coordinates start on the anatomical attachment line. The rays
 // and the web use exactly the same mapping, including their skin weights.
 const web=(count,base,rim,opt={})=>{
  const {dark=rootTint,pale=tipTint,bend=0,rib=.85,fold=1,side=1,pattern='',attach,webbing=1}=opt
  const steps=count>45?5:10
  const shape=(u,v,raw=false)=>{
   const a=base(u),b=rim(u),radial=cos(count*tau*u)
   const s=raw?v:v*(webbing-(opt.scallop||.024)*(.5-.5*radial))
   const p=a.map((x,i)=>mix(x,b[i],s))
   p[0]-=bend*sin(PI*s)
   p[2]+=fold*side*sin(PI*s)*(.43+.8*radial+2*sin(PI*u))
   return p
  }
  const pigment=(u,v)=>{
   let t=.15+.58*v+.084*cos(11*u+v*4)-.17*pow(abs(cos(count*PI*u)),7)
   let c=blend(dark,pale,t)
   if(pattern==='band'&&cos(22*v-2.4*sin(u*3.2))>.35)c=blend(c,0x482820,.69)
   if(pattern==='red'&&cos(22*v+7*u)>.63)c=blend(c,0x9d3a25,.78)
   if(pattern==='green'){
    c=blend(0x173d48,0x008f91,.84*v+.21*sin(tau*u))
    if(cos(35*v+u*3)*cos(41*u)>.45)c=blend(c,0x49cae8,.98)
    if((u-.45)**2+(v-.58)**2<.023)c=blend(c,0x142333,.84)
    if(v>.91)c=0x42b3ce
   }
   if(pattern==='dots'&&sin(51*v+2*cos(u*7))*cos(u*41)>.41)c=0x4f3024
   if(pattern==='fringe'&&v>.82)c=0x1d2024
   if(pattern==='black'&&v>.89)c=0x182630
   if(pattern==='idolfins'){
    c=blend(0xeee8c5,0xffcb1a,smooth(.22,.77,u))
    if(u<.1||abs(u-.44)<.12)c=0x1b2022
   }
   if(pattern==='tailmask')c=v>.88?0xf2eae1:0x101b22
   if(pattern==='flounder')c=blend(dark,pale,.51+.29*cos(35*u+.42*sin(31*v))+.17*sin(16*v))
   if(pattern==='spotted')c=blend(dark,pale,.57+.34*cos(25*v+cos(u*7))+sin(34*u)*.1)
   return c
  }
  grid(4,count*4,steps,(u,v)=>[shape(u,v),pigment(u,v),attach?.(u,v*webbing)])
  for(let k=0;k<=count;k++){
   const u=k/count
   if(opt.skip&&k%opt.skip&&k!==count)continue
   tube(5,t=>shape(u,t,true),t=>rib*(k===0?1.54:1)*(.14+1.01*(1-t**1.28)),t=>{
    if(pattern==='band'||pattern==='red')return blend(dark,pale,.51+.45*sin(21*t+2*u))
    if(pattern==='green')return blend(0x77462b,0xffbf57,.79*t+.07)
    return blend(dark,pale,.18+.44*t+.11*cos(16*u))
   },count>34?7:10,count>34?4:5,t=>attach?.(u,t))
  }
 }
 const dorsal=(sign,start,stop,count,keys,opt={})=>{
  const body=sign>0?top:bottom
  const base=u=>{
   const x=mix(start,stop,u)
   return [x,body(x)-sign*min(2.55,.12*(top(x)-bottom(x))),0]
  }
  const rim=u=>[profile(keys,u,1),sign*profile(keys,u,2),0]
  web(count,base,rim,opt)
 }
 const sail=(sign,start,stop,tipX,height,n,opt={})=>{
  const body=sign>0?top:bottom
  const low=sign*body(stop)
  const relief=height-low
  dorsal(sign,start,stop,n,[[0,tipX,height],[.26,mix(tipX,stop,.22)-relief*.09,height-.27*relief],
    [.59,mix(tipX,stop,.52)-relief*.13,low+.33*relief],[1,stop+5,low-1]],opt)
 }
 const ribbon=(layer,control,rad,col)=>{
  const path=t=>[profile(control,t,1),profile(control,t,2),profile(control,t,3)]
  tube(layer,path,t=>rad*(.09+.91*(1-t)**.69),col,41,7)
 }
 if(id===7||id===21){
  const lion=id===21
  const count=lion?13:12
  const rim=u=>[222+377*u+46*sin(PI*u),top(217+388*u)+(lion?174:85)*(.31+.69*sin(.24+u*PI))*(1-.28*u),5*sin(PI*u)]
  web(count,u=>[207+395*u,top(207+395*u)-3,0],rim,{webbing:lion?.61:.85,scallop:lion?.14:.25,rib:lion?3.13:2.41,bend:6,pattern:lion?'band':'red',fold:2.7})
  dorsal(1,596,756,13,[[0,607,132],[.24,655,lion?192:161],[.68,752,lion?158:125],[1,770,55]],{pattern:lion?'dots':'red',rib:1.4})
  dorsal(-1,571,750,9,[[0,606,161],[.21,646,lion?193:163],[.78,731,125],[1,767,64]],{pattern:lion?'dots':'red',rib:1.33})
 }
 if(flat){
  for(const side of [1,-1]){
   const start=side>0?74:172,body=side>0?top:bottom
   const base=u=>[mix(start,831,u),body(mix(start,831,u))-side*2,0]
   const rim=u=>{
    const x=mix(start-4,868,u)
    const y=body(min(x,825))+side*(8+49*pow(sin(PI*u),.56))
    return [x,y,3*sin(8*PI*u)]
   }
   web(side>0?76:59,base,rim,{rib:.95,fold:1.6,pattern:'flounder',scallop:.087})
  }
 }
 if(slender){
  for(const s of id===23?[1,-1]:[1]){
   const start=id===9?76:s>0?146:396,body=s>0?top:bottom
   web(id===9?121:s>0?92:67,u=>{
    const x=mix(start,999,u)
    return [x,body(x)-s*.77,0]
   },u=>{
    const x=mix(start+(id===9?6:3),1000,u)
    const height=(id===9?28:14)*(1-u**2.7)*smooth(-.02,.067,u)
    return [x,body(x)+s*height,.41*sin(u*PI)]
   },{pattern:id===23?'fringe':'',rib:.47,scallop:.046,fold:.45})
  }
 }
 if(id===10){
  dorsal(1,284,466,12,[[0,421,205],[.19,423,156],[.59,431,116],[1,486,77]],{rib:.48,fold:1.4,bend:8,skip:3})
  sail(1,633,708,695,76,8,{rib:.45,pattern:'black',skip:2})
  sail(-1,676,725,724,64,7,{rib:.43,pattern:'black',skip:2})
 }
 if(id===11){
  dorsal(1,253,448,9,[[0,271,153],[.14,318,216],[.45,382,173],[1,461,92]],{rib:1.88,webbing:.89,scallop:.13,pattern:'red'})
  dorsal(1,464,764,17,[[0,487,125],[.24,544,128],[.78,729,97],[1,804,48]],{rib:1.04,scallop:.14})
  dorsal(-1,447,759,16,[[0,475,99],[.23,532,106],[.8,726,79],[1,784,46]],{rib:.85})
  for(const s of [1,-1])for(let i=0;i<19;i++){
   const x=284+i*24,y=orient(x,.93)
   const p=point(x,y,s,-1)
   tube(9,t=>[x+13*t,y+4*t,p[2]+s*t*5],t=>.1+2.78*(1-t),0xffb374,5,5)
  }
 }
 if(id===16||id===59){
  const silk=id===59
  for(const s of [1,-1]){
   const start=s>0?316:silk?409:322
   const height=silk?266:s>0?317:311
   dorsal(s,start,770,silk?24:33,[[0,silk?392:500,height],[.14,479,silk?220:242],
    [.32,526,silk?164:198],[.63,633,silk?99:138],[1,797,37]],{rib:silk?.78:.97,fold:1.38,bend:6})
   if(silk){
    for(let j=0;j<(s>0?5:3);j++){
     const rise=s*(1-j*.112)
     const x=start+j*13
     ribbon(5,[[0,x,(s===1?top:bottom)(x)-s*2,1],[.19,390+j*20,rise*286,4],[.54,601,rise*336,-7],[.81,774,rise*285,8],[1,958-j*61,rise*263,4]],2.2,0x344958)
    }
   }
  }
 }
 if(id===42){
  dorsal(1,411,523,13,[[0,491,119],[.29,504,111],[.64,521,66],[1,544,43]],{rib:.52,pattern:'band',skip:3})
  dorsal(1,572,669,12,[[0,651,104],[.25,655,94],[.74,673,47],[1,688,37]],{rib:.55,pattern:'band',skip:3})
  dorsal(-1,632,804,11,[[0,669,41],[.41,744,47],[.79,780,36],[1,812,22]],{rib:.56,skip:2})
  for(const s of [1,-1]){
   const f=s>0?top:bottom
   web(21,u=>[707+286*u,f(707+286*u)-s,0],u=>{
    const x=711+289*u
    return [x,f(x)+s*(s>0?17*pow(sin(PI*u),.73):38*pow(sin(PI*u),.72)+14*bell(u-.32,.15)-17*bell(u-.84,.055)),0]
   },{rib:.56,pattern:'band',skip:4})
  }
 }
 if(id===44){
  dorsal(1,232,416,6,[[0,267,143],[.22,327,192],[.66,407,151],[1,444,91]],{rib:1.66,pattern:'spotted',scallop:.13})
  dorsal(1,447,753,13,[[0,473,148],[.29,568,156],[.77,733,108],[1,815,57]],{rib:1.16,pattern:'spotted'})
  dorsal(-1,460,741,12,[[0,490,115],[.51,657,116],[1,790,69]],{rib:.95,pattern:'spotted'})
 }
 if(id===48){
  dorsal(1,284,790,26,[[0,370,326],[.11,422,398],[.28,543,294],[.72,735,200],[1,836,63]],{rib:1.27,pattern:'idolfins'})
  dorsal(-1,367,778,21,[[0,469,339],[.24,573,314],[.62,718,233],[1,829,64]],{rib:1.28,pattern:'idolfins'})
  const curl=t=>[profile([[0,309],[.14,385],[.34,529],[.65,726],[1,991]],t,1),profile([[0,186],[.14,344],[.34,433],[.65,414],[1,308]],t,1),6*sin(t*7)]
  grid(4,58,6,(u,v)=>{
   const p=curl(u);p[1]-=v*mix(57,1,u)
   return [p,blend(0xd8cfaf,0xfffefa,.43+.47*v)]
  },true)
  tube(5,curl,t=>3.1*(1-t)+.17,0xf5edda,41)
 }
 if(id===53||id===69){
  const trigger=id===53
  const start=trigger?341:298
  sail(1,start,start+53,start+16,trigger?236:269,3,{rib:3.1,webbing:.73,dark:back,pale:tipTint})
  for(const s of [1,-1])dorsal(s,trigger?515:470,769,trigger?20:28,
   [[0,trigger?606:514,trigger?183:207],[.37,686,trigger?178:171],[.78,767,108],[1,819,47]],{rib:.88,bend:4,fold:1.4})
  if(!trigger)tube(9,t=>[394+46*t,-174-34*t,0],t=>.14+5.22*(1-t),back,16,7)
 }
 if(id===62){
  dorsal(1,222,609,14,[[0,247,122],[.28,367,127],[.65,525,111],[1,614,84]],{rib:1.1,scallop:.21})
  for(const s of [1,-1]){
   sail(s,629,771,707,s>0?116:106,16,{rib:.72})
   for(let j=0;j<2;j++)sail(s,777+j*35,807+j*35,816+j*35,55-j*11,4,{rib:.45})
  }
  for(let i=0;i<31;i++){
   const x=291+13*i
   tube(9,t=>[x+8*t,bottom(x)+.7-4.15*t,0],t=>.11+1.65*(1-t),0x695f4d,4,4)
  }
 }
 if(id===67){
  dorsal(1,209,544,9,[[0,257,287],[.39,431,309],[.8,542,289],[1,588,236]],{rib:2.62,webbing:.83,scallop:.13})
  for(let i=0;i<10;i++){
   const x=214+i*35,y=top(x)-5,L=101+94*sin(i*.31+.27)
   ribbon(5,[[0,x,y,0],[.35,x+24,y+L*.49,5],[.79,x+93,y+L*.92,-1],[1,x+154,y+L,4]],2.96,t=>blend(back,tipTint,t))
  }
  dorsal(1,551,753,22,[[0,599,269],[.43,715,243],[.7,766,190],[1,826,89]],{rib:1.01,pattern:'spotted'})
  dorsal(-1,427,752,20,[[0,458,297],[.32,622,259],[.79,759,189],[1,822,93]],{rib:1.1})
  for(let i=0;i<4;i++){
   const x=351+i*23
   tube(5,t=>[x+36*t,bottom(x)+5-96*t,1],t=>.23+3.63*(1-t),rootTint,12)
  }
 }
 if(id===68){
  dorsal(1,560,684,15,[[0,662,151],[.37,684,149],[.71,718,119],[1,715,62]],{rib:.92,bend:6})
  dorsal(-1,585,693,14,[[0,661,134],[.45,697,131],[.78,719,99],[1,713,70]],{rib:.96,bend:5})
 }
 if(!ray){
  // Long pectoral rays on lionfish, the bright inside of the gurnard's
  // fan, and a free set of three digitiform rays underneath each wing.
  for(const s of [1,-1]){
   const x0=g+12,db=id===48?.1:id===21?.22:.16,axis=id===11?.38:id===7?.39:.46
   const start=u=>{
    const x=x0+scale*18*u
    return point(x,orient(x,axis+db*(.5-u)),s,-1.8*scale)
   }
   const width=profile(stations,x0,3)
   const length={7:219,8:141,9:67,10:147,11:315,16:173,21:339,23:59,42:85,44:165,48:132,53:122,59:191,62:113,67:104,68:108,69:118}[id]
   const extent={7:147,8:58,9:23,10:113,11:226,16:92,21:248,23:29,42:65,44:99,48:97,53:71,59:103,62:57,67:67,68:84,69:71}[id]
   const reach=winged?169:shark?103:slender?19:flat?21:45
   const outer=u=>{
    const a=-.22+1.53*u
    const y=orient(x0,axis)+extent*(winged?.28-1.29*u:shark?.01-1.15*u:.19-1.08*u)
    const x=x0+length*(shark?.89+.11*u-.24*sin(PI*u):winged?.92*cos(a)+.16*sin(PI*u):cos(a))
    const z=s*(width+reach*(.72+.35*sin(PI*u)))
    return [x,y,z]
   }
   const attach=(u,v)=>[near(x0),wings[s],smooth(0,.65,v)]
   const pattern=id===11?'green':id===21?'band':id===7?'red':id===44?'spotted':shark?'black':''
   const count=winged?15:shark?11:slender?9:16
   const op={side:s,attach,pattern,bend:winged?-13:shark?4:1.4,fold:winged?4.1:1.91,rib:id===21?2.52:winged?1.63:slender?.47:.75,skip:shark?3:1,
    webbing:id===21?.72:.99,scallop:id===21?.16:shark?.005:.033}
   web(count,start,outer,op)
   if(id===11){
    for(let j=0;j<3;j++){
     const p=start(1)
     tube(5,t=>[p[0]+j*22*t+63*sin(PI*t),p[1]-t*(151+21*j),p[2]+s*66*t],
      t=>.45+2.66*(1-t),t=>blend(0xab4428,0xffb661,t),26,7,t=>attach(1,t))
    }
   }
   if([7,8,10,11,21,42,44,48,59,62,67].includes(id)){
    const x=shark?id===10?515:317:flat?127:winged?288:id===67?208:g-22
    const dy=id===44?34:winged?100:id===48?98:shark?32:53
    const dx=shark?93:winged?132:95
    web(id===44?6:7,u=>{
     const a=x+33*u
     return [a,bottom(a)+4,s*(id===44?4:12)]
    },u=>[x+dx+26*sin(PI*u),bottom(x)-dy*(1-u*.8),s*(id===44?9:42-16*u)],
    {rib:winged?1.54:.94,pattern:winged?'band':'',side:s,bend:-3})
   }
  }
 }
 if(!slender&&!ray&&id!==42){
  const heights={7:[104,118],8:[87,87],11:[67,75],16:[158,199],21:[123,111],44:[87,85],48:[139,135],53:[97,97],59:[169,157],62:[103,96],67:[95,94],68:[98,101],69:[89,86]}[id]
  const hollow={11:22,16:118,59:108,62:85,68:16}[id]||0
  const trim={7:33,8:24,21:38,44:62,48:34,53:9,67:12,69:27}[id]||0
  const count=21
  const base=u=>{
   const x=end-19
   return [x,orient(x,.94-.88*u),0]
  }
  const margin=u=>{
   const a=2*u-1
   const y=-a*heights[a<0?0:1]
   const x=999-trim*a*a-hollow*(1-abs(a)**1.48)
   return [x,y,0]
  }
  const dark=id===48?0x10121a:rootTint,pale=id===48?0x202326:tipTint
  const pattern=id===48?'tailmask':id===44?'spotted':id===8?'flounder':id===21?'dots':id===7?'red':''
  if(!shark)web(count,base,margin,{dark,pale,pattern,bend:5,fold:1.39,rib:.84})
  if(id===10){
   // A deep fork and distinct subterminal notch, with the vertebral axis
   // extending into the upper lobe, give the grey reef shark its caudal profile.
   const fork=[[-112,893,895],[-91,849,888],[-58,815,867],[-25,792,849],
    [0,762,853],[25,786,868],[57,810,897],[99,861,936],[122,898,951],
    [133,918,946],[144,935,975],[163,966,989],[179,998,1000]]
   for(const side of [1,-1]){
    grid(4,17,65,(u,v)=>{
     const y=mix(-112,179,v)
     const l=profile(fork,y,1),rr=profile(fork,y,2)
     const z=side*min(1,(rr-l)/39)*(.12+8.4*pow(sin(PI*pow(u,.66)),.68))
     const edge=smooth(.63+.027*sin(.17*y),.79,u)
     return [[mix(l,rr,u),y,z],blend(0x728699,0x111e29,edge)]
    },side<0)
   }
  }
 }
 const materialNames=['Skin','Gill cover','Cartilage','Folds','Fin webbing','Fin rays','Iris','Cornea','Reflection','Scutes']
 for(let layer=0;layer<batches.length;layer++){
  const data=batches[layer]
  if(!data.indices.length)continue
  const geometry=new T.BufferGeometry()
  const attribute=(name,values,size)=>geometry.setAttribute(name,new T.Float32BufferAttribute(values,size))
  attribute('position',data.pos,3);attribute('color',data.rgb,3);attribute('uv',data.uv,2)
  attribute('skinWeight',data.weights,4)
  geometry.setAttribute('skinIndex',new T.Uint16BufferAttribute(data.bones,4))
  geometry.setIndex(data.indices)
  geometry.computeVertexNormals()
  const normals=geometry.attributes.normal
  const N=vec(),M=vec()
  for(const [a,b] of data.seams){
   N.fromBufferAttribute(normals,a).add(M.fromBufferAttribute(normals,b)).normalize()
   normals.setXYZ(a,N.x,N.y,N.z);normals.setXYZ(b,N.x,N.y,N.z)
  }
  for(let j=0;j<normals.count;j++)if(N.fromBufferAttribute(normals,j).lengthSq()<.01)normals.setXYZ(j,0,0,1)
  geometry.computeBoundingBox();geometry.computeBoundingSphere()
  const silver=[9,16,59].includes(id)
  const m=new T.MeshStandardMaterial({
   name:materialNames[layer],map:layer<2?pigment:null,side:T.DoubleSide,vertexColors:true,
   metalness:layer<2?(silver?.46:smoothSkin?.16:.22):layer===3?.04:layer===6?.31:.17,
   roughness:layer<2?(silver?.254:shark?.41:.32):layer===7?.1:layer===6?.23:layer===3?.59:.4
  })
  shade(m,layer)
  const mesh=new T.SkinnedMesh(geometry,m)
  mesh.name=materialNames[layer];mesh.frustumCulled=false
  mesh.bind(rig);root.add(mesh)
 }
 const clip=new T.AnimationClip('Swim_'+id,4,tracks)
 const river=new T.AnimationMixer(root)
 river.clipAction(clip).play()
 root.userData={species:name,fishId:id}
 return {root,clip,river,rig,bones}
}
