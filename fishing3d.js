/* ---------- FISHING IN 3D (trial). Turned on with ?3d in the address, or window.FISH3D=true.
   Only the picture changes: the rules, money, market and saved data stay in fishing.js, which calls FISH_3D_VIEW.draw()
   for every frame. If WebGL or the library does not work, draw() returns false and the 2D picture is used.
   Everything is built from simple shapes in code; the fish wear their 2D drawing (drawCatch) as a skin.
   The style is chibi: big heads, big shiny eyes, pink cheeks, round bodies, dark outlines, cartoon light. ---------- */
window.FISH_3D_VIEW=(()=>{
  const on=!!window.FISH3D||/[?&]3d\b/.test(location.search);
  let T=null,state=on?'loading':'off',R=null; // R: renderer, scene, camera and the moving things
  if(on)import('./vendor/three.min.js').then(m=>{T=m;state='ready';}).catch(()=>{state='failed';});
  const V=(x,y,z)=>new T.Vector3(x,y,z),mats={};
  const mat=(c,o)=>{const k=c+JSON.stringify(o||0);return mats[k]=mats[k]||new T.MeshLambertMaterial(Object.assign({color:c,flatShading:true},o));};
  // cartoon light: three steps from shade to sun
  let steps=null;function toon(o){if(!steps){const c=document.createElement('canvas');c.width=3;c.height=1;const g=c.getContext('2d');['#8c8c8c','#d2d2d2','#ffffff'].forEach((k,i)=>{g.fillStyle=k;g.fillRect(i,0,1,1);});steps=new T.CanvasTexture(c);steps.minFilter=steps.magFilter=T.NearestFilter;steps.generateMipmaps=false;}return new T.MeshToonMaterial(Object.assign({gradientMap:steps},o));}
  const smooth=c=>mats['t'+c]=mats['t'+c]||toon({color:c});
  /* a dark line around a shape: the same shape, a little bigger, seen from the inside */
  let inkM=null;const INK=()=>inkM=inkM||new T.MeshBasicMaterial({color:'#2b3557',side:T.BackSide});
  function edge(o,w){const e=new T.Mesh(o.geometry,INK());e.position.copy(o.position);e.quaternion.copy(o.quaternion);e.scale.set(o.scale.x+w,o.scale.y+w,o.scale.z+w);o.parent.add(e);return o;}
  /* a big shiny eye that looks to +z; ry turns it to the side */
  function eye(p,x,y,z,r,ry,rx){const g=new T.Group();g.position.set(x,y,z);g.rotation.set(rx||0,ry||0,0,'YXZ');p.add(g);ball(g,'#1c2444',0,0,0,r,r*1.2,r*.4);ball(g,'#5a7bd8',0,-r*.5,r*.24,r*.6,r*.42,r*.16);ball(g,'#ffffff',r*.3,r*.45,r*.36,r*.36,r*.36,r*.12);ball(g,'#ffffff',-r*.35,-r*.3,r*.36,r*.17,r*.17,r*.1);return g;}
  function put(parent,geo,m,x,y,z,sx,sy,sz){const o=new T.Mesh(geo,typeof m==='string'?mat(m):m);o.position.set(x||0,y||0,z||0);if(sx!=null)o.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);parent.add(o);return o;}
  const ball=(p,c,x,y,z,sx,sy,sz)=>put(p,R.g.ball,smooth(c),x,y,z,sx,sy,sz);
  /* a stick between two points */
  function aim(o,a,b,r){const d=b.clone().sub(a),n=d.length();o.position.copy(a).addScaledVector(d,.5);o.scale.set(r,n,r);o.quaternion.setFromUnitVectors(R.up,d.normalize());return o;}
  const stick=(p,c,a,b,r)=>aim(put(p,R.g.stick,smooth(c)),a,b,r);
  function many(p,geo,m,list){const q=new T.InstancedMesh(geo,typeof m==='string'?mat(m):m,list.length),o=new T.Object3D();list.forEach((l,i)=>{o.position.set(l[0],l[1],l[2]);o.scale.set(l[3],l[4]==null?l[3]:l[4],l[5]==null?l[3]:l[5]);o.rotation.y=l[6]||i*1.7;o.updateMatrix();q.setMatrixAt(i,o.matrix);});q.frustumCulled=false;p.add(q);return q;}
  const cvTex=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;};

  /* --- fish: a flat skin (tail, fins, sword) and a round body with the same skin --- */
  const skins={};
  function skin(f){if(skins[f.id])return skins[f.id];
    const tex=cvTex(560,400,c=>{c.scale(4,4);c.translate(57,50);drawCatch(c,f,100);});
    return skins[f.id]={flat:new T.MeshLambertMaterial({map:tex,alphaTest:.5,side:T.DoubleSide}),body:toon({map:tex})};}
  const uvx=x=>(x+57)/140,uvy=y=>1-(50-y)/100;
  function bodyGeo(h){ // the same outline as the 2D body, blown up into a round shape
    const N=16,M=14,pos=[],uv=[],ix=[],bz=(a,b,c,d,t)=>{const u=1-t;return u*u*u*a+3*u*u*t*b+3*u*t*t*c+t*t*t*d;};
    for(let i=0;i<=N;i++){const t=i/N,x=bz(49,38,-4,-33,t),H=bz(0,h*1.32,h*1.32,4,t)*.97;
      for(let j=0;j<=M;j++){const a=j/M*Math.PI*2,y=H*Math.sin(a);pos.push(x,y,H*.86*Math.cos(a));uv.push(uvx(x),uvy(y*.88));}}
    for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=i*(M+1)+j,b=a+M+1;ix.push(a,b,a+1,b,b+1,a+1);}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g;}
  const bodies={};
  function eyes(g,x,y,z,r){[1,-1].forEach(s=>eye(g,x,y,z*s,r,s>0?.35:Math.PI-.35));}
  function frontEyes(g,y,z,r,gap){[-1,1].forEach(s=>{eye(g,gap*s,y,z,r,s*.3);ball(g,'#ff9fb0',gap*1.75*s,y-r*1.3,z*.86,r*.55,r*.35,r*.3);});ball(g,'#8c2f4a',0,y-r*1.25,z,r*.35,r*.3,r*.2);}
  /* about 100 units long like the 2D drawing, looking to +x; the group is scaled to the size we need */
  function animal(f,len){
    const out=new T.Group(),g=new T.Group();out.add(g);g.scale.setScalar(len/100);const k=f.k||'fish';
    if(k==='fish'){g.scale.set(len/108,len/84,len/90);const s=skin(f);put(g,R.g.skin,s.flat,13,0,0);put(g,bodies[f.h]=bodies[f.h]||bodyGeo(f.h),s.body);}
    else if(k==='eel'){const c=new T.CatmullRomCurve3([-50,-34,-18,-2,14,30,42].map((x,i)=>V(x,i%2?6:-6,i%3*4-4)));put(g,new T.TubeGeometry(c,36,7,8),smooth(f.c));ball(g,f.c,43,-5,-2,13,11,11);ball(g,f.c,-50,-6,-4,6,5,4);eyes(g,46,-2,7.5,5);}
    else if(k==='ray'){const s=new T.Shape();s.moveTo(42,0);s.quadraticCurveTo(20,14,0,38);s.quadraticCurveTo(-8,12,-26,0);s.quadraticCurveTo(-8,-12,0,-38);s.quadraticCurveTo(20,-14,42,0);const b=put(g,new T.ExtrudeGeometry(s,{depth:5,bevelSize:3,bevelThickness:3,bevelSegments:2}),smooth(f.c));b.rotation.x=-Math.PI/2+.75;ball(g,f.c,8,4,4,20,8,11);stick(g,f.c,V(-22,0,0),V(-60,4,0),1.8);eye(g,20,12,3,5,.3,-.7);eye(g,20,5,14,5,.3,-.5);}
    else if(k==='jelly'){ball(g,f.c,0,10,0,32,28,32);ball(g,f.c2,0,-4,0,33,6,33);for(let i=0;i<8;i++){const a=i*.785;stick(g,f.c,V(Math.cos(a)*20,-4,Math.sin(a)*20),V(Math.cos(a)*24,-48-(i%3)*8,Math.sin(a)*24),2.6);}frontEyes(g,8,31,7,12);}
    else if(k==='octopus'){ball(g,f.c,0,16,0,28,32,27);for(let i=0;i<8;i++){const a=i*.785+.39,x=Math.cos(a),z=Math.sin(a);put(g,new T.TubeGeometry(new T.CatmullRomCurve3([V(x*12,-6,z*12),V(x*28,-22,z*28),V(x*38,-30,z*38),V(x*48,-20,z*48)]),12,5,7),smooth(f.c));ball(g,f.c2,x*48,-20,z*48,5);}frontEyes(g,14,26,8,12);}
    else if(k==='coins'){[[0,0,0],[2,7,1],[-1,14,-1],[24,0,6],[25,7,5],[-24,0,8],[6,0,24]].forEach(p=>put(g,R.g.stick,smooth(f.c),p[0],p[1]-10,p[2],15,6,15));}
    else if(k==='purse'){ball(g,f.c,0,0,0,32,32,28);put(g,R.g.cone,f.c,0,38,0,16,-20,16);put(g,R.g.stick,'#ffc531',0,29,0,11,6,11);put(g,R.g.stick,'#ffc531',0,2,25,14,8,14).rotation.x=Math.PI/2;}
    else{const box=R.g.box;put(g,box,f.c,0,-10,0,72,34,44);const lid=put(g,box,f.c,0,24,-24,72,10,44);lid.rotation.x=-.9;[-26,26].forEach(x=>put(g,box,'#ffc531',x,-10,0,8,35,46));put(g,box,'#ffc531',0,-3,22,14,14,5);for(let i=0;i<9;i++)ball(g,'#ffd84a',-24+i%5*12,10,-10+(i>4?14:0),9,6,9);}
    return out;}
  let shade=null;function shadow(g){shade=shade||new T.MeshBasicMaterial({color:'#0b1b3f',transparent:true,opacity:.75});g.traverse(o=>{if(o.isMesh&&o.geometry!==R.g.skin){o.userData.m=o.material;o.material=shade;}else if(o.isMesh)o.visible=false;});return g;}
  function light(g){g.traverse(o=>{if(o.isMesh){o.visible=true;if(o.userData.m)o.material=o.userData.m;}});return g;}

  /* --- the shark boat: a round body made from rings; skinPart() cuts a piece of its surface (mouth, name) --- */
  function hull(X,a,off){const r=Math.pow(Math.max(0,1-Math.pow(Math.abs(X),X>0?2.8:2)),X>0?.5:.55)*(X<0?1.08+.4*X:1.08+.12*X)*(off||1);
    let y=r*.72*Math.sin(a);const deck=X>-.6&&X<.16?.3:9;const flat=y>deck;if(flat)y=deck;return {v:V(X*1.95,y+.22*X*X+.06,r*.86*Math.cos(a)),flat};}
  function skinPart(x0,x1,a0,a1,nx,na,off){const pos=[],uv=[],ix=[];for(let i=0;i<=nx;i++)for(let j=0;j<=na;j++){const u=i/nx,X=x0+(x1-x0)*u,lo=typeof a0==='function'?a0(u):a0,hi=typeof a1==='function'?a1(u):a1,p=hull(X,lo+(hi-lo)*j/na,off).v;pos.push(p.x,p.y,p.z);uv.push(u,j/na);}
    for(let i=0;i<nx;i++)for(let j=0;j<na;j++){const a=i*(na+1)+j,b=a+na+1;ix.push(a,b,a+1,b,b+1,a+1);}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g;}
  function fin(p,pts,c,z,th){const s=new T.Shape();s.moveTo(pts[0][0],pts[0][1]);pts.slice(1).forEach(q=>q.length>2?s.quadraticCurveTo(...q):s.lineTo(...q));const m=put(p,new T.ExtrudeGeometry(s,{depth:th||.1,bevelSize:.03,bevelThickness:.03,bevelSegments:1}),c,0,0,z==null?-.05:z);return m;}
  function boat(name){
    const b=new T.Group(),N=36,M=28,pos=[],col=[],ix=[],blue=new T.Color('#6fb1ea'),white=new T.Color('#f4f9ff'),wood=new T.Color('#c98f4a');
    for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){const a=j/M*Math.PI*2,h=hull(-1+2*i/N,a),c=h.flat?wood:Math.sin(a)<-.22?white:blue;pos.push(h.v.x,h.v.y,h.v.z);col.push(c.r,c.g,c.b);}
    for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=i*(M+1)+j,c=a+M+1;ix.push(a,a+1,c,c,a+1,c+1);}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(ix);g.computeVertexNormals();
    b.add(new T.Mesh(g,Object.assign(toon({vertexColors:true}),{side:T.DoubleSide})));
    const eg=g.clone(),ep=eg.attributes.position,en=eg.attributes.normal;for(let i=0;i<ep.count;i++)ep.setXYZ(i,ep.getX(i)+en.getX(i)*.03,ep.getY(i)+en.getY(i)*.03,ep.getZ(i)+en.getZ(i)*.03);b.add(new T.Mesh(eg,INK()));
    const blueS='#5a9ad6';
    // round little fins
    fin(b,[[-1.55,.3],[-2.05,.5,-2.2,1.05],[-2.12,1.32,-1.85,1.15],[-1.5,.95,-1.3,.5]],blueS,-.09,.18);fin(b,[[-1.55,.35],[-2.1,.35,-2.3,-.02],[-2.3,-.28,-2,-.22],[-1.6,-.1,-1.35,.2]],blueS,-.09,.18);
    fin(b,[[-1.3,.45],[-1.35,.95,-1.12,1.12],[-.92,1.12,-.86,.4]],blueS,-.08,.16);
    [1,-1].forEach(s=>{const f=fin(b,[[.35,0],[.15,-.5,-.12,-.58],[-.32,-.55,-.15,0]],blueS,0,.12);f.position.set(.25,-.02,s*.86);f.rotation.x=-s*1.1;});
    const red=new T.MeshLambertMaterial({color:'#b8323a',side:T.DoubleSide}),nm=new T.MeshLambertMaterial({transparent:true,side:T.DoubleSide,map:cvTex(512,160,c=>{c.fillStyle='#fff';c.font='800 130px "Baloo 2","Trebuchet MS",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(name,256,88,500);})});
    b.eyes=[];
    [1,-1].forEach(s=>{const A=a=>s>0?a:Math.PI-a,up=u=>A(.02+Math.pow(1-u,3)*.42),low=u=>A(.02+Math.pow(1-u,3)*.42-Math.sin(Math.min(1,u*1.1)*Math.PI*.55)*.46); // a smile that goes up at the corner
      put(b,skinPart(.62,.998,low,up,18,4,1.012),red);
      [.3,.52,.74].forEach((u,i)=>{const p=hull(.62+.378*u,up(u),1.03).v;put(b,R.g.cone,'#ffffff',p.x,p.y-.05,p.z,.055,-.11,.055).rotation.y=i;});
      const e=hull(.56,A(.62),1.0).v;ball(b,'#ffffff',e.x,e.y,e.z,.25,.28,.17);b.eyes.push(eye(b,e.x+.05,e.y,e.z+s*.12,.2,s>0?.38:Math.PI-.38,-.12));
      const c=hull(.5,A(.12),1.0).v;ball(b,'#ff9fb0',c.x,c.y,c.z,.13,.08,.05);
      [.2,.27].forEach(X=>{const a=hull(X,A(.4),1.01).v,c=hull(X-.02,A(.02),1.01).v;stick(b,'#2b3557',a,c,.02);});
      const P=skinPart(s>0?-.5:.12,s>0?.12:-.5,A(-.16),A(.32),10,4,1.014);put(b,P,nm);});
    return b;}
  function hero(){ // the head is bigger than the whole body
    const h=new T.Group(),skinC='#ffd9b3',vest='#ff8a4a',ink='#2b3557',W=.035;h.eyes=[];
    edge(put(h,R.g.stick,smooth(vest),0,.17,0,.25,.36,.22),W);ball(h,vest,0,.34,0,.26,.12,.23);put(h,R.g.stick,'#ffe25c',0,.17,0,.262,.07,.232);
    edge(ball(h,skinC,0,.86,0,.5,.47,.5),W);edge(ball(h,'#4a3328',-.08,.94,0,.5,.46,.52),W);
    [[-.27,.12],[-.09,.16],[.1,.16],[.28,.12]].forEach(q=>ball(h,'#4a3328',.38-Math.abs(q[0])*.35,1.14-Math.abs(q[0])*.2,q[0],.1,.13,.12)); // fringe
    [-1,1].forEach(s=>{h.eyes.push(eye(h,.45,.84,s*.2,.115,Math.PI/2-s*.38));ball(h,'#ff9fb0',.4,.68,s*.3,.04,.05,.085);ball(h,skinC,.02,.8,s*.5,.09);});
    ball(h,'#c8434a',.475,.68,0,.03,.065,.075);ball(h,'#ff9fa8',.495,.655,0,.02,.03,.045);
    edge(put(h,R.g.stick,smooth('#ffe08a'),0,1.2,0,.74,.05,.74),W);edge(ball(h,'#ffe08a',0,1.22,0,.44,.36,.44),W);put(h,R.g.stick,smooth('#4f9be8'),0,1.29,0,.445,.09,.445);
    return h;}

  /* --- the five places --- */
  function rnd(seed){let s=seed;return()=>(s=(s*16807)%2147483647)/2147483647;}
  function pines(p,r,list,c1,c2){many(p,R.g.stick6,'#7a5230',list.map(l=>[l[0],l[1]+l[3]*.2,l[2],.12*l[3],.5*l[3]]));[[.55,.75,.95],[1.05,.58,.85],[1.5,.38,.7]].forEach((q,i)=>many(p,R.g.cone,i%2?c1:c2,list.map(l=>[l[0],l[1]+q[0]*l[3]+q[2]*.3*l[3],l[2],q[1]*l[3],q[2]*l[3]])));}
  function palm(p,x,z,s,lean){const pts=[V(x,0,z),V(x+lean*.3,s*.9,z),V(x+lean,s*1.7,z)];put(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts),10,.1*s,6),'#a87846');const t=pts[2];
    for(let i=0;i<7;i++){const a=i*.9,q=[t.clone(),V(t.x+Math.cos(a)*.6*s,t.y+.25*s,z+Math.sin(a)*.6*s),V(t.x+Math.cos(a)*1.2*s,t.y-.3*s,z+Math.sin(a)*1.2*s)];const m=put(p,new T.TubeGeometry(new T.CatmullRomCurve3(q),8,.13*s,4),i%2?'#2f9e5c':'#3db56d');m.scale.y=1;}
    [[.1,.1],[-.12,.05],[0,-.14]].forEach(o=>ball(p,'#7a4a24',t.x+o[0]*s,t.y-.1*s,z+o[1]*s,.11*s));}
  function place(P){
    const g=new T.Group(),r=rnd(P.id.length*977+31),floor={river:'#7d8f55',lake:'#46664f',coral:'#ecd9a0',ocean:'#1c2f63',ice:'#a9cfe6'}[P.id];
    const fl=put(g,R.g.floor,floor,0,-3.4,-8);fl.rotation.x=-Math.PI/2;
    const spots=(n,x0,x1,z0,z1)=>Array.from({length:n},()=>[x0+r()*(x1-x0),0,z0+r()*(z1-z0)]);
    const plants={river:'#4fb06f',lake:'#3f8d5f',coral:'#ff6f91',ocean:'#5b4a9c',ice:'#8fc4df'}[P.id];
    if(P.id!=='coral')many(g,R.g.cone,plants,spots(26,-7,9,-5,2).map(q=>[q[0],-2.9,q[2],.12,.8+r()*.7]));
    many(g,R.g.rock,P.id==='ice'?'#ffffff':'#7f8896',spots(12,-8,10,-6,2).map(q=>[q[0],-3.3,q[2],.25+r()*.4]));
    if(P.id==='river'){
      many(g,R.g.ball,'#79bf62',[[-13,-1.2,-13,8,4.2,5],[-2,-1.2,-16,9,5.2,5],[10,-1.2,-14,8,3.8,5],[21,-1.2,-17,9,5.6,6],[-24,-1.2,-17,9,5.5,6]]);
      many(g,R.g.ball,'#9bd47c',[[-7,-.9,-10,6,1.7,2.6],[5,-.9,-10.5,7,1.6,2.6],[17,-.9,-11,7,1.9,3],[-18,-.9,-11,7,2,3]]);
      const tr=[[-9,.5,-10],[-6.3,.65,-10.4],[2.6,.55,-10.4],[6.4,.6,-10.6],[8,.45,-10],[14,.7,-11],[-15,.8,-11]];many(g,R.g.stick6,'#8a5a34',tr.map(q=>[q[0],q[1]+.6,q[2],.14,1.4]));many(g,R.g.rock,'#3f9e55',tr.map((q,i)=>[q[0],q[1]+1.8,q[2],.85+i%3*.18]));
      put(g,R.g.box,'#fff4e0',-4.2,1.2,-7.9,1.5,1,1.2);const rf=put(g,R.g.cone4,'#e2574c',-4.2,2.1,-7.9,1.35,.85,1.2);rf.rotation.y=Math.PI/4;put(g,R.g.box,'#8a5a34',-4.2,1,-7.28,.35,.65,.05);
      many(g,R.g.stick,'#4aa35c',[[-4.6,.03,-3.4],[-4,.03,-4.3],[4.8,.03,-4.5],[5.6,.03,-3.9],[6.2,.03,-5]].map(q=>[...q,.38,.05,.38]));[[-4,-4.3],[5.6,-3.9]].forEach(q=>ball(g,'#ff9bc4',q[0],.14,q[1],.15,.13,.15));
      const dk=(x,z,k)=>{const d=new T.Group();d.position.set(x,.1,z);d.scale.setScalar(k);d.rotation.y=.5;g.add(d);ball(d,'#ffd84a',0,.2,0,.42,.3,.32);ball(d,'#ffd84a',.24,.62,0,.29);ball(d,'#ffd84a',-.4,.34,0,.16,.12,.12);ball(d,'#ff9a3d',.53,.56,0,.13,.06,.12);[-1,1].forEach(s=>{eye(d,.42,.69,s*.17,.07,Math.PI/2-s*.75);ball(d,'#ff9fb0',.4,.54,s*.2,.05,.04,.04);});};dk(3.3,-3.4,1);dk(2.3,-3.9,.6); // ducks
      many(g,R.g.stick6,'#5d9a4e',spots(22,-9,-6,-7,-4).map(q=>[q[0],.4,q[2],.03,1.3+r()*.5]));
    }else if(P.id==='lake'){
      many(g,R.g.cone,'#8aa3b8',[[-12,2.4,-22,8,8],[0,3.3,-25,9,10],[13,2.6,-22,8,8.5],[-25,2.5,-25,9,9],[25,3,-25,9,10]]);many(g,R.g.cone,'#ffffff',[[-12,5.45,-22,2,2.1],[0,7.25,-25,2.05,2.3],[13,5.9,-22,1.9,2.05],[25,6.9,-25,2,2.3]]);
      many(g,R.g.ball,'#4f8a58',[[-10,-.9,-12,11,1.6,3],[9,-.9,-12,12,1.6,3]]);pines(g,r,spots(34,-17,18,-13.5,-10).map(q=>[q[0],.2,q[2],1+r()*.8]),'#2f7d55','#3d9463');
      stick(g,'#8a5a34',V(6.6,.35,-8.4),V(6.6,.35,-5),.09);for(let i=0;i<8;i++)put(g,R.g.box,'#a87846',6.6,.42,-8.3+i*.45,1.1,.08,.36);
    }else if(P.id==='coral'){
      many(g,R.g.ball,'#f6dc8c',[[7,-.4,-9,5,1.1,2.6],[-10,-.4,-13,4.5,1,2.4]]);palm(g,6,-9,1.5,.7);palm(g,8.2,-9.3,1.9,-.6);palm(g,-10,-13,1.7,.8);
      const c=['#ff6f91','#ffb03a','#b56be0'];c.forEach((k,i)=>{const s=spots(9,-7,8,-4.5,1.5);[[0,1.1,0],[.25,.8,.12],[-.24,.7,-.1]].forEach(o=>many(g,R.g.stick6,k,s.map(q=>[q[0]+o[0],-3.3+o[1]*.5,q[2]+o[2],.1,o[1]])));many(g,R.g.ball,k,s.map(q=>[q[0],-2.15,q[2],.17]));});
      ball(g,'#ff6457',5,.45,-7.2,.3);put(g,R.g.cone,'#ffffff',9.2,1.5,-8,.9,.5,.9);stick(g,'#ffffff',V(9.2,.5,-8),V(9.2,1.4,-8),.04);
    }else if(P.id==='ocean'){
      const s=put(g,R.g.ball,new T.MeshBasicMaterial({color:'#ffd98a',fog:false}),4.2,2.6,-32,3.4);s.renderOrder=-1;[-1,1].forEach(k=>{ball(g,'#a8603a',4.2+k*1.1,2.9,-28.7,.3,.42,.1);ball(g,'#ff9f7a',4.2+k*1.9,2.1,-28.9,.45,.28,.1);});ball(g,'#a8603a',4.2,2.05,-28.6,.4,.25,.1); // the sun smiles
     
      many(g,R.g.rock,'#5a5470',[[-9,.1,-11,1.6,1.2],[-7.4,-.1,-10.4,.9],[-10.8,0,-11.6,1.1]]);stick(g,'#ffffff',V(-9,1,-11),V(-9,3.4,-11),.42);[1.5,2.4].forEach(y=>put(g,R.g.stick,'#e2574c',-9,y,-11,.44,.4,.44));put(g,R.g.stick,new T.MeshBasicMaterial({color:'#fff27a'}),-9,3.65,-11,.3,.5,.3);put(g,R.g.cone,'#e2574c',-9,4.15,-11,.5,.5,.5);
    }else{
      many(g,R.g.berg,'#f4fbff',[[-9,1.3,-12,2.8,4.6],[-6.4,.5,-11.4,1.9,2.6],[8,1.7,-14,3.4,5.6],[11.5,.8,-13,2.4,3.4],[0,1.5,-19,3.6,5.4],[-18,1.8,-17,4,6.4],[20,2,-18,4,6.8]]);many(g,R.g.berg,'#bfe0f5',[[-7.8,.2,-11,1.7,2],[9.9,.4,-12.4,1.9,2.4]]);
      many(g,R.g.stick6,'#ffffff',[[5.4,.02,-5.4,1.5,.22,1],[-5.4,.02,-5.6,1.1,.2,.8],[2.2,.02,-8.5,1.3,.2,.9]]);
      [[5,-5.3,1],[5.9,-5.6,.75]].forEach(q=>{const n=new T.Group();n.position.set(q[0],.12,q[1]);n.scale.setScalar(q[2]);ball(n,'#2a3350',0,.42,0,.28,.42,.26);ball(n,'#ffffff',0,.38,.1,.2,.33,.19);ball(n,'#2a3350',0,.92,0,.27);ball(n,'#ffffff',0,.9,.06,.23,.21,.22);[-1,1].forEach(s=>{eye(n,s*.1,.96,.19,.06,s*.3);ball(n,'#ff9fb0',s*.17,.85,.17,.045,.03,.03);ball(n,'#ffa52e',s*.12,.03,.12,.1,.05,.14);});const k=put(n,R.g.cone,'#ffa52e',0,.86,.3,.05,.12,.05);k.rotation.x=Math.PI/2;g.add(n);});
    }
    if(P.id!=='ocean')ball(g,'#ffe98a',13,10.5,-30,1.8).material=new T.MeshBasicMaterial({color:'#fff0a8',fog:false});
    const cl=[];for(let i=0;i<7;i++){const x=-24+i*8,y=8+i%3*1.5,z=-24-i%2*4;cl.push([x,y,z,1.7,1.1,1],[x+1.6,y+.4,z,1.5,1.3,1],[x+3,y,z,1.3,.9,1]);}R.clouds=many(g,R.g.ball,new T.MeshBasicMaterial({color:P.id==='ocean'?'#ffd9c4':'#ffffff',fog:false}),cl);
    return g;}
  function drop(g){g.traverse(o=>{if(o.isMesh&&!Object.values(R.g).includes(o.geometry)&&!Object.values(bodies).includes(o.geometry))o.geometry.dispose();if(o.isInstancedMesh)o.dispose();});if(g.parent)g.parent.remove(g);}

  function setup(){
    const cv=document.createElement('canvas');cv.id='fish3d';cv.setAttribute('aria-hidden','true');
    const gl=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
    R={cv,gl,up:V(0,1,0),scene:new T.Scene(),cam:new T.PerspectiveCamera(42,1.7,.1,80),yaw:0,ratio:Math.min(2,window.devicePixelRatio||1),slow:0,frames:0,look:V(1.1,.5,0),drops:[],
      g:{ball:new T.SphereGeometry(1,18,12),stick:new T.CylinderGeometry(1,1,1,18),stick6:new T.CylinderGeometry(1,1,1,6),cone:new T.ConeGeometry(1,1,8),cone4:new T.ConeGeometry(1,1,4),box:new T.BoxGeometry(1,1,1),rock:new T.IcosahedronGeometry(1,1),berg:new T.ConeGeometry(1,1,5,2),floor:new T.PlaneGeometry(90,60),skin:new T.PlaneGeometry(140,100)}};
    cv.addEventListener('webglcontextlost',e=>{e.preventDefault();state='failed';cv.remove();});
    const S=R.scene;S.add(new T.HemisphereLight('#ffffff','#7fa7b8',2.1));const sun=new T.DirectionalLight('#fff3d6',2.3);sun.position.set(4,8,7);S.add(sun);S.fog=new T.Fog('#ffffff',18,48);
    const W=new T.PlaneGeometry(90,60,60,40);W.rotateX(-Math.PI/2);R.water=new T.Mesh(W,new T.MeshPhongMaterial({flatShading:true,transparent:true,opacity:.66,shininess:70,specular:'#8fb9c9',depthWrite:false}));R.water.position.z=-8;S.add(R.water);
    R.boat=boat(String(PLAYER).toUpperCase());S.add(R.boat);R.hero=hero();R.hero.position.set(-.35,.34,0);R.hero.rotation.y=-.72;R.boat.add(R.hero);
    R.arms=[0,1].map(()=>stick(R.boat,'#ff8a4a',V(0,0,0),V(0,1,0),.085));R.hands=[0,1].map(()=>ball(R.boat,'#ffd9b3',0,0,0,.11));
    R.rod=Array.from({length:12},()=>put(R.boat,R.g.stick,'#8a5a2b'));R.reel=put(R.boat,R.g.stick,'#e8eef7',0,0,0,.13,.1,.13);R.reel.rotation.x=Math.PI/2;
    const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(16*3),3));R.line=new T.Line(lg,new T.LineBasicMaterial({color:'#ffffff'}));R.line.frustumCulled=false;S.add(R.line);
    R.hook=new T.Group();const hk=put(R.hook,new T.TorusGeometry(.09,.02,6,12,Math.PI*1.3),smooth('#e8eef7'),0,-.1,0);hk.rotation.z=Math.PI;R.bait=ball(R.hook,'#ff8fa0',.05,-.17,0,.07);S.add(R.hook);
    R.float=new T.Group();ball(R.float,'#ffffff',0,0,0,.15);ball(R.float,'#ff4d42',0,.05,0,.153,.12,.153);S.add(R.float);
    R.rings=[0,1,2].map(()=>{const m=put(S,new T.RingGeometry(.9,1,28),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.renderOrder=2;return m;});
    R.bang=put(S,R.g.skin,new T.MeshBasicMaterial({transparent:true,map:cvTex(560,400,c=>{c.font='800 380px "Baloo 2",sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=44;c.lineJoin='round';c.strokeStyle='#fff';c.strokeText('!',280,215);c.fillStyle='#ff4d42';c.fillText('!',280,215);}),depthTest:false}),0,0,0,.013);
    for(let i=0;i<18;i++){const d=ball(S,'#ffffff',0,-9,0,.07);R.drops.push({m:d,v:V(0,0,0),on:false});}
    // drag the picture to look around
    let from=null;cv.addEventListener('pointerdown',e=>{from=[e.clientX,R.yaw];try{cv.setPointerCapture(e.pointerId);}catch(x){}});cv.addEventListener('pointermove',e=>{if(from)R.yaw=Math.max(-1.1,Math.min(1.1,from[1]-(e.clientX-from[0])/260));});['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,()=>{from=null;}));
  }
  function splash(p,n){R.drops.forEach((d,i)=>{if(i>=n)return;const a=Math.random()*6.3,s=.6+Math.random()*1.3;d.on=true;d.m.position.set(p.x,.05,p.z);d.v.set(Math.cos(a)*s,2+Math.random()*2.6,Math.sin(a)*s);});}
  const wave=(x,z,t)=>Math.sin(x*.8+t*1.1)*.05+Math.sin(z*1.1-t*.9+x*.3)*.05;

  function frame(cv){
    const box=cv.parentNode;if(R.cv.parentNode!==box){box.insertBefore(R.cv,cv);box.classList.add('d3');}
    const w=box.clientWidth,h=box.clientHeight,now=performance.now(),dt=Math.min(.05,(now-(R.last||now))/1000);
    if(R.w!==w||R.h!==h||R.pr!==R.ratio){R.w=w;R.h=h;R.pr=R.ratio;R.gl.setPixelRatio(R.ratio);R.gl.setSize(w,h,false);R.cam.aspect=w/h;R.cam.updateProjectionMatrix();}
    // too slow for this machine? draw fewer pixels
    if(R.last&&now-R.last<500){R.slow+=now-R.last;if(++R.frames===50){if(R.slow/50>30&&R.ratio>.75)R.ratio=Math.max(.75,R.ratio*.75);R.slow=R.frames=0;}}R.last=now;
    const P=fPlace(),t=F.calm?0:F.clock,rod=fRod(),S=R.scene;
    if(R.P!==P){if(R.land)drop(R.land);R.P=P;R.land=place(P);S.add(R.land);if(S.background)S.background.dispose();S.background=cvTex(4,256,c=>{const g=c.createLinearGradient(0,0,0,256);g.addColorStop(0,P.sky[0]);g.addColorStop(.62,P.sky[1]);c.fillStyle=g;c.fillRect(0,0,4,256);});S.fog.color.set(P.sky[1]);R.water.material.color.set(P.sea[0]);R.water.material.opacity=P.id==='coral'?.45:.62;}
    if(R.F!==F){R.F=F;R.ph='';(R.swim||[]).forEach(s=>S.remove(s));R.swim=F.swim.map(s=>{const a=animal(s.f,.75+s.len/60);S.add(a);return a;});if(R.catch){S.remove(R.catch);R.catch=null;}R.c=null;}
    if(R.rodId!==rod.id){R.rodId=rod.id;R.rod.forEach((m,i)=>{m.material=smooth(i===3||i===7||i===10?rod.c2:rod.c);});}
    // water and clouds
    const wp=R.water.geometry.attributes.position;for(let i=0;i<wp.count;i++)wp.setY(i,wave(wp.getX(i),wp.getZ(i)-8,t));wp.needsUpdate=true;R.clouds.position.x=Math.sin(t*.03)*5;
    F.swim.forEach((s,i)=>{const u=((s.x+F.clock*s.sp)%1.3+1.3)%1.3,a=R.swim[i];a.position.set(-6+u*11,-.65-i*.16,2.1-i*1.05);a.rotation.y=(s.sp<0?Math.PI:0)+Math.sin(F.clock*5+i)*.16;});
    // boat, rod and arms (all inside the boat group)
    const bob=wave(0,0,t)*1.3;R.boat.position.y=bob+.02;R.boat.rotation.set(Math.sin(t*1.1)*.035,0,Math.sin(t*1.3)*.03);
    const swing=F.ph==='cast'?Math.sin(Math.min(1,F.t/.5)*Math.PI):0,pull=F.ph==='reel'?.3+F.ten/130:F.ph==='bite'?.6:0,sh=F.ph==='reel'&&F.fight?Math.sin(F.clock*40)*.03:0;
    const A=V(.05,.6,.34),B=V(1.95-swing*1.9,2.5-pull*.5+swing*.5+sh,.95-swing*.5),C=V((A.x+B.x)/2-.1,(A.y+B.y)/2+.22+pull*.42,(A.z+B.z)/2),q=new T.QuadraticBezierCurve3(A,C,B);
    let a=q.getPoint(0);R.rod.forEach((m,i)=>{const b=q.getPoint((i+1)/12);aim(m,a,b,.058-i*.0037);m.scale.y*=1.04;a=b;});R.reel.position.copy(q.getPoint(.17)).y-=.13;R.reel.rotation.y=F.ph==='reel'&&F.hold?F.clock*14:0;
    const h1=q.getPoint(.05),h2=q.getPoint(.21),ry=-.72,sho=s=>V(.08*Math.cos(ry)+s*.24*Math.sin(ry)-.35,.64,-.08*Math.sin(ry)+s*.24*Math.cos(ry));
    aim(R.arms[0],sho(1),h1,.085);aim(R.arms[1],sho(-1),h2,.085);
    // breathing, blinking, and a happy hop when something is caught
    const happy=F.ph==='up'||F.ph==='show',shut=!F.calm&&F.clock%3.6<.13?.12:1;R.hero.scale.set(1,1+Math.sin(t*2.6)*.018,1);R.hero.position.y=.34+(happy&&!F.calm?Math.abs(Math.sin(F.clock*6))*.1:0);R.hero.eyes.concat(R.boat.eyes).forEach(e=>{e.scale.y=shut;});R.hands[0].position.copy(h1);R.hands[1].position.copy(h2);
    R.boat.updateMatrixWorld();const tip=B.clone().applyMatrix4(R.boat.matrixWorld);
    // hook
    const far=V(3,-.85,.7),near=V(2.5,-.2,.9),rest=V(tip.x,tip.y-.75,tip.z);let H;
    if(F.ph==='cast'){const u=Math.min(1,Math.max(0,(F.t-.35)/.65));H=rest.clone().lerp(far,u);H.y+=Math.sin(u*Math.PI)*1.1;}
    else if(F.ph==='wait')H=far.clone();
    else if(F.ph==='bite')H=far.clone().add(V(Math.sin(F.t*30)*.07,-.1+Math.sin(F.t*24)*.08,0));
    else if(F.ph==='reel'){const k=F.fight?.3:.1;H=far.clone().lerp(near,Math.min(1,F.prog/100));H.x+=Math.sin(F.clock*(F.fight?9:3))*k;H.z+=Math.cos(F.clock*(F.fight?7:2.6))*k;}
    else if(F.ph==='up'||F.ph==='show'){const u=F.ph==='show'?1:Math.min(1,F.t/.6);H=near.clone().lerp(V(tip.x+.05,tip.y-.6,tip.z+.05),u);H.y+=Math.sin(u*Math.PI)*.35;}
    else{H=rest;H.x+=Math.sin(t*1.7)*.05;}
    R.hook.position.copy(H);
    if(R.ph!==F.ph){if(F.ph==='wait')splash(far,8);if(F.ph==='up'){splash(near,18);}R.ph=F.ph;}
    // the catch: a shadow under water, its real colours in the air
    if(R.c!==F.c){if(R.catch)S.remove(R.catch);R.c=F.c;R.catch=null;if(F.c){const f=F.c.fish||F.c.money;R.catch=animal(f,F.c.fish?1.15+F.c.fish.rare*.11:.8);R.hang=!!F.c.fish&&!f.k;shadow(R.catch);R.dark=true;S.add(R.catch);}}
    if(R.catch){const air=F.ph==='up'||F.ph==='show';R.catch.visible=air||F.ph==='bite'||F.ph==='reel';if(air&&R.dark){light(R.catch);R.dark=false;}
      const L=F.c.fish?1.15+F.c.fish.rare*.11:.8;R.catch.position.copy(H);if(air&&R.hang){R.catch.rotation.set(0,Math.sin(F.clock*2)*.5,Math.PI/2);R.catch.position.y-=L*.5;}else if(air){R.catch.rotation.set(0,Math.sin(F.clock*1.4)*.5,0);R.catch.position.y-=L*.42;}else{R.catch.rotation.set(0,Math.sin(F.clock*(F.fight?16:7))*.35,F.fight?.15:0);R.catch.position.x-=L*.45;}}
    R.hook.visible=!R.catch||!R.catch.visible;R.bait.material=smooth(F.lucky||(F.ph==='idle'&&fsave().lucky)?'#ffd23f':'#ff8fa0');
    // line, float, rings, "!", drops
    const lp=R.line.geometry.attributes.position,sag=F.ph==='wait'?.35:F.ph==='reel'?(100-F.ten)*.003:.03;for(let i=0;i<16;i++){const u=i/15;lp.setXYZ(i,tip.x+(H.x-tip.x)*u,tip.y+(H.y-tip.y)*u-Math.sin(u*Math.PI)*sag,tip.z+(H.z-tip.z)*u);}lp.needsUpdate=true;
    const wet=['wait','bite','reel'].includes(F.ph);R.float.visible=wet;const u0=Math.min(1,tip.y/(tip.y-H.y)),fx=tip.x+(H.x-tip.x)*u0,fz=tip.z+(H.z-tip.z)*u0;R.float.position.set(fx,wave(fx,fz,t)+(F.ph==='wait'?.05:-.08+Math.sin(F.clock*20)*.05),fz);
    R.rings.forEach((m,i)=>{m.visible=wet;const s=(F.clock*(F.ph==='wait'?.35:1.1)+i/3)%1;m.position.set(fx,.1,fz);m.scale.setScalar(.15+s*.8);m.material.opacity=(1-s)*.7;});
    R.bang.visible=F.ph==='bite';R.bang.position.set(.75,bob+1.75+Math.abs(Math.sin(F.t*7))*.12,.2);R.bang.quaternion.copy(R.cam.quaternion);
    R.drops.forEach(d=>{if(!d.on)return;d.v.y-=9*dt;d.m.position.addScaledVector(d.v,dt);if(d.m.position.y<-.1){d.on=false;d.m.position.y=-9;}});
    // camera: closer to the fight, and room for the card when something is caught; a narrow screen stands further back
    const as=w/h,narrow=as<1.25,fight=F.ph==='reel'||F.ph==='bite',shown=F.ph==='show'||F.ph==='up',to=narrow?V(.35,fight?-.25:.35,0):shown?V(2.1,.95,0):fight?V(1.1,-.25,.2):V(.75,.6,0),D=narrow?10.6:fight?7.3:shown?7.6:8.4;
    const e=F.calm||!R.d?1:1-Math.exp(-dt*3);R.look.lerp(to,e);R.d=(R.d||D)+(D-(R.d||D))*e;const y=.2+R.yaw+(F.calm?0:Math.sin(F.clock*.25)*.05);
    R.cam.position.set(R.look.x+Math.sin(y)*R.d,R.look.y+R.d*.3,Math.cos(y)*R.d);R.cam.lookAt(R.look);
    R.gl.render(S,R.cam);
  }
  return {on,get state(){return state;},get info(){return R&&R.gl.info;},draw(cv){
    if(state==='off'||state==='failed')return false;if(state==='loading')return true;
    try{if(!R)setup();frame(cv);return true;}catch(e){console.warn('3D fishing is off:',e);state='failed';if(R&&R.cv)R.cv.remove();return false;}}};
})();
