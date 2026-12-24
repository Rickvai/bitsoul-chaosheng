'use strict'
const { test } = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')
const source = ['model', 'tides', 'seafate'].map(name =>
  readFileSync(join(__dirname, '..', 'src', name + '.js'), 'utf8')).join('\n')
const { catalog, ports, firstSchools, floodSchools, seaOdds, chooseSeaFish } =
  new Function(source + '\nreturn {catalog,ports,firstSchools,floodSchools,seaOdds,chooseSeaFish}')()

test('516 sea states keep all 72 species reachable without a forced catch', () => {
  const best = new Map()
  let cases = 0
  const before = JSON.stringify({ catalog, ports, firstSchools, floodSchools })
  for (const [site, port] of ports.entries()) {
    for (const high of [false, true]) {
      const ids = (high ? floodSchools : firstSchools)[site]
      for (const weather of [0, 1, 2]) {
        for (let m = 1; m <= port.bed; m++) {
          const args = [site, high, weather, m]
          const odds = seaOdds(...args)
          assert.equal(odds.length, 9)
          assert.deepEqual(odds.map(e => e.id), ids)
          assert.ok(odds.filter(e => e.prob >= .05).length >= 3)
          let lower = 0
          for (const { id, prob } of odds) {
            assert.ok(prob > 0 && prob < .40)
            // Draw in every bucket, not just the modal species.
            assert.equal(chooseSeaFish(...args, lower + prob / 2, .5).id, id)
            best.set(id, Math.max(best.get(id) || 0, prob))
            lower += prob
          }
          assert.ok(Math.abs(1 - lower) < 1e-12)
          cases++
        }
      }
    }
  }
  assert.equal(cases, 516)
  assert.equal(best.size, 72)
  assert.equal(catalog.length, 72)
  assert.ok(Math.min(...best.values()) > .15)
  assert.equal(JSON.stringify({ catalog, ports, firstSchools, floodSchools }), before)
})

test('depth favors the indicated school, showers shift fish up and winds move them down', () => {
  for (const [site, { bed }] of ports.entries()) {
    for (const high of [false, true]) {
      const centers = [2.08, .48 * bed, .84 * bed]
      const chance = (layer, weather, depth) =>
        seaOdds(site, high, weather, depth).slice(layer * 3, layer * 3 + 3)
          .reduce((p, e) => p + e.prob, 0)
      for (const weather of [0, 1, 2]) {
        for (const [layer, depth] of centers.entries()) {
          assert.ok(chance(layer, weather, depth) > .5)
        }
      }
      // At the same midwater bait the deeper school is now closer in rain.
      const deep = weather => chance(2, weather, centers[1])
      const shallow = weather => chance(0, weather, centers[1])
      assert.ok(deep(1) > deep(0) && deep(0) > deep(2))
      assert.ok(shallow(2) > shallow(0) && shallow(0) > shallow(1))
      assert.ok(deep(1) - deep(2) > .20)
    }
  }
})

test('draw boundaries, tide isolation and the independent trophy tail', () => {
  const odds = seaOdds(2, false, 0, 15)
  assert.deepEqual(seaOdds(2, false, 0, -1), seaOdds(2, false, 0, 0))
  assert.deepEqual(seaOdds(2, false, 0, 80), seaOdds(2, false, 0, 32))
  assert.equal(chooseSeaFish(2, false, 0, 15, 0, 1).id, odds[0].id)
  assert.equal(chooseSeaFish(2, false, 0, 15, odds[0].prob, .5).id, odds[1].id)
  assert.equal(chooseSeaFish(2, false, 0, 15, 1, 0).id, odds[8].id)
  assert.ok(odds[0].prob > odds[2].prob) // Flying fish and sailfish share a layer.
  assert.deepEqual(chooseSeaFish(1, true, 0, 1, 0, 0), { id: 45, kg: .05 })
  const tunaRoll = 1 - odds[8].prob - odds[7].prob / 2
  const tuna = w => chooseSeaFish(2, false, 0, 15, tunaRoll, w)
  for (const [roll, kg] of [[0, 24.5], [.485, 35], [.97, 45.5], [1, 56]]) {
    assert.deepEqual(tuna(roll), { id: 30, kg })
  }
  let trophies = 0
  for (let i = 0; i < 1000; i++) {
    if (tuna((i + .5) / 1000).kg > 45.5) trophies++
  }
  assert.equal(trophies, 30)
})

test('switching bait improves its slot, without overriding depth or locking a fish',()=>{
 for(let area=0;area<4;area++)for(const high of [false,true])for(let w=0;w<3;w++){
  const args=[area,high,w,ports[area].bed*.53]
  const base=seaOdds(...args)
  for(let bait=0;bait<3;bait++){
   const row=seaOdds(...args,bait)
   let acc=0
   for(const [j,item] of row.entries()){
    assert.ok(item.prob>0&&item.prob<.5)
    assert.equal(item.prob>base[j].prob,j%3===bait)
    assert.equal(chooseSeaFish(...args,acc+.5*item.prob,.3,bait).id,item.id)
    acc+=item.prob
   }
   assert.ok(Math.abs(1-acc)<1e-12)
  }
 }
})
