// Work on copies before the sleeve and two-finger contact constraints.
// scull is already damped at the fixed physics rate. No render-time spring.
function swayGrip(f,r,h,a,b){
 // Hold the two visible wrist poses for the next transfer, including
 // any manual bank. The solver works on new copies on each frame.
 const shown=r.shown||(r.shown={});
 shown[h]=a;shown[-h]=b;
 if(!Number.isFinite(f.scull)||!f.scull)return;
 const phase=f.timer*(1+.25*(f.quick||0));
 const exchange=r.changed?gripEase(phase,0,.132)*(1-gripEase(phase,.18,.409)):0;
 // Taper the last part of the wrist's reach. A full reversal still
 // crosses centre on the input beat, with less kick at either end.
 const turn=cl(f.scull,-1,1);
 const sweep=turn*(1.22-.22*turn*turn)*(1-exchange);
 const reach=abs(sweep);
 if(!reach)return;
 // The next escape is armed before Fight turns the body. Between
 // runs, the sign must stay with the last fish until the hand settles.
 const waiting=!f.burst&&f.next<1;
 const heading=waiting?-f.turn:f.turn;
 const give=sweep*heading>0,load=cl(r.force),slip=cl(r.drag);
 // Replace the automatic bank progressively. In particular it often
 // points against the escape, while the player is paying out with it.
 const manual=give?reach:reach*(.56+.44*reach);
 const lead=r[h],feed=r[-h];
 a.x=mix(a.x,lead.x,manual);a.y=mix(a.y,lead.y,manual);
 a.a=mix(a.a,lead.a,manual);
 b.x=mix(b.x,feed.x,manual);b.y=mix(b.y,feed.y,manual);
 b.a=mix(b.a,feed.a,manual);b.o=mix(b.o,feed.o,manual);
 // The loaded wrist yields in an arc. A cross-pull braces closer
 // to the shoulder. Both motions retain a pinch under load.
 // The return hand must be back on its pickup arc before the first
 // haul after a run. Start the free arm a fraction before the lead.
 const settle=f.burst>0?gripEase(f.burst,0,.202):waiting?1:0;
 const pickup=f.burst>0?gripEase(f.burst,0,.253):settle;
 const bow=4*reach*(1-reach);
 const fall=settle*(give?reach*(44+18*slip-11*load)+5*bow:-reach*(17+15*load));
 const travel=settle*sweep*(give?116-18*load+9*slip:42-12*load);
 a.x+=travel;a.y+=fall;
 a.a+=.00087*travel-.00063*h*fall;
 a.o=cl(a.o+settle*reach*(give?.048*(1-load):-.082));
 // The free wrist follows the first wrist later in the arc and
 // takes some slack out of the return span without lifting the lure.
 const follow=pickup*sweep*(.43+.57*reach);
 const pay=abs(follow);
 b.x+=follow*(give?76:32);
 b.y+=pay*(give?25+16*slip:-12)+pickup*bow*5;
 b.a+=follow*.078+h*pay*.036;
 b.o=mix(b.o,give?.48:.27,pay*.69);
}
