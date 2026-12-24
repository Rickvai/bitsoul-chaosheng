import { spawnSync } from 'node:child_process'
const routes = ['rhythm', 'bait', 'tandem', 'replay', 'difficulty']
for (const tide of ['ebb', 'flood']) {
  const cases = tide === 'ebb' ? ['bundle', 'tides', ...routes] : routes
  console.log('Testing', tide, 'tide')
  const run = spawnSync(process.execPath, ['--test', ...cases.map(name => 'tests/' + name + '.test.cjs')], {
    env: { ...process.env, TIDE: tide }, stdio: 'inherit'
  })
  if (run.error) throw run.error
  if (run.status !== 0) process.exit(run.status ?? 1)
}
