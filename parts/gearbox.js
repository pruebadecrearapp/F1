window.GPHangarParts=window.GPHangarParts||{};
window.GPHangarParts.gearbox=function(g,i,ctx){
 const{EM,acc,box,cyl}=ctx,L=[.62,1][i],k=i?5:6;
 cyl(g,.16,L,EM.steel,0,0,0,'x');for(const x of[-L/2,L/2])cyl(g,.21,.06,EM.dark,x,0,0,'x');box(g,L*.9,.08,.3,EM.dark,0,-.14,0);
 cyl(g,.025,L+.16,EM.steel,0,.23,0,'x');
 for(let j=0;j<k;j++){const r=i?.08+j*.015:.11-j*.007,x=-L/2+.09+j*(L-.18)/(k-1),m=i?EM.gold:acc;cyl(g,r,.04,m,x,.23,0,'x');
  for(let t=0;t<10;t++){const a=t*Math.PI/5;box(g,.04,.03,.03,m,x,.23+Math.sin(a)*r,Math.cos(a)*r)}
 }
 for(const s of[-1,1]){cyl(g,.04,.42,EM.steel,-.05,0,s*.34,'n');cyl(g,.09,.1,EM.black,-.05,0,s*.56,'n')}
};
