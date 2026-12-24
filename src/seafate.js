// The two tide lists use the same three schools of three as the field guide.
// Read the explicit tide, so previewing a catch never changes the campaign.
function seaOdds(siteIndex, high, weather, meters, bait = -1) {
  const ids = (high ? floodSchools : firstSchools)[siteIndex]
  const bed = ports[siteIndex].bed
  const depth = clamp(meters, 0, bed)
  const drift = weather === 1 ? -.10 : weather === 2 ? .10 : 0
  const schools = [2.08, .48 * bed, .84 * bed].map(center => {
    const offset = (depth - clamp(center + drift * bed, 0, bed)) / (.215 * bed)
    // A few fish stray outside their usual layer in every sea state.
    return .045 + Math.exp(-.5 * offset * offset)
  })
  const total = schools[0] + schools[1] + schools[2]
  // The larger species are a little scarcer within each school. Normalize
  // locally so a school of heavy fish has the same reach as a light one.
  // A chosen bait favours its old slot, never excludes the other two.
  const rarity = ids.map((id, i) => (i % 3 === bait ? 1.44 : 1) / (1 + .12 * Math.log1p(catalog[id][1])))
  return ids.map((id, i) => {
    const layer = Math.floor(i / 3)
    const start = 3 * layer
    const sum = rarity[start] + rarity[start + 1] + rarity[start + 2]
    return { id, prob: schools[layer] / total * rarity[i] / sum }
  })
}

// Call once at the bite. Separate draws keep size independent of species.
function chooseSeaFish(siteIndex, high, weather, meters, roll, weightRoll, bait = -1) {
  const odds = seaOdds(siteIndex, high, weather, meters, bait)
  let cumulative = 0
  let id = odds[odds.length - 1].id
  for (const entry of odds) {
    cumulative += entry.prob
    if (roll < cumulative) {
      id = entry.id
      break
    }
  }
  // The top 3% extend the ordinary range up to 1.6 times typical mass.
  const u = clamp(weightRoll)
  const factor = u < .97 ? .70 + .60 * u / .97 : 1.30 + .30 * (u - .97) / .03
  return { id, kg: Math.round(catalog[id][1] * factor * 100) / 100 }
}
