// One habitat owns the static paintings. No extra animation loop, clock or GL context.
function gardenSea(ctx,seconds,siteIndex){
  const f=gardenSea
  if(f.frame?.site!==siteIndex){f.release();f.frame=gardenPlate(siteIndex)}
  const a=f.frame,t=seconds,{sin,cos}=Math
  ctx.save()
  const alpha=ctx.globalAlpha
  ctx.drawImage(a.scene,0,0)
  const light=a.sun,drift=sin(t*.59)
  for(let j=0;j<3;j++){
    const u=t*(j===2?.46:.33)+j*2.29
    ctx.save()
    ctx.globalAlpha=alpha*(.79+.19*cos(u))*(j===0?.81:j===1?.58:.46)
    ctx.translate(light+176*(j-1)+33*sin(u),-3)
    ctx.transform((j===2?-1:1)*(.88+.23*cos(u)),0,a.tilt+.26*(j-1)+.053*sin(u*.72),1,0,0)
    ctx.drawImage(a.light,-263,0,526,685-37*j)
    ctx.restore()
  }
  // Currents shear the two specular folds at separate rates.
  ctx.globalAlpha=alpha
  ctx.drawImage(a.folds,-47+39*drift,0,1536,126+7*cos(t*.75))
  for(let i=0;i<3;i++){
    const q=i*2.3+t*(i===1?.63:.48)
    ctx.save()
    ctx.globalAlpha=alpha*(i===0?.47:i===1?.73:.38)*a.strength
    ctx.translate(717+42*sin(q),i===0?-21:624+5*cos(q))
    ctx.transform((i===2?-1:1)*(1+.072*sin(q*.8)),.004*cos(q),.52*sin(q*.93),1+.081*sin(q+.67),0,0)
    ctx.drawImage(a.caustic,-756,0,1512,i===0?107:229)
    ctx.restore()
  }
  for(let lane=0;lane<2;lane++){
    const dir=lane?-1:1, n=lane?9:13
    const base=((lane?526:1350)+t*(lane?21:33)+siteIndex*143)%2080-318
    const x=lane?1440-base:base, y=(lane?565:181)+16*sin(t*.41+lane)
    for(let i=0;i<n;i++){
      const q=i*2.731+siteIndex,side=lane?.89:1
      const xx=x-dir*(14*i+18*sin(q)+7*sin(q+t*.7))
      if(xx<-45||xx>1485)continue
      const yy=y+sin(q*.65)*30+13*sin(.51*t+i*.43)+8*cos(q*.93+t*.72)
      const s=side*(.46+.09*cos(q*1.6)+.075*sin(t*.54+q))
      ctx.save();ctx.translate(xx,yy)
      ctx.globalAlpha=alpha*(.27+.13*cos(q+.72*t))*(lane?.88:1)
      ctx.transform(dir*s*(1+.082*sin(t*5.8+q)),s*.078*cos(q+t*.58),0,s,0,0)
      ctx.drawImage(a.fry,-34,-12)
      ctx.restore()
    }
  }
  ctx.restore()
}
function gardenFront(ctx,seconds,siteIndex){
  const a=gardenSea.frame
  if(!a||a.site!==siteIndex)return
  for(let i=0;i<a.edge.length;i++){
    const b=a.edge[i],q=seconds*(.63+.062*i)+i*2.72
    ctx.save()
    ctx.translate(b.x,b.y)
    ctx.transform(b.d,.016*Math.sin(q*.7),b.range*(.067*Math.sin(q)+.029*Math.cos(1.67*q)),1+.018*Math.sin(q*.83),0,0)
    ctx.drawImage(b.art,-147,-b.art.height)
    ctx.restore()
  }
}
gardenSea.release=function(){
  const a=gardenSea.frame
  if(a){for(const art of a.pages)art.width=art.height=1;gardenSea.frame=null}
}
function gardenPlate(site){
  const {PI:pi,sin,cos,sqrt,pow,max,min}=Math,ta=pi*2
  const night=site===3,mix=(a,b,t)=>a+(b-a)*t,pages=[],edge=[]
  const [top,glow,middle,deep,haze,base,cap,rim,ink,ember,leaf,sun,tilt,strength]=[
    ['#2da5b1','#8bccab','#07828c','#0a4b62','#075765','#20696a','#90b58b','#fff0ab','#062d3e','#dd704c','#b9ca6b',977,-.49,1],
    ['#428f97','#88bca6','#186574','#083e53','#0d4b5b','#27686b','#91ad7c','#edf4bb','#051f31','#cd883b','#b1c96f',641,.31,.72],
    ['#ce6d55','#ffb670','#176380','#102e55','#0e3352','#355365','#a68477','#ffcf88','#081933','#f35d4a','#c8875f',486,.68,.68],
    ['#406487','#a4dffe','#1e4977','#092548','#123157','#265178','#7d98b5','#d3f5ff','#06152f','#bc91b9','#7fb1c4',1036,-.61,.52]
  ][site]
  function paper(w,h){
    const a=document.createElement('canvas')
    a.width=w;a.height=h;pages.push(a);return a
  }
  function set(a){
    const c=a.getContext('2d');c.lineCap=c.lineJoin='round';return c
  }
  const scene=paper(1440,810)
  let g=set(scene)
  function wash(y,h,...colors){
    const v=g.createLinearGradient(0,y,0,y+h)
    colors.forEach((c,j)=>v.addColorStop(j/(colors.length-1),c));return v
  }
  function halo(x,y,w,h,c){
    g.save();g.translate(x,y);g.scale(w,h)
    const grad=g.createRadialGradient(0,0,0,0,0,1)
    grad.addColorStop(0,c);grad.addColorStop(1,c.slice(0,7)+'00')
    g.fillStyle=grad;g.fillRect(-1,-1,2,2);g.restore()
  }
    function brush(d,c,w=0){
      const p=typeof d==='string'?new Path2D(d):d
      if(w){g.lineWidth=w;g.strokeStyle=c;g.stroke(p)}
      else{g.fillStyle=c;g.fill(p)}
      return p
    }
    // Water separates the successive spurs into lighter washes.
    const spur=new Path2D('M0 0 C42 9 64 -19 107 -16 Q134 -51 168 -49 C204 -72 214 -40 242 -57 Q272 -67 281 -72 C297 -108 321 -101 335 -96 Q362 -72 393 -79 Q409 -66 436 -61 C478 -39 460 -18 522 -21 Q545 -11 556 -12 Q610 21 648 55 L650 178 H0Z')
    function wall(x,y,u,v,power){
      g.save();g.translate(x,y);g.scale(u,v);g.globalAlpha=power
      brush(spur,wash(-110,131,haze,haze+'90',haze+'00'));g.restore()
    }
    if(site===0){
      wall(-95,-18,1.45,.66,.195)
      wall(1505,-39,-1.28,.52,.2)
    }else if(site===1){
      wall(-207,-72,1.61,1.15,.31)
      wall(1511,-90,-1.09,1.67,.32)
      wall(1489,-74,-.74,1.52,.27)
    }else if(site===2){
      wall(-122,-68,1.51,.52,.16)
      wall(1577,-115,-1.05,1.46,.29)
    }else{
      wall(-31,-42,.97,1.86,.47)
      wall(1589,-20,-1.54,1.53,.34)
      wall(1502,-102,-.84,1.11,.39)
    }
    // Keep strata continuous around each outcrop. Fine parallel strokes
    // describe the edge of the sunlit lip without a closed contour.
    const ledge='M-120 286 V40 C-72 34 -47 -3 -21 3 C-12 -4 0 -17 35 -13 Q77 -37 106 -23 C143 -27 136 -3 154 -2 Q160 10 181 9 C196 18 216 11 228 19 Q257 34 249 52 Q252 72 290 79 C314 78 323 101 351 96 Q383 95 403 127 C451 128 420 149 465 157 C498 157 504 175 549 204 L570 280Z'
    const plane='M-20 1 Q6 -12 35 -13 Q71 -35 106 -23 C135 -29 144 -3 149 -2 Q137 -5 125 -12 C89 -6 85 2 50 0 Q18 9 -7 13Z M164 12 Q204 10 228 20 Q247 31 239 33 Q194 30 187 37 L153 31Z'
    const strata='M-17 10 Q15 -2 31 1 Q76 4 109 -15 M66 9 Q94 0 125 -3 Q152 2 151 21 Q173 15 194 21 M140 33 Q179 38 191 32 Q230 27 242 43 M78 50 Q101 40 151 45 Q170 39 185 46 M195 49 Q238 44 245 62 Q254 71 269 77 M223 82 Q252 76 284 87'
    function headland(x,y,sx,sy,f){
      g.save();g.translate(x,y);g.scale(sx,sy);g.globalAlpha=f
      brush(ledge,wash(-25,164,base,ink,ink+'90',ink+'00'))
      brush(plane,wash(-32,74,cap+'83',base+'4e',rim+'40'))
      brush('M0 12 Q84 13 124 -10 Q101 -2 108 16 Q90 27 93 52 Q46 34 0 55Z M132 13 Q155 22 157 10 Q175 26 214 22 Q154 26 155 48Z M220 34 Q246 42 247 67 Q231 54 211 62Z',ink+'66')
      brush('M-30 21 C7 19 36 -10 63 -6 Q34 8 13 8 Q-15 22 -30 21 M122 1 Q135 -1 140 14 Q124 8 99 22 Q115 9 122 1 M135 44 Q193 27 225 41 Q166 40 135 44 M243 65 Q255 80 296 84 Q258 80 269 98 Q251 92 243 65 M296 94 Q334 83 350 102 Q321 95 296 94',base+'ac')
      brush(strata,cap+'49',1.04)
      brush('M1 0 Q31 -13 42 -12 Q86 -30 94 -24 M111 -20 Q138 -19 143 -8 M160 11 L185 13 Q194 17 218 17 M224 22 Q242 27 243 33',rim+'84',1.17)
      brush('M125 -4 C149 27 75 21 59 40 Q105 20 111 25 C86 36 95 43 46 50 Q79 42 81 35 L85 30 Q26 43 24 48 Q23 40 -3 39 C51 22 129 21 125 -4 M233 51 C193 57 185 72 170 75 C195 69 239 65 243 74 Q223 63 222 65Z',cap+'30')
      brush('M-25 64 C11 74 53 57 97 55 Q36 54 -25 60 M133 61 Q151 49 163 51 C146 56 142 59 133 61 M197 92 Q251 82 267 91 Q246 88 197 92 M298 85 Q313 94 320 99 Q310 90 298 85',base+'60')
      g.restore()
    }
    // The taper of a shell and its hinge share one ellipse of contact
    // with the sand. Cool ribs meet the warm edge of the outer valve.
    function scallop(x,y,angle,size){
      g.save();g.translate(x,y);g.rotate(angle);g.scale(size,size)
      g.fillStyle=ink+'4c';g.beginPath();g.ellipse(.5,-.9,17,3.7,0,0,ta);g.fill()
      brush('M-8 1 L-8 -4 Q-22 -8 -17 -14 Q-18 -20 -9 -20 Q-5 -25 0 -22 Q7 -25 11 -20 Q19 -20 18 -14 Q23 -9 12 -5 L6 -3 L7 1Z',wash(-22,24,rim+'b1',ember+'99',base+'bb'))
      const ribs=new Path2D()
      for(let j=-4;j<=4;j++){
        ribs.moveTo(0,-1);ribs.quadraticCurveTo(4.25*j,-15,j*4.2,-22+j*j*.56)
      }
      brush(ribs,rim+'96',.94);g.restore()
    }
    function fan(x,y,size,direction,highlight,alpha){
      g.save();g.translate(x,y);g.scale(direction*size,size);g.globalAlpha=alpha
      const coarse=new Path2D(),tips=new Path2D(),glaze=new Path2D()
      function stem(x,y,angle,l,level,seed){
        const p=level>2?coarse:tips,turn=angle*.83+.23*sin(seed*2.37)
        const X=x+sin(turn)*l,Y=y-cos(turn)*l
        p.moveTo(x,y);p.quadraticCurveTo(x+sin(angle)*l*.72,y-cos(angle)*l*.72,X,Y)
        if(level<2){glaze.moveTo(.53*x+.47*X,.53*y+.47*Y);glaze.lineTo(X,Y)}
        if(level>0){
          stem(X,Y,turn+.36+.22*sin(seed),l*(.77+.125*sin(seed*.83)),level-1,seed*1.56+1.1)
          stem(X,Y,turn-.41+.21*cos(seed*1.29),l*(.78+.106*cos(seed)),level-1,seed*1.39+3.7)
        }
      }
      const bend=sin(11*size+x*.023)
      g.transform(1,.12*bend,-.27*bend,.9+.16*cos(x*.1),0,0)
      for(let i=0;i<5;i++)stem(0,0,(i-1.94)*.48+.15*bend,32+10*sin(size*8+i*.76),5,i*1.27+size+.01*x)
      brush(coarse,ink+'8c',3.95)
      brush(coarse,wash(-120,118,highlight,ember,ink),2.45)
      brush(tips,wash(-128,132,highlight,ember,ember+'76'),1.28)
      brush(glaze,rim+'96',.62)
      brush('M-21 2 Q-11 -5 5 -2 Q14 -6 26 4 Q-5 7 -21 2',ink+'b2')
      brush('M-17 1 Q1 -2 -4 -19 Q-1 -8 3 -14 Q1 -3 14 -2 Q-4 0 -17 1',base+'c1')
      g.restore()
    }
    // Each blade has a lit face, a folding return and a fine midrib.
    function blade(x,y,dx,h,curl,w,phase){
      const left=[],right=[],ridge=[],r=1/sqrt(dx*dx+h*h)
      const n=23,fold=sin(phase+1.4)
      for(let i=0;i<=n;i++){
        const q=i/n,d=sin(pi*q)
        const curve=d*curl*(.65+.49*sin(6.1*q+phase)+.22*sin(10*q+phase))
        const X=x+dx*q+h*r*curve
        const Y=y-h*q+dx*r*curve
        const half=w*pow(max(0,d),.78)*(.66+.34*cos(8.9*q+phase)+.061*cos(25*q+phase))
        const nx=half*h*r,ny=half*dx*r,twist=.83*sin(9*q+phase)
        left.push([X-nx,Y-ny]);right.push([X+nx,Y+ny]);ridge.push([X+twist*nx,Y+twist*ny])
      }
      function curve(points){
        const p=new Path2D()
        p.moveTo(...points[0])
        for(let i=1;i<points.length;i++){
          const b=points[i],c=points[i+1]||b
          p.quadraticCurveTo(b[0],b[1],(b[0]+c[0])*.5,(b[1]+c[1])*.5)
        }
        return p
      }
      const blade=curve(left.concat(right.reverse()))
      brush(blade,wash(y-h,h,fold<-.21?cap:leaf,base,ink))
      brush(curve(ridge.concat(right)),wash(y-h,h,rim+'b3',leaf+'75',base+'55',ink+'55'))
      brush(curve(ridge),rim+'66',.72)
      if(h>91)brush(curve(left.slice(12)),rim+'7a',.96)
    }
    function bed(x,y,h,n,fanout,phase){
      g.save();g.translate(x,y);g.scale(fanout*.63,8)
      const shade=g.createRadialGradient(0,.15,.16,0,0,1)
      shade.addColorStop(0,ink+'db');shade.addColorStop(1,ink+'00')
      g.fillStyle=shade;g.fillRect(-1,-1,2,2);g.restore()
      for(let j=0;j<n;j++){
        const u=j/(n-1),f=phase+j*3.81
        blade(x+(u-.5)*fanout*.99,y+6*sin(f),fanout*(u-.53)+14*cos(f),
          h*(.48+.21*sin(f)+.3*sin(pi*u)),h*.19*sin(f*1.73),h*(.038+.014*cos(f)),f)
      }
    }
    function kelp(x,y,h,rake,n){
      const stem=new Path2D()
      stem.moveTo(x,y);stem.bezierCurveTo(x-.38*rake,y-h*.4,x+rake*.76,y-h*.61,x+rake,y-h)
      brush(stem,wash(y-h,h,cap,base,ink),3.1);brush(stem,leaf+'bb',.77)
      for(let i=0;i<n;i++){
        const u=(i+.42)/n,sign=i%2===0?1:-1
        const v=1-u,dx=rake*u*(-1.14*v*v+2.28*u*v+u*u),dy=h*u*(1.2*v*v+1.83*u*v+u*u)
        const len=h*(.253-.138*u+.055*sin(i*1.7))
        const twist=i*2.54+x*.14
        g.beginPath();g.ellipse(x+dx,y-dy-3,1.63,4.1,.41*sign,0,ta);g.fillStyle=leaf+'aa';g.fill()
        blade(x+dx,y-dy,sign*len*(.48+.18*sin(twist))+rake*.18,len*(.74+.39*u+.16*cos(twist)),sign*len*.22,10+3.45*sin(twist),twist)
      }
      g.save();g.translate(x,y)
      brush('M-25 0 C-12 2 -4 -4 0 -14 Q1 -1 17 1 L2 0 Q-15 -2 -25 0',leaf+'bf')
      g.restore()
    }
    // An eroded bridge, with the arch resting on two separate buttresses.
    function arch(x,y,u,v,a){
      g.save();g.translate(x,y);g.scale(u,v);g.globalAlpha=a
      const shape='M-32 89L-32 -216 Q-7 -266 12 -263 Q38 -265 52 -301 C99 -336 131 -288 153 -290 Q165 -277 195 -267 Q226 -241 219 -184 C232 -154 209 -110 250 -86 C251 -64 302 -66 306 -37 Q326 -15 359 -6 Q402 2 438 48 Q463 85 542 111 L85 100 Q91 4 159 -45 Q179 -65 175 -92 Q190 -112 178 -146 C177 -191 163 -220 134 -224 Q119 -217 90 -217 C72 -203 56 -178 59 -141 Q53 -91 76 -70 C86 -61 111 -55 113 -32 Q114 -15 135 -6 Q136 7 184 14 L237 103Z'
      halo(107,-144,132,188,glow+'51')
      brush('M24 -54 Q58 -80 77 -89 Q96 -118 99 -122 Q116 -129 120 -115 Q137 -123 143 -108 C160 -104 153 -88 190 -94 L204 -27 Q135 -43 24 -32',wash(-136,94,deep+'28',ink+'8c',ink+'00'))
      brush('M49 -105 L105 -221 Q120 -232 136 -225 L49 -105 M73 -90 L143 -219 L145 -212Z',wash(-227,151,glow+'3c',glow+'00'))
      brush(shape,wash(-308,381,base,haze,ink,deep+'00'))
      brush('M0 -247 Q42 -269 47 -264 Q91 -292 168 -273 Q109 -275 99 -263 C91 -253 61 -269 56 -228 Q67 -249 47 -174 Q48 -240 0 -222 M182 -178 Q197 -130 185 -88 Q229 -77 197 -64 Q221 -95 263 -60 Q227 -102 218 -104 Q195 -115 207 -169 Q195 -159 182 -178',base+'86')
      brush('M51 -254 C34 -231 47 -203 27 -193 C62 -214 38 -223 68 -247 Q58 -234 63 -224 C57 -247 118 -257 121 -261 Q72 -269 51 -254 M209 -215 Q198 -193 206 -168 Q213 -173 209 -215 M225 -101 Q235 -78 243 -80 Q206 -97 204 -108 M249 -49 Q272 -58 330 -22 Q275 -47 249 -49',cap+'4a')
      brush('M7 -264 Q39 -269 51 -300 Q88 -331 150 -291 Q104 -303 99 -276 L47 -260 Q8 -215 7 -201 M154 -285 Q229 -265 214 -189 Q197 -246 182 -250 M234 -99 Q264 -74 281 -71 Q254 -65 242 -47',cap+'60')
      brush('M68 -181 Q92 -223 128 -217 C153 -238 178 -182 180 -153 Q189 -195 160 -237 Q123 -262 102 -249 M206 -104 Q210 -30 153 -22 C197 -54 168 -84 191 -106',ink+'a1')
      brush('M17 -267 Q37 -275 50 -300 Q75 -319 96 -310 M139 -294 Q154 -286 176 -277 M186 -256 Q201 -246 201 -222 M191 -139 Q191 -92 177 -68 M238 -96 Q260 -74 285 -70',cap+'a4',1.7)
      g.restore()
    }
    function table(x,y,size,hue){
      g.save();g.translate(x,y);g.scale(size,size)
      halo(2,32,97,17,ink+'a6')
      brush('M-94 40 C-79 42 -71 28 -50 29 Q-32 38 -28 28 C-3 15 9 31 22 27 Q38 25 45 32 Q65 30 98 48 Q-7 66 -94 40',wash(26,26,base,ink,ink+'00'))
      for(let j=0;j<7;j++){
        const dx=41*cos(j*3.52),dy=-j*10,k=.9+.23*sin(j*2.1)-j*.072
        g.save();g.translate(dx,dy);g.rotate(.07*sin(j*17+x));g.scale(k,k)
        brush('M-68 -12 Q-52 8 -13 10 Q12 20 8 34 L34 34 Q6 16 35 10 Q61 4 75 -9',wash(-10,40,hue,ink,base))
        brush('M-68 -12 Q-66 -22 -38 -20 Q-20 -26 7 -23 Q52 -27 58 -18 Q81 -18 75 -9 Q62 2 16 -3 Q-4 0 -14 -3 Q-55 2 -68 -12',wash(-24,27,cap,hue,ember,base))
        const crown=new Path2D()
        for(let q=-7;q<=7;q++){
          crown.moveTo(q*9,-8-4*sin(q*1.65))
          crown.quadraticCurveTo(q*7,-4,q*.9,17)
        }
        brush(crown,hue+'70',.91)
        brush('M-67 -11 Q-54 -1 -13 -5 Q0 -2 23 -5 Q62 0 75 -10',rim+'99',1.12)
        g.restore()
      }
      g.restore()
    }
    g.fillStyle=wash(0,810,top,middle,deep,deep,haze)
    g.fillRect(0,0,1440,810)
    halo(sun+tilt*148,92,935,680,glow+'94')
    halo(sun,0,515,253,glow+'d5')
    halo(sun,12,244,106,rim+'df')
    halo(709,644,622,321,(night?'#426898':'#58c3b9')+'52')
    halo(33,305,420,770,ink+'89')
    halo(1421,479,481,739,ink+'93')
    // Water-column perspective. Vary the cuts and massing of the distant cliffs.
    wall(-107,[527,594,511,594][site],1.32,1.17,.32)
    wall(1526,[561,631,618,579][site],-.97-.27*site,1.27,.41)
    wall(-260,610,1.89-.14*site,.89,.5)
    if(site===0){
      arch(1453,614,-1.1,.96,.54)
      headland(-74,460,1.36,1.47,.35)
      for(const x of [29,109,174])kelp(x,665,203+72*cos(x),42,10)
    }else if(site===1){
      arch(-82,613,1.67,1.31,.56)
      g.globalAlpha=.17
      for(const x of [1232,1262,1185,1315,1210,247,221,164,194,292,1346,1406])
        kelp(x,646,438+167*sin(x),46*sin(x*.53),22)
      g.globalAlpha=1
    }else if(site===2){
      arch(1499,566,-1.39,1.03,.51)
      headland(-78,446,1.49,1.46,.57)
      headland(1614,538,-1.79,1.23,.49)
      table(139,518,.73,base)
    }else{
      arch(-48,623,1.39,1.39,.94)
      arch(1478,601,-1.09,.92,.43)
      headland(1628,434,-1.49,1.82,.5)
    }
    halo(710,541,711,244,(night?'#366496':'#62bdbc')+'31')
    // The lower shelf is a curved, shallow patch of sand. Dunes get shorter
    // toward the vanishing line, with the brightest face under the key light.
    const sand='M-5 551Q204 575 356 624 C543 657 871 666 1120 615 Q1237 574 1442 535 V824 H-5Z'
    brush(sand,wash(595,228,base+'08',cap+'51',cap+'8a',ink+'88'))
    halo(712,726,607,133,site===0?'#f8da8899':cap+'45')
    brush('M278 671 C508 619 823 710 1058 639 Q888 691 756 679 Q528 648 278 671 M330 701 Q513 683 736 718 Q431 692 330 701 M459 781 C535 759 805 788 1065 731 Q813 775 744 771 Q617 758 459 781',rim+'34')
    for(let j=0;j<25;j++){
      const q=(j+.3)/25,x=742+369*sin(j*3.854),y=654+171*q*q+sin(j*1.6+site)*10,w=50+q*135+61*sin(.73*j)
      const d=new Path2D()
      d.moveTo(x-w,y);d.bezierCurveTo(x-w*.36,y-11*q,x-w*.34,y+8*q,x+w,y-2)
      d.quadraticCurveTo(x-w*.44,y+3+9*q,x-w,y)
      brush(d,j%3?rim+'20':ink+'24')
    }
    if(site===0){
      headland(1543,530,-1.2,1.43,.71)
      headland(-128,588,1.58,1.03,.83)
      bed(224,664,131,13,114,1.9);scallop(441,709,.16,.84);scallop(476,716,-.15,.5)
      scallop(1036,748,.08,1.14);scallop(1069,735,-.26,.48);scallop(1090,742,.32,.38)
      fan(1331,558,1.28,-1,'#ff9971',.93)
      kelp(84,517,293,26,15)
    }else if(site===1){
      headland(1491,337,-1.15,2.7,.89)
      headland(-67,520,1.54,1.2,.89)
      kelp(109,555,419,-32,15);kelp(1301,654,504,42,20)
      fan(1243,629,.83,-1,'#f19968',.87)
      table(118,556,.93,ember)
    }else if(site===2){
      headland(1441,478,-1.11,1.67,.97)
      fan(1371,493,1.28,-1,'#ffa864',.97)
      fan(164,568,1.22,1,'#ff9862',.93)
      headland(-92,569,1.38,1.64,.89)
      table(175,629,1.09,ember);table(1343,531,.78,ember)
      fan(1136,688,.48,-1,'#fab485',.85)
    }else{
      headland(-71,609,1.49,1.67,.93)
      headland(1521,521,-1.46,1.97,.89)
      fan(1305,578,1.48,-1,'#b5e9ff',.86)
      fan(160,646,.88,1,'#b1dcee',.87);table(1227,628,.68,cap)
    }
    headland(-29,673+13*sin(site*1.8),1.5-.071*site,1.05,.99)
    headland(1524,648+11*site,-1.74-.09*site,1.25,.99)
    bed(271,753,85,17,98,.75);bed(1149,733,71,11,75,1.28)
    g.fillStyle=wash(634,181,ink+'00',ink+'19',ink+'71')
    g.fillRect(0,634,1440,181)
    function sprig(x,y,d,height,range,fn){
      const art=paper(298,height)
      g=set(art);g.translate(147,height-14)
      fn();edge.push({x,y,d,art,range})
    }
    if(site===0){
      sprig(56,714,1,335,.9,()=>fan(0,-13,1.23,1,'#f59b52',.96))
      sprig(1357,743,-1,343,.93,()=>kelp(1,0,264,12,13))
    }else if(site===1){
      sprig(1374,706,-1,692,.82,()=>kelp(0,0,573,-34,22))
      sprig(64,706,1,674,.72,()=>kelp(0,0,537,12,18))
    }else{
      sprig(94,806,1,264,.39,()=>fan(0,-7,1.11,1,night?'#92c9fe':'#ffa46d',.96))
      sprig(1369,801,-1,279,.44,()=>fan(0,-6,1.22,1,night?'#bdd8f1':'#ff785a',.96))
    }
    sprig(84,847,1,320,.88,()=>bed(0,-15,[248,216,168,189][site],13,115,.59+site*1.6))
    sprig(1377,851,-1,364,.84,()=>bed(0,-8,[311,279,154,178][site],16,108,2.82+site*1.2))
    const fry=paper(68,24)
    g=set(fry)
    brush('M3 3 Q15 11 21 10 Q34 4 48 6 Q57 5 64 12 Q58 20 44 18 Q31 19 21 13 Q14 14 3 20 L8 12Z M27 9 L30 3 L37 6 M35 18 L30 21 L28 16',wash(4,16,ink,ink,cap))
    brush('M15 11 Q44 0 62 10 Q46 6 15 11',rim+'b3')
    // Tapered ripples seen from below. Long wave folds share one focal point.
    const folds=paper(1536,134)
    g=set(folds)
    for(let j=0;j<41;j++){
      const p=new Path2D(),u=j/41,x=723+729*sin(j*2.57),y=u*99,w=279+177*cos(j*3.16)+66*sin(j*2.31)
      const f=j*3.61+site*1.68,h=27-17*u
      const wave=x=>y+h*(.61*sin(x*.017+f)+.53*sin(x*.0068-f)+.14*cos(x*.027+f*.71))
      p.moveTo(x-w,wave(x-w))
      for(let i=1;i<=55;i++){
        const a=x+w*(i/27.5-1)
        p.lineTo(a,wave(a))
      }
      for(let i=54;i>=0;i--){
        const a=x+w*(i/27.5-1)
        p.lineTo(a,wave(a)+h*sin(pi*i/55)*(.33+.46*sin(a*.023+f)))
      }
      const lum=1-min(1,Math.abs(sun+48-x)/860)
      g.globalAlpha=(.14+.31*lum)*(1-u*.76)
      brush(p,j%3===0?middle:(j%4?glow:rim))
    }
    // Narrow transmission highlights appear under the sun, parallel to the broad folds.
    halo(sun+41,4,241,68,rim+'d3')
    for(let j=0;j<17;j++){
      const x=sun+48+225*sin(j*1.86),y=7+57*sin(j*3.27),h=5+7*sin(j*.72),w=183+112*cos(j*2.24)
      const p=new Path2D()
      p.moveTo(x-w,y-h)
      p.bezierCurveTo(x-w*.17,y+h*3,x+w*.48,y-h*.34,x+w,y+h)
      p.bezierCurveTo(x+w*.41,y-h*.56,x-w*.25,y+h*2.35,x-w,y-h)
      g.globalAlpha=.49+.32*cos(j)
      brush(p,rim)
    }
    g.globalAlpha=1
    const light=shaftSheet(),caustic=lensSheet()
    return {site,scene,sun,tilt,strength,light,folds,fry,caustic,edge,pages}
  function shaftSheet(){
    const art=paper(424,326)
    art.width=424;art.height=326
    const g=art.getContext('2d')
    const c=night?'157,205,255':site===2?'255,183,131':site===1?'186,234,251':'253,246,188'
    for(const [x,w,strength] of [[5,89,.1],[84,36,.16],[117,140,.23],[157,29,.22],[205,121,.118],[313,56,.16],[376,37,.077]]){
      const band=g.createLinearGradient(x,0,x+w,0)
      band.addColorStop(0,'rgba('+c+',0)')
      band.addColorStop(.42,'rgba('+c+','+strength+')')
      band.addColorStop(1,'rgba('+c+',0)')
      g.fillStyle=band;g.fillRect(x,0,w,326)
    }
    // Fine cores travel with the broad penumbra; one cached pass per palette.
    for(const [x,w] of [[47,28],[97,5],[116,15],[143,31],[166,6],[177,11],[223,34],[277,23],[328,11]]){
      const beam=g.createLinearGradient(x,0,x+w,0)
      beam.addColorStop(0,'rgba('+c+',0)')
      beam.addColorStop(.58,'rgba('+c+',.142)')
      beam.addColorStop(1,'rgba('+c+',0)')
      g.fillStyle=beam;g.fillRect(x,0,w,326)
    }
    const fade=g.createLinearGradient(0,0,0,326)
    fade.addColorStop(0,'#ffffff');fade.addColorStop(.4,'#ffffff91');fade.addColorStop(1,'#ffffff00')
    g.globalCompositeOperation='destination-in';g.fillStyle=fade;g.fillRect(0,0,424,326)
    return art
  }
  function lensSheet(){
    const art=paper(884,172)
    art.width=884;art.height=172
    const g=art.getContext('2d')
    // Project a sloping wave surface onto the sand once per palette.
    // Caustic folds occur where the projected area changes sign.
    const sheet=new Path2D(),cols=104
    let prev=new Float32Array(cols*3),next=new Float32Array(cols*3),lineCount=0
    for(let j=0;j<=45;j++){
      const y=j*.112-.43
      for(let i=0;i<cols;i++){
        const x=i*.11-.67,o=i*3
        const p=3.83*x+1.28*y,q=-1.16*x+4.05*y+1,r=5.24*x-3.78*y+.38
        const c=.227*cos(p),d=.226*cos(q),e=.063*cos(r)
        const xx=1+3.83*c+.332*d+5.24*e,yy=1+.428*c+4.05*d+2.73*e
        const xy=1.28*c-1.16*d-3.78*e
        const across=x+.227*sin(p)-.0647*sin(q)+.063*sin(r)
        const depth=y+.076*sin(p)+.226*sin(q)-.0455*sin(r)
        next[o]=89*(across+.174*cos(depth*3.4-.88*across)+.11*sin(across*2.45+depth))
        next[o+1]=depth*(27+depth*4)+8.6*sin(across*2.89+.94*depth)+4.6*cos(across*4.85-1.53*depth)
        next[o+2]=xx*yy-xy*xy
        if(!i||!j)continue
        lineCount=0
        edgePoint(prev,o-3,prev,o);edgePoint(prev,o,next,o)
        edgePoint(next,o,next,o-3);edgePoint(next,o-3,prev,o-3)
      }
      const row=prev;prev=next;next=row
    }
    function edgePoint(u,x,v,y){
      const p=u[x+2],q=v[y+2]
      if((p<0)===(q<0))return
      const f=p/(p-q),px=mix(u[x],v[y],f),py=mix(u[x+1],v[y+1],f)
      if(lineCount++%2)sheet.lineTo(px,py)
      else sheet.moveTo(px,py)
    }
    g.strokeStyle=['#fff7ad','#d0ffff','#ffe1a5','#89c6ff'][site]
    g.lineJoin=g.lineCap='round'
    for(const [w,k] of [[11,.038],[4,.083],[1.8,.155],[.81,.312]]){
      g.globalAlpha=k;g.lineWidth=w;g.stroke(sheet)
    }
    const edge=g.createLinearGradient(0,0,0,172)
    edge.addColorStop(0,'#ffffff00')
    edge.addColorStop(.33,'#ffffffcd')
    edge.addColorStop(.60,'#ffffffd1')
    edge.addColorStop(1,'#ffffff00')
    g.globalAlpha=1;g.globalCompositeOperation='destination-in';g.fillStyle=edge;g.fillRect(0,0,884,172)
    const banks=g.createLinearGradient(0,0,884,0)
    banks.addColorStop(0,'#ffffff00');banks.addColorStop(.26,'#ffffff')
    banks.addColorStop(.7,'#ffffff');banks.addColorStop(1,'#ffffff00')
    g.fillStyle=banks;g.fillRect(0,0,884,172)
    return art
  }
}
