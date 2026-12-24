// Only completed deliveries and the reminder preference persist across sessions.
function createOrders(state,weatherAt,readyTrip,save){
 const rows=[
  {buyer:'海岛水族馆',name:'小丑鱼',bio:'眼斑双锯鱼',id:45,seconds:150,pay:2},
  {buyer:'海港日料店',name:'蓝鳍金枪鱼',bio:'太平洋蓝鳍金枪鱼',id:30,seconds:270,pay:4},
  {buyer:'海岛水族馆',name:'浅水鱼',bio:'任一上层鱼，饵深 ≤ 4 米',id:null,seconds:100,pay:1},
  {buyer:'珊瑚保育站',name:'蓝刺尾鱼',id:46,seconds:150,pay:2},
  {buyer:'海港日料店',name:'真鲷',id:3,seconds:180,pay:3},
  {buyer:'海洋调查队',name:'飞鱼',id:15,seconds:160,pay:2},
  {buyer:'深海研究所',name:'金目鲷',id:66,seconds:210,pay:3},
  {buyer:'海岛水族馆',name:'月光蝶鱼',id:47,seconds:145,pay:2},
  {buyer:'码头食堂',name:'鲣鱼',id:28,seconds:220,pay:3}
 ]
 const stages=['初航','识潮人','海上行家','远洋船长']
 const m={offer:0,open:false,active:null,time:0,auto:true,wait:2.45,ttl:0,result:null,points:0,wins:0,eligible:false,reminded:false}
 function read(data){
  for(const key of ['points','wins'])m[key]=Number.isSafeInteger(data?.[key])&&data[key]>=0&&data[key]<=1e9?data[key]:0
  m.auto=data?.auto!==false
  m.offer=m.wins%rows.length
 }
 function record(){return {points:m.points,wins:m.wins,auto:m.auto}}
 function toggle(){m.auto=!m.auto;m.open=false;m.wait=2.45;m.ttl=0;save()}
 function next(){
  m.offer=(m.offer+1)%rows.length
  m.open=true;m.wait=0;m.ttl=12
 }
 function route(order,area,high,weather){
  let slot=order.id===null?0:firstSchools.flat().indexOf(order.id)
  if(order.id!==null&&slot<0){slot=floodSchools.flat().indexOf(order.id);high=true}
  else if(order.id!==null)high=false
  if(order.id!==null)area=Math.floor(slot/9)
  const tide=high?floodSchools:firstSchools
  const candidates=tide[area].slice(0,3)
  const bed=ports[area].bed
  const center=[2.08,.48*bed,.84*bed][Math.floor(slot%9/3)]
  const depth=cl(center+[0,-.1,.1][weather]*bed,1,order.id===null?2.35:bed-.1)
  return {area,high,bait:slot%3,depth:Math.round(depth*10)/10,candidates}
 }
 const routes=new Map()
 function info(order){
  const key=[order.name,state.area,state.high,weatherAt(0)].join(':')
  if(!routes.has(key)){
   const a=route(order,state.area,state.high,0)
   routes.set(key,route(order,a.area,a.high,weatherAt(a.area)))
  }
  return routes.get(key)
 }
 function sail(order){
  if(!order||!['ready','won','lost'].includes(play)||paused||state.page)return false
  const rt=info(order)
  state.area=rt.area
  state.bait=rt.bait
  state.high=rt.high
  readyTrip()
  state.baitAt=t
  m.open=false
  save()
  return true
 }
 function accept(){
  if(m.active||!m.open||paused)return false
  const o=rows[m.offer]
  if(!sail(o))return false
  m.active=o;m.time=o.seconds;m.eligible=false;m.open=false;m.result=null;m.ttl=0
  return true
 }
 function qualifies(o,id,depth,area,high){
  return o.id!==null?o.id===id:depth>0&&depth<=4&&(high?floodSchools:firstSchools)[area].slice(0,3).includes(id)
 }
 function finish(reason){
  const o=m.active
  if(!o)return
  const done=reason==='完成'
  if(done){m.wins++;m.points+=o.pay;save()}
  m.result={name:o.name,reason,pay:o.pay}
  m.active=null;m.time=0;m.eligible=false;m.open=false;m.ttl=5.6;m.wait=9+Math.random()*9
  m.offer=(m.offer+1)%rows.length
  m.reminded=false
 }
 function begin(){
  m.eligible=!!m.active
  m.from=site;m.flood=flood
  m.result=null
  m.open=false;m.ttl=0
  if(!m.active&&m.auto&&!m.reminded)m.wait=1.4
 }
 function caught(id,depth){
  if(!m.active||!m.eligible||m.time<=0||play!=='net'||landingPass?.stage!=='lift')return
  m.eligible=false
  if(qualifies(m.active,id,depth,m.from,m.flood))finish('完成')
 }
 function tick(dt,safe){
  if(!Number.isFinite(dt)||dt<=0)return
  if(m.active){
   m.time=Math.max(0,m.time-dt)
   if(m.time<=0)finish('超时')
   return
  }
  if(m.ttl>0){
   m.ttl=Math.max(0,m.ttl-dt)
   if(!m.ttl){m.open=false;m.result=null;m.wait=12+Math.random()*12}
  }
  if(m.auto&&!m.result&&!m.open){
   // Count fishing time, but never put an interactive prompt over a live line.
   if(safe||m.reminded)m.wait-=dt
   if(safe&&m.wait<=0){
    if(m.reminded)m.offer=(m.offer+1)%rows.length
    m.reminded=true
    m.open=true
    m.ttl=12
   }
  }
 }
 function act(){
  if(m.active){m.open=!m.open;return}
  m.reminded=true
  m.result=null;m.open=!m.open;m.ttl=m.open?14:0;m.wait=20+Math.random()*15
 }
 // A deliberate hold still controls actual line length, including on a job.
 function target(){
  if(!m.active)return null
  const rt=info(m.active)
  return site===rt.area&&flood===rt.high?rt.depth:null
 }
 const rank=()=>stages[Number(m.points>=2)+Number(m.points>=6)+Number(m.points>=12)]
 return {m,rows,info,rank,sail,next,act,begin,accept,tick,caught,finish,qualifies,target,toggle,read,record}
}
