// The line pierces the surface at a different place from the fish's flank.
// Keep a small ridge on that contact. A cast or tug sheds a separate wave
// on the water itself, so moving the line cannot drag an old crest along.
function shedLineWave(x,y,wet){
 const f=play==='fight'?duel:null,owner=f||rope;
 const flow=port().flow*37;
 let k=lineWaterCut.state;
 if(!k||k.owner!==owner||k.site!==site||t<k.t||t-k.t>.15){
  k=lineWaterCut.state={owner,site,t,x,y,wet,v:0,feed:0,out:rope?.out||0,
   mode:'',beat:-1,pulls:0,jig:0,shots:[]}
 }
 const dt=t-k.t;
 if(dt>0){
  // Estimate speed relative to the current. Near a breach the projected
  // line can cross half the body at once. Never seed a wake from that jump.
  if(k.wet<.94||wet<.94||abs(x-k.x)>56)k.v=0;
  else k.v=apr(k.v,cl((x-k.x)/dt-flow,-425,425),18,dt);
  if(!f){
   k.feed=apr(k.feed,cl((rope.out-k.out)/dt*.29),16,dt);
   k.out=rope.out
  }
 }
 let tug=0;
 if(f){
  if(f.pulls!==k.pulls)tug=.73
 }else if(jig>k.jig)tug=.87;
 else if(play==='drop'&&k.mode!==play&&age<.14)tug=1;
 else if(play==='nibble'&&lastPulse>=0&&lastPulse!==k.beat)tug=.51;
 else if(play==='bite'&&k.mode!==play)tug=1;
 if(tug&&wet>.85){
  if(k.shots.length>=3)k.shots.shift();
  k.shots.push({x,y,time:t,power:tug,tilt:.048*sin(t*3.4)+.02*port().flow,
    life:.42+.35*tug,span:63+49*tug})
 }
 k.x=x;k.y=y;k.t=t;k.wet=wet;k.mode=play;k.beat=lastPulse;k.pulls=f?.pulls||0;k.jig=jig;
 return k
}
function lineWaterCut(x,y,wet){
 const f=play==='fight'?duel:null,flow=port().flow*37;
 const k=shedLineWave(x,y,wet);
 const [dark,salt,warm]=flankPaint[site];
 const alpha=C.globalAlpha;
 for(let j=k.shots.length-1;j>=0;j--){
  const a=k.shots[j],d=t-a.time,u=d/a.life;
  if(u>=1){k.shots.splice(j,1);continue}
  const q=sqrt(u),radius=5+a.span*q;
  const depth=3+radius*.156;
  const rise=alpha*a.power*cl(d/.058)*(1-u)*(1-.28*u);
  if(rise<.008)continue;
  const lean=1.15*sin(a.x*.033+5.4*t);
  C.save();
  C.transform(radius,a.tilt*radius,lean,depth,a.x+d*flow,a.y);
  // The trough follows the bright front. A second, slower capillary
  // ridge opens behind it. Both keep their origin as the line moves away.
  C.beginPath();C.moveTo(-.98,.04);
  C.bezierCurveTo(-.86,.94,-.05,1.31,.85,.42);
  C.bezierCurveTo(.32,1.31,-.92,1.31,-.98,.04);
  C.moveTo(.95,-.12);C.bezierCurveTo(.77,-1.1,-.28,-1.24,-.86,-.38);
  C.bezierCurveTo(-.39,-1.27,.87,-1.32,.95,-.12);
  C.globalAlpha=rise*.97;C.fillStyle=dark;C.fill();
  C.beginPath();C.moveTo(-.66,.19);
  C.bezierCurveTo(-.43,.72,.31,.91,.71,.061);
  C.bezierCurveTo(.56,.87,-.42,.98,-.66,.19);
  C.moveTo(.48,-.48);C.quadraticCurveTo(-.22,-.99,-.68,-.16);
  C.quadraticCurveTo(-.27,-1.16,.48,-.48);
  C.globalAlpha=rise*.86*cl(u*6);C.fillStyle=salt;C.fill();
  // Light slips over the rim in two places. Tapered ends leave open water
  // between them and break symmetry where the swell crosses the ring.
  C.beginPath();C.moveTo(-1,0);
  C.bezierCurveTo(-.84,.8,-.21,1.31,.72,.62);
  C.bezierCurveTo(.17,1.4,-.94,1.07,-1,0);
  C.moveTo(-.8,-.57);C.bezierCurveTo(-.27,-1.46,.88,-.86,1,-.03);
  C.bezierCurveTo(.76,-.73,-.04,-1.12,-.8,-.57);
  C.globalAlpha=rise*.95;C.fillStyle=salt;C.fill();
  C.beginPath();C.moveTo(-.96,.18);
  C.bezierCurveTo(-.76,.83,-.14,1.15,.42,.76);
  C.bezierCurveTo(-.06,1.34,-.86,.9,-.96,.18);
  C.moveTo(.95,-.22);C.quadraticCurveTo(.69,-.85,.12,-.88);
  C.quadraticCurveTo(.73,-.92,.95,-.22);
  C.globalAlpha=rise;C.fillStyle=warm;C.fill();
  // Only the forward shoulder and the outer face on the sun side
  // reflect the upper sky. Leave a dark gap between the two glints.
  C.beginPath();C.moveTo(-.18,1.005);
  C.quadraticCurveTo(.55,.912,.91,.274);
  C.quadraticCurveTo(.65,1.05,-.18,1.005);
  C.moveTo(-.79,-.49);C.quadraticCurveTo(-.43,-1.04,.12,-.955);
  C.quadraticCurveTo(-.42,-1.18,-.79,-.49);
  C.globalAlpha=cl(1.26*rise);C.fillStyle=warm;C.fill();
  C.restore()
 }
 if(wet<.04)return;
 const speed=gripEase(abs(k.v),10,252),pull=cl(.42*k.feed+.55*stress+liftAt(jig));
 const span=20+12*pull+29*speed;
 const crest=alpha*wet*(f?.42+.33*speed:.85+.15*pull);
 const flicker=sin(t*4.84+.017*x);
 C.save();
 C.transform(span,.034*sin(t*3.4)*span,-2*flicker,7.4+4*pull+8*speed,x,y);
 // Shear the outer edge in proportion to lateral drag. No mirroring
 // when the thread changes sides, even as the relative velocity hits zero.
 const offset=-.72*cl(k.v/252,-1,1),a=-1+offset,b=1+offset;
 const left=1.32*max(0,-offset),right=1.32*max(0,offset);
 C.beginPath();C.moveTo(a,left);
 C.bezierCurveTo(-.71+offset,.93,.4+offset,1.01,b,.08+right);
 C.bezierCurveTo(.56+offset,1.46,-.77+offset,1.26,a,left);
 C.globalAlpha=crest*.84;C.fillStyle=dark;C.fill();
 C.beginPath();C.moveTo(a,-.03+left);
 C.bezierCurveTo(-.5+offset,.72,.23+offset,.85,b,.05+right);
 C.bezierCurveTo(.43+offset,1.27,-.6+offset,1.02,a,-.03+left);
 C.moveTo(a+.17,-.26-left*.77);C.quadraticCurveTo(.08+offset,-1.29,b,-.09-right);
 C.quadraticCurveTo(.17+offset,-.94,a+.17,-.26-left*.77);
 C.globalAlpha=crest;C.fillStyle=salt;C.fill();
 C.beginPath();C.moveTo(a+.07,.06+left*.9);
 C.quadraticCurveTo(-.31+offset,.8,.44+offset,.42+right*.43);
 C.quadraticCurveTo(-.2+offset,1.18,a+.07,.06+left*.9);
 C.moveTo(.15+offset,-.63-right*.32);C.quadraticCurveTo(.54+offset,-.64,b,-.09-right);
 C.quadraticCurveTo(.53+offset,-.48,.15+offset,-.63-right*.32);
 C.globalAlpha=crest*(.83+.17*flicker);C.fillStyle=warm;C.fill();
 C.restore()
}
function ocean(){
 const G=S.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'});
 if(!G){S.hidden=true;return}
 const P=G.createProgram();
 function stage(type,code){
  if(lineTrip)code='#define YELLOWFIN_FOAM\n'+code;
  const shader=G.createShader(type); G.shaderSource(shader,code); G.compileShader(shader);
  if(!G.getShaderParameter(shader,G.COMPILE_STATUS))throw Error(G.getShaderInfoLog(shader));
  G.attachShader(P,shader);
 }
 stage(G.VERTEX_SHADER,`precision highp float;
 attribute vec2 a;
 uniform vec4 cam,sail,times;
 uniform vec4 stem,arc,drive,drain;
 uniform vec3 sun;
 varying vec2 v,p;
 varying vec4 wave,ribbon;
 #ifdef YELLOWFIN_FOAM
 varying float surfaceFilm;
 // Advect back through the analytic waves before projecting onto the
 // moving hull. Four lagged samples at the vertices, no history buffer.
 float collapsed(vec4 h,vec4 ds,vec4 lag,vec4 kx,vec4 kz,vec4 Q){
   vec4 c=(h*cos(lag)+ds*sin(lag))*Q;
   float xz=dot(c,kx*kz);
   float J=(1.-dot(c,kx*kx))*(1.-dot(c,kz*kz))-xz*xz;
   return max(0.,.80-J);
 }
 #endif
 // Equal intervals measured along the actual course, not in frames.
 // Use a C1 cubic through the four recent samples, with linear endpoint tangents.
 float sampleWake(vec4 knots,float along){
   vec2 shift=.5*(knots.zw-knots.xy);
   float s=clamp(along,0.,3.);
   vec4 h=s<1.?vec4(knots.xy,knots.y-knots.x,shift.x):
          s<2.?vec4(knots.yz,shift):vec4(knots.zw,shift.y,knots.w-knots.z);
   float u=s-min(2.,floor(s)),f=u*u*(3.-2.*u);
   return mix(h.x,h.y,f)+u*(1.-u)*((1.-u)*h.z-u*h.w);
 }
 void main(){
   float h=sun.y;
   float along=a.y;
   float side=(a.x-.5)*1.778;
   float y=0.,screenX=a.x;
   p=vec2(0.);
   wave=vec4(0.);
   #ifdef YELLOWFIN_FOAM
   surfaceFilm=0.;
   #endif
   ribbon=vec4(1.,0.,0.,0.);
   if(along>=0.){
     float rise=.012+along*(.338+.462*along);
     float invZ=(rise+.061)/1.52;
     float z=1./invZ;
     vec2 ray=vec2(side,1.);
     ray+=vec2(1.,-side)*sail.z*.055;
     p=ray*z+sail.xy;
     const vec4 kx=vec4(.37531066,-1.00878635,3.97973763,4.21442357);
     const vec4 kz=vec4(1.21327734,1.64537233,1.27831468,-6.00951196);
     const vec4 rate=vec4(2.29429744,2.82830678,4.16232513,5.51563972);
     vec4 phase=p.x*kx+p.y*kz-rate*times.x;
     // Each band dies away before its wavelength falls below the projected grid spacing.
     vec4 lod=smoothstep(vec4(.017,.028,.053,.083),vec4(.066,.086,.129,.180),vec4(rise));
     vec4 amp=vec4(.117,.08,.035,.018)*lod;
     vec4 height=amp*sin(phase);
     vec4 ds=amp*cos(phase);
     float swell=dot(height,vec4(1.));
     // Choppy crests: horizontal displacement compresses the upwave face.
     const vec4 K=vec4(1.27,1.93,4.18,7.34);
     vec4 Q=.69/K;
     vec2 D=vec2(dot(kx,ds*Q),dot(kz,ds*Q));
     vec4 c=height*Q;
     float jxx=1.-dot(c,kx*kx),jzz=1.-dot(c,kz*kz),jxz=-dot(c,kx*kz);
     float J=jxx*jzz-jxz*jxz;
     #ifdef YELLOWFIN_FOAM
     if(rise>.094){
       // The anchored trip is in the .62 m/s easterly current. Each
       // .18 s step retains sqrt(1/2) for a .36 s half-life.
       vec4 lag=(rate-.62*kx)*.18;
       float past=.7071*collapsed(height,ds,lag,kx,kz,Q)
                 +.5*collapsed(height,ds,2.*lag,kx,kz,Q)
                 +.35355*collapsed(height,ds,3.*lag,kx,kz,Q)
                 +.25*collapsed(height,ds,4.*lag,kx,kz,Q);
       surfaceFilm=min(.85,3.06*(past+.5*max(0.,.80-J)));
     }
     #endif
     vec2 grad=vec2(dot(ds,kx),dot(ds,kz));
     vec2 normal=mat2(jzz,-jxz,-jxz,jxx)*grad/max(.48,J);
     wave=vec4(normal,swell,1.-J);
     float depth=1.+D.y*invZ;
     screenX+=(D.x-side*D.y)*invZ/(1.778*depth)*(1.-smoothstep(.34,.50,abs(a.x-.5)));
     // At grazing angles a tall crest can fold several projected rows
     // into one pixel. Ease the silhouette from 4.7 to 9.9 metres;
     // keep the full wave height, slope and compression for radiance.
     float reliefScale=mix(.338,.78,smoothstep(.093,.264,rise));
     y=h+(rise+.061-reliefScale*swell*invZ)/depth-.061;
     y=h+(y-h-cam.y-(a.x-.5)*cam.z)/cam.w;
     if(drain.x>.001 && y>stem.y-.056){
       // Project the bow's changing waterline into the same coordinates
       // as the oak rails. Use water height for a secondary, shorter chop.
       float x=(screenX-.5)*1.778-stem.x;
       float u=(y-stem.y-stem.z*x)*(1.-stem.w);
       float range=1.52/(.297+max(u,0.));
       float aft=5.11-range;
       float s=aft/1.02;
       float breadth=(.01235+max(u,0.)*(1.76-.996*u))*range;
       float lateral=(x+(stem.z+drain.z*.044)*u)*range;
       float back=sampleWake(arc,s);
       float across=lateral+back;
       float port=sign(across);
       float impulse=max(0.,sampleWake(drive,s));
       float release=smoothstep(-.010,.060,u+.009*swell);
       // Load each side of the stem from the same probes as hull trim.
       // A hard lean rolls a longer shoulder up the outside of the bow.
       float bias=port*(.17*drain.z+drain.w);
       float pressure=impulse*release*drain.x*(1.+bias);
       float shoulder=smoothstep(.16,1.9,aft);
       float distance=abs(across)-breadth-(.104+.101*aft+.099*shoulder*(1.+bias)+drain.y*.64+.018*swell);
       // A compressed outward face, with a shallow depression behind it.
       // Exclude this local forcing from CPU buoyancy to avoid self-excitation.
       float riseLip=1.-smoothstep(.02,.31+.07*shoulder,abs(distance));
       float drawdown=1.-smoothstep(.015,.34,abs(distance+.18));
       float lift=pressure*(riseLip-.56*drawdown);
       // Keep the projected shoulder within its row at the waterline.
       // Lighting still sees the full height and compression below.
       y-=.008*lift/range;
       wave.z+=.046*lift;
       wave.w+=.135*pressure*riseLip;
       ribbon=vec4(distance,pressure,aft,port);
     }
   }
   v=vec2(screenX,y);
   gl_Position=vec4(2.*v.x-1.,1.-2.*v.y,0.,1.);
 }`);
 const slopes=G.getExtension?.('OES_standard_derivatives');
 stage(G.FRAGMENT_SHADER,(slopes?'#extension GL_OES_standard_derivatives : enable\n#define TIDE_AREA_FILTER\n':'')+`precision highp float;
 varying vec2 v,p;
 varying vec4 wave,ribbon;
 #ifdef YELLOWFIN_FOAM
 varying float surfaceFilm;
 #endif
 uniform sampler2D ink,shortWaves,skyPalette;
 uniform vec4 cam,sail,times;
 uniform vec3 sun,disturbance,wake;
 uniform vec4 scoop,leaving,landing;
 // A packet belongs to the patch of sea at release. Its crest and
 // trailing trough expand together, even after the fish swims away.
 vec3 packet(vec4 drop,vec2 slope,float trim,float tilt){
   vec2 delta=(v-drop.xy)*vec2(1.,3.72);
   float radius=drop.z;
   // Negative amplitude selects a fishing-line wake. Match the projected
   // ellipse and roll of the painted rim exactly in the 1440 x 810 stage.
   if(drop.w<0.){
     delta.y=(delta.y/3.72-1.777778*tilt*delta.x)*radius/
             (.003703704+.2773333*radius);
   }
   float d2=dot(delta,delta);
   if(d2>(radius+.025)*(radius+.025))return vec3(0.);
   float d=sqrt(.000001+d2);
   vec2 ray=delta/d;
   float crest=d-radius+radius*(.098*dot(ray,slope)+.036*trim);
   if(drop.w<0.){
     float spread=.0036+.035*radius;
     float ridge=1.-smoothstep(.0003,spread,abs(crest));
     float bowl=1.-smoothstep(.0003,spread*1.3,abs(crest+spread*1.31));
     float inner=1.-smoothstep(.0003,spread,abs(crest+radius*.27));
     return vec3(ray*(.49*ridge-.34*bowl+.22*inner),
       (.55*ridge+.24*inner)*clamp(.62+.34*ray.y+.42*trim,0.,1.))*(-drop.w);
   }
   float width=.0024+.026*radius;
   float tip=1.-smoothstep(.0004,width,abs(crest));
   float trough=1.-smoothstep(.0008,width*1.7,abs(crest+1.77*width));
   float curl=1.-smoothstep(.0006,width*.94,abs(crest+.26*radius));
   float broken=smoothstep(-.45,.44,trim+.57*ray.y+1.87*slope.x);
   return vec3(ray*(.34*tip-.23*trough+.13*curl),
     (.24+.65*broken)*tip+.29*curl*broken)*drop.w;
 }
 uniform vec3 trough,facet,skyLight,solar;
 void main(){
   float t=times.x,moon=times.w,steer=sail.z,speed=sail.w;
   float side=v.x-.5,h=sun.y,dx=side*cam.w+cam.x;
   float r=(v.y-h)*cam.w+cam.y+side*cam.z;
   vec2 uv=vec2(.5+dx,h+r);
   float coast=(1.-smoothstep(.16,.46,uv.x))*(1.-smoothstep(.03,.13,r));
   uv.x+=coast*(1.-times.z)*(.0046*clamp(sail.x/11.,-1.,1.)+.006*clamp(sail.y/36.,0.,1.));
   vec2 q=(v-.5)*vec2(.83,1.24);
   #ifdef YELLOWFIN_FOAM
   float lagoon=times.z;
   #else
   const float lagoon=0.;
   #endif
   float vignette=1.-(.48-.25*lagoon)*dot(q,q);
   if(r<=-.006){
     gl_FragColor=vec4(texture2D(ink,uv).rgb*vignette,1.);
     return;
   }
   float bank=(1.-moon-times.y-times.z)*.028*coast+.018*times.y*abs(dx);
   float seaY=r-bank;
   // Ground contacts in the original painting, before the view transform.
   // Close rocks, the far point and the junk each meet a different plane.
   float day=1.-moon-times.y-times.z;
   float x=uv.x;
   float head=1.-smoothstep(.188,.213,x);
   float cliff=1.-smoothstep(.235,.279,x);
   float sailBand=1.-smoothstep(.024,.046,abs(x-.862));
   float contact=day*(.028*head+.007*cliff+.0038*sailBand)+.0026*times.y;
   float canoe=1.-smoothstep(.013,.021,abs(x-.709));
   float spit=smoothstep(.826,.947,x);
   contact+=lagoon*(.0085*canoe+.011*spit);
   float fall=r-contact;
   vec3 painted=vec3(0.);
   vec4 crossSea=vec4(0.);
   if(r<.255){
     // Long, finite brush strokes from a moving wave field. Resolve the
     // waterline at native resolution and leave the painted hull untouched.
     float windward=.89+.18*times.z-.27*times.y-.29*moon;
     vec2 ribbonUV=vec2((2.35-3.92*r)*x+.28*r-.029*t,7.77*r-9.7*r*r-.047*t);
     ribbonUV+=vec2(.092*wave.x,windward*(.194*wave.z+.047*wave.x));
     crossSea=texture2D(shortWaves,ribbonUV)*2.-1.;
     float seam=(1.-smoothstep(.001,.018,abs(fall)))*smoothstep(-.006,-.0005,fall);
     uv.y+=seam*(crossSea.x*.0021+crossSea.z*.0014);
   }
   // The source horizon stays crisp. No painted waves or reflected shore texels in the foreground.
   if(seaY<.162){
     // Let the disk's distant reflection break with the same slow facets
     // as the near water. Never displace a sail or the painted horizon.
     float alongSun=(uv.x-sun.x)*12.;
     float tear=smoothstep(.026,.098,seaY)/(1.+alongSun*alongSun);
     float bendSun=dot(wave.xyz,vec3(.132,.046,.041));
     float skim=smoothstep(.001,.041,fall);
     vec2 slant=vec2(crossSea.y*.0045+wave.x*.009,crossSea.z*.0043)*skim;
     painted=texture2D(ink,uv+vec2(tear*bendSun,0.)+slant).rgb;
   }
   vec3 color=painted;
   if(seaY>.012){
     float reach=smoothstep(.012+.027*lagoon,.162,seaY);
     float inside=smoothstep(.071,.341,r);
     // The projected length of one pixel in world space grows quickly at
     // grazing angles, and further still on a face tilted away from us.
     float eye=r+.061,viewX=dx*1.778;
     float projected=eye+.56*(wave.y+wave.x*viewX);
     float footprint=clamp(eye*projected,0.,.35);
     float midLod=smoothstep(.011,.041,footprint);
     float shortLod=smoothstep(.018,.069,footprint);
     float closeLod=smoothstep(.047,.153,footprint);
     vec2 n=wave.xy;
     // Current advects two packets of gravity ripples over the parent swell.
     // Offset phases per wind regime while leaving buoyancy unchanged.
     float wind=.16*times.y-.17*times.z+.105*moon;
     vec2 drift=p+vec2(n.y,n.x)*.089;
     drift.x+=wind*drift.y;
     vec4 ripple=sin(drift.x*vec4(2.67,-4.92,7.37,-9.51)
                    +drift.y*vec4(7.83,11.19,18.61,28.23)
                    +vec4(1.73,2.42,3.31,2.21)*wave.w
                    -t*vec4(5.69,7.07,8.94,10.71));
     float breeze=1.-.16*times.y+.11*times.z-.09*moon-.27*speed;
     vec2 fine=ripple.zw*shortLod*breeze;
     vec2 mid=ripple.xy*midLod*breeze;
     n.x+=dot(mid,vec2(.023,-.022))+dot(fine,vec2(.013,-.014));
     n.y+=dot(mid,vec2(.052,.047))+dot(fine,vec2(.035,.028));
     // Independent dispersive swash. Local compression packs the short
     // waves on the windward face, opening a smoother lee at their backs.
     vec2 bend=p+wave.yx*.103+vec2(.133*wave.z,-.048*wave.w);
     vec2 d0=vec2(.453*bend.x+.091*bend.y,.601*bend.y+wind*bend.x)-t*vec2(.042,.214);
     vec2 d1=vec2(1.08*bend.x-.276*bend.y,1.368*bend.y-.207*bend.x)+t*vec2(.072,-.316)+wave.xy*.066;
     vec4 chop=vec4(0.),tiny=vec4(0.);
     if(shortLod>0.)chop=(texture2D(shortWaves,d0)*2.-1.)*shortLod;
     if(closeLod>0.)tiny=(texture2D(shortWaves,d1)*2.-1.)*closeLod;
     float fetch=breeze*clamp(1.08+.65*wave.w+.17*mid.x,.72,1.28);
     vec2 rill=(chop.xy*1.055+tiny.xy*(.60-.20*speed))*fetch;
     n+=rill*vec2(.092,.164);
     float relief=chop.z+.59*tiny.z;
     float foam=0.;
     float keelShade=0.,bowGlass=0.,wakeRim=0.;
     vec2 ring=(v-disturbance.xy)*vec2(1.,2.9);
     float rr=dot(ring,ring);
     if(disturbance.z>.001 && rr<.049){
       float d=sqrt(rr+.000001);
       float fall=max(0.,1.-d*4.54);
       float pulse=sin(202.*d-t*12.+.3*ripple.x);
       float hit=min(disturbance.z,1.4)*fall*fall;
       n+=ring*(.231*hit*pulse/d);
       float tail=-ring.x*wake.x;
       float fan=(1.-smoothstep(.002,.02,abs(abs(ring.y)-max(0.,tail)*.49)))*
                  smoothstep(0.,.035,tail)*fall*wake.y*(1.-wake.z);
       n.y+=sign(ring.y)*fan*.31;
       foam=fan*.45+hit*.16*smoothstep(.58,.998,pulse);
     }
     if(abs(leaving.w)+abs(landing.w)>.001){
       vec3 pulse=vec3(0.);
       if(abs(leaving.w)>.001)pulse=packet(leaving,n,relief,wake.x);
       if(abs(landing.w)>.001)pulse+=packet(landing,n,relief,wake.y);
       n+=pulse.xy;
       foam+=pulse.z;
     }
     if(scoop.z>.001){
       // The partly submerged hoop displaces a thin sheet, not a point splash.
       vec2 rim=(v-scoop.xy)*vec2(5.78313,14.72727);
       float radius=length(rim);
       if(radius>.82 && radius<1.52){
         float d=radius-1.+.039*n.y+.02*chop.w;
         float press=scoop.z*smoothstep(-.15,.03,d)*(1.-smoothstep(.03,.48,d));
         float lift=sin(34.*d-scoop.w*10.+.47*mid.x);
         n+=rim*(lift*.125*press/radius);
         foam+=press*(.07+.34*smoothstep(.36,.97,lift));
       }
     }
     if(ribbon.y>.001 && abs(ribbon.x)<.81){
       float dist=ribbon.x,port=ribbon.w;
       // The forward-facing sheet rolls away from the moving keel.
       // Sheds move aft in the boat frame, opening up between crests.
       float age=smoothstep(.25,2.55,ribbon.z);
       // The outer front fans away as the helm turns. Let older foam
       // trail the stem in the boat frame, carrying some forward speed.
       float outside=max(0.,-port*steer);
       float q=(.73*sail.y-ribbon.z)*4.14+port*1.35-1.28*t+.39*wave.x+1.52*dist;
       float curl=sin(q+dist*5.6+n.x*3.);
       float eddy=sin(q*1.85+curl*1.52-dist*3.);
       float fold=dist+(.046+.064*age)*curl+.038*eddy+.14*n.y+.026*relief;
       float sheet=dist-.218-(.156+.116*outside)*age+.067*eddy+.087*curl+.048*n.x;
       float breaker=1.-smoothstep(.015,.105+.081*age,abs(sheet));
       float forward=1.-smoothstep(.006,.035+.023*age,abs(sheet+.071*chop.z));
       float pressure=ribbon.y*(1.-.21*age)*clamp(4.-5.*abs(dist),0.,1.);
       float body=1.-smoothstep(.01,.074+.034*eddy,abs(fold));
       float fringe=1.-smoothstep(.008,.037,abs(fold-.128-.071*eddy));
       float wash=clamp(1.2-5.*abs(fold+.068+.113*curl),0.,1.);

       float head=clamp(1.16-34.*abs(fold-.067+.032*tiny.z),0.,1.);
       float returnLip=clamp(1.1-25.*abs(fold+.139+.067*curl-.051*chop.w),0.,1.);
       float strand=.6+.35*eddy+.38*mid.x;
       float lace=.52+.48*curl;
       strand=clamp(strand+.4*relief+.36*chop.w,0.,1.);
       pressure*=clamp(.95+.26*chop.z+.107*tiny.x+.153*eddy,.54,1.19);
       float fragment=clamp(.49+.55*eddy-.19*curl+.68*chop.w,0.,1.);
       // The hull masks a strip of sky on the inner shoulder. Disturb it
       // with the roll of the near sheet, leaving the crest in the sun.
       keelShade=pressure*(1.-smoothstep(-.16,.058,fold))*(.37+.43*wash);
       foam+=pressure*(body*(.14+.59*strand)+.76*fringe*lace+
                       wash*(.07+.06*eddy+.16*strand)+
                       (.20*breaker+.68*forward)*(.25+.75*fragment)+
                       head*(.49+.26*eddy)+returnLip*(.43-.32*curl));
       // On the outside of the ridge a thin sheet transmits blue light.
       // Its curling rim reflects the sky above the shaded pocket.
       float slip=sheet+.09+.039*strand+.044*chop.x;
       float swellLip=1.-smoothstep(.024,.175+.061*age,abs(slip));
       float torn=1.-smoothstep(.015,.059+.028*age,abs(sheet-.067+.048*chop.z));
       bowGlass=pressure*swellLip*(.35+.65*fragment);
       wakeRim=pressure*torn*(.37+.63*strand);
       foam+=pressure*(.065*body+.112*wash*strand+.21*torn*(.4+.60*fragment));
       keelShade+=.47*pressure*max(0.,1.-8.1*abs(slip+.164));
       n+=pressure*vec2(port*.22*(wash-body+.57*breaker),.18*(fringe-body)+.13*eddy*wash);
     }
     float inv=inversesqrt((1.+dot(n,n))*(1.+viewX*viewX+eye*eye));
     float grazes=clamp((eye+viewX*n.x+n.y)*inv,0.,1.);
     float g=1.-grazes,g2=g*g;
     float fr=.02+.98*g2*g2*g;
     // Light enters a translucent face, deepens under its folded lip,
     // and escapes along the thinner crest. Keep the lee cooler.
     float face=n.y+.29*wave.z+.044*mid.y+.022*relief;
     float slope=.349+.47*wave.z+.24*wave.w+.74*face+.045*relief;
     float peak=smoothstep(.036,.257,wave.w+.175*wave.z+.037*mid.y+.042*relief);
     float plane=smoothstep(-.029,.119,face);
     vec3 water=mix(trough,facet,clamp(slope+.214*plane,.018,.99));
     water*=mix(vec3(.594,.631,.758),vec3(1.),smoothstep(-.172,.123,wave.z+.226*n.y+.208*wave.w));
     if(lagoon>.5){
       // Skylight returned by sand shoals alternates with deeper blue water.
       // Refract the broad patches by the surface slope in world space.
       vec2 bed=p+.36*n;
       float bar=sin(.79*bed.x+2.05*bed.y+.68*sin(1.2*bed.x-.47*bed.y));
       float shelf=smoothstep(.029,.242,seaY)*(.41+.59*smoothstep(-.84,.73,bar));
       float clear=smoothstep(-.34,.48,face+.33*wave.z);
       vec3 shallows=mix(vec3(.014,.677,.835),vec3(.273,.95,.827),shelf);
       water=mix(water,shallows*(.88+.12*clear),.64+.13*shelf);
       // Long connected ribbons of focused light with a dark rim on the lee.
       // Both slope and crest compression participate, not screen-space noise.
       float crease=chop.z+.31*tiny.z+.53*n.y-.26*mid.y;
       float ribbonLight=smoothstep(.12,.43,crease)*(1.-smoothstep(.22,.48,crease));
       water+=vec3(.103,.084,.059)*shelf*ribbonLight*clear;
     }
     water+=times.y*vec3(.038,.160,.139)*(1.-inside);
     float lateral=abs(uv.x-sun.x);
     // Backlit thin crests transmit the green/blue part of the
     // illumination. The face below each lip falls into cooler shade.
     float axial=1./(1.+30.*lateral*lateral);
     float lens=peak*(.46+.54*plane)*(.55+.45*axial)+1.09*bowGlass;
     vec3 glass=mix(vec3(.109,.317,.275),vec3(.137,.204,.251),times.z);
     water+=lens*(glass*(1.-.41*moon-.32*times.y)+solar*(axial*.125));
     // Use the long and intermediate slopes for broad sky reflections,
     // keeping the sharper capillary normals for the sun and foam.
     // Reflect (viewX,-eye,1) on (-avg.x,1,-avg.y) and project onto
     // the painted sky. Ease into zenith light beyond the sky card.
     vec2 avg=mix(wave.xy,n,.205+.142*closeLod);
     float twice=2.*(eye+viewX*avg.x+avg.y)/(1.+dot(avg,avg));
     float mirrorY=twice-eye;
     float invZ=1./max(.45,1.-twice*avg.y);
     float horizonX=.5+.5625*(viewX-twice*avg.x)*invZ;
     float skyAngle=max(0.,mirrorY)*invZ;
     vec2 skyUV=vec2(horizonX,(h-skyAngle)/(h-.023));
     vec3 bounce=texture2D(skyPalette,skyUV).rgb;
     float highSky=smoothstep(h-.16,h+.34,skyAngle);
     vec3 sky=mix(bounce,skyLight,.22+.56*highSky)+solar*(.041*axial);
     float facing=smoothstep(.13,.34,r)*smoothstep(.045,.215,n.y+.109*relief);
     water=mix(water,sky,.031+fr*(.502-.228*inside)*(1.-.48*times.z));
     water+=sky*facing*(.084+.042*(1.-times.z));
     // Short broken arcs of transmitted skylight follow crest phase.
     float fold=smoothstep(.015,.142,n.y+.086*chop.w+.09*tiny.z);
     float lace=smoothstep(-.041,.54,relief+.43*mid.x);
     float crest=peak*fold*(.045+.118*lace);
     float skim=inside*smoothstep(.24,.69,relief+.27*tiny.w)*(.112+.105*peak);
     // One pixel may span both sides of a wind ripple. Integrate the
     // angular width of the highlight before it becomes a dotted line.
     #ifdef TIDE_AREA_FILTER
       float band=min(.148,.41*fwidth(n.y)+.17*fwidth(n.x));
     #else
       // Where screen derivatives are unavailable, the two short-wave
       // packets already encode signed compression. Their squared terms
       // estimate unresolved slope variation at both rims and hollows.
       // Ease the first packet's weight as the finer one comes into view.
       // Allow angular spread through the transition between short waves
       // and capillaries, even when the first packet crosses zero.
       float band=.008+.011*(1.-closeLod)+.007*speed
                 +(.18-.144*closeLod)*chop.z*chop.z+.084*tiny.z*tiny.z
                 +shortLod*max(0.,.039-.148*closeLod)*(1.-abs(chop.z));
     #endif
     // A foreshortened face can skip a complete ripple in one pixel.
     // Give its radiance to the broad sky lobe instead of a hot dot.
     float resolved=1./(1.+6.2*band);
     float catchLight=abs(n.y+.041*chop.w-.096);
     float silver=(1.-smoothstep(.011,.046+band+.026*(1.-closeLod),catchLight))/(1.+8.*band);
     float edge=peak*silver*(.061+.52*lace)*shortLod*resolved;
     // A folded crest intercepts the warm strip at the horizon. Its
     // mirrored edge, followed by the dark lee, cuts diagonally back
     // across the swell as the wind turns. No extra normal map.
     // The far lip masks the sky on rays below the visible horizon.
     // The angular width covers one pixel of slope and a wind lobe.
     float width=.161+1.93*band+.052*(1.-shortLod);
     float skyline=mirrorY+.021*relief;
     float window=inside*shortLod*resolved*(.52+.48*lace);
     float lip=(1.-smoothstep(.023,width,abs(skyline-.139)))*window;
     float shade=(1.-smoothstep(.045,.02+width,abs(skyline+.104)))*window;
     vec3 horizon=mix(sky,solar,.34*axial*(1.-times.y))*(1.25+.23*moon);
     // A crest spills where a compressed wave rolls forward. Give the
     // high pressure rim a narrow glint and let it drain down the face.
     float rib=wave.w+.241*wave.z+.042*relief+.064*mid.y+.025*mid.x;
     float chip=smoothstep(.116,.257,rib)*shortLod*resolved;
     float breakLine=mix(n.y,wave.y,.19)-.078+.040*chop.x+.05*mid.x;
     float silk=(1.-smoothstep(.013,.091+2.*band,abs(breakLine)))*chip;
     float veil=(1.-smoothstep(.008,.175+band,abs(breakLine-.123)))*chip;
     vec3 chalk=mix(vec3(.806,.951,.925),vec3(.454,.685,.855),moon);
     // Short waves meet at different angles on a swell. Sky light
     // traces a narrow fold next to a darker pocket as their tips meet.
     float ridge=chop.y+.27*(mid.x+tiny.x)+.54*chop.z+.18*wave.x;
     float arc=closeLod*resolved*clamp(.05+1.93*(chop.z+.39*mid.y+.28*chop.x),0.,1.);
     float gleam=arc*(1.-smoothstep(.075,.368+2.*band,abs(ridge+.052)));
     float pocket=arc*max(0.,1.-2.29*abs(ridge+.493));
     water*=max(.28,1.-(.398-.234*lagoon)*shade-.39*keelShade-(.314-.107*lagoon)*pocket);
     water=mix(water,horizon,min(.975,(lip+.544*gleam)*(.54+.258*peak)+.83*wakeRim));
     float froth=.883*silk+.268*veil;
     float lather=.26*crest+skim*fold+edge+froth*(.77+.48*lace);
     #ifdef YELLOWFIN_FOAM
     float film=surfaceFilm*smoothstep(.14,.29,seaY);
     float seamFoam=film-.128*smoothstep(.15,.31,wave.w);
     float fray=smoothstep(.095,.369,seamFoam+.346*relief+.114*mid.x+.167*chop.w);
     foam+=film*(.14+1.11*fray)*(.62+.38*fold)*(.62+.38*smoothstep(-.25,.28,.54*mid.y+.48*chop.x+.43*chop.z));
     #endif
     water=mix(water,chalk,clamp(foam+lather/(1.+.345*lather),0.,.948));
     // Distinct footprints for the broad reflected sky and the finite
     // sun/moon. Grazing facets trade peak intensity for angular width.
     float under=1.-.58*shortLod-.42*closeLod;
     float ray=uv.x-sun.x+n.x*(.102+.42*r)+.022*rill.x+.036*wave.z+.026*wave.y;
     float dist=ray/((.016+.139*r+.005*moon+.004*under)*(1.-.49*lagoon));
     float incidence=(n.y+.36*(eye-sun.z)+.109*viewX*n.x+.068*crossSea.y*(1.-shortLod))/(.055+.034*under+.014*speed+band);
     float d2=dist*dist;
     float pathLight=1./(1.+d2);
     float halo=1./(1.+.217*incidence*incidence);
     float disk=1./(1.+d2+incidence*incidence);
     // At close range only outward-facing capillaries see the complete
     // disk. Slopes behind their crests still carry the dimmer sky.
     float exposed=smoothstep(-.24,.44,relief+.34*mid.x+.22*tiny.w);
     float lit=mix(1.,.169+1.26*exposed,inside)/(1.+9.3*band);
     float light=pathLight*(.067+.343*halo+.183*silver*lace)+disk*disk*(1.39-.51*under)*lit;
     light+=pathLight*(.42*lip+.246*silk+.24*gleam+.202*fold*exposed);
     light+=.109*(1.-resolved)*pathLight*(.35+.65*inside);
     light+=(times.z-.86*lagoon)*(.128*halo+.183*crest+.162*edge)*(.92+.28*mid.y);
     if(lagoon>.5){
       // A high sun has a short, broken footprint, brightest on resolved slopes.
       light*=.38+.57*exposed;
       water=mix(water,vec3(.009,.65,.745),.105*inside);
     }
     water+=solar*light*(1.-water*.65);
     color=mix(painted,water,reach);
   }
   float mist=times.y,setting=times.z;
   if(fall>0. && fall<.183){
     float right=smoothstep(.713,.90,x);
     float cap=1.-smoothstep(.306,.455,x);
     float bankWeight=day*cap+mist*(.58*cap+.24*right)+moon*cap;
     float nearSail=day*sailBand;
     float craft=nearSail+moon*(1.-smoothstep(.011,.029,abs(x-.909)))+
                 (setting-lagoon)*(1.-smoothstep(.011,.023,abs(x-.053)))+lagoon*canoe;
     bankWeight+=lagoon*(.76*(1.-smoothstep(.46,.662,x))+.63*spit);
     float nightLamp=moon*(1.-smoothstep(.005,.019,abs(x-.920)));
     float tower=(setting-lagoon)*smoothstep(.901,.963,x);
     float depth=smoothstep(.003,.138,fall);
     float far=1.-smoothstep(.062,.183,fall);
     float open=1.-smoothstep(.055,.119,fall);
     float part=.089+.911*smoothstep(-.15,.37,crossSea.y+.45*crossSea.x+.26*wave.y);
     float shear=wave.x+.26*wave.z;
     float sheet=fall*(1.09+.29*setting+.14*mist)+(.0012+.011*depth)*crossSea.x+
                 depth*(.024*wave.y-.014*wave.z);
     float slant=(.002+.024*depth)*crossSea.z+(.007+.069*depth)*shear;
     vec2 source=vec2(x+slant,h+contact-max(.0015,sheet));
     float shore=bankWeight*.73*far+tower*.62*open;
     // A distant silhouette breaks up away from its contact point.
     // Retain the sail and lamp colors on the nearest mirrored facets.
     float solid=craft*open*.80+shore*(1.-.61*smoothstep(.024,.076,fall));
     // Restrict the two-tap reconstruction to a visible silhouette.
     // Over open water reuse the sky radiance already loaded for this site.
     vec3 wet=skyLight*.79+solar*.21;
     if(solid>.001){
       vec2 footprint=vec2(.00046+.0017*depth,.00053+.0015*depth);
       wet=(texture2D(ink,source-footprint).rgb+texture2D(ink,source+footprint).rgb)*.5;
     }
     // Dark pigment and the vermilion sail travel through the same facets;
     // open sky contributes a lighter, shorter band of atmospheric light.
     float luma=dot(wet,vec3(.25,.59,.16));
     float pigment=1.-smoothstep(.43,.81,luma);
     float sailRed=smoothstep(.067,.27,wet.r-wet.g)*(1.-smoothstep(.42,.72,wet.g))*nearSail;
     float gleam=smoothstep(.025,.22,wet.r-wet.b)*nightLamp*far;
     float gloss=(1.-smoothstep(.016,.105,fall))*(.084+.03*day);
     float body=mix(.13,.96,pigment)*(1.-(setting-lagoon)*smoothstep(.48,.78,wet.r));
     body+=lagoon*canoe*smoothstep(.61,.94,wet.r)*.81;
     float broken=mix(.83,part,smoothstep(.001,.019,fall));
     float mask=smoothstep(0.,.005,fall)*clamp((solid*body+gloss)*broken+.16*gleam,0.,.81);
     vec3 wash=wet*vec3(.82,.89,.95)+vec3(.013,.019,.022);
     wash+=sailRed*vec3(.135,.018,-.017)+gleam*vec3(.27,.17,.035);
     color=mix(color,wash,mask);
     // Grazing atmosphere. Far ridges and the open sea share one thin
     // veil, interrupted along its length by the farthest undulations.
     float haze=(1.-smoothstep(.001,.024,fall))*(1.-clamp(solid,0.,1.));
     vec3 rim=skyLight*.72+solar*.36;
     color=mix(color,rim,haze*(.088+.08*setting)*(.78+.22*part));
   }
   if(fall>.003 && r<.241){
     // At grazing angles the image of the low sky is compressed into
     // long ripples. Break the broad highlight on their sunward faces.
     float swath=smoothstep(.003,.038,fall)*(1.-smoothstep(.10,.241,r));
     float grade=crossSea.y+.49*crossSea.z+.84*wave.y;
     float tongue=max(0.,1.-1.87*abs(grade-.54));
     float lee=clamp(-1.71*grade,0.,1.);
     float shaft=(x-sun.x+.014*crossSea.x+.072*wave.x)/(.018+.156*r);
     float reflection=(1.-mist)/(1.+shaft*shaft);
     vec3 flash=skyLight*(.102-.049*mist)+solar*(.617*reflection);
     color*=1.-swath*lee*(.175+.166*reflection-.102*mist);
     color+=swath*tongue*flash*(1.-.46*color);
   }
   gl_FragColor=vec4(color*vignette,1.);
 }`);
 G.linkProgram(P);
 if(!G.getProgramParameter(P,G.LINK_STATUS))throw Error(G.getProgramInfoLog(P));
 G.useProgram(P);
 // The strip is wound toward the eye. Folded backs are occluded by
 // the following crest, so they need no fragment shading or depth pass.
 G.enable(G.CULL_FACE);
 // A static grid and one continuous strip. Rows draw from horizon toward the eye.
 const nx=124,ny=92,stride=nx+1,points=[],indices=[];
 for(let j=-1;j<=ny;j++){
  for(let i=0;i<=nx;i++)points.push(i/nx,j/ny);
  if(j===ny)break;
  const offset=(j+1)*stride;
  if(j>=0)indices.push(offset+nx,offset);
  for(let i=0;i<=nx;i++)indices.push(offset+i,offset+stride+i);
 }
 G.bindBuffer(G.ARRAY_BUFFER,G.createBuffer());
 G.bufferData(G.ARRAY_BUFFER,new Float32Array(points),G.STATIC_DRAW);
 G.bindBuffer(G.ELEMENT_ARRAY_BUFFER,G.createBuffer());
 G.bufferData(G.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),G.STATIC_DRAW);
 const a=G.getAttribLocation(P,'a');G.enableVertexAttribArray(a);G.vertexAttribPointer(a,2,G.FLOAT,false,0,0);
 const u={};
 for(const k of ['times','cam','sail','sun','trough','facet','skyLight','solar','disturbance','wake','scoop','stem','arc','drive','drain','leaving','landing'])u[k]=G.getUniformLocation(P,k);
 // Fixed periodic field generated once. No random source, no per-frame uploads.
 // Signed slope components, compression and capillary phase fit in 64 KiB.
 const size=128,lut=new Float32Array(size),bytes=new Uint8Array(size*size*4);
 for(let i=0;i<size;i++)lut[i]=sin(i*ta/size);
 const encode=v=>round(cl(127.5+v,0,255));
 for(let j=0,k=0;j<size;j++)for(let i=0;i<size;i++){
  // Directional slope pairs. Different horizontal wave numbers and
  // phase offsets form moving groups rather than a repeating diamond.
  const r=2*i+7*j,s=13-3*i+11*j,b=21+5*i+6*j,c=53-6*i+16*j,d=37+4*i+13*j;
  const e=69-i+9*j,f=15+2*i+17*j,g=32-5*i+8*j;
  const r0=lut[r&127],s0=lut[s&127],b0=lut[b&127],c0=lut[c&127],d0=lut[d&127];
  const e0=lut[e&127],f0=lut[f&127],g0=lut[g&127];
  bytes[k++]=encode(19*r0-22*s0+32*b0-19*c0+21*d0-8*e0+6*f0-28*g0);
  bytes[k++]=encode(29*r0+26*s0+15*b0+17*c0+20*d0+27*e0+18*f0+17*g0);
  bytes[k++]=encode(32*lut[(r+32)&127]+23*lut[(c+32)&127]+30*lut[(s+32)&127]+22*lut[(d+32)&127]+29*lut[(e+32)&127]+13*lut[(g+32)&127]);
  bytes[k++]=encode(31*b0-33*d0+29*lut[(r+32)&127]-25*e0+19*f0);
 }
 G.activeTexture(G.TEXTURE1);G.bindTexture(G.TEXTURE_2D,G.createTexture());
 G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MIN_FILTER,G.LINEAR);
 G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MAG_FILTER,G.LINEAR);
 G.texImage2D(G.TEXTURE_2D,0,G.RGBA,size,size,0,G.RGBA,G.UNSIGNED_BYTE,bytes);
 G.uniform1i(G.getUniformLocation(P,'shortWaves'),1);
 G.activeTexture(G.TEXTURE0);
 const skies=new Map();
 function getTexture(image){
  if(!image||!(image.naturalWidth||image.width))image=bg;
  if(skies.has(image))return skies.get(image);
  const q=G.createTexture();G.bindTexture(G.TEXTURE_2D,q);
  for(const k of [G.TEXTURE_WRAP_S,G.TEXTURE_WRAP_T])G.texParameteri(G.TEXTURE_2D,k,G.CLAMP_TO_EDGE);
  G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MIN_FILTER,G.LINEAR);
  G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MAG_FILTER,G.LINEAR);
  G.texImage2D(G.TEXTURE_2D,0,G.RGBA,G.RGBA,G.UNSIGNED_BYTE,image);
  skies.set(image,q);return q;
 }
 const backdrops=[bg,typeof fogArt==='undefined'?null:fogArt,typeof oceanArt==='undefined'?null:oceanArt,moonArt];
 const skiesBySite=backdrops.map(getTexture);
 // Disk X, horizon, disk altitude, trough RGB, lit face RGB, sky light RGB, sun radiance.
 const scenes=[
  [[.652,.413,.107],[.007,.141,.188],[.045,.558,.521],[.668,.751,.709],[.975,.649,.272]],
  [[.580,.4544,.115],[.009,.225,.347],[.075,.578,.619],[.667,.881,.882],[.058,.072,.078]],
  lineTrip ? [[.783,.455,.51],[.011,.454,.684],[.076,.856,.836],[.42,.812,.977],[.982,.987,.933]]
           : [[.6345,.457,.136],[.007,.037,.164],[.046,.172,.437],[.485,.224,.367],[1.12,.493,.184]],
  [[.646,.464,.162],[.003,.033,.091],[.024,.184,.269],[.187,.291,.432],[.656,.675,.701]]
 ];
 // The original horizon stays at full resolution. The water samples only
 // this tiny angular color field, built once per site (12 KiB for all four).
 const skyColors=backdrops.map((image,i)=>{
  if(!image?.naturalWidth)image=bg;
  const card=document.createElement('canvas');card.width=48;card.height=16;
  const g=card.getContext('2d');g.imageSmoothingQuality='high';
  g.drawImage(image,0,0,image.naturalWidth,image.naturalHeight*(scenes[i][0][1]-.023),0,0,48,16);
  return getTexture(card)
 });
 G.uniform1i(G.getUniformLocation(P,'skyPalette'),2);
 const cloudLight=[[.982,.987,.933],[.118,.178,.207],[.658,.728,.774]];
 let prior=-1,lastSky=-1,hadWake=false,hadFish=false,hadHoop=false,hadTrail=false,hadPulse=false;
 function pulse(location,e,duration,span,magnitude){
   const age=e?t-e.time:-1;
   if(age<=0||age>=duration){G.uniform4f(location,0,0,0,0);return false}
   const elapsed=age/duration;
   const strength=magnitude*cl(age/.058)*(1-elapsed)*(1-.28*elapsed);
   G.uniform4f(location,(e.x+age*port().flow*37)/W,e.y/H,((magnitude<0?5:6)+span*sqrt(elapsed))/W,strength);
   return true
 }
 glow=()=>{
  if(prior!==site){
   const s=scenes[site];prior=site;
   G.activeTexture(G.TEXTURE2);G.bindTexture(G.TEXTURE_2D,skyColors[site]);
   G.activeTexture(G.TEXTURE0);
   G.bindTexture(G.TEXTURE_2D,skiesBySite[site]);
   G.uniform3fv(u.sun,s[0]);G.uniform3fv(u.trough,s[1]);G.uniform3fv(u.facet,s[2]);
   G.uniform3fv(u.skyLight,s[3]);G.uniform3fv(u.solar,s[4]);
   lastSky=-1;
  }
  if(lineTrip&&site===2&&lineTrip.state.weather!==lastSky){
   lastSky=lineTrip.state.weather;
   G.uniform3fv(u.solar,cloudLight[lastSky]);
  }
  const f=play==='fight'?duel:null,b=boat,s=cl(max(b.speed/4.82,b.coast||0));
  const w=swellTrack,showTrip=b.live&&play!=='title'&&b.ports===w.trip;
  const moving=play!=='title',heading=showTrip?w.yaw:0;
  const net=play==='net'&&typeof landingPass!=='undefined'&&landingPass;
  G.uniform4f(u.times,tideTime(),+(site===1),+(site===2),+(site===3));
  const twilight=site===2,span=twilight?.29:1,roll=twilight?.61:1;
  G.uniform4f(u.cam,span*(.012*heading+.007*cl(b.x/11,-1,1)+.0016*cos(t*.56)),
    roll*(moving?-.00043*b.bob-.048*b.pitch:.0031*sin(1.27*t)),
    roll*(moving?.077*b.roll-.003*heading:.0026*sin(t*2.32)),
    twilight?.980-.003*cl(b.z/36):.949-.016*cl(b.z/36));
  // 3.51 m from the eye to the origin used by the hull and the handline.
  // A sample under the bow at range 5.11 therefore lies 1.60 m forward.
  G.uniform4f(u.sail,b.x-3.51*.055*heading,b.z-3.51,heading,s);
  if(showTrip&&w.envelope>.001){
    G.uniform4fv(u.arc,w.arc);G.uniform4fv(u.drive,w.drive);
    G.uniform4fv(u.stem,w.stem);
    G.uniform4f(u.drain,w.envelope,w.spread,w.helm,cl(1.13*(w.starboardDepth-w.portDepth),-.19,.19));hadTrail=true
  }else if(hadTrail){G.uniform4f(u.drain,0,0,0,0);hadTrail=false}
  // Use the last visible flesh-water contact, never the airborne mouth.
  // The first frame and a changed fight get a weak line, not a stale fish.
  const wetContact=f&&typeof flankContact==='function'?flankContact(f):null;
  const limb=(wetContact||net&&duel&&gripPose.last?.f===duel)?gripPose.last?.flank:null;
  // The sea is drawn first. Resolve the knot here so the reflected light
  // and the later canvas stroke share a birth frame, even at 30 Hz.
  const dipping=play==='drop'||play==='nibble'||play==='bite';
  const shots=dipping&&rope?shedLineWave(fx,fy,1).shots:null;
  const ring=shots?.[shots.length-1],tail=shots?.[shots.length-2];
  if(ring||(limb?.break&&t-limb.break.time<.94)||(limb?.hit&&t-limb.hit.time<1.26)||hadPulse){
    const rising=ring?pulse(u.leaving,ring,ring.life,ring.span,-ring.power):
     pulse(u.leaving,limb?.break,.94,162,.91);
    const returning=tail?pulse(u.landing,tail,tail.life,tail.span,-tail.power):
      pulse(u.landing,limb?.hit,1.26,207,1.23);
    hadPulse=rising||returning
  }
  if(ring){
   // Reuse the fish-axis fields during line entry. The third component
   // disables the travelling fish wake while the line is in the water.
   G.uniform3f(u.wake,ring.tilt,tail?.tilt||0,1);hadFish=true
  }else if(f){
   G.uniform3f(u.wake,wetContact?.axis??cl(f.angle*2,-1,1),
     wetContact?.jet??cl(f.surge),wetContact?.lift??cl(f.leap));hadFish=true
  }else if(hadFish){G.uniform3f(u.wake,0,0,0);hadFish=false}
  const force=f ? wetContact?.amount??(f.leap>0?0:.12) : net ? .32+.62*stress :
    dipping ? .15+stress : play==='release'&&age>.45 ? .73 : 0;
  if(force>0||hadWake){
   G.uniform3f(u.disturbance,(wetContact?.x??fx)/W,(wetContact?.y??fy)/H,force);hadWake=force>0
  }
  if(net&&!net.large){
   G.uniform4f(u.scoop,net.x/W,net.y/H,cl(net.wet),age);hadHoop=true
  }else if(hadHoop){G.uniform4f(u.scoop,0,0,0,0);hadHoop=false}
  G.drawElements(G.TRIANGLE_STRIP,indices.length,G.UNSIGNED_SHORT,0);
 };
}
// One short strip of path history, independent of the display frame rate.
// 160 samples at 120 Hz span a full bow-length even during a tight turn.
const swellTrack={
 trip:null,head:0,count:0,envelope:0,spread:0,helm:0,yaw:0,
 lift:0,tilt:0,rock:0,impact:0,portDepth:0,starboardDepth:0,
 lateral:new Float32Array(160),range:new Float32Array(160),load:new Float32Array(160),
 arc:new Float32Array(4),drive:new Float32Array(4),stem:new Float32Array(4)
};
function beginSwell(b,w){
 w.trip=b.ports;
 w.head=w.count=w.envelope=w.spread=w.helm=w.yaw=0;
 w.lift=w.tilt=w.rock=w.impact=w.portDepth=w.starboardDepth=0;
 w.arc.fill(0);w.drive.fill(0);
 b.bob=b.roll=b.pitch=0
}
function bowHistory(b,w){
 const h=w.head=(w.head+1)%160;
 w.count=min(w.count+1,160);
 const speed=cl(b.speed/4.82);
 w.lateral[h]=b.x;w.range[h]=b.z;
 w.load[h]=sqrt(speed)*(.76+.61*w.impact);
 w.envelope=1;w.spread=0;w.helm=b.turn;
 w.stem[0]=(b.turn*13+b.roll*166)/810;
 w.stem[1]=(525+b.bob*.79-b.pitch*290-speed*5)/810;
 w.stem[2]=b.roll*.88;w.stem[3]=b.pitch*.90;
 w.arc[0]=0;w.drive[0]=w.load[h];
 let k=h,remaining=w.count-1;
 for(let i=1;i<4;i++){
  const goal=b.z-i*1.02;
  let j=k;
  while(remaining>0&&w.range[k]>goal){
   j=k;k=k?k-1:159;remaining--
  }
  const span=w.range[j]-w.range[k];
  const q=span>0?cl((goal-w.range[k])/span):0;
  // The eye follows only part of the helm angle. Keep the inside branch
  // close to the rail while the outside one continues on the old course.
  w.arc[i]=(b.x-mix(w.lateral[k],w.lateral[j],q))*.112;
  w.drive[i]=mix(w.load[k],w.load[j],q)*cl(1.+(goal-w.range[k])/.92)
 }
}
function trimHull(b,w,dt){
 // Six probes share the same gravity bands as the line and the sea mesh.
 // A narrow bow, broad beam and flatter stern form a simple water plane.
 const yaw=.055*w.yaw,x=b.x,z=b.z;
 const time=tideTime();
 const fl=elevation(x+1.6*yaw-.34,z+1.6+.34*yaw,time);
 const fr=elevation(x+1.6*yaw+.34,z+1.6-.34*yaw,time);
 const ml=elevation(x-.84,z+.84*yaw,time),mr=elevation(x+.84,z-.84*yaw,time);
 const al=elevation(x-1.6*yaw-.60,z-1.6+.60*yaw,time);
 const ar=elevation(x-1.6*yaw+.60,z-1.6-.60*yaw,time);
 const front=.5*(fl+fr),aft=.5*(al+ar),mid=.5*(ml+mr);
 const heave=.24*front+.48*mid+.28*aft;
 const fore=cl((front-aft)/3.2,-.092,.092);
 // Positive canvas rotation lowers the starboard rail.
 const heel=cl(.48*(ml-mr)/1.68+.32*(al-ar)/1.2+.20*(fl-fr)/.68-b.turn*.04,-.097,.097);
 // Semi-implicit damped springs at the fixed simulation step. Leave a
 // little inertia under braking while damping the short capillary bands.
 w.lift+=dt*(49*(-heave*37-b.bob)-10.4*w.lift);
 w.tilt+=dt*(59*(fore-b.pitch)-11.6*w.tilt);
 w.rock+=dt*(38*(heel-b.roll)-8.7*w.rock);
 b.bob+=dt*w.lift;b.pitch+=dt*w.tilt;b.roll+=dt*w.rock;
 // Both the stereo bow wash and the visible spray read this waterline.
 w.portDepth=fl+b.bob/37-1.6*b.pitch-.34*b.roll;
 w.starboardDepth=fr+b.bob/37-1.6*b.pitch+.34*b.roll;
 const immersion=cl(.30+3.55*.5*(w.portDepth+w.starboardDepth));
 w.impact=apr(w.impact,immersion,immersion>w.impact?13:4.5,dt)
}
function steer(dt){
 let b=boat;b.coast=max(0,(b.coast||0)-1.42*dt);
 const w=swellTrack;
 if(w.trip!==b.ports||(!b.live&&w.envelope>0))beginSwell(b,w);
 if(play==='title')return;
 if(play==='sail'){
  if(hunt){steerHunt(b,w,dt);return}
  for(let i=0;i<b.ports.length;i++){
   const p=b.ports[i];p.base??=p.x;
   p.x=p.base+(.29+.1*i)*sin(t*.85+2*i)+port().flow*.4*sin(t*.49+i);
  }
  if(autopilot)b.desired=cl((autopilot.x-b.x)*.45-port().flow*.07,-1,1);
  b.turn=apr(b.turn,b.desired,4.2,dt);
  b.speed=apr(b.speed,4.82-.85*abs(b.turn),2.5,dt);
  b.x=cl(b.x+(b.speed*.94*b.turn+port().flow*.32)*dt,-11,11);
  const before=b.z;
  b.z+=dt*b.speed;
  w.yaw=apr(w.yaw,b.turn,8.5,dt);
  trimHull(b,w,dt);bowHistory(b,w);
  if(Math.floor(before/5.5)!==Math.floor(b.z/5.5))wash(.047+.037*abs(b.turn));
  for(let p of b.ports){
   p.dist=Math.hypot(p.z-b.z,p.x-b.x);
   if(p.dist<2.42&&(!autopilot||autopilot===p)){moor(p);break}
  }
  if(play==='sail'&&autopilot&&b.z>autopilot.z+1){if(crossing){for(let p of b.ports)p.z+=16}else autopilot=null}
  if(play==='sail'&&b.z>=(lesson?.runSea?lesson.runSea.other.z+2:36)&&!crossing)moor(null)
 }else{
  w.yaw=apr(w.yaw,0,5.4,dt);
  trimHull(b,w,dt);
  if(w.envelope>0){
   // Deposit the last profile on the water. The painted bow withdraws,
   // but the two advancing fronts keep spreading and losing energy.
   w.spread+=dt*(.37+.59*w.envelope);
   w.envelope*=exp(-1.61*dt);
   if(w.envelope<.006)w.envelope=0
  }
 }
}
