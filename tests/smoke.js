// Smoke test: serves the game on localhost, clicks through every screen with a fake microphone,
// and fails on any page error. Run: node tests/smoke.js   (needs Playwright + Chromium installed)
const {chromium}=require('playwright');const http=require('http');const fs=require('fs');const path=require('path');
const root=path.join(__dirname,'..');
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);const f=path.join(root,u==='/'?'index.html':u.slice(1));
  fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return;}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':'text/html; charset=utf-8'});r.end(d);});}).listen(8765);
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1;};
// Fishing runs in its own browser context at the same time as the other checks, because bites take real time
async function fishing(b,errs){
  const p=await (await b.newContext()).newPage();p.on('pageerror',e=>errs.push('fishing: '+e.message));
  await p.goto('http://localhost:8765/');
  // Fishing: a full catch with real button presses, then selling, buying a rod, a new place, lucky bait, the book
  await p.click('#btnFishing');ok(await p.isVisible('#fishCanvas')&&(await p.textContent('#fishBody h2')).includes('Win'),'fishing opens with the player\'s name');
  await p.click('#fplace-lake');ok((await p.textContent('#fishMsg')).includes('bamboo rod')&&await p.evaluate(()=>save.fish.place==='river'),'a locked place says which rod it needs');
  const reelIn=async forced=>{ // plays like a child: waits for the bite, holds, lets go when the line bar is high
    await p.waitForFunction(()=>F.ph==='wait');if(forced)await p.evaluate(id=>{const f=fFind(id);F.c=f?{fish:f,kg:f.kg[1],v:f.v}:{money:F_MONEY[2],v:200};},forced);
    await p.waitForFunction(()=>F.ph==='bite');await p.hover('#fishBtn');
    for(let i=0;i<200;i++){const s=await p.evaluate(()=>({ph:F.ph,ten:F.ten,hold:F.hold}));if(s.ph==='show')return true;if(s.ph==='idle')return false;
      if(!s.hold&&(s.ph==='bite'||s.ten<25))await p.mouse.down();else if(s.hold&&s.ten>55)await p.mouse.up();await p.waitForTimeout(40);}return false;};
  await p.click('#fishBtn');ok(await reelIn('carp'),'a fish can be pulled in');await p.mouse.up();
  ok((await p.textContent('#fishCard')).includes('cá chép')&&await p.evaluate(()=>save.fish.bag.length===1&&save.fish.book.carp===1),'the fish goes into the bag and the fish book');
  await p.click('#btnFishAgain');ok(await reelIn('money'),'treasure can be pulled in');await p.mouse.up();
  ok(await p.evaluate(()=>save.fish.coins===200&&save.fish.bag.length===1),'treasure gives money straight away');
  await p.click('#btnFishAgain');await p.waitForFunction(()=>F.ph==='bite');await p.hover('#fishBtn');await p.mouse.down();await p.evaluate(()=>{F.c={fish:fFind('koi'),kg:2,v:1};});
  await p.waitForFunction(()=>F.ph==='idle');await p.mouse.up();ok((await p.textContent('#fishMsg')).includes('Snap'),'holding all the time breaks the line');
  await p.click('#btnFishMarket');await p.click('#btnSellAll');ok(await p.evaluate(()=>save.fish.coins===208&&save.fish.bag.length===0),'selling fish gives money');
  await p.click('#btnFishBack');await p.click('#btnFishShop');ok(await p.isDisabled('#rod-silver'),'a rod that costs too much cannot be bought');
  await p.click('#rod-bamboo');ok(await p.evaluate(()=>save.fish.coins===58&&save.fish.rod==='bamboo'&&save.fish.place==='lake'),'buying a rod costs money and opens the next place');
  await p.click('#btnFishBack');await p.click('#btnFishLucky');await p.click('#fishBody [data-ok="1"]');await p.click('#btnLuckyNext');
  ok((await p.textContent('#btnFishLucky')).includes('3'),'a right answer gives lucky bait');
  await p.click('#fishBtn');ok(await p.evaluate(()=>F.lucky&&save.fish.lucky===2),'a cast uses one lucky bait');
  await p.click('#btnFishBook');ok((await p.textContent('#fishBody h2')).includes('1/30'),'fish book counts the kinds');
  const odds=await p.evaluate(()=>{let m=0,o=0;const ids=new Set();for(let i=0;i<4000;i++){const c=fRoll(false);if(c.money)m++;else ids.add(c.fish.place);if(fRoll(true).money)o++;}return {m:m/4000,o:o/4000,ids:[...ids]};});
  ok(odds.m>.11&&odds.m<.19&&odds.o>odds.m&&odds.ids.length===1&&odds.ids[0]===1,'money odds are right and fish belong to the place '+JSON.stringify(odds));
  // Sounds: every event was heard, the output is real and not too loud, and the sound button stops everything
  const heard=await p.evaluate(()=>[...new Set(FSND.heard)]);
  ok(['cast','splash','bite','reel','up','coins','snap','buy','good'].every(x=>heard.includes(x)),'fishing sounds play '+heard.join(' '));
  await p.click('#btnFishBack');
  const loud=await p.evaluate(async()=>{const a=FSND.tap.context.createAnalyser();a.fftSize=2048;FSND.tap.connect(a);const d=new Float32Array(2048);let m=0;FSND.play('splash');FSND.play('up');for(let i=0;i<25;i++){await new Promise(r=>setTimeout(r,20));a.getFloatTimeDomainData(d);for(const v of d)m=Math.max(m,Math.abs(v));}return m;});
  ok(loud>.02&&loud<1,'fishing sound level is fine '+loud.toFixed(2));
  await p.click('#btnFishSound');const n0=await p.evaluate(()=>{const n=FSND.heard.length;FSND.play('coins');return FSND.heard.length-n;});await p.waitForTimeout(150);
  ok(n0===0&&await p.evaluate(()=>FSND.level==='suspended'&&save.fish.mute===true),'the sound button turns every fishing sound off');
  await p.click('#btnFishSound');await p.waitForTimeout(150);ok(await p.evaluate(()=>FSND.level==='running'),'the sound can be turned on again');
  await p.click('#btnFishMap');ok(await p.isVisible('#map'),'fishing returns to the map');
}
// The 3D fishing trial (?3d): every place is drawn with WebGL without errors, one fish is shown, and without ?3d nothing is loaded
async function fishing3d(b,errs){
  const p=await (await b.newContext({viewport:{width:700,height:600}})).newPage();p.on('pageerror',e=>errs.push('3d: '+e.message));
  const got=[];p.on('request',q=>got.push(q.url()));
  await p.goto('http://localhost:8765/');ok(!got.some(u=>u.includes('three'))&&await p.evaluate(()=>FISH_3D_VIEW.state==='off'),'3D is off and not downloaded without ?3d');
  await p.goto('http://localhost:8765/?3d');await p.click('#btnFishing');await p.waitForFunction(()=>FISH_3D_VIEW.info&&FISH_3D_VIEW.info.render.triangles>0);
  const r=await p.evaluate(async()=>{const wait=()=>new Promise(d=>setTimeout(d,250));fsave().rods=F_RODS.map(x=>x.id);const seen=[];
    for(const P of F_PLACES){save.fish.place=P.id;openFishing();for(const f of P.fish.concat(F_MONEY)){F.c=f.v.length?{money:f,v:1}:{fish:f,kg:1,v:1};fPhase('reel');F.next=99;fDraw();if(FISH_3D_VIEW.hooked!==f.id)seen.push([f.id+' is not shown under water']);fPhase('up');fDraw();}await wait();seen.push([P.id,FISH_3D_VIEW.state,FISH_3D_VIEW.info.render.calls,!!$('fish3d')]);}return seen;});
  ok(r.length===5&&r.every(x=>x[1]==='ready'&&x[2]>20&&x[3]),'3D draws all five places and all 30 fish '+JSON.stringify(r));
}
(async()=>{
  const b=await chromium.launch({args:['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream']});
  const ctx=await b.newContext();await ctx.grantPermissions(['microphone']);const p=await ctx.newPage();
  const errs=[];p.on('pageerror',e=>errs.push(e.message));
  const fishRun=fishing(b,errs).catch(e=>ok(false,'fishing checks finished: '+e.message));
  // 3D is drawn by the processor here and is heavy, so it waits: fishing checks need good timing
  const run3d=fishRun.then(()=>fishing3d(b,errs)).catch(e=>ok(false,'3D checks finished: '+e.message));
  await p.goto('http://localhost:8765/');
  // Levels
  await p.click('#node1');await p.click('#btnStart');ok(await p.isVisible('#qcard'),'level 1 starts');
  await p.click('#btnQuit');await p.click('#btnQuitYes');
  // Speaking + recording
  await p.click('#btnSpeakLab');await p.click('#btnPartA1');
  ok(await p.isVisible('#btnRec'),'record button shown');
  await p.click('#btnRec');await p.waitForTimeout(1200);await p.click('#btnRec');await p.waitForTimeout(600);
  ok(await p.isVisible('#btnHearMe'),'recording can be played back');
  await p.click('#btnSpeakQuit');await p.click('#btnSpeakMap');
  // Words
  await p.click('#btnWords');await p.click('#btnWordsGo');ok(await p.isVisible('#btnWordNext'),'word practice starts');
  await p.click('#btnWordsQuit');await p.click('#btnWordsMap');
  // Listening controls: pause keeps the place, continue does not restart, back is shown while listening
  await p.click('#btnListen');await p.click('#btnLPartA2');
  await p.click('.lplay');ok((await p.textContent('.lplay')).includes('Pause')&&await p.isVisible('.lback'),'listening shows pause and back while playing');
  await p.evaluate(()=>{});await p.click('.lplay');ok((await p.textContent('.lplay')).includes('Continue')&&(await p.textContent('.lwhere')).includes('paused'),'pause keeps the place');
  await p.click('.lplay');ok((await p.textContent('.lplay')).includes('Pause'),'continue plays again from the same place');
  await p.click('.lplay');await p.click('#btnListenQuit');await p.click('#btnListenMap');
  // Listening: every test, all five parts, with the right answers
  const KEYS={
    A:{p1:{Harry:'B',Holly:'E',William:'F',Robert:'D',Katy:'G'},p2:['10.30','Parker','animals','shirt','5'],
       p3:{necklace:'G',honey:'C',dictionary:'E',violin:'H',sunglasses:'D'},p4:[2,1,1,1,2],
       p5:[['yellow','birdBoat'],['purple','umbSmall'],['green','fishRock']],w5:[['boat','Sam'],['sign','cafe']]},
    B:{p1:{Sophia:'B',Helen:'D',George:'G',David:'C',Betty:'F'},p2:['quarter past nine','Taylor','12','towel','pizza'],
       p3:{Emma:'H',Frank:'D',Holly:'A',Richard:'F',Sarah:'G'},p4:[0,1,2,0,1],
       p5:[['blue','birdTree'],['brown','dogSmall'],['pink','flowerDog']],w5:[['kite','Tom'],['sign','park']]}};
  for(const [id,K] of Object.entries(KEYS)){
    await p.click('#btnListen');await p.click('#btnLFull'+id);
    const res=async n=>{ok((await p.textContent('#lresult')).includes('5 out of 5'),'listening test '+id+' part '+n+' scores 5/5');await p.click('#btnLNext');};
    for(const [n,v] of Object.entries(K.p1))await p.selectOption('#p1-'+n,await p.$eval('.people .pcard[data-orig="'+v+'"] .plet',e=>e.textContent));await p.click('#btnLCheck');await res(1);
    for(const [i,v] of K.p2.entries())await p.fill('#p2-'+i,v);await p.click('#btnLCheck');await res(2);
    for(const [n,v] of Object.entries(K.p3))await p.selectOption('#p3-'+n,await p.$eval('.places .pcard[data-orig="'+v+'"] .plet',e=>e.textContent));await p.click('#btnLCheck');await res(3);
    for(const [i,j] of K.p4.entries())await p.click('.opt3[data-q="'+i+'"][data-orig="'+j+'"]');await p.click('#btnLCheck');await res(4);
    for(const [c,o] of K.p5){await p.click('#col-'+c);await p.click('#o-'+o);}
    for(const [o,w] of K.w5){await p.click('#col-write');await p.click('#o-'+o);await p.fill('#w-'+o,w);await p.click('#w-ok');}
    await p.click('#btnLCheck');await res(5);
    ok((await p.textContent('#listenBody')).includes('25 / 25'),'listening test '+id+' total 25/25');
    await p.click('#btnListenMenu');await p.click('#btnListenMap');
  }
  // Reading typing mode: on by default; check the article and spelling hints, then switch it off for the tap tests below
  await p.click('#btnRead');ok(await p.isChecked('#readTypeSwitch'),'reading typing mode is on by default');
  await p.click('#btnRPartA1');
  await p.fill('#rin','tent');await p.click('#btnRCheck');ok((await p.textContent('#rfb')).includes('Remember to copy "a"'),'typing mode explains a missing article');await p.click('#btnRNext');
  await p.fill('#rin','a mechanik');await p.click('#btnRCheck');ok((await p.textContent('#rfb')).includes('Check your spelling'),'typing mode spots a spelling mistake');await p.click('#btnRNext');
  await p.fill('#rin','A Suitcase');await p.click('#btnRCheck');ok((await p.textContent('#rfb')).includes('✅'),'typing mode accepts the right answer');
  await p.click('#btnReadQuit');await p.uncheck('#readTypeSwitch');await p.click('#btnReadMap');
  // Reading & Writing: Test A, Parts 1-4, all answers right
  await p.click('#btnRead');await p.click('#btnRFullA');
  const rnext=async()=>p.click('#btnRNext');
  for(const w of ['a tent','a mechanic','a suitcase','a torch','honey','a passenger','a calendar','an ambulance','flour','a dictionary']){await p.click('.rbank .word[data-w="'+w+'"]');await rnext();}
  ok((await p.textContent('#rresult')).includes('10 out of 10'),'reading part 1 scores 10/10');await p.click('#btnRPartNext');
  for(const l of ['B','G','A','H','D']){await p.click('#r2-'+l);await rnext();}
  ok((await p.textContent('#rresult')).includes('5 out of 5'),'reading part 2 scores 5/5');await p.click('#btnRPartNext');
  for(const w of ['gloves','stones','whispered','heavy','biscuits']){await p.click('.wordbox .word[data-w="'+w+'"]');await rnext();}
  await p.click('#r3t-B');await rnext();
  ok((await p.textContent('#rresult')).includes('6 out of 6'),'reading part 3 scores 6/6');await p.click('#btnRPartNext');
  for(const w of ['can','more','their','without','isn’t','of','uses','when','have','an']){await p.click('.opt[data-w="'+w+'"]');await rnext();}
  ok((await p.textContent('#rresult')).includes('10 out of 10'),'reading part 4 scores 10/10');await p.click('#btnRPartNext');
  ok((await p.textContent('#readBody')).includes('31 / 31'),'reading total 31/31');
  await p.click('#btnReadMenu');await p.click('#btnReadMap');
  await p.click('#btnRead');await p.click('#btnRFull2A');
  const rin=async t=>{await p.fill('#rin',t);await p.click('#btnRCheck');await p.click('#btnRNext');};
  for(const t of ['six o’clock','eggs','laughed','the river','a small net','catch any','a torch'])await rin(t);
  ok((await p.textContent('#rresult')).includes('7 out of 7'),'reading part 5 scores 7/7');await p.click('#btnRPartNext');
  for(const t of ['have','of','be','to','some'])await rin(t);
  ok((await p.textContent('#rresult')).includes('5 out of 5'),'reading part 6 scores 5/5');await p.click('#btnRPartNext');
  await p.fill('#r7text','Tom took his dog to the park. The dog saw a ball and ran away. It jumped into the pond, so it was very wet.');
  await p.click('#btnR7Copy');const m7=await p.inputValue('#r7msg');
  ok(m7.includes('Tranh 3:')&&m7.includes('jumped into the pond'),'part 7 message has the pictures and the story');
  await p.click('#btnR7Done');ok((await p.textContent('#rresult')).includes('Cô Dương'),'part 7 can be finished');await p.click('#btnRPartNext');
  ok((await p.textContent('#readBody')).includes('12 / 12'),'reading parts 5-7 total 12/12');
  await p.click('#btnReadMenu');await p.click('#btnReadMap');
  // Reading & Writing: Test B, all seven parts
  await p.click('#btnRead');await p.click('#btnRFullB');
  for(const w of ['a skyscraper','a factory','a desert','an octopus','a swan','scissors','geography','a timetable','a nest','an airport']){await p.click('.rbank .word[data-w="'+w+'"]');await rnext();}
  ok((await p.textContent('#rresult')).includes('10 out of 10'),'reading B part 1 scores 10/10');await p.click('#btnRPartNext');
  for(const l of ['D','G','A','E','H']){await p.click('#r2-'+l);await rnext();}
  ok((await p.textContent('#rresult')).includes('5 out of 5'),'reading B part 2 scores 5/5');await p.click('#btnRPartNext');
  for(const w of ['taxi','excited','bought','museum','photos']){await p.click('.wordbox .word[data-w="'+w+'"]');await rnext();}
  await p.click('#r3t-B');await rnext();
  ok((await p.textContent('#rresult')).includes('6 out of 6'),'reading B part 3 scores 6/6');await p.click('#btnRPartNext');
  for(const w of ['to','very','have','its','colour','so','might','anything','for','most']){await p.click('.opt[data-w="'+w+'"]');await rnext();}
  ok((await p.textContent('#rresult')).includes('10 out of 10'),'reading B part 4 scores 10/10');await p.click('#btnRPartNext');
  ok((await p.textContent('#readBody')).includes('31 / 31'),'reading B parts 1-4 total 31/31');
  await p.click('#btnReadMenu');await p.click('#btnRFull2B');
  for(const t of ['a car','very hungry','his backpack','a towel','their street','Smoky','a box of chocolates'])await rin(t);
  ok((await p.textContent('#rresult')).includes('7 out of 7'),'reading B part 5 scores 7/7');await p.click('#btnRPartNext');
  for(const t of ['was','to','then','had','next'])await rin(t);
  ok((await p.textContent('#rresult')).includes('5 out of 5'),'reading B part 6 scores 5/5');await p.click('#btnRPartNext');
  await p.click('#btnR7Copy');ok((await p.inputValue('#r7msg')).includes('The cat jumps on the table'),'reading B part 7 message has the pictures');
  await p.click('#btnR7Done');await p.click('#btnRPartNext');
  ok((await p.textContent('#readBody')).includes('12 / 12'),'reading B parts 5-7 total 12/12');
  await p.click('#btnReadMenu');await p.click('#btnReadMap');
  // Grammar: answer every question of every topic correctly (checks that all 60 questions are answerable)
  await p.click('#btnGrammar');
  const topics=await p.evaluate(()=>GRAMMAR.map(t=>({id:t.id,qs:t.qs.map(q=>({t:q.t,n:q.c?q.c.length:0}))})));
  for(const T of topics){
    await p.click('#gtopic-'+T.id);await p.click('#btnGStart');
    for(const q of T.qs){
      if(q.t==='order'){for(let i=0;i<q.n;i++)await p.click('.bank .word[data-i="'+i+'"]');await p.click('#btnGCheck');}
      else await p.click('[data-ok="1"]');
      await p.click('#btnGNext');
    }
    ok((await p.textContent('#gscore')).includes('6 / 6'),'grammar '+T.id+' scores 6/6');await p.click('#btnGMenu');
  }
  await p.click('#btnGrammarMap');
  // Voice settings and the pronunciation check (level 1)
  await p.click('#btnVoice');ok(await p.isVisible('#btnVoiceClose'),'voice settings open');
  const hasSR=await p.evaluate(()=>!!SRC);
  if(hasSR){await p.check('#pronSwitch');ok(await p.evaluate(()=>localStorage.getItem('winFlyersQuest.pron')==='1'),'parent can turn the pronunciation check on');}
  await p.click('#btnVoiceClose');
  const s1=await p.evaluate(()=>pronScore("I'm ten years old.",['I am 10 years old']));
  ok(s1.ok===4&&s1.max===4,'pronunciation match handles contractions and numbers');
  const s2=await p.evaluate(()=>pronScore('The kite is in a tall tree.',['the kite is in a tree','the kite is in the tree']));
  ok(s2.ok===6&&s2.max===7&&s2.items.find(x=>!x.ok).text==='tall','pronunciation match finds the missing word');
  if(hasSR){await p.click('#btnSpeakLab');await p.click('#btnPartA4');await p.click('#btnSpeakNext');await p.click('#btnSpeakModel');
    ok(await p.isVisible('#btnPron'),'speaking model shows the pronunciation check');await p.click('#btnSpeakQuit');await p.click('#btnSpeakMap');}
  // Today's mission: three tasks, the grammar task opens the right topic, finishing all three starts a streak
  await p.click('#btnMission');const mtasks=await p.evaluate(()=>planMission().tasks);
  ok(mtasks.length===3&&mtasks[0].k==='words'&&mtasks[1].k==='grammar','mission has three tasks');
  const allDone=await p.evaluate(()=>{const td=today();const m=planMission();
    save.days[td]=Object.assign(save.days[td]||{},{w:12});
    (save.grammarLog=save.grammarLog||[]).push({d:td,topic:m.tasks[1].id,score:6,max:6});
    const t=m.tasks[2];const log={read:'readLog',listen:'listenLog'}[t.k];
    if(log)(save[log]=save[log]||[]).push({d:td,test:'A',part:t.part,score:5,max:5});else (save.speakLog=save.speakLog||[]).push({d:td,test:'A',parts:[t.part],good:1,more:0});
    persist();return m.tasks.every(taskDone);});
  ok(allDone,'mission tasks are detected as done');
  await p.click('#btnMissionMap');ok((await p.textContent('#hudStreak')).includes('1')&&(await p.textContent('#btnMission')).includes('3/3'),'finishing the mission starts the streak');
  // Report
  await p.click('#btnProgress');await p.click('#btnReport');
  const rep=await p.inputValue('#reportText');ok(rep.includes('LUYỆN NGHE')&&rep.includes('Part 5: lần gần nhất 5/5'),'parent report includes listening');
  ok(rep.includes('ĐỌC VÀ VIẾT')&&rep.includes('Part 4: lần gần nhất 10/10')&&rep.includes('Part 7 (viết truyện): 2 bài'),'parent report includes reading');
  ok(rep.includes('NGỮ PHÁP')&&rep.includes('Made of…: tốt nhất 6/6'),'parent report includes grammar');
  // Profiles: add a second child, check her progress starts empty, then switch back and check Win's progress is still there
  const winBefore=await p.evaluate(()=>JSON.stringify(save));
  await p.click('#btnProfile');await p.fill('#newName','Mai');await p.click('#btnAddProfile');await p.waitForLoadState('load');
  ok((await p.textContent('.brand h1'))==="Mai's Flyers Quest",'new profile shows her name');
  ok(await p.evaluate(()=>!save.listenLog&&Object.keys(save.best).length===0),'new profile starts with empty progress');
  await p.click('#btnProfile');await p.click('#prof-win');await p.waitForLoadState('load');
  ok((await p.textContent('.brand h1'))==="Win's Flyers Quest"&&(await p.evaluate(()=>JSON.stringify(save)))===winBefore,'switching back keeps Win\'s progress');
  await p.click('#btnProfile');const mid=await p.evaluate(()=>PROFILES.list.find(x=>x.name==='Mai').id);
  await p.click('#profdel-'+mid);await p.click('#btnRemoveYes');
  ok(await p.evaluate(m=>!PROFILES.list.some(x=>x.id===m)&&localStorage.getItem('winFlyersQuest.v1.p.'+m)===null,mid),'a profile can be removed');
  await fishRun;await run3d;
  ok(errs.length===0,'no page errors '+JSON.stringify(errs));
  await b.close();srv.close();
})();
