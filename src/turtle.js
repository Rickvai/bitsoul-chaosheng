// A green turtle in three-quarter view. All outlines are independent
// Path2D objects, so the host's current drawing path is left untouched.
function drawSeaTurtle(ctx,x,y,width,seconds,direction,site,tilt=0){
 if(!(width>0))return;
 if(!drawSeaTurtle.paint)drawSeaTurtle.paint=(()=>{
  const {max,min,sqrt,sin,cos,abs,hypot}=Math;
  const colors=[
   ['#081e2a','#153e45','#35645f','#608574','#96ae7d','#cab977','#e5deb1','#fff3c6','#935834','#68b9ae','#a1dace','#4a4130'],
   ['#0c1b2e','#183946','#375959','#577677','#92a484','#beac74','#e2d9b1','#fff0ce','#8d5c41','#79adab','#bfdad1','#444136'],
   ['#111a30','#293346','#545354','#8c766d','#b4936a','#d99562','#efd0ab','#ffe6b6','#993e32','#a7898b','#efbfa2','#503638'],
   ['#07152b','#102f4b','#2c515f','#436a80','#78918a','#999674','#aac5bc','#def2ee','#705355','#578eaf','#aed6ed','#283342']
  ];
  const cache=new Map(),horn=[];
  function path(s){
   let p=cache.get(s);
   if(!p){p=new Path2D(s);cache.set(s,p)}
   return p
  }
  // Raised tip, downstroke, sweep, shallow recovery, upstroke, feather.
  // Each frame stores time, then the azimuth and elevation of humerus,
  // forearm and distal blade in degrees, followed by axial twist.
  const keys=[
   [0,19,32,-12,47,-47,56,-72],
   [.087,17,1,-9,2,-37,17,-73],
   [.197,15,-41,-10,-55,-37,-44,-69],
   [.294,-18,-45,-46,-61,-67,-55,-41],
   [.387,-39,-15,-59,-38,-82,-27,0],
   [.47,-20,-9,-49,-32,-74,-28,12],
   [.577,17,-8,-19,-28,-53,-31,28],
   [.708,22,8,-10,11,-37,10,29],
   [.857,18,26,-13,43,-46,48,28],
   [.933,18,32,-13,47,-49,56,-21]
  ];
  const joint=new Float64Array(8),deg=Math.PI/180;
  function motion(time){
   const f=time-Math.floor(time);
   let i=0;while(i<9&&f>=keys[i+1][0])i++;
   const m=keys[(i+9)%10],a=keys[i],b=keys[(i+1)%10],n=keys[(i+2)%10];
   const before=m[0]-(i===0?1:0),end=b[0]+(i>=9?1:0),after=n[0]+(i>=8?1:0);
   const h=end-a[0],r=(f-a[0])/h,e=r*r*(3-2*r);
   for(let j=1;j<8;j++){
    const p=h*(b[j]-m[j])/(end-before),q=h*(n[j]-a[j])/(after-a[0]);
    joint[j]=deg*(a[j]*(1-e)+b[j]*e+r*(1-r)*((1-r)*p-r*q))
   }
  }
  const X=new Float64Array(11),Y=new Float64Array(11),NX=new Float64Array(11),NY=new Float64Array(11);
  const ax=[0,0,0,0],ay=[0,0,0,0],chord=[38,47,53,64,68,64,54,45,31,18,0];
  const px=(i,s)=>X[i]+s*NX[i],py=(i,s)=>Y[i]+s*NY[i];
  function spine(side,u,bank){
   motion(u);
   const near=side===1;
   ax[0]=near?675:745;ay[0]=near?83:-70;
   for(let j=1;j<=3;j++){
    const yaw=joint[2*j-1],rise=joint[2*j];
    const length=(j===1?101:j===2?180:126)*(near?1:.626);
    const out=side*cos(yaw)*cos(rise);
    ax[j]=ax[j-1]+length*(sin(yaw)*cos(rise)-.265*out);
    ay[j]=ay[j-1]+length*((.387+bank)*out-.876*sin(rise)-.036*sin(yaw))
   }
   // Interpolate the joints with a continuous tangent. The leading edge
   // broadens under load and shows its narrow profile during recovery.
   for(let i=0;i<=10;i++){
    const k=i<=2?0:i<=6?1:2;
    const r=i<=2?i/2:i<=6?(i-2)/4:(i-6)/4;
    const p=r*r*(3-2*r),pre=max(0,k-1),post=min(3,k+2);
    X[i]=ax[k]*(1-p)+ax[k+1]*p+.34*r*(1-r)*((1-r)*(ax[k+1]-ax[pre])-r*(ax[post]-ax[k]));
    Y[i]=ay[k]*(1-p)+ay[k+1]*p+.34*r*(1-r)*((1-r)*(ay[k+1]-ay[pre])-r*(ay[post]-ay[k]))
   }
   for(let i=0;i<=10;i++){
    const l=max(0,i-2),r=min(10,i+(i<3?4:2)),dy=Y[r]-Y[l];
    const dx=near?min(-44,X[r]-X[l]):X[r]-X[l];
    const len=max(3,hypot(dx,dy)),q=1-.5*abs(sin(joint[7]+.19*side))*min(1,i*.33);
    const w=chord[i]*q*(near?1:.71);
    NX[i]=w*dy/len;NY[i]=-w*dx/len
   }
  }
  function feather(hi,lo,from=0,end=10){
   const b=new Path2D();
   b.moveTo(px(from,hi),py(from,hi));
   for(let i=from+1;i<end;i++)
    b.quadraticCurveTo(px(i,hi),py(i,hi),(px(i,hi)+px(i+1,hi))*.5,(py(i,hi)+py(i+1,hi))*.5);
   b.lineTo(px(end,hi),py(end,hi));b.lineTo(px(end,lo),py(end,lo));
   for(let i=end-1;i>from;i--)
    b.quadraticCurveTo(px(i,lo),py(i,lo),(px(i,lo)+px(i-1,lo))*.5,(py(i,lo)+py(i-1,lo))*.5);
   b.lineTo(px(from,lo),py(from,lo));
   if(from===0)b.quadraticCurveTo(X[0]+NY[0]*1.61,Y[0]-NX[0]*1.61,px(0,hi),py(0,hi));
   b.closePath();return b
  }
  // Five vertebrals, four pairs of costals and a narrow marginal rim.
  // Radiating keratin streaks follow independent growth centres.
  const shields=[
   ['M151 -51 Q190 -119 244 -139 L267 -117 L244 -74 Q193 -64 151 -51Z',201,-81,80],
   ['M244 -139 Q282 -166 355 -188 L369 -161 L311 -113 L267 -117Z',290,-147,84],
   ['M355 -188 Q427 -206 516 -196 L501 -169 L436 -147 L369 -161Z',439,-177,81],
   ['M516 -196 Q592 -186 655 -154 L625 -128 L565 -125 L501 -169Z',578,-158,87],
   ['M655 -154 Q731 -126 755 -79 L724 -52 L657 -76 L625 -128Z',691,-104,74],
   ['M210 -26 L244 -74 L267 -117 L311 -113 L343 -67 L297 -21Z',273,-65,88],
   ['M311 -113 L369 -161 L436 -147 L474 -78 L421 -35 L343 -67Z',395,-101,92],
   ['M436 -147 L501 -169 L565 -125 L585 -73 L539 -34 L474 -78Z',508,-106,98],
   ['M565 -125 L625 -128 L657 -76 L646 -32 L585 -73Z',614,-86,61],
   ['M151 -51 Q193 -64 244 -74 L210 -26 L297 -21 L283 29 Q211 6 151 -51Z',233,-29,85],
   ['M297 -21 L343 -67 L421 -35 L428 65 Q357 58 283 29Z',343,1,97],
   ['M421 -35 L474 -78 L539 -34 L557 72 Q494 79 428 65Z',476,-4,101],
   ['M539 -34 L585 -73 L646 -32 L679 48 Q621 69 557 72Z',600,2,91],
   ['M646 -32 L657 -76 L724 -52 L755 -79 Q767 -16 733 14 L679 48Z',703,-14,65]
  ];
  const marks=[
   [152,-51,128,-44],[183,-24,154,-13],[227,3,199,19],[283,29,263,48],[346,50,335,75],
   [428,65,411,96],[495,74,495,107],[557,72,570,104],[621,62,644,93],[679,48,706,74],
   [729,17,762,31],[751,-16,784,-14],[755,-79,782,-86]
  ];
  return function swim(c,x,y,size,t,sign,site,tilt){
   const [ink,blue,depth,green,ochre,gold,ivory,cream,copper,water,sky,wood]=colors[site&3];
   const zoom=size/1000;
   const u=t/4.2+.531,phase=u*6.28318530718;
   const bank=.037*sin(phase-.3)+.018*cos(phase*.5);
   const pose=.032*sin(phase-.71)+.017*sin(.5*phase);
   c.save();c.translate(x,y);c.rotate(tilt);c.scale(sign<0?-zoom:zoom,zoom);
   c.rotate(pose);c.translate(-500,14*sin(phase-.53));
   c.lineJoin='round';c.lineCap='round';
   const tone=(x,y,X,Y,...colors)=>{
    const g=c.createLinearGradient(x,y,X,Y);
    colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g
   };
   const soft=(x,y,r,a,b)=>{
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,a);g.addColorStop(1,b);return g
   };
   const draw=(p,fill,line,w=1)=>{
    if(typeof p==='string')p=path(p);
    if(fill){c.fillStyle=fill;c.fill(p)}
    if(line){c.strokeStyle=line;c.lineWidth=w;c.stroke(p)}
   };
   const dot=(x,y,w,h,r,f)=>{const p=new Path2D();p.ellipse(x,y,w,h,r,0,6.28318530718);draw(p,f)};
   function arm(near){
    spine(near?1:-1,u+(near?0:.016),bank);
    const blade=feather(1,-1);
    const light=near?ivory:green;
    const mid=near?green:depth;
    draw(blade,tone(X[0],Y[0],X[9],Y[9],blue,mid,near?ochre:green,mid,blue),ink+'86',1.9);
    c.save();c.clip(blade);
    draw(feather(.96,-.76),tone(X[2],Y[2],X[8],Y[8],depth,light,near?gold:green,near?ivory:green));
    // Interlocking, broad polygonal scales become fine ridges near the tip.
    for(let j=1;j<10;j++){
     const bands=j<3?2:j<7?3:2;
     for(let k=0;k<bands;k++){
      const a=.86-1.74*k/bands-.017,b=a-1.74/bands+.058,h=(a+b)*.5;
      const ripple=.094*cos(1.19*j+2.41*k);
      const p=new Path2D();
      const point=(f,q)=>[px(j,q)*(1-f)+px(j+1,q)*f,py(j,q)*(1-f)+py(j+1,q)*f];
      p.moveTo(...point(.04,h+ripple));p.lineTo(...point(.15,a));
      p.lineTo(...point(.83+ripple,a-.026));p.lineTo(...point(.985,h));
      p.lineTo(...point(.87,b));p.lineTo(...point(.17-ripple,b+.013));p.closePath();
      draw(p,(j+3*k)%5===2?mid:near&&(j+k)%3===1?depth:blue,ink+'63',.8)
     }
    }
    draw(feather(.96,.81,2),near?ivory+'ba':water+'73');
    draw(feather(-.69,-.99,1),ink+'5a');
    draw(feather(.79,-.44,0),tone(X[1],Y[1],X[8],Y[8],ink+'76',sky+'00',water+'32',blue+'53'));
    draw(feather(.92,.78,4),near?cream+'a9':sky+'47');
    draw(blade,soft(X[5],Y[5],143,near?cream+'22':green+'35',blue+'00'));
    draw(blade,soft(X[0],Y[0],106,near?green:blue,blue+'00'));
    draw(blade,soft(X[0]+NX[0]*.47,Y[0]+NY[0]*.47,64,sky+'62',green+'00'));
    draw(feather(.89,.79,2,5),near?cream+'88':water+'66');
    draw(feather(-.85,-.72,2,8),blue+'85');
    draw(blade,soft(X[2],Y[2],69,near?water+'31':ink+'23',ink+'00'));
    draw(feather(.79,.61,3,8),near?ivory+'41':green+'21');
    c.restore()
   }
   function rudder(near){
    c.save();c.translate(near?200:229,near?17:-53);
    c.rotate((near?.036:.23)+(near?1:-1)*.127*sin(phase*.5+.31));
    c.scale(near?1:.98,near?.94:-.68);
    const paddle=path('M25 -20 C-31 -5 -52 14 -85 21 Q-136 29 -167 48 Q-208 77 -193 102 Q-187 111 -170 110 L-141 105 Q-103 108 -68 85 Q-24 62 33 31Z');
    draw(paddle,tone(-111,18,-98,107,ink,depth,green,near?ivory:green),ink,2.4);
    c.save();c.clip(paddle);
    draw('M-189 90 L-169 67 L-144 68 L-132 88 L-146 99 L-169 100Z M-129 85 L-141 62 L-106 53 L-82 61 L-90 79 L-112 91Z M-81 57 L-60 39 L-36 42 L-23 61 L-51 75 L-78 78Z M-166 62 L-143 39 L-108 38 L-106 49 L-130 58Z M-105 49 L-91 26 L-55 24 L-62 34 L-84 51Z',near?blue:ink,green,1.8);
    draw('M-192 103 Q-145 103 -109 92 Q-170 113 -192 103 M-144 52 Q-110 45 -73 31 Q-118 53 -144 52',ivory+'97');
    draw('M-187 74 Q-139 49 -101 43 Q-69 39 -48 15 L-80 33 L-105 30 Q-146 37 -187 74 M-107 90 L-81 74 L-89 85 Q-77 80 -71 86Z',green+'9e');
    draw('M-177 97 Q-134 102 -104 89 Q-129 105 -177 97 M-89 73 Q-47 65 -18 42 Q-69 71 -89 73',ivory+'92');
    c.restore();c.restore()
   }
   rudder(false);arm(false);
   draw('M210 9 Q162 17 110 18 Q146 36 226 39Z',tone(167,12,159,38,ink,green,blue),ink,1.7);
   rudder(true);
   // Under the rim the pale plastron picks up cool reflected water.
   draw('M152 -18 Q171 41 251 82 C327 128 430 146 521 143 Q641 140 704 88 L767 4 L666 -12Z',
    tone(437,50,426,149,ink,blue,green,ivory,sky),ink+'aa',2);
   draw('M239 64 Q412 157 639 106 Q451 177 239 64',ivory+'87');
   draw('M320 96 L324 115 M385 106 L386 129 M465 114 L473 139 M559 109 L572 134 M609 103 L627 117',null,depth+'a0',2);
   // A folded throat and two rows of scales sit behind the cheek.
   c.save();c.translate(738,-26);c.rotate(-.055+.052*sin(.5*phase+.6)+.023*sin(phase));c.translate(-738,26);
   const throat=path('M645 -64 Q735 -78 789 -80 Q826 -86 862 -89 L922 21 Q855 28 811 54 Q743 89 671 82Z');
   draw(throat,tone(783,-84,811,64,blue,green,depth,ivory,green),ink,1.8);
   draw('M738 33 Q761 49 808 30 L875 8 Q810 58 732 69 M782 -23 L809 -60 L833 -64 L847 -50 L824 -18 L803 -11Z',ochre+'95');
   draw('M799 -68 Q783 -20 793 11 Q778 -20 799 -68 M805 -53 Q796 -19 810 7 Q789 -9 805 -53 M818 -37 L824 -8 Q811 0 818 -37 M801 18 Q811 24 836 16 Q828 28 801 18',blue+'ab');
   draw('M751 63 Q789 54 811 36 L849 25 Q817 44 751 63 M781 30 L807 19 L788 42Z',cream+'9f');
   // Low skull, domed forehead, single pair of prefrontal scales, blunt beak.
   const skull=path('M803 -48 Q819 -98 890 -107 Q940 -114 975 -85 Q998 -70 997 -49 L1000 -29 L992 -23 Q990 -8 970 2 Q928 24 877 23 Q838 24 809 1 Q799 -24 803 -48Z');
   draw(skull,tone(900,-109,916,21,sky,ochre,ivory,gold,ivory,green));
   c.save();c.clip(skull);
   draw('M815 -26 Q827 -9 871 -10 Q922 0 988 -32 Q980 3 908 22 Q849 38 818 -11Z',tone(888,-12,895,29,cream,ivory,green));
   // Pale seams between the plates stay broad at the back of the jaw.
   draw('M814 -54 L833 -74 L852 -64 L850 -38 L832 -26 L814 -32Z M833 -80 Q854 -107 885 -107 L903 -94 L891 -74 L855 -69Z M856 -63 L886 -68 L903 -54 L897 -33 L864 -31 L855 -40Z M838 -24 L851 -33 L865 -23 L867 -13 L843 -13Z M875 -27 L899 -27 L916 -14 L888 -8 L876 -15Z M889 -108 Q909 -116 940 -103 L950 -84 L928 -75 L907 -90Z M946 -104 L975 -89 L991 -70 L985 -59 L964 -57 L953 -83Z M894 -72 L905 -86 L929 -74 L924 -66 L914 -57Z',
    tone(894,-112,899,-12,depth,blue,wood,blue),green+'72',1.4);
   draw('M824 -58 L847 -66 L841 -57 L823 -41 M845 -88 Q866 -100 886 -101 L862 -94 L851 -82 M862 -58 Q872 -62 889 -62 L871 -55 L858 -43 M881 -26 L897 -23 L905 -18 L889 -19 M930 -101 L943 -85 Q926 -97 912 -100 M968 -79 L981 -69 L970 -72',ochre+'b5');
   draw('M806 -64 Q868 -131 962 -88 Q897 -107 872 -79 Q848 -83 818 -64',soft(874,-114,119,sky+'9f',sky+'00'));
   draw('M913 -16 Q935 -28 960 -24 L992 -36 Q995 -27 989 -25 Q940 -14 913 -16 M993 -46 L985 -38 L986 -52Z',blue+'c4');
   draw('M869 3 Q935 10 985 -18 Q942 9 907 12 L878 10Z',green+'9d');
   draw('M894 -4 Q917 1 943 -7 L923 0 L899 1Z M964 -20 L979 -23 L966 -17Z',cream);
   draw('M961 -54 Q982 -60 994 -41 L997 -32 L979 -32 Q972 -34 967 -28 L946 -21Z',tone(973,-56,982,-29,gold,ivory,ochre));
   draw('M963 -20 Q983 -30 997 -30 L999 -23 L995 -22 L991 -26 L984 -22Z',ink);
   draw('M973 -48 Q980 -56 985 -48 Q979 -49 974 -45Z',ink);
   draw('M975 -54 Q980 -58 986 -50 Q981 -55 975 -54',cream);
   // The socket sits under the orbital shield, with a dark lower eyelid.
   draw('M899 -40 Q908 -74 937 -73 Q955 -75 963 -55 Q948 -23 921 -24 L900 -33Z',blue+'b4');
   draw('M908 -48 Q925 -71 949 -60 Q959 -55 960 -47 Q940 -25 919 -35Z',ink);
   dot(935,-48,13.2,11.65,-.12,copper);
   dot(936,-49,10.8,10,-.15,ink);
   dot(931,-52,3.05,1.52,-.34,cream);
   draw('M913 -47 Q917 -38 932 -37 Q953 -36 957 -49 Q955 -33 931 -33 Q920 -35 913 -47 M904 -53 Q917 -77 948 -66 Q918 -70 904 -53',gold);
   draw('M919 -61 Q939 -73 954 -56 Q938 -67 919 -61 M918 -31 Q940 -26 953 -35 Q941 -23 918 -31',cream+'bc');
   draw('M941 -77 Q963 -82 973 -65 Q958 -73 941 -77 M892 -48 L896 -43 L887 -36Z',ivory+'ad');
   draw(skull,soft(802,-15,62,green,green+'00'));
   draw('M801 -13 Q826 3 848 3 Q817 6 801 -13 M824 13 Q847 17 856 14 Q836 19 824 13 M873 8 L889 12 L882 13Z M897 5 Q932 10 957 0 Q932 10 912 10Z',depth+'95');
   draw('M846 -28 L861 -42 L858 -31 L870 -22 L865 -16Z M882 -65 L896 -49 L891 -51Z M918 -77 L927 -72 L923 -66Z',gold+'a0');
   draw('M902 -42 Q906 -26 935 -26 Q918 -24 902 -42 M905 -65 Q923 -81 937 -74 Q911 -72 905 -65 M952 -38 Q957 -39 962 -53 Q963 -41 952 -38 M944 -74 Q964 -77 971 -59 L963 -67Z',depth+'ca');
   draw('M924 -55 Q937 -62 949 -54 Q936 -59 924 -55 M918 -44 Q930 -35 946 -40 Q930 -31 918 -44',gold+'9c');
   c.restore();
   draw('M816 -74 Q843 -104 890 -107 Q940 -114 975 -85 Q998 -70 997 -49 L1000 -29 L992 -23 Q990 -8 970 2 Q928 24 877 23',null,ink+'ce',1.9);
   draw('M815 20 Q853 11 883 14 Q845 21 815 20 M826 34 Q846 23 879 25 Q857 28 826 34 M795 46 Q808 34 837 30 Q797 51 795 46',ivory+'ba');
   c.restore();
   // Camera sees the far rim compressed against the crown of the shell.
   c.save();c.translate(447,-38);c.scale(1,1+bank*.88);c.translate(-447,38);
   const shell=path('M124 -42 C141 -99 251 -178 371 -202 C460 -220 545 -214 617 -186 C681 -167 752 -118 780 -81 Q798 -49 779 -7 Q769 35 704 75 C626 109 514 116 416 96 Q287 77 205 23 Q155 -8 124 -42Z');
   draw(shell,tone(417,-207,394,98,sky,green,blue,wood,depth,ink),ink+'c3',3.4);
   c.save();c.clip(shell);
   // Sun-worn horn around the margin.
   draw('M115 -59 Q260 44 417 56 C545 76 676 46 759 -91 L801 -8 L712 114 L453 133 L244 90 L134 -16Z',
    tone(500,-74,475,110,blue,wood,gold,green,blue));
   const lightPos=.5+.5*cos(phase*.5+.61);
   draw(shell,soft(332+169*lightPos,-192,321,gold+'b8',gold+'00'));
   for(let j=0;j<shields.length;j++){
    const [shape,cx,cy,r]=shields[j],cell=path(shape);
    const near=j>8,crown=j<5;
    const shade=near?(j%3===0?wood:depth):crown?green:depth;
    const sun=crown?ochre:near?green:ochre;
    draw(cell,tone(cx-.42*r,cy-r,cx+.46*r,cy+r,sun,shade,near?ink:blue),ink,4.3);
    c.save();c.clip(cell);
    // Radial amber horn beneath cooler glazes. Striations grow from a
    // different focus on each shield and never cross a plate boundary.
    const ox=cx-r*.43,oy=cy+r*.22;
    const umber=soft(ox,oy,r*1.21,copper+'c3',gold+'0b');
    draw(cell,umber);
    let veins=horn[j];
    if(!veins){
     const h=new Path2D(),g=new Path2D();
     for(let k=0;k<16;k++){
     const a=-1.63+k*.201+sin(j*3.86+k*1.29)*.131;
     const co=cos(a),si=sin(a),bend=.048*sin(j+k*.97);
     const start=.09+.27*(1+cos(k*1.82+j*5.31)),w=.013+.027*(1+sin(k*2.56+j*1.46));
     const p=k%3===0?g:h,len=.93+.45*sin(k+.43*j);
     p.moveTo(ox+co*r*start,oy+si*r*start);
     p.quadraticCurveTo(ox+r*(.54*co-si*(w+bend)),oy+r*(.54*si+co*(w+bend)),ox+r*len*co,oy+r*len*si);
     p.quadraticCurveTo(ox+r*(.58*co+si*(w*.66-bend)),oy+r*(.58*si-co*(w*.66-bend)),ox+co*r*start,oy+si*r*start)
    }
     veins=horn[j]=[h,g]
    }
    draw(veins[0],crown?ivory+'4b':gold+'68');draw(veins[1],blue+'97');
    c.save();c.translate(cx,cy);c.scale(.83,.8);c.translate(-cx,-cy);
    draw(cell,null,ink+'47',2.1);c.translate(-1,-1.4);draw(cell,null,ivory+'42',1.36);
    c.restore();c.restore();
    draw(cell,null,crown?ivory+'98':gold+'b8',2.38)
   }
   for(let i=0;i<marks.length-1;i++){
    const [a,b,d,e]=marks[i],[x1,y1,x2,y2]=marks[i+1];
    const p=new Path2D();p.moveTo(a,b);p.lineTo(x1,y1);p.lineTo(x2,y2);
    p.quadraticCurveTo((d+x2)*.5,(e+y2)*.5+3,d,e);p.closePath();
    draw(p,i%4===2?green+'c6':wood+'74',ink+'b4',2);
    const shine=new Path2D();shine.moveTo(d,e);
    shine.quadraticCurveTo(.6*a+.4*x1,.6*b+.4*y1,.81*x2+.19*d,.81*y2+.19*e);
    shine.lineTo(.35*x2+.65*d,.35*y2+.65*e);shine.closePath();
    draw(shine,ochre+'6e');
    const crease=new Path2D();crease.moveTo(a,b);crease.lineTo(d,e);draw(crease,null,ivory+'ac',1.6)
   }
   // Large, transparent washes bind the shield colours to the same light
   // field, while a narrow broken caustic follows the upper dome.
   draw(shell,tone(362,-201,401,107,sky+'80',water+'28',blue+'07',ink+'23',ink+'77'));
   const wave=388+131*sin(phase*.5+.42);
   draw(shell,soft(wave,-195,168,cream+'71',sky+'00'));
   c.save();c.translate(15*sin(phase),5*cos(.5*phase));
   draw('M141 -55 C268 -132 262 -76 376 -125 Q431 -155 469 -153 Q425 -159 381 -136 C286 -87 240 -144 141 -55 M389 -172 Q425 -178 536 -153 C616 -137 661 -166 708 -129 Q672 -160 597 -143 Q532 -138 389 -172 M481 -96 Q519 -106 569 -76 Q578 -66 614 -62 Q570 -70 563 -82 Q520 -108 481 -96',sky+'55');
   c.restore();
   draw('M125 -43 C244 53 333 70 439 82 C575 106 706 68 766 -3 Q723 80 589 105 Q310 144 125 -43Z',tone(399,24,399,103,ink+'12',blue+'7e',water+'61'));
   c.restore();
   draw('M153 -82 C292 -203 439 -233 570 -198 Q384 -226 236 -129Z M626 -179 Q689 -157 762 -104 L698 -141Z',sky+'a2');
   draw('M145 -22 Q288 88 460 100 Q264 92 145 -22 M512 107 Q652 96 719 60 Q672 99 512 107',ivory+'c4');
   draw('M164 -25 Q309 81 467 90 Q284 82 164 -25 M528 89 Q676 79 748 12 Q685 83 528 89',gold+'91');
   draw('M196 -82 Q247 -124 317 -135 Q258 -117 196 -82 M496 -182 Q536 -170 554 -175 L533 -165 Q494 -177 468 -168 L479 -178 M534 -114 Q612 -137 666 -99 Q620 -120 534 -114 M266 -33 Q303 -16 377 -9 Q322 -7 266 -33',sky+'42');
   draw('M229 -31 Q260 -22 283 -28 Q253 -21 229 -31 M344 -81 Q401 -125 475 -128 Q409 -125 344 -81 M469 9 Q502 -5 526 -2 Q502 -4 469 9 M562 -10 Q606 1 643 4 Q594 1 562 -10 M638 -94 Q684 -90 691 -80 Q677 -89 638 -94',gold+'76');
   c.restore();
   // Throw a narrow contact shadow at the socket without a blur filter.
   dot(667,63,79,36,-.42,soft(666,63,69,ink+'dd',ink+'00'));
   arm(true);
   // Tuck the moving shoulder under the lip as it rolls down. On the
   // return stroke the blade passes in front of the rim.
   c.save();c.globalAlpha*=min(1,max(0,(Y[5]-71)/86));
   dot(673,74,54,31,-.3,soft(675,74,49,blue+'88',blue+'00'));
   draw('M614 79 Q636 49 671 42 Q714 34 734 53 L715 51 Q690 46 662 59 Q632 62 614 79Z',tone(655,46,667,75,blue,depth,green+'00'));
   draw('M622 69 Q668 31 721 44 Q688 32 622 69 M635 67 Q670 48 696 54 Q665 58 635 67Z',ivory+'6a');
   c.restore();c.restore()
  }
 })();
 drawSeaTurtle.paint(ctx,x,y,width,seconds,direction,site,tilt)
}
