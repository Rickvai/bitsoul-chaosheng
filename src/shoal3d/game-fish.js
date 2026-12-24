import {createStudio,range} from './shoal.js'
import {plate} from './paper.js'
import cells from './thumbs.webp'
let sheet
function thumbnail(ctx,id,x,y,refresh){
 if(!sheet){
  sheet=new Image()
  sheet.onload=refresh
  sheet.src=cells
 }
 if(sheet.naturalWidth!==2304)return false
 ctx.drawImage(sheet,(id%9)*256,Math.floor(id/9)*118,256,118,x-90,y-41.5,180,83)
 return true
}
let studio,unavailable=false
const canvas=document.createElement('canvas')
const counts={land:0,print:0,book:0}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();unavailable=true;studio=null})
canvas.addEventListener('webglcontextrestored',()=>{unavailable=false})
function ensure(){
 if(unavailable)return false
 try{
  studio??=createStudio(canvas)
  if(!studio)unavailable=true
 }catch(e){unavailable=true;console.warn('3D catch unavailable',e)}
 return !!studio
}
function arrange(id,frame,age){
 if(!ensure())return false
 let fish
 try{fish=studio.select(id)}catch(e){console.warn('Cannot build catch',id,e);return false}
 const depth=fish.size.y/Math.max(1,fish.size.x)
 const span=Math.min(frame.span*frame.fit*(frame.large?1.19:1.13),frame.large?705:480,(frame.large?250:181)/depth)
 const ratio=range(depth+.06,.18,1.27)
 frame.model={span,ratio}
 frame.span=span/frame.fit
 frame.h=span*depth
 if(frame.large){
  const k=range(age/.32)
  frame.fishY-=k*range(span*depth*.16,16,39)
  frame.tilt-=.035*k
 }
 return true
}
function land(ctx,id,model,yaw,roll,time){
 const {span,ratio}=model
 const w=span*1.10,h=w*ratio
 const raster=range(Math.round(w*1.42),512,960)
 const dorsal=id===8||id===70
 const offset=.16+.62*yaw+.105*Math.sin(time*2.05)
 const surface=studio.draw(id,{w:raster,h:Math.round(raster*ratio),turn:dorsal?offset:Math.PI-offset,pitch:roll*.58,clock:time,fit:false})
 const draw=()=>{
  ctx.save()
  if(dorsal)ctx.scale(-1,1)
  ctx.drawImage(surface,-w*.5,-.5*h,w,h)
  ctx.restore()
 }
 draw();counts.land++
 return draw
}
function print(ctx,id,data){
 if(!ensure())return false
 try{
  plate(studio,ctx,id,data)
  counts[data.book?'book':'print']++
  return true
 }catch(e){console.warn('Using paper fallback',id,e);return false}
}
window.chaoshengFish={thumbnail,arrange,land,print,ensure,counts,get active(){return studio?.current?.id??-1},get metrics(){
 if(!studio?.current)return null
 const {id,size,triangles,buildMS,draws}=studio.current
 return {id,triangles,draws,buildMS,dimensions:size.toArray(),frames:studio.frames,resources:studio.renderer.info.memory}
}}
