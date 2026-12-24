'use strict'
const {test}=require('node:test')
const assert=require('node:assert/strict')
const {buildSync}=require('esbuild')

// Inspect finished skinned surfaces rather than species configuration.
function specimen(file,id){
 const bundle=buildSync({entryPoints:['src/shoal3d/'+file+'.js'],format:'cjs',
  platform:'node',bundle:true,write:false})
 const mod={exports:{}},brush=new Proxy({},{get:()=>()=>brush})
 const dom={createElement:()=>({getContext:()=>brush})}
 new Function('module','require','document',bundle.outputFiles[0].text)(mod,require,dom)
 const {root,river}=mod.exports.makeFish(id,(material,layer)=>{material.userData.layer=layer})
 const parts=root.children.filter(p=>p.isMesh)
 assert.ok(parts.length<=10)
 assert.ok(parts.reduce((n,p)=>n+p.geometry.index.count/3,0)<80000)
 function points(layer){
  const {position:p}=parts.find(p=>p.material.userData.layer===layer).geometry.attributes
  return Array.from({length:p.count},(_,i)=>[p.getX(i),p.getY(i),p.getZ(i)])
 }
 return {points,river,root}
}

test('ocellaris has a rounded caudal paddle and independently beating pectorals',()=>{
 const {points,river,root}=specimen('reef',45)
 const tail=points(4).filter(([x])=>x>875)
 const edge=(min,max)=>Math.max(...tail.filter(([,y])=>y>=min&&y<max).map(([x])=>x))
 assert.ok(edge(-10,10)>994)
 for(const tip of [edge(137,147),edge(-147,-137)])assert.ok(tip>915&&tip<949)
 const left=root.getObjectByName('Pectoral_L'),right=root.getObjectByName('Pectoral_R')
 let split=0
 for(let i=0;i<48;i++){
  river.setTime(i/24)
  split=Math.max(split,Math.abs(left.rotation.y+right.rotation.y))
 }
 assert.ok(split>.14)
})

test('Pacific bluefin has a high second dorsal, projecting paired keels and a stiff trunk',()=>{
 const {points,river,root}=specimen('pelagic',30)
 const webs=points(4)
 const rise=(a,b)=>Math.max(...webs.filter(([x])=>x>=a&&x<b).map(([,y])=>y))
 assert.ok(rise(530,660)>rise(290,530)+6)
 const keels=points(9)
 for(const side of [-1,1]){
  const edge=keels.filter(([x,y,z])=>x>828&&x<898&&Math.abs(y)<4&&z*side>0)
  assert.ok(Math.max(...edge.map(([,y,z])=>z*side))>33)
 }
 const shoulder=root.getObjectByName('Spine_2'),wrist=root.getObjectByName('Spine_7')
 let front=0,back=0
 for(let i=0;i<96;i++){
  river.setTime(i/24)
  front=Math.max(front,Math.abs(shoulder.rotation.y))
  back=Math.max(back,Math.abs(wrist.rotation.y))
 }
 assert.ok(back>.14&&back>front*7)
})
