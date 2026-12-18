/* ---------- LISTENING PRACTICE: follows the A2 Flyers Listening format in the Cambridge Handbook for Teachers (2024):
   5 parts x 5 questions, each recording heard two times. Dialogues are read aloud by the browser's voices.
   All dialogues, pictures and questions are our own practice items, not a real test. ---------- */
const L_PARTS={1:'Names and people',2:'Listen and write',3:'Match the pictures',4:'Tick the picture',5:'Colour and write'};
const L_TIPS={
 1:'Phần 1 – Nối tên với người trong tranh. Trước khi nghe, con nhìn kỹ từng người: đang làm gì, cầm gì, ở đâu. Có một tên thừa không dùng. Lưu ý: Alex, Kim, Pat, Sam có thể là tên con trai hoặc con gái.',
 2:'Phần 2 – Nghe và viết. Mỗi chỗ trống con viết một từ hoặc một số. Tên riêng sẽ được đánh vần, con viết đúng từng chữ cái. Nghe kỹ các số dễ nhầm như fifteen (15) và fifty (50).',
 3:'Phần 3 – Nối đồ vật với tranh bằng chữ cái. Người nói sẽ nhắc cả những tranh SAI, nên đừng chọn ngay tranh đầu tiên con nghe thấy. Có hai tranh thừa.',
 4:'Phần 4 – Chọn tranh đúng. Mỗi câu là một đoạn hội thoại riêng. Nghe hết cả đoạn rồi mới chọn, vì đáp án đúng không phải lúc nào cũng nằm ở cuối.',
 5:'Phần 5 – Tô màu và viết. Chỉ tô đúng thứ được yêu cầu, không tô thêm. Nghe kỹ vị trí (on, next to, in) và kích thước (big, small) để biết phải tô cái nào. Có hai chỗ phải viết từ.'
};
const L_COLOURS=[['black','#222'],['blue','#2f6fe0'],['brown','#8a5a2b'],['green','#2fa84f'],['grey','#9aa3ad'],['orange','#ff8a1f'],['pink','#ff7eb6'],['purple','#8e4fd1'],['red','#e5383b'],['yellow','#ffd21f']];
const LISTEN_TESTS=[
{id:'A',name:'Test A',icon:'🎪',
 p1:{title:'The summer festival',instr:'Listen and draw lines. There is one example.',
  people:[['A','👧🎈'],['B','👦📷'],['C','👩🍦'],['D','👨🥁'],['E','👧🪁'],['F','👴🐕'],['G','👧🍉']],
  names:['Sarah','Harry','Holly','William','Robert','Katy','Emma'],example:['Sarah','A'],
  answers:{Harry:'B',Holly:'E',William:'F',Robert:'D',Katy:'G'},
  script:[['G','This is a photo of the summer festival in our town.'],['M','It looks fun! Who is the girl with the balloon?'],['G','That is Sarah. She is my best friend.'],
   ['M','And who is the boy with the camera?'],['G','That is Harry. He wants to be a photographer one day.'],
   ['M','Is the girl with the kite your cousin?'],['G','No. My cousin is Emma, but she is not in the photo. The girl with the kite is Holly.'],
   ['G','Can you see the old man with the dog? That is William. He lives next to us.'],['M','Oh yes. He looks very kind.'],
   ['M','Who is playing the drum?'],['G','That is Robert. He plays in a rock band on Saturdays.'],
   ['M','And who is the girl eating a watermelon?'],['G','That is Katy. She loves fruit, especially watermelon!']]},
 p2:{title:'The Art Club',instr:'Listen and write. There is one example.',example:['Day:','Saturday'],
  rows:[{label:'Starts at:',acc:['10.30','10:30','half past ten','1030']},
   {label:'Teacher’s name: Mrs',acc:['parker'],spelled:true},
   {label:'This month, children paint:',acc:['animals','animal','pictures of animals']},
   {label:'Children must bring: an old',acc:['shirt']},
   {label:'Price: £',acc:['5','five']}],
  script:[['B','Mum, can I join the art club?'],['W','Which art club?'],['B','The one at the library. It is on Saturdays.'],
   ['W','OK. What time does it start?'],['B','At half past ten. And it finishes at twelve o’clock.'],
   ['W','Who is the teacher?'],['B','Mrs Parker.'],['W','How do you spell that?'],['B','P, A, R, K, E, R.'],
   ['W','What do the children paint?'],['B','Last month they painted the sea. This month they are painting animals.'],
   ['W','Do you need to take anything?'],['B','Yes, an old shirt, because the paint can go on your clothes. I don’t need brushes. The club has lots of brushes.'],
   ['W','And how much does it cost?'],['B','Five pounds. Not fifteen. Five!'],['W','That’s fine. You can go.']]},
 p3:{q:'Where did Aunt Sally buy each of these things?',instr:'Listen and write a letter in each box. There is one example.',
  items:[['hat','👒','F',true],['necklace','📿','G'],['honey','🍯','C'],['dictionary','📕','E'],['violin','🎻','H'],['sunglasses','🕶️','D']],
  places:[['A','🏟️','stadium'],['B','🏛️','museum'],['C','🏨','hotel'],['D','✈️','airport'],['E','🚉','station'],['F','🎪','festival'],['G','🏰','castle'],['H','🚢','ship']],
  script:[['B','Aunt Sally, you have got lots of new things!'],['W','Yes, I went on holiday. I bought this hat at a festival.'],
   ['B','What about this necklace? Did you buy it at the airport?'],['W','No, the shops at the airport were too expensive. I got it at the castle. There was a small shop there.'],
   ['B','And this honey?'],['W','That was from the hotel. They make it there. It is delicious!'],
   ['B','Did you buy the dictionary at the museum?'],['W','I wanted to, but the museum shop was closed. I bought it at the station, before I got on the train.'],
   ['B','Is this violin yours?'],['W','Yes! I saw it on the ship. A man was playing it, and he sold it to me.'],
   ['B','And the sunglasses?'],['W','Those were from the airport. It was very sunny when I arrived!']]},
 p4:{instr:'Listen and tick the box.',qs:[
  {q:'What did Jack do last weekend?',opts:[['🏊','swimming'],['🚴','cycling'],['⛳','golf']],a:2,
   script:[['W','Did you go swimming last weekend, Jack?'],['B','No, the pool was closed. I wanted to ride my bike, but it was raining on Saturday.'],['W','Oh no. What did you do on Sunday?'],['B','I played golf with Grandpa. It was great!']]},
  {q:'What time does the film start?',opts:[['🕕','6:00'],['🕡','6:30'],['🕖','7:00']],a:1,
   script:[['G','Dad, does the film start at six o’clock?'],['M','No, it starts at half past six. We need to leave home at six.'],['G','OK. And it finishes at about eight?'],['M','Yes, that’s right.']]},
  {q:'Where is Katy’s diary?',opts:[['🎒','in the backpack'],['🛋️','on the sofa'],['📚','on the shelf']],a:1,
   script:[['G','Mum, I can’t find my diary. Is it in my backpack?'],['W','No, I looked there. Did you put it on the shelf?'],['G','No, it isn’t there… Oh, here it is! It’s under the cushion on the sofa.'],['W','Good!']]},
  {q:'What is Harry going to be in the school play?',opts:[['🤴','king'],['👨‍🚀','astronaut'],['🧑‍🚒','fire fighter']],a:1,
   script:[['W','Are you going to be the king in the school play, Harry?'],['B','No, Robert is going to be the king.'],['W','So what are you going to be?'],['B','I wanted to be a fire fighter, but my teacher said I’m going to be an astronaut!']]},
  {q:'What is the weather going to be like tomorrow?',opts:[['☀️','sunny'],['🌫️','foggy'],['⛈️','stormy']],a:2,
   script:[['M','Shall we have a picnic tomorrow? It’s sunny today.'],['G','But Dad, the man on TV said there’s going to be a storm tomorrow.'],['M','Oh no! In the morning it’s going to be foggy too.'],['G','Let’s have the picnic on Sunday, then.']]}]},
 p5:{title:'At the beach',instr:'Listen and colour and write. There is one example.',
  objs:[{id:'house',e:'🏠',x:12,y:30,s:64},{id:'sign',e:'🪧',x:30,y:18,s:40,w:true,label:'the sign'},
   {id:'birdSky',e:'🐦',x:52,y:12,s:34},{id:'boat',e:'⛵',x:72,y:46,s:70,w:true,label:'the boat'},{id:'birdBoat',e:'🐦',x:80,y:26,s:30},
   {id:'umbBig',e:'⛱️',x:16,y:70,s:72},{id:'umbSmall',e:'⛱️',x:42,y:74,s:38},{id:'crab',e:'🦀',x:30,y:88,s:36},
   {id:'rock',e:'🪨',x:62,y:84,s:44},{id:'fishRock',e:'🐟',x:74,y:86,s:32},{id:'fishBoat',e:'🐟',x:92,y:64,s:32}],
  example:['crab','red'],targets:{birdBoat:'yellow',umbSmall:'purple',fishRock:'green'},writes:{boat:['sam'],sign:['cafe','café']},
  names:{birdBoat:'the bird on the boat',umbSmall:'the small umbrella',fishRock:'the fish next to the rock',boat:'the boat',sign:'the sign on the house'},
  script:[['W','Look at this picture of the beach. Would you like to colour it?'],['B','Yes, please! Can I colour the crab?'],['W','Yes. Colour it red.'],
   ['W','Now, can you see the two birds?'],['B','Yes. One is flying and one is standing on the boat.'],['W','Colour the one on the boat. Make it yellow.'],['B','OK.'],
   ['W','Now I’d like you to write something.'],['B','Where?'],['W','On the boat. Write the boat’s name. It’s Sam. S, A, M.'],['B','OK. I’ve done that.'],
   ['W','Next, find the two umbrellas.'],['B','The big one and the small one?'],['W','Yes. Colour the small one purple.'],
   ['W','Now look at the fish. There are two.'],['B','One is next to the boat, and one is next to the rock.'],['W','Colour the fish next to the rock green.'],
   ['W','And last, can you see the sign on the house?'],['B','Yes. It hasn’t got any words on it.'],['W','Write “café” on it.'],['B','OK. That looks great!']]}},
{id:'B',name:'Test B',icon:'🏫',
 p1:{title:'The school sports day',instr:'Listen and draw lines. There is one example.',
  people:[['A','👦⚽'],['B','👧🏐'],['C','👨🎸'],['D','👩📷'],['E','👦🍦'],['F','👵🧶'],['G','👦📖']],
  names:['Michael','Sophia','George','Helen','David','Betty','Oliver'],example:['Michael','A'],
  answers:{Sophia:'B',Helen:'D',George:'G',David:'C',Betty:'F'},
  script:[['W','What a lovely photo of your school sports day!'],['B','Thanks. Can you see the boy with the football? That is Michael. He is in my class.'],
   ['W','Who is the girl playing volleyball?'],['B','That is Sophia. She is in the volleyball team. She is very good.'],
   ['W','And the woman with the camera?'],['B','That is Helen. She is a photographer, and she is Sophia’s mum.'],
   ['W','Is your brother Oliver in the photo?'],['B','No, he wasn’t there. He was ill. But you can see George. He is the boy who is reading a book.'],
   ['W','Reading a book at a sports day?'],['B','Yes! He doesn’t like sport.'],
   ['W','Who is the man playing the guitar?'],['B','That is David. He is our music teacher.'],
   ['W','And the old woman? Is that your grandma?'],['B','No, my grandma lives in London. That is Betty. She lives next to the school, and she came to watch.']]},
 p2:{title:'The swimming competition',instr:'Listen and write. There is one example.',example:['Day:','Friday'],
  rows:[{label:'Starts at:',acc:['9.15','9:15','quarter past nine','915']},
   {label:'Coach’s name: Mr',acc:['taylor'],spelled:true},
   {label:'Number of children in the team:',acc:['12','twelve']},
   {label:'Children must bring: a',acc:['towel']},
   {label:'After the race, everyone eats:',acc:['pizza']}],
  script:[['G','Dad, I am in the swimming competition next week!'],['M','That’s great! When is it?'],['G','It is on Friday.'],
   ['M','What time does it start?'],['G','At quarter past nine. Not quarter to nine. Quarter past.'],
   ['M','OK. Who is your coach?'],['G','Mr Taylor.'],['M','How do you spell that?'],['G','T, A, Y, L, O, R.'],
   ['M','How many children are in your team?'],['G','There are twenty children in the swimming club, but only twelve are in the team.'],
   ['M','Do you need to take anything?'],['G','Yes, a towel. I don’t need to take a swimsuit, because I always have one in my bag.'],
   ['M','And is there any food?'],['G','Yes! After the race, everyone eats pizza together.']]},
 p3:{q:'What did each child get for their birthday?',instr:'Listen and write a letter in each box. There is one example.',
  items:[['Harry','👦','E',true],['Emma','👧','H'],['Frank','👦','D'],['Holly','👧','A'],['Richard','👦','F'],['Sarah','👧','G']],
  places:[['A','🎻','violin'],['B','⛸️','ice skates'],['C','🪁','kite'],['D','📷','camera'],['E','🚲','bicycle'],['F','🧩','puzzle'],['G','🎒','backpack'],['H','♟️','chess']],
  script:[['W','Did your friends have birthdays this month?'],['G','Yes, lots of them! Harry got a new bicycle. He rides it to school every day.'],
   ['W','And Emma?'],['G','Emma wanted some ice skates, but her parents gave her a chess game. She plays it with her grandpa.'],
   ['W','What about Frank?'],['G','Frank got a camera. He wants to be a photographer.'],
   ['W','Did Holly get a camera too?'],['G','No. Holly got a violin. She has lessons on Saturdays.'],
   ['W','And Richard?'],['G','His uncle gave him a kite, but it broke on the first day! His best present was a puzzle. It has got a thousand pieces!'],
   ['W','Wow! And what did Sarah get?'],['G','A new backpack. It is purple, her favourite colour.']]},
 p4:{instr:'Listen and tick the box.',qs:[
  {q:'Which subject does Michael like best?',opts:[['🔬','science'],['🗺️','geography'],['➗','maths']],a:0,
   script:[['W','Is maths your favourite subject, Michael?'],['B','No, it’s too difficult for me. I like geography.'],['W','Is that your favourite?'],['B','No, my favourite is science. We learn about planets and insects.']]},
  {q:'How did Sophia get to school today?',opts:[['🚌','bus'],['🚕','taxi'],['🚲','bicycle']],a:1,
   script:[['G','I usually go to school by bus, but today the bus was late.'],['M','Did you ride your bicycle?'],['G','No, it has a broken wheel. Mum took me in a taxi.']]},
  {q:'What is Oliver going to do on Saturday?',opts:[['🏕️','camping'],['🏊','swimming'],['🏛️','museum']],a:2,
   script:[['M','Are you going camping on Saturday, Oliver?'],['B','We wanted to, but it’s going to rain. So we’re going to visit the museum.'],['M','And on Sunday?'],['B','Maybe we’re going to go swimming.']]},
  {q:'Where did Grandma find her glasses?',opts:[['🧊','in the fridge'],['🛁','in the bathroom'],['🚗','in the car']],a:0,
   script:[['W','I can’t find my glasses anywhere!'],['B','Did you leave them in the car, Grandma?'],['W','No, I looked there. And they aren’t in the bathroom.'],['B','Look! They’re in the fridge, next to the milk!'],['W','Oh dear! I put them there when I got the milk.']]},
  {q:'How much was Katy’s new umbrella?',opts:[['🏷️','£8'],['🏷️','£18'],['🏷️','£80']],a:1,
   script:[['M','What a lovely umbrella, Katy! Was it expensive?'],['G','Not really. The red one was eight pounds, but I liked this one better.'],['M','How much was it?'],['G','It was eighteen pounds.']]}]},
 p5:{title:'In the park',instr:'Listen and colour and write. There is one example.',bg:'linear-gradient(#bfe9fb 0%,#e6f7fd 50%,#8fd47a 51%,#5fb85a 100%)',
  objs:[{id:'tree',e:'🌳',x:20,y:34,s:110},{id:'birdTree',e:'🐦',x:26,y:24,s:28},{id:'kite',e:'🪁',x:66,y:14,s:52,w:true,label:'the kite'},
   {id:'boy',e:'👦',x:60,y:60,s:44},{id:'sign',e:'🪧',x:88,y:40,s:46,w:true,label:'the sign'},{id:'birdGrass',e:'🐦',x:72,y:72,s:28},
   {id:'flowerTree',e:'🌷',x:8,y:66,s:34},{id:'dogBig',e:'🐕',x:36,y:76,s:66},{id:'ball',e:'⚽',x:52,y:86,s:30},
   {id:'dogSmall',e:'🐕',x:84,y:84,s:32},{id:'flowerDog',e:'🌷',x:94,y:74,s:30}],
  example:['ball','red'],targets:{birdTree:'blue',dogSmall:'brown',flowerDog:'pink'},writes:{kite:['tom'],sign:['park']},
  names:{birdTree:'the bird in the tree',dogSmall:'the small dog',flowerDog:'the flower next to the small dog',kite:'the kite',sign:'the sign'},
  script:[['W','Here is a picture of the park. Let’s colour it.'],['G','OK. What shall I colour first?'],['W','Can you see the ball? Colour it red.'],
   ['W','Now look at the birds.'],['G','There’s one in the tree, and one on the grass.'],['W','Colour the bird in the tree blue.'],
   ['W','Now, there are two dogs.'],['G','A big one and a small one.'],['W','Colour the small dog brown.'],['G','OK.'],
   ['W','Now I’d like you to write a name.'],['G','Where?'],['W','On the kite. The boy who is flying it is called Tom. Write Tom.'],['G','T, O, M?'],['W','That’s right.'],
   ['W','Can you see the flowers?'],['G','Yes. One is next to the tree, and one is next to the small dog.'],['W','Colour the flower next to the dog pink.'],
   ['W','Last thing. Write “park” on the sign.'],['G','OK. Now it’s finished!']]}}
];
const L_BADGE={id:'listener',icon:'🎧',name:'Super Listener',how:'Finish all 5 listening parts'};
ALL_BADGES.push(L_BADGE);

/* --- voices: two or more speakers, told apart by voice and pitch --- */
const LV={man:null,woman:null,ready:false};
function lPick(){try{const vs=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));if(!vs.length)return;
  const male=/daniel|arthur|\bmale|fred|\balex\b|\btom\b|oliver|george|rishi|aaron|james|david|mark|guy|ryan|thomas/i,female=/female|serena|kate|samantha|karen|moira|martha|tessa|susan|zira|hazel|libby|sonia|victoria|allison|\bava\b|fiona|emma|amy|catherine/i;
  const pref=v=>(/en[-_]GB/i.test(v.lang)?2:0)+(/google|natural|enhanced|premium/i.test(v.name)?1:0);const best=a=>a.sort((x,y)=>pref(y)-pref(x))[0]||null;
  LV.woman=best(vs.filter(v=>female.test(v.name)))||VOICE||vs[0];
  LV.man=best(vs.filter(v=>male.test(v.name)&&!/female/i.test(v.name)))||vs.find(v=>v!==LV.woman)||LV.woman;
  if(typeof VSET!=='undefined'){const m=vs.find(v=>v.name===VSET.main),s2=vs.find(v=>v.name===VSET.second);if(m)LV.woman=m;if(s2)LV.man=s2;}
  LV.ready=true;}catch(e){}}
if(canSpeak){lPick();try{speechSynthesis.addEventListener('voiceschanged',lPick);}catch(e){}}
function lSpeaker(s){const two=LV.man&&LV.woman&&LV.man!==LV.woman;
  return {M:{v:LV.man,p:two?0.95:0.7},W:{v:LV.woman,p:1},G:{v:LV.woman,p:two?1.35:1.4,r:1.05},B:{v:two?LV.man:LV.woman,p:two?1.45:1.2,r:1.05}}[s]||{v:LV.woman,p:1};}
let lToken=null;
function lStop(){lToken=null;try{if(canSpeak)speechSynthesis.cancel();}catch(e){}}
/* Plays the lines in order, starting at line `from`. onLine(i) fires as each line starts; onDone when the last line ends.
   Lines are queued one by one, so pause = stop and remember the line; continue = start again at that line. This works the
   same on every browser (speechSynthesis.pause() does not work with some online voices). */
function playScript(lines,onDone,from,onLine){
  if(!canSpeak){if(onDone)onDone(false);return;}
  lStop();if(!LV.ready)lPick();const token={};lToken=token;from=from||0;
  lines.forEach(([s,t],i)=>{if(i<from)return;const u=new SpeechSynthesisUtterance(cleanSpeech(t));const c=lSpeaker(s);
    if(c.v){u.voice=c.v;u.lang=c.v.lang;}else u.lang='en-GB';u.pitch=c.p;u.rate=(slow?0.7:0.9)*(c.r||1);
    u.onstart=()=>{if(lToken===token&&onLine)onLine(i);};
    if(i===lines.length-1)u.onend=()=>{if(lToken===token){lToken=null;if(onDone)onDone(true);}};
    speechSynthesis.speak(u);});
}
const L_WHO={M:'Man',W:'Woman',G:'Girl',B:'Boy'};

/* --- shared pieces --- */
let lActive=null;
function audioBox(parent,lines){
  const st={plays:0,pos:0,state:'idle'};const box=el('div','abox');
  if(!canSpeak){box.appendChild(el('p','sub','This browser cannot read aloud. Read the conversation instead:'));box.appendChild(scriptView(lines,true));parent.appendChild(box);return st;}
  const main=el('button','btn lplay');main.type='button';
  const back=el('button','btn ghost small','⏮ Back');back.type='button';back.classList.add('lback');
  const again=el('button','btn ghost small','↺ From the start');again.type='button';again.classList.add('lagain');
  const where=el('span','sub lwhere');const info=el('span','sub');
  const ctl={pauseUI(){if(st.state==='playing'){st.state='paused';upd();}}};
  const upd=()=>{
    main.textContent=st.state==='playing'?'⏸ Pause':st.state==='paused'?'▶ Continue':st.plays===0?'▶ Listen':st.plays===1?'▶ Listen again':'🔁 One more time (practice)';
    main.classList.toggle('on',st.state==='playing');
    back.hidden=again.hidden=st.state==='idle';
    where.textContent=st.state==='idle'?'':'Sentence '+(st.pos+1)+' of '+lines.length+(st.state==='paused'?' · paused':'');
    info.textContent=st.state==='paused'?'Choose your answer, then press Continue. (In the real test the recording does not stop.)':st.plays>=2?'In the test you hear it two times. Now answer!':'You will hear it two times. ('+st.plays+'/2)';
  };
  const play=from=>{if(lActive&&lActive!==ctl)lActive.pauseUI();lActive=ctl;st.state='playing';st.pos=from;upd();
    playScript(lines,ok=>{st.state='idle';st.pos=0;if(ok)st.plays++;upd();},from,i=>{st.pos=i;upd();});};
  main.onclick=()=>{if(st.state==='playing'){lStop();st.state='paused';upd();}else if(st.state==='paused')play(st.pos);else play(0);};
  back.onclick=()=>play(Math.max(0,st.pos-1));
  again.onclick=()=>play(0);
  upd();const row=el('div','abtns');row.append(main,back,again);box.append(row,where,info);parent.appendChild(box);return st;
}
function scriptView(lines,open){
  const d=el('details','script');if(open)d.open=true;d.appendChild(el('summary',null,'📜 Read what they said'));
  lines.forEach(([s,t])=>{const r=el('div','sline');r.appendChild(el('b',null,(L_WHO[s]||s)+': '));r.appendChild(el('span',null,t));
    if(canSpeak){const sb=el('button','say','🔊');sb.type='button';sb.onclick=()=>playScript([[s,t]]);r.appendChild(sb);}d.appendChild(r);});
  return d;
}
function letterSelect(letters,id,blank){const s=el('select','lsel');s.id=id;s.appendChild(new Option(blank||'?',''));letters.forEach(x=>s.appendChild(new Option(x,x)));return s;}
function norm(s){return String(s||'').toLowerCase().replace(/[’']/g,"'").replace(/£/g,'').replace(/\s+/g,' ').replace(/[.,!?]+$/,'').trim();}
function lev(a,b){const m=a.length,n=b.length,d=Array.from({length:m+1},(_,i)=>[i].concat(Array(n).fill(0)));for(let j=1;j<=n;j++)d[0][j]=j;
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n];}

/* --- the five parts: each returns {check():{score,max,lines:[[ok,text]]}, script} --- */
/* Letters and option order are shuffled on every attempt, so the child must listen rather than remember "the answer is G".
   data-orig keeps the letter from the data, for the smoke test. */
function relabel(items){const map={};const out=shuffle(items).map((it,i)=>{const d=String.fromCharCode(65+i);map[it[0]]=d;return {d,orig:it[0],rest:it.slice(1)};});return {out,map};}
function lPart1(card,P){
  const R=relabel(P.people);
  const g=el('div','people');R.out.forEach(x=>{const c=el('div','pcard');c.dataset.orig=x.orig;c.appendChild(el('span','plet',x.d));c.appendChild(el('span','pem',x.rest[0]));g.appendChild(c);});card.appendChild(g);
  const list=el('div','lrows');const letters=R.out.map(x=>x.d);const sels={};
  [P.example[0]].concat(shuffle(P.names.filter(n=>n!==P.example[0]))).forEach(n=>{const r=el('div','lrow');r.appendChild(el('b',null,n));
    if(n===P.example[0]){const ex=el('span','exans',R.map[P.example[1]]+' (example)');r.appendChild(ex);}else{const s=letterSelect(letters,'p1-'+n,'—');sels[n]=s;r.appendChild(s);}
    list.appendChild(r);});
  card.appendChild(el('p','sub','Choose the letter of each person. One name has no person.'));card.appendChild(list);
  return {check(){const lines=[];let sc=0;Object.keys(P.answers).forEach(n=>{const a=R.map[P.answers[n]];const ok=sels[n].value===a;if(ok)sc++;lines.push([ok,n+' → '+a+(ok?'':' (you chose '+(sels[n].value||'nothing')+')')]);});
    const extra=P.names.find(n=>!(n in P.answers)&&n!==P.example[0]);if(extra&&sels[extra].value)lines.push([false,extra+' is not in the picture. Leave it with no letter.']);
    Object.values(sels).forEach(s=>s.disabled=true);return {score:sc,max:5,lines};}};
}
function lPart2(card,P){
  const f=el('div','form2');f.appendChild(el('h4',null,'📝 '+P.title));
  const ex=el('div','frow');ex.appendChild(el('span','flab',P.example[0]));ex.appendChild(el('span','fex',P.example[1]));f.appendChild(ex);
  const ins=P.rows.map((r,i)=>{const row=el('div','frow');row.appendChild(el('span','flab',(i+1)+'. '+r.label));const inp=el('input','fin');inp.id='p2-'+i;inp.autocomplete='off';inp.setAttribute('autocapitalize','off');inp.setAttribute('aria-label',r.label);row.appendChild(inp);f.appendChild(row);return inp;});
  card.appendChild(f);
  return {check(){const lines=[];let sc=0;P.rows.forEach((r,i)=>{const v=norm(ins[i].value);const ok=r.acc.some(a=>norm(a)===v)||(!r.spelled&&v.length>=5&&r.acc.some(a=>a.length>=5&&lev(norm(a),v)<=1));
    if(ok)sc++;ins[i].disabled=true;ins[i].classList.add(ok?'okc':'noc');lines.push([ok,(i+1)+'. '+r.label+' '+r.acc[0]+(ok?'':' (you wrote "'+(ins[i].value||'')+'")')]);});return {score:sc,max:5,lines};}};
}
function lPart3(card,P){
  card.appendChild(el('p','prompt',P.q));
  const R=relabel(P.places);
  const g=el('div','places');R.out.forEach(x=>{const c=el('div','pcard');c.dataset.orig=x.orig;c.appendChild(el('span','plet',x.d));c.appendChild(el('span','pem',x.rest[0]));c.appendChild(el('small',null,x.rest[1]));g.appendChild(c);});card.appendChild(g);
  const list=el('div','lrows');const letters=R.out.map(x=>x.d);const sels={};
  P.items.filter(x=>x[3]).concat(shuffle(P.items.filter(x=>!x[3]))).forEach(([w,e,a,isEx])=>{const r=el('div','lrow');r.appendChild(el('span','iem',e));r.appendChild(el('b',null,w));
    if(isEx)r.appendChild(el('span','exans',R.map[a]+' (example)'));else{const s=letterSelect(letters,'p3-'+w);sels[w]=s;r.appendChild(s);}list.appendChild(r);});
  card.appendChild(list);
  return {check(){const lines=[];let sc=0;P.items.filter(x=>!x[3]).forEach(([w,,a])=>{const d=R.map[a];const ok=sels[w].value===d;if(ok)sc++;sels[w].disabled=true;
    const pl=P.places.find(p=>p[0]===a);lines.push([ok,w+' → '+d+' ('+pl[2]+')'+(ok?'':' (you chose '+(sels[w].value||'nothing')+')')]);});return {score:sc,max:5,lines};}};
}
function lPart4(card,P){
  const picks=[],orders=[];
  P.qs.forEach((q,i)=>{const b=el('div','q4');b.appendChild(el('p','prompt',(i+1)+'. '+q.q));audioBox(b,q.script);
    const order=shuffle([0,1,2]);orders[i]=order;
    const o=el('div','opts3');picks[i]=-1;order.forEach((k,j)=>{const [e,l]=q.opts[k];const x=el('button','opt3');x.type='button';x.id='p4-'+i+'-'+j;x.dataset.q=i;x.dataset.orig=k;
      x.appendChild(el('span','plet','ABC'[j]));x.appendChild(el('span','pem',e));x.appendChild(el('small',null,l));
      x.onclick=()=>{picks[i]=k;o.querySelectorAll('.opt3').forEach(y=>y.classList.toggle('sel',y===x));};o.appendChild(x);});
    b.appendChild(o);b.appendChild(scriptView(q.script)).hidden=true;card.appendChild(b);});
  return {perQuestionAudio:true,check(){const lines=[];let sc=0;P.qs.forEach((q,i)=>{const ok=picks[i]===q.a;if(ok)sc++;
    card.querySelectorAll('.q4')[i].querySelectorAll('.opt3').forEach(y=>{y.disabled=true;const k=+y.dataset.orig;if(k===q.a)y.classList.add('right');else if(k===picks[i])y.classList.add('wrong');});
    card.querySelectorAll('.q4')[i].querySelector('.script').hidden=false;
    lines.push([ok,(i+1)+'. '+q.q+' → '+'ABC'[orders[i].indexOf(q.a)]+' ('+q.opts[q.a][1]+')']);});return {score:sc,max:5,lines};}};
}
function lPart5(card,P){
  const state={col:{},wr:{}};state.col[P.example[0]]=P.example[1];let tool='red';
  const pal=el('div','palette');
  L_COLOURS.forEach(([n,c])=>{const s=el('button','swatch');s.type='button';s.style.background=c;s.title=n;s.setAttribute('aria-label',n);s.id='col-'+n;s.onclick=()=>{tool=n;mark();};pal.appendChild(s);});
  const wb=el('button','swatch wtool','✏️');wb.type='button';wb.id='col-write';wb.setAttribute('aria-label','write');wb.onclick=()=>{tool='write';mark();};pal.appendChild(wb);
  const tl=el('span','sub');pal.appendChild(tl);
  const mark=()=>{pal.querySelectorAll('.swatch').forEach(s=>s.classList.toggle('sel',s.title===tool||(tool==='write'&&s===wb)));tl.textContent=tool==='write'?'Tap where you want to write.':'Colour: '+tool;};
  card.appendChild(el('p','sub','Tap a colour, then tap something in the picture. Tap ✏️ to write a word.'));card.appendChild(pal);
  const sc=el('div','scene5');const nodes={};if(P.bg)sc.style.background=P.bg;
  P.objs.forEach(o=>{const b=el('button','obj');b.type='button';b.id='o-'+o.id;b.style.left=o.x+'%';b.style.top=o.y+'%';b.style.fontSize=o.s+'px';b.setAttribute('aria-label',o.label||o.id);
    b.appendChild(el('span','oe',o.e));const w=el('span','owr');b.appendChild(w);nodes[o.id]={b,w};
    b.onclick=()=>{if(o.id===P.example[0])return;if(tool==='write'){if(!o.w){tl.textContent='You can’t write there. Try another place.';return;}openWrite(o);}else{state.col[o.id]=state.col[o.id]===tool?null:tool;draw();}};sc.appendChild(b);});
  card.appendChild(sc);
  const wrow=el('div','wrow');wrow.hidden=true;card.appendChild(wrow);
  function openWrite(o){wrow.hidden=false;wrow.textContent='';wrow.appendChild(el('span',null,'✏️ Write on '+(o.label||o.id)+':'));const inp=el('input','fin');inp.id='w-'+o.id;inp.value=state.wr[o.id]||'';inp.setAttribute('autocapitalize','off');
    const ok=el('button','btn small','OK');ok.id='w-ok';const done=()=>{state.wr[o.id]=inp.value.trim();wrow.hidden=true;draw();};ok.onclick=done;inp.onkeydown=e=>{if(e.key==='Enter')done();};wrow.append(inp,ok);inp.focus();}
  function draw(){P.objs.forEach(o=>{const n=nodes[o.id];const c=state.col[o.id];const hex=c&&L_COLOURS.find(x=>x[0]===c)[1];n.b.style.background=hex?hex:'transparent';n.b.classList.toggle('coloured',!!hex);n.w.textContent=state.wr[o.id]||'';});}
  mark();draw();
  return {check(){const lines=[];let s=0;
    Object.entries(P.targets).forEach(([id,c])=>{const ok=state.col[id]===c;if(ok)s++;lines.push([ok,'Colour '+P.names[id]+' '+c+(ok?'':' (you: '+(state.col[id]||'not coloured')+')')]);});
    Object.entries(P.writes).forEach(([id,acc])=>{const v=norm(state.wr[id]);const ok=acc.some(a=>norm(a)===v);if(ok)s++;lines.push([ok,'Write "'+acc[0]+'" on '+P.names[id]+(ok?'':' (you wrote "'+(state.wr[id]||'')+'")')]);});
    const extra=Object.keys(state.col).filter(id=>state.col[id]&&id!==P.example[0]&&!(id in P.targets));
    if(extra.length)lines.push([false,'Only colour what you hear. You also coloured: '+extra.map(id=>(P.objs.find(o=>o.id===id).label||id)).join(', ')+'.']);
    pal.querySelectorAll('button').forEach(b=>b.disabled=true);sc.querySelectorAll('button').forEach(b=>b.disabled=true);return {score:s,max:5,lines};}};
}
const L_BUILD={1:lPart1,2:lPart2,3:lPart3,4:lPart4,5:lPart5};

/* --- screens --- */
let LS=null;
function openListen(){
  lStop();LS=null;const p=$('listenBody');p.textContent='';
  p.appendChild(el('h2',null,'🎧 Listening')).style.fontSize='30px';
  p.appendChild(el('p','sub','Practise the 5 parts of the A2 Flyers Listening test. You hear each conversation two times. These are practice questions, not a real Cambridge test.'));
  const tip=el('div','tipcard');tip.appendChild(el('b',null,'👩‍🏫 Cô Dương:'));
  tip.appendChild(el('span',null,'Trước khi bấm nghe, con đọc câu hỏi và nhìn kỹ tranh. Mỗi đoạn con được nghe 2 lần, giống như khi thi. Giọng đọc là giọng máy, chưa tự nhiên bằng băng thi thật, nhưng đủ để con luyện cách làm bài.'));p.appendChild(tip);
  LISTEN_TESTS.forEach(T=>{const c=el('div','card testcard');c.appendChild(el('h3',null,T.icon+' '+T.name)).style.fontSize='24px';
    const full=el('button','btn sun','▶ All 5 parts (about 20 minutes)');full.id='btnLFull'+T.id;full.onclick=()=>startListen(T,[1,2,3,4,5]);c.appendChild(full);
    const r=el('div','row');[1,2,3,4,5].forEach(n=>{const b=el('button','btn ghost small','Part '+n+': '+L_PARTS[n]);b.id='btnLPart'+T.id+n;b.onclick=()=>startListen(T,[n]);r.appendChild(b);});c.appendChild(r);
    const last=(save.listenLog||[]).filter(x=>x.test===T.id).slice(-5).reverse();
    if(last.length){c.appendChild(el('p','sub','Last results: '+last.map(x=>'Part '+x.part+' '+x.score+'/'+x.max).join(' · ')));}
    p.appendChild(c);});
  const r=el('div','row');r.style.justifyContent='center';const mb=el('button','btn','🗺️ Back to the map');mb.id='btnListenMap';mb.onclick=()=>{lStop();show('map');renderMap();};r.appendChild(mb);p.appendChild(r);
  show('listen');
}
function startListen(T,parts){LS={T,parts,i:0,total:0,max:0,res:[]};renderLPart();}
function renderLPart(){
  lStop();const n=LS.parts[LS.i],P=LS.T['p'+n],p=$('listenBody');p.textContent='';
  const head=el('div','playhead');head.appendChild(el('h2',null,'🎧 '+LS.T.name+' · Part '+n));
  const q=el('button','btn ghost small','✖ Stop');q.id='btnListenQuit';q.onclick=openListen;head.appendChild(q);p.appendChild(head);
  if(LS.parts.length>1){const bar=el('div','pbar');const f=el('span');f.style.width=Math.round(LS.i/LS.parts.length*100)+'%';bar.appendChild(f);p.appendChild(bar);}
  const card=el('div','card qcard pop');p.appendChild(card);
  card.appendChild(el('span','kind speak','Part '+n+' · '+L_PARTS[n]+' · 5 questions'));
  const tip=el('details','tipcard tipd');tip.appendChild(el('summary',null,'👩‍🏫 Mẹo của Cô Dương'));tip.appendChild(el('span',null,L_TIPS[n]));if(LS.i===0||LS.parts.length===1)tip.open=true;card.appendChild(tip);
  card.appendChild(el('p','prompt',P.instr));
  if(n!==4)audioBox(card,P.script);
  const part=L_BUILD[n](card,P);
  const chk=el('button','btn sun','✔ Check my answers');chk.id='btnLCheck';card.appendChild(chk);
  chk.onclick=()=>{lStop();chk.remove();const r=part.check();LS.total+=r.score;LS.max+=r.max;LS.res.push([n,r.score]);
    save.listenLog=save.listenLog||[];save.listenLog.push({d:today(),test:LS.T.id,part:n,score:r.score,max:r.max});if(save.listenLog.length>100)save.listenLog=save.listenLog.slice(-100);
    logDay('li');persist();
    const f=feedback(card,r.score>=4?'good':r.score>=2?'info':'try',(r.score>=4?'🌟 ':r.score>=2?'👍 ':'💪 ')+'You got '+r.score+' out of '+r.max+'!',null);f.id='lresult';
    const ul=el('ul','lres');r.lines.forEach(([ok,t])=>ul.appendChild(el('li',ok?'ok':'no',(ok?'✅ ':'❌ ')+t)));f.appendChild(ul);
    if(n!==4)card.appendChild(scriptView(P.script));
    const done=new Set((save.listenLog||[]).map(x=>x.part));if([1,2,3,4,5].every(k=>done.has(k))){const b=award('listener');if(b){renderHud();feedback(card,'good','🎧 New badge: '+b.name+'!',null);}}
    const nx=el('button','btn sun',LS.i<LS.parts.length-1?'Next part ➜':'Finish 🏁');nx.id='btnLNext';nx.onclick=()=>{LS.i++;if(LS.i<LS.parts.length)renderLPart();else endListen();};card.appendChild(nx);nx.focus();};
  try{window.scrollTo(0,0);}catch(e){}
}
function endListen(){
  lStop();const p=$('listenBody');p.textContent='';const c=el('div','card center');p.appendChild(c);
  c.appendChild(el('div','big','🎧')).style.fontSize='60px';
  c.appendChild(el('h2',null,'Well done, '+PLAYER+'!')).style.fontSize='34px';
  c.appendChild(el('div','score',LS.total+' / '+LS.max));
  if(LS.res.length>1){const ul=el('ul','lres');LS.res.forEach(([n,s])=>ul.appendChild(el('li',null,'Part '+n+' · '+L_PARTS[n]+': '+s+'/5')));c.appendChild(ul);}
  const weak=LS.res.filter(x=>x[1]<=2).map(x=>x[0]);
  const tip=el('div','tipcard');tip.style.textAlign='left';tip.appendChild(el('b',null,'👩‍🏫 Cô Dương:'));
  tip.appendChild(el('span',null,weak.length?'Con nên làm lại Part '+weak.join(', ')+'. Lần này hãy đọc phần "Read what they said" sau khi làm xong để biết mình nghe sót chỗ nào.':'Con nghe rất tốt! Lần sau thử chỉ nghe 2 lần, không bấm nghe thêm.'));c.appendChild(tip);
  const r=el('div','row');r.style.justifyContent='center';const T=LS.T,parts=LS.parts;
  const again=el('button','btn sun','↻ Try again');again.onclick=()=>startListen(T,parts);
  const menu=el('button','btn ghost','🎧 Listening menu');menu.id='btnListenMenu';menu.onclick=openListen;
  const mp=el('button','btn ghost','🗺️ Map');mp.onclick=()=>{show('map');renderMap();};r.append(again,menu,mp);c.appendChild(r);LS=null;
}
$('btnListen').onclick=openListen;
renderHud();
