import * as T from 'three'
import {lighting,shade,uniforms} from './light.js'
import {bindEyeShape} from './optics.js'
import {makeFish as bonito} from './skipjack.js'
import {makeFish as pelagic} from './pelagic.js'
import {makeFish as reef} from './reef.js'
import {makeFish as special} from './special.js'
import skinSource from './skipjack.webp'

const oceanIDs=[0,1,2,4,6,12,13,14,15,25,29,30,31,33,37,38,39,40,41,54,55,56,57,58,60,61,64]
const specialIDs=[7,8,9,10,11,16,21,23,42,44,48,53,59,62,67,68,69,70]
const reefIDs=[3,5,17,18,19,20,22,24,26,27,32,34,35,36,43,45,46,47,49,50,51,52,63,65,66,71]
export const pools=[oceanIDs,reefIDs,specialIDs,[28]]
export const range=(v,a=0,b=1)=>Math.max(a,Math.min(b,v))
export const ease=v=>{const x=range(v);return x*x*(3-2*x)}
const materials=new Map()
for(const [ids,gen] of [[oceanIDs,pelagic],[specialIDs,special],[reefIDs,reef]])
 for(const id of ids)materials.set(id,gen)
const img=new Image()
img.src=skinSource
export const decoded=img.decode().catch(()=>{})
export function fishModel(id){
 if(id===28){
  if(!img.naturalWidth)return bonito(shade)
  const skin=new T.Texture(img)
  skin.colorSpace=T.SRGBColorSpace;skin.needsUpdate=true;skin.anisotropy=4
  return bonito(shade,skin)
 }
 if(!materials.has(id))throw new RangeError('Unknown fish '+id)
 return materials.get(id)(id,shade)
}
export function createStudio(canvas,options={}){
 const config={alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'low-power'}
 const context=canvas.getContext('webgl2',config)
 if(!context)return null
 const renderer=new T.WebGLRenderer({canvas,context,...config})
 const camera=new T.OrthographicCamera(-600,600,300,-300,1,5600)
 const scene=new T.Scene(),pivot=new T.Group()
 scene.add(pivot)
 lighting(scene,renderer)
 let current=null,frames=0
 function release(){
  if(!current)return
  const {root,clip,rig,river}=current
  river.stopAllAction();river.uncacheClip(clip);river.uncacheRoot(root)
  pivot.remove(root)
  const resources=new Set()
  root.traverse(node=>{
   if(!node.isMesh)return
   resources.add(node.geometry)
   for(const m of [].concat(node.material)){
    for(const v of Object.values(m))if(v?.isTexture)resources.add(v)
    resources.add(m)
   }
  })
  for(const item of resources)item.dispose()
  rig.dispose()
  current=null
 }
 function select(id){
  if(current?.id===id)return current
  const start=performance.now()
  const model=fishModel(id)
  const {root,river,clip}=model
  const bounds=new T.Box3()
  root.updateMatrixWorld(true)
  let triangles=0,draws=0
  root.traverse(node=>{
   if(!node.isMesh)return
   const g=node.geometry
   if(!g.boundingBox)g.computeBoundingBox()
   bindEyeShape(node.material,g.boundingBox,id)
   bounds.union(g.boundingBox.clone().applyMatrix4(node.matrixWorld))
   triangles+=(g.index?.count||g.attributes.position.count)/3;draws++
   node.frustumCulled=false
  })
  const center=bounds.getCenter(new T.Vector3()),size=bounds.getSize(new T.Vector3())
  if(!Number.isFinite(size.length())||size.x<100||size.z<1)throw Error('Invalid geometry for '+id)
  release()
  const action=river.existingAction(clip,root)||river.clipAction(clip).play()
  current={...model,action,id,center,size,triangles,draws,buildMS:performance.now()-start}
  pivot.add(root)
  root.position.copy(center).negate()
  root.name='Catch_'+String(id).padStart(2,'0')
  uniforms.isBonito.value=+(id===28)
  uniforms.metallic.value=oceanIDs.includes(id)?.88:.32
  uniforms.bodyHeight.value=size.y*.37
  return current
 }
 // Dimensions use the actual dorsal, ventral and lateral extremes. A ray is
 // viewed dorsally. A flounder keeps both eyes on the ink-bearing side.
 function draw(id,{w=960,h=460,turn=0,pitch=0,clock=0,rub=0,mark=0,zoom=1,roll=0,fit=true,rest=0,focus=0,pressure=.55}={}){
  const item=select(id),{action,river,size}=item
  w=Math.round(w);h=Math.round(h)
  if(w!==canvas.width||h!==canvas.height)renderer.setSize(w,h,false)
  const ratio=w/h
  const {x,y,z}=size
  const ct=Math.cos(turn),st=Math.sin(turn),cp=Math.cos(pitch),sp=Math.sin(pitch)
  const extentX=Math.abs(ct)*x+Math.abs(st)*z
  const extentY=Math.abs(cp)*y+Math.abs(sp)*(Math.abs(st)*x+Math.abs(ct)*z)
  const v=fit?Math.max(y*1.045,extentY,extentX/ratio,x*.81/ratio):Math.max(y*1.04,x/ratio)
  const span=v*(fit?1.084:1.05)/(2*zoom)
  camera.left=-span*ratio;camera.right=span*ratio;camera.top=span;camera.bottom=-span
  camera.updateProjectionMatrix()
  camera.position.set(-2000*st*cp,2000*sp,2000*ct*cp)
  camera.lookAt(0,0,0)
  pivot.rotation.z=roll
  pivot.position.x=focus
  uniforms.rub.value=rub;uniforms.eyeMark.value=mark;uniforms.force.value=pressure
  action.setEffectiveWeight(1-rest)
  river.setTime(clock)
  renderer.render(scene,camera);frames++
  return canvas
 }
 return {select,draw,canvas,renderer,scene,release,get current(){return current},get frames(){return frames}}
}
