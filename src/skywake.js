// Far-field sea signs only. Paint after the sea, before the line, hull and HUD.
// The water level in each plate matches the sun uniforms in swell.js.
function drawSeaWeather(ctx,weather,clock,siteIndex){
 const g=ctx,night=siteIndex===3,mist=siteIndex===1
 const horizon=[334.5,368,368.55,376][siteIndex]
 const t=clock+siteIndex*1.17,wet=weather===1,windy=weather===2
 const {sin,cos,PI}=Math,tau=2*PI,alpha=g.globalAlpha
 const ink=night?'#b0dcf2':mist?'#173c4a':'#242638'
 const milk=night?'#b0e5ff':mist?'#f1fffa':siteIndex===2?'#edfffb':'#fff7dc'
 const foam=night?'#93d9ff':siteIndex===2?'#e1f1ff':'#d3fcf6'
 const off=siteIndex===1?865:1110
 g.save()
 g.lineCap='round'
 if(siteIndex===2&&weather!==0){
  const screen=g.createLinearGradient(0,horizon-8,0,810)
  screen.addColorStop(0,wet?'#23426c32':'#0d44673b')
  screen.addColorStop(.47,wet?'#0f425c67':'#094f731c')
  screen.addColorStop(1,wet?'#09384c74':'#14577a26')
  g.fillStyle=screen
  g.fillRect(0,horizon-8,1440,818-horizon)
 }

 // A cool wash passes above the horizon. The land, light and cloud contours
 // remain visible under it. Rain trails meet the sea at their own depth.
 if(wet){
  const drift=115*sin(.16*t)
  const sky=g.createLinearGradient(0,0,0,horizon+106)
  sky.addColorStop(0,night?'#0b1d37a8':'#10274cb0')
  sky.addColorStop(.52,night?'#14294c5e':'#223e6178')
  sky.addColorStop(.85,'#59829945')
  sky.addColorStop(1,'#6e9aa600')
  g.fillStyle=sky
  g.fillRect(0,0,1440,horizon+106)
  g.save()
  g.translate(drift,0)
  const shade=g.createLinearGradient(40,0,200,horizon)
  shade.addColorStop(0,'#15284483')
  shade.addColorStop(1,'#34567400')
  g.fillStyle=shade
  g.beginPath()
  g.moveTo(-160,0)
  g.lineTo(1600,0)
  g.lineTo(1600,40)
  g.bezierCurveTo(1287,7,1170,138,907,127)
  g.bezierCurveTo(760,121,729,178,560,164)
  g.bezierCurveTo(333,145,247,254,-160,195)
  g.closePath()
  g.fill()
  g.restore()
  // Three pens give separate values for distant streaks, near streaks
  // and the open rings left after impact. No per-frame random samples.
  for(let pen=0;pen<3;pen++){
   g.beginPath()
   const contact=pen===2
   for(let i=contact?0:pen;i<105;i+=contact?1:2){
    const z=(i*.381966+.19)%1
    const speed=.92+z*.45
    const c=t*speed+i*.74634+.192*sin(i*7.03)
    const u=c%1,hit=.65
    if((u>=hit)!==contact)continue
    const y=horizon+31+z*z*259
    const x=(i*419.71+Math.floor(c)*131.9+43*sin(i*23.87)+60)%1570-95
    if(contact){
     if(x>483&&x<942||y>593)continue
     const age=(u-hit)/(1-hit),r=(4+z*13)*Math.sqrt(age)
     const a=r*(.085+.081*z)
     g.moveTo(x-r,y)
     g.bezierCurveTo(x-r*.88,y+a,x+r*.35,y+1.6*a,x+r,y)
     if(age<.47){
      g.moveTo(x-r*.85,y-a*.3)
      g.quadraticCurveTo(x-r*.04,y-a*1.7,x+r*.46,y-a*.55)
     }
    }else{
     const h=(hit-u)*(y+32)/hit
     const angle=.27+.033*sin(t*.9)+.046*z
     const run=h*angle
     if(y-h>340&&x+run>471&&x+run<970)continue
     const d=Math.min(h,10+24*z)
     g.moveTo(x+run,y-h)
     g.lineTo(x+run-angle*d,y-h+d)
    }
   }
   g.globalAlpha=alpha*[.24,.41,.51][pen]
   g.strokeStyle=foam
   g.lineWidth=[.92,1.23,1.12][pen]
   g.stroke()
  }
 }

 if(windy){
  // Narrow, layered scud with a trailing curl. Drift is slower aloft
  // than on the nearby whitecaps. Keep the central light path open.
  const wash=g.createLinearGradient(0,0,0,horizon+125)
  wash.addColorStop(0,'#27295766')
  wash.addColorStop(.52,'#3e5d7943')
  wash.addColorStop(.85,'#728ab12e')
  wash.addColorStop(1,'#678c9300')
  g.fillStyle=wash
  g.fillRect(0,0,1440,horizon+125)
  g.fillStyle=milk
  for(let i=0;i<4;i++){
   const u=(t*(.059+.008*i)+i*.285)%1
   const w=225+87*cos(i*21.82),x=(i%2?809:-357)+564*u
   const y=horizon-112-i*36+6*cos(u*5+i)
   g.globalAlpha=alpha*.56*sin(PI*u)
   g.beginPath()
   g.moveTo(x-w,y+11)
   g.bezierCurveTo(x-w*.42,y+9,x-.36*w,y-8,x,y-5)
   g.bezierCurveTo(x+.35*w,y-2,x+.5*w,y-12,x+w,y-21)
   g.bezierCurveTo(x+.47*w,y-10,x+.32*w,y+2,x,y-2)
   g.bezierCurveTo(x-.38*w,y-5,x-.46*w,y+11,x-w,y+11)
   g.moveTo(x+w*.12,y+2)
   g.quadraticCurveTo(x+.38*w,y+3,x+w*.82,y-13)
   g.quadraticCurveTo(x+.4*w,y+5,x+w*.12,y+2)
   g.fill()
  }
  // Crosswind. Staggered groups leave a broken line of spindrift.
  // A dark, curling shoulder follows each crest under the white lip.
  for(let i=0;i<16;i++){
   const z=(i*.618034+.28)%1
   const phase=(t*(.29+.15*z)+i*.371+.13*sin(i*4.59)+.25)%1
   const strength=sin(PI*phase)
   const side=i%2
   const x=(side?879:-62)+(i*101.7+43+52*sin(i*17.33))%505+phase*129
   const y=horizon+22+139*z*z+phase*(8+12*z)+5*sin(t*1.9+i)
   const w=(54+120*z)*(1+.31*sin(i*11.2))*(.61+strength*.39)
   const h=(4+z*13)*strength*(1+.32*sin(2.6*t+i*17.49))
   const turn=w*.056*sin(i*6.942+1.23*t)
   const trail=i%3!==1?1:.15
   g.fillStyle='#163858'
   g.globalAlpha=alpha*(mist?.32:.2)*strength
   g.beginPath()
   g.moveTo(x-w,y+3+turn)
   g.bezierCurveTo(x-.29*w,y+2+turn,x-.27*w,y-h,x+.12*w,y-h)
   g.quadraticCurveTo(x+.4*w,y+2,x+w,y+1-turn)
   g.bezierCurveTo(x+.21*w,y+h*.9,x-.33*w,y+h*.18,x-w,y+3+turn)
   g.fill()
   g.globalAlpha=alpha*(mist?.84:night?.42:.52)*(.8+.58*z)*strength
   g.fillStyle=foam
   g.beginPath()
   g.moveTo(x-w,y+1+turn)
   g.bezierCurveTo(x-.45*w,y+turn,x-.32*w,y-h,x,y-h)
   g.quadraticCurveTo(x+.19*w,y-1.06*h,x+.36*w,y-.62*h)
   g.quadraticCurveTo(x+.25*w,y-.69*h,x+.16*w,y-.51*h)
   g.quadraticCurveTo(x+.09*w,y-.4*h,x+.08*w,y-.63*h)
   g.quadraticCurveTo(x+.02*w,y-.56*h,x-.02*w,y-.71*h)
   g.bezierCurveTo(x-.18*w,y-h,x-.41*w,y+2+turn,x-w,y+1+turn)
   if(i%3!==2){
    g.moveTo(x+.21*w,y-h*.44)
    g.quadraticCurveTo(x+.36*w,y-h*.65,x+.88*w,y-turn)
    g.quadraticCurveTo(x+.51*w,y-.22*h,x+.21*w,y-h*.44)
   }
   g.fill()
   g.globalAlpha*=.74
   g.strokeStyle=milk
   g.lineWidth=.85+z*.55
   g.beginPath()
   g.moveTo(x-w*.1,y-h*.92)
   g.quadraticCurveTo(x+w*.19*trail,y-h*1.32,x+w*.49*trail,y-h*1.29-.46*turn)
   if(i%2){
    g.moveTo(x-w*.56,y-h*.13+2+.58*turn)
    g.quadraticCurveTo(x-.38*w,y-.34*h+2+.24*turn,x-w*.27,y-.42*h+2)
   }
   g.stroke()
  }
 }

 // Banking terns circle a patch of feeding bait. During a shower one
 // descends below the others. At night only the surface disturbance shows.
 const school=off+68*cos(.39*t),level=horizon+37+5*sin(.86*t)
 if(!night){
  g.fillStyle=ink
  for(let i=0;i<(wet?6:3);i++){
   const a=t*(.53+.06*i)+i*1.94
   const lift=sin(5.6*t+1.86*i)*(.58+.42*cos(a))
   const dive=wet&&i===0?Math.max(0,cos(t*1.3))**6:0
   const x=school+(80+14*i)*cos(a)
   const y=level-(windy?67:122)-i*11+sin(a)*20+96*dive
   const w=13+4*cos(a*.81)+i*.61
   const bank=sin(a)*(.21+.19*dive)
   g.globalAlpha=alpha*(.65+.18*sin(a))
   g.beginPath()
   for(const d of [-1,1]){
    const delta=w*d
    const tip=y+w*(lift*.45+d*bank)
    const elbow=y+w*(-.23+lift*.17+d*bank*.57)
    g.moveTo(x,y+2)
    g.quadraticCurveTo(x+delta*.34,elbow+1.1,x+delta,tip)
    g.quadraticCurveTo(x+delta*.41,elbow-2,x,y)
   }
   g.fill()
  }
 }
 if(!windy){
  for(let i=0;i<(wet?5:2);i++){
   const u=(t*(wet?.38:.22)+i*.193)%1
   if(u>.45)continue
   const x=school+63*cos(i*2.9)+11*u,y=level+7*i
   const w=6+42*Math.sqrt(u),h=19*Math.max(0,1-u*5)
   g.strokeStyle=milk
   g.globalAlpha=alpha*.93*Math.min(1,u*22)*Math.min(1,(.45-u)*4.8)
   g.lineWidth=1.48
   g.beginPath()
   g.moveTo(x-w,y)
   g.quadraticCurveTo(x,y+4,x+w,y)
   g.moveTo(x-w*.73,y-.5)
   g.quadraticCurveTo(x,y-3,x+w*.81,y-.2)
   if(h>0){
    g.moveTo(x-6,y)
    g.quadraticCurveTo(x-8,y-h,x-13,y-h)
    g.moveTo(x-1,y)
    g.quadraticCurveTo(x+2,y-h*1.51,x+9,y-1.26*h)
   }
   g.stroke()
  }
 }
 g.restore()
}
