// Juvenile silversides, in world time. No per-frame random numbers,
// no persistent play state and no changes to the underlying leader.
function drawBaitBall(q,X,Y,a,dt){
 if(!q||a<=0||!Number.isFinite(q.wet))return
 const w=q.wet,after=q.decided==null?-1:w-q.decided
 if(w<=.08||after>=.65)return
 const art=(drawBaitBall.site===site&&drawBaitBall.art)||paintBaitBall()
 const current=port().flow,side=q.side===-1?-1:1
 const fold=sin(1.85*w+.17*q.id),rise=cos(2.31*w+.21*q.prey)
 const lift=gripEase(w,.12,.89),threat=gripEase(w,.83,1.49)
 const ox=851+76*threat+16*fold+19*current+.23*(X-820)+(q.chosen?43*gripEase(after,0,.26):0)
 const oy=164+44*lift+7*rise+7*current
 const sx=V.width/W,sy=V.height/H
 C.save()
 C.imageSmoothingEnabled=true
 for(let j=0;j<art.fish.length;j++){
  const f=art.fish[j],tier=f.tier
  const settle=gripEase(w,.13+f.lag,.82+f.lag)
  const danger=gripEase(w,.95+f.lag,1.47+f.lag)
  const scatter=gripEase(after,f.lag*.42,q.chosen?.56:.64)
  const speed=w*(.92+.16*tier+.07*f.rhythm)+.61*danger+.36*scatter
  const bearing=f.angle+side*speed+.05*current*w
  const rx=cos(bearing),rz=sin(bearing)
  const v=sin(w*1.82+f.angle+.33*f.row)
  const scale=f.radius*(1-.16*danger+.15*scatter)
  const route=f.branch
  const wave=sin(w*2.53-.74*f.row+.36*rx)
  const x=ox+rx*scale*(1+.083*fold)+f.trail*(1-settle)+9*v+route*16*wave+
        scatter*(148+39*f.rhythm+46*rx+29*route)
  const y=oy+f.height+(8+tier*3)*rz+.082*(x-ox)*wave+9*rx*fold+
        4*v+(1-settle)*(13*v-32)+route*((6-7*rx)*danger+(52+14*rx)*scatter)
  if(x<620||x>1365||y<96||y>320)continue
  const run=gripEase(x,769,819)
  const clear=mix(gripEase(x,646,701),run,gripEase(w,.91,1.31))
  const near=(.16+.84*gripEase(abs(x-X),7,28))*(1-gripEase(y,Y-108,Y-62)*(1-gripEase(abs(x-X),37,87)))
  const alpha=a*gripEase(w,.14+f.lag,.71+f.lag)*(1-gripEase(after,.18+.65*f.lag,.643))*
        clear*near*gripEase(y,102,137)*(1-gripEase(y,273,308))
  if(alpha<.035)continue
  const dx=mix(mix(-f.trail*.004,-side*rz,settle),1,scatter)
  const dy=.19*side*rx+.11*wave+route*.43*scatter+.07*v-.06*fold
  const profile=.29+.71*abs(dx)
  const yaw=Math.atan2(dy,abs(dx)+.21)*(dx<0?-1:1)
  const phase=w*(12+1.84*f.rhythm)+f.tail+2.3*danger+3.18*scatter
  const tail=sin(phase),kick=sin(phase-1.06)
  const factor=f.size*(.9+.092*rz)/81
  const length=factor*profile*(dx<0?-1:1),width=factor*(.91-.11*abs(rx)+.11*f.rhythm)
  const tilt=yaw+.06*tail,cs=cos(tilt),sn=sin(tilt)
  const power=alpha*(.48+.21*tier)*(.29+.71*profile)*(.85+.15*rz)*gripEase(abs(dx),0,.22)
  if(power<.025)continue
  C.globalAlpha=power
  C.setTransform(cs*length*sx,sn*length*sy,-sn*width*sx,cs*width*sy,x*sx,y*sy)
  C.drawImage(art.body[tier],-35,-14,73,28)
  // A bank passes through the group as adjacent animals turn.
  const bank=sin(bearing*.71+2.1*fold-.025*f.height+4.8*danger+.48*f.rhythm)
  if(bank>.04){
   C.globalAlpha=power*bank*bank*.62*profile
   C.fillStyle=art.tint;C.fill(art.mirror)
  }
  C.globalAlpha=power
  C.transform(.93+.07*kick,.23*tail,-.1*tail,.89+.11*kick,-30,0)
  C.fillStyle=art.fin;C.fill(art.fork)
 }
 C.restore()
}
function paintBaitBall(){
 const body=document.createElement('canvas')
 body.width=146;body.height=56
 const g=body.getContext('2d')
 g.setTransform(2,0,0,2,70,28)
 const [ink,blue,pearl,tint]=[
  ['#083653','#157389','#b4dcd0','#fff3b9'],
  ['#082e45','#1d7f91','#c0ece8','#d5fff7'],
  ['#10365d','#2881a7','#c5e7ed','#ffe1bb'],
  ['#0b2544','#315586','#7babc7','#d9f8ff']
 ][site]
 const flank=g.createLinearGradient(0,-7,0,7)
 ;[ink,blue,blue,pearl,pearl,blue].forEach((color,i)=>flank.addColorStop(i/5,color))
 function brush(path,color){
  g.fillStyle=color;g.fill(new Path2D(path))
 }
 brush('M-19 -4 L-9 -11 1 -5 M-19 3 L-12 8 -7 5 M4 4 L11 10 6 4',ink+'ba')
 brush('M-34 -1 Q-25 -2 -13 -5 Q11 -12 27 -5 Q31 -4 37 -.4 Q27 6 17 6 C-1 9 -13 3 -34 1Z',flank)
 brush('M-25 -3 Q-2 -8 21 -6 Q1 -6 -25 -3 M-30 1 Q-1 4 16 2 Q6 6 -9 4',tint+'b3')
 brush('M18 -5 Q12 -1 19 5 Q9 0 18 -5 M14 0 L-1 3 3 1Z M31 1 L36 0 31 2Z',ink)
 g.fillStyle=tint;g.beginPath();g.arc(25,-1.3,3.26,0,ta);g.fill()
 g.fillStyle=ink;g.beginPath();g.arc(25,-1.3,2.48,0,ta);g.fill()
 // A small, prefiltered atlas for each depth. Successive turns preserve
 // the stripe and pupil without aliasing a full-size illustration.
 const atlases=[30,39,50].map(size=>{
  const plate=document.createElement('canvas')
  plate.width=size;plate.height=round(size*28/73)
  const paint=plate.getContext('2d')
  paint.imageSmoothingQuality='high'
  paint.drawImage(body,0,0,size,plate.height)
  return plate
 })
 const fish=[]
 for(let tier=0;tier<3;tier++)for(let row=0;row<2;row++){
  const level=[-1,1,-.56,.64,-.12,.21][tier*2+row],n=[10,12,11][tier]
  for(let i=0;i<n;i++){
   const seed=i*2.73+row*1.88+tier*.81
   const angle=ta*(i+.21*row+.33*tier+.11*sin(seed))/n
   fish.push({tier,row:row+2*tier,angle,branch:level>0?1:-1,lag:.09*(1+cos(angle))+.05*(1+sin(seed)),
    radius:133-44*level*level+15*sin(seed),height:level*39+8*sin(seed+.6),
    size:34+9*tier+6*cos(seed*2.17),rhythm:sin(seed+.9),tail:seed*2.63,
    trail:(cos(angle)<0?-1:1)*(190+82*cos(seed))})
  }
 }
 drawBaitBall.site=site
 return drawBaitBall.art={fish,body:atlases,tint,fin:ink+'cb',
  mirror:new Path2D('M-28 0 Q-8 -3 11 -3 Q17 -1 11 1 Q-7 4 -28 0 M15 -3 Q20 -6 22 -4 L18 1Z'),
  fork:new Path2D('M2 -1 Q-4 -2 -15 -9 L-10 0 -15 8 Q-5 3 2 1Z')}
}
