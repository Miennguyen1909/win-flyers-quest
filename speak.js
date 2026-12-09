/* ---------- SPEAKING PRACTICE: follows the A2 Flyers Speaking format in the Cambridge Handbook for Teachers (2024).
   All pictures, questions and answers are our own practice items, not a real test. ---------- */
/* PLAYER (the current child's name) is defined in index.html by the profile switcher. */
const PART_NAMES={1:'Find the differences',2:'Ask and answer',3:'Tell the story',4:'About you'};
const TIPS={
 1:'Phần 1 – Tìm 6 điểm khác. Đầu tiên thầy hỏi tên, họ và tuổi của con. Sau đó thầy nói về tranh của thầy, con nhìn tranh của con và nói chỗ khác, bắt đầu bằng "In my picture...". Điểm khác thường là về số lượng, màu sắc, vị trí (on/under), hình dáng, kích thước hoặc hành động.',
 2:'Phần 2 – Hỏi và trả lời. Thầy hỏi trước, con nhìn thẻ thông tin và trả lời ngắn cũng được ("By train."). Sau đó con hỏi thầy. Câu hỏi có 3 kiểu: Wh- ("Where did he go?"), Yes/No ("Is he good at it?") và hai lựa chọn ("Was it cheap or expensive?").',
 3:'Phần 3 – Tả tranh truyện. Con nhìn hết 5 tranh trước. Thầy nói tên truyện và tả tranh 1, con tả 4 tranh còn lại. Dùng thì hiện tại: "There is...", "He is running...", "She is happy". Thầy không chấm kỹ năng kể chuyện, mỗi tranh nói vài từ hoặc 1–2 câu là đủ. Nếu con bí, thầy sẽ hỏi gợi ý.',
 4:'Phần 4 – Nói về con: trường học, kỳ nghỉ, sinh nhật, gia đình, sở thích. Chỉ cần trả lời một cụm từ hoặc 1–2 câu ngắn. Nghe kỹ thì của câu hỏi: "What do you...?" (hiện tại), "What did you... yesterday?" (quá khứ), "What are you going to...?" (sắp tới).'
};
const SPEAK_TESTS=[
{id:'A',name:'Test A',icon:'🏖️',
 p1:{title:'At the beach',cells:['🌧️','🐦🐦🐦','🚢','🏊‍♀️','⛱️🐈','👦🍉'],diffs:[
  {c:0,t:'In my picture, it is sunny.',m:'In my picture, it is raining.',k:['rain']},
  {c:1,t:'In my picture, there are two birds in the sky.',m:'In my picture, there are three birds in the sky.',k:['three']},
  {c:2,t:'In my picture, there is a small boat on the sea.',m:'In my picture, there is a big ship on the sea.',k:['ship','big']},
  {c:3,t:'In my picture, a girl is reading a book.',m:'In my picture, the girl is swimming.',k:['swim']},
  {c:4,t:'In my picture, a dog is sleeping under the umbrella.',m:'In my picture, a cat is sleeping under the umbrella.',k:['cat']},
  {c:5,t:'In my picture, the boy is eating an ice cream.',m:'In my picture, the boy is eating a watermelon.',k:['watermelon']}]},
 p2:{ask:{who:"Robert's school trip",icon:'🚌',intro:"Now you ask me. Robert went on a school trip too. I know about Robert's trip. You don't know. Ask me questions.",rows:[
   {cue:'Where / go?',q:'Where did Robert go?',a:'He went to a museum.',short:'a museum',k:['where','did','go']},
   {cue:'How / travel?',q:'How did he travel?',a:'He travelled by bus.',short:'by bus',k:['how','did','travel']},
   {cue:'What / see?',q:'What did he see?',a:'He saw some dinosaur bones.',short:'dinosaur bones',k:['what','did','see']},
   {cue:'Weather?',q:'What was the weather like?',a:'It was windy.',short:'windy',k:['what','weather','like']},
   {cue:'Cheap / expensive?',q:'Was the trip cheap or expensive?',a:'It was expensive.',short:'expensive',k:['cheap','expensive','or']}]},
  tell:{who:"Emma's school trip",icon:'🚆',intro:"Part two. Emma went on a school trip. You know about Emma's trip. I don't know. I'm going to ask you some questions.",rows:[
   {cue:'Where',info:'the zoo',q:'Where did Emma go?',m:'She went to the zoo.',k:['zoo']},
   {cue:'How',info:'by train',q:'How did she travel?',m:'She travelled by train.',k:['train']},
   {cue:'Saw',info:'a baby elephant',q:'What did she see?',m:'She saw a baby elephant.',k:['elephant']},
   {cue:'Weather',info:'sunny and hot',q:'What was the weather like?',m:'It was sunny and hot.',k:['sunny','hot']},
   {cue:'Cheap / expensive',info:'cheap',q:'Was the trip cheap or expensive?',m:'It was cheap.',k:['cheap']}]}},
 p3:{title:'The kite in the tree',panels:['🧒👧🪁','🪁🌳💨','👦😢','👨🪜🌳','🪁😀👧'],
  first:'Jack and his sister Katy are in the park with their new kite. It is very windy.',lines:[
  {m:'The wind is very strong. The kite is in a tall tree.',k:['wind','tree','kite']},
  {m:'Jack is sad. He can\'t get his kite.',k:['sad','can','get']},
  {m:'A man is coming with a ladder. He is climbing the tree.',k:['man','ladder','climb']},
  {m:'The man is giving the kite to Jack. The children are very happy.',k:['giving','happy','kite']}]},
 p4:{title:'Your free time',icon:'⚽',qs:[
  {q:'What do you like doing at the weekend?',m:'I like playing football and riding my bike.',k:['like','playing','reading','watching','drawing']},
  {q:'Who do you usually play with?',m:'I usually play with my friends and my cousin.',k:['with','friend','brother','sister','cousin']},
  {q:'What did you do last weekend?',m:'Last weekend, I went to the park with my family.',k:['went','played','watched','visited','did']},
  {q:'Tell me about your favourite game.',m:'My favourite game is chess. I play it with my dad because it is fun.',k:['favourite','because','play']},
  {q:'What are you going to do next weekend?',m:'I am going to visit my grandparents.',k:['going','visit','play','go']}]}},
{id:'B',name:'Test B',icon:'🍳',
 p1:{title:'In the kitchen',cells:['🕘','🍎🍎','👩📞','🧃','👦🍕','🐈🪑'],diffs:[
  {c:0,t:"In my picture, it is three o'clock.",m:"In my picture, it is nine o'clock.",k:['nine']},
  {c:1,t:'In my picture, there are four apples on the table.',m:'In my picture, there are two apples on the table.',k:['two']},
  {c:2,t:'In my picture, Mum is cooking.',m:'In my picture, Mum is talking on the phone.',k:['phone','talking']},
  {c:3,t:'In my picture, there is a glass of milk.',m:'In my picture, there is a box of juice.',k:['juice']},
  {c:4,t:'In my picture, the boy is eating a sandwich.',m:'In my picture, the boy is eating pizza.',k:['pizza']},
  {c:5,t:'In my picture, the cat is under the table.',m:'In my picture, the cat is on the chair.',k:['chair','on']}]},
 p2:{ask:{who:"Michael's hobby",icon:'🎸',intro:"Now you ask me. Michael has a hobby too. I know about Michael's hobby. You don't know. Ask me questions.",rows:[
   {cue:'What / hobby?',q:"What is Michael's hobby?",a:'He plays the guitar.',short:'playing the guitar',k:['what','hobby']},
   {cue:'When / start?',q:'When did he start?',a:'He started two years ago.',short:'two years ago',k:['when','did','start']},
   {cue:'Where / practise?',q:'Where does he practise?',a:'He practises in his bedroom.',short:'in his bedroom',k:['where','does','practi']},
   {cue:'Who / play with?',q:'Who does he play with?',a:'He plays with his cousin.',short:'his cousin',k:['who','does','play']},
   {cue:'Good at it?',q:'Is he good at playing the guitar?',a:'Yes, he is. He is very good.',short:'yes, very good',k:['is','good']}]},
  tell:{who:"Holly's hobby",icon:'🎨',intro:"Part two. Holly has a hobby. You know about Holly's hobby. I don't know. I'm going to ask you some questions.",rows:[
   {cue:'Hobby',info:'painting',q:"What is Holly's hobby?",m:'Her hobby is painting.',k:['paint']},
   {cue:'Started',info:'last year',q:'When did she start?',m:'She started last year.',k:['last','year']},
   {cue:'Where',info:'at the art club',q:'Where does she paint?',m:'She paints at the art club.',k:['art','club']},
   {cue:'With',info:'her best friend',q:'Who does she paint with?',m:'She paints with her best friend.',k:['friend']},
   {cue:'Good at it?',info:'yes',q:'Is she good at painting?',m:'Yes, she is.',k:['yes','is']}]}},
 p3:{title:'Where is Ginger?',panels:['👧🏠🐈❓','👧🔍🌳','📄✏️🌳','👵📞','👧🐈❤️'],
  first:'Lily has a cat called Ginger. Today, Lily can\'t find Ginger in the house.',lines:[
  {m:'Lily is looking for Ginger in the garden, but she isn\'t there.',k:['looking','garden']},
  {m:'Lily is making posters. She is putting them on the trees.',k:['poster','making','putting']},
  {m:'An old woman is phoning Lily. Ginger is in her garden.',k:['phon','woman','lady','garden']},
  {m:'Lily is at the old woman\'s house. She is holding Ginger and she is very happy.',k:['holding','happy','house']}]},
 p4:{title:'Your school',icon:'🏫',qs:[
  {q:'How do you go to school?',m:'My mum takes me to school by motorbike.',k:['by','car','bus','motorbike','walk','bike']},
  {q:'What is your favourite subject? Why?',m:'My favourite subject is English because I like stories.',k:['favourite','because']},
  {q:'What did you do at school yesterday?',m:'Yesterday, I had a maths test and I played football at break time.',k:['had','played','learn','did','went']},
  {q:'Tell me about your best friend.',m:'My best friend is Nam. He is funny and he likes drawing.',k:['best','friend','likes']},
  {q:'What are you going to do after school today?',m:'I am going to do my homework and play chess.',k:['going','homework','play']}]}}
];
const SPEAK_BADGE={id:'mock',icon:'🎙️',name:'Speaking Star',how:'Finish a full speaking practice'};
ALL_BADGES.push(SPEAK_BADGE);

/* --- views --- */
function picView(v,T,hl){
  const box=el('div','picbox');box.appendChild(el('h4',null,'Your picture: '+T.p1.title));
  const g=el('div','cells');T.p1.cells.forEach((c,i)=>{const x=el('div','cell'+(i===hl?' hl':''),c);x.setAttribute('aria-hidden','true');g.appendChild(x);});
  box.appendChild(g);v.appendChild(box);
}
function askCard(v,A,upto){
  const c=el('div','infocard');c.appendChild(el('h4',null,A.icon+' '+A.who+' (Teacher Alex knows)'));
  const spans=[];A.rows.forEach((r,i)=>{const row=el('div','irow'+(i===upto?' now':''));row.appendChild(el('span','cue',r.cue));
    const s=el('span','ans',i<upto?r.short:'?');spans.push(s);row.appendChild(s);c.appendChild(row);});
  v.appendChild(c);return spans;
}
function tellCard(v,B,now){
  const c=el('div','infocard mine');c.appendChild(el('h4',null,B.icon+' '+B.who+' (your card)'));
  B.rows.forEach((r,i)=>{const row=el('div','irow'+(i===now?' now':''));row.appendChild(el('span','cue',r.cue));row.appendChild(el('span','ans',r.info));c.appendChild(row);});
  v.appendChild(c);
}
function storyView(v,T,now){
  const box=el('div','storybox');box.appendChild(el('h4',null,'📖 '+T.p3.title));
  const g=el('div','story');T.p3.panels.forEach((p,i)=>{const x=el('div','panel'+(i===now?' hl':'')+(i<now?' past':''));x.appendChild(el('span','num',String(i+1)));x.appendChild(el('span','em',p));g.appendChild(x);});
  box.appendChild(g);v.appendChild(box);
}
function topicView(v,T){const t=el('div','scene',T.p4.icon);v.appendChild(t);v.appendChild(el('p','sub',T.p4.title)).style.textAlign='center';}

/* --- steps --- */
function buildSteps(T,parts){
  const S=[];
  if(parts.includes(1)){
    S.push({part:1,alex:"Hello. My name is Alex. What's your name?",task:'Answer Teacher Alex.',model:'My name is '+PLAYER+'.',keys:['name'],view:v=>topicView(v,{p4:{icon:'👋',title:'Hello!'}})});
    S.push({part:1,alex:"What's your surname?",task:'Say your surname (family name).',model:'My surname is ... (say your family name).',keys:['surname'],view:v=>topicView(v,{p4:{icon:'🪪',title:'Your surname'}})});
    S.push({part:1,alex:'How old are you?',task:'Say how old you are.',model:"I'm ten. / I'm eleven.",keys:['ten','eleven','old']    ,view:v=>topicView(v,{p4:{icon:'🎂',title:'Your age'}})});
    S.push({part:1,info:true,alex:'Now, here are two pictures. They are different. My picture is a bit different from your picture. I say something about my picture. You tell me how your picture is different. Start with: In my picture.',view:v=>picView(v,T,-1)});
    T.p1.diffs.forEach(d=>S.push({part:1,alex:d.t,task:'Tell Teacher Alex about YOUR picture. Start with "In my picture..."',model:d.m,keys:d.k,hint:d.c,view:(v,h)=>picView(v,T,h?d.c:-1)}));
  }
  if(parts.includes(2)){
    const A=T.p2.ask,B=T.p2.tell;
    S.push({part:2,info:true,alex:B.intro,view:v=>tellCard(v,B,-1)});
    B.rows.forEach((r,i)=>S.push({part:2,alex:r.q,task:'Answer Teacher Alex. Look at your card.',model:r.m,keys:r.k,view:v=>tellCard(v,B,i)}));
    S.push({part:2,info:true,alex:A.intro,view:v=>askCard(v,A,-1)});
    A.rows.forEach((r,i)=>S.push({part:2,task:'Ask Teacher Alex a question: '+r.cue,model:r.q,keys:r.k,reply:r.a,row:i,view:v=>askCard(v,A,i)}));
  }
  if(parts.includes(3)){
    S.push({part:3,info:true,alex:'Part three. These pictures tell a story. Just look at the pictures first. This story is called '+T.p3.title+(/[?.!]$/.test(T.p3.title)?' ':'. ')+'Look at picture one. '+T.p3.first+' Now you tell the story.',view:v=>storyView(v,T,0)});
    T.p3.lines.forEach((l,i)=>S.push({part:3,alex:'Picture '+(i+2)+'.',task:'Look at picture '+(i+2)+'. What can you see? What is happening?',model:l.m,keys:l.k,view:v=>storyView(v,T,i+1)}));
  }
  if(parts.includes(4)){
    S.push({part:4,info:true,alex:'Part four. Now let\'s talk about you.',view:v=>topicView(v,T)});
    T.p4.qs.forEach(q=>S.push({part:4,alex:q.q,task:'Answer about YOU. There is no wrong answer.',model:q.m,keys:q.k,view:v=>topicView(v,T)}));
  }
  return S;
}

/* --- microphone tools: record & hear myself (MediaRecorder), and see the words (dictation) --- */
const REC={ok:(()=>{try{if(document.featurePolicy&&document.featurePolicy.allowsFeature&&!document.featurePolicy.allowsFeature('microphone'))return false;
  return !!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);}catch(e){return false;}})(),blocked:false,stream:null,cur:null};
try{navigator.permissions.query({name:'microphone'}).then(r=>{if(r.state==='denied')REC.blocked=true;}).catch(()=>{});}catch(e){}
function micOff(){try{if(REC.cur)REC.cur.stop();}catch(e){}try{if(REC.stream)REC.stream.getTracks().forEach(t=>t.stop());}catch(e){}REC.stream=null;REC.cur=null;}
function recorderUI(parent){
  if(!REC.ok||REC.blocked)return;
  const row=el('div','speakbar left');const rb=el('button','btn small rec','🔴 Record me');rb.id='btnRec';
  const pb=el('button','btn ghost small','▶️ Hear myself');pb.id='btnHearMe';pb.hidden=true;const st=el('span','sub');
  let mr=null,chunks=[],url=null,audio=null,timer=null;
  rb.onclick=async()=>{
    if(mr&&mr.state==='recording'){mr.stop();return;}
    try{if(canSpeak)speechSynthesis.cancel();}catch(e){}
    try{if(!REC.stream)REC.stream=await navigator.mediaDevices.getUserMedia({audio:true});}
    catch(e){REC.blocked=true;row.textContent='';row.appendChild(el('span','sub',DICT&&!DICT_OFF?'🎤 Recording does not work here. Use "📝 Say it & see my words" or just say it out loud!':'🎤 Recording does not work here. Just say it out loud!'));return;}
    chunks=[];
    try{mr=new MediaRecorder(REC.stream);}catch(e){REC.blocked=true;row.textContent='';row.appendChild(el('span','sub','🎤 This browser cannot record. Just say it out loud!'));return;}
    REC.cur=mr;
    mr.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data);};
    mr.onstop=()=>{clearTimeout(timer);REC.cur=null;const blob=new Blob(chunks,{type:mr.mimeType||'audio/webm'});if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob);audio=new Audio(url);
      pb.hidden=false;rb.textContent='🔴 Record again';rb.classList.remove('on');st.textContent='';pb.focus();};
    mr.start();rb.textContent='⏹ Stop';rb.classList.add('on');st.textContent='Recording... speak now!';
    timer=setTimeout(()=>{if(mr&&mr.state==='recording')mr.stop();},30000);
  };
  pb.onclick=()=>{if(audio){try{if(canSpeak)speechSynthesis.cancel();}catch(e){}audio.currentTime=0;audio.play().catch(()=>{});}};
  row.append(rb,pb,st);parent.appendChild(row);
}
let DICT=null,DICT_OFF=false,dictTarget=null;
(async()=>{try{if(window.claude&&claude.use){const d=await claude.use('dictation');if(!d)return;DICT=d;
  d.onPartial(({text})=>{if(dictTarget)dictTarget.partial(text);});
  d.onFinal(({text})=>{if(dictTarget)dictTarget.final(text);});
  d.onState(({state})=>{if(dictTarget)dictTarget.state(state);});
  if(SP&&SP.refreshTools)SP.refreshTools();}}catch(e){}})();
function dictUI(parent,store){
  if(!DICT||DICT_OFF)return;
  const wrap=el('div','dictwrap');const b=el('button','btn ghost small','📝 Say it & see my words');b.id='btnDict';
  const box=el('div','heard');box.hidden=true;let finals='',partial='',on=false;
  const draw=()=>{box.hidden=false;box.textContent='';box.appendChild(el('span','sub','The computer heard:'));box.appendChild(el('b',null,(finals+' '+partial).trim()||'...'));store.text=(finals+' '+partial).trim();};
  const me={partial(t){partial=t||'';draw();},final(t){finals=(finals+' '+(t||'')).trim();partial='';draw();},
    state(s){on=s==='listening';b.textContent=on?'⏹ Stop':'📝 Say it again';b.classList.toggle('on',on);}};
  b.onclick=()=>{
    if(on){DICT.stop().catch(()=>{});return;}
    dictTarget=me;finals='';partial='';
    try{if(canSpeak)speechSynthesis.cancel();}catch(e){}
    DICT.start().then(()=>draw()).catch(err=>{const c=String(err&&(err.code||err.message)||err);
      if(/not_granted/.test(c)){DICT_OFF=true;wrap.textContent='';wrap.appendChild(el('span','sub','OK! Just say it out loud.'));}});
  };
  wrap.append(b,box);parent.appendChild(wrap);
}
function dictStop(){try{if(DICT)DICT.stop().catch(()=>{});}catch(e){}dictTarget=null;}

/* --- practice state + screens --- */
let SP=null;
function openSpeakLab(){
  micOff();dictStop();SP=null;
  const p=$('speakBody');p.textContent='';
  p.appendChild(el('h2',null,'🎤 Speaking Practice')).style.fontSize='30px';
  p.appendChild(el('p','sub','Practise the 4 parts of the Flyers speaking test with Teacher Alex. These are practice questions, not a real Cambridge test.'));
  const tip=el('div','tipcard');tip.appendChild(el('b',null,'👩‍🏫 Cô Dương:'));
  tip.appendChild(el('span',null,'Con nghe Thầy Alex nói, rồi trả lời thật to. Con có thể ghi âm để nghe lại giọng mình. Máy chưa chấm điểm phát âm: sau mỗi câu, con xem câu mẫu và tự đánh giá. Khi đi thi, nếu không nghe rõ, con cứ nói: "Sorry, can you say that again, please?" hoặc "Sorry, I don\'t understand."'));p.appendChild(tip);
  SPEAK_TESTS.forEach(T=>{
    const c=el('div','card testcard');
    const h=el('h3',null,T.icon+' '+T.name);h.style.fontSize='24px';c.appendChild(h);
    c.appendChild(el('p','sub',T.p1.title+' · '+T.p2.ask.who+' · '+T.p3.title+' · '+T.p4.title));
    const full=el('button','btn sun','▶ Full practice (about 12 minutes)');full.id='btnFull'+T.id;full.onclick=()=>startSpeak(T,[1,2,3,4]);c.appendChild(full);
    const r=el('div','row');[1,2,3,4].forEach(n=>{const b=el('button','btn ghost small','Part '+n+': '+PART_NAMES[n]);b.id='btnPart'+T.id+n;b.onclick=()=>startSpeak(T,[n]);r.appendChild(b);});c.appendChild(r);
    p.appendChild(c);
  });
  const log=(save.speakLog||[]).slice(-5).reverse();
  if(log.length){const lc=el('div','card');lc.appendChild(el('h3',null,'Last practice')).style.fontSize='22px';
    log.forEach(x=>{const r=el('div','lvrow');r.appendChild(el('span','ic','🎤'));const nm=el('div','nm',x.d+' · Test '+x.test+' · '+(x.parts.length===4?'Full practice':'Part '+x.parts.join(', ')));
      nm.appendChild(el('small',null,'😀 Said it well: '+x.good+' · 💪 Need more practice: '+x.more));r.appendChild(nm);lc.appendChild(r);});p.appendChild(lc);}
  const back=el('div','row');back.style.justifyContent='center';const mb=el('button','btn','🗺️ Back to the map');mb.id='btnSpeakMap';mb.onclick=()=>{show('map');renderMap();};back.appendChild(mb);p.appendChild(back);
  show('speak');
}
function startSpeak(T,parts){SP={T,parts,steps:buildSteps(T,parts),i:0,good:0,more:0,review:[]};renderStep();}
function renderStep(){
  dictStop();try{if(REC.cur)REC.cur.stop();}catch(e){}
  const s=SP.steps[SP.i],p=$('speakBody');p.textContent='';
  const head=el('div','playhead');head.appendChild(el('h2',null,'🎤 '+SP.T.name+' · Part '+s.part));
  const q=el('button','btn ghost small','✖ Stop practice');q.id='btnSpeakQuit';q.onclick=()=>{micOff();dictStop();try{if(canSpeak)speechSynthesis.cancel();}catch(e){}openSpeakLab();};head.appendChild(q);p.appendChild(head);
  const bar=el('div','pbar');const fill=el('span');fill.style.width=Math.round(SP.i/SP.steps.length*100)+'%';bar.appendChild(fill);bar.setAttribute('aria-label','Step '+(SP.i+1)+' of '+SP.steps.length);p.appendChild(bar);
  const card=el('div','card qcard pop');p.appendChild(card);
  card.appendChild(el('span','kind speak','Part '+s.part+' · '+PART_NAMES[s.part]));
  if(s.info){const tip=el('div','tipcard');tip.appendChild(el('b',null,'👩‍🏫 Mẹo của Cô Dương'));tip.appendChild(el('span',null,TIPS[s.part]));card.appendChild(tip);}
  const view=el('div','view');card.appendChild(view);let spans=s.view(view,false);
  if(s.alex){const a=el('div','alex');a.appendChild(el('span','who','🧑‍🏫 Teacher Alex'));a.appendChild(el('span','said',s.alex));addSay(a,s.alex,'🔊 Again');card.appendChild(a);}
  const next=()=>{const nx=el('button','btn sun',SP.i===SP.steps.length-1?'Finish 🏁':'Next ➜');nx.id='btnSpeakNext';nx.onclick=()=>{SP.i++;if(SP.i>=SP.steps.length)endSpeak();else renderStep();};card.appendChild(nx);nx.focus();};
  if(s.info){next();}
  else{
    card.appendChild(el('p','prompt',s.task));
    const tools=el('div','tools');card.appendChild(tools);const store={text:''};
    const fillTools=()=>{tools.textContent='';recorderUI(tools);dictUI(tools,store);if(!tools.childNodes.length)tools.appendChild(el('p','sub','🗣️ Say your answer out loud.'));};
    fillTools();SP.refreshTools=()=>{if(!store.text&&!tools.querySelector('.on'))fillTools();};
    const row=el('div','row');row.id='speakActions';
    if(s.hint!=null){const h=el('button','btn ghost small','💡 Hint');h.id='btnHint';h.onclick=()=>{view.textContent='';s.view(view,true);h.remove();};row.appendChild(h);}
    const modelBtn=el('button','btn','👀 Show a model answer');modelBtn.id='btnSpeakModel';row.appendChild(modelBtn);card.appendChild(row);
    modelBtn.onclick=()=>{
      row.remove();
      const m=el('div','model pop');m.appendChild(el('span','sub',s.reply!=null?'A good question':'A model answer'));m.appendChild(el('b',null,s.model));addSay(m,s.model,'🔊 Listen');if(typeof pronCheck==='function')pronCheck(m,s.model);card.appendChild(m);
      const heard=(store.text||'').toLowerCase();
      if(heard){const used=s.keys.filter(k=>heard.includes(k));
        const f=feedback(card,'info',used.length?'👏 Good words!':'🤔 Compare with the model',used.length?'The computer heard: '+used.join(', ')+'. The computer can make mistakes, so listen to yourself too.':'The computer did not hear the key words. Maybe it made a mistake. Say the model answer one more time.');f.id='';}
      card.appendChild(el('p','prompt','How did you do?'));
      const rr=el('div','row');const a=el('button','btn','😀 I said it well!');a.id='btnSpeakGood';const b=el('button','btn ghost','💪 I need more practice');b.id='btnSpeakMore';
      const done=(good)=>{a.disabled=b.disabled=true;if(good)SP.good++;else{SP.more++;SP.review.push(s.model);}save.speak=(save.speak||0)+1;persist();
        if(s.reply!=null){if(spans&&spans[s.row])spans[s.row].textContent=SP.T.p2.ask.rows[s.row].short;
          const r=el('div','alex pop');r.appendChild(el('span','who','🧑‍🏫 Teacher Alex answers'));r.appendChild(el('span','said',s.reply));addSay(r,s.reply,'🔊 Again');card.appendChild(r);say(s.reply);}
        else feedback(card,'good',good?'🌟 Brave speaking!':'💪 Good effort!',good?'Great! Keep going.':'Say the model answer two more times. You can do it!');
        next();};
      a.onclick=()=>done(true);b.onclick=()=>done(false);rr.append(a,b);card.appendChild(rr);
    };
  }
  try{window.scrollTo(0,0);}catch(e){}
  if(s.alex)say(s.alex);
}
function endSpeak(){
  micOff();dictStop();
  const full=SP.parts.length===4;
  save.speakLog=(save.speakLog||[]);save.speakLog.push({d:new Date().toISOString().slice(0,10),test:SP.T.id,parts:SP.parts,good:SP.good,more:SP.more});
  if(save.speakLog.length>60)save.speakLog=save.speakLog.slice(-60);persist();
  const nb=[];if(full){const b=award('mock');if(b)nb.push(b);}if(save.speak>=6){const b=award('speaker');if(b)nb.push(b);}
  renderHud();
  const p=$('speakBody');p.textContent='';const c=el('div','card center');p.appendChild(c);
  c.appendChild(el('div','big','🎉')).style.fontSize='60px';
  c.appendChild(el('h2',null,'Well done, '+PLAYER+'!')).style.fontSize='34px';
  c.appendChild(el('p','sub',SP.T.name+' · '+(full?'Full practice':'Part '+SP.parts.join(', '))+' finished'));
  const tiles=el('div','tiles');tiles.style.gridTemplateColumns='1fr 1fr';tiles.style.width='100%';
  [[SP.good,'😀 Said it well'],[SP.more,'💪 Need more practice']].forEach(x=>{const t=el('div','tile');t.appendChild(el('div','n',String(x[0])));t.appendChild(el('div','l',x[1]));tiles.appendChild(t);});c.appendChild(tiles);
  if(nb.length){const bw=el('div','badges');bw.style.width='100%';nb.forEach(b=>{const x=el('div','badge pop');x.appendChild(el('span','bi',b.icon));x.appendChild(document.createTextNode('New badge!'));x.appendChild(el('small',null,b.name));bw.appendChild(x);});c.appendChild(bw);}
  if(SP.review.length){const rv=el('div','review');rv.appendChild(el('b',null,'📒 Say these again, two times each:'));const ul=el('ul');SP.review.forEach(m=>{const li=el('li',null,m);addSay(li,m,'🔊');ul.appendChild(li);});rv.appendChild(ul);c.appendChild(rv);}
  const tip=el('div','tipcard');tip.style.textAlign='left';tip.appendChild(el('b',null,'👩‍🏫 Cô Dương:'));
  tip.appendChild(el('span',null,SP.more?'Con đã cố gắng rất tốt. Những câu trên con đọc to theo Thầy Alex 2 lần nhé. Lần sau thử nói không nhìn câu mẫu.':'Tuyệt vời! Lần sau con thử nói dài hơn một chút, thêm một ý với "because...".'));c.appendChild(tip);
  const r=el('div','row');r.style.justifyContent='center';const T=SP.T,parts=SP.parts;
  const again=el('button','btn sun','↻ Practise again');again.id='btnSpeakAgain';again.onclick=()=>startSpeak(T,parts);
  const menu=el('button','btn ghost','🎤 Speaking menu');menu.id='btnSpeakMenu';menu.onclick=openSpeakLab;
  const mp=el('button','btn ghost','🗺️ Map');mp.onclick=()=>{show('map');renderMap();};r.append(again,menu,mp);c.appendChild(r);
  SP=null;
}
$('btnSpeakLab').onclick=openSpeakLab;
renderHud();
