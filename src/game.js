const W=1440,H=810,$=s=>document.querySelector(s),V=$('#view'),bg=$('#art'),S=$('#sea'),pi=Math.PI,ta=2*pi,{sin,cos,pow,abs,max,min,exp,sqrt,round}=Math,cl=(x,a=0,b=1)=>max(a,min(b,x)),mix=(a,b,f)=>a+(b-a)*f,apr=(a,b,k,d)=>mix(a,b,1-exp(-k*d)),random=()=>Math.random();
let C=V.getContext('2d'),t=0,glow=null;
let inputTouch=false,lastControl='';
const touchLayout=globalThis.matchMedia?.('(pointer:coarse), (orientation:portrait) and (max-width:900px)');
function directHints(){
 return lastControl?lastControl!=='keys':touchHints()
}
function touchHints(){
 return inputTouch||!!globalThis.navigator?.maxTouchPoints||!!touchLayout?.matches
}
const ink='#112e37',ivory='#fff2cf',gold='#ffce74',coral='#ff8564',jade='#97edcf',brush='TideInk,TideKai,"Xingkai SC","STXingkai","Kaiti SC",serif',kai='TideKai,"Kaiti SC","STKaiti","Songti SC",serif';
// Work in the same 1440 × 810 coordinates as the original hit regions.
// Rotation changes the long axis, including in the portrait webview.
function pocketHUD(){
 if(!touchHints())return false;
 return smallHudWidth()<1080
}
function smallHudWidth(){
 const w=globalThis.innerWidth||W,h=globalThis.innerHeight||H;
 return min(max(w,h),min(w,h)*W/H)
}
function squareHUD(){return smallHudWidth()<486}
// Soft pools of indigo behind text that can cross sun or moon reflections.
// Only used over the HUD. The fish, the paper imprints and exports are untouched.
function tideWash(x,y,w,h,d=.54){
 C.save();C.translate(x,y);C.scale(w,h);
 const wash=C.createRadialGradient(0,0,0,0,0,1);
 wash.addColorStop(0,'rgba(5,24,34,'+d+')');
 wash.addColorStop(.54,'rgba(5,24,34,'+d*.9+')');
 wash.addColorStop(1,'rgba(5,24,34,0)');
 rect(-1,-1,2,2,wash);C.restore()
}
function tx(s,x,y,size=21,color=ivory,font=kai,align='center'){
 let target=0,span=0;
 const compact=x>0&&C.canvas===V&&pocketHUD();
 if(!compact&&C.canvas===V&&play==='won'&&x===720&&!bay&&!folio&&!journal&&!rubbing&&!paused){
  // Weave the sky and the two reflective bands into the existing indigo wash.
  if(y===139)tideWash(x,171,787,108,.46);
  if(y===560)tideWash(x,544,723,54,.49);
  if(y===605||y===608)tideWash(x,615,693,69,.43);
  if(color===gold&&(y===201||y===605||y===608))color='#ffda89'
 }
 if(bay&&C.canvas===V&&x===119&&y===54)tideWash(720,52,806,174,.48);
 if(cove&&C.canvas===V&&x===118&&y===56)tideWash(720,52,809,148,.52);
 if(cove&&C.canvas===V&&play==='bite'&&x===720&&y===668)tideWash(x,y,260,72,.32);
 if(cove?.trail&&C.canvas===V&&x===123&&y===54)tideWash(720,52,806,148,.43);
 if(compact&&cove){
  // Text is in canvas units. Keep menus, fish positions and touch bounds intact.
  const tiny=max(innerWidth,innerHeight)<486;
  const body=tiny?48:39;
  if(cove.trail){
   if(y<90){target=x===720?body+4:body;span=x===720?510:x<720?218:254}
   else if(cove.trail.done){
    target=y===574?body+10:body;
    span=x!==720?215:y===731?392:957
   }else if(y===676||y===752){
    target=y===676?body+10:body;
    span=1160
   }else{target=body;span=384}
  }else if(y<90){
   target=x===720?body+4:body;
   span=x===720?471:x===118?196:x===1297?253:x===1101||x===1312?161:209
  }else if(y===668||y===752){
   target=y===668?body+12:body;
   span=790
  }else if(y>=710){
   target=body;span=x===720?624:x===212?281:x===222?429:220
  }else if(!cove.whale&&!cove.scroll){
   if(cove.fish.some(q=>x===q.x&&s===catalog[q.id][0])){
    // drawReef owns the stamp geometry and the corresponding name size.
    if(color===gold)color='#ffda89';
    tideWash(x,y,s.length*size*.74+52,66,.28)
   }
  }
 }else if(compact&&bay){
  if(y===54){target=34;span=211}
  if(y===56&&squareHUD()){target=46;span=728}
  if(y===110){target=34;span=820}
  if(y===663){target=33;span=810}
  if(y===667){target=36;span=986}
  if(y===715&&x===207){target=36;span=359}
  if(y===759&&x===207){target=31;span=316}
  if(y===739&&x===720){target=32;span=710}
  if(y>=735&&!target){target=font===brush?39:34;span=x===211?345:!bay.pilot&&x>1000?280:220}
 }else if(compact&&!rubbing&&!pageMap&&!chart&&!journal&&!vista&&!bay&&!cove){
  // The dimensions are typographic bounds. Never change action() or its button().
  if(folio){
   if(y===44){target=33;span=780}
   else if(y===52){target=31;span=217}
   else if(y===470){target=33;span=104}
   else if(y===484){target=41;span=342}
   else if(y===536){target=35;span=315}
   else if(y===659||y===653){target=36;span=1008}
   else if(y===738){target=size===31?38:33;span=x===720?224:x===424?220:202}
  }else if(paused){
   if(x===281)target=39;
   else if(x===385){target=35;span=894}
   else if(y>=660){target=y>=720?33:36;span=x===720?620:217}
  }else if(play==='title'){
   if(challenges&&x===720&&y===510)tideWash(720,520,509,119,.25);
   if(!challenges&&y===628)tideWash(x,632,265,73,.25);
   if(y===54){
    if(x===1155&&!inShallows())tideWash(1230,25,548,148,.45);
    if(challenges&&x===1349)tideWash(1360,23,252,131,.43);
    target=34;span=x===1155?184:125
   }else if(x===1234&&y===382){
    target=38;span=309;tideWash(1289,403,388,124,site===1?.49:.18)
   }
   else if(x===1233&&y===425){target=32;span=303}
   else if(challenges){
    if(y===510&&x!==720){target=36;span=x>720?275:188}
    else if(y===609){target=37;span=214}
    else if(y===672||y===725){target=33;span=388}
   }else if(y>=490){
    if(x===720){
     if(y===564){target=31;span=629;tideWash(x,529,514,121,.56)}
     if(y===694){target=39;span=213}
     if(y===765){target=max(innerWidth,innerHeight)<486?48:34;span=811}
    }else if(y===508||y===510||y===628||y===730){target=36;span=210}
    else if(y===545||y===546||y===766){target=31;span=296}
   }
  }else if(play==='won'){
   if(x===720){
    if(y===201){target=33;span=911}
    if(y===605||y===608){target=34;span=704;tideWash(720,610,572,47,.48)}
    if(y===560){target=34;span=704;tideWash(720,551,596,51,.54)}
    if(y===689){target=39;span=lesson&&!lesson.giant?266:222}
    if(y===755){target=34;span=397}
    if(y===753||y===762){target=32;span=y===753?392:lesson?.giant?650:crossing?952:527}
   }else if(x===1192&&y===293){target=38;span=370}
   else if(x===192&&y===359){target=37;span=276;tideWash(x,381,266,89,.39)}
   else if(x===192&&y===404){target=32;span=296}
   else if(y===533||y===535||y===577){target=y===577?31:35;span=x<720?185:268}
   else if(y===692||y===743){target=y===743?32:36;span=y===743?413:219}
  }else if(play==='ready'){
   if(y===170||y===217){target=34;span=953}
   if(x===720&&y>600){target=y<700?44:34;span=736}
   else if(y===54){target=34;span=181}
   else if(y>600){target=y<700?34:38;span=239}
  }else if(play==='lost'){
   if(y===416||y===486){target=35;span=908}
   else if(y>=690){target=37;span=213}
  }else if(play!=='sail'||lesson){
   if(y===699||y===710){target=32;span=288}
   else if(x===1237&&y===658){target=37;span=230}
   else if(x===720&&y>=615){
    if(play==='fight'&&y===619)tideWash(x,618,406,76,.26);
    target=font===brush?52:play==='net'&&max(innerWidth,innerHeight)<486?48:37;span=lesson?1080:821
   }else if(y===678&&font===brush)target=42;
   else if(x===1256&&y===152){target=33;span=251}
   else if(x===1300||x===113||x===105||x===150){target=32;span=x===1300?240:191}
  }
 }
 if(compact&&!cove&&target&&squareHUD()){
  // Keep the 16:9 composition and its hit rectangles. In square webviews
  // the overlay is only a quarter of its design width, so reclaim spacing
  // before fitting type. Give paired rows breathing room inside each target.
  target=max(target,font===brush?49:46);
  if(bay){
   if(y===759)y+=4;
   if(y===715)y-=3
  }else if(folio){
   if(y===470)span=140;
   if(y===52)span=235
  }else if(paused){
   if(x===385)span=1009
  }else if(play==='title'){
   if(y===765)span=684;
   if(y===672)span=412;
   if(y===546||y===425)span=326;
   if(y===508||(y===510&&x===1206))y-=6;
   if(y===545||y===546)y+=5;
   if(y===730)y-=6;
   if(y===766)y+=6;
   if(y===382)y-=4;
   if(y===425)y+=4;
   if(x===1155&&y===54)span=201;
   if(x===129&&y===724)span=234
  }else if(play==='won'){
   if(y===560){target=40;span=758;y-=6}
   else if(y===605||y===608){target=43;span=806;y+=5}
   else if(y===753||y===755){
    if(y===753)s=s.replace(/(空格|左键)继续，/,'$1，');
    span=482
   }
   else if(y===762){span=lesson?.giant?744:crossing?963:595;y=780;target=41}
   else if(y===743){span=402;target=39;y=738}
   else if(y===692){span=230;target=46}
   else if(y===293){span=433}
   else if(y===404){target=41;span=337;y+=5}
   else if(y===359)y-=4
  }else if(play==='ready'){
   if(y===170){target=42;y-=4}
   if(y===217){target=42;y+=4;tideWash(720,227,780,68,.29)}
  }else if(x===1300){
   target=40;span=264
  }
  if(span&&String(s).includes(' ')){
   C.font=target+'px '+font;
   if(C.measureText(s).width>span)s=String(s).replace(/ +/g,'')
  }
 }
 if(target>size){
  size=target;
  if(span){
   C.font=size+'px '+font;
   let w=C.measureText(s).width;
   if(w>span&&/  /.test(s)){
    s=String(s).replace(/ {2,}/g,' ');w=C.measureText(s).width
   }
   if(w>span)size=Math.floor(size*span/w*10)/10
  }
  if(color===gold)color='#ffda89';
  if(color===coral)color='#ffa082'
 }
 C.fillStyle=color;C.font=size+'px '+font;C.textAlign=align;C.textBaseline='middle';C.fillText(s,x,y)
}
function oval(x,y,a,b,col,line=0,r=0){C.beginPath();C.ellipse(x,y,a,b,r,0,ta);if(line){C.strokeStyle=col;C.lineWidth=line;C.stroke()}else{C.fillStyle=col;C.fill()}}
function path(p,fill,edge,w=1){let q=typeof p=='string'?new Path2D(p):p;if(fill){C.fillStyle=fill;C.fill(q)}if(edge){C.strokeStyle=edge;C.lineWidth=w;C.stroke(q)}}
function line(x,y,X,Y,color,w=1){C.beginPath();C.moveTo(x,y);C.lineTo(X,Y);C.strokeStyle=color;C.lineWidth=w;C.stroke()}
function rect(x,y,w,h,c){C.fillStyle=c;C.fillRect(x,y,w,h)}
function grad(x,y,X,Y,...colors){let a=C.createLinearGradient(x,y,X,Y);colors.forEach((c,i)=>a.addColorStop(i/(colors.length-1),c));return a}
function shade(x,y,w,h,a=.87){C.save();C.translate(x,y);C.scale(w,h);let c=C.createRadialGradient(0,0,0,0,0,1);c.addColorStop(0,'rgba(5,25,31,'+a+')');c.addColorStop(1,'rgba(5,25,31,0)');rect(-1,-1,2,2,c);C.restore()}
function seal(x,y,s){C.save();C.translate(x,y);C.rotate(-.044);rect(-17,-17,34,34,'#a23221');C.strokeStyle='#dfad80';C.lineWidth=1;C.strokeRect(-14,-14,28,28);tx(s,0,1,22,'#ffe1bb',kai);C.restore()}


let atlas,extraAtlas,floodAtlas,glove,trench,moonArt,fogArt,oceanArt,swimmer;
function cell(i){
 if(i>=36){
  const n=i-36
  return [floodAtlas,n%6*336,Math.floor(n/6)*184,336,184]
 }
 let image=i<12?atlas:extraAtlas,j=i<12?i:i-12,cols=i<12?3:4,r=Math.floor(j/cols),c=j%cols;
 let X=i<12?[0,598,1182,1774]:[0,314,625,939,1254],Y=i<12?[0,203,436,666,887]:[0,215,413,634,844,1026,1254];
 let x=X[c],y=Y[r],w=X[c+1]-x,h=Y[r+1]-y,ref=i<12?1774:1254;
 if(i===3)h+=3;if(i===6){y+=3;h-=3}if(i===9){y+=4;h-=4}
 if(i===20||i===22||i===23){y+=16;h-=43}
 // Cut through the actual transparent gutters between neighbouring fins.
 if(i===2)h+=6;if(i===5){y+=6;h-=6}
 if(i===8)h-=4;if(i===11){y-=4;h+=4}
 if(i===16||i===20)y+=9
 if(i===18){h-=6}if(i===15){y=0;h=210}
 let k=image.naturalWidth/ref;return [image,x*k,y*k,w*k,h*k]
}
function printFish(id,x,y,width,height){let src=cell(id),s=min(width/src[3],height/src[4]),w=s*src[3],h=s*src[4];C.drawImage(...src,x-w/2,y-h/2,w,h)}
function makeFish(restored){
 // Painted landmarks in the two native atlases. At 19, 40, 62 and 80 percent
 // of each cell, trace the body centre and the radius under the fin roots.
 // Then eye (x,y,r), silver response, visible scales per body and depth.
 // The last three are art direction, not measured anatomical constants.
 const anatomy=[
  [114,109,106,105,8,40,55,40,515,98,12,.91,56,.086],
  [111,109,108,106,16,34,36,30,1089,96,11,.79,69,.062],
  [119,115,110,104,11,33,52,59,1716,118,8,.47,48,.093],
  [337,328,323,330,23,62,79,51,484,315,12,.41,29,.106],
  [325,322,322,324,8,48,72,54,1111,315,12,.87,56,.114],
  [339,333,324,321,28,56,73,66,1689,297,11,.22,39,.107],
  [588,589,581,572,6,27,37,7,445,571,7,.65,60,.064],
  [569,568,553,551,23,40,60,42,1062,524,15,.33,35,.093],
  [560,556,548,549,21,71,82,39,1673,544,10,.16,52,.041],
  [798,785,774,770,22,32,33,30,527,758,11,.94,0,.04],
  [779,769,767,770,9,30,44,37,1111,770,5,.26,0,.086],
  [765,763,754,758,13,19,29,40,1657,752,14,.36,38,.081],
  [123,125,127,126,8,22,30,22,279,119,7,.97,47,.074],
  [125,124,124,124,5,25,35,28,581,119,9,.91,44,.086],
  [126,126,125,125,4,15,17,11,900,124,5,.92,55,.04],
  [132,132,131,126,5,14,21,21,1214,118,7,.87,43,.067],
  [324,326,322,320,6,38,65,43,268,315,9,.98,47,.056],
  [325,325,318,318,16,33,53,39,583,313,7,.53,30,.095],
  [328,324,321,322,11,33,42,34,897,320,7,.69,34,.088],
  [322,320,320,322,14,28,38,31,1215,316,6,.73,46,.089],
  [532,530,529,526,16,38,48,40,261,518,19,.34,33,.091],
  [534,535,534,537,15,24,47,33,568,528,6,.14,0,.085],
  [536,535,530,530,13,31,37,32,899,525,6,.26,36,.084],
  [555,550,542,538,17,18,21,18,1215,537,5,.21,0,.047],
  [739,731,730,729,21,36,44,39,272,720,8,.25,38,.098],
  [730,731,726,726,5,27,42,30,589,723,6,.89,47,.104],
  [733,730,724,725,10,31,52,43,900,716,8,.54,34,.093],
  [729,726,724,721,17,37,50,43,1206,709,6,.32,18,.091],
  [930,929,929,928,5,31,44,30,280,922,6,.86,52,.106],
  [926,926,925,924,6,22,25,19,587,921,5,.82,53,.078],
  [929,927,926,925,5,32,42,33,903,921,7,.85,52,.111],
  [927,925,925,925,5,27,37,31,1216,922,7,.86,52,.097],
  [1133,1126,1123,1124,14,36,52,39,271,1117,8,.47,32,.101],
  [1126,1123,1120,1121,7,44,58,45,591,1118,8,.92,42,.112],
  [1127,1125,1126,1129,12,28,36,29,902,1121,7,.70,41,.075],
  [1125,1122,1120,1121,18,36,47,40,1211,1112,7,.22,37,.102]
 ];
 // Root and free end of the nearest pectoral fin, then its half span.
 // These are measured on the same plates, including the sail and shark.
 const pectoral=[
  [443,102,375,95,13],[1008,112,945,108,11],[1645,123,1553,112,13],
  [403,350,271,342,18],[1025,324,900,312,17],[1581,348,1483,349,33],
  [394,591,329,589,9],[968,576,858,594,40],[1606,558,1556,559,20],
  [458,781,404,775,10],[1010,802,946,862,21],[1583,780,1383,826,41],
  [241,144,206,143,7],[537,131,470,119,9],[867,128,831,123,5],
  [1177,117,1027,23,27],[222,332,165,318,12],[531,339,458,331,11],
  [841,336,789,326,10],[1163,330,1115,324,10],[216,547,177,525,12],
  [522,542,394,542,48],[847,549,797,551,14],[1164,548,1125,551,10],
  [210,749,165,748,13],[540,731,491,720,9],[856,745,799,745,10],
  [1164,741,1112,722,14],[230,927,163,919,10],[547,923,508,917,7],
  [850,928,783,916,10],[1170,934,1123,922,8],[220,1141,157,1135,10],
  [536,1137,470,1131,10],[852,1141,796,1134,9],[1154,1142,1102,1141,14]
 ];
 for(const {row,fin} of floodPlates){anatomy.push(row);pectoral.push(fin)}
 // Retain the original atlas landmarks even when WebGL creation fails.
 if(lineTrip)lineTrip.print.eyes=anatomy.map(row=>row.slice(8,11))
 const canvas=restored||document.createElement("canvas");
 if(!restored){
  // Start with the exact underwater target. Resizing the 960px journal
  // buffer at the first fish would force a second WebGL allocation.
  canvas.width=max(innerWidth,innerHeight)<1024?672:864;
  canvas.height=round(canvas.width*49/96);
  // The decoded seascape is still lazy in some 2D canvas backends.
  // Touch one native texel outside the visible canvas before the first
  // 2D/WebGL hand-off. Keep only the original full-resolution image.
  const first=document.createElement('canvas');
  first.width=first.height=1;
  if(trench)first.getContext('2d')?.drawImage(trench,0,0,1,1,0,0,1,1);
  canvas.addEventListener('webglcontextlost',e=>{
   e.preventDefault();swimmer=null;suspend()
  });
  canvas.addEventListener('webglcontextrestored',()=>{
   try{makeFish(canvas)}catch(e){console.warn('Fish fallback',e)}
   invalidate()
  })
 }
 const g=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false,powerPreference:'low-power',preserveDrawingBuffer:false});
 if(!g)return;
 let pr=g.createProgram();
 function sh(k,code){let s=g.createShader(k);g.shaderSource(s,code);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(s));g.attachShader(pr,s)}
 sh(g.VERTEX_SHADER,`attribute vec3 pt;
uniform vec4 pose;
uniform float turnArc;
uniform highp vec4 catchMove;
uniform highp vec3 morph;
uniform highp vec4 light;
uniform highp vec4 axis, girth, coat, blade;
varying highp vec2 uv;
varying mediump vec3 n;
varying mediump vec3 skin;
varying mediump vec3 flank, wing, rollLight;
varying mediump vec4 coatLight;

float sampleRail(vec4 v,float u){
  return v.x+(v.y-v.x)*smoothstep(.19,.4,u)
            +(v.z-v.y)*smoothstep(.4,.62,u)
            +(v.w-v.z)*smoothstep(.62,.8,u);
}

void main(){
  uv = pt.xy;
  // The atlas supplies only a side view. Never show its mirror through a fin.
  float ca = cos(pose.y), sa = sin(pose.y);
  if(turnArc==0.0 && pt.z * ca < 0.0){
    n = vec3(0.0,0.0,1.0);
    skin = vec3(0.0);
    flank = wing = rollLight = vec3(0.);
    coatLight = vec4(0.);
    gl_Position = vec4(2.0,2.0,2.0,1.0);
    return;
  }
  float eel = morph.x, swift = max(0.0,morph.y), benthic = max(0.0,-morph.y);
  float effort = max(0.0,morph.z);
  float u = uv.x, x = u-.5, y = (.5-uv.y)*pose.w;
  float t = pose.x;
  // Head is at +X. More of the trunk participates in an eel-like stroke.
  float s = clamp((.91-u)*1.12,0.0,1.0);
  float envelope = mix(s*s,s,eel*.79);
  envelope *= mix(1.0,s*s,swift*.91);
  float amp = (.099+.037*effort+.019*eel-.044*benthic)*envelope;
  float k = 5.14+3.66*eel-1.28*swift;
  float finTip = (1.-smoothstep(.018,.204,u))*(1.-eel);
  // Outside rays cup the water before the central membrane catches up.
  // The caudal fork changes camber, without bending the bony head.
  float axisY = sampleRail(axis,u);
  float ray = clamp((y-axisY)*8.2,-1.,1.);
  float edgeRay = ray*ray;
  float phase = t+u*k-(.73-.37*edgeRay-.09*ray)*finTip;
  float beat = sin(phase), tangent = cos(phase);
  float bend = amp*beat;
  float slope = amp*k*tangent - (.20-.055*eel)*s*beat;
  float trunk = smoothstep(.10,.43,u)*(1.0-smoothstep(.71,1.0,u));
  float radius = sampleRail(girth,u)*(.99-.58*smoothstep(.83,.982,u));
  float bodyY = (y-axisY)/radius;
  float fin = max(1.0-smoothstep(.119,.235,u),smoothstep(.86,1.13,abs(bodyY)));
  float arc = sqrt(max(0.0,1.0-bodyY*bodyY));
  float meat = smoothstep(.12,.505,u)*(1.0-smoothstep(.67,.86,u));
  // Keep the jaw surface under the existing handline's calibrated anchor.
  float jawY = y/(.067+trunk*.078+.037*benthic-.04*eel);
  float jaw = (.088-.046*eel-.059*benthic)*sqrt(max(0.,1.-jawY*jawY))*trunk;
  float shell = mix(coat.z*arc*meat,jaw,smoothstep(.76,.844,u));
  // Each lobe of a forked tail follows a slightly different stroke. Keep
  // the caudal peduncle narrow and let the trailing rays lag the shaft.
  float tipPhase = t+.46+1.22*(y-axisY);
  float load = (.76+.39*effort)*(1.-.50*benthic);
  float twist = (y-axisY)*finTip*load;
  float push = finTip*load;
  float throwZ = push*(.028*beat+.012*edgeRay*tangent);
  bend += twist*.23*cos(tipPhase)+throwZ;
  float fold = push*beat*beat;
  slope -= .19*push*beat;
  float fan = sin(t*1.42+13.0*u)*fin*smoothstep(.065,.33,u)*(1.0-smoothstep(.65,.79,u));

  // Body-space pose of each pectoral blade, pivoting at the gill cover.
  // Extension and pitch are offset in phase. The fin casts a small local
  // shadow down the flank as it cups the flow.
  float along = (blade.x-u)/blade.z;
  float high = (y-blade.y-along*blade.w)/coat.w;
  float base = (along-.52)*1.76;
  float fanShape = base*base+.72*high*high;
  float feather = 1.-smoothstep(.35,1.84,fanShape);
  float lever = smoothstep(-.01,.76,along);
  float stroke = t*1.14+.84-1.52*clamp(along,0.,1.);
  float cup = .49+.44*sin(stroke);
  float pitch = (cos(stroke)+.66*catchMove.y)*lever*feather;
  float protrude = min(.038,blade.z*.22)*feather*lever*cup;
  float shadeY = high+.42+.63*cup;
  float cover = 1.-smoothstep(.32,1.51,shadeY*shadeY+base*base);
  // Model the moving rear edge of the operculum and its cast shadow.
  // Swift cruisers pump less under way. Exclude the shark's open slits.
  float throat=clamp(bodyY,-1.,1.);
  float slot=u-blade.x-.011-.053*throat*throat;
  float pump=.5+.5*sin(light.x*2.16+.114*t+.71*throat);
  pump=mix(pump,catchMove.z,catchMove.w);
  float inhale=pump*pump*(1.-(.69-.44*catchMove.w)*swift)*step(.5,coat.y);
  float surround=(1.-fin)*(1.-smoothstep(.735,.791,u));
  float gill=surround*(1.-smoothstep(.008,.077,abs(slot-.013)));
  float breath=gill*(1.69*inhale-.38);
  float valve=surround*inhale*(1.-smoothstep(.003,.029,abs(slot+.019)));
  wing = vec3(feather*cup,cover*(1.-feather)*(.143+.186*cup),gill*(.34+.66*inhale));
  vec3 p = vec3(x+.043*envelope*beat*beat+twist*.077*sin(tipPhase)+protrude*.32
                   +.005*fold-.009*breath,
                y+(y-axisY)*breath*.073+bend*(.145+.17*eel)+fan*(.007+.015*benthic)
                   +min(coat.w*.48,.018)*pitch+twist*(.076*tangent-.052*beat*beat)+.011*push*beat,
                pt.z*(shell+.012*breath+protrude)+bend);
  // A small torsional wave begins behind the operculum. Rolling just
  // the cross-section avoids spinning the whole fish around its nose.
  float torsion=(1.-smoothstep(.37,.745,u))*(.16+.11*effort)*(1.-.69*benthic);
  float bank=torsion*(.72*tangent-.56*beat);
  float forward=1.-.5*bank*bank;
  vec2 section=vec2(p.y-axisY,p.z-bend);
  p.yz=vec2(axisY,bend)+mat2(forward,bank,-bank,forward)*section;
  float cr = cos(pose.z), sr = sin(pose.z);
  mat3 turn = mat3(ca,0.,-sa,0.,1.,0.,sa,0.,ca);
  mat3 roll = mat3(1.,0.,0.,0.,cr,sr,0.,-sr,cr);
  mat3 orient = turn*roll;
  // During a loaded change of heading, the gill plate moves first.
  // Integrate a circular spine backward along arc length. Rotate each
  // cross-section about its centre, leaving the jaw projection intact.
  if(catchMove.w>0.){
    // The trunk and peduncle bend on different clocks. Integrate their
    // tangents along the spine, shortening projected X as the body folds.
    // Rotate each cross section and its normal in the same local frame.
    float q=u-.54, tail=min(0.,u-.32);
    vec2 trunkArc=vec2(.41,.82)*catchMove.x;
    vec2 tailArc=vec2(.66,.78)*catchMove.y;
    vec2 d=q*trunkArc+tail*tailArc;
    vec2 offset=.5*(q*q*trunkArc+tail*tail*tailArc);
    float shortening=dot(trunkArc,trunkArc)*q*q*q/6.
        +dot(tailArc,tailArc)*tail*tail*tail/6.
        +dot(trunkArc,tailArc)*tail*tail*(tail/3.-.11);
    float c=inversesqrt(1.+dot(d,d));
    d*=c;
    vec2 k=d/(1.+c);
    mat3 joint=mat3(c,d.x,d.y,-d.x,1.-k.x*d.x,-k.x*d.y,-d.y,-k.y*d.x,1.-k.y*d.y);
    vec3 center=vec3(x-.85*shortening,offset);
    vec3 local=vec3(p.x-x,p.yz);
    // Bellows at the gill cover and lips move out of phase.
    local.y-=.012*catchMove.w*(1.-catchMove.z)*smoothstep(.86,.97,u)*(1.-smoothstep(-.04,.022,y));
    local.z+=.006*catchMove.w*breath*pt.z;
    p=orient*(center+joint*local);
    orient=orient*joint;
  }else if(turnArc!=0.0 && u<.79){
    float sToGill=.79-u;
    float angle=turnArc*sToGill;
    float c=cos(angle), q=sin(angle);
    float z=(1.-c)/turnArc;
    vec3 center=vec3(.29-q/turnArc,-abs(z)*.24,z*.97);
    mat3 joint=mat3(c,0.,-q,0.,1.,0.,q,0.,c);
    orient=turn*joint*roll;
    p=turn*center+orient*vec3(p.x-x,p.yz);
  }else{
    p = orient*p;
  }
  float rake = (.88*meat+.12)*(u-.57)*1.76;
  float oval=clamp(coat.z/radius,.54,1.34);
  float cheek=smoothstep(.67,.89,u);
  float axial=rake+cheek*.42-slope*pt.z+.23*wing.x-.26*breath;
  vec2 across=vec2(throat*(.52+.535*oval)+fan*.095+.22*pitch,pt.z*(.19+.81*arc));
  n = normalize(orient*vec3(axial,mat2(forward,bank,-bank,forward)*across));
  float shaft = sin(p.x*28.0-p.y*11.0 + light.x + 2.0*sin(6.0*p.y-light.x*.44));
  rollLight=vec3(pt.z*(.115*tangent+.10*beat)*trunk+.07*shaft,
                 pt.z,clamp(twist*10.+.43*fan, -1.,1.));
  skin = vec3((1.0-fin)*trunk*(1.0-smoothstep(.66,.82,u)),fin,shaft);
  flank = vec3(clamp(bodyY,-1.4,1.4),y-axisY,breath);
  // Broad open sky above the convex back, a moving strip of reflected
  // horizon at the shoulder, and cool upwelling light below the keel.
  float sweep=.5+.5*sin(light.x*.84+5.8*p.x);
  float turnLight=dot(n,vec3(.36,.72,.59));
  float slab=dot(n,vec3(.23,.54,.81));
  float spread=(1.-smoothstep(.038,.86,abs(n.x-.23)));
  float arcMask=(1.-fin)*smoothstep(.15,.41,u)*(1.-smoothstep(.84,.96,u));
  float arcLight=.21+.79*clamp(.50+.54*turnLight,0.,1.);
  float flash=.56*abs(catchMove.x-catchMove.y)+.48*abs(catchMove.x);
  coatLight=vec4((arcLight-.862)*arcMask,
                 (.21+.79*spread)*(.14+.86*sweep+flash*arcMask)*smoothstep(.49,.92,slab),
                 valve,push*(.12*tangent-.084*beat));
  // Fit tall atlas cells without changing the silhouette aspect ratio.
  float fit = min(1.0,.53/max(pose.w,.001));
  gl_Position = vec4(p.xy*vec2(1.80,3.49)*fit,-p.z,1.0-p.z*.36);
}`);
 sh(g.FRAGMENT_SHADER,`precision highp float;
varying highp vec2 uv;
varying mediump vec3 n;
varying mediump vec3 skin;
varying mediump vec3 flank, wing, rollLight;
varying mediump vec4 coatLight;
uniform sampler2D paint;
uniform highp vec4 region,light,coat,iris;
${typeof tideInkShader==='string'?'uniform highp vec3 transferInk;':''}
uniform highp vec3 morph;
uniform highp vec4 raster;
uniform highp float keels;

// A reduced separable cubic reconstruction: combine the positive inner
// weights into a bilinear sample and omit only the four diagonal lobes.
// Neighbour colours with transparent coverage cannot ink the contour.
vec4 original(vec2 st,out vec2 relief){
  relief=vec2(0.);
  vec2 px=raster.xy;
  vec2 p=clamp(st*region.zw/px,vec2(1.51),region.zw/px-1.51);
  vec2 a=region.xy+p*px;
  if(raster.z<.04)return texture2D(paint,a);
  vec2 f=fract(p-.5),g=1.-f;
  vec2 lo=-.5*f*g*g,hi=-.5*f*f*g;
  vec2 w=1.-lo-hi;
  vec2 d=px*((.5*f+f*f*(.5+1.5*g))/w-f);
  vec2 c=a+d;
  vec4 core=texture2D(paint,c);
  vec4 west=texture2D(paint,vec2(a.x-px.x*(1.+f.x),c.y));
  vec4 east=texture2D(paint,vec2(a.x+px.x*(2.-f.x),c.y));
  vec4 north=texture2D(paint,vec2(c.x,a.y-px.y*(1.+f.y)));
  vec4 south=texture2D(paint,vec2(c.x,a.y+px.y*(2.-f.y)));
  // Keep the four cubic taps. Relief follows the existing brush contours
  // only where all four neighbours belong to the opaque painted surface.
  vec3 l=vec3(.23,.65,.12);
  float safe=smoothstep(.87,.995,min(min(east.a,west.a),min(north.a,south.a)));
  relief=clamp(vec2(dot(east.rgb-west.rgb,l),dot(north.rgb-south.rgb,l)),
               vec2(-.21),vec2(.21))*safe*raster.z;
  vec4 row=lo.x*west+hi.x*east,col=lo.y*north+hi.y*south;
  vec4 result=(core*w.x*w.y+row*w.y+col*w.x)/(w.x+w.y-w.x*w.y);
  vec3 gain=clamp(result.rgb-core.rgb,vec3(-.089),vec3(.081));
  float covered=smoothstep(.86,.99,core.a);
  return vec4(core.rgb+gain*covered*raster.z,
    clamp(core.a+.60*raster.z*(result.a-core.a),0.,1.));
}
void main(){
  vec2 relief;
  vec4 paper=original(uv,relief);
  if(paper.a<.07)discard;
  vec3 N=normalize(n);
  float plate=1.-step(0.,morph.z);
  float depth=clamp(light.z,0.,1.);
  float under=clamp(light.y*42.+depth,0.,1.);
  float moon=light.w;
  float silver=coat.x;
  float fin=skin.y;
  float belly=1.-smoothstep(-1.,-.1,flank.x);
  float sky=smoothstep(-.22,.86,flank.x);
  float luma=dot(paper.rgb,vec3(.23,.65,.12));
  float pigment=smoothstep(.13,.83,luma);
  float ink=1.-smoothstep(.07,.31,luma);

  // A long soft source, a blue bounce from the water, and a narrow
  // moving band caught by the shoulders. Preserve dark identifying marks.
  vec3 diffuseLight=mix(vec3(1.,.964,.91),vec3(.75,.89,1.),moon);
  vec3 water=mix(vec3(.091,.44,.43),vec3(.038,.184,.288),max(depth,moon));
  vec3 key=mix(vec3(1.,.939,.798),vec3(.73,.88,1.),moon);
  float toward=dot(N,vec3(.275,.77,.573));
  float diffuse=clamp(.5+.5*toward,0.,1.);
  float edge=abs(N.z);
  float rim=(1.-edge)*(1.-edge)*(1.-fin);
  float lambert=.604+.535*diffuse;
  float occlusion=.112*belly+.075*rim;
  vec3 dye=paper.rgb;
  vec3 body=dye*(lambert-occlusion);
  // Pigment remains more visible below grazing metallic sheen.
  body+=.094*(dye-luma)*(1.-.57*silver)*(1.-.79*ink);
  body*=1.-vec3(.118,.036,.009)*belly;
  body*=1.-vec3(.107,.029,.004)*sky;
  body+=water*(.036+.11*belly)*(.4+.6*pigment);
  body*=mix(vec3(1.),diffuseLight,.28+.55*moon);
  body*=1.+(.069-.042*depth)*under*skin.z;
  body=mix(body,dye*vec3(.95,.958,.977),.43*fin);

  // Soft underwater surround and a directional window on the curved
  // shoulder. The two layers share the skin motion, not a tiled print.
  float cut=clamp(1.-fin-.55*wing.x,0.,1.);
  float enamel=cut*(1.-ink)*(.28+.72*silver);
  float nx=N.x-.54*rollLight.y*relief.x;
  float ny=N.y-.62*relief.y+rollLight.x;
  float skyward=ny*(1.25+.75*edge);
  float vault=smoothstep(-.62,.86,skyward);
  float crosslight=1.-smoothstep(.05,.94,abs(nx-.12));
  float angle=ny-.225+.19*nx+.048*skin.z+.167*(coatLight.y-.5);
  float strip=1./(1.+angle*angle*31.);
  float pearl=strip*strip*crosslight*(.77+.23*skin.z);
  float band=(1.-smoothstep(.035,.28,abs(ny+.41)))*(.74+.26*crosslight);
  vec3 seaSky=mix(vec3(.28,.88,1.),key,.04+.56*vault);
  vec3 shell=mix(vec3(.27,.83,.86),vec3(.78,.94,1.),moon);
  float floorLight=belly*belly;
  body*=1.-enamel*(.096+.175*belly+.096*sky+.205*rim);
  body+=enamel*water*(floorLight*.155+.075*band);
  vec3 reflectance=seaSky*(.07*vault+.316*pearl+.152*strip)
                  +shell*(.118*band+.031*belly);
  float gloss=cut*(1.-ink)*(.42+.58*silver);
  float glint=coatLight.y*gloss*(.122+.308*strip)*(1.-.61*pigment*pigment);
  body*=1.+coatLight.x*vec3(.74,.70,.61)-.071*floorLight*(1.-fin);
  vec3 color=body+(reflectance*enamel+key*rim*.083+glint*key)*(1.-.71*body);
  float trough=1.-smoothstep(.04,.365,abs(angle+.51));
  color*=1.-trough*gloss*vec3(.167,.116,.085);
  color+=shell*gloss*(.068*band+.109*rim)*(1.-color);
  color*=1.-coatLight.z*vec3(.26,.31,.32);
  color+=enamel*(.54+.46*crosslight)*(.022+.032*strip)
          *mix(vec3(-.44,.20,.85),vec3(.26,.29,-.15),vault);
  color*=1.-wing.y*vec3(1.21,1.14,.995);
  color+=key*(1.-color*.66)*pigment*(.147*wing.x+.079*wing.z);
  // Thin fin membrane transmits light between the existing painted rays.
  float membrane=smoothstep(.47,.96,fin)*(1.-smoothstep(.66,.82,uv.x));
  float film=membrane*smoothstep(.27,.87,luma);
  color+=film*(.068*key+.025*water);
  color*=1.+.074*flank.z+.124*film*rollLight.z+coatLight.w;

  // Follow two distinct painted lateral lines, in native plate pixels.
  // Only the jack has raised scutes along the caudal peduncle.
  if(raster.w>.04 && abs(keels)>.5){
    vec2 p=uv*region.zw/raster.xy;
    float jack=max(keels,0.);
    float sheet=raster.w*(.71+.29*skin.z)*smoothstep(.92,.99,paper.a);
    float longline=mix(102.-8.*smoothstep(80.,150.,p.x)
                         -27.*smoothstep(137.,196.,p.x)+8.*smoothstep(197.,240.,p.x),
                       124.-2.4*smoothstep(54.,118.,p.x)-10.4*smoothstep(119.,167.,p.x)
                          +3.4*smoothstep(170.,215.,p.x),jack);
    float y=p.y-longline;
    float track=smoothstep(46.+28.*(1.-jack),93.,p.x)*(1.-smoothstep(195.,230.,p.x));
    float crest=1.-smoothstep(.08,.83,abs(y+.48));
    float seam=1.-smoothstep(.27,1.19,abs(y-.42));
    float lightLine=sheet*track*(.39+.36*crosslight+.25*pearl);
    color+=lightLine*(key*crest*.19-color*seam*.147);
    if(jack>.5 && p.x<143. && abs(y)<6.){
      float span=smoothstep(46.,72.,p.x)*(1.-smoothstep(112.,143.,p.x));
      float cap=abs(y)*(.13+.052*span);
      float tile=fract(.253*p.x+.00058*p.x*p.x+.31*cap)-.5;
      float raised=1.-smoothstep(.02,.22,abs(tile-.091));
      float turn=1.-smoothstep(.02,.26,abs(tile+.14));
      float scute=span*sheet*(1.-smoothstep(.11,.82,cap))*(.68+.32*rollLight.x);
      color+=scute*(key*.15*raised-color*.16*turn);
    }
    // Pectoral veins converge on the actual opercular hinge. Leave the
    // free margin soft as it turns into the light.
    float reach=(mix(222.,223.,jack)-p.x)/mix(57.,67.,jack);
    if(reach>0.&&reach<1.){
      float height=mix(107.-14.*reach,131.-12.*reach,jack)
                 -mix(19.,14.,jack)*reach*(1.-reach);
      float camber=p.y-height;
      float side=smoothstep(.02,.28,reach)*(1.-smoothstep(.75,1.,reach));
      float vane=1.-smoothstep(.15,1.,abs(camber));
      float groove=1.-smoothstep(.26,1.48,abs(camber-1.3));
      float ray=1.-smoothstep(.06,.86,abs(camber-2.1-2.7*reach));
      float quill=1.-smoothstep(.10,.96,abs(camber-3.3-5.2*reach));
      color+=sheet*side*(key*(vane*.24+.109*ray+.095*quill)-.23*color*groove);
    }
  }

  // Corneal glaze tracks the painted pupil and follows the roll. Keep
  // the original catchlight and never stamp a second white dot on it.
  vec2 eye=(uv-iris.xy)*iris.zw;
  // The flatfish has both eyes on the same side of the head.
  if(morph.y<-.5&&eye.y< -1.27)eye=(eye+vec2(.16,1.92))*1.86;
  float d2=dot(eye,eye);
  if(d2<1.6){
   float m=1.-smoothstep(.69,1.05,d2);
   vec2 v=eye-vec2(.16*N.x,-.56+.22*N.y);
   float glass=(1.-smoothstep(.035,.34,dot(v,vec2(v.x,v.y*2.))))*.19;
   float line=(1.-smoothstep(.045,.21,abs(d2-.80)))*(.11-.067*eye.y);
   vec3 gaze=dye*(.79+.33*pigment)+key*line+vec3(.63,.89,1.)*glass;
   color=mix(color,gaze,m);
  }
  // Limit only over-bright reflected light. Preserve the colour ratios
  // of cadmium red and copper in the original translucent washes.
  float peak=max(color.r,max(color.g,color.b));
  float ceiling=.912-.024*silver;
  float excess=max(0.,peak-ceiling);
  color*=1.-excess*(1.-inversesqrt(1.+110.*excess*excess))/max(ceiling,peak);
  color*=mix(vec3(1.),vec3(.64,.84,.983),moon*.86);
  color*=1.-vec3(.289,.141,.046)*depth;
  color=mix(color,water,clamp(light.y+.034*depth,0.,.73));
  color=mix(color,dye,plate*.19);
${typeof tideInkShader==='string'?tideInkShader:''}
  gl_FragColor=vec4(color,paper.a*(1.-film*(.074+under*.101)));
}`);
 g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))throw Error(g.getProgramInfoLog(pr));g.useProgram(pr);
 let n=70,m=28,pts=[],idx=[];
 for(let side of [1,-1]){let o=pts.length/3;
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
 pts.push(i/n,j/m,side);if(i===n||j===m)continue;
 let a=o+j*(n+1)+i,b=a+n+1;idx.push(a,b,a+1,a+1,b,b+1)
 }}
 let buf=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,buf);g.bufferData(g.ARRAY_BUFFER,new Float32Array(pts),g.STATIC_DRAW);
 let v=g.getAttribLocation(pr,'pt');g.vertexAttribPointer(v,3,g.FLOAT,false,0,0);g.enableVertexAttribArray(v);
 g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),g.STATIC_DRAW);
 const upload=im=>{let q=g.createTexture();g.bindTexture(g.TEXTURE_2D,q);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);for(let k of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);return q};
 const tex=[upload(atlas),upload(extraAtlas)];
 let u=['pose','region','light','morph','axis','girth','coat','iris','raster','blade','keels','turnArc'].map(x=>g.getUniformLocation(pr,x));g.enable(g.DEPTH_TEST);
 // This WebGL context belongs to the fish pass. A new program after
 // context restoration starts with an empty cache and binds its own atlas.
 const motion=g.getUniformLocation(pr,'catchMove');
 const rubbed=lineTrip?g.getUniformLocation(pr,'transferInk'):null;
 let lastTurnArc=0,hadStroke=false;
 const cells=anatomy.map((_,id)=>cell(id));
 let plate=-1,boundAtlas=-1,lastView=0,lastHeight=0,lastMorph=-2,iw,ih,W0,H0,scales;
 swimmer=(id,x,y,w,swim,a,r,haze,slot=-1,curve=0,stroke=null)=>{
  const print=lineTrip?.print;
  if(rubbed)g.uniform3f(rubbed,print.ink,print.eye,print.gleam);
  const size=print?.hires?1920:bay?(bay.exporting?960:Math.min(736,Math.ceil(V.width*.36/16)*16)):folio?(folio.shot?960:Math.min(712,Math.ceil(V.width*.34/16)*16)):journal||play==='net'||play==='won'||play==='release'?960:play==='fight'?480:(V.width<1600?672:864);
  const resize=canvas.width!==size;
  if(resize){canvas.width=size;canvas.height=round(size*49/96)}
  const far=bay?!bay.exporting:!journal&&w<394&&play!=='fight'&&(play==='drop'||play==='nibble'||play==='bite'||play==='title'||slot>=0&&play==='won');
  const vw=far?min(size,round(w*V.width/W+40)):size,vh=far?round(vw*49/96):canvas.height;
  // Render all three harbor fish before handing the WebGL canvas to 2D.
  // One 2x2 layout fits the existing buffer even at full hover magnification.
  // Use even offsets to keep the sampling grid aligned across viewports.
  const batch=slot>=0,ox=slot===1?size>>1:0,oy=slot===2?(canvas.height>>2)*2:0;
  if(resize||lastView!==vw||lastHeight!==vh||ox||oy){
   g.viewport(ox,oy,vw,vh);lastView=ox||oy?0:vw;lastHeight=vh
  }
  if(far&&!batch){g.enable(g.SCISSOR_TEST);g.scissor(0,0,min(size,vw+2),min(canvas.height,vh+2))}
  const morph=stroke?.16+.49*stroke.drive:bay ? .16 : journal?-1:play==='bite'||play==='fight'?1:play==='nibble'?.38:.16;
  if(stroke){
   g.uniform4f(motion,stroke.bend,stroke.tail,stroke.breath,stroke.elapsed);
   hadStroke=true
  }else if(hadStroke){
   g.uniform4f(motion,0,0,0,0);hadStroke=false
  }
  if(plate!==id||resize){
   const [src,l,b,cw,ch]=cells[id],row=anatomy[id],fin=pectoral[id],ky=b+.5*ch;
   iw=src.width;ih=src.height;W0=cw;H0=ch;scales=row[12];
   const sheet=id>=36?2:+(id>=12);
   if(sheet===2&&!tex[2])tex[2]=upload(floodAtlas);
   if(boundAtlas!==sheet){
    g.bindTexture(g.TEXTURE_2D,tex[sheet]);boundAtlas=sheet
   }
   g.uniform4f(u[1],l/iw,b/ih,W0/iw,H0/ih);
   g.uniform4f(u[4],(ky-row[0])/W0,(ky-row[1])/W0,(ky-row[2])/W0,(ky-row[3])/W0);
   g.uniform4f(u[5],row[4]/W0,row[5]/W0,row[6]/W0,row[7]/W0);
   g.uniform4f(u[6],row[11],row[12],row[13],fin[4]/W0);
   g.uniform4f(u[7],(row[8]-l)/W0,(row[9]-b)/H0,W0/row[10],H0/row[10]);
   g.uniform4f(u[9],(fin[0]-l)/W0,(ky-fin[1])/W0,(fin[0]-fin[2])/W0,(fin[1]-fin[3])/W0);
   g.uniform1f(u[10],id===13?1:id===16?-1:0);
   plate=id;lastMorph=-2
  }
  if(lastMorph!==morph){
   g.uniform3f(u[3],id===23?1:id===9?.75:0,id===8?-1:[0,2,4,6,10,25,28,29,30,31,33].includes(id)?.92:0,morph);
   lastMorph=morph
  }
  const heading=cos(a);
  const visible=abs(heading)*min(vw,w*V.width/W)*min(1,.53*W0/H0)*.9;
  const zoom=cl((visible/W0-.86)*1.68);
  const facets=scales?cl((visible/scales-3.9)*.24):0;
  g.uniform4f(u[8],1/iw,1/ih,zoom,facets);
  g.uniform4f(u[0],swim,a,r,H0/W0);
  if(curve!==lastTurnArc){
   g.uniform1f(u[11],curve);
   lastTurnArc=curve
  }
  g.uniform4f(u[2],(print?.lock??(bay?bay.clock:folio?folio.clock:t))*2.54,haze,bay?0:haze>0&&rope?cl(rope.depth/port().bed):0,bay?Number(bay.port===3):folio?(folio.page>=9?1:0):site===3&&!journal?1:0);
  if(slot<=0)g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
  // A curved spine can expose both flanks in a single view. Let the
  // depth buffer pick the near side only during those brief turns.
  const half=idx.length>>1,both=curve!==0||abs(heading)<.0005;
  g.drawElements(g.TRIANGLES,both?idx.length:half,g.UNSIGNED_SHORT,!both&&heading<0?half*2:0);
  if(far&&!batch)g.disable(g.SCISSOR_TEST);
  const blit=()=>C.drawImage(canvas,ox,canvas.height-oy-vh,vw,vh,x-w/2,y-w*.2552,w,w*.5104);
  if(!batch)blit();
  return blit
 }
}
function fishArt(id,x,y,w,swim,a,r,haze=0){
 if(swimmer)return swimmer(id,x,y,w,swim,a,r,haze);
 const blit=()=>printFish(id,x,y,w*.86,w*.36);
 blit();return blit
}


let site=0,flavor=0,weight=1,tab=0,play='title',back='title',age=0,deep=0,held=false,rope=null,duel=null,level=0,selected=13,fx=720,fy=512,stress=.02,notice='',flash=0,bubbles=[],showHelp=false,historyBook={},muted=false,soundCtx,music=null;
let trophy=null;
let transfer=0,fromSide=-1,side=-1,pump=0,jig=0,waiting=0,faint=0,biteLength=1.68,mass=.3,points=0,grade=false,combo=0,bag=0,total=0,paused=false,journal=false,shown=-1,lastPulse=0;
const masses=[35,75,130],slots=['壹','贰','叁','肆'],port=()=>ports[site],spot=()=>port().fish[3*level+flavor];
function read(){try{let b=JSON.parse(localStorage.getItem('chaosheng.shelf2')||'{}');for(let i=0;i<catalog.length;i++){let v=b[i];if(v&&Number.isFinite(v.max)&&v.max>0&&Number.isSafeInteger(v.count)&&v.count>=1)historyBook[i]=v}}catch{}}
function write(){try{localStorage.setItem('chaosheng.shelf2',JSON.stringify(historyBook));return true}catch{return false}}
const known=()=>Object.keys(historyBook).length;
function unlock(){
 try{if(!soundCtx){soundCtx=new AudioContext();music=new Audio('media/song.m4a');music.loop=true;music.volume=.26;music.play().catch(()=>{})}
 if(soundCtx.state==='suspended'&&!muted&&visible())soundCtx.resume().catch(()=>{});music.muted=muted;if(!muted&&music.paused&&visible())music.play().catch(()=>{});if(muted)music.pause()}catch{}
}
function pluck(f=330,size=.08,d=.35,end=f*.94,pan=0){
 if(!soundCtx||muted)return;
 let o=soundCtx.createOscillator(),a=soundCtx.createGain(),now=soundCtx.currentTime;
 o.type='sine';o.frequency.setValueAtTime(f,now);o.frequency.exponentialRampToValueAtTime(end,now+d);
 a.gain.setValueAtTime(.0001,now);a.gain.exponentialRampToValueAtTime(size,now+.014);a.gain.exponentialRampToValueAtTime(.0001,now+d);
 o.connect(a);voiceAt(a,pan);o.start();o.stop(now+d+.018)
}
function wash(size){
 if(resonanceWash(size))return;
 if(!soundCtx||muted)return;let r=soundCtx.sampleRate,b=soundCtx.createBuffer(1,r*.45,r),v=b.getChannelData(0);for(let i=0;i<v.length;i++)v[i]=(random()-.5)*size*exp(-i/r*9);
 let src=soundCtx.createBufferSource(),f=soundCtx.createBiquadFilter();f.type='lowpass';f.frequency.value=1470;src.buffer=b;src.connect(f);voiceAt(f,play==='sail'?boat.turn*.5:cl((fx-720)/680,-.69,.69));src.start()
}
function splash(n=23,v=1){
 wash(.34*v);
 if(n<1||v<=0)return;
 // Freeze the point of impact. The fish and the boat move on independently.
 const colors=splash.colors||(splash.colors=[
  ['#52c4bf','#ffdfa7'],['#6ccfd7','#cff6eb'],
  ['#79accc','#ffc899'],['#5085ab','#bad3e4']
 ]);
 const fan={x:fx,y:fy,born:t,end:t,ink:colors[site],sheets:[]};
 const lanes=min(6,1+Math.floor(n/8));
 const lean=play==='fight'&&duel?cl(duel.angle,-1,1):0;
 const drift=port().flow*9+lean*21,phase=t*.93+lean*2;
 // Two flanks of one crest. Its folds set launch speeds without random speckle.
 for(let side=-1;side<=1;side+=2)for(let j=0;j<lanes;j++){
  const u=(j+.48)/lanes,fold=sin(8.4*u+phase+side*1.24);
  const dx=side*(1+9*u)*v,vx=side*(23+125*u+6*fold)*v+drift;
  const rise=(186-65*u*u+26*fold+6*side*lean)*v;
  const flight=2*rise/579,width=(1.86+.32*fold-.22*u)*(.62+.38*v);
  fan.sheets.push({dx,vx,rise,flight,width});
  fan.end=max(fan.end,t+flight+.2);
 }
 bubbles.push(fan);
}
function go(q){
 if(q!=='title')openWharf=false;
 if(q!=='net')landingPass=null;
 play=q;age=0;flash=0
}
function note(s){notice=s;flash=1.68}
// Three linked catches per coast. Progress is per task. A failed attempt never erases a stamp.
const routes=[
 ['晓港初航',[0,4,7],['上层收一尾','正口提线','连续换手 3 把']],
 ['听潮寻礁',[1,5,8],['试一次轻提','连续换手 4 把','用 75 克坠离礁']],
 ['追日远洋',[1,4,6],['待它跃起后收鱼','连续换手 5 把','正口提线']],
 ['望月夜渡',[0,3,6],['正口提线','35 克轻坠','用 130 克坠探底']]
];
let mission=false,marks=[0,0,0,0],stageNo=0,jigged=false,report='',pageMap=false;
function readRoute(){
 try{const v=JSON.parse(localStorage.getItem(tideKey('chaosheng.routes1')));if(Array.isArray(v)&&v.length===4&&v.every(m=>Number.isInteger(m)&&m>=0&&m<=3))marks=v}catch{}
}
function target(){return routes[site][1][stageNo]}
function need(){return routes[site][2][stageNo]}
function beginRoute(){
 trophy=null;castHint=null;mission=true;pageMap=false;stageNo=marks[site]%3;
 flavor=target()%3;ready()
}
function scoreTrial(){
 if(!mission)return;
 const rules=[[true,grade,duel.best>=3],[jigged,duel.best>=4,weight===1],[duel.run>=1,duel.best>=5,grade],[grade,weight===0,weight===2]];
 const ok=selected===port().fish[target()]&&rules[site][stageNo];
 if(!ok){report='再试一次  ·  '+catalog[port().fish[target()]][0]+'  /  '+need();return}
 const idx=++stageNo;
 marks[site]=max(marks[site],idx);
 try{localStorage.setItem(tideKey('chaosheng.routes1'),JSON.stringify(marks))}catch{}
 points+=idx*100;
 if(idx===3){report='三潮印已集齐  ·  '+routes[site][0]+' 完成';mission=false}
 else report='得第'+slots[idx-1]+'枚潮印  ·  下一尾  '+catalog[port().fish[target()]][0]
}
function routeMap(){
 hit=[];rect(0,0,W,H,grad(0,0,0,H,'#071f2cdc','#083843ec','#071f2cee'));
 tx('三 潮 试',720,123,62,ivory,brush);
 let r=routes[site];tx(r[0]+'   ·   '+port().n+'   /   已集 '+marks[site]+' 枚潮印',720,203,26,gold);
 r[1].forEach((j,i)=>{
  let x=328+i*392,id=port().fish[j];printFish(id,x,349,314,160);
  tx(catalog[id][0],x,466,37,ivory,brush);
  if(i<marks[site])seal(x+125,463,'印');
  tx(layers[Math.floor(j/3)]+'    /    '+baits[j%3],x,524,24,ivory);
  tx(r[2][i],x,575,25,gold)
 });
 action('‹  回 港',203,679,195,()=>{pageMap=false});
 action(marks[site]===3?'重 走 一 程':marks[site]?'接 着 钓':'接 下 海 试',720,673,254,beginRoute,true);
 tx('按顺序完成三项挑战，失手保留潮印。首半秒提线算正口。',720,756,22);
}

const boat={x:0,z:0,turn:0,speed:0,desired:0,pitch:0,roll:0,bob:0,ports:[],spot:null,live:false};
let freeRuns=0;
function sailOut(){
 reset();go('sail');
 Object.assign(boat,{x:0,z:0,turn:0,speed:0,coast:0,desired:0,live:true,spot:null});
 // Free sailing only. The branching voyage has its own routes and steering.
 const mirror=freeRuns%2?-1:1,turn=freeRuns++*.93;
 const visit=visits[site]++%3;
 boat.ports=[[-2.8,12,0,0],[4.6,22,1,1],[-5.6,33,2,2]].map(([x,z,layer,bait])=>{
  const base=x*mirror+.65*sin(turn+site*.73+layer*2);
  return {x:base,base,z,layer,bait:(bait+visit)%3,dist:Math.hypot(base,z)}
 });
 wash(.17)
}
function moor(spot){
 if(play!=='sail'||crossing&&!spot)return;
 trackSilver(spot);
 autopilot=null;boat.spot=spot;boat.coast=boat.speed/4.82;boat.desired=0;boat.speed=0;boat.turn=0;
 if(spot){flavor=spot.bait;if(crossing)weight=spot.layer===2?2:1}
 held=false;if(lesson){castLesson();return}ready();wash(.16);
 note(spot?schoolNotice():touchHints()?'已停船   ·   点掌舵出海再出发':'已停船   ·   可按 N 再出航')
}
function drawSoundings(b){
 const x=1255,y=211,w=220,h=218;
 C.save();
 C.translate(x,y);C.beginPath();C.roundRect(-w/2,-h/2,w,h,16);
 C.fillStyle=grad(-95,-94,73,107,'#153e46e8','#0c3039e8','#042432eb');C.fill();
 C.strokeStyle='#e9daaa9f';C.lineWidth=1.6;C.stroke();
 C.clip();
 // The outer ticks mark individual metres. The short segment ahead
 // is the predicted track at the current helm and current.
 let marks=drawSoundings.marks;
 if(!marks){
  const small=new Path2D(),large=new Path2D(),across=new Path2D(),up=new Path2D();
  for(let j=0;j<=36;j++){
   const p=j%6?small:large,sy=82-j*4.6;
   p.moveTo(-108,sy);p.lineTo(-108+(j%6?5:11),sy)
  }
  for(const m of [0,12,24,36]){across.moveTo(-85,82-m*4.6);across.lineTo(85,82-m*4.6)}
  for(const i of [-1,0,1]){up.moveTo(i*69,-84);up.lineTo(i*69,84)}
  marks=drawSoundings.marks={small,large,across,up}
 }
 C.lineWidth=1.36;C.strokeStyle='#f4ddad44';C.stroke(marks.small);
 C.strokeStyle='#ffe9baad';C.stroke(marks.large);
 if(autopilot){
  const dx=autopilot.x*7,dy=82-autopilot.z*4.6;
  C.save();C.setLineDash([3,5]);
  line(b.x*7,82-b.z*4.6,dx,dy,gold,1.4);
  C.restore();
  oval(dx,dy,18.55,36.8,interceptPoint()?'#83f7c030':'#ebc5771e');
 }

 // Paper chart with the same 36 metres as the run, bow up.
 C.lineWidth=1.5;C.strokeStyle='#fff9db35';C.stroke(marks.across);
 C.lineWidth=1.3;C.strokeStyle='#fff9db29';C.stroke(marks.up);
 for(let p of b.ports){
  const px=p.x*7,py=82-p.z*4.6;
  const col=p===interceptPoint()?jade:autopilot===p?gold:p.z<b.z-2.42?'#a2b1ae66':p.dist<6?gold:'#b1f6df';
  oval(px,py,13+3*sin(4*t+p.layer),10+2*sin(4*t+p.layer),col,1.6);
  if(p.z>b.z)button(x+px,y+py,98,54,()=>{autopilot=p;pluck(392,.05,.2)});
  oval(px,py,4,4,col);tx(['浅','中','深'][p.layer],px+(px<0?28:-28),py,18,col)
 }
 const px=b.x*7,py=82-b.z*4.6;
 C.translate(px,py);C.rotate(Math.atan((.94*b.turn+port().flow*.32/max(1,b.speed))*7/4.6));
 path('M0 -14 L10 11 L0 7 L-10 11 Z',ivory,'#59401c',1.8);
 line(0,-18,0,-29,gold,2);C.restore()
}
function helmHUD(){
 if(hunt)return huntHUD();
 const b=boat;
 rect(0,558,W,252,grad(0,558,0,810,'#041e2900','#011620bd'));
 shade(720,146,469,111,.65);
 if(crossing){
  const p=autopilot;
  tx('追'+(p.seal?'逆':'顺')+'流   ·   '+catalog[p.id][0],720,122,35,gold,brush);
  tx('船正跟随鱼群   ·   点另一侧可改道',720,177,23);
  for(let i=0;i<2;i++){
   const s=boat.ports[i],x=i?1156:284;
   action((i?'逆流   ':'顺流   ')+layers[s.layer],x,676,266,()=>passageAim(i),course===i);
   tx(baits[s.bait]+'   /   '+(i?'短咬口':'长咬口'),x,753,23)
  }
  tx(p.dist.toFixed(1)+' 米',720,681,35,ivory,brush);
  tx('靠近自动停船',720,738,22,gold);
  return
 }
 drawSoundings(b);
 const school=b.ports.find(p=>p.z>b.z);
 const offset=school?school.x-b.x:0;
 const bearing=abs(offset)<1.55?'保持航向':offset<0?'往左打舵':'往右打舵';
 tx(autopilot?'正在追'+catalog[port().fish[autopilot.layer*3+autopilot.bait]][0]:school?layers[school.layer]+'鱼群    ·    '+bearing:'前方水深，可以停船了',720,124,32,ivory,brush);
 tx(Math.round(b.z)+' / 36 米    ·    '+(b.speed*1.944).toFixed(1)+' 节    ·    '+(port().flow>0?'东流':'西流'),720,175,23,gold);
 for(let s of [-1,1]){
  let x=720+s*514;
  tx(s<0?'‹  左 舵':'右 舵  ›',x,687,35,s===b.desired?gold:ivory,brush);
  tx(touchHints()?(s<0?'按住左侧':'按住右侧'):s<0?'长按左侧   A':'长按右侧   D',x,743,22)
 }
 // The launch and stop controls share a thumb position. Clear the quay first.
 if(age<.50){
  button(720,698,254,78,()=>{});
  tx('离   港',720,693,32,gold,brush);
  const wake=23+77*cl(age*2);line(720-wake,723,720+wake,723,gold,2)
 }else action(interceptPoint()?'截 住 鱼 群':'停 船 手 钓',720,698,254,manualStop,true);
 tx(interceptPoint()?'现在停船，钓到这群鱼多得 80 分':'点鱼名跟随，接近时可提前停船截鱼',720,767,21,interceptPoint()?jade:ivory)
}
// The foredeck and stationary gunwales share one cached painting each.
// All positions use the 1440 x 810 logical viewport. Positive pitch lifts the bow.
function drawBoat(speed,turn,pitch,roll,bob,atSea){
  const sea=typeof site==='number'?site:0
  let cache=drawBoat.layers
  if(!cache||cache.site!==sea)cache=drawBoat.layers={site:sea}
  const half=z=>10+z*(1.76-.00123*z)
  const art=atSea?(cache.bow||(cache.bow=paint(true))):(cache.rail||(cache.rail=paint(false)))
  C.save()
  if(atSea){
    C.translate(720+turn*13+roll*166,525+bob*.79-pitch*290-speed*5)
    C.rotate(roll*.88)
    C.transform(1+pitch*.14,0,-turn*.044,1+pitch*.90,0,0)
    // Hold the stem and projected water plane in the exact frame used by
    // bowHistory. The upwind shoulder settles first after a change of helm.
    const track=typeof swellTrack==='object'?swellTrack:null
    const clock=typeof t==='number'?t:0
    for(let s=-1;s<=1;s+=2){
      const depth=track?(s<0?track.portDepth:track.starboardDepth):0
      const bite=Math.min(1,Math.max(0,.36+(track?.impact||0)*.45+s*(.16*turn+roll)+depth*1.7))
      const flow=speed*(.24+.76*bite)
      C.save();C.scale(s,1)
      // Contact shadow follows the hull rather than an independent ellipse.
      C.globalAlpha*=.51+.33*bite
      C.fillStyle=['#09282d91','#0b2e3885','#291d2e85','#0718329c'][sea]
      C.beginPath();C.moveTo(11,1)
      C.bezierCurveTo(75+flow*20,33,266+flow*33,136,half(328)+18,328)
      C.lineTo(350,328);C.lineTo(0,5);C.closePath();C.fill()
      if(flow>.03){
        C.globalAlpha*=Math.min(1,flow*1.44)
        C.fillStyle=['#fff2ca','#d7fbf8','#ffcf98','#afdaff'][sea]
        for(let j=0;j<2;j++){
          const k=clock*6.4+s*2.8+j*1.7
          const start=9+22*j+6*Math.sin(k*.61)
          const extent=65+flow*(130-23*j)+21*Math.cos(k*.71)
          const lip=(z,q)=>half(z)+18+(14+22*j+11*Math.sin(k-q*7))*flow*Math.sin(q*Math.PI)
          C.beginPath()
          for(let i=0;i<=13;i++){
            const q=i/13,z=start+extent*q
            const a=lip(z,q)+(j?7:2)*flow
            if(i)C.lineTo(a,z);else C.moveTo(a,z)
          }
          for(let i=12;i>0;i--){
            const q=i/13,z=start+extent*q
            C.lineTo(lip(z,q)+(j?7:2)*flow+(j?4.6:12.1)*flow*Math.sin(q*Math.PI)*(1+.61*Math.cos(k-q*12)),z)
          }
          C.closePath();C.fill()
        }
        const crest=flow*flow
        // A curling shoulder stays attached to the bow even at half speed.
        const f=47+17*Math.sin(clock*4.53+s*1.2)+15*depth
        const X=half(f)+14,e=crest*(30+16*Math.sin(clock*6.4-s))
        C.beginPath();C.moveTo(X,f)
        C.bezierCurveTo(X+e*.43,f-8*crest,X+30+e*1.12,f+5-e*.31,X+78+e,f+42-e*.36)
        C.bezierCurveTo(X+66+e,f+39-e*.36,X+19+e,f+7-e*.19,X+17,f+10)
        C.closePath();C.fill()
      }
      C.restore()
    }
    C.drawImage(art,-582,-36,1164,460)
    // The reflected sun moves over the polished forward rail as the boat
    // pitches. Keep its foot inside the bevel at both extremes of heel.
    for(let s=-1;s<=1;s+=2){
      C.save();C.scale(s,1)
      const center=110+pitch*342+s*(turn*22+roll*510)+bob*2
      const z0=Math.max(27,center-55)
      C.globalAlpha*=Math.min(.92,Math.max(.08,.49+s*(roll*2.5+.22)+pitch))
      C.fillStyle=sea===3?'#b8eaff':'#fff4c8'
      C.beginPath();C.moveTo(half(z0)-4,z0)
      for(let j=1;j<13;j++){let z=z0+7*j;C.lineTo(half(z)-4, z)}
      for(let j=11;j>0;j--){let z=z0+7*j;C.lineTo(half(z)-4-6*Math.sin(Math.PI*j/12),z)}
      C.fill()
      // A narrower broken return crosses the copper beside the cleat.
      C.globalAlpha*=.73
      C.beginPath();C.moveTo(11,20)
      C.quadraticCurveTo(24+roll*83,22,46,19)
      C.quadraticCurveTo(31,24+4*pitch,11,20);C.fill()
      C.restore()
    }
  }else{
    for(const side of [-1,1]){
      C.save()
      C.translate(side<0?0:1440,652+bob*.55-pitch*46+side*roll*297)
      C.scale(-side,1);C.rotate(-side*roll*.35)
      C.drawImage(art,-46,-73,461,355)
      C.restore()
    }
  }
  C.restore()

  function paint(sailing){
    const canvas=document.createElement('canvas')
    const k=1.5
    canvas.width=Math.ceil((sailing?1164:461)*k)
    canvas.height=Math.ceil((sailing?460:355)*k)
    const g=canvas.getContext('2d')
    const {sin,cos,PI}=Math
    g.setTransform(k,0,0,k,(sailing?582:46)*k,(sailing?36:73)*k)
    g.lineJoin='round';g.lineCap='round'
    function wash(x,y,X,Y,...colors){
      const v=g.createLinearGradient(x,y,X,Y)
      colors.forEach((c,i)=>v.addColorStop(i/(colors.length-1),c))
      return v
    }
    function shape(d,c,b,w=1){
      const p=typeof d==='string'?new Path2D(d):d
      if(c){g.fillStyle=c;g.fill(p)}
      if(b){g.strokeStyle=b;g.lineWidth=w;g.stroke(p)}
      return p
    }
    function oval(x,y,a,b,c,angle=0){
      g.beginPath();g.ellipse(x,y,a,b,angle,0,PI*2);g.fillStyle=c;g.fill()
    }
    function bolt(x,y,r){
      oval(x-.3,y+.45*r,r*1.14,r*.77,'#281a17c9')
      oval(x,y,r,r*.63,wash(x-r,y-.6*r,x+r,y+.44*r,'#896149','#ffe1a7','#946344','#463535'))
      oval(x+.16*r,y-.16*r,r*.37,r*.16,'#594334',.45)
      oval(x+.04*r,y-.39*r,r*.54,r*.13,'#fff0b9e3')
    }
    const bronze=wash(-60,0,60,0,'#5d4233','#dca469','#846649','#49332c','#e9bf7a','#886343')
    const rim=wash(0,0,0,322,'#f2c178','#b67842','#a56b40','#694432','#332c29')
    const wood=['#a56239','#ab784f','#b97a45','#bd854e','#aa6e3e','#c58047','#b37844']
    const gold=sea===3?'#a6d2df':'#ffe0a1'
    // Specular highlights follow long growth lines. All grain is fixed to its plank.
    function rail(d,near){
      const w=near?32:17
      shape(d,null,'#302622',w+7)
      shape(d,null,rim,w+2)
      shape(d,null,'#61352087',w-5)
      shape(d,null,'#f5b26b65',w-9)
      for(let j=-4;j<=4;j++){
        g.save();g.translate(0,j*w*.094)
        shape(d,null,j===-4?gold:j%2?'#f7c58570':'#40201758',j===-4?1.7:.92)
        g.restore()
      }
    }
    function finish(){
      const shade=[
        ['#ffcc7710','#14272f08','#061d355d'],
        ['#a6d6d720','#26627425','#112c4277'],
        ['#ff88341c','#8a2b242d','#22193470'],
        ['#2b638556','#17436288','#071936b1']
      ][sea]||['#0000','#0000','#13243485']
      g.globalCompositeOperation='source-atop'
      g.fillStyle=wash(0,sailing?-15:-30,0,sailing?338:255,...shade)
      g.fillRect(-590,-80,1180,540)
      return canvas
    }
    if(!sailing){
      // The fisherman is turned away from the bow. Keep both hand silhouettes clear.
      const edge='M-59 -31 Q101 53 404 253'
      shape('M-59 -31 Q101 53 404 253 L426 314 H-62Z',wash(16,94,115,261,'#774630','#482f28','#1b2024'))
      for(let j=0;j<4;j++){
        g.save();g.translate(0,22+j*32)
        shape(edge,null,'#291a15b3',2.4);g.translate(0,2)
        shape(edge,null,'#b6825666',1.4);g.restore()
      }
      g.save();g.translate(0,20);shape(edge,null,'#120f15aa',19);g.restore()
      g.save();g.translate(0,36)
      shape(edge,null,'#361b18',21)
      shape(edge,null,wash(-10,0,213,166,'#327377','#104347','#092934'),16)
      g.translate(0,6);shape(edge,null,'#82cbb8',1.8);g.restore()
      rail(edge,true)
      shape('M-49 -44 Q111 40 403 234',null,'#543926',5)
      shape('M-49 -45 Q111 39 403 233',null,gold,1.55)
      g.save();g.translate(73,43);g.rotate(.535)
      shape('M-33 -14 L30 -14 L35 11 L-27 12Z',bronze,'#503524',1.7)
      shape('M-32 -12 L30 -12',null,gold,1.4)
      bolt(-23,-2,3.8);bolt(26,-2,3.8)
      oval(2,-1,14,8,'#322923');oval(2,-4,14,7,'#d2ac75');oval(2,-4,10.5,4.5,'#12212a')
      shape('M-11 -4 Q0 -15 15 -5',null,gold,1.29)
      for(const x of [-43,-38,-33]){
        g.save();g.translate(x,-2)
        shape('M0 -19 Q4 0 -3 20',null,'#301b18',6.2)
        shape('M0 -19 Q4 0 -3 20',null,wash(0,-18,0,17,'#d54e23','#fea35e','#9c321d','#572523'),4.9)
        shape('M.3 -18 Q3 -14 1 -3',null,'#ffd794',1.1)
        g.restore()
      }
      g.restore()
      return finish()
    }
    // Longitudinal deck seams meet at the horizon, 185 px above the stem.
    function rimPath(offset){
      const q=new Path2D()
      for(let z=0;z<=432;z+=4){
        const px=half(z)-offset*(1+z/258)
        if(!z)q.moveTo(px,z);else q.lineTo(px,z)
      }
      return q
    }
    const hull=new Path2D()
    hull.moveTo(-10,0);hull.lineTo(10,0)
    for(let z=0;z<=432;z+=4)hull.lineTo(half(z),z)
    for(let z=432;z>=0;z-=4)hull.lineTo(-half(z),z)
    hull.closePath()
    shape(hull,'#362725','#201e1c',5)
    g.save();g.clip(hull)
    const deckX=(p,z)=>p*(185+z)/386
    for(let i=-6;i<=6;i++){
      const l=73*i-36.5,r=l+73
      const panel=new Path2D()
      panel.moveTo(deckX(l,0),0);panel.lineTo(deckX(r,0),0)
      panel.lineTo(deckX(r,432),432);panel.lineTo(deckX(l,432),432);panel.closePath()
      const front=wood[(i+7)%7]
      const tone=i===0?wash(0,50,13,330,'#82351e','#c67039','#98391d','#64362b'):
        wash(deckX(l,20),23,deckX(r,220),342,front,'#dfaa67',front,wood[(i+9)%7],'#633928')
      shape(panel,tone,'#2c211c',2.6)
      g.save();g.clip(panel)
      for(let j=0;j<14;j++){
        const fiber=new Path2D(),p=l+2+j*5.12+2.23*sin(j*71+i)
        for(let z=0;z<=440;z+=8){
          const angle=i*3.42+j*.23+z*.027
          const drift=2.09*sin(angle)+1.44*cos(.013*z-i*2.57)+.21*sin(.104*z+j)
          const x0=deckX(p+drift,z)
          if(!z)fiber.moveTo(x0,z);else fiber.lineTo(x0,z)
        }
        shape(fiber,null,j%3===0?'#ffdd9456':j%2?'#5e2a163c':'#ffeabe38',.44+1.19*(1+cos(j*4.217)))
      }
      // Taper each runout around a cathedral of latewood.
      const z=86+33*((i+7)%5)+22*cos(3.72*i)
      g.save();g.translate(deckX(73*i,z),z);g.rotate(-Math.atan(73*i/386))
      shape('M-20 103 C-15 54 -17 20 -9 -14 C-3 -36 -3 -50 5 -54 C16 -37 10 27 26 100 C17 92 12 63 9 26 Q1 -36 -4 2 Q-7 72 -20 103Z',
        wash(0,-58,0,102,'#94451d20','#6c321829','#f3b66e00'))
      for(let k=0;k<3;k++){
        g.save();g.translate(2*k,20*k-17)
        g.scale(1-.2*k,.84)
        shape('M-20 103 Q-17 2 5 -55 Q15 -46 16 21 T28 107',null,k===1?'#642c193d':'#ffe3a556',1.07)
        g.restore()
      }
      g.restore()
      const cut=new Path2D()
      cut.moveTo(deckX(l+2,0),0);cut.lineTo(deckX(l+2,432),432)
      shape(cut,null,'#ffdf9bb9',1.9)
      if(i===0){
        for(const s of [-1,1]){
          g.save();g.scale(s,1)
          shape('M14 0 L46 430',null,'#ffcb7b9b',2.31)
          shape('M10.7 0 L41.8 430',null,'#61251497',1.51)
          g.restore()
        }
      }
      if((i+6)%3===1){
        g.save();const z=177+35*sin(i*4.2)
        g.translate(deckX(73*i,z),z);g.rotate(-Math.atan(73*i/386))
        for(let j=0;j<4;j++)oval(0,0,6.7-j*1.5,17-j*4,j%2?'#4b281c54':'#d09a6542',.07)
        g.restore()
      }
      g.restore()
    }
    g.fillStyle=wash(-320,50,280,235,'#101f2eb4','#44281e30','#f8bc691e','#ffda8a4c','#401d1366')
    g.fillRect(-581,0,1162,430)
    // Pair hardwood plugs on either side of the offset butt joints.
    for(const [p,z] of [[-146,150],[-73,211],[73,101],[219,239],[-219,273]]){
      const k=(185+z)/386
      g.save();g.translate(deckX(p,z),z);g.scale(k,k)
      shape('M-35 1 Q0 -1 35 1',null,'#58311dbb',1.9)
      shape('M-35 3 Q-2 1 35 3',null,'#ffda938f',1.3)
      for(const side of [-1,1]){
        for(const u of [-10,12]){
          const x=side*23+u*p/386
          oval(x,u,3.9,2.6,'#f2bc79b3')
          oval(x,u-.85,3.8,2.35,'#573526df')
          oval(x+.6,u-.5,2.86,1.68,'#995831')
        }
      }
      g.restore()
    }
    // Raking light catches the raised lip of the king plank.
    for(let side=-1;side<=1;side+=2){
      g.save();g.scale(side,1)
      shape('M14 62 L22 81 Q31 210 62 422 L51 417Z',wash(28,64,33,300,'#ffe1a8ce','#f9ba6278','#9b492a00'))
      g.restore()
    }
    for(const s of [-1,1]){
      g.save();g.scale(s,1)
      shape(rimPath(24),null,'#190e11a8',s<0?28:18)
      shape(rimPath(19),null,'#2e1e1c',22)
      shape(rimPath(18),null,wash(0,0,0,292,'#376966','#123e42','#427c74','#17373c'),13)
      shape(rimPath(23),null,'#85b8a4',1.85)
      shape(rimPath(15),null,'#e19853',2.38)
      g.restore()
    }
    g.restore()
    // A transverse oak breasthook and bronze retaining plate.
    shape('M-114 96 Q-9 56 112 84 L0 2Z','#2319147f')
    shape('M-103 77 Q0 49 103 77 L93 62 H-93Z',wash(0,56,0,86,'#7e4528','#492518','#392525'),'#322218',2.1)
    const cross=shape('M-102 67 L-5 1 H5 L102 67 Q0 45 -102 67Z',wash(0,0,0,67,'#754125','#e1a45f','#b57544','#f6c57d'),'#42281b',2)
    g.save();g.clip(cross)
    for(let j=1;j<14;j++)shape('M-100 '+j*5+' q65 -12 106 -8 t105 7',null,j%2?'#f3c98c7c':'#4a241d52',1)
    shape('M-108 65 Q0 42 108 65',null,gold,2.8)
    g.restore()
    for(const s of [-1,1]){
      g.save();g.scale(s,1)
      rail(rimPath(2),false)
      shape(rimPath(-4),null,'#704427',3)
      shape(rimPath(-5),null,gold,1.1)
      // Oak rub strips are scarfed into the rails. The clench nails sit
      // on the same projected station as their backing straps.
      for(const z of [52,123,228,349]){
        const x=half(z)-2,k=.89+z/360
        g.save();g.translate(x,z);g.rotate(Math.atan(1/(1.76-.00246*z)));g.scale(k,1)
        shape('M-13 -9 Q0 -12 12 -9 L14 10 Q0 13 -11 10Z',
          wash(0,-10,0,10,'#c7894a','#f7d08b','#98683f','#603a2b','#b58251'),'#46352a',1.4)
        shape('M-11 -6 Q1 -9 12 -6 M-11 7 L13 7',null,gold,1)
        bolt(-6,0,2.45);bolt(7,0,2.45)
        g.restore()
      }
      g.restore()
    }
    shape('M-42 14 Q-28 5 -16 -8 L-13 -18 Q0 -24 13 -18 L16 -8 Q28 5 42 14 L31 19 L0 8 L-31 19Z',bronze,'#32271d',1.8)
    shape('M-12 -15 Q0 -12 12 -15 L11 4 Q0 9 -11 4Z',wash(-11,0,11,0,'#1d3b3e','#39756a','#28574f','#193d3f'),'#6f4325',1)
    shape('M-13 -18 Q0 -22 13 -18 Q0 -11 -13 -18Z',gold)
    shape('M-40 14 Q-16 -7 -14 -13 M40 14 Q16 -7 14 -13',null,gold,1.8)
    bolt(-26,10,2.45);bolt(26,10,2.45);bolt(0,-6,2.85)
    // Two-horn cleat, a projected shadow and a coiled three-strand painter.
    shape('M-40 44 L43 42 L-2 86 L-39 86 L-48 76 L-83 80 L-81 72Z','#2c1c1e87')
    shape('M-38 42 H38 L43 56 H-43Z','#472721','#201917',2)
    shape('M-34 36 H34 L42 51 H-42Z',bronze,'#42291d',2)
    shape('M-39 49 H40',null,gold,1.35)
    bolt(-31,44,2.9);bolt(31,44,2.9)
    for(const x of [-15,15]){
      g.fillStyle=wash(x-6,0,x+6,0,'#251f21','#755242','#eee1b2','#896d52')
      g.fillRect(x-6,27,12,17)
    }
    shape('M-50 18 Q-36 21 -22 20 L22 20 Q36 21 50 18 L47 26 Q36 32 21 32 H-21 Q-36 32 -47 26Z',bronze,'#422d26',1.6)
    shape('M-50 18 Q-26 22 0 18 Q29 22 50 18 Q30 24 13 23 H-13 Q-29 25 -50 18Z',gold)
    shape('M-42 27 Q-13 34 3 29 Q37 32 43 26',null,'#54322ba6',2)
    function ropeStroke(route,w){
      const d=new Path2D(),lay=new Path2D(),thread=new Path2D()
      let x,y,step=0
      for(const [X,Y] of route){
        if(x===undefined)d.moveTo(X,Y)
        else{
          d.lineTo(X,Y)
          const dx=X-x,dy=Y-y,len=Math.hypot(dx,dy)
          step+=len
          if(step>w*.58&&len>.001){
            step-=w*.58
            const a=dx*w/len,b=dy*w/len
            lay.moveTo(X-.21*a-.4*b,Y-.21*b+.4*a)
            lay.quadraticCurveTo(X+.21*a,Y+.21*b,X+.27*a+.38*b,Y+.27*b-.38*a)
            thread.moveTo(X-.23*a-.18*b,Y-.23*b+.18*a)
            thread.quadraticCurveTo(X+.09*a,Y+.09*b,X+.17*a+.34*b,Y+.17*b-.34*a)
          }
        }
        x=X;y=Y
      }
      g.save();g.translate(-3.1,4.9);shape(d,null,'#21161994',w+3.6);g.restore()
      shape(d,null,'#3b291e',w+1.65);shape(d,null,'#895627',w)
      g.save();g.translate(.6,-1.1);shape(d,null,'#eec684',w*.72);g.restore()
      shape(lay,null,'#713e20c6',1.15);shape(thread,null,'#fff3c6e0',1.19)
    }
    function run(m,a,b,c,d){
      const route=[]
      for(let j=0;j<=m;j++){
        const q=j/m,r=1-q
        route.push([0,1].map(i=>r*r*r*a[i]+3*q*r*r*b[i]+3*r*q*q*c[i]+q*q*q*d[i]))
      }
      return route
    }
    ropeStroke(run(29,[-20,33],[-26,43],[27,43],[20,32]),6.6)
    ropeStroke(run(24,[20,33],[12,44],[-11,27],[-19,34]),6.8)
    const lead=run(42,[-19,34],[-23,45],[4,38],[33,57]).concat(run(72,[33,57],[62,87],[71,156],[167.42,156]))
    ropeStroke(lead,7.7)
    const coil=[]
    for(let j=0;j<=540;j++){
      const v=j/160,a=v*2*PI-PI/2,rx=54-v*10.8,ry=34-v*7.25
      coil.push([190+rx*cos(a)+.664*ry*sin(a),190+ry*sin(a)])
    }
    ropeStroke(coil,8.3)
    const start=coil[540]
    ropeStroke(run(77,start,[124,183],[101,103],[36,118]),8.5)
    g.save();g.translate(37,118);g.rotate(-.18)
    shape('M-3 -5 H11 Q14 0 11 5 H-3 Q-5 0 -3 -5Z',wash(0,-5,0,5,'#7d2519','#fe8045','#b1311a','#4b261b'),'#52281a',1)
    for(let n=0;n<12;n+=3)shape('M'+n+' -4 q2 4 0 8',null,'#571d1496',1.2)
    g.restore()
    return finish()
  }
}

function boatLayer(){
 if(hunt&&play==='sail')paintHunt();else shoals();
 if(lesson?.sounder&&play==='sail'){
  // The welcoming arc runs on the opposite side from the bait marker.
  const d=port().flow>0?1:-1;
  porpoise(720-d*372,521,.72,age-1.08,1.22,477,d,true)
 }
 if(boat.coast>.02){let a=cl(boat.coast);C.save();C.translate(0,345*(1-a)*(1-a));C.globalAlpha=a;drawBoat(a,0,boat.pitch,boat.roll,boat.bob,true);C.restore()}
 if(['sail','ready','drop','nibble','bite','fight','lost'].includes(play)&&typeof drawBoat==='function')
  drawBoat(cl(boat.speed/4.82),boat.turn,boat.pitch,boat.roll,boat.bob,play==='sail')
}

function ready(){pursuit=null;report='';jigged=false;deep=0;transfer=0;held=false;duel=null;rope=new Line;stress=0;pump=0;jig=0;waiting=0;faint=0;level=0;side=-1;go("ready")}
function drop(){rope=new Line;go('drop');held=true;deep=0;jig=0;side=-1;pump=.18;waiting=0;faint=0;lastPulse=0;fx=720;fy=525;splash(16,.7)}
function snap(reason){if(play==='lost')return;passageFail();deep=0;combo=0;go('lost');held=false;notice=reason;splash(16,.65);pluck(246,.095,.64,64)}
function hook(){const liftView=deep>.94&&underwater.view?.line===rope;deep=0;grade=age<=.55;
 const target=lesson?.race;
 duel=new Fight(selected,target?.depth??Math.max(rope.depth,rope.out*.89),mass);
 if(lesson?.chum)chumHook(duel)
 if(liftView)duel.lens=true;
 // The first escape follows the cross-current at the hook. A rival that
 // overtakes the resident arrives on the other tack.
 duel.turn=target?.turn??(rope.bend<0?-1:1)*(pursuit?-1:1);
 if(lesson?.giant)startPace(duel,target);
 go('fight');side=-1;pump=.23;stress=.45;splash(25,1.15);pluck(310,.055,.21,764)}
function landed(){
 if(lineTrip)return lineTrip.land()
 let rec=historyBook[selected]||{count:0,max:0};const fresh=rec.count===0,heavier=mass>rec.max;
 rec.count++;rec.max=max(mass,rec.max);historyBook[selected]=rec;
 const bonusPair=tandemCredit(duel);
 duel.turtleArrival=(fresh||duel.tandem?.fresh)&&localCatch()>=3&&localCatch()-Number(fresh)-Number(!!duel.tandem?.fresh)<3&&riding(lesson)&&lesson.folio==null&&!lesson.sounder;
 setMoonArrival(duel,selected,fresh);
 if(duel.tandem?.landed){
  const q=duel.tandem
  setMoonArrival(duel,q.id,q.fresh)
  if(fresh&&q.fresh&&layerMask()===7&&Math.floor(port().fish.indexOf(q.id)/3)===lesson.layer&&
   port().fish.slice(lesson.layer*3,lesson.layer*3+3).every(id=>id===selected||id===q.id||!historyBook[id]))duel.newMoon=true
 }
 const fin=duel.finish||0;
 if(fin===90)rec.clean=(Number.isSafeInteger(rec.clean)?rec.clean:0)+1;
 points=bonusPair+round(52+24*sqrt(mass)+duel.best*8+(grade?44:0)+(fresh?80:0))+collectTurn(rec)+fin+finishDraw(duel,rec);
 const chase=boat.spot?.hunted&&boat.spot.id===selected?boat.spot:null;
 // A matched surface school is cleared by schoolCredit. Validate the line first.
 if(duel.inlet)chumWin(duel,rec)
 const shoal=schoolCredit();
 if(shoal){
  points+=shoal;
  if(chase){
   rec.track=trackCount(selected)+1;duel.tracked=true;
   rec.closest=min(Number.isFinite(rec.closest)?rec.closest:Infinity,chase.gap);
   report=(shoal===360?'精准截鱼':'截住鱼群')+'  +'+shoal+'    ·    '+port().n+'   '+trailProgress()+' / 3'
  }else report=(shoal===205?'截住鱼群  +205':'追到鱼群  +125')+(report?'    ·    '+report:'')
 }
 if(lesson){
  const n=localCatch(),goal=nextGoal(site,true);
  const lets=duel.releases||0;
  const bonus=(lesson.giant?min(1,lets):lets)*50+(duel.turns?80:0);points+=bonus;
  report=(bonus?'含顺势放线 +'+bonus+'   ·   ':'')+(n===9?port().n+'已集齐':port().n+'   '+n+' / 9')+'    ·    '+(known()===catalog.length?'海鱼谱已集齐':'下一尾   '+(goal.site!==site?ports[goal.site].n+' · ':'')+goal.name)
  if(lesson.giant&&selected===lesson.id){stampCatch(rec,bonus);if(lesson.schoolRun)markVisit(rec)}
  else if(lesson.reef)report=sightWin(rec);
  else if(!lesson.giant){noteRush(rec,fin);soundLanding(rec);report=folioWin(bonus,riding(lesson)?afterCatchGoal():goal)}
 }
 if(duel.struck)ternStamp(duel,rec);
 if(duel.pilotCatch)scullScore(duel,rec);
 markFlourish(duel,rec);
 earnBreach(duel,rec);haulSilver(duel,rec);twinStamp(duel,rec);
 scoreTrial();passageCatch();total+=points;combo++;bag++;
 held=false;go('won');bubbles=[];wash(.31);
 const rival=lesson?.race;
 if(!write())notice='仅记本局';
 else if(rival){
  const lead=rival.ticks-duel.pace.ticks;
  notice=lead>0?'刷新用时':lead===0?'追平用时':duel.turns?'再接再厉':'试试回身快收'
 }else notice=fresh?'新入鱼谱':heavier?'刷新重量纪录':'再度相逢';
 pluck(392,.11,1.2);pluck(587,.077,1.3);pluck(784,.054,1.9)
}
function leaveBoat(){challenges=false;lesson=null;hunt=null;Object.assign(boat,{live:false,coast:0,spot:null,turn:0,desired:0,x:0,z:0,speed:0})}
function reset(){if(cove)stopWatch();closeFolio();closePrint();pursuit=null;trophy=null;crossing=null;chart=false;castHint=null;autopilot=null;leaveBoat();pageMap=false;mission=false;held=false;transfer=0;pump=0;go('title');duel=null;rope=null;side=-1;stress=0;deep=0;bubbles=[]}
function toggleBook(){if(crossing)return;if(journal){journal=false;shown=-1}else if(['title','ready','won','lost'].includes(play)){journal=true;tab=site;shown=-1}held=false}
function act(a){
 if(pageMap){beginRoute();return}
 if(paused||journal)return;
 if(play==='title'){if(!inShallows())ready();return}
 if(lesson&&!['won','release'].includes(play)){lesson.pressed=true;guideAction();return}
 if(play==='sail'){if(crossing)passageAim(a>0?1:0);else {autopilot=null;boat.desired=a}return}
 if(play==='ready'){drop();return}
 if(play==='drop'){if(!pursuit)held=true;return}
 if(play==='nibble'){snap('只是在试饵，提早了');return}
 if(play==='bite'){hook();return}
 if(play==='fight'){
 if(tryGuide(a))return;
 const previous=duel.last,alternate=!!previous&&previous!==a;
 held=true;
 if(duel.haul(a)){
  takeLine(duel,alternate);fromSide=side;transfer=side===a?0:.29;side=a;pump=.31;
  if(previous===a)note('换一只手拉得更远')
 }
 return}
 if(play==='won'&&age<.52)return;
 if(play==='won'&&duel?.turtleArrival&&!lesson?.branch){openBay(site);return}
 if(play==='won'&&duel?.sounded===3&&!lesson?.branch){diveWithPod();return}
 if(play==='won'&&folioReady()){
  const page=nextPortrait();duel.offered=true;openFolio(page);return
 }
 if(play==='won'){fx=834;fy=mass>=5?410:474;go("release");return}
 if(play==='lost'){if(crossing?.state==='broken')atChart();else ready()}
}
function twitch(){
 if(lesson||paused||journal||chart||jig>0||held||!rope||rope.depth<.82||pursuit)return;
 if(play!=='drop'&&!(play==='nibble'&&showRival()))return;
 tempt();jigged=true;jig=.68;pump=.27;pluck(299,.053,.24,419)
}
function up(){
 if(passageWhale)passageWhale.hold=null;
 if(duel?.liftBack&&!duel.liftBack.took)duel.liftBack.cancelled=true;
 clearPin();
 if(duel?.palm)scullOff(duel);
 if(paused||!visible())scullKeys.clear();
 if(cove?.escort&&(paused||!visible()||typeof cove.escort.key==='number'))cove.escort.key=null;
 if(duel?.invite&&(paused||!visible()))duel.invite=null;
 if(cove){cove.drag=null;if(paused||!visible()){cove.press=null;if(cove.trail)cove.trail.sweep=null}}
 dropGrip();if(lesson){lesson.waitGrip=null;lesson.holding=lesson.pressed=false;lesson.input=null}
 if(duel){duel.chain=0;duel.quick=duel.quickRate=0}
 if(landingPass&&paused)landingPass.grab=null;pullOrigin=null;boat.desired=0;held=false;
 if(play==='drop'&&!pursuit&&age<.19)faint=1
}
function stepGame(dt){
 if(passageWhale){
  if(!passageWhale.still)passageWhale.at+=dt*(passageWhale.hold===null?1:.31);
  return
 }
 if(bay){bayStep(dt);return}
 if(folio){updateFolio(dt);return}
 if(rubbing||journal||paused||chart)return;
 if(cove){schoolStep(dt);return}
 t+=dt;age+=dt;transfer=max(0,transfer-dt);pump=max(0,pump-dt);jig=max(0,jig-dt);flash=max(0,flash-dt);
 if(lineTrip)return lineTrip.step(dt)
 if(play==='sail'&&lesson?.runSea)mapRun();
 if(play==='sail'&&lesson?.repeatBait&&!lesson.chum&&age>=.3)scatterBait()
 steer(dt);let h=elevation(boat.x,boat.z,tideTime()),d=0;
 if(play==='drop'||play==='nibble'||play==='bite'){
 let letting=lesson?play==='drop'&&lesson.sinking:play==='drop'&&!pursuit&&(held||(faint&&rope.depth<2.05));
 // Time-compress the unplayed part of a deep automatic drop only.
 // Keep both line solves at the original step. Resume real time at the target.
 if(lesson?.sinking&&lesson.layer&&rope.depth<lesson.depth-1.8)
  rope.sink(dt,t-dt*.5,port().flow,masses[weight],port().bed,true,0,boat.x,boat.z);
 rope.sink(dt,t,port().flow,masses[weight],port().bed,letting,liftAt(jig),boat.x,boat.z);
 d=rope.depth;
 if(lesson&&d>=lesson.depth)lesson.sinking=false;
 if(rope.depth>=2.05)faint=0;
 if(play==='drop'&&!pursuit)level=d<port().bed*.3?0:d<port().bed*.7?1:2;
 if(play==='drop'){
 if(lesson?.chum&&chumStep(dt)){/* wait for the school to pass */}
 else if((letting&&d<port().bed-.02)||d<.54){waiting=0;if(!letting&&age>1.5&&d<.54){faint=1}}
 else{
 waiting+=pursuit?dt:dt*(schoolMatch()?1.52:1)*(jig>0?(flavor===2?2.35:1.25):1);
 if(waiting>(pursuit ? .92 : 1.23+flavor*.21)){selected=encounter();mass=lesson?.race?.kg??lesson?.rematchKg??catalog[selected][1]*(lesson?.giant&&lesson.id===selected?1.18+.33*random():.56+.83*random())*(crossing&&boat.spot?.seal&&selected===boat.spot.id?1.42:1);if(lesson?.runSea)mass=silverMass(mass);go('nibble');lastPulse=-1}
 }
 }else if(play==='nibble'){
 let pulse=Math.floor(age/(showRival() ? .41+.036*(catalog[selected][2]%4) : .23+.035*(catalog[selected][2]%4)));
 if(pulse!==lastPulse){lastPulse=pulse;stress=.4}
 if(age>approachTime()){go("bite");startSet();biteLength=lesson?3.75:crossing?(boat.spot?.seal?.9:1.94):1.8-.15*site;pluck(680,.065,.41,924);splash(13,.64)}
 }else if(lesson?.waitGrip){
  if(lesson.waitGrip.bite?.request)takeSet()
  else if(age>=setWindow())gripOnBite();

 }else if(age>biteLength){
  if(lesson){lesson.missed++;lesson.early=false;waiting=0;go('drop')}
  else snap("错过了吞口，鱼已吐饵")
 }
 stress=apr(stress,play==='bite'?.73:.11,9,dt);
 fx=apr(fx,742+rope.bend*21+sin(t*1.8)*9,4,dt);fy=apr(fy,526-h*95-(play==='bite'?14:0),6,dt);
 }else if(play==='fight'){
 let f=duel,old=f.burst,prev=f.leap;
 if(lesson)assistedGrip(f);
 const engaged=f.chain>0;
 if(!lesson&&f.gather(held)){
  fromSide=side;side=f.last;transfer=.29;pump=.31;
  if(pullOrigin?.f===f)pullOrigin=null
 }
 if(engaged&&!f.chain&&held){held=false;pullOrigin=null}
 if(f.palm||f.scull||f.giveReach)scullInput(f,dt);
 if(f.liftBack)returnPull(f,dt);
 f.update(dt,held,port().flow,h);
 if(lesson)turnStep(f,old);
 if(f.struck)ternSound(f);
 if(f.pace)recordPace(f);
 if(lesson&&!lesson.giant)sampleGrip(f);
 if(lesson)followCurrent(f,old);
 f.counter=old>0&&!f.burst?.84:max(0,(f.counter||0)-dt);
 if(f.palm)scullStep(f,dt);
 stress=apr(stress,f.tension,26,dt);fx=apr(fx,735+f.angle*281+24*sin(t*2.3),5.2,dt);fy=apr(fy,538-min(f.r,28)*3.3-h*73,5,dt);
 if(!old&&f.burst&&f.bank()&&!riding(lesson))pluck(224,.054,.32,169,-.72*f.bank());
 if(old===0&&f.burst>0||prev>0&&f.leap===0)splash(prev>0?57:22,prev>0?1.46:1.02);
 if(f.fail)snap(f.fail)
 else if(f.win){
  if(rhythmCast()&&!pullHits()){
   f.missedPulls=true
   snap('两次都错过了，鱼脱钩了')
  }else startLanding()
 }
 }else if(play==='net'){
  advanceLanding(dt);
 }else if(play==='release'&&age>=.43&&age<.43+dt){wash(.35)}else if(play==='release'&&age>1.08){voyageReturn()}
 deep=apr(deep,play==='nibble'||play==='bite'||play==='drop'&&(pursuit||!held&&age>.8||d>3.5)?1:0,6.3,dt);
 for(let i=bubbles.length-1;i>=0;i--)if(t>=bubbles[i].end)bubbles.splice(i,1)
 resonanceTick(dt);
}


function wind(){
 if(site===3)return;
 for(let i=0;i<7;i++){let x=(i*62+57*t+2110)%2030-300,y=184-19*i+28*sin(t*.52+i*.42)+11*cos(i*132),s=1.1+.6*cos(i*13.34),a=sin(t*3.93+i*1.75);
 const fade=play==='won'?cl((abs(x-720)-241)/127):vista&&!podSilent&&y<114?cl((abs(x-720)-209)/149):1;
 if(!fade)continue;
 if(vista&&!podSilent)y=glideSky(x,y);
 C.save();C.globalAlpha*=fade;C.translate(x,y);C.scale(s,s);C.rotate(.1*sin(i+t));const wings=new Path2D();wings.moveTo(-11,a*6);wings.quadraticCurveTo(-5,-4,0,0);wings.quadraticCurveTo(5,-4,12,a*5);wings.quadraticCurveTo(5,-2,0,2);wings.quadraticCurveTo(-5,-2,-11,a*6);path(wings,'#122f35bf');C.restore()}

}
function underwater(visitor=null,split=false){
  const blend=split||deep>=.985?1:deep,place=port(),m=rope.depth,z=cl(m/place.bed)
  const optical=1-exp(-m*.056),night=site===3
  const smooth=u=>{u=cl(u);return u*u*(3-2*u)}
  const a=smooth((blend-.16)/.82)
  const id=play==='drop'?encounter():selected
  const seeking=play==='drop',probing=play==='nibble',hooked=play==='fight',striking=play==='bite'||hooked
  const pursuing=typeof pursuit!=='undefined'&&pursuit!==null
  const progress=seeking?smooth(waiting/(pursuing?.92:1.23+flavor*.21)):1
  // Keep the lure inside the mouth during the brief crossfade to the boat.
  const strikeTime=hooked?(underwater.view?.biteAge||0)+age:age
  const swallow=hooked?1:striking?smooth((strikeTime-.026)/.101):0
  const other=Number.isInteger(visitor)&&visitor>=0&&visitor<catalog.length&&visitor!==id?visitor:null
  const k=catalog[id][2]
  const stride=other!==null?.41+.036*(k%4):.23+.035*(k%4)
  const beat=probing?age/stride%1:0
  // The nose displaces water before the mouth opens. A second, shorter
  // flow draws the bait in. The sinker and the feelers follow later.
  const count=probing?Math.floor(age/stride):0
  const probeTime=other!==null?1.42+.115*(k%4):.73+.11*(id%4)
  const tailOff=probing?smooth((probeTime-age)/.078):0
  const reef=k===5||k===6,fast=k===1||k===4
  const appetite=count===1?1:count===0?(fast?.88:.68):count===2?(reef?.48:.32):.75
  const peck=smooth((beat-.014)/.393)*(1-smooth((beat-.48)/.5))*tailOff
  const touch=smooth((beat-.27)/.107)*(1-smooth((beat-.528)/.151))*tailOff
  const test=appetite*peck
  const bow=smooth(beat/.19)*(1-smooth((beat-.2)/.16))*appetite*tailOff
  const inhale=appetite*smooth((beat-.22)/.24)*(1-smooth((beat-.51)/.41))*tailOff
  const release=appetite*smooth((beat-.53)/.21)*(1-smooth((beat-.74)/.26))*tailOff
  const take=striking?smooth(strikeTime/.054)*(1-smooth((strikeTime-.058)/.145)):0
  const lift=liftAt(jig),tip=rope.p[rope.n],flow=place.flow
  const wave=waterBands[0],chop=waterBands[2]
  const offset=wave.k*(boat.x*wave.x+boat.z*wave.z)-wave.rate*t*.65
  const ripple=chop.k*(boat.x*chop.x+boat.z*chop.z)-chop.rate*t*.65
  const fold=.61*sin(offset)+.39*cos(ripple)
  const draw=swallow*(1-.38*smooth((strikeTime-.25)/.41))
  const lunge=draw*(.76+.24*cos(5.2*strikeTime-1.24))
  const sink=cl(tip.v*.38,-1,1),slip=cl(flow-tip.u,-1,1)
  const twitch=flavor===0?release:0
  const flash=flavor===2?sin(5.91*t+flow)*(.42+lift+abs(sink)*.65):0
  const axis=k===5||k===6?1:k===2||k===1?-1:flow<0?1:-1
  const pull=(reef?19:fast?11:15)*inhale+take*(reef?26:19)
  const tug=6*bow-pull+release*5
  const X=825+cl(rope.bend*16,-93,93)+9*cos(t*2.6)+slip*10+flash*8
         +tug+lunge*(fast?87:57)+draw*12*sin(strikeTime*5.7)
  const Y=348+9*sin(2.6*t)-lift*150+sink*7+fold*3+axis*(.34*pull-3*bow)-twitch*6
         +lunge*axis*(k===5||k===6?64:39)+draw*11*sin(strikeTime*7)
  const rig=cl((.048*slip+.055*flash+.038*twitch-.084*release+.12*lift)*(1-draw)
         -.011*tug-lunge*.172,-.19,.22)
  // Local coordinates start at the metal eye (0,-6 in the tackle art).
  // The shrimp's rostrum, cut edge and jig nose all meet the same jaw.
  const reach=flavor===0?1.52:flavor===1?1.46:1.43
  const tipX=flavor===0?-34:flavor===1?-31:-39
  const tipY=flavor===0?-1:flavor===1?9:5
  const flutter=flavor===0?.159*sin(t*3.6)+.073*sin(t*6.7)+.17*twitch:
    flavor===1?.112*sin(t*2.37+.3)+.065*slip:.178*sin(t*5.91+flow)
  const swing=cl(.06+flutter+.082*slip+.19*lift+axis*(.13*bow-.195*inhale+.095*release-.127*take),-.45,.5)
  const tx=reach*(tipX*cos(swing)-tipY*sin(swing)),ty=reach*(tipX*sin(swing)+tipY*cos(swing))
  let s=underwater.view
  if(!s||s.line!==rope||s.site!==site){
    s=underwater.view={
      line:rope,site,last:t-1/30,lead:actor(id),guest:null,
      lastPlay:'drop',pull:0,pulseAt:Infinity,groups:[
        // Offsets stay in screen space through a turn. Followers turn slightly later.
        {x:453,y:187,rx:148,ry:26,rate:.34,size:57,opacity:.48,phase:-1.32,
          offsets:[[0,0],[-49,-15],[-68,11],[-94,-28],[-128,-5],[-125,25],[-173,11],[-184,-26],[-210,34]]},
        {x:929,y:178,rx:113,ry:35,rate:.488,size:81,opacity:.66,phase:1.51,
          offsets:[[0,0],[46,28],[74,-18],[115,5],[167,35],[189,-16],[243,14]]},
        {x:932,y:458,rx:133,ry:29,rate:.375,size:106,opacity:.50,phase:1.89,
          offsets:[[0,0],[-94,44],[-120,-16],[-222,2],[-291,51]]}
      ],
      shaft:underwater.view?.site===site?underwater.view.shaft:shaftSheet(),
      lenses:underwater.view?.site===site?underwater.view.lenses:lensSheet(),
      foam:['#fff6bf','#c0f3ff','#ffcb8e','#b0d3fc'][site],
      // Entry level, coasting speed, extra stroke, probe length, probe pitch, timing.
      styles:[[46,4.6,5,17,4,1.6],[-43,6.3,8,22,3,2.4],[-71,5.1,7,16,9,1.55],[31,4.1,4,15,6,2.05],
              [-38,6.5,7,22,3,2.4],[110,3.1,6,13,9,1.9],[126,3.6,4,12,7,1.5],[88,5.6,4,15,8,1.22]],
      shadow:lineTrip?grad(0,0,0,H,'#25394078','#1d4b4c62','#1d424d66','#072e37a6'):
        grad(0,0,0,H,'#06193aaa','#0a396468','#05335255','#06173685'),
      backdrop:grad(0,0,0,H,...[
        ['#edcc8748','#65b38f3c','#285f6469','#102a37bd'],
        ['#70a0a064','#21776b62','#083f4477','#081c39cc'],
        lineTrip?['#ffc08080','#4f897e57','#335e667e','#0a2732d8']:
          ['#ff975e82','#36568a44','#0c345d78','#061733c1'],
        ['#10215e92','#12346eae','#0a1c45ba','#071a38ef']
      ][site]),
      shape:new Path2D('M-32 -.8 C-19 -2 -7 -8 10 -8 Q28 -8 39 -.1 Q34 2 30 4 C12 11 -6 6 -15 4 L-32 1.5Z M-8 -5 L1 -11 6 -7Z M0 6 L-8 11 -6 5Z'),
      deepShape:new Path2D('M-32 -1.8 C-18 -1.6 -10 -10 3 -11.3 Q19 -14 34 -2.5 L38 -.6 L35 .1 L37 1 C20 15 1 13 -14 6 Q-23 1.8 -32 1.6Z'),
      flash:new Path2D('M-28 .4 Q-10 -1 7 -1.9 L24 -1.2 Q20 .4 16 2.6 Q-4 .3 -28 .4Z'),
      tail:new Path2D('M2 -1 C-5 -1 -12 -11 -21 -12 C-14 -7 -13 -3 -12 0 Q-14 7 -20 12 C-11 10 -6 2 2 1Z')
    }
    s.bodies=[shoalPaint(false),shoalPaint(true)]
    for(let lane=0;lane<3;lane++){
      const v=s.groups[lane]
      v.spacing=1/((v.size*.9)**2)
      v.school=v.offsets.map(([x,y],j)=>{
        const phase=j*2.21+lane*.73,habit=sin(phase+.29),lag=abs(x)*.0017+j*.011
        return {
          x:v.x+x,y:v.y+y,dx:0,dy:0,vx:0,vy:0,ax:0,ay:0,hurry:0,beat:0,when:Infinity,
          kickX:0,kickY:0,signal:0,urge:0,range:0,facing:undefined,alpha:0,
          across:x,above:y,delay:lag*v.rate,shift:phase,slant:habit,
          length:.97+.135*habit,lag:.014*(1+habit),nerve:.93+.13*cos(phase),
          rhythm:.93+.17*habit,tempo:7.91-lane*.7+.64*cos(phase),spine:.042*abs(x)+y*.019-lag*7.86
        }
      })
    }
    s.reef=underwater.rock?.site===site?underwater.rock:reefPaint()
    s.reef.site=site;underwater.rock=s.reef
  }
  const dt=cl(t-s.last,0,.1)
  s.last=t
  const feed=s.feeding||(s.feeding={})
  feed.x=X;feed.y=Y;feed.angle=swing;feed.scale=reach;feed.tx=tx;feed.ty=ty
  feed.draw=pull;feed.bow=bow
  feed.contact=count===1?touch:0
  if(play==='bite')s.biteAge=age
  if(jig>s.pull+.015)startle(X,Y,-.85)
  s.pull=jig
  if(t>=s.pulseAt){
    startle(X-64,Y,.85);s.pulseAt=Infinity
  }
  if(probing&&s.lastPlay!=='nibble')startle(X-94,Y,.36)
  if(play==='bite'&&s.lastPlay!=='bite')startle(X-31,Y,1)
  if(seeking&&lesson?.chum?.switched&&s.hunter?.id===id&&s.lead.id!==id){
   s.lead=s.hunter;s.hunter=null
  }
  if(s.lead.id!==id){
    const old=s.lead,takeover=s.guest?.id===id
    // Let the transfer run past the high point of the lift. The fish
    // spreading on the second beat are responding to the overtaking guest.
    if(takeover||pursuing){
      if(jig>0)s.pulseAt=t+.275
      else startle(X-86,Y,.87)
    }
    s.lead=takeover?s.guest:actor(id)
    s.lead.chase=takeover||pursuing?t:-20
    s.lead.fromGap=s.lead.gap
    s.lead.fromLift=s.lead.lift
    s.lead.fromWidth=s.lead.width
    s.lead.depart=null
    // Keep the losing fish in its own pose through the turn, even if visitor was cleared.
    s.guest=takeover||old.id===other?old:null
    if(s.guest){
      old.turn=t
      old.lane=s.lead.lift>0?-1:1
    }
  }
  const p=s.lead
  if(striking&&s.lastPlay!=='bite'){p.strikeGap=p.gap;p.strikeLift=p.lift}
  s.lastPlay=play
  if(other!==null&&(seeking||probing)&&s.guest?.id!==other){
    s.guest=actor(other)
    s.guest.lane=s.styles[catalog[id][2]][0]>10?-1:1
    s.guest.lift=s.guest.lane*155
    s.guest.gap=264
    s.guest.width*=.52
  }
  const rival=s.guest
  if(rival){
    if(other!==rival.id||(!seeking&&!probing)){
      if(rival.depart===null)rival.depart=t
      if(t-rival.depart>.48)s.guest=null
    }else rival.depart=null
  }
  const track=cl(rope.bend*5,-27,27),swell=sin(t*.46)
  const dxScreen=V.width/W,dyScreen=V.height/H
  C.save()
  if(blend<.98){
    C.globalAlpha=smooth(blend/.39)
    rect(0,0,W,H,night?'#123456':site===2?'#28697e':'#146678')
    if(a===0){C.restore();return}
  }
  // The floor only enters the field of view in the last few metres of descent.
  // The ridge is our perspective break. The painted walls keep their aspect ratio.
  const bottom=smooth(1-max(0,place.bed-m-1.3)/min(11,place.bed*.47))
  const crop=[1.069,1.33,1.63,1.4][site]+.015*z
  const cx=720-802*crop-track*.72+10*sin(t*.23)
  const top=-10-112*smooth((m-.65)/8.8)+5*swell-(crop-1)*128
  const tw=1604*crop,th=952*crop
  const ridge=mix(top+.837*th,455+8*swell,bottom*(1.7-.7*bottom))
  C.globalAlpha=a
  if(bottom<.001){
    C.drawImage(trench,cx,top,tw,th)
  }else{
    const iw=trench.naturalWidth,ih=trench.naturalHeight
    const cut=round(ih*.837)
    C.drawImage(trench,0,0,iw,cut+1,cx,ridge-th*.837,tw,th*(.837+1/ih))
    C.drawImage(trench,0,cut,iw,ih-cut,cx,ridge,tw,max(th*.163,H-ridge+2))
  }
  rect(0,0,W,H,s.backdrop)
  if(optical>.005){
    C.globalAlpha=a*optical
    rect(0,0,W,H,s.shadow)
  }
  const light=a*[1,.81,.94,.58][site]*(1-.74*optical)
  ledge()
  const ceiling=1-smooth((m-.9)/6.4)
  // The sandbank in the first bay is visible before the deeper trench.
  canopy()
  if(site===0&&ridge>700)caustics(538-28*z+3*swell,106,light*.60,.94)
  if(ridge<693){
    caustics(ridge+4,118+80*bottom,a*bottom*[.93,.72,.64,.36][site]*(1-.66*optical),1)
    C.save()
    C.globalAlpha=a*bottom*.51
    C.translate(X-203-p.gap*.8,ridge+67)
    C.scale(1,.155)
    shade(0,0,228,103,.51)
    C.restore()
  }
  const drag=exp(-4.7*dt),rest=exp(-2.85*dt),steer=1-exp(-21*dt)
  for(let i=0;i<s.groups.length;i++)school(s.groups[i],i)
  // Diffuse and focused shafts shear at different rates around one key light.
  for(let i=0;i<2;i++){
    C.save()
    const slope=i?fold:cos(offset+.28)
    C.globalAlpha=light*(i?.61:.84)*(1-.15*slope)*(lineTrip?1.16:1)
    C.translate(1180-219*i-track*.68+32*sin(t*.51+i*2.1)+17*slope,-14)
    C.transform(i?.5+.069*slope:.98+.115*slope,0,-.5+.091*slope-.21*i,1-.19*optical,0,0)
    C.drawImage(s.shaft,-404,0,760,692)
    C.restore()
  }
  fronds()
  const feeding=seeking&&lesson?.chum?.line===rope&&!lesson.chum.settled&&lesson.chum.wet>0?lesson.chum:null
  if(feeding){
   drawBaitBall(feeding,X,Y,a,dt)
   ambushFish(feeding,s,X,Y,dt,actor,drawActor)
  }
  if(s.guest)escort(s.guest)
  C.globalAlpha=a
  const delta=cl(rope.bend/max(1,m)*338,-181,181)
  // Probe rhythm matches the sound scheduler. Each species approaches from its
  // own height and follows the last short draw of the bait at a different pace.
  const style=s.styles[k]
  // The painted shrimp head, the cut strip and the jig nose are at
  // different distances from the eye of the hook.
  const inspect=-tx+9
  const chase=smooth((t-p.chase)/.34)
  const entry=1-smooth((t-p.chase-.35)/.75)
  const racing=seeking&&t-p.chase<1.4
  const close=smooth((t-p.chase)/.64)
  const exit=seeking&&waiting===0&&level<2?smooth((z-(level===0?.22:.62))/.08):0
  const rush=seeking?max(sin(pi*progress),entry*sin(pi*chase)):probing?.73*test+.13*release:.46+.53*exp(-strikeTime*3)
  const flare=sin(pi*progress)
  const bank=axis*flare*(racing?-1:1)
  if(seeking){
    const approach=max(progress,racing?.96*close:0)
    const aim=mix(racing?p.fromGap:245+18*cos(t*1.06)+exit*175,inspect+29,approach)
    const off=(racing?p.fromLift:style[0]+21*sin(t*1.13))*(1-approach)+bank*(k===3?48:28)+18*approach*(1-approach)
    p.gap=apr(p.gap,aim,6.8+approach*12,dt)
    p.lift=apr(p.lift,off+lift*83+approach*(ty*.55+axis*14),7.7+approach*8,dt)
  }else if(probing){
    const curl=axis*(9+style[4])*cos(age*7.8)+style[4]*.55*sin(beat*ta)
    const hover=(fast?49:reef?38:43)+style[3]*.22
    const approach=cl(test+.13*inhale)
    const meet=feed.contact
    p.gap=mix(apr(p.gap,-tx+hover*(1-approach)+4*twitch,34,dt),-tx,meet)
    p.lift=mix(apr(p.lift,ty+curl*(1-approach),26,dt),ty,meet)
  }else if(striking){
    const seat=smooth(strikeTime/.061)
    p.gap=mix(p.strikeGap??inspect,-tx,seat)*(1-swallow)
    p.lift=mix(p.strikeLift??0,ty,seat)*(1-swallow)
  }
  const cruise=cl((p.gap-34)/240)
  p.speed=apr(p.speed,mix(2.65,style[1],cruise)+style[2]*rush,10,dt)
  p.phase+=dt*p.speed
  const tilt=probing?axis*sin(age*6.1+.38)*(1-.66*test):0
  p.pitch=apr(p.pitch,cl(-p.lift*.0029,-.3,.26)+.026*sin(p.phase)*cruise+axis*lunge*.23+.052*draw*cos(strikeTime*9.5)
                   +.072*tilt+axis*(.044*inhale-.078*release),12,dt)
  p.turnY=apr(p.turnY,(-.26+.16*cos(p.phase*.6))*cruise-.24*flare+.031*sin(p.phase)-lunge*.29-.125*tilt+.063*test,10,dt)
  p.roll=apr(p.roll,.23*sin(p.phase*.73)*cruise+.06*cos(p.phase)+bank*.24+draw*.32*sin(strikeTime*6.5+.16)+tilt*.24+axis*.115*test,9,dt)
  const size=p.span*(1-.23*cruise)
  p.width=apr(p.width,racing?mix(p.fromWidth,size,close):size,9+9*progress,dt)
  p.fade=apr(p.fade,1-exit,11+progress*10,dt)
  if(probing||striking)intake()
  leader(delta)
  if(feeding)shelterFish(feeding,p,swallow,.026+.13*cruise+.022*optical,drawActor)
  else drawActor(p,swallow,.026+.13*cruise+.022*optical)
  C.restore()

  function actor(i){
    const span=cl(474+sqrt(catalog[i][1])*47,480,690)
    return {id:i,span,width:span*.72,phase:(i%8)*.918,
      gap:295,lift:53,speed:4,fade:0,pitch:0,turnY:0,roll:0,chase:-20,turn:-20,depart:null,lane:1}
  }
  function escort(g){
    const leaving=g.depart===null?0:smooth((t-g.depart)/.48)
    const retreat=1-smooth((t-g.turn)/.54)
    const depthShift=sin(t*1.3+g.id)
    const beat=cl(retreat+leaving)
    const rivalDash=probing?.5+.5*cos(age*4.3+g.id):0
    const dy=cl(Y+g.lane*(165+12*depthShift+27*beat-19*rivalDash),146,533)-Y
    g.gap=apr(g.gap,146+28*sin(t*1.79)+beat*105+leaving*154-64*rivalDash,6.8,dt)
    g.lift=apr(g.lift,dy,6.8,dt)
    g.pitch=apr(g.pitch,-g.lane*.1+beat*g.lane*.32,8,dt)
    g.turnY=apr(g.turnY,max(-1.08,-.38+.18*depthShift-.84*beat),10,dt)
    g.roll=apr(g.roll,.13*cos(g.phase*.55)+.38*g.lane*beat,9,dt)
    g.speed=apr(g.speed,4.6+beat*7.6,9,dt)
    g.phase+=dt*g.speed
    g.width=apr(g.width,g.span*(.62+.036*depthShift-.065*beat),7.2,dt)
    g.fade=apr(g.fade,.85-.15*retreat,7.1,dt)
    drawActor(g,0,.15+.057*optical+.11*beat,1-leaving)
  }
  function drawActor(g,bite,haze,opacity=1){
    if(g.fade*opacity<.012&&bite<.01)return
    const yaw=swimmer?g.turnY:0,roll=swimmer?g.roll:0
    // Use the same painted lip as the surface fight and the landing net.
    // The centre of an open mouth can be several pixels outside the mesh.
    const {x:noseX,y:noseY}=flankNose(g.id,g.width,0,g.phase,yaw,roll)
    C.save()
    C.globalAlpha=a*mix(g.fade,1,bite)*opacity
    C.translate(X-g.gap,Y+g.lift)
    C.rotate(g.pitch)
    if(swimmer&&g.width<394){
      // Reject the one-pixel gutter of the shared, scissored fish buffer.
      C.beginPath()
      C.rect(-noseX-g.width*.5+1.65,-noseY-g.width*.2552+1.65,g.width-3.3,g.width*.5104-3.3)
      C.clip()
    }
    fishArt(g.id,-noseX,-noseY,g.width,g.phase,yaw,roll,haze)
    C.restore()
  }
  function intake(){
    // Two folded highlights in the water contract towards the jaw.
    // The sheet squeezed past the cheek leaves on the opposite beat.
    const approach=cl(1-max(0,p.gap+tx)/64)
    const push=feed.bow*approach,draw=cl(feed.draw/(reef?19:fast?11:15)*approach)
    const vent=cl(release+swallow*(1-smooth((strikeTime-.164)/.31)))
    const force=push*.59+draw
    if(force+vent<.045)return
    const warm=s.foam,base=C.globalAlpha
    C.save()
    C.translate(X-p.gap,Y+p.lift);C.rotate(p.pitch)
    const scale=cl(p.width/528,.8,1.21)*(reef?1.12:fast?.91:1)
    C.scale(scale,scale)
    C.fillStyle=warm
    if(force>.04){
      const near=6+push*15+9*(1-draw),span=77-31*draw+16*push
      for(const side of [-1,1]){
        const fan=side*(31+push*9-11*draw)
        const edge=side*(13-5*draw)
        C.globalAlpha=base*force*(side<0?.36:.26)
        C.beginPath()
        C.moveTo(near,edge)
        C.bezierCurveTo(near+19,edge*1.11,span*.57,fan,span,fan+side*4)
        C.bezierCurveTo(span*.53,fan+side*5,near+19,edge*1.26,near,edge)
        C.fill()
        C.globalAlpha=base*force*.097
        C.beginPath()
        C.moveTo(near,edge*1.22)
        C.bezierCurveTo(near+25,edge*1.3,span*.7,fan,span*1.36,fan+side*3)
        C.quadraticCurveTo(span*.54,fan+side*15,near,edge*1.22)
        C.fill()
      }
    }
    if(vent>.04){
      const slip=probing?beat:cl(strikeTime*2.4)
      C.translate(-26*slip,0)
      C.globalAlpha=base*vent*.28
      C.beginPath();C.moveTo(-4,10)
      C.bezierCurveTo(-34,31,-76,61,-141,58)
      C.bezierCurveTo(-82,65,-42,40,-4,10);C.fill()
    }
    C.restore()
  }
  function dressHook(){
    if(swallow>=1)return
    C.save()
    C.translate(feed.x,feed.y);C.rotate(feed.angle);C.scale(feed.scale,feed.scale)
    if(swallow>0){
      // Reproject the leading lip into the hook frame. The gill-side edge
      // of the bite rounds over the bait while the jaw is still seating.
      const c=cos(feed.angle),s=sin(feed.angle)
      const x=(-p.gap*c+p.lift*s)/feed.scale,y=(p.gap*s+p.lift*c)/feed.scale
      const edge=min(x-.78,tipX*(1-swallow)-.45)
      C.globalAlpha*=1-smooth((swallow-.62)/.31)
      C.beginPath();C.moveTo(30,-38);C.lineTo(edge+7,-38)
      C.quadraticCurveTo(edge-1,y-6,edge,y)
      C.quadraticCurveTo(edge+1,y+18,edge+10,36)
      C.lineTo(30,36);C.closePath();C.clip()
      // Keep the knot fixed. The trailing fan folds toward the shank,
      // so the bend of the hook cannot hang loose below a closed jaw.
      const tuck=smooth((swallow-.18)/.68)
      C.scale(1-.16*tuck,1-.54*tuck)
    }
    // The bait is tied at the eye and can flex behind it. The tip
    // remains exactly where the fish's approach solver aims.
    const water=slip*.88+axis*(.93*inhale-.48*bow+.65*take)-.39*sink
    const flick=release*.72+.42*take
    baitDress(flavor,water,flick,inhale+take,flash)
    C.restore()
  }
  function leader(delta){
    const anchor=X-delta,taut=lineTrip&&striking?smooth(strikeTime/.14):0
    const cp=mix(X-delta*.29+14*flow,X-delta*(Y-123)/(Y+5),taut)
    // Keep the final third of the quadratic identical to the lead weight's
    // own path. The top end lags behind the strike as the bow straightens.
    const u=.63,v=1-u
    const bx=v*v*anchor+2*u*v*cp+u*u*X,by=-5*v*v+246*u*v+u*u*Y
    const qx=cp*v+X*u,qy=123*v+Y*u
    const bend=rope.p[6].x-.6*rope.bend
    const topX=mix(anchor-cl(24*bend,-30,30)-rig*(Y+42)-lunge*68-tug,
      X-delta*(Y+42)/(Y+5),taut)
    C.save()
    C.translate(X,Y);C.rotate(rig);C.translate(-X,-Y)
    C.beginPath();C.moveTo(topX,-42)
    C.bezierCurveTo(mix(topX+flow*22+touch*8,X-delta*(Y-42)/(Y+5),taut),42,bx-.94*(qx-bx),by-.94*(qy-by),bx,by)
    C.quadraticCurveTo(qx,qy,X,Y)
    C.lineWidth=1.5+1.3*taut;C.strokeStyle=taut>.52?'#fff1cb':s.foam+'c6';C.stroke()
    if(probing||striking)tightening(probing?(beat-.34)*1.64:strikeTime*2.65,topX,X,Y)
    // Reuse the exact sinker and its sampled quadratic without the
    // stock bait. The eye and the food now have separate inertia.
    tackle(X,Y,flavor,1.15,1,true,taut)
    C.restore()
    dressHook()
    if(lesson?.runSea?.baited)paintSnood(s,X,Y,bx,by,rig,progress,probeTime,strikeTime,a)
  }
  function reefPaint(){
    // One shelf at backing resolution, retained for the active site only.
    // y=0 is the foot of the distant wall. The foreground holdfast moves
    // on a separate current with its own depth and parallax.
    const px=V.width/W,art=document.createElement('canvas')
    const above=[165,306,303,303][site],height=above+159
    art.width=1500*px;art.height=height*px
    let g=art.getContext('2d')
    g.setTransform(px,0,0,px,30*px,above*px)
    g.lineJoin=g.lineCap='round'
    const colors=[
      ['#025365','#397d79','#96b580','#fae49e','#073145','#cf9858','#a5c480'],
      ['#0e485c','#28747c','#81b291','#ffdc89','#062937','#c28444','#69904c'],
      ['#0b3859','#265768','#80777d','#fac078','#031e38','#d57258','#eeb283'],
      ['#132951','#315682','#7491a2','#d5efff','#061735','#8d78a1','#afe6ee']
    ][site]
    const [haze,base,cap,rim,ink,ember,leaf]=colors
    function wash(y,h,...stops){
      const v=g.createLinearGradient(0,y,0,y+h)
      for(let i=0;i<stops.length;i++)v.addColorStop(i/(stops.length-1),stops[i])
      return v
    }
    function brush(d,c,w=0){
      const p=typeof d==='string'?new Path2D(d):d
      if(w){g.lineWidth=w;g.strokeStyle=c;g.stroke(p)}
      else{g.fillStyle=c;g.fill(p)}
      return p
    }
    // Water separates the successive spurs into lighter washes.
    const spur=new Path2D('M0 0 C42 9 64 -19 107 -16 Q134 -51 168 -49 C204 -72 214 -40 242 -57 Q272 -67 281 -72 C297 -108 321 -101 335 -96 Q362 -72 393 -79 Q409 -66 436 -61 C478 -39 460 -18 522 -21 Q545 -11 556 -12 Q610 21 648 29 L650 178 H0Z')
    function wall(x,y,u,v,power){
      g.save();g.translate(x,y);g.scale(u,v);g.globalAlpha=power
      brush(spur,wash(-110,203,haze,haze+'90',haze+'00'));g.restore()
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
      for(let i=0;i<=14;i++){
        const q=i/14,d=sin(pi*q)
        const X=x+q*dx+d*curl*(.52+sin(6.8*q+phase)*.41)
        const Y=y-h*(q+.14*d)+curl*.112*sin(q*8)*d
        const half=w*pow(max(0,d),.81)*(.81+.27*cos(10*q+phase))
        const nx=half*h*r,ny=half*dx*r,twist=.79*sin(7.5*q+phase)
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
      brush(curve(left.concat(right.reverse())),wash(y-h,h,leaf,base,ink))
      brush(curve(ridge.concat(right)),wash(y-h,h,rim+'a3',leaf+'69',leaf+'00'))
      brush(curve(ridge),rim+'68',.77)
    }
    function bed(x,y,h,n,fanout,phase){
      g.save();g.translate(x,y);g.scale(fanout*.63,8)
      const shade=g.createRadialGradient(0,.15,.16,0,0,1)
      shade.addColorStop(0,ink+'db');shade.addColorStop(1,ink+'00')
      g.fillStyle=shade;g.fillRect(-1,-1,2,2);g.restore()
      for(let j=0;j<n;j++){
        const u=j/(n-1),f=phase+j*3.81
        blade(x+(u-.5)*fanout*.49,y+6*sin(f),fanout*(u-.53)+14*cos(f),
          h*(.48+.21*sin(f)+.3*sin(pi*u)),h*.21*sin(f*1.73),h*(.029+.013*cos(f)),f)
      }
    }
    function kelp(x,y,h,rake,n){
      const stem=new Path2D()
      stem.moveTo(x,y);stem.bezierCurveTo(x-.38*rake,y-h*.4,x+rake*.76,y-h*.61,x+rake,y-h)
      brush(stem,ink,2.85);brush(stem,leaf,.97)
      for(let i=0;i<n;i++){
        const u=(i+.42)/n,sign=i%2===0?1:-1
        const v=1-u,dx=rake*u*(-1.14*v*v+2.28*u*v+u*u),dy=h*u*(1.2*v*v+1.83*u*v+u*u)
        const len=h*(.29-.19*u+.061*sin(i*1.7))
        blade(x+dx,y-dy,sign*len*.77+rake*.099,len*(.59+.31*u),sign*len*.38,6+3.1*sin(i),i*2)
      }
      g.save();g.translate(x,y)
      brush('M-25 0 C-12 2 -4 -4 0 -14 Q1 -1 17 1 L2 0 Q-15 -2 -25 0',leaf+'bf')
      g.restore()
    }
    if(site===0){
      // Sand bars and shoal grass in the lee of a low granite lip.
      brush('M-56 -27 Q192 -19 294 3 C615 31 654 11 831 12 Q1042 11 1131 -14 T1498 -54 V220 H-56Z',
        wash(-14,201,'#93c69614','#e4ca887a','#3a6e6544'))
      for(let j=0;j<11;j++){
        const x=184+j*112,y=76+sin(j*2.7)*28,w=164+91*cos(j*5.81)
        const p=new Path2D();p.moveTo(x-w,y);p.quadraticCurveTo(x-31,y-16,x+w,y-5)
        p.quadraticCurveTo(x-18,y-9,x-w,y);brush(p,'#fff3c431')
      }
      bed(290,48,76,14,119,.4);bed(1179,25,88,17,99,1.6)
      headland(-59,-18,1.31,1.01,.83);headland(1483,-45,-1.09,1.04,.87)
      bed(171,29,71,12,62,1.4);bed(1257,0,136,16,67,.8)
      scallop(359,40,-.13,.74);scallop(391,46,.24,.42)
      scallop(1033,61,.08,.89);scallop(1080,47,-.26,.48);scallop(1106,54,.32,.38)
    }else if(site===1){
      // Broken rock shelves, several heights of bull kelp.
      headland(-96,-107,1.19,1.57,.71);headland(1488,-180,-1.06,2.37,.71)
      kelp(176,47,247,61,15);kelp(1291,-11,242,-56,16)
      headland(1476,-78,-1.48,1.65,.93);headland(-55,-23,1.34,1.36,.95)
      bed(1187,37,111,16,89,2.2);bed(275,59,71,14,80,1.91)
      fan(1320,14,.64,-1,'#e5a062',.87)
      scallop(233,32,-.25,.57);scallop(208,38,.084,.49)
    }else if(site===2){
      // The open channel remains broad over the sunken shelf.
      headland(-132,-39,1.29,1.87,.54)
      headland(1563,-152,-1.31,2.57,.77)
      fan(1255,-61,.87,-1,'#ffaf70',.9)
      headland(1508,-13,-1.6,1.14,.92)
      fan(174,28,.62,1,'#e39b73',.71)
      headland(-28,54,1.08,.91,.91)
    }else{
      // Cold moonlight down a steep gully, pale sea fans on the outer wall.
      headland(-41,-105,1.08,2.16,.66)
      headland(1503,-84,-1.51,1.66,.73)
      fan(1118,16,.56,1,'#a6e8ee',.72);fan(1213,-37,1.14,-1,'#f6bbbe',.8)
      fan(177,7,.39,-1,'#a4d9f9',.56)
      headland(1471,14,-1.39,1.3,.84);headland(-20,19,1.16,1.09,.93)
      fan(1371,21,.86,-1,'#98afc7',.89)
    }
    // Fractured rock closest to the observer, kept separate from the
    // sunlit ledges. Sparse grazing light picks out only upper planes.
    function shelf(x,y,side){
      g.save();g.translate(x,y);g.scale(side,1)
      brush('M-80 180V-53 Q-6 -68 21 -44 L53 -38 83 -12 144 -7 156 10 Q193 9 223 44 L302 59 332 91 413 130V190Z',wash(-70,168,base,ink,ink))
      brush('M-61 -38 Q8 -60 28 -36 L47 -31 39 -13 -32 13M59 -28 Q114 -1 144 -7 L99 3 67 -6 3 19 57 -9 M168 22 Q196 20 223 45 L273 57 219 52 142 33',wash(-48,120,cap+'8a',base+'90',ink))
      brush('M-56 21L20 9 53 4 135 -6 164 24 97 8 40 39 58 22 -41 65 M40 68 L132 30 179 49 146 46 96 73 114 51 M199 77 L247 58 300 65 329 95 248 71Z',ink+'d6')
      brush('M-29 -47 Q10 -53 23 -42 L47 -37 31 -37 8 -44M71 -17 Q98 -9 145 -7 L139 -4 102 -9 M169 15 L193 20 214 39 193 24 M225 46 L274 54 294 61 272 57',rim+'89')
      brush('M1 -17 L17 -21 31 -23 M-5 27 Q51 0 77 3 M50 39L98 15 145 23 M92 49L135 33 147 39 M227 69L256 63 301 68',cap+'4f',1.3)
      g.restore()
    }
    shelf(-34,site===2?74:50,1.13)
    shelf(1486,site===1?84:57,-.98)
    g.globalCompositeOperation='destination-in'
    g.fillStyle=wash(-above,height,'#ffffff00','#ffffffff','#ffffffff','#ffffffff','#ffffffcf','#ffffff00')
    g.fillRect(-31,-above-1,1502,height+2)
    const tips=document.createElement('canvas')
    tips.width=264*px;tips.height=282*px
    g=tips.getContext('2d');g.setTransform(px,0,0,px,132*px,277*px)
    g.lineJoin=g.lineCap='round'
    if(site===0)bed(0,-8,164,16,87,.28)
    else if(site===1)kelp(0,-8,186,53,11)
    else fan(0,0,1.19,1,night?'#94dfe8':'#ee9e61',.94)
    return {art,tips,above,height}
  }
  function ledge(){
    const y=537-76*bottom-31*z+3.6*swell
    C.globalAlpha=a*(1-.19*optical)
    C.drawImage(s.reef.art,-30-track*.39+4*sin(.31*t),y-s.reef.above,1500,s.reef.height)
  }
  function fronds(){
    const floor=643-72*bottom-25*z+4*swell
    const sway=(site<2?.054:.011)*(sin(1.23*t+.4)+.5*fold)
    C.save()
    C.globalAlpha=a*(site===1?.96:.81)
    C.translate((site===0?1356:site===1?278:site===2?1380:227)-track*.95,floor)
    C.transform(site===0||site===2?-1:1,0,-sway-flow*.099,1+.008*fold,0,0)
    C.drawImage(s.reef.tips,-132,-277,264,282)
    C.restore()
  }
  function shoalPaint(tall){
    const img=document.createElement('canvas')
    img.width=152;img.height=76
    const g=img.getContext('2d'),h=tall?14:9
    g.setTransform(2,0,0,2,68,38)
    const wash=g.createLinearGradient(0,-h,0,h)
    wash.addColorStop(0,night?'#071934':'#042640')
    wash.addColorStop(.27,tall?'#124662':'#1d5667')
    wash.addColorStop(.49,tall?'#2d6e79':'#307580')
    wash.addColorStop(.72,night?'#6092a8':tall?'#a1b9a2':'#89b5ab')
    wash.addColorStop(1,'#2f6370')
    if(tall){
      g.fillStyle=night?'#1b3768':'#174959'
      g.fill(new Path2D('M-23 -2 Q-16 -7 -12 -9 L-16 -5 L-5 -10 Q1 -15 0 -18 Q9 -16 12 -10 L9 -5Z M-21 3 Q-15 8 -9 9 L-11 6 L-2 9 L1 14 L9 9Z'))
    }
    g.fillStyle=wash;g.fill(tall?s.deepShape:s.shape)
    g.fillStyle=night?'#32557e':'#6c9695'
    g.fill(new Path2D('M-29 -.6 C-13 -3 1 -8 19 -6 C5 -5 -18 -1 -29 -.6 M24 -2 Q29 -8 32 -.5 Q28 2 24 -2'))
    g.fillStyle='#133342'
    g.fill(new Path2D('M17 0 C8 -.5 5 4 -4 6 Q12 6 17 0 M26 -2.6 A1.95 1.95 0 1 1 29.9 -2.6 A1.95 1.95 0 1 1 26 -2.6 M21 -5 Q17 0 23 6 Q15 1 21 -5 M31 .5 L36 .1 L35 1.1Z'))
    g.strokeStyle=night?'#77a9bd':'#9ac0ba';g.lineWidth=.8
    g.stroke(new Path2D('M22 -5 Q18 -1 23 5 M28 -3 l1 -.4 M-24 1 Q-4 6 10 5 M3 6 L14 2'))
    if(tall){
      g.fillStyle='#123c5490'
      g.fill(new Path2D('M-12 -6 L-8 -7 Q-6 -5 -5 -2Z M-6 -8 L-3 -9 L1 -4Z M0 -9 L3 -10 L7 -5Z M7 -10 L10 -10 L13 -5Z M13 -10 L16 -10 L18 -6Z'))
      g.strokeStyle='#9cc1af';g.lineWidth=.66
      g.stroke(new Path2D('M-15 -5 Q0 -13 14 -10 M-11 7 Q5 14 20 8'))
    }
    return img
  }
  function startle(x,y,power){
    // A short lift draws a school inward. The leading edge of a lunge
    // sends it away. Motion reaches the closest flank first.
    const lure=power<0,impact=abs(power)
    for(let lane=0;lane<3;lane++){
      const pack=s.groups[lane].school
      let first=pack[0],nearest=Infinity
      for(let j=0;j<pack.length;j++){
        const q=pack[j],rx=q.x-x,ry=q.y-y
        const range=sqrt(rx*rx+ry*ry)
        q.range=range
        if(range<nearest){nearest=range;first=q}
      }
      const strength=impact*smooth((720-nearest)/480)*(lane===0?.59:1)
      if(strength<.035)continue
      const firstBeat=t+.016+min(550,nearest)*.00022+(lane===0?.074:0)
      for(let j=0;j<pack.length;j++){
        const q=pack[j],rx=q.x-x,ry=q.y-y,d=q.range
        const u=q.x-first.x,v=q.y-first.y
        const gain=strength*(.63+.37*smooth((720-d)/456))*q.nerve
        const dir=rx/max(64,d),rise=ry/max(64,d)
        q.when=firstBeat+.00053*sqrt(u*u+v*v)+q.lag
        q.urge=gain
        q.signal=power
        if(lure){
          q.kickX=-433*gain*dir
          q.kickY=-gain*(182+222*rise)
        }else{
          const flank=lane===1?1:-1
          q.kickX=gain*(flank*283+553*dir)
          q.kickY=gain*(314*rise+88*q.slant)
        }
      }
    }
  }
  function school(v,lane){
    const low=lane===2,bank=low&&site!==2,fish=v.school,n=fish.length
    // Route and depth evolve on different clocks. Surface drift and the
    // return current over the shelf pull successive layers apart.
    const offset=site*1.04+v.phase
    const eddy=sin(t*.405+1.61*lane+.48*site)
    const center=t*v.rate+offset+.31*eddy+.068*fold
    const cycle=sin(center),heading=cos(center)
    const near=.5-.5*cos(center*.84+.49*lane)
    const scale=.82+.29*near
    const drift=flow*(low?-54:lane?43:88)+fold*(lane===0?6:12)
    const midX=v.x+v.rx*cycle-track*(.21+lane*.21)+drift
    const midY=v.y-v.ry*heading+(low?16:9)*(1-z)-(low?28:6)*bottom+eddy*(low?14:9)
    const animation=sin(t*.87+offset+lane)
    const lightCycle=.85+.15*near
    const sprite=s.bodies[bank?1:0]
    const sideTint=night?'#98cde1':bank?'#dfdcb2':'#bdeedf'
    const tailTint=bank?'#224b4b':'#093d4e'
    // Two neighbours in either direction. Accumulate equal and opposite
    // steering before integrating, so the draw order has no effect.
    for(let j=0;j<n;j++){
      const q=fish[j]
      if(dt&&q.when<=t){
        q.vx=q.vx*.24+q.kickX;q.vy=q.vy*.24+q.kickY
        q.hurry=q.urge;q.when=Infinity
      }
      q.ax=0;q.ay=0
    }
    for(let j=1;j<n;j++){
      const q=fish[j]
      for(let k=max(0,j-2);k<j;k++){
        const r=fish[k],dx=q.x-r.x,dy=q.y-r.y
        const avoid=max(0,1-(dx*dx+dy*dy*5)*v.spacing)
        const ax=(r.vx-q.vx)*.67+(r.dx-q.dx)*1.57+dx*avoid*21
        const ay=(r.vy-q.vy)*.68+(r.dy-q.dy)*2.45+dy*avoid*55
        q.ax+=ax;q.ay+=ay;r.ax-=ax;r.ay-=ay
      }
    }
    C.save()
    for(let j=0;j<n;j++){
      const q=fish[j],dx=q.across,dy=q.above
      // A finite school contracts as speed falls. Its home slots also
      // travel in the current, so it never snaps back to the strike point.
      q.vx=(q.vx+(q.ax-18.9*q.dx)*dt)*drag
      q.vy=(q.vy+(q.ay-22.1*q.dy)*dt)*drag
      q.dx+=dt*q.vx;q.dy+=dt*q.vy
      q.hurry*=rest;q.beat+=dt*q.hurry*21
      const flee=q.hurry
      const pulse=t*q.rhythm+offset+q.shift
      const u=center-q.delay+q.slant*.16
      const x=q.x=midX+dx*scale+(10+q.slant*4)*cos(pulse*.74)+q.dx
      const y=q.y=midY+dy*scale+10*sin(pulse)+sin(u*2.3+q.delay)*8+q.dy
      // Keep every animated fish clear of the line, lure and visitor.
      const clear=cl((x-155)/84)*cl((1241-x)/73)*cl((y-72)/47)*cl((614-y)/53)
      q.alpha=0
      const aim=cl((cos(u)+q.vx*.014)*1.93,-1,1)
      q.facing=q.facing===undefined?aim:q.facing+steer*(aim-q.facing)
      if(clear<=.02)continue
      let focus=1-.97*cl((129-abs(Y-y))/51)*cl((394-abs(X-x-159))/112)
      if(s.guest)focus*=1-.9*cl((94-abs(Y+s.guest.lift-y))/46)*cl((240-abs(X-s.guest.gap-126-x))/94)
      focus*=1-.72*cl((117-abs(X-x))/51)*cl((Y+60-y)/63)
      const quiet=smooth((x-480)/310)*smooth((y-96)/78)*smooth((581-y)/82)
      const density=a*v.opacity*clear*focus*(1-.24*optical)*lightCycle*(1-.61*quiet)
      if(density<=.025)continue
      const body=q.facing
      const len=v.size*q.length*(scale+.043*sin(pulse*.67)+.03*animation)
      const phase=t*q.tempo+q.spine+q.beat
      const wag=sin(phase),kick=sin(phase-.91)
      const broadside=abs(body),shine=.5+.5*cos(u*3.8+j*.76+.22*wag)
      const alpha=q.alpha=density*(.37+.63*broadside)
      const tilt=(.18*cycle+cl(q.vy*.0031,-.56,.56)+.045*wag)*body
      const cs=cos(tilt)*len/99,sn=sin(tilt)*len/99
      const size=(body<0?-1:1)*(.28+.72*broadside),wavelet=(.036+.077*flee)*wag
      C.setTransform((cs*size+sn*wavelet)*dxScreen,(sn*size-cs*wavelet)*dyScreen,
         -sn*dxScreen,cs*dyScreen,x*dxScreen,y*dyScreen)
      C.globalAlpha=alpha
      C.drawImage(sprite,-34,-19,76,38)
      C.globalAlpha=alpha*broadside*(.23+.4*shine+.29*flee)
      C.fillStyle=sideTint;C.fill(s.flash)
      if(broadside>.1){
        const sweep=(.34+.31*flee)*kick,tc=cos(sweep),ts=sin(sweep),w=.84+.15*kick
        C.transform(w*tc,ts,-w*ts,tc,-31.6,0)
        C.globalAlpha=alpha*min(1,broadside*2.8)
        C.fillStyle=tailTint;C.fill(s.tail)
      }
    }
    C.restore()
  }
  function canopyPaint(){
    // A broad Snell window, cooler reflections either side of the skylight.
    // Palette and focus stay with this port, not with a particular fish.
    const [ink,aqua,pearl,sky]=[
      ['#063547','#69ddd6','#fff4b5','#cdfadf'],
      ['#063048','#48bcb3','#e6ffeb','#ade5d7'],
      ['#142d51','#6397af','#ffbf86','#f6d4b1'],
      ['#061638','#4488c1','#b4dbff','#79b9ec']
    ][site]
    const shell=document.createElement('canvas')
    shell.width=1152;shell.height=192
    const g=shell.getContext('2d')
    g.setTransform(.75,0,0,.75,36,0)
    g.save();g.translate(1026,110);g.scale(1,.139)
    const skywash=g.createRadialGradient(0,0,4,0,0,933)
    for(const [x,c] of [[0,pearl+'e9'],[.18,sky+'c0'],[.39,aqua+'98'],[.69,aqua+'52'],[1,aqua+'00']])skywash.addColorStop(x,c)
    g.fillStyle=skywash;g.fillRect(-1100,-1020,1770,2190)
    g.restore()
    const across=(u,v,w)=>grad(0,0,1460,0,u+'40',u+'87',v+'b0',w+'ea',v+'7a')
    const glow=g.createRadialGradient(0,0,2,0,0,250)
    glow.addColorStop(0,pearl+'df')
    glow.addColorStop(.45,sky+'84')
    glow.addColorStop(1,sky+'00')
    g.save();g.translate(1087,127);g.transform(1,0,-.37,.35,0,0)
    g.fillStyle=glow;g.fillRect(-250,-250,500,500);g.restore()
    return {shell,keys:[across(ink,ink,ink),across(aqua,aqua,sky),across(aqua,sky,pearl),across(sky,sky,pearl)]}
  }
  function canopy(){
    const amount=a*(night?.72:1)*(1-.72*optical)*(.34+.66*ceiling)
    if(amount<.035)return
    const art=s.reef.canopy||(s.reef.canopy=canopyPaint())
    const yaw=cos(offset+.28),wind=sin(t*.51),lift=3*fold
    C.save()
    C.globalAlpha=amount*.96
    C.drawImage(art.shell,-48+18*yaw-track*.6,-15+lift,1536,256)
    // The rising face transmits an image of sky. As its normal turns,
    // the reflected underside takes over. Integrate each tapered facet
    // along the crest so a moving highlight never becomes a lone pixel.
    const faces=[new Path2D(),new Path2D(),new Path2D(),new Path2D()]
    const glints=new Path2D(),wash=new Path2D()
    for(let row=0;row<10;row++){
      const depth=1-row*.056,seed=row*2.47+row*row*.93
      const phase=seed+.48*offset,u=sin(phase),v=cos(ripple*.44+seed)
      const base=21+row*(15.3-.46*row)+lift+3.9*u
      let left=-288+44*u+72*cos(seed*2.7)
      for(let j=0;j<19&&left<1500;j++){
        const tag=seed+2.342*j+.823*j*j
        const len=depth*(222+88*sin(tag)+22*cos(tag*4.7+wind))
        const x=left-track*.67+17*v
        left+=len*.76
        if(x+len<0)continue
        const turn=sin(phase+.015*x),cross=cos(ripple*.48-tag+.011*x)
        const y=base+depth*(13*turn+7*cross)-.000038*(x-935)*(x-935)
        const h=depth*(12+9*sin(phase*.79+tag)+3*u)
        const q=x+len*(.18+.065*cross),r=x+len*(.78+.13*turn),end=x+len
        const y1=y+depth*(16*cross-11*turn),y2=y-depth*(14*turn+17*v),y3=y+depth*(10*cross-14*turn)
        const mid=x+len*(.51+.11*cross),edge=y+depth*(8*cross-9*turn-12*v)
        const l=mid-.12*len
        const k=(j+row*3)%4
        const p=faces[k===0?0:k===1?2:1]
        p.moveTo(x,y);p.bezierCurveTo(q,y1,l,edge,mid,edge)
        p.bezierCurveTo(mid+.12*len,edge,r,y2,end,y3)
        p.bezierCurveTo(r,y2+h*.34,mid+.12*len,edge+h*.77,mid,edge+h*.77)
        p.bezierCurveTo(l,edge+h*.77,q,y1+h*.73,x,y)
        if(k===0||k===2)continue
        const lip=faces[3]
        lip.moveTo(x,y);lip.bezierCurveTo(q,y1,l,edge,mid,edge)
        lip.bezierCurveTo(l,edge+depth*(1+v),q,y1+depth*(3+1.6*cross),x,y)
      }
    }
    // The sun image fans out along the short-wave normals. Both the
    // transmitted band and its narrow rim ride the same tilted surface.
    for(let i=0;i<23;i++){
      const j=i*2.44,p=offset*.41+j,q=ripple*.39+i*1.61
      const y=58+i*3.29+6.3*sin(p)+4.2*fold
      const x=1050+.49*(112-y)+149*sin(j)+56*cos(q)+23*yaw-track*.71
      const w=(112+45*cos(j*.41))*(.69+.31*cos(p+q))
      const d=8*sin(p+.21)+6*cos(q),h=7.3+5.7*sin(q+1)
      wash.moveTo(x-w,y)
      wash.bezierCurveTo(x-w*.43,y-d,x-w*.15,y+d,x+w*.31,y+d*.43)
      wash.quadraticCurveTo(x+w*.7,y-d*.54,x+w,y-d*.3)
      wash.bezierCurveTo(x+w*.24,y-d*.45+h,x+w*.32,y+d+h,x-w*.14,y+h*.72)
      wash.quadraticCurveTo(x-w*.54,y-d*.21,x-w,y)
      glints.moveTo(x-w,y)
      glints.bezierCurveTo(x-w*.43,y-d,x-w*.15,y+d,x+w*.31,y+d*.43)
      glints.bezierCurveTo(x-w*.1,y+d+h*.28,x-w*.47,y-d+.34*h,x-w,y)
    }
    for(let i=0;i<4;i++){
      C.globalAlpha=amount*[.39,.57,.74,.88][i]
      C.fillStyle=art.keys[i];C.fill(faces[i])
    }
    C.globalAlpha=amount*.79;C.fillStyle=art.keys[2];C.fill(wash)
    C.globalAlpha=amount;C.fillStyle=art.keys[3];C.fill(glints)
    C.restore()
  }
  function shaftSheet(){
    const art=document.createElement('canvas')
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
  function caustics(y,h,opacity,sign){
    if(opacity<.015)return
    // Two sheets of refracted light shear at different rates. Their overlap
    // makes the focusing lines brighten and dissolve without per-pixel noise.
    for(let i=0;i<2;i++){
      const q=t*(i?.72:.51)+i*2.15
      C.save()
      C.globalAlpha=opacity*(i?.57:.94)
      C.translate(720-track*sign+sin(q)*(i?48:33)+11*fold,y+sin(q*1.38)*4)
      C.transform((i?-1:1)*(1+.063*sin(q*.8)),.004*cos(q),.58*sin(q*.93),1+.081*sin(q+.67)+.022*fold,0,0)
      C.drawImage(s.lenses,-852,0,1704,h)
      C.restore()
    }
  }
  function lensSheet(){
    const art=document.createElement('canvas')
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

const mouthPoints=[];
function snout(id){
 if(id>=36)return floodPlates[id-36].lip
 // Original 300px alpha centroids in catalog order. Regenerate on
 // atlas or crop changes. First contact must never read back a GPU canvas.
 if(!mouthPoints.length)mouthPoints.push(
  [0.38199999999999995,0.019283333333333333],
  [0.406,0.014338888888888896],
  [0.403,0.038566666666666666],
  [0.34299999999999997,0.0423809523809524],
  [0.397,0.01829444444444446],
  [0.403,0.0356],
  [0.23199999999999998,0.03634166666666667],
  [0.349,0.019283333333333333],
  [0.337,0.016316666666666667],
  [0.406,-0.0089],
  [0.403,-0.014833333333333334],
  [0.352,0.0034611111111111045],
  [0.403,0.043387499999999996],
  [0.39099999999999996,0.06208809523809524],
  [0.397,0.050136666666666684],
  [0.388,0.046972222222222214],
  [0.361,0.0029666666666666665],
  [0.394,0.05719074074074072],
  [0.39099999999999996,0.06335952380952382],
  [0.39999999999999997,0.04301666666666666],
  [0.397,0.005933333333333333],
  [0.36400000000000005,0.08455],
  [0.394,0.06674999999999999],
  [0.403,0.0716238095238095],
  [0.403,0.0014833333333333332],
  [0.41500000000000004,-0.026699999999999998],
  [0.406,-0.010383333333333335],
  [0.39999999999999997,-0.0356],
  [0.409,-0.015426666666666675],
  [0.42099999999999993,-0.016613333333333317],
  [0.41200000000000003,-0.014338888888888875],
  [0.403,-0.012502380952380935],
  [0.403,0.005933333333333333],
  [0.418,0.01384444444444446],
  [0.41500000000000004,-0.016316666666666667],
  [0.409,-0.013349999999999999]
 )
 return mouthPoints[id]||[.39,0]
}
function hand(x,y,sign,sz,angle,open=0,joint=null,front=false){
 // The index is behind the braid. The thumb crosses in front of it.
 const R=hand.rig||(hand.rig={
  daylight:'#273550 #5b6e88 #384c6c #283b57 #17283f #101827 #201915 #afbfcb7a #8398bf43 #091426ad #050c198f #ffe2a5 #cea36f #72553a #e7a452 #e5a066 #d98850 #a9562b #55251a #54251673'.split(' '),
  mist:'#263751 #55708b #364e6c #273d58 #182a40 #111b2a #1e1c1e #9fc0d67a #799ac143 #0b1728ad #070f1c8f #e2e3c7 #b5a58d #65584d #c9a779 #c7a387 #bc8c71 #915b46 #4a2a28 #492a2573'.split(' '),
  dusk:'#1b2844 #5e566d #433958 #35294b #1a1c38 #111329 #231622 #edbea17a #dba58c43 #100c30ad #050a198f #ffdda0 #e4996a #825061 #f0a354 #ed955e #ca6247 #873843 #3d1930 #501b3373'.split(' '),
  moon:'#1b2b42 #3e526e #273a56 #1d2f47 #112136 #0c1727 #141821 #7c90ab7a #596f9543 #071425ad #040e1c8f #c5beb6 #84797c #484248 #927a72 #91787a #866768 #674547 #33222b #33222973'.split(' '),
  crease:new Path2D('M1059 237Q1075 242 1093 228'),
  nail:new Path2D('M1049 189Q1078 157 1106 163'),
  // The hanging threads start just below the bead and clear the sleeve.
  wrist:new Path2D('M0 0H1254V824L626 824L597 887L581 930L585 1035H1254V1254H0Z'),
  strings:new Path2D('M615 820L691 820V1032H580V928L603 876Z'),
  ridge:new Path2D('M571 418Q587 395 631 389Q739 371 805 301Q735 389 622 402Q590 404 571 418Z M789 314 Q838 254 911 240 Q849 260 789 314Z'),
  returnLight:new Path2D('M784 610Q812 574 842 571Q817 578 784 610Z M820 541Q853 530 865 545Q847 534 820 541Z M871 546Q902 501 913 469Q909 511 879 535Z'),
  sleeve:new Path2D('M0 0H1254V780H695L668 816L606 841L578 903L585 1024H1254V1254H0Z'),
  cuff:new Path2D('M317 672 C346 619 397 571 457 573 C558 575 674 679 679 789 Q668 840 599 863 C572 729 488 633 378 659 Q347 663 317 672Z'),
  seam:new Path2D('M339 653 C426 518 648 645 659 822 M354 657 C441 598 576 666 612 851'),
  waveStitch:new Path2D('M407 625Q442 600 463 626Q469 635 461 636Q455 636 454 629Q451 619 439 623Q455 644 482 637Q519 628 537 668Q541 680 532 679Q525 677 526 668Q520 652 502 654Q533 699 564 697Q594 703 602 744 M436 637Q458 655 483 647M498 667Q532 707 557 706Q586 705 595 741'),
  fold:new Path2D('M342 652 C447 527 636 690 642 848 Q622 770 568 714 C500 648 431 602 342 652Z'),
  rim:new Path2D('M319 670 C349 618 398 571 457 573 C542 576 624 638 663 722'),
  palm:new Path2D('M0 0 H925 L932 128 L951 225 Q911 241 891 253 Q855 288 870 372 L937 386 Q920 414 918 442 Q914 488 965 486 Q1016 480 1043 465 L1052 532 L1254 552 V1254 H0Z'),
  hollow:new Path2D('M852 292 Q885 228 945 191 Q969 161 976 188 C982 237 1039 243 1055 331 L1015 399 L952 407 Q922 390 870 370Z'),
  middle:new Path2D('M939 372 Q948 338 990 320 L1070 279 Q1096 315 1073 355 Q1059 387 1034 394 L976 414 Q939 421 938 393Z'),
  ring:new Path2D('M920 449 Q926 417 951 414 L985 400 L1062 369 Q1083 387 1070 433 Q1064 460 1015 472 L954 482 Q924 481 920 449Z'),
  foldShadow:new Path2D('M901 351Q940 332 978 337L1021 363 1041 438 1033 468Q983 489 950 485Q920 480 918 459L908 405Z'),
  knuckles:new Path2D('M919 410Q945 388 963 394Q943 400 919 410Z M893 460Q913 437 921 435Q912 449 893 460Z M823 509Q826 479 877 473Q841 483 823 509Z'),
  reflected:new Path2D('M605 648Q654 624 695 581Q683 609 635 646Z M805 573Q829 554 860 562Q829 562 805 573Z M863 553Q884 530 903 497Q895 530 863 553Z M937 496Q971 516 1019 513Q987 524 937 496Z'),
  indexBlank:new Path2D('M976 112 Q995 98 1046 132 C1082 151 1118 159 1150 205 Q1172 231 1158 251 Q1143 269 1117 257 C1081 237 1047 207 988 206 C946 207 944 121 976 112Z'),
  indexBase:new Path2D('M876 77 H950 C983 104 976 159 1003 194 Q968 197 940 223 L901 134Z'),
  thumb:new Path2D('M877 364 Q868 325 876 285 Q880 258 915 243 Q963 208 987 202 Q1018 198 1064 165 Q1096 145 1117 164 Q1143 184 1128 216 Q1119 243 1081 270 Q1055 291 1005 305 Q956 326 940 357 Q925 392 877 364Z'),
  root:new Path2D('M850 180 L983 171 L1041 309 L939 388 L846 388Z'),
  distal:new Path2D('M946 185 L1004 329 L1187 331 V97 H936Z'),
 });
 const art=gripArt(R,sign);
 const j=joint||gripDigits({x,y,s:sz,a:angle,o:open},sign);
 const tick=typeof t==='number'?t:0;
 const tide=typeof boat!=='undefined'?boat.bob*.009+boat.pitch*.35:0;
 const flicker=.51+.23*sin(2.294*tick+.004*x)+.12*sin(4.162*tick+.008*y)+tide;
 const bounce=cl(.32+flicker*.35+sin(.008*x+.012*y-3.4*tick)*.21+.25*sign*angle);
 const seated=open<.083;
 const p=R.palette;
 const ca=cos(angle)*sz,sa=sin(angle)*sz;
 C.save();
 C.transform(-sign*ca,-sign*sa,-sa,ca,x+1108*sign*ca+208*sa,y+1108*sign*sa-208*ca);
 if(!front){
  if(seated)C.drawImage(art.plate,0,0);
  else{
   C.fillStyle=R.shadow;C.fill(R.hollow);C.fillStyle=R.palmShade;C.fill(R.foldShadow);
   C.save();C.clip(R.palm);C.drawImage(art.plate,0,0);C.restore()
  }
  if(j.extend)C.drawImage(art.hem,-710,838,1242,1120);
  if(sign<0)gripPendant(R,art,x,y,angle,tick);
  const strength=(1-open)*.14+(j.load||0)*.23;
  C.fillStyle=p[11];C.globalAlpha=(.036+strength*.28)*(.81+flicker*.43);C.fill(R.ridge);
  C.fillStyle=R.creaseShine;C.globalAlpha=.029+strength*.27+.049*flicker;C.fill(R.welt);
  C.fillStyle=R.cool;C.globalAlpha=.02+.081*flicker;C.fill(R.returnLight);
  C.fillStyle=R.cool;C.globalAlpha=.012+.069*bounce;C.fill(R.reflected);
  C.fillStyle=p[11];C.globalAlpha=.02+.063*(j.load||0);C.fill(R.knuckles);
  if(sign>0){
   C.globalAlpha=.38+.14*flicker;
   C.drawImage(art.wave,393,593)
  }
  if(seated){C.restore();return}
  C.globalAlpha=1;
  // Time-varying pivots stay live. Only the untransformed cut-outs are cached.
  // Relax in sequence, leaving the little finger braced against the palm.
  // The two bent pads turn about their knuckles as the palm uncurls.
  C.save();C.translate(j.relax*14,-j.relax*2.5);gripPivot(1025,392,-.128*j.relax);
  C.drawImage(art.ring,910,360);C.restore();
  C.save();C.translate(24*j.unfold,-9*j.unfold);gripPivot(1016,302,j.curl);
  C.drawImage(art.middle,930,272);C.restore();
  C.save();gripPivot(936,183,j.mcp);
  C.drawImage(art.base,900,81);
  gripPivot(995,165,j.pip);
  C.drawImage(art.tip,955,90);C.restore()
 }
 if(seated){
  C.drawImage(art.thumb,861,141);
  C.clip(R.thumb);gripPressure(R,j,p,flicker);
  C.restore();return
 }
 if(front||!joint){
  C.save();gripPivot(882,323,j.base);
  C.drawImage(art.root,861,141);
  gripPivot(985,249,j.ip);
  C.drawImage(art.distal,926,141);
  C.clip(R.thumb);gripPressure(R,j,p,flicker);C.restore();
  const closed=1-gripEase(open,.082,.134);
  if(closed>0){C.globalAlpha=closed;C.drawImage(art.thumb,861,141)}
 }
 C.restore()
}
function gripPivot(x,y,a){
 const c=cos(a),s=sin(a);
 C.transform(c,s,-s,c,x*(1-c)+y*s,y*(1-c)-x*s)
}
function gripArt(rig,sign){
 const seat=sign>0?'right':'left';
 if(rig.light===site&&rig[seat])return rig[seat];
 if(rig.light!==site){
  // Keep one sea resident. Release the immutable layers on a port change.
  for(const hand of [rig.left,rig.right])if(hand)for(const image of Object.values(hand))image.close?.();
  rig.light=site;rig.left=rig.right=null;
  rig.cool=['#5cdbc9','#82d6e0',lineTrip?'#51ecd3':'#8795f5','#679aca'][site];
  const p=rig.palette=[rig.daylight,rig.mist,lineTrip?rig.daylight:rig.dusk,rig.moon][site];
  rig.press=C.createRadialGradient(1116,222,2,1116,222,32);
  rig.press.addColorStop(0,p[11]+'ae');rig.press.addColorStop(.46,p[15]+'69');rig.press.addColorStop(1,p[17]+'00');
  rig.padShadow=grad(1074,179,1109,242,p[18]+'00',p[18]+'42',p[18]+'ad');
  rig.padBase=new Path2D('M1014 184Q1046 191 1106 161Q1144 141 1153 204L1137 263C1110 261 1095 255 1087 245Q1058 226 1014 184Z');
  rig.gleam=new Path2D('M1084 177Q1098 166 1106 170Q1093 172 1084 177Z M1113 173Q1127 181 1121 194Q1124 184 1113 173Z');
  rig.welt=new Path2D('M545 500Q586 453 648 445C709 439 751 418 764 408Q713 448 648 451Q594 456 545 500Z M788 367L808 351Q818 345 832 325Q820 351 788 367Z M685 618Q718 565 779 522Q725 567 685 618Z');
  rig.creaseShine=grad(524,442,846,478,p[11]+'40',p[11],p[12],p[11]+'35');
  rig.shadow=grad(982,193,935,375,p[6],p[18],p[6],p[18],p[6]);
  rig.palmShade=grad(918,386,983,409,p[6],p[18],['#703826','#623b32','#632f41','#492c32'][site],p[18],p[6])
 }
 if(!rig.domOnly&&typeof OffscreenCanvas!=='undefined'&&typeof OffscreenCanvas.prototype.transferToImageBitmap==='function'){
  try{return rig[seat]=gripBake(rig,sign,true)}catch{rig.domOnly=true}
 }
 return rig[seat]=gripBake(rig,sign,false)
}
function gripBake(rig,sign,fast){
 const source=gripLight(rig,sign,fast);
 const p=rig.palette,out={};
 const allocate=(w,h)=>{
  if(fast)return new OffscreenCanvas(w,h);
  const c=document.createElement('canvas');c.width=w;c.height=h;return c
 };
 const pack=c=>fast?c.transferToImageBitmap():c;
 // Trim only transparent margins. Each pad keeps the opaque samples at
 // 1:1 hand resolution, and is rotated at its own live joint each frame.
 function cut(path,x,y,w,h,extra=null,src=source){
  const c=allocate(w,h),g=c.getContext('2d');
  g.translate(-x,-y);g.clip(path);if(extra)g.clip(extra);
  if(src===source)g.drawImage(source,x,y,w,h,x,y,w,h);
  else g.drawImage(src,x,y);
  return pack(c)
 }
 out.thumb=cut(rig.thumb,861,141,288,249);
 out.root=cut(rig.thumb,861,141,192,249,rig.root);
 out.distal=cut(rig.thumb,926,141,225,200,rig.distal);
 out.middle=cut(rig.middle,930,272,162,155);
 out.ring=cut(rig.ring,910,360,176,133);
 out.base=cut(rig.indexBase,900,81,146,170);
 out.tip=cut(rig.indexBlank,955,90,224,190,null,gripIndex(rig,source,p));
 if(sign<0)out.charm=cut(rig.strings,579,820,113,214);
 const g=source.getContext('2d');
 g.globalAlpha=1;g.globalCompositeOperation='destination-in';
 g.fillStyle='#000';g.fill(sign>0?rig.sleeve:rig.wrist);g.globalCompositeOperation='source-over';
 if(sign>0){
  g.save();g.lineCap='round';
  g.fillStyle=grad(349,602,659,808,p[0],p[1],p[2],p[3],p[4],p[5]);
  g.fill(rig.cuff);g.strokeStyle=p[6];g.lineWidth=5;g.stroke(rig.cuff);
  g.fillStyle=grad(399,606,624,806,p[7],p[8],p[9],p[10]);g.fill(rig.fold);
  g.strokeStyle=grad(342,631,655,816,p[11],p[12],p[13],p[14]);
  g.lineWidth=3;g.stroke(rig.rim);g.lineWidth=2.5;g.setLineDash([8,5]);g.stroke(rig.seam);g.restore();
  const c=allocate(222,164),w=c.getContext('2d');
  w.translate(-393,-593);w.lineCap='round';w.clip(rig.cuff);
  w.lineWidth=2.3;w.strokeStyle=grad(397,612,607,750,p[11],p[12],p[11],p[13]);
  w.stroke(rig.waveStitch);out.wave=pack(c)
 }
 out.hem=pack(gripCoat(allocate,source,p));
 out.plate=pack(source);
 return out
}
function gripCoat(allocate,source,p){
 // A fold continues along the bias of the sleeve outside the two cut
 // edges. Preserve the original weave and the width of the forearm.
 const c=allocate(621,560),g=c.getContext('2d');
 g.scale(.5,.5);g.translate(710,-838);
 g.save();g.transform(1,-1,0,1,0,0);
 g.drawImage(source,1,880,3,374,-711,880,714,374);g.restore();
 g.save();g.translate(0,1254);g.transform(1,0,-1,1,0,0);
 g.drawImage(source,0,1251,524,3,-2,-3,526,713);g.restore();
 g.globalCompositeOperation='destination-over';
 g.drawImage(source,0,833,521,421,0,833,521,421);
 g.fillStyle=p[4];g.fill(new Path2D('M344 1181L514 1212Q515 1273 435 1348L-158 1962H-693V1652Z'));
 g.globalCompositeOperation='source-atop';
 // Carry the colour of the edge across the fold. Keep the narrow warm
 // seam at the sunlit edge but let the remaining cloth fall into shadow.
 for(const d of [208,376,570]){
  g.save();g.translate(-d,d);
  g.clip(new Path2D('M0 992C64 871 204 919 336 977C418 1016 482 1099 517 1142Q524 1195 505 1254H0Z'));
  g.drawImage(source,0,737,590,517,0,737,590,517);
  g.restore()
 }
 // Turn the two outer ridges into the shadow below each elbow fold.
 const roll=g.createLinearGradient(309,1134,483,1315);
 roll.addColorStop(0,p[4]+'00');roll.addColorStop(.35,p[4]+'61');
 roll.addColorStop(.73,p[5]+'ab');roll.addColorStop(1,p[4]+'22');
 for(const d of [0,208,376]){
  g.save();g.translate(-d,d);
  g.fillStyle=roll;g.fill(new Path2D('M112 1116 C247 1112 351 1187 420 1264 Q467 1226 541 1177 L521 1438 L289 1574 Q313 1325 112 1116Z'));
  g.restore()
 }
 const shade=g.createLinearGradient(125,1088,-322,1512);
 shade.addColorStop(0,p[4]+'00');shade.addColorStop(.29,p[3]+'39');
 shade.addColorStop(.49,p[4]+'86');shade.addColorStop(1,p[4]+'cc');
 g.fillStyle=shade;g.fillRect(-710,838,1242,1120);
 g.globalCompositeOperation='destination-in';
 const mask=g.createLinearGradient(370,913,265,1054);
 mask.addColorStop(0,'#0000');mask.addColorStop(.42,'#0000');mask.addColorStop(1,'#000');
 g.fillStyle=mask;g.fillRect(-710,838,1242,1120);
 return c
}
function gripIndex(R,art,p){
 // Complete the hidden pad once per light change, keeping the original tip and knuckle.
 const tile=document.createElement('canvas');
 tile.width=224;tile.height=190;
 const b=tile.getContext('2d');
 b.drawImage(art,955,90,224,190,0,0,224,190);
 b.globalCompositeOperation='destination-in';
 const mask=b.createLinearGradient(28,60,204,60);
 for(const [s,a] of [[0,1],[.34,0],[.8,0],[1,1]])mask.addColorStop(s,'rgba(0,0,0,'+a+')');
 b.fillStyle=mask;b.fillRect(0,0,224,190);
 b.globalCompositeOperation='destination-out';
 const edge=b.createLinearGradient(0,91,0,110);
 edge.addColorStop(0,'rgba(0,0,0,0)');edge.addColorStop(1,'#000');
 b.fillStyle=edge;b.fillRect(0,88,130,69);b.translate(-955,-90);
 b.globalCompositeOperation='destination-over';
 b.save();b.translate(1066,178);b.rotate(.92);b.translate(-952,-282);
 b.globalAlpha=.23;b.drawImage(art,885,251,128,64,885,251,128,64);b.restore();
 const grad=b.createLinearGradient(1078,142,1033,224);
 for(const [s,c] of [[0,p[11]],[.22,p[15]],[.53,p[16]],[.8,p[17]],[1,p[18]]])grad.addColorStop(s,c);
 b.fillStyle=grad;b.fillRect(955,90,224,190);
 b.globalCompositeOperation='source-over';
 // The index is seen almost edge-on. Reuse the same hand's nail and skin
 // texture at the smaller apparent width of the distal joint.
 const film=document.createElement('canvas');film.width=152;film.height=112;
 const d=film.getContext('2d');d.save();d.translate(76,56);d.rotate(1.2);d.translate(-988,-248);
 d.drawImage(art,898,166,172,183,898,166,172,183);d.restore();
 d.globalCompositeOperation='destination-in';
 const veil=d.createRadialGradient(76,56,18,76,56,49);
 veil.addColorStop(0,'#000');veil.addColorStop(1,'#0000');
 d.fillStyle=veil;d.fillRect(0,0,152,112);
 b.globalAlpha=.64;b.drawImage(film,974,116);b.globalAlpha=1;
 b.save();b.translate(1127,200);b.rotate(.78);
 b.beginPath();b.ellipse(0,0,33,15.7,0,0,ta);b.clip();
 b.scale(.715,.385);b.rotate(.68);b.translate(-1086,-195);
 b.drawImage(art,1015,124,152,145,1015,124,152,145);b.restore();
 b.strokeStyle=p[11];b.lineWidth=3.6;b.beginPath();
 b.moveTo(1134,184);b.quadraticCurveTo(1170,215,1163,241);b.stroke();
 b.strokeStyle=p[19];b.lineWidth=3.1;b.beginPath();
 b.moveTo(997,206);b.bezierCurveTo(1055,206,1085,244,1118,258);b.stroke();
 b.strokeStyle=p[19];b.lineWidth=1.5;b.beginPath();
 b.moveTo(1080,221);b.quadraticCurveTo(1085,205,1099,196);b.moveTo(1077,215);b.quadraticCurveTo(1082,201,1091,198);
 b.moveTo(1000,194);b.quadraticCurveTo(988,176,991,149);b.stroke();
 b.strokeStyle=p[11];b.lineWidth=3.6;b.beginPath();b.moveTo(1002,108);b.bezierCurveTo(1043,126,1102,156,1148,204);b.stroke();
 return tile;
}
function gripDigits(p,sign){
 const o=cl(p.o),l=cl(p.load||0),s=sign>0?1:0;
 const i=gripEase(o,.02,.88),u=gripEase(o,0,.99);
 const mcp=-i*(.173+.008*s),pip=-i*(.34+.009*s)+l*.018;
 const base=u*(.149+.018*s)-l*.014,ip=u*(.134-.025*s)-l*.018;
 const unfold=gripEase(o,.19,.92)*(1-.54*l),relax=gripEase(o,.38,.96)*(1-.78*l);
 const curl=-unfold*(.172+.04*s)+l*.046*gripEase(o,.06,.3);
 // The same hinge angles drive the painted pad and the geometric contact.
 const tipC=cos(pip),tipS=sin(pip);
 const endC=cos(ip),endS=sin(ip);
 const knuckleC=cos(mcp),knuckleS=sin(mcp);
 const rootC=cos(base),rootS=sin(base);
 const armC=cos(p.a),armS=sin(p.a);
 const ix=995+121*tipC-57*tipS,iy=165+121*tipS+57*tipC;
 const tx=985+131*endC+27*endS,ty=249+131*endS-27*endC;
 const touch=gripEase(o,.12,.62);
 const ex=985+129*endC+55*endS,ey=249+129*endS-55*endC;
 const px=mix(mix(936+(ix-936)*knuckleC-(iy-183)*knuckleS,882+(tx-882)*rootC-(ty-323)*rootS,.4),882+(ex-882)*rootC-(ey-323)*rootS,touch);
 const py=mix(mix(183+(ix-936)*knuckleS+(iy-183)*knuckleC,323+(tx-882)*rootS+(ty-323)*rootC,.4),323+(ex-882)*rootS+(ey-323)*rootC,touch);
 const dx=-sign*p.s*(px-1108),dy=p.s*(py-208);
 return {mcp,pip,base,ip,curl,unfold,relax,load:l,x:p.x+dx*armC-dy*armS,y:p.y+dy*armC+dx*armS};
}
function gripPressure(R,j,p,water){
 const load=j.load||0;
 C.globalAlpha=.24*(1-load);C.fillStyle=R.padShadow;C.fill(R.padBase);
 // Pressure displaces blood first at the hinge and then in the pad.
 // The exposed rim is narrowest as the thumb rolls into the braid.
 C.globalAlpha=.08+.86*load;C.fillStyle=R.press;C.fillRect(1072,181,81,81);
 C.globalAlpha=.32+.47*load;
 C.lineWidth=1.42+load;C.strokeStyle=p[19];
 C.stroke(R.crease);
 C.globalAlpha=.26+.29*water+.14*load;C.strokeStyle=p[11];
 C.lineWidth=1.85;C.stroke(R.nail);
 C.globalAlpha=.34+.33*water;C.fillStyle=p[11];C.fill(R.gleam)
}
function gripPendant(rig,art,x,y,angle,tick){
 // A damped pendulum driven by the wrist. Hold the knot at the base of
 // the jade bead. Simulation time stands still on pause and in the book.
 let p=rig.charm;
 if(!p||tick<p.time||tick-p.time>.18||Math.hypot(x-p.x,y-p.y)>210){
  p=rig.charm={time:tick,x,y,angle:0,v:0}
 }
 const dt=tick-p.time;
 if(dt>0){
  const q=Math.min(.046,dt);
  const motion=(x-p.x)/dt;
  const goal=cl(-angle*.55+motion*.00022,-.43,.43);
  p.v+=q*(112*(goal-p.angle)-9.2*p.v);
  p.angle=cl(p.angle+p.v*q,-.47,.47);
  p.x=x;p.y=y;p.time=tick
 }
 C.save();gripPivot(633,824,p.angle);
 C.drawImage(art.charm,579,820);C.restore()
}
function gripLight(rig,sign,fast){
  const seat=sign>0?'right':'left';
  const plates=rig.plates||(rig.plates={});
  const tile=fast?new OffscreenCanvas(1254,1254):plates[seat]||(plates[seat]=document.createElement('canvas'));
  if(tile.width!==1254||tile.height!==1254)tile.width=tile.height=1254;
  const g=tile.getContext('2d');
  g.globalCompositeOperation='source-over';g.clearRect(0,0,1254,1254);
  g.drawImage(glove,0,0,1254,1254);
  const day=site===0||(site===2&&!!lineTrip),mist=site===1,evening=site===2&&!lineTrip;
  const lit=sign<0;
  // The original has a broad amber rim. Grade different parts of its
  // shoulder separately so that the two wrists face a single sun.
  const tint=day?['#fff0de','#fff1ea','#d1ced5','#6e819c']:
   mist?['#e2eef3','#d9e3ea','#b0bdce','#698499']:
   evening?['#ffd8ae','#f1b5b3','#a580bc','#52638d']:
   ['#c3d2eb','#8e9dc0','#5069a0','#344d78'];
  const p=g.createLinearGradient(708,38,1186,524);
  p.addColorStop(0,tint[0]);p.addColorStop(.38,tint[1]);
  p.addColorStop(.76,tint[2]);p.addColorStop(1,tint[3]);
  g.globalCompositeOperation='multiply';g.fillStyle=p;g.fillRect(0,0,1254,1254);
  const glaze=(x,y,r,color,f)=>{
   const a=g.createRadialGradient(x,y,0,x,y,r);
   a.addColorStop(0,color);a.addColorStop(1,color+'00');
   g.globalAlpha=f;g.fillStyle=a;g.fillRect(x-r,y-r,r*2,r*2)
  };
  glaze(lit?552:773,lit?373:199,420,evening?'#411833':'#102744',mist?.17:lit?.14:.25);
  glaze(916,445,131,'#241634',.21);
  // Filled skylight reaches into the shadow on the leather. The ocean
  // lifts just the inner wrist and the underside of the lower fingers.
  g.globalCompositeOperation='screen';
  const sky=day?'#89abcd':mist?'#88cede':evening?'#e77066':'#648dda';
  glaze(621,262,475,sky,day?.146:mist?.195:evening?.123:.10);
  glaze(831,683,272,rig.cool,mist?.205:evening?.137:day?.171:.105);
  glaze(1094,508,141,rig.cool,evening?.157:.147);
  glaze(1036,377,162,evening?'#ff9771':'#ff8980',site===3?.037:.096);
  const key=day?'#ffd391':mist?'#dfedee':evening?'#ff994e':'#f6dda6';
  glaze(lit?1136:1044,144,lit?253:167,key,mist?.109:lit?.24:.18);
  glaze(741,471,393,site===3?'#358bd8':'#5c92ad',site===3?.136:.035);
  glaze(301,663,352,sky,mist?.097:.076);
  g.globalAlpha=1;
  g.globalCompositeOperation='destination-in';
  g.drawImage(glove,0,0,1254,1254);
  return tile
}
function gripEase(t0,from=0,to=1){
 const p=cl((t0-from)/(to-from));return p*p*(3-2*p)
}
function gripBetween(a,b,q){
 return {x:mix(a.x,b.x,q),y:mix(a.y,b.y,q),s:mix(a.s,b.s,q),a:mix(a.a,b.a,q),o:mix(a.o,b.o,q)}
}
function gripPose(f){
 const tilt=boat.bob+4*sin(1.5*t);
 let r=gripPose.last;
 if(!r||r.f!==f){
  r=gripPose.last={f,n:0,holder:1,last:t,yaw:.19,spin:0,force:cl(stress),drag:0,kick:0,draw:0,brake:0};
 }
 const dt=cl(t-r.last,0,.1),instant=cl(f.tension);
 r.last=t;
 r.yaw=apr(r.yaw,f.turn>0?.18:pi-.18,10,dt);
 r.spin+=dt*(4.9+8*cl(f.surge)+2.2*abs(f.v));
 // A loaded wrist yields after the fingers. Draw speed and the line slipping
 // out of the grip affect different joints, even between player inputs.
 r.kick=apr(r.kick,cl(instant-r.force,-.48,.48),23,dt);
 const load=r.force=apr(r.force,instant,12,dt);
 const slip=r.drag=apr(r.drag,cl(f.slip/2.4),f.slip?28:10,dt);
 const shoulder=b=>cl((fx-720)*b/220);
 const strain=held?load:load*(1-slip);
 const cast=f.burst>0&&!held?cl(f.surge):0;
 // The free hand starts returning before the next stroke. Fingers stay
 // clear until the two moving pinch points agree on the curved leader.
 const phase=f.timer*(1+.25*(f.quick||0));
 // Current tension drives the finger pads, but the shoulder has mass.
 // Load the elbow slowly and let it unload after the fish gives way.
 const mass=cl(f.strength||0),surge=cl(f.surge);
 const effort=mass*(.29+.49*load+.16*cl(f.energy)+.06*surge);
 const weight=r.weight=apr(r.weight??effort,effort,effort>r.weight?15:7,dt);
 const tug=r.tug=apr(r.tug||0,cl(1.16*r.kick+.52*surge+.26*slip),10,dt);
 // The free span keeps moving after either wrist has stopped. Carry
 // its momentum across a short stroke or a change of hands.
 const sweepBack=sin(pi*gripEase(phase,.158,.505));
 r.loop=apr(r.loop||0,sweepBack*(1-.56*slip),12,dt);
 r.drift=apr(r.drift||0,-r.holder*sweepBack,6.2,dt);
 const before=gripEase(phase,.28,.52);
 const brace=r.brake=apr(r.brake,cl(.88*cast+slip*.84),cast>r.brake?17:9,dt);
 const returnArm=before*(1-.77*brace)*(1-.43*slip);
 // Slide the guide hand toward the retreating fish while the main grip
 // continues to pay out. Release this anticipation with the line load.
 const recovery=gripEase(.25-f.burst,0,.25);
 const recover=r.recover=apr(r.recover??recovery,recovery,25,dt);
 const readyArm=returnArm+(before-returnArm)*recover;
 // As the run ends the upper arm leads the wrist back toward the rail.
 const prepare=before*recover*cl(brace+slip);
 const followFish=cl(fx-720,-146,146)*readyArm*.34;
 const elbow=sin(pi*gripEase(phase,.172,.442));
 const recoil=sin(pi*gripEase(phase,.289,.55));
 const pulse=load*r.kick*22;
 const recoilLoad=tug*(.35+.65*weight);
 function post(b){
  const run=shoulder(b);
  return {x:720+b*(365-56*slip-36*load+74*run+15*r.draw-20*r.kick
      -114*returnArm-58*brace+9*elbow-pulse-64*prepare-47*weight-69*recoilLoad)+tilt,
    y:332+tilt+48*load+42*slip+boat.roll*b*88+16*b+34*r.kick
      -82*returnArm-17*recoil+58*brace+pulse-32*prepare+35*weight+55*recoilLoad,
    s:.501-.022*slip+.007*b-.022*brace,a:b*(.058+.124*load+.065*slip+.084*r.kick-.08*returnArm-.16*brace)+.043,
    o:.015+.19*slip+.135*brace+.024*(1-strain)}
 }
 function rest(b){
  return {x:720+b*(379+12*cos(t*1.59+b)-31*slip+54*shoulder(b)
      -174*readyArm-24*brace-12*elbow-22*weight)+tilt+followFish,
    y:467+tilt+10*sin(t*2.1+b)-12*slip+11*b-112*readyArm+26*elbow+22*brace-14*weight+19*recoilLoad,
    s:.442-.014*slip-.01*b+.021*readyArm,a:b*(-.166+.091*slip+.074*readyArm-.088*elbow)+.048,
    o:.89+.057*sin(t*2.8+b)+.035*brace+.025*b+.084*elbow-.14*readyArm}
 }
 if(!r[1]){
  r[1]=post(1);r[-1]=rest(-1);
  r[-1].x+=139;r[-1].y-=87;
  r[1].x-=103;r[1].y-=45
 }
 if(f.pulls!==r.n){
  r.n=f.pulls;r.prev=r.holder;r.start={[-1]:r[-1],[1]:r[1]};
  r.changed=r.prev!==f.last;r.draw=0;
  if(r.changed){
   const last=r.lift||r.shown||r.start;
   r.pass={[-1]:last[-1],[1]:last[1]};
   r.lift=null;
  }
 }
 if(!f.pulls){
  const q=gripEase(f.time,0,.33);
  r[1]=post(1);r[-1]=rest(-1);
  r[1].y+=60*(1-q)-26*sin(pi*q);r[1].x-=78*(1-q);
  r[-1].y-=54*(1-q);
  r.coupling=0;return r
 }
 const b=f.last,p=f.timer*(1+.25*(f.quick||0));
 if(typeof pullOrigin!=='undefined'&&pullOrigin?.f===f)r.draw=max(r.draw,cl(pullOrigin.swept/.37));
 const incoming=post(b),outgoing=rest(-b);
 if(f.liftBack?.extension){
  const q=f.liftBack.extension/.238;
  incoming.y-=72*q;incoming.x+=31*b*q;incoming.a+=.085*b*q;
  outgoing.y-=39*q;outgoing.x+=28*b*q
 }
 if(f.drawMeters&&f.last===f.drawHand){
  const take=cl(f.drawMeters/.48)*cl(1-(f.time-f.drawTime)/.48);
  incoming.y+=94*take;incoming.x+=37*b*take;
  incoming.a-=b*.075*take;incoming.s*=1+.043*take
 }
 if(!r.changed){
  const q=gripEase(p,0,.17),beat=sin(pi*gripEase(p,0,.3));
  r[b]=gripBetween(r.start[b],incoming,q);
  r[-b]=gripBetween(r.start[-b],outgoing,q);
  r[b].y-=36*beat;r[b].x+=32*b*beat;r[b].a+=b*.1*beat;
  r.coupling=0;r.holder=b;return r
 }
 // The outgoing hand braces while the new hand reaches under the line.
 // The receiving fingers travel along an arc, then close before the pull.
 const reach=gripEase(p,0,.147),sweep=gripEase(p,.151+.034*weight,.446+.043*weight);
 const release=gripEase(p,.166,.477),follow=sin(pi*gripEase(p,.15,.51));
 const takeWeight=gripEase(p,.15,.245)*(1-gripEase(p,.245,.378));
 const pullUp=gripEase(p,.181+.06*weight,.345+.035*weight)*(1-gripEase(p,.369,.587));
 const oldStart=r.start[-b],early=gripBetween(oldStart,{
  x:720-b*97,y:262+tilt+19*load-11*b,
  s:.487,a:b*.075+.035,o:.015},gripEase(p,0,.148));
 const old=gripBetween(early,outgoing,release);
 old.o=mix(oldStart.o,outgoing.o,gripEase(p,.187+.024*weight,.368));
 // Turn the empty palm out before feeding the slack down past the
 // opposite wrist. Its elbow leads, its relaxed fingers follow.
 const outArc=sin(pi*gripEase(p,.148,.365));
 old.x=mix(early.x,outgoing.x,gripEase(p,.155,.479))-b*outArc*(22+7*weight);
 old.y+=outArc*(10+17*weight);
 old.a-=b*.086*sin(pi*gripEase(p,.19,.474));
 r[-b]=old;
 // Keep the pickup on a stable arc after the new thumb closes. The
 // live projection in gripLift owns the short two-finger contact.
 const handoff=r.pass.pickup??fx;
 const contact={x:handoff-46*b,y:385+tilt+10*load-7*b,
   a:-b*.137+.045,s:.485,o:.012};
 const grab=gripBetween(r.start[b],contact,reach);
 grab.o=mix(r.start[b].o,.01,gripEase(p,.027-.013*weight,.14-.01*weight));
 grab.y-=18*sin(pi*reach);
 const pull=gripBetween(grab,incoming,sweep);
 // The thumb has already closed. Give under the weight, then draw
 // towards the near shoulder. A lively light catch clears the rail
 // sooner; a heavy one needs a shorter stroke and more wrist flexion.
 pull.y+=(43*weight-3)*takeWeight-(36+14*r.draw)*follow-(63-35*weight)*pullUp;
 pull.x+=b*((28-17*weight+16*r.draw)*sin(sweep*pi)-weight*15*takeWeight);
 pull.s+=.018*follow+.016*weight*pullUp;
 pull.a+=b*((.11+.04*r.draw)*sin(pi*gripEase(p,.196,.47))-.09*weight*takeWeight);
 r[b]=pull;
 r.holder=p>=.148?b:-b;
 r.coupling=gripEase(p,.06,.143)*(1-gripEase(p,.19,.402));
 return r
}
function gripFrameArm(p,b){
 // Solve the two cropped edges of the painted forearm against the viewport.
 // In unmirrored coordinates, the outside cuff reaches both X=0 and Y=810.
 const x=b<0?p.x:1440-p.x,ang=-p.a*b;
 const sa=sin(ang),ca=cos(ang);
 const edge=1108*ca+(sa>0?670:1046)*sa;
 const base=1046*ca-(sa>0?1108:500)*sa;
 p.s=max(p.s,(x+4)/edge,(815-p.y)/base);
 return p
}
function gripMonofilament(a,b,sag,drift,meter,feed=null,q=0,branchOnly=false){
 const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);
 if(len<.1)return;
 const taut=cl(stress),r=play==='fight'?gripPose.last:null;
 const p=gripBraidState(a,b,r,meter),wet=play!=='ready';
 const nx=-dy/len,ny=dx/len;
 const free=(1-taut)*(1-taut),load=cl((taut-.3)*1.86);
 // The first mode bows under gravity. Only motion normal to the span
 // excites the second. Both modes are identically zero at the ends.
 const span=min(1,len/240),lift=ny*min(len*.072,37);
 const sagging=r?free*(lift+ny*cl(duel.loose)*16):wet?ny*sag*(.55+.35*free):ny*2;
 const current=nx*drift*(r?.36:.72)*(1-.83*taut);
 // A run removes the belly before it pulls the hand down. The damped
 // transverse ripple stays visible for a moment when the fish turns.
 const tight=r?cl(.76*r.brake+.58*r.drag):0;
 const flex=span*(1-.84*gripEase(taut,.42,.84))*(1-.68*tight);
 const bow=flex*(sagging+current+p.y*(1-.69*taut));
 const ring=flex*(p.tail*(1-.63*taut)+(r?sin(r.spin*2.9)*r.kick*15:0));
 // Both tips sit on the original quadratic while exchanging the load.
 // Convert it exactly to a cubic, then ease the free span back in.
 const lock=r?gripEase(r.coupling,.13,.76):0;
 const x0=lock*drift*(1-.78*taut)*2/3,y0=lock*sag*2/3;
 const s1=(1-lock)*(bow*4/3+ring),s2=(1-lock)*(bow*4/3-ring);
 const x1=a.x+dx/3+x0+nx*s1,y1=a.y+dy/3+y0+ny*s1;
 const x2=b.x-dx/3+x0+nx*s2,y2=b.y-dy/3+y0+ny*s2;
 if(branchOnly&&r?.f?.tandem)return runPairLine(r.f,r,a,b,x1,y1,x2,y2);
 C.save();
 if(!r&&wet&&boat.coast>.02)gripBowClip();
 C.beginPath();
 if(feed){
  const u=.86*(1-q*q),v=min(.94,1.24*u);
  C.moveTo(feed.x,feed.y);C.lineTo(mix(a.x,feed.x,u),mix(a.y,feed.y,u));
  C.quadraticCurveTo(a.x,a.y,mix(a.x,x1,v),mix(a.y,y1,v))
 }else C.moveTo(a.x,a.y);
 C.bezierCurveTo(x1,y1,x2,y2,b.x,b.y);
 const night=site===3;
 C.strokeStyle=night?'#041b2d88':'#0c2b349e';C.lineWidth=3.04+.49*load;C.stroke();
 C.strokeStyle=taut>.87?'#ffcd84':night?'#c3deeb':site===1?'#fff2c9':site===2?'#ffe6c4':'#ffe9ba';
 C.lineWidth=1.47+.31*load;C.stroke();
 if(lineTrip&&r)lineTrip.highlight(r.f,taut)
 if(r&&len>78&&r.coupling<.89&&(r.f.timer<.44||tight>.035)){
  // A wet strand catches one continuous moving reflection between the
  // two colour bindings. Use the same cubic so it never floats off-line.
  const phase=cl(r.f.timer*2.28),gleam=.15+.7*(1-phase)+.087*sin(t*4.4);
  const v=1-gleam;
  const tx=v*v*(x1-a.x)+2*v*gleam*(x2-x1)+gleam*gleam*(b.x-x2);
  const ty=v*v*(y1-a.y)+2*v*gleam*(y2-y1)+gleam*gleam*(b.y-y2);
  const x=v*v*v*a.x+3*v*gleam*(v*x1+gleam*x2)+gleam*gleam*gleam*b.x;
  const y=v*v*v*a.y+3*v*gleam*(v*y1+gleam*y2)+gleam*gleam*gleam*b.y;
  const half=min(44,.18*len)/max(1,Math.hypot(tx,ty));
  C.globalAlpha=(1-r.coupling)*cl(sin(pi*phase)*.93+.72*tight);
  C.strokeStyle=grad(x-tx*half,y-ty*half,x+tx*half,y+ty*half,
    '#f2fff500',night?'#c5edff':'#ffffef','#f2fff500');
  C.lineWidth=2.48+.41*tight;C.stroke();
  C.globalAlpha=1
 }
 if(meter!=null&&len>56&&(!feed||q>=.96)){
  // Dyed sections move with the paid length. Preserve their projected
  // width and tangent as the leader bends, including on the return.
  const at=meter/1.16;
  for(let i=0;i<2;i++){
   const v=(at-Math.floor(at)+i)*.5,u=1-v;
   const alpha=cl((min(v,u)*len-9)/21);
   if(alpha<=0)continue;
   const xx=u*u*u*a.x+3*v*u*(u*x1+v*x2)+v*v*v*b.x;
   const yy=u*u*u*a.y+3*v*u*(u*y1+v*y2)+v*v*v*b.y;
   const tx=u*u*(x1-a.x)+2*u*v*(x2-x1)+v*v*(b.x-x2);
   const ty=u*u*(y1-a.y)+2*u*v*(y2-y1)+v*v*(b.y-y2);
   const scale=3.4/max(.01,Math.hypot(tx,ty)),vx=scale*tx,vy=scale*ty;
   C.globalAlpha=alpha*.95;
   line(xx-vx,yy-vy,xx+vx,yy+vy,night?'#627e9a':'#a95535',1.94);
   line(xx+vx,yy+vy,xx+1.85*vx,yy+1.85*vy,night?'#d2eeff':'#ffdb82',1.9)
  }
 }
 if(wet){
  const exposed=r?r.flank?.exposed||0:0;
  const kick=cl(abs(p.speed)*.27+abs(p.y)*.036);
  const flow=cl((p.flow||0)*.004,-1,1);
  const air=1-exposed;
  // A lifted thread gets one tapered wet edge. The shoreline foam and
  // underwater segment remain owned by gripWater and gripFish.
  const span=cl((len-32)/100)*air*(.23+.59*kick+.18*taut);
  const lx=x2-b.x,ly=y2-b.y,k=(10+19*kick)/max(1,Math.hypot(lx,ly));
  C.globalAlpha=.67*span;
  line(b.x+lx*k*.08,b.y+ly*k*.08,b.x+lx*k,b.y+ly*k,night?'#def6ff':'#ffffed',1.77);
  if(air>.04){
   // A short depression in the surface. An asymmetric lip forms only
   // on the trailing side as the point of contact sweeps across it.
   const dx=-flow*(6+11*kick),wide=5+3*kick;
   C.globalAlpha=air*(.36+.29*kick);
   C.beginPath();C.moveTo(b.x-wide,b.y+.4);
   C.quadraticCurveTo(b.x+dx*.16,b.y+3.8,b.x+wide,b.y-.5);
   C.quadraticCurveTo(b.x+dx*.19,b.y+7.4,b.x-wide,b.y+.4);
   C.fillStyle=night?'#06172e':'#092e36';C.fill();
   const first=!r&&!gripPose.last?.flank;
   if(first||abs(dx)>1){
    const sweep=first?12+dx*.4:dx;
    C.globalAlpha=air*(first?.67:.47)*(.4+.6*kick);
    C.beginPath();C.moveTo(b.x-sweep*.42,b.y+.2);
    C.quadraticCurveTo(b.x+sweep*.65,b.y+5,b.x+sweep*1.63,b.y-1.1);
    C.quadraticCurveTo(b.x+sweep*.5,b.y+8,b.x-sweep*.42,b.y+.2);
    C.fillStyle=night?'#c8e0f3':'#fff3c3';C.fill()
   }
  }
 }
 C.restore()
}
function gripBraidState(a,b,r,meter){
 // A closed-form damped response in simulation time. No render update
 // reaches the fish, input, score, or the fixed-step line solver.
 const owner=r?r.f:rope,side=r?r.holder:-1;
 let p=gripBraidState.last;
 if(!p||p.owner!==owner||t<p.t||t-p.t>.15){
  return gripBraidState.last={owner,side,t,x:a.x,y0:a.y,bx:b.x,by:b.y,meter,y:0,v:0,tail:0,speed:0,flow:0}
 }
 const dt=t-p.t;
 if(dt<=0)return p;
 const x=b.x-a.x,y=b.y-a.y,len=max(1,Math.hypot(x,y));
 const inv=1/max(.009,dt);
 const normal=(-(b.x-p.bx)*y+(b.y-p.by)*x)*inv/len;
 const wrist=p.side===side?(-(a.x-p.x)*y+(a.y-p.y0)*x)*inv/len:0;
 const lock=r?r.coupling:0;
 const n=cl((.34*wrist+.66*normal)*.014,-15,15)*(1-lock);
 const pressure=cl(stress),w=12+18*sqrt(pressure),d=w*dt;
 const decay=exp(-.73*d),c=cos(d),s=sin(d);
 const at=p.y+n,rate=p.v/w+.73*at;
 p.y=cl((at*c+rate*s)*decay-n,-20,20);
 p.v=cl(((rate-.73*at)*c-(at+.73*rate)*s)*w*decay,-290,290);
 p.tail=apr(p.tail,cl((wrist-normal)*.013,-23,23)*(1-lock),14+7*pressure,dt);
 p.flow=apr(p.flow,(b.x-p.bx)*inv,16,dt);
 p.speed=apr(p.speed,cl((meter-p.meter)*inv,-5,5),22,dt);
 p.t=t;p.x=a.x;p.y0=a.y;p.bx=b.x;p.by=b.y;p.meter=meter;p.side=side;
 return p
}
function gripBowClip(){
 // Occlusion only. Project the same prow rim as drawBoat while the
 // boat coasts out of the frame. The launch coordinates never move.
 const v=cl(boat.coast),r=boat.roll,p=boat.pitch;
 C.beginPath();C.rect(-10,-10,1460,830);C.save();
 C.translate(720+r*166,525+boat.bob*.79-p*290-v*5+345*(1-v)*(1-v));
 C.rotate(r*.88);C.scale(1+p*.14,1+p*.90);
 C.moveTo(-8,-12);C.lineTo(8,-12);
 C.quadraticCurveTo(13,-12,15,-10);C.quadraticCurveTo(239,117,389,245);
 C.lineTo(-389,245);C.quadraticCurveTo(-239,117,-15,-10);C.quadraticCurveTo(-13,-12,-8,-12);C.closePath();C.restore();
 C.clip('evenodd')
}
function landing(rel,u){
 if(duel?.tandem)return pairBasket(rel,u)
 const ease=(a,b)=>gripEase(u,a,b);
 const frame=landingFrame(u);
 if(frame.stroke&&lineTrip)lineTrip.print.adjustLift(frame);
 if(lineTrip&&play==='won')globalThis.chaoshengFish?.arrange(selected,frame,age);
 const {rig,large,shine,foam,leave,base,surface,netX,fit,span,h,fishX,fishY,tilt}=frame;
 const fishW=span*(1-.29*leave),width=fishW*fit;
 const stroke=frame.stroke;
 if(stroke)landingRecoil(frame)
 const half=width*.39,phase=(stroke?(t-age)*3.8+stroke.phase:t*3.8)+(duel.stillSpin||0)+u*u*8;
 const yaw=.12*sin(t*1.75)+(stroke?.18*stroke.bend-.09*stroke.tail:0);
 const roll=stroke?mix(.145*sin((phase-stroke.phase)*.68),.105*cos(t*1.54),stroke.elapsed)+.26*stroke.spring-.12*stroke.bend:.12*cos(t*1.54);
 const shrink=1-.29*leave;
 const settle=rel?1:gripEase(age,0,.49);
 const bob=sin(t*2.32+fishX*.019);
 const pad=cl(h/145,.61,1.24);
 const beat=sin(phase+.11),press=cos(phase+.11);
 const onSea=1-ease(.25,.63);
 const reach=large?1:gripEase(u,.295,.545);
 const level=large?surface+settle*onSea*(.094*h+2.2*bob):surface+2.3*bob;
 const visible=1-ease(.58,1.02);
 const exit=1-ease(.45,.89);
 const water=flankPaint[site][0];
 const amp=large?pad*(.66+.34*settle):.72;
 const cap=x=>{
  const u=(x-fishX)/max(75,half),gill=cl(1-abs(u-.68)*2.15),fork=cl(1-abs(u+.81)*2.9);
  return level+amp*(6.6*sin(.031*x-2.24*t)+2.86*sin(.076*x+3.13*t)+
   1.54*cos(.148*x-t*4.6)+2.44*sin(.014*x+1.81*t)
   +(large?1:.41)*onSea*(u*h*tilt*.62-(5+3.9*bob)*gill*gill+9.1*beat*fork))
   -(large&&stroke?fork*stroke.spring*13:0)
 };
 C.save();C.lineCap='round';C.lineJoin='round';
 const contactX=large?fishX:netX;
 shade(contactX,level+13,large?width*.49:270,large?35:24,(large?.42:.59)*exit);
 bambooFrame(frame);
 const originY=-rig.y[selected]*fishW*.001;
 const drawBody=()=>frame.model?globalThis.chaoshengFish.land(C,selected,frame.model,yaw,roll,t):
    stroke&&swimmer?swimmer(selected,0,originY,fishW,phase,yaw,roll,0,-1,0,stroke):
    fishArt(selected,0,originY,fishW,phase,yaw,roll);
 if(stroke&&lineTrip)lineTrip.print.pose={originY,fishW,phase,yaw,roll,stroke,tilt,fishX,fishY,large,fit};
 const pose=()=>{C.translate(fishX,fishY);C.rotate(tilt)};
 const bow=h*shrink*.48;
 const wet=large?1:gripEase(fishY+bow-level,-11,5);
 const face=cl((level-fishY)/max(8,bow),-1,1);
 const rim=half*sqrt(max(0,1-.9*face*face));
 let blit;
 if(visible>.001&&wet>.005){
  // Surface samples share the same wave phases with the caustic strokes.
  // Reuse a single live mesh. No offscreen fish texture or pixel readback.
  const radius=fishW*.58+12;
  const left=fishX-radius,right=fishX+radius;
  const upper=new Path2D();upper.moveTo(left,0);
  for(let x=left;x<right;x+=6)upper.lineTo(x,cap(x));
  upper.lineTo(right,cap(right));upper.lineTo(right,0);upper.closePath();
  const below=new Path2D(upper);below.rect(left,0,right-left,H);
  const separation=cl((fishY-level)/max(40,h),0,1);
  const depth=mix(1,[.687,.704,.625,.677][site]*(1-.64*leave),wet);
  const squeeze=wet*(.118+.035*separation+.022*beat);
  const shear=(.054*sin(2.7*t)+port().flow*.035)*wet;
  const submerged=()=>C.transform(1,0,shear,1-squeeze,-level*shear,level*squeeze);
  C.save();C.clip(below,'evenodd');submerged();pose();
  C.globalAlpha=visible*depth;
  blit=drawBody();
  C.restore();
  if(fishY-bow-abs(tilt)*half<level+24){
   C.save();C.clip(upper);pose();C.globalAlpha=visible;blit();C.restore()
  }
  if(exit>.01){
   // The first few centimetres retain colour; the deeper flank takes on
   // the surrounding water. A moving facet breaks up its near reflection.
   const edge=cl(.145*h,9,29);
   C.save();C.clip(below,'evenodd');
   C.beginPath();C.moveTo(left,level-35);C.lineTo(right,level-35);
   C.lineTo(right,level+edge);
   for(let j=12;j>=0;j--){
    const x=mix(left,right,j/12);
    C.lineTo(x,cap(x)+edge*(.9+.38*sin(.038*x+2.7*t)+.26*cos(.016*x-3.12*t)))
   }
   C.closePath();C.clip();submerged();pose();
   C.globalAlpha=wet*exit*visible*.214;blit();C.restore();
   const flick=1-gripEase(separation,.25,.78);
   if(flick>.02){
    C.save();C.beginPath();
    const skew=.56+.035*bob;
    for(let j=0;j<6;j++){
     const phase=t*2.27+j*4.36,drift=sin(phase);
     const x=fishX+half*(.24*drift-.046*j);
     const w=half*(.86-.062*j+.19*cos(phase));
     const y=level+4+j*(5+.92*j)+3*drift;
     C.moveTo(x-w,y+4*drift);
     C.bezierCurveTo(x-.26*w,y-8*drift-4,x+.33*w,y+5*drift,x+w,y-3);
     C.bezierCurveTo(x+.48*w,y+8*drift+1,x-.5*w,y+11-2*drift,x-w,y+4*drift)
    }
    C.clip();C.globalAlpha=exit*flick*(large?.185:.124);
    C.transform(1,0,.065*beat,-skew,-level*.065*beat,level*(1+skew)+3);
    pose();blit();C.restore()
   }
  }
 }else if(visible>.001){
  C.save();pose();C.globalAlpha=visible;
  blit=drawBody();C.restore()
 }
 bambooFrame(frame,true);
 if(large&&stroke&&stroke.splash>0&&stroke.splash<1){
  // The tail slap leaves a pair of separated, tapered wave fronts. They
  // spread from the outside of the fork instead of tracking the fish.
  C.save();
  const s=stroke.splash,tailX=(site===2?655:720)-half*.92;
  C.translate(tailX,level+4);
  for(let j=0;j<2;j++){
   const p=cl(s-.14*j);
   const w=14+sqrt(p)*(156-j*34),depth=w*.17;
   C.globalAlpha=stroke.gain*gripEase(p,0,.10)*(1-gripEase(p,.18,.84))*(.88-.35*j);
   C.beginPath();C.moveTo(-w,0);
   C.bezierCurveTo(-w*.92,depth,-w*.1,depth*1.32,w*.57,depth*.67);
   C.bezierCurveTo(-w*.32,depth*1.46+5,-w*1.02,depth+4,-w,0);
   C.moveTo(-.91*w,-.4*depth);C.quadraticCurveTo(-.78*w,-depth*1.1,.12*w,-depth);
   C.quadraticCurveTo(-.84*w,-depth*1.2-4,-.91*w,-.4*depth);
   C.fillStyle=j?foam:shine;C.fill()
  }
  C.restore()
 }
 if(exit>.01){
  const pressIn=large||!frame.pocket?1:gripEase(frame.netY+frame.pocket.depth-level,-9,47);
  const r=large?rim:mix(64+147*pressIn,rim,reach);
  const mid=large?fishX:mix(netX,fishX,reach);
  const l=mid-r,b=mid+r,edge=cap(l),toe=cap(b);
  const energy=large?.48+.24*abs(press):.27;
  const a=exit*(large?1-gripEase((fishY-level)/max(35,h),.27,.87):max(pressIn,reach));
  if(a>.006){
   C.save();
   // The belly and hoop displace water along different widths.
   C.beginPath();C.moveTo(l-42,edge+3);
   C.bezierCurveTo(l,edge-5,mid-r*.43,level+2,mid,cap(mid)+3);
   C.bezierCurveTo(mid+r*.53,cap(mid)-5,b, toe-3,b+22,toe+2);
   C.quadraticCurveTo(mid,level+27+5*beat,l-42,edge+3);
   C.globalAlpha=a*(large?.24:.32);C.fillStyle=water;C.fill();
   // A shallow meniscus catches the light on the wet flank. Taper it
   // on either side of the gill instead of airbrushing over the scales.
   if(wet>.012){
    const touch=1-gripEase((fishY-level)/max(42,h),.15,.54);
    const power=a*touch*wet;
    for(let side=-1;side<=1;side+=2){
     const x=fishX+side*rim*.58,w=rim*(side<0?.24:.165);
     const crest=new Path2D();crest.moveTo(x-w,cap(x-w));
     for(let j=1;j<=10;j++){
      const b=x-w+.2*w*j;
      crest.lineTo(b,cap(b)-(side<0?1.3:2.7)*sin(.1*pi*j))
     }
     C.globalAlpha=power*.66;C.strokeStyle=shine;C.lineWidth=1.42;C.stroke(crest);
     for(let j=9;j>=0;j--){
      const b=x-w+.2*w*j;
      crest.lineTo(b,cap(b)+5*sin(.1*pi*j))
     }
     C.globalAlpha=power*(side<0?.39:.51);C.fillStyle=foam;C.fill(crest)
    }
   }
   C.beginPath();C.moveTo(l-79,edge+12+beat*8);
   C.quadraticCurveTo(l-17,edge+12,l+r*.27,edge-2);
   C.quadraticCurveTo(l-7,edge+16,l-79,edge+12+beat*8);
   C.moveTo(b+34,toe-2);C.quadraticCurveTo(b-24,toe+15,mid+r*.15,level+24);
   C.quadraticCurveTo(b-40,toe+9,b+34,toe-2);
   C.globalAlpha=a*.365;C.fillStyle=foam;C.fill();
   for(let j=0;j<11;j++){
    const z=j*2.32+t*1.71,x=mid+((j-5)*.193+.028*sin(z))*r;
    const w=(.042+.043*(.51+.49*sin(z+1.42)))*r;
    const y=cap(x),p=cap(x-w),q=cap(x+w),k=2*y-.5*(p+q);
    C.beginPath();C.moveTo(x-w,p);C.quadraticCurveTo(x,k-.89-1.46*energy,x+w,q);
    C.quadraticCurveTo(x,k+2.8*energy+1,x-w,p);
    C.globalAlpha=a*(.43+.34*cos(z+.15));C.fillStyle=j%3===1?foam:shine;C.fill()
   }
   C.restore()
  }
 }
  if(rel && u>.43){
    // Anchor the wake to the same impact point as the sea shader.
    const p=cl((u-.43)/.65),a=1-p;
    C.save();C.translate(834,surface+3);
    for(let j=0;j<2;j++){
      const q=cl((p-.148*j)*1.04);
      if(!q)continue;
      const r=21+(214-37*j)*q,h=(7+.158*r)*a**.24;
      C.save();C.translate(21*j+.18*q*r,3*j);C.rotate(.027*j-.035*sin(t*2.4));
      C.globalAlpha=a*min(1,q*12)*(.72-.29*j);
      C.fillStyle=j===1?shine:foam;
      C.beginPath();
      C.moveTo(-r-9,.12*h);
      C.bezierCurveTo(-r*.74,h*.82,-r*.26,h*1.2,r*.35,h*.83);
      C.bezierCurveTo(-r*.23,h*1.24+9*a,-r*.91,h*.88,-r-9,.12*h);
      C.moveTo(r*.14,-h*.9);C.bezierCurveTo(r*.73,-h,r*1.33,h*.13,r*.54,h*.72);
      C.bezierCurveTo(r*1.26,h*.06-6*a,r*.61,-h,r*.14,-h*.9);
      if(!j){
       C.moveTo(-1.08*r,-.18*h);C.quadraticCurveTo(-.48*r,-1.16*h,.08*r,-1.37*h);
       C.quadraticCurveTo(-.45*r,-1.01*h+4*a,-1.08*r,-.18*h)
      }
      C.fill();C.restore()
    }
    // A low curling sheet grows out of the caudal kick, still connected
    // to the water. As the tail dives, leave the two spreading wakes.
    const lift=sin(pi*cl(p*1.75));
    if(lift>.002){
      const tail=fishX-834-half*.83,drift=press*12;
      const crest=lift*(large?33:21);
      C.translate(tail,cap(tail+834)-surface);
      C.beginPath();C.moveTo(-109,6);C.quadraticCurveTo(-39,2,-53+drift,-crest);
      C.bezierCurveTo(-29+drift,-crest*.96,-31,2,5,-.4*crest);
      C.quadraticCurveTo(34,6,83,5);C.quadraticCurveTo(-14,19,-109,6);
      C.globalAlpha=.74*lift;C.fillStyle=grad(0,-crest,0,12,shine,foam,water+'26');C.fill();
      C.beginPath();C.moveTo(-66,1);C.quadraticCurveTo(-46,-4,-53+drift,-crest);
      C.bezierCurveTo(-35+drift,-crest*.87,-34,7,2,-.36*crest);
      C.lineWidth=2.25;C.strokeStyle=shine;C.stroke()
    }
    C.restore();
  }
  if(large){
    sideRail(frame);
  }
  C.restore();
}
function tackle(x,y,flavor,scale=1,swallow=0,submerged=false,taut=0){
  const time=typeof t==='number'?t:0
  const bite=Math.max(0,Math.min(1,swallow))
  const kit=tackle.art||(tackle.art=makeTools())
  const sway=Math.sin(time*(submerged?3.6:1.39))
  const flow=typeof port==='function'?port().flow:0
  const length=46*scale
  // Sample the existing quadratic leader near the sinker so it follows the
  // same curve, including cross-current deflection and the hand's swing.
  let ctrlX=0,ctrlY=-70,startX=0,startY=-155
  if(submerged&&typeof rope==='object'&&rope){
    const bend=Math.max(-181,Math.min(181,338*rope.bend/Math.max(1,rope.depth)))
    startX=-bend;startY=-5-y;ctrlX=-.29*bend+14*flow;ctrlY=123-y
    if(taut)ctrlX+=taut*(startX*ctrlY/startY-ctrlX)
  }else if(!submerged){
    startX=-37*Math.sin(time*1.39);startY=-99-10*Math.cos(time*1.4)
    ctrlX=startX*.5+flow*36;ctrlY=startY*.5+24
  }
  const u=length/Math.max(1,-ctrlY+Math.sqrt(Math.max(0,ctrlY*ctrlY-(startY-2*ctrlY)*length)))
  const offset=u*(2*(1-u)*ctrlX+u*startX)
  const angle=Math.atan2(ctrlX*(1-2*u)+u*startX,-ctrlY*(1-2*u)-u*startY)
  const shine=.33+.28*Math.cos(2.6*time+flow*6)+.26*Math.sin(angle*3)
  C.save()
  C.translate(x,y)
  C.scale(scale,scale)
  C.lineCap='round'
  C.lineJoin='round'
  C.beginPath()
  C.moveTo(offset/scale,-46)
  C.quadraticCurveTo(ctrlX*u/scale,ctrlY*u/scale,0,0)
  C.strokeStyle=submerged?'#ddf6e4a6':'#f5dda7aa'
  C.lineWidth=.86
  C.stroke()
  C.save()
  C.translate(offset/scale,-46)
  C.rotate(angle)
  C.drawImage(kit.lead,-10,-15,20,30)
  glint(-2.1+1.1*sin(angle*2.7+time*1.73),-4.7,shine)
  C.restore()
  if(bite<1){
    C.save()
    C.rotate((submerged?.11:.06)*sway+.05*Math.sin(time*2.32)-.095)
    if(bite>0){
      const edge=-56+76*bite
      C.beginPath()
      C.rect(edge,-30,24-edge,64)
      C.clip()
    }
    baitDress(flavor,flow+.26*sway,0,0,sin(3.8*time)*.47)
    C.restore()
  }
  C.restore()
  function glint(px,py,a){
    if(a<.08)return
    C.save();C.globalAlpha*=a
    C.beginPath();C.moveTo(px-1.7,py+6)
    C.quadraticCurveTo(px-1.44,py+1,px+.64,py-2.89)
    C.quadraticCurveTo(px-.39,py+1.24,px-1.7,py+6)
    C.fillStyle='#fff6d9';C.fill();C.restore()
  }
  function makeTools(){
    let g
    const canvas=(w,h,ox,oy)=>{
      const art=document.createElement('canvas')
      art.width=w*4;art.height=h*4
      g=art.getContext('2d')
      g.setTransform(4,0,0,4,ox*4,oy*4)
      g.lineCap='round';g.lineJoin='round'
      return art
    }
    const tint=(ax,ay,bx,by,...stops)=>{
      const color=g.createLinearGradient(ax,ay,bx,by)
      stops.forEach((c,i)=>color.addColorStop(i/(stops.length-1),c))
      return color
    }
    function brush(s,fill,border,width=.7){
      const p=new Path2D(s)
      if(fill){g.fillStyle=fill;g.fill(p)}
      if(border){g.strokeStyle=border;g.lineWidth=width;g.stroke(p)}
    }
    function spot(x0,y0,r,color){
      g.beginPath();g.arc(x0,y0,r,0,Math.PI*2)
      g.fillStyle=color;g.fill()
    }
    function wire(s){
      brush(s,null,'#10212bd9',2.65)
      brush(s,null,tint(-16,-1,1,15,'#e8f6ed','#739da6','#394d59','#edd3a1','#537783'),1.65)
    }
    const lead=canvas(20,30,10,15)
    const metal=tint(-6.8,-1,6.4,1,'#203e4f','#608490','#dce9de','#6d93a0','#25394b','#102636','#56818d')
    brush('M0 -11 C-2.9 -11 -6.2 -3 -6 2 C-5.6 12 4.5 12 5.5 3 Q5.7 -3 1 -11Z',metal,'#142735',1)
    brush('M-5 4Q-1 8 5 3Q3 11 0 10Q-4 9 -5 4','#142939a1')
    brush('M-5 3Q-3 8 3 6Q-1 10 -5 3','#a2c2b9ba')
    brush('M-2 -8Q.3 -10 2 -7M-1 9Q1.4 10 3 7.4',null,'#edcc85',.72)
    brush('M-4 -3 Q-2 -8 -1 -8 M-4 -1 l-.1 2 M1 8 l2 -1',null,'#fff7dfe0',.9)
    brush('M-1.6 -11 h3 M-1.5 -12 h3 M-1 10 h2',null,'#dbb16d',1.25)
    spot(0,12,1.7,'#2a4047');spot(-.55,11.5,.56,'#fde6bd')
    // A fan on a separate hinge. The four uropods cup around a longer
    // telson, rather than moving in lockstep with the carapace.
    const fan=canvas(23,25,4,5)
    const rim='#ffe4a3d9',rust='#96482f',clear='#f7f3c9a8'
    function blade(p){
      brush(p,tint(0,0,8,11,'#d9eedac5','#eea368b6','#a1574298','#91bda896'),rim,.52)
    }
    blade('M0 0Q7 -2 15 1Q13 4 1 3Z')
    blade('M0 0Q-1 7 4 13Q6 11 5 6Z')
    blade('M0 0Q10 0 15 8Q10 10 3 5Z')
    blade('M0 0Q8 6 10 15Q4 13 0 2Z')
    brush('M0 0Q7 3 14 12Q6 9 0 0',clear,rim,.42)
    brush('M2 1Q9 .6 13 1.5M2 2L12 7M2 2L7 12M1 3L3 10',null,'#fff0b2ac',.58)
    const food=[]
    for(let kind=0;kind<3;kind++){
      food.push(canvas(80,50,56,24))
      wire('M0 -6 L0 9 C-.4 20 -15 19 -15 9 L-14.6 5')
      brush('M-14.3 3L-16 9L-14.7 7.8L-13.6 9.2Z','#d5dbbe','#162f37',.55)
      brush('M-1 12Q-4 18 -10 15.6M-14.8 12Q-14 14 -12.5 14.7',null,'#fff3c7',.76)
      if(kind===0){
        const shell='M-34 -7L-30 -8L-30 -9L-28 -8.6L-27 -10.4L-25 -9.4Q-19 -14 -9 -11C1 -10 4 -4 7 3L4.8 6.6Q-1 .3 -9 1.4C-14 4.3 -21 6.2 -25 1.6L-27 -2L-31 -1.8L-27 -5Z'
        const lustre=tint(0,-12,1,5,'#deedd9','#ecac68','#d9673bcc','#b1674c91','#f9cc92a7','#b7dcd9a4')
        brush(shell,'#54291f79','#3c393258',1.68)
        brush(shell,lustre,'#e7c588',.76)
        // Amber gill chamber with a translucent lower lip. The hollow
        // between the shell and gut picks up the surrounding water.
        brush('M-24 -6Q-21 -11 -12 -8Q-7 -5 -13 1Q-17 5 -23 1Q-27 -2 -24 -6',
          tint(-21,-9,-16,3,'#e08237','#8a3c2b','#9a4936bd','#ffe1af9e'),'#eed69798',.53)
        brush('M-25 -3Q-23 -7 -19 -6C-15 -4 -17 -1 -12 -.4Q-20 1 -25 -3','#732e2384')
        brush('M-23 -8C-15 -11 -12 -3 -15 1Q-11 -3 -12 -8Q-20 -11 -23 -8','#fee4a770')
        brush('M-24 -4.3Q-20 -9 -16 -7.1Q-20 -6.8 -24 -4.3 M-21 -.1Q-16 -1 -15 -4L-16 .2L-20 1Z','#ffba7997')
        brush('M-23 -.6Q-19 -5 -15 -2M-22 .7Q-19 -3 -15 -.8M-20 2L-16 .7',null,'#eea16baf',.54)
        brush('M-30 -7Q-19 -14 -10 -9Q1 -7 6 3',null,'#793322cc',.81)
        brush('M-29 -8Q-20 -13 -12 -10 M-9 -10Q-3 -9 .5 -5',null,'#fff8d6',1.02)
        // The six overlapping pleura close up underneath the arch.
        for(let i=0;i<6;i++){
          const u=i/5,x0=-12+16.5*u,yy=-11+9.6*u*u,h=13.3-6.9*u
          g.save();g.translate(x0,yy);g.rotate(.04+.77*u)
          brush('M0 0C2 2.1 2 '+(.61*h)+' 0 '+h+'Q4 '+(h-1)+' 3.4 .93Q3 .15 0 0',
            tint(0,0,1,h,'#ffe5afdb','#de895750','#c4573a3d','#ecf0c78d'),null)
          brush('M0 .4Q2.4 '+(.43*h)+' 0 '+h,null,'#763f2e94',.9)
          brush('M.55 .28Q2.7 '+(.45*h)+' .7 '+(h-1.18),null,'#fee8adce',.64)
          g.restore()
        }
        brush('M-25 -8Q-20 -14 -11 -9Q-19 -10 -25 -8M-9 -8Q1 -7 3 0Q-.4 -5 -9 -8','#fefee4ae')
        brush('M-29 -5Q-24 -6 -21 -9M-23 -9Q-19 -10 -17 -10M-25 1Q-20 4 -14 2M-11 1L-6 0',null,'#fff8d7c4',.67)
        brush('M-27 -2L-32 -1M-25 -.4L-28 2L-34 3.5M-23 .6L-27 5L-31 6',null,'#ffc77c',.66)
        spot(-25.5,-5.4,2.48,'#ebc06b');spot(-25.5,-5.4,2.06,'#552827')
        spot(-25.9,-5.3,1.64,'#101e24');spot(-26.43,-6.03,.69,'#fff8de')
      }else if(kind===1){
        // A slice across the myomeres. Skin turns away on one plane,
        // then the dark lateral strip and creamy belly fat catch light.
        const fillet='M-31 3Q-30 -1 -28 -4L-20 -11Q-9 -11 2 -6L4 3Q-5 8 -14 11L-20 12Q-27 9 -31 3Z'
        brush(fillet,tint(-16,-7,-14,11,'#ffbe91','#c34135','#842830','#da5d44','#ffa97a'),'#443237',1.1)
        brush('M-31 3Q-22 5 -14 7L4 3Q-4 8 -19 12Q-26 9 -31 3','#ffb881','#ffdfbd',.53)
        brush('M-29 -1Q-20 3 -16 3L2 -.4Q-6 3 -17 5Z','#6c242c9a')
        brush('M-30 4L-20 10L-16 8L-4 6Q-15 15 -22 11Q-29 7 -30 4','#f49a76')
        brush('M-19 9Q-10 8 -6 6M-23 7L-26 5',null,'#ffecbb',.63)
        for(let i=0;i<6;i++){
          const x=-28+i*4.8,y=i<3?5+i*2:10-(i-2)*1.9
          brush('M'+x+' -4 q3.8 4 1.5 6.3 Q'+(x+.7)+' 5 '+(x+2.8)+' '+y,null,'#ffca9bac',.79)
        }
        brush('M-29 -3L-20 -11Q-5 -10 1 -6L-3 -2Q-15 -1 -29 -3Z',
          tint(-16,-11,-16,-1,'#152f46','#346583','#91c4c3','#dce3d2','#fff1bd'),'#bdcec9',.68)
        brush('M-25 -6L-21 -9L-17 -8L-19 -6L-16 -4L-21 -6L-19 -8Z M-14 -9L-10 -8L-12 -6L-9 -4L-14 -5L-12 -8Z M-7 -8L-3 -7L-5 -5L-3 -4L-8 -5Z','#1d3f55a6')
        brush('M-28 -2.8Q-19 -.9 -11 -1.5M-28 4Q-23 8 -19 7.8M-14 9L-8 7',null,'#fff0cf',.94)
      }else{
        const flank='M-39 -1Q-35 -10 -22 -9.8Q-12 -9 2 -5L6 -1L3 3Q-8 7 -21 8C-29 8 -36 5 -39 -1Z'
        brush(flank,tint(0,-10,1,8,'#062738','#246991','#1fa2b7','#89e1d5','#ece3bb','#e78b3c','#ffebba'),'#132c39',1.04)
        brush('M-38 0Q-31 -8 -21 -9L2 -4L-23 -3Z','#0631529c')
        brush('M-31 4L-11 -2L4 1L-20 7Z','#fffddd99')
        for(let i=0;i<6;i++){
          const x=-24+i*4.11
          brush('M'+x+' -6l2 3 -3 6Q'+(x+4)+' 1 '+x+' -6',i%2?'#f6ffead6':'#16668ac2')
        }
        brush('M-23 -4L-12 -6L1 -3L-8 -2L-17 -1Z','#5dcee29e')
        brush('M-29 4Q-17 6 -2 1M-30 -6Q-22 -10 -12 -6',null,'#fffbd4d1',.89)
        spot(-32,-1.7,3.61,'#182334');spot(-32,-1.7,2.9,'#f2be63');spot(-32,-1.7,2.12,'#081e30');spot(-32.67,-2.64,.9,'#f9fffc')
        brush('M-26 -5Q-22 -1 -26 4',null,'#9f3829',1.4)
        brush('M-36 3Q-32 6 -28 5',null,'#e94c29',1.54)
      }
      brush('M0 -6L0 2M-14.1 13Q-15.5 11 -14.6 6',null,'#142a37df',1.99)
      brush('M-.38 -5L-.38 1M-14.76 12.4L-15 9.2',null,'#deebdb',.67)
      brush('M-1 -2L1 -2.5M-1 -1L1 -1.5',null,'#d2b068',.61)
      spot(0,-6,2.48,'#112734');spot(0,-6,1.72,'#c8cfbf');spot(0,-6,.96,'#203b47')
      brush('M-1.36 -6.3Q-.91 -7.92 .37 -7.43',null,'#fff5c5',.72)
    }
    return {lead,food,fan}
  }
}
function baitDress(kind,water,flick,draw,flash){
  const art=tackle.art
  C.save();C.translate(0,6)
  if(kind===0){
    C.save();C.translate(5.1,3.1)
    const kick=1.21*flick+.12*draw+.24*sin(4.2*t-.52)
    C.rotate(kick-.15*water);C.scale(.96-.16*kick,.88+.18*flick)
    C.drawImage(art.fan,-4,-5,23,25);C.restore()
    // The free ends trail each joint by a little more than the bases.
    const drag=water*3.9+2.6*sin(t*3.6)
    C.beginPath()
    C.moveTo(-26,-4);C.bezierCurveTo(-33,-10,-43,-22+drag,-61+7*draw,-14+drag+4.6*sin(t*3.6-.83))
    C.moveTo(-26,-3);C.bezierCurveTo(-34,-3,-44,8+drag,-55+5*draw,3+drag+4.5*sin(t*3.6-1.29))
    C.strokeStyle='#ffdfa6d5';C.lineWidth=.69;C.stroke()
    C.beginPath()
    for(let i=0;i<7;i++){
      const x=-22+3.28*i,y=i<3?1:-.64
      const sweep=sin(7.1*t-i*.86)*1.53+water*1.7-flick*2.3
      const reach=7.2-1.91*Math.abs(i-2)*.53
      C.moveTo(x,y);C.lineTo(x-2+sweep*.35,y+reach*.61)
      C.quadraticCurveTo(x-4+sweep,y+reach*.71,x-5.3+sweep,y+reach+1)
    }
    C.strokeStyle='#f8cb8dd6';C.lineWidth=.71;C.stroke()
  }
  C.drawImage(art.food[kind],-56,-24,80,50)
  if(kind===0){
    C.globalAlpha*=.28+.31*(.5+.5*cos(t*3.6))+.21*draw
    C.beginPath();C.moveTo(-22,-8)
    C.bezierCurveTo(-18,-10,-10,-9,-5,-6)
    C.quadraticCurveTo(-17,-8.31,-22,-8)
    C.fillStyle='#fff2b7';C.fill()
  }else if(kind===1){
    const s=water*1.35+1.32*sin(3*t-.6)-2.7*draw
    C.beginPath();C.moveTo(-20,9)
    C.quadraticCurveTo(-17+s,12,-13+s*2,12.8-.41*s)
    C.quadraticCurveTo(-13+s,10,-17,9)
    C.fillStyle='#f9b894ca';C.fill()
  }else if(kind===2){
    const b=2.2*flash+.55*water
    const q=cl(.44+flash*.94+draw*.21)
    C.globalAlpha*=q
    C.beginPath();C.moveTo(-30,1-b);C.quadraticCurveTo(-21,-2-b,-3,-1)
    C.quadraticCurveTo(-16,2-b,-30,1-b);C.fillStyle='#fff4cd';C.fill()
  }
  C.restore()
}

// Keep the two pinches above the fish while passing the line. Work in
// the painted copy of each arm. Never feed offsets back into gripPose,
// the spring solve, the hook projection or the next stroke.
function gripLift(r,h,a,b,lip,bend,sink,phase){
 const sign=-r.prev,braced=h===r.prev?a:b,catching=h===r.prev?b:a;
 const brace=gripEase(phase,0,.147)*(1-gripEase(phase,.17,.397));
 const reach=gripEase(phase,.004,.144)*(1-gripEase(phase,.185,.385));
 const transfer=gripEase(phase,.083,.144)*(1-gripEase(phase,.16,.247));
 const fish=r.flank.pose;
 const focus=cl(mix(fish.x,fish.lip.x,.6),512,928);
 const edge=cl(min(lip.y,fish.y-.20*fish.width*flankHeight[fish.id]*.001),400,548);
 const rise=cl((538-edge)*.46,0,64);
 const settle=cl((lip.y-366)/120)*17*r.weight;
 // Lead from the shoulder, not the fingertips. The supporting wrist
 // lifts first and has room to withdraw behind the incoming palm.
 const pass=r.pass,oldStart=pass[-sign],newStart=pass[sign];
 // Balance travel between the two wrists. The lower pinch has to
 // land 32.2% along the leader, not directly below the upper thumb.
 if(pass.target===undefined){
  const middle=(oldStart.x+newStart.x-.322*lip.x)/1.678;
  pass.target=cl(mix(middle,focus,.18),566,874);
  pass.pickup=mix(pass.target,lip.x,.322);
 }
 // Integrate the ease-in, constant-speed middle and ease-out exactly.
 // A smoothstep over this entire distance makes the middle too fast.
 const u0=cl(phase/.144),ramp=.22;
 const edgeTime=min(u0,1-u0);
 const run=edgeTime<ramp?edgeTime*edgeTime/(2*ramp):edgeTime-.5*ramp;
 const q=u0<.5?run/(1-ramp):1-run/(1-ramp);
 braced.x=phase<.148?mix(oldStart.x,pass.target,q):braced.x+brace*(pass.target-720+sign*97);
 braced.y-=brace*(72+rise-settle);
 braced.a+=brace*(-sign*.012-braced.a)*.65;
 if(phase<.147){
  const tilt=boat.bob+4*sin(1.5*t);
  braced.y=mix(oldStart.y,190+tilt+19*r.force-11*sign-rise+settle,q);
  braced.a=mix(oldStart.a,braced.a,gripEase(phase,0,.12));
 }
 gripFrameArm(braced,-sign);
 // Take a smooth direct arc to the predicted pinch. Close the small
 // difference to the moving line during the last two finger beats.
 const arc=sin(pi*gripEase(phase,0,.154));
 catching.y-=reach*(96+rise)+arc*18;
 catching.x+=reach*sign*46;
 if(phase<.144){
  catching.x=mix(newStart.x,pass.pickup,q);
  catching.y=mix(newStart.y,290+10*r.force-7*sign-rise+settle*.68,q)-arc*13;
  catching.a=mix(newStart.a,catching.a,gripEase(phase,0,.122));
 }
 catching.a=mix(catching.a,-sign*.159,reach);
 gripFrameArm(catching,sign);
 if(transfer<=0)return;
 // Meet the actual bowed leader nearer the high hand. Both fingers
 // share its position before the old thumb opens.
 const old=gripDigits(braced,-sign),seat=gripDigits(catching,sign);
 const u=.322,v=1-u;
 const x=mix(old.x,lip.x,u)+2*u*v*bend*(1-.78*cl(stress));
 const y=mix(old.y,lip.y,u)+2*u*v*sink;
 // Lead the moving target. Only the residual error should be blended:
 // driving the whole remaining stroke here would double its velocity.
 let dx=x-seat.x,dy=y-seat.y;
 if(phase<.144){
  dx+=(1-q)*(v*(pass.target-oldStart.x)-(pass.pickup-newStart.x));
  dy+=(1-q)*(v*(braced.y-oldStart.y)-(catching.y-newStart.y));
 }else if(phase<=.16){
  pass.dx=dx;pass.dy=dy;
 }else if(pass.dx!==undefined){
  // Release the stored difference with the old thumb. No second
  // kick from a moving mouth after the leader has changed hands.
  dx=pass.dx;dy=pass.dy;
 }
 dx*=transfer;dy*=transfer;
 catching.x+=dx;catching.y+=dy;
 const scale=catching.s;
 gripFrameArm(catching,sign);
 if(catching.s!==scale){
  const end=gripDigits(catching,sign);
  catching.x+=seat.x+dx-end.x;catching.y+=seat.y+dy-end.y
 }
}
// A player can start another stroke before the previous hand has
// lowered. Retain that partial return only in the display pose.
function gripResume(r,h,a,b,phase){
 let carry=r.lift;
 if(phase>=.397){r.lift=null;return}
 if(!r.changed&&!carry)return;
 if(!carry)carry=r.lift={n:r.n};
 if(carry.n!==r.n){
  carry.n=r.n;
  carry.left=carry[-1];carry.right=carry[1]
 }
 const q=1-gripEase(phase,0,.103);
 for(let side=-1;side<=1;side+=2){
  const p=h===side?a:b,last=side<0?carry.left:carry.right;
  if(last&&q>0){
   const origin=r.start[side];
   p.x+=(last.x-origin.x)*q;p.y+=(last.y-origin.y)*q;
   p.a+=(last.a-origin.a)*q;p.s=mix(p.s,last.s,q);
   gripFrameArm(p,side)
  }
  carry[side]=p
 }
}
function physical(){
 if(!['fight','ready','drop','nibble','bite'].includes(play))return;
 const tilt=boat.bob-boat.roll*38+sin(t*1.5)*5;
 if(play==='fight'){
  const f=duel,r=gripPose(f),h=r.holder;
  let a={...r[h]},b={...r[-h]};
  // Swing the loaded line into the chosen bank. Apply after interpolation
  // so the offset cannot accumulate when the simulation runs at high Hz.
  const lean=f.trim*f.bank()*(1-r.coupling);
  if(abs(lean)>.001){
   a.x=cl(a.x+lean*75,245,1195);a.y-=30*abs(lean);
   b.x=cl(b.x+lean*49,224,1216);b.y-=64*abs(lean);
   a.a-=lean*.145;b.a-=lean*.105;
   b.o=mix(b.o,.18,abs(lean))
  }
  // Keep the wrist from doubling in size at extreme bank angles. A
  // loaded wrist stops turning before the forearm runs out of reach.
  swayGrip(f,r,h,a,b);
  const twist=a.a*h-.19;
  if(twist>0)a.a=h*(.19+.17*twist/(.17+twist));
  gripFrameArm(a,h);gripFrameArm(b,-h);
  const pressure=cl(r.force+.13*r.tug+.12*r.weight);
  a.load=pressure*(1-.72*r.drag*(1-r.coupling));
  b.load=pressure*r.coupling;
  if(f.visitor)showVisitor(f,false);
  const lip=lineTrip?lineTrip.contact(f,r):gripFish(f,r);
  const damp=r.force;
  const impulse=r.kick*7+sin(f.time*29+f.angle)*r.drag*2.5;
  const bend=f.angle*9+impulse,sink=1+19*(1-cl(damp*1.55))+41*cl(f.loose);
  const phase=f.timer*(1+.25*(f.quick||0));
  if(r.changed&&phase<.397)gripLift(r,h,a,b,lip,bend,sink,phase);
  gripResume(r,h,a,b,phase);
  // The contact solve owns the tips. Work on copies after gripResume so
  // overlapping pulls never integrate wrist corrections into the next one.
  a={...a};b={...b};
  if(lineTrip)lineTrip.wrist(f,r,h,a,b)
  // The lens is under the surface at hook-up. Bring both wrists into
  // frame together *after* the waterline passes, at their normal scale.
  if(f.lens&&f.time<.445){
   const lag=.033+.019*r.weight;
   a.y+=835*(1-gripEase(f.time,.177,.445));
   b.y+=835*(1-gripEase(f.time,.177+lag,.445));
  }
  const slack=1-r.coupling,passing=r.changed&&h===r.prev;
  const A=gripWrist(a,h,true,r,phase,lip),B=gripWrist(b,-h,false,r,phase,lip);
  const tail=passing?1-gripEase(phase,.026,.124):1;
  const span=B.x-A.x,rise=B.y-A.y;
  const returned=r.loop;
  const drift=cl((boat.roll||0)*14+f.angle*.19+.33*sin(t*2.12),-1,1);
  const haul=cl(abs(span)/584),pay=cl(r.drag);
  // Gravity pulls the return span below the hands. Sling the bight
  // outward after a haul. Let the fish take the belly out on a run.
  const room=max(0,603-.5*(A.y+B.y)-.14*abs(rise));
  const belly=slack*min(room,(9+abs(span)*.166+returned*56)*(1-.71*pay));
  const loop=slack*haul*(h*(15*drift+29*returned-18*r.kick)-26*r.drift);
  const set=slack*haul*(.074+.065*(1-pay));
  lineWaterCut(lip.x,lip.y,1-r.flank.exposed);
  gripWater(f.surge+.4*stress);
  if(!lineTrip)traceWake(f,r.flank);
  C.save();
  const lineFade=.58*(1-.79*r.coupling);
  C.globalAlpha=lineFade*tail;
  const driftX=67*r.drift;
  C.beginPath();C.moveTo(B.x,B.y);
  C.bezierCurveTo(B.x+h*(39+21*drift),B.y+67,B.x+(44+38*returned)*h,695,B.x+driftX-h*87,827);
  C.lineWidth=1.61;C.strokeStyle=site===3?'#b7d5de':'#efd09d';C.stroke();
  if(passing&&tail<1){
   C.globalAlpha=lineFade*(1-tail);
   C.beginPath();C.moveTo(A.x,A.y);
   C.bezierCurveTo(A.x-h*(39+21*drift),A.y+67,A.x-(44+38*returned)*h,695,A.x+driftX+h*87,827);
   C.stroke()
  }
  C.restore();
  if(f.tandem)gripMonofilament(A,lip,sink,bend,f.left,null,0,true);
  hand(b.x,b.y,-h,b.s,b.a,b.o,B);
  hand(a.x,a.y,h,a.s,a.a,a.o,A);
  C.save();
  C.globalAlpha=tail*(.58+.31*r.coupling)*(1-.73*cl(f.leap*2.2));
  C.beginPath();C.moveTo(A.x,A.y);
  C.bezierCurveTo(A.x+span*(1/3-set)+loop,A.y+rise/3+belly*1.27,
   B.x-span*(1/3-set)+loop,B.y-rise/3+belly*1.41,B.x,B.y);
  C.lineWidth=2.7;C.strokeStyle='#0d363b8a';C.stroke();
  C.lineWidth=1.43;C.strokeStyle=site===3?'#bed9e3':'#f8dea7';C.stroke();
  C.restore();
  gripMonofilament(A,lip,sink,bend,f.left);
  hand(b.x,b.y,-h,b.s,b.a,b.o,B,true);
  hand(a.x,a.y,h,a.s,a.a,a.o,A,true);
  return
 }
 const readyNow=play==='ready',q=sin(pi*cl(pump/.31)),lift=liftAt(jig);
 const retreat=readyNow?0:gripEase(deep,0,.71);
 const x=readyNow?(lineTrip?328:395):462-113*q+tilt,y=readyNow?510+tilt+(boat.coast||0)*202:491+tilt-104*q-34*stress-52*lift+508*retreat;
 if(readyNow){fx=x+37*sin(t*1.39);fy=y+99+10*cos(t*1.4)}
 else {lineWaterCut(fx,fy,1);gripWater(stress)}
 const p={x,y,s:.477+q*.033,a:-.072+q*.096+.025*sin(t*2),o:play==='drop'&&held?.48+.055*sin(t*5.2):.025,load:stress};
 const j=gripDigits(p,-1);
 C.beginPath();C.moveTo(j.x,j.y);C.quadraticCurveTo(x-22,y+135,x-174,829);
 C.strokeStyle=site===3?'#abc6d2':'#dabe81';C.lineWidth=1.85;C.stroke();
 hand(x,y,-1,p.s,p.a,p.o,j);
 const biting=lineTrip&&play==='bite';
 gripMonofilament(j,{x:fx,y:fy},readyNow?3:biting?0:19+cl((rope.out-rope.depth)/4)*22,readyNow?2:biting?0:port().flow*36,readyNow?null:rope.out);
 if(readyNow)tackle(fx,fy,flavor,1.22,0,false);
 hand(x,y,-1,p.s,p.a,p.o,j,true)
}
function gripWrist(p,side,holding,r,phase,lip){
 const seat=gripDigits(p,side);
 const lock=r.coupling,open=1-lock,reaching=r.changed&&side!==r.prev;
 const prep=sin(pi*gripEase(phase,.007,.145)),sweep=sin(pi*gripEase(phase,.155,.41));
 const load=p.load||0,pay=r.drag*open,lag=cl((lip.x-p.x)*side/430,-1,1);
 // The glove stays the same size in perspective as the arm extends.
 // Only the cuff can lengthen, never the fingers. Supinate the reaching
 // wrist, brace under load and roll the old palm out after handover.
 p.s=r[side].s*(1+.018*load+.012*sweep);
 p.a+=side*(reaching?-.105*prep+.123*sweep:.063*prep-.116*sweep)
      +side*open*(holding?-.091*load+.075*lag*pay-.13*r.kick:.036*sin(t*2.22+side)-.071*pay);
 if(!holding){
  p.o=cl(p.o+open*(reaching?.073*prep:-.105*sweep)-.15*open*(1-prep)-.12*pay);
 }else p.o=cl(min(.22,p.o+pay*(.14+.044*r.tug)-.054*load*open));
 const tip=gripDigits(p,side);
 p.x+=seat.x-tip.x;p.y+=seat.y-tip.y;
 tip.x=seat.x;tip.y=seat.y;
 // Cull the folded hem whenever the original tile covers the viewport.
 const a=-side*p.a,sa=sin(a),ca=cos(a);
 tip.extend=(side<0?p.x:1440-p.x)+5>p.s*(894*ca+(sa>0?640:1046)*sa)
     ||815-p.y>p.s*(850*ca-(sa>0?1108:500)*sa);
 return tip
}
function spray(){
 if(!bubbles.length)return;
 C.save();
 C.lineCap='round';
 for(const fan of bubbles){
  const a=t-fan.born,y0=fan.y;
  if(a<=0||t>=fan.end)continue;
  for(const s of fan.sheets){
   const vx=s.vx,x0=fan.x+s.dx;
   if(a>=s.flight){
    // A broken, foreshortened lip spreads for 200 ms at the actual landing.
    const u=(a-s.flight)*5;
    if(u>=1)continue;
    const x=x0+vx*s.flight,r=(2+8*sqrt(u))*s.width;
    const h=(1-u)*s.width*(1.26+1.25*sin(pi*u));
    C.globalAlpha=.47*(1-u)*(1-u*.42);
    C.strokeStyle=fan.ink[1];C.lineWidth=.7+.48*(1-u);
    C.beginPath();
    C.moveTo(x-r,y0+.42);C.quadraticCurveTo(x-.84*r,y0-h,x-.29*r,y0-.23*h);
    C.moveTo(x+.13*r,y0-.28*h);C.quadraticCurveTo(x+.68*r,y0-h*.79,x+r,y0+.15);
    C.stroke();
    continue;
   }
   // A short interval of the same parabola forms a curved, tapered sheet.
   const life=a/s.flight,vy=579*a-s.rise;
   const x=x0+vx*a,y=y0+a*(289.5*a-s.rise);
   const dt=min(a,.071-.017*life),dx=vx*dt,dy=(vy-289.5*dt)*dt;
   const len=sqrt(dx*dx+dy*dy);
   if(len<1.4)continue;
   const w=s.width*(1-.34*life),nx=-dy*w/len,ny=dx*w/len;
   const mx=x-.5*dx,my=y-.5*vy*dt;
   const light=cl((len-1.4)*.23)*(1-life*life)*(.8+.2*sin(pi*life));
   C.globalAlpha=.63*light;C.fillStyle=fan.ink[0];
   C.beginPath();C.moveTo(x-dx,y-dy);
   C.quadraticCurveTo(mx+nx*1.58,my+ny*1.58,x,y);
   C.quadraticCurveTo(mx-nx*1.58,my-ny*1.58,x-dx,y-dy);
   C.fill();
   // Only one edge catches the sky. Keep the centre translucent.
   C.globalAlpha=.72*light;C.strokeStyle=fan.ink[1];C.lineWidth=.52+.34*w;
   C.beginPath();C.moveTo(x-dx,y-dy);
   C.quadraticCurveTo(mx+nx*1.58,my+ny*1.58,x,y);C.stroke();
  }
 }
 C.restore()
}


let hit=[],hover=[-1,-1],dragID=null,anchorGesture=false;
// The offshore edition owns one isolated trip, input map and record book.
const lineTrip=typeof createHandlineTrip==='function'?createHandlineTrip():null;
function button(x,y,w,h,fn){hit.push({x:x-w*.5,y:y-h*.5,w,h,fn});return abs(hover[0]-x)<w*.5&&abs(hover[1]-y)<h*.5}
function action(label,x,y,w,fn,main=false){
 let hot=button(x,y,w,78,fn);
 if(main||hot){
 C.save();C.translate(x,y);C.scale(w/245,1);
 path('M-128 -24 L-113 -25 L-123 -29 Q-52 -33 11 -31 L90 -32 L127 -27 L117 -24 L133 -18 L119 -13 L125 13 L117 17 L127 20 L108 22 L116 26 Q-54 32 -128 26 L-118 21 L-133 17 L-115 11 L-124 -12 L-114 -16Z',main?(hot?'#bb5036':'#9f3826'):'#0b2d37b0');
 for(let i=0;i<14;i++)line(-125+i%6,26-i*.72,-83+i*4,26-i*.75,'#f9d39534',.8);
 C.restore()
 }
 tx(label,x,y,main?31:26,main?ivory:hot?gold:ivory,main?brush:kai)
}
let challenges=false;
function trialMenu(){
 const log=seaBook.log;
 shade(720,670,1260,335,.82);
 tx(port().n+'    /    海上挑战',720,510,43,ivory,brush);
 const tryIt=fn=>()=>{challenges=false;fn()};
 action('大物鱼拓  '+printCount()+' / 4  ›',1218,510,289,tryIt(()=>beginLesson(giantGoal())),true);
 const modes=[
  [270,site===3?'循光追鱼':'循鸟追鱼','tern',()=>beginHunt(),'预判鱼群，滑行停船',trailProgress()+' / 3'],
  [720,'三 潮 试','seal',()=>pageMap=true,'连过三道手线考验',marks[site]+' / 3'],
  [1170,log?(log.state==='plot'?'继续远航':'翻看航记'):'逐潮远航','sail',chartOpen,'选择洋流，一航三站',ports.filter((_,i)=>seaBook.medals&(1<<i)).length+' / 4 盏灯']
 ];
 for(let [x,label,icon,fn,desc,num] of modes){
  const run=tryIt(fn);
  portAction(x,609,label,icon,run,true);
  tx(desc,x,672,24);tx(num,x,725,23,gold);
 }
 for(let x of [495,945])line(x,583,x,731,'#ffe4ab80',1.3);
 tx('‹  回 港',143,510,26);button(143,508,208,95,()=>challenges=false)
}
function title(){
 const mark=site===3?ivory:ink;
 C.save();C.translate(683,160);C.scale(208,242);let paper=C.createRadialGradient(0,0,.04,0,0,1);paper.addColorStop(0,site===3?'#0d284566':'#fce6a98c');paper.addColorStop(1,'#fff2d200');rect(-1,-1,2,2,paper);C.restore();
 C.save();C.translate(688,86);C.rotate(.024);C.shadowColor=site===3?'#8bdbeb55':'#fff3d2bb';C.shadowBlur=17;
 tx('潮',0,8,121,mark,brush);tx('生',2,123,120,mark,brush);C.restore();
 for(let i=0;i<4;i++)tx('一竿江湖'[i],601,67+i*29,24,mark);seal(600,199,'海');
 for(let i=0;i<4;i++)tx('手线海钓'[i],765,150+i*29,24,mark);
 if(!inShallows())rect(0,457,W,353,grad(0,457,0,810,'#04162200','#071d26c9'));
 if(challenges){trialMenu();return}
 tideSwitch()
 if(inShallows()){
  tideWash(1234,-18,623,216,.68);
  tx('钓法',986,54,23);button(986,54,118,94,()=>paused=true);
  tx('静听潮声',1155,54,23);button(1155,54,187,94,()=>wingTour(false));
  shade(1220,226,231,81,.67)
  tx('海鱼谱  '+known()+' / 72',1220,222,32,ivory,brush)
  button(1220,222,312,112,toggleBook)
  controlChoice();firstHarbor();return
 }
 if(openWharf&&localCatch()<3){
  shade(334,55,200,76,.62);
  tx('‹  选鱼出海',334,54,32);button(334,55,247,98,flipWharf)
 }
 if(!openWharf||localCatch()>=3)controlChoice();
 soundCall();
 if(!challenges&&localCatch()>=3&&!pathReady()){
  const hot=button(193,373,331,149,()=>openBay(site));
  shade(193,390,255,91,.64);
  drawSeaTurtle(C,117,369,144,2,1,site,-.035);
  tx('找海龟 ›',264,378,pocketHUD()?37:29,hot?gold:ivory,brush);
 }
 folioLink(183,510);
 shade(1260,524,263,101,.68);
 portAction(1260,510,'看鱼下钩','wind',()=>openCove());
 const nr=sightCount();
 tx(nr>=3?(pathReady()?'鲸湾寻鱼已开放':'观鲸    ·    '+nr+' / 9'):'观鲸   '+nr+' / 3 种',1275,545,22,nr>=3?gold:ivory);
 tx(port().land+'    /    '+port().sky+'    /    水深 '+port().bed+' 米',720,564,24,ivory);
 tx(port().n,720,494,49,ivory,brush);
 for(let i of [-1,1]){
 let x=720+i*191;button(x,500,122,122,()=>swap(i));
 line(x-i*12,481,x+i*10,500,ivory,2.2);line(x+i*10,500,x-i*12,519,ivory,2.2)
 }
 for(let i=0;i<4;i++){C.save();C.translate(666+i*36,608);C.rotate(.7854);rect(-4,-4,8,8,i===site?gold:'#d8ebda86');C.restore()}
 for(let x of [183,1260])line(x-114,679,x+104,679,'#f7dc9b54',1);
 portAction(1260,628,'自由掌舵','sail',sailOut);
 shade(1100,54,238,86,.51);
 tx(duetReady()?'飞鱼伴豚':wingsAt()?'观飞鱼':podCount()?'潮声 · 观豚':'静听潮声',1155,54,23);button(1155,54,187,94,()=>duetReady()?duetOpen():wingTour(!!wingsAt()));
 tx('钓法',986,54,23);button(986,54,118,94,()=>paused=true);
 portAction(183,628,'近岸手钓','line',()=>{castHint=null;ready()});
 action('轻 松 出 海',720,694,254,beginLesson,true);
 portAction(183,730,'海鱼谱  '+known()+'/72','fish',toggleBook);
 if(localCatch())tx('随鱼入海   ·   '+localCatch()+' 种',197,766,22,ivory);
 portAction(1260,730,'海上挑战   ›',site===3?'wind':'tern',()=>challenges=true);
 const g=nextGoal();
 const tiny=pocketHUD()&&max(innerWidth,innerHeight)<486;
 const target=localCatch()===9?'本海域已集齐':tiny?g.name:localCatch()?'下一尾   '+g.name+'    ·    '+localCatch()+' / 9':'第一尾   '+g.name;
 const instruction=lastControl==='keys'?'按住空格，入网再松手':lastControl==='mouse'?'按住左键，入网再松手':'按住出海，入网再松手';
 tx(target+'    ·    '+(known()?(tapMode?'看准时机，三次中两次':lastControl==='keys'?'按住空格，提示时按 ↑':'按住再上划，三次中两次'):tapMode?(lastControl==='keys'?'按空格，入网再按':'轻点出海，入网再点'):tiny?'按住，入网再松手':instruction),720,765,23,ivory)
}
function topbar(){
 const sound=muted?'开 声':'静 音';
 if(play==='title'){
  shade(1350,49,164,84,.44);
  if(online)shade(96,48,195,98,.4);
  tx(sound,1349,54,24)
 }else{
  const place=port().n;
  const catchText=(play==='lost'&&lesson&&duel?.missedPulls?lesson.name+'    ·    命中 '+pullHits()+' 次':'')||pullProgress(lesson)||rushText(lesson)||(lesson&&!['won','release'].includes(play)?(lesson.giant?'大物鱼拓  '+printCount()+' / 4    ·    '+lesson.name:(play==='sail'?'轻松出海':lesson.name)+'    ·    本海域 '+localCatch()+' / 9'):crossing?'远航目标   '+crossing.fish.length+' / 3 尾   ·   '+crossing.score+' 分   ·   失手 '+crossing.strikes+'/2':'鱼获  '+bag+'    ·    '+total+' 分');
  const bookText=!crossing&&(play==='won'||play==='ready'||play==='lost')?'鱼谱  '+known():'';
  button(115,55,222,100,()=>paused=true);
  if(bookText)button(1173,51,147,88,toggleBook);
  // The top band is a static gradient. Store only the rows with text
  // at the exact backing resolution. Hit testing stays live every frame.
  const small=pocketHUD(),square=small&&squareHUD();
  const depth=small?(play==='won'?(duel?.visitor?435:373):play==='ready'?396:158):158;
  let bar=topbar.band;
  if(!bar||bar.canvas.width!==V.width||small!==bar.small||square!==bar.square||depth!==bar.depth){
   const canvas=document.createElement('canvas');
   canvas.width=V.width;canvas.height=Math.ceil(54*V.height/H);
   const wash=depth>158?grad(0,0,0,depth,'#071a28c9','#102838af','#17263c9c',depth===435?'#14273a78':'#14273a52','#031f2f00'):
     small?grad(0,0,0,158,'#061822d0','#041a288e','#031f2f00'):grad(0,0,0,158,'#061822b5','#031f2f00');
   bar=topbar.band={canvas,small,square,depth,wash};
  }
  if(bar.sound!==sound||bar.place!==place||bar.catchText!==catchText||bar.bookText!==bookText){
   const g=bar.canvas.getContext('2d');
   g.setTransform(V.width/W,0,0,V.height/H,0,0);
   g.clearRect(0,0,W,54);
   g.fillStyle=ivory;g.textAlign='center';g.textBaseline='middle';
   if(small){
    g.font=(square?45:34)+'px '+kai;
    g.fillText((square?'☰ ':'☰  ')+place,114,27,207);
    const slots=bookText?710:856;
    const short=square?catchText.replace(/ +/g,''):g.measureText(catchText).width>slots?catchText.replace(/ {2,}/g,' '):catchText;
    g.fillText(short,720,26,slots);
    g.fillText(sound,1349,27,132);
    if(bookText)g.fillText(square?bookText.replace(/ +/g,''):bookText,1173,25,146)
   }else{
   g.font='29px '+kai;g.fillText('☰   '+place,114,27);
   g.font='24px '+kai;g.fillText(catchText,720,26);g.fillText(sound,1349,27);
   if(bookText){g.font='25px '+kai;g.fillText(bookText,1173,25)}
   }
   Object.assign(bar,{sound,place,catchText,bookText})
  }
  rect(0,0,W,depth,bar.wash);
  if(small&&!lesson){
   if(play==='fight')tideWash(1396,100,441,227,.62);
   if(play==='drop'||play==='nibble'||play==='bite'){
    tideWash(0,265,364,410,.46);
    if(play==='drop')tideWash(W,271,409,333,.44)
   }
  }
  C.drawImage(bar.canvas,0,27,W,54)
 }
 button(1350,55,150,89,()=>{muted=!muted;unlock();if(!muted)pluck()})
}
function swap(i){
 if(crossing)return;
 openWharf=false;
 trophy=null;castHint=null;leaveBoat();mission=false;
 site=(site+i+4)%4;tab=site;pluck(330+site*42,.062);
 if(play!=='title')ready()
}
function help(){
 hit=[];
 rect(0,0,W,H,'#051d29e8');
 const simple=lesson||play==='title'||cove,finger=directHints();
 tx(cove?.trail?'鲸 湾 寻 鱼':cove||lesson?.reef?'看 鱼 下 钩':simple?'轻 松 出 海':hunt?'循 迹 追 鱼':'手 线 海 钓',720,119,54,gold,brush);
 const lines=cove?.trail?[
  ['选鱼','先点一群银鱼，选它身旁写着的目标鱼。'],
  ['领路',finger?'点另外两群，蝠鲼会跟着你游。':'点另两群，或用数字键 1、2、3 选鱼群。'],
  ['连游','一笔划过三群，钓到后多得 120 分。'],
  ['下钩','目标鱼现身后按住它，等入网再松手。'],
  ['双鱼',finger?'寻到第一尾后再来，按住上划引大鱼，入网得笺。':'寻到第一尾后再来，按住空格加 ↑ 引大鱼。'],
  ['开启','同港钓到六种，其中三种在看鱼下钩钓到。']
 ]:cove||lesson?.reef?[
  ['选鱼',finger?'点一条鱼，按住等它咬住。也能拖饵到鱼身边。':'点一条鱼，或按住 1、2、3 中的一个键。'],
  ['引追',finger?'鱼追饵时往上划。钓上来多得 100 分。':'鱼追饵时按 ↑，钓上来多得 100 分。'],
  ['收鱼','一直按住，看到「松手」再松。错过可再钓。'],
  ['换群','左下、右下能换鱼群。每片海有九种可选。'],
  ['观鲸','在这里钓到三种不同的鱼，就能见到鲸群。'],
  ['寻鱼','本港钓齐六种，其中三种在这里钓到，就能跟蝠鲼寻鱼。']
 ]:simple&&tapMode&&(play==='title'||pinAllowed())?[
  ['选鱼',finger?'点一下出海或选鱼，不用按住。':'按空格出海，数字键选鱼。'],
  ['时机',finger?'咬钩、回身、收网，圈合上时点一下。':'咬钩、回身、收网，圈合上时按空格。'],
  ['上鱼','第二尾起，三次中两次。连点太快要停一下。'],
  ['遛鱼',finger?'它往哪边冲，就点哪边，引来大鱼。':'看准它的冲刺方向，按 ← 或 → 引大鱼。'],
  ['留印','同一尾扬线、遛鱼、天成入网，得「一气呵成」。'],
  ['换回','回港选择「按住」，或按 C 切换。近岸手钓另有钓法。']
 ]:simple?[
  ['出海','船会带你找到下一尾，配好饵，放好线。'],
  ['提线',known()?(finger?'按住等咬钩，咬住时上划能引燕鸥。':'按住空格等咬钩，咬住时按 ↑ 能引燕鸥。'):(finger?'等「提线」亮起，按住水面。':'等「提线」亮起，按住空格。')],
  ['回身',finger?'回身时再上划。第二尾起，三次中两次。':'回身时再按 ↑。第二尾起，三次中两次。'],
  ['入网','看到「松手」再松。松早了，等鱼入网再点一下。'],
  ['遛鱼',finger?'第二尾起，按住顺着鱼冲的方向滑，引大鱼。':'第二尾起，按住空格，照鱼冲的方向按 ← 或 →。'],
  ['手钓','想自己配饵、交替换手，回港选「近岸手钓」。']
 ]:hunt?[
  ['观海',site===3?'找水面上的银光，预判鱼群去向。':'看燕鸥俯冲的位置，抢到鱼群前面。'],
  ['转向',finger?'按住左半屏或右半屏转舵。':'按住 A 或 D 转舵。'],
  ['对准','把船头的菱形对准两道金线，再松手。'],
  ['收油',finger?'等红印亮起点收油，让船滑过去。':'等红印亮起按空格，让船滑过去。'],
  ['追获','船停稳后，照提示放线，钓起目标鱼得逐印。'],
  ['重试','错过了就再追一群。每片海都有三种目标鱼。']
 ]:[
  ['放线',finger?'按住水面放线，看左侧深度，松手停在目标水层。':'按住空格放线，看左侧深度，松手停在目标水层。'],
  ['听口','试饵时等一等。看到「吞钩」马上点一下。'],
  ['换手',finger?'左右交替点水面，向下拉能多收一截。':'轮按 A 与 D，或交替点水面两侧。'],
  ['泄力','鱼冲时松手。照箭头轻点一侧能压住冲势。'],
  ['逗鱼','近岸试饵时，点「轻提」换鱼，钓起追鱼得夺饵印。'],
  ['收尾','小鱼入网就抬网，大鱼靠舷就松线。看准时机轻点。']];
 lines.forEach(([a,b],i)=>{tx(a,281,204+68*i,31,gold,brush);tx(b,385,204+68*i,27,ivory,kai,'left')});
 action(play==='title'?'知道了':'回到海上',720,666,254,()=>paused=false,true);
 if(crossing&&['nibble','bite','fight','net'].includes(play)){
  action('放弃此鱼',284,667,230,()=>{if(!paused||!crossing||!['nibble','bite','fight','net'].includes(play))return;paused=false;snap('主动松线，鱼已离开')});
  tx('放弃会记一次失手',1148,667,25,gold)
 }else if(play!=='title'){action('回港换海域',284,667,230,()=>{paused=false;reset()});if(crossing)action('回到海图',1148,667,220,()=>{paused=false;atChart()});else action(hunt?'重新追鱼':lesson?'重新出海':'重新放线',1148,667,220,()=>{paused=false;if(cove||lesson?.reef)openCove(cove?.page??lesson.page);else if(hunt)beginHunt();else if(lesson)restartLesson();else if(play==='sail')moor(null);else if(play==='won'||play==='release')voyageReturn();else ready()})}
 tx(touchHints()?(simple?'鱼谱会记住你钓到的每一尾':hunt?'船会随洋流漂移':'提线后先松开，再左右换手下拉'):'按 Esc 收起    ·    鱼谱 B    ·    声音 M    ·    重试 R',720,755,20)
}
function book(){
 rect(0,0,W,H,grad(0,0,0,H,'#faf3de','#f3e6c9','#eddfbe'));
 rect(0,0,W,118,grad(0,0,W,62,'#0b323b','#215259','#12353b'))
 C.save();C.globalAlpha=.12
 for(let j=0;j<8;j++){
  C.beginPath();C.moveTo(0,99+j*6)
  C.bezierCurveTo(473,128-j*5,927,52+j*16,W,89+j*6)
  C.lineWidth=1.5;C.strokeStyle='#8fe8dc';C.stroke()
 }
 C.restore()
 tx('海 鱼 谱',165,64,44,ivory,brush);seal(282,66,'藏');tx(known()+'  /  72',375,67,26,gold);
 let p=ports[tab];
 ports.forEach((p,i)=>{let x=524+i*149;button(x,66,144,89,()=>{tab=i;shown=-1});tx(p.n,x,68,28,i===tab?gold:ivory);if(tab===i)line(x-47,94,x+47,94,gold,3)});
 tideSwitch()
 tx('返回  ×',1322,64,26,ivory);button(1320,60,194,105,toggleBook);
 line(75,122,1365,122,'#83542e60');
 if(shown>=0){let id=p.fish[shown],s=historyBook[id];fishArt(id,693,381,808,t*2.1,.19*sin(t),.096*sin(t*2));if(chumRecord(id)&&!crossing&&!mission)chumBook(id);else tx(catalog[id][0],720,590,48,ink,brush);
 tx(p.n+'   ·   '+layers[Math.floor(shown/3)]+'   ·   '+baits[shown%3]+'   /   '+moveNames[catalog[id][2]],720,652,28,ink);
 tx(s?'纪录 '+s.max.toFixed(2)+' kg    共 '+s.count+' 尾'+(s.guided?'    ·    侧引 '+s.guided+' 次':'')+(s.clean?'    ·    天成 '+s.clean+' 次':'')+(s.track?'    ·    追获 '+s.track+' 次':'')+(longMark(s)?'    ·    长收 '+round(100*longMark(s))+' 厘米':''):'尚未钓获',720,701,23,'#99442b');
 const alt=(shown%3+(p.flow>0?1:2))%3;
 tx('近岸手钓  ›    '+(s?.mark?'已得夺饵印':'用'+baits[alt]+'试饵时轻提，追夺饵印'),720,752,22,'#99442b')
 button(720,752,538,78,()=>{
  leaveBoat();mission=false;trophy=null;site=tab;flavor=shown%3;castHint=id;journal=false;ready()
  note('目标  '+catalog[id][0]+'   ·   '+layers[Math.floor(shown/3)])
 })
 ternCard(id);
 wakeCard(id);flourishCard(id);
 whaleNote(id);silverCard(id);
 if(s)action('赏 鱼 拓',196,601,198,()=>openPrint(id),true);
 if(pairRecord(id)){
  tx('赏双鱼笺  ›',1190,493,30,'#943d27',kai);
  line(1093,522,1287,522,'#943d2770',1.6);
  button(1190,493,258,92,()=>openPairPrint(id))
 }
 if(!crossing){
  const ty=s?491:601;
  tx(longMark(s)?'再练长收   ›':'去练长收   ›',196,ty,28,'#963724',kai);
  line(111,ty+29,281,ty+29,'#973b2785',1.6);
  button(196,ty,237,91,practiceShown)
 }
 tx('‹  回到图谱',175,742,25,ink);button(193,740,301,100,()=>shown=-1);
 if(!s?.mark){
  tx('去追夺饵印  ›',1190,620,26,'#943d27',kai);
  line(1098,646,1283,646,'#943d2770',1.5);
  button(1190,621,276,90,()=>{leaveBoat();mission=false;site=tab;flavor=alt;trophy=shown;castHint=null;journal=false;ready()})
 }
 action('去 钓 这 尾',1190,730,250,()=>fishFromBook(),true);return}
 for(let j=0;j<9;j++){
 let id=p.fish[j],s=historyBook[id],x=272+(j%3)*448,y=215+Math.floor(j/3)*192;
 button(x,y+12,419,183,()=>shown=j);
 if(id>=36){
  const [a,b,d,e]=floodPlates[id-36].bounds
  const zoom=min(274/(d-a+1),120/(e-b+1))
  C.drawImage(...cell(id),x-(a+d)*zoom*.5,y-18-(b+e)*zoom*.5,336*zoom,184*zoom)
 }else printFish(id,x,y-18,273,120)
 tx(catalog[id][0],x,y+61,27,ink,brush);if(s)seal(x+157,y+39,s.mark?'夺':'获');if(hasFlourish(s))flourishSeal(x-154,y+39,42,false);else if(s?.clean)seal(x-154,y+39,'成');if(s?.track)seal(x-154,y-46,'逐');if(impression(id))seal(x+157,y-46,'魁');if(longMark(s))seal(x+157,y-4,'引');
 if(ternMark(id))seal(x-154,y-4,'鸥');
 if(wakeRecord(id))seal(x+107,y+39,'浪');
 if(whaleMark(id))seal(x+106,y-4,s.twin===1?'双':'鲸');
 if(lastControl==='keys')tx(String(j+1),x-192,y-50,22,'#964127',kai);

 tx(layers[Math.floor(j/3)]+'  ·  '+baits[j%3],x,y+92,18,'#755747')
 }
 if(localCatch(tab)&&!mission&&!crossing)bayJournal(tab);
 else tx('点鱼查看钓法    ·    夺饵印   '+Object.values(historyBook).filter(s=>s.mark).length+' / 72    ·    天成印   '+Object.values(historyBook).filter(s=>s.clean).length+' / 72    ·    长收印   '+longCount()+' / 72',720,774,21,ink)
}
function depthRuler(){
 let p=port(),x=94,Y=202,L=301,z=rope.depth/p.bed;
 shade(100,362,218,333,.76);
 for(let i=0;i<=20;i++){
 let y=Y+i*L/20;line(x-(i%5?6:15),y,x+5,y,'#fff2cead',i%5?1:2)}
 for(let i=0;i<3;i++)tx(layers[i],150,Y+[.15,.5,.85][i]*L,23,level===i?gold:ivory);
 if(mission||boat.spot||trophy!==null||castHint!==null){let n=boat.spot?boat.spot.layer:Math.floor((mission?target():trophy??p.fish.indexOf(castHint))/3);line(51,Y+L*[0,.3,.7][n],51,Y+L*[.3,.7,1][n],gold,4)}
 let y=Y+L*z;oval(x,y,6,6,gold);line(x-29,y,x+15,y,gold,2);
 tx(rope.depth.toFixed(1)+' 米',113,Y-44,29,gold);tx('底深 '+p.bed+' 米',105,Y+L+39,19);
 if(showRival()||play==='drop'&&!held&&!pursuit&&rope.depth>.82){
  const contest=showRival()&&play==='nibble';
  action(jig>0?'钓饵上提':(showRival()?'轻提引鱼':'轻提逗鱼')+(touchHints()?'':'  J'),1237,658,266,twitch,contest)
  if(contest)line(1128,716,1128+218*cl(1-age/(1.42+.115*(catalog[selected][2]%4))),716,gold,3)
 }
 if(play==='drop'&&!pursuit){shade(1300,306,215,219,.63);tx('线长  '+rope.out.toFixed(1)+' m',1300,247,22);tx((rope.bend>0?'东偏  ':'西偏  ')+abs(rope.bend).toFixed(1)+' m',1300,290,22);tx('坠重  '+masses[weight]+' g',1300,333,22)}
}
// A fast second tap can arrive before the first paint of a different panel.
let paintedPanel='';
function panelKey(){
 if(passageWhale)return 'whale|'+passageWhale.id+'|'+!!passageWhale.still;
 if(inShallows())return 'shallows|'+site+'|'+localCatch();
 if(bay)return 'bay|'+bay.port+'|'+!!bay.photo+'|'+bay.clear+'|'+!!bay.inkSea;
 if(cove&&!paused)return 'pool|'+cove.page+'|'+play+'|'+cove.whale+'|'+!!cove.trail+'|'+!!cove.trail?.done+'|'+!!cove.photo+'|'+!!cove.clear;
 if(folio)return 'folio|'+folio.page+'|'+!!folio.shot
 return play+'|'+(rubbing?'print'+rubbing.id:challenges?'trials':journal?'book'+tab+'/'+shown:chart?'chart'+crossing?.state:pageMap?'map':paused?'pause':vista?podPhoto?'photo':podSilent?'listen':'view':'main')+'|'+site
}
function overlay(){
 paintedPanel=panelKey();
 if(rubbing){showPrint();return}
 if(stillWater())return;
 if(paused){help();return}
 if(chart){drawChart();return}
 if(pageMap){routeMap();return}
 if(journal){book();return}
 if(play==='title'){title();topbar();if(paused)help();return}
 topbar();let p=port();
 if(lesson&&['sail','drop','nibble','bite','fight'].includes(play)){guideHUD();return}
 if(play==='sail'){helmHUD();if(paused)help();return}
 if(play==='net'){paintLanding();if(paused)help();return}
 rect(0,552,W,258,grad(0,552,0,H,'#092a3200','#031c29d2','#031922ed'));
 if(play==='ready'){
 if(!mission&&!crossing){action(touchHints()?'自由掌舵':'自由掌舵  N',350,54,196,sailOut)}
 shade(710,198,510,133,.46);
 tx(p.sky+'    ·    '+p.land+'    ·    '+(p.flow<0?'西流  ':'东流  ')+abs(p.flow).toFixed(2)+' m/s',720,170,23);
 tx('上层 '+catalog[p.fish[flavor]][0]+'    /    中层 '+catalog[p.fish[3+flavor]][0]+'    /    深层 '+catalog[p.fish[6+flavor]][0],720,217,25);
 tx(crossing?catalog[boat.spot.id][0]+'   ·   '+layers[boat.spot.layer]+'   /   '+baits[boat.spot.bait]:mission?catalog[p.fish[target()]][0]+'   ·   '+layers[Math.floor(target()/3)]+'   ·   '+need():boat.spot?schoolNotice():trophy!==null?'夺饵印  ·  '+catalog[p.fish[trophy]][0]+'  /  '+layers[Math.floor(trophy/3)]:flash>0?notice:'按住放线，松手停在想钓的水层',720,667,mission?31:36,ivory,brush);
 tx(crossing?(flavor!==boat.spot.bait?'左下角换回'+baits[boat.spot.bait]:['轻点水面，等鱼吞钩','按住放线到 '+(p.bed*.48).toFixed(1)+' 米，再松手','按住放线到 '+(p.bed*.84).toFixed(1)+' 米，再松手'][boat.spot.layer]):mission?'三潮试    '+(stageNo+1)+' / 3     ·     '+(flavor===target()%3?'按住放线，松手停饵':'请换用'+baits[target()%3]):boat.spot?(flavor!==boat.spot.bait?'请换回'+baits[boat.spot.bait]:boat.spot.layer?'沿金线放到 '+(p.bed*(boat.spot.layer===1?.48:.84)).toFixed(1)+' 米，再松手':'轻点水面，把饵放在上层'):trophy!==null?'停在金线所指水层，等试饵再轻提':'轻点试钓上层    ·    按住沉入深水',720,743,23,gold);
 tx(touchHints()?'点按换饵':'换 饵    Q',175,669,21,gold);tx('‹   '+baits[flavor]+'   ›',175,733,31);button(178,701,303,167,()=>{trophy=null;castHint=null;flavor=(flavor+1)%3;pluck(430)});
 tx(touchHints()?'点按换坠':'换 坠    W',1262,669,21,gold);tx('‹   '+masses[weight]+' 克   ›',1262,733,31);button(1260,701,284,167,()=>{weight=(weight+1)%3;pluck(256)})
 }
 if(['drop','nibble','bite'].includes(play)){
 depthRuler();
 let z=play==='bite',w=play==='nibble';
 const visitor=showRival()?schoolVisitor():null;
 const name=catalog[play==='drop'?encounter():selected][0];
 const headline=z?'吞钩！现在提线':w?visitor===null?'试饵中，别动':name+'试饵':held?'松手停饵':pursuit?name+'追上来了':'守候鱼口';
 const detail=z?(touchHints()?'点一下水面，随后松手':'点一下水面，或按空格'):visitor!==null?(w?'等它咬实    /    轻提引来':'守 '+name+'    /    轻提引来')+catalog[visitor][0]:w?'等它真正咬住':pursuit?pursuit.late?'钓起它，收下夺饵印':'等试饵，听吞口':held?layers[level]+'   ·   '+name+(schoolMatch()?'   ·   鱼群加分 '+(boat.spot.hunted?'+'+boat.spot.score:boat.spot.ahead?'+205':'+125'):''):'继续按住可以再放深一些';
 tx(headline,720,659,headline.length>9?36:43,z?gold:ivory,brush);
 tx(detail,720,739,detail.length>25?23:26,ivory);
 if(z)line(535,702,535+370*cl(1-age/biteLength),702,gold,4)
 }
 if(play==='fight'){
 let f=duel,hot=f.burst>0||f.tension>=.79,a=f.last===-1?1:-1,alarm=f.next<.55&&f.next>0;
 let s=hot?(f.leap>.1?'跃出水面，松手！':f.slip>.13?'正在放线，等它缓下来':'快松手，顺势放线'):alarm?'要冲了，先松手':f.danger>.14?'拉它离礁，别停手':f.loose>.11||f.timer>3.2?'马上换手收线':a<0?'左手收线   ‹':'›   右手收线';
 const bank=f.burst>0?f.bank():alarm?f.bank(true):0;
 const guide=bank!==0&&(!f.burst||!f.guide);
 if(guide)s=(f.burst?'轻点':'松手，准备')+(bank<0?'左侧引回  ‹':'右侧引回  ›');
 else if(f.burst&&f.guide)s=f.guide>0?'引回来了，等它缓下来':'顺着鱼跑了，松手';
 let rebound=!!f.last&&!hot&&!alarm&&f.counter>0&&f.tension<.7;
 const gathering=held&&f.chain>0,offer=!held&&!f.cool&&f.canGather()&&!rebound;
 if(gathering){rebound=false;s='顺势连收   ·   余线 '+f.left.toFixed(1)+' 米'}
 else if(offer)s='长按'+(a<0?'左':'右')+'侧，顺势连收';
 shade(720,660,401,118,.54);
 tx(rebound?'趁它回身，'+(a<0?'左':'右')+'手收！':s,720,619,36,guide&&f.burst||f.burst&&f.guide>0?jade:hot?coral:rebound?jade:gold,brush);
 line(496,685,944,685,'#63898c',7);line(530,685,816,685,jade,6);line(856,685,944,685,coral,6);
 oval(496+448*cl(f.tension),685,9,9,ivory);
 // Show the actual safe alternating-haul interval in the ring around the free hand.
 if(f.last&&!hot&&!alarm&&!gathering){
  C.save();C.strokeStyle=f.timer>.27&&f.timer<1.36?jade:gold;C.lineWidth=5;C.beginPath();
  C.arc(720+528*a,681,57,-Math.PI/2,ta*cl(f.timer/1.36)-Math.PI/2);C.stroke();C.restore()
 }
 tx(gathering?'松手即停    ·    这一轮还能收 '+f.chain+' 把':offer?(directHints()?'按住亮起的一侧，最多收六把':'按住空格，最多收六把')+'   ·   也能逐把收':guide?(f.burst?'顺势松手也能卸力，侧引可少跑线':'鱼要冲了，先停收'):flash>0?notice:f.pulls===0?'交替点两侧收线   ·   向下拉能收得更远':'张力 '+round(100*f.tension)+'%     ·     余线 '+f.left.toFixed(1)+' 米     ·     连收 '+f.combo+' 把',720,739,22);
 tx('鱼力   '+round(f.energy*100)+'%',1256,152,24);
 line(1180,179,1332,179,'#fff4db66',4);line(1180,179,1180+f.energy*152,179,gold,4);
 for(let b of [-1,1]){let x=720+528*b,c=guide&&b===bank?(f.burst?jade:gold):!guide&&a===b&&!hot?gold:'#dde6ddaa';
  if(guide&&b===bank){
   oval(x,681,50,50,f.burst?'#007f7cbd':'#b9894433');
   for(let i=0;i<2;i++){let dx=x-b*(74+16*i+sin(t*9)*4);line(dx,681,dx-12*b,668,c,4);line(dx,681,dx-12*b,694,c,4)}
  }
  oval(x,681,48,48,c,guide&&b===bank?4:a===b?2:1);tx(b<0?'左':'右',x,678,33,c,brush);if(!touchHints())tx(b<0?'A':'D',x,759,21,c)}
 }
 if(play==='lost'){
 shade(720,372,723,272,.91);tx(notice,720,341,52,ivory,brush);if(crossing)tx(crossing.strikes===2?'两次失手，航分减半':'还可失手一次',720,486,26,gold);tx(duel?.missedPulls?(lastControl==='keys'?(pinAllowed()?'圈合上按空格，三次中两次':'按住空格，咬钩和回身时按 ↑，入网松手'):pinAllowed()?'等圈合上再点，三次中两次就能钓起':'咬钩和回身时上划，入网松手，三次中两次'):duel?advice[duel.kind]:'线轻颤时等待，看到「吞钩」再提线',720,416,25,gold);
 action(crossing?.state==='broken'?'查 看 航 记':'再 试 一 次',720,690,250,()=>act(1),true);action(crossing?'回 海 图':'换 海 域',229,691,204,crossing?atChart:reset)
 }
 if(play==='won'||play==='release'){
 let rel=play==='release',u=rel?age:0,y=361+7*sin(t*2)+u*u*643;
 shade(711,316,717,323,.56);
 if(!rel){let name=catalog[selected][0]+(duel.tandem?' · '+catalog[duel.tandem.id][0]:''),sz=duel.tandem?min(53,round(556/(name.length-1))):name.length>=7?49:61;tx(name,720,139,sz,ivory,brush);flourishResult(duel,759+name.length*sz*.5);if(duel.shoal)tx((lastControl==='keys'?'赏群猎图  J':'赏群猎图  ›')+'    +'+duel.shoalPoints,720,206,31,gold,brush);else if(duel.twinSheet)tx(twinHeading(duel),720,207,33,gold,brush);else tx([notice,duel.silver?(lastControl==='keys'?'银浪图   Y':'赏银浪图  ›'):moveNames[catalog[selected][2]],finishText()].filter(Boolean).join('   ·   '),720,201,24,gold)}
 if(duel.pod&&!rel)podFlight('win');
 if(duel.wings&&!rel)glideGroup(false);
 if(duel.visitor&&!rel)showVisitor(duel,true);
 const shoals=rel?null:outsideNet();
 if(shoals)netFishOffer(shoals);
 landing(rel,u);
 if(!rel&&duel.ternTrip)ternOffer();
 if(!rel&&duel.surfaced)whaleCall(duel);
 if(!rel&&duel.shoal&&age>=.52)button(720,198,510,95,()=>viewChum(selected,duel.shoal))
 if(!rel&&duel.silver&&age>=.52)button(720,198,510,95,()=>viewSilver(selected,duel.twinSheet||duel.silver));
 if(rel&&riding(lesson)&&lesson.waitGrip){
  shade(720,679,490,96,.6);tx(pinLive()?(lesson.branch?.fromNet?'去钓'+lesson.branch.name:'正在换饵'):lesson.branch?.fromNet?'继续按住，去钓'+lesson.branch.name:'继续按住，正在换饵',720,680,36,ivory,brush)
 }
 if(!rel){
 // Plain beginner progress already has a live envelope and a named next
 // action. Keep the detail line for rewards, special goals and notices.
 const tip=duel.twinSheet?twinResult(duel):shoals||duel.newMoon&&!duel.visitor?netHint():nextCastHint();
 if(tip)tx(tip,720,605,25,gold);
 else if(report&&!(riding(lesson)&&lesson.folio==null&&report.startsWith('海笺  ')&&!folioReady()))tx(report,720,608,23,gold);
 tx(duel.tandem?twinHaulLabel(duel):mass.toFixed(2)+' kg    ·    '+(shoals?'':duel.pulls+' 把    ·    '+scullResult(duel)+'    ·    ')+'本尾 +'+points,720,560,duel.pilotScored&&duel.ternTrip?26:29);
 if(!crossing&&(!folioReady()||duel.turtleArrival)&&!firstHaul()&&!(duel.twinSheet&&duel.turtleArrival))folioLink(192,535);
 if(!crossing&&!mission&&age>=.52){if(shoals)homeShoal();else if(!duel.twinSheet||!duel.turtleArrival)bayInvitation()}
 if(lesson?.reef&&!duel.drawn&&age>=.52&&pathReady()){
  shade(1228,535,234,100,.65);
  action(lesson.led?'双鱼争饵  ›':'跟蝠鲼寻鱼  ›',1228,535,239,startTidepath,!!duel.pathNew||lesson.led&&!lesson.pair)
 }else if((duel.pod||duel.wings)&&duetReady()&&age>=.52&&!duel.drawn){
  action('飞鱼伴豚  ›',1228,535,232,()=>duetOpen())
 }else if(duel.wings&&age>=.52){action('观飞鱼  ›',1228,535,232,()=>{reset();wingTour(true)})}
 else if(riding(lesson)&&!duel.drawn&&!(duel.twinSheet&&duel.turtleArrival)&&age>=.52&&localCatch()>=3&&sightCount()<3&&!duel.visitor){
  shade(1228,535,240,91,.70);
  action('选鱼看鲸  ›',1228,535,230,()=>openCove())
 }
 if(duel.drawn){
  action('赏长收鱼拓   ›',1228,535,285,()=>openPrint(selected));
  const mark=longCount();
  tx('长收印   '+mark+' / 72',1228,577,22,gold)
 }
 action(lesson?.branch?.race?'再 赛 一 场':lesson?.branch?.giant?'追 下 一 尾':lesson?lessonLabel():duel.tracked?'放 流 再 追':crossing?(selected===boat.spot.id?(crossing.state==='done'?'放 流 归 航':'放 流 续 航'):'放 流 再 钓'):mission?'放 流 赴 试':'放 流 续 钓',720,689,lesson&&!lesson.giant?302:251,()=>act(1),true);if(!crossing){action('回港换海域',252,692,235,reset);if(lesson)printChoice();else action('翻阅鱼谱',1185,692,230,toggleBook)}
 const log=crossing;
 if(duel.turtleArrival){
  tx(duel.newMoon?'点亮三只水母，唤鲲入画':'三种鱼都到了，跟它潜游',720,753,25,ivory)
 }else if(duel.sounded===3){
  tx('滑动引路    ·    拍下水中合影',720,755,29,gold);
  button(720,753,398,62,()=>act(1))
 }else if(shoals){
  tx(firstHaul()&&!lesson.skilled?'下一尾    ·    咬钩、回身、收网，三次中两次':pinAllowed()?(lastControl==='keys'?'空格继续，1 或 2 追鱼群':'轻点连钓，选两边追鱼群'):lastControl==='keys'?'按空格连钓，1 或 2 追鱼群':'按住连钓，选两边追鱼群',720,753,25,ivory);
  button(720,753,332,62,()=>act(1))
 }else if(riding(lesson)&&!folioReady()&&!lesson.branch?.giant){
  tx(duel.flourish?(notice==='仅记本局'?'一气呵成    ·    仅记本局':'一气呵成    ·    已盖印'):pinAllowed()?(lastControl==='keys'?'空格继续，下一尾三次中两次':'轻点继续，下一尾三次中两次'):duel.visitor&&duel.rush&&!duel.pod?'按住继续连钓':lastControl==='mouse'?'按住左键继续，入网再松手':directHints()?'按住继续，入网再松手':'按住空格继续，入网再松手',720,753,22,ivory);
  button(720,753,332,62,()=>act(1))
 }else tx(lesson?.giant?paceResult():log?'本航目标鱼 '+log.fish.length+' 尾    /    航分 '+log.score+(log.state==='done'?'   ·   已含收官 400 分':'    /    失手 '+log.strikes+' 次'):'本局 '+bag+' 尾    /    '+(riding(lesson)?'累计':'连中 '+combo+' 尾    /   ')+' '+total+' 分',720,762,21)}
 }
 if(paused)help()
}


function position(e){let b=V.getBoundingClientRect();return b.height>b.width?[(e.clientY-b.top)/b.height*W,(b.right-e.clientX)/b.width*H]:[(e.clientX-b.left)/b.width*W,(e.clientY-b.top)/b.height*H]}
if(!lineTrip){
V.addEventListener("pointerdown",e=>{
 if(!visible())return;
 inputTouch=e.pointerType==='touch'||e.pointerType==='pen';
 lastControl=inputTouch?'touch':'mouse';
 e.preventDefault();invalidate();unlock();V.focus();if(dragID!==null)return;
 if(mounted&&(!hit.length||paintedPanel!==panelKey()))paint(0,true);
 dragID=e.pointerId;V.setPointerCapture(dragID);let [x,y]=position(e);
 if(passageWhale){
  const target=hit.find(b=>x>=b.x&&y>=b.y&&x<=b.x+b.w&&y<=b.y+b.h);
  if(target)target.fn();
  else if(e.isPrimary&&e.button===0)whaleAt(passageWhale,e.pointerId);
  return
 }
 if(!bay&&x<235&&y<105&&performance.now()<bayExitAt)return;
 // A final hand stroke can land on a newly mounted return or logbook
 // control. Match the existing release grace period across the whole row.
 if(!bay&&!folio&&play==='won'&&age<.52&&!paused&&!journal&&!chart&&y>480)return;
 let b=hit.slice().reverse().find(b=>x>=b.x&&y>=b.y&&x<=b.x+b.w&&y<=b.y+b.h);
 if(b){
  if(b.used)return;
  const leaving=play==='title'&&!journal&&!bay&&!rubbing&&!challenges&&!paused;
  const easy=(leaving&&easyLaunch()||journal&&shown>=0&&!chosenControl)&&e.isPrimary&&e.button===0;
  b.used=true;b.fn();
  if((play==='sail'&&age===0&&lesson?.directPick)||(leaving&&play==='sail')||((lesson?.escortBird||lesson?.sculling)&&play==='sail'&&age===0)||(lesson?.schoolRun&&play==='drop'&&age===0)||
     (play==='release'&&age===0&&riding(lesson)))earlyGrip(e.pointerId,x,y);
  if(easy&&play==='sail'&&riding(lesson)&&lesson?.waitGrip&&(leaving||lesson.directPick))lesson.waitGrip.easy={x,y};
  return
 }
 if(bay){bayPoint(e.pointerId,x,y,true);return}
 if(cove&&!paused){
  if(play==='bite')sightHook(e.pointerId,{x,y});
  else sightPointer(e.pointerId,x,y,true);
  return
 }
 if(folio){if(x>148&&x<1292&&y>130&&y<648)folioGather(x,y);return}
 if(vista&&duet){if(y>=329&&y<=669)callPod(x,y);return}
 if(rubbing||vista)return;
 if(challenges){challenges=false;return}
 if(chart||pageMap)return;
 if(journal){shown=-1;return}
 if(paused){paused=false;return}
 // A fresh press late in the release can still be down when the shoal returns.
 // waitGrip already tracks movement and clears on release, cancel or suspension.
 if(play==='release'&&lesson?.reef&&!lesson.branch&&age>=.52&&e.isPrimary&&e.button===0){
  lesson.waitGrip={key:e.pointerId,x,y,startX:x,startY:y};
  return
 }
 if(e.button===0&&queuePin(e.pointerId,x))return;
 if(play==='net'){holdLanding(e.pointerId,x);return}
 // Tapping open water while choosing a catch must not send the big fish away.
 if(play==='won'&&riding(lesson)&&duel?.visitor)return;
 if(lesson){
  earlyGrip(e.pointerId,x,y);
  if(play==='bite'||play==='fight')lesson.input=e.pointerId
 }
 const pulling=play==='fight'?duel.pulls:-1;
 act(x>720?1:-1);
 if(lesson&&play==='fight')catchGrip(e.pointerId,x,y);
 if(pulling>=0&&play==='fight'&&duel.pulls>pulling)pullOrigin={pointer:e.pointerId,y,f:duel,swept:0,done:false}
});
V.addEventListener('pointermove',e=>{
 const over=pt=>hit.findIndex(b=>pt[0]>=b.x&&pt[1]>=b.y&&pt[0]<=b.x+b.w&&pt[1]<=b.y+b.h);
 const old=over(hover);hover=position(e);
 if(passageWhale)return;
 if(bay){if(e.pointerId===dragID&&bay.pointer===e.pointerId)bayPoint(e.pointerId,...hover);if(over(hover)!==old)invalidate();return}
 if(lesson?.waitGrip?.key===e.pointerId){
  if(play==='sail'||play==='drop')chumSwipe(e.pointerId,...hover)
  if(play==='sail')slideSilver(e.pointerId,...hover);
  const origin=lesson.waitGrip.easy;
  if(origin&&Math.hypot(hover[0]-origin.x,hover[1]-origin.y)>=56)lesson.waitGrip.easy=null;
  lesson.waitGrip.x=hover[0];lesson.waitGrip.y=hover[1]
  if(play==='bite')snapSet(e.pointerId,...hover);
 }
 if(cove&&!paused&&e.pointerId===dragID)sightPointer(e.pointerId,...hover,false);
 moveLanding(e.pointerId,hover[0]);
 if(play==='fight'&&lesson?.input===e.pointerId){
  lesson.handAt={x:hover[0],y:hover[1]};turnFinger(e.pointerId,...hover)
 }
 if(!scullMove(e.pointerId,...hover))drawFinger(e.pointerId,hover[0],hover[1]);
 haulMotion(e,hover[1]);if(over(hover)!==old)invalidate()
});
for(let key of ['pointerup','lostpointercapture','pointercancel'])V.addEventListener(key,e=>{if(e.pointerId===dragID){if(passageWhale){whaleOff(passageWhale,e.pointerId,key==='pointerup');dragID=null;return}if(bay){bay.pointer=null;dragID=null;return}if(key==='pointerup'&&pinRelease(e.pointerId)){dragID=null;return}if(key==='pointerup')letRun(e.pointerId);else{if(duel?.invite)duel.invite=null;if(cove?.trail&&cove.drag?.tagged===3)cove.trail.streak=false}endLanding(e.pointerId,key==='pointerup');dragID=null;up()}});
window.addEventListener('keydown',e=>{
 if(!visible())return;
 if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;
 let k=e.code;invalidate();unlock();
 if(/^(Space|Enter|Arrow(Left|Right|Up|Down)|Digit[123]|Key[ADWEL])$/.test(k))lastControl='keys';
 if(['Space','ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Enter'].includes(k))e.preventDefault();
 if(passageWhale){whaleKey(passageWhale,k);return}
 if(journal&&!bay&&!cove&&!rubbing&&!folio&&!paused&&/^Digit[1-9]$/.test(k)){
  lastControl='keys';shown=Number(k.at(-1))-1;hit=[];return
 }
 if(k==='KeyW'&&(journal&&shown>=0||!journal&&play==='won'&&duel?.surfaced)){
  showBreach(journal?ports[tab].fish[shown]:selected);return
 }
 if(bay){bayKey(k);return}
 if((k==='Escape'||k==='KeyU'||k==='KeyH')&&performance.now()<bayExitAt)return;
 if(k==='Enter'&&journal&&shown>=0&&!rubbing&&!folio&&!bay&&!paused){fishFromBook(k);return}
 if(k==='KeyQ'&&canChangeTide()){changeTide();return}
 if(k==='KeyC'&&play==='title'&&!cove&&!vista&&!paused&&!journal&&!chart&&!rubbing&&!folio&&!pageMap&&!challenges){lastControl='keys';switchControl(!tapMode);return}
 if(k==='KeyU'&&(!journal||shown<0)&&!cove&&!paused&&!folio&&!rubbing&&!challenges&&!vista&&!chart&&!pageMap&&!mission&&!crossing&&(journal||play==='title'||play==='won'&&age>=.52)){
  openBay(journal?tab:site);return
 }
 if(folio){folioKeyDown(k);return}
 if(k==='KeyL'&&play==='won'&&lesson?.reef&&!journal&&!rubbing&&!chart&&!paused&&pathReady()){startTidepath();return}
 if(cove&&!paused&&k!=='KeyM'&&k!=='KeyP'){sightInput(k);return}
 if(cove&&paused&&k!=='KeyP'&&k!=='Escape'&&k!=='KeyM')return;
 if(!cove&&play==='title'&&k==='KeyD'&&!rubbing&&!paused&&!journal&&!pageMap&&!chart&&!vista&&!challenges){openCove();return}
 if(!paused&&!rubbing&&!journal&&!chart&&!vista&&!pageMap&&!challenges&&k==='KeyL'&&(play==='title'||play==='won'&&age>=.52)){openFolio();return}
 if(rubbing){
  if(k==='KeyJ'&&rubbing.chum){castAgain(k);return}
  if(k==='KeyT'&&rubbing.silver){toggleTwin();return}
  if(k==='KeyY'&&rubbing.silver){replaySilver(k);return}
  if(k==='KeyI'&&rubbing.wake){const id=giantGoal(rubbing.index).id;closePrint();openPrint(id);return}
  if(['Escape','Enter','Space','KeyI'].includes(k))closePrint();
  else if(k==='KeyS')savePrint();
  else if(k==='KeyB'&&!rubbing.pair&&!rubbing.silver&&!rubbing.chum)racePrint();
  return
 }
 if(k==='KeyK'&&!paused&&!bay&&!folio){
  if(journal&&shown>=0)openPairPrint(ports[tab].fish[shown]);
  else if(!journal&&play==='won'&&age>=.52&&duel?.paired)openPairPrint(selected);
  return
 }
 if(!paused&&k==='KeyI'){
  if(journal&&shown>=0)openPrint(ports[tab].fish[shown]);
  else if(!journal&&play==='won'&&age>=.52)openPrint(selected);
  return
 }
 if(!paused&&!journal&&!pageMap&&!chart&&!vista&&k==='KeyG'){
  if(play==='title')beginLesson(giantGoal());
  else if(play==='won'&&lesson&&age>=.52)chasePrint(k);
  return
 }
 if(k==='KeyJ'&&!podPhoto&&duetReady()&&!paused&&!journal&&!rubbing&&!chart&&!pageMap&&!challenges&&
   (play==='title'||play==='won'&&age>=.52&&(duel?.wings||duel?.pod))){
  if(!duet)duetOpen();
  return
 }
 if(watchKey(k))return;
 if((play==='title'||play==='won'&&duel?.wings&&age>=.52&&k==='KeyY')&&(k==='KeyO'||k==='KeyY'&&wingsAt())&&!paused&&!journal&&!rubbing&&!chart&&!pageMap&&!challenges&&!vista){
  if(play==='won')reset();
  wingTour(k==='KeyY');return
 }
 if(vista&&k!=='KeyM'){
  if(k==='ArrowLeft'||k==='ArrowRight')swap(k==='ArrowRight'?1:-1);else vista=false;
  return
 }
 if(chart){chartKey(k);return}
 if(challenges&&k!=='KeyM'){
  if(k==='Escape'||k==='KeyH'){challenges=false;return}
  challenges=false
 }
 if(play==='title'&&!journal&&!pageMap&&!paused){
  if(!challenges&&!rubbing&&!chart&&!vista){
   if(inShallows()&&/^Digit[1-3]$/.test(k)){beginShallows(Number(k.at(-1))-1,k);return}
   if(localCatch()<3&&(k==='KeyX'||openWharf&&k==='Escape')){flipWharf();return}
  }
  if(k==='KeyE'&&podCount()){soundTrip();if(lesson?.sounder&&play==='sail')earlyGrip(k);return}
  if(k==='KeyF'){beginHunt();return}
  if(k==='Enter'||k==='Space'){beginLesson();earlyGrip(k);return}
 }
 if(lesson&&!journal&&!paused&&k==='KeyR'&&!['won','release'].includes(play)){restartLesson();return}
 if(k==='KeyV'&&play==='title'&&!journal&&!pageMap&&!paused){chartOpen();return}
 if(pageMap){if(k==='Escape'||k==='KeyH'||k==='KeyT')pageMap=false;else if(k==='Space'||k==='Enter')beginRoute();return}
 if(k==='KeyT'&&!journal&&!paused&&play==='title'){pageMap=true;return}
 if(k==='KeyM'){muted=!muted;unlock();return}
 if(k==='Escape'||k==='KeyP'){if(journal){if(shown!==-1)shown=-1;else toggleBook()}else paused=!paused;up();return}
 if(paused)return;
 if(play==='won'&&!journal&&/^Digit[12]$/.test(k)){steerToFish(Number(k.at(-1))-1,k);return}
 if(k==='KeyF'&&(journal||play==='won')){ternLeave(k);return}
 if(k==='KeyJ'&&journal&&shown>=0){viewChum(ports[tab].fish[shown]);return}
 if(k==='KeyJ'&&play==='won'&&!journal&&duel?.shoal&&age>=.52){viewChum(selected,duel.shoal);return}
 if(k==='KeyY'&&journal&&shown>=0){const id=ports[tab].fish[shown];if(silverMark(id))viewSilver(id);else bookSilver(id,k);return}
 if(k==='KeyY'&&play==='won'&&!journal&&duel?.silver&&age>=.52){viewSilver(selected,duel.twinSheet||duel.silver);return}
 if(k==='KeyZ'&&journal&&shown>=0){wakeTarget(ports[tab].fish[shown]);return}
 if(k==='KeyZ'&&play==='won'&&duel.scrollId!=null&&age>=.52&&!journal){openWake(duel.scrollId);return}
 if(k==='ArrowUp'&&!tapMode&&play==='sail'&&scatterBait())return
 if(k==='ArrowUp'&&!tapMode&&play==='drop'&&takeAmbush())return
 if(k==='ArrowUp'&&!tapMode&&play==='fight'&&onReturn(duel)){liftOnReturn(duel);return}
 if(play==='sail'&&freshWater()&&['ArrowLeft','KeyA','ArrowRight','KeyD'].includes(k)){
  scullKeys.add(k);silverSide(k==='ArrowLeft'||k==='KeyA'?-1:1);return
 }
 if(queuePin(k,720))return;
 if(k==='ArrowUp'&&play==='bite'&&lesson?.waitGrip){snapSet(lesson.waitGrip.key);return}
 if(k==='KeyB'){toggleBook();return}
 if(k==='KeyU'&&journal&&shown>=0&&!crossing){practiceShown();return}
 if(journal){if(k==='ArrowRight'||k==='ArrowLeft'){shown=-1;tab=(tab+(k==='ArrowRight'?1:3))%4}return}
 if(k==='KeyN'&&!crossing&&!mission&&(play==='title'||play==='ready')){sailOut();return}
 if(k==='Space'||k==='Enter')earlyGrip(k);
 if(play==='sail'){
  if(['KeyA','ArrowLeft','KeyD','ArrowRight'].includes(k))act(k==='KeyA'||k==='ArrowLeft'?-1:1);
  if(k==='Space'||k==='Enter')manualStop();
  if(k==='KeyH')reset();return
 }
 if(play==='net'&&netKey(k))return;
 if(play==='fight'&&lesson&&scullKey(k))return;
 if(play==='fight'&&lesson&&k==='ArrowDown'){drawKey();return}
 if(k==='KeyJ'){twitch();return}
 if(crossing&&['nibble','bite','fight','net'].includes(play)&&['KeyR','KeyH'].includes(k)){
  if(k==='KeyH'){up();paused=true}else note('鱼正在咬线   ·   暂停可放弃')
  return
 }
 if(k==='KeyR'&&play!=='title'){if(crossing&&['won','lost','release'].includes(play))atChart();else if(play==='won'||play==='release')voyageReturn();else ready();return}
 if(k==='KeyH'){reset();return}
 if(k==='KeyQ'&&play==='ready'){trophy=null;castHint=null;flavor=(flavor+1)%3;pluck();return}
 if(k==='KeyW'&&play==='ready'){weight=(weight+1)%3;pluck(246);return}
 if(['title','ready'].includes(play)&&['ArrowLeft','ArrowRight'].includes(k)){swap(k==='ArrowLeft'?-1:1);return}
 if(lesson&&(play==='bite'||play==='fight')&&['Space','Enter','KeyA','KeyD','ArrowRight','ArrowLeft'].includes(k))lesson.input=k;
 if(!lesson&&play==='fight'&&duel.burst&&(k==='Space'||k==='Enter'))return;
 if(k==='Space'||k==='Enter'){
  const choosing=play==='won',retry=play==='lost'&&rhythmCast();
  act(duel&&duel.last===-1?1:-1);
  if((choosing&&play==='release')||(retry&&play==='drop'&&!pinAllowed()))earlyGrip(k)
 }
 if(play==='fight'&&['KeyA','KeyD','ArrowRight','ArrowLeft'].includes(k))act(k==='KeyA'||k==='ArrowLeft'?-1:1)
});
window.addEventListener('keyup',e=>{if(passageWhale){whaleOff(passageWhale,e.code,true);return}if(pinRelease(e.code))return;if(cove?.press===e.code)cove.press=null;
 if(e.code==='KeyJ'&&lesson?.repeatBait&&(lesson.waitGrip?.key===e.code||lesson.input===e.code)){letRun(e.code);endLanding(e.code,true);up();return}
 if(e.code==='KeyY'&&lesson?.runBook&&(lesson.waitGrip?.key===e.code||lesson.input===e.code)){letRun(e.code);endLanding(e.code,true);up();return}
 if(e.code==='KeyN'&&lesson?.moonTrip&&(lesson.input===e.code||lesson.waitGrip?.key===e.code)){letRun(e.code);endLanding(e.code,true);up();return}
 if(scullKeys.delete(e.code))return;
 if(cove?.escort?.key===e.code)cove.escort.key=null;
 if(/^Digit[1-3]$/.test(e.code)&&lesson&&(lesson.input===e.code||lesson.waitGrip?.key===e.code)){
  letRun(e.code);endLanding(e.code,true);up();return
 }
 if(cove?.trail?.sweep?.key===e.code)cove.trail.sweep=null;
 if(e.code==='KeyF'&&lesson?.escortBird&&(lesson.input===e.code||lesson.waitGrip?.key===e.code)){letRun(e.code);endLanding(e.code,true);up();return}
 letRun(e.code);endLanding(e.code,true);if(['KeyA','KeyD','Space','Enter','ArrowRight','ArrowLeft'].includes(e.code)||e.code==='KeyE'&&lesson?.sounder&&(lesson.input===e.code||lesson.waitGrip?.key===e.code)||lesson?.reef&&lesson.input===e.code||e.code==='KeyG'&&lesson?.schoolRun&&(lesson.input===e.code||lesson.waitGrip?.key===e.code))up()});
}
const returnHub=$('#returnHub');
// A touch on pause can end over the newly revealed link. Only accept a
// physical click if its own down event began on the link. Keep keyboard access.
let hubDown=false;
document.addEventListener('pointerdown',e=>{hubDown=returnHub.contains(e.target)},true);
document.addEventListener('pointercancel',()=>{hubDown=false},true);
returnHub.addEventListener('click',e=>{
 if(e.detail>0&&!hubDown)e.preventDefault();
 hubDown=false
});
const portalSkin=(()=>{try{return localStorage.getItem('bs_hub_skin')}catch{return null}})();
const online=location.protocol==='https:'||location.protocol==='http:';
if(online)returnHub.href='/hub/?skipLangModal=1'+(['classic','bruno','rauno','sketchbook','cosmos'].includes(portalSkin)?'&skin='+portalSkin:'');
let last=0,acc=0,raf=0,due=0,dirty=true,mounted=false,hostActive=true,pageActive=true,inView=true;
const visible=()=>pageActive&&!document.hidden&&hostActive&&inView;
const moving=()=>lineTrip?.print.still?false:passageWhale?!passageWhale.still:bay?!bay.photo:folio?!folio.shot:!cove?.photo&&!podPhoto&&!rubbing&&!chart&&!paused&&!pageMap&&!journal&&play!=='lost';
const rate=()=>!moving()?0:passageWhale?30:bay?(bay.pointer!=null?60:30):folio||cove?.whale?30:cove?60:play==='title'?24:play==='ready'||play==='won'?30:60;
function queue(){
 // User input always takes the first available frame. A dormant scene has no timer.
 if(!mounted||!visible()||raf)return;
 if(coastTimer){
  if(!dirty)return;
  clearTimeout(coastTimer);coastTimer=0
 }
 // Keep 60 Hz play locked to rAF. At 24/30 Hz arm only the next useful refresh.
 if(!dirty&&due&&rate()<60){
  const delay=due-performance.now()-6;
  if(delay>=6){
   coastTimer=setTimeout(()=>{
    coastTimer=0;
    if(!raf&&visible()&&(dirty||moving()))raf=requestAnimationFrame(frame)
   },delay);
   return
  }
 }
 raf=requestAnimationFrame(frame)
}
let coastTimer=0,harborStrip=null,audioHeld=false;
function invalidate(){dirty=true;queue()}
function disarm(){
 if(raf)cancelAnimationFrame(raf);
 if(coastTimer)clearTimeout(coastTimer);
 raf=coastTimer=last=due=acc=0
}
function quietSea(){
 resonanceQuiet();
 if(music&&!music.paused)music.pause();
 if(soundCtx&&soundCtx.state!=='closed'&&(!audioHeld||soundCtx.state==='running')){
  audioHeld=true;
  soundCtx.suspend().catch(()=>{audioHeld=false})
 }
}
function wakeSea(){
 if(!audioHeld||!visible()||paused||muted)return;
 audioHeld=false;
 // Queue resume even if the previous asynchronous suspend has yet to resolve.
 if(soundCtx&&soundCtx.state!=='closed')soundCtx.resume().catch(()=>{});
 if(music&&music.paused)music.play().catch(()=>{})
}
function suspend(){
 if(lineTrip)lineTrip.clear()
 disarm();if(bay)bay.pointer=null;if(cove)cove.press=null;up();dragID=null;hubDown=false;
 if((cove&&!cove.whale&&!cove.scroll||['sail','drop','fight','bite','nibble','net'].includes(play))&&!journal)paused=true;
 // Discard targets of the old scene as soon as ownership of the screen is lost.
 hit=[];dirty=true;
 if(!visible()||paused||muted)quietSea();
 if(visible())queue()
}
function refresh(){
 const active=visible();
 document.documentElement.toggleAttribute('data-sleep',!active);
 if(!active){suspend();return}
 // JS can receive the first click before the next rAF. Rebuild the *paused*
 // hit map now, on the same task as making the page visible. Never auto-unpause.
 disarm();dirty=true;
 if(mounted&&paused){
  paint(0,true);dirty=false
 }else{
  wakeSea();queue()
 }
}
window.addEventListener('blur',suspend);
window.addEventListener('pagehide',()=>{pageActive=false;refresh()});
window.addEventListener('pageshow',()=>{pageActive=true;refresh()});
window.addEventListener('resize',invalidate);
document.addEventListener('visibilitychange',refresh);
window.addEventListener('message',e=>{
 if(window!==parent&&e.source===parent&&e.origin===location.origin&&e.data?.type==='BITSOUL_HOST_VISIBILITY'&&typeof e.data.active==='boolean'){
  if(hostActive!==e.data.active){hostActive=e.data.active;refresh()}
 }
});
if(window!==parent&&'IntersectionObserver' in window)new IntersectionObserver(entries=>{
 const e=entries[entries.length-1];
 if(e&&inView!==e.isIntersecting){inView=e.isIntersecting;refresh()}
}).observe(V);

// The gulls stay within y=0..255. The harbor guide has a separate patch.
// Preserve the original full-resolution title ink and put birds behind it.
// The actual sea is a separate live WebGL layer and still draws every frame.
// A pod surfaces in the wake after three steady landings. The mass centre
// follows a ballistic arc above the surface. The head, tail stock and
// flukes pitch into the water in sequence. Body coordinates are centimetres.
let podPhoto=null,podFrame=null,podCue=-1;
function dolphinShape(bend,beat,sky){
 // Local stations follow the peduncle. The skull stays rigid while the
 // lumbar spine flexes, and the two flukes foreshorten as a single foil.
 const a=1-.54*abs(bend),tip=16*bend+6*beat,roll=.66*bend-.34*beat;
 const y=x=>x<0?.00258*x*x*a+(x< -45?tip*((x+45)/69)**2:0):a*(x<70?.00133*x*x:.278*x-12.9);
 const book=dolphinShape.book||(dolphinShape.book=[
  ['#fff3cf','#c4c0ba','#657789','#172d42','#5d9c9c','#edd9c2'],
  ['#fffcee','#d5e3e8','#6e91a4','#142f46','#559eaa','#e2f3e6'],
  ['#ffe4af','#deab9e','#79697a','#212c47','#648e91','#f8c8a4'],
  ['#d1ffff','#8cccdc','#427497','#091c36','#448d99','#a4dad6']
 ].map(tones=>({tones,washes:new Map})));
 const plate=book[sky],[sun,silver,slate,deep,tide,shell]=plate.tones;
 const pigments=dolphinShape.ink||(dolphinShape.ink=new Map);
 // Only the frame of reference moves. The paint is local and can be
 // shared across the live view, the reflection and the souvenir print.
 function linear(id,...stops){
  return plate[id]||(plate[id]=grad(...stops))
 }
 function dab(d,c){
  let p=pigments.get(d);
  if(!p){p=new Path2D(d);pigments.set(d,p)}
  C.fillStyle=c;C.fill(p)
 }
 // A transparent ellipse of reflected light under a clipping path.
 function pool(x,h,w,r,tilt,c,k){
  C.save();C.translate(x,h);C.rotate(tilt);C.scale(w,r);
  let g=plate.washes.get(c+k);
  if(!g){
   g=C.createRadialGradient(0,0,0,0,0,1);
   g.addColorStop(0,c+k);g.addColorStop(1,c+'00');plate.washes.set(c+k,g)
  }
  C.fillStyle=g;C.fillRect(-1,-1,2,2);C.restore()
 }
 function rib(col,x,h,...stops){
  const p=new Path2D;p.moveTo(x,h+y(x));
  for(let i=0;i<stops.length;i+=6){
   const u=stops[i],v=stops[i+2],w=stops[i+4];
   p.bezierCurveTo(u,stops[i+1]+y(u),v,stops[i+3]+y(v),w,stops[i+5]+y(w))
  }
  p.closePath();if(col){C.fillStyle=col;C.fill(p)}
  return p
 }
 // Swept outer tips and notch. A trace of sea shows on the turned face.
 C.save();C.translate(-109,8+y(-109));C.rotate(-.42*a-.46*bend+.14*beat);
 C.scale(1,.9+.2*roll);
 dab('M7 -4 C-6 -13 -29 -21 -37 -13 C-38 -11 -33 -13 -26 -9 Q-16 -4 -20 .8 Q-10 3 6 0Z',linear('backFluke',-12,-16,-17,0,silver,slate,deep));
 dab('M6 -4 C-15 -14 -25 -17 -36 -13 C-27 -18 -11 -14 6 -4',sun+'b5');
 dab('M4 -4 C-8 -3 -13 -2 -19 1 C-24 7 -36 13 -41 16 Q-44 18 -39 18 C-20 18 -3 13 5 3Z',linear('nearFluke',-19,1,-13,17,deep,slate,deep,tide));
 dab('M4 3 Q-11 14 -36 17 Q-10 16 4 3 M-5 2 Q-18 3 -28 11 Q-14 4 -5 2',tide+'a6');
 dab('M4 1 C-4 1 -12 2 -21 6 Q-11 2 4 3',silver+'6d');C.restore();
 // Far pectoral fin, visible below the belly when the animal rolls.
 C.save();C.translate(61,12+y(61));C.rotate(-.26+.34*roll);C.scale(.76,.806+.22*roll);
 dab('M-16 1 C-17 20 -20 20 -27 29 C-32 35 -28 36 -21 33 C-7 28 4 16 5 3Z',linear('flipper',-17,10,-8,26,deep,'#0e2436',tide));C.restore();

 // The dorsal fin sits behind the ribcage. A hooked top and a rounded
 // shoulder leave room for the glancing light to turn over the leading edge.
 C.save();
 const arch=rib(linear('fin',-31,-54,-20,-17,slate,deep,deep,slate),-45,-15,
  -27,-22,-24,-24,-25,-34, -26,-42,-37,-49,-44,-49,
  -49,-49,-46,-53,-41,-54, -17,-59,-9,-31,12,-29,
  25,-28,28,-22,36,-20, 14,-10,-19,-8,-45,-15);
 C.clip(arch);
 pool(-30,-47,21,10,.14,silver,'80');
 rib(silver+'53',-44,-53,-13,-57,-16,-25,14,-27,-15,-26,-9,-54,-44,-53);
 rib(sun+'ba',-46,-51,-32,-63,-18,-49,-10,-43,-19,-48,-33,-58,-46,-51);C.restore();

 const body=rib(null,-113,8,-110,2,-96,-1,-78,-6,-50,-15,-32,-27,-1,-29.1,
   19,-30.6,53,-25.8,74,-24.7,90,-24.7,106,-20.7,111,-9,
   113,-5,113,-3.65,116,-3.72,123,-3.86,134,-3.4,136.8,.1,
   138.4,1.2,137,2,138,2.4,141.6,4.6,138.8,8,132,9.5,
   121,11.6,117,11.4,108,14.5,93,21,81,22,68,24,
   38,29.1,15,31,-7,26,-32,21,-45,16,-66,13,
   -86,10,-97,13,-108,12,-111,11.7,-114,10,-113,8);
 C.save();C.clip(body);
 // An off-axis elliptical sky dome follows the arched back, with the
 // warm reflected beach light on the underside separated by a cool core.
 C.save();C.translate(11,83);C.scale(1.69+.69*(1-a),1);
 if(!plate.dome){
  plate.dome=C.createRadialGradient(0,0,53,0,0,117);
  for(const [j,c] of [[0,shell],[.1,tide],[.31,'#315568'],[.46,deep],[.566,deep],[.806,slate],[.89,silver],[.963,deep],[1,sun]])
   plate.dome.addColorStop(j,c)
 }
 C.fillStyle=plate.dome;C.fillRect(-93,-122,190,108);C.restore();
 pool(-102,6+y(-102),57,21,-.5*a-.43*bend,deep,'ff');
 pool(-89,3+y(-89),38,9,-.46*a-.31*bend,slate,'d2');
 pool(-24,-3,41,23,-.68,slate,'87');
 pool(59,-4+y(59),66,27,.35,slate,'a3');

 rib(linear('belly',3,7,0,34,tide+'05',shell+'55',shell+'bd'),-104,11,
  -52,3,-27,17,-5,11,19,7,28,1,50,7,83,15,86,2,110,4,
  119,4,124,5,141,1,152,20,102,27,19,40,-36,31,-80,17,-104,11);
 pool(67,13+y(67),58,18,.15*a,shell,'bb');

 rib(tide+'66',-53,14,-19,15,-8,25,22,18,4,24,-31,17,-53,14);
 rib(tide+'44',-88,8,-53,8,-2,0,24,4,-8,5,-42,10,-88,8);
 rib(tide+'35',-67,6,-28,-3,12,12,42,8,15,15,-31,2,-67,6);
 rib(tide+'73',-106,11,-86,5,-54,11,-38,15,-59,13,-91,9,-106,11);
 rib(sun+'5e',-32,20,-4,27,25,20,46,22,29,23,0,28,-32,20);
 pool(-29,-18+y(-29),28,9,-.35,deep,'c7');
 pool(3+26*bend,-21,50,5,.025,sun,'9b');
 rib(silver+'40',-53,-13,-23,-21,-1,-14,16,-21,-8,-11,-29,-19,-53,-13);
 rib(silver+'28',-20,-12,6,-16,24,-22,53,-16,36,-19,22,-18,-20,-12);
 rib(silver+'46',8,-24,23,-28,45,-17,76,-21,66,-16,37,-24,8,-24);
 rib(silver+'a1',-100,2,-57,-13,-33,-29,3,-28,-35,-24,-49,-13,-100,2);
 rib(sun+'ad',-86,-2,-50,-17,-31,-27,-4,-29,-38,-23,-53,-14,-86,-2);
 rib(sun+'ef',-8,-28,12,-31,36,-27,62,-25,38,-26,19,-29,-8,-28);
 // A short traveling glint tracks pitch, with no fixed white outline.
 const p=19+25*bend,r=-23+1.8*beat;
 C.save();C.translate(p,y(p)+r);C.rotate(.05+.17*bend);
 dab('M-27 1 C-20 -.1 -9 -1 -3 -1 L2 -.44 Q-11 .5 -27 1 M-7 1 Q1 -.3 11 .2 L16 1 L10 .7 Q4 .9 -7 1 M19 .1 L23 -.3 L30 .7 L24 .57',sun+'dc');
 dab('M-12 .4 L-2 .6 Q-8 2 -12 .4 M6 -1.1 L13 -1.1 L18 -.2 L10 -.3 M26 1 L35 1.7 L32 2.3',sun+'b0');C.restore();

 // Rounded melon, short beak and lower jaw that projects just past it.
 C.save();C.transform(1,.278*a,0,1,0,-12.9*a);
 pool(96,-4,36,20,.11,deep,'e2');
 pool(91,-21,19,7,.26,silver,'b5');
 pool(105,11,39,14,-.23,shell,'f4');

 dab('M74 -24.1 Q101 -26 110 -11 C100 -23 89 -21 74 -24.1 M88 -19 Q97 -20 104 -14 Q97 -18 88 -19',sun+'c8');
 dab('M72 -22.7 Q78 -25 82 -23 Q79 -22.1 72 -22.7',deep+'b5');
 dab('M96 3 C106 2 112 -2 114 -5 Q130 -5 138 1 Q137 3 121 3 Q108 2 96 3',linear('lip',112,-4,113,4,silver+'55',slate+'a4',deep+'80'));
 dab('M114 -3.4 Q130 -4 136 0 Q124 -2.7 114 -3.4',sun+'b8');
 pool(128,8,38,13,-.18,tide,'92');
 dab('M91 10 C108 1 126 7 139 2 Q135 11 114 7 Q99 6 91 10',shell+'96');
 dab('M100 4.2 C108 0 122 5.6 138 1.2 C130 6 108 2 100 4.2',deep);
 dab('M119 5.6 Q131 5 139 3 Q133 6 119 5.6',sun+'c8');
 pool(92,1,14,7,-.11,deep,'fd');
 dab('M86 2 Q90 -2 96 -.9 Q91 -1 86 2 M90 4 Q93 4 96 2 Q94 5 90 4',silver+'5b');
 oval(92.4,.9,2.35,1.5,'#061421',0,-.16);
 oval(93,.05,.65,.32,sun+'c8');C.restore();
 // Short contact shadow at the near shoulder.
 pool(39,13+y(39),23,11,-.36,deep,'b8');C.restore();
 C.save();C.translate(54,8+y(54));C.rotate(.08+.15*beat-.13*bend);C.scale(1,.98-.2*roll);
 dab('M10 3 C12 20 -10 38 -30 40 Q-36 40 -32 35 C-20 24 -14 13 -14 7 Q-13 -5 3 -3 Q9 -1 10 3',
  linear('arm',-4,-2,8,40,deep+'00',deep+'b6',slate,deep,deep));
 dab('M10 6 C7 20 -12 36 -31 39 Q-7 36 10 6 M-18 17 Q-19 23 -31 35 Q-20 25 -18 17',silver+'c4');
 dab('M7 12 Q-4 27 -24 34 Q-5 30 7 12',tide+'8b');
 dab('M-9 8 Q-9 17 -22 28 Q-4 18 -9 8',tide+'35');
 C.restore()
}
function splashFold(x,y,k,age,entry,dir,large=false){
 // Arrival and departure have different impulses. Wings use the same
 // interface but just disturb the first few centimetres of water.
 const life=large?1.56:1.08;
 if(age<0||age>=life)return;
 const p=podWaterTones(),a=cl(age/life),size=large?1:.63;
 const gain=gripEase(age,0,large?.091:.064)*(1-gripEase(a,.51,1));
 const swell=sin(x*.028+y*.07+age*2.8);
 const time=age/(large?1:.74);
 const radius=24+sqrt(time)*(entry?128:137);
 const phase=t*2.47+x*.012;
 C.save();C.translate(x,y);C.scale(dir*k*size,k*size);
 C.globalAlpha*=gain;
 const alpha=C.globalAlpha;
 // Aerated water rolls back over a darker trough. Keep the rim narrow
 // on the far side and catch more of the light along the near side.
 const slide=(entry?46:27)*time;
 C.save();C.translate(slide,0);C.transform(radius/133,.031*swell,.18*cos(phase),.7+sqrt(time)*.32,0,0);
 C.globalAlpha*=.78-.35*a;
 const bed=C.createRadialGradient(5,0,1,5,0,143);
 bed.addColorStop(0,p[0]+'a4');bed.addColorStop(.57,p[1]+'72');bed.addColorStop(1,p[1]+'00');
 C.save();C.scale(1,.205);C.fillStyle=bed;C.fillRect(-145,-145,295,290);C.restore();
 const forms=splashFold.forms||(splashFold.forms=[
  new Path2D('M-169 4 C-124 -19 -80 -17 -34 -14 Q-102 -11 -124 2 Q-151 1 -169 4 M-70 -7 Q-12 -17 50 -9 Q-26 -11 -70 -7 M60 -14 Q137 -13 171 5 Q128 -10 60 -14Z'),
  new Path2D('M-125 1 Q-108 7 -53 4 Q-86 10 -34 11 C33 16 70 9 92 5 Q74 12 48 13 Q92 16 128 4 Q89 26 -13 18 Q-87 17 -125 1Z'),
  new Path2D('M-142 5 Q-124 13 -88 15 Q-102 17 -72 20 Q-127 16 -142 5 M-20 23 Q30 27 87 18 Q40 29 -20 23 M102 17 Q139 12 153 7 Q148 12 102 17Z'),
  new Path2D('M-115 -3 Q-70 -13 -20 -4 Q-56 -6 -59 -2 Q-29 4 6 0 Q-18 9 -67 3 Q-90 -3 -115 -3 M-11 -3 Q43 -15 92 -2 Q65 -6 56 -2 Q71 0 111 0 Q80 7 20 3 Q55 2 40 -3 Q28 -6 -11 -3Z')
 ]);
 C.fillStyle=p[2]+'5a';C.fill(forms[0]);
 C.translate(0,2*sin(phase));
 C.fillStyle=p[0]+'93';C.fill(forms[1]);
 C.translate(0,-2.9);
 C.fillStyle=p[2]+'82';C.fill(forms[1]);
 C.fillStyle=p[3]+'ac';C.fill(forms[2]);
 C.translate(5*cos(phase*1.31),0);C.fillStyle=p[3]+'83';C.fill(forms[3]);
 const lace=splashFold.lace||(splashFold.lace=[
  new Path2D('M-141 4Q-119 -6 -93 -7Q-112 -3 -109 -2Q-124 -2 -141 4 M-96 3Q-85 -3 -54 -2L-71 0Q-66 3 -52 2Q-69 6 -81 2Q-86 0 -96 3 M-72 -6Q-50 -12 -30 -9L-51 -8L-46 -6 Q-60 -8 -72 -6 M-45 5Q-6 2 9 10Q-6 9 -14 11Q-10 7 -45 5 M22 10Q71 9 110 -1Q82 10 49 11Q56 8 22 10 M49 0Q64 -3 76 -1Q67 2 49 0 M118 -1Q123 -4 146 0Q137 1 118 -1Z'),
  new Path2D('M-163 2Q-139 9 -106 10Q-90 9 -57 15Q-115 10 -108 14Q-129 10 -163 2 M-97 16Q-76 17 -46 24Q-62 24 -97 16 M-24 18Q20 21 47 17Q13 23 -24 18 M77 14Q100 13 123 6Q101 15 77 14 M136 2Q111 -7 76 -6Q105 -10 136 2Z')
 ]);
 C.fillStyle=p[3];C.translate(-4*swell,2*cos(phase));C.fill(lace[0]);
 C.translate(9*sin(phase),1.3);C.fill(lace[1]);
 C.restore();
 // An oblique sheet climbs with the flukes. At re-entry a lower crown
 // spreads in front and a narrow jet rises where the cavity closes.
 const sec=time-(large?(entry?.035:.096):0);
 if(sec>0){
  const duration=entry?.69:.83,life=cl(sec/duration);
  const scale=large?1:.76;
  const foam=gripEase(life,0,.12)*(1-gripEase(life,.75,1));
  if(foam>0){
   const sheet=splashFold.sheet||(splashFold.sheet=[
    new Path2D('M-46 3 Q-22 -5 -12 -33 Q-5 -57 -10 -75 Q-5 -74 -1 -59 Q4 -43 9 -61 Q18 -58 18 -76 Q24 -61 16 -44 Q17 -39 27 -49 Q24 -39 36 -56 Q33 -43 27 -34 Q18 -19 27 -25 Q27 -20 37 -22 Q35 -14 56 -4 L42 1 Q20 7 -46 3Z'),
    new Path2D('M-27 -3 C-6 -18 -5 -39 -9 -71 Q0 -65 -2 -46 Q1 -37 2 -27 Q3 -15 16 -8 Q-1 -17 -9 -7Z M4 -32 Q19 -51 18 -71 Q22 -59 16 -47 Q6 -32 15 -18 Q8 -22 4 -32 M21 -35 Q27 -40 35 -53 Q29 -33 24 -32 Q20 -28 27 -19 Q18 -25 21 -35Z'),
    new Path2D('M-52 4 Q-27 0 -20 -13 Q-23 -4 -16 -5 Q2 -14 -4 -34 Q4 -29 9 -17 Q12 -9 20 -12 Q21 -17 18 -22 Q30 -6 43 -8 Q54 -6 65 0 C37 0 23 8 4 5 C-26 2 -39 5 -52 4Z'),
    new Path2D('M-36 2 Q-17 -1 -13 -5 Q-9 -9 -2 -7 Q15 -9 9 -17 Q21 -12 17 -7 Q22 -5 34 -6 Q28 -3 45 -1 Q4 -4 -2 2 Q-12 0 -36 2Z')
   ]);
   const wash=grad(0,-73,0,4,p[3]+'9f',p[2]+'87',p[1]+'c3',p[0]+'92');
   for(let j=0;j<2;j++){
    const v=cl(life*(j?1.18:1));
    if(v>.99)continue;
    const side=j?-1:1;
    const h=scale*4*v*(1-v)*(entry?(j?1.04:.69):(j?.53:.98));
    C.save();C.globalAlpha*=foam*(j?.77:.94);
    C.translate(side*(12+v*24)+(entry?17:38)*v,1);
    C.transform(side*(.23+1.08*v),0,-side*(entry?.83:.53)*v-(entry?0:.18)+.046*swell,h,0,0);
    C.fillStyle=wash;C.fill(sheet[0]);C.fillStyle=p[3]+'af';C.fill(sheet[1]);
    C.fillStyle=p[2]+'9e';C.fill(sheet[2]);C.fillStyle=p[3]+'d6';C.fill(sheet[3]);
    const spray=splashFold.spray||(splashFold.spray=new Path2D('M-14 -71 Q-21 -77 -20 -84 Q-14 -81 -14 -71 M12 -75 Q13 -80 17 -84 Q18 -80 12 -75 M28 -62 Q29 -68 35 -72 Q34 -64 28 -62 M35 -47 Q38 -53 44 -52 Q42 -47 35 -47 M-20 -28 Q-22 -36 -16 -40 Q-17 -34 -20 -28 M-8 -18 Q-6 -21 -4 -19 L-6 -14Z'));
    C.translate(4*sin(life*3+j),-6*sin(life*4+j+1));C.fillStyle=p[3]+'bc';C.fill(spray);
    C.restore()
   }
   C.globalAlpha=alpha*foam;
   C.save();C.translate(15*life,4);C.scale(.6+life*.91,.39+.36*(1-life));
   C.fillStyle=p[2]+'de';C.fill(sheet[2]);C.fillStyle=p[3];C.fill(sheet[3]);C.restore()
  }
 }
 C.restore()
}
function podWaterTones(){
 const table=podWaterTones.table||(podWaterTones.table=[
  ['#06333f','#0f7478','#9ce4d8','#fff0ce','#28565d'],
  ['#063648','#11848b','#a1efea','#f6fff6','#297888'],
  ['#211e44','#435583','#a8b2d0','#ffd4a5','#3a3656'],
  ['#030f25','#1c5378','#64cdd5','#cdf4ff','#142f50']
 ]);
 return table[site]
}
function podWaterImage(bend,beat,lift,bank,phase,peek){
 // Project a second, moving profile through the sloping wave facets.
 // The reflected eye and mouth are smaller than a ripple. Keep only
 // the mass, flukes, dorsal and pectoral planes in this pass.
 const p=podWaterTones(),cs=cos(bank),sn=sin(bank),flex=1-.54*abs(bend);
 const tip=16*bend+6*beat;
 const depth=cl((lift+160)/210);
 C.save();C.beginPath();C.rect(-226,0,452,246);C.clip();
 const spread=abs(sn)*28;
 C.save();C.translate(-13*sn,10+cl(lift,0,245)*.135);
 C.scale(1,.15+.035*depth);
 const ink=C.createRadialGradient(0,0,1,0,0,164-spread);
 ink.addColorStop(0,p[0]+'93');ink.addColorStop(.53,p[0]+'5c');ink.addColorStop(1,p[0]+'00');
 C.fillStyle=ink;C.fillRect(-172,-172,344,344);C.restore();
 const hull=podWaterImage.hull||(podWaterImage.hull=[
  -110,7,-143,-8,-131,6,-144,21,-104,13,-60,10,-13,20,20,25,27,40,53,27,79,22,100,18,124,7,139,5,136,1,108,-4,94,-17,66,-22,14,-29,-10,-29,-27,-53,-43,-55,-25,-29,-51,-14,-90,1
 ]);
 const opacity=C.globalAlpha;
 for(let pass=0;pass<2;pass++){
  if(pass===0&&lift<-129||pass===1&&lift>153)continue;
  const sub=pass===1;
  const image=new Path2D();
  const ratio=sub?.67:-.57;
  let firstX,firstY,lastX,lastY,startX,startY;
  for(let i=0;i<hull.length;i+=2){
   const next=(i+2)%hull.length;
   const split=peek?1:3;
   for(let j=0;j<split;j++){
    const q=j/split,x=mix(hull[i],hull[next],q);
    const z=mix(hull[i+1],hull[next+1],q)+flex*(x<0?.00258:.00133)*x*x+(x<-45?tip*((x+45)/69)**2:0);
    const tx=x*cs-z*sn,ty=(x*sn+z*cs-lift)*ratio;
    const wave=sin(.074*tx+phase-.142*ty),swell=sin(.038*tx-1.41*phase+.104*ty);
    const u=tx+9*wave+5*swell,v=ty+wave*4+swell*6;
    if(i||j){
     const a=.5*(lastX+u),b=.5*(lastY+v);
     if(startX===undefined){image.moveTo(a,b);startX=a;startY=b}
     else image.quadraticCurveTo(lastX,lastY,a,b)
    }else{firstX=u;firstY=v}
    lastX=u;lastY=v
   }
  }
  image.quadraticCurveTo(lastX,lastY,.5*(lastX+firstX),.5*(lastY+firstY));
  image.quadraticCurveTo(firstX,firstY,startX,startY);image.closePath();
  C.save();C.clip(image);
  const mid=-lift*ratio;
  C.globalAlpha=opacity*(sub?.36*(1-depth*.42):.25);
  const tone=sub?p[4]:grad(sn*25,mid-25*cs,-sn*25,mid+cs*25,p[2]+'d5',p[4],p[0],p[0]+'72');
  C.fillStyle=tone;C.fillRect(-220,0,440,246);
  C.globalAlpha=opacity*(sub?.29:.57);
  const extent=29+abs(sn)*77;
  for(let j=-5;j<=5;j++){
   const l=phase+j*1.49,z=mid+j*extent*.191+sin(l)*3;
   if(z< -17)continue;
   const w=151+13*cos(l*1.7),sl=11*sin(1.65*l),r=10*cos(l*1.84);
   C.beginPath();C.moveTo(-w,z+sl);
   C.bezierCurveTo(-78,z+sl+r,-86,z-6,7,z+r*.47);
   C.bezierCurveTo(85,z+r*.64,95,z-1.6*sl,w,z+sl*.6);
   C.bezierCurveTo(86,z-sl+7,55,z+r*.54+8,11,z+r*.61+4);
   C.bezierCurveTo(-72,z+3,-89,z+sl+r+7,-w,z+sl);
   C.fillStyle=j===1?p[2]+'65':j%3===0?p[0]+'d2':tone;C.fill()
  }
  C.restore()
 }
 C.restore()
}
function podWakePoint(u,half,speed,dir,x,edge=0){
 // The same dorsal curvature and two hinges as the live animal.
 const bank=Math.atan2(981*u,speed),bend=cl(-u*2.62,-1,1),beat=sin(u*12+dir*.25);
 const f=1-.54*abs(bend),tip=16*bend+6*beat;
 let offset=x,z=(x<0?.00258:.00133)*x*x*f+(x<-45?tip*((x+45)/69)**2:0)+(x<0?8:4);
 if(x<-109){
  const angle=-.42*f-.46*bend+.14*beat,k=cos(angle),s=sin(angle);
  edge*=.9+.2*(.66*bend-.34*beat);
  offset=-109+(x+109)*k-edge*s;
  z=8+30.65*f+.86*tip+(x+109)*s+edge*k
 }
 return {x:speed*u+offset*cos(bank)-z*sin(bank),y:offset*sin(bank)+z*cos(bank)-490.5*(half*half-u*u)}
}
function podWakeEvents(air,speed,dir){
 const map=podWakeEvents.map||(podWakeEvents.map=new Map());
 const code=speed*10000+round(air*1000)*2+dir;
 if(map.has(code))return map.get(code);
 const half=.5*air;
 const solve=(out,x,z=0)=>{
  let l=out?-half-.37:0,r=out?0:half+.36;
  for(let j=0;j<13;j++){
   const u=(l+r)*.5;
   if((podWakePoint(u,half,speed,dir,x,z).y<0)===out)r=u;else l=u
  }
  const u=(l+r)*.5;
  return {u,x:podWakePoint(u,half,speed,dir,x,z).x}
 };
 const event=[solve(true,139),solve(true,-150,17),solve(false,139),solve(false,-150,17)];
 map.set(code,event);return event
}
function podWashTrail(u,half,speed,dir,exit,k){
 if(u<exit||u>exit+.68)return;
 const p=podWaterTones(),life=u-exit;
 const gain=gripEase(life,0,.064)*(1-gripEase(life,.15,.61)),alpha=C.globalAlpha;
 // Each rim sheds a narrow rill. The sheet thins from the centre and
 // separates into a few heavier beads as the wet flukes move away.
 for(let j=0;j<(k<.55?1:2);j++){
  const end=min(u,exit+.426),radius=j?3.3:4.8;
  const gap=gripEase(life,.057,.30);
  const arc=a=>{
   const s=end-a,dt=u-s,z=j?-12:16;
   const q=podWakePoint(s,half,speed,dir,j?-145:-149,z);
   q.x+=dt*speed*(j?.21:.39)-u*speed;
   q.y+=dt*(.34*981*s+490.5*dt+41+17*j);
   return q
  };
  const last=min(.39,end-exit);
  let at=0;
  for(let i=0;i<6&&at<last;i++){
   const step=(.033+.018*i)*(j?.87:1.12);
   const span=step*(1-gap*(i?.69-.16*cos(i*3.13+j):.19));
   const a=arc(at),b=arc(min(last,at+.39*span)),c=arc(min(last,at+span));
   const width=radius*(.78+.19*cos(i*1.7-j))*(1-.53*gap);
   const taper=gap*cl(1-(i?5.6:9)/max(1,Math.hypot(c.x-a.x,c.y-a.y)));
   b.x=mix(b.x,a.x,taper);b.y=mix(b.y,a.y,taper);
   c.x=mix(c.x,a.x,taper);c.y=mix(c.y,a.y,taper);
   const fade=gripEase(last-at,0,.026);
   C.globalAlpha=alpha*gain*fade*(j?.68:.93);
   C.beginPath();C.moveTo(a.x,a.y);C.quadraticCurveTo(b.x+width*1.45,b.y,c.x,c.y);
   C.quadraticCurveTo(b.x-width,b.y,a.x,a.y);
   C.fillStyle=p[2]+'cb';C.fill();C.lineWidth=.85;C.strokeStyle=p[3]+'bd';C.stroke();
   if(i>0&&i%2===j){
    C.globalAlpha*=gap;
    oval(c.x+width*3,c.y-2,.96,2.16,p[3],0,.36)
   }
   at+=step
  }
 }
 C.globalAlpha=alpha
}
function porpoise(x,y,k,u,air,speed,dir,peek){
 const half=air*.5,g=981;
 const cut=(peek?2.5:5.2)*sin(2.9*t+x*.001),surface=y+cut;
 const lift=.5*g*(half*half-u*u),bank=Math.atan2(g*u,speed);
 const above=lift>52;
 const centre=x+u*speed*k*dir;
 if(u< -half-.29||u>half+1.56)return false;
 const opacity=cl((lift+128)/86);
 const bend=cl(-u*2.62,-1,1),beat=sin(u*12+dir*.25);
 const p=podWaterTones(),phase=2.6*t+x*.018;
 const [nose,tail,dive,seal]=podWakeEvents(air,speed,dir);
 const entry=u>0,first=entry?dive:nose,last=entry?seal:tail;
 const crossing=cl((u-first.u)/(last.u-first.u));
 const locus=mix(first.x,last.x,crossing);
 const touch=gripEase(crossing,0,.24)*(1-gripEase(crossing,.79,1));
 const water=locus-u*speed;
 C.save();
 if(opacity>0){
  C.save();C.translate(centre,surface);C.scale(k*dir,k);
  C.globalAlpha*=opacity;
  podWaterImage(bend,beat,lift,bank,phase,peek);
  C.restore()
 }
 const outX=mix(nose.x,tail.x,cl((u-nose.u)/(tail.u-nose.u)));
 splashFold(x+outX*k*dir,surface,k,u-nose.u,false,dir,true);
 if(opacity>0){
  C.save();C.save();C.translate(centre,surface);C.scale(k*dir,k);
  C.beginPath();C.moveTo(-200,-490);C.lineTo(200,-490);C.lineTo(200,0);
  C.bezierCurveTo(112,5,49,-5,0,0);
  C.bezierCurveTo(-61,4,-109,-6,-200,0);C.closePath();C.restore();C.clip();
  if(!peek&&u>=tail.u&&u<tail.u+.68){
   C.save();C.translate(centre,surface);C.scale(k*dir,k);
   podWashTrail(u,half,speed,dir,tail.u,k);C.restore()
  }
  // Preserve the original local-to-screen transform for the shutter.
  C.translate(centre,surface-lift*k);C.scale(dir*k,k);C.rotate(bank);
  dolphinShape(bend,beat,site);
  C.restore()
 }
 if(entry)splashFold(x+dir*k*locus,surface,k,u-dive.u,true,dir,true);
 if(touch>0){
  C.save();C.translate(centre+water*dir*k,surface);C.scale(dir*k,k);
  C.globalAlpha*=touch;
  const seam=porpoise.seam||(porpoise.seam=[
   new Path2D('M-88 2 Q-47 2 -27 -5 Q-11 -9 11 -3 Q30 3 62 -3 Q37 10 -3 9 Q-42 9 -88 2Z'),
   new Path2D('M-78 0 Q-54 1 -35 -6 Q-19 -10 -12 -25 Q-10 -15 -14 -11 Q-3 -18 -2 -27 Q4 -18 -3 -10 Q16 -14 30 -9 Q45 -8 58 -13 Q44 -3 22 -3 Q3 -7 -12 -1 Q-45 5 -78 0Z'),
   new Path2D('M-88 1 Q-28 -1 -13 -13 Q-12 -5 -22 -3 Q12 -8 30 -4 Q0 -3 -27 3 Q-65 5 -88 1 M-19 7 Q4 9 56 0 Q38 12 -19 7Z')
  ]);
  C.fillStyle=p[0]+'bd';C.fill(seam[0]);
  C.fillStyle=grad(0,-26,0,5,p[3]+'d7',p[2]+'9f',p[1]+'b6');C.fill(seam[1]);
  C.fillStyle=p[3];C.fill(seam[2]);C.restore()
 }
 C.restore();
 return above&&centre>150*k&&centre<W-150*k
}
function podFlight(scene){
 if(scene==='watch'&&duet)return duetPose();
 if(scene==='watch'&&viewingWings())return glideGroup(true);
 const watch=scene==='watch',time=watch?t-lastWave:age;
 const cycle=watch?5.6:6.4;
 const pass=Math.floor(time/cycle),u=time-pass*cycle-(watch?1.63:1.42);
 const dir=watch&&pass%2?-1:1;
 const group=watch?[[309,447,.735,-.158,1.24,472],[1115,474,.853,.152,1.34,498],[697,568,1.23,0,1.468,532]]:
  [[87,396,.247,.08,1.08,471],[348,393,.301,-.043,1.19,442],[209,428,.404,.008,1.31,454]];
 let count=0;
 if(watch&&pass!==podCue&&u>=-.8){podCue=pass;wash(.21)}
 if(watch)C.save();
 for(const [x,y,scale,start,air,vx] of group){
  if(porpoise(dir===1?x:W-x,y,scale,u-start,air,vx,dir,!watch))count++
 }
 if(watch){C.restore();podFrame={count,pass,u}}
 return count
}
function closePod(toSea=false){
 duet=null;
 if(podPhoto)podPhoto.canvas.width=0;
 podPhoto=null;podFrame=null;podCue=-1;awaitGlide=false;
 vista=toSea;lastWave=t;hit=[];invalidate()
}
function podShot(){
 if(!vista||!(podCount()||viewingWings())||podPhoto||!podFrame)return;
 if(!podFrame.count){
  if(viewingWings()){awaitGlide=!awaitGlide;pluck(awaitGlide?698:392,.034,.25);invalidate();return}
  if(podFrame.u>.63){lastWave=t-.39;podCue=-1;pluck(440,.035,.24)}
  return
 }
 // Redraw at the last presented time. The sea uses a non-preserved drawing
 // buffer, so the compose and read must happen in the same task.
 const photo=document.createElement('canvas');
 photo.width=V.width;photo.height=V.height;
 const g=photo.getContext('2d',{alpha:false});
 if(glow){glow(0);g.drawImage(S,0,0,photo.width,photo.height)}
 else g.drawImage([bg,fogArt,oceanArt,moonArt][site],0,0,photo.width,photo.height);
 C.save();C.setTransform(V.width/W,0,0,V.height/H,0,0);C.clearRect(0,0,W,H);
 wind();podFlight('watch');C.restore();
 g.drawImage(V,0,0,photo.width,photo.height);
 awaitGlide=false;podPhoto={canvas:photo,count:podFrame.count};
 pluck(784,.062,.3,1047);hit=[];invalidate()
}
function savePod(){
 if(!podPhoto)return;
 const a=document.createElement('a');
 a.download='潮生·'+port().n+(duet?'·飞鱼伴豚.png':viewingWings()?'·飞鱼领航.png':'·海豚同跃.png');a.href=podPhoto.canvas.toDataURL('image/png');
 document.body.appendChild(a);a.click();a.remove()
}
function podView(){
 if(duet){duetView();return}
 if(podPhoto){
  C.drawImage(podPhoto.canvas,0,0,W,H)
 }else{
  podFlight('watch');
  if(awaitGlide&&viewingWings()&&podFrame.count===3&&podFrame.u>=-.32){
   podShot();if(podPhoto)C.drawImage(podPhoto.canvas,0,0,W,H)
  }
 }
 const frozen=!!podPhoto,n=frozen?podPhoto.count:podFrame.count;
 const wing=viewingWings();
 const label=(wing?['等它跃起','凌波','比翼','三鱼齐飞']:['等它跃起','一只出水','双豚并跃','三豚同跃'])[n];
 rect(0,0,W,122,grad(0,0,0,122,'#031826ab','#0a192300'));
 rect(0,616,W,194,grad(0,616,0,810,'#051c2500','#051c25ce'));
 tx('‹  回港',115,55,26);button(115,55,198,101,()=>closePod());
 tx(port().n+'   ·   '+(frozen?label:wing?'飞鱼领航   '+wingCount()+' / 4    ·    试试拍下三鱼齐飞':'海豚出水时，拍下三只同跃'),720,54,27,frozen?gold:ivory);
 if(frozen){
  action(touchHints()?'再 拍 一 次':'再拍一次   R',224,727,240,()=>closePod(true));
  action(touchHints()?'保 存 图 片':'保存图片   S',1200,726,261,savePod,true);
  tx(podPhoto.canvas.width+' × '+podPhoto.canvas.height,720,725,22);
 }else{
  const phase=podFrame.u;
  const prompt=wing?(awaitGlide?'等三鱼齐飞…':n?'拍 下 来':'等齐了拍'):n?'拍 下 来':phase<-.88?'看水面':phase<.63?'要出水了':'再引一次';
  if(n)tx(label,720,652,26,n===3?gold:ivory,brush);
  action(prompt,720,727,242,()=>{if(wing&&awaitGlide){awaitGlide=false;invalidate()}else podShot()},!!n||wing);
  if(wing&&awaitGlide)tx('再点取消',911,725,21);
  if(duetReady()){
   action(wing?'去观豚':'去观飞鱼',210,727,214,()=>wingTour(!wing));
   action('飞鱼伴豚',1275,54,215,()=>duetOpen())
  }
  tx('静听潮声',1236,730,25);button(1235,730,210,108,()=>{podSilent=true;awaitGlide=false;lastWave=t;invalidate()})
 }
}
let podSilent=false;
function watchKey(k){
 if(!vista||!(podCount()||viewingWings())||podSilent)return false;
 if(duetKey(k))return true;
 if(!podPhoto&&wingsAt()&&podCount()&&(k==='KeyO'||k==='KeyY')){wingTour(k==='KeyY');return true}
 if(k==='KeyM')return false;
 if(k==='Escape'){closePod();return true}
 if(k==='KeyS'){savePod();return true}
 if(k==='KeyR'&&podPhoto){closePod(true);return true}
 if(k==='Space'||k==='Enter'){if(awaitGlide){awaitGlide=false;invalidate()}else if(!podPhoto)podShot();return true}
 if(!podPhoto&&(k==='ArrowRight'||k==='ArrowLeft')){
  swap(k==='ArrowRight'?1:-1);closePod(true)
 }
 return true
}

function harborBirds(redraw){
 if(redraw||!harborStrip||harborStrip.width!==V.width||harborStrip.site!==site){
  hit=[];
  C.clearRect(0,0,W,H);overlay();
  if(!harborStrip)harborStrip=document.createElement('canvas');
  const h=Math.ceil(256*V.height/H);
  if(harborStrip.width!==V.width||harborStrip.height!==h){
   harborStrip.width=V.width;harborStrip.height=h
  }
  harborStrip.site=site;
  if(!challenges&&podCount()&&!inShallows()){
   // Restore just the patch of clear water where the animal resurfaces.
   const patch=harborStrip.patch||document.createElement('canvas');
   const x=Math.floor(783*V.width/W),y=Math.floor(247*V.height/H);
   const w=V.width-x,h=Math.ceil(478*V.height/H)-y;
   if(patch.width!==w||patch.height!==h){patch.width=w;patch.height=h}
   const ctx=patch.getContext('2d');ctx.globalCompositeOperation='copy';
   ctx.drawImage(V,x,y,w,h,0,0,w,h);
   harborStrip.patch=patch;harborStrip.cx=x;harborStrip.cy=y
  }else harborStrip.patch=null;
  const g=harborStrip.getContext('2d');
  g.globalCompositeOperation='copy';
  g.drawImage(V,0,0,V.width,h,0,0,V.width,h)
 }else if(site!==3){
  C.save();C.setTransform(1,0,0,1,0,0);
  C.beginPath();C.rect(0,0,V.width,harborStrip.height);C.clip();
  C.globalCompositeOperation='copy';C.drawImage(harborStrip,0,0);C.restore()
 }
 if(inShallows()){
  C.clearRect(0,350,1440,164);
  shallowsFish(shoalChoices())
 }
 if(harborStrip.patch){
  const p=harborStrip;
  C.save();C.setTransform(1,0,0,1,0,0);
  C.clearRect(p.cx,p.cy,p.patch.width,p.patch.height);
  C.drawImage(p.patch,p.cx,p.cy);C.restore();
  soundDolphin()
 }
 if(site!==3){
  C.save();C.globalCompositeOperation='destination-over';wind();C.restore()
 }
}
function paint(dt,redraw=true){
 if(!visible())return;
 if(paused||muted)quietSea();else wakeSea();
 if(bay||folio||cove||rubbing||journal||chart||pageMap||play==='lost')resonanceQuiet();
 surfLevel();
 C.setTransform(V.width/W,0,0,V.height/H,0,0);C.lineCap='round';
 if(passageWhale){
  resonanceQuiet();returnHub.hidden=true;harborStrip=null;hit=[];paintedPanel=panelKey();
  C.clearRect(0,0,W,H);whaleView(passageWhale);return
 }
 if(bay){
  returnHub.hidden=true;harborStrip=null;hit=[];paintedPanel=panelKey();
  C.clearRect(0,0,W,H);drawBay();return
 }
 if(folio){
  returnHub.hidden=true;harborStrip=null;hit=[];paintedPanel=panelKey();
  C.clearRect(0,0,W,H);drawFolio();return
 }
 if(cove){
  returnHub.hidden=true;harborStrip=null;hit=[];paintedPanel=panelKey();
  C.clearRect(0,0,W,H);drawCove();if(paused)help();return
 }
 const showBack=!rubbing&&!vista&&online&&!chart&&!pageMap&&!journal&&!lineTrip?.state.page&&(play==='title'||paused);
 if(returnHub.hidden===showBack)returnHub.hidden=!showBack;
 if(!rubbing&&play==='title'&&!vista&&!chart&&!pageMap&&!journal&&!paused&&glow){
  glow(dt);harborBirds(redraw);return
 }
 harborStrip=null;
 hit=[];C.clearRect(0,0,W,H);
 if(lineTrip?.print.still){lineTrip.paint();return}
 if(!podPhoto&&!rubbing&&!chart&&!journal){
  if(!glow){let plate=[bg,fogArt,oceanArt,moonArt][site];C.drawImage(plate,0,0,W,H)}
  if(deep<.985||!rope){
   if(glow)glow(dt);
   if(lineTrip)drawSeaWeather(C,lineTrip.state.weather,t,site);
   else {wind();ternCrossing()}
   boatLayer();spray();
   if(play==='sail'&&lesson?.chum)chumCast(lesson.chum,t-lesson.chum.at);
   if((play!=='fight'||!duel.lens||age>.175)&&deep<.73)physical()
  }
  if(!lineTrip&&rope&&(deep>.005||play==='fight'&&duel.lens&&age<.32)){
   const visitor=showRival()?schoolVisitor():null;
   if(deep>=.985)underwater(visitor);
   else splitWater(visitor,play==='fight'?1-age/.32:cl(-Math.log(1-deep)/3.46))
  }
 }
 if(lineTrip)lineTrip.paint()
 else overlay()
}
function frame(now){
 raf=0;
 if(!visible())return;
 const hz=rate();
 if(!dirty&&(!hz||now+.8<due)){if(hz)queue();return}
 const dt=last&&hz?cl((now-last)*.001,0,.10):0;
 last=hz?now:0;
 const period=1000/(hz||60),redraw=dirty;
 due=dirty||!due||now-due>period?now+period:due+period;
 dirty=false;
 if(hz){
  acc+=dt;
  while(acc>=step){stepGame(step);acc-=step}
 }
 paint(dt,redraw);
 if(moving())queue();else {last=due=acc=0}
}

function fetchArt(url){let i=new Image;i.src=url;return i.decode().then(()=>i)}
async function init(){
 if(document.fonts)await Promise.allSettled([document.fonts.load('30px TideKai','掌舵出海'),document.fonts.load('114px TideInk','潮生')]);
 read();restoreTide();readRoute();recallSea();[atlas,extraAtlas,floodAtlas,glove,trench,moonArt,fogArt,oceanArt]=await Promise.all([fetchArt('media/marine.png'),fetchArt('media/ocean.png'),fetchArt('media/flood.png'),fetchArt('media/hand.png'),fetchArt('media/lagoon.png'),fetchArt('media/night.png'),fetchArt('media/fog.png'),fetchArt('media/amber.png'),bg.decode()]);
 S.addEventListener('webglcontextlost',e=>{
  e.preventDefault();glow=null;S.hidden=true;suspend()
 });
 S.addEventListener('webglcontextrestored',()=>{
  try{ocean();S.hidden=!glow}catch(e){S.hidden=true;console.warn("Ocean fallback",e)}
  invalidate()
 });
 try{ocean()}catch(e){S.hidden=true;console.warn("Ocean fallback",e)}
 try{makeFish()}catch(e){console.warn("Fish fallback",e)}
 if(Math.max(innerWidth,innerHeight)<1024){S.width=1280;S.height=720;V.width=1440;V.height=810;let g=S.getContext('webgl');if(g)g.viewport(0,0,S.width,S.height)}
 if(lineTrip)lineTrip.init()
 mounted=true;
 window.__bsLowPower60HzEngine=Object.freeze({installed:true,capHz:60,get active(){return visible()&&moving()},get targetHz(){return visible()?rate():0}});
 invalidate()
}
init().catch(e=>{console.error(e);tx('海景加载失败，请重新打开',720,395,42)});

