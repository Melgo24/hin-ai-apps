import {queensRoad} from './queens-road.js';
import {asiatic} from './asiatic.js';
// Approximate street envelopes. Facade references include FH01-313 (1933),
// the Antiquities Advisory Board assessment 207, Gwulo 53042, 17574 and 15054.
import * as T from 'three';
export function district({frame,display,box,ball,post,rod,solid,label,arch,windowBay,add,railing,prism,sectionName}){
 const {PI,sin,cos}=Math,half=PI/2;
 const cream=0xe5dac4,light=0xefe8d8,ash=0xb2a793,ochre=0xb5a187,bronze=0x927451,soot=0x423a34,wood=0x593c2c,ink=0x243331,glass=0x294349,roof=0x645e57;
 const {shade,chinaBay,hotelEntrance}=queensRoad({box,post,rod,label,add,ball});
 const fan=new T.CircleGeometry(1,24,0,PI),ring=new T.RingGeometry(.86,1,24,1,0,PI);
 function cornice(x,y,z,w,s=1){
   box(x,y-.16*s,z,w,.22*s,.47*s,ash);
   box(x,y-.03*s,z+.052*s,w+.04,.114*s,.61*s,light);
   box(x,y+.106*s,z+.071*s,w+.088,.17*s,.77*s,cream);
 }
 function blocks(x,z,w,h,n,base=0,c=cream){
   box(x,base+h/2,z-.154,w-.055,h,.38,0x857966);
   for(let i=0;i<n;i++)box(x,base+(i+.5)*h/n,z,w,h/n-.024,.312,i%4===2?c:0xd6cbb9);
 }
 function sash(x,y,z,w,h,div=2){
   box(x,y,z,w+.233,h+.284,.194,ash);
   box(x,y,z+.101,w,h,.147,soot);box(x,y,z+.184,w-.139,h-.134,.025,0x354852);
   for(let j=1;j<div;j++)box(x+w*(j/div-.5),y,z+.219,.046,h,.065,wood);
   for(let j of [-.073,.23])box(x,y+h*j,z+.231,w,.053,.085,soot);
   box(x,y-h*.5-.074,z+.127,w+.363,.158,.37,cream);
 }
 function ironwork(x,y,z,w,h=.81){
   for(const b of [.087,.7,.99])box(x,y+h*b,z,w,.047,.065,ink);
   const n=Math.round(w/.19);
   for(let j=0;j<=n;j++)box(x+w*(j/n-.5),y+.49*h,z,j%5?.023:.046,h,.034,ink);
 }
 function archTop(x,y,z,r,c,glazed=false){
   if(glazed)add(fan,glass,x,y,z-.053,r,r,1);
   add(ring,c,x,y,z+.051,r*1.146,r*1.146,1);
   box(x,y+r*1.081,z+.093,.243,.402,.147,light);
   if(glazed)for(let i=1;i<6;i++)rod(x,y,z,x+r*cos(PI*i/6),y+r*sin(PI*i/6),z,.019,soot);
 }
 function shop(x,z,w,h=4.37,style){
   box(x,h*.5,z,w,h,.2,wood);
   for(const dir of [-1,1]){
     const xx=x+dir*w*.247;
     box(xx,h*.525,z+.106,w*.456,h*.844,.052,glass);
     box(xx,.52,z+.127,w*.465,.674,.135,0x583d2d);
     box(xx,h*.765,z+.171,w*.47,.091,.092,bronze);
     box(xx,h*.86,z+.172,.048,h*.196,.09,bronze);
     rod(x+dir*.11,1.016,z+.228,x+dir*.11,1.56,z+.228,.021,bronze);
   }
   for(const s of [-1,0,1])box(x+s*w*.487,h*.498,z+.103,.098,h,.211,wood);
   box(x,.169,z+.167,w+.087,.205,.388,ash);
   if(style!==undefined){
     if(style>=0)display(x,z+.271,w,style);
   }else if(Math.abs(x)>1.6&&Math.round(Math.abs(x)*5)%3!==1)display(x,z+.271,w,Math.floor(Math.abs(x)*3)%6);
   for(let j=-2;j<=2;j++)box(x+j*w*.171,h*.918,z+.18,.037,h*.14,.063,wood);
 }
 function porch(x,y,z,r,c){
   arch(x,y,z-.201,r,.558,c);archTop(x,y,z+.065,r,ash);
   for(const s of [-1,1]){
     box(x+s*r,y-.087,z,.481,.192,.766,light);
     box(x+s*r,y-.257,z,.419,.11,.62,ash);
   }
 }
 function canopy(x,y,z,w,d,c){
   box(x,y,z+d*.5,w,.126,d,c,.077);box(x,y-.216,z+d,w,.292,.066,c);
   for(const s of [-1,1])rod(x+s*w*.423,y+1.425,z,x+s*w*.423,y-.085,z+d,.019,ink);
 }
 function body(x,z,w,h,d,c){
   frame();box(x,h*.5,z,w,h,d,c);solid(x,z,w,d);
   box(x,h+.067,z,w+.045,.14,d+.05,roof);
   for(let k=0;k<Math.floor(w/1.6);k++)box(x-w/2+.48+1.6*k,h+.148,z,.043,.038,d-.333,ochre);
   for(const s of [-1,1]){
     const u=x+s*w*.257;
     box(u,h+.533,z,3.39,.868,d*.478,ochre);
     for(let a of [-1,1]){
       box(u+a*.88,h+1.169,z,1.92,.105,d*.502,0x777064,0,0,-.322*a);
       for(let k=-1;k<=1;k++)box(u+a*1.69,h+.556,z+k*d*.141,.044,.482,d*.093,glass);
     }
     box(u+.669,h+1.014,z-.367*d,.903,1.776,1.28,ash);
     box(u+.669,h+1.957,z-.367*d,1.136,.105,1.421,cream);
   }
   for(const s of [-1,1]){
     box(x+s*(w/2-.088),h+.332,z,.202,.636,d,ash);box(x,h+.332,z+s*(d/2-.089),w,.635,.207,ash);
   }
 }
 function dome(x,z,y,r,h,c){
   frame(x,z);
   const profile=[[.998,0],[1,.069],[.99,.195],[.947,.338],[.878,.481],[.72,.69],[.55,.818],[.321,.924],[.099,.993],[0,1]];
   add(new T.LatheGeometry(profile.map(([u,v])=>new T.Vector2(u*r,v*h)),32),c,0,y,0,1,1,1);
   for(let i=0;i<12;i++)for(let j=0;j<8;j++){
     const a=i*PI/6,[u,v]=profile[j],[p,q]=profile[j+1];
     rod(u*r*sin(a),y+h*v,u*r*cos(a),p*r*sin(a),y+h*q,p*r*cos(a),.038,ash);
   }
   post(0,y+h+.087,0,.213,.191,bronze);post(0,y+h+.438,0,.041,.738,ink);
   ball(0,y+h+.797,0,.23,.26,.23,bronze);
 }
 // Alexandra Building. The west end rounds off the wedge between the two streets.
 sectionName('alexandra');
 const bend=.49,ax=52.5,az=.5,R=3.8,north=az-R*cos(bend),nx=ax-R*sin(bend);
 const rear=100,far=north-(rear-nx)*Math.tan(bend);
 prism([[nx,north+1.57],[rear,far+1.57],[rear,2.74],[ax,2.74],[ax-2.42,.65]],0,21.74,0xc3b6a2);
 function alexandraBay(x,w,round,index){
   const r=w*.406;
   box(x,10.995,-1.832,w+.052,21.83,.443,0x877c6d);
   shop(x,-1.512,w-.27,4.657,round?-1:index<3?0:[5,-1,4,3][index%4]);
   if(round&&index!==1)display(x,-1.248,w-.45,0);
   if(!round&&index%3===1){
     post(x-w/2,10.976,.336,.061,21.884,0x493d33);
     for(let h=1.2;h<22;h+=2.62)post(x-w/2,h,.336,.094,.103,bronze);
   }
   blocks(x-w/2,-.084,w-2*r,3.5,9);porch(x,3.414,0,r,cream);
   box(x,4.871,-.195,w+.032,.887,.502,cream);
   for(let j=0;j<4;j++){
     const y=5.18+j*4.177;
     box(x,y-.064,-.821,w+.044,.188,2.154,cream);cornice(x,y,0,w,.812);
     box(x-w*.5,y+2.021,-.098,.487,4.189,.58,cream);
     box(x-w*.5,y+.486,-.076,.628,.883,.662,ash);
     box(x-w*.5,y+3.146,.038,.592,.226,.693,light);
     if(j>=2){
       const m=j===3?2:1;
       for(let i=0;i<m;i++){
         const u=x+((i+.5)/m-.5)*w;
         arch(u,y+2.827,-.16,w/(2*m),.51,cream,m===2?1:.598);
         if(m===2)archTop(u,y+2.827,.116,w/(2*m),light);
       }
       if(m===2)post(x,y+1.46,0,.102,2.93,cream);
     }else box(x,y+3.696,-.125,w,.823,.536,cream);
     sash(x,y+1.847,-1.586,w*.712,2.806,3);
     for(const dir of [-1,1]){
       const u=x+dir*(w*.5-.356);
       if(j===1||j===2)post(u,y+1.652,.177,.11,3.161,light);
       post(u,y+2.982,.172,.156,.162,cream);
     }
     if(j===0||j===2)ironwork(x,y+.048,.098,w-.407);
     else box(x,y+.326,-.063,w,.596,.394,cream);
   }
   cornice(x,21.88,.065,w,1.25);
   box(x,22.444,-.121,w+.028,.939,.3,cream);
   box(x,22.46,.037,w*.816,.516,.058,ash);
   for(let m=-2;m<=2;m++)box(x+m*w*.154,22.476,.076,.092,.543,.077,light);
   box(x,22.973,-.112,w+.128,.138,.569,light);
   if(!round&&index%4===1){
     canopy(x,3.672,.057,w*.92,1.31,0xb3a384);
     box(x,23.648,-1.851,.991,3.693,1.023,0x9f7962);
     box(x,25.59,-1.851,1.226,.212,1.246,ash);
   }
 }
 const delta=(PI-bend)/3;
 for(let i=0;i<3;i++){
   const a=-(i+.5)*delta,w=2*R*sin(delta/2),dist=R*cos(delta/2);
   frame(ax+sin(a)*dist,az+cos(a)*dist,a);alexandraBay(0,w,true,i);
   label(0,4.79,.264,w+.264,.543,'A. S. WATSON  &  Co.   CHEMISTS',0x47453b,light,0,false,false,[2-i,3]);
   label(0,9.052,.367,w+.335,.48,'ALEXANDRA    BUILDING',cream,soot,0,false,false,[2-i,3]);
   if(i===1)label(0,3.395,-1.217,1.96,.422,'CHEMISTS',ink,cream);
 }
 for(const [x,z,a,dir,num] of [[ax,4.3,0,1,12],[nx,north,PI+bend,-1,14]]){
   frame(x,z,a);const width=(rear-x)/(num*Math.abs(cos(a)));
   for(let i=0;i<num;i++)alexandraBay(dir*(i+.5)*width,width,false,i);
   label(dir*3.974,4.738,.241,7.64,.713,'A. S. WATSON & Co.   CHEMISTS',ink,light);
 }
 frame(ax,az);
 add(new T.CylinderGeometry(1.456,3.687,3.249,16),0x76685a,0,24.124,0,1,1,1);
 for(const [y,r,h,c] of [[22.481,3.64,.318,cream],[25.704,1.627,.38,cream],[26.072,1.378,.446,ash],[26.392,1.51,.214,light],[28.733,1.269,.309,cream],[28.941,1.387,.174,light]])post(0,y,0,r,h,c);
 for(let j=0;j<8;j++){
   const a=j*PI/4;
   post(1.053*sin(a),27.565,1.053*cos(a),.132,2.28,cream);
   for(const y of [26.55,28.499])post(1.053*sin(a),y,1.053*cos(a),.183,.208,light);
   rod(3.568*sin(a),22.55,3.568*cos(a),1.44*sin(a),25.742,1.44*cos(a),.053,bronze);
 }
 dome(ax,az,29,1.211,1.16,0x586867);
 // Three-bay Pedder Building and the narrow block to its north.
 sectionName('pedder');
 body(-16.65,60.5,34.54,35.4,14.99,0xbeb398);
 frame(3,60.5,half);
 // 畢打行的石柱、門及櫥窗各有獨立碰撞。舊版以整面外牆封死三個拱口。
 solid(0,-1.939,15,.604);
 for(const s of [-1,1]){
   solid(2.403*s,-.068,1.084,.746);
   solid(7.057*s,-.068,1.067,.746);
 }
 box(0,.149,-1.231,14.961,.028,1.872,0xafa696);
 for(const s of [-1,1])box(0,.167,-1.231+s*.769,14.925,.021,.083,0x76614a);
 box(0,4.419,-1.287,14.942,.19,1.959,ash);
 box(0,19.922,-1.307,14.965,30.91,1.615,0xd8cebb);
 for(let j=-1;j<=1;j++){
   const x=4.807*j,w=j?3.19:4.049,r=j?1.39:1.964;
   shop(x,-2.273,w+.51,4.37,j<0?4:j>0?3:-1);
   box(x,4.276,-1.038,.33,.147,.33,ink);
   ball(x,4.135,-1.048,.235,.294,.235,0xfff1c5);
   if(!j){
     box(x,3.643,-1.931,w-.157,.547,.109,0x3b3027);
     label(x,3.633,-1.856,3.51,.352,'PEDDER  BUILDING',0x3b3027,light,0,false,false);
     for(const s of [-1,1]){
       box(x+s*1.741,1.864,-1.968,.476,1.087,.117,wood);
       box(x+s*1.741,1.864,-1.895,.395,1.01,.043,bronze);
       for(let v=0;v<7;v++)box(x+s*1.741,1.483+v*.127,-1.861,.333,.084,.039,ink);
       box(x+s*.922,1.634,-2.087,.086,3.093,.133,wood);
       for(const y of [1.025,1.534])rod(x+s*.11,y,-2.063,x+s*.11,y,-1.857,.023,bronze);
       rod(x+s*.11,1.024,-1.858,x+s*.11,1.535,-1.858,.038,bronze);
     }
     box(x,.188,-1.919,w+.089,.117,.621,ash);
   }
   porch(x,3.657,0,r,0xd9cebd);
   for(let i=0;i<13;i++){
     const a=(i+.5)*PI/13;
     box(x+cos(a)*(r+.137),3.657+sin(a)*(r+.137),.165,.215,(r+.112)*.219,.199,i===6?light:cream,0,0,a);
   }
   for(const s of [-1,1]){
     box(x+s*(r-.115),1.956,-.202,.174,3.429,.413,ash);
     for(let k=0;k<9;k++)box(x+s*(r-.115),.446+k*.367,.014,.193,.336,.193,cream);
   }
   box(x,5.623,-.116,4.829,j?1.239:.654,.587,cream);
   box(x,3.894+r,.289,.289,.673,.386,light);
   for(const s of [-1,1]){
     box(x+s*(r-.07),.502,-.131,.313,.732,.64,ash);
     for(const y of [.856,3.261,3.518])box(x+s*(r-.07),y,.018,.349,.127,.579,light);
   }
   for(let i=0;i<7;i++){
     const y=6.021+i*3.862;
     sash(x,y+1.751,-.435,w,2.774,j?3:4);
     if(i===0||i===1||i===5)ironwork(x,y+.237,-.109,w,.754);
     if(i===5)archTop(x,y+2.473,-.15,w*.452,cream,true);
     if(i>0&&i<5)box(x,y-.009,-.236,w+.278,.662,.582,0xcdbfaa);
   }
   for(const s of [-1,1]){
     const X=x+s*(w*.5+.334);
     for(const y of [.385,.927,3.643,5.192,5.726]){
       box(X,y,.035,.715,y<.5?.451:.154,.648,ash);
       box(X,y+.104,.11,.748,.062,.687,cream);
     }
     blocks(X,0,.628,9.85,22);
     box(X,20.166,-.119,.616,20.553,.764,cream);
     for(let u=-2;u<=2;u++)box(X+u*.109,21.86,.28,.046,14.36,.066,light);
     box(X,29.256,-.013,.898,.309,.923,light);box(X,29.012,-.023,.76,.16,.798,ochre);
   }
 }
 for(let s of [-1,1]){
   blocks(s*7.123,0,.806,9.815,22);blocks(s*2.401,.019,.964,5.744,13);
   box(s*7.073,19.933,-.15,.823,20.24,.759,cream);
   post(s*2.287,11.958,.496,.279,4.158,light);post(s*2.287,9.988,.496,.416,.382,ash);
   for(let t=0;t<3;t++)post(s*2.287,13.716+.139*t,.496,.285+.056*t,.146,cream);
   box(s*2.257,9.323,.281,.72,1.274,.846,ash);
 }
 for(let y of [5.973,9.819,29.873,33.394,35.455])cornice(0,y,.104,15,1.28);
 cornice(0,14.077,.436,5.626,1.094);
 const pediment=new T.Shape();pediment.moveTo(-2.967,0);pediment.lineTo(0,1.16);pediment.lineTo(2.967,0);pediment.closePath();
 add(new T.ExtrudeGeometry(pediment,{depth:.36,bevelEnabled:false}),ash,0,14.236,.157,1,1,1);
 for(let s of [-1,1])box(1.501*s,14.818,.495,3.348,.203,.698,light,0,0,-s*.373);
 for(let j=-8;j<=8;j++){
   box(j*.839,29.542,.374,.291,.394,.69,ash);
   ball(j*.839,29.323,.594,.212,.219,.202,cream);
   box(j*.839,9.542,.324,.168,.21,.315,light);
 }
 for(const s of [-1,1]){
   for(let i=0;i<8;i++){
     const a=i*PI/4;
     post(s*2.287+.273*cos(a),11.987,.496+.273*sin(a),.031,3.453,cream);
     ball(s*2.287+.314*cos(a),13.684,.496+.314*sin(a),.126,.182,.119,light);
   }
   post(s*7.28,16.71,.374,.058,32.978,0x524839);
 }
 for(let j=-2;j<=2;j++)sash(j*2.686,34.43,-.443,1.516,1.202);
 label(0,5.868,.682,4.606,.469,'PEDDER  BUILDING',cream,ink);
 body(-13.416,48.5,29.148,21.25,8.976,ochre);
 frame(2.968,48.5,half);solid(0,-.898,9,2.086);
 for(const x of [-3,0,3]){
   shop(x,-1.594,2.866);porch(x,3.262,0,1.25,ash);blocks(x-1.5,0,.545,3.346,8);
   for(let j=0;j<4;j++){
     const y=4.77+j*4.118;
     box(x-1.5,y+2.057,-.141,.414,4.148,.669,cream);arch(x,y+2.593,-.31,1.5,.506,ash,.846);
     windowBay(x,y+1.691,-1.88,1.39,2.57,wood,ash,true);
     ironwork(x,y,.038,2.873);box(x,y-.139,-.863,3,.219,2.363,cream);
   }
 }
 frame(2.968,48.5,half);
 cornice(0,21.264,0,9.03,1.18);
 box(0,21.033,-.805,9.016,.31,2.049,cream);
 blocks(4.43,0,.533,3.338,8);
 // Queen's Road junction. Recessed arcades and separate upper profiles.
 sectionName('queen');
 body(-17.51,78.188,37.028,29.74,20.31,0xbbb2a6);
 body(41.54,76.41,32.92,24.66,24.78,0xb89c83);
 function lengthwise(x,z,a,count,width,hotel){
   frame(x,z,a);const step=width/count;
   solid(0,-1.14,width,2.61);
   const h=hotel?24.66:29.74;
   // A thin return prevents one wing from filling the windows of its neighbour.
   box(0,h/2+2.5,-.539,width-.576,h-5,.543,hotel?0x9f755d:0xc7bba4);
   for(let j=0;j<count;j++){
     const X=step*(j+.5-count/2);
     const turn=(j===0&&((hotel&&a===0)||(!hotel&&a!==0)))||(j===count-1&&((!hotel&&a===0)||(hotel&&a!==0)));
     const storefront=hotel?[-1,3,-1,-1,5,2,-1,3][j]:[4,3,-1,5,2,-1,3,4,5][j];
     shop(X,turn?-.498:-1.521,step-(turn?.958:.169),5.07,storefront);
     blocks(X-step/2,-.048,.72,hotel?5.529:10.227,hotel?13:22);
     if(hotel){
       const r=step*.404;
       arch(X,4.39,-.216,r,.59,cream,.419);
       add(ring,ash,X,4.39,.108,r*1.095,r*.473,1);
       box(X,5.063,.128,.314,.491,.26,light);
       for(const s of [-1,1]){
         box(X+s*r,4.291,.035,.612,.263,.721,cream);
         box(X+s*r,.596,.011,.577,.909,.821,ash);
         for(const y of [1.091,3.997,4.205])box(X+s*r,y,.082,.594,.094,.79,cream);
       }
       for(const dir of [-1,1]){
         const u=X+dir*step*.403;
         post(u,2.047,.134,.162,3.69,ash);
         post(u,3.763,.134,.233,.27,cream);
       }
       if(!turn&&j%3===1&&(a===0?j>1:j<3))shade(X,4.13,.226,step*.808,1.523,0x8b5a46);
     }
     else{
       box(X,5.644,-.285,step,1.236,.541,cream);
       railing(X,5.977,.213,step-.48,light,true);
       for(const dir of [-1,1]){
         const u=X+dir*(step/2-.522);
         box(u,2.873,.16,.304,5.437,.286,ash);
         for(let k=0;k<12;k++)box(u,.353+.437*k,.269,.341,.409,.107,cream);
       }
       chinaBay(X,step,j,a===0,turn);
     }
     for(let m=0;m<(hotel?4:6);m++){
       const y=hotel?5.702+4.713*m:6.26+3.866*m;
       if(hotel){
         sash(X,y+1.916,-.242,step*.671,2.899,3);
         blocks(X-step/2,-.058,.636,4.7,11,y,ochre);
         if(m===0||m===3)archTop(X,y+2.737,.047,step*.357,cream,true);
         else box(X,y+3.427,.032,step*.779,.319,.505,cream);
         for(const d of [-1,1]){
           const u=X+d*step*.393;
           for(let k=0;k<9;k++)box(u,y+.353+k*.453,.107,.291,.438,.247,ochre);
           box(u,y+3.827,.148,.376,.176,.478,cream);
         }
         box(X,y-.116,.186,step,.211,.775,cream);
         ironwork(X,y,.434,step-.305);
       }else{
         sash(X,y+1.84,-.19,step*.686,2.634,3);
         box(X-step*.5,y+1.965,-.093,.611,3.925,.582,ash);
         box(X-step*.5,y+1.967,.198,.421,3.915,.122,cream);
         if(m===4||m===0)ironwork(X,y+.026,.229,step-.477);
         box(X,y+3.214,.113,step*.797,.14,.569,light);
         if((m*5+j)%7<2){
           const drop=(j%3)*.235+.745;
           box(X,y+3.155-drop/2,.272,step*.69,drop,.057,0xc6b699,.08);
           box(X,y+3.155-drop,.311,step*.712,.065,.073,wood);
         }
       }
     }
     if(!hotel){
       const p=X-step*.5;
       if(j%3===2){
         post(p,h*.5,.317,.059,h-.194,0x605646);
         for(let y=.875;y<h;y+=2.923)post(p,y,.317,.084,.109,0x7d6b55);
       }
       if((a===0?j===4:j===2))shade(X,9.311,.273,step*.785,1.247,0xc7b79e,true);
     }
   }
   for(let y of hotel?[5.541,15.066,24.607]:[6.113,10.198,25.67,29.74])cornice(0,y,.069,width,1.223);
   railing(0,h+.127,0,width,cream,true);
   if(hotel&&a!==0)hotelEntrance(step,step);
   if(!hotel){
     for(let k=0;k<count*4;k++)box((k+.5)*width/(count*4)-width*.5,5.842,.288,.174,.289,.455,cream);
   }
 }
 lengthwise(3,79,half,5,22,false);
 lengthwise(-16.55,90,0,9,39.1,false);
 lengthwise(23,77,-half,6,26,true);
 lengthwise(40.5,90,0,8,35,true);
 frame(3,90);
 blocks(0,0,.882,6.12,14);
 box(-2.177,4.317,.596,2.897,.963,.173,wood);
 label(-2.177,4.503,.691,2.77,.408,"QUEEN’S CAFETERIA",0xe4d5b6,ink,0,false,false);
 label(-2.177,4.085,.691,2.77,.431,'店 茶 后 皇',0xe4d5b6,ink,0,false,false);
 for(const s of [-1,1])rod(-2.177+s*1.079,4.711,.612,-2.177+s*1.079,5.812,.198,.024,ink);
 box(.064,5.301,-6.51,.606,.964,7.324,ink);
 label(.388,5.312,-6.514,7.211,.823,'CHINA  BUILDING',ink,cream,half);
 frame(23,90);
 blocks(0,0,.861,5.844,13);label(-.397,4.028,-2.171,3.237,.454,'HONGKONG  HOTEL',0x4b332b,light,-half);
 canopy(4.196,3.677,.224,7.772,1.967,0x635545);
 // Asiatic Building, terminating the view south down Pedder Street.
 asiatic({box,ball,frame,post,rod,add,display,solid},{body,blocks,sash,cornice,ironwork,archTop,dome});
 for(const s of [-1,1]){
   body(13+s*33.5,117,38.5,21.5,22.6,ash);
   frame(13+s*33.5,105.56,PI);
   for(let j=-4;j<=4;j++){
     shop(j*4.166,-.085,3.812);
     for(let f=0;f<4;f++)sash(j*4.166,6.671+4.197*f,-.276,2.003,2.78);
   }
   for(let y of [4.629,12.948,21.459])cornice(0,y,-.02,38.534);
 }
 // Striped traffic signal visible in the mid-thirties junction photograph.
 frame(14.91,21.76);solid(0,0,.904,.939);
 post(0,.079,0,.756,.174,ash);
 for(let j=0;j<9;j++)post(0,.269+j*.269,0,j<4?.18:.096,.271,j%2?ink:cream);
 const signalRim=new T.TorusGeometry(.116,.017,5,18);
 box(0,2.888,0,.503,1.129,.503,ink);
 for(let i=0;i<4;i++){
   frame(14.91,21.76,i*half);
   for(let j=0;j<3;j++){
     const y=3.222-j*.33;
     add(signalRim,0x312c24,0,y,.316,1,1,1);
     rod(0,y,.24,0,y,.296,.126,0x181e1c);
     rod(0,y,.295,0,y,.307,.097,[0x9d4133,0xac7842,0x2e5a46][j]);
     box(0,y+.123,.359,.283,.038,.269,ink,.157);
   }
 }
 post(0,3.486,0,.346,.123,ink);ball(0,3.626,0,.337,.26,.337,ink);
 frame(15.51,94.458);solid(0,0,1.96,1.96);
 box(0,.143,0,2.082,.286,2.082,ash);post(0,1.547,0,.107,2.651,ink);
 add(new T.CylinderGeometry(.159,1.445,.793,8),0x565749,0,3.111,0,1,1,1);
 for(let i=0;i<8;i++)rod(0,2.034,0,1.179*sin(PI*i/4),2.746,1.179*cos(PI*i/4),.033,ink);
 ball(0,3.584,0,.226,.31,.226,bronze);
 sectionName('street');frame();
}
