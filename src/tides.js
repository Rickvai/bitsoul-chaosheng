// Each row of nine keeps the existing layer x bait controls. IDs 0..35
// are permanent: trophy prints and saves written before tides use them.
const firstSchools=ports.map(p=>p.fish)
const floodFish=[
 ['黄鳍鲷',1.25,3],['鳀鱼',.08,0],['鱵鱼',.24,2],
 ['鲻鱼',1.6,1],['金鲳鱼',2.2,4],['蓝点马鲛',7.2,1],
 ['条纹斑竹鲨',2.4,7],['白姑鱼',.55,6],['斑尾复虾虎鱼',.21,5],

 ['眼斑双锯鱼',.07,0],['蓝刺尾鱼',.4,1],['月光蝶鱼',.23,3],
 ['镰鱼',.44,7],['条石鲷',2.4,6],['棕点石斑鱼',8.8,5],
 ['黄尾笛鲷',1.8,4],['花尾胡椒鲷',3.5,3],['叉斑锉鳞鲀',.67,5],

 ['蓝圆鲹',.35,0],['长鳍金枪鱼',14,4],['蓝枪鱼',33,2],
 ['军曹鱼',9.3,1],['大眼金枪鱼',24,4],['丝鳍鲹',4.1,3],
 ['剑鱼',32,4],['高体鰤',18.6,4],['棘鳞蛇鲭',7.3,7],

 ['太平洋鲱',.33,0],['扁舵鲣',2.4,1],['海鲢',5.9,2],
 ['金目鲷',1.55,3],['海鲂',2.5,6],['红鳍东方鲀',1.66,7],
 ['绿鳍马面鲀',.75,5],['赤魟',5.2,6],['青石斑鱼',6.8,5]
]
catalog.push(...floodFish)
const floodSchools=ports.map((_,i)=>Array.from({length:9},(_,k)=>36+i*9+k))
const tideNames=['落潮','涨潮']
let flood=false

function tideKey(base){return flood?base+'.flood':base}
function tideCaught(i,high=flood){
 return (high?floodSchools:firstSchools)[i].filter(id=>historyBook[id]).length
}
function applyTide(high){
 flood=high
 ports.forEach((p,i)=>{
  p.fish=(high?floodSchools:firstSchools)[i]
  chumMain[i]=p.fish[[5,5,6,5][i]]
  chumSecond[i]=p.fish[[4,2,1,2][i]]
 })
}
function restoreTide(){
 try{applyTide(localStorage.getItem('chaosheng.tide')==='flood')}catch{applyTide(false)}
}
function changeTide(){
 if(!canChangeTide())return
 const i=journal?tab:site,bookOpen=journal
 if(play!=='title')reset()
 applyTide(!flood)
 try{localStorage.setItem('chaosheng.tide',flood?'flood':'ebb')}catch{}
 // Keep both sets of chart progress and photographs, including on
 // storage-restricted devices that can only keep this session's state.
 const from=Number(!flood),to=Number(flood)
 tideTrips[from]={marks,portraits,seaBook}
 const prior=tideTrips[to]
 if(prior)({marks,portraits,seaBook}=prior)
 else{
  marks=[0,0,0,0];portraits=null;seaBook={turn:0,best:0,medals:0,log:null}
  readRoute();recallSea()
 }
 site=tab=i;shown=-1;journal=bookOpen
 selected=port().fish[0];castHint=trophy=null
 hit=[];invalidate()
}
const tideTrips=[]
function fishFromBook(key){
 if(!journal||shown<0||crossing)return
 const goal=moonCast(tab,shown)
 journal=false;shown=-1
 beginLesson({...goal,directPick:true})
 if(key)earlyGrip(key)
}
function canChangeTide(){
 return !paused&&!chart&&!crossing&&!mission&&!folio&&!cove&&!rubbing&&!bay&&!pageMap&&!vista&&!challenges&&
  (play==='title'||journal&&['won','lost','ready'].includes(play))&&(!journal||shown<0)
}
function tideSwitch(){
 const i=journal?tab:site
 if(!canChangeTide())return
 const x=journal?1133:203,y=journal?65:224
 const hot=button(x,y,journal?162:324,journal?95:122,changeTide)
 C.save();C.translate(x,y)
 if(journal){
  tx(tideNames[+flood]+'  ⇄',0,0,30,hot?ivory:gold,brush)
  line(-61,30,61,30,'#f9cb87',2)
 }else{
  shade(0,0,242,112,.78)
  const c=hot?'#fff7d6':gold
  C.strokeStyle=c;C.lineWidth=3.3;C.lineCap='round'
  for(const a of [-1,1]){
   C.beginPath();C.moveTo(-117,a*9)
   C.bezierCurveTo(-101,a*9-22,-85,a*9+23,-66,a*9-3)
   C.stroke()
  }
  tx('换到'+tideNames[+!flood]+'  ›',35,-13,34,c,brush)
  const left=9-tideCaught(i,!flood)
  tx(left?'还有 '+left+' 种新鱼':'这一潮已集齐',6,30,25,ivory)
 }
 C.restore()
}
