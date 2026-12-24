// A Mobula birostris in oblique view. Local X runs from tail to mouth,
// Z across the disc and H down. The wing skeleton integrates material
// length, delaying both the distal rays and the trailing edge.
const drawManta=(()=>{
 const {sin,cos,abs,max,min,sqrt}=Math
 const inks=[
 ['#050f1c','#0d2639','#22445d','#507c8f','#82b8bc','#c4e4d8','#f3f2d6','#fff1bc','#65c6b6'],
 ['#071725','#10293e','#2c5065','#577987','#92b7bd','#c3dad9','#edeed7','#f6e3b7','#89c8c2'],
 ['#100f23','#192138','#384058','#6c6e85','#a49699','#dfc5ae','#fff1d1','#ffc487','#dc8b67'],
 ['#040e20','#10213f','#243b5b','#425f82','#7b9dbd','#adcfdb','#d5ebf0','#e9f7ff','#6bb3d4']]
 const depth=new Float64Array(37),rise=new Float64Array(37)
 const shapes=new Map()
 function shape(d){
   let v=shapes.get(d)
   if(!v){v=new Path2D(d);shapes.set(d,v)}
   return v
 }
 return function drawManta(ctx,x,y,width,seconds,direction,site,tilt=0,steer=null){
  if(!(width>0))return
  const c=ctx,t=seconds
  const [black,ink,deep,mid,light,foam,ice,sun,sea]=inks[site&3]
  const phase=2.37*t+.21*sin(1.31*t)+.16*sin(.47*t)
  const turn=sin(.54*t+.7)
  const bank=steer==null?.148+.486*turn:.32+.19*turn+steer*.63
  const swell=.68+.14*cos(.86*t)
  const s=width/784
  c.save()
  c.translate(x,y);c.rotate(tilt);c.scale(direction<0?-s:s,s)
  c.translate(39,0)
  c.lineJoin=c.lineCap='round'
  const opacity=c.globalAlpha
  const wash=(x,y,a,b,...colors)=>{
    const g=c.createLinearGradient(x,y,a,b)
    colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col))
    return g
  }
  const paint=(p,col,stroke,w=1)=>{
    if(typeof p==='string')p=shape(p)
    if(col){c.fillStyle=col;c.fill(p)}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}
  }
  const spot=(x,y,a,b,col,theta=0)=>{
    c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,theta,0,6.2831853);c.fill()
  }
  const proj=(x,z,h)=>[.725*x-.69*z,.083*x+z*bank+h]
  // A minute trailing curl arrives later at the filament than at the base.
  const tail=new Path2D(),glint=new Path2D()
  let right=[]
  for(let i=0;i<=23;i++){
    const q=i/23
    const tx=-160-440*q
    const ty=3+(steer||0)*q*q*263+q*(30*sin(phase*.6-4.1*q)+29*sin(.88*t-q*2.3))+11*q*q*cos(phase-q*6)
    const w=16*(1-q)**7+3.2*(1-q)+.71
    const p=proj(tx,-2,ty)
    if(!i){tail.moveTo(p[0],p[1]-w);glint.moveTo(p[0],p[1]-w*.5)}
    else{tail.lineTo(p[0],p[1]-w);glint.lineTo(p[0],p[1]-w*.5)}
    right.push([p[0],p[1]+w])
  }
  for(let i=23;i>=0;i--)tail.lineTo(...right[i])
  paint(tail,ink,black,.9)
  paint(glint,null,wash(-470,0,-148,0,light+'00',light+'af',mid),1.37)
  paint('M-107 -20 C-146 -39 -168 -62 -198 -48 Q-170 -44 -180 -26 Q-181 -13 -202 -6 Q-165 12 -129 4Z',wash(-181,-52,-150,2,mid,deep,black),ink,1)
  paint('M-119 -25 Q-161 -58 -195 -49 Q-158 -54 -154 -27 Q-147 -12 -119 -25',light+'58')
  paint('M-69 25 Q-186 28 -226 5 Q-200 1 -181 -23 L-101 -21Z',wash(-182,-25,-195,23,ink,mid,ink),ink)
  // Local span and chord. A curved leading edge progressively sweeps aft.
  function fin(d){
    const n=36
    depth[0]=0;rise[0]=-6
    for(let i=1;i<=n;i++){
      const u=(i-.5)/n
      const angle=phase+.064*d-1.95*u
      const beta=(steer||0)*d*.51+swell*(.37+.66*u)*(sin(angle)+.16*cos(angle*2))+.076
      rise[i]=rise[i-1]-9.77*sin(beta)
      depth[i]=depth[i-1]+d*12.3*cos(beta)
    }
    function mark(u,f){
      const i=min(35,(u*n)|0),q=u*n-i
      const z=depth[i]+(depth[i+1]-depth[i])*q
      const lead=197-164*u-110*u*u+33*sin(3.14159*u)
      const chord=374*(1-u)*(.914+.148*sin(3.56*u))
      const h=rise[i]+(rise[i+1]-rise[i])*q+
        (1-u)*(-19*sin(3.14*f)+6*(f-.5))+36*sin(3.14159*u)*(f-.45)*cos(phase-1.53*u)
      return proj(lead-f*chord,z,h)
    }
    const ribbon=(u0,u1,front,back)=>{
      const p=new Path2D(),steps=max(7,Math.ceil(33*(u1-u0)))
      for(let i=0;i<=steps;i++){
        const v=i/steps,a=mark(u0+(u1-u0)*v,front(v))
        if(!i)p.moveTo(...a);else p.lineTo(...a)
      }
      for(let i=steps;i>=0;i--){
        const v=i/steps;p.lineTo(...mark(u0+(u1-u0)*v,back(v)))
      }
      p.closePath();return p
    }
    const root=mark(.025,.3),tip=mark(1,0),elbow=mark(.58,.16)
    const facing=(tip[1]-root[1])*d
    const blend=max(0,min(1,.3-facing*.0042-bank*.48))
    const blade=ribbon(0,1,()=>0,()=>1)
    const start=mark(.2,0),end=mark(.2,1)
    paint(blade,wash(...root,...tip,deep,ink,ink,deep,ink))
    paint(blade,wash(...start,...end,mid+'92',deep+'0a',ink+'59',black+'83',black+'bf'))
    if(blend>.002){
      c.globalAlpha=opacity*blend
      paint(blade,wash(...root,...tip,light,ice,foam,light,deep))
      paint(ribbon(.08,.94,v=>.52+.05*sin(v*5),v=>.93-.26*v),wash(...root,...tip,foam+'a7',light+'54',deep+'36'))
    }
    c.globalAlpha=opacity
    paint(ribbon(0,1,v=>0,v=>.065+.21*v*v),wash(...root,...tip,mid+'78',light+'46',sea+'67',foam+'a5'))
    paint(ribbon(.09,.996,v=>.002,v=>.006+.018*sin(3.14*v)),wash(...root,...tip,foam+'4c',ice+'93',sun+'da'))
    paint(ribbon(.04,1,v=>.79+.08*sin(v*5.6),v=>1),wash(...root,...tip,black+'11',ink+'8f',ink+'5a'))
    paint(ribbon(.083,.987,v=>.96-.014*cos(v*9),v=>.971),light+'59')
    paint(ribbon(.22,.97,v=>.13+.23*v,v=>.13+.23*v+.15*sin(v*3.1415)),wash(...elbow,...tip,mid+'48',light+'30',foam+'14'))
    if(blend<.998){
      c.globalAlpha=opacity*(1-blend)
      paint(ribbon(.13,.46,v=>.067+.046*sin(v*4),v=>.071+.36*(1-v)**1.37+.028*sin(15*v)),wash(...root,...elbow,foam,light,mid+'69'))
      paint(ribbon(.16,.35,v=>.121+.025*sin(5*v),v=>.112+.24*(1-v)+.035*sin(v*12)),wash(...root,...elbow,ice,foam+'8e',light+'00'))
      paint(ribbon(.173,.33,v=>.33-.12*v,v=>.38-.16*v+.039*sin(9*v)),mid+'a8')
      paint(ribbon(.788,.997,v=>.103+.12*v,v=>.145+.41*sin(2.68*v)),wash(...elbow,...tip,mid+'00',light+'71',foam+'cf'))
      c.globalAlpha=opacity
    }
    for(let i=0;i<5;i++){
      const f=.32+.095*i,k=.45+.12*sin(i*3.41)
      paint(ribbon(.22+i*.041,.81+.029*i,v=>f-.19*v,v=>f-.19*v+(.013+.04*k)*sin(3.14159*v)),light+'22')
    }
    paint(ribbon(.035,.87,v=>.13+.075*sin(v*7),v=>.13+.075*sin(v*7)+.014*sin(3.14*v)),light+'45')
    const line=new Path2D()
    line.moveTo(...mark(.075,0))
    for(let i=4;i<=36;i++)line.lineTo(...mark(i/36,0))
    for(let i=35;i>=3;i--)line.lineTo(...mark(i/36,1))
    paint(line,null,ink+'ae',1.13)
  }
  fin(-1)
  lobe(-1)
  // Domed shoulder, thick head and arched throat.
  const core='M-172 -5 C-138 -25 -110 -42 -41 -56 Q-3 -65 34 -69 C88 -82 163 -65 202 -53 Q246 -36 236 3 C200 48 113 75 30 67 Q-88 59 -127 18 Q-142 5 -172 -5Z'
  paint(core,wash(-49,-76,-21,77,mid,deep,ink,deep,mid,foam),ink,1.1)
  const belly=max(0,min(1,.48-bank*1.76))
  c.save()
  c.clip(shape(core))
  c.translate(0,81-130*belly)
  paint('M-200 2 Q-81 6 8 -14 Q81 -37 158 -11 Q218 5 245 -6 L277 176 H-199Z',wash(0,-20,6,106,mid,light,ice,foam,mid))
  paint('M-166 0 Q-51 12 51 -17 Q100 -30 189 -4 C92 -12 111 -2 74 21 Q64 41 78 61 Q53 28 -45 20 Q-122 11 -166 0',foam+'75')
  c.globalAlpha=opacity*belly
  for(const [xx,yy,r] of [[-41,51,6],[-29,67,4.6],[-57,61,4.4],[-67,52,3.5],[-40,61,2.9],[-24,77,3.6]]){
    spot(xx-21,yy,r*.81,r*.42,ink+'a1',xx*.42)
  }
  // Five paired gill slits, curved across the moving ventral plate.
  for(let side of [-1,1]){
    for(let i=0;i<5;i++){
      c.save();c.translate(70-i*21+(side<0?44:0),56-3*sin(.81*i)+12*side)
      c.scale(.74,side*(.50+.21*sin(i*.62+.35)));c.rotate(.18)
      paint('M0 0 Q-17 15 -22 40 Q-26 14 0 0',deep+'bb')
      paint('M2 1 Q-10 9 -16 35 Q-12 14 2 1',ice)
      c.restore()
    }
  }
  c.restore()
  fin(1)
  c.save()
  c.globalAlpha=opacity*max(0,min(1,bank*3.5+.67))
  paint('M-152 -7 Q-47 -31 7 -16 Q91 -22 151 -34 Q164 -12 168 -2 Q120 28 52 24 Q-20 17 -50 20 Q-126 1 -152 -7',wash(-88,-31,-92,29,deep+'75',deep,ink,deep+'15'))
  paint('M-116 -14 Q-43 -39 -25 -30 Q60 -48 119 -47 Q46 -43 -1 -23 Q46 -34 90 -24 Q35 -28 3 -19 Q-56 -27 -116 -14',light+'25')
  c.translate(-6,bank*8-9)
  c.scale(1,.49+.67*bank)
  c.globalAlpha=opacity*min(1,max(0,bank*2.7+.35))
  paint('M-164 2 C-24 -49 94 -65 186 -47 Q251 -49 212 -9 Q160 -22 67 -10 Q13 -7 -164 2',wash(14,-57,33,6,mid+'49',deep,ink+'60'))
  paint('M-122 -4 Q-4 -38 116 -34 Q30 -35 -54 -9 Q10 -23 71 -15 C9 -8 -58 -9 -122 -4',light+'4c')
  paint('M-10 -28 Q77 -68 158 -46 L130 -42 Q103 -46 81 -35 Q70 -37 63 -36 Q41 -26 -10 -28 M-5 13 Q28 22 39 35 Q49 32 74 56 Q102 78 91 44 Q80 21 42 20 Q16 9 -5 13',wash(36,-58,67,49,mid,light,foam,light))
  paint('M-2 -29 Q90 -62 147 -51 Q35 -54 -2 -29 M31 24 Q44 19 62 37 Q45 25 31 24',foam+'92')
  paint('M-157 7 Q-17 -13 110 9 Q12 -7 -157 7 M-159 1 Q-75 -8 -57 -21 Q-64 -11 -98 -7',ice+'59')
  c.restore()
  // Far lobe rolls behind the buccal plate. The eyes stay outboard.
  function lobe(d){
    const q=phase*.64+.4*d
    c.save();c.translate(149-56*d,d*(bank*86+9)+1);c.rotate(-.086+.066*sin(q))
    c.scale(d===1?.99:1.01,.78+.12*cos(q))
    paint('M-18 -16 C4 -37 56 -19 78 -40 Q119 -80 150 -62 C117 -52 120 -20 79 3 Q25 34 -18 -16Z',wash(54,-61,84,17,deep,mid,ink,black),ink,1.15)
    paint('M-7 -12 C40 -3 62 -10 104 -50 Q119 -63 149 -62 C123 -52 124 -34 88 -8 Q36 22 13 10 M6 -24 Q35 -9 76 -33 Q49 -15 6 -24',wash(34,-9,99,-14,mid+'00',sea+'83',deep))
    paint('M53 10 Q94 -6 108 -42 Q120 -54 142 -61 Q111 -45 106 -28 Q83 -2 53 10',light+'cf')
    paint('M-9 -20 Q39 -19 73 -40 Q126 -81 150 -62 Q134 -65 109 -57 Q89 -59 71 -26 Q43 -12 -9 -20',wash(4,-15,140,-45,mid,light,foam,deep))
    paint('M51 -17 C84 -29 76 -50 122 -64 Q95 -59 83 -42 Q73 -21 51 -17',ice+'b7')
    c.restore()
  }
  c.save();c.translate(160,4);c.transform(1,-bank*.76-.115,0,1,0,0)
  c.scale(1,.81+.12*sin(phase*.63))
  paint('M-86 -17 Q-39 -28 0 -26 Q60 -30 85 -16 Q70 28 29 31 Q-49 38 -75 20 Q-93 1 -86 -17',wash(-10,-27,-9,34,deep,ink,black,mid))
  paint('M-71 -12 Q-24 -22 29 -15 Q48 -18 67 -13 Q44 3 11 7 Q-55 12 -71 -12',black)
  paint('M-73 10 Q-28 19 42 11 Q61 6 71 -5 Q47 23 8 20 Q-39 23 -73 10',wash(0,3,0,28,ink,light,mid))
  paint('M-97 -12 Q-69 -46 -2 -39 Q49 -36 92 -23 Q65 -22 58 -10 Q13 -15 -26 -16 Q-71 -14 -81 -3',wash(0,-42,0,-9,deep+'b6',ink,black))
  paint('M-45 -27 Q-21 -35 13 -24 Q-20 -31 -45 -27 M-31 22 Q28 19 42 14 Q27 22 -31 22',light+'7c')
  c.restore()
  lobe(1)
  c.save();c.translate(86,70*bank-2)
  paint('M-58 -12 C-20 -14 -1 -31 32 -12 Q41 8 17 15 Q-7 17 -53 4 Q-17 6 -10 -6',wash(0,-24,0,18,mid,deep,ink,light))
  spot(-12,-4,14,6.2,black,-.38)
  spot(11,-5,10,8.5,ink)
  spot(11,-5,6.1,5.5,'#a17b4e')
  spot(12,-5,4.55,4.75,black)
  spot(10,-7,1.5,1.3,foam,-.35)
  paint('M-8 -7 Q13 -27 25 -6 Q11 -20 -8 -7 M3 1 Q12 5 22 -5 Q16 6 3 1',light+'87')
  c.restore()
  c.restore()
 }
})();
