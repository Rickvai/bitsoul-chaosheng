'use strict'
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')

// Exercise the shipped animation in the same units as the game. This checks
// the handoff, timing, and GPU inputs; image quality is checked in Chrome.
function harness(){
 const html=readFileSync('dist/handline.html','utf8')
 const js=html.split('<script>').at(-1).split('</script>')[0]
 const uniforms=[]
 const gl=new Proxy({
  getShaderParameter:()=>true,getProgramParameter:()=>true,
  getUniformLocation:(pr,k)=>k, uniform4f:(loc,...v)=>{if(loc==='catchMove')uniforms.push(v)}
 },{get:(obj,k)=>obj[k]??(()=>{})})
 const noop=()=>{}
 const canvas={width:1440,height:810,addEventListener:noop,getContext:()=>({drawImage:noop}),decode:()=>new Promise(noop)}
 const window={addEventListener:noop}
 const env={window, parent:window, requestAnimationFrame:noop,cancelAnimationFrame:noop,
  document:{addEventListener:noop,querySelector:()=>canvas},Image:class {decode(){return canvas.decode()}},
  Path2D:class {ellipse(){} moveTo(){} lineTo(){} quadraticCurveTo(){} bezierCurveTo(){} closePath(){}},
  location:{protocol:'file:'}, localStorage:{getItem:()=>null,setItem:noop},gl}
 const scene=new Function(...Object.keys(env),js+`
  atlas={naturalWidth:1774,width:1774,height:887}
  extraAtlas={naturalWidth:1254,width:1254,height:1254}
  floodAtlas={naturalWidth:2016,width:2016,height:1104}
  makeFish({width:960,height:490,getContext:()=>gl})
  return {
   all:catalog,stroke:catchStroke,
   sample(id,kg,clock,mode='won'){
    selected=id;mass=kg;t=70+clock;age=clock;play=mode
    const p=landingFrame(0)
    return p
   },
   draw(id,stroke){
    swimmer(id,720,380,440,1,.11,.02,0,-1,0,stroke)
   }
  }`) (...Object.values(env))
 return {...scene,uniforms}
}

test('every landed species reverses, settles and breathes; the net responds after the tail',()=>{
 const {all,sample}=harness()
 assert.equal(all.length,72)
 let netted=0,waterborne=0
 for(const [id,[,kg]] of all.entries()){
  const first=sample(id,kg,0)
  assert.equal(first.stroke.phase,0)
  assert.equal(first.stroke.bend,0)
  assert.equal(first.stroke.elapsed,0)
  first.large?waterborne++:netted++
  let last=first,peak=0,reversal=false,curlAt=0,tailAt=0,trailAt=0,quiet=0,still=0,lo=1,hi=0
  for(let i=1;i<=720;i++){
   const now=sample(id,kg,i/120)
   const s=now.stroke
   assert.ok(s.phase>last.stroke.phase&&s.phase-last.stroke.phase<.26)
   assert.ok(Math.abs(now.fishY-last.fishY)<6&&Math.abs(now.fishX-last.fishX)<5)
   assert.ok(Math.abs(now.tilt)<.25&&s.drive>=0&&s.drive<=1)
   if(now.large)assert.ok(Math.abs(now.fishY-now.surface)<40)
   else assert.ok(Math.abs(now.fishX-now.netX)<29&&now.fishY-now.netY<60)
   if(!curlAt&&s.bend>.23)curlAt=i
   if(!tailAt&&s.tail>.23)tailAt=i
   if(!trailAt&&s.spring>.23)trailAt=i
   peak=Math.max(peak,s.bend)
   if(peak>.4&&s.bend<-.25)reversal=true
   still=s.drive<.015?still+1:0
   quiet=Math.max(quiet,still)
   if(still>8){lo=Math.min(lo,s.breath);hi=Math.max(hi,s.breath)}
   last=now
  }
  assert.ok(curlAt>0&&curlAt<tailAt&&tailAt<trailAt)
  assert.ok(reversal&&quiet>=55&&hi-lo>.72)
  assert.deepEqual(sample(id,kg,1.18).stroke,sample(id,kg,1.18).stroke)
  assert.equal(sample(id,kg,1,'ready').stroke,undefined)
 }
 assert.ok(netted>0&&waterborne>0)
})

test('motion transfers to the mesh, clears before the fish book and slows with load',()=>{
 const {sample,draw,uniforms,stroke}=harness()
 const s=sample(4,22,.24).stroke
 draw(4,s)
 draw(4,null)
 assert.deepEqual(uniforms,[[s.bend,s.tail,s.breath,s.elapsed],[0,0,0,0]])
 assert.ok(stroke(.13,.16,0,false).phase>stroke(.13,25,0,true).phase)
})
