// Silver schools follow staggered, tilted circuits in the current.  The
// circuits are submerged, so the return run is shorter, cooler and smaller.
function makeShoalDance(site){
 const state={site:site&3,shoals:[],paint:null}
 for(let j=0;j<3;j++){
  const flock=[]
  for(let i=0;i<24;i++){
   const seed=i*2.39996323+j*1.78+.54*site
   const a=Math.sin(seed*1.51),b=Math.cos(seed*.671),c=Math.sin(seed*2.78)
   flock.push({
    phase:seed,cycle:.446+.039*a+.051*j,reach:101+25*b+11*c,
    lane:41*a+14*c,grade:1+.13*b+.14*c,
    x:0,y:0,vx:0,vy:0,ax:0,ay:0,depth:0,wake:0,turn:0,nx:0,ny:0,
    tail:seed,face:0,rise:0,bank:0
   })
  }
  state.shoals.push({flock,ready:false,light:0,fade:0})
 }
 return state
}

function stepShoalDance(state,dt,u,targets,lead,emerge=0){
 if(emerge&&!state.refuge)splitSilverSchool(state,u-emerge)
 // The old targets are transparent by this point. Their pressure solver
 // can sleep; the two escaping ribbons still use this encounter's sheet.
 if(emerge>=1.26)return
 const {min,max,abs,sin,cos,sqrt}=Math
 const limit=v=>v<0?0:v>1?1:v
 const smooth=x=>x*x*(3-2*x)
 // Project a short, finite length of the ray's next stroke. Each fish
 // commits to one side before the disc arrives, even if a thumb hesitates.
 const vx=lead?.vx||0,vy=lead?.vy||0,dir=lead?.dir<0?-1:1
 const speed=sqrt(vx*vx+vy*vy),lag=min(.20,67/(1+speed))
 const hx=speed>38?vx/speed:dir,hy=speed>38?vy/speed:0
 const lx=(lead?.x??-900)+hx*18+lag*vx,ly=(lead?.y??0)+hy*18+lag*vy
 const footprint=.54+.46*min(1,speed/130)
 const whale=(u*49+1030)%2470-520
 for(let j=0;j<state.shoals.length;j++){
  const g=state.shoals[j],q=targets[j]
  if(!q){g.ready=false;continue}
  const school=g.flock,fresh=!g.ready,lit=q.lit?1:0
  g.light+=((q.active?1:0)-g.light)*(fresh?1:min(1,dt*4.1))
  g.fade=lit?smooth(limit(((q.age||0)-.74)*.72)):0
  const flank=j===1?-1:1,drift=.83+.17*sin(u*.61+j),lean=.14*sin(j*3.7+u*.72)
  // Local pressure is strongest along the lateral line. The far run may
  // cross behind the near one, which keeps the group from looking gridded.
  for(let i=0;i<school.length;i++){
   const a=school[i]
   for(let k=i+1;k<school.length;k++){
    const b=school[k],x=a.x-b.x
    if(abs(x)>61)continue
    const y=a.y-b.y,d=x*x*.00031+y*y*.0027
    if(d>=1)continue
    const w=(abs(a.depth-b.depth)>1?39:106)*(1-d)*(1-d),px=x*w,py=y*w*4.6
    a.ax+=px;b.ax-=px;a.ay+=py;b.ay-=py
   }
  }
  for(let i=0;i<school.length;i++){
   const f=school[i],seed=f.phase,p=seed+u*f.cycle+.14*sin(u*.83+j)
   const side=sin(p),z=cos(p),zone=1-.16*g.fade
   const sx=flank*(side*f.reach+12*sin(p*2+seed*.28)+11*sin(u*.67+j))
   const sy=f.lane+z*(24+7*drift)+lean*sx+8*sin(u*1.2+seed*.61)+5*sin(2.6*p+j)
   const x=q.x+sx*zone
   // Only the high outside fish shelter as the whale passes. Its slow
   // approach compresses the shoal instead of triggering a full scatter.
   const flankGap=(x-whale-49)*.0032
   const lee=j===1?0:smooth(limit(1-flankGap*flankGap))*limit((18-sy)*.012)
   const y=q.y+sy*zone+26*lee
   if(fresh){f.x=x;f.y=y;f.vx=flank*z*47;f.vy=-side*15}
   const dx=x-lx,dy=y-ly,r=(dx*dx/65300+dy*dy/45000)/footprint
   const edge=smooth(limit((1-r)*1.42))
   if(edge>.012&&f.turn===0){
    const cross=dy*hx-dx*hy
    f.turn=cross===0?(i%2?1:-1):cross>0?1:-1
    f.nx=-hy*f.turn;f.ny=hx*f.turn
   }
   f.wake+=(edge-f.wake)*min(1,dt*(edge>f.wake?12:4.8))
   if(edge===0&&f.wake<.012)f.turn=0
   const power=f.wake,off=dx*f.nx+dy*f.ny
   const pressure=power*max(0,min(217,109+36*f.grade-.54*off))
   // Exit along the flank instead of taking a shortcut through the disc.
   const drag=power*(18+18*z)
   const gx=x+f.nx*pressure-f.ny*f.turn*drag
   const gy=y+f.ny*pressure+f.nx*f.turn*drag
   const rate=6.9+power*3.8
   f.vx+=dt*(f.ax+(gx-f.x)*rate*rate-1.85*rate*f.vx)
   f.vy+=dt*(f.ay+(gy-f.y)*rate*rate-1.85*rate*f.vy)
   const mag=sqrt(f.vx*f.vx+f.vy*f.vy)
   if(mag>342){f.vx*=342/mag;f.vy*=342/mag}
   f.x+=f.vx*dt;f.y+=f.vy*dt
   f.ax=f.ay=0
   f.tail+=dt*(8.4+1.7*f.grade+3*power+.02*mag)
   f.depth=z
   const forward=f.vx+flank*z*42,up=.76*f.vy-8*side
   const inv=1/sqrt(400+forward*forward+up*up+1500*side*side)
   const follow=fresh?1:min(1,dt*12)
   f.face+=(forward*inv-f.face)*follow
   f.rise+=(up*inv-f.rise)*follow
   f.bank=sin(.92*u+.011*f.x+.021*f.y+seed*.41)+.37*lee
  }
  g.ready=true
 }
}

// Keep actual fish from the two outside shoals. The rest dive behind
// the ray. A saved exit tangent carries each fish through the camera cut.
function splitSilverSchool(state,time){
 const arcs=[]
 for(const edge of [-1,1]){
  const group=state.shoals[edge+1],fish=[]
  for(let i=0;i<(edge===1?11:13);i++){
   const f=group.flock[(i*7+3)%24]
   f.returning=true
   fish.push({x:f.x,y:f.y,vx:f.vx,vy:f.vy,face:f.face,rise:f.rise,
    tail:f.tail,z:f.depth,size:f.grade,seed:f.phase,fade:group.fade,
    lead:(i-(edge===1?5:6))*19+7*Math.sin(f.phase),lane:32*Math.sin(2.4*i+.62*edge)})
  }
  arcs.push({edge,fish})
 }
 state.refuge={time,arcs}
}

// A rolling bank, not an expanding particle halo. The inner fish see
// the falling bait first. A second wave follows the actual lift, if any.
function drawShoalRefuge(ctx,state,p,a){
 if(!state?.refuge)return
 const {sin,cos,min,max,sqrt,abs}=Math
 const ease=x=>x<0?0:x>1?1:x*x*(3-2*x)
 const plates=state.paint||(state.paint=silverFlanks(state.site))
 const detail=ctx.canvas.width>1760,art=detail?plates.mid:plates.far
 const w=detail?88:44,h=detail?32:16
 const chase=a?.chase||0,t=p.phase+chase,u=state.refuge.time+t
 const whale=(u*49+1030)%2470-520
 const opacity=ctx.globalAlpha
 ctx.save()
 ctx.imageSmoothingQuality='medium'
 for(const arc of state.refuge.arcs){
  const side=arc.edge,high=p.dir===side
  const predator=chaserPose(p,a,high)
  const faceGap=abs(predator.x-(720+side*442))/529
  const bank=ease(1-faceGap)*predator.opacity
  const bend=high?-1:1
  const tide=(high?.63:.52)*t+(high?.2:2.1)+state.site*.31
  const cx=720+side*((high?385:329)+76*sin(tide))
  const cy=(high?199:467)+18*sin(1.5*tide+side)
  for(const f of arc.fish){
   const i=f.lead,z=f.z,s=f.seed
   const delay=(132+i)*.00162+.036*sin(s)
   const r=ease((t-delay)*.81)
   const drop=chase-delay-.19,lift=p.lift==null?-1:chase-max(.48,p.lift)-delay
   const dart=ease(drop*2.96)*(1-ease((drop-.39)*1.36))
   const scatter=ease(lift*3.89)*(1-ease((lift-.37)*1.33))
   const alarm=dart+.78*scatter
   const turn=tide+i*.0042,level=cos(turn)
   const alignment=sin(turn)
   const lean=sin(s*.62+t*.98)
   const follow=bank*ease(1-abs(predator.y-cy)/370)
   const bow=high?ease(1-abs(cx+i-whale-50)/328)*(1-ease(chase*.8)):0
   const width=1-.17*follow+.20*alarm
   // Shelter along the reef contour. The gentler return current keeps
   // fish below the surface and above the lower text in every aspect.
   const lane=cx+side*(i*width+17*lean+37*follow+76*alarm)
   const margin=max(0,abs(lane-720)-576)
   const X=lane-side*(margin*margin/(margin+92))
   const bed=481+64*ease((abs(X-720)-229)/110)
   const depth=cy+f.lane*(.9-.2*follow)+i*.22*level+24*alignment+
    10*sin(t*.83+s)+bend*(37*follow+27*alarm)+38*bow
   const low=max(0,depth-bed),highWater=max(0,164-depth)
   const Y=depth-low*low/(low+55)+highWater*highWater/(highWater+58)
   const travel=t/(1+t*2.9)*(1-r)
   const x=f.x+(X-f.x)*r+travel*f.vx,y=f.y+(Y-f.y)*r+travel*f.vy
   // Front and back runs differ in projection and iridescence. Show a
   // foreshortened head at a turn, preserving the fine fork of the tail.
   // The derivatives change sign before the fish regroup. Facing the
   // pressure instead of the velocity would make them swim tail first.
   const burst=shoalEaseRate(drop*2.96)*2.96-shoalEaseRate((drop-.39)*1.36)*1.36+
    .78*(shoalEaseRate(lift*3.89)*3.89-shoalEaseRate((lift-.37)*1.33)*1.33)
   const ang=side*(76*cos(tide)*(high?.63:.52)+16.66*cos(s*.62+t*.98)+
    (76+i*.2)*burst)
   const pitch=8.3*cos(t*.83+s)+bend*27*burst+
    (27*cos(1.5*tide+side)-i*.22*alignment+24*level)*(high?.63:.52)
   const inv=1/sqrt(ang*ang+pitch*pitch+102+260*alignment*alignment)
   const ax=f.face+(ang*inv-f.face)*r,ay=f.rise+(pitch*inv-f.rise)*r
   const profile=min(1,abs(ax)*3.4+abs(ay)*1.7)
   const size=f.size*((.603+.134*z)*(1-.23*f.fade)*(1-r)+(.531+.045*z+.044*level)*r)
   const alpha=opacity*((.732+.204*z)*(1-.49*f.fade)*(1-r)+
    (.54+.12*z+.08*level+.085*alarm)*r)
   const k=Math.round(6+6*sin(f.tail+10.7*t+3.4*ease(drop)+4.5*ease(lift)))
   ctx.save();ctx.translate(x,shoalDepth(y))
   if(profile<1){
    ctx.globalAlpha=.83*alpha*(1-profile*profile)
    ctx.drawImage(art,13*w,h,w,h,-57*size,-20*size,114*size,40*size)
   }
   if(profile>.05){
    const sh=alpha*profile
    const flash=ease(.57+.29*sin(t*2.4-i*.014)+.27*z+.39*alarm)
    const light=sh*flash
    const angle=(ax<0?-1:1)*ay/sqrt(ax*ax+ay*ay+.02)
    ctx.transform(ax*size,ay*size,-angle*size,max(.24,sqrt(max(0,1-angle*angle)))*size,0,0)
    ctx.globalAlpha=(sh-light)/(1-light)
    ctx.drawImage(art,k*w,0,w,h,-44,-16,88,32)
    if(light>.01){
     ctx.globalAlpha=light
     ctx.drawImage(art,k*w,h,w,h,-44,-16,88,32)
    }
   }
   ctx.restore()
  }
 }
 ctx.restore()
}

function shoalEaseRate(x){
 return x<=0||x>=1?0:6*x*(1-x)
}

// Project the escape arc behind the upper light field and the reef lip.
// Apply this both sides of the handoff, even on the first fast ray pass.
function shoalDepth(y){
 if(y<153)return 153-(153-y)*44/(197-y)
 if(y>573)return 573+(y-573)*40/(y-533)
 return y
}

// Paint the tail peduncle and both lobes as one articulating silhouette.
// The small sheet is owned by this encounter, not retained by the gallery.
function silverFlanks(site){
 const [ink,back,sea,side,rim,pearl,warm]=[
  ['#082d43','#1b6071','#469b9d','#94e2d5','#e7ffe7','#f8ffed','#ffdf82'],
  ['#0c2a3b','#275268','#56959a','#a4dcd8','#def5e5','#fffde8','#ffdb84'],
  ['#17253f','#374568','#768a9b','#e9b89b','#ffebbc','#fffadf','#ffb64e'],
  ['#071830','#274877','#5a8cac','#88c6e8','#cbf2ff','#e7ffff','#ffe5ac']
 ][site]
 const sheet=document.createElement('canvas')
 sheet.width=176*14;sheet.height=64*3
 const g=sheet.getContext('2d')
 g.lineJoin='round';g.lineCap='round'
 function mark(d,col,line,width){
  const p=new Path2D(d)
  if(col){g.fillStyle=col;g.fill(p)}
  if(line){g.strokeStyle=line;g.lineWidth=width;g.stroke(p)}
 }
 function dot(x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,6.28319);g.fill()}
 for(let row=0;row<3;row++)for(let k=0;k<13;k++){
  g.setTransform(2,0,0,2,k*176+88,row*64+32)
  const flick=(k-6)*.64,base=flick*.33,X=-39+Math.abs(flick)*.56
  const light=row===2?warm:row===1?pearl:side
  const tint=g.createLinearGradient(0,-7,0,7)
  const tones=row===2?[back,sea,warm,pearl,rim]:row===1?[back,sea,side,pearl,side]:[ink,back,sea,side,sea]
  tones.forEach((c,i)=>tint.addColorStop([0,.27,.44,.68,1][i],c))
  if(k===0){
   // A real bow-on view during a turn. Keep body width and paired
   // pectorals visible when the long axis points into the painting.
   g.save();g.translate(13*176*.5,0)
   mark('M0 -4L-2 -11Q1 -10 2 -5M-3 0Q-8 0 -16 5Q-8 7 -3 4M3 0Q8 0 16 5Q8 7 3 4',sea,back,.7)
   mark('M-14 4Q-8 3 -3 1M14 4Q8 3 3 1',null,side,.9)
   mark('M0 -8C-8 -8 -7 7 0 8C7 7 8 -8 0 -8Z',tint,ink,.8)
   mark('M-3 -.3Q0 -1 3 -.3',null,ink,.61)
   dot(-4,-2,1.34,ink);dot(4,-2,1.34,ink)
   g.restore()
  }
  mark('M-7 -5Q-7 -8 -13 -10.7Q-4 -11 3 -6 M-11 3L-16 7L-4 5M7 5L2 9L13 6',sea,ink,.48)
  mark('M-24 '+(base-1)+'Q-32 '+(flick-7)+' '+X+' '+(flick-9)+'Q-36 '+(flick-5)+' -33 '+flick+'Q-34 '+(flick+4)+' '+(X+1)+' '+(flick+8.1)+'Q-31 '+(flick+6)+' -24 '+(base+1)+'Z',row===2?warm:sea,ink,.74)
  mark('M-29 '+(flick-1)+'L'+(X+.6)+' '+(flick-8.5)+'M-27 '+(flick+1)+'L'+(X+2)+' '+(flick+7),null,light,.97)
  mark('M-29 '+(base-1)+'C-13 '+(base-1)+' -4 -7.1 13 -7.5Q30 -8 38 -.3Q28 7.6 12 7C-6 6.4 -12 '+(base+1.8)+' -29 '+(base+1)+'Z',tint,ink,.74)
  mark('M-24 '+base+'Q-6 -3 9 -6.4Q24 -9 35 -2Q25 -5.7 12 -4.3Q-6 -2.5 -24 '+base,back)
  mark('M-18 '+(base+.2)+'Q7 -2 22 -1.1Q8 3.1 -18 '+(base+.2),light)
  mark('M-9 -3Q12 -9 22 -6.8M-21 1Q-11 2.6 -5 2.4',null,light,.83)
  mark('M22 -5Q16 -1 21 5Q17 4 17 1.3Q17 -3 22 -5',back)
  mark('M19 -.5Q16 4 5 4.7L13 .9Z',sea,back,.43)
  mark('M27 3.7L22 5.2L24 1M18 -.6Q11 .3 7 3.4',null,pearl,.75)
  mark('M31 .4Q35 1 38 -.3',null,ink,.8)
  dot(27.1,-1.46,2.64,light);dot(27.2,-1.45,1.94,ink);dot(27.7,-2.15,.55,pearl)
 }
 // Native-size mip for the narrow marks on the silver flank. Sampling a
 // subrectangle of a large sheet skips automatic mipmaps on some phones.
 const mid=document.createElement('canvas')
 mid.width=sheet.width/2;mid.height=sheet.height/2
 const m=mid.getContext('2d')
 m.imageSmoothingQuality='high'
 m.drawImage(sheet,0,0,mid.width,mid.height)
 // Small fish cross only 25 to 45 logical pixels in the distance.
 // Prefilter each frame once so individual fin rays cannot shimmer.
 const far=document.createElement('canvas')
 far.width=mid.width/2;far.height=mid.height/2
 const m2=far.getContext('2d')
 m2.imageSmoothingQuality='high'
 m2.drawImage(mid,0,0,far.width,far.height)
 return {sheet,mid,far}
}

function drawShoalDance(ctx,state,u,near,preview=null){
 if(preview&&state.refuge){
  ctx.save();ctx.globalAlpha=1
  drawShoalRefuge(ctx,state,preview,null)
  ctx.restore()
 }
 if(ctx.globalAlpha<.004)return
 const plates=state.paint||(state.paint=silverFlanks(state.site))
 const detail=ctx.canvas.width>1760
 const art=detail?plates.sheet:plates.mid
 const w=detail?176:88,h=detail?64:32
 const opacity=ctx.globalAlpha
 ctx.save()
 ctx.imageSmoothingQuality='medium'
 for(const group of state.shoals){
  if(!group.ready)continue
  for(const f of group.flock){
   if(f.returning||(f.depth>0)!==near)continue
   const z=f.depth,flash=f.bank+.24*f.wake
   const a=f.face,b=f.rise,s=Math.abs(a),dir=a<0?-1:1
   const iw=1/Math.sqrt(a*a+b*b+.02)
   const gold=group.light*Math.min(1,Math.max(0,(flash+.55)*2.4))
   const sheen=gold>0?gold:Math.min(0,Math.max(-1,(flash+.50+z*.45)*2.4))
   const row=sheen>=.99?2:sheen<=-.99?0:1
   const k=Math.round(6+6*Math.sin(f.tail))
   const scale=(.603+.134*z+.062*group.light)*f.grade*(1-.23*group.fade)
   ctx.save()
   const alpha=opacity*(.732+.204*z+.06*group.light)*(1-.49*group.fade)
   ctx.globalAlpha=alpha
   ctx.translate(f.x,shoalDepth(f.y))
   const profile=Math.min(1,s*4+Math.abs(b)*1.91)
   if(profile<1){
    ctx.globalAlpha=.83*alpha*(1-profile*profile)
    ctx.drawImage(art,13*w,row*h,w,h,-57*scale,-20*scale,114*scale,40*scale)
   }
   if(profile>.05){
    // Composite two washes at constant total opacity as a flank turns.
    const cover=alpha*profile,top=row===1?Math.abs(sheen)*cover:0
    ctx.globalAlpha=(cover-top)/(1-top)
    const pitch=dir*b*iw
    ctx.transform(a*scale,b*scale,-pitch*scale,Math.max(.2,s*iw)*scale,0,0)
    ctx.drawImage(art,k*w,row*h,w,h,-44,-16,88,32)
    if(top>.01){
     ctx.globalAlpha=top
     ctx.drawImage(art,k*w,sheen>0?2*h:0,w,h,-44,-16,88,32)
    }
   }
   ctx.restore()
  }
 }
 ctx.restore()
}
