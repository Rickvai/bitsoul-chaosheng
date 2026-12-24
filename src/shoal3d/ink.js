// Direct-print pass. The mask stays on the animal as the camera settles.
// Work in specimen space so a saved print and its preview match.
export const imprint = `
    if (rub > 0.) {
      vec2 q = p.xy;
      float x = q.x, y = q.y;
      float pigment = dot(diffuseColor.rgb, vec3(.22,.66,.12));
      // Orthographic impression: the platen faces +Z. Relief and the
      // direction of the contact normal determine where the paper lifts.
      float face = clamp(N.z, 0., 1.);
      float turn = length(vec2(dFdx(face),dFdy(face))) / max(.14,length(fwidth(q)));
      float cut = smoothstep(.013,.145,turn);
      float pressure = smoothstep(.06,.84,face + .36*(force-.5));
      float edge = 1.-smoothstep(.06,.33,face);
      float swell = smoothstep(0.,86.,abs(p.z));
      float loadInk = .0;
      if (layer < 1.5 && isBonito < .5) {
        // Every species carries ink in its own pigments and relief. Rest-space
        // coordinates keep the marks fixed to the actual anatomy as it settles.
        float high = y/max(28.,bodyHeight);
        float dark = 1.-smoothstep(.014,.70,pow(max(.0,pigment),.73));
        float line = .025*sin(.035*x+.11*y)+.016*sin(.13*x-.064*y);
        float back = smoothstep(-.73,.76,high+line);
        float contour = smoothstep(.035,.27,length(vec2(dFdx(pigment),dFdy(pigment)))/max(.22,length(fwidth(q))));
        float reserve = .22*cut+.13*contour;
        float sheen = pow(abs(sin(.04*y+.013*x+.82*sin(.045*x))),6.);
        float lift = 1.-smoothstep(.4,.91,face);
        loadInk = .068+.64*dark+.147*back+.08*pressure+line;
        loadInk *= .82+.16*pressure+.047*swell;
        loadInk -= reserve + .06*sheen*(.28+.6*lift);
        loadInk += edge*(.4-.18*dark)+.058*lift;
        if (layer>.5) loadInk+=.04-.185*cut;
      } else if (layer < 1.5) {
        // Three overlapping passes along the spine, flank and belly.
        // Pigmentation identifies the belly bands. No reflected studio
        // light, screen-space grain or generic paper texture is printed.
        float w = y + 4.4*sin(.017*x+.017*y) + 1.6*sin(.055*x-.09*y);
        float bend = .52*sin(.023*x+.074*w) + .31*cos(.031*x-.11*w) + .17*sin(.057*x+.164*w);
        float crest = smoothstep(-13.,37.,w+7.*bend);
        float band = 1.-smoothstep(.037,.41,pigment);
        float flank = .45 + .18*swell + .20*pressure;
        float tone = mix(.075,.87,band);
        loadInk = tone*flank + .202*crest + .061*swell;
        loadInk += bend*(.022+.036*crest) + .012*sin(.071*x+.012*w+2.8*bend);
        // Tapered skips of the brush follow the curved lateral line.
        float r = (x-322.)/145.;
        float canal = 49.+16.*exp(-r*r)-43.*smoothstep(422.,760.,x);
        float run = smoothstep(208.,274.,x)*(1.-smoothstep(748.,836.,x));
        float arc = y-canal+.32*sin(.107*x);
        float stroke = 1.-smoothstep(.1,1.54,abs(arc-1.15));
        float ledge = 1.-smoothstep(.22,2.17,abs(arc+1.14));
        loadInk += run*(.21*ledge - stroke*(.28+.19*sin(.036*x)));
        // The articulated shoulder bears the tiny overlapping scales.
        // Read the actual scallops from the skin, not a full-body lattice.
        float shoulder = smoothstep(225.,257.,x)*(1.-smoothstep(326.,454.,x));
        float incised = smoothstep(.032,.19,length(vec2(dFdx(pigment),dFdy(pigment))) / max(.26,length(fwidth(q))));
        loadInk -= .29*shoulder*incised*smoothstep(-35.,15.,y);
        // Thin spaces between the scales retain a little paper white.
        float shoulderEnd=304.+72.*exp(-pow(abs((y-7.)/37.),2.))+110.*exp(-pow(abs((y-71.)/35.),2.))-.005*(y-27.)*(y-27.);
        float mantle=shoulder*(1.-smoothstep(shoulderEnd-28.,shoulderEnd,x))*smoothstep(-72.,-41.,y)*(1.-smoothstep(80.,109.,y));
        vec2 grid=q-vec2(199.,103.+4.*sin(x*.022)+.011*(x-254.));
        float row=floor(grid.y/3.65+.5);
        float offset=grid.y-row*3.65;
        float scallop=abs(fract((grid.x-1.36+.4*offset*offset)/4.65+.5*row+.5)-.5)*4.65;
        float pixel=clamp(length(fwidth(q)),.16,1.24);
        float flankCut=1.-smoothstep(.06,.16+.57*pixel,scallop);
        loadInk-=mantle*flankCut*(.28+.12*bend+.09*cos(.45*row))*(1.-smoothstep(.64,1.72,abs(offset)));
        // Broken dry-brush channels converge at the lateral line and caudal wrist.
        float strand=arc-7.3-1.7*bend-.83*sin(.11*x+.16*y);
        float bank=1.-smoothstep(2.,19.,abs(strand));
        float flick=sin(1.28*strand+.062*x+.73*sin(.08*x-.2*y));
        float skip=smoothstep(.48,.89,flick)*smoothstep(-.1,.62,cos(.067*x+.27*y)+.44*bend);
        loadInk-=run*bank*skip*.25;
        float flankShade=1.-smoothstep(12.,45.,abs(x-167.));
        float cheekRim=1.-smoothstep(.0,2.7,abs(y-28.+.14*(x-167.)));
        loadInk+=flankShade*(.13-.44*cheekRim);
        // The paper bridges the recessed gill channel. Its rolled edge
        // catches a fine black key next to a clean reserve.
        float a = (y+2.)/92.;
        float g = x-(225.-43.*a*a+.14*y+3.1*sin(.071*y));
        float plate = 1.-smoothstep(52.,72.,abs(y));
        float wash = smoothstep(-36.,-3.,g)*(1.-smoothstep(0.,8.,g));
        loadInk += plate*(.29*wash-.54*(1.-smoothstep(.5,4.3,abs(g-3.3))));
        if (layer > .5) loadInk += .13*(1.-pressure)-.043;
        loadInk -= .32*cut;
        loadInk += edge*(.51-.11*crest);
        // A tapered dry passage under the operculum and at the belly.
        float lower = smoothstep(14.,92.,-y);
        loadInk -= lower*(1.-band)*.103*pressure;
        loadInk += (1.-pressure)*(1.-edge)*.073*lower;
      } else if (layer < 2.5) {
        loadInk = mix(.82,.18,smoothstep(.035,.48,pigment))+.12*edge-.21*cut;
      } else if (layer < 3.5) {
        loadInk = .957;
      } else if (layer < 4.5) {
        // Thin membranes lift between the ink-bearing radial spines.
        float tip = smoothstep(80.,189.,abs(y));
        float web = 1.-smoothstep(.022,.31,pigment);
        loadInk = .106+.56*web+.135*pressure-.21*tip-.36*cut;
        if(isBonito<.5)loadInk=.18+.5*web+.085*pressure-.29*cut-.06*tip;
        loadInk += .19*edge+.048*sin(.051*x+.068*y);
        if (isBonito>.5 && x > 875.) {
          float sweep=(x-895.)-.42*abs(y)-.002*abs(y*y);
          loadInk+=.06-.17*smoothstep(65.,140.,abs(y));
          loadInk-=.118*smoothstep(.5,.99,cos(sweep*1.68))*smoothstep(9.,64.,abs(y));
        }
      } else if (layer < 5.5) {
        loadInk = .961-.17*cut-.14*smoothstep(115.,206.,abs(y));
      } else if (layer < 6.5) {
        loadInk = .076+.28*(1.-pressure)+.35*(1.-smoothstep(.17,.62,pigment));
      } else if (layer < 7.5) {
        loadInk = mix(.017,.988-.072*edge,eyeMark);
      } else if (layer < 8.5) {
        loadInk = .0;
      } else {
        loadInk = .79-.54*cut-.32*(1.-pressure);
      }
      // Blend optical densities in an approximately perceptual space.
      // Keep bare paper and the reserved catchlight free of darkening.
      float coverage = clamp(loadInk,0.,1.);
      coverage += (force-.5)*.95*coverage*(1.-coverage);
      vec3 rice = vec3(.9514,.9245,.8632);
      vec3 soot = vec3(.065,.102,.111);
      vec3 deposit = mix(rice,soot,coverage);
      deposit -= vec3(.115,.085,.069)*coverage*(1.-coverage);
      float sweep = smoothstep(-.107,.015,rub*1.24-1.09+.001*x+.038*sin(.013*y));
      outgoingLight = mix(outgoingLight,deposit*deposit,sweep);
    }
`
