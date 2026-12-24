// Local sound of water, wood and line, separate from the music and distant surf.
// Reuse mono textures. Each transient has a finite tail. Only moving line loops.
const nearSea=(()=>{
 const rate=24000;
 let ctx,master,disabled,slide,phase='',elapsed=0,paid=0,pulls=0,pulse=-1;
 let seed=83773,swallowed=false,dipped=false;
 const samples=new Map(),active=new Set();
 const walls=[{sign:-1},{sign:1}];
 // Cues follow the fight rather than the render frame or a wall clock.
 // Each marker is consumed even if the player has muted that stroke.
 let owner,lead,turn,feed,grasp,pressure=0,bank=0;
 function follow(f,skip){
  if(f!==owner||skip){
   owner=f;
   pressure=bank=0;
   lead=skip&&f?.next<=.42?f.run+1:0;
   turn=skip?0:f?.burst?f.run:0;
   feed=skip?f?.pilotRun:0;
   grasp=skip?f?.pilotCatch:0
  }
 }
 // This stream must not consume a random draw from the fish or waves.
 function variation(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 // A pause discards pending voices, never the history of the gesture.
 // Remember hidden events too, so unmuting cannot replay a previous catch.
 function remember(){
  if(phase!==play)swallowed=dipped=false;
  phase=play;pulse=lastPulse;pulls=duel?.pulls||0;paid=rope?.out||0;
  follow(play==='fight'?duel:null,true);
  if(play==='net'&&landingPass){
   const n=landingPass;
   swallowed=n.stage==='miss'?false:swallowed||!!n.band;
   dipped=dipped||n.wet>.61
  }
 }
 function idle(){
  slide=null;
  for(const wall of walls){wall.head=null;wall.next=0}
  for(const source of active){
   const dispose=source.onended;
   source.onended=null;
   try{source.stop()}catch{}
   dispose()
  }
  active.clear();
  if(master){master.disconnect();master=null}
  remember();elapsed=0
 }
 function online(){
  return !!soundCtx&&soundCtx!==disabled&&soundCtx.state==='running'&&!muted&&!paused&&!journal&&!chart&&!pageMap&&visible()
 }
 function bus(){
  if(ctx!==soundCtx){if(ctx)idle();ctx=soundCtx;samples.clear()}
  if(!master){master=ctx.createGain();master.gain.value=1.51;master.connect(ctx.destination)}
 }
 // Short, damped modes. Interfaces break up a crest into a loose cluster of
 // bubbles of differing radii. This is an acoustic approximation, not a CFD solve.
 function ring(v,when,freq,seconds,level,rise=0){
  const from=round(rate*when),n=min(v.length-from,round(5*seconds*rate));
  let phase=0;
  const decay=exp(-1/(rate*seconds)),w=ta*freq/rate;
  for(let i=0;i<n;i++){
   v[from+i]+=sin(phase)*level;
   phase+=w*(1+rise*i/n);level*=decay
  }
 }
 // Small wet folds break into bubbles of different sizes. A damped pair
 // of string/body modes responds to irregular stick-slip at the glove.
 // Synthesise just four short mono buffers, never on every hand movement.
 function contact(key){
  const approach=key==='coil',curl=key==='curl',slide=key==='feed';
  const duration=approach?.35:curl?.30:slide?.19:.14;
  const n=round(rate*duration),b=ctx.createBuffer(1,n,rate),v=b.getChannelData(0);
  let state=key.charCodeAt(1)*1721+key.charCodeAt(0)*151;
  const rand=()=>{state=Math.imul(1664525,state)+1013904223>>>0;return state/4294967296};
  let slow=0,mid=0,high=0,pos=0,speed=0,grain=0,amp=0,peak=0;
  for(let i=0;i<n;i++){
   const u=i/n,z=2*rand()-1;
   slow+=.031*(z-slow);mid+=.19*(z-mid);high+=.62*(z-high);
   if(approach||curl){
    const env=approach?sin(pi*u)*(.45+.55*u):sin(pi*sqrt(u))*(1-u);
    const freq=approach?.134+.272*u:.22-.118*u;
    speed+=(mid-slow-pos)*freq-speed*.16;
    pos+=speed*freq;
    v[i]=env*(.71*slow+.39*(mid-slow)+.37*speed+.20*(high-mid)*(approach?u:1-u))
   }else{
    if(grain--<=0){
     grain=round((.004+.015*rand())*rate*(1.32-u*.82));
     amp=.29+.71*rand()
    }
    amp*=.985;
    const env=slide?sin(pi*u):exp(-6*u)+.26*exp(-abs(u-.295)*24);
    const freq=slide?.29-.16*u:.22+.092*u;
    speed+=((mid-slow)*(.32+amp)-pos)*freq-speed*.058;
    pos+=speed*freq;
    v[i]=env*(.55*slow+.53*speed+.27*amp*(high-mid))
   }
  }
  if(approach||curl){
   for(let i=0;i<22;i++){
    const u=(i+rand())/22;
    const p=approach?u:1-u;
    const freq=(245+rand()*1040)*(.66+.64*p);
    ring(v,.009+.77*u*duration,freq,.006+rand()*.008,.023+rand()*.056,.29)
   }
  }else if(!slide){
   ring(v,.003,249,.018,.214,-.19);
   ring(v,.005,504,.017,.10,-.07);
   ring(v,.033,1043,.009,.073,.19);
   ring(v,.044,793,.014,.093,-.14)
  }
  for(let i=0;i<n;i++){
   v[i]*=min(1,i/85,(n-i-1)/189);
   peak=max(peak,abs(v[i]))
  }
  const scale=.47/max(peak,.25);
  for(let i=0;i<n;i++)v[i]*=scale;
  samples.set(key,b);return b
 }
 function make(key){
  if(samples.has(key))return samples.get(key);
  if(key==='coil'||key==='curl'||key==='feed'||key==='seat')return contact(key);
  const rope=key==='cord',wave=key==='wake'||key==='foam',wood=key==='hoop';
  const n=round(rate*(rope?1.47:wave?key==='wake'?.727:.594:wood?.27:.155));
  const b=ctx.createBuffer(1,n,rate),v=b.getChannelData(0);
  let dark=0,body=0,air=0,damp=0,friction=1,jitter=1,l=0,k=0;
  for(let i=0;i<n;i++){
   const time=i/rate,z=variation()*2-1;
   dark+=.026*(z-dark);body+=.134*(z-body);air+=.48*(z-air);
   damp+=.009*(dark-damp);
   if(i%134===0)jitter=.58+.79*variation();
   friction+=.025*(jitter-friction);
   const core=dark-damp,edge=body-dark,breath=air-body;
   if(rope){
    // Smooth irregular fibre pressure and the finer friction upper band.
    const rasp=.85+.15*sin(time*ta*9+.75*sin(time*ta*4.76));
    // Low-Q tension mode excited by the aperiodic hand/line contact.
    const freq=.247+.031*sin(51*time)+.055*(friction-.93);
    k+=(edge*.098-l)*freq-k*.055;
    l+=k*freq;
    v[i]=rasp*friction*(.31*core+.24*edge+.24*breath+2.62*k)
   }else if(wave){
    const swell=exp(-time*6.3),tail=(1-swell)*exp(-time*4.3);
    v[i]=swell*(.79*core+.073*edge)+tail*(.44*core+.24*edge+.21*breath)*friction
   }else{
    v[i]=friction*(.54*core+.25*edge+.12*breath)*exp(-time*(wood?31:26))
   }
  }
  if(wave){
   // Pressure pulse, churn, thin retreat. Stagger several sizes within each fold.
   for(let i=0;i<16;i++){
    const p=i/16,fold=.003+(.027+.43*p)*p+.022*variation();
    for(let j=0;j<18;j++){
     const delay=fold+.034*variation(),size=variation();
     const freq=(137+variation()*80+size*size*2210)*(1+.72*p);
     const r=variation(),level=(.009+.062*r*r)*(1-p*.79);
     ring(v,delay,freq,.0035+.011*232/freq,level,.45*variation())
    }
   }
   for(let i=0;i<9;i++){
    ring(v,.023+.147*variation(),89+183*variation(),.019,.052,.28*variation())
   }
   // Water falling back after the initial push is quieter and higher.
   for(let i=0;i<8;i++)ring(v,.16+.37*variation(),640+1230*variation(),.012,.016+.023*variation(),.68)
  }else if(wood){
   ring(v,.001,176,.035,.21,-.034);ring(v,.002,403,.026,.13);
   ring(v,.003,958,.012,.115);ring(v,.013,247,.032,.095)
  }else if(!rope){
   if(key==='pinch'){
    ring(v,.002,318,.015,.13,.031);ring(v,.003,1261,.012,.068,-.09);
    ring(v,.021,897,.009,.113,.24);ring(v,.044,1737,.009,.059,.28)
   }else{
    ring(v,.003,585+variation()*178,.009,.128,.49);
    ring(v,.022,1213+variation()*378,.007,.066,.33);
    ring(v,.032+variation()*.032,792+variation()*193,.01,.12,.59)
   }
  }
  const fade=rope?420:wave?427:68;
  for(let i=0;i<fade;i++){v[i]*=i/fade;v[n-i-1]*=i/fade}
  samples.set(key,b);return b
 }
 function voice(key,level,pan,rate,delay=0,loop=false){
  if(!loop&&active.size>=10)return;
  const source=ctx.createBufferSource(),gain=ctx.createGain();
  const position=ctx.createStereoPanner?.();
  source.buffer=make(key);source.loop=loop;source.playbackRate.value=rate;
  gain.gain.value=level;
  source.connect(gain);
  if(position){position.pan.value=cl(pan,-1,1);gain.connect(position);position.connect(master)}
  else gain.connect(master);
  source.onended=()=>{
   active.delete(source);source.onended=null;
   source.disconnect();gain.disconnect();position?.disconnect()
  };
  active.add(source);
  // A regrip meets a different section of the same moving cord.
  const from=loop&&owner&&owner===duel&&play==='fight'?
   (.73*owner.time+.283*owner.pulls)%source.buffer.duration:0;
  source.start(ctx.currentTime+delay,from);
  return {source,gain:gain.gain,pan:position?.pan}
 }
 function rub(level,pan,rate){
  if(!slide&&level<.005)return;
  const now=ctx.currentTime;
  if(!slide)slide=voice('cord',0,pan,rate,0,true);
  if(level<.005){
   slide.gain.setTargetAtTime(0,now,.015);
   slide.source.stop(now+.096);slide=null;return
  }
  slide.gain.setTargetAtTime(level,now,.021);
  slide.pan?.setTargetAtTime(cl(pan,-.88,.88),now,.038);
  slide.source.playbackRate.setTargetAtTime(rate,now,.043)
 }
 function wake(dt){
  const velocity=cl(boat.speed/4.82+(boat.coast||0)*.68);
  for(const wall of walls){
   const sign=wall.sign;
   // Sample the same wave field as the hull. Only rising water relative to
   // that moving gunwale can slap its underside. Hysteresis separates waves.
   const head=sign>0?swellTrack.starboardDepth:swellTrack.portDepth;
   const impact=cl((head-(wall.head??head))/dt*.82);
   wall.head=head;
   if(t<(wall.next||0)||impact<.15||head<-.048)continue;
   const side=cl(.58+boat.turn*sign*.38+impact*.24);
   const power=side*(.089+velocity*.264)*(.55+impact);
   voice(sign===1?'wake':'foam',power,sign*.82,.79+.28*velocity+.16*variation());
   if(power>.20&&impact>.71)voice('hoop',.052*impact,sign*.42,.61+variation()*.09,.026);
   wall.next=t+.39+.13*variation()
  }
 }
 function struggle(f,load,slip,dt){
  follow(f,false);
  const dir=f.turn,arm=cl(f.scull||0,-1,1),near=abs(arm);
  const force=cl(f.strength),rate=.99-.23*force+.046*sin(f.idx+f.run*2.35);
  const ready=!f.burst&&f.next<=.42&&f.energy>.05;
  if(ready&&lead!==f.run+1){
   lead=f.run+1;
   voice('coil',.186+.055*force,-dir*.86,rate)
  }
  if(f.burst){
   turn=f.run;
   if(f.run&&f.pilotRun===f.run&&feed!==f.run){
    feed=f.run;
    voice('feed',.158+.123*near,.37*dir+.44*arm,rate+.12*load)
   }
  }else if(turn&&turn===f.run){
   turn=0;
   // An airborne fish already has a landing splash.
   if(f.kind!==2)voice('curl',.146+.053*force,dir*.54,rate*1.07)
  }
  const settled=f.run&&f.pilotCatch===f.run&&grasp!==f.run;
  if(settled){
   grasp=f.run;
   voice('seat',.245+.09*load,.24*dir+.33*arm,.90+.21*load+.09*rate)
  }
  if(f.pulls!==pulls){
   pulls=f.pulls;
   const pitch=.71+.31*load+.12*sin(f.time*8.91);
   if(!settled)voice('pinch',(.104+.078*load)*(ready?.49:1),f.last*.47,pitch)
  }
  // Hand travel and speed of payout move the same strand. A taut line
  // excites its higher partials, an unloaded grip dampens them.
  const strain=cl((f.tension-.72)*3.8),travel=cl(f.pending*6);
  const surge=cl(f.surge),paid=sqrt(slip),moving=f.burst||paid>.08;
  const yieldSpeed=cl(abs(f.giveRate||0)),reach=cl(f.left/26);
  const level=.071*travel*(.65+.52*load+.24*sin(f.time*10.925))+.177*paid+.13*strain+
    near*(.018+.048*load)+.063*yieldSpeed+.034*surge;
  const side=moving?.39*dir+.26*f.angle+.24*arm:ready?-.36*dir+.39*arm:f.last*.45+.24*arm;
  pressure+=(level-pressure)*(1-exp(-dt*(level>pressure?32:13)));
  bank+=(side-bank)*(1-exp(-dt*15));
  rub(pressure,bank,.38+.48*sqrt(load)+.52*paid+.28*strain+.113*surge+.122*(1-reach)+.08*yieldSpeed)
 }
 function update(dt){
  if(!online()){if(master)idle();else if(muted||play==='fight')remember();return}
  const cast=play==='drop',fight=play==='fight',sail=play==='sail'||boat.coast>.02;
  if(!cast&&!fight&&!sail&&play!=='nibble'&&play!=='net'){
   // Let one-shots finish under the new scene, but never sustain a stale line.
   if(slide)rub(0,0,1);
   phase='';elapsed=0;return
  }
  elapsed+=dt;
  if(phase!==play){
   phase=play;pulse=-1;pulls=0;paid=rope?.out||0;swallowed=dipped=false;
   if(!fight)follow(null,false);
   if(!sail)for(const wall of walls){wall.head=null;wall.next=0}
  }
  if(elapsed<.032)return;
  const span=elapsed;elapsed=0;bus();
  if(sail)wake(span);
  if(cast){
   const speed=cl((rope.out-paid)/span/4.2);paid=rope.out;
   rub(speed*(.151-.055*deep),-.49+.12*cl(rope.bend,-1,1),.39+.47*speed)
  }else if(fight){
   const f=duel,load=cl(f.tension),slip=cl(f.slip/3.7);
   if(riding(lesson)&&!lesson.sounder&&lesson.folio==null)return struggle(f,load,slip,span);
   const taut=cl((f.tension-.81)*4),take=cl(f.pending*9);
   if(f.pulls!==pulls){
    pulls=f.pulls;
    voice('pinch',.17+.097*load,f.last*.65,.68+.19*load+.08*variation())
   }
   // Long slip sounds brighter than a hand stroke. High strain remains
   // audible even if the player is gripping hard enough to stop all payout.
   const level=.119*take+.25*sqrt(slip)+.152*taut;
   const pan=slip>.02?f.angle*.85:f.last*.59;
   rub(level,pan,.48+.39*load+.75*slip+.28*taut)
  }else{
   rub(0,0,1);
   if(play==='net'){
    const n=landingPass;
    if(n.stage==='miss'){swallowed=false;dipped=true}
    if(n.stage==='sweep'&&!dipped&&n.wet>.61&&!n.large){
     dipped=true;
     voice('foam',.151,(n.x-720)/550-.18,1.26)
    }
    if(n.stage==='sweep'&&n.band&&!swallowed){
     // The hook and head push a small bow wave through the hoop.
     swallowed=true;
     voice('wake',.17+.046*cl(sqrt(mass)/5),(fx-720)/520,1.2+.13*variation())
    }
   }else if(play==='nibble'&&pulse!==lastPulse&&lastPulse>=0){
    pulse=lastPulse;
    voice(pulse%2?'tap':'tug',.32-.018*pulse,cl((fx-720)/440,-.65,.65),.83+variation()*.19)
   }
  }
 }
 function net(caught,offset){
  if(!online())return;
  bus();
  const p=cl(offset,-1,1),load=cl(sqrt(mass)/5);
  const rail=play==='net'&&landingPass?.large;
  if(rail)voice('pinch',.157,p*.68,.71+.18*variation());
  else voice('hoop',caught?.23:.11,p*.36,.9-.23*load+.1*variation());
  voice(caught?'wake':'foam',caught?.46+.12*load:.26,p*.75,(caught?.88-.13*load:1.42)+variation()*.10,.038);
  if(caught){
   voice('foam',.19,-.14+p*.77,1.19+variation()*.14,.21+.036*variation());
   voice('pinch',.095,p*.82,.87,.33)
  }
 }
 // Replace the old white-noise spray. The bow and net already sound at
 // their physical contact points and should not get an extra periodic hit.
 function surface(size){
  if(!online()||play==='sail'||play==='net'||size<=0)return true;
  bus();
  const turn=play==='fight'&&duel?.burst&&riding(lesson)&&!lesson.sounder&&lesson.folio==null;
  const pan=turn?duel.turn*.67:cl((fx-720)/590,-.78,.78);
  const load=play==='fight'||play==='release'?cl(sqrt(mass)/5):0;
  const depth=play==='drop'||play==='bite'?.5:1;
  voice(variation()<.49?'wake':'foam',min(.47,size)*depth,pan,.92+.32*variation()-.21*load);
  return true
 }
 // A browser without a usable audio graph must never interrupt the simulation.
 function fault(){disabled=soundCtx;idle()}
 return {idle,update,net,fault,surface}
})();
function resonanceTick(dt){try{nearSea.update(dt)}catch{nearSea.fault()}}
function resonanceQuiet(){nearSea.idle()}
function resonanceWash(size){try{return nearSea.surface(size)}catch{nearSea.fault();return false}}
function resonanceNet(success,offset=0){try{nearSea.net(success,offset)}catch{nearSea.fault()}}
