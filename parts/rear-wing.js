window.GPHangarParts=window.GPHangarParts||{};
window.GPHangarParts.rearWing=function(g,i,u,ctx){
 const{T,acc,alu,carbon,numMat,lampRed,box,wExt,wFoil}=ctx,w=1.3,h=[.22,.32,.44][i],n=[2,2,3][i];
 for(let k=0;k<n;k++)wFoil(g,.3-k*.07,w-.03,k==n-1?acc:carbon,-k*.13,k*.085,0,[0,.15,.3][i]+k*.22,u>=1&&k==n-1,ctx);
 for(const z of i==2?[-.1,.1]:[0])g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[.75,-.32,z],[.3,.12,z],[.08,.17,z],[-.02,.04,z]].map(p=>new T.Vector3(...p))),20,.025,8),carbon));
 if(!i)box(g,.15,.045,.05,alu,-.07,.11,0);
 box(g,.02,.11,.02,carbon,-.14,-.05,0);box(g,.04,.05,.12,lampRed,-.15,-.11,0);
 if(u>=2)wFoil(g,.16,w-.03,carbon,-.06,-.18,0,.15,false,ctx);
 for(const s of[-1,1]){
  const f=.2,b=.34,p=new T.Shape();p.moveTo(f,-.06);p.lineTo(f,.03);p.quadraticCurveTo(0,h*.5,-.1,h);p.lineTo(-b,h);p.lineTo(-b,-.02);p.quadraticCurveTo(-.1,-.13,f,-.06);
  wExt(g,p,.025,acc,0,0,s*w/2,ctx);
  const num=new T.Mesh(new T.PlaneGeometry(.17,.12),numMat);num.position.set(-.19,h*.45,s*(w/2+.015));if(s<0)num.rotation.y=Math.PI;g.add(num);
  if(u>=2)for(let j=0;j<3;j++)box(g,.03,.012,.1,alu,-.13-j*.08,h+.006,s*w/2);
  if(u>=3){box(g,.02,.08,.015,carbon,-.22,h+.04,s*w/2);wFoil(g,.14,.24,acc,-.22,h+.08,s*w/2,.35,true,ctx)}
 }
 g.userData.key=i+','+u
};
