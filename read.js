/* ---------- READING & WRITING PRACTICE: follows the A2 Flyers Reading and Writing format in the Cambridge Handbook
   for Teachers (2024), pages 63-72. Parts 1-7. One question at a time, with feedback after each answer.
   All texts and questions are our own practice items, not a real test. ---------- */
const R_PARTS={1:'Words and meanings',2:'Finish the conversation',3:'Story with gaps',4:'Choose the right word',5:'Story questions',6:'Write the missing words',7:'Write a story'};
const R_READY=[1,2,3,4,5,6,7];
const R_TIPS={
 1:'Phần 1 – Đọc câu mô tả rồi chọn từ đúng. Có 15 từ nhưng chỉ dùng 10, nên đọc hết các từ trước. Khi thi phải chép lại từ, nhớ chép cả "a" hoặc "an" và viết đúng chính tả.',
 2:'Phần 2 – Chọn câu trả lời hợp với câu hỏi. Có 2 câu thừa. Mẹo: câu hỏi Yes/No ("Does he...?") thường được trả lời bằng "Yes, he does" hoặc "No, he doesn\'t". Nhìn các từ như "him", "there", "it" trong câu trả lời để biết nó nói về cái gì.',
 3:'Phần 3 – Điền từ vào truyện. Đọc cả câu trước và sau chỗ trống. Đoán xem chỗ trống cần loại từ gì: danh từ (đồ vật), tính từ (tả tính chất) hay động từ (hành động, có thể ở thì quá khứ). Cuối bài chọn tiêu đề hợp với cả câu chuyện.',
 4:'Phần 4 – Chọn từ đúng ngữ pháp. Ba lựa chọn thường giống nhau, chỉ khác dạng: is/are, more/most, their/they. Nhìn chủ ngữ (số ít hay số nhiều) và các từ xung quanh như "than", "of", "without".',
 5:'Phần 5 – Đọc truyện rồi hoàn thành câu bằng 1, 2, 3 hoặc 4 từ. Từ cần điền nằm sẵn trong truyện: tìm đúng chỗ rồi chép lại, chép đúng chính tả. Câu hỏi có thể nói khác truyện một chút (ví dụ "he" thay cho "William"), con đọc kỹ để tìm ý giống nhau.',
 6:'Phần 6 – Mỗi chỗ trống điền MỘT từ, không có gợi ý. Đọc cả bài trước. Từ cần điền hay là: to, of, for, at, some, have, be, the… Nhìn cả câu, có khi phải đọc câu sau mới biết điền gì.',
 7:'Phần 7 – Viết truyện theo 3 tranh, ít nhất 20 từ. Mỗi tranh viết 1–2 câu. Nối các câu bằng and, then, but, because. Viết thì quá khứ (went, saw) hoặc hiện tại tiếp diễn (is running) đều được. Viết ít mà đúng tốt hơn viết nhiều mà sai. Viết chữ rõ ràng!'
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
   {a:'an',o:['an','a','the'],why:'"animal" starts with a vowel sound, so we say "an animal".'},' animal that many people love to ride on holiday.']},
 p5:{instr:'Read the story. Write some words to complete the sentences about the story. You can use 1, 2, 3 or 4 words.',scene:'👧👦👴🐔🥚🌳🏡',
  story:['Last summer, Holly and her cousin William stayed with their grandparents on a farm near a big forest. Every morning, Grandpa got up at six o’clock to feed the animals.',
   'On their first day, Holly and William helped him. They gave food to the chickens and collected eggs. William dropped two eggs, but Grandpa only laughed.',
   'In the afternoon, Grandma took the children to the river. She showed them how to catch fish with a small net. Holly caught three fish, but William didn’t catch any. “Never mind,” said Grandma. “You can try again tomorrow.”',
   'That evening, there was a terrible storm. The wind was very strong, and the lights went out. Grandpa found a torch, and everyone sat in the kitchen. Grandma told them stories about when she was a little girl. Holly thought it was the best night of the holiday.'],
  example:['Holly and William stayed on a farm','near a big forest'],
  qs:[['Every morning, Grandpa got up at','',['six o’clock','six','6 o’clock','6']],
   ['On their first day, the children gave food to the chickens and collected','',['eggs']],
   ['When William dropped two eggs, Grandpa','',['laughed','only laughed']],
   ['In the afternoon, Grandma took the children to','',['the river','river']],
   ['Grandma showed them how to catch fish with','',['a small net','a net','small net','net']],
   ['Holly caught three fish, but William didn’t','',['catch any','catch any fish','any']],
   ['When the lights went out, Grandpa found','',['a torch','torch']]]},
 p6:{instr:'Read the email and write the missing words. Write one word on each line.',exSentence:'Thank you for the lovely birthday present.',
  text:['Dear Grandma,\n\nThank you ',{ex:'for'},' the lovely birthday present. I ',{a:['have','had'],why:'"I have wanted… for a long time": we use have + wanted with "for a long time".'},
   ' wanted a camera for a long time! Yesterday I took photos ',{a:['of','with'],why:'We say "take photos of" someone or something.'},' my friends in the park. Dad says I can ',
   {a:['be','become'],why:'After "can" we use a verb: I can be a photographer.'},' a photographer when I’m older. Next weekend, we are going ',{a:['to'],why:'"going to" + verb: we are going to visit.'},
   ' visit Aunt Helen in London. I will send you ',{a:['some','more','the','my','many'],why:'Before "photos" we can say "some photos".'},' photos from there.\n\nLove,\nEmma']},
 p7:{instr:'Look at the three pictures. Write about this story. Write 20 or more words.',
  pics:[['👦🐕🌳','A boy is walking his dog in the park. The dog is on a lead.'],
   ['🐕⚽💦','The dog sees a ball, runs away from the boy and jumps into a pond.'],
   ['👦🐕🏠😂','The boy and the wet, dirty dog are back at home. Mum is laughing and has a towel.']],
  model:'Last Saturday, Tom took his dog to the park. Suddenly, the dog saw a ball and ran away. It jumped into the pond! Then they went home. The dog was very wet and dirty, so Mum laughed and got a towel.'}},
{id:'B',name:'Test B',icon:'📘',
 p1:{instr:'Look and read. Choose the correct words.',
  bank:['a bridge','a skyscraper','a factory','a desert','an octopus','a swan','scissors','geography','a timetable','a nest','an airport','a cave','a beetle','glue','a pyramid'],
  example:['You can walk or drive across a river on this.','a bridge'],
  qs:[['This very tall building has lots of floors, and you find it in a big city.','a skyscraper'],
   ['People make things like cars or toys in this building.','a factory'],
   ['This is a hot, dry place with lots of sand and very little water.','a desert'],
   ['This sea animal has eight long arms.','an octopus'],
   ['This large white bird has a long neck and swims on lakes.','a swan'],
   ['You use these to cut paper.','scissors'],
   ['In this school subject, you learn about countries, mountains and rivers.','geography'],
   ['This shows the times of your lessons or the times of trains.','a timetable'],
   ['Birds build this and put their eggs in it.','a nest'],
   ['Planes arrive at and leave from this place.','an airport']]},
 p2:{intro:'Michael is talking to his grandpa about Grandpa’s old job. What does Grandpa say?',instr:'Read the conversation and choose the best answer.',speakers:['Michael','Grandpa'],
  opts:[['A','Yes, lots of times. I went there twice every year.'],['B','Yes, it’s my favourite colour.'],['C','I was a pilot. I flew big planes.'],['D','Because I loved looking at the clouds.'],
   ['E','No, I didn’t. I liked my job very much.'],['F','It’s in the cupboard in the hall.'],['G','For thirty years. I stopped when I was sixty.'],['H','Yes, I’d love to. Let’s go on Saturday.']],
  example:['Grandpa, what was your job when you were young?','C'],
  qs:[['Why did you want to be a pilot?','D','A "Why…?" question → an answer with "Because…".'],
   ['How long did you do that job?','G','"How long…?" asks about time: "For thirty years."'],
   ['Did you ever fly to Australia?','A','"Yes, lots of times" answers "Did you ever…?", and "there" means Australia.'],
   ['Did you ever want a different job?','E','A "Did you…?" question → "No, I didn’t."'],
   ['Can we go to the airport one day to see the planes?','H','"Yes, I’d love to" answers "Can we go…?"']]},
 p3:{instr:'Read the story. Choose a word from the box. Then choose the best name for the story.',
  box:['coat','taxi','excited','bought','museum','photos','empty','sold','stamps'],example:'coat',
  text:['On Sarah’s birthday, Mum said, “Put on your ',{ex:'coat'},'. We’re going on a trip!” They took a ',
   {a:'taxi',why:'You can take a taxi to the station.'},' to the station and got on a fast train. Sarah was very ',
   {a:'excited',why:'After "very" we need an adjective. A surprise trip makes you excited.'},' because she didn’t know where they were going. After two hours, they arrived in a city with an old castle on a hill. Mum ',
   {a:'bought',why:'This is a verb in the past: Mum bought (buy) two tickets to go inside.'},' two tickets, and they went inside. There was a ',
   {a:'museum',why:'In a museum you can look at old things like gold crowns.'},' in the castle with gold crowns and beautiful necklaces. A woman who worked there said, “Who would like to wear a crown?” Sarah put up her hand, and the woman put a crown on her head. Everyone took ',
   {a:'photos',why:'We say "take photos" of someone.'},' of her. “This is my best birthday ever!” said Sarah.'],
  titles:[['A','Sarah’s new coat'],['B','A birthday at the castle'],['C','A day on the farm']],title:'B',titleWhy:'Sarah’s birthday trip was to a castle.'},
 p4:{title:'Octopuses',instr:'Read the text. Choose the right words.',
  text:['Octopuses live in all the oceans of the world. An octopus ',{ex:'has',o:['has','have','having']},' eight long arms. It can use them ',
   {a:'to',o:['to','for','at'],why:'"use them to walk": use something + to + verb.'},' walk on the sea floor. Octopuses are ',
   {a:'very',o:['very','much','many'],why:'Before an adjective (clever) we use "very".'},' clever animals. Some octopuses in zoos ',
   {a:'have',o:['have','has','having'],why:'"octopuses" is plural: they have learned.'},' learned how to open bottles! An octopus has three hearts, and ',
   {a:'its',o:['its','it','it’s'],why:'"its blood" = the blood of the octopus. "it’s" means "it is".'},' blood is blue. When an octopus is frightened, it can change ',
   {a:'colour',o:['colour','colourful','coloured'],why:'We say "change colour" (a noun).'},' very quickly. Octopuses don’t have any bones, ',
   {a:'so',o:['so','but','or'],why:'"so" tells us the result: no bones, so they can go through small holes.'},' they can go through very small holes. If a fish wants to eat an octopus, the octopus ',
   {a:'might',o:['might','mights','to might'],why:'After "the octopus" we use "might" + verb. "might" never has -s.'},' shoot black ink into the water. Then the fish can’t see ',
   {a:'anything',o:['anything','nothing','no-one'],why:'After "can’t" we use "anything", not "nothing".'},'. Most octopuses only live ',
   {a:'for',o:['for','since','ago'],why:'"for one or two years" tells us how long.'},' one or two years. They are one of the ',
   {a:'most',o:['most','more','much'],why:'"one of the most interesting" – the + most.'},' interesting animals in the sea.']},
 p5:{instr:'Read the story. Write some words to complete the sentences about the story. You can use 1, 2, 3 or 4 words.',scene:'👦👧🌧️🚗🐱',
  story:['Last Saturday, Frank was walking to the library with his little sister Betty. It was raining, so they were wearing their coats and boots. Suddenly, Betty heard a strange noise under a car. “Listen! What’s that?” she said. Frank looked under the car and saw a small grey kitten. It was wet and very hungry.',
   'Frank put the kitten in his backpack, and they ran home. Their mum gave the kitten some warm milk and dried it with a towel. “Whose kitten is it?” asked Betty. Mum didn’t know, so Frank made some posters with a photo of the kitten and put them on the trees in their street.',
   'Two days later, an old man phoned. “That’s my kitten! Her name is Smoky,” he said. He came to their house to get her. He was so happy that he gave Frank and Betty a big box of chocolates. Now the children visit Smoky every week.'],
  example:['Frank and Betty were walking to','the library'],
  qs:[['Betty heard a strange noise under','',['a car','the car','car']],
   ['The kitten was wet and','',['very hungry','hungry']],
   ['Frank carried the kitten home in','',['his backpack','a backpack','the backpack','backpack']],
   ['Mum gave the kitten some warm milk and dried it with','',['a towel','towel']],
   ['Frank put the posters on the trees in','',['their street','the street','his street']],
   ['The kitten’s name was','',['Smoky']],
   ['The old man gave the children','',['a box of chocolates','box of chocolates','chocolates']]]},
 p6:{instr:'Read the diary and write the missing words. Write one word on each line.',exSentence:'In the morning, I went to the sports centre with Dad.',
  text:['Saturday\n\nToday was a great day! In the morning, I went ',{ex:'to'},' the sports centre with Dad. I had my first tennis lesson. The teacher ',
   {a:['was','is'],why:'The diary is about today, in the past: The teacher was very kind.'},' very kind and funny. She showed me how ',
   {a:['to'],why:'"how to" + verb: how to hold the racket.'},' hold the racket. At first I couldn’t hit the ball, but ',
   {a:['then','later','soon'],why:'"then" or "later" tells us what happened next.'},' I got better. After the lesson, we ',
   {a:['had','ate'],why:'"had pizza" or "ate pizza" – a verb in the past.'},' pizza at a café. I’m going to play again ',
   {a:['next','on','this'],why:'"next Saturday" = the Saturday after this one.'},' Saturday!']},
 p7:{instr:'Look at the three pictures. Write about this story. Write 20 or more words.',
  pics:[['👧🎂🍳','A girl is making a birthday cake for her mum in the kitchen.'],
   ['🐈🎂😱','The girl goes out of the kitchen. The cat jumps on the table and walks in the cake.'],
   ['👩👧🍕😂','Mum comes home. Mum and the girl are laughing and eating pizza. There is a birthday card on the table.']],
  model:'Yesterday was Mum’s birthday, so Emma made a big chocolate cake. Then she went to get a card, but the cat jumped on the table and walked in the cake! When Mum came home, she laughed. They ate pizza for her birthday instead.'}}
];
const R_BADGE={id:'reader',icon:'📖',name:'Super Reader',how:'Finish Reading & Writing Parts 1–7'};
ALL_BADGES.push(R_BADGE);

/* --- shared --- */
let RS=null;
function rDots(parent,n,cur,marks){const d=el('div','dots');for(let i=0;i<n;i++)d.appendChild(el('span','dot'+(i<marks.length?' '+marks[i]:i===cur?' now':'')));parent.appendChild(d);}
function rFeedback(card,ok,right,why){const f=feedback(card,ok?'good':'try',ok?'✅ '+pick(PRAISE):'💡 '+pick(CHEER)+' The answer is "'+right+'".',why||null);f.id='rfb';return f;}
function rNext(card,last,go){const nx=el('button','btn sun',last?'See my score 🏁':'Next ➜');nx.id='btnRNext';nx.onclick=go;card.appendChild(nx);nx.focus();}

/* --- typing mode (Part 1 and Part 3): the child types the word, like in the real test. On by default (save.readType). --- */
function rTyped(){return save.readType!==false;}
function rTypeCheck(v,ans){
  const a=norm(ans),w=norm(v).replace(/[’]/g,"'");
  if(w===a)return {ok:true};
  const bare=a.replace(/^(a|an|the) /,''),wb=w.replace(/^(a|an|the) /,'');
  if(bare!==a&&w===bare)return {ok:false,msg:'Almost! Remember to copy "'+a.split(' ')[0]+'" too: '+ans+'.'};
  if(bare===a&&wb===a)return {ok:false,msg:'Almost! There is no "a" or "an" here. Just write: '+ans+'.'};
  if(wb!==bare&&lev(wb,bare)<=2)return {ok:false,msg:'Check your spelling. Look at the word in the box: '+ans+'.'};
  return {ok:false,msg:null};
}
function rWordRef(words,example,used){const bank=el('div','bank rbank');words.forEach(w=>{const s=el('span','word',w);if(w===example||used(w))s.classList.add('usedw');bank.appendChild(s);});return bank;}
/* --- Part 1: definitions, one at a time --- */
function rPart1(card,P,done){
  let i=0,score=0;const marks=[],wrong=[];const used=new Set();
  const draw=()=>{card.querySelectorAll('.rq').forEach(x=>x.remove());const box=el('div','rq');card.appendChild(box);
    rDots(box,P.qs.length,i,marks);
    if(i===0){const ex=el('div','exbox');ex.appendChild(el('span','sub','Example'));ex.appendChild(el('p',null,P.example[0]));ex.appendChild(el('b',null,'→ '+P.example[1]));box.appendChild(ex);}
    const [def,ans]=P.qs[i];box.appendChild(el('p','prompt',(i+1)+'. '+def));
    if(rTyped()){box.appendChild(rWordRef(P.bank,P.example[1],w=>used.has(w)));box.appendChild(el('p','sub','Copy the right words from the box. Don’t forget "a" or "an"!'));
      rInputQ(box,null,(v,inp)=>{const r=rTypeCheck(v,ans);if(r.ok)score++;else wrong.push(def+' → '+ans);inp.classList.add(r.ok?'okc':'noc');
        used.add(ans);marks.push(r.ok?'ok':'no');rFeedback(box,r.ok,ans,r.msg);const last=i===P.qs.length-1;rNext(box,last,()=>{if(last)done(score,P.qs.length,wrong);else{i++;draw();}});});
      return;}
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
  const [Q,A]=P.speakers||['Harry','Sophia'];bubble(Q,P.example[0],'q');bubble(A,optText(P.example[1])+' ('+P.example[1]+', example)','a');
  let i=0,score=0;const marks=[],wrong=[];const used=new Set([P.example[1]]);
  const draw=()=>{card.querySelectorAll('.rq').forEach(x=>x.remove());const box=el('div','rq');card.appendChild(box);
    rDots(box,P.qs.length,i,marks);const [q,ans,why]=P.qs[i];
    box.appendChild(el('p','prompt',(i+1)+'. '+Q+': '+q));box.appendChild(el('p','sub','What does '+A+' say?'));
    const list=el('div','olist');
    P.opts.forEach(([l,t])=>{const b=el('button','oitem');b.type='button';b.id='r2-'+l;b.appendChild(el('span','plet',l));b.appendChild(el('span',null,t));if(used.has(l)){b.disabled=true;b.classList.add('usedw');}
      b.onclick=()=>{list.querySelectorAll('button').forEach(x=>x.disabled=true);const ok=l===ans;$('r2-'+ans).classList.add('right');if(!ok){b.classList.add('wrong');wrong.push(Q+': '+q+' → '+ans+': '+optText(ans));}else score++;
        used.add(ans);marks.push(ok?'ok':'no');rFeedback(box,ok,ans+': '+optText(ans),why);
        const last=i===P.qs.length-1;rNext(box,last,()=>{bubble(Q,q,'q');bubble(A,optText(ans),'a');if(last)done(score,P.qs.length,wrong);else{i++;draw();}});};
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
    if(i<gaps.length&&rTyped()){boxW.querySelectorAll('button').forEach(x=>x.disabled=true);
      box.appendChild(el('p','prompt','Write the word for gap ('+(i+1)+').'));box.appendChild(el('p','sub','Choose a word from the box above and copy it carefully.'));
      rInputQ(box,null,(v,inp)=>{const g=gaps[i];const r=rTypeCheck(v,g.a);filled[i]=r.ok;if(r.ok)score++;else wrong.push('('+(i+1)+') '+g.a);inp.classList.add(r.ok?'okc':'noc');
        marks.push(r.ok?'ok':'no');drawStory();rFeedback(box,r.ok,g.a,(r.msg?r.msg+' ':'')+g.why);rNext(box,false,()=>{i++;step();});});
      return;}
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
/* --- Part 5: story, then sentences completed with 1-4 words copied from the story --- */
function rWords(v){return norm(v).split(' ').filter(Boolean).length;}
function rInputQ(box,after,onAnswer){
  const row=el('div','frow');const inp=el('input','fin');inp.id='rin';inp.autocomplete='off';inp.setAttribute('autocapitalize','off');inp.setAttribute('aria-label','Your answer');row.appendChild(inp);
  if(after)row.appendChild(el('span','flab',after));box.appendChild(row);
  const b=el('button','btn','Check ✔');b.id='btnRCheck';box.appendChild(b);
  const go=()=>{if(!inp.value.trim()){inp.focus();return;}inp.disabled=true;b.remove();onAnswer(inp.value,inp);};b.onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go();};inp.focus();
}
function rPart5(card,P,done){
  card.appendChild(el('div','scene',P.scene));
  const st=el('div','story3');P.story.forEach(t=>st.appendChild(el('p',null,t)));card.appendChild(st);
  let i=0,score=0;const marks=[],wrong=[];
  const step=()=>{card.querySelectorAll('.rq').forEach(x=>x.remove());const box=el('div','rq');card.appendChild(box);rDots(box,P.qs.length,i,marks);
    if(i===0)box.appendChild(el('p','sub','Example: '+P.example[0]+' '+P.example[1]+'.'));
    const [pre,post,acc]=P.qs[i];box.appendChild(el('p','prompt',(i+1)+'. '+pre+' ______'+(post?' '+post:'')+'.'));
    rInputQ(box,post,(v,inp)=>{const n=rWords(v);const ok=n<=4&&acc.some(a=>norm(a)===norm(v));if(ok)score++;else wrong.push(pre+' '+acc[0]+'.');
      inp.classList.add(ok?'okc':'noc');marks.push(ok?'ok':'no');
      rFeedback(box,ok,acc[0],n>4?'Use 4 words or fewer.':(acc.length>1?'Good answers: '+acc.slice(0,3).join(' / ')+'. Copy the words from the story.':'Copy the words from the story.'));
      const last=i===P.qs.length-1;rNext(box,last,()=>{if(last)done(score,P.qs.length,wrong);else{i++;step();}});});};
  step();
}
/* --- Part 6: email with one-word gaps, no options --- */
function rPart6(card,P,done){
  const gaps=P.text.filter(x=>typeof x==='object'&&x.a);const filled={};let i=0,score=0;const marks=[],wrong=[];
  const st=el('div','story3 letter');card.appendChild(st);
  const draw=()=>{st.textContent='';let g=0;P.text.forEach(x=>{if(typeof x==='string'){st.appendChild(document.createTextNode(x));return;}
    if(x.ex){st.appendChild(el('span','gap exg',x.ex));return;}const k=g++;st.appendChild(el('span','gap'+(k===i?' cur':'')+(k in filled?(filled[k].ok?' okg':' nog'):''),(k in filled)?filled[k].w:'('+(k+1)+') ______'));});};
  const step=()=>{card.querySelectorAll('.rq').forEach(x=>x.remove());const box=el('div','rq');card.appendChild(box);draw();rDots(box,gaps.length,i,marks);
    if(i===0)box.appendChild(el('p','sub','Example: '+P.exSentence));
    const g=gaps[i];box.appendChild(el('p','prompt','Write one word for gap ('+(i+1)+').'));
    rInputQ(box,null,(v,inp)=>{const w=norm(v);const ok=w.split(' ').length===1&&g.a.includes(w);if(ok)score++;else wrong.push('('+(i+1)+') '+g.a[0]+' – '+g.why);
      filled[i]={ok,w:ok?w:g.a[0]};inp.classList.add(ok?'okc':'noc');marks.push(ok?'ok':'no');draw();
      rFeedback(box,ok,g.a[0],g.why+(g.a.length>1?' (Also OK: '+g.a.slice(1).join(', ')+')':''));
      const last=i===gaps.length-1;rNext(box,last,()=>{if(last)done(score,gaps.length,wrong);else{i++;step();}});});};
  step();
}
/* --- Part 7: write a story on paper, then send it to Cô Dương (a Claude Project) for kind corrections.
   The game never sends anything itself: it only copies a message the family pastes into their own Claude app. --- */
function rMessage(P,typed){
  return ['Cô Dương ơi, con là '+PLAYER+'. Con nhờ cô chữa bài viết A2 Flyers Reading & Writing Part 7 (bài luyện tập, không phải đề thật).','',
    'Đề bài: '+P.instr].concat(P.pics.map((x,i)=>'Tranh '+(i+1)+': '+x[1])).concat(['',
    typed&&typed.trim()?'Bài của con:\n'+typed.trim():'Bài của con: con gửi ảnh chụp bài viết tay ở dưới.']).join('\n');
}
function rPart7(card,P,done){
  const g=el('div','story7');P.pics.forEach(([e],i)=>{const c=el('div','panel');c.appendChild(el('span','num',String(i+1)));c.appendChild(el('span','em',e));g.appendChild(c);});card.appendChild(g);
  const how=el('div','tipcard');how.appendChild(el('b',null,'✏️ How to do it'));
  ['1. Look at the three pictures first.','2. Write your story on paper. Write 20 or more words. Write clearly!','3. Check: Did you write about all three pictures? Did you use and / then / because?','4. Take a photo and send it to Cô Dương. She will help you with your mistakes.'].forEach(t=>how.appendChild(el('span',null,t)));
  const pa=el('p','sub');pa.appendChild(document.createTextNode('Phụ huynh: cách tạo Project "Cô Dương" trong ứng dụng Claude ở '));
  const lk=el('a',null,'trang hướng dẫn này');lk.href='https://github.com/Miennguyen1909/win-flyers-quest/blob/main/docs/co-duong-project.md';lk.target='_blank';lk.rel='noopener';pa.appendChild(lk);pa.appendChild(document.createTextNode('.'));how.appendChild(pa);
  card.appendChild(how);
  const ta=el('textarea');ta.id='r7text';ta.placeholder='You can also type your story here (not needed if you write on paper).';ta.setAttribute('aria-label','Your story');card.appendChild(ta);
  const wc=el('p','sub','0 words');card.appendChild(wc);ta.oninput=()=>{const n=rWords(ta.value);wc.textContent=n+' words'+(n>=20?' ✅':' (write 20 or more)');};
  const msg=el('p','sub');msg.setAttribute('role','status');
  const cp=el('button','btn sun','📋 Copy the message for Cô Dương');cp.id='btnR7Copy';
  const box=el('textarea','report');box.id='r7msg';box.readOnly=true;box.hidden=true;box.style.minHeight='180px';
  cp.onclick=()=>{box.value=rMessage(P,ta.value);box.hidden=false;const ok=()=>{msg.textContent='✅ Copied! Now open the "Cô Dương" project in the Claude app, paste the message, add the photo of your story, and send.';};
    const fb=()=>{try{box.select();if(document.execCommand('copy'))ok();else msg.textContent='Select the text in the box and copy it (Ctrl+C or Cmd+C).';}catch(e){msg.textContent='Select the text in the box and copy it (Ctrl+C or Cmd+C).';}};
    try{navigator.clipboard.writeText(box.value).then(ok,fb);}catch(e){fb();}};
  card.append(cp,msg,box);
  const mod=el('details','script');mod.appendChild(el('summary',null,'👀 Show a model story (after you finish yours)'));mod.appendChild(el('p',null,P.model));addSay(mod,P.model,'🔊 Listen');card.appendChild(mod);
  const fin=el('button','btn','✅ I wrote my story');fin.id='btnR7Done';fin.onclick=()=>{fin.remove();done(null,0,[]);};card.appendChild(fin);
}
const R_BUILD={1:rPart1,2:rPart2,3:rPart3,4:rPart4,5:rPart5,6:rPart6,7:rPart7};

/* --- screens --- */
function openRead(){
  RS=null;try{if(canSpeak)speechSynthesis.cancel();}catch(e){}
  const p=$('readBody');p.textContent='';
  p.appendChild(el('h2',null,'📖 Reading & Writing')).style.fontSize='30px';
  p.appendChild(el('p','sub','Practise the A2 Flyers Reading and Writing test, one question at a time. These are practice questions, not a real Cambridge test.'));
  const tip=el('div','tipcard');tip.appendChild(el('b',null,'👩‍🏫 Cô Dương:'));
  tip.appendChild(el('span',null,'Bài thi Đọc và Viết có 7 phần, làm trong 40 phút. Ở đây con làm từng câu một và biết đúng sai ngay. Con có thể làm Part 1–4 hôm nay, Part 5–7 hôm khác, mỗi buổi khoảng 20 phút. Part 7 con viết ra giấy rồi gửi ảnh cho Cô Dương chữa nhé.'));p.appendChild(tip);
  const tw=el('label','vrow vchk typesw');const tcb=el('input');tcb.type='checkbox';tcb.id='readTypeSwitch';tcb.checked=rTyped();
  tcb.onchange=()=>{save.readType=tcb.checked;persist();};tw.appendChild(tcb);tw.appendChild(el('span',null,'✍️ Type the answers in Part 1 and Part 3, like in the real test (untick to tap the words instead)'));p.appendChild(tw);
  READ_TESTS.forEach(T=>{const c=el('div','card testcard');c.appendChild(el('h3',null,T.icon+' '+T.name)).style.fontSize='24px';
    const fr=el('div','row');const f1=el('button','btn sun','▶ Parts 1–4 (about 20 minutes)');f1.id='btnRFull'+T.id;f1.onclick=()=>startRead(T,[1,2,3,4]);
    const f2=el('button','btn sun','▶ Parts 5–7 (about 20 minutes)');f2.id='btnRFull2'+T.id;f2.onclick=()=>startRead(T,[5,6,7]);fr.append(f1,f2);c.appendChild(fr);
    const r=el('div','row');[1,2,3,4,5,6,7].forEach(n=>{const ready=R_READY.includes(n)&&T['p'+n];const b=el('button','btn ghost small','Part '+n+': '+R_PARTS[n]+(ready?'':' (soon)'));b.id='btnRPart'+T.id+n;b.disabled=!ready;if(ready)b.onclick=()=>startRead(T,[n]);r.appendChild(b);});c.appendChild(r);
    const last=(save.readLog||[]).filter(x=>x.test===T.id).slice(-5).reverse();if(last.length)c.appendChild(el('p','sub','Last results: '+last.map(x=>'Part '+x.part+' '+(x.max?x.score+'/'+x.max:'✍️')).join(' · ')));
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
  if(max){RS.total+=score;RS.max+=max;}RS.res.push([n,score,max]);
  save.readLog=save.readLog||[];save.readLog.push({d:today(),test:RS.T.id,part:n,score,max});if(save.readLog.length>100)save.readLog=save.readLog.slice(-100);
  logDay('r');persist();
  const good=max?score/max:1;const f=max?feedback(card,good>=.8?'good':good>=.5?'info':'try',(good>=.8?'🌟 ':good>=.5?'👍 ':'💪 ')+'Part '+n+': you got '+score+' out of '+max+'!',null):feedback(card,'good','✍️ Great writing, '+PLAYER+'! Don’t forget to send it to Cô Dương.',null);f.id='rresult';
  if(wrong.length){const rv=el('div','review');rv.appendChild(el('b',null,'📒 Read these again:'));const ul=el('ul');wrong.forEach(w=>ul.appendChild(el('li',null,w)));rv.appendChild(ul);card.appendChild(rv);}
  const done=new Set((save.readLog||[]).map(x=>x.part));if(R_READY.every(k=>done.has(k))){const b=award('reader');if(b){renderHud();feedback(card,'good','📖 New badge: '+b.name+'!',null);}}
  const nx=el('button','btn sun',RS.i<RS.parts.length-1?'Next part ➜':'Finish 🏁');nx.id='btnRPartNext';nx.onclick=()=>{RS.i++;if(RS.i<RS.parts.length)renderRPart();else endRead();};card.appendChild(nx);nx.focus();
}
function endRead(){
  const p=$('readBody');p.textContent='';const c=el('div','card center');p.appendChild(c);
  c.appendChild(el('div','big','📖')).style.fontSize='60px';c.appendChild(el('h2',null,'Well done, '+PLAYER+'!')).style.fontSize='34px';
  if(RS.max)c.appendChild(el('div','score',RS.total+' / '+RS.max));
  if(RS.res.length>1){const ul=el('ul','lres');RS.res.forEach(([n,s,m])=>ul.appendChild(el('li',null,'Part '+n+' · '+R_PARTS[n]+': '+(m?s+'/'+m:'written ✍️'))));c.appendChild(ul);}
  const weak=RS.res.filter(x=>x[2]&&x[1]/x[2]<.6).map(x=>x[0]);
  const tip=el('div','tipcard');tip.style.textAlign='left';tip.appendChild(el('b',null,'👩‍🏫 Cô Dương:'));
  tip.appendChild(el('span',null,weak.length?'Con nên làm lại Part '+weak.join(', ')+'. Đọc lại phần "Read these again" và để ý lời giải thích sau mỗi câu sai.':'Con đọc rất tốt! Lần sau thử làm nhanh hơn một chút, vì khi thi cả 7 phần chỉ có 40 phút.'));c.appendChild(tip);
  const r=el('div','row');r.style.justifyContent='center';const T=RS.T,parts=RS.parts;
  const again=el('button','btn sun','↻ Try again');again.onclick=()=>startRead(T,parts);
  const menu=el('button','btn ghost','📖 Reading & Writing menu');menu.id='btnReadMenu';menu.onclick=openRead;
  const mp=el('button','btn ghost','🗺️ Map');mp.onclick=()=>{show('map');renderMap();};r.append(again,menu,mp);c.appendChild(r);RS=null;
}
$('btnRead').onclick=openRead;
renderHud();
