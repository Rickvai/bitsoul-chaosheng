'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')
const source = ['model', 'tides', 'handforce'].map(name =>
  readFileSync(join(__dirname, '..', 'src', name + '.js'), 'utf8')).join('\n')
const { HandFight, elevation, step, catalog, ports, firstSchools, floodSchools } =
  new Function(source + '\nreturn {HandFight,elevation,step,catalog,ports,firstSchools,floodSchools}')()

// Play only from visible cues. The delay queue knows no future fish turns.
function attempt(seed, kg, { delay = .4, lead = 0, input, wave = 1, flow = .62, idx = 4, depth } = {}) {
  const f = new HandFight(kg, seed, idx, depth, flow)
  const cues = [], attacks = []
  const lag = Math.round(delay / step)
  let closest, farthest = 0, lastHand = 0, handCount = 0, warning = 0
  for (let i = 0; !f.win && !f.fail && i < 81 / step; i++) {
    cues.push(!(f.warn || f.rushing))
    const grip = input ? input(f) : cues[Math.max(0, i - lag)]
    const steer = lead * f.bank(!f.burst)
    const previous = f.run
    const height = elevation(4 * seed, 12 + seed, 85 * seed + f.time) * wave
    if (f.warn) warning += step
    f.advance(step, grip, steer, flow, height)
    if (f.pulls !== handCount) {
      if (lastHand) assert.equal(f.last, -lastHand)
      handCount = f.pulls
      lastHand = f.last
    }
    if (previous !== f.run) {
      assert.ok(warning >= .48, 'a run must have a readable wind-up')
      attacks.push(f.time)
      warning = 0
    }
    if (warning && !f.fail) assert.ok(f.warn, 'warning disappeared without a run')
    if (f.finalRun) {
      closest ??= f.r
      farthest = Math.max(farthest, f.r)
    }
    assert.ok(Number.isFinite(f.left + f.energy + f.tension + f.r + f.angle + f.damage))
  }
  assert.ok(f.win || f.fail, 'The line never resolved')
  return { f, attacks, closest, excursion: farthest - closest }
}

test('a deep bluefin interrupts the retrieval before the boat-side run', () => {
  for (const seed of [.08, .45, .88]) {
    const { attacks, f } = attempt(seed, 35, { idx: 30, depth: 29, flow: .42 })
    assert.ok(f.win && f.finalRun && attacks.length >= 4)
    for (let i = 1; i < attacks.length; i++) {
      assert.ok(attacks[i] - attacks[i - 1] < 12, 'too long between tail strokes')
    }
  }
})

test('64 sea states × 3 response delays: read the fish, survive the final surge', () => {
  const openings = new Set()
  for (const delay of [.25, .4, .5]) {
    for (let i = 0; i < 64; i++) {
      const { f, attacks, closest, excursion } = attempt(i / 64, 16 + i * 7 % 13, { delay })
      assert.equal(f.fail, '')
      assert.ok(f.win && f.r < 1.05 && f.energy < .27)
      assert.ok(f.time > 17 && f.time < 45)
      assert.ok(f.finalRun && closest < 3.6 && excursion > 1)
      assert.ok(f.run >= 2 && f.pulls > 10)
      openings.add(attacks[0])
      const settled = JSON.stringify(f)
      assert.equal(f.stroke(1), false)
      f.advance(step, false, 1, .62, .1)
      assert.equal(JSON.stringify(f), settled)
    }
  }
  assert.ok(openings.size > 32)
})

test('hard pull breaks the line, idle loses contact, fixed rhythms cannot farm catches', () => {
  for (let i = 0; i < 64; i++) {
    const seed = i / 64, kg = 16 + i * 7 % 13
    const pull = attempt(seed, kg, { input: () => true }).f
    assert.match(pull.fail, /绷断/)
    assert.ok(pull.damage >= 1)
    const free = attempt(seed, kg, { input: () => false }).f
    assert.match(free.fail, /钩/)
    assert.equal(free.pulls, 0)
    for (const period of [.18, .32, .5, .8, 1, 1.5, 2, 3]) {
      const { f } = attempt(seed, kg, { input: x => x.time % period < period * .5 })
      assert.ok(!f.win && f.fail, 'fixed cycle ' + period + ', seed ' + seed)
    }
  }
})

test('the boat-side surge is a real second chance for the fish to escape', () => {
  const { f } = attempt(.37, 22, { input: x => !x.reserve || !(x.warn || x.rushing) })
  assert.ok(f.finalRun)
  assert.match(f.fail, /绷断/)
})

test('release clears a loaded draw on the very next step and pays out line', () => {
  const f = new HandFight(22, .37)
  for (let i = 0; i < 90; i++) f.advance(step, true)
  assert.ok(f.stroke(1))
  for (let i = 0; i < 12; i++) f.advance(step, true)
  assert.ok(f.extraTime > 0)
  const before = f.left
  f.advance(step, false)
  assert.ok(f.left > before && f.slip > 0)
  assert.equal(f.pending + f.extraTime + f.drawLeft, 0)
  f.advance(step, true)
  assert.ok(f.left >= before)
})

test('both gestures do work against the spring and carry load, with no stacking', () => {
  function draw(dir) {
    const f = new HandFight(22, .37)
    let peak = 0
    for (let i = 0; i < 180; i++) {
      if (i === 80 && dir) {
        assert.ok(f.stroke(dir))
        assert.equal(f.stroke(-dir), false)
      }
      f.advance(step, true, 0, .62, elevation(0, 12, f.time))
      peak = Math.max(peak, f.tension)
    }
    return { left: f.left, peak }
  }
  const normal = draw(0), lift = draw(-1), haul = draw(1)
  assert.ok(haul.left < lift.left && lift.left < normal.left)
  assert.ok(lift.peak > normal.peak && haul.peak > normal.peak)
})

test('steering against the run limits how much line the fish takes', () => {
  const plain = attempt(.42, 22)
  const right = attempt(.42, 22, { lead: 1 })
  const wrong = attempt(.42, 22, { lead: -1 })
  assert.ok(right.excursion < plain.excursion && plain.excursion < wrong.excursion)
  assert.ok(right.f.time < plain.f.time && plain.f.time < wrong.f.time)
  assert.deepEqual(plain, attempt(.42, 22))
  assert.notEqual(plain.f.time, attempt(.42, 22, { flow: 0, wave: 0 }).f.time)
})

test('both tides: every species can be landed at surface, native and bottom depths', () => {
  const species = new Set(), styles = new Set(), masses = []
  let landed = 0, lost = 0
  for (const schools of [firstSchools, floodSchools]) {
    for (const [site, ids] of schools.entries()) {
      const { bed, flow } = ports[site]
      for (const [slot, idx] of ids.entries()) {
        const [name, typical, kind] = catalog[idx]
        const layer = [2.08, bed * .48, bed * .84][Math.floor(slot / 3)]
        species.add(idx)
        styles.add(kind)
        for (const depth of [.75, layer, bed]) {
          for (const factor of [.7, 1, 1.6]) {
            const kg = Math.round(typical * factor * 100) / 100
            const seed = (idx * .621 + factor * .88 + depth * .113) % 1
            const data = { idx, depth, flow, wave: factor === 1 ? 1 : 1.65 }
            const info = name + ' ' + kg + 'kg at ' + depth + 'm'
            masses.push(kg)
            for (const delay of [0, .25, .5]) {
              const { f } = attempt(seed, kg, { ...data, delay })
              assert.equal(f.kind, kind)
              assert.equal(f.idx, idx)
              assert.ok(f.win && f.finalRun && f.r < 1.05 && f.time < 60, info + ' ' + delay + 's ' + f.fail)
              landed++
            }
            for (const input of [() => true, () => false, f => f.time % .8 < .4]) {
              const { f } = attempt(seed, kg, { ...data, input })
              assert.ok(f.fail && !f.win, info + ' ' + input)
              lost++
            }
          }
        }
      }
    }
  }
  assert.deepEqual([species.size, styles.size, Math.min(...masses), Math.max(...masses)], [72, 8, .05, 56])
  assert.deepEqual([landed, lost], [1944, 1944])
})

test('depth, current and species mass affect line length and fight demands', () => {
  const shoal = new HandFight(.18, .52, 12, 1.5, .16)
  const bottom = new HandFight(.18, .52, 12, 11, .16)
  const drift = new HandFight(.18, .52, 12, 1.5, .62)
  assert.ok(shoal.left < 3 && bottom.left > 10 && drift.left > shoal.left)
  const small = attempt(.52, .18, { idx: 12, depth: 2.08 }).f
  const tuna = attempt(.52, 22, { idx: 4, depth: 2.08 }).f
  assert.ok(small.win && small.run > 0 && small.time < 8)
  assert.ok(tuna.win && tuna.run > small.run && tuna.time > small.time)
})

test('the first run, pulse length and return beat change with species and size', () => {
  function pulses(idx, scale = 1, seed = .41) {
    const f = new HandFight(catalog[idx][1] * scale, seed, idx, 18, .16)
    const runs = []
    for (let i = 0; !f.win && !f.fail && runs.length < 2 && i < 20 / step; i++) {
      const n = f.run
      f.advance(step, !(f.warn || f.rushing))
      if (n !== f.run) runs.push({ at: f.time, span: f.span, gap: f.next - f.span })
    }
    assert.ok(runs.length)
    assert.ok(f.cadence.name && !f.cadence.name.includes(catalog[idx][0]))
    return runs
  }
  const [clown] = pulses(45), [bluefin] = pulses(30), [skipjack] = pulses(28)
  assert.ok(clown.at < 1.3 && bluefin.at > 2)
  assert.ok(bluefin.span > 3 * clown.span && bluefin.gap > 2 * clown.gap)
  assert.ok(bluefin.span > skipjack.span && bluefin.at > skipjack.at)
  const [out, back] = pulses(1)
  assert.ok(back.span < out.span && back.gap > out.gap)
  assert.ok(pulses(1, 1.5)[0].span > pulses(1, .7)[0].span)
  assert.deepEqual(pulses(30), pulses(30))
  assert.notDeepEqual(pulses(30), pulses(30, 1, .91))
})

test('all 72 species respond to visible cues across three seeds and resist held inputs', () => {
  const tells = new Set()
  for (const [idx, [name, kg]] of catalog.entries()) {
    for (const seed of [.073, .51, .943]) {
      const options = { idx, depth: 12, delay: .33 }
      const { f } = attempt(seed, kg, options)
      assert.ok(f.win && f.finalRun, name + ' ' + seed + ' ' + f.fail)
      tells.add(f.cadence.name)
      for (const grip of [true, false]) {
        const wrong = attempt(seed, kg, { ...options, input: () => grip }).f
        assert.ok(wrong.fail && !wrong.win, name + ' ' + seed + ' grip=' + grip)
      }
    }
  }
  assert.equal(catalog.length, 72)
  assert.ok(tells.size >= 12)
})
