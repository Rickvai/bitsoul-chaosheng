// One action at a time. All phases come from the same 120 Hz simulation as
// jaw contact, current reversal and the swept rim. Painting never scores a hit.
// A normal guided cast has three chances. The first fish and activities
// that teach different controls keep their own landing rules.
function rhythmCast(g=lesson){
 return !!(riding(g)&&g.skilled&&!g.sounder&&!g.schoolRun&&g.folio==null)
}
function pullHits(f=duel){
 if(!f)return 0
 return Number(!!(f.pulseSet||f.manualSet))+Number(!!f.liftBack?.took)+Number(f.finish>0)
}
function pullProgress(g){
 if(!rhythmCast(g)||!['sail','drop','nibble','bite','fight','net'].includes(play))return ''
 const hits=play==='fight'||play==='net'?pullHits():0
 const status=['三次机会，命中两次','已中一次，还差一次','已中两次，稳住了','三次全中'][hits]
 return g.name+'    ·    '+status
}
// Keep a single early tap recoverable. A stream of taps has to stop
// briefly before another stroke. This clock advances only in play.
function rushedPull(){
 if(!rhythmCast()||!pinLive()||!['nibble','bite','fight','net'].includes(play))return false
 const last=lesson.tapRun
 const count=last?.line===rope&&t-last.at<.56?last.count+1:1
 lesson.tapRun={at:t,count,line:rope}
 return count>=3
}
function steadyHand(g=lesson){
 const seq=g?.tapRun
 return !!(seq&&seq.line===rope&&seq.count>=3&&t-seq.at<.56)
}
function firstPull(g=lesson){
 return !!(riding(g)&&!g.skilled&&!g.sounder&&!g.schoolRun&&g.folio==null&&g.waitGrip)
}
function readyPull(g=lesson){
 return canSet(g)||firstPull(g)
}
function approachTime(){
 return showRival()?1.42+.115*(catalog[selected][2]%4):.73+.11*(selected%4)
}
function pullSignal(){
 const g=lesson
 if(!riding(g)||g.sounder||g.folio!=null||g.schoolRun||paused||journal||bay||cove||rubbing||folio||chart||pageMap||!visible())return null
 const keys=lastControl==='keys',tap=pinLive(g)
 const act=keys?(tap?'空格':'↑'):tap?'点':'划'
 const verb=keys?(tap?'按空格':'按 ↑'):tap?'点一下':'向上划'
 function cue(kind,state,u,desc,icon=act){
  if(state!=='hit'&&steadyHand(g))return {kind,state:'early',u:cl(u),desc:'别连点，停一下',icon:'停'}
  const early=state==='ready'&&g.tooSoon?.kind===kind&&g.tooSoon.line===rope&&t-g.tooSoon.at<.32
  return {kind,state:early?'early':state,u:cl(u),desc:early?'再等一下':desc,icon:early?'早':state==='ready'?'等':icon}
 }
 if(play==='drop'&&g.chum&&!g.chum.settled&&g.waitGrip){
  const q=g.chum
  if(q.chosen)return cue('chum','hit',(q.wet-q.decided)/.65,'换钓'+catalog[q.id][0],'好')
  if(canAmbush())return cue('chum','now',(q.wet-1.4)/1.96,verb+'换钓'+catalog[q.id][0])
  if(q.wet>.6&&q.decided===null)return cue('chum','ready',(q.wet-.6)/.8,'想换鱼，等圈合上')
 }
 if((play==='nibble'||play==='bite')&&readyPull()){
  const pair=tandemRig(),kind=pair?'twin':'bite'
  const begin=pair?.open||0,end=pair?.close??setWindow()
  const when=play==='nibble'?age-approachTime():age
  if(when<begin)return cue(kind,'ready',1-(begin-when)/(pair?1.32:1.05),pair?'等两尾咬住':'准备拉鱼')
  if(when>=end)return null
  if(g.waitGrip.bite?.request)return cue(kind,'hit',0,'拉住了！','中')
  return cue(kind,'now',(when-begin)/(end-begin),verb+(pair?'拉双鱼！':'拉鱼！'))
 }
 if(play==='fight'&&duel&&g.holding){
  const f=duel
  if(f.liftBack&&!f.liftBack.cancelled&&f.time-f.liftBack.at<.68)
   return cue('turn','hit',(f.time-f.liftBack.at)/.68,f.liftBack.took?'借力提线！':'收紧手线','中')
  if(onReturn(f))return cue('turn','now',(f.time-f.turnedAt)/1.10,verb+'拉鱼！')
  if(f.burst>0&&f.burst<.58&&!f.liftBack&&!f.win&&!f.fail&&f.next>.53)
   return cue('turn','ready',1-f.burst/.58,'等它回身')
  if(f.pulseSet&&f.time<.65)return cue(f.tandem?'twin':'bite','hit',f.time/.65,f.tandem?'两尾都上钩了！':f.struck?'拉住了，燕鸥来了！':'拉住了！','中')
 }
 if(play==='net'&&landingPass&&duel){
  const n=landingPass
  if(n.stage==='lift'&&duel.finish>0&&n.timer<.73)
   return cue('net','hit',n.timer/.73,(duel.finish===90?'正中！':'收住了！')+'  +'+duel.finish,'中')
  if(n.stage!=='sweep'||n.expired||!n.grab&&!tap)return null
  const command=tap?verb:'松手'
  if(n.band){
   const rim=n.large?121:145
   return cue('net','now',(n.delta+rim)/(2*rim),command+(n.large?'收鱼！':'收网！'),tap?act:'松')
  }
  if(!n.coast&&n.timer>.12){
   // The predicted approach can pause before the rim. Only n.band opens it.
   const into=1-(Math.abs(n.delta)-(n.large?121:145))/(n.large?226:249)
   return cue('net','ready',Math.min(.97,gripEase(n.timer,.12,n.duration*.38),cl(into)),n.large?'等它靠舷':'等鱼入网')
  }
 }
 return null
}
function noteEarly(a){
 if(!a||a.g!==lesson||!pinLive())return
 const b=pullSignal()
 if(b?.state==='ready'&&b.kind!=='twin')lesson.tooSoon={kind:b.kind,at:t,line:rope}
}
function paintPullSignal(s){
 if(!s)return
 const pressed=tapContact&&tapContact.g===lesson&&tapContact.state===play
 const now=s.state==='now',hit=s.state==='hit',early=s.state==='early',waiting=!now&&!hit
 const u=s.u,mint='#8ff6d4',light='#ffedaf',dark='#092a34'
 const accent=hit?mint:now?'#ffc24c':early?'#ff9c66':'#a4f0e7'
 const phase=hit?u:0
 const beat=now?Math.pow(1-cl(u*3.7),2):0
 const size=waiting?.88:hit?1-.11*sin(pi*cl(u*2.5)):(1+.115*beat)*(pressed?.89:1)
 C.save()
 C.translate(720,617)
 C.lineCap='round';C.lineJoin='round'
 shade(0,8,320,197,.74)
 const inkFill=grad(0,-67,0,66,...(hit?['#dbffe3','#5de2ba','#239881']:now?['#ff9051','#d04520','#962717']:['#124558','#0d303f','#061c27']))
 // Split rings are drawn with arcs and tapered strokes instead of sprites.
 function ring(r,color,w,start=-pi/2,amount=1){
  if(amount<=0)return
  C.beginPath();C.arc(0,0,r,start,start+ta*amount);C.strokeStyle=color;C.lineWidth=w;C.stroke()
 }
 function chevron(x,h,c){
  C.beginPath();C.moveTo(x,-h);C.lineTo(x-24,0);C.lineTo(x,h);C.lineTo(x-8,0);C.closePath();C.fillStyle=c;C.fill()
 }
 if(waiting){
  const r=61+45*(1-u)
  ring(r,'#08272e92',7)
  ring(r,accent,3.5)
  ring(r+5,'#e4fff661',1)
 }
 if(hit||now){
  const area=C.createRadialGradient(0,0,44,0,0,142)
  area.addColorStop(0,hit?'#6bfdd68c':'#ffb138b0')
  area.addColorStop(1,'#ffce5400');oval(0,0,142,142,area)
 }
 if(hit){
  C.save();C.globalAlpha*=1-phase
  ring(66+phase*37,mint,5*(1-phase)+1)
  for(let i=0;i<12;i++){
   C.rotate(ta/12)
   line(0,73+phase*14,0,88+phase*20,i%2?light:mint,3.6)
  }
  C.restore()
 }
 for(const d of [-1,1]){
  C.save();C.scale(d,1)
  const reach=waiting?147-36*u:120+6*cos(u*ta*1.6)
  chevron(reach,23,accent)
  if(now)chevron(reach+18,17,light)
  C.restore()
 }
 C.save();C.scale(size,size)
 oval(0,2,72,72,'#041820c9')
 ring(66,'#184052',7)
 ring(66,accent,now?7:4,-pi/2,now?1-u:1)
 oval(0,0,57,57,inkFill)
 ring(56,now?light:accent,2)
 ring(51,now?'#fff4b96b':'#dcfff759',1)
 const char=s.icon
 C.fillStyle=hit?dark:now?'#fff8d8':ivory
 C.textAlign='center';C.textBaseline='middle'
 C.font=(char.length>1?40:char==='↑'?70:64)+'px '+brush
 C.fillText(char,0,3)
 C.restore()
 // The action label sits in the same place for mouse, touch and keyboard.
 const width=cl(s.desc.length*28+75,205,418)


 C.save()
 C.translate(0,134);C.scale(width,62)
 const shadow=C.createRadialGradient(0,0,.08,0,0,1)
 shadow.addColorStop(0,'#031722ec');shadow.addColorStop(.59,'#031722a6');shadow.addColorStop(1,'#03172200')
 oval(0,0,1,1,shadow);C.restore()
 C.fillStyle=now?light:hit?mint:ivory
 C.textAlign='center';C.textBaseline='middle'
 C.font=(s.desc.length>10?43:now?55:46)+'px '+brush
 C.fillText(s.desc,0,134)
 C.restore()
}
