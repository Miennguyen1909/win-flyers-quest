/* ---------- READING & WRITING PRACTICE: follows the A2 Flyers Reading and Writing format in the Cambridge Handbook
   for Teachers (2024), pages 63-72. Batch 1 = Parts 1-4. One question at a time, with feedback after each answer.
   All texts and questions are our own practice items, not a real test. ---------- */
const R_PARTS={1:'Words and meanings',2:'Finish the conversation',3:'Story with gaps',4:'Choose the right word',5:'Story questions',6:'Write the missing words',7:'Write a story'};
const R_READY=[1,2,3,4];
const R_TIPS={
 1:'Phần 1 – Đọc câu mô tả rồi chọn từ đúng. Có 15 từ nhưng chỉ dùng 10, nên đọc hết các từ trước. Khi thi phải chép lại từ, nhớ chép cả "a" hoặc "an" và viết đúng chính tả.',
 2:'Phần 2 – Chọn câu trả lời hợp với câu hỏi. Có 2 câu thừa. Mẹo: câu hỏi Yes/No ("Does he...?") thường được trả lời bằng "Yes, he does" hoặc "No, he doesn\'t". Nhìn các từ như "him", "there", "it" trong câu trả lời để biết nó nói về cái gì.',
 3:'Phần 3 – Điền từ vào truyện. Đọc cả câu trước và sau chỗ trống. Đoán xem chỗ trống cần loại từ gì: danh từ (đồ vật), tính từ (tả tính chất) hay động từ (hành động, có thể ở thì quá khứ). Cuối bài chọn tiêu đề hợp với cả câu chuyện.',
 4:'Phần 4 – Chọn từ đúng ngữ pháp. Ba lựa chọn thường giống nhau, chỉ khác dạng: is/are, more/most, their/they. Nhìn chủ ngữ (số ít hay số nhiều) và các từ xung quanh như "than", "of", "without".'
};
const READ_TESTS=[
{id:'A',name:'Test A',icon:'📗',
 p1:{instr:'Look and read. Choose the correct words.',
  bank:['a waiter','a tent','a mechanic','a suitcase','a torch','honey','a passenger','a calendar','an ambulance','flour','a dictionary','an engineer','a rocket','a museum','a postcard'],
  example:['This person works in a restaurant and brings food to your table.','a waiter'],
  qs:[['You can sleep in this when you go camping.','a tent'],
   ['This person works in a garage and repairs cars.','a mechanic'],
   ['You put your clothes in this when you go on holiday.','a suitcase'],
   ['You use this when it is dark and you want to see.','a torch'],
   ['Bees make this sweet, yellow food.','honey'],
   ['This person travels on a bus, a train or a plane, but does not drive it.','a passenger'],
   ['You look at this to find the date or the day of the week.','a calendar'],
   ['This takes people who are ill or hurt to hospital very quickly.','an ambulance'],
   ['This is white, and you mix it with eggs and milk to make bread or pancakes.','flour'],
   ['You use this book to find out what a word means.','a dictionary']]},
 p2:{intro:'Harry is talking to his friend Sophia about her new puppy. What does Sophia say?',instr:'Read the conversation and choose the best answer.',
  opts:[['A','No, he doesn’t. He sleeps in the kitchen.'],['B','He’s called Max. My brother chose it.'],['C','Yes, I’ve got two cats.'],['D','I don’t think so. He’s just eaten his dinner.'],
   ['E','Yes! We got him last Saturday.'],['F','It’s on the table next to the window.'],['G','From a farm near my grandma’s house.'],['H','Of course! We go to the park every afternoon.']],
  example:['Hi, Sophia! Is that your new puppy?','E'],
  qs:[['What’s his name?','B','"He’s called…" tells us a name.'],
   ['Where did you get him?','G','"From a farm…" tells us where.'],
   ['Does he sleep in your bedroom?','A','A "Does he…?" question → "No, he doesn’t."'],
   ['Can I take him for a walk with you?','H','"Of course!" says yes, and "the park" is a place for a walk.'],
   ['Is he hungry now?','D','He is not hungry because he has just eaten.']]},
 p3:{instr:'Read the story. Choose a word from the box. Then choose the best name for the story.',
  box:['lake','gloves','stones','whispered','heavy','biscuits','empty','pockets','invited'],example:'lake',
  text:['Last Sunday, Robert and his dad went fishing at the ',{ex:'lake'},'. It was a cold, foggy morning, and Robert was wearing his warm ',{a:'gloves',why:'Robert was cold, so he was wearing something warm on his hands.'},
   '. They sat on some big ',{a:'stones',why:'You can sit on stones next to the water.'},' next to the water and waited. After an hour, Robert’s dad ',{a:'whispered',why:'This is a verb in the past. Dad spoke very quietly so the fish didn’t hear.'},
   ', “Look! Something is moving in the water!” Robert saw a big orange fish. He pulled very hard, but the fish was too ',{a:'heavy',why:'After "too" we need an adjective. The fish was too heavy to pull.'},
   ', and it swam away. Robert was sad, but his dad laughed and said, “Never mind. We can come back next week.” On the way home, they stopped at a café and had hot chocolate and ',{a:'biscuits',why:'We need a food here: hot chocolate and biscuits.'},
   '. Robert decided that fishing was fun, even without a fish!'],
  titles:[['A','Robert’s new gloves'],['B','The fish that swam away'],['C','A day at the museum']],title:'B',titleWhy:'The story is about the big fish that swam away.'},
 p4:{title:'Camels',instr:'Read the text. Choose the right words.',
  text:['Camels are large animals ',{ex:'which',o:['which','who','where']},' live in hot deserts in Africa and Asia. Camels ',
   {a:'can',o:['can','cans','to can'],why:'After "Camels" we use "can" + verb: Camels can walk.'},' walk for many kilometres without drinking water. When a camel finds water, it can drink ',
   {a:'more',o:['more','most','much'],why:'"more than": it drinks more than 100 litres.'},' than 100 litres in a few minutes! Camels have long legs, and ',
   {a:'their',o:['their','they','them'],why:'"their feet" = the camels’ feet.'},' feet are very wide. This helps them to walk on the soft sand ',
   {a:'without',o:['without','with','until'],why:'Wide feet help them walk without falling over.'},' falling over. Many people think camels keep water in their humps, but this ',
   {a:'isn’t',o:['isn’t','aren’t','don’t'],why:'"this" is one thing, so we use "isn’t".'},' true. The hump is full ',
   {a:'of',o:['of','at','by'],why:'We say "full of": The hump is full of fat.'},' fat. When there is no food, the camel ',
   {a:'uses',o:['uses','using','use'],why:'"the camel" is one animal, so the verb has -s: uses.'},' this fat to stay alive. Camels can close their noses ',
   {a:'when',o:['when','what','who'],why:'"when" tells us the time: when the wind is very strong.'},' the wind is very strong. For thousands of years, people ',
   {a:'have',o:['have','has','having'],why:'"people" is plural: people have used camels.'},' used camels to carry things across the desert. A camel is ',
   {a:'an',o:['an','a','the'],why:'"animal" starts with a vowel sound, so we say "an animal".'},' animal that many people love to ride on holiday.']}}
];
const R_BADGE={id:'reader',icon:'📖',name:'Super Reader',how:'Finish Reading Parts 1–4'};
ALL_BADGES.push(R_BADGE);

/* --- shared --- */
let RS=null;
function rDots(parent,n,cur,marks){const d=el('div','dots');for(let i=0;i<n;i++)d.appendChild(el('span','dot'+(i<marks.length?' '+marks[i]:i===cur?' now':'')));parent.appendChild(d);}
function rFeedback(card,ok,right,why){const f=feedback(card,ok?'good':'try',ok?'✅ '+pick(PRAISE):'💡 '+pick(CHEER)+' The answer is "'+right+'".',why||null);f.id='rfb';return f;}
function rNext(card,last,go){const nx=el('button','btn sun',last?'See my score 🏁':'Next ➜');nx.id='btnRNext';nx.onclick=go;card.appendChild(nx);nx.focus();}

/* --- Part 1: definitions, one at a time --- */
function rPart1(card,P,done){
  let i=0,score=0;const marks=[],wrong=[];const used=new Set();
  const draw=()=>{card.querySelectorAll('.rq').forEach(x=>x.remove());const box=el('div','rq');card.appendChild(box);
    rDots(box,P.qs.length,i,marks);
    if(i===0){const ex=el('div','exbox');ex.appendChild(el('span','sub','Example'));ex.appendChild(el('p',null,P.example[0]));ex.appendChild(el('b',null,'→ '+P.example[1]));box.appendChild(ex);}
    const [def,ans]=P.qs[i];box.appendChild(el('p','prompt',(i+1)+'. '+def));
    const bank=el('div','bank rbank');
    P.bank.forEach(w=>{const b=el('button','word',w);b.type='button';b.dataset.w=w;if(w===P.example[1]||used.has(w)){b.disabled=true;b.classList.add('usedw');}
      b.onclick=()=>{bank.querySelectorAll('button').forEach(x=>x.disabled=true);const ok=w===ans;
        bank.querySelector('[data-w="'+ans+'"]').classList.add('rightw');if(!ok){b.classList.add('wrongw');wrong.push(def+' → '+ans);}else score++;
        used.add(ans);marks.push(ok?'ok':'no');rFeedback(box,ok,ans,null);const last=i===P.qs.length-1;rNext(box,last,()=>{if(last)done(score,P.qs.length,wrong);else{i++;draw();}});};
      bank.appendChild(b);});
    box.appendChild(bank);};
  draw();
}
/* --- Part 2: conversation, one line at a time --- */
function rPart2(card,P,done){
  card.appendChild(el('p','sub',P.intro));
  const chat=el('div','chat');card.appendChild(chat);
  const bubble=(who,t,cls)=>{const b=el('div','bub '+cls);b.appendChild(el('b',null,who+': '));b.appendChild(el('span',null,t));chat.appendChild(b);return b;};
  const optText=l=>P.opts.find(o=>o[0]===l)[1];
  bubble('Harry',P.example[0],'q');bubble('Sophia',optText(P.example[1])+' ('+P.example[1]+', example)','a');
  let i=0,score=0;const marks=[],wrong=[];const used=new Set([P.example[1]]);
  const draw=()=>{card.querySelectorAll('.rq').forEach(x=>x.remove());const box=el('div','rq');card.appendChild(box);
    rDots(box,P.qs.length,i,marks);const [q,ans,why]=P.qs[i];
    box.appendChild(el('p','prompt',(i+1)+'. Harry: '+q));box.appendChild(el('p','sub','What does Sophia say?'));
    const list=el('div','olist');
    P.opts.forEach(([l,t])=>{const b=el('button','oitem');b.type='button';b.id='r2-'+l;b.appendChild(el('span','plet',l));b.appendChild(el('span',null,t));if(used.has(l)){b.disabled=true;b.classList.add('usedw');}
      b.onclick=()=>{list.querySelectorAll('button').forEach(x=>x.disabled=true);const ok=l===ans;$('r2-'+ans).classList.add('right');if(!ok){b.classList.add('wrong');wrong.push('Harry: '+q+' → '+ans+': '+optText(ans));}else score++;
        used.add(ans);marks.push(ok?'ok':'no');rFeedback(box,ok,ans+': '+optText(ans),why);
        const last=i===P.qs.length-1;rNext(box,last,()=>{bubble('Harry',q,'q');bubble('Sophia',optText(ans),'a');if(last)done(score,P.qs.length,wrong);else{i++;draw();}});};
      list.appendChild(b);});
    box.appendChild(list);};
  draw();
}
/* --- Part 3: story gaps from a word box, then a title --- */
function rPart3(card,P,done){
  const gaps=P.text.filter(x=>typeof x==='object'&&x.a);const filled={};let i=0,score=0;const marks=[],wrong=[];
  const boxW=el('div','bank rbank wordbox');card.appendChild(boxW);
  const story=el('div','story3');card.appendChild(story);
  const drawStory=()=>{story.textContent='';let g=0;P.text.forEach(x=>{if(typeof x==='string'){story.appendChild(document.createTextNode(x));return;}
    if(x.ex){story.appendChild(el('span','gap exg',x.ex));return;}const k=g++;const s=el('span','gap'+(k===i&&i<gaps.length?' cur':'')+(k in filled?(filled[k]?' okg':' nog'):''),(k in filled)?x.a:'('+(k+1)+') ______');story.appendChild(s);});};
  const drawBox=()=>{boxW.textContent='';boxW.appendChild(el('span','sub','Words:'));P.box.forEach(w=>{const b=el('button','word',w);b.type='button';b.dataset.w=w;
    const usedNow=w===P.example||Object.keys(filled).some(k=>gaps[k].a===w);if(usedNow){b.disabled=true;b.classList.add('usedw');}
    b.onclick=()=>pickW(w);boxW.appendChild(b);});};
  let box=null;
  const pickW=w=>{if(i>=gaps.length||box.dataset.done)return;box.dataset.done='1';boxW.querySelectorAll('button').forEach(x=>x.disabled=true);const g=gaps[i];const ok=w===g.a;filled[i]=ok;if(ok)score++;else wrong.push('('+(i+1)+') '+g.a);
    marks.push(ok?'ok':'no');drawStory();rFeedback(box,ok,g.a,g.why);const last=false;rNext(box,last,()=>{i++;step();});};
  const step=()=>{card.querySelectorAll('.rq').forEach(x=>x.remove());box=el('div','rq');card.appendChild(box);drawStory();drawBox();
    rDots(box,gaps.length+1,i,marks);
    if(i<gaps.length){box.appendChild(el('p','prompt','Choose a word for gap ('+(i+1)+').'));box.appendChild(el('p','sub','Tap a word in the box above.'));return;}
    boxW.querySelectorAll('button').forEach(x=>x.disabled=true);
    box.appendChild(el('p','prompt',(gaps.length+1)+'. Choose the best name for the story.'));const list=el('div','olist');
    P.titles.forEach(([l,t])=>{const b=el('button','oitem');b.type='button';b.id='r3t-'+l;b.appendChild(el('span','plet',l));b.appendChild(el('span',null,t));
      b.onclick=()=>{list.querySelectorAll('button').forEach(x=>x.disabled=true);const ok=l===P.title;$('r3t-'+P.title).classList.add('right');if(ok)score++;else{b.classList.add('wrong');wrong.push('Title: '+P.titles.find(x=>x[0]===P.title)[1]);}
        marks.push(ok?'ok':'no');rFeedback(box,ok,P.titles.find(x=>x[0]===P.title)[1],P.titleWhy);rNext(box,true,()=>done(score,gaps.length+1,wrong));};list.appendChild(b);});
    box.appendChild(list);};
  step();
}
/* --- Part 4: factual text, three options per gap --- */
function rPart4(card,P,done){
  card.appendChild(el('h3',null,P.title)).style.fontSize='22px';
  const gaps=P.text.filter(x=>typeof x==='object'&&x.a);const filled={};let i=0,score=0;const marks=[],wrong=[];
  const story=el('div','story3');card.appendChild(story);
  const drawStory=()=>{story.textContent='';let g=0;P.text.forEach(x=>{if(typeof x==='string'){story.appendChild(document.createTextNode(x));return;}
    if(x.ex){story.appendChild(el('span','gap exg',x.ex));return;}const k=g++;story.appendChild(el('span','gap'+(k===i?' cur':'')+(k in filled?(filled[k]?' okg':' nog'):''),(k in filled)?x.a:'('+(k+1)+') ______'));});};
  const step=()=>{card.querySelectorAll('.rq').forEach(x=>x.remove());const box=el('div','rq');card.appendChild(box);drawStory();rDots(box,gaps.length,i,marks);
    if(i===0){const ex=P.text.find(x=>x&&x.ex);box.appendChild(el('p','sub','Example: '+ex.o.join(' / ')+' → '+ex.ex));}
    const g=gaps[i];box.appendChild(el('p','prompt','Gap ('+(i+1)+'): choose the right word.'));
    const o=el('div','opts');shuffle(g.o).forEach(w=>{const b=el('button','opt',w);b.type='button';b.dataset.w=w;
      b.onclick=()=>{o.querySelectorAll('button').forEach(x=>{x.disabled=true;if(x.dataset.w===g.a)x.classList.add('right');});const ok=w===g.a;filled[i]=ok;if(ok)score++;else{b.classList.add('wrong');wrong.push('('+(i+1)+') '+g.a+' – '+g.why);}
        marks.push(ok?'ok':'no');drawStory();rFeedback(box,ok,g.a,g.why);const last=i===gaps.length-1;rNext(box,last,()=>{if(last)done(score,gaps.length,wrong);else{i++;step();}});};o.appendChild(b);});
    box.appendChild(o);};
  step();
}
const R_BUILD={1:rPart1,2:rPart2,3:rPart3,4:rPart4};

/* --- screens --- */
function openRead(){
  RS=null;try{if(canSpeak)speechSynthesis.cancel();}catch(e){}
  const p=$('readBody');p.textContent='';
  p.appendChild(el('h2',null,'📖 Reading & Writing')).style.fontSize='30px';
  p.appendChild(el('p','sub','Practise the A2 Flyers Reading and Writing test, one question at a time. These are practice questions, not a real Cambridge test.'));
  const tip=el('div','tipcard');tip.appendChild(el('b',null,'👩‍🏫 Cô Dương:'));
  tip.appendChild(el('span',null,'Bài thi Đọc và Viết có 7 phần, làm trong 40 phút. Ở đây con làm từng câu một và biết đúng sai ngay. Hiện đã có Part 1–4, Part 5–7 sẽ có sau. Đọc kỹ cả câu trước khi chọn nhé.'));p.appendChild(tip);
  READ_TESTS.forEach(T=>{const c=el('div','card testcard');c.appendChild(el('h3',null,T.icon+' '+T.name)).style.fontSize='24px';
    const full=el('button','btn sun','▶ Parts 1–4 (about 20 minutes)');full.id='btnRFull'+T.id;full.onclick=()=>startRead(T,R_READY.slice());c.appendChild(full);
    const r=el('div','row');[1,2,3,4,5,6,7].forEach(n=>{const ready=R_READY.includes(n)&&T['p'+n];const b=el('button','btn ghost small','Part '+n+': '+R_PARTS[n]+(ready?'':' (soon)'));b.id='btnRPart'+T.id+n;b.disabled=!ready;if(ready)b.onclick=()=>startRead(T,[n]);r.appendChild(b);});c.appendChild(r);
    const last=(save.readLog||[]).filter(x=>x.test===T.id).slice(-5).reverse();if(last.length)c.appendChild(el('p','sub','Last results: '+last.map(x=>'Part '+x.part+' '+x.score+'/'+x.max).join(' · ')));
    p.appendChild(c);});
  const r=el('div','row');r.style.justifyContent='center';const mb=el('button','btn','🗺️ Back to the map');mb.id='btnReadMap';mb.onclick=()=>{show('map');renderMap();};r.appendChild(mb);p.appendChild(r);
  show('read');
}
function startRead(T,parts){RS={T,parts,i:0,total:0,max:0,res:[]};renderRPart();}
function renderRPart(){
  const n=RS.parts[RS.i],P=RS.T['p'+n],p=$('readBody');p.textContent='';
  const head=el('div','playhead');head.appendChild(el('h2',null,'📖 '+RS.T.name+' · Part '+n));
  const q=el('button','btn ghost small','✖ Stop');q.id='btnReadQuit';q.onclick=openRead;head.appendChild(q);p.appendChild(head);
  if(RS.parts.length>1){const bar=el('div','pbar');const f=el('span');f.style.width=Math.round(RS.i/RS.parts.length*100)+'%';bar.appendChild(f);p.appendChild(bar);}
  const card=el('div','card qcard pop');p.appendChild(card);
  card.appendChild(el('span','kind grammar','Part '+n+' · '+R_PARTS[n]));
  const tip=el('details','tipcard tipd');tip.appendChild(el('summary',null,'👩‍🏫 Mẹo của Cô Dương'));tip.appendChild(el('span',null,R_TIPS[n]));tip.open=true;card.appendChild(tip);
  card.appendChild(el('p','prompt',P.instr));
  R_BUILD[n](card,P,(score,max,wrong)=>partDone(card,n,score,max,wrong));
  try{window.scrollTo(0,0);}catch(e){}
}
function partDone(card,n,score,max,wrong){
  card.querySelectorAll('.rq').forEach(x=>x.remove());
  RS.total+=score;RS.max+=max;RS.res.push([n,score,max]);
  save.readLog=save.readLog||[];save.readLog.push({d:today(),test:RS.T.id,part:n,score,max});if(save.readLog.length>100)save.readLog=save.readLog.slice(-100);
  logDay('r');persist();
  const good=score/max;const f=feedback(card,good>=.8?'good':good>=.5?'info':'try',(good>=.8?'🌟 ':good>=.5?'👍 ':'💪 ')+'Part '+n+': you got '+score+' out of '+max+'!',null);f.id='rresult';
  if(wrong.length){const rv=el('div','review');rv.appendChild(el('b',null,'📒 Read these again:'));const ul=el('ul');wrong.forEach(w=>ul.appendChild(el('li',null,w)));rv.appendChild(ul);card.appendChild(rv);}
  const done=new Set((save.readLog||[]).map(x=>x.part));if(R_READY.every(k=>done.has(k))){const b=award('reader');if(b){renderHud();feedback(card,'good','📖 New badge: '+b.name+'!',null);}}
  const nx=el('button','btn sun',RS.i<RS.parts.length-1?'Next part ➜':'Finish 🏁');nx.id='btnRPartNext';nx.onclick=()=>{RS.i++;if(RS.i<RS.parts.length)renderRPart();else endRead();};card.appendChild(nx);nx.focus();
}
function endRead(){
  const p=$('readBody');p.textContent='';const c=el('div','card center');p.appendChild(c);
  c.appendChild(el('div','big','📖')).style.fontSize='60px';c.appendChild(el('h2',null,'Well done, '+PLAYER+'!')).style.fontSize='34px';
  c.appendChild(el('div','score',RS.total+' / '+RS.max));
  if(RS.res.length>1){const ul=el('ul','lres');RS.res.forEach(([n,s,m])=>ul.appendChild(el('li',null,'Part '+n+' · '+R_PARTS[n]+': '+s+'/'+m)));c.appendChild(ul);}
  const weak=RS.res.filter(x=>x[1]/x[2]<.6).map(x=>x[0]);
  const tip=el('div','tipcard');tip.style.textAlign='left';tip.appendChild(el('b',null,'👩‍🏫 Cô Dương:'));
  tip.appendChild(el('span',null,weak.length?'Con nên làm lại Part '+weak.join(', ')+'. Đọc lại phần "Read these again" và để ý lời giải thích sau mỗi câu sai.':'Con đọc rất tốt! Lần sau thử làm nhanh hơn một chút, vì khi thi cả 7 phần chỉ có 40 phút.'));c.appendChild(tip);
  const r=el('div','row');r.style.justifyContent='center';const T=RS.T,parts=RS.parts;
  const again=el('button','btn sun','↻ Try again');again.onclick=()=>startRead(T,parts);
  const menu=el('button','btn ghost','📖 Reading menu');menu.id='btnReadMenu';menu.onclick=openRead;
  const mp=el('button','btn ghost','🗺️ Map');mp.onclick=()=>{show('map');renderMap();};r.append(again,menu,mp);c.appendChild(r);RS=null;
}
$('btnRead').onclick=openRead;
renderHud();
