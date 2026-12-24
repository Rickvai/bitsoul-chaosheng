import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('../', import.meta.url)))
const load = file => readFileSync(file, 'utf8')
const encode = file => readFileSync(file).toString('base64')
const host = process.argv.includes('--bitsoul')
const pages = process.argv.includes('--pages')
const handline = process.argv.includes('--handline')
const showroom = process.argv.includes('--showroom')
if (showroom && (!handline || host)) throw Error('Use --handline --showroom for the local collection')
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
if (handline) modules.splice(-1, 0, 'seafate', 'skywake', 'handforce', 'keepsake', 'surface-log', 'gyotaku', 'orders', 'catch-scale', 'handline')
let code = modules.map(name => load('src/' + name + '.js')).join('\n')
// Preserve the shared loader's texture order without decoding a subsea panorama.
if (handline) {
  if (!code.includes("fetchArt('media/lagoon.png')")) throw Error('Check surface-only loader')
  code = code.replace("fetchArt('media/lagoon.png')", 'null')
  // The handline version uses the daylight lagoon for its third port.
  // Substitute the plate before inlining so only one horizon ships.
  if (!code.includes("fetchArt('media/amber.png')")) throw Error('Check the third port backdrop')
  code = code.replace("fetchArt('media/amber.png')", "fetchArt('media/atoll.png')")
}
let template = load('src/template.html')
if (handline) template = template
  .replace(/<title>.*?<\/title>/, '<title>潮生 · 听海 | 手线海钓</title>')
  .replace(/aria-label="[^"]*"/, 'aria-label="潮生听海。开局按 1、2、3 选虾饵、鱼块、拟饵。轻点空格自动放线，长按松手定深，线绷直再按住，鱼冲松手，入网点一下。J 委托，N 换单，K 接单，B 鱼谱，G 海域，Esc 暂停，H 切换提示。"')
if(/float\s+grain\(|grain\(gl_FragCoord|filmGrain|Math\.random\(\).*fillRect|i<3500/.test(code))throw Error('Noise or paper-speckle pass found')
if(/media\/(reef|trench|glove|moon)\.png/.test(code+template))throw Error('Legacy rough artwork must not ship')

// In the BitSoul theater only the parent should navigate back to the hub.
if (host && handline) {
  const handler = " if(e.detail>0&&!hubDown)e.preventDefault();\n hubDown=false\n"
  if (code.split(handler).length !== 2) throw Error('Check the BitSoul return handler')
  code = code.replace(handler, ` if(e.detail>0&&!hubDown){e.preventDefault();hubDown=false;return;}
 hubDown=false;
 if(window.top!==window){e.preventDefault();window.parent.postMessage({type:'BITSOUL_BACK_TO_HUB'},location.origin)}
`)
}
// The public standalone build should never route a visitor to the host's /hub.
if (!host) {
  const online = "const online=location.protocol==='https:'||location.protocol==='http:';"
  const skin = /^const portalSkin=.+$/m
  if (!code.includes(online) || !skin.test(code)) throw Error('Portal integration changed')
  code = code.replace(online, 'const online=false;').replace(skin, 'const portalSkin=null;')
}

let face = ''
for (const family of ['TideKai', 'TideInk']) {
  const font = encode('assets/fonts/' + (handline ? 'Gyotaku' : '') + family + '.woff2')
  face += '@font-face{font-family:' + family + ';src:url(data:font/woff2;base64,' + font + ') format("woff2");font-display:swap;}'
}

// Keep the original shared OFL notice for byte-for-byte BitSoul builds.
const licenses='Copyright 2021-2024 LXGW (https://github.com/lxgw/LxgwWenKai)\nCopyright 2020 The Klee Project Authors (https://github.com/fontworks-fonts/Klee)\n'+load('assets/fonts/MaShan-OFL.txt').replace(/[ \t]+$/gm,'')

const notices = (host ? licenses : ['LICENSE', 'NOTICE.md', 'assets/fonts/WenKai-OFL.txt', 'assets/fonts/MaShan-OFL.txt'].map(load).join('\n'))
 + (handline ? '\nThree.js\n'+load('node_modules/three/LICENSE') : '')
if (/<\/script/i.test(notices)) throw Error('Unsafe license block')
if (handline) {
 const {buildSync} = await import('esbuild')
 const entry = showroom ? 'showroom.js' : 'game-fish.js'
 const script=buildSync({entryPoints:['src/shoal3d/'+entry],format:'iife',bundle:true,write:false,minify:true,
  loader:{'.webp':'dataurl'},legalComments:'inline',target:'es2020'}).outputFiles[0].text.replace(/<\/script/gi,'<\\/script')
 if (showroom) {
  const data=load('src/model.js').split('const layers=')[0]+'\n'+load('src/tides.js').split('let flood=')[0]+`
   window.marineCatalog=catalog.map(([name,mass],id)=>{
    const slot=[...firstSchools.flat(),...floodSchools.flat()].indexOf(id)
    const port=ports[Math.floor(slot%36/9)].n
    return {id,name,mass,port,tide:tideNames[+(slot>=36)],layer:['上层','中层','深层'][Math.floor(slot%9/3)],bait:['虾饵','鱼块','拟饵'][slot%3]}
   })
  `
  const gallery=load('src/shoal3d/showroom.html').replace('FONTS',()=>face)
   .replace('DATA',()=>data).replace('CODE',()=>script)
   .replace('</head>',()=>'<script type="text/plain" id="licenses">'+notices+'</script></head>')
  mkdirSync('dist',{recursive:true})
  writeFileSync('dist/shoal.html',gallery)
  if(pages){mkdirSync('docs',{recursive:true});writeFileSync('docs/shoal.html',gallery)}
  console.log('Built 72-species collection',Buffer.byteLength(gallery))
  process.exit(0)
 }
 template=template.replace('<script src="model.js">',()=>'<script>'+script+'</script><script src="model.js">')
}
const compiled = template
  .replace('</title>', () => '</title><style>' + face + '</style><script type="text/plain" id="font-licenses">' + notices + '</script>')
  .replace('<script src="model.js"></script><script src="game.js"></script>',
    () => '<script>\n' + load('src/model.js') + '\n' + code + '\n</script>')
const bundled = compiled.replace(/media\/([a-z]+)\.(png|m4a)/g, (_, name, ext) => {
  const [type, suffix] = ext === 'png' ? ['image/webp', '.webp'] : ['audio/mp4', '.m4a']
  return 'data:' + type + ';base64,' + encode('assets/' + name + suffix)
})
const target = handline ? (host ? 'dist/handline-bitsoul.html' : 'dist/handline.html')
  : host ? 'dist/bitsoul.html' : 'dist/index.html'
mkdirSync('dist', { recursive: true })
writeFileSync(target, bundled)
if (pages) {
  mkdirSync('docs', { recursive: true })
  writeFileSync('docs/.nojekyll', '')
  writeFileSync(handline?'docs/handline.html':'docs/index.html', bundled)
}
console.log('Built', target, Buffer.byteLength(bundled), 'bytes')
