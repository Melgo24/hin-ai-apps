import {deckHeight} from './navigation.js';
import * as T from 'three';

// Profiles are elliptical sections measured from the sole of the shoe.
// Each outfit shares a small number of lathed meshes across the street.
export function residents({add,rod,ball,post,box,frame,solid,shadeGround,sidewalk:walkway}) {
  const profile=rows=>new T.LatheGeometry(rows.map(([y,r])=>new T.Vector2(r,y)),14);
  // Bake small vertical pleats into each shared garment, including the seam.
  function fabric(rows,depth=.037){
    const geo=profile(rows),p=geo.attributes.position;
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),z=p.getZ(i),y=p.getY(i),a=Math.atan2(x,z);
      const fold=1+depth*(Math.cos(5*a+1.9*y)+.57*Math.sin(3*a-3.6*y));
      p.setXYZ(i,x*fold,y,z*fold);
    }
    geo.computeVertexNormals();
    geo.userData.surface='CLOTH';
    return geo;
  }
  const head=profile([[0,.03],[.018,.064],[.07,.081],[.135,.091],[.181,.079],[.208,.057],[.234,0]]);
  const hair=profile([[0,.09],[.04,.094],[.079,.085],[.11,.066],[.13,.018],[.132,0]]);
  head.userData.surface='SKIN';
  const shirt=fabric([[0,.187],[.065,.194],[.169,.162],[.31,.189],[.408,.207],[.443,.18],[.491,.082],[.523,.082],[.525,.061]]);
  const skirt=fabric([[0,.277],[.016,.277],[.186,.247],[.465,.208],[.75,.183],[.79,.166],[.79,0]],.072);
  const sleeve=fabric([[-.025,.048],[.08,.065],[.48,.058],[.72,.051],[.86,.062],[.99,.056],[1.006,.036]]);
  const cuff=fabric([[0,.037],[.019,.049],[.145,.048],[.158,.056],[.29,.049],[.68,.058],[.89,.051],[1,.055]]);
  const felt=profile([[0,0],[0,.162],[.005,.166],[.011,.16],[.015,.102],[.054,.098],[.095,.089],[.105,.078],[.086,.046],[.086,0]]);
  felt.userData.surface='CLOTH';
  const trouser=fabric([[0,.078],[.012,.089],[.06,.083],[.084,.09],[.21,.079],[.38,.088],[.48,.081],[.49,.073]]);
  const bag=profile([[0,.122],[.015,.13],[.165,.157],[.17,.163],[.184,.161],[.185,.141],[.008,.114],[.008,0]]);
  const canopy=profile([[0,.57],[.016,.574],[.11,.386],[.174,.2],[.213,.055],[.25,0]]);
  const dress=[0xe6dccc,0x202831,0xf6f1df,0x434443,0xd6cdb9,0x393832,0xede7d3,0x9a988e,0xf6efda];
  const trousers=[0x272527,0x42443f,0x493d34,0x242322];
  const shoes=0x251e1a,black=0x211d1b,straw=0xb49869;
  const identity=new T.Vector3(0,1,0);
  function person(x,z,angle,index){
    frame(x,z,angle);
    const skin=[0xb87f58,0xc69270,0xb4815e,0xac7554,0xd3a17a][index%5];
    const sidewalk=walkway(x,z),y=z< -65?deckHeight(x,z)+.014:sidewalk?.154:.014;
    solid(0,0,.46,.46);
    shadeGround(x,z,1.14,1.54,y+.009);
    const long=index%3===1,umbrella=long&&index%2===1;
    const scale=long?.93:1+(index%4)*.014;
    const step=index%4===0?.035:long?.079:.103+.024*(index%4);
    const color=dress[index%dress.length],bottom=trousers[index%4];
    const h=scale*1.44+y;
    // torso, collar, overlapping placket and hem
    add(shirt,color,0,y+.872*scale,0,1,scale,.68);
    for(const s of [-1,1]){
      box(s*.055,h-.103,.078,.072,.09,.027,color,-.188,0,s*.432);
    }
    post(0,h-.047,.012,.061,.145,skin);
    box(.014,y+1.137*scale,.122,.017,.4,.016,color);
    for(let k=0;k<4;k++)ball(.018,y+(1.07+k*.075)*scale,.13,.014,.014,.009,black);
    if(long)add(skirt,color,0,y+.17,0,1,scale,.84);
    else {
      add(trouser,bottom,0,y+.808*scale,0,2.01,.214,1.28);
      post(0,y+.912*scale,0,.145,.027,0x372c24);
    }
    for(const s of [-1,1]){
      const dx=.097*s;
      const foot=new T.Vector3(dx,y+.073,step*s);
      const knee=new T.Vector3(dx,y+.466*scale,.051+step*s*.52);
      const hip=new T.Vector3(dx,y+.91*scale,0);
      ball(dx,y+.054,step*s+.054,.117,.101,.267,shoes);
      ball(dx,y+.086,step*s-.016,.121,.112,.15,shoes);
      // Only the ankles are visible under the long hem. Stop the shin
      // inside the skirt so the trouser knees cannot cut through the cloth.
      const legs=long?[[foot,new T.Vector3(dx*.86,y+.29,step*s*.53)]]:[[foot,knee],[knee,hip]];
      for(const [from,to] of legs){
        const delta=to.clone().sub(from);
        add(trouser,long?black:bottom,from.x,from.y,from.z,long?.68:1,delta.length()/.48,long?.74:1.11,new T.Quaternion().setFromUnitVectors(identity,delta.normalize()));
      }
      const raised=umbrella&&s===1;
      const elbowZ=-s*step*.57;
      const shoulderY=y+1.255*scale;
      const elbowY=shoulderY-.278;
      const handY=raised?shoulderY-.112:elbowY-.256;
      const handZ=raised?.22:elbowZ+.074-s*step*.42;
      const upper=new T.Vector3(-s*.069,shoulderY-elbowY,-elbowZ);
      const lower=new T.Vector3(-s*.008,elbowY-handY-.032,elbowZ-handZ);
      add(sleeve,color,s*.243,elbowY,elbowZ,1,upper.length(),1.13,new T.Quaternion().setFromUnitVectors(identity,upper.normalize()));
      ball(s*.174,shoulderY,0,.139,.137,.143,color);
      ball(s*.242,elbowY,elbowZ,.123,.128,.127,color);
      add(cuff,color,s*.251,handY+.032,handZ,1,lower.length(),1.02,new T.Quaternion().setFromUnitVectors(identity,lower.normalize()));
      ball(s*.25,handY,handZ,.066,.122,.085,skin);
      if(raised){
        rod(.25,handY-.11,.219,.35,h+.456,-.014,.012,0x4d3720);
        add(canopy,index%4===1?0xd1ad77:0x713525,.35,h+.421,-.015,1,1,1);
        for(let k=0;k<14;k++){
          const a=k*Math.PI/7;
          rod(.35,h+.61,-.015,.35+.56*Math.sin(a),h+.423,-.015+.56*Math.cos(a),.006,0x735533);
        }
      }
      if(s<0 && index%4===2){
        add(bag,straw,-.314,handY-.37,handZ,.78,1,1.26);
        for(let j=0;j<2;j++)rod(-.257,handY,handZ,-.32,handY-.19,handZ+(j-.5)*.308,.009,0x57412c);
      }
    }
    if(!long&&index%4===0){
      box(0,h-.113,.133,.047,.082,.025,0x69402c);
      box(0,h-.277,.14,.055,.27,.015,0x543331,-.023);
    }
    if(!long&&index%4===3){
      box(-.17,h-.471,.09,.06,.63,.057,0x674932,-.08,0,-.28);
      box(-.214,h-.645,.103,.282,.21,.11,0x583d2d);
      box(-.214,h-.595,.171,.292,.109,.027,0x927451);
    }
    add(head,skin,0,h,.017,1,1,1.14);
    add(hair,black,0,h+.14,-.004,1.012,.886,1.254);
    for(const s of [-1,1])ball(s*.078,h+.131,.012,.033,.071,.108,black);
    ball(0,h+.096,-.062,.158,.175,.089,black);
    ball(0,h+.096,.118,.028,.055,.038,skin);
    ball(0,h+.077,.124,.031,.022,.026,skin);
    for(const s of [-1,1]){
      ball(s*.089,h+.095,.009,.03,.057,.038,skin);
      ball(s*.033,h+.119,.111,.029,.011,.008,0x674a3b);
      ball(s*.033,h+.117,.113,.021,.006,.006,0xd0af95);
      ball(s*.033,h+.118,.116,.009,.008,.007,black);
      ball(s*.034,h+.135,.112,.037,.006,.008,0x47352a);
    }
    ball(0,h+.051,.103,.044,.009,.008,0x845143);
    ball(0,h+.048,.106,.031,.003,.006,0x634032);
    if(long)ball(0,h+.123,-.119,.15,.147,.132,black);
    else if(index%5!==0){
      const hat=index%4===0?0x383431:0xd3c39e;
      add(felt,hat,0,h+.176,0,index%2?.92:1,1,1.12);
      post(0,h+.203,0,.104,.023,0x3a312a);
    }
  }
  const passers=[
    [4.01,1.66,1.18],[2.53,3.13,.33],[3.3,3.41,-.43],
    [-1.226,3.86,1.336],[-3.484,3.58,-1.671],[-4.278,3.741,-1.39],
    [-6.44,3.66,.12],[-10.33,3.4,2.483],[-12.568,3.804,.58],
    [3.59,-2.77,1.09],[4.622,-5.26,3.05],[4.26,-6.11,.43],[3.55,-7.769,2.899],
    [4.932,-17.81,.36],[6.854,-20.348,2.864],[5.091,-26.489,3.543],
    [16.29,2.56,2.19],[17.64,2.24,-2.32],[18.843,1.34,-1.25],[18.923,-.06,3.263],
    [20.369,-3.328,2.842],[20.731,-5.48,2.63],[17.896,-15.36,.215],[18.95,-15.437,-.393],
    [2.13,11.684,.062],[1.67,10.857,.04],[-.092,11.87,2.91],[-2.15,10.44,.175],
    [5.143,7.119,-1.811],[8.961,-22,-.511],[15.65,-36,.041],
    [18.68,29.95,3.602],[18.06,30.03,3.16],[6.02,23.86,2.446],[5.42,26.16,2.91],
    [16.31,22.89,1.123],[15.95,20.28,.806],[12.336,34.296,1.664],
    [33.139,1.052,1.685],[32.375,1.649,1.611],[-16.22,6.52,1.45],
    [9.07,10.75,-.16],[9.05,11.82,-.4],[10.07,11.55,-.88],[10.86,10.77,.12],
    [5.05,-13.727,1.091],[4.38,-12.94,2.05],[3.81,-9.8,.684],
    [-7.278,3.46,1.36],[-7.668,4.036,2.77],[-14.193,3.303,.118],
    [26.2,5.13,-1.07],[26.63,4.39,-1.92],[28.353,3.483,1.502],
    [44.641,18.601,-1.765],[45.393,19.103,-1.611],
    [4.699,43.331,.44],[4.066,44.187,2.826],[4.604,51.501,.896],[4.072,54.17,1.302],
    [4.775,54.66,-.526],[4.551,63.62,.138],[4.5,64.591,2.634],[4.098,71.217,3.12],
    [21.541,57.853,-.6],[21.43,56.936,.347],[21.221,66.257,-2.796],[22.14,71.319,3.02],
    [17.481,77.428,-1.28],[16.459,77.333,-1.197],[14.194,77.247,1.157],
    [8.356,90.606,1.42],[9.516,90.689,1.601],[1.153,91.37,-1.736],[-4.81,91.19,1.339],
    [21.566,90.69,2.514],[22.411,90.964,-1.072],[23.643,91.545,1.899],
    [10.178,103.736,2.019],[9.31,103.576,2.681],[7.74,103.77,-1.851],[17.228,103.523,-1.68],
    [45.42,5.091,-1.202],[45.37,4.287,-1.181],[48.965,4.208,1.26],[51.17,5.17,.28],
    [54.22,5.039,1.322],[54.785,5.32,-1.774],[50.12,-3.64,-1.417],
    [41.293,-3.628,2.08],[39.262,-2.469,1.77],[57.294,-11.636,-1.09]
  ];
  passers.push([6.138,-55.7,.21],[5.394,-56.12,1.231],[17.21,-58.96,3.21],[13.63,-65.59,.688],[10.92,-67.18,.043],[10.13,-67.5,-1.04],[15.16,-69.57,-.426],[21.914,-69.69,1.323],[22.623,-70.49,2.13]);
  passers.push([14.26,-82.84,.45],[14.97,-82.39,-2.64],[9.86,-87.33,1.39],[17.69,-99.364,1.71],
    [10.29,-111.161,.079],[14.08,-116.12,-.71],[15.23,-132.48,-.72],[16.109,-132.34,.47]);
  // Keep the pavement under the Queen’s Road awnings open to walkers.
  passers.push([-21.32,91.09,1.49],[-20.43,91.18,-1.84],[-17.31,91.61,1.75],
    [-10.32,90.91,-1.48],[-9.55,91.34,-1.93],[4.33,83.12,3.15],[4.91,81.97,.44],
    [22.19,81.35,2.93],[21.2,82.58,.25]);
  passers.forEach(([x,z,a],i)=>person(x,z,a,i));
  frame();
}
