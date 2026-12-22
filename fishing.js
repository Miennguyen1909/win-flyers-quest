/* ---------- FISHING: a reward game. The child sits in a shark-shaped boat and fishes in five places.
   Every cast can bring up a fish or, with luck, money. Fish go into the bag, are sold at the market, and the
   money buys better rods. Each rod opens a new place. A right answer to a word question gives lucky bait.
   Everything is play money, kept in save.fish. Pictures are drawn on a canvas (no image files). ---------- */
const FISH_BADGE={id:'fish15',icon:'🎣',name:'Fishing Star',how:'Catch 15 different kinds of fish'};
ALL_BADGES.push(FISH_BADGE);
const F_BAG=20,F_LUCKY=3,F_WATER=200,F_H=460;
const F_RODS=[
  {id:'wood',name:'Wooden rod',vi:'cần câu gỗ',price:0,power:1,c:'#8a5a2b',c2:'#5e3a17'},
  {id:'bamboo',name:'Bamboo rod',vi:'cần câu tre',price:150,power:1.15,c:'#a9b84a',c2:'#6d7a23'},
  {id:'silver',name:'Silver rod',vi:'cần câu bạc',price:500,power:1.35,c:'#c3cedb',c2:'#74849a'},
  {id:'gold',name:'Gold rod',vi:'cần câu vàng',price:1500,power:1.6,c:'#ffc531',c2:'#b57b00'},
  {id:'shark',name:'Shark rod',vi:'cần câu cá mập',price:4000,power:1.9,c:'#3f7fd6',c2:'#ff6457'}];
/* k: kind of drawing, h: how tall the body is, c/c2/c3: body, pattern, fins, pat: pattern, x: extras, v: price, kg: smallest and biggest */
const F_PLACES=[
  {id:'river',name:'Quiet River',vi:'dòng sông yên tĩnh',icon:'🏞️',sky:['#8fd8f5','#e9f9e4'],sea:['#4fb7a6','#1c6b63'],fish:[
    {id:'carp',name:'carp',vi:'cá chép',h:19,c:'#c98f4a',c3:'#a86f30',pat:'scales',c2:'#a86f30',v:8,kg:[1,5]},
    {id:'tilapia',name:'tilapia',vi:'cá rô phi',h:22,c:'#9fb0b8',c3:'#7d8f98',pat:'stripes',c2:'#7d8f98',v:10,kg:[.5,2]},
    {id:'goldfish',name:'goldfish',vi:'cá vàng',h:23,c:'#ff9a2e',c3:'#ffc56b',pat:'',v:14,kg:[.1,.5]},
    {id:'catfish',name:'catfish',vi:'cá trê',h:15,c:'#6d6a72',c3:'#54515a',pat:'',x:['whiskers'],v:20,kg:[1,8]},
    {id:'snakehead',name:'snakehead',vi:'cá lóc',h:12,c:'#6b7340',c3:'#4c532a',pat:'spots',c2:'#3c4220',v:35,kg:[1,6]},
    {id:'koi',name:'golden koi',vi:'cá koi vàng',h:18,c:'#ffd84a',c3:'#fff1b0',pat:'blobs',c2:'#ff6a3d',v:120,kg:[2,9]}]},
  {id:'lake',name:'Forest Lake',vi:'hồ trong rừng',icon:'🌲',sky:['#a5d3f0','#f7efd2'],sea:['#3b8fb0','#173f63'],fish:[
    {id:'perch',name:'perch',vi:'cá pecca',h:20,c:'#a9b457',c3:'#ff8a4a',pat:'stripes',c2:'#5b6528',v:18,kg:[.3,2]},
    {id:'bass',name:'bass',vi:'cá vược',h:20,c:'#7fa06a',c3:'#5a7a48',pat:'line',c2:'#38502b',v:22,kg:[1,5]},
    {id:'trout',name:'rainbow trout',vi:'cá hồi vân',h:16,c:'#b9c7b4',c3:'#8fa389',pat:'line',c2:'#f0788c',v:30,kg:[1,6]},
    {id:'eel',name:'eel',vi:'cá chình',k:'eel',c:'#5d6b52',c2:'#c9cfa0',v:45,kg:[1,5]},
    {id:'pike',name:'pike',vi:'cá chó',h:12,c:'#7d9455',c3:'#c07b43',pat:'spots',c2:'#dfe6b0',x:['teeth'],v:75,kg:[3,15]},
    {id:'sturgeon',name:'giant sturgeon',vi:'cá tầm khổng lồ',h:13,c:'#5b6f86',c3:'#43556a',pat:'plates',c2:'#d5dee8',x:['whiskers'],v:260,kg:[30,120]}]},
  {id:'coral',name:'Coral Bay',vi:'vịnh san hô',icon:'🏝️',sky:['#6fd0f7','#fdf3c9'],sea:['#2cc6cf','#0b6f96'],fish:[
    {id:'clown',name:'clownfish',vi:'cá hề',h:21,c:'#ff7a2b',c3:'#ff9d57',pat:'bands',c2:'#ffffff',v:40,kg:[.1,.4]},
    {id:'tang',name:'blue tang',vi:'cá đuôi gai xanh',h:25,c:'#2f6fe0',c3:'#ffd23f',pat:'line',c2:'#14255c',v:50,kg:[.2,.7]},
    {id:'butterfly',name:'butterflyfish',vi:'cá bướm',h:28,c:'#ffe25c',c3:'#ffc531',pat:'bands',c2:'#2a2a3a',v:70,kg:[.1,.5]},
    {id:'puffer',name:'pufferfish',vi:'cá nóc',h:31,c:'#f3d27a',c3:'#d9a94a',pat:'spots',c2:'#8a6420',x:['spikes'],v:100,kg:[.5,4]},
    {id:'lion',name:'lionfish',vi:'cá mao tiên',h:19,c:'#e2574c',c3:'#fff0e2',pat:'stripes',c2:'#fff0e2',x:['fan'],v:170,kg:[.4,1.5]},
    {id:'octopus',name:'giant octopus',vi:'bạch tuộc khổng lồ',k:'octopus',c:'#c65bc0',c2:'#f5b9ee',v:600,kg:[10,50]}]},
  {id:'ocean',name:'Deep Ocean',vi:'đại dương sâu',icon:'🌅',sky:['#6a5bb5','#ffb27a'],sea:['#2a5fae','#0a1b4d'],fish:[
    {id:'mackerel',name:'mackerel',vi:'cá thu',h:13,c:'#4f8fb5',c3:'#356c8d',pat:'stripes',c2:'#1f4660',v:90,kg:[.5,3]},
    {id:'tuna',name:'tuna',vi:'cá ngừ',h:18,c:'#3a5c94',c3:'#ffd23f',pat:'',v:110,kg:[20,150]},
    {id:'jelly',name:'jellyfish',vi:'con sứa',k:'jelly',c:'#ff9bd2',c2:'#ffd9ef',v:150,kg:[1,10]},
    {id:'ray',name:'stingray',vi:'cá đuối',k:'ray',c:'#7a86a8',c2:'#c4cce2',v:230,kg:[5,60]},
    {id:'angler',name:'anglerfish',vi:'cá cần câu (có đèn trên đầu)',h:27,c:'#5a4660',c3:'#3f3045',pat:'',x:['lamp','teeth'],v:380,kg:[2,20]},
    {id:'sword',name:'giant swordfish',vi:'cá kiếm khổng lồ',h:14,c:'#4d6fc4',c3:'#2d478f',pat:'',x:['sword','sail'],v:1300,kg:[60,300]}]},
  {id:'ice',name:'Ice Sea',vi:'biển băng',icon:'🧊',sky:['#9fc3ee','#f4fbff'],sea:['#6db9dc','#1c4f86'],fish:[
    {id:'herring',name:'herring',vi:'cá trích',h:12,c:'#a9bfd4',c3:'#7f9ab3',pat:'line',c2:'#5a7896',v:200,kg:[.2,.8]},
    {id:'cod',name:'cod',vi:'cá tuyết',h:17,c:'#b8a47c',c3:'#8f7d58',pat:'spots',c2:'#7b6a46',v:250,kg:[3,25]},
    {id:'salmon',name:'salmon',vi:'cá hồi',h:16,c:'#f0866a',c3:'#c85f49',pat:'spots',c2:'#a94735',v:330,kg:[3,20]},
    {id:'halibut',name:'halibut',vi:'cá bơn',h:27,c:'#8c8262',c3:'#6d6448',pat:'spots',c2:'#c9c09c',v:480,kg:[10,150]},
    {id:'wolf',name:'wolffish',vi:'cá sói',h:15,c:'#6a7f9c',c3:'#4c5f7a',pat:'stripes',c2:'#34455d',x:['teeth'],v:800,kg:[5,20]},
    {id:'dragon',name:'ice dragon fish',vi:'cá rồng băng (loài tưởng tượng)',h:17,c:'#8fe3ff',c3:'#e4fbff',pat:'scales',c2:'#4fb7e6',x:['sail','horn','whiskers'],v:2800,kg:[40,200]}]}];
const F_ALL=[];F_PLACES.forEach((P,pi)=>P.fish.forEach((f,i)=>{f.place=pi;f.rare=i;F_ALL.push(f);}));
const F_CHANCE=[30,26,20,13,8,3],F_RARE=['Common','Common','Common','Special','Rare','Legend'];
const F_MONEY=[{id:'coins',k:'coins',name:'some coins',vi:'vài đồng xu',c:'#ffc531',v:[10,30],p:60},
  {id:'purse',k:'purse',name:'a bag of money',vi:'một túi tiền',c:'#a8683a',v:[40,80],p:30},
  {id:'chest',k:'chest',name:'a treasure chest',vi:'một rương kho báu',c:'#9a5a26',v:[150,300],p:10}];

/* --- saved data --- */
function fsave(){const d={coins:0,rods:['wood'],rod:'wood',place:'river',bag:[],book:{},big:{},lucky:0,mute:false};
  
  const s=save.fish=save.fish||{};for(const k in d)if(s[k]===undefined)s[k]=d[k];return s;} // always the same object: open screens keep a link to it
function fRod(){return F_RODS.find(r=>r.id===fsave().rod)||F_RODS[0];}
function fOpenTo(){const s=fsave();return Math.max(...F_RODS.map((r,i)=>s.rods.includes(r.id)?i:0));}
function fPlace(){return F_PLACES.find(p=>p.id===fsave().place)||F_PLACES[0];}
function fFind(id){return F_ALL.find(f=>f.id===id);}
function fWeighted(list,w){let r=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<list.length;i++){r-=w[i];if(r<0)return list[i];}return list[list.length-1];}
/* What is on the hook. Lucky bait: more money and more rare fish. */
function fRoll(lucky){
  const P=fPlace(),pi=F_PLACES.indexOf(P);
  if(Math.random()<(lucky?.28:.15)){const m=fWeighted(F_MONEY,F_MONEY.map(x=>x.p));
    return {money:m,v:Math.round((m.v[0]+Math.random()*(m.v[1]-m.v[0]))*Math.pow(2,pi))};}
  const f=fWeighted(P.fish,F_CHANCE.map((c,i)=>lucky&&i>2?c*2:c)),r=Math.random();
  return {fish:f,kg:Math.round((f.kg[0]+r*(f.kg[1]-f.kg[0]))*10)/10,v:Math.round(f.v*(.8+.4*r))};
}
/* Puts the catch in the bag (or the money in the purse) and says what is new. */
function fKeep(c){
  const s=fsave(),out={};
  if(c.money)s.coins+=c.v;
  else{const id=c.fish.id;out.isNew=!s.book[id];s.book[id]=(s.book[id]||0)+1;
    out.record=!out.isNew&&c.kg>(s.big[id]||0);if(c.kg>(s.big[id]||0))s.big[id]=c.kg;
    s.bag.push({id,kg:c.kg,v:c.v});
    if(Object.keys(s.book).length>=15)out.badge=award('fish15');}
  persist();return out;
}
function fSell(i){const s=fsave();const x=i==null?s.bag.splice(0):s.bag.splice(i,1);const n=x.reduce((a,b)=>a+b.v,0);s.coins+=n;persist();return n;}
function fBuy(id){const s=fsave(),r=F_RODS.find(x=>x.id===id);if(!r||s.rods.includes(id)||s.coins<r.price)return false;
  s.coins-=r.price;s.rods.push(id);s.rod=id;persist();return true;}

/* --- drawing the animals: centred on 0,0, looking right, about 100 units long. sil = one flat colour (a shadow) --- */
function drawCatch(c,f,len,sil,t){
  const k=f.k||'fish',k0=k!=='fish';
  const cute=window.FISH_3D_VIEW&&FISH_3D_VIEW.on&&FISH_3D_VIEW.state!=='failed'; // the 3D game has a painted look: brown lines, soft fins, big eyes
  t=t||0;const col=x=>sil||x,ink=col(cute?'#7d4438':'#22304f');
  c.save();c.scale(len/100,len/100);c.lineWidth=cute?1.3:2;c.lineJoin=c.lineCap='round';c.strokeStyle=ink;
  const fill=(x,line)=>{c.fillStyle=col(x);c.fill();if(line!==false)c.stroke();};
  /* a fin that grows from x,y: in the painted look it fades to cream and has fine rays */
  const fin=(cl,x,y)=>{fill(cl);if(!cute||sil)return;c.save();c.clip();const g=c.createRadialGradient(x,y,4,x,y,34);g.addColorStop(0,'rgba(255,236,216,0)');g.addColorStop(1,'rgba(255,240,224,.8)');c.fillStyle=g;c.fillRect(-60,-70,140,140);
    c.strokeStyle='rgba(140,60,45,.4)';c.lineWidth=.7;for(let a=0;a<6.28;a+=.17){c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*60,y+Math.sin(a)*60);c.stroke();}c.restore();};
  const oval=(x,y,a,b,cl,line)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,7);fill(cl,line);};
  const eye=(x,y,r)=>{if(sil)return;if(cute&&!k0){r=Math.min(r*1.75,(f.h||30)*.5);x-=4;c.fillStyle='rgba(255,120,150,.6)';c.beginPath();c.ellipse(x+1,y+r*1.35,r*.7,r*.4,0,0,7);c.fill();
      oval(x,y,r,r*1.12,'#2a1a20',false);oval(x,y+r*.55,r*.6,r*.4,'#b8694e',false);oval(x+r*.3,y-r*.4,r*.36,r*.36,'#fff',false);oval(x-r*.35,y+r*.2,r*.17,r*.17,'#fff',false);return;}oval(x,y,r,r,'#fff');oval(x+r*.25,y,r*.5,r*.5,'#111a33',false);};
  const smile=(x,y,r)=>{if(sil)return;c.beginPath();c.arc(x,y,r,.3,2.8);c.stroke();};
  if(k==='eel'){
    const path=()=>{c.beginPath();for(let x=-48;x<=38;x+=4){const y=Math.sin(x/11+t*4)*9*(1-(x+48)/140);x===-48?c.moveTo(x,y):c.lineTo(x,y);}};
    path();c.lineWidth=17;c.stroke();path();c.lineWidth=13;c.strokeStyle=col(f.c);c.stroke();
    path();c.lineWidth=3;c.strokeStyle=col(f.c2);c.stroke();c.lineWidth=2;c.strokeStyle=ink;
    const y=Math.sin(38/11+t*4)*9*(1-86/140);oval(40,y,11,8.5,f.c);eye(43,y-2,3.2);
  }else if(k==='ray'){
    const w=Math.sin(t*4)*4;c.lineWidth=4;c.beginPath();c.moveTo(-20,0);c.quadraticCurveTo(-38,8,-50,-2);c.stroke();c.lineWidth=2;
    c.beginPath();c.moveTo(42,0);c.quadraticCurveTo(20,-14,2,-34+w);c.quadraticCurveTo(-8,-10,-26,0);c.quadraticCurveTo(-8,10,2,34-w);c.quadraticCurveTo(20,14,42,0);fill(f.c);
    [[4,-12,3],[-4,6,2.5],[8,12,3],[-8,-4,2]].forEach(o=>oval(o[0],o[1],o[2],o[2],f.c2,false));eye(27,-6,3.5);eye(27,6,3.5);
  }else if(k==='jelly'){
    [-20,-10,0,10,20].forEach((x,i)=>{c.lineWidth=4;c.strokeStyle=col(f.c);c.beginPath();c.moveTo(x,0);c.bezierCurveTo(x+Math.sin(t*3+i)*8,16,x-Math.sin(t*3+i)*8,30,x,44);c.stroke();});
    c.lineWidth=2;c.strokeStyle=ink;c.beginPath();c.moveTo(-32,2);c.bezierCurveTo(-32,-50,32,-50,32,2);c.quadraticCurveTo(24,10,16,2);c.quadraticCurveTo(8,10,0,2);c.quadraticCurveTo(-8,10,-16,2);c.quadraticCurveTo(-24,10,-32,2);fill(f.c);
    oval(-12,-24,8,5,f.c2,false);eye(-9,-10,4.5);eye(9,-10,4.5);smile(0,-6,4);
  }else if(k==='octopus'){
    for(let i=0;i<6;i++){const x=-25+i*10,w=Math.sin(t*3+i)*5,e=(i-2.5)*16;const p=()=>{c.beginPath();c.moveTo(x*.7,6);c.quadraticCurveTo(x*1.2,30,e+w,34-Math.abs(i-2.5)*4);};
      p();c.lineWidth=12;c.strokeStyle=ink;c.stroke();p();c.lineWidth=8.5;c.strokeStyle=col(f.c);c.stroke();}
    c.lineWidth=2;c.strokeStyle=ink;c.beginPath();c.moveTo(-22,12);c.bezierCurveTo(-42,-52,42,-52,22,12);c.quadraticCurveTo(0,20,-22,12);fill(f.c);
    oval(-14,-24,5,4,f.c2,false);oval(13,-27,4,3,f.c2,false);eye(-9,-8,6);eye(9,-8,6);smile(0,0,5);
  }else if(k==='coins'){[[-16,14],[16,14],[0,8],[-8,-4],[10,-6]].forEach(o=>{oval(o[0],o[1],17,11,f.c);oval(o[0],o[1],10,6,'#ffe48a',false);});
  }else if(k==='purse'){
    c.beginPath();c.moveTo(-9,-22);c.bezierCurveTo(-52,8,-36,36,0,36);c.bezierCurveTo(36,36,52,8,9,-22);c.closePath();fill(f.c);
    c.beginPath();c.moveTo(-9,-22);c.lineTo(-17,-38);c.lineTo(0,-33);c.lineTo(17,-38);c.lineTo(9,-22);c.closePath();fill(f.c);
    c.beginPath();c.rect(-12,-25,24,6);fill('#ffc531');oval(0,10,13,13,'#ffc531');oval(0,10,7,7,'#ffe48a',false);
  }else if(k==='chest'){
    oval(-12,-8,12,8,'#ffc531');oval(10,-9,13,8,'#ffc531');oval(0,-13,10,7,'#ffe48a');
    c.beginPath();c.moveTo(-38,-18);c.bezierCurveTo(-38,-48,38,-48,38,-18);c.lineTo(32,-20);c.lineTo(-32,-20);c.closePath();fill(f.c);
    c.beginPath();c.rect(-36,-4,72,34);fill(f.c);[-27,20].forEach(x=>{c.beginPath();c.rect(x,-4,7,34);fill('#ffc531');});c.beginPath();c.rect(-7,0,14,14);fill('#ffc531');oval(0,6,2.5,2.5,'#22304f',false);
  }else{
    const h=f.h,x=f.x||[],w=Math.sin(t*8)*3;
    if(x.includes('spikes'))for(let a=0;a<18;a++){const r=a*Math.PI/9;c.beginPath();c.moveTo(8+Math.cos(r)*36,Math.sin(r)*h*.85);c.lineTo(8+Math.cos(r)*46,Math.sin(r)*(h+9));c.stroke();}
    if(x.includes('fan'))for(let i=0;i<7;i++){c.beginPath();c.moveTo(14-i*4,-h*.6);c.lineTo(20-i*11,-h-20+i*1.5);c.lineTo(8-i*6,-h*.7);fill(i%2?f.c:f.c3);c.beginPath();c.moveTo(10-i*3,h*.5);c.lineTo(8-i*9,h+17-i*1.5);c.lineTo(4-i*5,h*.6);fill(i%2?f.c:f.c3);}
    c.beginPath();c.moveTo(-28,0);c.lineTo(-50,-h*.8-3+w);c.quadraticCurveTo(-40,0,-50,h*.8+3+w);c.closePath();fin(f.c3,-26,0);
    c.beginPath();c.moveTo(24,-h*.7);if(x.includes('sail'))c.quadraticCurveTo(12,-h-30,-24,-h*.4);else c.quadraticCurveTo(-2,-h-13,-18,-h*.5);c.closePath();fin(f.c3,2,-h*.3);
    c.beginPath();c.moveTo(2,h*.7);c.quadraticCurveTo(-8,h+11,-18,h+4);c.lineTo(-10,h*.5);c.closePath();fin(f.c3,-2,h*.4);
    if(x.includes('sword')){c.beginPath();c.moveTo(42,-4);c.lineTo(76,-1);c.lineTo(42,4);c.closePath();fill('#cfd9ee');}
    if(x.includes('horn')){c.beginPath();c.moveTo(24,-h*.7);c.lineTo(20,-h-16);c.lineTo(34,-h*.5);c.closePath();fill('#ffe48a');}
    const body=()=>{c.beginPath();c.moveTo(50,1);c.bezierCurveTo(38,-h*1.32,-4,-h*1.32,-33,-4);c.lineTo(-33,4);c.bezierCurveTo(-4,h*1.32,38,h*1.32,50,1);c.closePath();};
    body();fill(f.c);
    if(!sil){c.save();body();c.clip();
      if(cute){const g=c.createLinearGradient(0,-h,0,h);g.addColorStop(0,'rgba(120,40,30,.28)');g.addColorStop(.35,'rgba(255,255,255,0)');g.addColorStop(.62,'rgba(255,243,228,.25)');g.addColorStop(1,'rgba(255,246,234,.95)');c.fillStyle=g;c.fillRect(-60,-60,130,120);}
      c.fillStyle='rgba(255,255,255,.4)';c.beginPath();c.ellipse(12,h*1.05,46,h*.75,0,0,7);c.fill();
      c.fillStyle=c.strokeStyle=f.c2||'#000';
      if(f.pat==='stripes')[-22,-13,-4,5,14,23].forEach(a=>{c.fillRect(a,-40,3.5,40+h*.35);});
      if(f.pat==='bands')[-24,-4,20].forEach(a=>c.fillRect(a,-40,8,80));
      if(f.pat==='line'){c.beginPath();c.moveTo(-34,-2);c.quadraticCurveTo(8,-h*.5,34,-2);c.lineTo(34,2);c.quadraticCurveTo(8,h*.05,-34,2);c.fill();}
      if(f.pat==='spots')[[-20,-3],[-10,-8],[-4,1],[5,-10],[10,-1],[18,-9],[-13,4],[2,8]].forEach(a=>{c.beginPath();c.arc(a[0],a[1]*h/15,2.4,0,7);c.fill();});
      if(f.pat==='blobs')[[-20,-4,8],[2,-12,11],[22,-9,8]].forEach(a=>{c.beginPath();c.ellipse(a[0],a[1],a[2],a[2]*.75,0,0,7);c.fill();});
      if(f.pat==='plates')for(let a=-26;a<26;a+=8){c.beginPath();c.moveTo(a,-3);c.lineTo(a+4,-7);c.lineTo(a+8,-3);c.lineTo(a+4,1);c.fill();}
      if(f.pat==='scales'){c.lineWidth=1.3;for(let a=-28;a<24;a+=8)for(let b=-24,j=0;b<24;b+=7,j++){c.beginPath();c.arc(a+(j%2)*4,b,4,-1.3,1.3);c.stroke();}}
      if(cute){c.strokeStyle='rgba(125,60,48,.65)';c.lineWidth=1.2;c.beginPath();c.arc(12,0,h*.8,-1,1);c.stroke();c.fillStyle='rgba(255,255,255,.4)';c.beginPath();c.ellipse(4,-h*.62,16,h*.09,-.06,0,7);c.fill();}
      c.restore();c.strokeStyle=ink;c.lineWidth=cute?1.3:2;body();c.stroke();}
    c.beginPath();c.moveTo(16,3);c.quadraticCurveTo(4,2,0,11);c.quadraticCurveTo(12,13,16,3);fin(f.c3,16,3);
    if(x.includes('whiskers')){c.beginPath();c.moveTo(44,4);c.quadraticCurveTo(52,10,48,19);c.moveTo(40,6);c.quadraticCurveTo(44,14,38,21);c.stroke();}
    if(x.includes('lamp')){c.beginPath();c.moveTo(26,-h*.75);c.quadraticCurveTo(38,-h-24,54,-h-4);c.stroke();if(!sil){c.fillStyle='rgba(255,240,120,.4)';c.beginPath();c.arc(54,-h-2,10,0,7);c.fill();}oval(54,-h-2,5,5,'#fff27a');}
    eye(33,-h*.22,h>20?5:4);
    if(x.includes('teeth')&&!sil){c.fillStyle='#fff';c.lineWidth=1.2;for(let i=0;i<4;i++){c.beginPath();c.moveTo(30+i*4.5,5.5-i);c.lineTo(32.2+i*4.5,11-i);c.lineTo(34.5+i*4.5,4.5-i);c.closePath();c.fill();c.stroke();}}
    else smile(40,2,4.5);
  }
  c.restore();
}
function fPic(f,w,h,sil){const cv=document.createElement('canvas');cv.width=w*2;cv.height=h*2;cv.style.width=w+'px';cv.style.height=h+'px';cv.setAttribute('aria-hidden','true');
  const c=cv.getContext('2d');c.scale(2,2);c.translate(w*.47,h/2);drawCatch(c,f,Math.min(w*.72,h*1.15),sil);return cv;}

/* --- sounds: made in code with Web Audio, no files. A browser only allows sound after a tap, so the first tap wakes it up.
   The sounds stay quiet and short, so the child can still hear the English words. --- */
const FSND=(()=>{
  let A=null,out=null,noise=null,amb=null,want=null;const heard=[];
  const quiet=()=>!!fsave().mute;
  function wake(){
    if(quiet()||$('screen-fish').hidden||document.hidden)return;
    try{if(!A){A=new (window.AudioContext||window.webkitAudioContext)();out=A.createGain();out.gain.value=.8;const c=A.createDynamicsCompressor();out.connect(c);c.connect(A.destination);
        noise=A.createBuffer(1,A.sampleRate*2,A.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
      if(A.state!=='running')A.resume().catch(()=>{});if(want&&!amb)water(want);}catch(e){A=null;}
  }
  const live=()=>A&&!quiet()&&A.state==='running';
  /* one note: f -> f2 (Hz), at = seconds from now, d = length */
  function note(f,at,d,vol,type,f2){const t=A.currentTime+at,o=A.createOscillator(),g=A.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.02);}
  /* a breath of noise: water, wind, a rope */
  function hiss(at,d,vol,f,f2,kind){const t=A.currentTime+at,n=A.createBufferSource(),q=A.createBiquadFilter(),g=A.createGain();n.buffer=noise;n.loop=true;q.type=kind||'bandpass';q.Q.value=.8;q.frequency.setValueAtTime(f,t);q.frequency.exponentialRampToValueAtTime(f2,t+d);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+d*.15);g.gain.exponentialRampToValueAtTime(.0001,t+d);n.connect(q);q.connect(g);g.connect(out);n.start(t,Math.random());n.stop(t+d+.02);}
  const tune=(fs,step,vol,type)=>fs.forEach((f,i)=>note(f,i*step,step*2.4,vol,type||'triangle'));
  const S={
    cast(){hiss(0,.4,.3,500,2600);},
    splash(){hiss(0,.45,.4,1800,350);note(420,.03,.14,.14,'sine',900);note(520,.16,.12,.1,'sine',1100);},
    bite(){note(880,0,.11,.24,'square',1000);note(1175,.13,.18,.24,'square',1250);},
    reel(){note(1500+Math.random()*250,0,.03,.07,'square');},
    warn(){note(640,0,.09,.13,'square');},
    snap(){hiss(0,.09,.5,3200,900,'highpass');note(420,.06,.45,.22,'triangle',110);},
    away(){note(520,0,.18,.18,'triangle',400);note(390,.2,.35,.18,'triangle',250);},
    up(){hiss(0,.5,.45,900,2600);tune([523,659,784,1047],.1,.24);},
    legend(){tune([784,988,1175,1568,1175,1568,2093],.11,.2);},
    coins(){[0,.07,.15,.24,.34].forEach((t,i)=>{note(1900+i*160,t,.2,.13,'sine');note(2850+i*240,t,.12,.06,'sine');});},
    buy(){tune([523,784,1047],.09,.22);},
    good(){tune([659,988],.11,.22);},
    no(){note(300,0,.22,.14,'triangle',220);},
    bird(){const f=2300+Math.random()*900;[0,.13,.26].slice(0,2+Math.random()*2|0).forEach(t=>note(f,t,.09,.05,'sine',f*1.35));},
    gull(){[0,.3].forEach(t=>note(1250,t,.24,.045,'triangle',780));},
    ice(){tune([1568,2093,2637].sort(()=>Math.random()-.5).slice(0,2),.18,.045,'sine');}};
  function water(place){const n=A.createBufferSource(),q=A.createBiquadFilter(),g=A.createGain(),l=A.createOscillator(),k=A.createGain(),big=place==='ocean'||place==='coral';n.buffer=noise;n.loop=true;q.type=place==='ice'?'bandpass':'lowpass';q.frequency.value=place==='ice'?620:big?520:760;
    g.gain.value=.06;l.frequency.value=big?.13:.24;k.gain.value=.035;l.connect(k);k.connect(g.gain);n.connect(q);q.connect(g);g.connect(out);n.start();l.start();amb={n,l,g};}
  function still(){if(amb){try{amb.n.stop();amb.l.stop();amb.g.disconnect();}catch(e){}amb=null;}}
  ['pointerup','click','keydown'].forEach(n=>document.addEventListener(n,wake));
  document.addEventListener('visibilitychange',()=>{if(!A)return;if(document.hidden)A.suspend().catch(()=>{});else wake();});
  return {heard,wake,get level(){return A&&A.state;},get tap(){return out;},
    play(name){try{if(!live())return;S[name]();heard.push(name);if(heard.length>200)heard.shift();}catch(e){}},
    place(id){if(id===want&&amb)return;want=id;try{still();if(id&&live())water(id);}catch(e){}},
    mute(on){fsave().mute=on;persist();if(on)try{still();if(A)A.suspend().catch(()=>{});}catch(e){}else wake();}};
})();

/* --- the scene --- */
let F=null; // {ph: phase, t: seconds in the phase, hold, ten: tension 0-100, prog: 0-100, c: the catch, ...}
let fRaf=0;
function fCalm(){try{return matchMedia('(prefers-reduced-motion:reduce)').matches;}catch(e){return false;}}
function fHills(c,W,y,base,amp,step,colr){c.fillStyle=colr;c.beginPath();c.moveTo(0,F_WATER);for(let x=0;x<=W+step;x+=step/6)c.lineTo(x,y-Math.abs(Math.sin(x/step*Math.PI+base))*amp);c.lineTo(W+step,F_WATER);c.fill();}
function fBack(c,W,P,t){
  const g=c.createLinearGradient(0,0,0,F_WATER);g.addColorStop(0,P.sky[0]);g.addColorStop(1,P.sky[1]);c.fillStyle=g;c.fillRect(0,0,W,F_WATER);
  c.fillStyle='rgba(255,236,150,.95)';c.beginPath();c.arc(W-90,P.id==='ocean'?168:62,30,0,7);c.fill();
  c.fillStyle='rgba(255,255,255,.75)';[[.1,46,1],[.5,30,.7],[.8,84,.85]].forEach(o=>{const x=((o[0]*W+t*5*o[2])%(W+140))-70;[[0,0,20],[22,-8,24],[46,0,18]].forEach(b=>{c.beginPath();c.arc(x+b[0]*o[2],o[1]+b[1]*o[2],b[2]*o[2],0,7);c.fill();});});
  if(P.id==='river'){fHills(c,W,190,0,62,260,'#a9d98c');fHills(c,W,196,1,34,170,'#69b765');}
  if(P.id==='lake'){fHills(c,W,190,.6,92,330,'#93b3c9');for(let i=0,x=-10;x<W+20;x+=27,i++){const h=44+(i*37%30);c.fillStyle=i%2?'#2f7d55':'#3d9463';[0,1,2].forEach(j=>{c.beginPath();c.moveTo(x-17+j*3,F_WATER-j*h/3.4);c.lineTo(x,F_WATER-h*.55-j*h/4);c.lineTo(x+17-j*3,F_WATER-j*h/3.4);c.fill();});}}
  if(P.id==='coral'){const x=W-150;c.fillStyle='#f6dc8c';c.beginPath();c.ellipse(x,F_WATER+4,105,26,0,0,7);c.fill();
    [[x-20,-14],[x+28,16]].forEach(o=>{c.strokeStyle='#9a6a38';c.lineWidth=8;c.beginPath();c.moveTo(o[0],186);c.quadraticCurveTo(o[0],140,o[0]+o[1],112);c.stroke();c.strokeStyle='#2f9e5c';c.lineWidth=7;for(let a=0;a<6;a++){const r=Math.PI+a*Math.PI/5;c.beginPath();c.moveTo(o[0]+o[1],112);c.quadraticCurveTo(o[0]+o[1]+Math.cos(r)*24,92+Math.sin(r)*14,o[0]+o[1]+Math.cos(r)*42,118+Math.sin(r)*22);c.stroke();}});}
  if(P.id==='ice')[[.08,70,80],[.62,96,110],[.93,60,90]].forEach(o=>{const x=o[0]*W;c.fillStyle='#fff';c.beginPath();c.moveTo(x-o[2]*.7,F_WATER);c.lineTo(x-o[2]*.35,F_WATER-o[1]*.7);c.lineTo(x,F_WATER-o[1]);c.lineTo(x+o[2]*.4,F_WATER-o[1]*.55);c.lineTo(x+o[2]*.7,F_WATER);c.fill();c.fillStyle='#bfe0f5';c.beginPath();c.moveTo(x,F_WATER-o[1]);c.lineTo(x+o[2]*.4,F_WATER-o[1]*.55);c.lineTo(x+o[2]*.7,F_WATER);c.lineTo(x+8,F_WATER);c.fill();});
}
function fSea(c,W,P,t){
  const g=c.createLinearGradient(0,F_WATER,0,F_H);g.addColorStop(0,P.sea[0]);g.addColorStop(1,P.sea[1]);c.fillStyle=g;c.fillRect(0,F_WATER,W,F_H-F_WATER);
  c.fillStyle='rgba(255,255,255,.07)';for(let i=0;i<5;i++){const x=W*(i+.4)/5+Math.sin(t*.4+i)*12;c.beginPath();c.moveTo(x,F_WATER);c.lineTo(x+34,F_WATER);c.lineTo(x-26,F_H);c.lineTo(x-96,F_H);c.fill();}
  // the bottom: sand and plants, coral or ice stones
  c.fillStyle=P.id==='ice'?'#cfe6f3':P.id==='ocean'?'#1a2a5c':'#d9bf7c';c.beginPath();c.moveTo(0,F_H);for(let x=0;x<=W+20;x+=20)c.lineTo(x,F_H-20-Math.sin(x/60)*7);c.lineTo(W+20,F_H);c.fill();
  c.lineCap='round';const pc={river:['#2f8f5b','#4fb06f'],lake:['#256b4a','#3f8d5f'],coral:['#ff6f91','#ffb03a','#b56be0'],ocean:['#37508f','#5b4a9c'],ice:['#8fc4df','#ffffff']}[P.id];
  for(let i=0,x=24;x<W;x+=46,i++){c.strokeStyle=pc[i%pc.length];c.lineWidth=P.id==='coral'?9:6;const h=26+(i*29%26),s=P.id==='coral'||P.id==='ice'?0:Math.sin(t*1.4+i)*7;
    c.beginPath();c.moveTo(x,F_H-14);c.quadraticCurveTo(x+s,F_H-14-h*.6,x+s*1.6,F_H-14-h);if(P.id==='coral'){c.moveTo(x,F_H-24);c.lineTo(x-12,F_H-h-4);c.moveTo(x,F_H-24);c.lineTo(x+13,F_H-h-8);}c.stroke();}
}
/* The shark boat with the child in it. Origin: middle of the boat on the water line. */
function fBoat(c,rod,name){
  const ink='#22304f';c.lineWidth=3;c.lineJoin=c.lineCap='round';c.strokeStyle=ink;
  // the child sits behind the side of the boat
  c.fillStyle='#ff7a3d';c.beginPath();c.moveTo(-26,-22);c.lineTo(-22,-68);c.quadraticCurveTo(0,-80,20,-68);c.lineTo(24,-22);c.closePath();c.fill();c.stroke();
  c.strokeStyle='#ffe25c';c.lineWidth=5;c.beginPath();c.moveTo(-22,-46);c.lineTo(22,-46);c.stroke();c.strokeStyle=ink;c.lineWidth=2.5;
  c.fillStyle='#f6c79a';c.beginPath();c.arc(1,-92,22,0,7);c.fill();c.stroke();                       // head
  c.fillStyle='#2a2230';c.beginPath();c.arc(1,-94,22.5,Math.PI*.93,Math.PI*2.04);c.quadraticCurveTo(12,-98,2,-101);c.quadraticCurveTo(-10,-96,-21,-88);c.fill(); // hair
  c.fillStyle='#f3d27a';c.beginPath();c.ellipse(1,-106,36,8,0,0,7);c.fill();c.stroke();                // straw hat
  c.beginPath();c.moveTo(-19,-108);c.bezierCurveTo(-18,-134,20,-134,21,-108);c.closePath();c.fill();c.stroke();
  c.strokeStyle='#ff6457';c.lineWidth=5;c.beginPath();c.moveTo(-17,-111);c.quadraticCurveTo(1,-106,19,-111);c.stroke();c.strokeStyle=ink;
  c.fillStyle=ink;[5,16].forEach(x=>{c.beginPath();c.ellipse(x,-90,2.4,3.4,0,0,7);c.fill();});
  c.fillStyle='rgba(255,100,87,.45)';[0,20].forEach(x=>{c.beginPath();c.arc(x,-82,3.6,0,7);c.fill();});
  c.lineWidth=2.4;c.beginPath();c.arc(10,-84,5.5,.2,2.9);c.stroke();
  // shark: tail, back fin, body
  c.lineWidth=3;c.fillStyle='#4f7fae';
  c.beginPath();c.moveTo(-122,-12);c.quadraticCurveTo(-150,-34,-164,-78);c.quadraticCurveTo(-134,-66,-112,-30);c.closePath();c.fill();c.stroke();
  c.beginPath();c.moveTo(-126,-2);c.quadraticCurveTo(-150,4,-166,28);c.quadraticCurveTo(-130,26,-108,10);c.closePath();c.fill();c.stroke();
  c.beginPath();c.moveTo(-92,-30);c.quadraticCurveTo(-88,-66,-60,-84);c.quadraticCurveTo(-62,-52,-42,-32);c.closePath();c.fill();c.stroke();
  const hull=()=>{c.beginPath();c.moveTo(-136,-10);c.quadraticCurveTo(-104,-36,-52,-34);c.quadraticCurveTo(0,-26,46,-36);c.bezierCurveTo(92,-50,132,-44,158,-24);c.bezierCurveTo(150,8,96,40,10,40);c.bezierCurveTo(-60,40,-116,20,-136,-10);c.closePath();};
  hull();c.fillStyle='#5f93c4';c.fill();c.save();hull();c.clip();
  c.fillStyle='#f4f9ff';c.beginPath();c.moveTo(-140,12);c.quadraticCurveTo(0,14,70,6);c.quadraticCurveTo(120,2,160,-12);c.lineTo(160,60);c.lineTo(-140,60);c.fill();c.restore();
  // mouth with teeth
  c.beginPath();c.moveTo(150,-12);c.quadraticCurveTo(116,0,84,-6);c.quadraticCurveTo(102,24,138,6);c.closePath();c.fillStyle='#b8323a';c.fill();
  c.fillStyle='#fff';[[90,-5],[101,-3.5],[112,-4],[123,-6],[134,-8]].forEach(o=>{c.beginPath();c.moveTo(o[0],o[1]);c.lineTo(o[0]+5.5,o[1]+9);c.lineTo(o[0]+11,o[1]-1.5);c.fill();});
  c.lineWidth=2.5;c.beginPath();c.moveTo(150,-12);c.quadraticCurveTo(116,0,84,-6);c.quadraticCurveTo(102,24,138,6);c.closePath();c.stroke();
  c.fillStyle='#fff';c.beginPath();c.arc(108,-25,9,0,7);c.fill();c.stroke();c.fillStyle=ink;c.beginPath();c.arc(111,-25,4.5,0,7);c.fill();
  c.lineWidth=3;c.beginPath();c.moveTo(98,-38);c.lineTo(117,-34);c.stroke();
  c.lineWidth=2.5;[62,54,46].forEach(x=>{c.beginPath();c.moveTo(x,-20);c.quadraticCurveTo(x-7,-8,x,3);c.stroke();});
  c.lineWidth=3;hull();c.stroke();
  c.fillStyle='#fff';c.font='800 19px "Baloo 2","Trebuchet MS",sans-serif';c.textAlign='center';c.fillText(name,-24,-7,92);
}
function fRodDraw(c,rod,hx,hy,tx,ty,bend){ // hand -> tip
  const mx=(hx+tx)/2-6-bend*6,my=(hy+ty)/2-12-bend*26,seg=(a)=>{const u=1-a;return [u*u*hx+2*u*a*mx+a*a*tx,u*u*hy+2*u*a*my+a*a*ty];};
  c.lineCap='round';const N=14;for(let i=0;i<N;i++){const a=seg(i/N),b=seg((i+1)/N);c.strokeStyle='#22304f';c.lineWidth=10-i*.5;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke();}
  for(let i=0;i<N;i++){const a=seg(i/N),b=seg((i+1)/N);c.strokeStyle=rod.c;c.lineWidth=6.6-i*.38;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke();}
  c.strokeStyle=rod.c2;c.lineWidth=1.3;for(let i=0;i<N-1;i++){const a=seg((i+.2)/N),b=seg((i+.8)/N);c.beginPath();c.moveTo(a[0],a[1]+(i%2?1:-1));c.lineTo(b[0],b[1]+(i%2?-.6:1));c.stroke();} // wood grain
  c.lineWidth=7;[.3,.62].forEach(p=>{const a=seg(p),b=seg(p+.025);c.strokeStyle=rod.c2;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke();});
  const r=seg(.12);c.fillStyle='#e8eef7';c.strokeStyle='#22304f';c.lineWidth=2;c.beginPath();c.arc(r[0]+2,r[1]+10,8,0,7);c.fill();c.stroke();c.beginPath();c.arc(r[0]+2,r[1]+10,2.5,0,7);c.stroke();
}
function fDraw(){
  const cv=$('fishCanvas');if(!cv)return;if(window.FISH_3D_VIEW&&FISH_3D_VIEW.draw(cv))return;const box=cv.clientWidth||600,cssH=cv.clientHeight||F_H,k=cssH/F_H,W=box/k,dpr=Math.min(2,window.devicePixelRatio||1);
  const pw=Math.round(box*dpr),ph=Math.round(cssH*dpr);if(cv.width!==pw||cv.height!==ph){cv.width=pw;cv.height=ph;}
  const c=cv.getContext('2d');c.setTransform(k*dpr,0,0,k*dpr,0,0);
  const P=fPlace(),t=F.calm?0:F.clock,rod=fRod();
  fBack(c,W,P,t);fSea(c,W,P,t);
  F.swim.forEach(s=>{const x=((s.x+F.clock*s.sp)%1.3+1.3)%1.3-.15;c.save();c.globalAlpha=.8;c.translate(x*W,s.y+Math.sin(F.clock+s.x*9)*5);if(s.sp<0)c.scale(-1,1);drawCatch(c,s.f,s.len,null,F.clock+s.x*5);c.restore();});
  const bx=Math.max(168,W*.32),bob=F.calm?0:Math.sin(t*1.6)*3,tilt=F.calm?0:Math.sin(t*1.3)*.018;
  const swing=F.ph==='cast'?Math.sin(Math.min(1,F.t/.5)*Math.PI)*34:0,bend=F.ph==='reel'?.4+F.ten/110:F.ph==='bite'?.8:.1;
  c.save();c.translate(bx,F_WATER+bob);c.rotate(tilt);fBoat(c,rod,String(PLAYER).toUpperCase());
  const hand=[36,-52],tip=[136-swing*2.4,-126-swing*.3+bend*22];
  fRodDraw(c,rod,hand[0]-8,hand[1]+8,tip[0],tip[1],bend);
  c.lineCap='round';[['#22304f',15],['#ff7a3d',10.5]].forEach(o=>{c.strokeStyle=o[0];c.lineWidth=o[1];c.beginPath();c.moveTo(4,-60);c.quadraticCurveTo(14,-42,hand[0]-4,hand[1]+2);c.stroke();});
  c.fillStyle='#f6c79a';c.strokeStyle='#22304f';c.lineWidth=2;c.beginPath();c.arc(hand[0]+2,hand[1]-1,7,0,7);c.fill();c.stroke();c.restore();
  // line, hook and what is on it
  const T=[bx+tip[0],F_WATER+bob+tip[1]],far=[Math.min(W-46,T[0]+(W-T[0])*.45),338],near=[T[0]+6,F_WATER+26];let H;
  const mix=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
  if(F.ph==='cast'){const u=Math.max(0,(F.t-.35)/.65);H=mix([T[0],T[1]+40],far,Math.min(1,u));H[1]-=Math.sin(Math.min(1,u)*Math.PI)*60;}
  else if(F.ph==='wait')H=[far[0],far[1]+Math.sin(t*2)*4];
  else if(F.ph==='bite')H=[far[0]+Math.sin(F.t*34)*4,far[1]+10+Math.sin(F.t*26)*6];
  else if(F.ph==='reel'){H=mix(far,near,F.prog/100);const a=F.fight?15:4;H[0]+=Math.sin(F.clock*(F.fight?17:5))*a;H[1]+=Math.cos(F.clock*(F.fight?13:4))*a*.6;}
  else if(F.ph==='up'||F.ph==='show'){const u=F.ph==='show'?1:Math.min(1,F.t/.6);H=mix(near,[T[0]+4,T[1]+66],u);}
  else H=[T[0],T[1]+40+Math.sin(t*2)*2];
  c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=1.8;c.beginPath();c.moveTo(...T);const slack=F.ph==='wait'?22:F.ph==='reel'?(100-F.ten)*.16:4;c.quadraticCurveTo((T[0]+H[0])/2,(T[1]+H[1])/2+slack,H[0],H[1]);c.stroke();
  if(F.c&&['bite','reel','up','show'].includes(F.ph)){const f=F.c.fish||F.c.money,shadow=F.ph==='bite'||F.ph==='reel',len=F.c.fish?64+F.c.fish.rare*6:50;c.save();c.translate(H[0],H[1]);
    if(shadow){if(F.c.fish)c.translate(-len*.45,0);c.globalAlpha=.92;drawCatch(c,f,len,null,F.clock); // the real animal or treasure
      if(F.c.money){c.fillStyle='#fff3b0';for(let i=0;i<6;i++){const a=i*1.05+F.clock,q=3+3*Math.abs(Math.sin(F.clock*3+i));c.beginPath();c.arc(Math.cos(a)*len*.7,Math.sin(a)*len*.5,q*.6,0,7);c.fill();}}}
    else if(F.c.fish&&!F.c.fish.k){c.rotate(-Math.PI/2);c.translate(-len/2,0);drawCatch(c,f,len,null,F.ph==='up'?F.clock*2:0);}
    else{c.translate(0,len*.42);drawCatch(c,f,len,null,F.clock);}c.restore();}
  else{c.strokeStyle='#e8eef7';c.lineWidth=3;c.beginPath();c.moveTo(H[0],H[1]);c.lineTo(H[0],H[1]+9);c.arc(H[0]-5,H[1]+9,5,0,Math.PI);c.stroke();c.fillStyle=F.lucky||(F.ph==='idle'&&fsave().lucky)?'#ffd23f':'#ff8fa0';c.beginPath();c.arc(H[0]-3,H[1]+13,4.5,0,7);c.fill();}
  if(['wait','bite','reel'].includes(F.ph)){const u=(F_WATER-T[1])/Math.max(1,H[1]-T[1]),fx=T[0]+(H[0]-T[0])*u,fy=F_WATER+(F.ph==='wait'?Math.sin(t*2.4)*2:9);c.fillStyle='#fff';c.beginPath();c.arc(fx,fy,8,0,7);c.fill();c.fillStyle='#ff4d42';c.beginPath();c.arc(fx,fy,8,Math.PI,0);c.fill();
    c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;const r=10+(F.clock*(F.ph==='wait'?10:40)%26);c.globalAlpha=1-r/38;c.beginPath();c.ellipse(fx,F_WATER+3,r*1.5,r*.35,0,0,7);c.stroke();c.globalAlpha=1;}
  // waves in front of the boat
  [[0,6,.5,1.1],[9,5,.38,-.8]].forEach((w,i)=>{c.globalAlpha=w[2];const g=c.createLinearGradient(0,F_WATER+14,0,F_WATER+60);g.addColorStop(0,P.sea[0]);g.addColorStop(1,P.sea[0]+'00');c.fillStyle=g;c.beginPath();c.moveTo(0,F_WATER+60);for(let x=0;x<=W+12;x+=12)c.lineTo(x,F_WATER+8+w[0]+Math.sin(x/34+t*w[3]*1.6+i*2)*w[1]);c.lineTo(W+12,F_WATER+60);c.fill();c.globalAlpha=1;});
  if(F.ph==='bite'){c.font='800 58px "Baloo 2",sans-serif';c.textAlign='center';c.lineWidth=8;c.strokeStyle='#fff';c.strokeText('!',bx+10,42);c.fillStyle='#ff4d42';c.fillText('!',bx+10,42);}
}

/* --- the game loop --- */
const F_TEXT={idle:['🎣 Cast!','Press the button to throw your line.'],cast:['🎣 …','Here it goes!'],wait:['⏳ Wait…','Wait for a bite. Watch the red ball!'],bite:['❗ PULL!','A bite! Press and hold now!'],
  reel:['💪 Hold to pull','Hold to pull. Let go when the bar is red!'],up:['🎉','You’ve got it!'],show:['🎣 Cast again','']};
function fMsg(t){const m=$('fishMsg');if(m&&m.textContent!==t)m.textContent=t;}
const F_PHASE_SND={cast:'cast',wait:'splash',bite:'bite',up:'up'};
function fPhase(ph,msg){F.ph=ph;F.t=0;if(F_PHASE_SND[ph])FSND.play(F_PHASE_SND[ph]);const b=$('fishBtn');if(!b)return;b.textContent=F_TEXT[ph][0];b.classList.toggle('on',ph==='bite'||ph==='reel');b.classList.toggle('sun',!(ph==='bite'||ph==='reel'));b.hidden=ph==='show';fMsg(msg||F_TEXT[ph][1]);$('fishBars').hidden=ph!=='reel';}
function fCast(){
  const s=fsave();const card=$('fishCard');card.hidden=true;card.textContent='';
  if(s.bag.length>=F_BAG){fPhase('idle','Your bag is full! Go to the market and sell some fish.');return;}
  F.lucky=s.lucky>0;if(F.lucky){s.lucky--;persist();fChips();}
  F.c=fRoll(F.lucky);F.wait=1.2+Math.random()*2.6;fPhase('cast');
}
function fPress(){
  if(!F)return;F.hold=true;
  if(F.ph==='idle')fCast();
  else if(F.ph==='bite'){F.ten=20;F.prog=0;F.fight=false;F.next=1.2;fPhase('reel');}
}
function fRelease(){if(F)F.hold=false;}
function fStep(dt){
  F.clock+=dt;F.t+=dt;
  if(F.clock>F.bird){F.bird=F.clock+4+Math.random()*7;const p=fPlace().id;if(F.ph!=='show')FSND.play(p==='ice'?'ice':p==='coral'||p==='ocean'?'gull':'bird');}
  if(F.ph==='reel'&&F.clock>F.tick){if(F.ten>72){FSND.play('warn');F.tick=F.clock+.2;}else if(F.hold){FSND.play('reel');F.tick=F.clock+.085;}}
  if(F.ph==='cast'&&F.t>1)fPhase('wait');
  else if(F.ph==='wait'&&F.t>F.wait)fPhase('bite');
  else if(F.ph==='bite'&&F.t>2){F.c=null;FSND.play('away');fPhase('idle','Oh no, it swam away! Be quicker next time.');}
  else if(F.ph==='reel'){
    const hard=F.c.fish?(1+F.c.fish.place*.14+F.c.fish.rare*.1)/fRod().power:.8;
    if(F.t>F.next){F.fight=!F.fight;F.next=F.t+(F.fight?.7+Math.random()*.5:1.1+Math.random()*1.2);}
    if(F.hold){F.ten+=(F.fight?80:36)*hard*dt;F.prog+=30*dt;}else{F.ten-=70*dt;F.prog-=5*dt;}
    F.ten=Math.max(0,F.ten);F.prog=Math.max(0,F.prog);
    $('fishTen').style.width=Math.min(100,F.ten)+'%';$('fishTen').style.background=F.ten>72?'var(--coral)':F.ten>45?'var(--sun)':'var(--leaf)';$('fishProg').style.width=Math.min(100,F.prog)+'%';
    fMsg(F.ten>72?'Let go! The line is going to break!':F.fight?'It’s a strong one! Be careful!':F_TEXT.reel[1]);
    if(F.ten>=100){F.c=null;FSND.play('snap');fPhase('idle','Snap! The line broke. Try again!');}
    else if(F.prog>=100)fPhase('up');
  }else if(F.ph==='up'&&F.t>.8)fShowCatch();
}
function fLoop(now){
  if(!F||$('screen-fish').hidden||!$('fishCanvas')){fRaf=0;F=null;FSND.place(null);return;}
  const dt=Math.min(.05,Math.max(0,(now-(F.last||now))/1000));F.last=now;fStep(dt);fDraw();fRaf=requestAnimationFrame(fLoop);
}
function fShowCatch(){
  const c=F.c,r=fKeep(c);fPhase('show');fChips();
  const card=$('fishCard');card.textContent='';card.hidden=false;const f=c.fish||c.money;
  card.appendChild(fPic(f,190,130));
  if(c.money){card.appendChild(el('h2',null,'Lucky! You found '+f.name+'!'));card.appendChild(el('span','vi',f.vi));card.appendChild(el('b','fcoin','💰 +'+c.v));}
  else{const tag=el('span','ftag r'+f.rare,F_RARE[f.rare]+(r.isNew?' · New!':r.record?' · Your biggest!':''));card.appendChild(tag);
    card.appendChild(el('h2',null,f.name));card.appendChild(el('span','vi',f.vi));card.appendChild(el('b',null,c.kg+' kg · 💰 '+c.v+' at the market'));}
  if(r.badge){card.appendChild(el('b',null,'🏅 New badge: '+r.badge.name));renderHud();}
  const row=el('div','row');row.style.justifyContent='center';addSay(row,f.name);
  const b=el('button','btn sun small','🎣 Cast again');b.id='btnFishAgain';b.onclick=()=>{F.c=null;$('fishBtn').hidden=false;fCast();$('fishBtn').focus({preventScroll:true});};row.appendChild(b);card.appendChild(row);
  b.focus({preventScroll:true});say(f.name);if(c.money)FSND.play('coins');else if(f.rare>=4)FSND.play('legend');if(c.money||r.isNew&&f.rare>=4)confetti();
}

/* --- screens --- */
function fChips(){const s=fsave();if($('fishCoins'))$('fishCoins').textContent='💰 '+s.coins;if($('btnFishMarket'))$('btnFishMarket').textContent='🏪 Market ('+s.bag.length+'/'+F_BAG+')';
  if($('btnFishLucky'))$('btnFishLucky').textContent=s.lucky?'🍀 Lucky bait: '+s.lucky:'🍀 Get lucky bait';}
function fHead(p,title,back){const h=el('div','playhead');h.appendChild(el('h2',null,title));const st=el('div','stats');const c=el('span','chip');c.id='fishCoins';st.appendChild(c);
  const m=el('button','chip');m.id='btnFishSound';m.type='button';const mt=()=>{const q=fsave().mute;m.textContent=q?'🔇 Sound off':'🔊 Sound on';m.setAttribute('aria-pressed',String(!q));};mt();m.onclick=()=>{FSND.mute(!fsave().mute);mt();};st.appendChild(m);
  const b=el('button','btn ghost small',back?'⛵ Back to the boat':'🗺️ Map');b.id=back?'btnFishBack':'btnFishMap';b.onclick=back?openFishing:()=>{F=null;show('map');renderMap();};st.appendChild(b);h.appendChild(st);p.appendChild(h);}
function fBody(){const p=$('fishBody');p.textContent='';F=null;return p;}
function openFishing(){
  const s=fsave(),p=fBody(),P=fPlace(),open=fOpenTo();
  fHead(p,'🎣 '+PLAYER+'’s fishing trip');
  const places=el('div','fplaces');F_PLACES.forEach((x,i)=>{const lock=i>open;const b=el('button','fplace'+(x===P?' sel':'')+(lock?' lock':''));b.id='fplace-'+x.id;b.type='button';b.setAttribute('aria-pressed',String(x===P));
    b.appendChild(el('span',null,lock?'🔒':x.icon));b.appendChild(el('b',null,x.name));
    b.onclick=()=>{if(lock){fMsg('To fish here, buy the '+F_RODS[i].name.toLowerCase()+' (💰 '+F_RODS[i].price+').');return;}if(['cast','wait','bite','reel','up'].includes(F.ph))return;s.place=x.id;persist();openFishing();};places.appendChild(b);});p.appendChild(places);
  const st=el('div','fstage');const cv=el('canvas');cv.id='fishCanvas';cv.setAttribute('role','img');cv.setAttribute('aria-label',PLAYER+' is fishing in a shark boat. Place: '+P.name);st.appendChild(cv);
  const m=el('div','fmsg');m.id='fishMsg';m.setAttribute('role','status');st.appendChild(m);
  const card=el('div','fcard pop');card.id='fishCard';card.hidden=true;st.appendChild(card);
  const low=el('div','flow');const bars=el('div','fbars');bars.id='fishBars';[['Line','fishTen'],['Catch','fishProg']].forEach(o=>{const r=el('div','fbar');r.appendChild(el('b',null,o[0]));const t=el('div','pbar'),i=el('span');i.id=o[1];i.style.transition='none';t.appendChild(i);r.appendChild(t);bars.appendChild(r);});st.appendChild(bars);
  const b=el('button','btn sun');b.id='fishBtn';b.type='button';low.appendChild(b);st.appendChild(low);p.appendChild(st);
  b.onpointerdown=e=>{e.preventDefault();b.focus({preventScroll:true});try{b.setPointerCapture(e.pointerId);}catch(x){}fPress();};
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=fRelease;b.oncontextmenu=e=>e.preventDefault();b.onblur=fRelease;
  b.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)fPress();}};b.onkeyup=fRelease;
  const row=el('div','row');row.style.justifyContent='center';[['btnFishMarket','',openMarket,''],['btnFishShop','🛒 Rod shop',openRods,''],['btnFishBook','📖 Fish book',openBook,''],['btnFishLucky','',openLucky,' sun']].forEach(o=>{const x=el('button','btn small'+o[3],o[1]);x.id=o[0];x.onclick=o[2];row.appendChild(x);});p.appendChild(row);
  const tip=el('div','tipcard');tip.appendChild(el('b',null,'👩‍🏫 Cô Dương:'));tip.appendChild(el('span',null,'Bấm Cast để thả câu. Thấy dấu ! thì bấm và giữ nút để kéo. Thanh Line chuyển đỏ thì thả tay ra, không là đứt dây. Nếu may mắn, con sẽ câu được đồng vàng, túi tiền hoặc rương báu 💰. Bán cá ở Market lấy tiền mua cần câu mới, mỗi cần mới mở thêm một vùng biển. Trả lời đúng một câu từ vựng để có mồi may mắn 🍀.'));p.appendChild(tip);
  const c0=Math.random()*20;F={ph:'idle',t:0,clock:c0,bird:c0+1.5,tick:0,hold:false,ten:0,prog:0,c:null,calm:fCalm(),
    swim:P.fish.slice(0,5).map((f,i)=>({f,x:Math.random()*1.3,y:268+i*32,len:34+i*4,sp:(i%2?-1:1)*(.025+Math.random()*.03)}))};
  show('fish');fPhase('idle');fChips();FSND.place(P.id);if(!fRaf)fRaf=requestAnimationFrame(fLoop);
}
function openMarket(sold){
  const s=fsave(),p=fBody();fHead(p,'🏪 Fish market',true);
  if(typeof sold==='number'){FSND.play('coins');const f=feedback(p,'good','💰 +'+sold,'Thank you! Your fish are lovely and fresh.');f.id='fishSold';}
  const c=el('div','card');
  if(!s.bag.length)c.appendChild(el('p','sub','Your bag is empty. Go and catch some fish!'));
  else{const all=el('button','btn sun','Sell all '+s.bag.length+' for 💰 '+s.bag.reduce((a,b)=>a+b.v,0));all.id='btnSellAll';all.onclick=()=>openMarket(fSell());c.appendChild(all);
    s.bag.forEach((x,i)=>{const f=fFind(x.id);if(!f)return;const r=el('div','lvrow');r.appendChild(fPic(f,74,48));const n=el('span','nm',f.name);n.appendChild(el('small',null,f.vi+' · '+x.kg+' kg'));r.appendChild(n);const b=el('button','btn small','Sell 💰 '+x.v);b.onclick=()=>openMarket(fSell(i));r.appendChild(b);c.appendChild(r);});}
  p.appendChild(c);show('fish');fChips();
}
function openRods(){
  const s=fsave(),p=fBody();fHead(p,'🛒 Rod shop',true);const c=el('div','card');
  F_RODS.forEach((r,i)=>{const own=s.rods.includes(r.id),row=el('div','lvrow');const cv=document.createElement('canvas');cv.width=180;cv.height=120;cv.style.width='90px';cv.style.height='60px';const g=cv.getContext('2d');g.scale(2,2);fRodDraw(g,r,8,42,82,10,0);row.appendChild(cv);
    const n=el('span','nm',r.name);n.appendChild(el('small',null,r.vi+(i?' · mở vùng '+F_PLACES[i].name:' · cần câu đầu tiên')+' · khỏe '+'💪'.repeat(i+1)));row.appendChild(n);
    const b=el('button','btn small'+(own?' ghost':' sun'),s.rod===r.id?'✅ Using':own?'Use':'Buy 💰 '+r.price);b.id='rod-'+r.id;b.disabled=s.rod===r.id||(!own&&s.coins<r.price);
    b.onclick=()=>{if(own){s.rod=r.id;persist();openRods();}else if(fBuy(r.id)){s.place=F_PLACES[i].id;persist();openRods();confetti();FSND.play('buy');}};row.appendChild(b);c.appendChild(row);});
  p.appendChild(c);p.appendChild(el('p','hint','A better rod is stronger and opens a new place to fish.'));show('fish');fChips();
}
function openBook(){
  const s=fsave(),p=fBody();fHead(p,'📖 Fish book · '+Object.keys(s.book).length+'/'+F_ALL.length,true);
  F_PLACES.forEach(P=>{const c=el('div','card');c.appendChild(el('h3',null,P.icon+' '+P.name));c.appendChild(el('span','sub',P.vi));const g=el('div','badges fgrid');g.style.marginTop='10px';
    P.fish.forEach(f=>{const n=s.book[f.id],b=el('div','badge fbook'+(n?'':' off'));b.appendChild(fPic(f,110,74,n?null:'#a9b8cc'));b.appendChild(el('span',null,n?f.name:'???'));b.appendChild(el('small',null,n?f.vi:F_RARE[f.rare]));if(n){b.appendChild(el('small',null,'Caught: '+n+' · Biggest: '+s.big[f.id]+' kg'));addSay(b,f.name,'🔊');}g.appendChild(b);});
    c.appendChild(g);p.appendChild(c);});show('fish');fChips();
}
/* One word question = lucky bait for three casts. Words the child has already met come first. */
function openLucky(){
  const s=fsave(),p=fBody();fHead(p,'🍀 Lucky bait',true);
  const met=WORDS.filter(o=>save.words[o.w]),o=pick(met.length>=10?met:WORDS);
  const c=el('div','card qcard');c.appendChild(el('span','kind','Word question'));c.appendChild(el('div','pic',o.em));c.appendChild(el('div','prompt','Which word means “'+o.vi+'”?'));
  const g=el('div','opts');shuffle([o].concat(distract(o,3,disp))).forEach(x=>{const b=el('button','opt',disp(x));if(x===o)b.dataset.ok='1';
    b.onclick=()=>{g.querySelectorAll('button').forEach(z=>{z.disabled=true;if(z.dataset.ok)z.classList.add('right');});const ok=x===o;if(!ok)b.classList.add('wrong');
      FSND.play(ok?'good':'no');if(ok){s.lucky=F_LUCKY;persist();fChips();}
      const f=feedback(c,ok?'good':'try',ok?'Correct! 🍀':'Not this time.',ok?'Con có mồi may mắn cho '+F_LUCKY+' lần câu: dễ gặp tiền và cá hiếm hơn.':'Đáp án là “'+disp(o)+'”: '+o.vi+'.');addSay(f,disp(o));
      const n=el('button','btn',ok?'⛵ Go fishing':'Next question ▶');n.id='btnLuckyNext';n.onclick=ok?openFishing:openLucky;c.appendChild(n);n.focus();};g.appendChild(b);});
  c.appendChild(g);p.appendChild(c);show('fish');fChips();
}
window.addEventListener('blur',fRelease);
$('btnFishing').onclick=openFishing;
