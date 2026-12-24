// One fish on a handline. Distances are metres and clocks are seconds.
// The coefficients below are game tuning, not ratings for real tackle.
// Anonymous tells only: behaviour, initial draw, escape duration and respite.
// Members of a school share a gait; a few have a distinct escape pattern.
const handGaits = [
 ['碎摆', 1.08, .53, 1.38], ['横窜', 1.76, .91, 2.15],
 ['跃起', 1.39, .86, 2.91], ['折返', 2.04, 1.18, 2.37],
 ['长冲', 2.4, 1.94, 3.54], ['钻礁', .94, .83, 2.48],
 ['沉底', 2.58, 1.34, 3.09], ['绕线', 1.61, 1.05, 1.97]
]
const handSignatures = {
 6: ['跃起', 1.13, 1.32, 2.06], 8: ['贴底', 2.52, 1.19, 2.6],
 10: ['巡游', 2.21, 1.69, 3.26], 21: ['突刺', 1.21, .71, 2.62],
 23: ['缠绕', 2.01, 1.13, 1.74], 27: ['掠礁', 1.43, .79, 2.38],
 28: ['疾冲', 1.58, 1.12, 2.23], 30: ['长冲', 2.7, 2.29, 3.85],
 45: ['轻啄', .99, .46, 1.23], 60: ['突进', 1.72, 1.64, 2.19],
 70: ['贴底', 2.92, 1.26, 3.85]
}

class HandFight extends Fight {
 constructor(kg, seed = 0, idx = 4, depth, flow = .62) {
  super(idx, depth ?? 10 + 4 * seed, kg)
  this.flow = flow
  this.power = clamp(this.strength / .78)
  if (depth != null) {
   // The hook hangs diagonally away from the gunwale, particularly in
   // moving water. A shallow bait needn't have 3.2 m of line paid out.
   const offset = 1.24 + .78 * this.power + Math.abs(flow) * (.42 + .5 * seed)
   this.r = Math.hypot(depth, offset)
   this.left = this.r - .09
  }
  this.seed = Math.floor(seed * 4294967296)
  this.turn = seed < .5 ? 1 : -1
  const [name, first, duration, gap] = handSignatures[idx] || handGaits[this.kind]
  const variety = .925 + .15 * ((idx * 31 + 13) % 73) / 72
  const weight = clamp(Math.sqrt(kg / catalog[idx][1]), .84, 1.2)
  this.cadence = {
   name, duration: duration * variety * weight, gap,
   // Keep the player's reaction window constant, even for a long run.
   // An earlier release can leave the hook slack as a swell falls away.
   warning: .5,
   returns: this.kind === 1 || this.kind === 3 || this.kind === 7
  }
  this.next = Math.max(.79, first * variety * (.84 + .32 * this.roll()))
  this.span = 0
  this.warn = false
  this.rushing = false
  this.finalRun = false
  this.reserve = .22
  // A long retrieval crosses a few depth bands. Reserve short tail kicks
  // for them so the cruise home never becomes a single 25-second hold.
  this.kicks = Math.min(3, Math.floor((depth || 0) / 8))
  this.crossing = false
  this.lastKick = this.r
  this.energy = .22 + .56 * this.power
  this.hookLoad = 0
  // Shallow hooks reach the gunwale before a long opening draw ends.
  // Give a cornered fish a shorter wind-up before the usual release cue.
  this.restUntil = clamp(this.next - this.cadence.warning, .36, .56 + .12 * this.roll())
  this.drawLeft = 0
  this.extraTime = 0
  this.readyAt = 0
  this.scull = 0
  this.free = 0
 }

 // One deterministic sequence per fish, independent of animation frames.
 roll() {
  this.seed = (Math.imul(this.seed, 1664525) + 1013904223) >>> 0
  return this.seed / 4294967296
 }

 // Request a short lift or a longer draw. Extra travel still goes through
 // the spring. A quick release cancels the stroke, including its tail.
 stroke(dir) {
  if (this.win || this.fail || this.time < this.readyAt || (dir !== -1 && dir !== 1)) return false
  this.extraTime = this.duration = dir === -1 ? .34 : .68
  this.boost = dir === -1 ? 1.24 : .9
  this.readyAt = this.time + this.duration + .86
  return true
 }

 advance(dt, grip, steer = 0, flow = this.flow, heave = 0) {
  if (this.win || this.fail) return
  const run = this.run
  // The fish can exhaust its cruising energy before reaching the boat.
  // Hold back one finite escape effort, with a visible wind-up at the gunwale.
  if (this.reserve && !this.burst && this.r < 3.55 && this.time >= this.restUntil) {
   if (this.energy < .27) {
    this.energy += this.reserve
    this.reserve = 0
   }
   this.next = Math.min(this.next, this.cadence.warning)
  }
  if (this.kicks && this.reserve && !this.crossing && !this.burst && !this.warn &&
      this.energy < .13 && this.r > 7 && this.r < this.lastKick - 4 &&
      this.time > this.restUntil + 1.5 + this.cadence.gap * .55) {
   this.kicks--
   this.crossing = true
   this.energy = .16
   this.next = this.cadence.warning
  }
  if (this.finalRun) this.next = 99
  // Hold the player's lateral lead as line starts slipping through the hands.
  if (grip) this.scull += (clamp(steer, -1, 1) - this.scull) * (1 - Math.exp(-dt * 19))
  else this.scull *= Math.exp(-dt * .58)
  if (this.burst) this.guide = this.scull * this.bank()
  // Slack persists between touches. Only a taut line or actually taking the
  // slack back up can restore contact with the hook.
  if (this.tension > .32) this.free = 0
  else if (grip && this.tension > .15) this.free = Math.max(0, this.free - dt * 2)
  else if (!grip) this.free += dt
  let payout = 0
  if (!grip) {
   this.drawLeft = this.pending = this.extraTime = 0
   // A warning opens the palm. If the line already hangs loose during
   // the turn, wait for the fish to take it rather than feeding a loop.
   const slack = (this.warn || this.rushing) && this.tension < .2
   payout = (slack ? 0 : .26) + 1.55 * clamp((this.free - 1.3) * 2)
   this.left += dt * payout
  } else {
   // Hand-off and fingers closing. No catch-up stroke is banked between taps.
   if (this.held >= .19 && this.drawLeft <= .001 && this.haul(this.last === 1 ? -1 : 1)) {
    this.drawLeft = .55
    this.fatigue *= .9
    this.chain = 0
   }
   const extra = this.extraTime > 0 ? this.boost * Math.sin(Math.PI * this.extraTime / this.duration) : 0
   this.extraTime = Math.max(0, this.extraTime - dt)
   const glide = this.energy < .13 && this.left > 6 ? .48 : 0
   const speed = (1.15 + glide + .3 * (1 - this.power)) * clamp((this.held - .17) / .45) + extra
   // Only give Fight.update the distance the hand can physically travel
   // during this tick. The base solver limits speed to 2.42 m/s.
   const leader = this.finalRun && !this.burst ? .25 : 1.08
   this.pending = Math.min(this.drawLeft, speed * dt, Math.max(0, this.left - leader))
   this.drawLeft -= this.pending
  }
  const hauling = this.pending
  super.update(dt, grip, flow, heave)
  this.slip += payout
  if (this.run !== run) {
   this.finalRun = !this.reserve
   // A fish changing direction comes back quickly, then rests longer.
   // Bound dives so a player following the cue can still clear the reef.
   const c = this.cadence
   const back = c.returns && this.run % 2 === 0
   const intensity = back ? .68 : this.finalRun ? .82 : 1
   const limit = this.crossing ? .53 + .21 * this.power : this.kind === 5 ? .98 : this.kind === 6 ? 1.02 : 2.55
   this.burst = this.span = clamp(c.duration * intensity * (.88 + .24 * this.roll()), .42, limit)
   this.crossing = false
   this.lastKick = this.r
   const swing = c.returns ? (back ? 1.23 : .73) : 1
   const gap = Math.max(1.29, c.gap * swing * (.85 + .32 * this.roll()))
   this.next = this.finalRun ? 99 : this.span + gap
   this.restUntil = this.time + this.span + Math.min(gap - .49, .77 + .46 * this.power)
  }
  // A lighter fish tires sooner; a cornered fish can still work against a
  // short, taut leader even when there is no more line to take in.
  const work = (1 - this.power) * (.055 * hauling + dt * this.surge * .24)
  const close = clamp((1.6 - this.r) * 2)
  const effort = clamp(this.tension * 7 + Math.abs(this.v))
  this.energy = Math.max(0, this.energy - work - dt * close * effort * .32)
  // Small hooks can pull loose under a sideways shake well before the
  // breaking strain of the line. Opening the hand unloads the hook.
  const shear = this.surge * clamp((this.tension + .52 * Math.abs(this.v)) / .3) * clamp(this.held / .16)
  const tolerance = this.kind === 4 && this.power > .8 ? 1.1 : Math.min(this.span * .22, .085 + .36 * this.power)
  this.hookLoad = clamp(this.hookLoad + dt * (grip && this.burst
   ? shear / tolerance : -4))
  if (!this.fail && this.hookLoad >= 1) this.fail = '拉得太猛，鱼脱钩了'
  if (this.fail || !this.finalRun) this.win = false
  // Once the tail has started winding up, preserve the last impulse until
  // launch even if the angler takes the slack out of a very short leader.
  if (this.warn && !this.burst) this.energy = Math.max(.051, this.energy)
  if (this.reserve && this.next <= this.cadence.warning + .04 && !this.warn && this.energy < .13) this.next = 99
  this.warn = this.next <= this.cadence.warning && this.energy > .05 && !this.burst
  // Heavy fish keep moving after the tail stroke. Wait for that residual
  // drag to settle before cueing the next grip.
  this.rushing = this.burst > 0 || (this.rushing && this.v > 1.3 && this.tension > .25)
 }
}
