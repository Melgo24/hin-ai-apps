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
// 同一張線性紋理儲存法線 XY、粗糙度及縫隙遮蔽。高度場以週期取樣，接縫可重複。
export function makeRelief({data,width:n}){
  const pixels=new Uint8Array(data.length);
  const height=i=>data[i]*.55+data[i+2]*.26+data[i+3]*.19;
  const at=(x,y)=>4*(((y+n)%n)*n+(x+n)%n);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=at(x,y),h=height(i);
    const a=height(at(x-1,y)),b=height(at(x+1,y)),c=height(at(x,y-1)),d=height(at(x,y+1));
    pixels[i]=Math.min(255,Math.max(0,128+(a-b)*.6));
    pixels[i+1]=Math.min(255,Math.max(0,128+(c-d)*.6));
    pixels[i+2]=Math.min(255,111+.58*data[i]+.23*data[i+1]);
    pixels[i+3]=255-Math.min(90,Math.max(0,(a+b+c+d)*.25-h)*1.6);
  }
  const map=new T.DataTexture(pixels,n,n);
  map.wrapS=map.wrapT=T.RepeatWrapping;
  map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;
  map.generateMipmaps=true;map.needsUpdate=true;
  return map;
}
const relief=makeRelief(grain.image);
const waterline=-.5375;
const harbourUniforms={
  quayImage:{value:null},quayProjection:{value:new T.Matrix4()},quayStrength:{value:0}
};
// 水面倒影只重繪海旁的輪廓、船和碼頭。離開海旁、鳥瞰及低畫質不作額外繪製。
function harbourMirror(renderer,resolution){
  const mirror=new T.PerspectiveCamera();
  mirror.layers.set(1);
  const map=new T.WebGLRenderTarget(1,1);
  function render(scene,camera,air,size){
    const {x,y,z}=camera.position;
    const effect=harbourUniforms.quayStrength;
    effect.value=0;
    if(!resolution||air||z> -26||(z> -56&&Math.cos(camera.rotation.y)<-.78))return;
    const scale=Math.min(1,resolution/Math.max(size.width,size.height));
    map.setSize(Math.max(1,Math.floor(size.width*scale)),Math.max(1,Math.floor(size.height*scale)));
    mirror.position.set(x,2*waterline-y,z);
    mirror.rotation.set(-camera.rotation.x,camera.rotation.y,0,'YXZ');
    mirror.projectionMatrix.copy(camera.projectionMatrix);
    mirror.updateMatrixWorld();
    harbourUniforms.quayProjection.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
    const bg=scene.background,shadows=renderer.shadowMap.enabled;
    try{
      scene.background=sky;
      renderer.shadowMap.enabled=false;
      renderer.setRenderTarget(map);
      renderer.render(scene,mirror);
    }finally{
      scene.background=bg;
      renderer.shadowMap.enabled=shadows;
      renderer.setRenderTarget(null);
    }
    harbourUniforms.quayImage.value=map.texture;
    effect.value=T.MathUtils.smoothstep(-z,26,43);
  }
  const sky=new T.Color(0xb1c7d1);
  render.dispose=()=>{
    harbourUniforms.quayImage.value=null;
    harbourUniforms.quayStrength.value=0;
    map.dispose();
  };
  return render;
}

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
  float light=.28+.64*smoothstep(.31,.42,abs(cell.x-.5));
  light*=.75+.25*fract(sin(dot(floor(st/vec2(4.1,3.55)),vec2(15.2,31.9)))*137.);
  light*=.57+.43*smoothstep(.09,.20,cell.y);
  light+=.18*smoothstep(.88,1.,cell.y);
  float wallHeight=16.3+5.51*step(.5,fract(st.x*.034));
  float sky=smoothstep(wallHeight-.3,wallHeight+.3,st.y);
  float haze=smoothstep(32.,100.,travel);
  float lit=mix(.14,.47,smoothstep(-.6,.63,ray.x+ray.z*.39));
  vec3 reflection=mix(vec3(.97,.92,.86)*light*lit,vec3(.39,.44,.48),haze);
  reflection=mix(reflection,vec3(.92,1.,1.06),sky);
  return mix(vec3(.05,.045,.04),reflection,smoothstep(-.6,2.1,hit.y));
}
`;

// 辦公室窗玻璃後方的簡化斗室。從觀察點穿過玻璃向室內投射，
// 按視角先遇到側牆、天花或後牆。所有間隔、窗簾和書架均為示意。
const room=`
#ifdef OFFICE
vec3 behindGlass(vec2 uv,vec3 incident,vec3 n,float phase){
  vec3 along=normalize(vec3(n.z,0.,-n.x)+vec3(.00001,0.,.00001));
  vec2 dir=vec2(dot(incident,along),incident.y)/max(.085,-dot(incident,n));
  vec2 origin=mix(vec2(.147,.157),vec2(.853,.859),uv);
  vec2 distances=(step(vec2(0.),dir)-origin)/(dir+vec2(.00002));
  float farWall=1.24+.97*phase;
  float depth=min(farWall,min(abs(distances.x),abs(distances.y)));
  vec2 at=origin+dir*depth;
  float side=step(abs(distances.x),depth+.001);
  float end=step(farWall,depth+.001);
  vec2 wall=vec2(mix(at.x,depth/farWall,side),at.y);
  vec3 plaster=mix(vec3(.146,.122,.084),vec3(.093,.106,.101),step(.51,phase));
  float lining=1.-smoothstep(.29,.32,wall.y);
  vec3 room=mix(plaster,vec3(.069,.037,.019),lining);
  float shelves=step(.46,fract(phase*4.277))*step(wall.x,.66)*step(.113,wall.x)*step(wall.y,.77);
  float books=fract(wall.y*8.);
  float volume=fract(wall.x*25.+.123*floor(wall.y*8.));
  vec3 binding=mix(vec3(.033,.036,.03),vec3(.128,.060,.026),step(.33,volume));
  room=mix(room,binding*(.5+.42*step(.15,books)),shelves);
  vec2 shade=clamp(min(wall,1.-wall)*8.,0.,1.);
  room*=.66+.34*shade.x*shade.y;
  if(side+end<.5)room=at.y>.5?plaster*.94:vec3(.047,.031,.022);
  room*=.48+.31*(1.-min(depth/farWall,1.));
  // 前景布簾、遮陽捲簾和木百葉各有獨立的分佈。
  vec2 cloth=uv+dir*.046;
  float pleat=.86+.128*sin(cloth.x*72.)+.063*sin(cloth.x*169.);
  float drape=(1.-smoothstep(.121,.156+phase*.23,min(cloth.x,1.-cloth.x)))*step(.53,phase);
  room=mix(room,vec3(.217,.189,.133)*pleat,drape*.82);
  if(phase<.41){
    float endShade=.382+1.363*phase;
    float blind=smoothstep(endShade-.018,endShade,cloth.y);
    float scale=cloth.y*29.;
    float lath=(1.-smoothstep(.55,1.4,fwidth(scale)))*(fract(scale)-.5);
    vec3 clothTone=mix(vec3(.265,.203,.133),vec3(.079,.075,.051),step(.21,phase));
    room=mix(room,clothTone*(.88+.43*lath),blind);
    room*=.991-.256*(1.-smoothstep(.002,.014,abs(cloth.y-endShade)));
  }
  return room;
}
#endif
`;

const weather=`
  #if defined(STONE) || defined(STONE_RING) || defined(TIMBER)
    if(cameraPosition.y<-.55&&surface.y<-.5375)discard;
  #endif
  vec3 n=normalize(facing);
  vec3 ray=normalize(surface-cameraPosition);
  vec3 spec=reflect(ray,n);
  vec3 weights=abs(n);
  vec2 coord=weights.y>.72?surface.xz:vec2(weights.x>weights.z?surface.z:surface.x,surface.y);
  vec4 stain=texture2D(patina,coord*.197);
  vec4 pores=texture2D(patina,coord*.693+vec2(.32,.22));
  vec4 dust=texture2D(patina,coord*.067+vec2(.22,.116));
  vec4 materialSample=texture2D(relief,coord*.79);
  float jointDepth=0.;
  float glossPatch=0.;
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
  float bayLight=1.-inPost*mix(.61,.87,smoothstep(3.1,6.3,surface.y))*smoothstep(.17,2.26,setback)*(1.-smoothstep(18.76,19.36,surface.y));
  float wear=(pores.b-.5)*.3+(pores.a-.5)*.17;
  float shine=pow(clamp(1.-abs(dot(ray,n)),0.,1.),3.);
  #ifdef ROAD
    vec2 road=surface.xz;
    float seam=abs(abs(road.y-9.66)-1.48);
    float nearRail=1.-smoothstep(.08,.28,abs(seam-.54));
    float cobbles=1.-smoothstep(.72,.97,seam+.075*stain.r);
    // 電車路和畢打街採不同方向的車轍。大尺度修補、石屎接縫與微粒各自過濾，
    // 避免遠景的細顆粒被 mipmap 平均後，成條街變成單一色塊。
    float along=(1.-smoothstep(6.,8.1,street))*(1.-smoothstep(89.,94.,road.y));
    along*=max(smoothstep(14.,20.,road.y),1.-smoothstep(1.9,6.,road.y));
    float sideDist=min(abs(road.x-5.5),abs(road.x-mix(19.,20.5,smoothstep(4.,18.,road.y))));
    float gutter=min(abs(road.y-4.5),abs(road.y-17.5));
    gutter=min(gutter,min(abs(road.y-92.11),abs(road.y-102.825)));
    float kerbDist=mix(gutter,sideDist,along);
    float curb=(1.-smoothstep(.04,.627,kerbDist))*max(along,smoothstep(7.,10.,street));
    vec2 st=mix(road.yx,road,along);
    vec4 broad=texture2D(patina,road*.0129);
    vec4 band=texture2D(patina,st*vec2(.077,.013)+broad.ar*.016);
    float patches=stain.r*.16+pores.a*.092+dust.r*.2+band.g*.17+broad.r*.378;
    float run=abs(fract((st.x+.083*band.r-.048*broad.g-1.32)/3.41)-.5);
    float wheel=(1.-smoothstep(.012,.119,abs(run-.221)))*smoothstep(.25,.59,band.r);
    float damp=smoothstep(.548,.696,patches+.094*curb);
    float joint=abs(fract((st.y+(st.x-4.)*.061+broad.g*.12+stain.r*.049)*.19)-.5);
    float splits=(1.-smoothstep(.0003,.004+fwidth(joint),joint))*
      (1.-smoothstep(.006,.024,fwidth(joint)))*smoothstep(.451,.673,band.g);
    float repair=smoothstep(.534,.573,broad.a*.47+broad.r*.36+stain.r*.17);
    vec3 asphalt=mix(vec3(.259,.248,.236),vec3(.193,.187,.182),repair);
    asphalt*=1.047-.14*wheel-.38*splits;
    vec3 gravel=texture2D(patina,road*.312).rgb;
    float flecks=.39*(gravel.b-.5)+.28*(gravel.r-.5);
    glossPatch=clamp(.49*damp+curb*.36+.193*wheel+.176*repair,0.,.823);
    jointDepth=cobbles*(1.-smoothstep(.11,.32,diffuseColor.g))*.57+splits*.26;
    diffuseColor.rgb=mix(asphalt,diffuseColor.rgb*vec3(1.08,1.045,1.01),cobbles*.791);
    diffuseColor.rgb*=clamp(1.+1.12*(patches-.5)+.27*(stain.b-.5)+flecks+
      .27*(band.g-.5)-nearRail*.224-.322*curb-.09*damp,.215,1.68);
    vec3 flatRay=reflect(ray,normalize(n+vec3(stain.r-.5,0.,stain.a-.5)*.145));
    vec3 glint=windows(surface,flatRay,pores.ga-.5);
    float trackWear=exp(-pow(abs(seam-.54)*7.,2.));
    totalEmissiveRadiance+=glint*(.012+.086*damp+.037*trackWear)*shine;
  #elif defined(BRICK)
    vec2 coursing=(coord+.0018*vec2(stain.r,pores.r))/vec2(.231,.078);
    coursing.x+=.5*mod(floor(coursing.y),2.);
    vec2 joints=min(fract(coursing),1.-fract(coursing));
    float visible=1.-smoothstep(.5,2.5,fwidth(coursing.y));
    float lime=(1.-smoothstep(.024,.098,min(joints.x*2.8,joints.y)))*visible;
    jointDepth=lime;
    float shade=fract(sin(dot(floor(coursing),vec2(33.1,11.7)))*2178.443);
    diffuseColor.rgb=mix(diffuseColor.rgb*(.93+.32*(shade-.5)*visible),vec3(.503,.413,.322),.58*lime);
    float lip=(smoothstep(.85,.954,fract(coursing.y))-smoothstep(.955,1.,fract(coursing.y)))*visible;
    diffuseColor.rgb*=bayLight*clamp(1.-.57*dirt+.83*wear-.19*lip,.54,1.22);
  #elif defined(CERAMIC)
    bool floorTile=weights.y>.72;
    vec2 unit=floorTile?vec2(.24667):vec2(.1524,.0762);
    vec2 tileUV=(coord-vec2(.002,.165))/unit;
    vec2 joint=min(fract(tileUV),1.-fract(tileUV))*unit;
    float seam=min(joint.x,joint.y);
    float detail=1.-smoothstep(.01,.065,length(fwidth(coord)));
    jointDepth=detail*(1.-smoothstep(.0008,.0035,seam));
    float tileValue=fract(sin(dot(floor(tileUV),vec2(51.1,39.72)))*43123.56);
    diffuseColor.rgb*=1.+(.16*tileValue-.08)*detail-.19*dirt;
    if(floorTile){
      float strip=abs(max(surface.x,surface.z)-.81);
      float edgeBand=smoothstep(.656,.673,strip)-smoothstep(.747,.756,strip);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.122,.097,.064),edgeBand);
      diffuseColor.rgb*=.86+.17*stain.r+.11*pores.a;
      glossPatch=.45-.26*jointDepth;
    }else{
      diffuseColor.rgb*=1.-.47*smoothstep(1.126,1.147,surface.y);
      glossPatch=.63-.41*jointDepth;
    }
    diffuseColor.rgb*=1.-.46*jointDepth;
    totalEmissiveRadiance+=vec3(.039,.042,.04)*shine*(1.-jointDepth);
  #elif defined(WALK)
    jointDepth=(1.-smoothstep(.1,.42,diffuseColor.g))*.78;
    float slabShade=texture2D(patina,coord*.029).r;
    float edgeSoil=smoothstep(.51,.72,slabShade*.61+stain.g*.39);
    float passage=min(abs(street-12.),abs(street-9.8));
    float scuffs=smoothstep(.49,.69,pores.r*.36+stain.r*.64)*(1.-smoothstep(.31,1.42,passage));
    diffuseColor.rgb*=clamp(.965-dirt*.57-underArcade*.238+wear*.83+
      .46*(slabShade-.5)-.129*edgeSoil+.103*scuffs-.114*jointDepth,.44,1.346);
  #elif defined(SHOP_GLASS)
    vec3 refl=windows(surface,spec,(stain.ra-.5)*.71);
    float sky=smoothstep(.04,.4,spec.y);
    refl=mix(refl,vec3(.638,.773,.905),sky);
    float grime=clamp(.21-stain.g*.17+.062*stain.b,.06,.269);
    diffuseColor.a=clamp(.064+shine*.382+.51*grime+.135*edge,.097,.529);
    diffuseColor.rgb*=.095;
    totalEmissiveRadiance=refl*(.576+.17*stain.r)+.035*dust.rrr;
  #elif defined(OFFICE)
    vec3 refl=windows(surface,spec,(stain.ra-.5)*.84);
    refl=mix(refl,vec3(.59,.741,.851),smoothstep(.08,.38,spec.y));
    vec3 interior=behindGlass(edgeUV,ray,n,variation);
    float glassStrength=.082+.426*shine+.061*variation;
    float occluded=(.75+.25*smoothstep(.01,.439,edgeUV.y))*(1.-.39*edge);
    float grime=.85+.205*stain.r+.156*(dust.r-.5)+.054*(pores.g-.5);
    diffuseColor.rgb*=.12+.14*variation;
    totalEmissiveRadiance+=(interior*(1.-glassStrength)+refl*glassStrength)*grime*occluded;
  #elif defined(PANE)
    vec3 refl=windows(surface,spec,vec2(stain.r-.5,pores.r-.5));
    float amount=.16+shine*.42+.15*variation;
    vec2 skylight=vec2(smoothstep(.05,.61,spec.y),smoothstep(-.17,.29,spec.y));
    refl=mix(refl,vec3(.56,.76,.96)*(.92+.15*stain.r),skylight.x);
    float curtain=step(.77,variation)*smoothstep(.18,.25,min(rim.x,rim.y)+.09*stain.g);
    diffuseColor.rgb+=vec3(.175,.14,.091)*curtain*(.68+.32*sin(coord.x*54.));
    float shadeLine=smoothstep(.12,.71,edgeUV.y);
    float glassPane=step(.07,min(rim.x,rim.y));
    refl*=mix(.49,1.04,shadeLine)*mix(.7,1.,glassPane);
    if(inPost>.5&&surface.y<5.&&setback>1.9){
      amount+=.31;
      refl+=vec3(.107,.141,.162)*smoothstep(.1,.72,edgeUV.y);
    }
    diffuseColor.rgb*=(.34+.48*variation)*bayLight;
    totalEmissiveRadiance+=refl*bayLight*amount*(.64+.66*stain.r)*(1.-.65*edge);
    diffuseColor.rgb+=.014*bayLight*(stain.a+.5*pores.g);
  #elif defined(HILLSIDE)
    vec2 slopeCoord=surface.xz+vec2(.076,.51)*surface.y;
    vec4 trees=texture2D(patina,slopeCoord*.021);
    vec4 brush=texture2D(patina,slopeCoord*.103);
    float bare=smoothstep(.49,.77,trees.r+.58*(brush.a-.5));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.29,.236,.148),.34*bare);
    diffuseColor.rgb*=.83+.69*(trees.r-.5)+.47*(brush.r-.5);
  #elif defined(SEA)
    // 交叉短浪與長湧。以反射視線分開岸影、山影和天空，近岸可見少量白沫。
    vec2 uvSea=surface.xz;
    vec4 swell=texture2D(patina,uvSea*vec2(.017,.058));
    vec2 chop=texture2D(patina,uvSea*vec2(.062,.224)+swell.ra*.062).ra-.5;
    vec2 wave=chop*vec2(.32,.38)+(swell.gr-.5)*vec2(.19,.42);
    wave+=vec2(.012,.026)*sin(uvSea.yx*vec2(8.1,2.2)+swell.r*9.);
    wave*=1.-.59*smoothstep(12.,92.,length(surface-cameraPosition));
    vec3 rn=normalize(n+vec3(wave.x,0.,wave.y));
    vec3 reflected=reflect(ray,rn);
    float fresnel=.055+.83*pow(1.-clamp(dot(-ray,rn),0.,1.),4.);
    float waterSky=smoothstep(.035,.16,reflected.y+.15*(swell.a-.5));
    vec3 watery=mix(vec3(.025,.064,.063),vec3(.044,.109,.118),swell.r);
    vec3 coast=mix(vec3(.057,.109,.118),vec3(.36,.51,.62),waterSky);
    float pierDist=max(abs(uvSea.x-13.)-6.1,abs(uvSea.y+107.46)-30.48);
    float shore=min(pierDist,-uvSea.y-65.);
    float quay=1.-smoothstep(.0,3.2,shore+wave.y*4.);
    float sparkle=pow(max(0.,dot(reflected,normalize(vec3(.621,.368,-.69)))),430.);
    if(quayStrength>.0){
      vec4 screen=quayProjection*vec4(surface,1.);
      vec2 at=.5+.5*screen.xy/max(.001,screen.w);
      vec2 offset=wave*vec2(.059,.194)+chop*.026;
      vec2 margin=min(at,1.-at);
      float fade=quayStrength*smoothstep(.0,.072,min(margin.x,margin.y));
      vec3 mirrored=texture2D(quayImage,clamp(at+offset,.001,.999)).rgb;
      coast=mix(coast,mirrored*vec3(.78,.88,.91),fade);
      fresnel=mix(fresnel,.37+.52*fresnel,fade);
      watery*=1.-fade*.45;
    }
    diffuseColor.rgb=watery*(1.-.42*quay);
    totalEmissiveRadiance=coast*fresnel*(.69+.41*swell.g)*(1.-.78*quay);
    totalEmissiveRadiance+=vec3(.94,.87,.68)*min(.45,sparkle*.91);
    totalEmissiveRadiance+=vec3(.35,.44,.41)*smoothstep(.61,.89,pores.a)*quay*.3;
  #elif defined(TIMBER)
    vec4 fibres=texture2D(patina,coord*vec2(2.05,.197));
    diffuseColor.rgb*=clamp(.96+.57*(fibres.g-.5)+.24*(fibres.b-.5)-.25*groundLevel-.15*dirt,.46,1.35)*bayLight;
  #elif defined(CLOTH)
    vec2 weave=coord*vec2(4.1,2.8);
    float thread=texture2D(patina,weave).b;
    diffuseColor.rgb*=bayLight*(.97+.11*(thread-.5));
  #elif defined(SKIN)
    diffuseColor.rgb*=bayLight;
    totalEmissiveRadiance+=diffuseColor.rgb*vec3(.047,.026,.013);
  #elif defined(LAMP)
    totalEmissiveRadiance=vec3(.85,.72,.51);
  #elif defined(LETTERING)
    diffuseColor.rgb*=clamp(.91-dirt*.65+wear*1.3-edge*.15,.31,1.12);
  #else
    float stone=smoothstep(.24,.58,diffuseColor.g)*smoothstep(7.45,7.96,street);
    float streak=clamp((.46-stain.g)*1.24+(.48-dust.r)*.96,0.,.39);
    float aged=clamp(1.-dirt*.34+wear*.64+(.5-variation)*.065-groundLevel*.114-edge*.05-streak*stone*.42,.53,1.17);
    float accumulated=underArcade*.29;
    float wash=smoothstep(.54,.76,stain.g+.11*dust.r)*(.18+.82*groundLevel);
    aged*=1.-stone*(.22*wash+.084*groundLevel);
    diffuseColor.rgb*=mix(vec3(1.),vec3(.94,.91,.85),stone*groundLevel);
    float soot=1.-smoothstep(0.,.88,mod(4.99-surface.y,3.55));
    aged*=1.-stone*(.03*soot+.054*edge);
    float fleck=texture2D(patina,coord*1.06).b;
    float drips=clamp((.44-texture2D(patina,coord*vec2(.956,.35)).g)*1.32,0.,.32);
    float minerals=1.+.24*(fleck-.5)+.18*(pores.a-.5)-.32*drips;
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

const mappedNormal=`
  #if defined(SEA)
    normal=normalize(mat3(viewMatrix)*rn);
  #elif !defined(SKIN) && !defined(CLOTH) && !defined(HILLSIDE) && !defined(PANE) && !defined(OFFICE) && !defined(SHOP_GLASS) && !defined(LAMP) && !defined(LETTERING)
    // 以立面實際方向解讀世界座標紋理，避免大牆、窗框用相同的拉伸 UV。
    vec3 uAxis=weights.y>.72?vec3(1,0,0):(weights.x>weights.z?vec3(0,0,1):vec3(1,0,0));
    vec3 vAxis=weights.y>.72?vec3(0,0,1):vec3(0,1,0);
    vec2 dp=materialSample.rg*2.-1.;
    vec3 bump=(uAxis*dp.x+vAxis*dp.y)*.41;
    vec3 du=dFdx(surface),dv=dFdy(surface);
    vec3 c1=cross(dv,n),c2=cross(n,du);
    float det=dot(du,c1);
    float strength=.003*(1.-smoothstep(.015,.056,length(du)+length(dv)));
    bump+=strength*(c1*dFdx(jointDepth)+c2*dFdy(jointDepth))*sign(det)/max(.000001,abs(det));
    normal=normalize(normal+mat3(viewMatrix)*(bump-n*dot(n,bump)));
  #endif
`;

export function finishSurface(kind='STONE',map=null){
  const metal=kind==='RAIL'||kind==='METAL';
  const roughness=kind==='PANE'||kind==='OFFICE'?.16:kind==='SEA'?.41:metal?.46:kind==='TIMBER'?.68:.86;
  const mat=new T.MeshStandardMaterial({map,roughness,metalness:metal?.54:0});
  if(kind==='SHOP_GLASS'){mat.transparent=true;mat.depthWrite=false;mat.roughness=.2}
  mat.defines={...mat.defines,[kind]:1};
  mat.onBeforeCompile=shader=>{
    shader.uniforms.patina={value:grain};
    shader.uniforms.relief={value:relief};
    if(kind==='SEA'){
      Object.assign(shader.uniforms,harbourUniforms);
      shader.fragmentShader='uniform sampler2D quayImage; uniform mat4 quayProjection; uniform float quayStrength;\n'+shader.fragmentShader;
    }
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
    shader.fragmentShader=common+'uniform sampler2D patina,relief;\n'+reflection+room+shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+weather)
      .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+mappedNormal)
      .replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor*(.55+.58*materialSample.b)-glossPatch*.59,.09,1.);
      `)
      .replace('#include <aomap_fragment>',`
        #include <aomap_fragment>
        reflectedLight.indirectDiffuse*=mix(.58,1.,materialSample.a)*(1.-.18*jointDepth);
      `);
  };
  return mat;
}

// A single full-screen pass combines small-radius contact shading, highlight
// diffusion, print density and stable silver-grain/noise in screen space.
export function makeCamera(renderer,profile){
  const mirror=harbourMirror(renderer,profile.reflection);
  const depth=new T.DepthTexture(1,1,T.UnsignedIntType);
  const target=new T.WebGLRenderTarget(1,1,{depthTexture:depth,samples:Math.min(profile.samples,renderer.capabilities.maxSamples)});
  target.texture.colorSpace=T.SRGBColorSpace;
  const uniforms={
    film:{value:1},picture:{value:target.texture},depth:{value:depth},
    pixel:{value:new T.Vector2()},range:{value:new T.Vector2()},aerial:{value:0},rotateOutput:{value:false}
  };
  const screen=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1);
  screen.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    defines:{AO_SAMPLES:profile.ao},uniforms,depthWrite:false,depthTest:false,
    vertexShader:`varying vec2 v;uniform bool rotateOutput;void main(){v=rotateOutput?vec2(uv.y,1.-uv.x):uv;gl_Position=vec4(position.xy,0.,1.);}`,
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
        #if AO_SAMPLES > 0
        for(int i=0;i<AO_SAMPLES;i++){
          float t=(float(i)+.35)/float(AO_SAMPLES);
          float radius=1.45+t*t*limit;
          ao+=occlusion(dir*radius*pixel,z,max(.05,z*pixel.y*radius*2.75));
          dir=mat2(.362,-.932,.932,.362)*dir;
        }
        #endif
        vec3 glow=vec3(0.);
        vec3 adjacent=vec3(0.);
        #if AO_SAMPLES > 0
        for(int i=0;i<4;i++){
          dir=vec2(-dir.y,dir.x);
          adjacent+=texture2D(picture,v+dir*pixel*.86).rgb;
          glow+=texture2D(picture,v+dir*pixel*3.8).rgb;
        }
        adjacent*=.25;glow*=.25;
        color=mix(color,adjacent,.125);
        #endif
        color*=1.-min(.52,.124*ao)*(1.-smoothstep(35.,105.,z)*(1.-aerial));
        color+=.079*max(vec3(0.),glow-.44);
        vec2 centered=v-.5;
        float falloff=dot(centered,centered);
        color*=1.02-.12*falloff;
        // Photographic toe, midtone contrast and shoulder, then light warm toning.
        float luma=gray(color);
        float density=pow(max(.00001,luma),.502);
        float tone=.028+.948*smoothstep(.036,.901,density);
        vec3 silver=vec3(tone)*vec3(1.003,1.002,.995)+vec3(.001,.001,0.);
        vec3 dye=mix(vec3(luma),color,.94);
        dye=pow(max(dye,vec3(.0001)),vec3(.476));
        dye=.014+.977*smoothstep(vec3(-.09),vec3(1.115),dye);
        float grain=(seed+hash(p*1.64+11.)+hash(p*.84+1.56)-1.5);
        vec3 result=mix(dye,silver,film);
        result+=grain*mix(.008,.019,film)*(.62+.44*sin(tone*3.14159));
        if(aerial>.5 && color.r>.61 && color.g<.75 && color.b<.22)result=mix(result,vec3(1.,.8,.36),.9);
        gl_FragColor=vec4(result,1.);
      }`
  })));
  const expose=(scene,camera,mono,air,size)=>{
    mirror(scene,camera,air,size);
    target.setSize(size.width,size.height);
    uniforms.rotateOutput.value=size.rotate;
    uniforms.film.value=mono?1:0;
    uniforms.aerial.value=air?1:0;
    uniforms.pixel.value.set(1/size.width,1/size.height);uniforms.range.value.set(camera.near,camera.far);
    renderer.setRenderTarget(target);renderer.render(scene,camera);
    renderer.setRenderTarget(null);renderer.render(screen,ortho);
  };
  expose.dispose=()=>{
    mirror.dispose();target.dispose();depth.dispose();
    screen.children[0].geometry.dispose();screen.children[0].material.dispose();
  };
  return expose;
}
