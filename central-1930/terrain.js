import * as T from 'three';

// 遠山只重現照片所見的前後層次，橫向輪廓及視距均經壓縮，未有地形測量配準。
// 每層由海岸或山腳向山脊隆起。非等距的山谷和側光讓山體有深度。
const ranges=[
  [-1,193,31,0x687456,0x89926e,[9,12,7,9,6,11,7,3,6,5,8,7,4,2,5,9,4,7,13,10,8]],
  [-1,205,54,0x4d6560,0x73826c,[12,18,16,21,12,19,28,21,19,12,18,23,16,14,10,13,24,22,14,24,21]],
  [-1,219,85,0x536e78,0x76877e,[34,32,40,31,23,25,33,29,20,23,29,27,38,32,29,36,39,30,28,31,37]],
  [ 1,139,79,0x4d6046,0x768063,[54,46,35,62,73,52,50,56,45,49,60,71,63,56,47,61,55,46,48,37,46]],
  [ 1,166,93,0x49625c,0x778673,[84,77,89,101,88,68,62,71,77,92,99,88,71,79,72,79,94,79,88,76,69]]
];
function hash(x,y){
  let h=Math.imul(x,3266489917)^Math.imul(y,668265263);
  h=Math.imul(h^(h>>>15),2246822519);
  return ((h^(h>>>13))>>>0)/4294967296-.5;
}
const lerp=(a,b,t)=>a+(b-a)*t;
function field(x,y){
  const a=Math.floor(x),b=Math.floor(y),f=x-a,g=y-b;
  const u=f*f*(3-2*f),v=g*g*(3-2*g);
  return lerp(lerp(hash(a,b),hash(a+1,b),u),lerp(hash(a,b+1),hash(a+1,b+1),u),v);
}

export function terrain({frame,add}){
  frame();
  ranges.forEach(([side,base,depth,foot,peak,heights],layer)=>{
    const vertices=[],triangles=[],colors=[],nx=360,ny=17;
    const a=new T.Color(foot),b=new T.Color(peak),tint=new T.Color();
    for(let row=0;row<=ny;row++)for(let i=0;i<=nx;i++){
      const u=row/ny,x=(i-nx*.5)*1.85;
      const y=layer*31.2+1.3*u;
      const s=x/26+10+field(x*.037,y)*.57,lo=Math.floor(s);
      const h=lerp(heights[(lo+21)%21],heights[(lo+22)%21],s-lo);
      const folds=field(x*.087,y+u*1.6)*3.8+field(x*.19,8*y)*1.08+field(x*.53,13*y)*.36;
      const slope=field(x*.053+u*.61,y+22)*.6+field(x*.126,y+26)*.17;
      const z=base+u*depth+field(x*.043,layer*7)*12;
      const height=lerp(-2,h+folds,u)+u*(1-u)*h*slope;
      vertices.push(x,height,side*z);
      tint.copy(a).lerp(b,Math.max(0,Math.min(1,u*.74+folds*.09)));
      tint.multiplyScalar(.89+.36*field(x*.23,y*13)+.45*slope);
      colors.push(tint.r,tint.g,tint.b);
      if(i&&row){
        const k=vertices.length/3-1,j=k-nx-1;
        if(side<0)triangles.push(j-1,j,k-1,k-1,j,k);
        else triangles.push(j-1,k-1,j,k-1,k,j);
      }
    }
    const g=new T.BufferGeometry();
    g.userData.surface='HILLSIDE';
    g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    g.setIndex(triangles);g.computeVertexNormals();
    add(g,0xffffff,0,0,0,1,1,1);
  });
}
