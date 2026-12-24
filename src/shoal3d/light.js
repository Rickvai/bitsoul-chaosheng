import {imprint} from './ink.js'
import {eyeShape,liveLight} from './optics.js'
import * as T from 'three'
export const uniforms={rub:{value:0},eyeMark:{value:0},force:{value:.55},isBonito:{value:0},bodyHeight:{value:112},metallic:{value:.34}}
export function lighting(scene,renderer){
 const data=new Float32Array(512*256*4),pi=Math.PI
 const strip=(x,m,v)=>Math.exp(-((x-m)**2)/v)
 for(let v=0;v<256;v++)for(let u=0;u<512;u++){
  const a=(u/512-.5)*2*pi,b=(v/256-.5)*pi, y=Math.sin(b),x=Math.cos(b)*Math.cos(a),z=Math.cos(b)*Math.sin(a)
  const i=(v*512+u)*4
  const sky=.07+.41*(.5+.5*y)+.26*strip(y,.53,.27)
  const sun=5.85*strip(y,.56,.019)*strip(x,-.51,.19)
  const rail=4.2*strip(y,.035+.09*x,.0029)*strip(x,.41,.45)+3.8*strip(y,-.27+.04*x,.006)*strip(x,-.34,.1)
  const sand=.88*strip(y,-.61,.055),rim=3.4*strip(z,-.84,.031)*strip(y,.36,.29)
  data[i]=sky*.62+sun+rail*.94+sand+rim*.5
  data[i+1]=sky*.99+sun*.991+rail+sand*.97+rim*.9
  data[i+2]=sky*1.32+sun*.933+rail*1.06+sand*.78+rim
  data[i+3]=1
 }
 const env=new T.DataTexture(data,512,256,T.RGBAFormat,T.FloatType)
 env.mapping=T.EquirectangularReflectionMapping;env.needsUpdate=true
 const capture=new T.PMREMGenerator(renderer)
 scene.environment=capture.fromEquirectangular(env).texture;scene.environmentIntensity=.73
 env.dispose();capture.dispose()
 function key(x,y,z,color,power){
  const l=new T.DirectionalLight(color,power)
  l.position.set(x,y,z);scene.add(l)
 }
 key(-3,5,4,0xfff6e7,1.36)
 key(2,4,-4,0x88e8fa,2.15)
 key(-4,-2,2,0xaecddd,.33)
}
export function shade(m,id){
 m.userData.layer=id
 m.customProgramCacheKey=()=>String(id)
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,uniforms)
  const eye=eyeShape(m)
  if(eye)s.uniforms.eyeShape={value:eye}
  s.fragmentShader='uniform vec4 eyeShape;\n'+s.fragmentShader
  s.vertexShader='varying vec3 rawPosition;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nrawPosition=position;')
  s.fragmentShader='uniform mat3 normalMatrix; uniform float rub,eyeMark,force,isBonito,bodyHeight,metallic; varying vec3 rawPosition;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    if(${id}<=1 && rub<.00001){
      vec3 P=rawPosition;
      float a=P.x, b=P.y, shoulder=1.-smoothstep(202.,289.,P.x);
      float r=b+3.8*sin(.033*a+.044*b)+1.22*sin(.124*b-.018*a);
      float muscle=sin(.147*a+.045*r+.4*sin(.114*b));
      float rib=sin(.368*r+.051*a+1.5*sin(.035*a-.076*b));
      float strand=sin(1.12*r+.042*a+1.66*sin(.107*a-.23*b));
      float fleck=sin(.434*a+.072*r+1.21*sin(.427*b-.115*a));
      vec3 scratch=vec3((.016*muscle+.011*fleck+.004*strand)*(.66+.72*shoulder),.016*rib+.012*strand+.01*fleck+.012*muscle,0.);
      normal=normalize(normal+normalMatrix*scratch);
    }
  `).replace('#include <opaque_fragment>',`
    vec3 p=rawPosition;
    float layer=${id}.;
    vec3 V=normalize(vViewPosition);
    vec3 N=normalize(normal);
    float incidence=clamp(dot(N,V),0.,1.);
    vec3 rayBlue=vec3(.056,.185,.245);
    float metalBand=exp(-pow(abs(N.y-.13+.04*sin(p.x*.009)),2.)*32.);
    if(layer<=1.){
      vec3 baseLight=outgoingLight;
      float sky=pow(clamp(N.y,0.,1.),.66);
      float cold=pow(1.-incidence,2.4);
      float linePhase=p.y+.018*p.x+1.6*sin(.075*p.x+.11*p.y);
      float gloss=.6+.4*sin(.019*p.x+.086*p.y+.44*sin(.071*p.x));
      float fluted=.96+.022*sin(linePhase*1.1)+.016*cos(linePhase*2.+.3*sin(.044*p.x));
      float nape=exp(-pow(abs((p.x-173.)/90.),2.));
      float dLine=p.y+6.*sin(.017*p.x+.02*p.y)+1.6*sin(.08*p.x+.043*p.y);
      float film=.5+.5*cos(.091*dLine-.011*p.x+.58*sin(.066*p.x+.073*p.y));
      float collar=exp(-pow(abs((p.x-284.)/74.),2.)-pow(abs((p.y+7.)/20.),2.));
      float side=exp(-pow(abs((dLine+9.)/24.),2.));
      float shine=exp(-pow(abs((dLine-11.)/28.),2.)-pow(abs((p.x-525.)/210.),2.));
      outgoingLight*=fluted*(1.-.42*collar);
      outgoingLight*=mix(vec3(.91,.97,1.07),vec3(1.14,1.045,.92),film);
      outgoingLight+=vec3(.055,.18,.193)*side*film*(.45+shine);
      outgoingLight+=vec3(.15,.084,.074)*nape*film*(.24+gloss);
      outgoingLight+=pow(max(0.,N.y+.04),2.)*vec3(.005,.019,.026)*film;
      outgoingLight+=rayBlue*metalBand*gloss*.34;
      outgoingLight+=cold*vec3(.055,.17,.214)*(.26+.7*sky);
      outgoingLight+=vec3(.011,.009,.018)*pow(incidence,3.)*gloss;
      float rim=pow(1.-incidence,2.);
      vec3 wet=baseLight*fluted*(.98+.035*film)+(.032+.24*metallic)*rayBlue*metalBand*gloss;
      wet+=vec3(.03,.077,.089)*rim+vec3(.019,.015,.009)*nape*gloss;
      outgoingLight=mix(wet,outgoingLight,isBonito);
    }
    if(layer==4.||layer==5.) {
      float pectoral=1.-smoothstep(22.,40.,abs(p.y));
      float web=.28+.32*sin(.045*p.x+.12*p.y);
      outgoingLight*=mix(vec3(.91,.95,.99),vec3(.69,.74,.79),isBonito);
      outgoingLight+=vec3(.168,.104,.030)*web*pectoral*isBonito;
      outgoingLight+=vec3(.013,.048,.063)*web*(1.-pectoral);
    }
    if(layer==7.) outgoingLight*=.39;
    if(layer==8.) outgoingLight=vec3(.94,1.,1.);
    ${imprint}
    ${liveLight(id)}
    #include <opaque_fragment>
  `)
 }
}
