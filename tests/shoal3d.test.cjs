'use strict'
const {test}=require('node:test')
const assert=require('node:assert/strict')
const {buildSync}=require('esbuild')
const {createHash}=require('node:crypto')

// Only CPU geometry and animation are tested here. The canvas is a stand-in
// for pigment painting. Run the gallery in a browser to inspect the artwork.
function library(){
 const out=buildSync({entryPoints:['src/shoal3d/shoal.js'],platform:'node',format:'cjs',
  loader:{'.webp':'dataurl'},bundle:true,write:false})
 const mod={exports:{}}
 const paint=new Proxy({},{get:()=>()=>paint})
 const dom={createElement:()=>({getContext:()=>paint})}
 class MockImage {naturalWidth=2560;decode(){return Promise.resolve()}}
 new Function('module','exports','require','document','Image',out.outputFiles[0].text)(mod,mod.exports,require,dom,MockImage)
 return mod.exports
}
test('missing WebGL2 leaves the handline fallback available',()=>{
 const {createStudio}=library()
 assert.equal(createStudio({getContext:()=>null}),null)
})
test('live optics keep the print path independent and handle dorsal eyes',()=>{
 const result=buildSync({entryPoints:['src/shoal3d/optics.js'],platform:'node',format:'cjs',bundle:true,write:false})
 const mod={exports:{}}
 new Function('module',result.outputFiles[0].text)(mod)
 const {liveLight,bindEyeShape,eyeShape}=mod.exports
 const box={min:{x:20,y:40},max:{x:24,y:50}}
 for(const layer of [6,7]){
  const lateral={userData:{layer}},dorsal={userData:{layer}}
  bindEyeShape(lateral,box,28)
  for(const id of [8,70]){
   bindEyeShape(dorsal,box,id)
   assert.deepEqual([...eyeShape(dorsal)],[0,0,0,0])
  }
  assert.deepEqual([...eyeShape(lateral)],[22,45,.5,Math.fround(.2)])
 }
 for(const layer of [0,1,6,7,8])assert.match(liveLight(layer),/^if\(rub<\.00001\)/)
 for(const layer of [2,3,4,5,9])assert.equal(liveLight(layer),'')
})
test('72 independently shaped, skinned and animated handline species',()=>{
 const {fishModel,pools}=library()
 assert.deepEqual(pools.flat().sort((a,b)=>a-b),Array.from({length:72},(_,i)=>i))
 assert.throws(()=>fishModel(-1),RangeError)
 assert.throws(()=>fishModel(72),RangeError)
 const bodies=new Set()
 for(let id=0;id<72;id++){
  const {root,rig,river,bones,clip}=fishModel(id)
  assert.equal(clip.duration,4)
  assert.equal(rig.bones.length,bones.length)
  assert.ok(bones.length>=8)
  const digest=createHash('sha256'),layers=new Set()
  let draws=0,triangles=0
  root.traverse(o=>{
   if(!o.isMesh)return
   assert.ok(o.isSkinnedMesh&&o.skeleton===rig,id)
   layers.add(o.material.userData.layer)
   const g=o.geometry,attrs=g.attributes
   for(const name of ['position','normal','color','uv','skinWeight','skinIndex']){
    const attr=attrs[name]
    assert.ok(attr&&attr.count===attrs.position.count,id+' '+name)
    assert.ok(attr.array.every(Number.isFinite),id+' '+name)
   }
   const w=attrs.skinWeight.array
   for(let j=0;j<w.length;j+=4)if(Math.abs(w[j]+w[j+1]+w[j+2]+w[j+3]-1)>1e-5)assert.fail('Unweighted vertex '+id)
   assert.ok(attrs.skinIndex.array.every(a=>a<bones.length))
   assert.ok(g.index.array.every(i=>i<attrs.position.count))
   digest.update(attrs.position.array)
   draws++;triangles+=g.index.count/3
  })
  assert.ok(layers.has(7)&&layers.has(0),'Missing eye or body '+id)
  assert.ok(draws<=15&&triangles>25000&&triangles<150000,id)
  const pose=t=>{river.setTime(t);return bones.flatMap(b=>b.quaternion.toArray())}
  const start=pose(0),middle=pose(.43),end=pose(4)
  assert.ok(start.every((v,i)=>Math.abs(v-end[i])<1e-5),'loop '+id)
  assert.ok(middle.some((v,i)=>Math.abs(v-start[i])>.001),'motion '+id)
  bodies.add(digest.digest('hex'))
 }
 assert.equal(bodies.size,72)
})
