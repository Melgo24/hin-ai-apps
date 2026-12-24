// Reconstructed from the supplied corner view and the government description
// of the Central Post Office. Local axes: east = +X, harbour = -Z.
import * as T from 'three';
export function postOffice({frame,box,add,post,ball,rod,arch,label,solid,cone,sectionName}) {
  const PI=Math.PI, rad=PI/180;
  const granite=0xc9bfad, limestone=0xe4dbca, shade=0x9e9281, keystone=0xece2cd;
  const brick=0x99533e, roof=0x76706a, dark=0x302e28, window=0x384344;
  const levels=[.14,6.37,10.62,14.77,19.62];
  const ring=new T.TorusGeometry(1,.123,6,28);
  const spindle=new T.LatheGeometry([[.054,0],[.031,.095],[.061,.25],[.025,.388],[.026,.47],[.053,.55]].map(p=>new T.Vector2(...p)),5);
  const octagon=(top,base,h)=>new T.CylinderGeometry(top,base,h,8,1,false,PI/8);
  const round=(x,y,z,r,c)=>add(ring,c,x,y,z,r,r,r);
  function rail(x,y,z,w){
    box(x,y+.063,z,w,.126,.206,granite);
    box(x,y+.694,z,w,.092,.24,limestone);
    box(x,y+.77,z,w+.02,.049,.266,granite);
    let n=Math.floor(w/.177);
    for(let j=0;j<n;j++)add(spindle,limestone,x+((j+.5)/n-.5)*w,y+.12,z,1,1,1);
    for(const a of [-1,1])box(x+a*(w-.132)/2,y+.378,z,.195,.76,.197,granite);
  }
  // Separate ring stones are tapered, not blocks laid over a rectangular window.
  const voussoirs=new Map();
  function archivolt(x,y,z,r,width,stone=limestone,count=15){
    const key=[r.toFixed(3),width,count].join(':');
    if(!voussoirs.has(key)){
      const pts=[],idx=[],tone=[];
      for(let i=0;i<count;i++){
        const a=i*PI/count+.0025,b=(i+1)*PI/count-.0025;
        const outer=r+width*(i===(count-1)/2?1.43:1);
        const k=pts.length/3;
        for(let depth of [0,.105])for(const [radius,angle] of [[r,a],[outer,a],[outer,b],[r,b]]){
          pts.push(radius*Math.cos(angle),radius*Math.sin(angle),depth);
          const t=.99-(i*7%11)*.016;tone.push(t,t,t);
        }
        idx.push(k+4,k+5,k+6,k+4,k+6,k+7);
        for(let j=0;j<4;j++){let u=k+j,v=k+((j+1)%4);idx.push(u,v,v+4,u,v+4,u+4)}
      }
      const geom=new T.BufferGeometry();
      geom.setAttribute('position',new T.Float32BufferAttribute(pts,3));
      geom.setAttribute('color',new T.Float32BufferAttribute(tone,3));
      geom.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(pts.length/3*2).fill(.5),2));
      geom.setIndex(idx);geom.computeVertexNormals();voussoirs.set(key,geom);
    }
    add(voussoirs.get(key),stone,x,y,z,1,1,1);
  }
  function door(x,y,z,w,h,colour=window){
    box(x,y+h*.5,z,w,h,.17,dark);
    for(const sign of [-1,1]){
      box(x+sign*w*.245,y+h*.53,z+.095,w*.432,h*.864,.086,colour);
      for(const t of [.28,.63,.8])box(x+sign*w*.245,y+t*h,z+.15,w*.441,.049,.061,dark);
      box(x+sign*w*.245,y+.116*h,z+.153,w*.42,h*.207,.069,0x514133);
    }
    box(x,y+h+.075,z,w+.246,.15,.29,shade);
  }
  // 地下窗列以柚木、花崗石及半高瓷磚區分。門扇位置、分格、飾邊與五金為推算。
  function gallery(x,w,index){
    const teak=0x674932,trim=0x865835,brass=0xb39559,tile=0xb9b49a;
    const doorway=index===3||index===9;
    const bottom=doorway?.188:1.225,top=4.655;
    const glassTop=3.184,panelW=w*.636;
    box(x,.164,-1.214,w-.006,.027,2.018,0xa58f76);
    box(x,.178,-.262,w-.004,.017,.156,shade);
    box(x,.178,-2.136,w-.005,.029,.145,shade);
    box(x,2.75,-2.264,w,5.239,.064,0xbeb4a3);
    if(!doorway){
      box(x,.701,-2.184,w-.014,1.067,.11,tile);
      box(x,1.259,-2.119,w-.008,.079,.153,granite);
      box(x,.274,-2.111,w-.008,.194,.156,shade);
      box(x,1.183,-2.053,panelW+.295,.129,.337,limestone);
      box(x,1.098,-2.091,panelW+.096,.083,.189,shade);
    }else{
      box(x,.197,-2.066,panelW+.332,.067,.365,limestone);
      for(const f of [-1,1])box(x+f*(w+panelW+.104)*.25,.712,-2.183,(w-panelW-.131)*.5,1.062,.108,tile);
    }
    box(x,(top+bottom)*.5,-2.21,panelW+.096,top-bottom,.126,teak);
    for(const f of [-1,1]){
      const jamb=x+f*(panelW*.5+.064),leaf=x+f*panelW*.25;
      box(jamb,(top+bottom)*.5,-2.127,.142,top-bottom+.099,.209,teak);
      box(jamb+f*.086,(top+bottom)*.5,-2.056,.052,top-bottom+.133,.102,trim);
      box(jamb+f*.138,(top+bottom)*.5,-2.093,.095,top-bottom+.126,.213,granite);
      box(leaf,2.21,-2.102,panelW*.447,1.858,.066,window);
      box(leaf,2.22,-2.035,.049,1.913,.061,teak);
      for(const y of [1.286,1.871,2.49,3.142])box(leaf,y,-2.025,panelW*.462,.069,.076,teak);
      box(leaf,3.968,-2.107,panelW*.446,1.284,.061,0x49616a);
      box(leaf,3.967,-2.038,.062,1.303,.073,teak);
      box(leaf,3.946,-2.029,panelW*.446,.061,.063,trim);
      if(doorway){
        box(leaf,.713,-2.12,panelW*.448,1.041,.158,teak);
        for(const y of [.572,1.035]){
          box(leaf,y,-2.011,panelW*.365,.356,.044,trim);
          box(leaf,y,-1.991,panelW*.327,.286,.043,teak);
        }
        box(leaf,.273,-2.01,panelW*.424,.141,.033,0x927451);
        const grip=x+f*.123;
        box(grip,1.255,-1.971,.094,.326,.042,brass);
        for(const y of [1.126,1.394])rod(grip,y,-1.98,grip,y,-1.858,.024,brass);
        rod(grip,1.125,-1.861,grip,1.395,-1.861,.026,brass);
        for(const y of [.58,1.933,2.944])post(jamb,y,-1.995,.038,.171,0x56473b);
      }else{
        box(leaf,1.479,-1.988,.068,.236,.042,brass);
        ball(leaf,1.519,-1.924,.104,.091,.112,brass);
      }
    }
    box(x,glassTop,-2.015,panelW+.071,.143,.142,teak);
    box(x,glassTop+.1,-1.996,panelW+.141,.048,.184,trim);
    box(x,(top+bottom)*.5,-2.046,.099,top-bottom,.154,teak);
    box(x,top+.123,-2.058,panelW+.604,.242,.359,granite);
    box(x,top+.262,-2.021,panelW+.721,.078,.45,limestone);
    if(doorway)label(x,3.216,-1.886,1.274,.237,'POST  OFFICE',0x302e28,limestone);
  }
  function capital(x,y,z,r){
    for(const [offset,factor,thick] of [[-.185,1.06,.074],[-.105,1.18,.092],[0,1.39,.12],[.092,1.52,.076]]){
      post(x,y+offset,z,r*factor,thick,limestone);
    }
    box(x,y+.167,z,r*3.04,.106,r*3,granite);
    if(r>.19)for(let i=0;i<12;i++){
      const a=i*PI/6;
      ball(x+1.18*r*Math.sin(a),y-.064,z+1.18*r*Math.cos(a),.082,.152,.08,granite);
    }
  }
  function stripePier(x,y,z,w,h,d){
    box(x,y+h/2,z,w,h,d,brick);
    for(let k=.23;k<h-.1;k+=.598)box(x,y+k,z,w+.03,.103,d+.032,limestone);
    box(x,y+.122,z,w+.09,.225,d+.08,granite);
    box(x,y+h-.055,z,w+.1,.107,d+.088,limestone);
  }
  function gable(x,y,z,w){
    const h=w*.752;
    const slope=Math.atan(h/(w/2));
    const outline=new T.Shape();outline.moveTo(-w/2,0);outline.lineTo(w/2,0);outline.lineTo(0,h);outline.closePath();
    add(new T.ExtrudeGeometry(outline,{depth:.5,bevelEnabled:false}),brick,x,y,z-.5,1,1,1);
    for(let s of [-1,1]){
      box(x+s*w*.25,y+h*.5,z,w*.92,.135,.22,granite,0,0,-s*slope);
      box(x+s*w*.455,y+.61,z,.219,1.3,.31,limestone);
      post(x+s*w*.455,y+1.47,z,.17,.37,granite);
      ball(x+s*w*.455,y+1.78,z,.264,.42,.264,granite);
    }
    box(x,y+1.71,z+.052,1.52,3.44,.395,limestone);
    for(const s of [-1,1]){
      box(x+s*.771,y+1.62,z+.23,.176,3.24,.217,granite);
      box(x+s*.75,y+2.85,z+.27,.31,.136,.26,keystone);
      box(x+s*.273,y+1.464,z+.268,.43,2.025,.087,dark);
      ball(x+s*.273,y+2.451,z+.27,.425,.498,.088,dark);
      archivolt(x+s*.273,y+2.464,z+.295,.221,.088,keystone,9);
      box(x+s*.545,y+1.41,z+.32,.088,2.31,.091,granite);
      box(x+s*.406,y+3.713,z+.18,1.13,.154,.481,limestone,0,0,-s*.54);
    }
    round(x,y+2.89,z+.297,.178,granite);
    ball(x,y+2.89,z+.288,.279,.279,.053,dark);
    box(x,y+3.29,z+.15,1.916,.184,.618,granite);
    box(x,y+3.422,z+.184,2.091,.089,.7,keystone);
    post(x,y+4.03,z+.153,.071,.468,limestone);
    ball(x,y+4.29,z+.153,.18,.22,.18,granite);
  }
  // Inferred joinery behind the southeast arches. The works return records
  // stained teak but the photograph does not resolve the door panels.
  function entry(w){
    const oak=0x674932,trim=0x967558,metal=0xbb9560;
    box(0,2.433,-.695,w*.81,4.524,.106,0x513827);
    box(0,1.869,-.597,1.818,3.239,.116,0x352e28);
    for(const side of [-1,1]){
      const x=side*.432;
      box(x,1.829,-.523,.843,3.069,.095,oak);
      for(let j=0;j<2;j++){
        const y=.708+.682*j;
        box(x,y,-.463,.694,.566,.067,0x453025);
        box(x,y,-.422,.61,.488,.057,trim);
        box(x,y,-.391,.549,.415,.029,oak);
      }
      box(x,2.504,-.461,.681,1.423,.035,0x384344);
      for(let i=-1;i<=1;i++)box(x,2.504+i*.363,-.426,.701,.038,.068,oak);
      box(x,2.504,-.426,.036,1.435,.078,oak);
      box(side*.909,1.878,-.487,.122,3.369,.246,oak);
      box(side*.87,1.878,-.349,.033,3.369,.052,trim);
      box(side*.105,1.427,-.451,.096,.437,.037,metal);
      rod(side*.105,1.29,-.378,side*.105,1.56,-.378,.021,metal);
      for(const y of [1.29,1.56])rod(side*.105,y,-.438,side*.105,y,-.369,.019,metal);
    }
    for(const y of [3.469,3.572])box(0,y,-.461,2.013,.112,.259,trim);
    arch(0,3.59,-.558,.899,.154,oak);
    ball(0,3.606,-.536,1.761,1.758,.06,0x294349);
    box(0,3.187,-.492,1.817,.749,.029,oak);
    box(0,3.24,-.383,1.813,.216,.154,oak);
    for(let j=0;j<=8;j++){
      const a=j*PI/8;
      rod(0,3.598,-.433,.901*Math.cos(a),3.598+.901*Math.sin(a),-.433,.022,trim);
    }
    archivolt(0,3.597,-.466,.901,.101,oak,13);
    ball(0,3.61,-.406,.302,.285,.084,metal);
    box(0,.195,-.42,2.033,.141,.99,shade);
    box(0,.288,-.529,1.977,.089,.704,granite);
  }
  function tower(cx,cz){
    const r=3.022,w=2*r*Math.tan(PI/8);
    frame(cx,cz);
    add(octagon(2.48,2.48,21.38),0x302a23,0,10.73,0,1,1,1);
    solid(0,0,5.75,5.75);
    for(let i=0;i<8;i++){
      const a=i*PI/4;
      frame(cx+Math.sin(a)*r,cz+Math.cos(a)*r,a);
      if(i<=2){
        entry(w);
        for(let level=1;level<=3;level++){
          const bottom=levels[level],tall=levels[level+1]-bottom;
          // Recessed mullions in the stair tower.
          for(const s of [-1,1]){
            box(s*.557,bottom+tall*.446,-.674,.081,tall*.809,.129,0x473a2d);
            if(level===3)box(s*.302,bottom+2.831,-.669,.502,3.83,.119,0x272822);
          }
          box(0,bottom+1.427,-.674,1.22,.049,.127,0x483c33);
        }
      }
      // Rusticated plinth and the strong double granite shafts.
      const p=-w/2;
      post(p,2.327,.011,.257,3.42,granite);
      for(const [y,r,h] of [[.334,.401,.5],[.687,.338,.231],[.87,.284,.086],[3.873,.312,.085]]){
        post(p,y,.011,r,h,limestone);
      }
      capital(p,3.989,.011,.246);
      arch(0,4.114,-.196,w/2,.484,granite,1.07);
      archivolt(0,4.116,.026,w/2,.23,granite);
      for(let j=0;j<3;j++)box(0,5.51+j*.185,-.153,w,.176,.398,j===2?limestone:granite);
      round(0,5.516,.112,.265,shade);ball(0,5.516,.086,.449,.449,.14,limestone);
      flower(0,5.516,.178,.217);
      for(const [dy,rr] of [[.053,.297],[.079,.284],[.117,.279],[.162,.266]]){
        post(p,.89+dy,.011,rr,.032,shade);
        post(p,3.655+dy,.011,rr,.029,limestone);
      }
      for(let j=0;j<4;j++)box(0,5.673+j*.157,.101,w-.013,.026,.024,shade);
      add(halfRound,shade,0,4.114,.135,w/2,w/2,.83);
      for(const s of [-1,1])box(s*(w/2-.161),6.038,.149,.067,.469,.095,granite);
      box(0,6.034,-.1,w,.478,.38,granite);
      for(let j=0;j<6;j++)box((j-2.5)*w/6,20.984,.202,.154,.222,.325,limestone);
      // 塔頂疊線、菱形護牆板。塔身不移動，以保留對照照片的投影軸。
      box(0,21.77,.17,w-.242,.582,.081,shade);
      box(0,21.77,.222,w-.367,.479,.074,granite);
      for(const sign of [-1,1])box(sign*(w/2-.089),21.761,.194,.157,.739,.123,limestone);
      label(0,6.025,.105,w*.953,.393,i===1?'POST OFFICE':i===2?'PEDDER  STREET':' ',0x2e2923,0xf7ead1);
      for(const j of [1,2,3]){
        const base=levels[j], height=(j===3?21.14:levels[j+1])-base;
        const crown=base+height-(j===3?1.722:1.485);
        const gap=j===3?.822:.618;
        box(0,base-.06,-.083,w,.202,.617,limestone);
        box(0,base-.21,-.05,w,.076,.474,granite);
        if(j===1)rail(0,base,.019,w);
        else{
          box(0,base-.04,.156,1.58,.178,.947,limestone);
          for(const s of [-1,1]){
            box(s*.521,base-.331,.178,.198,.678,.606,shade,.49);
            ball(s*.521,base-.524,.289,.175,.259,.21,granite);
          }
          rail(0,base,.54,1.525);
          for(const s of [-1,1])for(let k=0;k<3;k++)add(spindle,granite,s*.715,base+.12,.061+k*.16,1,1,1);
          for(let k=-3;k<=3;k++)box(k*.217,base-.197,.596,.097,.174,.144,limestone);
          for(const s of [-1,1])add(scroll,granite,s*.501+.095,base-.157,.084,.646,.537,.689,scrollTurn);
          for(const s of [-1,1])box(s*.722,base+.67,.196,.105,.101,.686,limestone);
        }
        for(const s of [-1,1]){
          const edge=gap+(w/2-gap)*.5;
          stripePier(s*edge,base,-.149,w/2-gap,height-.05,.408);
          post(s*gap,(base+crown)*.5,.08,.054,crown-base,limestone);
          capital(s*gap,crown-.127,.079,.079);
        }
        arch(0,crown,-.154,gap,.391,brick);
        archivolt(0,crown,.057,gap,.135,limestone);
        add(halfRound,shade,0,crown,.16,gap+.025,gap+.025,.88);
        for(const s of [-1,1])post(s*(gap+.073),(base+crown)*.5,.097,.032,crown-base,shade);
        box(0,crown+gap+.32,-.14,gap*2,.339,.392,brick);
        if(j===3){
          post(0,base+2.468,.063,.056,3.7,granite);
          capital(0,crown-.119,.066,.063);
          for(const s of [-1,1])archivolt(s*.369,crown,.093,.325,.079,granite,9);
          ball(0,crown+.431,.145,.343,.343,.063,dark);
          round(0,crown+.431,.205,.181,keystone);
          for(let k=0;k<5;k++)box(k*.485-.97,21.057,.086,.158,.287,.355,granite);
        }else box(0,crown+gap+.213,.046,.208,.39,.116,granite);
      }
      for(const [y,depth,h] of [[21.19,.66,.219],[21.36,.807,.113],[21.775,.45,.784],[22.198,.644,.091]]){
        box(0,y,-.073,w+.1,h,depth,y===21.775?granite:limestone);
      }
    }
    frame(cx,cz);
    add(octagon(.956,3.13,4.58),roof,0,24.42,0,1,1,1);
    for(let k=0;k<8;k++){
      const a=PI/8+k*PI/4;
      rod(Math.sin(a)*3.13,22.15,Math.cos(a)*3.13,Math.sin(a)*.985,26.78,Math.cos(a)*.985,.056,shade);
    }
    for(const k of [0,2,4,6]){
      const a=k*PI/4;
      frame(cx+2.79*Math.sin(a),cz+2.79*Math.cos(a),a);
      box(0,23.53,-.46,1.49,3.02,1.17,granite);
      box(0,23.435,.142,.908,2.137,.112,shade);
      box(0,23.456,.203,.814,1.924,.044,0x756e62);
      for(let i=0;i<10;i++)box(0,22.57+i*.193,.238,.77,.123,.076,0x8b8272,-.33);
      ball(0,24.455,.14,.89,.777,.116,shade);
      archivolt(0,24.372,.18,.464,.119,limestone);
      for(const s of [-1,1]){
        post(s*.744,23.664,.179,.118,3.062,limestone);
        capital(s*.744,24.981,.17,.135);
        box(s*.787,22.386,.203,.372,.41,.433,limestone);
        ball(s*.799,25.48,.148,.225,.316,.225,limestone);
      }
      box(0,25.093,.083,1.96,.107,.518,limestone);
      archivolt(0,25.129,.147,.686,.182,keystone);
      ball(0,25.08,-.011,1.404,1.375,.38,granite);
      box(0,25.46,.192,.136,.737,.24,keystone);
      ball(0,26.023,.192,.219,.28,.219,limestone);
    }
    frame(cx,cz);
    for(const [y,h,rt,rb,col] of [[26.66,.439,1.32,.911,shade],[26.97,.187,1.36,1.36,granite],[27.179,.223,1.08,1.16,limestone],[29.058,.241,1.084,.932,limestone],[29.22,.11,1.139,1.139,shade],[29.729,.939,.065,1.13,roof]]){
      add(octagon(rt,rb,h),col,0,y,0,1,1,1);
    }
    for(let i=0;i<8;i++){
      frame(cx,cz);
      const a=i*PI/4,X=Math.sin(a),Z=Math.cos(a),X1=Math.sin(a+PI/4),Z1=Math.cos(a+PI/4);
      post(.815*X,28.071,.815*Z,.098,1.756,limestone);
      post(1.244*X,27.514,1.244*Z,.025,.923,dark);
      rod(1.244*X,27.946,1.244*Z,1.244*X1,27.946,1.244*Z1,.035,dark);
      frame(cx,cz,a+PI/8);arch(0,28.59,.752,.321,.154,granite);
    }
    frame(cx,cz);post(0,30.54,0,.055,.982,dark);ball(0,30.453,0,.345,.296,.345,dark);
  }
  // Profiled corbels under the projecting balconies, carved bosses and string courses.
  const curve=new T.Shape();
  curve.moveTo(0,0);curve.lineTo(1.069,0);curve.lineTo(1.069,-.17);
  curve.bezierCurveTo(1.084,-.68,.247,-.542,.295,-1.464);
  curve.lineTo(.11,-1.574);curve.lineTo(0,-1.574);curve.closePath();
  const scroll=new T.ExtrudeGeometry(curve,{depth:.276,bevelThickness:.024,bevelSize:.024,bevelSegments:2,curveSegments:9});
  const scrollTurn=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),-PI/2);
  const halfRound=new T.TorusGeometry(1,.047,5,20,PI);
  function flower(x,y,z,r){
    ball(x,y,z,r*.682,r*.682,r*.591,limestone);
    for(let n=0;n<8;n++){
      const t=n*PI/4;
      ball(x+r*.573*Math.sin(t),y+r*.573*Math.cos(t),z,r*.38,r*.38,.061,keystone);
    }
  }
  function bay(x,w,face,index,feature){
    const broad=face==='pedder', bayStone=0xb9b1a3;
    const bottomW=w*.376;
    // Depth of the verandahs is explicit: separate doors, ceilings and street arcade.
    for(let level=0;level<4;level++){
      const base=levels[level],height=levels[level+1]-base;
      const front=level>0&&!broad&&feature?.816:0;
      const spring=base+(level===0?3.985:level===3?3.05:2.59);
      const width=level===0?bottomW:(w-.61)*.5;
      const deck=level>0&&(broad&&feature&&level<3);
      const outward=deck?1.206:front+.032;
      box(x,base+height*.5,-2.45,w+.009,height,.327,level===0?shade:brick);
      if(level===0&&(face==='pedder'||face==='desvoeux'))gallery(x,w,index);
      else door(x,base,-2.254,w*.621,height*.765);
      box(x,base-.095,-1.238+outward/2,w+.01,.196,2.75+outward,granite);
      box(x,base-.116,outward+.116,w+.017,.185,.29,limestone);
      box(x,base-.311,outward+.03,w+.008,.092,.268,shade);
      if(level>0){
        rail(x,base,outward,w);
        if(deck||front){
          for(const side of [-1,1]){
            const end=x+side*(w/2-.089);
            post(end,base+.52,outward,.124,1.03,granite);
            post(end,base+1.053,outward,.155,.077,limestone);
            ball(end,base+1.195,outward,.231,.266,.231,granite);
          }
        }
        if(face!=='north'&&(level+index)%3!==0){
          for(const s of [-1,1]){
            const u=x+s*w*.38;
            box(u,base+1.84,-1.998,.404,2.72,.096,0x583d2d);
            for(let i=0;i<12;i++)box(u,base+.629+i*.214,-1.929,.328,.115,.066,0x3e382b,-.37);
          }
        }
        if(deck){
          for(const s of [-1,1]){
            add(scroll,granite,x+s*w*.368+.138,base-.192,.154,1.109,1,1,scrollTurn);
            box(x+s*w*.368,base-.323,1.188,.378,.208,.394,limestone);
            ball(x+s*w*.368,base-1.741,.385,.204,.236,.177,granite);
          }
          for(let k=-4;k<=4;k++)box(x+k*.303,base-.239,outward+.163,.163,.203,.176,granite);
        }
      }
      if(level===0){
        // 石縫背後仍有灰漿層，從廊內不應望穿柱身。
        box(x-w/2,2.078,-.139,w-2*width-.046,3.884,.717,0x887f71);
        for(let k=0;k<12;k++)box(x-w/2,.326+.317*k,-.138,w-2*width,.305,.754,k%3===0?granite:bayStone);
        box(x-w/2,.479,-.119,w-2*width+.117,.623,.951,shade);
        for(const y of [.79,3.859,4.011])box(x-w/2,y,-.064,w-2*width+.119,.119,.915,limestone);
        arch(x,spring,-.163,width,.75,granite);
        if(face!=='north'){
          for(const s of [-1,1])post(x+s*(width+.056),2.41,.266,.088,3.02,granite);
        }
        add(halfRound,shade,x,spring,.353,width+.013,width+.013,1);
        for(let j=1;j<=11;j++)box(x-w*.5,.167+j*.317,.235,w-2*width-.049,.018,.025,shade);
        if(index%4===2&&face!=='north'){
          const xp=x-w*.5;
          post(xp,9.484,.496,.061,18.73,0x534a3d);
          for(let h=.623;h<19;h+=2.17){
            post(xp,h,.496,.09,.133,0x726253);
            box(xp,h,.359,.264,.062,.308,shade);
          }
          rod(xp,18.79,.491,xp,19.211,.055,.069,0x564937);
          rod(xp,.43,.495,xp,.221,.731,.075,0x534a3d);
          post(xp,18.789,.495,.146,.226,0x534a3d);
        }
        if(face!=='north'){
          box(x,4.933,-1.37,w*.814,.138,1.803,shade);
          post(x,4.47,-1.054,.024,.921,dark);
          post(x,4.024,-1.054,.163,.057,dark);
          ball(x,3.913,-1.054,.269,.327,.269,0xfff1c5);
          post(x,3.731,-1.054,.063,.076,dark);
          for(const f of [-1,1])rod(x+f*.057,3.754,-1.054,x+f*.153,4.025,-1.054,.012,dark);
        }
        box(x,spring+width+.376,-.113,w,.64,.653,granite);
        for(let j=0;j<6;j++)box(x-w/2,spring+.154+j*.306,-.109,w-width*2,.295,.686,granite);
        archivolt(x,spring,.232,width,.284,0xb8ac98);
        box(x,spring+width+.227,.331,.24,.576,.19,granite);
        if(face!=='north'){
          round(x,spring+width+.315,.438,.193,shade);
          flower(x,spring+width+.315,.463,.166);
        }
        for(let j=0;j<3;j++)box(x,5.82+.182*j,.036,w,.071,.541,limestone);
      }else{
        const pilaster=x-w/2;
        stripePier(pilaster,base,front-.07,.558,height,.632);
        for(const dy of [.844,2.44,2.626,4.03])box(pilaster,base+dy,front-.04,.724,.132,.787,granite);
        if(level===3&&feature){
          for(const s of [-1,1]){
            const xx=x+width*.5*s;
            arch(xx,spring+.071,front-.138,width*.5,.456,brick);
            archivolt(xx,spring+.071,front+.105,width*.5,.128,granite);
            box(xx,spring+width*.5+.54,front-.115,width,.946,.421,brick);
          }
          post(x,base+1.563,front,.098,3.131,limestone);capital(x,spring-.09,front,.137);
        }else if(level===3&&broad){
          box(x,base+3.994,front-.12,w,1.44,.512,brick);
          box(x,base+3.29,front-.03,w,.181,.651,granite);
          post(x,base+1.668,front,.112,3.212,granite);capital(x,base+3.146,front,.112);
        }else{
          arch(x,spring,front-.148,width,.563,brick);
          archivolt(x,spring,front+.135,width,.149,granite);
          box(x,spring+width+.318,front-.107,w-.592,.388,.51,brick);
          box(x,spring+width+.081,front+.234,.154,.373,.133,limestone);
        }
        if(!broad&&feature&&level===1){
          for(const s of [-1,1]){
            const xx=x+s*w*.39;
            add(scroll,granite,xx+.204,6.117,.058,.978,1.332,1.46,scrollTurn);
            box(xx,5.845,.642,.572,.442,1.06,limestone);
            post(xx,3.909,-.016,.231,.41,granite);
          }
        }
      }
    }
    const projection=feature&&!broad?.809:0;
    box(x,19.42,-1+projection*.5,w+.073,.231,2.731+projection,limestone);
    box(x,19.215,projection,w+.02,.11,.637,granite);
    for(let i=0;i<6;i++)box(x-w*.5+(i+.5)*w/6,19.084,projection+.15,.142,.26,.292,granite);
    if(feature&&index%3===0)gable(x+(broad?0:w*.5),19.529,projection+.061,w*1.856);
    else rail(x,19.53,projection-.121,w-.085);
    if(index%4===1){
      box(x,20.934,-2.81,.876,3.19,.861,brick);
      for(const dy of [21.56,22.304,22.49])box(x,dy,-2.81,1.04,.123,1.022,granite);
      for(const s of [-1,1])post(x+s*.247,22.727,-2.81,.135,.41,shade);
    }
  }
  sectionName('post');
  const count=13,width=2.96,len=count*width;
  const depth=2.48+len+2.48;
  // The 1911 public works record describes an upper courtyard of 60 by 50 ft.
  frame();
  const mid=-depth/2,wide=depth-.61;
  box(mid,3.139,mid,wide,6.278,wide,brick);
  box(mid,6.297,mid,18.34,.076,15.34,shade);
  for(const s of [-1,1]){
    const side=(wide-18.288)/2,span=(wide-15.24)/2;
    const xx=mid+s*(9.144+side/2),zz=mid+s*(7.62+span/2);
    box(xx,12.79,mid,side,13.07,wide,brick);
    box(mid,12.79,zz,18.288,13.07,span,brick);
    box(xx,19.339,mid,side+.082,.19,wide+.062,roof);
    box(mid,19.339,zz,18.288,.19,span,roof);
    for(const m of [0,1]){
      frame(mid+(m?9.144*s:0),mid+(m?0:7.62*s),m?-s*PI/2:(s>0?PI:0));
      for(let k=1;k<=3;k++){
        box(0,levels[k],0,m?15.24:18.288,.219,.249,granite);
        for(let j=-2;j<=2;j++)door(j*(m?2.89:3.51),levels[k]+.31,0,1.746,2.914);
      }
    }
    frame();
  }
  solid(mid,mid,wide,wide);
  // Two main street elevations and a northern return facing the old waterfront.
  for(const [x,z,a,face] of [[2.016,-depth/2,PI/2,'pedder'],[-depth/2,2.016,0,'desvoeux'],[-depth/2,-depth-2.016,PI,'north']]){
    frame(x,z,a);
    for(let i=0;i<count;i++){
      const xx=(count/2-i-.5)*width;
      const fancy=i<2||i>=count-2||i===6||i===7;
      bay(face==='pedder'?-xx:xx,width,face,i,fancy);
    }
    if(face==='north')solid(0,-.233,len,.761);
    else for(let i=0;i<=count;i++){
      const u=i*width-len/2;
      solid(u,-.073,.852,1.075);
      if((face==='pedder'?i:count-1-i)%4===2)solid(u,.555,.233,.505);
    }
    for(let k=1;k<=3;k++)stripePier(len*.5,levels[k],-.041,.586,levels[k+1]-levels[k],.654);
    box(len*.5,2.074,-.139,.677,3.857,.703,0x887f71);
    for(let j=0;j<12;j++)box(len*.5,.326+.317*j,-.138,.708,.305,.754,granite);
    box(0,19.456,-3.09,len,.58,6.04,roof);
    for(let s of [-1,1])box(0,20.49,-3.236+s*1.584,len,.19,3.783,roof,s*.546);
    box(0,21.427,-3.236,len,.203,.274,shade);
    for(let i=0;i<126;i++){
      const u=len*((i+.5)/126-.5);
      for(const s of [-1,1])rod(u,21.495,-3.236,u,19.629,-3.236+s*3.081,.043,0x635e58);
    }
  }
  tower(0,0);tower(0,-len-4.96);
  // On the western lane, the terminal bays stay at the main cornice.
  for(const [x,z,a] of [[-len-4.96,2.016,0],[-len-4.96,-depth-2.016,PI]]){
    frame(x,z,a);
    for(const f of [-1,1])bay(f*1.24,2.48,'end',2,false);
    solid(0,-.38,4.96,1.169);
  }
  frame();box(-len-4.96,9.794,-len/2-2.48,5.211,19.58,len+.29,brick);
  box(-len-4.96,19.647,-len/2-2.48,5.304,.149,len+.3,roof);
  box(-len-7.55,19.867,-len/2-2.48,.167,.551,len+.3,granite);
  solid(-len-4.96,-len/2-2.48,5.211,len+.29);
  sectionName('street');
}
