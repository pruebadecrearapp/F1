window.GPTracks=window.GPTracks||{};
window.GPTracks.baku={
 name:'Bakú',
 startIndex:2,
 points:[110,460,230,460,360,460,490,460,620,460,730,460,790,450,825,420,825,390,805,370,775,375,750,390,735,365,755,340,730,320,748,295,720,270,730,240,710,215,720,185,700,160,675,145,650,155,635,180,630,215,615,245,590,265,565,250,540,225,520,200,500,180,480,155,450,145,420,150,395,170,380,200,375,235,360,270,335,295,305,305,275,300,245,280,225,250,210,225,190,215,165,220,145,240,135,270,125,300,110,325,85,340,65,365,65,395,80,420,105,440],
 elevation:[1,1.5,2,1.2,.7,1,.8,.5,.6,.8,1,1],
 terrain:'#77746b',roadsideTrees:false
};
window.GPTracks.baku.buildScenery=function({T,tx,at,scene,quality,lapDistance}){
 const facade=tx(128,q=>{q.fillStyle='#555b65';q.fillRect(0,0,128,128);for(let y=8;y<120;y+=18)for(let x=8;x<120;x+=16){q.fillStyle=(x+y)%3?'#d9c58f':'#6e8293';q.fillRect(x,y,8,10)}});
 const cityM=['#d2c3a8','#aaa49a','#777e88','#b39b78'].map(color=>new T.MeshStandardMaterial({color,map:facade,roughness:.78}));
 const citySpacing=[290,200,145][quality];
 for(let d=280;d<lapDistance-180;d+=citySpacing)for(const side of[-1,1]){
  const height=16+(Math.sin(d*.031+side)*.5+.5)*42,width=13+(d%3)*3,depth=12+(d%4)*2,p=at(d,side*(25+(d%4)*6));
  const tower=new T.Mesh(new T.BoxGeometry(width,height,depth),cityM[Math.abs(Math.floor(d/145)+side)%cityM.length]);
  tower.position.set(p.x,p.y+height/2,p.z);tower.rotation.y=-p.h;scene.add(tower);
  if(d%citySpacing<citySpacing*.55){const roof=new T.Mesh(new T.BoxGeometry(width*.82,2,depth*.82),new T.MeshStandardMaterial({color:'#77716a',roughness:.9}));roof.position.set(p.x,p.y+height+1,p.z);roof.rotation.y=-p.h;scene.add(roof)}
 }
};
