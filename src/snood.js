// One leader with a second bait tied above the sinker. Use the same
// branch junction as the main, including the leader's instantaneous tilt.
function paintSnood(s,X,Y,bx,by,rig,progress,probeTime,wetTime,opacity){
 const r=lesson?.runSea,q=r?.baited
 if(!q||!r.met||r.other!==boat.spot||q.id===selected&&play!=='drop'||!tackle.art)return
 if(r.line&&r.line!==rope)return
 const dropped=play==='drop',nose=play==='nibble',fight=play==='fight'
 const a=dropped?-1:nose?age-probeTime:wetTime
 const ease=gripEase
 const hooked=fight?!!duel.tandem:twinMouth(q,a)
 const snap=hooked&&fight?ease(age,0,.18):0
 const test=sin(ta*cl(a+.94))**2
 const close=ease(a,-.24,q.open),quit=fight&&!hooked?ease(age,0,.34):ease(a,q.close,q.close+.205)
 const swallow=close*(1-quit)
 const flex=.5*sin(t*2.39+q.id)+.5*cos(t*3.72)
 const drag=port().flow
 const rot=cos(rig),si=sin(rig)
 const x=X+(bx-X)*rot-(by-Y)*si,y=Y+(by-Y)*rot+(bx-X)*si
 const tug=swallow*(21+7*flex+snap*27+6*sin(10*a))
 const tipX=x+97+drag*32+7*flex+10*test+tug-.24*max(0,x-858)
 const tipY=cl(y+53+13*flex-7*test-5*drag+11*swallow*cos(a*5),162,286)
 const size=1.07+.08*test
 const yaw=.17*flex+drag*.14+.1*test
 const px=-[34,31,39][q.bait],py=[-1,9,5][q.bait]
 const tx=-size*(px*cos(yaw)-py*sin(yaw)),ty=size*(px*sin(yaw)+py*cos(yaw))
 const rush=dropped?ease(progress,0,.83):1
 const dx=(1-rush)*225+(1-close)*(52+7*flex-41*test)+quit*150
 const dy=(1-rush)*46+(1-close)*(12+13*flex-7*test)+quit*75
 const mouthX=tipX+tx*(1-swallow)+dx
 const mouthY=tipY+ty*(1-swallow)+dy
 const w=cl(326+sqrt(catalog[q.id][1])*41,332,408)*(.78+.22*rush)
 const speed=(4.89+q.id%3)*t+close*3.7+2.4*quit
 const lean=swimmer?(-.29*(1-rush)-.1+.14*sin(speed*.68)-.39*quit):0
 const roll=swimmer?.1*cos(speed*.74)+.14*swallow*flex:0
 const pitch=.08*sin(2*t+.2)+.048*test-.08*quit-.064*swallow*cos(5*a)
 const lip=flankNose(q.id,w,0,speed,lean,roll)
 const shade=s.foam
 C.save();C.globalAlpha=opacity
 const midX=x+(tipX-x)*.43+9*drag,midY=y+(tipY-y)*.54+(1-swallow)*(23+8*flex)
 C.beginPath();C.moveTo(x,y);C.quadraticCurveTo(midX,midY,tipX,tipY)
 C.strokeStyle='#02293767';C.lineWidth=2.6;C.stroke()
 C.strokeStyle=shade+'ef';C.lineWidth=1.26;C.stroke()
 C.save();C.translate(x,y);C.rotate(rig)
 path('M-2 -6L2 -7L3 1L0 7L-3 4Z','#142831',shade+'aa',.7)
 line(-2,-3,2,-4,'#f9bb6f',1.7);line(-2,0,2,-1,'#ffe5a9',1.5)
 C.restore()
 if(swallow<1){
  C.save();C.translate(tipX,tipY);C.scale(-size,size);C.rotate(yaw)
  C.globalAlpha*=1-ease(swallow,.54,.98)
  C.scale(1-swallow*.59,1-swallow*.78)
  baitDress(q.bait,drag+flex*.4,test*.53,swallow,.5+.5*flex)
  C.restore()
 }
 const alpha=(.25+.75*rush)*(1-.75*quit)
 C.save();C.translate(mouthX,mouthY)
 C.scale(-1,1);C.rotate(pitch)
 C.globalAlpha*=alpha
 C.beginPath()
 C.rect(-lip.x-w*.5+1.65,-lip.y-w*.2552+1.65,w-3.3,w*.5104-3.3)
 C.clip()
 fishArt(q.id,-lip.x,-lip.y,w,speed,lean,roll,.038+.15*(1-rush)+.19*quit)
 C.restore()
 // A crease at each mouth and a small impulse traveling up the snood
 // share a single clock. The pulse cannot outlive the hook.
 if(hooked&&!fight){
  const u=cl((a-q.open)*2.35)
  const x0=(1-u)**2*tipX+2*u*(1-u)*midX+u*u*x
  const y0=(1-u)**2*tipY+2*u*(1-u)*midY+u*u*y
  if(u<1)oval(x0,y0,3.1,1.8,'#fff1a1',0,.5)
  for(let j=0;j<2;j++){
   const u=(a-q.open+.44*j)/.88%1
   C.save();C.translate(mouthX,mouthY);C.globalAlpha*=sin(u*pi)*.78;C.scale(1+u,.9+u*.5)
   path('M-20 -7Q-35 -4 -34 2Q-33 9 -15 10Q-36 11 -37 3Q-38 -5 -20 -7','#ffe09d')
   C.restore()
  }
 }
 C.restore()
 const out=s.snood||(s.snood={})
 Object.assign(out,{mouthX,mouthY,tipX,tipY,x,y,hooked,swallow,id:q.id,progress,at:a})
}
