import * as T from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {createStudio,decoded,range} from './shoal.js'
import {plate} from './paper.js'
const $=s=>document.getElementById(s)
const panel=document.querySelector('main'),water=$('water'),ink=$('ink'),ctx=ink.getContext('2d')
const specs=window.marineCatalog
const list=$('list')
const ordinal=id=>String(id+1).padStart(2,'0')
const controls=[...document.querySelectorAll('[data-v]')]
const stamp=id=>ordinal(id)+' · '+specs[id].name
specs.forEach((entry,id)=>list.add(new Option(stamp(id),id)))
let studio,id=28,head=.34,elev=.08,target=.34,tilt=.08,zoom=1,drag=null
let clock=.22,tracking=false,animating=!matchMedia('(prefers-reduced-motion: reduce)').matches
let paper=-1,dot=-1,last=0,raf=0,busy=false,locked=false
const normalize=a=>a-Math.PI*2*Math.round(a/(Math.PI*2))
function draw(){
 if(paper<0){
  const w=Math.min(2240,Math.max(1024,Math.round(water.clientWidth*devicePixelRatio)))
  const h=Math.round(w*.46125)
  studio.draw(id,{w,h,turn:head,pitch:elev,clock,zoom,roll:-.027,focus:Math.max(0,zoom-1)*294})
 }else{
  const s=specs[id]
  ctx.setTransform(2,0,0,2,0,0)
  plate(studio,ctx,id,{name:s.name,mass:s.mass,port:s.port,trip:s.tide+'   ·   '+s.layer+'   ·   '+s.bait,brush:'TideInk,serif',kai:'TideKai,serif',q:paper+.55,after:dot,exporting:true})
 }
}
function request(){
 if(locked||busy||!studio||raf||document.hidden)return
 raf=requestAnimationFrame(tick)
}
function tick(now){
 raf=0
 if(busy||locked||document.hidden)return
 const dt=last?Math.min(.08,(now-last)/1000):0
 if(dt>0&&dt<.031){request();return}
 last=now
 if(paper<0){
  if(tracking)target+=dt*.52
  const drift=1-Math.exp(-12*dt)
  head+=(target-head)*drift;elev+=(tilt-elev)*drift
  if(animating)clock+=dt
 }else{
  paper+=dt
  if(dot>=0)dot+=dt
 }
 draw()
 if(paper<0?tracking||animating||Math.abs(head-target)+Math.abs(elev-tilt)>.0005:paper<1.06||dot>=0&&dot<.46)request()
 else last=0
}
function track(x){tracking=x;$('turn').textContent=x?'停止转身':'自动转身';request()}
function pause(){animating=!animating;$('pause').textContent=animating?'暂停':'继续';request()}
function set(id2){
 if(busy)return
 id=(id2+72)%72
 const data=specs[id]
 head=target=.28;elev=tilt=.07;zoom=1;paper=dot=-1;clock=.35;drag=null
 panel.classList.remove('paper')
 list.options[id].text=ordinal(id)+' / 72  ▾'
 for(const item of list.options)if(item.index!==id)item.text=stamp(item.index)
 list.value=id
 $('name').textContent=data.name
 $('coast').textContent=data.port+'  ·  '+data.tide+'  ·  '+data.layer
 controls.forEach(el=>el.setAttribute('aria-pressed','false'))
 last=0;draw();request()
}
function enter(){
 if(busy||paper>=0)return
 paper=0;dot=-1;track(false)
 panel.classList.add('paper');$('showTitle').hidden=false;$('save').disabled=true;$('save').style.opacity='.35';request()
}
function mark(){
 if(paper<0||dot>=0)return
 paper=Math.max(.92,paper);dot=0;$('showTitle').hidden=true;$('save').disabled=false;$('save').style.opacity='1';request()
}
function back(){
 panel.classList.remove('paper');paper=-1;dot=-1;last=0;draw();request()
}
function download(data,name){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(data);a.download=name;a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),15000)
}
async function exportModel(){
 if(busy)return
 busy=true;$('glb').disabled=true
 const {root,clip,action,river}=studio.current
 const parent=root.parent,holder=new T.Group(),scene=new T.Scene()
 try{
  action.setEffectiveWeight(0);river.setTime(0)
  holder.scale.setScalar(.001)
  holder.add(root);scene.add(holder);scene.updateMatrixWorld(true)
  const bytes=await new GLTFExporter().parseAsync(scene,{binary:true,animations:[clip],maxTextureSize:3072})
  download(new Blob([bytes],{type:'model/gltf-binary'}),ordinal(id)+'-'+specs[id].name+'.glb')
 }finally{
  parent.add(root);action.setEffectiveWeight(1);river.setTime(clock)
  busy=false;$('glb').disabled=false;last=0;request()
 }
}
function bind(){
 $('turn').onclick=()=>track(!tracking)
 $('pause').textContent=animating?'暂停':'继续';$('pause').onclick=pause
 $('prev').onclick=()=>set(id-1);$('next').onclick=()=>set(id+1)
 list.onfocus=()=>list.options[id].text=stamp(id)
 list.onblur=()=>list.options[id].text=ordinal(id)+' / 72  ▾'
 list.onchange=()=>{set(Number(list.value));list.blur()}
 for(const el of controls)el.onclick=()=>{
  const [a,b,d=1]=el.dataset.v.split(',').map(Number)
  for(const node of controls)node.setAttribute('aria-pressed',String(node===el))
  target=head+normalize(a-head);tilt=b;zoom=d;track(false)
 }
 $('glb').onclick=exportModel;$('rub').onclick=enter;$('return').onclick=back
 ink.onclick=$('showTitle').onclick=mark
 $('save').onclick=()=>{
  if(dot<0)return
  dot=1;draw()
  ink.toBlob(blob=>download(blob,stamp(id)+'·鱼拓.png'))
 }
 water.onpointerdown=e=>{
  water.setPointerCapture(e.pointerId)
  drag={key:e.pointerId,x:e.clientX,y:e.clientY,h:head,v:elev};track(false)
 }
 water.onpointermove=e=>{
  if(!drag||drag.key!==e.pointerId)return
  let dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(innerHeight>innerWidth)[dx,dy]=[dy,-dx]
  target=head=drag.h+dx*5.26/water.clientWidth
  tilt=elev=range(drag.v+dy*3.72/water.clientHeight,-1.564,1.564);request()
 }
 water.onpointerup=water.onpointercancel=water.onlostpointercapture=()=>drag=null
 water.ondblclick=()=>{zoom=zoom>1?1:1.82;request()}
 water.onwheel=e=>{e.preventDefault();zoom=range(zoom*Math.exp(-e.deltaY*.001),.78,2.12);request()}
 document.onkeydown=e=>{
  if(busy||e.target===list)return
  if(e.code==='Escape'&&paper>=0)back()
  if(paper<0&&e.code==='ArrowLeft')set(id-1)
  if(paper<0&&e.code==='ArrowRight')set(id+1)
  if(e.code==='KeyT')enter()
  if(e.code==='Space'){e.preventDefault();paper<0?pause():mark()}
 }
 addEventListener('resize',request)
 document.addEventListener('visibilitychange',()=>{last=0;request()})
 water.addEventListener('webglcontextlost',e=>{e.preventDefault();locked=true;$('message').hidden=false;$('message').textContent='等待图形恢复'})
 water.addEventListener('webglcontextrestored',()=>location.reload())
}
async function start(){
 await Promise.all([decoded,document.fonts.ready,document.fonts.load('32px TideInk'),document.fonts.load('28px TideKai')])
 studio=createStudio(water)
 if(!studio){$('message').textContent='请用开启 WebGL 2 的浏览器查看';return}
 bind();set(id);$('message').hidden=true
 window.shoal={studio,set,exportModel,get id(){return id},get state(){return {head,elev,clock,zoom,tracking,animating,paper,dot}},
  frame(i,a=0,b=0,t=.3,p=-1,m=-1,d=1){
   locked=true;cancelAnimationFrame(raf);raf=0
   if(i!==id)set(i)
   head=target=a;tilt=elev=b;clock=t;paper=p;dot=m;zoom=d
   panel.classList.toggle('paper',p>=0);$('showTitle').hidden=m>=0;draw()
  }
 }
}
start().catch(error=>{$('message').textContent='模型载入失败，请重新打开';console.error(error)})
