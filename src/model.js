const catalog=[
['鲐鱼',.5,0],['大魣',6.7,1],['鲯鳅',12,2],['真鲷',2.6,3],['黄鳍金枪鱼',22,4],['赤点石斑',4,5],['平鳍旗鱼',31,2],['笠鲉',1.4,5],['牙鲆',3,6],['带鱼',2.2,1],['灰礁鲨',24,4],['绿鳍鱼',.9,6],
['沙丁鱼',.18,0],['竹荚鱼',.44,0],['秋刀鱼',.23,1],['飞鱼',.45,2],['银鲳',.8,3],['黑鲷',1.7,3],['大黄鱼',1.32,3],['花鲈',4.9,2],['金鳞鱼',.52,0],['蓑鲉',.86,5],['大泷六线鱼',1.1,6],['星鳗',1.8,7],
['豹纹鳃棘鲈',5.6,5],['鰤鱼',10.1,4],['金线鱼',.64,3],['青鹦嘴鱼',2.2,6],['鲣鱼',5.2,4],['刺鲅',17,1],['太平洋蓝鳍金枪鱼',35,4],['纺锤鰤',4,1],['红鳍笛鲷',4.6,3],['浪人鲹',16,4],['裸盖鱼',4.8,6],['黑边石斑',3.7,5]];
const ports=[
{n:'栖霞湾',flow:.16,bed:12,fish:[13,12,0,16,18,19,11,8,17],sky:'晓晴',land:'浅沙'},
{n:'听潮礁',flow:-.37,bed:18,fish:[20,27,25,21,26,33,7,22,5],sky:'海雾',land:'岩礁'},
{n:'逐日洋',flow:.62,bed:32,fish:[15,2,6,31,28,29,4,30,10],sky:'夕照',land:'陆坡'},
{n:'望月岬',flow:-.46,bed:24,fish:[14,9,1,3,32,24,23,34,35],sky:'月出',land:'暗礁'}];
const layers=['上层','中层','深层'],baits=['虾饵','鱼块','拟饵'],moveNames=['短促摆尾','横向疾走','破水腾跃','绕圈反拉','长程疾冲','回礁下钻','贴底抵抗','扭身折返'];
const advice=['小幅多次，跟住短促的摆尾','游向一侧时顺势放线','跃起松手，入水后再提','等它绕完一圈，再把余线拉回来','冲刺先松手，力竭时连续收','下潜前把线收紧，别让它碰礁','慢慢抬离底，出沙后再收','跟紧折返，转向时别给太多余线'];
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),G=9.81,rho=1025,step=1/120;
const waveSet=[[.117,1.27,.3],[.08,1.93,-.55],[.035,4.18,1.26],[.018,7.34,2.53]];
// Six hull samples, a suspended line and a net share these immutable bands.
// Retain the operation order of the wave equation so heave stays phase locked.
const waterBands=waveSet.map(([a,k,b])=>({a,k,x:Math.sin(b),z:Math.cos(b),rate:Math.sqrt(G*k)}));
function bandHeight(w,x,z,t){return w.a*Math.sin(w.k*(x*w.x+z*w.z)-w.rate*t*.65)}
function elevation(x,z,t){
 return bandHeight(waterBands[0],x,z,t)+bandHeight(waterBands[1],x,z,t)
       +bandHeight(waterBands[2],x,z,t)+bandHeight(waterBands[3],x,z,t)
}
// A short pull takes line out of the water, then lets it fall back.
function liftAt(remaining) {
 const phase=clamp(1-remaining/.68);
 return phase<.32 ? .34*(1-Math.cos(Math.PI*phase/.32))/2 : .34*(1+Math.cos(Math.PI*(phase-.32)/.68))/2
}
class Line{
 constructor(){this.n=10;this.p=Array.from({length:11},(_,i)=>({x:0,y:.014*i,u:0,v:0}));this.out=.14;this.depth=0;this.bend=0}
 sink(dt,time,current,mass,bed,letgo,lift=0,xBoat=0,zBoat=0){
 const p=this.p,n=this.n,m=mass/1000,L=this.out/n,anchor=p[0];anchor.y=-elevation(xBoat,zBoat,time)*.6;
 for(let i=1;i<=n;i++){
 let a=p[i],u=p[i-1],dx=a.x-u.x,dy=a.y-u.y,l=Math.hypot(dx,dy)||1;
 a.X=a.x;a.Y=a.y;let c=current*(1-.37*clamp(a.y/bed))+.053*Math.cos(time*2.42-a.y)*Math.exp(-.29*a.y);
 let rx=c-a.u,ry=-a.v,area=.00014*Math.pow(m/.06,2/3)+.000064;
 if(i===n){
 let drag=.5*rho*.79*area*Math.hypot(rx,ry)/m;
 a.u+=dt*drag*rx;a.v+=dt*(G*(1-rho/7800)+drag*ry);
 }else{
 let normal=(rx*dy-ry*dx)/l;
 let inertia=.0015+.003*L;
 let accel=clamp(.5*rho*1.18*.00036*L*normal*Math.abs(normal)/inertia,-29,29);
 a.u+=dt*(accel*dy/l+rx*.27);a.v+=dt*(.47-accel*dx/l+ry*.27)
 }
 a.x+=dt*a.u;a.y+=dt*a.v
 }
 const last=p[n];
 if(letgo){let d=0;for(let i=1;i<=n;i++)d+=Math.hypot(p[i].x-p[i-1].x,p[i].y-p[i-1].y);this.out=Math.min(bed*1.45,this.out+dt*4.2,Math.max(this.out,d-.001))}
 const len=Math.max(.14,this.out-lift)/n;
 for(let k=0;k<10;k++)for(let j=1;j<=n;j++){
 let i=k%2?n+1-j:j,a=p[i-1],b=p[i],x=b.x-a.x,y=b.y-a.y,d=Math.hypot(x,y);
 if(d<=len)continue;
 let w=i===1?0:i===n?m/(m+.0021):.5,s=(d-len)/d;
 a.x+=x*s*w;a.y+=y*s*w;b.x-=x*s*(1-w);b.y-=y*s*(1-w);
 }
 for(let i=1;i<=n;i++){let a=p[i];a.y=clamp(a.y,anchor.y,bed);a.u=clamp((a.x-a.X)/dt,-6,6)*.994;a.v=clamp((a.y-a.Y)/dt,-6,6)*.993}
 this.depth=clamp(last.y,0,bed);this.bend=last.x
 }}
// Each pattern changes how the fish loads the line. Coefficients tune play, not measured species data.
function drive(k,u){
 const envelope=Math.sin(Math.PI*u);
 switch(k){
 case 0:return envelope*(.62+.48*Math.cos(4*Math.PI*u));
 case 1:return Math.pow(envelope,.82);
 case 2:return envelope*(1.07+.37*Math.cos(2*Math.PI*u));
 case 3:return envelope*(.92+.21*Math.sin(4*Math.PI*u));
 case 4:return Math.pow(envelope,.69);
 case 5:return Math.pow(envelope,.76)*(1.28-.56*u);
 case 6:return Math.pow(envelope,.55)*.87;
 case 7:return envelope*(.76-.43*Math.cos(Math.PI*4*u));
 }
}
class Fight{
 constructor(idx,depth,kg){
 this.idx=idx;this.kg=kg;this.surge=0;this.slip=0;this.fatigue=0;this.kind=catalog[idx][2];this.strength=clamp(Math.log(kg+1)/3.56);this.r=Math.max(3.2,depth);this.left=this.r-.09;this.v=0;this.energy=1;this.time=0;this.timer=0;this.burst=0;this.leap=0;this.turn=1;this.next=1.38+idx%5*.095;this.tension=.32;this.damage=0;this.loose=0;this.pending=0;this.held=0;this.last=0;this.combo=0;this.pulls=0;this.best=0;this.cool=0;this.win=false;this.fail='';this.run=0;this.angle=0;this.danger=0;
 this.guided=0;this.guide=0;this.denied=0;this.trim=0
 }
 // Read the first run. Fish that circle back must be turned on the exit.
 bank(upcoming=false){
  if(this.kind===2)return 0;
  const lead=upcoming?-this.turn:this.turn;
  return this.kind===3||this.kind===7?lead:-lead
 }
 steerLine(hand){
  if(this.burst<=0||this.guide||this.kind===2||this.fail||this.win)return 0;
  this.guide=hand===this.bank()?1:-1;
  if(this.guide>0)this.guided++;else this.denied++;
  return this.guide
 }
 // A held stroke can continue across up to five physical hand-offs.
 // The hand-offs move the same line, without creating combo or reversal credit.
 canGather(){
  return this.energy<=.05&&!this.burst&&this.left>2.65&&!!this.last&&this.tension<.7&&!this.win&&!this.fail
 }
 gather(hold){
  if(!this.chain)return false;
  if(!hold||this.burst||this.energy>.05||this.tension>=.82||this.win||this.fail||this.left<=1.15){
   this.chain=0;return false
  }
  if(this.timer<.455||this.pending>.005||this.tension>.68)return false;
  return this.haul(-this.last,true)
 }
 haul(side,follow=false){
 if(this.cool>0||this.win||this.fail)return false;
 let rhythm=this.timer>.27&&this.timer<1.36,alternate=side!==this.last;
 let grip=this.tension<.79&&this.burst<=0;
 this.chain=follow?this.chain-1:alternate&&this.canGather()?5:0;
 if(follow)this.gathered=(this.gathered||0)+1;
 this.combo=!follow&&alternate&&grip&&(rhythm||!this.last)?this.combo+1:0;
 this.best=Math.max(this.best,this.combo);this.timer=0;this.cool=.255;this.last=side;this.pulls++;
 this.pending=Math.min(1.22,this.pending+(follow?1.04:alternate?.81:.29)*(1+.047*Math.min(this.combo,5)));
 this.fatigue=(alternate?.105:.06)*(grip?1:.32)/(1+.65*this.strength);
 return true
 }
 update(dt,hold,flow,heave){
 if(this.win||this.fail)return;
 let k=this.kind,s=this.strength;
 this.time+=dt;this.timer+=dt;this.cool=Math.max(0,this.cool-dt);this.held=hold?this.held+dt:0;
 this.next=this.energy<=.05?99:this.next-dt;this.burst=Math.max(0,this.burst-dt);
 if(this.next<=0&&this.energy>.05){
 this.run++;this.turn*=-1;this.guide=this.trim=0;this.burst=this.span=[.51,.81,.94,1.04,1.47,.97,.85,1.08][k]*(.93+s*.2);
 this.next=this.span+2.32+(this.idx%6)*.13+1.2*(1-this.energy)
 }
 let u=this.burst>0?1-this.burst/this.span:0;
 // Redirect only the surge component. No free retrieval, even on a correct read.
 this.trim+=((this.burst?this.guide:0)-this.trim)*(1-Math.exp(-11*dt));
 let b=this.surge=drive(k,u)*(1-this.trim*(this.trim<0?.16:.46));
 this.leap=k===2&&this.burst>0?4.905*this.burst*(this.span-this.burst):0;
 let direction=k===3?Math.cos(Math.PI*u):k===7&&u>.48?-1:1;
 let a=this.turn*(b*[.24,1.05,.54,.73,.46,.12,.17,.87][k]*direction+.19*Math.sin(this.time*2.8+this.idx));
 a+=this.bank()*Math.max(this.trim,0)*.32*Math.sin(u*Math.PI);
 this.angle+=(a-this.angle)*dt*5;
 const extraLoad=this.tandem?tandemForce(this,dt,flow):0;
 const M=1.03+Math.sqrt(this.kg)*.35+(this.tandem?.27*Math.sqrt(this.tandem.kg):0);
 const limit=31;
 const rel=this.v-Math.abs(flow)*.38;
 const thrust=(2.7+3.7*s+Math.sin(this.time*4.62)*1.68)*(this.energy+.26)+b*(22+15*s)*(1+.12*Math.sin(this.idx));
 // A released long pull must not keep hauling into the breaking load.
 // Keep the take-up while the line is slack. Under load, open the palm
 // after the short grip impulse and hand control back to the slip model.
 if(!hold&&this.cool===0&&this.tension>.91&&this.damage>.31)this.pending=0;
 let stroke=this.quick?quickStroke(this,dt):Math.min(this.pending,dt*2.42);
 this.energy=Math.max(0,this.energy-stroke*this.fatigue*(.62+.38*clamp(this.tension/.26)));this.pending-=stroke;
 const extra=this.drawRequest?drawStroke(this,dt,stroke):0;
 this.left=Math.max(.25,this.left-stroke-extra);
 const distance=this.r+heave*.56+this.leap*.11;
 let stretch=distance-this.left-(this.giveReach||0);
 if(this.liftBack)stretch+=this.liftBack.extension;
 let spring=clamp(95/(1+this.left*.057),31,95);
 let F=stretch>0?Math.max(0,spring*stretch+(this.v-(this.giveRate||0))*4.3):0;
 this.slip=0;
 if(!hold&&this.pending<=.001&&F>limit*.48){let slip=this.slip=Math.min(3.7,(F-limit*.48)*.31);this.left+=dt*slip;F=Math.min(F,limit*.75)}
 let drag=1.42*rel*Math.abs(rel);
 this.v+=dt*(thrust+extraLoad-F-drag-2.15*this.v)/M;
 this.r=Math.max(.23,this.r+this.v*dt);
 this.tension=clamp(F/limit,0,1.23);
 let high=this.tension>.936;
 this.damage=clamp(this.damage+dt*(high?2.75:-2.1));
 this.loose=clamp(this.loose+dt*(stretch<-.46?1.65:-1.7));
 this.danger=clamp(this.danger+dt*((k===5||k===6)&&b>.22&&this.timer>1.65&&this.trim<.55?1.66:-.48));
 if(this.burst>0)this.energy=Math.max(0,this.energy-dt*(.072+.073*b));
 if(this.damage>=1)this.fail='鱼线绷断了';
 else if((this.timer>5.2&&this.time-(this.regripAt||0)>5.2)||this.time>80)this.fail='搏鱼太久，鱼挣开了钩';
 else if(this.loose>=1)this.fail='余线太松，鱼甩掉了钩';
 else if(this.danger>=1)this.fail='鱼钻进了礁缝';
 else if(this.r<1.05&&this.energy<.27&&this.burst<=0)this.win=true
 }
}

