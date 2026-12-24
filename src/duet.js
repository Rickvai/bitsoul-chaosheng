// An earned photo outing. The two observations live on independent
// catches, so an old log can be eligible without another migration.
let duet=null;
function duetReady(i=site){return !!(wingsAt(i)&&podCount(i))}
function duetTotal(){return ports.reduce((sum,_,i)=>sum+Number(duetReady(i)),0)}
function duetOpen(x=657,y=543){
 if(!duetReady())return;
 if(play==='won')reset();
 gliderView=podSilent=false;
 closePod(true);
 duet={x,y,apex:null,washed:false};
}
function callPod(x,y){
 if(!duet||duet.apex!==null||podPhoto||!visible())return;
 duet.x=cl(x,423,1017);
 duet.y=cl(y,368,650);
 duet.apex=t+1.38;
 pluck(662,.054,.79,984,(duet.x-720)/390);
 hit=[];invalidate()
}
function duetKey(k){
 if(!duet)return false;
 if(k==='KeyR'&&podPhoto){duetOpen(duet.x,duet.y);return true}
 if(k==='Space'||k==='Enter'){
  if(!podPhoto)callPod(duet.x,duet.y);
  return true
 }
 if(k.startsWith('Arrow')){
  if(duet.apex===null){
   if(k==='ArrowLeft'||k==='ArrowRight')duet.x=cl(duet.x+(k==='ArrowLeft'?-94:94),423,1017);
   else duet.y=cl(duet.y+(k==='ArrowUp'?-65:65),368,650)
  }
  return true
 }
 return false
}
function duetPose(){
 const q=duet;
 const span=(q.y-368)/282;
 const x=q.x,y=500+112*span;
 const u=q.apex===null?-1.38:t-q.apex;
 const dir=x<=720?1:-1;
 const size=.92+.32*span;
 const separation=268+31*span;
 const flying=q.apex!==null;
 let count=0;
 if(flying){
  // All three trajectories use the same world clock. The shutter waits
  // for the top of the dolphin's arc, while the leading fish banks.
  const lead=x+dir*separation,behind=x-dir*separation;
  const speed=388,dt=1.23,backDt=.79;
  count+=glideRun(lead-dir*dt*speed,481+42*span,speed*2.16,2.16,244+21*span,.72+.16*span,u+dt,dir,3.71,false);
  count+=glideRun(behind-dir*backDt*speed,488+19*span,speed*2.12,2.12,128+35*span,.58+.12*span,u+backDt,dir,.56,false);
  if(porpoise(x,y,size,u,1.27,448,dir,false))count++;
  if(!q.washed&&u>=-.68){q.washed=true;wash(.21)}
 }
 // A short disturbance at the touched point, gone before the picture.
 if(!flying||u<-.62){
  const clock=flying?u+1.38:(t-lastWave)%1.7;
  C.save();C.translate(x,q.y);
  C.lineCap='round';
  for(let j=0;j<3;j++){
   const p=(clock*.58+j*.31)%1;
   const r=11+69*p;
   C.globalAlpha=(1-p)*cl(p*6)*cl((-u-.62)*3.4);
   C.beginPath();C.ellipse(0,0,r,r*.21,-.044,.06,ta-.42);
   C.strokeStyle='#08354d';C.lineWidth=3.6;C.stroke();
   C.strokeStyle=j===1?'#f8d492':'#fff7df';C.lineWidth=1.8;C.stroke()
  }
  C.restore()
 }
 podFrame={count,u,pass:0};
 return count
}
function duetView(){
 if(!podPhoto){
  duetPose();
  if(duet.apex!==null&&podFrame.u>=0&&podFrame.count===3)podShot();
  // A suspended browser can resume in the middle of a leap. Never
  // commit a partial picture or strand the player without a retry.
  if(!podPhoto&&podFrame.u>.28){duet.apex=null;duet.washed=false}
 }
 if(podPhoto)C.drawImage(podPhoto.canvas,0,0,W,H);
 rect(0,0,W,123,grad(0,0,0,123,'#031826b9','#0a192300'));
 rect(0,615,W,195,grad(0,615,0,810,'#051c2500','#051c25dc'));
 tx('‹  回港',115,55,26);button(115,55,198,101,()=>closePod());
 tx(port().n+'   ·   飞鱼伴豚     '+duetTotal()+' / 4',720,54,28,podPhoto?gold:ivory);
 if(podPhoto){
  action(touchHints()?'再 拍 一 次':'再拍一次   R',224,727,240,()=>duetOpen(duet.x,duet.y));
  action(touchHints()?'保 存 图 片':'保存图片   S',1200,726,261,savePod,true);
  tx('换个位置，还能拍到不同的浪',720,726,24);
  return
 }
 if(duet.apex!==null){
  tx('它们来了',720,727,36,gold,brush);
  return
 }
 tx(touchHints()?'点一处水面，海豚会从那里跃起':'点水面选位置，或按方向键调整',720,661,25);
 action(touchHints()?'唤海豚合影':'空格唤海豚',720,733,240,()=>callPod(duet.x,duet.y),true);
 action('观飞鱼',209,729,212,()=>wingTour(true));
 action('去观豚',1234,729,212,()=>wingTour(false))
}
