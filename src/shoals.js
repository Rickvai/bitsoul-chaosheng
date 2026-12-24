// The three bait schools of a free run roll over together every voyage.
// A school on the chart stays the same until the boat catches or passes it.
const visits=[0,0,0,0];
function interceptPoint(){
 if(crossing||play!=='sail'||age<.5)return null;
 const ahead=p=>{
  const dx=p.x-boat.x,dz=p.z-boat.z;
  return dz>=1.45&&p.dist<=8&&abs(dx)<2.65
 };
 return autopilot?(ahead(autopilot)?autopilot:null):boat.ports.find(ahead)||null
}
function manualStop(){
 if(lesson)return;
 if(hunt){killEngine();return}
 const target=interceptPoint();
 if(target)target.ahead=true;
 moor(target)
}
function schoolMatch(){
 return !!boat.spot&&boat.spot.layer===level&&boat.spot.bait===flavor
}
function schoolCredit(){
 if(!schoolMatch())return 0;
 if(lesson){boat.spot=null;return 0}
 const credit=boat.spot.hunted?boat.spot.score:boat.spot.ahead&&!crossing?205:125;
 if(!crossing)boat.spot=null;
 return credit
}
function schoolNotice(){
 const s=boat.spot;
 return (s.hunted?(s.score===360?'正好截住':'靠近了'):s.ahead?'截住了':'追到了')+catalog[port().fish[s.layer*3+s.bait]][0]+'群   ·   '+layers[s.layer]
}
// Foreshortened broken wake. Arcs are drawn from a fixed launch position
// in each school's moving frame and fall away as they leave the origin.
function feedingRing(x,y,u,side,force,light){
 if(u<0||u>=1)return;
 const a=(1-u)*cl(u*11);
 if(!a)return;
 // Cache only the stroke material at a higher density than the nearest
 // school. Radius, fading, position and current still advance every frame.
 let mat=feedingRing.material;
 if(!mat||mat.color!==light||mat.side!==side)mat=feedingRing.material=make();
 const branch=force===.75?0:force===1.1?64:128;
 const piece=mat.tiles[branch+Math.floor(64*u)];
 const size=(7+u*(67-24*u))*force*piece.inv;
 const w=piece.w*size,h=piece.h*size;
 C.globalAlpha=a/piece.peak;
 C.drawImage(mat.canvas,piece.x,piece.y,piece.w,piece.h,x+side*7*u-w*.5,y-h*.5,w,h);
 C.globalAlpha=1;
 function make(){
  // One packed sheet for the current sea only. The left-going arc mirrors
  // its right-going counterpart in the sheet, avoiding per-ring transforms.
  const canvas=document.createElement('canvas'),tiles=[];
  // Nearest magnification is 1.66×. Radius interpolation stretches
  // the first tile by at most 1.07×, hence 1.8 backing pixels suffice.
  const zoom=V.width===W?1.8:2.4;
  canvas.width=zoom===1.8?1200:1520;
  for(const f of [.75,1.1,1.35])for(let j=0;j<64;j++){
   const v=(j+.5)/64,r=(7+v*(67-24*v))*f;
   const w=2*Math.ceil((r+3)*zoom),h=2*Math.ceil((r*.217+3)*zoom);
   const peak=(1-j/64)*cl((j+1)*11/64);
   tiles.push({w,h,v,r,inv:1/(zoom*r),peak});
  }
  // Place long crests first and reuse the gaps for short ripples.
  const rows=[];
  let height=0;
  for(const q of [...tiles].sort((a,b)=>b.r-a.r)){
   let row=rows.find(r=>r.end+q.w<=canvas.width);
   if(!row){
    row={end:0,y:height};rows.push(row);height+=q.h
   }
   q.x=row.end;q.y=row.y;row.end+=q.w
  }
  canvas.height=height;
  const g=canvas.getContext('2d');
  g.lineCap='round';
  for(const q of tiles){
   g.setTransform(side*zoom,0,0,zoom,q.x+q.w*.5,q.y+q.h*.5);
   for(let k=0;k<3;k++){
    const r=q.r*(1-.18*k),offset=.57*k+.32;
    g.beginPath();
    g.ellipse(0,0,r,.217*r,0,offset,offset+.99+q.v*.56);
    g.moveTo(r*cos(pi+offset),r*sin(pi+offset)*.217);
    g.ellipse(0,0,r,.217*r,0,pi+offset,pi+offset+.74+.39*k);
    g.globalAlpha=q.peak*.29;g.strokeStyle='#052e36';g.lineWidth=2.95;g.stroke();
    g.globalAlpha=q.peak*(.99-.27*k);g.strokeStyle=light;g.lineWidth=1.73-.18*k;g.stroke()
   }
  }
  return {canvas,tiles,color:light,side}
 }
}
function flockAtSea(x,y,heading,bank,beat,size,silver){
 C.save();C.translate(x,y);C.rotate(bank);C.scale(size*(1-.18*abs(heading)),size);
 const up=-16*beat;
 // Each outer primary follows the wrist on a short delay.
 const tip=up*.4+6*sin(beat*1.9)-1;
 for(let wing of [-1,1]){
  C.save();C.scale(wing*(1+.29*heading*wing),1);
  C.beginPath();C.moveTo(-1,1);C.quadraticCurveTo(10,up-6,18,up);
  C.quadraticCurveTo(27,up+1,34,up+tip);C.quadraticCurveTo(21,up+4,16,up+4);
  C.lineTo(6,5);C.lineTo(0,3);C.closePath();
  C.fillStyle=wing<0?'#243e43':'#46616a';C.fill();
  C.beginPath();C.moveTo(0,0);C.quadraticCurveTo(9,up-5,16,up);
  C.quadraticCurveTo(24,up+2,28,up+tip*.62);
  C.lineTo(16,up+2.2);C.lineTo(2,4);C.closePath();C.fillStyle=silver;C.fill();
  C.restore()
 }
 C.scale(heading,1);
 const head=flockAtSea.head||(flockAtSea.head=new Path2D('M-12 5 L-2 0 Q7 -7 11 0 L16 1 Q6 1 5 4 Q0 7 -12 5'));
 path(head,silver,'#203946',1);
 C.restore()
}
function feedingWater(spot,scale,i){
 const light=['#fff9da','#e4ffff','#ffdeaa','#badfea'][site];
 const direction=spot.dir||(port().flow>0?1:-1);
 const seed=spot.layer*.294+spot.bait*.12+i*.37;
 const lift=elevation(spot.x,spot.z,t);
 C.save();C.scale(scale,scale);C.translate(0,-lift*26);
 // Flashing flanks of forage fish, then their launch and landing waves.
 // Only prey break the surface over deep schools.
 for(let j=0;j<6;j++){
  const q=(t*(.503+.017*j)+seed+.341*j)%1;
  const x=89*sin(j*3.852+seed)+7*cos(t+j),y=13*sin(j*7.71)+4*sin(t*3+seed+j);
  const u=cl((q-.11)/.229),arc=sin(pi*u);
  const w=21+j*2.5,dx=direction*104*(u-.5);
  const z=y-arc*(19+5.1*j);
  feedingRing(x-52*direction,y,(q-.11)*2.09,direction,.75,light);
  feedingRing(x+52*direction,y,(q-.339)*1.73,direction,1.1,light);
  C.save();
  if(arc>.003){
   shade(x+dx,y+4,19,4,.36);
   C.translate(x+dx,z);C.rotate(direction*(u-.5)*1.87);C.scale(direction,1);
   printFish([13,20,15,14][site],0,0,w*1.34,w*.79);
   line(-.27*w,-1,.25*w,-1,light,1.42);
  }else{
   const s=cl((q-.339)/.77);
   C.translate(x+direction*(52-104*s),y+6+7*sin(s*pi));
   C.rotate(.12*sin(t*3+j));
   C.globalAlpha=.28+.12*cos(j+8*t);
   const shadow=feedingWater.shadow||(feedingWater.shadow=new Path2D('M-24 -1 L-32 -6 L-28 0 L-32 5 L-23 2 Q4 6 9 -1 Q-5 -5 -24 -1'));
   path(shadow,'#042c33');
   line(-18,-1,4,-1,light,1.25)
  }
  C.restore()
 }
 // A dipping tern identifies a shallow school before the fish label
 // appears. In the moonlit cove the same cue is a flash of silver prey.
 if(spot.layer===0&&site!==3){
  for(let j=0;j<2;j++){
   const u=(t*.213+j*.5+seed)%1;
   const down=pow(max(0,cos(ta*u)),5);
   const x=direction*152*sin(ta*u),y=-133+122*down+11*sin(t*1.4+j);
   feedingRing(0,0,u*5.5,direction,1.35,light);
   const bank=cl(-direction*sin(ta*u)*down*2.3,-.85,.85);
   flockAtSea(x,y,direction*cos(ta*u),bank,.19+.81*sin(9*t+j)*(.99-.54*down),.84-.11*j,light)
  }
 }
 C.restore()
}
function schoolCaption(p,i,x,y,scale,d){
 if(lesson?.chum&&play==='sail')return
 const aiming=autopilot===p,name=catalog[port().fish[p.layer*3+p.bait]][0];
 if(!(crossing||d<18||(d<23&&i===2)||aiming))return;
 const side=cl(x-720,-1,1)||1;
 let sx=cl(x+side*min(139,47+90*scale),143,1297);
 const sy=min(514,y-55-12*scale-i*29);
 if(crossing)sx=cl(sx,i?872:148,i?1293:555);
 if(!crossing&&sx>1087&&sy<345)sx=1008;
 const cue=p===interceptPoint(),color=cue?jade:aiming?gold:ivory;
 if(!canScatter())button(sx,sy+10,258,89,()=>{if(crossing)passageAim(i);else autopilot=p});
 const end=x+side*9;
 line(sx,sy+17,end,y-6,'#14292f8c',2.8);
 line(sx,sy+17,end,y-6,color,1.25);
 const str=(aiming?'▸ ':'')+name+'   '+Math.ceil(p.dist)+' 米';
 const cache=schoolCaption.labels||(schoolCaption.labels=new WeakMap());
 let ink=cache.get(p);
 const scaleX=V.width/W;
 if(!ink||ink.str!==str||ink.color!==color||ink.scaleX!==scaleX){
  const tile=ink?ink.tile:document.createElement('canvas');
  const g=tile.getContext('2d');
  g.font='25px '+kai;
  const w=(g.measureText(str).width*.5+16)*1.29;
  tile.width=2*Math.ceil(w*scaleX);tile.height=2*Math.ceil(31*scaleX);
  g.setTransform(scaleX,0,0,scaleX,tile.width*.5,tile.height*.5);
  g.save();g.scale(w,31);
  const wash=g.createRadialGradient(0,0,.12,0,0,1);
  wash.addColorStop(0,'#092d3eb8');wash.addColorStop(.51,'#092d3e9d');wash.addColorStop(1,'#092d3e00');
  g.fillStyle=wash;g.fillRect(-1,-1,2,2);g.restore();
  g.font='25px '+kai;g.textBaseline='middle';g.textAlign='center';
  g.strokeStyle='#0a2139b0';g.lineWidth=3;g.strokeText(str,0,0);
  g.fillStyle=color;g.fillText(str,0,0);
  ink={str,color,tile,scaleX};cache.set(p,ink)
 }
 // One physical source pixel to one destination pixel. Only the moving
 // label snaps to the physical grid. The pointer and leader stay continuous.
 const {tile}=ink;
 C.drawImage(tile,(round(sx*scaleX)-tile.width*.5)/scaleX,
  (round(sy*scaleX)-tile.height*.5)/scaleX,tile.width/scaleX,tile.height/scaleX)
}
function shoals(){
 if(play!=='sail')return;
 for(let i=boat.ports.length-1;i>=0;i--){
  const p=boat.ports[i],d=p.z-boat.z;
  if(d<-.25)continue;
  const x=720+(p.x-boat.x)*990/(d+3.5)-boat.turn*35;
  const y=(site===0?343:382)+996/(d+4.1),scale=cl(11.6/(d+3),.37,1.66);
  if(p.argent&&lesson?.runSea){
   if(x>-230&&x<1670)silverSpray(p,x,y,cl(20/(d+3.5),.83,1.75),lesson.runSea)
   continue
  }
  if(lesson?.runSea?.commit||x<32||x>1408)continue;
  C.save();C.translate(x,y);feedingWater(p,scale,i);C.restore();
  schoolCaption(p,i,x,y,scale,d)
 }
}
