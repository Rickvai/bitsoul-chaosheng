// Full-bleed ink-and-colour handscroll. Each species uses its intact atlas cell.
function drawScroll(ctx,siteIndex,pair=null){
  const c=ctx,j=siteIndex,port=ports[j],{sin,cos,PI}=Math
  const [paper,edge,water,reed,stone,sky,sun,verse]=[
    ['#fffbef','#f0e5cd','#518982','#536947','#2e534f','#d39a63','#da6341','一湾春水入朝霞'],
    ['#fcfaee','#ece7ce','#628579','#566b48','#314b49','#c69258','#cb7644','隔岸松风听晚潮'],
    ['#fff8ea','#f2e0c6','#538295','#6c6243','#34485a','#de964e','#db522f','余霞半落水天开'],
    ['#f9f8ef','#e1e5dd','#59798f','#566864','#2a4252','#a09872','#a28661','海上潮平月满船']
  ][j]
  const soot='#1a3230',red='#a92d20'
  c.save()
  c.lineJoin=c.lineCap='round'
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high'
  function paint(path,col,w=0){
    const p=typeof path==='string'?new Path2D(path):path
    if(w){c.lineWidth=w;c.strokeStyle=col;c.stroke(p)}
    else{c.fillStyle=col;c.fill(p)}
  }
  function wash(x,y,a,b,...colors){
    const g=c.createLinearGradient(x,y,a,b)
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
  }
  function pool(x,y,w,h,col){
    c.save();c.translate(x,y);c.scale(w,h)
    const g=c.createRadialGradient(0,0,0,0,0,1)
    g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00')
    c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
  }
  function disc(x,y,r,color){
    c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,PI*2);c.fill()
  }
  function at(x,y,s,d,theta,fn){
    c.save();c.translate(x,y);c.rotate(theta);c.scale(d*s,s)
    fn();c.restore()
  }
  function mountain(x,y,u,v,a){
    c.save();c.translate(x,y);c.scale(u,v);c.globalAlpha=a
    const coast='M-20 32 V-59 Q16 -53 41 -72 C82 -85 104 -133 130 -125 Q152 -133 176 -102 Q201 -106 219 -84 C252 -73 272 -37 302 -56 Q340 -73 362 -51 Q381 -53 403 -25 Q427 -15 446 -21 Q474 -38 490 -33 Q507 -41 545 -17 Q564 -19 600 -8 L681 9 V32Z'
    paint(coast,wash(0,-128,0,15,stone,water,water+'00'))
    paint('M22 -55 Q56 -65 90 -93 Q110 -124 135 -125 L122 -99 Q111 -88 102 -61 Q108 -83 119 -106 Q94 -77 91 -56 L84 -69 M146 -115 Q165 -106 177 -83 Q194 -102 231 -63 Q193 -81 188 -61 Q169 -78 146 -115 M258 -30 Q311 -58 331 -59 Q302 -43 285 -22',stone+'93')
    paint('M-10 -45 Q60 -43 121 -96 Q112 -67 63 -30 M139 -99 Q178 -84 192 -45 L158 -68 Q178 -46 188 -30 M335 -66 Q386 -34 397 -23 Q358 -29 335 -66',paper+'67')
    c.restore()
  }
  function pine(x,y,s){
    at(x,y,s,1,0,()=>{
      paint('M-3 1 Q9 -7 3 -22 Q-2 -31 5 -36 Q12 -41 10 -49 Q16 -38 9 -34 Q1 -28 7 -17 Q14 -2 7 1 M4 -18 Q-4 -21 -7 -28 L-18 -30 Q-6 -30 5 -23 M7 -27 L24 -36 L34 -37 Q14 -32 6 -24',stone)
      for(const [a,b,w] of [[-13,-31,15],[24,-38,18],[6,-44,17],[11,-52,13]]){
        const p=new Path2D()
        p.moveTo(a-w,b)
        for(let k=1;k<15;k++){
          const t=k/15
          p.lineTo(a+(2*t-1)*w,b-(7+2*sin(k*2.11))*sin(PI*t))
        }
        p.quadraticCurveTo(a,b+2,a-w,b);paint(p,stone+'cf')
      }
    })
  }
  // The high bank, receding ridges and a single sail dissolve at the water line.
  c.fillStyle=wash(12,-140,340,944,edge,paper,paper,edge);c.fillRect(0,0,1440,810)
  const sx=[418,341,460,381][j],sy=[90,105,105,86][j]
  pool(sx,sy,363,157,sky+'38')
  disc(sx,sy,[37,29,47,40][j],wash(sx,sy-37,sx,sy+38,j===3?'#fffcde':sun+'ed',j===3?'#ffffff':sun+'54'))
  // Clouds pull a thin line of reserve across the rising disk.
  paint('M183 108 Q224 96 307 100 Q349 89 395 100 Q414 107 473 104 Q406 112 376 105 Q346 102 318 108 Q243 101 183 108 M356 117 Q470 107 551 113 Q446 110 356 117',paper+'8c')
  mountain(-83,159,[1.32,1.48,1.27,1.39][j],[.76,.95,.57,.78][j],.17)
  mountain(-4,170,[.88,.94,.81,.74][j],[.72,.81,.46,.61][j],.24)
  mountain(-38,190,.64,.6,.37)
  paint('M-20 135 Q28 110 57 120 Q76 113 88 127 Q118 149 141 149 Q176 165 197 153 Q222 145 241 173 L303 189 H-20Z',wash(0,117,0,187,stone+'cd',water+'54',water+'00'))
  pine(53,121,.94);pine(76,129,.76);pine(108,145,.56);pine(191,157,.38)
  at([363,319,414,351][j],179,[.78,.66,.83,.71][j],j===1?-1:1,-.021,()=>{
    paint('M-40 -5 Q-6 -2 44 -8 L31 1 Q4 5 -31 1 M1 -3 L2 -43 L4 -6 M-12 -9 Q-18 -40 -6 -47 Q-17 -31 -10 -8',stone)
    paint('M-3 -54 Q-5 -27 -32 -12 L0 -11Z M6 -47 Q8 -35 28 -13 L6 -12Z',(j===1||j===3?stone:red)+'d8')
    paint('M-33 -11 L3 -12 M-24 -21 L3 -23 M-13 -32 L2 -35 M-69 3 Q-8 8 62 2 M-19 10 Q1 12 25 9',stone+'92',1)
  })
  for(const [x,y,s] of [[527,80,.83],[573,96,.56],[552,110,.53]]){
    at(x+8*j,y-(j===1?12:0),s,1,-.1,()=>paint('M-17 -6 Q-6 -7 0 0 Q11 -10 19 -8 Q6 -5 0 4 Q-7 -4 -17 -6',stone+'af'))
  }
  paint('M0 186 Q177 194 304 183 C398 181 432 195 582 178 Q457 198 298 189 Q209 202 0 193Z',water+'29')
  // A broad ribbon under the shoal, drawn in unequal washes and tapering lines.
  pool(688,536,826,297,water+'1f')
  function stream(x,y,d,s,a){
    at(x,y,s,d,a,()=>{
      const tone=wash(-85,0,745,0,water+'14',water+'4d',water+'27',water+'49',water+'00')
      paint('M-168 26 C-37 -55 141 68 287 42 C433 14 524 -76 826 -9 C475 -59 383 77 208 69 C7 63 -77 -28 -168 26',wash(-101,0,838,0,water+'00',water+'14',water+'1e',water+'0d',water+'00'))
      paint('M-119 16 C-5 -35 155 83 304 33 C412 2 499 -56 738 -27 M-95 43 C26 12 151 127 387 51 Q549 -13 672 -8 M94 57 Q240 128 391 59 M182 30 Q266 54 403 0 Q538 -43 637 -30',tone,.91)
      paint('M-113 13 C26 -42 115 64 221 47 C83 62 31 -39 -113 13 M125 65 C268 132 427 3 592 3 C446 5 270 132 125 65 M296 42 C418 9 476 -37 659 -24 C454 -33 426 12 296 42 M-59 14 Q44 13 85 36 Q48 15 -59 14',tone)
      paint('M-77 26 C58 -4 143 129 406 38 C166 128 42 2 -77 26 M19 42 Q116 72 162 72 Q97 71 19 42 M244 55 Q301 57 471 -4 Q321 49 244 55',sky+'65')
      paint('M16 25 Q174 90 249 66 Q157 93 16 25 M176 19 Q315 50 423 -11 Q325 48 176 19 M325 66 Q462 10 571 12 Q441 14 325 66',paper+'a9')
    })
  }
  stream(-32,327,1,1.41,.23);stream(1327,426,-1,1.28,-.34)
  stream(1259,572,-1,1.32,-.17);stream(676,119,1,.57,.14)
  function eddy(x,y,u,v,angle){
    c.save();c.translate(x,y);c.rotate(angle);c.scale(u,v)
    paint('M-116 -13 C-50 -42 113 -29 97 5 C85 30 -52 29 -51 5 C-46 -13 68 -11 62 3 C56 15 -19 17 -24 7 Q-16 3 14 5 M79 -1 C82 27 -80 26 -67 1 Q-54 -16 11 -13 M69 21 C6 42 -98 24 -93 2 Q-88 -26 13 -21 M-139 14 C-136 27 -19 49 74 31 M23 -31 Q78 -29 119 -14',water+'71',1.06)
    paint('M-9 27 Q78 31 118 -1 Q95 32 -9 27 M-189 0 Q-130 -29 -64 -26 Q-121 -20 -189 0 M-97 -3 Q-78 -30 19 -22 Q-79 -24 -97 -3',water+'44')
    c.restore()
  }
  eddy(432,566,1.18,.59,.24)
  eddy(j===2?817:974,j===2?399:293,.67,.45,-.17)
  eddy(1260,701,1,.51,-.21)
  // Holdfasts below the paper's edge carry the current up through the group.
  function plume(x,y,size,d,col,alpha){
    at(x,y,size,d,0,()=>{
      c.globalAlpha=alpha
      const p=wash(10,0,157,-311,col,col+'aa',col+'35')
      paint('M-5 7 C25 -34 36 -125 15 -194 Q8 -227 24 -299 Q13 -211 28 -171 Q56 -132 33 -50 Q101 -199 180 -205 C91 -165 66 -108 13 2 M17 -50 C83 -134 165 -87 219 -148 C179 -80 101 -117 17 -50 M16 -45 C-23 -156 -82 -115 -64 -239 C-63 -130 11 -148 18 -46',p)
      paint('M-11 11 C56 -108 115 -93 139 -258 C121 -67 65 -148 -8 16 M10 -11 C76 -71 127 -38 195 -103 Q132 -31 72 -32Z',wash(0,0,101,-266,col+'e5',col+'48'))
      paint('M24 -121 Q19 -174 33 -204 Q36 -142 24 -121 M57 -118 Q61 -148 94 -168 Q81 -137 57 -118 M107 -166 Q136 -209 164 -219 Q143 -192 107 -166 M115 -98 Q136 -122 181 -124 Q148 -103 115 -98 M43 -82 C38 -145 81 -183 83 -245 Q101 -199 43 -82',col+'98')
      paint('M-17 2 C32 -63 78 -94 91 -159 M-4 -1 Q122 -22 177 -74 M15 -3 C101 -130 167 -92 202 -163 M35 -71 Q36 -171 18 -198 Q7 -233 29 -303',col+'b0',1.17)
    })
  }
  // Shale facets and a slender flowering panicle at the left-hand turn.
  function bank(x,y,f,d){
    at(x,y,f,d,0,()=>{
      paint('M-100 33V-173 Q-8 -181 33 -135 Q49 -141 74 -107 Q145 -103 138 -37 Q171 -15 210 -23 Q243 -27 257 32Z',wash(0,-139,147,20,stone+'7b',water+'34',stone+'0d'))
      paint('M-38 -199 Q20 -176 36 -108 Q86 -92 99 -49 L107 -27 Q61 -71 33 -49 Q27 -116 -38 -199 M44 -108 C98 -76 114 -101 127 -51 Q85 -68 44 -108 M119 -76 C176 -12 138 -42 182 8 Q150 6 119 -76',stone+'55')
      paint('M-39 -121 Q54 -128 53 -69 L39 -37 Q47 -73 -7 -63 M-11 -21 C19 -76 105 -14 123 -35 L80 7Z',stone+'92')
      paint('M48 -122 Q110 -95 104 -62 M142 -29 Q156 -24 178 -24 M42 -118 Q39 -84 80 -78',stone+'b0',1)
    })
  }
  function panicle(x,y,s,d){
    at(x,y,s,d,0,()=>{
      paint('M-5 0 C49 -90 -13 -149 58 -220 L79 -246 Q23 -173 21 -123 Q23 -55 -5 0 M25 -107 C9 -157 5 -198 9 -235 Q18 -211 25 -107 M12 -82 Q59 -209 138 -196 Q81 -183 12 -82',stone+'cf')
      for(let n=0;n<8;n++){
        const x=55+9*n,y=-215-11*n+3*sin(n)
        paint('M'+x+' '+y+' q3 -26 28 -33 q-11 20 -28 33',wash(x,y,x+21,y-23,reed,sky+'8a'))
        paint('M'+x+' '+y+' q21 -5 33 -16 q-17 6 -33 16',stone+'aa')
      }
    })
  }
  bank(0,811,1,1);bank(1445,820,.77,-1)
  panicle(35,723,1.02,1);panicle(72,692,.58,1)
  plume(15,716,1.14,1,water,.43);plume(138,844,.73,1,reed,.66)
  plume(42,824,1.09,1,stone,.91);plume(1427,815,.82,-1,water,.69)
  plume(1362,824,.47,-1,stone,.89)
  if(pair){
    const {id,kg}=pair,src=cell(id),name=catalog[id][0]
    // Headings echo the returning tide. Keep transparent fin tips inside the
    // eddy and reserve the open right bank for the name and the red chop.
    const deep=src[4]/src[3],large=Math.min(736,277/deep),small=large*.62
    const drift=(id%5-2)*6
    function swimmerOnPaper(x,y,w,d,a){
      const h=w*deep
      at(x,y,1,d,a,()=>{
        pool(8,34,w*.57,h*.52,stone+'1b')
        c.drawImage(...src,-w/2,-h/2,w,h)
      })
    }
    eddy(692,477,1.69,.84,-.28)
    stream(784,303,-1,1.19,-.23)
    swimmerOnPaper(834+drift,237,small,-1,-.23)
    swimmerOnPaper(589-drift,477,large,1,-.29)
    column('双鱼笺',1307,99,82,86,brush,soot)
    column(name,1216,94,name.length>5?34:41,name.length>5?39:47,brush,stone)
    column(port.n,1112,490,37,45,brush,soot)
    column(verse,1058,469,24,31,kai,stone)
    at(1111,650,1,1,.035,()=>{
      paint('M-17 -31 L17 -32 L16 31 L-17 30Z',red)
      paint('M-14 -28 L14 -28 L13 27 L-14 27Z',paper+'be',1.2)
      column('潮生',0,-13,24,27,brush,paper)
    })
    c.fillStyle=soot;c.textAlign='center';c.textBaseline='middle'
    c.font='27px '+kai
    c.fillText('双鱼争饵    ·    '+kg.toFixed(2)+' kg',652,733)
    c.restore();return
  }
  // Co-ordinates denote the centre, apparent width, angle and heading.
  const groups=[
    [[13,964,210,212,-.35,-1],[12,780,139,142,-.25,-1],[0,227,302,257,.26,1],
     [16,358,444,204,-.51,1],[18,656,329,365,-.33,-1],[19,1008,409,307,.15,-1],
     [11,1151,622,296,-.44,-1],[8,530,664,247,.09,1],[17,804,564,297,-.52,1]],
    [[20,1033,289,201,-.59,-1],[27,791,200,246,-.32,-1],[25,525,274,275,.18,1],
     [21,707,423,333,-.46,-1],[26,321,430,238,-.37,1],[33,986,507,295,-.47,1],
     [7,414,630,254,-.3,1],[22,735,667,226,.09,1],[5,1177,658,289,.37,-1]],
    [[15,934,159,176,-.24,1],[2,602,644,289,-.17,1],[6,778,300,403,-.12,1],
     [31,378,334,257,-.33,1],[28,947,506,277,-.22,-1],[29,1056,344,201,-.74,1],
     [4,1194,606,256,-.37,-1],[30,539,471,282,-.04,-1],[10,275,535,225,-.45,-1]],
    [[14,997,122,182,-.18,-1],[9,733,296,354,-.29,-1],[1,994,374,268,.56,-1],
     [3,706,489,378,-.24,1],[32,394,397,221,-.5,1],[24,1082,608,308,-.31,1],
     [23,628,676,248,.12,-1],[34,242,279,198,.32,1],[35,332,589,278,.22,1]]
  ]
  for(const [id,x,y,w,angle,dir] of groups[j]){
    const src=cell(id),h=w*src[4]/src[3]
    at(x,y,1,dir,angle,()=>{
      c.globalCompositeOperation='source-over'
      c.globalAlpha=.967
      c.drawImage(...src,-w/2,-h/2,w,h)
    })
  }
  function column(chars,x,y,size,step,font,color){
    c.fillStyle=color;c.textAlign='center';c.textBaseline='middle'
    c.font=size+'px '+font
    for(const ch of chars){c.fillText(ch,x,y);y+=step}
  }
  column('九鱼图',1309,113,84,93,brush,soot)
  column(port.n,1229,116,37,43,brush,soot)
  column(verse,1175,113,25,31,kai,stone)
  at(1227,271,1,1,.035,()=>{
    paint('M-17 -31 L17 -32 L16 31 L-17 30Z',red)
    paint('M-14 -28 L14 -28 L13 27 L-14 27Z',paper+'be',1.2)
    column('潮生',0,-13,24,27,brush,paper)
  })
  c.restore()
}
