window.GPHangarParts=window.GPHangarParts||{};
window.GPHangarParts.frontWing=function(g,i,u,ctx){
 const{T,acc,alu,carbon,numMat,lampRed,box,wExt,wFoil}=ctx,w=2,h=[.15,.21,.29][i];
 wFoil(g,.3,w,carbon,.06,-.02,0,.04,false,ctx);
 for(const s of[-1,1]){
  for(let k=0;k<=i;k++)wFoil(g,.2-k*.035,.72,k==i?acc:carbon,-.09-k*.1,.025+k*.06,s*.62,.2,u>=1&&k==i,ctx);
  box(g,.1,.18,.025,carbon,-.06,.08,s*.1);
  if(u>=1)box(g,.2,.012,.14,carbon,.06,.06,s*1.07).rotation.z=-.3;
  if(u>=2)for(const z of[.42,.8])box(g,.2,.1,.012,alu,-.13,.05+i*.045,s*z);
  if(u>=3){wFoil(g,.14,.34,acc,.02,h+.06,s*.82,.3,false,ctx);box(g,.02,.1,.012,carbon,.02,h+.02,s*.66)}
 }
 for(const s of[-1,1]){
  const f=.24,b=.3,p=new T.Shape();p.moveTo(f,-.06);p.lineTo(f,.03);p.quadraticCurveTo(0,h*.5,-.1,h);p.lineTo(-b,h);p.lineTo(-b,-.02);p.quadraticCurveTo(-.1,-.13,f,-.06);
  wExt(g,p,.025,acc,0,0,s*w/2,ctx);
  const num=new T.Mesh(new T.PlaneGeometry(.17,.12),numMat);num.position.set(-.19,h*.45,s*(w/2+.015));if(s<0)num.rotation.y=Math.PI;g.add(num)
 }
 g.userData.key=i+','+u
};
