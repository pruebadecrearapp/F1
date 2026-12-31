window.GPHangarParts=window.GPHangarParts||{};
window.GPHangarParts.wExt=function(g,s,d,m,x,y,z,ctx){
 const geo=new ctx.T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});geo.translate(0,0,-d/2);
 const o=new ctx.T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o
};
window.GPHangarParts.wFoil=function(g,c,w,m,x,y,z,a,gurney,ctx){
 const s=new ctx.T.Shape();s.moveTo(c/2,0);s.quadraticCurveTo(c*.35,.045,-c/2,c*.3);s.quadraticCurveTo(-c*.05,-.05,c/2,0);
 const o=window.GPHangarParts.wExt(g,s,w,m,x,y,z,ctx);o.rotation.z=-a;
 if(gurney)ctx.box(o,.012,.04,w,ctx.alu,-c/2,c*.3+.015,0);
 return o
};
