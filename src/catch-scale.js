// Handline-only landing and mission overlay. A single 3D draw feeds the
// wet and dry sections of the catch and the optional small-fish loupe.
function createCatchView(orders,openBoard){
 // Estimated total lengths in centimetres at each catalog mass. Scale with the cube root of weight.
 const lengths=[32,100,109,47,108,57,205,39,59,104,127,38,24,29,34,33,28,41,43,73,28,31,37,83,64,88,32,44,60,124,126,62,58,92,67,53,38,16,47,45,49,81,91,33,23,9,23,18,23,43,74,33,51,31,27,87,207,90,116,53,189,96,83,31,49,79,41,43,45,32,103,64]
 const bounded=(n,l=0,h=1)=>Math.max(l,Math.min(h,n))
 const calm=globalThis.matchMedia?.('(prefers-reduced-motion:reduce)')?.matches
 const length=(id,kg)=>Math.round(lengths[id]*Math.cbrt(kg/catalog[id][1]))
 const labelLength=n=>n<100?n+' 厘米':(n/100).toFixed(2)+' 米'
 const {m}=orders
 const light='#fff3d4',yellow='#ffdb8e',aqua='#9fe7de'
 function fill(x,y,w,h,r,color){
  C.fillStyle=color;C.beginPath();C.roundRect(x,y,w,h,r);C.fill()
 }
 function msg(str,x,y,size,color=light,anchor='left',cap=380,font=kai){
  C.save();C.font=size+'px '+font;C.fillStyle=color;C.textAlign=anchor;C.textBaseline='middle';C.fillText(str,x,y,cap);C.restore()
 }
 function pen(x,y,u,v,color,width=2){
  C.beginPath();C.moveTo(x,y);C.lineTo(u,v);C.strokeStyle=color;C.lineWidth=width;C.stroke()
 }
 function clock(s){
  const n=Math.ceil(Math.max(s,0));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')
 }
 function option(x,y,w,h,title,fn,hot=false,sz=27){
  const over=button(x,y,w,h,fn)
  if(hot||over)fill(x-w/2,y-h/2,w,h,9,hot?'#b84a28':'#2d636d')
  msg(title,x,y,sz,hot?light:aqua,'center',w-6)
 }
 function dock(){
  if(paused||lineTrip.print.active||lineTrip.state.page||!['ready','drop','nibble','bite','fight','net','won','lost'].includes(play))return
  C.save()
  const ready=play==='ready'
  const after=play==='won'||play==='lost'
  const detail=m.open&&ready
  const o=m.active||orders.rows[m.offer],r=ready?orders.info(o):null
  const remaining=clock(m.time)
  const header=m.active?'目标 '+o.name+'  '+remaining:after?'新委托 · '+o.name:m.auto?'限时委托':'自由钓'
  const headColor=m.active&&m.time<=25?'#ffb384':yellow
  const ok=m.result?.reason==='完成'
  if(m.result){
   const y=play==='won'?145:140
   fill(1021,y,395,102,15,'#062f3df5')
   pen(1033,y+18,1033,y+82,ok?yellow:aqua,3)
   msg(ok?'交付成功   +'+m.result.pay+' 枚潮印':'委托'+m.result.reason,1051,y+31,32,ok?yellow:light)
   msg(ok?m.result.name+'  ·  '+orders.rank():'可继续自由钓鱼',1051,y+72,25,aqua)
  }else if(detail){
   const X=952,Y=137
   button(X+227,Y+156,454,313,()=>{})
   fill(X+6,Y+9,454,313,19,'#052b3733')
   fill(X,Y,454,313,19,'#052c39f5')
   pen(X+23,Y+72,X+431,Y+72,'#64918c',1.4)
   msg(o.buyer,X+23,Y+40,32,yellow,'left',208,brush)
   msg(m.active?remaining:clock(o.seconds),X+322,Y+40,31,headColor,'right')
   option(X+404,Y+38,78,63,'收起',orders.act,false,24)
   msg(o.name+'  × 1',X+23,Y+111,41,light,'left',270,brush)
   msg('+'+o.pay+' 潮印',X+427,Y+110,25,yellow,'right',140)
   msg(o.id===null?o.bio:(o.bio||catalog[o.id][0])+'   ·   '+['虾饵','鱼块','拟饵'][r.bait],X+23,Y+158,25,aqua,'left',410)
   msg(ports[r.area].n+'  ·  '+(r.high?'涨潮':'落潮')+'  ·  约 '+r.depth.toFixed(1)+' 米',X+23,Y+198,28,light)
   if(m.active){
    option(X+117,Y+260,188,66,'放弃委托',()=>orders.finish('已取消'))
    option(X+323,Y+260,215,66,'前往钓点',()=>{orders.sail(o);m.open=false},true)
   }else{
    option(X+61,Y+260,95,65,m.auto?'自由钓':'开提醒',orders.toggle,false,23)
    option(X+163,Y+260,108,65,'换一单',orders.next,false,24)
    option(X+328,Y+260,207,66,'接单前往',orders.accept,true,30)
   }
  }else if(m.active||ready||(after&&m.open)){
   const x=1410,y=ready?169:161
   const h=ready?99:60,w=m.active||after?366:252
   const l=x-w
   fill(l,y-31,w,h,14,'#032938e8')
   msg(header,x-19,y+1,m.active?30:31,headColor,'right',w-34)
   if(ready){
    const details=m.active?(site!==r.area||flood!==r.high?'点此返回委托海域':'轻点自动至 '+r.depth.toFixed(1)+' 米'):orders.rank()+'  ·  '+m.points+' 潮印'
    msg(details,x-20,y+41,24,aqua,'right',w-25)
    button(x-w/2,y+17,w,h,orders.act)
   }
   if(after)button(x-w/2,y,w,h,()=>{openBoard();m.open=true;m.ttl=m.active?0:14})
   if(m.active)pen(l+14,y+h-34,l+14+(w-28)*(m.time/o.seconds),y+h-34,headColor,3)
  }
  if(play==='fight'&&duel?.cadence&&lineTrip.state.help){
   const f=duel, show=f.warn||f.rushing?(held?'松手':'等一等'):held?'收线中':'收线'
   const k=f.burst?f.burst/f.span:f.warn?bounded(f.next/.5):bounded((f.next-.49)/2.4)
   const hue=f.warn||f.rushing?'#ffb680':'#92eddc'
   fill(551,102,338,51,18,'#032a3ecc')
   msg(f.cadence.name+' · '+show,720,125,26,hue,'center')
   pen(579,150,861,150,'#4c7779',3);pen(579,150,579+282*k,150,hue,4)
  }
  C.restore()
 }
 const arrival={frame:null,cm:0,span:0,replay:null}
 const smooth=q=>bounded(q)**2*(3-2*bounded(q))
 // 498 canvas units span the 75 cm bamboo net. Wide catches need a wider view.
 const distance=(id,kg,ratio)=>Math.min(1012,Math.max(39,length(id,kg)*6.64), (kg>=5||id===6||id===10?270:181)/Math.max(.12,ratio))
 function arc(u){return u>0&&u<1?4*u*(1-u):0}
 function pulse(time,kg){
  const p=bounded((Math.sqrt(kg)-.3)/5.8)
  const age2=time/(.77+.36*p)
  return (arc((age2-.09)/.42)-.44*arc((age2-.54)/.22)+.35*arc((age2-.91)/.47))*(calm?0:1)
 }
 function sprayWave(x,y,sec,power){
  if(sec<0||sec>1.55||calm||power<.07)return
  C.save();C.lineCap='round'
  const amount=.35+.65*power
  for(let k=0;k<2;k++){
   const z=bounded((sec-k*.12)/1.21)
   if(z<=0||z>=1)continue
   C.beginPath()
   C.ellipse(x,y+3*k,(30+270*z)*amount,(6+27*z)*amount,-.021,.19,2.69)
   C.strokeStyle='#cefafa';C.globalAlpha=(1-z)**1.4*.88;C.lineWidth=(4.1-2.8*z)*amount;C.stroke()
  }
  for(let j=0;j<13;j++){
   const tau=sec-.017*(j%5)
   const vx=-220+((j*79)%397),vy=(267+((j*43)%304))*amount
   if(tau<=0||tau>=2*vy/1280)continue
   const px=x+vx*tau*amount,py=y-vy*tau+640*tau*tau
   C.globalAlpha=.75*bounded((y-py)/24)
   pen(px,py,px-vx*.012,py+(vy-1280*tau)*.017,j%3?'#c4f9ff':'#ffffe7',2+(j%4)*.67)
  }
  C.restore()
 }
 function fishKick(id,kg,at){
  const weight=bounded((Math.sqrt(kg)-.45)/5.25)
  const pulsePower=pulse(at,kg)
  const rate=1.42-.76*weight
  const cycle=at*rate
  const kick=calm?0:Math.sin(11.7*cycle)*Math.exp(-Math.max(0,at)*1.9)
  return {weight,turn:.48*kick+.25*pulsePower,roll:.45*kick-.24*pulsePower,
    time:rate*at+(calm?0:.53*(1-Math.exp(-Math.max(at,0)*3.2)))+.13*id}
 }
 function measure(f,id,kg,ratio){
  const span=distance(id,kg,ratio)
  if(f.model)f.model.span=span
  f.span=span/f.fit;f.h=span*ratio
  return span
 }
 function arrange(id,f,elapsed){
  const mesh=globalThis.chaoshengFish?.arrange(id,f,elapsed)
  arrival.replay=null
  const oldSpan=f.span*f.fit
  const ratio=f.h/Math.max(.01,oldSpan)
  const bodySpan=measure(f,id,mass,ratio)
  const cm=length(id,mass)
  const jump=pulse(elapsed,mass),p=bounded((Math.sqrt(mass)-.37)/5.4)
  const tail=calm?0:Math.sin(11*elapsed/(.76+.4*p))*Math.exp(-elapsed*1.45)
  if(f.large){
   f.fishX+=(720-f.fishX)*.69+23*tail*p
   f.fishY-=jump*Math.min(66,31+47*p,Math.max(19,f.fishY-235-f.h*.4))
   f.tilt-=jump*.115+p*tail*.073
   // Leave space for the weight as the first kick settles.
   f.fishY+=smooth((elapsed-.29)/.23)*Math.max(0,241+f.h*.52-f.fishY)
  }else{
   if(cm<24)f.fishY=f.netY+25
   f.fishY-=jump*(12+11*p)
   f.tilt-=jump*.17
  }
  arrival.frame=f;arrival.cm=cm;arrival.span=bodySpan
  return mesh
 }
 function land(ctx,id,model,yaw,roll){
  const p=fishKick(id,mass,age+.25)
  const render=globalThis.chaoshengFish.land(ctx,id,model,yaw+p.turn,roll+p.roll,p.time)
  if(arrival.span<167)arrival.replay=render
  return render
 }
 function lift(frame,n){
  const id=selected,f=n.fish
  const sec=n.timer,dur=.78+.23*duel.strength
  const kick=fishKick(id,mass,sec-dur+.25),p=kick.weight
  const mesh=globalThis.chaoshengFish?.arrange(id,frame,0)
  const ratio=frame.h/(frame.span*frame.fit)
  const size=measure(frame,id,mass,ratio)
  const thrust=arc((sec-.17)/(dur-.17))*(calm?0:1)
  const cy=f.y+f.width*frame.rig.y[id]*.001*Math.cos(f.angle)-(14+55*p)*thrust
  const rot=f.angle-.14*thrust+.06*kick.roll
  const cx=f.x+(720-f.x)*.69*smooth((sec/dur-.6)/.4)*Number(frame.large)
  if(mesh){
   C.save();C.translate(cx,cy);C.rotate(rot)
   globalThis.chaoshengFish.land(C,id,frame.model,f.yaw*.48+kick.turn,thrust*.48+kick.roll,kick.time)
   C.restore()
  }else drawNetFish(id,cx,cy-frame.span*frame.rig.y[id]*.001,frame.span,rot,f.spin,f.wet,f.yaw)
  sprayWave(cx-.32*size,n.y+8,sec-.22,p)
 }
 function measureCatch(){
  if(!arrival.frame||age<=.07)return
  const f=arrival.frame,span=arrival.span,cm=arrival.cm
  const p=bounded((Math.sqrt(mass)-.37)/5.4)
  if(f.large){
   sprayWave(f.fishX-.41*span,f.surface,age-.45,p)
   sprayWave(f.fishX+.28*span,f.surface+4,age-.59,.53*p)
   sprayWave(f.fishX-.39*span,f.surface,age-1.31,.45*p)
  }
  C.save();C.globalAlpha=smooth((age-.39)/.26)
  const x=f.fishX,y=488
  if(arrival.replay&&span<167){
   const zoom=Math.min(4.6,251/span)
   const radius=124, ax=338,ay=369
   pen(ax+117,ay+35,x-.57*span,f.fishY+6,'#ffedc9bd',1.8)
   C.save();C.beginPath();C.arc(ax,ay,radius,0,Math.PI*2);C.clip()
   const grad=C.createLinearGradient(ax,ay-radius,ax,ay+radius)
   grad.addColorStop(0,'#39717b');grad.addColorStop(1,'#072c3a')
   C.fillStyle=grad;C.fillRect(ax-radius,ay-radius,248,248)
   C.save();C.translate(ax,ay-9);C.scale(zoom*.88,zoom*.88);arrival.replay();C.restore()
   msg('细看 ×'+(zoom*.88).toFixed(1),ax,ay+83,23,yellow,'center')
   C.restore();C.beginPath();C.arc(ax,ay,radius,0,Math.PI*2);C.strokeStyle='#e0c994';C.lineWidth=2.5;C.stroke()
  }
  const half=span*.49
  const wide=span<cm*6.64*.95
  const short=half<(wide?165:124)
  const y0=short?y-19:y
  if(!short){
   for(const sign of [-1,1]){
    const r=x+sign*half
    pen(r,y-10,r,y+10,'#f8ebc6',2.7)
    pen(r,y,x+sign*(wide?158:108),y,'#f8ebc6be',1.8)
   }
  }
  const w=wide?302:195
  fill(x-w/2,y0-21,w,43,10,'#092f3cef')
  msg('约 '+labelLength(cm)+(wide?' · 缩至 '+Math.round(span/(cm*6.64)*100)+'%':''),x,y0,27,light,'center',w-14)
  if(short){
   pen(x-half,y+12,x+half,y+12,'#fff1cb',2)
   for(const dir of [-1,1])pen(x+dir*half,y+6,x+dir*half,y+18,'#fff1cb',2.6)
  }
  C.restore()
 }

 function paint(){
  if(play==='won')measureCatch()
  dock()
 }
 return {paint,lift,land,arrange,arrival,length,distance}
}
