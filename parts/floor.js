window.GPHangarParts=window.GPHangarParts||{};
window.GPHangarParts.floor=function(g,i,ctx){
 const{box,carbon,acc,alu}=ctx;
 box(g,3,.05,1.5,carbon,0,0,0);
 for(let j=0;j<[0,2,5][i];j++)box(g,i==2?2.4:1.4,.09,.04,i==2?acc:alu,0,.05,-.6+j*1.2/([0,1,4][i]||1))
};
