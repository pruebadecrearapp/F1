window.GPHangarParts=window.GPHangarParts||{};
window.GPHangarParts.suspension=function(g,i,ctx){
 const{EM,acc,box,cyl,rod,mesh,T}=ctx,spring=i?EM.red:EM.gold;
 for(const x of[-1.8,1.6])for(const s of[-1,1]){
  const ix=x*.72,top=i?.2:.8;
  for(const[y,yi]of[[.22,.3],[.52,.6]])for(const dx of[-.28,.28])rod(g,[x,y,s*.72],[ix+dx,yi,s*.22],EM.black);
  rod(g,[x,i?.52:.22,s*.68],[ix,top,s*.22],acc);
  box(g,.1,.4,.08,EM.steel,x,.37,s*.72);cyl(g,.11,.1,EM.dark,x,.37,s*.78,'n');
  cyl(g,.035,.34,EM.steel,ix,top,s*.16,'n');
  for(let k=0;k<6;k++)mesh(new T.TorusGeometry(.07,.017,6,16),g,spring,ix,top,s*(.05+k*.045))
 }
};
