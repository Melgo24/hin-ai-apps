import {strict as assert} from 'node:assert';
import fs from 'node:fs';
import * as T from 'three';
import {buildCity} from './city.js';
const noop=()=>{};
globalThis.document={createElement:()=>({getContext:()=>new Proxy({getImageData:()=>({data:[]}),createRadialGradient:()=>({addColorStop:noop})},{get:(t,key)=>t[key]||noop})})};
const scene=new T.Scene();
const {blockers:obstacles,setPeople,updateDetail}=buildCity(scene);
const main=fs.readFileSync('main.js','utf8');
const eye=new T.Vector3(36.955,1.65,15.307);
const {free,move}=Function('eye','obstacles',main.slice(main.indexOf('  const pad='),main.indexOf('  function land('))+'return {free,move}')(eye,obstacles);
for(const [x,z] of [[36.955,15.307],[10.9,42.3],[13.6,-25.25],[17.8,14.72]])assert(free(x,z),[x,z].join());
for(const [x,z] of [[0,0],[-17.3,8.18],[18.9,6.55],[2,35],[26,2.6],[23.1,24],[44,-6],[13,106],[52,0],[14.91,21.76],[15.51,94.458],[3,60.5],[23,76],[-2,72],[54,11.14]])assert(!free(x,z),'blocker '+[x,z]);

for(let i=0;i<25;i++)move(-.22,-.06);
assert(eye.x<32);
let total=0,tris=0;for(const m of scene.children)if(m.isInstancedMesh){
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

const viewpoints=Function('PI',main.slice(main.indexOf('  const viewpoints='),main.indexOf('  const places='))+'return viewpoints')(Math.PI);
assert.equal(viewpoints.length,12);
for(const [name,x,z] of viewpoints)assert(free(x,z),'blocked stop '+name);
for(let z=-61;z<=103;z+=.1)assert(free(11.5,z),'pedder '+z);
for(let x=26;x<80;x+=.1){const z=7.67-(x-25.81)*Math.tan(.49);assert(free(x,z),'chater '+x);}
for(let x=-31;x<52;x+=.1)assert(free(x,98),'queens '+x);
console.log('PASS 12 viewpoints, footpath along 164m of Pedder Street, diagonal on Chater Road and crossing on Queen’s Road Central');
import {profiles,bufferScale,chooseQuality,adaptiveScale,graphics} from './quality.js';
import {makeRelief} from './photo.js';
const extra=Function(main.slice(main.indexOf('  const clockView='),main.indexOf('  const places='))+'return clockView')();
assert(free(extra[1],extra[2]));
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
