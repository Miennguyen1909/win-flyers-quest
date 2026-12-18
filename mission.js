/* ---------- TODAY'S MISSION: three tasks a day (about 20 minutes) and a streak of days in a row.
   Task 1: Word Power. Task 2: the weakest or next grammar topic. Task 3: one part of Reading & Writing,
   Listening or Speaking, rotating (Reading & Writing three days out of five, because it is the weakest skill).
   The plan for a day is saved in save.mission so it does not change during the day.
   A task counts as done when its log has an entry for today, so no hooks are needed. ---------- */
const M_BADGE={id:'streak7',icon:'🔥',name:'Week Hero',how:'Finish the daily mission 7 days in a row'};
ALL_BADGES.push(M_BADGE);
function dayNo(d){const [y,m,x]=d.split('-').map(Number);return Math.round(Date.UTC(y,m-1,x)/864e5);}
function bestRatio(log,part,key){const xs=(log||[]).filter(x=>x[key||'part']===part&&x.max);return xs.length?Math.max(...xs.map(x=>x.score/x.max)):null;}
function pickPart(log,parts){const undone=parts.find(n=>bestRatio(log,n)==null);if(undone)return undone;return parts.slice().sort((a,b)=>bestRatio(log,a)-bestRatio(log,b))[0];}
function planMission(){
  const td=today(),n=dayNo(td);
  if(save.mission&&save.mission.d===td)return save.mission;
  const tasks=[{k:'words'}];
  const gl=save.grammarLog||[];
  const weak=GRAMMAR.filter(T=>{const b=gBest(T.id);return b!=null&&b<5;}).sort((a,b)=>gBest(a.id)-gBest(b.id));
  const undone=GRAMMAR.filter(T=>gBest(T.id)==null);
  const g=weak[0]||undone[0]||GRAMMAR[n%GRAMMAR.length];tasks.push({k:'grammar',id:g.id});
  const kind=['read','listen','read','speak','read'][n%5];
  const test=n%2?'B':'A';
  if(kind==='read')tasks.push({k:'read',test,part:pickPart(save.readLog,R_READY)});
  else if(kind==='listen')tasks.push({k:'listen',test,part:pickPart(save.listenLog,[1,2,3,4,5])});
  else{const said=new Set();(save.speakLog||[]).forEach(x=>(x.parts||[]).forEach(k=>said.add(k)));tasks.push({k:'speak',test,part:[1,2,3,4].find(k=>!said.has(k))||(n%4)+1});}
  save.mission={d:td,tasks};persist();return save.mission;
}
function taskDone(t){
  const td=today();
  if(t.k==='words'){const x=(save.days||{})[td]||{};const st=wstat();return (x.w||0)>=10||(st.due===0&&newLeft()===0&&(x.w||0)>0)||(st.due===0&&newLeft()===0&&WORDS.every(o=>save.words[o.w]));}
  if(t.k==='grammar')return (save.grammarLog||[]).some(x=>x.d===td&&x.topic===t.id);
  if(t.k==='read')return (save.readLog||[]).some(x=>x.d===td&&x.part===t.part);
  if(t.k==='listen')return (save.listenLog||[]).some(x=>x.d===td&&x.part===t.part);
  if(t.k==='speak')return (save.speakLog||[]).some(x=>x.d===td&&(x.parts||[]).includes(t.part));
  return false;
}
function missionCount(){const m=planMission();return m.tasks.filter(taskDone).length;}
function missionStreak(){
  const days=save.missionDays||{};let d=today();if(!days[d])d=addDays(d,-1);let n=0;while(days[d]){n++;d=addDays(d,-1);}return n;
}
function checkMission(){
  const m=planMission(),done=m.tasks.filter(taskDone).length,td=today();
  if(done===m.tasks.length&&!(save.missionDays||{})[td]){save.missionDays=save.missionDays||{};save.missionDays[td]=1;persist();
    if(missionStreak()>=7){const b=award('streak7');if(b)renderHud();}return true;}
  return false;
}
function taskInfo(t){
  if(t.k==='words'){const st=wstat();return {icon:'📚',title:'Word Power',sub:'Review '+Math.min(st.due,REVIEW_MAX)+' words and learn '+Math.min(newLeft(),WORDS.filter(o=>!save.words[o.w]).length)+' new words',go:()=>startWords(null,false),alt:openWords};}
  if(t.k==='grammar'){const T=GRAMMAR.find(x=>x.id===t.id);const b=gBest(T.id);return {icon:'🧩',title:'Grammar: '+T.name,sub:b==null?'A new topic: read the tip, then 6 questions':'Best so far '+b+'/6. Try to get 5 or 6!',go:()=>openGTopic(T)};}
  if(t.k==='read'){const T=READ_TESTS.find(x=>x.id===t.test)||READ_TESTS[0];return {icon:'📖',title:'Reading & Writing · Part '+t.part,sub:R_PARTS[t.part]+' · '+T.name,go:()=>startRead(T,[t.part])};}
  if(t.k==='listen'){const T=LISTEN_TESTS.find(x=>x.id===t.test)||LISTEN_TESTS[0];return {icon:'🎧',title:'Listening · Part '+t.part,sub:L_PARTS[t.part]+' · '+T.name,go:()=>startListen(T,[t.part])};}
  const T=SPEAK_TESTS.find(x=>x.id===t.test)||SPEAK_TESTS[0];return {icon:'🎤',title:'Speaking · Part '+t.part,sub:PART_NAMES[t.part]+' · '+T.name,go:()=>startSpeak(T,[t.part])};
}
function openMission(){
  const just=checkMission();const m=planMission();const p=$('missionBody');p.textContent='';
  p.appendChild(el('h2',null,'🎯 Today’s mission')).style.fontSize='30px';
  const done=m.tasks.filter(taskDone).length,streak=missionStreak();
  const head=el('div','tiles');head.style.gridTemplateColumns='1fr 1fr';[[done+'/'+m.tasks.length,'Tasks done today'],['🔥 '+streak,streak===1?'day in a row':'days in a row']].forEach(x=>{const t=el('div','tile');t.appendChild(el('div','n',x[0]));t.appendChild(el('div','l',x[1]));head.appendChild(t);});p.appendChild(head);
  const tip=el('div','tipcard');tip.appendChild(el('b',null,'👩‍🏫 Cô Dương:'));
  tip.appendChild(el('span',null,done===m.tasks.length?'Con đã xong nhiệm vụ hôm nay. Giỏi lắm! Ngày mai quay lại để giữ chuỗi ngày học nhé 🔥':'Mỗi ngày 3 việc, khoảng 20 phút. Làm theo thứ tự từ trên xuống. Học đều mỗi ngày quan trọng hơn học thật nhiều trong một ngày.'));p.appendChild(tip);
  m.tasks.forEach((t,i)=>{const info=taskInfo(t),ok=taskDone(t);const c=el('div','card mtask'+(ok?' mdone':''));
    c.appendChild(el('span','mi',ok?'✅':info.icon));const tx=el('div','mt');tx.appendChild(el('b',null,(i+1)+'. '+info.title));tx.appendChild(el('span','sub',info.sub));c.appendChild(tx);
    const b=el('button','btn'+(ok?' ghost small':' sun'),ok?'Do it again':'Start ▶');b.id='mtask-'+i;b.onclick=info.go;c.appendChild(b);p.appendChild(c);});
  const r=el('div','row');r.style.justifyContent='center';const mb=el('button','btn','🗺️ Back to the map');mb.id='btnMissionMap';mb.onclick=()=>{show('map');renderMap();};r.appendChild(mb);p.appendChild(r);
  show('mission');if(just)confetti();
}
const _renderMap=renderMap;renderMap=function(){_renderMap.apply(this,arguments);
  try{const just=checkMission();const m=planMission();const d=m.tasks.filter(taskDone).length;
    $('btnMission').textContent='🎯 Today’s mission '+d+'/'+m.tasks.length+(d===m.tasks.length?' ✅':'');
    $('hudStreak').textContent='🔥 '+missionStreak();if(just)confetti();}catch(e){}};
$('btnMission').onclick=openMission;
renderMap();
