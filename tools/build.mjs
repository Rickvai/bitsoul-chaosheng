import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('../', import.meta.url)))
const load = file => readFileSync(file, 'utf8')
const encode = file => readFileSync(file).toString('base64')
const host = process.argv.includes('--bitsoul')
const pages = process.argv.includes('--pages')
if (host && pages) throw Error('Pages uses the standalone build')

// These scripts share the game scope. The model goes first and game.js starts the loop.
const modules = [
  'plates', 'tides', 'voyage', 'swell', 'flank', 'resonance', 'landing', 'shoals',
  'hunt', 'guide', 'cove', 'garden', 'whale', 'scroll',
  'turtle', 'manta', 'home', 'wings', 'duet', 'prints',
  'shoal-dance', 'tidepath', 'strike', 'skimmer', 'scull', 'hand-bank',
  'wakeprint', 'drift', 'moon', 'panorama', 'inksea', 'tapline',
  'turnback', 'breach', 'silver', 'silverprint', 'pullcue', 'chumming',
  'ambush', 'castarm', 'baitball', 'huntprint', 'netpair', 'runpair',
  'snood', 'tandem', 'game',
]
let code = modules.map(name => load('src/' + name + '.js')).join('\n')
const template = load('src/template.html')
if(/float\s+grain\(|grain\(gl_FragCoord|filmGrain|Math\.random\(\).*fillRect|i<3500/.test(code))throw Error('Noise or paper-speckle pass found')
if(/media\/(reef|trench|glove|moon)\.png/.test(code+template))throw Error('Legacy rough artwork must not ship')

// The public standalone build should never route a visitor to the host's /hub.
if (!host) {
  const online = "const online=location.protocol==='https:'||location.protocol==='http:';"
  const skin = /^const portalSkin=.+$/m
  if (!code.includes(online) || !skin.test(code)) throw Error('Portal integration changed')
  code = code.replace(online, 'const online=false;').replace(skin, 'const portalSkin=null;')
}

let face = ''
for (const family of ['TideKai', 'TideInk']) {
  const font = encode('assets/fonts/' + family + '.woff2')
  face += '@font-face{font-family:' + family + ';src:url(data:font/woff2;base64,' + font + ') format("woff2");font-display:swap;}'
}

// Keep the original shared OFL notice for byte-for-byte BitSoul builds.
const licenses='Copyright 2021-2024 LXGW (https://github.com/lxgw/LxgwWenKai)\nCopyright 2020 The Klee Project Authors (https://github.com/fontworks-fonts/Klee)\n'+load('assets/fonts/MaShan-OFL.txt').replace(/[ \t]+$/gm,'')

const notices = host ? licenses : ['LICENSE', 'NOTICE.md', 'assets/fonts/WenKai-OFL.txt', 'assets/fonts/MaShan-OFL.txt'].map(load).join('\n')
if (/<\/script/i.test(notices)) throw Error('Unsafe license block')
const compiled = template
  .replace('</title>', () => '</title><style>' + face + '</style><script type="text/plain" id="font-licenses">' + notices + '</script>')
  .replace('<script src="model.js"></script><script src="game.js"></script>',
    () => '<script>\n' + load('src/model.js') + '\n' + code + '\n</script>')
const bundled = compiled.replace(/media\/([a-z]+)\.(png|m4a)/g, (_, name, ext) => {
  const [type, suffix] = ext === 'png' ? ['image/webp', '.webp'] : ['audio/mp4', '.m4a']
  return 'data:' + type + ';base64,' + encode('assets/' + name + suffix)
})
const target = host ? 'dist/bitsoul.html' : 'dist/index.html'
mkdirSync('dist', { recursive: true })
writeFileSync(target, bundled)
if (pages) {
  mkdirSync('docs', { recursive: true })
  writeFileSync('docs/.nojekyll', '')
  writeFileSync('docs/index.html', bundled)
}
console.log('Built', target, Buffer.byteLength(bundled), 'bytes')
