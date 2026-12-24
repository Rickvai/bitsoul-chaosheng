// One projection per iris/cornea mesh. The two eyes share a side projection
// except on flounder and stingray, whose eyes are both on the dorsal surface.
const eyeShapes=new WeakMap()
export function bindEyeShape(material,bounds,species){
 const layer=material.userData.layer
 if(layer!==6&&layer!==7)return
 const shape=new Float32Array(4)
 if(species!==8&&species!==70){
  const {min,max}=bounds
  shape.set([(min.x+max.x)*.5,(min.y+max.y)*.5,
   2/Math.max(.1,max.x-min.x),2/Math.max(.1,max.y-min.y)])
 }
 eyeShapes.set(material,shape)
}
export function eyeShape(material){
 return eyeShapes.get(material)
}

// Body, gill cover, iris, cornea, baked highlights. The old highlight mesh
// still supplies the ink mark, but the live eye reflects the light itself.
const lightByLayer = {
  0:`float ss=1.-smoothstep(190.,343.,rawPosition.x);
     float edge=1.-incidence;
     float sk=1.-smoothstep(.03,.28,abs(N.y-.31));
     float whorl=.5+.5*sin(.023*p.x+.032*p.y+N.z*4.);
     vec3 hue=mix(vec3(.98,1.,1.045),vec3(1.048,.99,.94),whorl);
     outgoingLight*=mix(vec3(1.),hue,.68);
     outgoingLight+=vec3(.017,.051,.062)*sk*sk*(.3+.7*ss);
     outgoingLight+=vec3(.033,.043,.046)*edge*edge;
     outgoingLight=outgoingLight/(1.+.16*max(vec3(0.),outgoingLight-vec3(.38)));`,
  1:`float crest=1.-smoothstep(0.,.13,abs(N.y-.34+.045*sin(.021*p.x)));
     outgoingLight=outgoingLight*vec3(1.012,.994,.972)+vec3(.022,.043,.06)*crest*crest;`,
  6:`float hI=eyeShape.w>0. ? clamp((rawPosition.y-eyeShape.y)*eyeShape.w,-1.,1.) : N.y;
     float topShade=smoothstep(-.27,.88,hI);
     float goldBand=1.-smoothstep(.08,.77,abs(N.y+.33));
     outgoingLight=mix(outgoingLight,vec3(.035,.06,.062),.16+.4*topShade);
     outgoingLight*=mix(vec3(.95,.96,.96),vec3(.35,.44,.52),topShade)+vec3(.1,.09,.05)*goldBand;
     outgoingLight+=vec3(.011,.022,.022)*smoothstep(.08,.91,-hI)*goldBand;`,
  7:`vec3 envR=reflect(-V,N);
     float dome=smoothstep(.07,.66,envR.y)*(1.-smoothstep(.76,1.,envR.y));
     float h=envR.y-.165-.045*envR.x;
     float crest=(1.-smoothstep(.0,.098,abs(h)))*(1.-smoothstep(.04,.92,abs(envR.x+.14)));
     outgoingLight=vec3(.0021,.0057,.0087)+.068*min(outgoingLight,vec3(.24));
     outgoingLight+=vec3(.006,.014,.020)*dome+vec3(.007,.015,.017)*crest;
     if(eyeShape.w>0.) {
      vec2 radial=(rawPosition.xy-eyeShape.xy)*eyeShape.zw;
      vec2 w=radial-vec2(-.23,.455)-.15*envR.xy*vec2(1.,.48);
      float arc=w.y+.28*w.x*w.x-.087*w.x;
      float flare=length(vec2(w.x*.45,arc));
      float bright=1.-smoothstep(.012,.098+fwidth(arc)*.41,flare);
      float haze=1.-smoothstep(.06,.39,flare);
      float sheen=smoothstep(.02,.55,radial.y)*(1.-smoothstep(.56,1.,radial.y));
      outgoingLight+=vec3(.008,.026,.036)*sheen;
      outgoingLight+=(vec3(.011,.021,.029)*haze+vec3(.33,.42,.43)*bright)*smoothstep(.06,.79,incidence);
     } else {
      float glint=1.-smoothstep(.001,.103,length((envR.xy-vec2(-.29,.48))*vec2(.48,1.20)));
      outgoingLight+=vec3(.41,.57,.62)*glint*smoothstep(.03,.38,envR.z);
     }
     outgoingLight+=vec3(.006,.013,.015)*(1.-smoothstep(.01,.30,abs(envR.y+.64)));`,
  8:`discard;`
 }

export function liveLight(layer){
 const effect=lightByLayer[layer]
 return effect?'if(rub<.00001){'+effect+'}':''
}
