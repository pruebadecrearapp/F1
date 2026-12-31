window.GPVehicleCore = (() => {
 const ARCH=[
  {n:'V6 Turbo',acc:27,cd:1,fuel:1,mu:1},
  {n:'V8 Atmosférico',acc:28.5,cd:.99,fuel:1.09,mu:.985},
  {n:'V10',acc:30,cd:.975,fuel:1.18,mu:.97}
 ];
 const ECOL=['#ffd23f','#e5383b','#2ec4ff','#39e07a','#c084fc','#f4f4f4'];

 function performance(c,up,gm,climate){
  const e=c.eng,base=ARCH[e?e.a:c.motor];
  const engine=e?{
   acc:base.acc*(1+.025*e.pow-.012*e.eff),
   cd:base.cd*(1-.015*e.pow+.006*e.eff),
   fuel:base.fuel*(1+.06*e.pow-.07*e.eff),
   wear:1+.05*e.pow,mu:base.mu
  }:{
   acc:[27,31,26][c.motor],cd:[1,1.05,.91][c.motor],
   fuel:[1,1.12,.94][c.motor],wear:1,mu:1
  };
  return{
   acc:engine.acc*(1+.025*up.motor),
   cd:(.0036+c.ala*.0005)*(c.nariz?.95:1)*engine.cd*[1.04,1,.95,1.03][gm]*(1-.025*up.aero),
   mu:[1.15,1.05,.96,1.02][gm]*(climate==3?[.62,.66,.58,1]:[1,1,1,.82])[gm]*(1+.02*up.chasis)*engine.mu,
   df:.0035+c.ala*.0008,
   fuel:engine.fuel*(1-.08*up.efi),
   wear:[1.8,1,.68,1][gm]*(gm==3&&climate!=3?2:1)*(1-.1*up.gomas)*engine.wear
  };
 }

 function stepVelocity(speed,acceleration,drag,braking,grade,dt){
  return Math.max(0,speed+dt*(acceleration-9.81*grade-drag*speed*speed-braking-2));
 }

 function stepDrive(state,input,performance,dt){
  let speed=state.speed;
  if(speed>0){
   speed=stepVelocity(speed,input.throttle>0?performance.acc*input.throttle:0,performance.cd,
    input.throttle<0||input.brake?32:0,0,dt);
  }else if(input.throttle>0){
   speed=Math.max(0,speed+30*input.throttle*dt);
  }else if(input.throttle<0){
   speed=Math.max(-12,speed+8*input.throttle*dt);
  }else{
   speed=Math.min(0,speed+10*dt);
  }

  const maxYaw=performance.mu*(22+performance.df*speed*speed)/Math.max(Math.abs(speed),1);
  const desiredYaw=input.steering*(speed===0?1:Math.sign(speed))*Math.min(Math.abs(speed)*.09,1.15);
  const yaw=Math.max(-maxYaw,Math.min(maxYaw,desiredYaw));
  return{speed,heading:state.heading-yaw*dt};
 }

 function loft(T,quality,st){
  const n=[8,14,24][quality],v=[],ix=[];
  st.forEach(([z,w,lo,hi,cx=0])=>{
   for(let j=0;j<n;j++){
    const a=j/n*2*Math.PI,c=Math.cos(a),q=Math.sin(a);
    v.push(cx+w*Math.sign(c)*Math.abs(c)**.7,(lo+hi)/2+(hi-lo)/2*Math.sign(q)*Math.abs(q)**.7,z);
   }
  });
  for(let i=0;i<st.length-1;i++)for(let j=0;j<n;j++){
   const a=i*n+j,b=i*n+(j+1)%n;
   ix.push(a,b,a+n,b,b+n,a+n);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return g;
 }

 function createWeave(T){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=64;
  const q=canvas.getContext('2d');
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){q.fillStyle=(i+j)%4<2?'#fff':'#d6d6d6';q.fillRect(i*8,j*8,8,8)}
  const texture=new T.CanvasTexture(canvas);texture.wrapS=texture.wrapT=T.RepeatWrapping;texture.repeat.set(14,14);texture.anisotropy=4;return texture;
 }

 function createCar(T,col,f,ctx){
  const{quality,teamColors,shine,mat,weave,engineColor,environment}=ctx,high=quality===2,segments=[10,18,32][quality],o=new T.Group(),
   finish=(c,r=.35,m=.25)=>quality===0?new T.MeshLambertMaterial({color:c}):shine(c,r,m),
   paint=high?new T.MeshPhysicalMaterial({color:col,roughness:.22,metalness:.36,clearcoat:.92,clearcoatRoughness:.12,envMapIntensity:1.1,...(environment?{envMap:environment}:{})}):finish(col,.42,.28),
   carbon=finish('#1c1f24',.75,.1),trim=col==teamColors[2]?finish('#B6E03A'):paint,
   add=(geo,m,x=0,y=0,z=0)=>{const e=new T.Mesh(geo,m);e.position.set(x,y,z);if(m===paint)e.userData.parkedTeamPaint=1;o.add(e);return e},
   B=(w,h,l,m,x,y,z)=>add(new T.BoxGeometry(w,h,l),m,x,y,z),
   rod=(x,y,z,len)=>{add(new T.CylinderGeometry(.035,.035,len,6),carbon,x,y,z).rotation.z=Math.PI/2},
   tip=f.nariz?3:2.7;
  carbon.map=quality?weave:null;
  add(loft(T,quality,[[-1.9,.18,.3,.6],[-1,.38,.2,.75],[0,.42,.18,.78],[.8,.3,.22,.7],[1.8,.17,.25,.55],[tip,.07,.27,.4]]),paint);
  [-.55,.55].forEach(x=>add(loft(T,quality,[[-1.6,.08,.2,.42,x*.6],[-.7,.3,.18,.55,x],[.2,.34,.18,.66,x],[.55,.26,.3,.62,x]]),paint));
  add(loft(T,quality,[[-1.9,.05,.6,.72],[-1,.17,.6,1],[-.45,.22,.65,1.18],[-.25,.14,.7,1.15]]),paint);
  B(.3,.12,.5,finish(engineColor(f)),0,1,-.9);
  B(1.7,.04,3.4,carbon,0,.14,-.3);
  add(new T.SphereGeometry(.2,high?24:quality?16:8,high?18:quality?12:6),finish('#ffffff',.16,.15),0,.86,.05);
  add(new T.TorusGeometry(.38,.05,8,20,Math.PI),carbon,0,.95,.2).rotation.x=Math.PI/2;
  B(.07,.32,.07,carbon,0,.82,.58);
  [0,1,2].forEach(i=>B(2-i*.1,.04,.22,i==2?trim:carbon,0,.16+i*.08,tip+.1-i*.2));
  [0,1].forEach(i=>B(1.5,.05,.3-i*.1,i?trim:carbon,0,1.12+i*(.16+f.ala*.05),-2-i*.12));
  [-1,1].forEach(s=>{B(.05,.28,.6,trim,s*1.02,.27,tip-.1);B(.05,.75,.62,paint,s*.77,1.05,-2.05);B(.06,.6,.15,carbon,s*.2,.75,-1.95)});
  if(high){
   const detail=finish('#dce0e5',.3,.65);
   B(.035,.015,1.7,trim,0,.789,.55);
   B(.035,.16,.5,carbon,0,.82,-1.58);
   [-1,1].forEach(s=>{
    B(.16,.1,.25,carbon,s*.57,.63,-.35);
    B(.11,.035,.46,detail,s*.32,.59,-.05);
    for(let i=0;i<5;i++)B(.012,.012,.22,detail,s*(.31+i*.025),.604,-.28+i*.075);
    const mirror=B(.15,.08,.12,paint,s*.69,.82,.72);mirror.rotation.z=s*.12;
    const suspension=add(new T.CylinderGeometry(.012,.018,1.45,8),carbon,s*.7,.44,.3);suspension.rotation.z=s*.16;suspension.rotation.x=.08;
   });
   B(.18,.055,.18,carbon,0,.91,-.5);
   B(.06,.16,.05,trim,0,.93,-.36);
  }
  const tyre=finish('#17181B',.85,0),band=mat(['#ff3b5c','#ffd23f','#ffffff','#2ec4ff'][f.gomas]),rim=finish('#8b8f98',.35,.6),brake=finish('#585d63',.42,.75),wheels=[],pivots=[];
  [1.7,-1.45].forEach((z,r)=>[-1,1].forEach(n=>{
   const w=r?.48:.36,piv=new T.Group(),wh=new T.Group(),part=(geo,m,x)=>{const e=new T.Mesh(geo,m);e.position.x=x;wh.add(e);return e};
   piv.position.set(n,.42,z);piv.add(wh);o.add(piv);wheels.push(wh);if(!r)pivots.push(piv);
   part(new T.CylinderGeometry(.4,.4,w,segments),tyre,0).rotation.z=Math.PI/2;
   [-w/2,w/2].forEach(e=>{part(new T.TorusGeometry(.34,.09,high?14:quality?10:6,segments),tyre,e*.8).rotation.y=Math.PI/2;part(new T.TorusGeometry(.29,.018,high?8:quality?6:4,segments),band,e*1.28).rotation.y=Math.PI/2});
   part(new T.CylinderGeometry(.21,.21,w+.1,high?24:quality?12:8),rim,0).rotation.z=Math.PI/2;
   if(high){
    part(new T.CylinderGeometry(.27,.27,.045,segments),brake,-w*.26).rotation.z=Math.PI/2;
    for(let i=0;i<10;i++){const a=i*Math.PI/5,spoke=part(new T.BoxGeometry(w+.1,.025,.13),carbon,0);spoke.position.y=Math.sin(a)*.13;spoke.position.z=Math.cos(a)*.13;spoke.rotation.x=a}
    const caliper=part(new T.BoxGeometry(.08,.16,.12),trim,w*.2);caliper.position.y=.2;caliper.position.z=.08;
   }else{part(new T.BoxGeometry(w+.13,.06,.38),carbon,0);part(new T.BoxGeometry(w+.13,.38,.06),carbon,0)}
   rod(n*.55,.55,z+.1,.8);rod(n*.55,.3,z-.1,.8);
  }));
  const led=new T.MeshBasicMaterial({color:'#4a0d0d',toneMapped:false});B(.24,.13,.06,led,0,.5,-2.22);o.userData={wheels,pivots,led};
  const sh=add(new T.CircleGeometry(1,[8,20,32][quality]),new T.MeshBasicMaterial({color:'#000000',transparent:true,opacity:.18}),0,.1,0);sh.rotation.x=-Math.PI/2;sh.scale.set(1.3,3,1);
  return o;
 }

 return{ARCH,ECOL,performance,stepVelocity,stepDrive,createWeave,createCar};
})();
