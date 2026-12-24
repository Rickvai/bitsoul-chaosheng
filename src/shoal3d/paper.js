import {ease} from './shoal.js'
const rice='#f4eee0', ink='#162f32'
export function plate(studio,ctx,id,opts){
 const {q=3,after=1,exporting=false,mass,port,trip,brush,kai,name,record='',title='潮生',book=false,study=false,yaw=.21,pitch=.06}=opts
 const k=ease((q-.55)/.83),seal=ease((after-.09)/.29)
 const stamp=title?.length===2?title:'潮生'
 const caption=study?'#fff6e2':ink,rule=study?'#80aaa7':'#bcb8ad'
 const scale=exporting?2:Math.min(1.4,Math.max(.92,ctx.canvas.width/1440))
 const w=1160,h=499
 const shot=studio.draw(id,{w:Math.round(w*scale),h:Math.round(h*scale),clock:study?.45+yaw*.46:.25,turn:study?yaw:0,pitch:study?pitch:0,fit:study,roll:0,rub:study?0:k,mark:ease(after/.16),rest:study?0:k})
 ctx.save()
 try{
  if(study){
   const grad=ctx.createRadialGradient(517,-205,65,517,-205,1220)
   grad.addColorStop(0,'#548e8c');grad.addColorStop(.5,'#144958');grad.addColorStop(1,'#051d29')
   ctx.fillStyle=grad
  }else ctx.fillStyle=rice
  ctx.fillRect(0,0,1440,810)
  ctx.save()
  ctx.translate(621,332+20*(1-k));ctx.rotate(study?0:-.04)
  const size=.83+.17*k
  ctx.drawImage(shot,-w*size/2,-h*size/2,w*size,h*size)
  ctx.restore()
  const write=(s,x,y,n,font,align='left',color=caption,maxWidth=1300)=>{
   ctx.font=n+'px '+font;ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='middle'
   ctx.fillText(s,x,y,maxWidth)
  }
  ctx.globalAlpha=k
  const chars=Array.from(name),n=chars.length,px=n<3?83:n===3?74:n===4?66:n===5?59:51
  const offset=n<4?87:71
  for(let j=0;j<n;j++)write(chars[j],1312,offset+px*j,px,brush,'center')
  Array.from(port).forEach((s,i)=>write(s,1230,74+33*i,28,kai,'center'))
  write(mass.toFixed(2)+' kg',109,624,53,kai)
  ctx.fillStyle=rule;ctx.fillRect(109,660,1210,1)
  write(trip,1318,625,30,kai,'right',caption,752)
  if(record)write(record,1315,697,25,kai,'right',study?'#cee4db':'#476060',1150)
  if(study)write('拖动看鱼',115,695,26,kai)
  if(seal>0&&!study){
   ctx.save();ctx.translate(1230,220-25*(1-seal));ctx.rotate(-.04);ctx.globalAlpha=seal
   ctx.fillStyle='#a33221';ctx.fillRect(-18,-30,36,60)
   ctx.strokeStyle='#f5dec3';ctx.strokeRect(-15,-27,30,54)
   for(let i=0;i<2;i++)write(stamp[i],0,-12+24*i,23,brush,'center','#ffedca')
   ctx.restore()
  }
  if(!exporting&&!book){
   ctx.globalAlpha=ease((q-1.39)/.12)
   ctx.fillStyle='#13343b';ctx.fillRect(0,715,1440,95)
   ctx.fillStyle='#cebb84';ctx.fillRect(0,715,1440,2)
  }
 }finally{ctx.restore()}
}
