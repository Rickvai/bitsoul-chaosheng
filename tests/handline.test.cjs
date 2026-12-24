'use strict'
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')

// Run the shipped script, with the same fixed updates and actual keyboard
// listeners. Only DOM surfaces and storage are substituted for unit tests.
function run(probe, legacy = false) {
 const html = readFileSync('dist/' + (legacy ? 'index' : 'handline') + '.html', 'utf8')
 const js = html.split('<script>').at(-1).split('</script>')[0]
 const events = {}, shelf = new Map([['chaosheng.shelf2','original'], ['chaosheng.tide','flood']])
 const addEventListener = (key, fn) => { events[key] = fn }
 const window = { addEventListener }
 const canvas = {
  addEventListener, getContext: () => ({}),
  decode: () => new Promise(() => {})
 }
 const globals = {
  assert, events, window, parent: window, shelf,
  requestAnimationFrame:()=>1, cancelAnimationFrame:()=>{},
  document:{ addEventListener, querySelector: () => canvas },
  Image: class { decode() { return canvas.decode() } },
  location:{ protocol:'file:' },
  Path2D: class { ellipse(){} moveTo(){} quadraticCurveTo(){} lineTo(){} },
  localStorage:{
   getItem:key => shelf.get(key) ?? null,
   setItem:(key,value) => shelf.set(key,value)
  },
  Math:Object.assign(Object.create(Math),{random:()=>.48}),
  geometry:require('./mouth.json')
 }
 new Function(...Object.keys(globals), js + '\n;(' + probe.toString() + ')()')(...Object.values(globals))
 assert.equal(shelf.get('chaosheng.shelf2'), 'original')
 assert.equal(shelf.get('chaosheng.tide'), 'flood')
}

test('the local trip is self-contained and independent of the campaign', () => {
 const page=readFileSync('dist/handline.html','utf8')
 assert.match(page, /class HandFight extends Fight/)
 assert.doesNotMatch(page, /<script[^>]*\bsrc=|media\/\w+\.(?:png|m4a)|bs_hub_skin/)
 assert.match(page, /<title>潮生 · 听海 \| 手线海钓<\/title>/)
 assert.match(page,/function chooseSeaFish/)
 assert.match(page,/function drawSeaWeather/)
 assert.match(page,/if\(!lineTrip&&rope&&/)
 assert.ok(page.includes(readFileSync('LICENSE','utf8')))
 assert.ok(!readFileSync('dist/index.html','utf8').includes('class HandFight'))
})

test('play the route, lose, retry, suspend and catch without retirement of prior records', () => {
 run(function(){
  atlas={naturalWidth:1774};extraAtlas={naturalWidth:1254};floodAtlas={naturalWidth:2016};swimmer=true
  for(let j=0;j<36;j++)mouthPoints[j]=geometry[j].nose
  const press=(code='Space')=>events.keydown({code,preventDefault(){}})
  const release=(code='Space')=>events.keyup({code})
  const tap=code=>{press(code);release(code)}
  const until=(pred,s=45)=>{
   for(let i=0;i<s/step&&!pred();i++)stepGame(step)
   assert.ok(pred(),JSON.stringify({play,age,held,depth:rope?.depth,loss:lineTrip.state.loss}))
  }
  const start=()=>{
   tap()
   assert.equal(play,'drop')
   assert.equal(duel,null)
   until(()=>play==='nibble',12)
   assert.equal(deep,0)
   assert.equal(selected,-1)
  }
  const hook=()=>{
   start()
   until(()=>play==='bite'&&age>.2)
   press()
   assert.equal(play,'bite')
   until(()=>play==='fight',.23)
   assert.equal(play,'fight')
   assert.ok(duel instanceof HandFight)
  }
  const playToRail=()=>{
   hook()
   let direction=0
   for(let i=0;i<60/step&&play==='fight';i++){
    if(duel.warn||duel.rushing){
     if(held)release()
    }else if(!held)press()
    if(duel.time>.68&&!direction){
     tap('ArrowUp')
     assert.ok(duel.extraTime>0)
     direction=1
    }
    stepGame(step)
   }
   release()
   assert.equal(play,'net',lineTrip.state.loss)
   assert.ok(duel.finalRun)
   assert.equal(duel.finish,0)
  }
  shelf.set('chaosheng.surface.v1','{bad json')
  shelf.set('chaosheng.yellowfin.v1','old')
  lineTrip.init()
  mounted=true
  assert.equal(play,'ready')
  assert.equal(lineTrip.state.count,0)
  assert.equal(site,2)
  assert.equal(selected,-1)
  start()
  tap()
  assert.equal(play,'lost')
  assert.match(lineTrip.state.loss,/早/)
  start()
  until(()=>play==='lost')
  assert.match(lineTrip.state.loss,/吐/)
  hook()
  until(()=>play==='lost')
  assert.match(lineTrip.state.loss,/断|太猛|礁/)
  release()
  hook()
  until(()=>duel.time>.6)
  tap('Escape')
  assert.equal(paused,true)
  const now=t
  stepGame(step)
  assert.equal(t,now)
  assert.ok(!held&&!lineTrip.state.grip)
  release()
  tap('Escape')
  until(()=>play==='lost')
  assert.equal(lineTrip.state.count,0)
  playToRail()
  until(()=>landingPass?.attempt===1)
  until(()=>play==='lost')
  assert.match(lineTrip.state.loss,/船边/)
  assert.equal(lineTrip.state.count,0)
  playToRail()
  until(()=>landingPass?.timer>.91)
  tap()
  assert.equal(landingPass.stage,'miss')
  until(()=>landingPass?.band>0)
  tap()
  until(()=>play==='won'&&age>.61)
  const first=mass,firstId=selected
  assert.equal(lineTrip.state.count,1)
  assert.equal(lineTrip.state.record,first)
  tap('KeyH')
  assert.equal(lineTrip.state.help,false)
  Math.random=()=>.18
  playToRail()
  until(()=>landingPass?.band===2)
  tap()
  until(()=>play==='won'&&age>.61)
  assert.equal(lineTrip.state.count,2)
  assert.equal(lineTrip.state.record,max(first,mass))
  const saved=JSON.parse(shelf.get('chaosheng.surface.v1'))
  assert.equal(saved.help,false)
  assert.equal(saved.log[firstId].best,first)
  assert.equal(saved.log[selected].best,mass)
  assert.equal(lineTrip.state.seen,2)
  assert.equal(shelf.get('chaosheng.yellowfin.v1'),'old')
  localStorage.setItem=()=>{throw Error('blocked storage')}
  tap('KeyH')
  assert.equal(lineTrip.state.saved,false)
  start()
 })
})

test('production catches preserve legacy bests and retain only the new record trip on a tie',()=>{
 run(function(){
  const key='chaosheng.surface.v1'
  const old={count:3,best:10.25,meters:3.2,weather:2}
  shelf.set(key,JSON.stringify({area:2,high:false,bait:2,log:{2:{...old,trip:{bait:7,merit:'invalid'}}}}))
  lineTrip.init()
  const s=lineTrip.state
  assert.deepEqual(s.log[2],old)
  const commit=(kg,run,released)=>{
   selected=2;mass=kg;s.meters=2.6
   duel={time:14,finish:90,run,releaseCount:released}
   go('net')
   landingPass={stage:'sweep'}
   const count=s.count
   lineTrip.land()
   assert.equal(count,s.count)
   landingPass.stage='lift'
   lineTrip.land();lineTrip.land()
   assert.equal(play,'won')
   assert.equal(count+1,s.count)
   return JSON.parse(shelf.get(key)).log[2]
  }
  assert.deepEqual(commit(9.5,4,3),{...old,count:4})
  assert.equal(s.imprint.title,'')
  assert.doesNotMatch(s.imprint.note,/及时松/)
  const updated=commit(11.11,4,4)
  assert.equal(s.imprint.title,'新高')
  assert.match(s.imprint.note,/10.25 kg 重了 0.86 kg/)
  assert.equal(updated.trip.bait,2)
  assert.equal(updated.trip.oldKg,10.25)
  assert.match(updated.trip.merit,/及时松/)
  s.bait=0
  assert.deepEqual(commit(11.11,3,1),{...updated,count:6})
  assert.equal(s.best,false)
  assert.equal(s.imprint.title,'')
  assert.equal(readSurfaceTrip({...updated.trip,oldKg:55},11.11),undefined)
 })
})

test('a print belongs to this catch, works for all species and never mutates the record',()=>{
 run(function(){
  lineTrip.init()
  const s=lineTrip.state,print=lineTrip.print,key='chaosheng.surface.v1'
  let tested=0
  for(const high of [false,true])for(let area=0;area<4;area++){
   site=s.area=area
   applyTide(high)
   for(const id of port().fish){
    selected=id;mass=catalog[id][1];s.meters=3
    const best=mass+.25
    s.log[id]={best,count:1,meters:2,weather:0}
    go('net')
    print.show()
    assert.equal(print.active,false)
    landingPass={stage:'lift'}
    duel={time:14,finish:90,run:3,releaseCount:2}
    lineTrip.land()
    const stored=shelf.get(key)
    assert.equal(JSON.parse(stored).log[id].best,best)
    assert.equal(s.imprint.oldKg,best)
    age=.43;print.show();assert.equal(print.active,false)
    age=.44;print.show();assert.equal(print.active,true)
    print.dot();assert.equal(print.stampAt,null)
    age=2.5;print.dot()
    assert.equal(print.stampAt,2.5)
    age=3.6;print.dot();assert.equal(print.stampAt,2.5)
    print.back()
    assert.equal(play,'won')
    assert.equal(print.active,false)
    assert.equal(print.lock,null)
    assert.equal(shelf.get(key),stored)
    tested++
   }
  }
  assert.equal(tested,72)
 })
})

test('the weight threshold, first, personal best, rescue and ordinary stories cover every species',()=>{
 run(function(){
  const event={missedNet:false,run:4,releaseCount:3,time:12.3,finish:60}
  const ids=new Set()
  for(const high of [false,true])for(let area=0;area<4;area++){
   for(const id of (high?floodSchools:firstSchools)[area]){
    ids.add(id)
    const kg=catalog[id][1],edge=round(kg*130)
    const story=(w,old,opts={})=>catchImprint(id,w,old,4,9,ports[area],high,9,{...event,...opts})
    assert.equal(story(kg,0).title,'初遇')
    assert.match(story(kg,0).note,/集齐/)
    assert.equal(story(kg,kg).title,'')
    assert.doesNotMatch(story(kg,kg).note,/正中|及时松|重了/)
    assert.equal(story(edge/100,edge/100).giant,false)
    assert.equal(story((edge+1)/100,(edge+1)/100).title,'大物')
    assert.match(story(kg,kg,{missedNet:true}).note,/第二次/)
    assert.match(story(kg,kg,{releaseCount:4}).note,/及时松/)
    assert.match(story(kg,kg-.01).note,/0.01 kg$/)
   }
  }
  assert.equal(ids.size,72)
  assert.match(catchImprint(2,11,0,1,72,ports[2],false,9,event).note,/七十二/)
 })
 const page=readFileSync('dist/handline.html','utf8')
 assert.doesNotMatch(page,/chaosheng\.study|看原版|收鱼样例|study\.sample/)
})

test('select bait before casting, persist it, honour a late hold and reject a tap',()=>{
 run(function(){
  const press=(code='Space')=>events.keydown({code,preventDefault(){}})
  const up=(code='Space')=>events.keyup({code})
  const tap=k=>{press(k);up(k)}
  const until=(pred,seconds=20)=>{
   for(let i=0;i<seconds/step&&!pred();i++)stepGame(step)
   assert.ok(pred(),[play,age,lineTrip.state.loss].join(', '))
  }
  const key='chaosheng.surface.v1'
  shelf.set(key,JSON.stringify({bait:-1}))
  mounted=true
  lineTrip.init()
  const s=lineTrip.state
  assert.equal(s.bait,0)
  for(const b of [2,0,1]){
   tap('Digit'+(b+1))
   assert.equal(play,'ready')
   assert.equal(flavor,b)
   assert.equal(JSON.parse(shelf.get(key)).bait,b)
   assert.equal(selected,-1)
  }
  tap()
  tap('Digit3')
  assert.equal(s.bait,1)
  until(()=>play==='bite')
  assert.ok(biteLength>=1.22&&biteLength<=1.46)
  press()
  until(()=>s.setTime>=.08,.1)
  up()
  assert.equal(play,'lost')
  assert.match(s.loss,/松得/)
  assert.equal(s.count,0)
  assert.equal(s.turn,1)
  tap()
  until(()=>play==='bite'&&age>=biteLength-.035)
  const visitor=selected
  press()
  until(()=>age>biteLength,.1)
  assert.equal(play,'bite')
  assert.equal(s.seen,0)
  until(()=>play==='fight',.22)
  assert.equal(duel.idx,visitor)
  assert.equal(held,true)
  assert.equal(s.turn,1)
 })
})

test('losing pointer capture during a hook set pauses without granting a catch',()=>{
 run(function(){
  const press=(code='Space')=>events.keydown({code,preventDefault(){}})
  mounted=true
  lineTrip.init()
  press()
  events.keyup({code:'Space'})
  for(let i=0;i<20/step&&play!=='bite';i++)stepGame(step)
  assert.equal(play,'bite')
  press()
  for(let i=0;i<8;i++)stepGame(step)
  events.pointercancel({pointerId:'Space'})
  const s=lineTrip.state
  assert.ok(paused)
  assert.equal(held,false)
  assert.equal(s.setTime,0)
  assert.equal(s.turn,0)
  events.keyup({code:'Space'})
  press('Escape')
  assert.equal(play,'bite')
  assert.equal(s.grip,null)
  press()
  for(let i=0;i<.24/step;i++)stepGame(step)
  assert.equal(play,'fight')
  assert.equal(s.count,0)
 })
})

test('campaign re-grip can lift only after actual travel during the active return',()=>{
 run(function(){
  assert.equal(lineTrip,null)
  lesson={input:17,holding:true,skilled:true}
  play='fight';dragID=17
  duel=new Fight(4,12,22)
  Object.assign(duel,{time:3,turnedAt:2.8,run:1,next:2.3})
  catchGrip(17,720,595)
  assert.ok(!duel.liftBack)
  turnFinger(17,830,575)
  turnFinger(18,720,485)
  assert.ok(!duel.liftBack)
  turnFinger(17,720,485)
  assert.ok(duel.liftBack)
  duel.liftBack=null
  duel.time=4
  turnFinger(17,720,480)
  assert.ok(!duel.liftBack)
 },true)
})

test('four grounds and two tides: play all 72 from measured depth to a real net input and log',()=>{
 run(function(){
  atlas={naturalWidth:1774};extraAtlas={naturalWidth:1254};floodAtlas={naturalWidth:2016};swimmer=true
  for(let j=0;j<36;j++)mouthPoints[j]=geometry[j].nose
  const down=(code='Space')=>events.keydown({code,preventDefault(){}})
  const up=(code='Space')=>events.keyup({code})
  const tap=k=>{down(k);up(k)}
  const waitFor=(fn,maxTime=25)=>{
   for(let i=0;i<maxTime/step&&!fn();i++)stepGame(step)
   assert.ok(fn(),JSON.stringify({play,site,flood,selected,age,loss:lineTrip.state.loss,depth:rope.depth}))
  }
  mounted=true
  lineTrip.init()
  const s=lineTrip.state,weather=new Set()
  let tally=0
  for(let area=0;area<4;area++)for(const high of [false,true])for(let slot=0;slot<9;slot++){
   tap('KeyG')
   assert.equal(s.page.mode,'sea')
   for(let i=0;i<4&&s.page.area!==area;i++)tap('ArrowRight')
   if(s.page.high!==high)tap('KeyT')
   tap('Enter')
   assert.equal(site,area)
   assert.equal(flood,high)
   assert.equal(play,'ready')
   const id=port().fish[slot]
   const m=[2,.48*port().bed,.82*port().bed][Math.floor(slot/3)]
   Math.random=()=>.32
   down()
   waitFor(()=>rope.depth>=m)
   up()
   const release=rope.depth
   assert.ok(s.manual)
   waitFor(()=>play==='nibble')
   assert.equal(selected,-1)
   assert.equal(deep,0)
   const sky=s.weather
   weather.add(sky)
   // Midpoint of this species' interval, never assign a fish to the game.
   // Randomness is injected at the same boundary as ordinary gameplay.
   Math.random=()=>{
    const p=seaOdds(site,flood,sky,rope.depth,s.bait)
    return p.slice(0,slot).reduce((sum,x)=>sum+x.prob,0)+.5*p[slot].prob
   }
   waitFor(()=>play==='bite')
   assert.equal(selected,id)
   assert.equal(deep,0)
   assert.ok(Math.abs(s.meters-release)<2.2,JSON.stringify({release,m:s.meters,id}))
   assert.equal(s.log[id],undefined)
   down()
   waitFor(()=>play==='fight',.23)
   assert.equal(duel.idx,id)
   assert.equal(duel.lens,false)
   for(let i=0;i<80/step&&play==='fight';i++){
    if(duel.warn||duel.rushing){if(held)up()}
    else if(!held)down()
    stepGame(step)
   }
   up()
   assert.equal(play,'net',JSON.stringify({id,loss:s.loss}))
   assert.equal(deep,0)
   assert.equal(s.log[id],undefined)
   waitFor(()=>play!=='net'||landingPass.band>0)
   assert.equal(play,'net','no catch opportunity for '+id)
   tap()
   waitFor(()=>play==='won'&&age>.6)
   assert.equal(s.log[id].best,mass)
   assert.equal(s.log[id].weather,sky)
   assert.equal(s.log[id].meters,s.meters)
   assert.equal(s.seen,++tally)
   tap('KeyB')
   assert.equal(s.page.high,high)
   tap('Digit'+(slot+1))
   assert.equal(s.page.detail,id)
   tap('Escape');tap('Escape')
   assert.equal(paused,false)
  }
  assert.equal(weather.size,3)
  assert.equal(Object.keys(JSON.parse(shelf.get('chaosheng.surface.v1')).log).length,72)
 })
})

test('a cancelled hold pauses, the bottom waits for release and stored data is validated',()=>{
 run(function(){
  const saved={area:7,high:'true',log:{0:{count:1,best:1,meters:3.2,weather:2},
    1:{count:-1,best:2,meters:0,weather:1},99:{count:1,best:1,meters:1,weather:0}}}
  shelf.set('chaosheng.surface.v1',JSON.stringify(saved))
  mounted=true
  lineTrip.init()
  assert.equal(site,2)
  assert.equal(flood,false)
  assert.equal(lineTrip.state.seen,1)
  const press=code=>events.keydown({code,preventDefault(){}})
  press('Space')
  for(let i=0;i<18/step;i++)stepGame(step)
  assert.equal(play,'drop')
  assert.equal(selected,-1)
  assert.ok(rope.depth>31.7)
  events.keyup({code:'Space'})
  for(let i=0;i<10/step&&play==='drop';i++)stepGame(step)
  assert.equal(play,'nibble')
  press('Escape');press('KeyR')
  press('Space')
  events.pointercancel({pointerId:'Space'})
  assert.equal(paused,true)
  assert.equal(lineTrip.state.sinkKey,null)
  assert.equal(held,false)
  assert.equal(lineTrip.state.count,1)
 })
})

test('a false nibble remains anonymous, one real take follows, bait and forecast stay fixed',()=>{
 run(function(){
  const tap=code=>{events.keydown({code,preventDefault(){}});events.keyup({code})}
  mounted=true
  Math.random=()=>.10
  lineTrip.init()
  const s=lineTrip.state
  tap('KeyG');tap('KeyF');tap('Enter')
  assert.equal(s.bait,1)
  assert.equal(flavor,1)
  assert.equal(JSON.parse(shelf.get('chaosheng.surface.v1')).bait,1)
  tap('Space')
  const changes=['drop']
  for(let i=0;i<15/step&&play!=='bite';i++){
   assert.equal(selected,-1)
   assert.equal(deep,0)
   assert.equal(s.weather,0)
   assert.equal(s.turn,0)
   stepGame(step)
   if(changes.at(-1)!==play)changes.push(play)
  }
  assert.deepEqual(changes,['drop','nibble','drop','nibble','bite'])
  assert.ok(selected>=0&&mass>0)
  assert.equal(s.seen,0)
  const id=selected
  for(let i=0;i<2/step;i++){
   stepGame(step)
   assert.equal(selected,id)
  }
  assert.equal(play,'lost')
  assert.equal(s.seen,0)
  assert.equal(s.turn,1)
 })
})

test('a net is a constant scale across species and weight, with bounded framing',()=>{
 run(function(){
  const view=lineTrip.catchView
  assert.equal(view.length(45,.07),9)
  assert.equal(view.length(30,35),126)
  assert.ok(view.distance(30,35,.39)>10*view.distance(45,.07,.55))
  for(let i=0;i<catalog.length;i++){
   const normal=catalog[i][1]
   assert.ok(view.length(i,normal*1.6)>view.length(i,normal*.7))
   for(const ratio of [.15,.4,.95]){
    const span=view.distance(i,normal,ratio)
    assert.ok(span>0&&span<=1012&&span*ratio<=270.001)
   }
  }
 })
})

test('timed orders use the actual landed fish and bait depth, pay once and survive a reload',()=>{
 run(function(){
  atlas={naturalWidth:1774};extraAtlas={naturalWidth:1254};floodAtlas={naturalWidth:2016};swimmer=true
  for(let j=0;j<36;j++)mouthPoints[j]=geometry[j].nose
  const down=(code='Space')=>events.keydown({code,preventDefault(){}})
  const up=(code='Space')=>events.keyup({code})
  const tap=code=>{down(code);up(code)}
  const wait=(fn,seconds=25)=>{
   for(let i=0;i<seconds/step&&!fn();i++)stepGame(step)
   assert.ok(fn(),JSON.stringify({play,selected,site,flood,age,depth:rope.depth,loss:s.loss}))
  }
  mounted=true
  lineTrip.init()
  const {orders,state:s}=lineTrip
  const {m,rows}=orders
  const accept=index=>{
   if(!m.open)tap('KeyJ')
   assert.ok(m.open)
   for(let i=0;i<rows.length&&m.offer!==index;i++)tap('KeyN')
   assert.equal(m.offer,index)
   const order=rows[index],route=orders.info(order)
   tap('KeyK')
   assert.equal(m.active.id,order.id)
   assert.equal(m.time,order.seconds)
   assert.ok(order.pay>0)
   assert.equal(play,'ready')
   assert.deepEqual([site,flood,s.bait],[route.area,route.high,route.bait])
   assert.equal(selected,-1)
  }
  const catchOne=(id,mode='auto')=>{
   const points=m.points,wins=m.wins,count=s.count,order=m.active
   down()
   if(mode==='deep')wait(()=>rope.depth>=7)
   up()
   wait(()=>play==='nibble')
   assert.equal(selected,-1)
   // Choose the midpoint of a real interval, including improbable bycatch.
   const slot=port().fish.indexOf(id)
   assert.ok(slot>=0)
   Math.random=()=>{
    const p=seaOdds(site,flood,s.weather,rope.depth,s.bait)
    return p.slice(0,slot).reduce((sum,row)=>sum+row.prob,0)+p[slot].prob/2
   }
   wait(()=>play==='bite')
   Math.random=()=>.48
   assert.equal(selected,id)
   down()
   wait(()=>play==='fight',.25)
   for(let i=0;i<80/step&&play==='fight';i++){
    if(duel.warn||duel.rushing){if(held)up()}
    else if(!held)down()
    stepGame(step)
   }
   up()
   assert.equal(play,'net',s.loss)
   assert.deepEqual([m.wins,m.points,s.count],[wins,points,count])
   if(mode==='expire'){
    // Let the deadline pass before the scoop. The ordinary log must still work.
    orders.tick(m.time+step,false)
    assert.equal(m.active,null)
   }
   wait(()=>landingPass.band>0)
   tap()
   wait(()=>play==='won'&&age>.6)
   assert.equal(s.count,count+1)
   assert.ok(s.log[id].count>0)
   const reward=mode==='auto'&&(order.id===null||id===order.id)
   assert.equal(m.points,points+(reward?order.pay:0))
   assert.equal(m.wins,wins+Number(reward))
   assert.equal(m.active===null,reward||mode==='expire')
   const after=m.points
   lineTrip.land()
   assert.equal(m.points,after)
   assert.equal(s.count,count+1)
  }
  assert.equal(m.open,false)
  wait(()=>m.open,3)
  assert.equal(m.active,null)
  accept(0)
  stepGame(step)
  const left=m.time
  assert.ok(left>0&&left<rows[0].seconds)
  tap('Escape')
  for(let i=0;i<2/step;i++)stepGame(step)
  assert.equal(m.time,left)
  tap('Escape')
  catchOne(46)
  catchOne(45)
  accept(1)
  catchOne(30)
  accept(2)
  const shallow=port().fish[0]
  assert.equal(orders.qualifies(rows[2],shallow,4,site,flood),true)
  assert.equal(orders.qualifies(rows[2],shallow,4.01,site,flood),false)
  assert.equal(orders.qualifies(rows[2],port().fish[3],2,site,flood),false)
  catchOne(shallow,'deep')
  assert.ok(s.manual&&s.meters>4)
  catchOne(shallow)
  assert.ok(!s.manual&&s.meters<=4)
  accept(0)
  catchOne(45,'expire')
  assert.equal(m.wins,3)
  assert.equal(s.count,6)
  const reload=createHandlineTrip()
  reload.init()
  assert.deepEqual([reload.orders.m.wins,reload.orders.m.points,reload.state.count],[3,m.points,6])
  assert.equal(reload.orders.m.active,null)
 })
})

test('all advertised routes are fishable from any tide or forecast without promising a catch',()=>{
 run(function(){
  lineTrip.init()
  const {orders,state:s}=lineTrip
  const {m,rows}=orders
  for(const area of [0,1,2,3])for(const high of [false,true])for(const turn of [0,3,6]){
   Object.assign(s,{area,high,turn})
   for(const order of rows){
    const r=orders.info(order)
    assert.ok(r.depth>=1&&r.depth<=ports[r.area].bed)
    if(order.id===null)assert.deepEqual([r.area,r.high],[area,high])
    const weather=([1,2,0,0][r.area]+turn/3)%3
    const odds=seaOdds(r.area,r.high,weather,r.depth,r.bait)
    const eligible=odds.filter(row=>orders.qualifies(order,row.id,r.depth,r.area,r.high))
    assert.equal(eligible.length,order.id===null?3:1)
    assert.ok(eligible.every(row=>row.prob>0&&row.prob<1))
    assert.ok(odds.some(row=>!eligible.includes(row)&&row.prob>0))
    assert.equal(odds.findIndex(row=>row.id===eligible[0].id)%3,r.bait)
   }
   assert.deepEqual([s.area,s.high,s.turn,selected],[area,high,turn,-1])
  }
  orders.toggle()
  orders.tick(90,true)
  assert.equal(m.open,false)
  const reload=createHandlineTrip()
  reload.init()
  assert.equal(reload.orders.m.auto,false)
  reload.orders.act()
  assert.equal(reload.orders.m.open,true)
  assert.equal(reload.orders.m.active,null)
 })
})
