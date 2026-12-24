// A second snood above the main bait belongs to this cast alone. Its fish
// is chosen when the boat meets the school, not after the timing decision.
function neighbouringFish(i,id){
 const list=ports[i].fish,k=list.indexOf(id)
 if(k<0)return []
 const layer=Math.floor(k/3)
 const tiers=list.map((j,s)=>({id:j,tier:Math.floor(s/3),bait:s%3}))
  .filter(v=>v.id!==id&&catalog[v.id][1]<=5.6)
 const d=Math.min(...tiers.map(v=>Math.abs(v.tier-layer)))
 return tiers.filter(v=>Math.abs(v.tier-layer)===d)
}
function rigSideBait(r){
 const g=lesson
 if(!g||!r?.met||r.baited||!r.commit||r.other!==autopilot||!riding(g))return
 const pool=neighbouringFish(site,g.id)
 if(!pool.length)return
 // Use both bait combinations on a return trip; keep a matching layer
 // wherever the school contains a second species of suitable size.
 const prior=historyBook[g.id]?.count||0
 // The sailing direction already alternates with the catch count. Keep
 // the initial side as a fixed offset so the two cycles cannot cancel.
 const offset=g.fromNet?(r.sign===1?0:1):(site+g.slot)%2
 const pick=pool[(prior+offset)%pool.length]
 const k=catalog[pick.id][2]
 r.baited={...pick,open:.25+.038*(k%4),close:1.82+.038*(k%4)}
}
function tandemRig(g=lesson){
 const r=g?.runSea
 if(!r?.baited||!r.met||r.other!==boat.spot||r.used||!r.rolled||r.mass!==mass||
    g.site!==site||g.id!==selected||g.id===r.baited.id||r.line!==rope)return null
 return r.baited
}
function twinMouth(k,seconds){
 return !!k&&seconds>=k.open&&seconds<k.close
}
function takeTwin(g,request){
 const n=tandemRig(g),r=g?.runSea
 if(!r||!n||!request||request.line!==rope||!twinMouth(n,request.snapAt)||
    play!=='fight'||!duel?.struck||duel.idx!==g.id||duel.tandem)return
 r.used=true
 const kg=catalog[n.id][1]*(.56+.33*random())
 duel.tandem={id:n.id,kg,phase:0,side:1,kick:0,load:0,spent:0,peak:0,travel:0,
  stroke:0,offset:0,speed:0,at:request.snapAt}
}
// The two fish share the line, so the second force travels through a
// short elastic branch. Periodic tail loads, current drag and the changing
// separation affect both tension and yaw before the main spring is solved.
function tandemForce(f,dt,flow){
 const q=f.tandem
 const size=Math.sqrt(q.kg),kind=catalog[q.id][2]
 const thrust=1.3+size*1.9
 q.phase+=dt*(7.8+3.1/(.63+size)+.4*(kind%3))
 const swim=Math.sin(q.phase+.4)
 const surge=Math.max(0,Math.sin(f.time*(2.95+.14*(kind%4))-.48))
 const life=Math.exp(-q.spent)
 q.kick=life*(.12+.88*surge*surge)
 const force=thrust*((.22+.58*q.kick)*life+.11*swim*q.kick)
 const relative=q.speed+f.v-.3*Math.abs(flow)
 const drag=.17*size*relative*Math.abs(relative)
 const stretch=Math.max(0,q.offset)
 q.load=Math.min(5.6,Math.max(0,32*stretch+1.45*q.speed))
 const accel=(force-q.load-1.4*q.speed-drag)/(.26+.59*q.kg)
 q.speed+=accel*dt
 q.offset=Math.min(.31,Math.max(-.095,q.offset+q.speed*dt))
 q.spent+=dt*(.114+.21*q.kick+.095*Math.abs(q.speed))
 q.peak=Math.max(q.peak,q.load)
 q.travel+=dt*Math.abs(q.speed)
 q.stroke+=q.load*dt
 f.angle+=(q.side*.034*q.load+.017*q.kick*swim)*dt
 return q.load
}
function tandemCredit(f){
 const q=f?.tandem,g=lesson
 if(!q||q.landed||!g?.runSea?.used||!f.win||f.fail||f.idx!==selected||
    q.id!==g.runSea.baited?.id||q.id===selected||!port().fish.includes(q.id))return 0
 const s=historyBook[q.id]||{count:0,max:0}
 q.fresh=!s.count
 s.count++
 s.max=max(s.max,q.kg)
 historyBook[q.id]=s
 q.landed=true
 q.bonus=round(52+24*sqrt(q.kg))+(q.fresh?80:0)
 bag++
 return q.bonus
}
function twinStamp(f,rec){
 const q=f?.tandem
 if(!q?.landed||!f.silver||q.saved||f.fail||!f.win)return
 q.saved=true
 const pair={...f.silver,other:q.id,second:q.kg}
 f.twinSheet=pair
 const best=twinRecord(selected)
 f.lastPair=best?best.kg+best.second:0
 if(!best||pair.kg+pair.second>best.kg+best.second)rec.twinLine=pair
}
function twinRecord(id){
 const p=historyBook[id],v=p?.twinLine
 if(!v||!silverMark(id)||!validSilver(v,p,id)||!Number.isInteger(v.other)||
    v.other<0||v.other>=catalog.length||v.other===id||!Number.isFinite(v.second))return null
 const i=ports.findIndex(a=>a.fish.includes(id))
 if(i<0||!neighbouringFish(i,id).some(q=>q.id===v.other))return null
 const second=historyBook[v.other],base=catalog[v.other][1]
 return Number.isSafeInteger(second?.count)&&second.count>0&&Number.isFinite(second.max)&&
    v.second>=base*.55999&&v.second<=base*.89001&&v.second<=second.max?v:null
}
function twinCount(i=site){return ports[i].fish.filter(k=>twinRecord(k)).length}
function tandemPrompt(g){
 if(!g?.runSea?.met)return null
 const q=tandemRig(g),keys=lastControl==='keys',tap=pinAllowed(g)
 const up=keys?(tap?'按空格':'按 ↑'):tap?'轻点':'上划'
 if(play==='fight'){
  if(duel.tandem&&duel.time<1.37&&g.holding)return ['两尾都上钩了！',g.name+'  ·  '+catalog[duel.tandem.id][0]+'    '+(tap?'等它们入网':'继续按住'),jade]
  return null
 }
 if(!q||!canSet(g))return null
 if(play==='nibble'||play==='bite'&&age<q.open)return ['等两尾都咬住',catalog[q.id][0]+'也来了，字变金色再'+up,ivory]
 if(play!=='bite')return null
 if(age<q.close)return ['现在'+up+'，钓两尾！','等一等，只收'+g.name,gold]
 return [g.name+'咬稳了',tap?'入网时再点一下':'继续握线，入网时松开',jade]
}
function twinResult(f){
 const old=f.lastPair,kg=f.kg+f.tandem.kg
 const change=round(kg*100)-round(old*100)
 const note=!old?'首次同网':change>0?'新纪录  +'+(change/100).toFixed(2)+' kg':change===0?'追平纪录':'最佳 '+old.toFixed(2)+' kg'
 return [note,finishText()].filter(Boolean).join('   ·   ')
}
function twinHeading(f){
 const n=lastControl==='keys'
 return (n?'双鱼图  Y':'赏双鱼图  ›')
}
function twinHaulLabel(f){
 return '合计 '+(f.kg+f.tandem.kg).toFixed(2)+' kg    ·    本网 +'+points
}
