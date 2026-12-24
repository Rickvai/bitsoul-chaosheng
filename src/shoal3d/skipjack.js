import * as T from 'three'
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
// Stations measured on a normalized fork profile. Each section has a
// separate belly, back and beam. The keel flattens just before the fork.
const shape=[
 [0,10,-5,0],[3,13,-7,8.1],[12,20,-13,16],[32,32,-21,26],
 [60,47,-35,39],[93,60,-51,52],[132,72,-65,61],[181,86,-78,73],
 [232,98,-90,82],[295,108,-101,89],[356,115,-108,93],[412,117,-109,94],
 [466,114,-107,91],[531,106,-98,83],[586,94,-88,72],[640,78,-75,62],
 [708,60,-56,47],[771,43,-39,34],[831,25,-22,22],[865,16,-14,15],
 [887,12,-11,12],[913,13,-11,10],[939,3,-3,2],[943,0,0,.1]]
const back=x=>spline(shape,x,1), belly=x=>spline(shape,x,2), width=x=>spline(shape,x,3)
const slit=x=>2.4-38*pow(clamp(x/101),1.38)+2.15*sin(PI*clamp(x/101))
const ear=y=>225-43*pow((y+2)/92,2)+.14*y+3.1*sin(y*.071)
function beam(x,y){
 const h=back(x),low=belly(x),q=(2*y-h-low)/(h-low+.0001)
 let a=width(x)*pow(max(0,1-q*q),.512)
 const crease=x-ear(y)
 a*=1-.062*bump(crease-3,5)*smooth(92,63,abs(y))
 a*=1-.097*bump(x-94,24)*bump(y-19,24)
 a+=3.35*bump(x-153,39)*bump(y+11,25)
 a+=1.48*bump((x-138)*.67-(y+22),5)*bump(x-145,28)
 a+=1.85*bump(x-89,38)*bump(y+23,9)
 a-=1.64*bump(x-140,28)*bump(y-21,9)
 a+=1.25*bump(x-202,19)*bump(y+36,28)
 a+=.72*bump(x-322,78)*bump(y+4,19)
 a+=6.9*smooth(741,853,x)*smooth(927,890,x)*bump(y-1,3.2)
 return a*smooth(0,.004,1-abs(q))*smooth(0,.34,x)
}
const lateral=x=>49+bump(x-322,145)*16-43*smooth(422,760,x)
const lines=[
 [[233,-10,0],[270,-12,1.55],[346,-16,3.7],[497,-9,3.2],[670,-4,2.7],[800,0,1.3],[865,0,0]],
 [[218,-28,0],[270,-36,2.8],[350,-40,4.4],[466,-38,4.3],[594,-28,4.1],[765,-8,2.8],[841,-1,0]],
 [[241,-48,0],[297,-56,3],[398,-63,4.0],[538,-53,4.2],[666,-34,3.6],[761,-17,2.4],[833,-5,0]],
 [[272,-71,0],[345,-81,2.8],[461,-83,3.3],[562,-72,3.5],[659,-49,3.4],[764,-23,1.4],[812,-12,0]],
 [[342,-94,0],[444,-97,1.9],[562,-84,2.6],[650,-60,2],[735,-35,0]]]
function skinMap(){
 const sheet=document.createElement('canvas')
 sheet.width=2560;sheet.height=768
 const c=sheet.getContext('2d'),pix=c.createImageData(sheet.width,sheet.height)
 const pal=[[-1,[198,202,190]],[-.78,[238,232,216]],[-.52,[213,218,219]],[-.32,[177,199,212]],[-.15,[127,170,195]],[.04,[82,138,170]],[.19,[41,103,148]],[.42,[20,64,111]],[.69,[14,38,73]],[1,[8,24,41]]]
 const lineMap=[]
 for(let i=0;i<sheet.width;i++){
  const x=i/sheet.width*1000
  const h=back(x),b=belly(x),ll=lateral(x)
  const p=lines.map((r,j)=>[spline(r,x,1)+.85*sin(.036*x+1.9*j)+.54*sin(.082*x+j)+.19*sin(.37*x+j),spline(r,x,2)*(1+.075*cos(.12*x+j*4)+.046*sin(x*.31))])
  const sn=smooth(300,150,x),ped=smooth(705,890,x)
  for(let j=0;j<sheet.height;j++){
   const y=150-j/sheet.height*300
   let t=(y*2-h-b)/max(1,h-b)
   const stem=y+3.7*sin(x*.012+y*.036)+.72*sin(x*.091+y*.12)
   const silk=.4*sin(.112*x+stem*1.8+2*sin(x*.033+stem*.54))+.38*cos(stem*.71+.36*sin(x*.1))+.22*sin(stem*3.13+x*.023)
   const block=sin(.063*x+.032*y+.72*sin(.03*x-.14*y))*sin(.11*y+.004*x)
   const shine=.44*sin(.047*x+.14*y)+.29*cos(.061*x-.33*y)+.27*sin(.073*x+.155*stem)
   const q=t+.044*block+.033*shine+.027*silk+sn*.24+ped*.19-.12*sin(PI*clamp((x-405)/394))
   let k=0
   while(k<pal.length-2&&pal[k+1][0]<q)k++
   const a=pal[k],d=pal[k+1],ratio=smooth(a[0],d[0],q)
   let red=mix(a[1][0],d[1][0],ratio),green=mix(a[1][1],d[1][1],ratio),blue=mix(a[1][2],d[1][2],ratio)
   const gleam=bump(t+.18,.14)*(.24+.15*shine)*smooth(110,425,x)
   const cheek=bump(x-148,107)*bump(y+11,48)
   const sideGlow=bump(x-470,154)*bump(y+30,13)
   const scute=sin(.29*stem-.031*x+2.4*sin(stem*.15+x*.052))*sin(.324*x+.64*sin(stem*.38))
   const luster=7.8*silk+7.5*block+3.2*shine+5.2*scute
   red+=luster+gleam*119+cheek*52+sideGlow*27
   green+=luster+gleam*136+cheek*36+sideGlow*26
   blue+=luster+gleam*95+cheek*12+sideGlow*14
   const malar=bump((x-148)*.61-y-28,4)*bump(x-125,30)
   const ridgeLight=bump(x-150,52)*bump(y+23,21)
   const cheekLight=bump(x-193,18)*bump(y-12,45)
   const warmth=37*malar+22*ridgeLight+36*cheekLight
   red+=warmth;green+=warmth*.84;blue+=warmth*.72
   const metals=smooth(50,-26,y)*smooth(218,90,x)
   red+=metals*14;green+=metals*5;blue-=metals*12
   let dark=0
   for(const [cy,w] of p){
    if(!w||abs(y-cy)>w+5)continue
    const edge=abs(y-cy+.25*silk+.42*block)
    dark=max(dark,(.81+.081*shine-.076*silk+.046*block-.12*bump(x-556,93))*smooth(w+1.15,w*.27,edge)*min(1,w*.82))
   }
   const ridge=abs(y-ll-.37*sin(.11*x))
   const lt=smooth(186,270,x)*smooth(825,680,x)
   dark=max(dark,.54*lt*smooth(1.52,.11,ridge))
   const contour=(1-.39*bump(x-ear(y)-3,4.6))* (1-.22*bump(y-slit(x),3)*smooth(131,89,x))
   const tinge=lt*max(0,1-abs(y-ll-1.45)*1.1)*23
   const ind=(j*sheet.width+i)*4
   pix.data[ind]=mix(red,17+silk*5,dark)*contour+tinge
   pix.data[ind+1]=mix(green,38+silk*7,dark)*contour+tinge
   pix.data[ind+2]=mix(blue,61+silk*9,dark)*contour+tinge
   pix.data[ind+3]=255
  }
 }
 c.putImageData(pix,0,0)
 c.save();c.scale(sheet.width/1000,-sheet.height/300);c.translate(0,-150)
 c.lineCap='round'
 // The corselet alone has a visible belt of closely overlapping scales.
 for(let j=0;j<52;j++)for(let i=0;i<64;i++){
  const x=199+4.65*i+2.33*(j%2), y=103-3.65*j+4*sin(x*.022)+.011*(x-254)
  const end=304+72*bump(y-7,37)+110*bump(y-71,35)-.005*(y-27)**2
  const f=smooth(ear(y),ear(y)+15,x)*smooth(end,end-23,x)*smooth(back(x),back(x)-15,y)*smooth(belly(x),belly(x)+22,y)
  if(f<.005)continue
  c.globalAlpha=f*(.39+.08*sin(.3*i+j*.8))
  c.lineWidth=.48;c.strokeStyle='#0b2034';c.beginPath()
  c.moveTo(x-1,y-2.4);c.quadraticCurveTo(x+3.82,y-.4,x-1,y+2.4);c.stroke()
  c.globalAlpha*=.77;c.strokeStyle='#e7ffff';c.lineWidth=.4
  c.beginPath();c.moveTo(x+1.2,y-.39);c.quadraticCurveTo(x+1,y+1.25,x-1.1,y+2.41);c.stroke()
 }
 for(let j=0;j<168;j++){
  const x=236+j*3.38,y=lateral(x)+.75
  c.globalAlpha=.41;c.fillStyle='#d3f3ff';c.beginPath();c.ellipse(x,y,.66,.41,-.22,0,tau);c.fill()
 }
 c.restore()
 const map=new T.CanvasTexture(sheet)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return map
}
export function makeFish(shade,skin=skinMap()){
 const root=new T.Group();root.name='Katsuwonus_pelamis'
 const bones=[],joints=[]
 function bone(name,xyz,parent){
  const b=new T.Bone();b.name=name;b.position.set(...xyz)
  if(parent!=null){b.position.sub(joints[parent]);bones[parent].add(b)}else root.add(b)
  joints.push(vec(...xyz));bones.push(b);return bones.length-1
 }
 const ribs=[0,245,443,576,687,782,850,889,918]
 ribs.forEach((x,i)=>bone('Spine_'+i,[x,0,0],i===0?null:i-1))
 const jaw=bone('Mandible',[104,-29,0],0)
 const sails=[bone('First_dorsal',[316,110,0],1),bone('Second_dorsal',[546,102,0],2)]
 const flap={},wing={},vent={}
 for(const side of [1,-1]){
  const suffix=side>0?'R':'L'
  flap[side]=bone('Operculum_'+suffix,[145,50,side*62],0)
  wing[side]=bone('Pectoral_'+suffix,[256,5,side*85],1)
  vent[side]=bone('Pelvic_'+suffix,[274,-92,side*19],1)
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
  batches.set(m,{p:[],uv:[],col:[],w:[],b:[],idx:[]});return m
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
  const [x,y,z]=point
  batch.p.push(x,y,z)
  batch.uv.push(x/1000,.5+y/300)
  batch.col.push(...readColor(col).toArray())
  if(binding!=null){
   const [a,b,t]=Array.isArray(binding)?binding:[binding,0,0]
   batch.b.push(a,b,0,0);batch.w.push(1-t,t,0,0)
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
   b.idx.push(...(reverse?[a,l,q,a,q,c]:[a,c,q,a,q,l]))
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
   const p=path[index].clone().addScaledVector(normal[index],radius*cos(a)).addScaledVector(binormal[index],radius*sin(a))
   return [p.toArray(),typeof col==='function'?col(u,v):col,typeof joint==='function'?joint(u):joint]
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
 // Split the snout on the curved jaw seam. Upper and lower edges are
 // connected to a dark oral cavity whose floor follows the lower jaw.
 const gap=x=>4.85*pow(clamp(1-x/102),1.09)
 const seam=x=>mix((back(x)+belly(x))*.5,slit(x),smooth(0,16,x))
 const mandible=x=>[0,jaw,smooth(111,76,x)]
 function section(x,a,low){
  const mid=.5*(back(x)+belly(x)),ry=back(x)-mid
  const ym=x<115?mix(seam(x),mid,smooth(100,115,x)):mid
  const limit=Math.acos(2*clamp(.5+.5*(ym-mid)/max(ry,.001))-1)
  const ang=low?limit+(PI-limit)*a:limit*a
  const y=mid+ry*cos(ang)
  const z=beam(x,y)
  const v=low?1-a:a
  const jawShift=low?4.6*smooth(62,0,x)*(.42+.58*v):0
  return [x-jawShift,y+(low?-1:1)*gap(x)*pow(v,2.2),z]
 }
 const xgrid=[...Array.from({length:17},(_,i)=>i*i*.12),...Array.from({length:35},(_,i)=>32+i*2.5),...Array.from({length:150},(_,i)=>120+i*5.3),...Array.from({length:18},(_,i)=>911+31.98*i/17)]
 for(const side of [1,-1])for(const lower of [false,true]){
  mesh(mantle,xgrid.length-1,25,(u,a)=>{
   const x=xgrid[Math.round(u*(xgrid.length-1))],p=section(x,a,lower)
   if(a===(lower?1:0))p[2]=0
   p[2]*=side
   const socket=bump(x-94,28)*bump(p[1]-19,22)
   const base=new T.Color(1-.4*socket,1-.38*socket,1-.34*socket)
   return [p,base,lower&&x<113?mandible(x):undefined]
  },side>0)
 }
 for(const low of [false,true]){
  mesh(black,42,10,(u,v)=>{
   const x=102*u*u,p=section(x,low?0:1,low)
   return [[p[0],p[1]+(low?-1:1)*3.6*sin(PI*v)*smooth(0,15,x),p[2]*(2*v-1)],tone('#2b0e13','#6d3935',.48*sin(PI*v)),low?mandible(x):0]
  },!low)
  tube(lip,64,8,u=>{
   const x=99*pow(abs(u*2-1),1.72),p=section(x,low?0:1,low);p[2]*=u<.5?-1:1;p[0]-=.65
   return p
  },u=>.43+(low?2.08:1.58)*sqrt(sin(PI*u)),low?'#978f81':'#364453',u=>low?mandible(100*abs(u*2-1)):0)
 }
 // The bony plate is a curved overlapping shell. Its rolled margin,
 // gill opening and cheek have different relief and pivot positions.
 for(const side of [1,-1]){
  const flapPoint=(u,v)=>{
   const y=mix(-71,68,v),mx=ear(y)
   const x=mix(148+29*pow(abs(2*v-1),2.1)+6*sin(tau*v),mx,u)
   const bulge=smooth(0,.71,u)*smooth(0,.18,v)*smooth(1,.82,v)
   return point(x,y,side,-1.25+bulge*(6.6+1.6*sin(PI*u)+.73*cos(PI*u*4+v*2)))
  }
  const attach=u=>[0,flap[side],smooth(0,.85,u)]
  mesh(gill,39,48,(u,v)=>{
   const p=flapPoint(u,v)
   return [p,tone('#7e8899','#ffffff',.64+.38*sin(PI*v)-.48*smooth(.94,1,u)),attach(u)]
  },side<0)
  mesh(black,4,36,(u,v)=>{
   const p=flapPoint(1,v)
   p[0]+=u*1.8;p[2]-=12*side*u
   return [p,tone('#633031','#150f1a',1-u),attach(1-u)]
  })
  tube(lip,48,7,t=>flapPoint(1,t),t=>.13+1.12*sin(PI*t),'#a8b7bd',attach(1))
  for(let i=0;i<3;i++){
   const u=[.95,.87,.72][i]
   tube(gill,42,6,t=>flapPoint(u-.067*sin(PI*t),t*(.77-.08*i)+.09+i*.045),t=>.045+.65*pow(sin(PI*t),.69),i===0?'#6c6764':i===1?'#e4e8d9':'#a3a8ad',attach(u))
  }
  const groove=(nodes,c,r,lift=.72,m=lip)=>{
   const fn=u=>point(spline(nodes,u,1),spline(nodes,u,2),side,lift)
   tube(m,38,6,fn,t=>.12+r*pow(sin(PI*t),.5),c,0)
  }
  groove([[0,36,-7],[.35,74,-19],[.67,96,-29],[.78,105,-31],[1,121,-26]],'#192631',1.75,1,black)
  groove([[0,77,-25],[.36,111,-39],[.72,146,-41],[1,184,-26]],'#9ea8a6',1.91)
  groove([[0,78,6],[.43,111,4],[.69,123,11],[1,138,15]],'#6f8d9a',1.04)
  groove([[0,112,-42],[.42,148,-46],[.67,173,-30],[.86,169,-4],[1,138,15]],'#50606a',1.33,1)
  groove([[0,116,-44],[.45,159,-41],[.82,169,-32],[1,172,-25]],'#e1e3da',.87,2.1)
  groove([[0,41,21],[.36,90,45],[.72,142,56],[1,191,54]],'#4a6c80',.83)
  for(const x of [46,58]){
   const y=x===46?16:21
   ell(black,point(x,y,side,.28),[x===46?3.8:2.3,1.5,1.2],'#191e2b',0,12,7)
   ell(lip,point(x,y-1.55,side,.55),[2,.46,.52],'#a2b6c2',0,10,5)
  }
  const eye=vec(...point(94,16.5,side,1.95))
  const n=vec(-.386,.21,side).normalize(),across=vec(1,0,side*.386).normalize()
  const up=n.clone().cross(across).multiplyScalar(side).normalize()
  const at=(a,b,d)=>eye.clone().addScaledVector(across,a).addScaledVector(up,b).addScaledVector(n,d).toArray()
  const basis=(a,b,c)=>[across.clone().multiplyScalar(a),up.clone().multiplyScalar(b),n.clone().multiplyScalar(c)]
  oval(black,at(0,0,-1.6),basis(21.5,20.2,7.4),'#15202a',0,36,17)
  tube(lip,60,8,t=>at(20*cos(t*tau),18.6*sin(t*tau),1.6),t=>2.44+.78*cos(t*tau),t=>tone('#163249','#95a4a0',.48-.43*sin(t*tau)),0)
  oval(globe,at(0,0,1.8),basis(17.9,17.3,6.15),(u,v)=>tone('#62533a','#b8ae93',.29-.27*sin(u*tau)+.18*cos(37*tau*u)+.13*sin(16*tau*u)),0,104,14)
  oval(pupil,at(-.7,.5,5.82),basis(12.95,13.3,4.42),(u,v)=>tone('#040911','#1a303f',.37+.35*sin(u*tau)),0,48,20)
  oval(pearl,at(-4.7,5.8,9.68),basis(2.26,1.23,.5),'#fcffff',0,14,8)
  oval(pearl,at(-1.1,7.2,9.44),basis(.64,.47,.31),'#e7ffff',0,10,7)
  for(const s of [0,1,-1]){
   tube(special,25,7,t=>point(794+t*120,1+s*(3.4+3.7*(1-t)),side,s===0?-.6:.45),
    t=>.12+(s===0?1.76:.9)*sin(PI*t),'#829ba5')
  }
 }
 // Membrane coordinates interpolate from each fin root to the outer
 // free margin. The radial ridges and rays are individual 3D strokes.
 function fin({count,base,rim,axis,crest=1,proj=0,rib=.73,dark='#172f43',pale='#939b93',binding,fold=1,thin=false}){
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
  mesh(membranes,count*4,thin?3:8,(u,v)=>{
   const alpha=pow(abs(cos(PI*count*u)),9)
   const tint=.16+.6*v+.07*sin(u*18+v)-.26*alpha-.11*cos(v*14+u*4)*v
   return [place(u,v),tone(dark,pale,tint),bind(u,v)]
  })
  for(let i=0;i<=count;i++){
   if(thin&&i>0&&i<count)continue
   const u=i/count
   tube(ray,thin?4:10,thin?4:5,v=>place(u,v),v=>(i===0?1.75:1)*rib*mix(1.15,.17,v),v=>tone(dark,pale,.15+.24*v+.15*sin(u*8)),v=>bind(u,v))
  }
 }
 const center=(x,sign)=>[x,(sign>0?back:belly)(x)-sign*2,0]
 fin({count:15,base:u=>center(mix(307,543,u),1),rim:[[0,356,219,0],[.057,357,186,.2],[.14,372,155,.6],[.3,409,138,1.4],[.65,486,119,1],[1,550,102,0]],crest:5,rib:1.12,proj:1.5,pale:'#a6a89f',binding:(u,v)=>[u>.72?2:1,sails[0],smooth(0,.65,v)*(1-smooth(.1,.86,u))]})
 fin({count:14,base:u=>center(552+u*75,1),rim:[[0,634,151,0],[.3,619,135,.35],[.58,616,114,.45],[1,629,81,0]],crest:5,proj:2.2,rib:.73,pale:'#70929c',binding:(u,v)=>[2,sails[1],v*(1-smooth(.12,.9,u))]})
 fin({count:14,base:u=>center(569+u*73,-1),rim:[[0,660,-110,0],[.39,646,-103,0],[.74,638,-91,.4],[1,647,-72,0]],crest:3,proj:-1.4,pale:'#c9bba1'})
 for(const side of [1,-1]){
  const key=wing[side]
  fin({count:26,base:u=>point(253+26*u,11-29*u,side,-2.45),
   rim:[[0,411,10,side*137],[.22,386,2,side*132],[.57,346,-14,side*126],[.84,314,-24,side*109],[1,289,-24,side*91]],
   rib:.41,dark:'#102533',pale:'#7e8380',crest:-1.6,proj:side*4,fold:side,
   binding:(u,v)=>[1,key,smooth(.0,.61,v)]})
  fin({count:7,base:u=>[271+u*37,belly(271+u*37)+5,side*19],
   rim:[[0,329,-165,side*37],[.35,328,-145,side*31],[.7,327,-129,side*26],[1,308,-103,side*24]],
   pale:'#9c958a',proj:side*3,crest:1.5,rib:.63,binding:(u,v)=>[1,vent[side],smooth(0,.7,v)]})
  for(let i=0;i<(side>0?8:7);i++){
   const f=i/(side>0?7:6),x=side>0?633+231*f:649+211*f
   const w=mix(25,14,f),h=mix(11,5.8,f),y=center(x,side)[1]
   fin({count:4,base:u=>center(x+u*w,side),rim:[[0,x+w*1.21,y+side*h,0],[.55,x+w*.89,y+side*h*.49,0],[1,x+w,center(x+w,side)[1]+side,0]],crest:-.8,thin:true,fold:.12,rib:.59,dark:'#163849',pale:'#aca273'})
  }
 }
 // The deep caudal fork has a biconvex leading edge, tapering to a swept tip.
 for(const sign of [1,-1]){
  const outline=[[0,873,940],[13,888,942],[30,901,947],[55,914,956],[89,938,972],[116,968,987],[138,997,999]]
  const caudal=(u,v,side)=>{
   const y=v*138,L=spline(outline,y,1),R=spline(outline,y,2)
   const x=mix(L,R,u)
   const z=(.29+(.45+.32*cos(19*tau*u+v*3))*v+(7.7-5.3*v)*pow(sin(PI*clamp(pow(u,.7))),.7))*(1-v**6)
   return [x,y*sign*(sign>0?1:.96),z*side]
  }
  for(const side of [1,-1])mesh(membranes,44,29,(u,v)=>{
   const p=caudal(u,v,side)
   return [p,tone('#0e2639','#748995',.25+.33*u+.08*cos(92*u)+.08*sin(v*13))]
  },sign*side<0)
  for(let j=0;j<=17;j++){
   const u=j/17
   for(const side of [1,-1]){
    tube(ray,12,4,t=>caudal(t*(.05+.95*u),mix(.043,1-.91*u,t),side),t=>.16+.43*(1-t),t=>tone('#324856','#819397',.14+.45*t))
   }
  }
 }
 for(const [material,data] of batches){
  const geometry=new T.BufferGeometry()
  const attr=(name,array,n)=>geometry.setAttribute(name,new T.Float32BufferAttribute(array,n))
  attr('position',data.p,3);attr('color',data.col,3);attr('uv',data.uv,2)
  geometry.setAttribute('skinIndex',new T.Uint16BufferAttribute(data.b,4));attr('skinWeight',data.w,4)
  geometry.setIndex(data.idx);geometry.computeVertexNormals();geometry.computeBoundingSphere()
  // Share normals at the four section boundaries. Keep the actual open lips split.
  if(material===mantle){
   const normals=geometry.attributes.normal, k=xgrid.length, block=26*k
   function weld(i,j){
    const n=vec().fromBufferAttribute(normals,i).add(vec().fromBufferAttribute(normals,j)).normalize()
    if(n.lengthSq()>.5){normals.setXYZ(i,n.x,n.y,n.z);normals.setXYZ(j,n.x,n.y,n.z)}
   }
   for(let i=0;i<k;i++){
    weld(i,i+2*block)
    weld(i+block+25*k,i+3*block+25*k)
    if(xgrid[i]>102){
     weld(i+25*k,i+block)
     weld(i+2*block+25*k,i+3*block)
    }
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
 const thrust=t=>tau*t*1.5+.62*sin(t*PI)
 for(let i=0;i<ribs.length;i++){
  const x=ribs[i]/1000
  movement(i,[0,1,0],t=>([.024,.018,.042,.062,.094,.121,.134,.134,.094][i])*sin(thrust(t)-x*x*4.82)*(.74+.25*cos(t*PI)))
 }
 movement(jaw,[0,0,1],t=>.027+.032*sin(PI*2*t))
 for(const side of [1,-1]){
  movement(flap[side],[0,1,0],t=>-side*(.018+.022*sin(PI*2*t-.86)))
  movement(wing[side],[0,1,0],t=>side*(.064+.118*sin(PI*t+.4)+.054*cos(thrust(t))))
  movement(vent[side],[1,0,0],t=>side*.12*cos(PI*t+.8))
 }
 movement(sails[0],[0,0,1],t=>-.08-.105*cos(PI*t))
 movement(sails[1],[0,0,1],t=>-.03-.048*cos(PI*t-.25))
 const clip=new T.AnimationClip('Cruise',4,tracks)
 const river=new T.AnimationMixer(root)
 river.clipAction(clip).play()
 return {root,clip,river,rig,bones}
}
