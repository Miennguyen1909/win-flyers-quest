/* ---------- VOICE SETTINGS + PRONUNCIATION CHECK (level 1) ----------
   Voice settings: choose the best English voice the device has (device-wide, key winFlyersQuest.voice).
   Pronunciation check: the browser's speech recognition (Chrome/Edge: Google or Microsoft servers; Safari: Apple)
   turns the child's reading into words, and we mark which words of the model sentence it understood.
   It is NOT a phoneme-level pronunciation score. It is OFF until a parent turns it on (key winFlyersQuest.pron),
   because the child's voice leaves the device. ---------- */
const PRON_KEY='winFlyersQuest.pron';
const SRC=(()=>{try{return window.SpeechRecognition||window.webkitSpeechRecognition||null;}catch(e){return null;}})();
function pronOn(){try{return localStorage.getItem(PRON_KEY)==='1';}catch(e){return false;}}
function saveVSET(){try{localStorage.setItem(VKEY,JSON.stringify(VSET));}catch(e){}pickVoice();if(typeof lPick==='function')lPick();}
function voiceLabel(v){return v.name.replace(/^Microsoft\s+/,'').replace(/\s*-\s*English.*$/,'')+' · '+v.lang+(vScore(v)>=14?' ★':'');}

/* --- settings panel --- */
function openVoice(){overlay(c=>{
  c.appendChild(el('div','big','🗣️'));const h=el('h2',null,'Voices');h.id='ovTitle';c.appendChild(h);
  const vs=enVoices();
  if(!canSpeak||!vs.length){c.appendChild(el('p',null,'This browser has no English voice. Try Microsoft Edge or Google Chrome.'));}
  else{
    c.appendChild(el('p','sub',vs.length+' English voices on this device. ★ = very good British voice.'));
    const mk=(label,id,cur,fallback)=>{const w=el('label','vrow');w.appendChild(el('b',null,label));const s=el('select','lsel vsel');s.id=id;
      vs.forEach(v=>s.appendChild(new Option(voiceLabel(v),v.name)));s.value=(vs.find(v=>v.name===cur)||fallback||vs[0]).name;w.appendChild(s);c.appendChild(w);return s;};
    const sMain=mk('Teacher Alex, women and girls','vMain',VSET.main,VOICE);
    const sSec=mk('Men and boys (Listening)','vSecond',VSET.second,(typeof LV!=='undefined'&&LV.man)||vs[1]);
    const test=el('div','row');test.style.justifyContent='center';
    const t1=el('button','btn ghost small','▶ Test voice 1');t1.onclick=()=>{VSET.main=sMain.value;saveVSET();say('Hello! I am Teacher Alex. Let’s practise English together.');};
    const t2=el('button','btn ghost small','▶ Test voice 2');t2.onclick=()=>{VSET.second=sSec.value;saveVSET();if(typeof playScript==='function')playScript([['M','Hello! Shall we play football after school?']]);};
    test.append(t1,t2);c.appendChild(test);
    sMain.onchange=()=>{VSET.main=sMain.value;saveVSET();};sSec.onchange=()=>{VSET.second=sSec.value;saveVSET();};
  }
  const tips=el('details','script');tips.appendChild(el('summary',null,'💡 Phụ huynh: cách có giọng Anh-Anh hay hơn'));
  ['Laptop Windows: mở game bằng trình duyệt Microsoft Edge. Edge có sẵn giọng "Natural" của Microsoft (ví dụ Sonia, Ryan, Libby, Maisie – English United Kingdom), nghe rất giống người thật. Cần có mạng.',
   'Google Chrome: chọn giọng "Google UK English Female" hoặc "Google UK English Male". Cần có mạng.',
   'MacBook: Cài đặt hệ thống → Trợ năng → Nội dung được đọc → Giọng hệ thống → Quản lý giọng nói → English (United Kingdom), tải giọng loại "Nâng cao" hoặc "Cao cấp", rồi tải lại trang game.',
   'iPad: Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Anh → Tiếng Anh (Vương quốc Anh), tải giọng loại "Nâng cao" hoặc "Cao cấp", rồi mở lại game.',
   'Chọn xong giọng ở trên, bấm "Test" để nghe thử. Lựa chọn được nhớ trên máy này.'].forEach(t=>tips.appendChild(el('p',null,t)));
  c.appendChild(tips);
  /* parent switch for the pronunciation check */
  const pw=el('div','tipcard');pw.style.textAlign='left';pw.appendChild(el('b',null,'🎯 Kiểm tra phát âm (dành cho phụ huynh)'));
  if(!SRC){pw.appendChild(el('span',null,'Trình duyệt này chưa hỗ trợ. Hãy dùng Chrome hoặc Edge trên laptop, hoặc Safari trên iPad.'));}
  else{
    pw.appendChild(el('span',null,'Khi bật, bé đọc câu mẫu và máy cho biết từ nào nghe rõ, từ nào chưa rõ. Để nhận dạng, giọng đọc của bé được gửi tới máy chủ của hãng trình duyệt (Google, Microsoft hoặc Apple). Game không lưu bản ghi. Đây là kiểm tra "máy có hiểu không", chưa phải chấm từng âm.'));
    const lab=el('label','vrow vchk');const cb=el('input');cb.type='checkbox';cb.id='pronSwitch';cb.checked=pronOn();
    cb.onchange=()=>{try{localStorage.setItem(PRON_KEY,cb.checked?'1':'0');}catch(e){}};lab.appendChild(cb);lab.appendChild(el('span',null,' Bật kiểm tra phát âm trên máy này'));pw.appendChild(lab);
  }
  c.appendChild(pw);
  const cl=el('button','btn','Close');cl.id='btnVoiceClose';cl.onclick=closeOverlay;c.appendChild(cl);
});}

/* --- word matching (pure, tested in tests/smoke.js) --- */
const P_CONTR={"i'm":'i am',"you're":'you are',"we're":'we are',"they're":'they are',"it's":'it is',"he's":'he is',"she's":'she is',"that's":'that is',"what's":'what is',
  "there's":'there is',"i've":'i have',"we've":'we have',"you've":'you have',"they've":'they have',"i'll":'i will',"you'll":'you will',"we'll":'we will',"it'll":'it will',
  "don't":'do not',"doesn't":'does not',"didn't":'did not',"can't":'can not',"cannot":'can not',"isn't":'is not',"aren't":'are not',"wasn't":'was not',"weren't":'were not',
  "won't":'will not',"haven't":'have not',"hasn't":'has not',"couldn't":'could not',"shouldn't":'should not',"let's":'let us',"i'd":'i would'};
const P_NUM=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
function pWords(s){
  s=String(s).toLowerCase().replace(/[’‘`]/g,"'").replace(/[“”"]/g,' ');
  const out=[];s.split(/[^a-z0-9']+/).forEach(t=>{t=t.replace(/^'+|'+$/g,'');if(!t)return;
    if(P_CONTR[t]){out.push(...P_CONTR[t].split(' '));return;}
    if(/^\d+$/.test(t)&&+t<=20){out.push(P_NUM[+t]);return;}
    out.push(t.replace(/'/g,''));});
  return out;
}
function pronScore(sentence,alts){
  const heard=new Set();alts.forEach(a=>pWords(a).forEach(w=>heard.add(w)));
  const toks=String(sentence).split(/\s+/).filter(t=>pWords(t).length);
  const items=toks.map(t=>{const ws=pWords(t);return {text:t.replace(/[.,!?;:“”"]+$/,'').replace(/^[“"]+/,''),words:ws,ok:ws.every(w=>heard.has(w))};});
  return {items,ok:items.filter(x=>x.ok).length,max:items.length};
}

/* --- the check button, shown under a model sentence --- */
function pronCheck(parent,sentence){
  if(!SRC||!sentence||/\.\.\.|…|\(/.test(sentence))return;
  const box=el('div','pron');parent.appendChild(box);
  if(!pronOn()){box.appendChild(el('p','sub','🎯 Pronunciation check is off. A parent can turn it on in 🗣️ Voice.'));return;}
  const btn=el('button','btn small','🎯 Read it and check my words');btn.id='btnPron';const out=el('div','pronout');box.append(btn,out);
  let rec=null;
  btn.onclick=()=>{
    if(rec){try{rec.stop();}catch(e){}return;}
    try{if(canSpeak)speechSynthesis.cancel();}catch(e){}
    out.textContent='';let got=false;
    try{rec=new SRC();}catch(e){out.appendChild(el('p','sub','Sorry, the check does not work here.'));return;}
    rec.lang='en-GB';rec.interimResults=false;rec.maxAlternatives=5;rec.continuous=false;
    btn.textContent='⏹ I finished';btn.classList.add('on');
    rec.onresult=e=>{got=true;const alts=[];for(const res of e.results)for(let i=0;i<res.length;i++)alts.push(res[i].transcript);showResult(alts);};
    rec.onerror=e=>{const er=e&&e.error;out.textContent='';out.appendChild(el('p','sub',er==='not-allowed'||er==='service-not-allowed'?'🎤 The microphone is not allowed. Ask a parent to allow it.':er==='no-speech'?'I didn’t hear you. Try again, a bit louder!':er==='network'?'The check needs the internet. Try again later.':'Sorry, the check did not work. Try again.'));};
    rec.onend=()=>{rec=null;btn.classList.remove('on');btn.textContent='🎯 Try again';if(!got&&!out.childNodes.length)out.appendChild(el('p','sub','I didn’t hear you. Try again!'));};
    try{rec.start();out.appendChild(el('p','sub','🎙️ Listening… read the sentence now.'));}catch(e){rec=null;btn.classList.remove('on');btn.textContent='🎯 Try again';}
  };
  function showResult(alts){
    out.textContent='';const r=pronScore(sentence,alts);
    const chips=el('div','pchips');r.items.forEach(it=>{const b=el('button','pchip '+(it.ok?'ok':'no'),it.text);b.type='button';b.title=it.ok?'Clear!':'Tap to listen';b.onclick=()=>say(it.text);chips.appendChild(b);});
    out.appendChild(chips);
    out.appendChild(el('p','prompt',r.ok===r.max?'🌟 Every word was clear!':'👂 '+r.ok+' of '+r.max+' words were clear. Tap the red words to listen, then try again.'));
    out.appendChild(el('p','sub','The computer heard: “'+(alts[0]||'')+'”. This checks if the computer understands each word. It is not a full pronunciation score.'));
    save.pronLog=save.pronLog||[];save.pronLog.push({d:today(),ok:r.ok,max:r.max});if(save.pronLog.length>200)save.pronLog=save.pronLog.slice(-200);
    const miss=r.items.filter(x=>!x.ok).map(x=>x.words.join(' '));save.pronMiss=save.pronMiss||{};miss.forEach(w=>{save.pronMiss[w]=(save.pronMiss[w]||0)+1;});
    logDay('p');persist();
  }
}
$('btnVoice').hidden=!canSpeak&&!SRC;$('btnVoice').onclick=openVoice;
