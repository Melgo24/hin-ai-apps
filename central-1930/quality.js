// 只用公開 WebGL 能力調整畫質，毋須讀取裝置名稱或傳送遙測。
export const profiles=Object.freeze({
  low:    {name:'低',maxPixels:850000,dpr:1,shadow:1024,samples:0,ao:0,reflection:0,detail:18},
  medium: {name:'中',maxPixels:1650000,dpr:1.35,shadow:2048,samples:0,ao:3,reflection:384,detail:36},
  high:   {name:'高',maxPixels:3100000,dpr:1.75,shadow:3072,samples:2,ao:6,reflection:768,detail:62}
});
export function chooseQuality(key,mobile,limit){
  const requested=Object.hasOwn(profiles,key)?key:mobile?'medium':'high';
  if(limit<3072)return 'low';
  return requested;
}
export function bufferScale(p,width,height,dpr,limit){
  return Math.min(dpr,p.dpr,Math.sqrt(p.maxPixels/(width*height)),limit/Math.max(width,height));
}
// 移動時才抽樣，排除載入、靜止及背景分頁。停止後恢復完整像素。
export function adaptiveScale(current,fps,mobile){
  const target=mobile?30:60;
  if(fps<target*.79)return Math.max(.6,current-.14);
  if(fps>target*.95)return Math.min(1,current+.07);
  return current;
}
export function graphics(canvas){
  const options={alpha:false,antialias:false,depth:true,stencil:false,powerPreference:'high-performance'};
  try{
    const gl=canvas.getContext('webgl2',options);
    if(gl&&!gl.isContextLost())return gl;
  }catch{/* 有些內嵌瀏覽器拒絕指定 GPU，改用預設值。 */}
  try{return canvas.getContext('webgl2')}catch{return null}
}

export function fallback(message){
  document.body.classList.remove('clean','compare','bird','locked');
  document.body.classList.add('fallback');
  const dialog=document.getElementById('guide');
  if(dialog.open)dialog.close();
  document.getElementById('loading').hidden=true;
  const panel=document.getElementById('offline');
  panel.hidden=false;
  document.getElementById('reason').textContent=message;
  const photos=[['郵政總局','start'],['遮打道口','chater'],['卜公碼頭','pier']];
  const still=document.getElementById('still');
  const controls=document.getElementById('stillViews');
  controls.replaceChildren();
  for(const [title,id] of photos){
    const b=document.createElement('button');
    b.textContent=title;
    b.onclick=()=>{
      still.src='./dist/'+id+'.webp';
      still.alt=title+'街景模型截圖';
      for(const item of controls.children)item.setAttribute('aria-pressed',String(item===b));
    };
    controls.append(b);
  }
  controls.firstChild.click();
  document.getElementById('retry').onclick=()=>{
    const u=new URL(location.href);u.searchParams.set('quality','low');location.replace(u.href);
  };
}

// 部分 WebKit 視窗切換方向後仍可 readPixels，但合成層會丟失曾經改尺寸的 WebGL 畫布。
// 固定呈現緩衝，只調整離屏場景的像素，橫直轉換時讓 CSS 及最後一次取樣互相抵銷旋轉。
// 其餘瀏覽器繼續使用原生畫布尺寸及動態解像度。
export function presentation(renderer,canvas,fixed){
  let initialized=false;
  const size={width:1,height:1,rotate:false};
  function setSize(w,h,ratio){
    const width=Math.floor(w*ratio),height=Math.floor(h*ratio);
    size.width=width;size.height=height;
    if(!initialized||(!fixed&&(width!==canvas.width||height!==canvas.height))){
      renderer.setDrawingBufferSize(w,h,ratio);
      initialized=true;
    }
    if(fixed){
      const rotate=(canvas.width<canvas.height)!==(w<h);
      size.rotate=rotate;
      Object.assign(canvas.style,{
        width:(rotate?h:w)+'px',height:(rotate?w:h)+'px',
        transformOrigin:'top left',transform:rotate?'translateX('+w+'px) rotate(90deg)':''
      });
    }
  }
  return {size,setSize};
}
