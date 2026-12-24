// Three different feeding layers bring moon jellies into the cove. Use
// the angler's local species log, including fish from earlier releases.
function layerMask(i=site){
 let bits=0;
 const fish=ports[i].fish;
 for(let k=0;k<fish.length;k++)if(historyBook[fish[k]]?.count>0)bits|=1<<Math.floor(k/3);
 return bits
}
function layerCount(bits){return (bits&1)+((bits>>1)&1)+((bits>>2)&1)}
function moonCast(i,slot){
 const g=ternCast(i,slot);
 g.escortBird=false;
 return g
}
function unvisitedWater(i=site){
 const bits=layerMask(i);
 if(bits===7)return null;
 const slot=beginnerPath[i].find(k=>!(bits&(1<<Math.floor(k/3))));
 return slot==null?null:moonCast(i,slot)
}
// Give the two shoals different consequences. The first is the next
// easy cast. The second favours an unvisited, different feeding layer.
function schoolsAhead(i,lead){
 const fish=ports[i].fish,bits=layerMask(i);
 if(lead.site!==i||historyBook[lead.id])return [];
 let best=-1,other=-1;
 for(const slot of beginnerPath[i]){
  if(historyBook[fish[slot]]||slot===lead.slot)continue;
  const layer=Math.floor(slot/3);
  const s=(layer!==lead.layer?4:0)+(!(bits&(1<<layer))?2:0)
    +(layer===lead.layer+1?1:0);
  if(s>best){other=slot;best=s}
 }
 if(other<0)return [];
 return [lead,moonCast(i,other)]
}
// The two shoals are still independent choices. The centre action helps
// the first voyage cover an unvisited depth even on a missed net bonus.
function layerGuide(){
 if(!riding(lesson)||lesson.sounder||lesson.folio!=null||lesson.branch||
    crossing||mission||!duel||localCatch()>=3||!historyBook[selected])return null;
 const g=unvisitedWater(site);
 return g?{...g,waterGuide:true}:null
}
function outsideNet(){
 if(play!=='won'||!riding(lesson)||lesson.folio!=null||lesson.sounder||lesson.branch||localCatch()>=3||
   crossing||mission||duel.visitor||duel.ternTrip||duel.drawn||duel.turtleArrival||
   duel.pod||duel.offered||duel.newMoon||folioReady())return null;
 if(!duel.nearby)duel.nearby=schoolsAhead(site,nextGoal(site,false,selected,false));
 return duel.nearby.length===2?duel.nearby:null
}
function steerToFish(side,key=null){
 if(!visible()||paused||journal||rubbing||bay||cove||folio||chart||pageMap||vista||age<.52)return;
 const g=outsideNet()?.[side];
 if(!g||g.site!==site||historyBook[g.id])return;
 lesson.branch={...g,fromNet:side+1,leadFish:selected};
 act(1);
 if(play==='release'&&key!==null)earlyGrip(key);
 hit=[];invalidate()
}
function netFishOffer(rows){
 const compact=pocketHUD(),tiny=compact&&squareHUD();
 const fade=gripEase(age,.2,.69),bits=layerMask();
 const keys=lastControl==='keys';
 if(!fade)return;
 // At most two small views, in one WebGL buffer. No readback.
 const pair=rows.map((g,i)=>{
  const sign=i?-1:1,cx=i?1210:230;
  const focus=lastControl==='mouse'&&abs(hover[0]-cx)<185&&abs(hover[1]-503)<137;
  const phase=t*(1.04+.13*i)+g.id*.71;
  const wave=sin(phase*.87),p=age-.2;
  const x=cx+sign*(30*wave-137*(1-gripEase(p,0,.84)));
  const y=(i?450:482)+6*cos(phase*1.3)+2*sin(t*2.8+cx*.1)+15*(1-fade);
  const w=(focus?298:274)+g.layer*11;
  const a=.26*sin(phase*.57),r=.13*cos(phase*.73),beat=phase*3.72;
  const haze=focus?.015:.063;
  const paint=swimmer&&V.width<=1920?swimmer(g.id,0,0,w,beat,a,r,haze,i):null;
  return {g,sign,cx,focus,phase,x,y,w,paint,beat,a,r,haze}
 });
 for(const [i,q] of pair.entries()){
  const {g,sign,cx,focus,phase,x,y,w,paint,beat,a,r,haze}=q;
  const fresh=!(bits&(1<<g.layer));
  C.save();C.globalAlpha=fade;
  C.save();C.translate(x,y);C.scale(sign,1);
  shade(-9,16,178,64,.63);
  C.rotate(.052*sin(phase*1.44));
  C.globalAlpha=fade*(focus?1:.93);
  if(paint)paint();else fishArt(g.id,0,0,w,beat,a,r,haze);
  C.restore();
  C.save();C.translate(x,y);C.scale(sign,1);
  for(let k=0;k<4;k++){
   const p=phase*1.64+k*1.58,b=25+7*k;
   const l=-w*.55+28*sin(p*.7),m=74+25*cos(p);
   C.beginPath();C.moveTo(l,b+9*sin(p));C.quadraticCurveTo(-50,b-8*cos(p),m+41,b+4*sin(p*.63));
   C.lineWidth=k?1.7:2.7;
   C.strokeStyle=grad(l,0,m+41,0,'#75e4d800',k?'#b6eee680':'#ffefb89e','#75e4d800');C.stroke()
  }
  C.restore();
  tideWash(cx,569,241,97,.79);
  const prefix=keys?String(i+1)+'  ':'';
  tx(prefix+g.name,cx,553,min(tiny?46:compact?40:34,346/(g.name.length+prefix.length*.61)),focus?gold:ivory,brush);
  tx(layers[g.layer]+(fresh?'  ·  未探':''),cx,598,tiny?35:compact?31:24,fresh?gold:ivory);
  if(age>=.52)button(cx,503,376,273,()=>steerToFish(i));
  C.restore()
 }
}
function setMoonArrival(f,id,fresh){
 if(!fresh||!riding(lesson)||lesson.folio!=null||lesson.sounder||layerMask()!==7)return;
 const list=ports[site].fish,slot=list.indexOf(id);
 if(slot<0)return;
 const start=3*Math.floor(slot/3);
 for(let i=start;i<start+3;i++)if(i!==slot&&historyBook[list[i]])return;
 f.newMoon=true
}
function netHint(){
 if(duel.newMoon&&duel.turtleArrival)return '海龟带着海月水母来了';
 if(duel.newMoon&&!duel.visitor)return '三层齐了，点网里的鱼看海月水母';
 const bits=layerMask();
 if(bits===7)return '三层齐了，去看海月';
 const g=layerGuide();
 if(!g)return '';
 return '下一尾   ·   '+layers[g.layer]+'的'+g.name
}
function homeShoal(){
 if(!historyBook[selected])return;
 const hot=button(720,402,498,249,()=>openBay(site));
 tideWash(720,503,185,44,.62);
 tx('随鱼入海  ›',720,507,pocketHUD()?31:23,hot?gold:ivory)
}
