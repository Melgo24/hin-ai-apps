import * as T from 'three';

// Leaf sprays share a cutout texture; branches and sprays occupy real 3D space.
export function plantTrees(scene,locations){
  let seed=5554;
  const random=()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=512;
  const ctx=canvas.getContext('2d');
  function twig(x,y,a,length,level){
    const endX=x+Math.cos(a)*length,endY=y+Math.sin(a)*length;
    ctx.lineWidth=1+level;ctx.strokeStyle='#463c2c';
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(endX,endY);ctx.stroke();
    for(let j=0;j<4;j++){
      const t=.28+j*.216;
      const dx=x+(endX-x)*t,dy=y+(endY-y)*t;
      const dir=a+(j%2?1:-1)*(.23+random()*.97);
      if(level>0)twig(dx,dy,dir,length*(.48+random()*.26),level-1);
      else {
        const value=62+random()*158;
        ctx.fillStyle='rgb('+value+','+Math.floor(value*1.06)+','+(value*.68)+')';
        ctx.save();ctx.translate(dx,dy);ctx.rotate(dir);
        const len=16+random()*24,b=4+random()*9;
        ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(len*.44,b,len,0);
        ctx.quadraticCurveTo(len*.5,-b*1.5,0,0);ctx.fill();ctx.restore();
      }
    }
  }
  for(let i=0;i<11;i++)twig(256,256,i*2.4,87+random()*50,2);
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
  const leaves=new T.MeshLambertMaterial({map,side:T.DoubleSide,alphaTest:.39});
  const bark=new T.MeshLambertMaterial({color:0x5d4937});
  const branch=new T.CylinderGeometry(.52,1,1,8),spray=new T.PlaneGeometry(1,1);
  const yAxis=new T.Vector3(0,1,0);
  for(const [x,z] of locations){
    const branches=[],crown=[];
    function grow(start,end,r,depth){
      const mid=start.clone().lerp(end,.5);
      const v=end.clone().sub(start);
      const dir=new T.Quaternion().setFromUnitVectors(yAxis,v.clone().normalize());
      branches.push(new T.Matrix4().compose(mid,dir,new T.Vector3(r,v.length()*1.09,r)));
      if(depth>0){
        const offset=random()*6.28;
        for(let j=0;j<3;j++){
          const angle=offset+j*2.1;
          const reach=(.46+random()*.96)*(depth*.29+.4);
          const step=new T.Vector3(Math.cos(angle)*reach,.23+random()*1.25,Math.sin(angle)*reach);
          step.addScaledVector(v,.23);
          const tip=end.clone().add(step);
          tip.x=Math.sign(x)*Math.min(8.2,Math.abs(tip.x));
          grow(end,tip,r*.61,depth-1);
        }
      }else{
        for(let j=0;j<5;j++){
          const scale=1.08+random()*.99;
          const center=end.clone().add(new T.Vector3(random()-.5,random()-.48,random()-.5));
          const angle=new T.Quaternion().setFromEuler(new T.Euler(random()*3,random()*3,random()*3));
          crown.push({matrix:new T.Matrix4().compose(center,angle,new T.Vector3(scale,scale,1)),
            color:new T.Color(0x75844c).multiplyScalar(.7+random()*.98+Math.max(.1,end.y-4)*.26)});
        }
      }
    }
    grow(new T.Vector3(x,.13,z),new T.Vector3(x+.18*random(),2.25+random()*.94,z+.14),.205,3);
    const stems=new T.InstancedMesh(branch,bark,branches.length);
    const foliage=new T.InstancedMesh(spray,leaves,crown.length);
    branches.forEach((mat,i)=>stems.setMatrixAt(i,mat));
    crown.forEach(({matrix,color},i)=>{foliage.setMatrixAt(i,matrix);foliage.setColorAt(i,color)});
    for(const mesh of [stems,foliage]){
      mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);
    }
  }
}
