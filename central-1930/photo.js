import * as T from 'three';

// A periodic, multiscale noise field. All wear is fixed to the masonry, not to the lens.
function makePatina(){
  const size=512, values=new Uint8Array(size*size*4);
  let seed=487231;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const samples=new Float32Array(size*size);
  for(let i=0;i<samples.length;i++)samples[i]=rand()-.5;
  function layer(freq,amplitude,channel,stretch=1){
    const n=freq-1,m=freq/stretch-1;
    for(let y=0;y<size;y++){
      const fy=y*freq/(size*stretch);
      const row=Math.floor(fy),v=fy-row,a=(row&m)*size,b=((row+1)&m)*size;
      for(let x=0;x<size;x++){
        const fx=x*freq/size,c=Math.floor(fx),u=fx-c,i=c&n,j=(c+1)&n;
        const val=(samples[a+i]*(1-u)+samples[a+j]*u)*(1-v)+(samples[b+i]*(1-u)+samples[b+j]*u)*v;
        const k=4*(y*size+x)+channel;
        values[k]=Math.min(255,Math.max(0,values[k]+Math.round(amplitude*val)));
      }
    }
  }
  values.fill(128);
  for(let i=0;i<7;i++){
    layer(8<<i,100*Math.pow(.81,i),0);
    layer(8<<i,89*Math.pow(.86,i),1,8);
  }
  layer(512,205,2);layer(128,98,2);layer(32,160,3);layer(64,111,3);
  const tex=new T.DataTexture(values,size,size);
  tex.wrapS=tex.wrapT=T.RepeatWrapping;
  tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipMapLinearFilter;
  tex.generateMipmaps=true;tex.needsUpdate=true;return tex;
}

const grain=makePatina();
const common=`
varying vec3 surface;
varying vec3 facing;
varying vec2 edgeUV;
varying float variation;
`;

// Sample an approximate opposite wall in reflected rays. This keeps the
// windows responsive to viewpoint without rendering a second city.
const reflection=`
vec3 windows(vec3 pos, vec3 ray, vec2 wobble) {

  // Estimate the opposite side of the street from the facade normal.
  vec2 normal=abs(normalize(cross(dFdx(pos),dFdy(pos)))).xz;
  float across=smoothstep(-.25,.25,normal.x-normal.y);
  float width=mix(17.5,21.4,across);
  float travel=min(85.,width/max(.1,mix(abs(ray.z),abs(ray.x),across)));
  vec3 hit=pos+travel*ray;
  vec2 st=vec2(mix(hit.x,hit.z,across),hit.y)+wobble*vec2(.27,.49);
  vec2 cell=fract(st/vec2(4.1,3.55)+vec2(.24,.56));
  float light=.35+.65*step(.36,abs(cell.x-.5));
  light*=.35+.65*step(.17,cell.y);
  light+=.5*step(.95,cell.y);
  float wallHeight=16.3+5.51*step(.5,fract(st.x*.034));
  float sky=smoothstep(wallHeight-.3,wallHeight+.3,st.y);
  float haze=smoothstep(32.,100.,travel);
  float lit=mix(.14,.47,smoothstep(-.6,.63,ray.x+ray.z*.39));
  vec3 reflection=mix(vec3(.97,.92,.86)*light*lit,vec3(.39,.44,.48),haze);
  reflection=mix(reflection,vec3(.92,1.,1.06),sky);
  return mix(vec3(.05,.045,.04),reflection,smoothstep(-.6,2.1,hit.y));
}
`;

const weather=`
  vec3 n=normalize(facing);
  vec3 ray=normalize(surface-cameraPosition);
  vec3 spec=reflect(ray,n);
  vec3 weights=abs(n);
  vec2 coord=weights.y>.72?surface.xz:vec2(weights.x>weights.z?surface.z:surface.x,surface.y);
  vec4 stain=texture2D(patina,coord*.197);
  vec4 pores=texture2D(patina,coord*.693+vec2(.32,.22));
  vec4 dust=texture2D(patina,coord*.067+vec2(.22,.116));
  vec2 rim=min(edgeUV,1.-edgeUV);
  float edge=1.-smoothstep(.003,.082,min(rim.x,rim.y));
  float dirt=clamp((.53-stain.r)*1.1+(.51-stain.g)*.66+(.5-pores.r)*.6+(.5-dust.r)*.7,-.24,.67);
  float groundLevel=1.-smoothstep(.06,1.17,surface.y+.6*(stain.r-.5));
  float street=abs(surface.x-13.);
  float underArcade=smoothstep(9.7,13.,street)*(1.-smoothstep(3.4,6.,surface.y))*(1.-smoothstep(5.,8.,surface.z));
  // Attenuate indirect light inside the postal verandahs and under each gallery.
  vec2 corner=max(surface.xz,vec2(-43.));
  float setback=2.1-max(corner.x,corner.y);
  float inPost=step(-45.7,min(surface.x,surface.z))*step(max(surface.x,surface.z),3.55);
  float bayLight=1.-inPost*.901*smoothstep(.17,2.26,setback)*(1.-smoothstep(18.76,19.36,surface.y));
  float wear=(pores.b-.5)*.3+(pores.a-.5)*.17;
  float shine=pow(1.-abs(dot(ray,n)),3.);
  #ifdef ROAD
    vec2 road=surface.xz;
    float seam=abs(abs(road.y-9.66)-1.48);
    float nearRail=1.-smoothstep(.08,.28,abs(seam-.54));
    float cobbles=1.-smoothstep(.72,.97,seam+.075*stain.r);
    float curb=0.;
    float band=texture2D(patina,road*vec2(.16,.037)).g;
    float patches=stain.r*.33+pores.a*.18+dust.r*.34+band*.15;
    float puddle=smoothstep(.56,.67,patches+.09*curb);
    vec3 asphalt=vec3(.368,.352,.337);
    diffuseColor.rgb=mix(asphalt,diffuseColor.rgb,cobbles*.29);
    diffuseColor.rgb*=clamp(1.+.41*(patches-.5)+.55*(stain.b-.5)+.19*(pores.a-.5)+.18*(band-.5)-nearRail*.17-.1*curb-.08*puddle,.19,1.7);
    vec3 flatRay=reflect(ray,normalize(n+vec3(stain.r-.5,0.,stain.a-.5)*.145));
    vec3 glint=windows(surface,flatRay,pores.ga-.5);
    float trackWear=exp(-pow(abs(seam-.54)*7.,2.));
    totalEmissiveRadiance+=glint*(.02+.04*puddle+.02*trackWear)*shine;
  #elif defined(BRICK)
    vec2 coursing=(coord+.0018*vec2(stain.r,pores.r))/vec2(.231,.078);
    coursing.x+=.5*mod(floor(coursing.y),2.);
    vec2 joints=min(fract(coursing),1.-fract(coursing));
    float visible=1.-smoothstep(.5,2.5,fwidth(coursing.y));
    float lime=(1.-smoothstep(.024,.098,min(joints.x*2.8,joints.y)))*visible;
    float shade=fract(sin(dot(floor(coursing),vec2(33.1,11.7)))*2178.443);
    diffuseColor.rgb=mix(diffuseColor.rgb*(.93+.32*(shade-.5)*visible),vec3(.585,.527,.465),.62*lime);
    float lip=(smoothstep(.85,.954,fract(coursing.y))-smoothstep(.955,1.,fract(coursing.y)))*visible;
    diffuseColor.rgb*=bayLight*clamp(1.-.57*dirt+.83*wear-.19*lip,.54,1.22);
  #elif defined(WALK)
    diffuseColor.rgb*=clamp(1.-dirt*.45-underArcade*.26+wear*.9,.52,1.29);
  #elif defined(PANE)
    vec3 refl=windows(surface,spec,vec2(stain.r-.5,pores.r-.5));
    float amount=.123+shine*.229+.125*variation;
    float shadeLine=smoothstep(.12,.71,edgeUV.y);
    float glassPane=step(.07,min(rim.x,rim.y));
    refl*=mix(.49,1.04,shadeLine)*mix(.7,1.,glassPane);
    diffuseColor.rgb*=(.34+.48*variation)*bayLight;
    totalEmissiveRadiance+=refl*bayLight*amount*(.64+.66*stain.r)*(1.-.65*edge);
    diffuseColor.rgb+=.014*bayLight*(stain.a+.5*pores.g);
  #elif defined(LAMP)
    totalEmissiveRadiance=vec3(.85,.72,.51);
  #elif defined(LETTERING)
    diffuseColor.rgb*=clamp(.91-dirt*.65+wear*1.3-edge*.15,.31,1.12);
  #else
    float stone=smoothstep(.24,.58,diffuseColor.g)*smoothstep(7.45,7.96,street);
    float streak=clamp((.46-stain.g)*1.24+(.48-dust.r)*.96,0.,.39);
    float aged=clamp(1.-dirt*.34+wear*.64+(.5-variation)*.065-groundLevel*.114-edge*.05-streak*stone*.42,.53,1.17);
    float accumulated=underArcade*.32;
    float soot=1.-smoothstep(0.,.88,mod(4.99-surface.y,3.55));
    aged*=1.-stone*(.03*soot+.054*edge);
    float fleck=texture2D(patina,coord*1.06).b;
    float drips=clamp((.44-texture2D(patina,coord*vec2(.956,.35)).g)*1.32,0.,.32);
    float minerals=1.+.4*(fleck-.5)+.23*(pores.a-.5)-.28*drips;
    aged*=mix(1.,minerals,stone);
    diffuseColor.rgb*=aged*(1.-accumulated)*bayLight;
    float hard=1.-stone;
    float highlight=pow(max(0.,dot(spec,normalize(vec3(-.37,.87,-.56)))),23.);
    totalEmissiveRadiance+=hard*(.002+.016*shine+.048*highlight)*(.48+pores.a);
    #ifdef RAIL
      totalEmissiveRadiance+=vec3(.19+.54*shine)*clamp(1.-dirt,.15,1.);
    #endif
  #endif
`;

export function finishSurface(kind='STONE',map=null){
  const mat=new T.MeshLambertMaterial({map});
  mat.defines={[kind]:1};
  mat.onBeforeCompile=shader=>{
    shader.uniforms.patina={value:grain};
    shader.vertexShader=common+shader.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      edgeUV=uv;
      facing=inverseTransformDirection(transformedNormal,viewMatrix);
      surface=transformed;
      variation=.5;
      #ifdef USE_INSTANCING
        surface=(instanceMatrix*vec4(surface,1.)).xyz;
        variation=fract(dot(instanceMatrix[3].xyz,vec3(12.891,8.734,3.347)));
      #endif
      surface=(modelMatrix*vec4(surface,1.)).xyz;
    `);
    shader.fragmentShader=common+'uniform sampler2D patina;\n'+reflection+shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+weather);
  };
  return mat;
}

// A single full-screen pass combines small-radius contact shading, highlight
// diffusion, print density and stable silver-grain/noise in screen space.
export function makeCamera(renderer){
  const depth=new T.DepthTexture(1,1,T.UnsignedIntType);
  const target=new T.WebGLRenderTarget(1,1,{depthTexture:depth,samples:Math.min(2,renderer.capabilities.maxSamples)});
  target.texture.colorSpace=T.SRGBColorSpace;
  const uniforms={
    film:{value:1},picture:{value:target.texture},depth:{value:depth},
    pixel:{value:new T.Vector2()},range:{value:new T.Vector2()},aerial:{value:0}
  };
  const screen=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1);
  screen.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms,depthWrite:false,depthTest:false,
    vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`
      uniform sampler2D picture,depth;
      uniform vec2 pixel,range;
      uniform float film,aerial;
      varying vec2 v;
      float gray(vec3 c){return dot(c,vec3(.305,.585,.11));}
      float hash(vec2 p){
        vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
        p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);
      }
      float distanceAt(vec2 at){
        float z=texture2D(depth,at).r;
        return range.x/(1.-z*(1.-range.x/range.y));
      }
      float occlusion(vec2 off,float z,float radius){
        float a=z-distanceAt(v+off);
        float b=z-distanceAt(v-off);
        // Opposite pairs cancel flat oblique surfaces.
        vec2 delta=vec2(a,b)/radius;
        vec2 horizon=clamp(delta*2.4,-1.,1.)*(1.-smoothstep(vec2(1.2),vec2(2.7),abs(delta)));
        return max(0.,horizon.x+horizon.y-.06);
      }
      void main(){
        vec2 p=gl_FragCoord.xy;
        float seed=hash(p);
        vec3 color=texture2D(picture,v).rgb;
        float z=distanceAt(v);
        float ao=0.;
        vec2 dir=vec2(cos(seed*3.14159),sin(seed*3.14159));
        float limit=clamp(.5/(z*pixel.y),4.,44.);
        for(int i=0;i<6;i++){
          float t=(float(i)+.35)/6.;
          float radius=1.45+t*t*limit;
          ao+=occlusion(dir*radius*pixel,z,max(.05,z*pixel.y*radius*2.75));
          dir=mat2(.362,-.932,.932,.362)*dir;
        }
        vec3 glow=vec3(0.);
        vec3 adjacent=vec3(0.);
        for(int i=0;i<4;i++){
          dir=vec2(-dir.y,dir.x);
          adjacent+=texture2D(picture,v+dir*pixel*.86).rgb;
          glow+=texture2D(picture,v+dir*pixel*3.8).rgb;
        }
        adjacent*=.25;glow*=.25;
        color=mix(color,adjacent,.22);
        color*=1.-min(.39,.096*ao)*(1.-smoothstep(35.,105.,z)*(1.-aerial));
        color+=.079*max(vec3(0.),glow-.44);
        vec2 centered=v-.5;
        float falloff=dot(centered,centered);
        color*=1.065-.075*falloff;
        // Photographic toe, midtone contrast and shoulder, then light warm toning.
        float luma=gray(color);
        float density=pow(max(.00001,luma),.502);
        float tone=.028+.948*smoothstep(.036,.901,density);
        vec3 silver=vec3(tone)*vec3(1.003,1.002,.995)+vec3(.001,.001,0.);
        vec3 dye=mix(vec3(luma),color,.82);
        dye=pow(max(dye,vec3(.0001)),vec3(.476));
        dye=.026+.967*smoothstep(vec3(-.13),vec3(1.13),dye);
        float grain=(seed+hash(p*1.64+11.)+hash(p*.84+1.56)-1.5);
        vec3 result=mix(dye,silver,film);
        result+=grain*mix(.008,.019,film)*(.62+.44*sin(tone*3.14159));
        if(aerial>.5 && color.r>.61 && color.g<.75 && color.b<.22)result=mix(result,vec3(1.,.8,.36),.9);
        gl_FragColor=vec4(result,1.);
      }`
  })));
  const size=new T.Vector2();
  return (scene,camera,mono,air)=>{
    renderer.getDrawingBufferSize(size);
    target.setSize(size.x,size.y);
    uniforms.film.value=mono?1:0;
    uniforms.aerial.value=air?1:0;
    uniforms.pixel.value.set(1/size.x,1/size.y);uniforms.range.value.set(camera.near,camera.far);
    renderer.setRenderTarget(target);renderer.render(scene,camera);
    renderer.setRenderTarget(null);renderer.render(screen,ortho);
  };
}
