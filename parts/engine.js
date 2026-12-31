window.GPHangarParts=window.GPHangarParts||{};
window.GPHangarParts.engine=function(g,c,ctx){
 const{T,EM,PAINT,em}=ctx;
 const n=[3,4,5][c.a],L=n*.21+.16,xs=[...Array(n)].map((_,i)=>(i-(n-1)/2)*.21),paint=PAINT[c.color]||(PAINT[c.color]=em(c.color,.25,.6));
 const add=(geo,m,x,y,z,p=g)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);p.add(o);return o};
 const bx=(w,h,d,m,x,y,z,p)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,p);
 const cy=(r,h,m,x,y,z,ax,p)=>{const o=add(new T.CylinderGeometry(r,r,h,18),m,x,y,z,p);if(ax=='x')o.rotation.z=Math.PI/2;if(ax=='z')o.rotation.x=Math.PI/2;return o};
 const pipe=(pts,r,m,closed=false)=>add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),closed),24,r,10,closed),m,0,0,0);
 bx(L,.2,.32,EM.dark,0,-.02,0);bx(L*.82,.08,.22,EM.steel,0,-.15,0);
 for(const s of [-1,1]){
  const b=new T.Group();b.position.set(0,.1,s*.16);b.rotation.x=s*.55;g.add(b);
  bx(L,.13,.19,EM.steel,0,.02,0,b);bx(L*.95,.07,.17,paint,0,.12,0,b);cy(.05,L*.9,paint,0,.155,0,'x',b);
  for(const x of xs){cy(.027,.09,EM.black,x,.22,0,'',b);cy(.012,.02,EM.gold,x+.08,.17,s*.05,'',b);bx(.025,.17,.02,EM.dark,x+.1,-.02,s*.165);pipe([[x,.12,s*.27],[x-.02,.01,s*.42],[x-.12,-.08,s*.39],[-L/2-.04,-.08,s*.36]],.022+c.pow*.004,EM.ti)}
  const end=[-L/2-.36,.04,s*.27];
  pipe([[-L/2-.04,-.08,s*.36],[-L/2-.2,-.05,s*.33],end],.04+c.pow*.008,EM.ti);cy(.052+c.pow*.008,.07,c.pow>=5?EM.hot:EM.steel,...end,'x');
  if(c.rel>=3){const h=bx(L*.85,.012,.12,EM.steel,0,.14,s*.41);h.rotation.x=s*.7}
  if(c.rel>=5)pipe([[-L/2,-.1,s*.16],[-L/2-.16,.08,s*.24],[-L/2-.14,.24,s*.2]],.02,EM.gold);
 }
 if(!c.a){
  cy(.085,L*.8,EM.black,0,.38,0,'x');for(const x of xs){cy(.092,.02,EM.gold,x,.38,0,'x');for(const s of [-1,1])pipe([[x,.38,s*.04],[x,.36,s*.13],[x,.24,s*.18]],.028,EM.steel)}
  const r=.06+c.pow*.012;
  for(const z of c.pow>=4?[-.16,.16]:[0]){const x=-L/2-.13,y=.24;
   add(new T.TorusGeometry(r,r*.45,10,24),EM.steel,x,y,z).rotation.y=Math.PI/2;cy(r*.5,.09,EM.dark,x,y,z,'x');cy(r*.18,.13,EM.gold,x,y,z,'x');
   for(let k=0;k<6;k++)bx(.012,r*1.2,.014,EM.steel,x-.047,y,z).rotation.x=k*Math.PI/6;
   pipe([[x,y+r,z],[x+.06,.46,z*.6],[-L*.4,.38,0]],.035,EM.hose)}
 }else{
  const h=.07+c.pow*.024;
  for(const x of xs)for(const s of [-1,1]){const o=add(new T.CylinderGeometry(.055,.03,h,18,1,true),EM.steel,x,.27+h/2,s*.075);o.material.side=T.DoubleSide;add(new T.TorusGeometry(.055,.007,8,20),paint,x,.27+h,s*.075).rotation.x=Math.PI/2;cy(.034,.1,EM.dark,x,.23,s*.085)}
  if(c.pow>=4)for(const s of [-1,1]){cy(.018,L*.9,EM.gold,0,.3,s*.15,'x');for(const x of xs)pipe([[x,.3,s*.15],[x,.27,s*.09]],.009,EM.black)}
 }
 const f=L/2+.03,P3=[[f,-.04,0,.09],[f,.19,.13,.055],[f,.17,-.14,.05]];
 for(const[x,y,z,r]of P3){cy(r,.045,EM.steel,x,y,z,'x');cy(r*.35,.07,EM.dark,x,y,z,'x')}
 pipe([[f,-.13,0],[f,-.02,.1],[f,.2,.19],[f,.25,.11],[f,.1,0],[f,.22,-.13],[f,.17,-.2],[f,-.04,-.1]],.012,EM.black,true);
 cy(.05,.12,EM.red,L*.22,-.07,.21);
 if(c.eff>=1){bx(.2,.1,.05,EM.black,-.1,-.08,-.2);bx(.02,.02,.01,EM.hot,-.04,-.06,-.23)}
 if(c.eff>=3){bx(.05,.22,.5,EM.dark,f+.11,.2,0);for(let k=0;k<9;k++)bx(.06,.008,.48,EM.steel,f+.11,.11+k*.023,0);pipe([[f+.11,.31,.2],[f,.45,.12],[L*.3,.38,.02]],.032,EM.black)}
 if(c.eff>=4){cy(.075,.13,EM.gold,f+.02,-.11,-.2,'x');pipe([[f+.02,-.04,-.2],[f-.1,.06,-.3],[0,-.08,-.25],[-L/2-.08,-.13,-.08]],.016,EM.hv)}
 if(c.eff>=5){bx(.22,.11,.3,EM.black,-L/2-.1,-.14,0);bx(.23,.02,.31,EM.hv,-L/2-.1,-.11,0)}
 for(const s of c.rel>=4?[-1,1]:c.rel>=2?[-1]:[]){bx(.34,.18,.035,EM.dark,.02,.06,s*.5);for(let k=0;k<8;k++)bx(.012,.17,.05,EM.steel,-.12+k*.04,.06,s*.5);for(const x of[-.14,.18])pipe([[x,.14,s*.5],[x,.2,s*.36],[x*.6,.02,s*.17]],.018,x<0?EM.hose:EM.red)}
 g.userData.key=JSON.stringify(c)
};
