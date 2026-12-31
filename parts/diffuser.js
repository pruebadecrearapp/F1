window.GPHangarParts=window.GPHangarParts||{};
window.GPHangarParts.diffuser=function(g,i,ctx){
 const{box,carbon,acc,alu}=ctx;
 box(g,.7,.04,1.2,carbon,0,.2,0);
 for(let j=0;j<[3,6][i];j++)box(g,i?1:.7,.25,.04,i?acc:alu,i?-.15:0,.06,-.6+j*1.2/[2,5][i])
};
