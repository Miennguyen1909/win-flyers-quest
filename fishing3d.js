/* ---------- FISHING IN 3D (trial). Turned on with ?3d in the address, or window.FISH3D=true.
   Only the picture changes: the rules, money, market and saved data stay in fishing.js, which calls FISH_3D_VIEW.draw()
   for every frame. If WebGL or the library does not work, draw() returns false and the 2D picture is used.
   Everything is built from simple shapes in code; the fish wear their 2D drawing (drawCatch) as a skin.
   The style is a soft storybook painting with chibi characters: peach, sage and deep blue colours (PAL), thin brown
   outlines, soft light with a warm rim, misty painted layers behind the water, and glowing strokes on the water. ---------- */
window.FISH_3D_VIEW=(()=>{
  const on=!!window.FISH3D||/[?&]3d\b/.test(location.search);
  let T=null,state=on?'loading':'off',R=null; // R: renderer, scene, camera and the moving things
  if(on)import('./vendor/three.min.js').then(m=>{T=m;state='ready';}).catch(()=>{state='failed';});
  const V=(x,y,z)=>new T.Vector3(x,y,z),mats={};
  const mat=(c,o)=>{const k=c+JSON.stringify(o||0);return mats[k]=mats[k]||new T.MeshLambertMaterial(Object.assign({color:c,flatShading:true},o));};
  // soft painted light: two gentle bands, and a warm glow along the edge of every shape
  let steps=null;function toon(o){if(!steps){const c=document.createElement('canvas');c.width=64;c.height=1;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,64,0);[[0,'#8f8f8f'],[.42,'#a6a6a6'],[.56,'#dcdcdc'],[.8,'#e6e6e6'],[1,'#ffffff']].forEach(k=>q.addColorStop(...k));g.fillStyle=q;g.fillRect(0,0,64,1);steps=new T.CanvasTexture(c);steps.generateMipmaps=false;steps.minFilter=steps.magFilter;}
    const m=new T.MeshToonMaterial(Object.assign({gradientMap:steps},o));
    m.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace('#include <opaque_fragment>','float rim=pow(1.-abs(dot(normalize(vViewPosition),normal)),3.);outgoingLight+=rim*vec3(1.,.8,.62)*.28;\n#include <opaque_fragment>');};return m;}
  const smooth=c=>mats['t'+c]=mats['t'+c]||toon({color:c});
  /* a dark line around a shape: the same shape, a little bigger, seen from the inside */
  let inkM=null;const INK=()=>inkM=inkM||new T.MeshBasicMaterial({color:'#6a4038',side:T.BackSide});
  function edge(o,w){const e=new T.Mesh(o.geometry,INK());e.position.copy(o.position);e.quaternion.copy(o.quaternion);e.scale.set(o.scale.x+w,o.scale.y+w,o.scale.z+w);o.parent.add(e);return o;}
  /* a big shiny eye that looks to +z; ry turns it to the side */
  function eye(p,x,y,z,r,ry,rx){const g=new T.Group();g.position.set(x,y,z);g.rotation.set(rx||0,ry||0,0,'YXZ');p.add(g);ball(g,'#2a1a20',0,0,0,r,r*1.2,r*.4);ball(g,'#b8694e',0,-r*.5,r*.24,r*.6,r*.42,r*.16);ball(g,'#ffffff',r*.3,r*.45,r*.36,r*.36,r*.36,r*.12);ball(g,'#ffffff',-r*.35,-r*.3,r*.36,r*.17,r*.17,r*.1);return g;}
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
  function frontEyes(g,y,z,r,gap){[-1,1].forEach(s=>{eye(g,gap*s,y,z,r,s*.3);ball(g,'#f39a86',gap*1.75*s,y-r*1.3,z*.86,r*.55,r*.35,r*.3);});ball(g,'#8c2f4a',0,y-r*1.25,z,r*.35,r*.3,r*.2);}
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
  /* the catch under water is painted after the water, so its real shape and colours are easy to see */
  const wets=new Map();function soak(g){g.traverse(o=>{if(!o.isMesh)return;const m=o.material;if(!wets.has(m)){const c=m.clone();c.onBeforeCompile=m.onBeforeCompile;c.transparent=true;c.opacity=.93;wets.set(m,c);}o.userData.m=m;o.material=wets.get(m);o.renderOrder=-3.5;});return g;}
  function dry(g){g.traverse(o=>{if(o.isMesh&&o.userData.m){o.material=o.userData.m;o.renderOrder=0;}});return g;}

  /* --- the shark boat: a round body made from rings; skinPart() cuts a piece of its surface (mouth, name) --- */
  function hull(X,a,off){const r=Math.pow(Math.max(0,1-Math.pow(Math.abs(X),X>0?2.8:2)),X>0?.5:.55)*(X<0?1.08+.4*X:1.08+.12*X)*(off||1);
    let y=r*.72*Math.sin(a);const deck=X>-.6&&X<.16?.3:9;const flat=y>deck;if(flat)y=deck;return {v:V(X*1.95,y+.22*X*X+.06,r*.86*Math.cos(a)),flat};}
  function skinPart(x0,x1,a0,a1,nx,na,off){const pos=[],uv=[],ix=[];for(let i=0;i<=nx;i++)for(let j=0;j<=na;j++){const u=i/nx,X=x0+(x1-x0)*u,lo=typeof a0==='function'?a0(u):a0,hi=typeof a1==='function'?a1(u):a1,p=hull(X,lo+(hi-lo)*j/na,off).v;pos.push(p.x,p.y,p.z);uv.push(u,j/na);}
    for(let i=0;i<nx;i++)for(let j=0;j<na;j++){const a=i*(na+1)+j,b=a+na+1;ix.push(a,b,a+1,b,b+1,a+1);}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g;}
  function fin(p,pts,c,z,th){const s=new T.Shape();s.moveTo(pts[0][0],pts[0][1]);pts.slice(1).forEach(q=>q.length>2?s.quadraticCurveTo(...q):s.lineTo(...q));const m=put(p,new T.ExtrudeGeometry(s,{depth:th||.1,bevelSize:.03,bevelThickness:.03,bevelSegments:1}),c,0,0,z==null?-.05:z);return m;}
  function boat(name){
    const b=new T.Group(),N=36,M=28,pos=[],col=[],ix=[],blue=new T.Color('#86adc6'),white=new T.Color('#fff6ea'),wood=new T.Color('#b98a62');
    for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){const a=j/M*Math.PI*2,h=hull(-1+2*i/N,a),c=h.flat?wood:Math.sin(a)<-.22?white:blue;pos.push(h.v.x,h.v.y,h.v.z);col.push(c.r,c.g,c.b);}
    for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=i*(M+1)+j,c=a+M+1;ix.push(a,a+1,c,c,a+1,c+1);}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(ix);g.computeVertexNormals();
    b.add(new T.Mesh(g,Object.assign(toon({vertexColors:true}),{side:T.DoubleSide})));
    const eg=g.clone(),ep=eg.attributes.position,en=eg.attributes.normal;for(let i=0;i<ep.count;i++)ep.setXYZ(i,ep.getX(i)+en.getX(i)*.03,ep.getY(i)+en.getY(i)*.03,ep.getZ(i)+en.getZ(i)*.03);b.add(new T.Mesh(eg,INK()));
    const blueS='#6d97b5';
    // round little fins
    fin(b,[[-1.55,.3],[-2.05,.5,-2.2,1.05],[-2.12,1.32,-1.85,1.15],[-1.5,.95,-1.3,.5]],blueS,-.09,.18);fin(b,[[-1.55,.35],[-2.1,.35,-2.3,-.02],[-2.3,-.28,-2,-.22],[-1.6,-.1,-1.35,.2]],blueS,-.09,.18);
    fin(b,[[-1.3,.45],[-1.35,.95,-1.12,1.12],[-.92,1.12,-.86,.4]],blueS,-.08,.16);
    [1,-1].forEach(s=>{const f=fin(b,[[.35,0],[.15,-.5,-.12,-.58],[-.32,-.55,-.15,0]],blueS,0,.12);f.position.set(.25,-.02,s*.86);f.rotation.x=-s*1.1;});
    const red=new T.MeshLambertMaterial({color:'#b5494a',side:T.DoubleSide}),nm=new T.MeshLambertMaterial({transparent:true,side:T.DoubleSide,map:cvTex(512,160,c=>{c.fillStyle='#fff';c.font='800 130px "Baloo 2","Trebuchet MS",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(name,256,88,500);})});
    b.eyes=[];
    [1,-1].forEach(s=>{const A=a=>s>0?a:Math.PI-a,up=u=>A(.02+Math.pow(1-u,3)*.42),low=u=>A(.02+Math.pow(1-u,3)*.42-Math.sin(Math.min(1,u*1.1)*Math.PI*.55)*.46); // a smile that goes up at the corner
      put(b,skinPart(.62,.998,low,up,18,4,1.012),red);
      [.3,.52,.74].forEach((u,i)=>{const p=hull(.62+.378*u,up(u),1.03).v;put(b,R.g.cone,'#ffffff',p.x,p.y-.05,p.z,.055,-.11,.055).rotation.y=i;});
      const e=hull(.56,A(.62),1.0).v;ball(b,'#ffffff',e.x,e.y,e.z,.25,.28,.17);b.eyes.push(eye(b,e.x+.05,e.y,e.z+s*.12,.2,s>0?.38:Math.PI-.38,-.12));
      const c=hull(.5,A(.12),1.0).v;ball(b,'#f39a86',c.x,c.y,c.z,.13,.08,.05);
      [.2,.27].forEach(X=>{const a=hull(X,A(.4),1.01).v,c=hull(X-.02,A(.02),1.01).v;stick(b,'#6a4038',a,c,.02);});
      const P=skinPart(s>0?-.5:.12,s>0?.12:-.5,A(-.16),A(.32),10,4,1.014);put(b,P,nm);});
    return b;}
  /* a lock of hair: thick at the root, a point at the tip */
  function lock(p,a,b,c,w,col){const q=new T.QuadraticBezierCurve3(V(...a),V(...b),V(...c)),N=12,M=8,pos=[],ix=[],n=V(0,0,0),e=V(0,0,0);
    for(let i=0;i<=N;i++){const u=i/N,o=q.getPoint(u),t=q.getTangent(u),k=w*Math.pow(Math.max(0,Math.sin(Math.PI*(.28+.72*u))),.85);n.crossVectors(t,V(.3,.2,1)).normalize();e.crossVectors(t,n);for(let j=0;j<=M;j++){const g=j/M*Math.PI*2;pos.push(o.x+(n.x*Math.cos(g)*.6+e.x*Math.sin(g))*k,o.y+(n.y*Math.cos(g)*.6+e.y*Math.sin(g))*k,o.z+(n.z*Math.cos(g)*.6+e.z*Math.sin(g))*k);}}
    for(let i=0;i<N;i++)for(let j=0;j<M;j++){const x=i*(M+1)+j,y=x+M+1;ix.push(x,x+1,y,y,x+1,y+1);}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();return put(p,g,hairM(col));}
  const hairM=c=>mats['h'+c]=mats['h'+c]||toon({color:c,side:T.DoubleSide});
  /* the face is painted; mood: open, blink or joy. x and y go from -1 to 1 */
  function face(mood){return cvTex(768,768,c=>{c.scale(384,384);c.translate(1,1);c.lineCap='round';c.lineJoin='round';
    [-1,1].forEach(s=>{const x=s*.36,y=.12;
      let q=c.createRadialGradient(s*.56,.42,0,s*.56,.42,.2);q.addColorStop(0,'rgba(240,110,90,.6)');q.addColorStop(1,'rgba(240,110,90,0)');c.fillStyle=q;c.fillRect(s*.56-.2,.22,.4,.4);
      c.strokeStyle='rgba(214,88,72,.6)';c.lineWidth=.014;[-.05,0,.05].forEach(d=>{c.beginPath();c.moveTo(s*.56+d+.015,.39);c.lineTo(s*.56+d-.015,.44);c.stroke();});
      c.strokeStyle='#5a3a38';c.lineWidth=.024;c.beginPath();c.moveTo(x-.11,-.25+s*.012);c.quadraticCurveTo(x,-.305,x+.11,-.25-s*.012);c.stroke();
      if(mood!=='open'){c.strokeStyle='#3a2226';c.lineWidth=.036;c.beginPath();if(mood==='joy'){c.moveTo(x-.14,y+.07);c.quadraticCurveTo(x,y-.17,x+.14,y+.07);}else{c.moveTo(x-.14,y+.04);c.quadraticCurveTo(x,y+.14,x+.14,y+.04);}c.stroke();return;}
      c.fillStyle='#fffaf5';c.beginPath();c.ellipse(x,y,.155,.205,0,0,7);c.fill();
      q=c.createLinearGradient(0,y-.2,0,y+.2);q.addColorStop(0,'#231114');q.addColorStop(.5,'#5a2622');q.addColorStop(1,'#c96a48');c.fillStyle=q;c.beginPath();c.ellipse(x,y+.005,.135,.19,0,0,7);c.fill();
      c.fillStyle='#1d0d10';c.beginPath();c.ellipse(x,y-.01,.07,.105,0,0,7);c.fill();
      c.fillStyle='rgba(255,170,120,.55)';c.beginPath();c.ellipse(x,y+.13,.075,.035,0,0,7);c.fill();
      c.fillStyle='#fff';c.beginPath();c.ellipse(x-.05,y-.085,.045,.06,.3,0,7);c.fill();c.beginPath();c.arc(x+.055,y+.075,.022,0,7);c.fill();
      c.strokeStyle='#2c181b';c.lineWidth=.04;c.beginPath();c.moveTo(x-.155,y-.075);c.quadraticCurveTo(x-.02,y-.285,x+.155,y-.075);c.stroke();c.lineWidth=.024;c.beginPath();c.moveTo(x+s*.15,y-.09);c.lineTo(x+s*.2,y-.135);c.stroke();});
    c.strokeStyle='rgba(190,100,80,.7)';c.lineWidth=.02;c.beginPath();c.moveTo(-.015,.33);c.lineTo(.015,.335);c.stroke();
    const m=mood==='joy'?1.25:1;c.fillStyle='#a83a3a';c.beginPath();c.moveTo(-.12*m,.44);c.quadraticCurveTo(0,.48,.12*m,.44);c.quadraticCurveTo(.09*m,.44+.2*m,0,.44+.2*m);c.quadraticCurveTo(-.09*m,.44+.2*m,-.12*m,.44);c.fill();
    c.save();c.clip();c.fillStyle='#f28b7d';c.beginPath();c.ellipse(0,.44+.2*m,.085,.07,0,0,7);c.fill();c.restore();c.strokeStyle='#6a3030';c.lineWidth=.02;c.stroke();});}
  function hero(){ // hood, bag, sage shirt and dark vest; the head is bigger than the whole body
    const h=new T.Group(),skinC='#ffe3cd',hood='#f0986f',hair='#4d434a',hair2='#6a5c62',W=.02;h.eyes=[];
    edge(put(h,R.g.stick,smooth('#5f6b78'),0,.17,0,.25,.38,.22),W);ball(h,'#8f9f82',0,.34,0,.27,.12,.24);put(h,R.g.stick,smooth('#7a5540'),0,.09,0,.262,.07,.232);
    put(h,R.g.box,'#a0714f',.2,.07,.13,.1,.13,.12);put(h,R.g.box,'#f3e2cf',.255,.09,0,.02,.07,.09);
    edge(ball(h,hood,-.3,.24,0,.17,.24,.24),W);ball(h,'#e07f58',-.4,.17,0,.1,.11,.16);[-1,1].forEach(s=>stick(h,'#e07f58',V(.18,.02,s*.16),V(.06,.42,s*.17),.035));
    const nk=put(h,new T.TorusGeometry(.2,.075,8,20),smooth(hood),0,.4,0);nk.rotation.x=Math.PI/2;
    edge(ball(h,skinC,0,.86,0,.5,.46,.52),W);
    const G=new T.SphereGeometry(1,40,28,Math.PI*.5,Math.PI,.35,2.4),gp=G.attributes.position,gu=G.attributes.uv;for(let i=0;i<gp.count;i++)gu.setXY(i,.5-gp.getZ(i)/2,.5+gp.getY(i)/2);
    h.moods={};['open','blink','joy'].forEach(m=>{const f=put(h,G,toon({map:face(m),transparent:true,depthWrite:false}),0,.86,0,.506,.466,.526);f.visible=m==='open';h.moods[m]=f;});
    ball(h,hair,-.09,.95,0,.5,.45,.53);
    const K=(a,b,c,w,k)=>lock(h,a,b,c,w,k?hair2:hair);
    // fringe, side locks and loose tips
    K([.02,1.42,.04],[.5,1.36,.12],[.5,1,.27],.15);K([.02,1.42,-.04],[.52,1.36,-.08],[.52,1.02,-.09],.14,1);K([0,1.41,.1],[.42,1.36,.34],[.38,.93,.46],.16);K([0,1.41,-.1],[.42,1.36,-.32],[.4,.95,-.42],.16);K([.05,1.42,0],[.52,1.34,.02],[.535,1.05,.07],.11,1);
    [-1,1].forEach(s=>{K([.05,1.2,s*.44],[.34,1,s*.6],[.3,.68,s*.52],.12);K([-.05,1.1,s*.5],[.2,.85,s*.62],[.3,.64,s*.7],.1,1);K([-.1,1,s*.5],[0,.72,s*.6],[.06,.54,s*.7],.11);});
    K([.1,1.4,0],[.22,1.62,.03],[.42,1.6,.12],.06);K([.1,1.4,.04],[.1,1.6,.12],[.24,1.66,.26],.05,1);
    // the hood: a big soft cap with a rolled edge, open to the front
    const ax=V(-.9,.42,0).normalize(),O=V(-.08,.93,0),cap=put(h,new T.SphereGeometry(1,30,18,0,Math.PI*2,0,1.7),hairM(hood),O.x,O.y,O.z,.73,.73,.75);cap.quaternion.setFromUnitVectors(R.up,ax);edge(cap,.025);
    const rim=put(h,new T.TorusGeometry(.73,.05,8,40),smooth('#f7b08c'),O.x-ax.x*.06,O.y-ax.y*.06,0);rim.quaternion.setFromUnitVectors(V(0,0,1),ax);
    const tip=ball(h,hood,-.72,1.26,0,.22,.16,.16);tip.rotation.z=-.5;
    return h;}

  /* --- the five places: colours, and three painted layers that stand in a half circle behind the water --- */
  const PAL={
    river:{sky:['#fbe3d3','#fdf3e8'],haze:'#e9e6d6',near:'#8fb0ac',deep:'#2f4f78',lay:['#d9d8c2','#a9b9a0','#6f8f7c'],leaf:'#87a07c',spot:'#ef7a5c',bit:'#ee8468'},
    lake:{sky:['#d5e2e0','#f7efe0'],haze:'#dbe4dc',near:'#7fa3a8',deep:'#27476b',lay:['#bccccb','#86a59b','#4f766c'],leaf:'#6e9179',spot:'#f2b45e',bit:'#e9b872'},
    coral:{sky:['#c9e6ea','#fdeedd'],haze:'#dcebe4',near:'#8fcac8',deep:'#2f6f92',lay:['#cfdfd3','#a3c0a8','#6e9d87'],leaf:'#8cb391',spot:'#f2876c',bit:'#f49a86'},
    ocean:{sky:['#8d7ba6','#fbc9a8'],haze:'#f3c3a9',near:'#8a83a8',deep:'#26345f',lay:['#d9a6a4','#94799b','#5d5680'],leaf:'#6a6290',spot:'#ffd79a',bit:'#ffdcae'},
    ice:{sky:['#c3d2ea','#fbeee9'],haze:'#e6eaf1',near:'#a4c0d8',deep:'#3d638f',lay:['#dfe6f0','#c0d0e4','#9db6d2'],leaf:'#b9cbe0',spot:'#ffffff',bit:'#ffffff'}};
  function rnd(seed){let s=seed;return()=>(s=(s*16807)%2147483647)/2147483647;}
  function mix(a,b,u){return '#'+new T.Color(a).lerp(new T.Color(b),u).getHexString();}
  /* brushes: x to the right and y up, in the same units as the 3D world */
  const B={
    leaf(c,x,y,l,w,a,col){c.save();c.translate(x,y);c.rotate(a);c.fillStyle=col;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(w,l*.45,0,l);c.quadraticCurveTo(-w,l*.45,0,0);c.fill();c.restore();},
    plant(c,x,h,col,r,dot){const lean=(r()-.5)*.5;c.strokeStyle=col;c.lineWidth=.05;c.beginPath();c.moveTo(x,0);c.quadraticCurveTo(x+lean*.3,h*.5,x+lean,h);c.stroke();for(let i=1;i<6;i++){const u=i/5.4,px=x+lean*u*u,l=.75-u*.3;B.leaf(c,px,h*u,l,.24,-1-r()*.35,col);B.leaf(c,px,h*u,l,.24,1+r()*.35,col);}B.leaf(c,x+lean,h*.95,.6,.2,-lean,col);
      if(dot){c.fillStyle=dot;for(let i=0;i<5;i++)B.leaf(c,x+lean,h+.3,.26,.13,(i-2)*.55,dot);}},
    grass(c,W,r,col,n,h0,h1){for(let i=0;i<n;i++){const x=r()*W;B.leaf(c,x,-.1,h0+r()*(h1-h0),.07+r()*.08,(r()-.5)*.7,mix(col,'#ffffff',r()*.16));}},
    mound(c,x,w,h,col){c.fillStyle=col;c.beginPath();c.moveTo(x-w,0);c.bezierCurveTo(x-w*.6,h*1.25,x+w*.5,h*1.35,x+w,0);c.fill();},
    bush(c,x,s,col,r){c.fillStyle=col;for(let i=0;i<9;i++){c.beginPath();c.arc(x+(r()-.5)*2*s,(.35+r()*.8)*s,(.35+r()*.35)*s,0,7);c.fill();}},
    pine(c,x,h,col){c.fillStyle=col;for(let i=0;i<5;i++){const y=h*(.08+i*.18),w=h*(.27-i*.045);c.beginPath();c.moveTo(x-w,y);c.quadraticCurveTo(x-w*.2,y+h*.09,x,y+h*.32);c.quadraticCurveTo(x+w*.2,y+h*.09,x+w,y);c.quadraticCurveTo(x,y+h*.07,x-w,y);c.fill();}c.fillRect(x-h*.02,0,h*.04,h*.2);},
    palm(c,x,h,col,r){const lx=(r()-.5)*1.6;c.strokeStyle=col;c.lineWidth=.17;c.beginPath();c.moveTo(x,0);c.quadraticCurveTo(x,h*.6,x+lx,h);c.stroke();for(let i=0;i<8;i++)B.leaf(c,x+lx,h,1.7,.3,-2.1+i*.6,col);},
    berg(c,x,w,h,col){c.fillStyle=col;c.beginPath();c.moveTo(x-w,0);c.lineTo(x-w*.55,h*.55);c.lineTo(x-w*.3,h*.5);c.lineTo(x,h);c.lineTo(x+w*.35,h*.6);c.lineTo(x+w*.6,h*.66);c.lineTo(x+w,0);c.fill();c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.moveTo(x,h);c.lineTo(x-w*.3,h*.5);c.lineTo(x-w*.1,h*.35);c.lineTo(x+w*.08,h*.55);c.fill();}};
  function layer(g,rad,H,px,col,haze,order,paint,mist){ // paints one layer and hangs it up as a piece of a big cylinder
    const len=rad*4.2,k=px/len,tex=cvTex(px,Math.round(H*k),c=>{c.save();c.setTransform(k,0,0,-k,0,H*k);paint(c,len,col);c.restore();
      c.globalCompositeOperation='source-atop';const q=c.createLinearGradient(0,0,0,H*k);q.addColorStop(0,haze+'00');q.addColorStop(.55,haze+'22');q.addColorStop(1,haze+(mist||'d0'));c.fillStyle=q;c.fillRect(0,0,px,H*k);});
    const m=new T.Mesh(new T.CylinderGeometry(rad,rad,H,48,1,true,Math.PI-2.1,4.2),new T.MeshBasicMaterial({map:tex,transparent:true,side:T.BackSide,depthWrite:false,fog:false}));m.position.y=H/2-.08;m.renderOrder=order;g.add(m);g.userData.own.push(tex,m.material);}
  function place(P){
    const g=new T.Group(),L=PAL[P.id],r=rnd(P.id.length*977+31);g.userData.own=[];
    const fl=put(g,R.g.floor,new T.MeshBasicMaterial({color:mix(L.deep,'#0d1c38',.25)}),0,-3.4,-8);fl.rotation.x=-Math.PI/2;
    const sp=(n,w)=>Array.from({length:n},(_,i)=>(i+.2+r()*.6)*w/n);
    const wash=(c,W,H,n)=>{for(let i=0;i<n;i++){const x=r()*W,y=H*(.25+r()*.6),s=1.5+r()*3,q=c.createRadialGradient(x,y,0,x,y,s);q.addColorStop(0,'rgba(255,255,255,.4)');q.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=q;c.fillRect(x-s,y-s,s*2,s*2);}};
    layer(g,27,14,900,L.lay[0],L.haze,-3,(c,W,col)=>{ // small picture, stretched: it looks out of focus
      wash(c,W,14,16);
      if(P.id==='river'){sp(13,W).forEach(x=>B.mound(c,x,8+r()*5,2.5+r()*2.4,col));sp(26,W).forEach(x=>B.bush(c,x,1.5+r(),mix(col,'#8aa58a',.35),r));}
      if(P.id==='lake'){sp(9,W).forEach(x=>B.mound(c,x,11,6+r()*4,col));sp(12,W).forEach(x=>B.mound(c,x,8,3+r()*2,mix(col,'#7fa39a',.35)));}
      if(P.id==='coral')sp(9,W).forEach(x=>B.mound(c,x,5+r()*4,1.6+r()*2,col));
      if(P.id==='ocean'){const x=W*.44;[[4.4,'33'],[3.4,'66'],[2.5,'ff']].forEach(o=>{c.fillStyle='#ffe2b4'+o[1];c.beginPath();c.arc(x,3.4,o[0],0,7);c.fill();});for(let i=0;i<34;i++){c.fillStyle='rgba(255,225,215,.33)';c.beginPath();c.ellipse(r()*W,3+r()*8,3+r()*5,.16+r()*.3,0,0,7);c.fill();}}
      if(P.id==='ice')sp(11,W).forEach(x=>B.berg(c,x,4+r()*4,4+r()*5,col));});
    layer(g,19,8.5,2048,L.lay[1],L.haze,-2,(c,W,col)=>{
      if(P.id==='river'){sp(17,W).forEach(x=>B.bush(c,x,1.2+r()*1.1,mix(col,'#ffffff',r()*.2),r));B.grass(c,W,r,col,320,.8,2.2);}
      if(P.id==='lake')sp(46,W).forEach(x=>B.pine(c,x,3.4+r()*3.6,mix(col,'#dfe9e0',r()*.35)));
      if(P.id==='coral')[.12,.33,.5,.68,.88].forEach((u,i)=>{const x=u*W;B.mound(c,x,4.4,1,'#ecd9b4');for(let k=0;k<(i%2?2:3);k++)B.palm(c,x-1.6+k*1.7,3+r()*1.8,mix(col,'#4f8f76',r()*.5),r);});
      if(P.id==='ocean')[.2,.58,.86].forEach((u,i)=>{const x=u*W;B.mound(c,x,2.6,1.7,col);B.mound(c,x+2,1.6,1,mix(col,'#4b4470',.3));if(i!==1){c.fillStyle='#f4e3da';c.beginPath();c.moveTo(x-.55,1.1);c.lineTo(x-.36,4.6);c.lineTo(x+.36,4.6);c.lineTo(x+.55,1.1);c.fill();c.fillStyle='#d9796a';[2,3.3].forEach(y=>c.fillRect(x-.47,y,.94,.6));c.fillStyle='#fff0b8';c.fillRect(x-.3,4.6,.6,.65);c.fillStyle='#d9796a';c.beginPath();c.moveTo(x-.5,5.2);c.lineTo(x,5.9);c.lineTo(x+.5,5.2);c.fill();}});
      if(P.id==='ice')sp(8,W).forEach(x=>B.berg(c,x,1.8+r()*2.2,2+r()*3,mix(col,'#ffffff',.3)));});
    layer(g,12.5,5,3072,L.lay[2],L.haze,-1,(c,W,col)=>{
      if(P.id==='river'||P.id==='lake'){B.grass(c,W,r,mix(col,L.haze,.35),520,.5,1.8);sp(P.id==='river'?15:9,W).forEach(x=>B.plant(c,x,1.7+r()*1.6,mix(L.leaf,'#ffffff',r()*.15),r,r()<.5?L.spot:null));B.grass(c,W,r,col,420,.3,1.1);sp(20,W).forEach(x=>{if(r()<.6)[0,1,2,3,4].forEach(i=>B.leaf(c,x,.7+r()*.1,.2,.1,(i-2)*.6,L.spot));});}
      else if(P.id==='coral')[.27,.63,.8].forEach(u=>{const x=u*W;B.mound(c,x,2.4,.5,'#f0dcb4');for(let i=0;i<16;i++)B.leaf(c,x-1.5+r()*3,.2,.5+r()*.8,.1,(r()-.5),col);B.plant(c,x+.5,1.5,L.leaf,r,L.spot);});
      else if(P.id==='ocean')[.3,.7].forEach(u=>{B.mound(c,u*W,1.5,.8,col);B.mound(c,u*W+1.3,.9,.45,mix(col,'#ffffff',.1));});
      else [.3,.45,.68].forEach(u=>{B.mound(c,u*W,2.2,.45,'#f8fbff');B.berg(c,u*W+.6,.7,1,'#e8f0f9');});},'38');
    // things in the water
    const spots=(n,x0,x1,z0,z1)=>Array.from({length:n},()=>[x0+r()*(x1-x0),0,z0+r()*(z1-z0)]);
    if(P.id==='coral')['#ef8f86','#f3bd7a','#c39ad0'].forEach(k=>{const q=spots(8,-7,8,-4.5,1.5);[[0,1.1,0],[.25,.8,.12],[-.24,.7,-.1]].forEach(o=>{many(g,R.g.stick,smooth(k),q.map(p=>[p[0]+o[0],-3.3+o[1]*.5,p[2]+o[2],.1,o[1]]));many(g,R.g.ball,smooth(k),q.map(p=>[p[0]+o[0],-3.3+o[1],p[2]+o[2],.15]));});});
    many(g,R.g.ball,smooth(P.id==='ice'?'#d6e4f2':mix(L.deep,'#a9b4c4',.35)),spots(9,-8,10,-6,2).map(q=>[q[0],-3.3,q[2],.4+r()*.5,.25+r()*.2]));
    if(P.id!=='ice'){const st=[[-3.6,-4.8,.8],[-2.7,-5,.5],[4.9,-4.6,.75],[5.8,-4.9,.55]];many(g,R.g.ball,smooth('#a3958c'),st.map(q=>[q[0],.02,q[1],q[2],q[2]*.5,q[2]*.75]));many(g,R.g.ball,smooth('#c3b5a6'),st.map(q=>[q[0]+q[2]*.2,q[2]*.33,q[1],q[2]*.6,q[2]*.35,q[2]*.5]));}
    if(P.id==='river'||P.id==='lake'){many(g,R.g.stick,smooth('#86a57e'),[[3,.07,-2.9],[3.7,.07,-3.5],[-3.2,.07,-3],[-4.2,.07,-3.5]].map(q=>[...q,.4,.04,.36]));[[3.7,-3.5],[-3.2,-3]].forEach(q=>{for(let i=0;i<6;i++){const a=i*1.05,b=ball(g,'#f7b3a2',q[0]+Math.cos(a)*.12,.2,q[1]+Math.sin(a)*.12,.07,.15,.05);b.rotation.set(Math.sin(a)*.6,-a,-Math.cos(a)*.6);}ball(g,'#ffe0a0',q[0],.19,q[1],.07);});}
    if(P.id==='river'){const dk=(x,z,k)=>{const d=new T.Group();d.position.set(x,.1,z);d.scale.setScalar(k);d.rotation.y=.5;g.add(d);ball(d,'#f8d37a',0,.2,0,.42,.3,.32);ball(d,'#f8d37a',.24,.62,0,.29);ball(d,'#f8d37a',-.4,.34,0,.16,.12,.12);ball(d,'#ee8a55',.53,.56,0,.13,.06,.12);[-1,1].forEach(s=>{eye(d,.42,.69,s*.17,.07,Math.PI/2-s*.75);ball(d,'#f5a08c',.4,.54,s*.2,.05,.04,.04);});};dk(2.6,-3.6,.9);dk(1.8,-4,.55);}
    if(P.id==='ice'){many(g,R.g.stick,smooth('#ffffff'),[[4.9,.04,-4.6,1.4,.2,.9],[-4.6,.04,-4.6,1,.18,.7]]);
      [[4.5,-4.5,1],[5.4,-4.8,.75]].forEach(q=>{const n=new T.Group();n.position.set(q[0],.12,q[1]);n.scale.setScalar(q[2]);ball(n,'#56607c',0,.42,0,.28,.42,.26);ball(n,'#fffaf2',0,.38,.1,.2,.33,.19);ball(n,'#56607c',0,.92,0,.27);ball(n,'#fffaf2',0,.9,.06,.23,.21,.22);[-1,1].forEach(s=>{eye(n,s*.1,.96,.19,.06,s*.3);ball(n,'#f5a08c',s*.17,.85,.17,.045,.03,.03);ball(n,'#ee9a55',s*.12,.03,.12,.1,.05,.14);});const k=put(n,R.g.cone,'#ee9a55',0,.86,.3,.05,.12,.05);k.rotation.x=Math.PI/2;g.add(n);});}
    return g;}
  function drop(g){g.traverse(o=>{if(o.isMesh&&!Object.values(R.g).includes(o.geometry)&&!Object.values(bodies).includes(o.geometry))o.geometry.dispose();if(o.isInstancedMesh)o.dispose();});g.userData.own.forEach(o=>o.dispose());if(g.parent)g.parent.remove(g);}

  function setup(){
    const cv=document.createElement('canvas');cv.id='fish3d';cv.setAttribute('aria-hidden','true');
    const gl=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
    R={cv,gl,up:V(0,1,0),scene:new T.Scene(),cam:new T.PerspectiveCamera(42,1.7,.1,80),yaw:0,ratio:Math.min(2,window.devicePixelRatio||1),slow:0,frames:0,look:V(1.1,.5,0),drops:[],
      g:{ball:new T.SphereGeometry(1,18,12),stick:new T.CylinderGeometry(1,1,1,18),stick6:new T.CylinderGeometry(1,1,1,6),cone:new T.ConeGeometry(1,1,8),cone4:new T.ConeGeometry(1,1,4),box:new T.BoxGeometry(1,1,1),rock:new T.IcosahedronGeometry(1,1),berg:new T.ConeGeometry(1,1,5,2),floor:new T.PlaneGeometry(90,60),skin:new T.PlaneGeometry(140,100)}};
    cv.addEventListener('webglcontextlost',e=>{e.preventDefault();state='failed';cv.remove();});
    const S=R.scene;S.add(new T.HemisphereLight('#fff6ec','#a58fa6',2.25));const sun=new T.DirectionalLight('#ffe6cc',1.9);sun.position.set(4,8,7);S.add(sun);S.fog=new T.Fog('#ffffff',18,48);
    const W=new T.PlaneGeometry(90,60,60,40);W.rotateX(-Math.PI/2);W.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(W.attributes.position.count*4),4));
    R.water=new T.Mesh(W,new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,fog:false}));R.water.position.z=-8;R.water.renderOrder=-5;S.add(R.water); // water first, then the painted layers over it
    // long pale brush strokes that drift on the water
    const st=cvTex(1024,1024,c=>{const q=rnd(77);c.lineCap='round';for(let i=0;i<34;i++){const x=q()*1024,y=q()*1024,l=60+q()*170,w=1.5+q()*4;c.strokeStyle='rgba(205,232,246,'+(.12+q()*.3)+')';[0,-1024].forEach(o=>{for(let k=0;k<12;k++){c.lineWidth=w*Math.sin((k+.5)/12*Math.PI);c.beginPath();c.moveTo(x+o+l*k/12,y+Math.sin(k*.5+i)*5);c.lineTo(x+o+l*(k+1)/12,y+Math.sin((k+1)*.5+i)*5);c.stroke();}});}});
    st.wrapS=st.wrapT=T.RepeatWrapping;st.repeat.set(9,9);R.strokes=put(S,R.g.floor,new T.MeshBasicMaterial({map:st,transparent:true,depthWrite:false}),0,.09,-8);R.strokes.rotation.x=-Math.PI/2;R.strokes.renderOrder=-4;
    // glowing swirls around the boat
    const sw=cvTex(1024,512,c=>{c.lineCap='round';[[470,215,0],[425,185,1.1],[495,238,2.3]].forEach((e,i)=>{[[17,'rgba(140,200,240,.16)'],[8,'rgba(170,220,250,.5)'],[3,'rgba(240,250,255,.95)']].forEach(b=>{for(let k=0;k<70;k++){const a=k/70*5.1+e[2],z=Math.sin(k/70*Math.PI);c.strokeStyle=b[1];c.lineWidth=Math.max(.2,b[0]*z*(i===2?.5:1));c.beginPath();c.ellipse(512,256,e[0],e[1],0,a,a+.075);c.stroke();}});});});
    R.swirl=put(S,R.g.floor,new T.MeshBasicMaterial({map:sw,transparent:true,depthWrite:false,fog:false}),-.1,.1,.1,5.7/90,3.3/60,1);R.swirl.rotation.x=-Math.PI/2;R.swirl.renderOrder=2;
    // petals (or snow) in the air
    const pt=cvTex(128,128,c=>{c.setTransform(1,0,0,-1,64,20);c.fillStyle='#fff';[-.7,0,.7].forEach(a=>B.leaf(c,0,0,78,34,a,'#ffffff'));});
    const sp=cvTex(64,64,c=>{c.translate(32,32);c.fillStyle='#fff3b0';for(let i=0;i<4;i++){c.rotate(Math.PI/2);c.beginPath();c.moveTo(0,-30);c.quadraticCurveTo(3,-3,30,0);c.quadraticCurveTo(3,3,0,0);c.fill();}});
    R.gold=Array.from({length:7},()=>{const m=put(S,R.g.floor,new T.MeshBasicMaterial({map:sp,transparent:true,depthWrite:false,depthTest:false,fog:false}));m.renderOrder=4;m.visible=false;return m;});
    R.bits=Array.from({length:16},(_,i)=>{const m=put(S,R.g.floor,R.bitM=R.bitM||new T.MeshBasicMaterial({map:pt,transparent:true,depthWrite:false,side:T.DoubleSide,fog:false}));m.scale.set(.2/90,.2/60,1);m.renderOrder=3;return m;});
    R.boat=boat(String(PLAYER).toUpperCase());S.add(R.boat);R.hero=hero();R.hero.position.set(-.35,.34,0);R.hero.rotation.y=-.72;R.boat.add(R.hero);
    R.arms=[0,1].map(()=>stick(R.boat,'#9fb08f',V(0,0,0),V(0,1,0),.1));R.hands=[0,1].map(()=>ball(R.boat,'#ffe3cd',0,0,0,.11));
    R.rod=Array.from({length:12},()=>put(R.boat,R.g.stick,'#8a5a2b'));R.reel=put(R.boat,R.g.stick,'#e8eef7',0,0,0,.13,.1,.13);R.reel.rotation.x=Math.PI/2;
    const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(16*3),3));R.line=new T.Line(lg,new T.LineBasicMaterial({color:'#ffffff'}));R.line.frustumCulled=false;S.add(R.line);
    R.hook=new T.Group();const hk=put(R.hook,new T.TorusGeometry(.09,.02,6,12,Math.PI*1.3),smooth('#e8eef7'),0,-.1,0);hk.rotation.z=Math.PI;R.bait=ball(R.hook,'#ff8fa0',.05,-.17,0,.07);S.add(R.hook);
    R.float=new T.Group();ball(R.float,'#ffffff',0,0,0,.15);ball(R.float,'#ff4d42',0,.05,0,.153,.12,.153);S.add(R.float);
    R.rings=[0,1,2].map(()=>{const m=put(S,new T.RingGeometry(.9,1,28),new T.MeshBasicMaterial({color:'#dff2fc',transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.renderOrder=2;return m;});
    R.bang=put(S,R.g.skin,new T.MeshBasicMaterial({transparent:true,map:cvTex(560,400,c=>{c.font='800 380px "Baloo 2",sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=44;c.lineJoin='round';c.strokeStyle='#fff';c.strokeText('!',280,215);c.fillStyle='#ff4d42';c.fillText('!',280,215);}),depthTest:false}),0,0,0,.013);
    for(let i=0;i<18;i++){const d=ball(S,'#ffffff',0,-9,0,.07);R.drops.push({m:d,v:V(0,0,0),on:false});}
    // drag the picture to look around
    let from=null;cv.addEventListener('pointerdown',e=>{from=[e.clientX,R.yaw];try{cv.setPointerCapture(e.pointerId);}catch(x){}});cv.addEventListener('pointermove',e=>{if(from)R.yaw=Math.max(-1.1,Math.min(1.1,from[1]-(e.clientX-from[0])/260));});['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,()=>{from=null;}));
  }
  function splash(p,n){R.drops.forEach((d,i)=>{if(i>=n)return;const a=Math.random()*6.3,s=.6+Math.random()*1.3;d.on=true;d.m.position.set(p.x,.05,p.z);d.v.set(Math.cos(a)*s,2+Math.random()*2.6,Math.sin(a)*s);});}
  const wave=(x,z,t)=>Math.sin(x*.8+t*1.1)*.03+Math.sin(z*1.1-t*.9+x*.3)*.03;

  function frame(cv){
    const box=cv.parentNode;if(R.cv.parentNode!==box){box.insertBefore(R.cv,cv);box.classList.add('d3');}
    const w=box.clientWidth,h=box.clientHeight,now=performance.now(),dt=Math.min(.05,(now-(R.last||now))/1000);
    if(R.w!==w||R.h!==h||R.pr!==R.ratio){R.w=w;R.h=h;R.pr=R.ratio;R.gl.setPixelRatio(R.ratio);R.gl.setSize(w,h,false);R.cam.aspect=w/h;R.cam.updateProjectionMatrix();}
    // too slow for this machine? draw fewer pixels
    if(R.last&&now-R.last<500){R.slow+=now-R.last;if(++R.frames===50){if(R.slow/50>30&&R.ratio>.75)R.ratio=Math.max(.75,R.ratio*.75);R.slow=R.frames=0;}}R.last=now;
    const P=fPlace(),t=F.calm?0:F.clock,rod=fRod(),S=R.scene;
    if(R.P!==P){if(R.land)drop(R.land);R.P=P;const L=PAL[P.id];R.land=place(P);S.add(R.land);if(S.background)S.background.dispose();
      S.background=cvTex(256,256,c=>{const g=c.createLinearGradient(0,0,0,256);g.addColorStop(0,L.sky[0]);g.addColorStop(.5,L.sky[1]);c.fillStyle=g;c.fillRect(0,0,256,256);const q=rnd(9);for(let i=0;i<14;i++){const x=q()*256,y=q()*120,s=15+q()*45,w=c.createRadialGradient(x,y,0,x,y,s);w.addColorStop(0,'rgba(255,255,255,.28)');w.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=w;c.fillRect(0,0,256,256);}});
      S.fog.color.set(L.haze);R.bitM.color.set(L.bit);
      const cA=new T.Color(L.haze),cB=new T.Color(L.near),cC=new T.Color(L.deep),p=R.water.geometry.attributes.position,wc=R.water.geometry.attributes.color,k=new T.Color();for(let i=0;i<p.count;i++){const z=p.getZ(i)-8,u=Math.min(1,Math.max(0,(z+13)/6)),v=Math.min(1,Math.max(0,(z+6)/9));k.copy(cA).lerp(cB,u).lerp(cC,v);wc.setXYZW(i,k.r,k.g,k.b,1-Math.min(1,Math.max(0,(z+9)/7))*.52);}wc.needsUpdate=true;}
    if(R.F!==F){R.F=F;R.ph='';(R.swim||[]).forEach(s=>S.remove(s));R.swim=F.swim.map(s=>{const a=animal(s.f,.75+s.len/60);S.add(a);return a;});if(R.catch){S.remove(R.catch);R.catch=null;}R.c=null;}
    if(R.rodId!==rod.id){R.rodId=rod.id;R.rod.forEach((m,i)=>{m.material=smooth(i===3||i===7||i===10?rod.c2:rod.c);});}
    // water and clouds
    const wp=R.water.geometry.attributes.position;for(let i=0;i<wp.count;i++)wp.setY(i,wave(wp.getX(i),wp.getZ(i)-8,t));wp.needsUpdate=true;R.strokes.material.map.offset.set(t*.006,Math.sin(t*.2)*.01);R.swirl.rotation.z=Math.sin(t*.35)*.05;const sc=1+Math.sin(t*.9)*.025;R.swirl.scale.set(5.7/90*sc,3.3/60*sc,1);
    R.bits.forEach((m,i)=>{const u=(t*(.035+i%4*.008)+i*.137)%1;m.position.set(-5+((i*2.37)%11)-u*2.2+Math.sin(t*.8+i)*.3,4.4-u*4.3,-3.2+(i*1.31)%4);m.rotation.set(t*.7+i,i,t*.5+i*2);});
    F.swim.forEach((s,i)=>{const u=((s.x+F.clock*s.sp)%1.3+1.3)%1.3,a=R.swim[i];a.position.set(-6+u*11,-.65-i*.16,2.1-i*1.05);a.rotation.y=(s.sp<0?Math.PI:0)+Math.sin(F.clock*5+i)*.16;});
    // boat, rod and arms (all inside the boat group)
    const bob=wave(0,0,t)*1.3;R.boat.position.y=bob+.02;R.boat.rotation.set(Math.sin(t*1.1)*.035,0,Math.sin(t*1.3)*.03);
    const swing=F.ph==='cast'?Math.sin(Math.min(1,F.t/.5)*Math.PI):0,pull=F.ph==='reel'?.3+F.ten/130:F.ph==='bite'?.6:0,sh=F.ph==='reel'&&F.fight?Math.sin(F.clock*40)*.03:0;
    const A=V(.05,.6,.34),B=V(1.95-swing*1.9,2.5-pull*.5+swing*.5+sh,.95-swing*.5),C=V((A.x+B.x)/2-.1,(A.y+B.y)/2+.22+pull*.42,(A.z+B.z)/2),q=new T.QuadraticBezierCurve3(A,C,B);
    let a=q.getPoint(0);R.rod.forEach((m,i)=>{const b=q.getPoint((i+1)/12);aim(m,a,b,.058-i*.0037);m.scale.y*=1.04;a=b;});R.reel.position.copy(q.getPoint(.17)).y-=.13;R.reel.rotation.y=F.ph==='reel'&&F.hold?F.clock*14:0;
    const h1=q.getPoint(.05),h2=q.getPoint(.21),ry=-.72,sho=s=>V(.08*Math.cos(ry)+s*.24*Math.sin(ry)-.35,.64,-.08*Math.sin(ry)+s*.24*Math.cos(ry));
    aim(R.arms[0],sho(1),h1,.1);aim(R.arms[1],sho(-1),h2,.1);
    // breathing, blinking, and a happy hop when something is caught
    const happy=F.ph==='up'||F.ph==='show',shut=!F.calm&&F.clock%3.6<.13?.12:1;R.hero.scale.set(1,1+Math.sin(t*2.6)*.018,1);R.hero.position.y=.34+(happy&&!F.calm?Math.abs(Math.sin(F.clock*6))*.1:0);R.boat.eyes.forEach(e=>{e.scale.y=shut;});const mood=happy?'joy':shut<1?'blink':'open';for(const m in R.hero.moods)R.hero.moods[m].visible=m===mood;R.hands[0].position.copy(h1);R.hands[1].position.copy(h2);
    R.boat.updateMatrixWorld();const tip=B.clone().applyMatrix4(R.boat.matrixWorld);
    // hook
    const far=V(3,-.85,.7),near=V(2.5,-.3,.9),rest=V(tip.x,tip.y-.75,tip.z);let H;
    if(F.ph==='cast'){const u=Math.min(1,Math.max(0,(F.t-.35)/.65));H=rest.clone().lerp(far,u);H.y+=Math.sin(u*Math.PI)*1.1;}
    else if(F.ph==='wait')H=far.clone();
    else if(F.ph==='bite')H=far.clone().add(V(Math.sin(F.t*30)*.07,-.1+Math.sin(F.t*24)*.08,0));
    else if(F.ph==='reel'){const k=F.fight?.3:.1;H=far.clone().lerp(near,Math.min(1,F.prog/100));H.x+=Math.sin(F.clock*(F.fight?9:3))*k;H.z+=Math.cos(F.clock*(F.fight?7:2.6))*k;}
    else if(F.ph==='up'||F.ph==='show'){const u=F.ph==='show'?1:Math.min(1,F.t/.6);H=near.clone().lerp(V(tip.x+.05,tip.y-.6,tip.z+.05),u);H.y+=Math.sin(u*Math.PI)*.35;}
    else{H=rest;H.x+=Math.sin(t*1.7)*.05;}
    R.hook.position.copy(H);
    if(R.ph!==F.ph){if(F.ph==='wait')splash(far,8);if(F.ph==='up'){splash(near,18);}R.ph=F.ph;}
    // the catch: the real animal or treasure, under water and in the air
    if(R.c!==F.c){if(R.catch)S.remove(R.catch);R.c=F.c;R.catch=null;if(F.c){const f=F.c.fish||F.c.money;R.catch=animal(f,F.c.fish?1.15+F.c.fish.rare*.11:.8);R.hang=!!F.c.fish&&!f.k;R.catch.userData.id=f.id;soak(R.catch);R.dark=true;S.add(R.catch);}}
    if(R.catch){const air=F.ph==='up'||F.ph==='show';R.catch.visible=air||F.ph==='bite'||F.ph==='reel';if(air&&R.dark){dry(R.catch);R.dark=false;}
      const L=F.c.fish?1.15+F.c.fish.rare*.11:.8;R.catch.position.copy(H);if(air&&R.hang){R.catch.rotation.set(0,Math.sin(F.clock*2)*.5,Math.PI/2);R.catch.position.y-=L*.5;}else if(air){R.catch.rotation.set(0,Math.sin(F.clock*1.4)*.5,0);R.catch.position.y-=L*.42;}else{R.catch.rotation.set(0,Math.sin(F.clock*(F.fight?16:7))*.35,F.fight?.15:0);R.catch.position.x-=L*.45;}}
    const lucky=!!(F.c&&F.c.money&&R.catch&&R.catch.visible);R.gold.forEach((m,i)=>{m.visible=lucky;if(!lucky)return;const a=i*.9+F.clock*.6,q=.12+.16*Math.abs(Math.sin(F.clock*3+i*1.7));m.position.set(R.catch.position.x+Math.cos(a)*.62,R.catch.position.y+Math.sin(a*1.3)*.42+.05,R.catch.position.z+.3);m.quaternion.copy(R.cam.quaternion);m.scale.set(q/90,q/60,1);});
    R.hook.visible=!R.catch||!R.catch.visible;R.bait.material=smooth(F.lucky||(F.ph==='idle'&&fsave().lucky)?'#ffd23f':'#ff8fa0');
    // line, float, rings, "!", drops
    const lp=R.line.geometry.attributes.position,sag=F.ph==='wait'?.35:F.ph==='reel'?(100-F.ten)*.003:.03;for(let i=0;i<16;i++){const u=i/15;lp.setXYZ(i,tip.x+(H.x-tip.x)*u,tip.y+(H.y-tip.y)*u-Math.sin(u*Math.PI)*sag,tip.z+(H.z-tip.z)*u);}lp.needsUpdate=true;
    const wet=['wait','bite','reel'].includes(F.ph);R.float.visible=wet;const u0=Math.min(1,tip.y/(tip.y-H.y)),fx=tip.x+(H.x-tip.x)*u0,fz=tip.z+(H.z-tip.z)*u0;R.float.position.set(fx,wave(fx,fz,t)+(F.ph==='wait'?.05:-.08+Math.sin(F.clock*20)*.05),fz);
    R.rings.forEach((m,i)=>{m.visible=wet;const s=(F.clock*(F.ph==='wait'?.35:1.1)+i/3)%1;m.position.set(fx,.1,fz);m.scale.setScalar(.15+s*.8);m.material.opacity=(1-s)*.7;});
    R.bang.visible=F.ph==='bite';R.bang.position.set(.75,bob+1.75+Math.abs(Math.sin(F.t*7))*.12,.2);R.bang.quaternion.copy(R.cam.quaternion);
    R.drops.forEach(d=>{if(!d.on)return;d.v.y-=9*dt;d.m.position.addScaledVector(d.v,dt);if(d.m.position.y<-.1){d.on=false;d.m.position.y=-9;}});
    // camera: closer to the fight, and room for the card when something is caught; a narrow screen stands further back
    const as=w/h,narrow=as<1.25,fight=F.ph==='reel'||F.ph==='bite',shown=F.ph==='show'||F.ph==='up',to=narrow?V(.35,fight?-.25:.35,0):shown?V(2.1,.95,0):fight?V(1.1,.02,.2):V(.75,.6,0),D=narrow?10.6:fight?7.3:shown?7.6:8.4;
    const e=F.calm||!R.d?1:1-Math.exp(-dt*3);R.look.lerp(to,e);R.d=(R.d||D)+(D-(R.d||D))*e;const y=.2+R.yaw+(F.calm?0:Math.sin(F.clock*.25)*.05);
    R.cam.position.set(R.look.x+Math.sin(y)*R.d,R.look.y+R.d*.2,Math.cos(y)*R.d);R.cam.lookAt(R.look);
    R.gl.render(S,R.cam);
  }
  return {on,get state(){return state;},get info(){return R&&R.gl.info;},get hooked(){return R&&R.catch&&R.catch.visible?R.catch.userData.id:null;},draw(cv){
    if(state==='off'||state==='failed')return false;if(state==='loading')return true;
    try{if(!R)setup();frame(cv);return true;}catch(e){console.warn('3D fishing is off:',e);state='failed';if(R&&R.cv)R.cv.remove();return false;}}};
})();
