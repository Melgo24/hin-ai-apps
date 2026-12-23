import * as T from 'three';
import {graphics,profiles,chooseQuality,bufferScale,adaptiveScale,fallback} from './quality.js';
import {makeCamera} from './photo.js';
import {buildCity} from './city.js';

const $=id=>document.getElementById(id);
const canvas=$('view'), guide=$('guide'), PI=Math.PI;
function init(){
  const gl=graphics(canvas);
  if(!gl||gl.isContextLost())return fallback('瀏覽器未能啟動 WebGL 2。可先睇街景截圖，開啟硬件加速後再試。');
  const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:false});
  const mobile=matchMedia('(pointer: coarse)').matches;
  const limit=Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE),gl.getParameter(gl.MAX_RENDERBUFFER_SIZE));
  const query=new URLSearchParams(location.search);
  let pref=query.get('quality');
  try{pref=pref||localStorage.getItem('central1930.quality')}catch{}
  let quality=chooseQuality(pref,mobile,limit);
  let profile=profiles[quality],expose=makeCamera(renderer,profile);
  let mono=false, comparing=false;
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(58,1,.065,390);
  scene.background=new T.Color(0xf9ead2);
  scene.fog=new T.FogExp2(0xbfd1df,.0039);
  const sky=new T.Mesh(new T.SphereGeometry(295,40,24),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    vertexShader:`varying vec3 dir;
      void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 dir;
      float random(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.54);}
      float noise(vec2 p){vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
        return mix(mix(random(a),random(a+vec2(1,0)),b.x),mix(random(a+vec2(0,1)),random(a+vec2(1,1)),b.x),b.y);}
      void main(){vec3 d=normalize(dir);
        float v=smoothstep(0.,.72,max(d.y,0.));
        vec3 color=mix(vec3(.94,.958,.952),vec3(.34,.596,.846),sqrt(v));
        vec2 uv=d.xz/max(.06,d.y)*2.8;
        float n=.5*noise(uv)+.28*noise(uv*2.4)+.14*noise(uv*5.)+.08*noise(uv*11.);
        n+=.042*noise(uv*23.3)+.021*noise(uv*47.);
        color=mix(color,mix(vec3(.786,.82,.85),vec3(1.,.995,.97),smoothstep(.545,.72,n)),smoothstep(.53,.71,n)*.86*smoothstep(.02,.23,d.y));
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`
  }));scene.add(sky);
  scene.add(new T.HemisphereLight(0xe5f0ff,0xf6daba,1.43));
  const sun=new T.DirectionalLight(0xfff1d9,3.49);
  sun.position.set(51,99,63);sun.castShadow=true;scene.add(sun);
  const shadow=sun.shadow;
  shadow.mapSize.set(profile.shadow,profile.shadow);
  Object.assign(shadow.camera,{left:-102,right:102,bottom:-105,top:107,near:1,far:315});
  shadow.camera.updateProjectionMatrix();shadow.bias=-.00012;shadow.normalBias=.027;
  const {blockers:obstacles,setPeople,sidewalk,updateDetail}=buildCity(scene);
  const viewpoints=[
    ['chater',13.48,10.37,-1.251,.288,1.059,'遮打道口','CHATER ROAD','於仁行與亞歷山大行'],
    ['south',12.32,7.178,PI+.004,.195,1.45,'畢打街南望','PEDDER STREET','皇后大道中方向 · 亞細亞行圓頂'],
    ['pedder',21.77,48.781,2.103,.526,.81,'畢打行','PEDDER BUILDING','畢打街 12 號 · 三開間立面'],
    ['queens',11.51,59.741,-3.107,.321,1,'皇后大道中','QUEEN’S ROAD CENTRAL','華人行、香港大酒店南翼與亞細亞行'],
    ['china',27.51,100.12,1.013,.398,1.03,'華人行','CHINA BUILDING','街角商舖與騎樓'],
    ['hotel',4.946,99.61,-.962,.403,.924,'香港大酒店','HONGKONG HOTEL','南翼 · 向北望畢打街'],
    ['union',10.9,42.3,0,.239,1,'畢打街北望','PEDDER STREET','向北望郵政總局、於仁行及卜公碼頭'],
    ['gloucester',13.6,-25.25,PI,.332,1,'德輔道中','DES VOEUX ROAD','告羅士打行鐘樓及怡和大廈'],
    ['jardine',21.432,11.65,2.279,.303,1.1,'怡和大廈','JARDINE HOUSE','向西南望花崗石拱廊'],
    ['pier',12.57,-38.36,0,.084,1.54,'卜公碼頭','BLAKE PIER','昔日海岸線'],
    ['detail',17.8,14.72,.807,.483,1,'郵政總局','GENERAL POST OFFICE','東南角樓 · 可放大細看石拱'],
    ['start',36.955,15.307,3*PI/8,0,1,'畢打街','PEDDER STREET','郵政總局原相取景點']
  ];
  const clockView=['clock',3.935,-35.8,-2.739,.512,1.92,'告羅士打行鐘樓','GLOUCESTER BUILDING','十呎鐘面 · 斜頂鐘樓'];
  const places=[
    ['第三代郵政總局',-16,23,-18,'detail'],['亞歷山大行',61,25,-1,'chater'],
    ['畢打行',-4,36,60.5,'pedder'],['亞細亞行',13,42,108,'queens'],
    ['於仁行',40,28,-21,'union'],['告羅士打行',30.25,45,27.25,'clock'],
    ['怡和大廈',-14,20,31,'jardine'],['華人行',-13,31,84,'china'],
    ['香港大酒店南翼',38,26,78,'hotel'],['卜公碼頭',13,7,-75,'pier']
  ].map(([name,x,y,z,key])=>{
    const tag=document.createElement('button');tag.textContent=name;tag.className='landmark';tag.title='前往'+name;
    tag.onclick=()=>jump(key);
    $('atlas').appendChild(tag);return [tag,new T.Vector3(x,y,z)];
  });
  function positionTags(){
    camera.updateMatrixWorld();
    const occupied=[];
    for(const [tag,point] of places){
      const p=point.clone().project(camera);
      const x=(1+p.x)*innerWidth*.5,y=(1-p.y)*innerHeight*.5;
      const r=tag.textContent.length*(innerWidth<610?6.5:7.6)+12;
      tag.hidden=p.z>1||p.z< -1||y<105||y>innerHeight-132||x<r+5||x>innerWidth-r-5||
        occupied.some(([cx,cy,w])=>Math.abs(x-cx)<r+w+5&&Math.abs(y-cy)<44);
      if(!tag.hidden){occupied.push([x,y,r]);tag.style.left=x+'px';tag.style.top=y+'px'}
    }
  }
  const marker=new T.Group();
  marker.renderOrder=3;
  const pin=new T.Mesh(new T.ConeGeometry(.96,3.4,16),new T.MeshBasicMaterial({color:0xf4b348,depthTest:false}));
  pin.rotation.z=PI;pin.position.y=3.55;marker.add(pin);
  const dot=new T.Mesh(new T.SphereGeometry(1.13,18,12),new T.MeshBasicMaterial({color:0xffce74,depthTest:false}));
  dot.position.y=5.27;dot.renderOrder=4;marker.add(dot);scene.add(marker);
  const aerialBackground=new T.Color(0x2b4a4b);
  const eye=new T.Vector3(),start=new T.Vector3(36.955,1.65,15.307);
  const photoAngle=3*PI/8;
  let shift=1, saved=null, lens=1;
  const photo=$('archive');
  function alignCamera(){
    const aspect=innerWidth/innerHeight;
    camera.aspect=aspect;
    const match=comparing?Math.min(innerHeight*.85/1155,innerWidth*.98/889):Math.min(innerHeight*.86/1155,innerWidth*1.55/889);
    const focal=match*1264;
    const normal=innerHeight/(2*Math.tan((aspect<1?70:56)*PI/360));
    const weight=air?0:shift;
    camera.fov=Math.atan(innerHeight/(2*(air?1:lens)*(normal+(focal-normal)*weight)))*360/PI;
    camera.updateProjectionMatrix();
    if(weight>0){
      const offsetX=comparing?-35*match:-(aspect>1?.117:.035)*innerWidth;
      const offsetY=378.5*match;
      camera.projectionMatrix.elements[8]=-2*offsetX*weight/innerWidth;
      camera.projectionMatrix.elements[9]=2*offsetY*weight/innerHeight;
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    }
    if(comparing){
      photo.style.width=(match*889)+'px';photo.style.height=(match*1155)+'px';
    }
  }
  let heading=0,pitch=0,air=false,azimuth=0,elevation=0,radius=0,zoom=1;
  const keys=new Set(),joystick=new T.Vector2(),pointers=new Map(), target=new T.Vector3(13,5,26.5);
  let dirty=true,baseRatio=1,scale=1,activeScale=1,paused=false,failed=false,restoreTimer;
  let frames=0,lastFPS=0,prev=0,lastChange=0;
  function changeQuality(key,save=false,restored=false){
    quality=chooseQuality(key,mobile,limit);profile=profiles[quality];
    $('quality').value=quality;
    canvas.dataset.quality=quality;
    if(save)try{localStorage.setItem('central1930.quality',quality)}catch{}
    // 斷線已釋放所有舊 GPU 物件。新 context 不可再嘗試逐件刪除。
    if(!restored)expose.dispose();
    expose=makeCamera(renderer,profile);
    if(shadow.map&&!restored)shadow.map.dispose();
    shadow.map=null;
    shadow.mapSize.set(profile.shadow,profile.shadow);
    renderer.shadowMap.needsUpdate=true;
    frames=lastFPS=0;scale=activeScale=1;
    resize();
  }
  $('quality').value=canvas.dataset.quality=quality;
  $('quality').onchange=e=>changeQuality(e.target.value,true);
  $('metrics').onchange=e=>document.body.classList.toggle('metrics',e.target.checked);
  function outputSize(){
    if(Math.abs(renderer.getPixelRatio()-baseRatio*activeScale)>1e-6)renderer.setPixelRatio(baseRatio*activeScale);
    $('resolution').textContent=canvas.width+' × '+canvas.height+'　陰影 '+profile.shadow+'　WebGL 2';
    dirty=true;
  }
  const locked=()=>document.pointerLockElement===canvas;
  function resize(){
    if(air)redrawCamera();else alignCamera();
    baseRatio=bufferScale(profile,innerWidth,innerHeight,devicePixelRatio,limit);
    renderer.setDrawingBufferSize(innerWidth,innerHeight,baseRatio*activeScale);
    outputSize();
  }
  window.addEventListener('resize',resize);resize();
  function redrawCamera(){
    dirty=true;
    alignCamera();
    if(air){
      const v=T.MathUtils.degToRad(camera.fov/2);
      radius=zoom*Math.max(72,48/Math.tan(v),Math.min(120,36/(Math.tan(v)*camera.aspect)));
      camera.position.setFromSphericalCoords(Math.min(286,Math.max(28,24/Math.sin(elevation),radius)),PI/2-elevation,azimuth).add(target);
      camera.lookAt(target);positionTags();
      scene.fog.density=.0023;
    }else{
      camera.position.copy(eye);camera.rotation.set(pitch,heading,0,'YXZ');
      scene.fog.density=.0039;
    }
    sky.position.copy(camera.position);$('dial').style.transform='rotate('+(air?azimuth:heading)+'rad)';
  }
  let toastTimeout;
  function say(text){
    const t=$('toast');t.textContent=text;t.style.opacity='1';
    clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>t.style.opacity='0',1900);
  }
  function hints(){
    $('tips').innerHTML=air?
      '<span class="key">拖曳旋轉</span>滾輪縮放<span class="key">點地標或路面落街</span>':
      '<span class="key"><kbd>W A S D</kbd> 行走</span><span class="key"><svg viewBox="0 0 24 24"><rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 2v7M5 10h14"/></svg>'+(locked()?'移動環視':'拖曳環視')+'</span>'+(locked()?'<span class="key"><kbd>Esc</kbd> 解除</span>':'<span class="key">滾輪放大</span>');
    $('mobileTips').textContent=air?'拖曳旋轉 · 雙指縮放 · 點地標或路面落街':'左手行走 · 右手轉向 · 雙指縮放';
  }
  function changeView(a){
    if(locked())document.exitPointerLock();
    clearInput();air=a;

    sky.visible=!air;scene.background=air?aerialBackground:new T.Color(0xf9ead2);
    marker.visible=air;marker.position.set(eye.x,0,eye.z);
    document.body.classList.toggle('bird',air);
    $('air').setAttribute('aria-pressed',air);$('walk').setAttribute('aria-pressed',!air);
    if(air){azimuth=.183;elevation=1.137;zoom=innerWidth>innerHeight?2.61:2.69}
    redrawCamera();hints();
  }
  function reset(){
    nextPoint=0;eye.copy(start);heading=photoAngle;pitch=0;shift=1;lens=1;place('畢打街','PEDDER STREET');changeView(false);
  }
  const pad=.32;
  function free(x,z){
    const grade=Math.tan(.49);
    const pedder=x>2.06&&x<23&&z>-62&&z<104.25;
    const queens=x>-32&&x<53&&z>90.61&&z<104.27;
    const desVoeux=x>-50&&x<85&&z>2.09&&z<19.37;
    const chater=x>25.8&&x<81&&z>4.04-grade*(x-25.81)&&z<9.04-grade*(x-25.81);
    if(!(pedder||queens||desVoeux||chater))return false;
    if(x>=25.81&&z<4.04-grade*(x-25.81))return false;
    if(x>=48.02&&z<4.99&&z>-3.51-grade*Math.max(0,x-50.7))return false;
    return !obstacles.some(([x1,z1,x2,z2])=>x>x1-pad&&x<x2+pad&&z>z1-pad&&z<z2+pad);
  }
  function move(dx,dz){
    if(free(eye.x+dx,eye.z))eye.x+=dx;
    if(free(eye.x,eye.z+dz))eye.z+=dz;
  }
  function land(x,y){
    const ray=new T.Raycaster();
    ray.setFromCamera(new T.Vector2(x/innerWidth*2-1,1-y/innerHeight*2),camera);
    const p=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),new T.Vector3());
    if(p){
      for(let r=0;r<=2.5;r+=.15)for(let j=0;j<18;j++){
        const X=p.x+r*Math.cos(j*PI/9),Z=p.z+r*Math.sin(j*PI/9);
        if(free(X,Z)){
          eye.set(X,1.65,Z);heading=Math.atan2(X,Z);shift=0;pitch=.16;lens=1;
          place(...localName(X,Z));
          changeView(false);return;
        }
      }
    }
    say('請點選畢打街或德輔道中的路面');
  }
  function turn(x,y,sensitivity){
    if(air){
      azimuth-=x*sensitivity;elevation=T.MathUtils.clamp(elevation+y*sensitivity,.22,1.54);
    }else{
      heading-=x*sensitivity;pitch=T.MathUtils.clamp(pitch-y*sensitivity,-1.31,1.43);
    }
    redrawCamera();
  }
  function zoomBy(factor){if(!air){lens=T.MathUtils.clamp(lens/factor,.78,3.25);redrawCamera();return}zoom=T.MathUtils.clamp(zoom*factor,.3,3.12);redrawCamera()}
  function clearInput(){
    keys.clear();pointers.clear();joystick.set(0,0);$('stick').firstElementChild.style.transform='';
  }
  function toggleHelp(){
    if(guide.open){guide.close();return}
    if(locked())document.exitPointerLock();
    clearInput();guide.showModal();
  }
  function full(){
    const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
    p.catch(()=>say('瀏覽器未能進入全螢幕'));
  }
  if(!document.fullscreenEnabled)$('full').style.display='none';
  function toggleFilm(){
    mono=!mono;
    $('film').setAttribute('aria-pressed',String(mono));
    $('filmLabel').textContent=mono?'黑白':'彩色';
    $('film').title=mono?'切換至彩色 (C)':'切換至黑白 (C)';
    dirty=true;
  }
  function showArchive(){
    if(comparing)return;
    saved={clean:document.body.classList.contains('clean'),eye:eye.clone(),heading,pitch,shift,air,azimuth,elevation,zoom,mono,lens,nextPoint,cn:$('here').textContent,en:$('hereEn').textContent};
    comparing=true;mono=true;document.body.classList.remove('clean');document.body.classList.add('compare');
    const img=photo.querySelector('img');
    if(!img.hasAttribute('src'))img.src='./dist/pedder-reference.webp';
    reset();$('split').focus();
  }
  function closeArchive(){
    if(!comparing)return;
    comparing=false;document.body.classList.remove('compare');
    document.body.classList.toggle('clean',saved.clean);
    eye.copy(saved.eye);({heading,pitch,shift,mono,lens,nextPoint}=saved);place(saved.cn,saved.en);changeView(saved.air);
    ({azimuth,elevation,zoom}=saved);redrawCamera();canvas.focus();
  }
  $('people').onchange=()=>{
    const visible=$('people').checked;
    setPeople(visible);
    if(visible&&!free(eye.x,eye.z)){
      // When people are restored, step out of any overlapping footprint.
      outer:for(let r=.1;r<=2;r+=.1)for(let i=0;i<24;i++){
        const x=eye.x+r*Math.cos(i*PI/12),z=eye.z+r*Math.sin(i*PI/12);
        if(free(x,z)){eye.x=x;eye.z=z;break outer}
      }
    }
    renderer.shadowMap.needsUpdate=true;redrawCamera();
    if(!guide.open)say(visible?'已顯示行人':'已隱藏行人');
  };
  $('compare').onclick=showArchive;
  $('return').onclick=closeArchive;
  $('split').oninput=e=>photo.style.setProperty('--cut',e.target.value+'%');
  $('film').onclick=toggleFilm;
  $('clean').onclick=()=>document.body.classList.toggle('clean');
  $('full').onclick=full;
  document.addEventListener('fullscreenchange',()=>{$('full').title=document.fullscreenElement?'退出全螢幕 (F)':'全螢幕 (F)'});
  $('reset').onclick=()=>{reset();say('已返回起點')};
  $('help').onclick=$('close').onclick=$('go').onclick=toggleHelp;
  guide.addEventListener('click',e=>{const b=guide.getBoundingClientRect();if(e.target===guide&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))guide.close()});
  $('walk').onclick=()=>{changeView(false);canvas.focus()};
  function place(cn,en){$('here').textContent=cn;$('hereEn').textContent=en}
  function localName(x,z){
    if(z>91.45)return ['皇后大道中','QUEEN’S ROAD CENTRAL'];
    if(x>29&&z<5.6)return ['遮打道','CHATER ROAD'];
    if((x<4||x>22)&&z>4.2&&z<19.92)return ['德輔道中','DES VOEUX ROAD'];
    return ['畢打街','PEDDER STREET'];
  }
  let nextPoint=0;
  function jump(key,announce=true){
    const index=viewpoints.findIndex(v=>v[0]===key);
    if(index<0&&key!=='clock')return;
    const [,x,z,yaw,tilt,power,cn,en,caption]=index<0?clockView:viewpoints[index];
    if(guide.open)guide.close();
    if(key==='start')reset();
    else{
      shift=0;eye.set(x,sidewalk(x,z)?1.782:1.65,z);heading=yaw;pitch=tilt;lens=power;
      place(cn,en);changeView(false);
    }
    nextPoint=(index+1)%viewpoints.length;
    if(announce)say(caption);canvas.focus();
  }
  for(const [key,,,,,,cn] of [...viewpoints,clockView]){
    const b=document.createElement('button');b.textContent=cn;b.onclick=()=>jump(key);
    $('scenes').appendChild(b);
  }
  $('stops').onclick=()=>jump(viewpoints[nextPoint][0]);
  $('air').onclick=()=>{changeView(true);canvas.focus()};
  $('compass').onclick=()=>{azimuth=heading=shift=0;pitch=.09;redrawCamera();say('已面向場景北方')};
  window.addEventListener('blur',clearInput);
  document.addEventListener('visibilitychange',clearInput);
  document.addEventListener('keydown',e=>{
    if(failed||paused||e.metaKey||e.ctrlKey||e.altKey)return;
    if(e.target.tagName==='SELECT')return;
    if(!comparing&&e.code==='KeyH'&&!e.repeat)toggleHelp();
    if(comparing){if(!e.repeat&&(e.code==='Escape'||e.code==='KeyB'))closeArchive();return}
    if(guide.open)return;
    if(e.code==='KeyB'&&!e.repeat){showArchive();return}
    if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space'].includes(e.code)&&e.target.tagName!=='BUTTON')e.preventDefault();
    keys.add(e.code);if(e.repeat)return;
    if(e.code==='KeyC')toggleFilm();
    if(e.code==='KeyP')$('clean').click();
    if(e.code==='KeyR')$('reset').click();
    if(e.code==='KeyJ')$('people').click();
    if(e.code==='KeyT')$('stops').click();
    if(e.code==='KeyV')changeView(!air);
    if(e.code==='KeyF'&&document.fullscreenEnabled)full();
  });
  document.addEventListener('keyup',e=>keys.delete(e.code));
  document.addEventListener('pointerlockchange',()=>{
    document.body.classList.toggle('locked',locked());clearInput();hints();
  });
  document.addEventListener('mousemove',e=>{if(locked())turn(e.movementX,e.movementY,.00235)});
  const pinch=()=>{const [p,q]=[...pointers.values()];return Math.hypot(p.x-q.x,p.y-q.y)};
  canvas.addEventListener('pointerdown',e=>{
    if(comparing||locked()||e.button!==0)return;
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,delta:0});
    if(pointers.size>1)pointers.forEach(p=>p.delta=10);
  });
  canvas.addEventListener('pointermove',e=>{
    const p=pointers.get(e.pointerId);if(!p||locked())return;
    const multi=pointers.size>1,old=multi?pinch():0;
    const dx=e.clientX-p.x,dy=e.clientY-p.y;
    p.delta+=Math.hypot(dx,dy);p.x=e.clientX;p.y=e.clientY;
    if(multi){if(old>1)zoomBy(old/Math.max(1,pinch()));return}
    turn(dx,dy,e.pointerType==='mouse'?.004:.005);
  });
  canvas.addEventListener('pointerup',e=>{
    const p=pointers.get(e.pointerId);pointers.delete(e.pointerId);
    if(!p||p.delta>5)return;
    if(air)land(e.clientX,e.clientY);
    else if(e.pointerType==='mouse'&&canvas.requestPointerLock){
      try{canvas.requestPointerLock()?.catch(()=>say('按住滑鼠拖曳即可環視'))}catch{say('按住滑鼠拖曳即可環視')}
    }
  });
  canvas.addEventListener('pointercancel',e=>pointers.delete(e.pointerId));
  canvas.addEventListener('wheel',e=>{if(!comparing&&!guide.open){e.preventDefault();zoomBy(Math.exp(e.deltaY*.001))}},{passive:false});
  const stick=$('stick');
  function steer(e){
    const b=stick.getBoundingClientRect(),r=b.width*.34;
    joystick.set(e.clientX-b.left-b.width/2,e.clientY-b.top-b.height/2).divideScalar(r).clampLength(0,1);
    stick.firstElementChild.style.transform='translate('+joystick.x*r+'px,'+joystick.y*r+'px)';
  }
  stick.onpointerdown=e=>{stick.setPointerCapture(e.pointerId);steer(e)};
  stick.onpointermove=e=>{if(stick.hasPointerCapture(e.pointerId))steer(e)};
  stick.onlostpointercapture=()=>{joystick.set(0,0);stick.firstElementChild.style.transform=''};
  reset();
  const view=new URLSearchParams(window.location.search).get('view');
  if(view==='photo')showArchive();else if(view==='map')changeView(true);else if(view)jump(view,false);
  const down=key=>Number(keys.has(key));
  const hold=new T.Vector3();
  function finishFrame(now){
    if(dirty)lastChange=now;
    const moving=now-lastChange<240;
    const desired=moving?scale:1;
    if(activeScale!==desired){activeScale=desired;outputSize()}
    if(!dirty&&!moving){frames=lastFPS=0;return}
    updateDetail(camera,profile.detail,air);
    expose(scene,camera,mono,air);dirty=false;
    if(!lastFPS){lastFPS=now;return}
    frames++;
    if(now-lastFPS>=800){
      const fps=frames*1000/(now-lastFPS);
      $('rate').textContent=Math.round(fps);
      scale=adaptiveScale(scale,fps,mobile);
      frames=0;lastFPS=now;
    }
  }
  function tick(now){
    if(paused||failed)return;

    const dt=Math.max(0,Math.min(.075,(now-prev)/1000));prev=now;
    if(!guide.open&&!comparing){
      const dx=down('KeyD')-down('KeyA')+joystick.x,dy=down('KeyW')-down('KeyS')-joystick.y;
      const dH=down('ArrowRight')-down('ArrowLeft'),dV=down('ArrowDown')-down('ArrowUp');
      if(dH||dV)turn(dH,dV,dt*1.4);
      hold.copy(eye);
      if(air){
        if(dx||dy)turn(dx,-dy,dt);
      }else{
        const v=dt*(keys.has('ShiftLeft')||keys.has('ShiftRight')?3.9:1.52)/Math.max(1,Math.hypot(dx,dy));
        move((dx*Math.cos(heading)-dy*Math.sin(heading))*v,(-dx*Math.sin(heading)-dy*Math.cos(heading))*v);
        eye.y=T.MathUtils.damp(eye.y,1.65+(sidewalk(eye.x,eye.z)?.132:0),16,dt);
        if(dx||dy){
          const where=localName(eye.x,eye.z);
          if($('here').textContent!==where[0])place(...where);
        }
      }
      if(!air&&shift>0){
        const distance=eye.distanceTo(start);
        const turnAmount=Math.abs(heading-photoAngle)+Math.abs(pitch);
        const newShift=Math.min(shift,1-T.MathUtils.smoothstep(distance,0,8),1-T.MathUtils.smoothstep(turnAmount,.12,1.1));
        if(newShift!==shift){pitch+=(shift-newShift)*.208;shift=newShift;redrawCamera()}
      }
      if(eye.distanceToSquared(hold)>1e-10)redrawCamera();
    }
    try{finishFrame(now)}catch(error){
      if(gl.isContextLost())return;
      return fail(error);
    }
    frameId=requestAnimationFrame(tick);
  }
  function fail(error){
    console.error(error);
    failed=true;paused=true;clearTimeout(restoreTimer);clearInput();
    if(locked())document.exitPointerLock();
    fallback('未能繼續繪製 3D 街景。請關閉其他佔用圖像記憶體嘅分頁，再試低畫質。');
  }
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();
    if(failed)return;
    paused=true;clearInput();cancelAnimationFrame(frameId);
    if(locked())document.exitPointerLock();
    if(guide.open)guide.close();
    $('loading').textContent='圖像連線中斷，正嘗試用低畫質恢復…';
    $('loading').hidden=false;
    clearTimeout(restoreTimer);
    restoreTimer=setTimeout(()=>{
      if(paused)fallback('圖像連線仍未恢復，你可以先睇街景截圖。');
    },8000);
  });
  canvas.addEventListener('webglcontextrestored',()=>{
    if(!paused||failed)return;
    clearTimeout(restoreTimer);
    try{
      document.body.classList.remove('fallback');$('offline').hidden=true;
      if(comparing)document.body.classList.add('compare');
      if(air)document.body.classList.add('bird');
      changeQuality('low',false,true);redrawCamera();paused=false;
      prev=performance.now();finishFrame(prev);
      $('loading').hidden=true;frameId=requestAnimationFrame(tick);
      say('已用低畫質恢復街景，可於導覽內更改畫質');
    }catch(error){fail(error)}
  });
  let frameId=0;
  try{
    prev=performance.now();finishFrame(prev);
    if(gl.isContextLost())return;
    $('loading').hidden=true;
    frameId=requestAnimationFrame(tick);
  }catch(error){if(!gl.isContextLost())fail(error)}
}
try{init()}catch(error){fallback('建立街景時發生錯誤，可先睇街景截圖。');console.error(error)}
