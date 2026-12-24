import {walking,viewpoints,allViews,deckHeight} from './navigation.js';
import {strict as assert} from 'node:assert';
import fs from 'node:fs';
import * as T from 'three';
import {buildCity} from './city.js';
const noop=()=>{};
globalThis.document={createElement:()=>({getContext:()=>new Proxy({getImageData:()=>({data:[]}),createLinearGradient:()=>({addColorStop:noop}),createRadialGradient:()=>({addColorStop:noop})},{get:(t,key)=>t[key]||noop})})};
const scene=new T.Scene();
const {blockers:obstacles,setPeople,updateDetail,sidewalk}=buildCity(scene);
const main=fs.readFileSync('main.js','utf8');
const eye=new T.Vector3(36.955,1.65,15.307);
const {free,move,height}=walking(eye,obstacles,sidewalk);
for(const [x,z] of [[36.955,15.307],[10.9,42.3],[13.6,-25.25],[17.8,14.72]])assert(free(x,z),[x,z].join());
for(const [x,z] of [[0,0],[-17.3,8.18],[18.9,6.55],[2,35],[26,2.6],[23.1,24],[44,-6],[13,106],[52,0],[14.91,21.76],[15.51,94.458],[1.67,60.5],[3,58.097],[3,62.903],[23,76],[-2,72],[54,11.14]])assert(!free(x,z),'blocker '+[x,z]);

for(let i=0;i<25;i++)move(-.22,-.06);
assert(eye.x<32);
const checked=new Set();
let total=0,tris=0;for(const m of scene.children)if(m.isInstancedMesh){
 if(!checked.has(m.geometry)){
   checked.add(m.geometry);
   for(const attr of Object.values(m.geometry.attributes))assert(attr.array.every(Number.isFinite),'finite geometry');
 }
 assert(m.instanceMatrix.array.every(Number.isFinite));
 assert(m.instanceColor.array.every(Number.isFinite));
 total+=m.count;tris+=(m.geometry.index?.count||m.geometry.attributes.position.count)*m.count/3;
}
console.log('PASS movement, collision, stops, geometry, colour',total,'parts',Math.floor(tris),'triangles',scene.children.length,'batches and objects');
const size=obstacles.length;assert(!free(9.07,10.75));setPeople(false);assert(free(9.07,10.75));setPeople(true);assert(!free(9.07,10.75));assert.equal(size,obstacles.length);
console.log('PASS pedestrian visibility and collision toggles');
// The scan is 889 x 1155. Check the two endpoints of the landmark
// against the reference, both on a landscape monitor and a phone.
for(const [innerWidth,innerHeight] of [[1363,936],[1920,1080],[393,852],[844,390]]){
 const camera=new T.PerspectiveCamera(58,1,.065,390);
 const setup=main.slice(main.indexOf('  const eye=new T.Vector3()'),main.indexOf('  let heading='));
 const {start,photoAngle,alignCamera,photo}=Function('T','camera','innerWidth','innerHeight','comparing','$','air','PI',
    setup+';return {start,photoAngle,alignCamera,photo}')(T,camera,innerWidth,innerHeight,true,()=>({style:{}}),false,Math.PI);
 camera.position.copy(start);camera.rotation.set(0,photoAngle,0,'YXZ');alignCamera();camera.updateMatrixWorld();
 for(const [y,ref] of [[31.03,19],[0,1008]]){
   const p=new T.Vector3(0,y,0).project(camera);
   const u=889*(.5+.5*p.x*innerWidth/parseFloat(photo.style.width));
   const v=1155*(.5-.5*p.y*innerHeight/parseFloat(photo.style.height));
   assert(Math.abs(u-409.5)<1.5, [innerWidth,innerHeight,u].join());
   assert(Math.abs(v-ref)<10, [innerWidth,innerHeight,v].join());
 }
}
console.log('PASS alignment of tower axis, finial and ground at 4 viewport sizes');

assert.equal(viewpoints.length,12);
for(const [name,x,z] of viewpoints)assert(free(x,z),'blocked stop '+name);
for(let z=-61;z<=103;z+=.1)assert(free(11.5,z),'pedder '+z);
for(let x=26;x<80;x+=.1){const z=7.67-(x-25.81)*Math.tan(.49);assert(free(x,z),'chater '+x);}
for(let x=-31;x<52;x+=.1)assert(free(x,98),'queens '+x);
console.log('PASS 12 original viewpoints, footpath along 164m of Pedder Street, diagonal on Chater Road and crossing on Queen’s Road Central');
import {profiles,bufferScale,chooseQuality,adaptiveScale,graphics,presentation} from './quality.js';
import {makeRelief} from './photo.js';
assert.equal(allViews.length,19);
assert.equal(new Set(allViews.map(v=>v[0])).size,allViews.length);
for(const z of [55.693,60.5,65.307])for(let x=2.16;x<=3.88;x+=.08)assert(free(x,z),'pedder arch '+[x,z]);
for(let z=55.693;z<65.307;z+=.07){
  for(const x of [1.735,1.958,2.176])assert(free(x,z),'pedder arcade '+[x,z]);
}
eye.set(4.655,1.782,55.693);
for(let j=0;j<27;j++)move(-.1,0);
for(let j=0;j<96;j++)move(0,.1);
for(let j=0;j<27;j++)move(.1,0);
assert(Math.hypot(eye.x-4.655,eye.z-65.293)<.001,'walk under three arches and rejoin pavement');
eye.set(36.955,1.65,15.307);
for(const [name,x,z] of allViews)assert(free(x,z),'blocked '+name);
console.log('PASS all',allViews.length,'stops and',checked.size,'finite instanced geometries');
for(let z=-61;z>=-137;z-=.1)assert(free(12.48,z),'pier '+z);
for(const [x,z] of [[6,-90],[13,-138],[4,-77],[18.864,-77.8],[8.651,-78.6],[17.349,-78.6],[6.24,-75.645],[15.35,-72.092],[2.01,-8.40],[-8.4,2.01],[.24,-8],[-9,.27]])assert(!free(x,z),'boundary '+[x,z]);
for(let d=-3.3;d>=-40;d-=.1){
  assert(free(.79,d),'pedder gallery '+d);
  assert(free(d,.79),'des voeux gallery '+d);
}
for(let d=.65;d<3.8;d+=.1)assert(free(d,-21.72)&&free(-21.72,d),'arcade opening '+d);
assert(!free(-6.92,3.3),'passer by outside arcade');
setPeople(false);
for(let d=.65;d<3.8;d+=.1)assert(free(d,-6.92)&&free(-6.92,d),'clear arcade opening '+d);
setPeople(true);
assert.equal(deckHeight(12.48,-111),.132);
assert.equal(height(12.48,-67),1.65+.068);
console.log('PASS arcade entrances, two colonnades, quay, pier and water boundaries');
assert(!free(4.82,-4.22));
assert.equal(chooseQuality('invalid',true,4096),'medium');
assert.equal(chooseQuality('high',false,2048),'low');
assert.equal(chooseQuality('toString',false,4096),'high');
assert.equal(bufferScale(profiles.high,1920,1080,1,4096),1);
assert(bufferScale(profiles.low,1920,1080,1,4096)<.75);
assert.equal(adaptiveScale(.6,11,true),.6);
assert.equal(adaptiveScale(1,64,false),1);
assert.equal(graphics({getContext(){throw Error('no WebGL')}}),null);
let calls=0;
const fake={isContextLost:()=>false};
assert.equal(graphics({getContext:()=>++calls===2?fake:null}),fake);
const screen={width:0,height:0,style:{}};
let changes=0;
const fixed=presentation({setDrawingBufferSize(w,h){screen.width=w;screen.height=h;changes++}},screen,true);
fixed.setSize(393,852,1);fixed.setSize(844,390,1.25);
assert.deepEqual(fixed.size,{width:1055,height:487,rotate:true});
fixed.setSize(393,852,1);
assert(!fixed.size.rotate&&changes===1);
const material=makeRelief({data:new Uint8Array(64).fill(128),width:4});
assert.deepEqual([...material.image.data.slice(0,4)],[128,128,214,255]);
const visible=()=>scene.children.filter(o=>o.isInstancedMesh&&o.visible).reduce((a,b)=>a+b.count,0);
const testCamera=new T.PerspectiveCamera();testCamera.position.copy(eye);
updateDetail(testCamera,62,false);const hi=visible();
updateDetail(testCamera,18,false);assert(visible()<hi);
updateDetail(testCamera,62,true);assert(visible()<hi);
setPeople(false);updateDetail(testCamera,62,false);assert(visible()<hi);
setPeople(true);updateDetail(testCamera,62,false);assert.equal(visible(),hi);
for(const f of ['start','chater','pier'])assert(fs.statSync('dist/'+f+'.webp').size>10000);
console.log('PASS clock view, postbox, quality, graphics retry, packed normal, LOD and static views');
