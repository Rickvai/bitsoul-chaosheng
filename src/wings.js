// Exocoetids push with the long lower tail lobe. Their paired fins open
// after takeoff and bank as airfoils. They do not flap like a bird.
let gliderView=false,awaitGlide=false;
function viewingWings(){return !!wingsAt()&&(gliderView||!podCount())}
function wingTour(wing){
 gliderView=wing;podSilent=false;closePod(true)
}
// Keep birds well behind the flight lane. Compress the lower paths more
// strongly so that their order and motion are continuous, even at a turn.
function glideSky(x,y){
 const spread=cl((y-79)/34);
 return mix(.836*y,84+.222*(y-100),spread)+3.4*sin((x-184)*.0047)
}
const glideInk=(()=>{
 const library=new Map();
 function form(d){
  let p=library.get(d);
  if(!p){p=new Path2D(d);library.set(d,p)}
  return p
 }
 function ink(d,c){C.fillStyle=c;C.fill(form(d))}
 const feathers=[],shade=[],tail=[];
 for(const p of [[-146,-74],[-141,-69],[-136,-62],[-131,-56],[-124,-49],[-117,-43],[-110,-37],[-100,-31],[-90,-26],[-79,-22],[-68,-18],[-57,-15],[-45,-12]]){
  const [x,y]=p,k=x*.53,h=y*.42-6;
  feathers.push(form('M0 0 Q'+k+' '+h+' '+x+' '+y+' Q'+k+' '+(h+1.15)+' 0 0'));
  shade.push(form('M0 0 Q'+k+' '+(h+1.15)+' '+x+' '+(y+.48)+' Q'+k+' '+(h+2.5)+' 0 0'))
 }
 for(let j=0;j<6;j++){
  const z=j/5;
  tail.push(form('M-1 1 Q-24 '+(14+z*8)+' '+(-49+z*20)+' '+(40-16*z)+' Q-24 '+(15+z*8)+' -1 2'))
 }
 return {ink,form,feathers,shade,tail}
})();
function silkFin(side,fold,bank,roll,rim,breed=1,hue='#205275',flare='#fbe2b4'){
 const {ink,form,feathers,shade}=glideInk;
 const membrane=breed===0?form('M0 0 C-28 -26 -66 -58 -141 -71 Q-135 -59 -116 -47 Q-108 -41 -98 -36 Q-80 -25 -58 -19 Q-18 -6 0 0Z'):
  breed===2?form('M0 0 C-36 -29 -107 -81 -143 -71 Q-148 -70 -142 -66 Q-141 -63 -136 -61 Q-133 -55 -125 -51 Q-123 -46 -115 -43 Q-110 -37 -103 -35 Q-96 -29 -86 -27 Q-73 -22 -63 -20 C-30 -12 -11 -9 0 0Z'):
  form('M0 0 C-18 -15 -72 -69 -139 -75 Q-149 -76 -145 -71 Q-143 -67 -140 -66 Q-138 -61 -135 -60 Q-132 -54 -129 -54 Q-127 -49 -123 -48 Q-120 -42 -115 -42 Q-112 -36 -107 -36 Q-103 -31 -98 -30 Q-93 -25 -87 -25 Q-79 -20 -72 -20 Q-65 -16 -56 -15 C-41 -9 -17 -6 0 0Z');
 C.save();C.translate(37,side>0?-3:1);
 const stream=breed===0?.94:breed===1?1.055:.958;
 const lift=.045+fold*(side>0?.84+bank:.82-bank);
 const warp=.033*roll+.072*(1-fold);
 C.transform(stream*(1+.066*(1-fold)),side*warp,(breed===0?.076:breed===1?.006:-.098)+.085*bank,side*lift*(breed===0?.82:breed===1?.96:1.03),0,0);
 const back=side>0,black='#092b49',chalk=breed===2?'#a4d9d0':rim;
 C.globalAlpha*=back?.85:.955;
 C.fillStyle=grad(-44,-6,-92,-69,black+'ee',hue+'c3',hue+'73',chalk+'68',flare+'8e');C.fill(membrane);
 C.clip(membrane);
 ink('M-149 -76 C-72 -76 -41 -35 1 2 Q-66 -54 -124 -70 L-157 -76',grad(-16,-9,-141,-74,black+'66',chalk+'da',flare));
 ink('M-147 -76 Q-91 -60 -16 -8 Q-88 -46 -126 -57 L-93 -50 Q-118 -58 -147 -76',chalk+'53');
 if(breed===2){
  ink('M-150 -75 C-116 -63 -75 -38 -41 -21 L-51 -30 Q-19 -14 1 1 C-63 -18 -121 -12 -150 -75Z',grad(-101,-71,-106,-29,black+'86',black+'e9',hue+'c2',flare+'c6'));
  ink('M-132 -80 Q-82 -60 -33 -21 Q-86 -49 -115 -58Z',grad(-126,-80,-65,-36,flare+'5a',flare+'ae',hue+'46'));
 }else if(breed===0){
  ink('M-123 -82 C-93 -41 -110 -52 -88 -21 L-74 -18 Q-86 -51 -55 -35Z',black+'77')
 }else{
  ink('M-100 -60 Q-48 -32 -23 -18 Q-69 -26 -98 -31 C-90 -34 -101 -47 -100 -60',grad(-92,-37,-57,-47,black+'00',black+'3f',black+'18'))
 }
 const veins=grad(-11,-3,-141,-76,black+'76',rim+'73',chalk+'aa',flare+'b3');
 const sinks=grad(-18,-4,-131,-65,black+'93',black+'66',hue+'56');
 C.fillStyle=sinks;
 for(const q of shade)C.fill(q);
 C.fillStyle=veins;
 for(const q of feathers)C.fill(q);
 ink('M-145 -76 C-74 -69 -24 -17 0 0 Q-59 -49 -102 -63 Q-72 -52 -42 -30 Q-90 -54 -153 -75',grad(-60,-15,-141,-73,rim+'30',rim+'a9',flare));
 ink('M-137 -69 Q-86 -34 -56 -14 Q-86 -29 -121 -52 Q-83 -17 -45 -12 Q-129 -19 -141 -64',chalk+'6e');
 C.restore()
}
function windFish(lift,turn,tail,coast,breed=1){
 const {ink,form,tail:rays}=glideInk;
 const [abyss,water,rim]=flankPaint[coast],moon=coast===3;
 const sun=['#ffd591','#e7fff1','#ffb174','#98cceb'][coast];
 const sea=moon?'#396897':['#277e8d','#1c677e','#204966'][breed];
 const blue=moon?'#071831':['#164860','#153550','#092942'][breed];
 const kw=breed===0?.79:breed===1?.94:1.03;
 const roll=sin(turn*.72+.44*breed),bank=.28*sin(turn*.73+breed*.6)+.07*(breed-1);
 const shoulder=moon?'#4988b7':breed===0?'#62c4bb':breed===1?'#7cc3d0':'#629cc4';
 const nacre=moon?'#a5cbdf':'#e9efe5';
 const skim=moon?'#98c4ed':breed===2?'#ffe99c':rim;
 silkFin(1,lift,bank,roll,rim,breed,sea,skim);
 C.save();C.translate(-84,1);C.rotate(tail);C.scale(1,kw);
 const fork=form('M4 -3 Q-6 -6 -33 -22 Q-28 -11 -20 -3 Q-19 -1 -23 3 C-31 12 -50 35 -53 43 Q-36 37 -23 24 Q-12 10 2 5Z');
 C.fillStyle=grad(-12,-22,-34,39,nacre+'a2',blue+'d6',sea+'ad',water+'8c',rim+'b1');C.fill(fork);
 C.clip(fork);
 ink('M0 -1 Q-18 -10 -34 -22 L-24 -18 Q-14 -7 0 -4 M-56 43 Q-29 21 -16 2 Q-30 14 -56 39',skim+'b3');
 ink('M-50 42 Q-28 23 1 0 Q-3 16 -36 41',blue+'83');
 ink('M-49 37 Q-23 8 -3 1 Q-19 5 -29 13 M-33 -21 Q-19 -11 -4 1 Q-19 -8 -22 -11',nacre+'85');
 C.fillStyle=rim+'91';for(const p of rays)C.fill(p);C.restore();
 C.save();C.scale(breed===0?1.06:breed===1?.99:1,kw*(1+.043*roll));
 ink('M-8 -12 Q-24 -27 -56 -24 Q-47 -19 -57 -12 L-34 -7Z',grad(-19,-25,-31,-8,rim+'91',sea+'89',blue+'c8'));
 ink('M-34 7 Q-60 23 -77 19 Q-62 7 -45 4Z',grad(-69,8,-62,21,blue,water+'a0',rim+'85'));
 const body=form('M-93 1 C-70 -3 -53 -8 -23 -12 C6 -16 38 -21 63 -16 C75 -14 87 -9 91 -4 Q91 -1 87 1 Q83 7 69 11 C46 19 12 17 -20 12 Q-70 5 -93 4Z');
 C.save();C.clip(body);
 rect(-95,-22,193,46,grad(1,-18,3,18,blue,blue,sea,shoulder,'#b5d3d7',nacre,moon?'#728bad':'#dbc2a8',sea));
 ink('M-99 1 Q-59 -2 -22 -14 L21 -29 Q84 -23 90 -2 C63 -15 34 -4 1 -2 Q24 -6 17 -7 C-12 -3 -33 -4 -96 3Z',grad(-50,1,65,-14,blue+'97',abyss+'b2',blue));
 ink('M-85 2 Q-57 -5 8 -8 Q29 -11 56 -9 L38 -8 Q65 -10 79 -7 C45 -9 28 1 2 -2 Q26 -4 10 -5 Q-29 1 -85 2',grad(-67,1,42,-8,sea+'31',shoulder+'c5',water+'9c',sun+'6d'));
 ink('M-95 3 Q-8 -2 49 -2 Q8 0 -12 3 Q-29 1 -95 3',grad(-70,1,33,1,water+'44',nacre+'ca',sun+'c5',rim+'61'));
 ink('M-93 3 Q-16 3 20 7 C26 8 45 8 56 9 Q21 3 -43 2 Q-67 4 -93 3',blue+'8b');
 ink('M-70 4 Q4 9 36 9 Q24 13 51 10 Q22 18 -31 9 Q-13 11 9 11 Q-37 7 -70 4',rim+'aa');
 ink('M-84 1 Q-15 -15 26 -16 Q-5 -14 -35 -8 Q-19 -11 8 -14 Q-48 -7 -84 1',water+'bc');
 ink('M-32 -11 Q27 -24 74 -15 Q28 -19 -32 -11',sun+'c9');
 const glint=22*sin(turn*.63)+3;
 const glaze=grad(glint-40,0,glint+33,0,rim+'00',water+'5e',nacre+'bb',sun+'49',rim+'00');
 ink('M-56 -4 Q-18 -4 34 -13 L30 -11 Q10 -8 39 -8 Q-6 -1 -17 -1 L-3 -4 Q-25 -2 -56 -4 M-29 3 Q15 9 35 6 Q1 11 -29 3',glaze);
 // Thin crescents converge from behind the operculum to the peduncle.
 const slivers=windFish.slivers||(windFish.slivers=(()=>{
  const q=new Path2D();
  for(let i=0;i<21;i++){
   const x=-58+3.12*i+.058*i*i,y=-2.1+.00076*(x-18)*(x-18),d=1.36+i*.127;
   q.moveTo(x,y-d);q.quadraticCurveTo(x-2.6,y-1,x-.56,y+.3);q.quadraticCurveTo(x-3,y+2,x+.1,y+d);q.quadraticCurveTo(x-2.1,y+2,x+.63,y+.44);q.quadraticCurveTo(x-1.3,y-1,x,y-d)
  }
  return q
 })());
 C.fillStyle=glaze;C.fill(slivers);
 ink('M64 -18 Q87 -14 94 -4 L89 8 Q61 17 49 12 Q42 3 48 -5 Q49 -11 64 -18',grad(51,-15,55,14,blue,sea,shoulder,nacre,moon?'#799cc2':sun));
 ink('M56 -13 C47 -5 43 3 54 11 Q48 10 46 4 Q44 -6 56 -13 M54 -1 Q58 -4 61 -3 Q57 1 60 5 Q63 9 72 7 Q60 13 57 6 Q54 4 54 -1',grad(57,-8,59,10,blue+'dc',sea+'aa',blue+'78'));
 ink('M55 -12 Q46 -4 51 4 Q46 3 48 -4 M48 6 Q53 14 69 10 Q53 16 48 6 M56 -2 Q55 4 65 8 Q55 6 56 -2 M72 3 Q68 4 63 2 L72 6',rim+'bf');
 ink('M51 -13 Q73 -17 94 -4 Q76 -11 66 -9 Q60 -11 51 -13 M75 1 Q84 1 92 -4 L90 -1 Q84 2 75 1',abyss+'df');
 ink('M54 -9 Q69 -14 83 -8 Q70 -13 54 -9 M78 3 Q86 2 89 0 Q86 4 78 3',rim+'c6');
 ink('M55 -1 Q68.5 2 74 1 Q66 4 55 -1',sea+'95');
 ink('M52 -13 Q44 -7 42 4 Q42 10 46 12 Q39 9 40 5 Q41 -7 52 -13 M58 -2 Q57 3 60 5 L57 4 L56 1 M76 -4 Q85 -2 88 -4 Q82 -1 76 -4',sea+'a2');
 ink('M41 -4 Q46 -11 53 -13 Q45 -7 44 3 Q43 9 48 12 Q36 7 41 -4',grad(38,6,54,-11,blue+'76',water+'51',nacre+'a1'));
 ink('M50 -14 Q69 -18 78 -12 Q64 -15 50 -14 M74 -6 L84 -6 L81 -5 M77 2 Q83 2 92 -3 L90 0 Q83 4 77 2',rim+'b4');
 C.restore();
 // A recessed, oval eye with a single narrow sky reflection.
 C.save();C.translate(68.1,-4.9);C.rotate(-.12);
 oval(0,.43,6.18,5.53,grad(0,-5,1,6,blue,sea,rim+'b4'));
 oval(0,0,5.04,4.69,grad(-1,-4,1,5,abyss,blue,moon?water:'#ad9e78',sun));
 oval(.4,-.17,3.85,3.66,grad(-.4,-4,.8,3,'#213f54','#061422','#081625'));
 ink('M-4 -1 Q-3 -4 1 -3 Q-2 -2 -3 -1 M-1 4 Q2 4 4 2 Q2 5 -1 4',nacre+'bd');
 ink('M-7 -2 Q-3 -8 6 -4 Q-1 -6 -7 -1 M-4 4 Q-1 7 6 1 Q1 7 -4 4',blue+'ae');C.restore();
 C.restore();
 C.save();C.translate(-2,7*kw);C.scale(breed===0?.62:.94,.27+lift*(.6-bank*.75));
 ink('M0 -4 Q-38 11 -66 36 Q-37 38 -5 12Z',grad(-12,1,-50,36,blue+'cc',sea+'bc',nacre+'91',skim+'c6'));
 ink('M-7 3 Q-29 10 -63 35 Q-41 23 -7 3 M-14 7 Q-46 28 -52 35 Q-41 26 -14 7',rim+'96');C.restore();
 silkFin(-1,lift,bank,roll,rim,breed,sea,skim);
 ink('M39 -2 Q31 8 17 6 Q31 3 39 -2',blue+'91');
 ink('M39 1 Q36 7 26 7 Q33 6 39 1',rim+'ae')
}
function glideRun(origin,y,dx,duration,rise,s,u,face,phase,small){
 if(u<-.27||u>duration+.86)return 0;
 const end=origin+face*dx;
 const v=dx/duration;
 const r=cl(u/duration);
 const h=4*rise*r*(1-r)*(1.18-.36*r);
 const slope=4*rise*(1.18-3.08*r+1.08*r*r)/dx;
 const open=gripEase(r,.018,.21)*(1-gripEase(r,.84,.992));
 const x=origin+face*v*u;
 const plane=y-38*elevation(boat.x+(x-720)*.006,boat.z+3.7,t);
 const dip=clamp(max(-u,u-duration)*7);
 const angle=-Math.atan(slope)*.83+.023*sin(u*5+phase);
 const roll=u*3.5+phase;
 if(u<.21&&u>-.235){
  const cut=x-face*103*s,edge=flankPaint[site][2];
  C.save();C.globalAlpha*=cl((.21-u)*5);
  for(let j=0;j<4;j++){
   const a=cut-j*10*face,b=plane+3*sin(u*39+j)*s;
   C.beginPath();C.moveTo(a,b);
   C.quadraticCurveTo(a-36*face*s,b+6*s,a-(92+j*13)*face*s,b+(j-1)*5*s);
   C.strokeStyle=edge+'b9';C.lineWidth=(3-j*.52)*s;C.stroke()
  }
  C.restore()
 }
 if(!small){
  splashFold(origin-89*s*face,y,s*.71,u+.05,false,face);
  splashFold(end+59*s*face,y,s*.78,u-duration+.01,true,face)
 }
 if(dip>=.98)return 0;
 const height=plane-h+s*(-11+dip*52);
 const scaleClass=small?s*2.42:s,breed=scaleClass<.81?0:scaleClass<1.12?1:2;
 const tail=.41*sin(phase+u*36)*(1-open)+open*.058*cos(phase+u*8);
 // The shadow on the moving surface trails the glide. Its penumbra
 // spreads with height, while the reflection breaks on the short waves.
 C.save();C.translate(x+(x-W*.66)*h*.00039,plane+10*s);C.scale(face*s,s);
 const sz=78+23*open;
 C.save();C.scale(sz,9+8*open);
 const shade=glideRun.shade||(glideRun.shade=C.createRadialGradient(0,0,0,0,0,1));
 if(!glideRun.shaded){shade.addColorStop(0,'#041a2abd');shade.addColorStop(.74,'#06213566');shade.addColorStop(1,'#03162500');glideRun.shaded=true}
 C.globalAlpha*=.78-.5*open;C.fillStyle=shade;C.fillRect(-1,-1,2,2);C.restore();
 C.save();C.translate(1,.35*h/s);
 C.beginPath();
 for(let j=-4;j<=4;j++){
  const left=-119+20*sin(t*5.3+j*1.7);
  const yy=j*6-2*cos(t*4.4-j);
  C.moveTo(left,yy);C.quadraticCurveTo(13,yy+5,98+left*.1,yy-1);C.quadraticCurveTo(6,yy+10,left,yy)
 }
 C.clip();C.scale(1,-.43);C.rotate(angle);
 C.globalAlpha*=.33*(1-.56*open)*cl(1-dip*2);
 C.fillStyle='#143348';C.beginPath();C.ellipse(0,0,89,13,0,0,ta);C.fill();
 if(open>.22)path('M48 0 Q-76 -91 -129 -75 Q-123 -29 20 0 Q-89 31 -110 81 Q-53 77 48 0Z',flankPaint[site][2]+'bb');
 C.restore();
 C.globalAlpha*=.5*(1-dip)*(1-.63*open);
 const light=flankPaint[site][2];
 for(let j=0;j<5;j++){
  const row=j*4+2.7*sin(j*2.4+t*3),p=sin(t*4.3+j*2.04);
  const x0=-92+j*16+14*p,x1=81-j*9+16*cos(j*7.4+t*3.5),m=(x0+x1)*.5;
  C.beginPath();C.moveTo(x0,row);C.quadraticCurveTo(m,row+6*p,x1,row-4*p);
  C.bezierCurveTo(m+24,row+3.6*p+3,m-19,row+4*p+3,x0,row);
  C.fillStyle=j%2?'#04283c':light+'b2';C.fill()
 }
 C.restore();
 C.save();
 C.beginPath();C.rect(0,0,W,plane+4);C.clip();
 C.translate(x,height);C.scale(face*s,s);C.rotate(angle);
 C.globalAlpha*=(site===3?.9:.984)*cl(.70+s*.23);
 windFish(open,roll,tail,site,breed);
 C.restore();
 // Project the lower tail lobe through the body pitch into the water.
 // The short silver lip travels with its intersection, then disappears.
 if(!small&&open<.995&&height<plane+13*s){
  const kw=breed===0?.79:breed===1?.94:1.03;
  const base=-84*sin(angle)+cos(angle),q=tail+angle;
  const tx=-53*cos(q)-43*kw*sin(q),ty=-53*sin(q)+43*kw*cos(q);
  const waterY=(plane-height)/s,wet=base+ty-waterY;
  if(ty>1&&wet>0){
   const u0=cl((waterY-base)/ty),p=-84*cos(angle)-sin(angle)+tx*u0;
   const swash=gripEase(wet,0,14)*cl(1-dip*1.7),foam=flankPaint[site][2];
   C.save();C.translate(x+face*s*p,plane+2);C.scale(face*s,s);
   C.globalAlpha*=swash;
   C.beginPath();C.moveTo(13,1);C.quadraticCurveTo(-8,-6,-44,-3);
   C.quadraticCurveTo(-14,-9,13,1);C.fillStyle=foam+'b9';C.fill();
   C.beginPath();C.moveTo(18,2);C.quadraticCurveTo(-29,1,-85,8);
   C.quadraticCurveTo(-28,-4,18,2);C.fillStyle=foam+'ac';C.fill();
   C.restore()
  }
 }
 return r>.09&&r<.91&&x>126*s&&x<W-126*s?1:0
}
function glideGroup(watch){
 const clock=watch?t-lastWave:age,period=watch?4.72:6.6;
 const pass=Math.floor(clock/period),local=clock-pass*period;
 const dir=pass%2?-1:1;
 const east=x=>dir===1?x:W-x;
 const group=watch?[[204,508,1088,2.09,118,.68,.16,4],[182,497,1087,2.28,239,.99,.68,1.8],[154,618,1088,2.45,139,1.32,1.20,.4]]:
 [[42,387,329,1.31,69,.28,.26,2.7],[86,405,298,1.34,85,.38,.54,6],[34,427,363,1.36,64,.49,.84,1]];
 let n=0;
 for(const [x,y,dx,d,rise,s,start,phase] of group)n+=glideRun(east(x),y,dx,d,rise,s,local-start,dir,phase,!watch);
 if(watch){
  if(pass!==podCue&&local>.31){podCue=pass;wash(.16)}
  podFrame={count:n,pass,u:local-2}
 }
 return n
}

// Stretched crescent on a water plane. The two edge widths taper to
// zero at either end. No random spray, screen grain or opaque ring.
function catchSwell(x,y,axis,power,speed,age,accent){
 if(power<.015)return;
 const [deep,salt,light]=flankPaint[site];
 const reach=57+speed*72+age*23;
 C.save();C.translate(x,y);C.scale(axis,1);
 C.rotate(.043*sin(t*3+age)-.021*port().flow);
 for(let i=0;i<3;i++){
  const a=reach*(1-.15*i),s=(i&1)?-1:1,h=s*(8+5*i+7*speed);
  const start=13+speed*6-i*17;
  C.save();
  C.globalAlpha*=power*(.96-.20*i);
  C.translate(start,2*i-1);
  C.beginPath();C.moveTo(0,0);
  C.bezierCurveTo(-2,h*.8,-.45*a,h*1.26,-a,h*1.13);
  C.bezierCurveTo(-a*.61,h*1.12,-a*.15,h*.31,0,0);
  C.fillStyle=grad(-a,0,2,0,salt+'00',salt+'74',deep+'ca');C.fill();
  C.beginPath();C.moveTo(1,0);
  C.bezierCurveTo(-6,h*.94,-a*.48,h*1.26,-a,h*1.13);
  C.quadraticCurveTo(-a*.32,h*1.15,-a*.14,h*.41);
  C.quadraticCurveTo(-2,h*.29,1,0);
  C.fillStyle=accent?light:grad(-a,0,0,0,light+'16',salt+'cc',light);
  C.fill();
  C.restore()
 }
 C.restore()
}
function traceWake(f,k){
 if(!k?.entry||k.exposed>.98)return;
 const early=f.next>0&&f.next<.64,run=f.burst>0;
 const elapsed=run?f.span-f.burst:0;
 const recovery=cl(f.counter/.84);
 const force=run?.46+cl(f.surge)*.51:early?.63*(1-gripEase(f.next,.16,.64)):recovery*.7;
 const dir=early?-f.turn:f.turn;
 const current=k.contact;
 const x=k.entry.x+(current?.x-k.entry.x)*.18;
 const y=k.entry.y;
 const speed=cl(abs(f.v)*.31+f.surge*.57+f.slip*.17+.15);
 if(!current||force<.025)return;
 catchSwell(x,y,dir,force*(1-k.exposed),speed,elapsed,false);
 if(!lesson?.skilled||lesson.giant||!riding(lesson))return;
 if(f.invite&&f.wakeTime>0&&!lesson.holding){
  const u=cl(f.wakeTime/1.06);
  catchSwell(x+dir*(1-u)*41,y+7,-dir,gripEase(u,0,.41)*.95,u+.4,.4,true)
 }
}
function showVisitor(f,landed){
 const q=f.visitor;
 const u=landed?age:f.time-q.born;
 if(!landed&&u>2.1)return;
 const dir=landed?-1:-q.side;
 const p=cl(u/2.1);
 const light=flankPaint[site][2];
 const x=landed?1193+36*cos(u*1.23):720+dir*(-582+1025*(1-(1-p)**1.72));
 const y=(landed?419:452-33*sin(p*pi))+7*cos(u*3.3)-51*elevation(boat.x+(x-720)*.009,boat.z+5,t);
 const w=landed?307:365+66*sin(pi*p);
 const fade=landed?gripEase(u,.17,.61):gripEase(p,0,.22)*(1-gripEase(p,.69,1));
 if(fade<.01)return;
 C.save();C.globalAlpha*=fade;
 const swim=u*6+1.7*sin(2*u);
 const wet=landed?.59+.15*cos(u*2.3):.89+.085*sin(u*4.1);
 const yaw=dir===1?.28:pi-.28,angle=.058*sin(u*3.2);
 const rise=w*flankHeight[q.id]*.001;
 const plane=y+w*flankOffset[q.id]*.001+(1-2*wet)*rise*.52;
 const pos={id:q.id,x,y,width:w,angle,spin:swim,wet,range:landed?.12:.38,bow:.57};
 flankNear(pos,yaw,.17*sin(u*3),landed?1:.90,0,plane);
 catchSwell(x+dir*.34*w,plane+1,dir,landed?.56:.93,landed?.48:.93,p,false);
 if(landed){
  shade(1192,225,298,78,.69);
  if(!f.surfaced)tx(q.name+'跟来了',1192,224,q.name.length>5?25:31,light,brush)
 }
 C.restore()
}
