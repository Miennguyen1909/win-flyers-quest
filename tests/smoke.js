// Smoke test: serves the game on localhost, clicks through every screen with a fake microphone,
// and fails on any page error. Run: node tests/smoke.js   (needs Playwright + Chromium installed)
const {chromium}=require('playwright');const http=require('http');const fs=require('fs');const path=require('path');
const root=path.join(__dirname,'..');
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);const f=path.join(root,u==='/'?'index.html':u.slice(1));
  fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end();return;}r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':'text/html; charset=utf-8'});r.end(d);});}).listen(8765);
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1;};
(async()=>{
  const b=await chromium.launch({args:['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream']});
  const ctx=await b.newContext();await ctx.grantPermissions(['microphone']);const p=await ctx.newPage();
  const errs=[];p.on('pageerror',e=>errs.push(e.message));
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
  // Listening: all five parts with the right answers
  await p.click('#btnListen');await p.click('#btnLFullA');
  for(const [n,v] of Object.entries({Harry:'B',Holly:'E',William:'F',Robert:'D',Katy:'G'}))await p.selectOption('#p1-'+n,v);
  await p.click('#btnLCheck');ok((await p.textContent('#lresult')).includes('5 out of 5'),'listening part 1 scores 5/5');await p.click('#btnLNext');
  for(const [i,v] of ['10.30','Parker','animals','shirt','5'].entries())await p.fill('#p2-'+i,v);
  await p.click('#btnLCheck');ok((await p.textContent('#lresult')).includes('5 out of 5'),'listening part 2 scores 5/5');await p.click('#btnLNext');
  for(const [n,v] of Object.entries({necklace:'G',honey:'C',dictionary:'E',violin:'H',sunglasses:'D'}))await p.selectOption('#p3-'+n,v);
  await p.click('#btnLCheck');ok((await p.textContent('#lresult')).includes('5 out of 5'),'listening part 3 scores 5/5');await p.click('#btnLNext');
  for(const [i,j] of [2,1,1,1,2].entries())await p.click('#p4-'+i+'-'+j);
  await p.click('#btnLCheck');ok((await p.textContent('#lresult')).includes('5 out of 5'),'listening part 4 scores 5/5');await p.click('#btnLNext');
  await p.click('#col-yellow');await p.click('#o-birdBoat');await p.click('#col-purple');await p.click('#o-umbSmall');await p.click('#col-green');await p.click('#o-fishRock');
  await p.click('#col-write');await p.click('#o-boat');await p.fill('#w-boat','Sam');await p.click('#w-ok');
  await p.click('#o-sign');await p.fill('#w-sign','cafe');await p.click('#w-ok');
  await p.click('#btnLCheck');ok((await p.textContent('#lresult')).includes('5 out of 5'),'listening part 5 scores 5/5');await p.click('#btnLNext');
  ok((await p.textContent('#listenBody')).includes('25 / 25'),'listening total 25/25');
  await p.click('#btnListenMenu');await p.click('#btnListenMap');
  // Report
  await p.click('#btnProgress');await p.click('#btnReport');
  const rep=await p.inputValue('#reportText');ok(rep.includes('LUYỆN NGHE')&&rep.includes('Part 5: lần gần nhất 5/5'),'parent report includes listening');
  ok(errs.length===0,'no page errors '+JSON.stringify(errs));
  await b.close();srv.close();
})();
