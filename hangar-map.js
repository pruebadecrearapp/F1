window.GPHangarMap={create({T,S,M,mesh,box,cyl,carbon,alu,rubber,glass,wall,acc,white,red,TEAM_NAMES,TEAM_COL,sign}){
const SLOT_POS=Array.from({length:8},(_,i)=>[i<4?24:112,[15,57,99,141][i%4]]);
const shellBox=(p,w,h,d,m,x,y,n)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,-n);p.add(o);return o};
const signTexture=(i)=>{const c=document.createElement('canvas');c.width=512;c.height=128;const q=c.getContext('2d'),ink=i===7?'#171a1e':'#fff';q.fillStyle=TEAM_COL[i];q.fillRect(0,0,512,128);q.fillStyle='#171a1e';q.fillRect(0,0,112,128);q.textBaseline='middle';q.textAlign='center';q.fillStyle='#fff';q.font='italic 900 72px system-ui';q.fillText('0'+(i+1),56,68,100);q.fillStyle=ink;q.font='900 44px system-ui';q.fillText(TEAM_NAMES[i],312,68,370);return new T.CanvasTexture(c)};
const shellBase=new T.Group(),shellWall=M('#3a3f46',.8),shellRoof=M('#252a30',.55),shellSignBase=new T.MeshBasicMaterial({color:'#171a1e'});
const shellWindow=new T.MeshBasicMaterial({color:'#9ed8f3',transparent:true,opacity:.3,side:T.DoubleSide,depthWrite:false});
const shellSkylight=new T.MeshBasicMaterial({color:'#c5e9f8',transparent:true,opacity:.18,side:T.DoubleSide,depthWrite:false});
shellBox(shellBase,48,.1,30,M('#596068',.55),0,-.05,0);
const arc=Array.from({length:17},(_,i)=>{const a=i/16*Math.PI;return[6+4*Math.sin(a),15*Math.cos(a)]});
const vault=(x0,x1,m)=>{const v=[],ix=[];arc.forEach(([y,n],i)=>{v.push(x0,y,-n,x1,y,-n);if(i<16){const j=i*2;ix.push(j,j+1,j+2,j+1,j+3,j+2)}});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();shellBase.add(new T.Mesh(g,m))};
const merge=list=>{const v=[],nm=[];for(const src of list){const g=src.toNonIndexed();v.push(...g.attributes.position.array);nm.push(...g.attributes.normal.array)}const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(v,3));o.setAttribute('normal',new T.Float32BufferAttribute(nm,3));return o};
const block=(w,h,d,x,y,n)=>new T.BoxGeometry(w,h,d).translate(x,y,-n);
const rib=(x,r)=>new T.TubeGeometry(new T.CatmullRomCurve3(arc.map(([y,n])=>new T.Vector3(x,y+.05,-n))),32,r,6);
const roofMat=M('#aab3be',.45,.4),gableMat=M('#59616c',.7);roofMat.side=gableMat.side=shellSkylight.side=T.DoubleSide;
vault(-24,-6,roofMat);vault(6,24,roofMat);vault(-6,6,shellSkylight);
shellBase.add(new T.Mesh(merge([-18,-12,-6,0,6,12,18].map(x=>rib(x,.12))),alu));
const gable=new T.Shape();gable.moveTo(15,0);gable.absellipse(0,0,15,4,0,Math.PI,false);
for(const x of [-24,24]){const o=new T.Mesh(new T.ShapeGeometry(gable,24),gableMat);o.position.set(x,6,0);o.rotation.y=Math.PI/2;shellBase.add(o)}
const trim=new T.Mesh(merge([-24.15,24.15].flatMap(x=>[rib(x,.32),...[-14.8,-4.4,4.4,14.8].map(n=>block(.6,6,.7,x,3,n))])),acc);trim.userData.hangarAccent=1;shellBase.add(trim);
const shade=document.createElement('canvas');shade.width=shade.height=128;{const q=shade.getContext('2d');q.shadowColor='rgba(0,0,0,.65)';q.shadowBlur=14;q.shadowOffsetX=128;q.fillRect(-112,16,96,96)}
const shadow=new T.Mesh(new T.PlaneGeometry(62,40),new T.MeshBasicMaterial({map:new T.CanvasTexture(shade),transparent:true,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.position.y=-.08;shellBase.add(shadow);
for(const x of [-24,24])for(const n of [-9.5,9.5]){
 shellBox(shellBase,.3,3.15,11,shellWall,x,1.575,n);
 shellBox(shellBase,.3,.65,11,shellWall,x,5.475,n);
 shellBox(shellBase,.08,2,10.8,shellWindow,x,4.15,n);
 for(const dn of [-5.4,0,5.4])shellBox(shellBase,.16,2,.14,alu,x,4.15,n+dn);
}
shellBox(shellBase,48,3.4,.3,shellWall,0,1.7,15);
shellBox(shellBase,20,3.4,.3,shellWall,-14,1.7,-15);shellBox(shellBase,20,3.4,.3,shellWall,14,1.7,-15);
for(const x of [-24,24]){
 const plaque=new T.Mesh(new T.PlaneGeometry(14,3.5),shellSignBase);
 plaque.position.set(x+(x<0?-.4:.4),7.6,0);plaque.rotation.y=x<0?-Math.PI/2:Math.PI/2;plaque.userData.hangarSign=1;shellBase.add(plaque);
}
for(const n of [-15,15]){shellBox(shellBase,48,2.6,.08,shellWindow,0,4.7,n);for(let x=-24;x<=24;x+=8)shellBox(shellBase,.25,2.7,.25,alu,x,4.7,n)}
const shellSignMaterial=TEAM_NAMES.map((_,i)=>new T.MeshBasicMaterial({map:signTexture(i)}));
const shellTeams=Array.from({length:8},(_,i)=>i),hangars=SLOT_POS.map(([x,n])=>{const g=shellBase.clone(true);g.position.set(x,0,-n);S.add(g);return g});
const pit=merge([block(8,.02,.2,0,.055,3),block(8,.02,.2,0,.055,-3),block(.2,.02,6,-4,.055,0),block(.2,.02,6,4,.055,0),block(1,.02,6,-3,.055,0)]);
hangars.forEach((g,i)=>{const o=new T.Mesh(pit,acc);o.position.x=SLOT_POS[i][0]<68?29.5:-29.5;o.userData.hangarAccent=1;g.add(o)});
let parkedCars=[],parkedPaint=[];
function updateHangars(activeTeam){
 const teams=[activeTeam,...Array.from({length:8},(_,i)=>i).filter(i=>i!==activeTeam)];
 shellTeams.splice(0,shellTeams.length,...teams);
 hangars.forEach((g,slot)=>g.traverse(o=>{
  if(o.userData.hangarAccent)o.material=teamAccent[shellTeams[slot]];
  if(o.userData.hangarSign){o.material=shellSignMaterial[shellTeams[slot]];o.userData.team=shellTeams[slot]}
 }));
 parkedCars.forEach((g,slot)=>g.traverse(o=>{if(o.userData.parkedTeamPaint)o.material=parkedPaint[shellTeams[slot+1]]}));
}
const teamAccent=TEAM_COL.map(c=>M(c,.45,.2));
const field=new T.Mesh(new T.PlaneGeometry(300,390),M('#34443a',.95));field.rotation.x=-Math.PI/2;field.position.set(68,-.12,-78);S.add(field);
function makeOvalRoad(){
 const count=192,rx=92,rz=145,width=4,positions=[],indices=[];
 for(let i=0;i<count;i++){
  const a=i/count*Math.PI*2,cx=68+rx*Math.cos(a),cz=-78+rz*Math.sin(a);
  let nx=Math.cos(a)/rx,nz=Math.sin(a)/rz,l=Math.hypot(nx,nz);nx/=l;nz/=l;
  positions.push(cx+nx*width,.015,cz+nz*width,cx-nx*width,.015,cz-nz*width);
  const j=i*2,k=((i+1)%count)*2;indices.push(j,k,j+1,j+1,k,k+1);
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setIndex(indices);g.computeVertexNormals();
 const road=new T.Mesh(g,new T.MeshStandardMaterial({color:'#292d31',roughness:.95,side:T.DoubleSide}));S.add(road);
}
makeOvalRoad();
{const kerbs=new T.InstancedMesh(new T.BoxGeometry(3.9,.08,.7),M('#ffffff',.8),400),o=new T.Object3D();let k=0;
for(const side of [-4.3,4.3])for(let i=0;i<200;i++){const a=i/200*Math.PI*2,rx=92+side,rz=145+side,x=68+rx*Math.cos(a);if(Math.abs(x-68)<21)continue;
 o.position.set(x,.03,-78+rz*Math.sin(a));o.rotation.y=Math.atan2(-rz*Math.cos(a),-rx*Math.sin(a));o.updateMatrix();kerbs.setMatrixAt(k,o.matrix);kerbs.setColorAt(k++,new T.Color(i%2?'#d93a2f':'#f4f1ea'))}
kerbs.count=k;S.add(kerbs)}
box(S,40,.04,302,M('#292d31',.95),68,.015,78);
for(const x of [48,58,78,88])box(S,.12,.025,302,white,x,.045,78);
for(let n=-64;n<=220;n+=8)box(S,.18,.025,3,acc,68,.05,n);
const treeCount=180,treeTrunk=new T.InstancedMesh(new T.CylinderGeometry(.22,.34,2,7),M('#554332'),treeCount);
const treeTop=new T.InstancedMesh(new T.ConeGeometry(1.8,5,8),M('#31563a'),treeCount),treePose=new T.Object3D();
for(let i=0;i<treeCount;i++){
 const a=i/treeCount*Math.PI*2,x=68+105*Math.cos(a),z=-78+161*Math.sin(a);
 treePose.position.set(x,1,z);treePose.rotation.y=-a;treePose.updateMatrix();treeTrunk.setMatrixAt(i,treePose.matrix);
 treePose.position.set(x,4.2,z);treePose.updateMatrix();treeTop.setMatrixAt(i,treePose.matrix);
}
treeTrunk.instanceMatrix.needsUpdate=true;treeTop.instanceMatrix.needsUpdate=true;S.add(treeTrunk,treeTop);
treeTrunk.castShadow=treeTrunk.receiveShadow=treeTop.castShadow=treeTop.receiveShadow=false;
const noRaycast=()=>{},instance=(geometry,material,count)=>{const o=new T.InstancedMesh(geometry,material,count);o.castShadow=o.receiveShadow=false;o.raycast=noRaycast;S.add(o);return o};
const lampSites=[];
for(const n of [-52,-18,36,78,120,174,208])for(const x of [49.5,86.5])lampSites.push([x,-n,0]);
for(let i=0;i<48;i++){
 const a=i/48*Math.PI*2;
 for(const side of [-1,1])lampSites.push([68+(92+side*6)*Math.cos(a),-78+(145+side*6)*Math.sin(a),a]);
}
const lampPost=instance(new T.CylinderGeometry(.12,.18,5.4,8),M('#48515b',.55,.65),lampSites.length);
const lampHead=instance(new T.BoxGeometry(.8,.22,.55),new T.MeshBasicMaterial({color:'#ffdfa0'}),lampSites.length),lampPose=new T.Object3D();
lampSites.forEach(([x,z,a],i)=>{
 lampPose.position.set(x,2.7,z);lampPose.rotation.set(0,a||0,0);lampPose.updateMatrix();lampPost.setMatrixAt(i,lampPose.matrix);
 lampPose.position.set(x,5.35,z);lampPose.updateMatrix();lampHead.setMatrixAt(i,lampPose.matrix);
});
lampPost.instanceMatrix.needsUpdate=lampHead.instanceMatrix.needsUpdate=true;
function signTextureFor(main,sub,accentColor){
 const c=document.createElement('canvas');c.width=512;c.height=192;const q=c.getContext('2d');
 q.fillStyle='#171a1e';q.fillRect(0,0,c.width,c.height);q.fillStyle=accentColor;q.fillRect(0,0,14,c.height);
 q.fillStyle='#fff';q.textAlign='center';q.textBaseline='middle';q.font='bold 76px system-ui';q.fillText(main,270,83,420);
 q.font='bold 28px system-ui';q.fillText(sub,270,151,420);return new T.CanvasTexture(c);
}
const speedSignGeo=new T.PlaneGeometry(2.4,1.5),speedSignMat=new T.MeshBasicMaterial({map:signTextureFor('80','km/h','#e33')});
const speedSites=[];
for(const n of [0,78,156])for(const [x,yawSign] of [[49.5,Math.PI/2],[86.5,-Math.PI/2]])speedSites.push([x,-n,yawSign]);
for(const a of [Math.PI/4,3*Math.PI/4,5*Math.PI/4,7*Math.PI/4]){
 const x=68+92*Math.cos(a),z=-78+145*Math.sin(a),yawSign=Math.atan2(-Math.cos(a),-Math.sin(a));speedSites.push([x,z,yawSign]);
}
const speedPost=instance(new T.CylinderGeometry(.07,.09,3,7),M('#515961',.6,.65),speedSites.length),speedBoards=instance(speedSignGeo,speedSignMat,speedSites.length);
speedSites.forEach(([x,z,yawSign],i)=>{
 lampPose.position.set(x,1.5,z);lampPose.rotation.set(0,0,0);lampPose.updateMatrix();speedPost.setMatrixAt(i,lampPose.matrix);
 lampPose.position.set(x,3.15,z);lampPose.rotation.set(0,yawSign,0);lampPose.updateMatrix();speedBoards.setMatrixAt(i,lampPose.matrix);
});
speedPost.instanceMatrix.needsUpdate=speedBoards.instanceMatrix.needsUpdate=true;
function portalTexture(label,color){
 const c=document.createElement('canvas');c.width=512;c.height=128;const q=c.getContext('2d');
 q.fillStyle='#171a1e';q.fillRect(0,0,c.width,c.height);q.fillStyle=color;q.fillRect(0,0,12,c.height);
 q.fillStyle='#fff';q.font='bold 44px system-ui';q.textAlign='center';q.textBaseline='middle';q.fillText(label,264,66,460);return new T.CanvasTexture(c);
}
const portalN=[67,-223],portalPosts=instance(new T.BoxGeometry(.65,7,.65),M('#46505a',.45,.7),4),portalBeams=instance(new T.BoxGeometry(40,.7,.8),carbon,2);
const portalSignGeo=new T.PlaneGeometry(12,1.5);
portalN.forEach((z,i)=>{
 for(const x of [48,88]){
  const ix=i*2+(x==88?1:0);lampPose.position.set(x,3.5,z);lampPose.rotation.set(0,0,0);lampPose.updateMatrix();portalPosts.setMatrixAt(ix,lampPose.matrix);
 }
 lampPose.position.set(68,7.2,z);lampPose.rotation.set(0,0,0);lampPose.updateMatrix();portalBeams.setMatrixAt(i,lampPose.matrix);
 const p=new T.Mesh(portalSignGeo,new T.MeshBasicMaterial({map:portalTexture(i?'ÓVALO · SALIDA':'ÓVALO · ENTRADA',TEAM_COL[i?7:0])}));
 p.position.set(68,6.1,z+(i?-.48:.48));p.rotation.y=i?Math.PI:0;p.castShadow=p.receiveShadow=false;p.raycast=noRaycast;S.add(p);
});
portalPosts.instanceMatrix.needsUpdate=portalBeams.instanceMatrix.needsUpdate=true;
const arrowShape=new T.Shape();arrowShape.moveTo(0,1.15);arrowShape.lineTo(.58,.25);arrowShape.lineTo(.2,.25);arrowShape.lineTo(.2,-1);arrowShape.lineTo(-.2,-1);arrowShape.lineTo(-.2,.25);arrowShape.lineTo(-.58,.25);arrowShape.closePath();
const arrowGeo=new T.ShapeGeometry(arrowShape);arrowGeo.rotateX(-Math.PI/2);
const arrows=instance(arrowGeo,new T.MeshBasicMaterial({color:'#f2f2ed',side:T.DoubleSide}),42);
let ai=0;
for(let n=-48;n<=208;n+=32)for(const [x,yawArrow] of [[60,0],[76,Math.PI]]){lampPose.position.set(x,.065,-n);lampPose.rotation.set(0,yawArrow,0);lampPose.updateMatrix();arrows.setMatrixAt(ai++,lampPose.matrix)}
for(let i=0;i<24;i++){
 const a=i/24*Math.PI*2,x=68+92*Math.cos(a),z=-78+145*Math.sin(a);
 const tx=-92*Math.sin(a),tz=145*Math.cos(a),yawArrow=Math.atan2(-tx,-tz);
 lampPose.position.set(x,.065,z);lampPose.rotation.set(0,yawArrow,0);lampPose.updateMatrix();arrows.setMatrixAt(ai++,lampPose.matrix);
}
arrows.instanceMatrix.needsUpdate=true;
const coneCount=24,cones=instance(new T.ConeGeometry(.34,.9,8),M('#ed6b2d',.6,.15),coneCount);
const coneBands=instance(new T.CylinderGeometry(.23,.28,.1,8),M('#f5eee0',.5,.1),coneCount);
for(let i=0;i<coneCount;i++){
 const side=i%2?1:-1,z=i<12?67:-223,x=68+side*(13+Math.floor(i/2)%3*2);
 lampPose.position.set(x,.45,z+(i<12?Math.floor(i/2)*.8:-Math.floor(i/2)*.8));lampPose.rotation.set(0,0,0);lampPose.updateMatrix();cones.setMatrixAt(i,lampPose.matrix);
 lampPose.position.y=.52;lampPose.updateMatrix();coneBands.setMatrixAt(i,lampPose.matrix);
}
cones.instanceMatrix.needsUpdate=coneBands.instanceMatrix.needsUpdate=true;
const fenceCount=150,fences=instance(new T.BoxGeometry(3,.72,.14),M('#555c60',.75,.35),fenceCount);
for(let i=0;i<fenceCount;i++){
 const a=i/fenceCount*Math.PI*2,x=68+110*Math.cos(a),z=-78+167*Math.sin(a);
 const tx=-110*Math.sin(a),tz=167*Math.cos(a);
 lampPose.position.set(x,.42,z);lampPose.rotation.set(0,Math.atan2(-tz,tx),0);lampPose.updateMatrix();fences.setMatrixAt(i,lampPose.matrix);
}
fences.instanceMatrix.needsUpdate=true;
const gymSites=SLOT_POS.flatMap(([x,n])=>[-9,0,9].map(dx=>[x+dx,-(n-7)]));
const gymDecks=instance(new T.BoxGeometry(2.6,.18,1.2),carbon,gymSites.length);
const gymBelts=instance(new T.BoxGeometry(2.1,.04,.86),rubber,gymSites.length);
const gymSupports=instance(new T.BoxGeometry(.12,1.05,.12),alu,gymSites.length*2);
const gymConsoles=instance(new T.BoxGeometry(.62,.42,.14),carbon,gymSites.length);
const gymScreens=instance(new T.BoxGeometry(.48,.28,.035),new T.MeshBasicMaterial({color:'#53c8e8'}),gymSites.length);
gymSites.forEach(([x,z],i)=>{
 lampPose.position.set(x,.22,z);lampPose.rotation.set(0,0,0);lampPose.updateMatrix();gymDecks.setMatrixAt(i,lampPose.matrix);
 lampPose.position.y=.33;lampPose.updateMatrix();gymBelts.setMatrixAt(i,lampPose.matrix);
 for(const side of [-1,1]){
  lampPose.position.set(x+.94,.78,z+side*.42);lampPose.updateMatrix();gymSupports.setMatrixAt(i*2+(side==1?1:0),lampPose.matrix);
 }
 lampPose.position.set(x+.98,1.45,z);lampPose.updateMatrix();gymConsoles.setMatrixAt(i,lampPose.matrix);
 lampPose.position.set(x+1.07,1.47,z-.01);lampPose.updateMatrix();gymScreens.setMatrixAt(i,lampPose.matrix);
});
for(const o of [gymDecks,gymBelts,gymSupports,gymConsoles,gymScreens])o.instanceMatrix.needsUpdate=true;
box(S,3,1.1,.8,carbon,20,.55,3);for(let x=14;x<18;x+=.8)box(S,.75,2,.5,wall,x,1,.4);
// oficina y escalera
box(S,12,.2,6,carbon,24,3,27);box(S,12,3,.05,glass,24,4.6,24);for(const x of [21.5,26])box(S,2,.7,.1,M('#1d6fa5',.3),x,4.3,28);box(S,6,.1,1,alu,23,3.8,27.5);box(S,3,1.6,.1,white,28,4.6,29.8);
for(let i=0;i<15;i++)box(S,2,.08,.35,alu,31,(i+1)*.2,23+i*.33);
box(S,11.6,2.5,.08,M('#222a33',.8),24,1.4,29.92);for(let x=18.4;x<30;x+=2.8)box(S,.06,2.5,.03,acc,x,1.4,29.86);
box(S,11,.05,.14,new T.MeshBasicMaterial({color:'#fff1d6'}),24,2.86,27.4);const lamp2=new T.PointLight('#ffe2b8',.7,9);lamp2.position.set(24,2.5,-27);S.add(lamp2);
{const t=sign('Suspensión · Frenos · Caja',4.2,.5,'#14181d','#f2c200');t.position.set(24,2.45,-29.85);S.add(t)}
// almacén y ambientación
for(const n of [29,25.5,22])for(const x of [36,39,42,45]){for(const y of [.6,1.7,2.8]){box(S,2.6,.08,1,acc,x,y,n);box(S,1.8,.5,.8,carbon,x,y+.3,n)}}
for(const x of [17,31]){box(S,1,.8,.6,alu,x,.4,20.5);cyl(S,.35,.3,rubber,x,1.15,20.5,'n')}
for(let n=20;n<=24;n+=1.3)cyl(S,.5,.45,rubber,46.8,.5,n,'x');
for(const [x,n] of [[30,.3],[13.7,5],[47.7,10],[18.3,29.5]])cyl(S,.12,.7,red,x,.9,n);
box(S,.1,.1,3.5,alu,10,3.5,8);for(const n of [6.3,9.7])box(S,.2,3.5,.2,acc,10,1.75,n);cyl(S,.7,1,alu,4,.5,9,'x');

{const gym=new Map(),add=(m,g,x,y,n)=>{g.translate(x,y,-n);(gym.get(m)||gym.set(m,[]).get(m)).push(g)},B=(m,w,h,d,x,y,n)=>add(m,new T.BoxGeometry(w,h,d),x,y,n),
disc=(m,r,h,x,y,n,ax)=>{const g=new T.CylinderGeometry(r,r,h,14);if(ax=='x')g.rotateZ(Math.PI/2);else g.rotateX(Math.PI/2);add(m,g,x,y,n)},pad=M('#b3262e',.7),steel=M('#d5d9de',.4,.3),mat=M('#2b2f35',.95);
B(mat,11.4,.03,9.6,41.3,.02,6);
// press de banca
B(pad,.7,.18,2.1,37.6,.6,4);for(const n of [3.2,4.8])B(steel,.5,.5,.12,37.6,.26,n);for(const x of [36.9,38.3])B(steel,.1,1.35,.1,x,.68,4.8);
disc(steel,.04,2.4,37.6,1.35,4.8,'x');for(const x of [36.55,36.7,38.5,38.65])disc(carbon,.36,.12,x,1.35,4.8,'x');
// rack de sentadillas
for(const x of [40.4,42.4])for(const n of [2.2,3.6])B(acc,.14,2.5,.14,x,1.25,n);for(const x of [40.4,42.4])B(acc,.14,.14,1.54,x,2.5,2.9);
disc(steel,.04,2.9,41.4,1.6,3.6,'x');for(const x of [40.1,42.7])disc(carbon,.42,.16,x,1.6,3.6,'x');
// mancuernas
for(const y of [.55,1.05]){B(steel,3.6,.08,.6,44,y,9.3);for(let x=42.6;x<45.5;x+=.7){disc(steel,.04,.5,x,y+.2,9.3);for(const n of [9.08,9.52])disc(carbon,.16,.14,x,y+.2,n)}}
for(const x of [42.3,45.7])B(carbon,.12,1.1,.6,x,.55,9.3);
// cinta caminadora
B(carbon,1.1,.25,2.4,45,.16,4);B(rubber,.8,.04,2,45,.31,4);for(const x of [44.5,45.5])B(steel,.08,1.2,.08,x,.9,2.95);B(carbon,1.15,.4,.14,45,1.55,2.95);
// bicicleta fija
B(carbon,.5,.1,1.4,38,.08,8.6);disc(acc,.38,.14,38,.5,9,'x');B(steel,.1,.9,.1,38,.55,8.2);B(pad,.3,.12,.5,38,1.04,8.2);B(steel,.1,1.1,.1,38,.65,9.3);B(carbon,.7,.08,.1,38,1.22,9.3);
for(const [m,list] of gym){const o=new T.Mesh(merge(list),m);o.raycast=()=>{};S.add(o)}}

function addParkedCars(car){
 parkedPaint=TEAM_COL.map(c=>M(c,.3,.35));
 parkedCars.push(...SLOT_POS.slice(1).map(([x,n],i)=>{
  const g=car.clone(true),left=x<68;g.position.set(left?53.5:82.5,.3,-n);g.rotation.y=left?0:Math.PI;
  g.traverse(o=>{if(o.userData.parkedTeamPaint)o.material=parkedPaint[shellTeams[i+1]];delete o.userData.chassis;o.castShadow=o.receiveShadow=false;o.raycast=noRaycast});
  S.add(g);return g;
 }));
}
return{SLOT_POS,gymSites,parkedCars,updateHangars,addParkedCars};
}};
