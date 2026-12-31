window.GPHangarParts=window.GPHangarParts||{};
window.GPHangarParts.brakes=function(g,i,ctx){
 const{EM,acc,box,cyl,rod,mesh,T}=ctx,r=[.23,.27,.31][i];
 for(const x of[-1.8,1.6])for(const s of[-1,1]){
  const n=s*1.03;
  cyl(g,r,[.08,.06,.1][i],i?EM.dark:EM.steel,x,.36,n,'n');cyl(g,r*.42,.14,i?EM.gold:EM.dark,x,.36,n,'n');
  for(let k=0;k<8;k++){const a=k*Math.PI/4;cyl(g,.022,[.09,.07,.11][i],EM.black,x+Math.cos(a)*r*.7,.36+Math.sin(a)*r*.7,n,'n')}
  mesh(new T.TorusGeometry(r*.95,.065,8,20,Math.PI*.6),g,[EM.red,EM.gold,acc][i],x,.36,n+s*.02).rotation.z=.6;
  if(i==2){box(g,.24,.16,.12,EM.dark,x+.4,.36,n);rod(g,[x+.4,.36,n],[x+.1,.36,n],EM.black)}
 }
};
