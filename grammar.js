/* ---------- GRAMMAR PRACTICE: the "new at A2 Flyers" grammar list in the Cambridge Handbook for Teachers (2024), page 77,
   grouped into 10 topics. Each topic: a short Vietnamese explanation from Cô Dương, two examples, six questions one at a time.
   All examples and questions are our own. Question types: mc (first option is right; options are shuffled),
   pick (choose the correct sentence), order (put the chunks in order). ---------- */
const GRAMMAR=[
{id:'pastcont',name:'Was / were + -ing',icon:'⏳',
 tip:'Thì quá khứ tiếp diễn: was/were + động từ -ing, tả việc ĐANG xảy ra vào một lúc trong quá khứ. I/he/she/it đi với was; you/we/they đi với were. Hay gặp với "when": việc kéo dài dùng was/were + -ing, việc ngắn chen vào dùng quá khứ đơn.',
 ex:['I was walking to school when it started to rain.','It was a cold day, and snow was falling.'],
 qs:[{t:'mc',q:'At eight o’clock last night, we ___ a film.',o:['were watching','was watching','watching'],why:'"we" goes with "were" + -ing.'},
  {t:'mc',q:'Sophia ___ her homework when her friend phoned.',o:['was doing','were doing','is doing'],why:'Sophia = she → "was" + -ing. It happened in the past.'},
  {t:'mc',q:'I was riding my bike when I ___ a fox.',o:['saw','was seeing','see'],why:'The short action in the middle uses the past simple: saw.'},
  {t:'pick',o:['They were playing football when it started to snow.','They was playing football when it started to snow.'],a:0,why:'"they" goes with "were".'},
  {t:'mc',q:'What ___ you doing at ten o’clock yesterday?',o:['were','was','did'],why:'Question: What were you doing?'},
  {t:'order',c:['The sun','was','shining','and','the birds','were','singing'],end:'.',why:'was/were + -ing describes the scene in the past.'}]},
{id:'presperf',name:'Have / has + done',icon:'✅',
 tip:'Thì hiện tại hoàn thành: have/has + động từ cột 3 (seen, eaten, been, gone…). Dùng khi nói việc đã xảy ra mà không nói rõ lúc nào, hoặc việc vừa mới xảy ra. Từ hay đi kèm: ever (đã từng, dùng trong câu hỏi), never (chưa bao giờ), just (vừa mới), already (đã… rồi), yet (chưa, đứng cuối câu hỏi và câu phủ định).',
 ex:['Have you ever seen a camel?','I have just finished my homework.'],
 qs:[{t:'mc',q:'Have you ever ___ an octopus?',o:['seen','saw','see'],why:'have + the third form: see → saw → seen.'},
  {t:'mc',q:'My sister ___ already eaten all the biscuits!',o:['has','have','is'],why:'My sister = she → "has".'},
  {t:'mc',q:'I haven’t finished my project ___.',o:['yet','already','just'],why:'"yet" goes at the end of negative sentences and questions.'},
  {t:'mc',q:'We have ___ been to a desert. We would love to go one day!',o:['never','ever','yet'],why:'"never" = not at any time.'},
  {t:'pick',o:['She has just gone to the shop.','She has just went to the shop.'],a:0,why:'go → went → gone. After "has" we use "gone".'},
  {t:'order',c:['Has','the film','started','yet'],end:'?',why:'Question: Has + the film + started + yet?'}]},
{id:'future',name:'Will / going to',icon:'🔮',
 tip:'"be going to" + động từ: kế hoạch đã có sẵn, hoặc nhìn thấy rõ là sắp xảy ra (Look at the clouds! It’s going to rain). "will" + động từ: đoán về tương lai, hoặc quyết định ngay lúc đang nói (I’ll help you!). Phủ định của will là won’t (= will not).',
 ex:['We’re going to visit Grandma on Sunday.','I think it will be sunny tomorrow.'],
 qs:[{t:'mc',q:'Look at those black clouds! It ___ rain.',o:['is going to','are going to','going to'],why:'it → "is going to". We can see it will happen.'},
  {t:'mc',q:'I think people ___ live on the moon one day.',o:['will','are','did'],why:'"will" + verb for what we think about the future.'},
  {t:'mc',q:'The phone is ringing. I ___ answer it!',o:['will','am','was'],why:'We decide now, so we use "will".'},
  {t:'mc',q:'Harry ___ going to play football tomorrow. He’s ill.',o:['isn’t','aren’t','won’t'],why:'Harry = he → "isn’t going to".'},
  {t:'pick',o:['We won’t be late, I promise.','We willn’t be late, I promise.'],a:0,why:'will not → won’t.'},
  {t:'order',c:['What','are','you','going to','do','this weekend'],end:'?',why:'Question: What + are + you + going to + verb?'}]},
{id:'might',name:'Might / may',icon:'🤷',
 tip:'might / may + động từ nguyên mẫu = có thể (không chắc chắn). Không thêm -s và không thêm "to": He might come (không nói "He mights come" hay "might to come"). Phủ định: might not / may not.',
 ex:['Take an umbrella. It might rain.','The shop may be closed on Sunday.'],
 qs:[{t:'mc',q:'I’m not sure, but Katy ___ come to the party.',o:['might','mights','might to'],why:'"might" never has -s, and there is no "to" after it.'},
  {t:'mc',q:'Don’t touch that snake. It ___ be dangerous.',o:['may','mays','is may'],why:'may + verb: It may be dangerous.'},
  {t:'mc',q:'We ___ go to the beach tomorrow, but we aren’t sure.',o:['might','will','must'],why:'We aren’t sure, so we use "might".'},
  {t:'mc',q:'The train ___ be late because of the storm.',o:['may','does','is'],why:'may + verb = maybe this will happen.'},
  {t:'pick',o:['Robert might not have time to play.','Robert doesn’t might have time to play.'],a:0,why:'Negative: might not + verb.'},
  {t:'order',c:['It','might','be','cold','tonight'],end:'.',why:'It + might + be + …'}]},
{id:'advice',name:'Should / shall / could',icon:'💡',
 tip:'should + động từ: lời khuyên (You should wear a coat). "Shall we…?": rủ rê, đề nghị cùng làm gì (Shall we play chess?). could: gợi ý một cách làm (You could ask your teacher). Sau should, shall, could dùng động từ nguyên mẫu, không có "to".',
 ex:['You should go to bed early before a test.','Shall we have a picnic in the garden?'],
 qs:[{t:'mc',q:'You’ve got a sore throat. You ___ drink some warm water with honey.',o:['should','shall','shouldn’t'],why:'Good advice → "should".'},
  {t:'mc',q:'___ we go to the museum this afternoon?',o:['Shall','Do','Are'],why:'To make a suggestion we say "Shall we…?"'},
  {t:'mc',q:'You ___ eat so many sweets. They are bad for your teeth.',o:['shouldn’t','should','could'],why:'It is not a good idea → "shouldn’t".'},
  {t:'mc',q:'“I don’t know how to make a kite.” “You ___ watch a video online.”',o:['could','couldn’t','shall'],why:'"could" gives an idea.'},
  {t:'pick',o:['Should we take a towel to the beach?','Should we to take a towel to the beach?'],a:0,why:'No "to" after should.'},
  {t:'order',c:['Shall','we','play','volleyball','after school'],end:'?',why:'Shall + we + verb…?'}]},
{id:'tags',name:'…, isn’t it?',icon:'❓',
 tip:'Câu hỏi đuôi dùng để hỏi lại cho chắc. Câu khẳng định thì đuôi phủ định; câu phủ định thì đuôi khẳng định. Đuôi lấy lại động từ của câu (is, are, can, was…; nếu câu có động từ thường thì dùng do/does/did) và đại từ (he, she, it, they…).',
 ex:['That’s your bike, isn’t it?','You can swim, can’t you?'],
 qs:[{t:'mc',q:'This is your pencil case, ___?',o:['isn’t it','is it','doesn’t it'],why:'Positive sentence with "is" → "isn’t it?"'},
  {t:'mc',q:'Your brothers like football, ___?',o:['don’t they','doesn’t he','aren’t they'],why:'"like" is a normal verb, and "your brothers" = they → "don’t they?"'},
  {t:'mc',q:'You can’t ski, ___?',o:['can you','can’t you','do you'],why:'Negative sentence with "can’t" → "can you?"'},
  {t:'mc',q:'Holly went to the concert last night, ___?',o:['didn’t she','doesn’t she','wasn’t she'],why:'"went" is the past of a normal verb → "didn’t she?"'},
  {t:'mc',q:'It isn’t very cold today, ___?',o:['is it','isn’t it','does it'],why:'Negative sentence with "isn’t" → "is it?"'},
  {t:'mc',q:'We’re going to the zoo tomorrow, ___?',o:['aren’t we','are we','don’t we'],why:'"We’re" = we are → "aren’t we?"'}]},
{id:'linking',name:'If, so, before, after, where',icon:'🔗',
 tip:'Từ nối câu: If (nếu): If it rains, we play inside. so (vì vậy): I was hungry, so I ate a sandwich. before (trước khi), after (sau khi): I clean my teeth before I go to bed. where (nơi mà): I don’t know where my bag is.',
 ex:['If it rains, we play inside.','I clean my teeth after I have breakfast.'],
 qs:[{t:'mc',q:'___ you mix blue and yellow, you get green.',o:['If','So','Where'],why:'"If" tells us what happens when you do something.'},
  {t:'mc',q:'I was hungry, ___ I made a sandwich.',o:['so','because','if'],why:'"so" tells us the result: I was hungry, so I made a sandwich.'},
  {t:'mc',q:'I always clean my teeth ___ I go to bed.',o:['before','after','so'],why:'You clean your teeth first, then you go to bed: "before".'},
  {t:'mc',q:'Dad doesn’t know ___ the car keys are.',o:['where','who','what'],why:'"where" asks about a place.'},
  {t:'pick',o:['After I had a shower, I put on my pyjamas.','Before I had a shower, I put on my pyjamas.'],a:0,why:'You put on your pyjamas after your shower.'},
  {t:'order',c:['If','I’m','tired,','I','go to bed','early'],end:'.',why:'If + …, + what happens.'}]},
{id:'like',name:'What’s it like? / looks like',icon:'👀',
 tip:'"What’s … like?" hỏi người hoặc vật đó THẾ NÀO (tính tình, đặc điểm), không phải hỏi có thích không. look/sound/feel/taste/smell like + danh từ: trông/nghe/sờ/nếm/ngửi giống cái gì. make + ai/cái gì + tính từ: làm cho ai thấy thế nào (The film made me sad).',
 ex:['“What’s your new teacher like?” “She’s kind and funny.”','That cloud looks like a rabbit!'],
 qs:[{t:'mc',q:'“What’s your new friend like?” “___”',o:['She’s very friendly.','She likes pizza.','Yes, I like her.'],why:'"What’s … like?" asks what someone is like, not what they like.'},
  {t:'mc',q:'Listen! That ___ like a bird singing.',o:['sounds','looks','tastes'],why:'We hear it, so we say "sounds like".'},
  {t:'mc',q:'Mmm! This soup ___ like chicken.',o:['tastes','sounds','feels'],why:'We eat soup, so we say "tastes like".'},
  {t:'mc',q:'Sad stories always make ___ cry.',o:['me','I','my'],why:'make + me/him/her… + verb or adjective.'},
  {t:'mc',q:'The long walk made us very ___.',o:['tired','tire','to tire'],why:'make + us + adjective: made us tired.'},
  {t:'pick',o:['What’s the weather like today?','What does the weather like today?'],a:0,why:'We use "be": What’s (= What is) the weather like?'}]},
{id:'made',name:'Made of…',icon:'🧱',
 tip:'"be made of" + chất liệu: được làm bằng gì. Hỏi: What’s it made of? Nhớ có is/are đứng trước made: The table is made of wood.',
 ex:['My ring is made of silver.','“What are your gloves made of?” “Wool.”'],
 qs:[{t:'mc',q:'This old bridge is made ___ stone.',o:['of','at','with'],why:'We say "made of".'},
  {t:'mc',q:'The windows ___ made of glass.',o:['are','is','be'],why:'"the windows" is plural → "are made of".'},
  {t:'mc',q:'What ___ your T-shirt made of?',o:['is','are','does'],why:'"your T-shirt" is one thing → "is".'},
  {t:'mc',q:'Lots of bottles are made of ___.',o:['plastic','wool','honey'],why:'Bottles are made of plastic or glass.'},
  {t:'pick',o:['My scarf is made of wool.','My scarf made of wool.'],a:0,why:'Don’t forget "is": is made of.'},
  {t:'order',c:['What','is','the crown','made','of'],end:'?',why:'What + is + the crown + made of?'}]},
{id:'questions',name:'What time? What else?',icon:'💬',
 tip:'What time…? hỏi giờ (What time does the film start?). What else…? hỏi còn gì nữa. What next? / What shall I do next? hỏi làm gì tiếp theo. Chào tạm biệt: See you soon / later / tomorrow / next week!',
 ex:['What time do you get up on Saturdays?','What else do we need for the picnic?'],
 qs:[{t:'mc',q:'“___ time does the swimming lesson start?” “At four o’clock.”',o:['What','Who','How'],why:'To ask about the time we say "What time…?"'},
  {t:'mc',q:'I’ve put the cheese and bread in the bag. What ___ do we need?',o:['else','other','next'],why:'"What else?" = what more?'},
  {t:'mc',q:'I’ve finished my drawing. What shall I do ___?',o:['next','before','ago'],why:'"What shall I do next?" asks what to do now.'},
  {t:'mc',q:'Bye, Grandpa! See you ___ week!',o:['next','last','ago'],why:'We say "See you next week".'},
  {t:'pick',o:['What time does the train leave?','What time the train leaves?'],a:0,why:'Question: What time + does + the train + leave?'},
  {t:'order',c:['What','time','do','you','go','to bed'],end:'?',why:'What time + do + you + verb?'}]}
];
const G_BADGE={id:'grammar',icon:'🧩',name:'Grammar Guru',how:'Practise all 10 grammar topics'};
ALL_BADGES.push(G_BADGE);

let GS=null;
function gBest(id){const xs=(save.grammarLog||[]).filter(x=>x.topic===id);return xs.length?Math.max(...xs.map(x=>x.score)):null;}
function openGrammar(){
  GS=null;try{if(canSpeak)speechSynthesis.cancel();}catch(e){}
  const p=$('grammarBody');p.textContent='';
  p.appendChild(el('h2',null,'🧩 Grammar')).style.fontSize='30px';
  p.appendChild(el('p','sub','The new grammar for A2 Flyers in 10 short topics. Read Cô Dương’s tip, then answer 6 questions.'));
  const tip=el('div','tipcard');tip.appendChild(el('b',null,'👩‍🏫 Cô Dương:'));
  tip.appendChild(el('span',null,'Mỗi ngày con chỉ cần làm 1–2 chủ đề. Chủ đề nào được dưới 5/6 thì hôm sau làm lại nhé.'));p.appendChild(tip);
  const g=el('div','topics');
  GRAMMAR.forEach(T=>{const b=el('button','topic');b.id='gtopic-'+T.id;const best=gBest(T.id);
    b.appendChild(el('span','ti',T.icon));b.appendChild(el('b',null,T.name));
    b.appendChild(el('span','sub',best==null?'Not done yet':'Best: '+best+'/'+T.qs.length+(best===T.qs.length?' ⭐':'')));
    const m=el('div','mini');const f=el('span');f.style.width=(best==null?0:Math.round(best/T.qs.length*100))+'%';m.appendChild(f);b.appendChild(m);
    b.onclick=()=>openGTopic(T);g.appendChild(b);});
  p.appendChild(g);
  const r=el('div','row');r.style.justifyContent='center';const mb=el('button','btn','🗺️ Back to the map');mb.id='btnGrammarMap';mb.onclick=()=>{show('map');renderMap();};r.appendChild(mb);p.appendChild(r);
  show('grammar');
}
function openGTopic(T){
  const p=$('grammarBody');p.textContent='';
  const head=el('div','playhead');head.appendChild(el('h2',null,T.icon+' '+T.name));const q=el('button','btn ghost small','✖ Back');q.id='btnGQuit';q.onclick=openGrammar;head.appendChild(q);p.appendChild(head);
  const c=el('div','card qcard pop');p.appendChild(c);
  const tip=el('div','tipcard');tip.appendChild(el('b',null,'👩‍🏫 Cô Dương giải thích'));tip.appendChild(el('span',null,T.tip));c.appendChild(tip);
  c.appendChild(el('p','prompt','Examples'));
  T.ex.forEach(x=>{const e=el('div','ex');e.appendChild(el('span',null,x));addSay(e,x,'🔊');c.appendChild(e);});
  const go=el('button','btn sun','▶ Practise (6 questions)');go.id='btnGStart';go.onclick=()=>{GS={T,i:0,score:0,marks:[],wrong:[]};renderGQ();};c.appendChild(go);
  show('grammar');try{window.scrollTo(0,0);}catch(e){}
}
function renderGQ(){
  const {T}=GS,q=T.qs[GS.i],p=$('grammarBody');p.textContent='';
  const head=el('div','playhead');head.appendChild(el('h2',null,T.icon+' '+T.name));const qb=el('button','btn ghost small','✖ Stop');qb.id='btnGQuit';qb.onclick=openGrammar;head.appendChild(qb);p.appendChild(head);
  const c=el('div','card qcard pop');p.appendChild(c);rDots(c,T.qs.length,GS.i,GS.marks);
  const last=GS.i===T.qs.length-1;
  const finish=(ok,right)=>{GS.marks.push(ok?'ok':'no');if(ok)GS.score++;else GS.wrong.push(right+' – '+q.why);
    const f=rFeedback(c,ok,right,q.why);addSay(f,right,'🔊');
    const nx=el('button','btn sun',last?'See my score 🏁':'Next ➜');nx.id='btnGNext';nx.onclick=()=>{if(last)endGTopic();else{GS.i++;renderGQ();}};c.appendChild(nx);nx.focus();};
  if(q.t==='mc'){
    c.appendChild(el('span','kind grammar','Choose the right words'));c.appendChild(el('p','prompt',q.q));
    const right=q.q.replace('___',q.o[0]);const o=el('div','opts');
    shuffle(q.o).forEach(w=>{const b=el('button','opt',w);b.type='button';if(w===q.o[0])b.dataset.ok='1';
      b.onclick=()=>{o.querySelectorAll('button').forEach(x=>{x.disabled=true;if(x.dataset.ok)x.classList.add('right');});if(w!==q.o[0])b.classList.add('wrong');finish(w===q.o[0],right);};o.appendChild(b);});
    c.appendChild(o);
  }else if(q.t==='pick'){
    c.appendChild(el('span','kind grammar','Which sentence is right?'));c.appendChild(el('p','prompt','Which sentence is right?'));
    const o=el('div','olist');shuffle(q.o.map((s,i)=>[s,i])).forEach(([s,i],j)=>{const b=el('button','oitem');b.type='button';if(i===q.a)b.dataset.ok='1';
      b.appendChild(el('span','plet','AB'[j]));b.appendChild(el('span',null,s));
      b.onclick=()=>{o.querySelectorAll('button').forEach(x=>{x.disabled=true;if(x.dataset.ok)x.classList.add('right');});if(i!==q.a)b.classList.add('wrong');finish(i===q.a,q.o[q.a]);};o.appendChild(b);});
    c.appendChild(o);
  }else{
    c.appendChild(el('span','kind order','Put the words in order'));c.appendChild(el('p','prompt','Put the words in the right order.'));
    c.appendChild(el('p','sub','Tap a word to add it. Tap it again to take it back.'));
    const answer=q.c.join(' ')+q.end;let placed=[];const line=el('div','line');const bank=el('div','bank');
    let pool=shuffle(q.c.map((w,i)=>({w,i})));if(pool.every((x,k)=>x.i===k))pool.reverse();
    const chk=el('button','btn','Check ✔');chk.id='btnGCheck';chk.disabled=true;let locked=false;
    const draw=()=>{line.textContent='';bank.textContent='';
      placed.forEach(x=>{const b=el('button','word',x.w);b.disabled=locked;b.onclick=()=>{placed=placed.filter(y=>y!==x);draw();};line.appendChild(b);});
      pool.filter(x=>!placed.includes(x)).forEach(x=>{const b=el('button','word',x.w);b.dataset.i=x.i;b.disabled=locked;b.onclick=()=>{placed.push(x);draw();};bank.appendChild(b);});
      chk.disabled=locked||placed.length!==pool.length;};
    chk.onclick=()=>{locked=true;draw();chk.remove();finish(placed.map(x=>x.w).join(' ')===q.c.join(' '),answer);};
    c.append(line,bank,chk);draw();
  }
}
function endGTopic(){
  const {T,score,wrong}=GS,max=T.qs.length;
  save.grammarLog=save.grammarLog||[];save.grammarLog.push({d:today(),topic:T.id,score,max});if(save.grammarLog.length>200)save.grammarLog=save.grammarLog.slice(-200);
  logDay('g');persist();
  const p=$('grammarBody');p.textContent='';const c=el('div','card center');p.appendChild(c);
  c.appendChild(el('div','big',T.icon)).style.fontSize='56px';c.appendChild(el('h2',null,T.name)).style.fontSize='28px';
  const sc=el('div','score',score+' / '+max);sc.id='gscore';c.appendChild(sc);
  if(wrong.length){const rv=el('div','review');rv.appendChild(el('b',null,'📒 Read these again:'));const ul=el('ul');wrong.forEach(w=>ul.appendChild(el('li',null,w)));rv.appendChild(ul);c.appendChild(rv);}
  const tip=el('div','tipcard');tip.style.textAlign='left';tip.appendChild(el('b',null,'👩‍🏫 Cô Dương:'));
  tip.appendChild(el('span',null,score>=5?'Giỏi lắm! Con đã nắm được chủ đề này.':'Con đọc lại phần giải thích và các câu ở trên, rồi ngày mai làm lại chủ đề này nhé.'));c.appendChild(tip);
  const done=new Set((save.grammarLog||[]).map(x=>x.topic));if(GRAMMAR.every(t=>done.has(t.id))){const b=award('grammar');if(b){renderHud();feedback(c,'good','🧩 New badge: '+b.name+'!',null);}}
  const r=el('div','row');r.style.justifyContent='center';
  const again=el('button','btn ghost','↻ Try again');again.onclick=()=>{GS={T,i:0,score:0,marks:[],wrong:[]};renderGQ();};
  const menu=el('button','btn sun','🧩 Grammar topics');menu.id='btnGMenu';menu.onclick=openGrammar;r.append(menu,again);c.appendChild(r);GS=null;
}
$('btnGrammar').onclick=openGrammar;
renderHud();
