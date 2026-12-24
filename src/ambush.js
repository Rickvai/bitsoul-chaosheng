// Preserve the same nose, turn and tail phase when a hunter takes the bait.
// The small resident leaves below the strike path instead of passing through it.
function ambushFish(q,s,X,Y,dt,actor,drawActor){
 const w=q.wet
 if(w<.28)return
 const g=s.hunter||(s.hunter=actor(q.id))
 const approach=gripEase(w,.28,1.48)
 const after=q.decided==null?0:w-q.decided
 const follow=gripEase(after,0,.66)
 const burst=q.chosen?follow:0,miss=q.chosen?0:follow
 const track=gripEase(w,1.35,3.4)
 const noseX=mix(-44,695+56*track+14*sin(4*w),approach)
 const noseY=mix(112,218+10*cos(4*w)+14*track,approach)
 const thrust=sin(pi*approach)+sin(pi*follow)
 g.phase+=dt*(4.38+6.2*thrust)
 g.gap=X-mix(noseX,X-105,burst)-1280*miss
 g.lift=mix(noseY-Y,15,burst)-130*miss
 g.turnY=-.14+.09*cos(g.phase*.73)+.12*thrust
 g.roll=.09*sin(g.phase)+.32*sin(pi*follow)*(q.chosen?1:-1)
 g.pitch=.12*(1-approach)+.024*cos(g.phase)+sin(pi*follow)*(q.chosen?.33:-.14)
 g.width=g.span*(.78+.108*approach+.072*burst-.18*miss)
 g.fade=gripEase(w,.28,.74)*(1-gripEase(miss,.58,.96))
 drawActor(g,.09*thrust,.025+.115*(1-approach)+.06*miss)
}
function shelterFish(q,p,swallow,haze,drawActor){
 const after=q.decided==null?0:q.wet-q.decided
 const flee=q.chosen?gripEase(after,0,.66):0
 const bend=gripEase(q.wet,.36,1.22)*(q.chosen?1:1-gripEase(after,0,.66))
 const span=p.width,old=p.pitch
 p.width*=1-.13*bend-.14*flee
 p.pitch+=.084*bend+.2*sin(pi*flee)
 C.save()
 C.translate(72*bend+960*flee,(q.prey===15?156:108)*bend+125*flee)
 drawActor(p,swallow,haze+.045*bend,1-gripEase(flee,.48,.96))
 C.restore()
 p.width=span;p.pitch=old
}
