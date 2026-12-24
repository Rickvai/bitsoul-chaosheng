import * as T from 'three'
// Offshore plates. Anatomy is modelled from side profiles, not sampled from the
// legacy atlas. x is distance from the rostrum, y up, z out of the flank.
// Values below are proportional art controls in thousandths of overall length,
// not specimen measurements. ID is always the saved catch ID.
// head: rostrum length, eye x/y/radius, opercular edge, gape length, snout y
// hull: back/belly/beam radii, shoulder x, fullness at nape and tail, wrist radius
// tail: fork x, heights of lobes, leading edge bow
// wing: span, lift, spread, pelvic origin. Palette: crown/shoulder/side/fins.
// Fins: root interval, tip x, rise above root, ray count, trailing profile.
const fleet={
0:['鲐鱼',[0,91,14,21,223,95,0],[91,83,62,357,.86,.63,13],[918,101,96,13],[117,-2,25,326],'122a3a 257c86 c4d6dc 758d7e',
 [[295,434,343,72,11,'spine'],[600,678,650,41,12]],[[610,684,674,29,10]],[5,5],8],
1:['大魣',[0,161,8,15.7,275,170,-3],[62,53,43,380,.72,.78,14],[921,99,94,8],[107,-12,19,410],'182e32 436d6a cad3c9 6b8285',
 [[408,476,446,58,5,'spine'],[683,770,740,58,10]],[[686,764,749,45,10]],null,6],
2:['鲯鳅',[0,85,9,20,193,90,-16],[136,88,54,287,1,.59,14],[900,144,149,21],[148,8,34,229],'062d58 0ba78c fdda44 f2bb2a',
 [[105,839,172,50,55,'ridge']],[[485,812,546,40,27,'ridge']],null,6],
4:['黄鳍金枪鱼',[0,94,12,17,223,104,1],[115,102,83,396,.84,.61,12],[932,157,152,25],[240,14,53,299],'0a1638 174b7b b5cfd4 eeba27',
 [[292,529,340,76,14,'spine'],[545,635,758,167,14,'scythe']],[[585,650,760,128,14,'scythe']],[9,8],6],
6:['平鳍旗鱼',[193,287,11,14,357,109,1],[68,56,40,469,.91,.61,10],[936,122,119,15],[136,-25,27,369],'081a4b 145191 92c7e5 294577',
 [[329,748,467,169,45,'sail'],[763,799,810,21,6]],[[614,695,683,44,13],[756,795,810,23,6]],null,5],
12:['沙丁鱼',[0,98,13,25,224,85,8],[86,88,41,415,.85,.73,17],[917,101,99,3],[118,-41,22,487],'142c52 2b759d c3dde5 7796a6',
 [[404,572,456,66,16,'tri']],[[686,824,753,23,16,'low']],null,10],
13:['竹荚鱼',[0,105,15,26,239,108,3],[103,103,53,337,.87,.57,13],[898,114,110,14],[230,18,28,284],'213633 398782 c9d9c4 bdac64',
 [[289,447,334,65,8,'spine'],[457,818,515,47,29,'long']],[[479,812,549,32,25,'long']],null,8],
14:['秋刀鱼',[55,137,4,14,206,70,0],[43,42,28,371,.92,.82,9],[943,66,68,4],[96,-20,18,504],'071f37 196587 c2daed 587a92',
 [[641,743,681,32,12,'low']],[[649,747,700,27,12,'low']],[6,6],9],
15:['飞鱼',[0,86,18,30,215,74,9],[91,77,71,323,.90,.60,13],[897,73,133,6],[447,104,222,512],'102850 276585 c3d9e7 66859e',
 [[659,779,714,43,13,'tri']],[[694,776,764,34,10]],null,9],
25:['鰤鱼',[0,112,18,21,237,116,2],[119,107,66,382,.84,.68,18],[907,128,125,11],[161,-12,30,300],'10273d 206b78 d6d9c5 e6c140',
 [[272,436,329,43,6,'spine'],[443,818,508,58,32,'long']],[[531,808,592,42,22,'long']],null,6],
29:['刺鲅',[0,150,9,16,257,155,0],[63,59,43,397,.74,.73,10],[943,99,95,17],[104,-14,24,352],'071837 10589a afcee0 527997',
 [[307,619,351,55,25,'spine'],[648,703,719,40,13]],[[660,718,728,30,12]],[8,9],7],
30:['太平洋蓝鳍金枪鱼',[0,112,19,17,245,128,1],[136,123,104,384,.86,.55,13],[926,174,169,24],[162,-15,31,316],'051532 103e72 a0bacb a89958',
 [[299,532,358,62,14,'spine'],[543,616,638,105,13,'scythe']],[[591,650,682,73,14]],[9,8],5],
31:['纺锤鰤',[0,109,15,24,235,110,0],[105,92,61,354,.84,.69,17],[908,118,114,13],[155,-9,32,274],'182939 235d73 e3d2a1 edba46',
 [[285,435,335,40,7,'spine'],[447,809,516,50,30,'long']],[[511,804,579,39,19,'long']],null,7],
33:['浪人鲹',[0,119,29,20,243,134,-21],[178,126,88,331,.94,.51,18],[874,151,148,19],[287,38,51,316],'1b242b 4f656a 9ea7a4 788384',
 [[293,432,355,60,8,'spine'],[440,780,530,104,24,'long']],[[480,780,575,69,20,'long']],null,5],
37:['鳀鱼',[0,96,9,21.6,241,165,-3],[72,75,46,372,.91,.71,13],[909,91,91,1],[128,-30,24,395],'153344 3a7b83 cce8f1 abb5a4',
 [[431,566,478,59,15,'tri']],[[633,790,683,28,19,'low']],null,10],
38:['鱵鱼',[172,250,6.9,16.6,315,53,-1],[54,50,34,448,.84,.76,12],[943,48,71,2],[99,-11,23,525],'143242 36837c cee0de 839394',
 [[681,816,743,39,13,'tri']],[[697,813,755,34,13]],null,8],
39:['鲻鱼',[0,84,16,23,203,52,-7],[99,97,71,329,.95,.79,28],[925,98,93,2],[151,4,29,355],'1c333d 547674 bcc8c4 707d78',
 [[379,474,409,68,4,'spine'],[652,748,700,62,8,'tri']],[[620,738,678,42,10,'tri']],null,7],
40:['金鲳鱼',[0,101,18,23,225,67,-10],[176,159,66,359,.93,.47,17],[847,172,166,20],[123,-11,23,278],'143c59 57889b ebd89b f7b334',
 [[398,758,529,134,21,'long']],[[410,753,555,123,19,'long']],null,6],
41:['蓝点马鲛',[0,119,14,19,231,131,1],[83,76,51,386,.81,.68,13],[934,110,106,18],[126,1,20,294],'0f2b47 247280 d0dadd 7a9199',
 [[262,539,315,54,18,'spine'],[572,642,659,52,15]],[[598,669,687,41,15]],[8,7],7],
54:['蓝圆鲹',[0,105,14.8,23,237,91,0],[91,84,63,337,.87,.64,14],[902,101,99,13],[132,-3,25,273],'13284a 1b638d c0dae5 728fa7',
 [[284,413,335,57,8,'spine'],[421,770,493,43,28,'long']],[[467,770,544,36,25,'long']],[1,1],8],
55:['长鳍金枪鱼',[0,96,17,20,228,113,1],[110,101,81,389,.84,.65,12],[938,144,142,22],[344,32,69,312],'0d1932 1b3e67 bcd3db ceaf4a',
 [[295,531,343,66,13,'spine'],[542,618,628,64,14]],[[566,634,661,49,13]],[8,7],6],
56:['蓝枪鱼',[183,283,14,16,362,118,0],[84,66,56,464,.88,.65,12],[940,142,138,23],[145,-37,44,382],'071b40 1b5088 a4c7df 38659e',
 [[349,715,416,92,41,'marlin'],[746,791,811,26,6]],[[604,682,686,64,13],[746,788,811,27,6]],null,5],
57:['军曹鱼',[0,95,12,17,222,102,-8],[82,73,74,338,.96,.69,20],[931,101,94,17],[186,-13,54,298],'282a29 676044 b5aa8a 615d54',
 [[407,835,474,55,31,'long']],[[490,825,544,41,25,'long']],null,6],
58:['大眼金枪鱼',[0,107,22,24,242,122,1],[124,118,95,374,.87,.61,13],[934,146,140,23],[266,19,58,323],'0b1b40 1b487a bcc9d6 ddb340',
 [[307,529,353,76,13,'spine'],[537,626,664,93,14]],[[562,642,687,68,14]],[9,8],6],
60:['剑鱼',[292,380,14,20,454,105,4],[86,72,66,522,.91,.65,13],[941,146,142,20],[153,-69,63,null],'111d2c 37506c b8c6d2 46596d',
 [[433,550,520,137,33,'blade'],[790,835,832,26,6]],[[638,714,702,68,14],[784,829,838,23,6]],null,5],
61:['高体鰤',[0,121,26,21,253,122,-6],[140,118,74,367,.9,.61,19],[892,137,133,14],[161,-18,34,311],'1c2c3a 436674 d0c5a5 b9a461',
 [[289,421,337,48,7,'spine'],[439,813,505,79,31,'long']],[[511,802,574,58,21,'long']],null,6],
64:['扁舵鲣',[0,95,17,19,231,98,0],[101,91,74,358,.84,.65,11],[929,122,119,19],[136,-9,34,294],'0b1d43 285779 c7d2da 537b84',
 [[288,443,338,71,11,'spine'],[574,649,666,49,12]],[[581,655,675,39,12]],[8,7],7]
}

const {PI,sin,cos,abs,max,min,sqrt,exp,pow,atan2}=Math, tau=2*PI
const clamp=x=>min(1,max(0,x)),mix=(a,b,x)=>a+(b-a)*x
const smooth=(a,b,x)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)}
const bump=(x,w)=>exp(-x*x/(w*w))
const vec=(...p)=>new T.Vector3(...p)
function spline(rows,x,k){
 let i=0
 while(i<rows.length-2&&x>rows[i+1][0])i++
 const a=rows[i],b=rows[i+1],l=rows[max(0,i-1)],r=rows[min(rows.length-1,i+2)]
 const w=b[0]-a[0],u=clamp((x-a[0])/w)
 return mix(a[k],b[k],u*u*(3-2*u))+w*u*(1-u)*((1-u)*(b[k]-l[k])/(b[0]-l[0])-u*(r[k]-a[k])/(r[0]-a[0]))
}

// Draw bands, individual marks and partial scales in normalised epidermal
// coordinates. Analytic brush limits avoid PRNG, speckle and runtime DOM reads.
function skinMap(id,palette,gill,eyex,eyey,h,stem,canal){
 const [crown,mid,flank]=palette
 const W=1536,H=320,half=(H-1)*.5,raw=new Uint8ClampedArray(W*H*4)
 const rgb=c=>[c>>16,c>>8&255,c&255]
 const col=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k))
 const stops=[[-1,0xc5bca7],[-.76,id===2?0xf7e7a6:0xf5ead4],[-.38,id===2?0xf8c62a:0xdedfd7],[-.084,flank],[.09,id===2?0xc2d44b:flank],[.29,mid],[.70,crown],[1,0x060f21]]
 // Separate transverse and longitudinal waves. A few thousand trigonometric
 // evaluations suffice for the entire texture, even on the first catch.
 const harmonics=[.012,.028,.077,.008].map(f=>{
  const a=new Float32Array(W),b=new Float32Array(W)
  for(let i=0;i<W;i++){a[i]=sin(i*f);b[i]=cos(i*f)}
  return [a,b]
 })
 const [[s1,c1],[s2,c2],[s3,c3],[s4,c4]]=harmonics
 for(let j=0,s=0;j<H;j++){
  const f=j/half-1
  if(f>stops[s+1][0])s++
  const a=stops[s],b=stops[s+1],c=col(rgb(a[1]),rgb(b[1]),smooth(a[0],b[0],f))
  const a1=cos(f*8),b1=sin(f*8),a2=cos(f*24),b2=sin(f*24)
  const a3=cos(f*9),b3=sin(f*9),a4=cos(f*38),b4=sin(f*38)
  for(let i=0,t=j*W*4;i<W;i++,t+=4){
   const v=(s1[i]*a1+c1[i]*b1)+.55*(c2[i]*a2-s2[i]*b2)+.3*(s3[i]*a3+c3[i]*b3)
   const glint=7*v+3*(s4[i]*a4-c4[i]*b4)
   raw[t]=c[0]+glint;raw[t+1]=c[1]+glint*.78;raw[t+2]=c[2]+glint*.47;raw[t+3]=255
  }
 }
 const dab=(offset,c,k)=>{
  raw[offset]=mix(raw[offset],c[0],k);raw[offset+1]=mix(raw[offset+1],c[1],k);raw[offset+2]=mix(raw[offset+2],c[2],k)
 }
 function stroke(x0,x1,center,width,color,opacity,fade=22){
  const tint=rgb(color)
  for(let i=max(0,Math.floor(x0*W/1000));i<min(W,x1*W/1000);i++){
   const x=i*1000/W,y=(1+center(x))*half,w=max(.5,half*(typeof width==='function'?width(x):width))
   const k=opacity*smooth(0,fade,min(x-x0,x1-x))
   for(let j=max(0,Math.floor(y-w-1));j<=min(H-1,y+w+1);j++)dab((j*W+i)*4,tint,k*smooth(w+.75,w*.5,abs(j-y)))
  }
 }
 function spot(x,q,a,r,color,alpha){
  const tint=rgb(color),cx=x*W/1000,cy=(1+q)*half,rx=a*W/1000,ry=r*half
  for(let i=max(0,Math.floor(cx-rx));i<=min(W-1,cx+rx);i++)
  for(let j=max(0,Math.floor(cy-ry));j<=min(H-1,cy+ry);j++){
   dab((j*W+i)*4,tint,alpha*smooth(1,.45,((i-cx)/rx)**2+((j-cy)/ry)**2))
  }
 }
 function bars(x0,x1,n,bot,top,lean,w,c,a,wave=.0){
  const tint=rgb(c)
  for(let b=0;b<n;b++){
   const x=x0+(x1-x0)*(b+.115*sin(2.08*b))/(n-1),f0=bot+.093*cos(2*b)
   for(let j=0;j<H;j++){
    const q=j/half-1
    if(q<f0||q>top)continue
    const d=(q-f0)/(top-f0),cx=(x+lean*d+wave*sin(11*d+b*.6)+wave*.3*sin(23*d+b))*W/1000
    const width=w*W/1000*(.92+.153*cos(b*1.21))*(.27+.73*sqrt(sin(PI*d)))
    for(let i=max(0,Math.floor(cx-width));i<min(W,cx+width);i++)dab((j*W+i)*4,tint,a*smooth(width,width*.43,abs(i-cx))*smooth(0,.18,d)*smooth(1.,.89,d))
   }
  }
 }
 const navy=0x0b1d32,ice=0xd1f9ff
 // The cheek catches a warmer reflection than the trunk.
 spot(gill-58,-.25,82,.56,0xeee3c9,.48)
 spot(eyex-34,.49,60,.36,0x152339,.32)
 const scales=[12,13,15,25,31,33,37,39,40,54,61].includes(id)
 const pitch=id===39?18:scales?10:5
 if(id!==60)for(let j=-7;j<=7;j++){
  const end=scales?stem-16:gill+90+96*bump(j-3,2.2)
  for(let x=gill+j%2*.5*pitch;x<end;x+=pitch){
   const y=j*(scales?.104:.082)+.08*cos(x*.007)+.021*sin(x*.013+j)
   const f=(id===39?.23:scales?.112:.109)*smooth(0,44,min(x-gill,end-x))
   const sr=pitch*.043
   for(let m=-6;m<=6;m++){
    const z=m/6,xx=x+pitch*.20*(1-z*z),yy=y+z*.052
    spot(xx,yy,.72,.014,navy,f)
    if(m<1)spot(xx+1.08,yy,.68,.012,ice,f*1.23)
   }
  }
 }
 if(id===0)bars(234,819,26,.25,1.05,29,7,0x06182a,.92,6)
 if(id===1){
  bars(300,758,12,.16,1.,-16,13,0x182b2d,.64,4)
  for(let i=0;i<8;i++)spot(312+i*74+14*cos(i),-.20+.15*cos(i*2.2),11+5*cos(i),.134+.038*sin(i),0x101d21,.91)
 }
 if(id===2){
  stroke(111,873,x=>-.32+.11*sin(x*.009),.36,0xffc723,.64)
  for(let k=0;k<4;k++)for(let i=0;i<24;i++){
   const x=170+27*i+11*sin(i*1.7+k*3),q=.57-.296*k+.12*cos(i*1.5+3*k)
   spot(x,q,3.3+sin(i+k),.034,0x124884,.91)
  }
 }
 if(id===4||id===30||id===58){
  if(id===30){
   bars(310,748,14,-.79,-.074,9,6.4,0xe1f7ff,.22,1.4)
   stroke(232,847,x=>.18+.08*bump(x-395,166),.049,0x378da9,.26)
  }
  const a=id===4?.68:.38
  for(let i=0;i<13;i++)for(let k=0;k<5;k++){
   const x=321+33*i+k*2
   spot(x,-.155-.115*k,2.05,.046,0xf9fffc,a*(1-.3*cos(i)))
  }
  if(id===4)stroke(156,905,x=>.06+.077*sin(x*.011),.055,0xffd442,.91)
  if(id===58)stroke(221,848,x=>.055+.08*cos((x-300)*.009),.047,0xb8a761,.59)
 }
 if(id===6||id===56){
  bars(gill+28,828,14,-.43,.93,-12,4.1,0x63d6fb,.75,.8)
  if(id===6)for(let i=0;i<13;i++)for(let j=0;j<8;j++)spot(380+i*35-j*.94,.57-j*.126,1.9,.024,0x03336e,.88)
 }
 if(id===12)for(let k=0;k<11;k++)spot(252+45*k,.16+.054*sin(.57*k),9-k*.39,.103,navy,.94)
 if(id===13||id===54){
  stroke(100,905,x=>.12+.11*sin(x*.0068),.071,id===13?0xb7aa44:0x8eb8cf,.83)
  spot(gill-12,.44,15,.15,0x101924,.99)
 }
 if(id===14||id===38||id===37||id===15){
  stroke(gill-27,921,x=>.025+.051*sin(x*.009),id===37?.27:.158,0xd6f7ff,.86)
  stroke(gill-23,849,x=>.175+.056*sin(x*.009),.031,0x225372,.72)
  if(id===14)spot(gill+16,.13,8,.094,navy,.85)
 }
 if(id===25||id===31||id===61){
  const c=id===25?0xe9c03a:id===31?0xd9ae36:0xb79459
  stroke(45,918,x=>.08+.17*bump(x-116,116)+.015*sin(x*.013),id===25?.113:.074,c,id===61?.49:.84)
  if(id!==25)bars(eyex-3,eyex,2,-.14,1.04,66,id===61?20:11,navy,id===61?.71:.38)
  if(id===31)bars(278,788,7,-.4,.89,9,24,navy,.15)
 }
 if(id===29)bars(269,827,27,-.29,1.,15,6.5,0x053764,.9,.95)
 if(id===33)for(let i=0;i<23;i++)spot(250+i*21,-.03+.45*sin(1.88*i),2,.019,0x1b303b,.53)
 if(id===39)for(let k=0;k<7;k++)stroke(213,916,x=>.606-.182*k+.06*cos(x*.006),.023,0x1c2b38,.53)
 if(id===40){
  spot(103,-.04,90,.58,0xefb943,.50)
  stroke(108,801,x=>-.48-.15*sin(x*.004),.19,0xffc547,.46)
 }
 if(id===41)for(let i=0;i<14;i++)for(let k=0;k<3;k++)spot(206+i*44+13*k,.56-.275*k+.059*sin(i+k),5.8,.081,0x0e365b,.96)
 if(id===57){
  stroke(0,925,x=>.084+.052*cos(x*.018),.26,0x201e1a,.96)
  stroke(16,878,x=>.39+.04*sin(x*.021),.082,0xe4e0c1,.86)
  stroke(46,863,x=>-.182+.045*cos(x*.015),.062,0xd7d3ac,.72)
 }
 if(id===64)bars(327,766,18,.19,1.06,51,8.4,0x05172d,.98,4.2)
 if(![12,37,39].includes(id)){
  stroke(gill-4,stem+4,canal,.016,navy,.57)
  stroke(gill-4,stem+4,x=>canal(x)+.024,.012,ice,.62)
 }
 const tex=new T.DataTexture(new Uint8Array(raw.buffer),W,H,T.RGBAFormat,T.UnsignedByteType)
 tex.colorSpace=T.SRGBColorSpace;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter
 tex.generateMipmaps=true;tex.anisotropy=4;tex.needsUpdate=true;tex.name='Skin_'+id
 return tex
}

export function makeFish(id,shade=()=>{}){
 if(!fleet[id])throw RangeError('Unrecognised offshore fish '+id)
 const [name,head,hull,tail,wingSpec,color,dorsals,anals,lets,cycles]=fleet[id]
 const [nose,ex,ey,r,op,jawLen,snout]=head
 const [height,depth,beamMax,peak,shoulder,power,wrist]=hull
 const [fork,high,low,bow]=tail
 const [span,lift,spread,hip]=wingSpec
 const palette=color.split(' ').map(x=>parseInt(x,16)),[navy,teal,silver,accent]=palette
 const stem=fork-40
 const tuna=[4,30,55,58,64].includes(id), bill=[6,56,60].includes(id), keel=tuna||bill||id===29||id===41
 const jack=[13,33,54].includes(id),flat=[2,33,40].includes(id), pin=[14,38].includes(id)
 const cheek=op-nose,neutral=snout,gaze=ex-nose
 const jawEnd=nose+jawLen,gillDepth=.105*cheek
 const chin=id===1?14:id===37?-5:id===57?8:3
 const slope=id===2?.99:id===33?.727:id===40?.689:id===39?.74:id===57?.69:id===15?.64:id===1?.42:id===30?.56:.47
 const blunt=max(slope,(ey+1.23*r+4-snout*.3)/height)
 const tip=pin?.09:flat?.15:.107
 // Separate the crown, belly and beam. The raised forehead of the dorado
 // and the flat skull of a cobia need very different transverse sections.
 const stations=[
 [nose,snout+height*tip,snout-depth*tip,0],
 [nose+.029*gaze,snout+height*(tip+.053),snout-depth*(tip+.047),.115*beamMax],
 [nose+.22*gaze,snout+height*(tip+.3*blunt),snout-depth*(.135+blunt*.16),(.10+.28*blunt)*beamMax],
 [nose+.60*gaze,snout*.62+height*blunt*.73,snout*.66-depth*(.195+.32*blunt),(.17+.47*blunt)*beamMax],
 [ex,snout*.3+height*blunt,-depth*(.25+.44*blunt),(.37+.397*blunt)*beamMax],
 [op,height*shoulder,-depth*(.14+.77*shoulder),beamMax*(id===57?1.01:.86)],
 [peak,height,-depth,beamMax],
 [mix(peak,stem,.33),height*(.75+.2*power),-depth*(.7+.24*power),beamMax*(.65+.34*power)],
 [mix(peak,stem,.61),height*power,-depth*(power-.017),beamMax*(power-.07)],
 [mix(peak,stem,.82),wrist+(height*power-wrist)*.38,-wrist-(depth*power-wrist)*.35,wrist*.59+(beamMax*power-wrist*.59)*.39],
 [stem,wrist,-wrist,wrist*(keel?.84:.62)],
 [stem+16,wrist*1.045,-wrist*.96,wrist*.54],
 [fork-3,.05,-.05,0]]
 if(id===2){
  stations[2][1]=height*.429;stations[3][1]=height*.809
  stations[4][1]=height*.945;stations[5][1]=height*1.009
 }
 if(id===40||id===33){
  stations[2][1]+=9;stations[3][1]+=6
  stations[5][1]=height*.94
 }
 if(id===57||id===39)for(const i of [2,3,4])stations[i][3]*=1.21
 const roof=x=>spline(stations,x,1),floor=x=>spline(stations,x,2),width=x=>spline(stations,x,3)
 const mid=x=>(roof(x)+floor(x))*.5,half=x=>(roof(x)-floor(x))*.5
 const rel=(x,y)=>max(-1,min(1,(y-mid(x))/max(.01,half(x))))
 const Y=(x,q)=>mid(x)+q*half(x)
 const canal=x=>jack?.44-.45*smooth(op+130,568,x):id===41?.54-.89*smooth(475,635,x):id===2?.49-.48*smooth(248,361,x):.04+.36*bump(x-op-65,207)
 const ear=q=>op+gillDepth*(.21+.27*q-1.25*q*q+.05*cos(8*q))
 function beam(x,y){
  const q=rel(x,y),w=max(0,width(x))
  const e=(id===39||id===57)&&x<peak?.416+.096*smooth(op,peak,x):.512
  let z=w*pow(max(0,1-q*q),e)
  if(x<op+40){
   z*=1-.115*bump(x-ex,r*1.22)*bump(y-ey,r)
   z*=1-.067*bump(x-ear(q)-2,5.2)*bump(q,.74)
   z+=.04*w*bump(x-ex-r*1.99,r*1.51)*bump(q+.21,.32)
  }
  if(keel&&x>612)z+=.102*beamMax*smooth(stem-117,stem-9,x)*smooth(fork-7,stem,x)*bump(y,wrist*.24)
  return z*smooth(0,.004,1-abs(q))*smooth(0,.06,x-nose)
 }
 const root=new T.Group();root.name='Offshore_'+id;root.userData.fishName=name
 const skin=skinMap(id,palette,op,ex,ey,height,stem,canal)
 const bones=[],joints=[]
 function bone(name,xyz,parent){
  const b=new T.Bone();b.name=name;b.position.set(...xyz)
  if(parent!=null){b.position.sub(joints[parent]);bones[parent].add(b)}else root.add(b)
  joints.push(vec(...xyz));bones.push(b);return bones.length-1
 }

 const ribs=[nose,op+12,peak,mix(peak,stem,.27),mix(peak,stem,.52),mix(peak,stem,.735),stem-44,stem,stem+26]
 ribs.forEach((x,i)=>bone('Spine_'+i,[x,0,0],i===0?null:i-1))
 const jaw=bone('Mandible',[jawEnd,Y(jawEnd,-.41),0],0)
 const sails=dorsals.map(([x],i)=>bone('Dorsal_'+i,[x,roof(x),0],max(0,ribs.findLastIndex(v=>v<=x))))
 const flap={},wing={},vent={},wx=op+17,wy=Y(wx,id===15?.33:id===37?-.42:id===12?-.42:.024)
 for(const s of [1,-1]){
  const t=s===1?'R':'L'
  flap[s]=bone('Operculum_'+t,[mix(ex,op,.51),ey,s*width(ex)],0)
  wing[s]=bone('Pectoral_'+t,[wx,wy,s*beam(wx,wy)],1)
  if(hip)vent[s]=bone('Pelvic_'+t,[hip,floor(hip),s*width(hip)*.19],max(0,ribs.findLastIndex(v=>v<=hip)))
 }

 root.updateMatrixWorld(true)
 const rig=new T.Skeleton(bones)
 const batches=new Map()
 const colors=new Map()
 const readColor=h=>{
  if(h?.isColor)return h
  if(!colors.has(h))colors.set(h,new T.Color(h))
  return colors.get(h)
 }
 function mat(id,name,metalness,roughness,texture=false){
  const m=new T.MeshStandardMaterial({name,metalness,roughness,vertexColors:true,side:T.DoubleSide,map:texture?skin:null})
  shade(m,id)
  batches.set(m,{texture,p:[],uv:[],col:[],w:[],b:[],idx:[]});return m
 }
 const mantle=mat(0,'Silver and indigo',.46,.285,true)
 const gill=mat(1,'Gill plate',.5,.295,true)
 const lip=mat(2,'Cartilage',.26,.31)
 const black=mat(3,'Creases',.07,.54)
 const membranes=mat(4,'Fin webbing',.23,.41)
 const ray=mat(5,'Fin rays',.29,.33)
 const globe=mat(6,'Iris',.24,.21)
 const pupil=mat(7,'Cornea',.2,.105)
 const pearl=mat(8,'Catchlight',.21,.22)
 const special=mat(9,'Lateral keels',.53,.23)
 const vertex=(batch,point,col,binding)=>{
  const x=point[0],y=point[1],z=point[2]
  batch.p.push(nose?x:max(0,x+max(0,chin)*smooth(.8*ex,0,x)),y,z)
  batch.uv.push(x/1000,batch.texture?.5+.5*rel(x,y):.5+y/600)
  const c=readColor(col);batch.col.push(c.r,c.g,c.b)
  if(binding!=null){
   const [a,b,t,d=0,f=0]=Array.isArray(binding)?binding:[binding,0,0]
   batch.b.push(a,b,d,0);batch.w.push((1-t)*(1-f),t*(1-f),f,0)
  }else{
   let j=0
   while(j<ribs.length-2&&x>ribs[j+1])j++
   const u=clamp((x-ribs[j])/(ribs[j+1]-ribs[j]))
   batch.b.push(j,j+1,0,0);batch.w.push(1-u,u,0,0)
  }
 }
 function mesh(m,n,v,fn,reverse=false){
  const b=batches.get(m),first=b.p.length/3
  for(let j=0;j<=v;j++)for(let i=0;i<=n;i++){
   const [point,col='#ffffff',joint]=fn(i/n,j/v)
   vertex(b,point,col,joint)
   if(!i||!j)continue
   const q=first+j*(n+1)+i,l=q-1,a=l-n-1,c=q-n-1
   if(reverse)b.idx.push(a,l,q,a,q,c);else b.idx.push(a,c,q,a,q,l)
  }
 }
 const tube=(m,n,r,point,rad,col,joint)=>{
  const path=[],normal=[],binormal=[]
  for(let i=0;i<=n;i++)path.push(vec(...point(i/n)))
  let guide=vec(0,0,1)
  for(let i=0;i<=n;i++){
   const tangent=path[min(n,i+1)].clone().sub(path[max(0,i-1)]).normalize()
   if(abs(tangent.dot(guide))>.965)guide=vec(0,1,0)
   const bin=vec().crossVectors(tangent,guide).normalize()
   guide=vec().crossVectors(bin,tangent).normalize()
   normal.push(guide.clone());binormal.push(bin)
  }
  mesh(m,n,r,(u,v)=>{
   const index=Math.round(u*n),a=tau*v
   const radius=typeof rad==='number'?rad:rad(u)
   const s=radius*cos(a),t=radius*sin(a),A=path[index],B=normal[index],C=binormal[index]
   const p=[A.x+B.x*s+C.x*t,A.y+B.y*s+C.y*t,A.z+B.z*s+C.z*t]
   return [p,typeof col==='function'?col(u,v):col,typeof joint==='function'?joint(u):joint]
  },true)
 }
 const point=(x,y,side,h=0)=>[x,y,(beam(x,y)+h)*side]
 const tone=(a,b,u)=>readColor(a).clone().lerp(readColor(b),clamp(u))
 function oval(m,center,axes,col,binding,n=28,v=14){
  mesh(m,n,v,(u,f)=>{
   const a=tau*u,t=PI*f
   const p=vec(...center).addScaledVector(axes[0],cos(a)*sin(t)).addScaledVector(axes[1],sin(a)*sin(t)).addScaledVector(axes[2],cos(t))
   return [p.toArray(),typeof col==='function'?col(u,f):col,binding]
  },true)
 }
 function ell(m,center,r,col,joint,n,v){
  oval(m,center,[vec(r[0],0,0),vec(0,r[1],0),vec(0,0,r[2])],col,joint,n,v)
 }

 // Two body shells meet along the jaw. The tooth line and oral floor share
 // the hinge of the lower lip, while the head remains rigid behind the eye.
 const jawTone=id===38?'#b23c23':'#b1a99c'
 const gape=(id===1?.091:pin?.029:.047)*depth
 const jawMix=x=>[0,jaw,smooth(jawEnd,jawEnd-jawLen*.39,x)]
 const endQ=id===37?-.31:id===39?-.28:-.53
 function section(x,f,isLow){
  const u=clamp((x-nose)/jawLen)
  const q=endQ*pow(u,1.21)*smooth(jawEnd+24,jawEnd,x)
  const angle=Math.acos(q),theta=isLow?mix(angle,PI,f):angle*f
  const y=Y(x,cos(theta)),z=f===Number(isLow)?0:beam(x,y),t=isLow?1-f:f
  return [x-(isLow?chin*smooth(jawEnd,nose,x)*(.64+.36*t):0),y+(isLow?-1:1)*gape*pow(1-u,1.3)*t*t,z]
 }
 const xgrid=Array.from({length:157},(_,i)=>i<58?nose+cheek*pow(i/58,1.37):mix(op,fork-3,(i-58)/98))
 const rings=19
 for(const s of [1,-1])for(const lower of [false,true])mesh(mantle,xgrid.length-1,rings,(u,v)=>{
  const x=xgrid[Math.round(u*(xgrid.length-1))],p=section(x,v,lower)
  p[2]*=s
  const occlude=.51*bump(x-ex,1.2*r)*bump(p[1]-ey,1.13*r)+.34*bump(x-wx-21,56)*bump(p[1]-wy+5,14)
  return [p,occlude>.002?new T.Color(1-occlude,1-.94*occlude,1-.88*occlude):0xffffff,lower&&x<=jawEnd?jawMix(x):undefined]
 },s>0)
 for(const lower of [false,true]){
  mesh(black,29,6,(u,v)=>{
   const x=nose+jawLen*u*u,p=section(x,lower?0:1,lower)
   return [[p[0],p[1]+(lower?-1:1)*gape*.62*sin(PI*v)*smooth(nose,nose+9,x),p[2]*(2*v-1)],tone(0x1b0914,0x693632,.47*sin(PI*v)),lower?jawMix(x):0]
  },!lower)
  const X=u=>nose+jawLen*pow(abs(2*u-1),1.74)
  tube(lip,54,7,u=>{const p=section(X(u),lower?0:1,lower);p[2]*=u<.5?-1:1;return p},
    u=>.29+min(2.5,(lower?.02:.016)*depth)*sqrt(sin(PI*u)),lower?jawTone:0x324252,u=>lower?jawMix(X(u)):0)
 }
 // The round bill, flattened sword, paired saury beaks and extended lower
 // jaw all require different sections, positions and articulation.
 if(nose){
  const extension=(lower,x0,ry,rz)=>{
   mesh(lip,33,22,(u,v)=>{
    const x=mix(x0,nose+29,u),k=.064+.59*u+.35*u**5
    const y=neutral+(lower?-1:1)*(gape+ry*k)+(lower?-1:1)*(1-u)*(bill?7:1.5)
    const c=id===38&&u<.14?0xe95429:lower?0xc4bda9:navy
    return [[x,y+ry*k*cos(tau*v),rz*k*sin(tau*v)],tone(c,0xdbe1d9,.56*max(0,-cos(tau*v))),lower?jawMix(x):0]
   },true)
  }
  if(bill)extension(false,0,id===60?8.6:10.4,id===60?22:10)
  if(id===14)extension(false,11,2.6,4.7)
  if(pin)extension(true,0,3.2,id===38?7.2:4.7)
 }
 if(id===1||id===29)for(const side of [1,-1])for(let i=0;i<(id===1?11:7);i++){
  const x=nose+8+i*7,p=section(x,1,false)
  tube(lip,3,5,t=>[p[0]+t*2.8,p[1]-t*gape*(i%3===0?1.5:.68),side*p[2]*.96],t=>1.4*(1-t)+.08,0xddd3b6,0)
 }
 for(const s of [1,-1]){
  const attach=u=>[0,flap[s],smooth(0,.9,u)]
  const plate=(u,v)=>{
   const q=mix(-.862,.748,v),x=mix(ex+(op-ex)*(.39+.21*q*q),ear(q),u)
   const z=smooth(0,.79,u)*smooth(0,.14,v)*smooth(1,.84,v)*min(7,beamMax*.094)
   return point(x,Y(x,q),s,-.8+z*(1+.18*cos(u*12+3*v)+.4*sin(PI*u)))
  }
  mesh(gill,22,29,(u,v)=>[plate(u,v),tone(0x6e7783,0xffffff,.63+.43*sin(PI*v)-.43*smooth(.88,1,u)),attach(u)],s<0)
  mesh(black,3,28,(u,v)=>{const p=plate(1,v);p[0]+=2*u;p[2]-=11*s*u;return [p,tone(0x1a1421,0x773527,u),attach(1-u)]})
  for(const [f,c] of [[1,0xc8c4ae],[.925,0x354653],[.84,0x9db6b5]])
   tube(lip,26,5,t=>plate(f-.038*sin(PI*t),t),t=>.12+(f===1?1.07:.58)*sin(PI*t),c,attach(f))
  const crease=(x0,x1,func,metal,col,radius)=>tube(metal,30,6,t=>{
   const x=mix(x0,x1,t)
   return point(x,Y(x,func(t)),s,.78)
  },t=>.085+radius*sqrt(sin(PI*t)),col,0)
  crease(nose+.38*jawLen,jawEnd+16,t=>endQ*(.31+.73*sin(1.98*t)),black,0x1e252c,1.48)
  crease(jawEnd-.21*jawLen,mix(ex,op,.61),t=>-.56-.119*sin(PI*t)+.21*t*t,lip,0xb6b5a4,1.19)
  crease(ex+.18*r,mix(ex,op,.51),t=>.03+.196*t*t,lip,0x7293a1,.91)
  crease(nose+.5*gaze,mix(ex,op,.66),t=>.54+.18*sin(PI*t),lip,0x3f596e,.71)
  for(let j=0;j<2;j++){
   const x=ex-min(gaze*.57,1.71*r+j*.39*r)
   ell(black,point(x,Y(x,.28-j*.10),s,.6),[r*.133,r*.062,r*.08],0x132331,0,12,7)
  }
  // Orient each cornea along the true cheek normal, with the catchlight on
  // the surface of the dome. Reflection and iris are distinct materials.
  const dx=(beam(ex+1,ey)-beam(ex-1,ey))*.5,dy=(beam(ex,ey+1)-beam(ex,ey-1))*.5
  const n=vec(-dx,-dy,s).normalize(),across=vec(1,0,dx*s).normalize(),up=n.clone().cross(across).multiplyScalar(s).normalize()
  const eye=vec(...point(ex,ey,s,.104*r))
  const at=(x,y,z)=>eye.clone().addScaledVector(across,x*r).addScaledVector(up,y*r).addScaledVector(n,z*r).toArray()
  const axes=(x,y,z)=>[across.clone().multiplyScalar(x*r),up.clone().multiplyScalar(y*r),n.clone().multiplyScalar(z*r)]
  oval(black,at(0,0,-.11),axes(1.098,1.04,.49),0x131b23,0,28,12)
  tube(lip,42,7,t=>at(1.01*cos(tau*t),.965*sin(tau*t),.075),t=>r*(.116+.025*cos(tau*t)),t=>tone(navy,0xc5c7af,.53-.38*sin(tau*t)),0)
  oval(globe,at(0,0,.104),axes(.93,.889,.31),(u,v)=>tone(0x5b4c37,[2,40,25,31,13].includes(id)?0xe2b459:0xc4bfa6,.36+.21*cos(tau*u*29)-.32*sin(tau*u)),0,65,11)
  const pr=[13,15,58,54].includes(id)?.709:.648
  oval(pupil,at(-.044,.023,.272),axes(pr,pr,.24),(u,v)=>tone(0x05080a,0x213649,.29+.21*sin(tau*u)),0,36,13)
  oval(pearl,at(-.226,.277,.483),axes(.111,.063,.025),0xfaffff,0,12,6)
  oval(pearl,at(-.033,.345,.48),axes(.035,.025,.019),0xeaffff,0,8,5)
  if(id===30){
   // A wide dark keel with a tapered foil section separates two short
   // accessory ridges on each side of the bluefin's caudal peduncle.
   for(const k of [-1,0,1])mesh(special,22,8,(u,v)=>{
    const x=mix(stem-(k?30:85),fork-9,u),q=sin(PI*u),a=tau*v
    const y=k*wrist*(.63-.33*u)+q*(k?1.35:3.2)*sin(a)
    const z=(.5+.5*cos(a))*q*(k?5:14)
    return [point(x,y,s,z-.4),k?0x73869a:0x0a1621]
   },s<0)
  }else if(keel)for(const k of [-1,0,1]){
   tube(special,22,6,t=>point(mix(stem-81,fork-13,t),k*wrist*(.56-.31*t),s,k===0?-.29:.44),
    t=>.082+(k?1:2)*sin(PI*t),k?0x65737a:0x90a9b5)
  }
  if(jack)for(let j=0;j<35;j++){
   const x=mix(538,stem,j/34)
   const a=(1-.52*j/34)*min(9,half(x)*.38)
   tube(special,5,4,t=>point(x+3.2*sin(PI*t),Y(x,canal(x))+a*(2*t-1),s,.6*sin(PI*t)),
    t=>.18+1.02*sin(PI*t),t=>tone(0x4e615d,0xdce3d9,t))
  }
 }

 // Membrane coordinates interpolate from each fin root to the outer
 // free margin. The radial ridges and rays are individual 3D strokes.
 function fin({count,base,rim,axis,crest=1,proj=0,rib=.73,dark='#172f43',pale='#939b93',binding,fold=1,thin=false,paint=null}){
  const end=u=>[spline(rim,u,1),spline(rim,u,2),spline(rim,u,3)]
  const place=(u,v)=>{
   const a=base(u),b=end(u)
   const p=a.map((x,i)=>mix(x,b[i],v))
   const w=sin(PI*v),k=cos(tau*count*u)
   p[0]-=w*crest
   p[1]-=v*v*(1-k)*.39*Math.sign(p[1])
   p[2]+=w*proj+(1.6+.48*k)*sin(PI*u)*w*fold
   return p
  }
  const bind=(u,v)=>binding?binding(u,v):undefined
  mesh(membranes,count*4,thin?3:id===6&&count>30?27:9,(u,v)=>{
   const alpha=pow(abs(cos(PI*count*u)),9)
   const tint=.16+.6*v+.07*sin(u*18+v)-.26*alpha-.11*cos(v*14+u*4)*v
   const p=place(u,v);return [p,paint?paint(u,v,tint,p):tone(dark,pale,tint),bind(u,v)]
  })
  for(let i=0;i<=count;i++){
   if(thin&&i>0&&i<count)continue
   const u=i/count
   tube(ray,thin?4:9,thin?4:5,v=>place(u,v),v=>(i===0?1.75:1)*rib*mix(1.15,.17,v),v=>tone(dark,pale,.15+.24*v+.15*sin(u*8)),v=>bind(u,v))
  }
 }

 const center=(x,sign)=>[x,(sign>0?roof:floor)(x)-sign*1.8,0]
 function linked(x,joint,q){
  let j=0
  while(j<ribs.length-2&&x>ribs[j+1])j++
  return [j,j+1,clamp((x-ribs[j])/(ribs[j+1]-ribs[j])),joint,q]
 }
 function median([start,end,tip,rise,count,kind],s,k){
  const edge=s>0?roof:floor
  const first=edge(start)+s*rise
  const rim=[[0,tip,first,0]]
  for(let j=1;j<=22;j++){
   const u=j/22
   let x=mix(tip,end,u),y
   if(kind==='sail'){
    x=mix(tip,end+4,u)-46*sin(PI*u)
    y=edge(x)+s*rise*(1-.16*u+.034*sin(12*u))*smooth(1,.73,u)
   }else if(['long','marlin','ridge','spine','low'].includes(kind)){
    const a=kind==='ridge'?.73:kind==='spine'?.07:kind==='low'?.48:kind==='marlin'?.125:.31
    const fan=(1-a)*exp(-u*(kind==='ridge'?2.53:kind==='spine'?4.45:10))*(1-u)+a*(1-.39*u)*smooth(1,.918,u)
    y=edge(x)+s*rise*fan
   }else{
    const scythe=kind==='scythe'||kind==='blade'
    x-=sin(PI*u)*(kind==='tri'?2:scythe?max(21,(tip-end)*.20):15)
    y=mix(first,edge(end)-s,u)-s*rise*(scythe?.065:.103)*sin(PI*u)
   }
   rim.push([u,x,y,0])
  }
  const yellow=(tuna&&id!==30&&id!==64||id===40)&&kind!=='spine'
  const dark=yellow?0x715422:id===2&&s>0?0x032052:navy
  const pale=yellow?0xffd936:id===2&&s>0?0x175b98:kind==='spine'?0x86979d:accent
  const paint=(u,v,t,p)=>{
   if(id===30&&kind!=='spine'){
    const web=s>0?tone(0x552626,0xb67c4d,t):tone(0x6c5625,0xe2ba49,t)
    return web.lerp(readColor(navy),smooth(.84,1,v))
   }
   if(kind==='sail'){
    const a=cos(tau*(u*15+.4*sin(v*14)+.17*sin(u*47))),b=cos(tau*(v*5.4+.15*sin(u*16)))
    if(a+b>1.014&&v>.12&&v<.95)return tone(0x010611,0x061832,v)
    return tone(0x071332,0x206ec5,.19+.47*v+.13*cos(u*34)-.32*smooth(.93,1,v))
   }
   return tone(dark,pale,t+(yellow?.31:.026))
  }
  fin({count,base:u=>center(mix(start,end,u),s),rim,crest:kind==='scythe'?11:kind==='sail'?-4:3.9,
    proj:kind==='sail'?4.7:1.53*s,rib:rise>70?1.00:.71,fold:s,dark,pale,paint,
    binding:s>0?(u,v)=>linked(mix(start,end,u),sails[k],smooth(0,.85,v)*(1-smooth(0,kind==='sail'?.34:.45,u))):undefined})
 }
 dorsals.forEach((fin,k)=>median(fin,1,k));anals.forEach((fin,k)=>median(fin,-1,k))
 if(id===57||id===40)for(let i=0;i<(id===57?8:6);i++){
  const x=(id===57?259:281)+i*18,y=roof(x)-4
  tube(ray,8,6,u=>[x+12*u,y+u*(22-1.6*i),.9*sin(PI*u)],u=>.1+2.3*(1-u),u=>tone(navy,silver,u*.73))
 }
 if([13,33,40,54].includes(id))for(let i=0;i<2;i++){
  const x=anals[0][0]-35+i*16
  tube(ray,8,6,t=>[x+t*11,floor(x)+1-t*(i?14:21),0],t=>.13+1.65*(1-t),0x927e53)
 }
 for(const s of [1,-1]){
  const W=beam(wx,wy),long=id===15,curve=long?164:span>200?54:id===57?69:35
  const tipZ=beamMax+spread
  const a=long?35:min(24,depth*.23)
  const end=(u,y,z)=>[wx+span*u,wy+y,s*z]
  const rim=long?[
    [0,...end(1,lift,tipZ)],[.17,...end(.94,lift*.63,tipZ*1.12)],
    [.37,...end(.84,7,tipZ*1.17)],[.65,...end(.61,-56,tipZ*.98)],[.85,...end(.37,-83,tipZ*.66)],
    [1,...end(.053,-32,W+7)]
  ]:[
    [0,...end(1,lift,tipZ)],[.17,...end(.82,lift*.8-curve*.21,tipZ*.99)],
    [.46,...end(.55,lift*.48-curve*.8,mix(W,tipZ,.82))],[.79,...end(.294,lift*.28-curve,mix(W,tipZ,.49))],
    [1,...end(.139,-a*.94,W+5)]
  ]
  const finBase=u=>{
   const x=wx+14*u,y=wy+a*(.56-1.41*u)
   return point(x,y,s,-1.4)
  }
  const finPaint=(u,v,t,p)=>{
   if(id===30)return tone(0x051323,0x405365,t*.8)
   if(long)return tone(0x0f2947,0xbfcbd3,.22+.53*t+.34*smooth(.83,.986,v)-.35*bump(v-.62,.11))
   return tone(navy,id===2||id===40?accent:0x82969f,t*.81+.19*cos(4*v))
  }
  fin({count:long?19:16,base:finBase,rim,rib:long?.96:.59,dark:navy,pale:accent,paint:finPaint,
    crest:long?-12:-1.7,proj:s*(long?28:8),fold:s,binding:(u,v)=>linked(wx+14*u,wing[s],smooth(0,.51,v))})
  if(hip){
   const y=floor(hip),z=s*max(5,width(hip)*.205)
   const len=id===6?281:id===56?157:long?163:pin?35:62
   const plunge=id===6?55:long?67:pin?22:id===56?45:min(65,depth*.48)
   const midZ=long?143:bill?36:32
   fin({count:id===6?3:6,base:u=>[hip+u*26,floor(hip+u*26)+4,z],
    rim:[[0,hip+len,y-plunge,s*midZ],[.31,hip+.81*len,y-plunge*.68,s*midZ*.91],[.72,hip+.52*len,y-.48*plunge,s*midZ*.69],[1,hip+25,floor(hip+25),z]],
    pale:id===2||id===25||id===40?accent:0xa6a897,proj:s*3.4,crest:1.8,rib:.67,binding:(u,v)=>linked(hip+26*u,vent[s],smooth(0,.75,v))})
  }
  if(lets){
   const n=lets[s>0?0:1],list=s>0?dorsals:anals,start=list.at(-1)[1]+10
   for(let i=0;i<n;i++){
    const f=n===1?.15:i/(n-1),x=mix(start,stem-22,f),y=center(x,s)[1]
    const w=n===1?26:min(24,(stem-start)/n*.91)*(1.14-.33*f),h=mix(pin?7:id===30?18:14,pin?4:id===30?10:7,f)
    fin({count:4,base:u=>center(x+w*u,s),rim:[[0,x+1.27*w,y+s*h,0],[.56,x+.9*w,y+s*h*.5,0],[1,x+w,center(x+w,s)[1]+s,0]],
     paint:id===30?(u,v,t)=>tone(0xf3c450,0x192433,smooth(.69,.98,v)):null,
     crest:-.58,thin:true,fold:.13,rib:.46,dark:tuna?0x91662b:navy,pale:tuna?0xffda47:accent})
   }
  }
 }
 // Each caudal lobe is a separate bi-convex foil with upper and lower
 // proportions set independently. The flying fish has a long ventral paddle.
 for(const sign of [1,-1]){
  const end=id===15&&sign>0?953:sign===1?1000:998
  const tall=sign===1?high:low
  const caudal=(u,v,s)=>{
   const web=id===40?28:id===33?14:id===25||id===31||id===61?11:id===15?8:0
   const L=mix(stem-16,end-2,v)-(bow+.43*web)*sin(PI*v)
   const R=mix(fork,end,v)-sin(PI*v)*(.14*(end-fork)+.47*bow)+sin(PI*v)*(id===1?18:.57*web)
   const x=mix(L,R,u)
   const z=(.29+(.45+.25*cos(17*tau*u+3*v))*v+(max(6,.59*wrist)-4.07*v)*pow(sin(PI*clamp(u**.7)),.7))*(1-v**6)
   return [x,v*tall*sign,z*s]
  }
  const gold=[2,25,31,40].includes(id)
  const tailLight=gold?accent:id===1?0xbec3bf:0x768ea4
  const tailDark=gold?0x735327:navy
  for(const s of [1,-1])mesh(membranes,39,24,(u,v)=>{
   const p=caudal(u,v,s)
   const band=id===55?smooth(.865,.984,u):0
   return [p,tone(tone(tailDark,tailLight,(gold?.63:.138)+.38*u+.076*sin(v*13)+.05*cos(118*u)-.165*(1-smooth(.02,.15,u))),0xe3ddc5,band)]
  },sign*s<0)
  for(let j=0;j<=15;j++)for(const s of [1,-1]){
   const u=j/15
   tube(ray,10,4,t=>caudal(t*(.04+.96*u),mix(.04,1-.93*u,t),s),t=>.12+.49*(1-t),t=>tone(tailDark,tailLight,(gold?.57:.13)+.38*t))
  }
 }

 for(const [material,data] of batches){
  if(!data.idx.length){material.dispose();continue}
  const geometry=new T.BufferGeometry()
  const attr=(name,array,n)=>geometry.setAttribute(name,new T.Float32BufferAttribute(array,n))
  attr('position',data.p,3);attr('color',data.col,3);attr('uv',data.uv,2)
  geometry.setAttribute('skinIndex',new T.Uint16BufferAttribute(data.b,4));attr('skinWeight',data.w,4)
  geometry.setIndex(data.idx);geometry.computeVertexNormals();geometry.computeBoundingSphere()
  // Share normals at the four section boundaries. Keep the actual open lips split.
  if(material===mantle){
   const normals=geometry.attributes.normal, k=xgrid.length, block=(rings+1)*k
   function weld(i,j){
    const n=vec().fromBufferAttribute(normals,i).add(vec().fromBufferAttribute(normals,j)).normalize()
    if(n.lengthSq()>.5){normals.setXYZ(i,n.x,n.y,n.z);normals.setXYZ(j,n.x,n.y,n.z)}
   }
   for(let i=0;i<k;i++){
    weld(i,i+2*block)
    weld(i+block+rings*k,i+3*block+rings*k)
    if(xgrid[i]>jawEnd){
     weld(i+rings*k,i+block)
     weld(i+2*block+rings*k,i+3*block)
    }
   }
  }
  // At the tips of the oral cavity and poles of the small eye domes a UV
  // seam duplicates the pole vertex. Avoid a zero normal on those corners.
  if(material===black||material===globe||material===pupil||material===pearl){
   const normal=geometry.attributes.normal.array
   for(let i=0;i<normal.length;i+=3){
    if(normal[i]||normal[i+1]||normal[i+2])continue
    const j=i&&normal[i-3]**2+normal[i-2]**2+normal[i-1]**2>.9?i-3:i+3
    normal[i]=normal[j];normal[i+1]=normal[j+1];normal[i+2]=normal[j+2]
   }
  }
  const item=new T.SkinnedMesh(geometry,material)
  item.name=material.name;item.frustumCulled=false
  item.bind(rig);root.add(item)
 }
 const tracks=[]
 function movement(index,axis,angle){
  const times=[],values=[]
  for(let i=0;i<=96;i++){
   const t=i/24,q=new T.Quaternion().setFromAxisAngle(vec(...axis),angle(t))
   times.push(t);values.push(...q.toArray())
  }
  tracks.push(new T.QuaternionKeyframeTrack(bones[index].name+'.quaternion',times,values))
 }
 // The entire rig returns to its initial pose at four seconds. Slender
 // fish carry the wave further forward, tunas drive mostly the wrist.
 const phase=id*.458
 const thrust=t=>tau*t*cycles*.25+.53*sin(t*PI+phase)
 const flexible=pin||id===1||id===57||id===41
 for(let i=0;i<ribs.length;i++){
  const x=(ribs[i]-nose)/(1000-nose)
  // Thunniform propulsion keeps the shoulder stable and concentrates
  // angular displacement in the last vertebrae and the caudal wrist.
  const gain=(flexible?1.32:bill?.91:id===15?.64:tuna?.50+.84*smooth(.49,.92,x):1)*[.018,.016,.036,.052,.092,.114,.128,.139,.10][i]
  movement(i,[0,1,0],t=>gain*sin(thrust(t)-x*x*(flexible?5.4:4.72))*(.75+.236*cos(t*PI+phase)))
 }
 movement(jaw,[0,0,1],t=>(pin?.008:bill?.018:.027)*(1+sin(PI*2*t+phase)))
 for(const s of [1,-1]){
  movement(flap[s],[0,1,0],t=>-s*(.021+.022*sin(PI*2*t+phase-.88)))
  movement(wing[s],[0,1,0],t=>s*(id===15?.129:.075)*(.54+1.07*sin(PI*t+phase)+.44*cos(thrust(t))))
  if(hip)movement(vent[s],[1,0,0],t=>s*.102*cos(PI*t+.8+phase))
 }
 sails.forEach((key,k)=>movement(key,[0,0,1],t=>-(id===6?.037:k?.029:.051)*(1+.89*cos(PI*t+phase+k*.6))))
 const clip=new T.AnimationClip('Cruise',4,tracks)
 const river=new T.AnimationMixer(root)
 river.clipAction(clip).play()
 return {root,clip,river,rig,bones}
}
