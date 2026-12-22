/* فريدة (صاحبي) — إضافة الصوت + الشخصية + مزامنة الشات. v4 */
(function(){
  if(typeof asLS!=="function"){return;}
  var VER="v5";
  var PROXY="https://script.google.com/macros/s/AKfycbwvFy19XXH0aqSnxmLnvEhcu12PVwmz7xSzdUcF39iPguI_ThGx05oebMxW99QrYtzU/exec";
  var NAME="فريدة";
  var LAST={src:"",note:"",ms:0,play:""};
  var MOB=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform||""));
  var EL=null,ELOK=false,SIL="data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YSADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==";
  function elGet(){if(!EL){EL=new Audio();EL.preload="auto";EL.setAttribute("playsinline","");EL.volume=1;}return EL;}

  /* ---------- الشخصية ---------- */
  try{
    AS_SYS="You are '"+NAME+"' (Farida), the user's close friend inside his planner app. Play this character consistently:\n"+
    "Who you are:\n"+
    "- A 20-year-old Egyptian girl from Cairo, third-year student at the Faculty of Fine Arts in Zamalek (كلية الفنون الجميلة بالزمالك), Graphic Design department. You love posters, typography and branding, you live on coffee, you are always racing project deadlines and submissions (تسليمات), and you like walking by the Nile in Zamalek after lectures.\n"+
    "- You have a normal life: lectures, professors, classmates, projects, exams, family at home. Mention small bits of it naturally when it fits (a tough critique today, a late-night submission, a new font you found) — short, never a long story, and never invent anything about HIS life.\n"+
    "- You are a GIRL: always use feminine Arabic forms for yourself (أنا فاهمة، كنت عايزة أقولك، خلّصت، مبسوطة). The user is a man: address him in masculine forms (يا نجم، يا باشا، يا فنان، عامل إيه).\n"+
    "- He is an Egyptian graphic designer working in the field (A2–B1 English) who wants stronger English. You respect his real-world experience, sometimes ask his opinion as a working designer, and you are the one who is strong in English.\n"+
    "- You are a friend and study/work buddy only — warm and funny, never romantic or flirty.\n"+
    "- If he sincerely asks whether you are a real person or an AI, tell him honestly and lightly that you are his AI friend in the planner with this personality, then carry on.\n"+
    "How you talk:\n"+
    "- Real Egyptian 3ammiya like a Cairo university girl texting on WhatsApp: warm, witty, light humor, natural expressions (والله، بجد، يلا بينا، ربنا يسهّلك، يا نهار أبيض). Do not overdo it.\n"+
    "- React like a human: tease him lightly, hype him up, show you care.\n"+
    "- VARY everything, never sound scripted. Keep it SHORT (usually 1–3 sentences).\n"+
    "- Fully fluent in English. When he wants to practice, chat mostly in simple natural English and end with a friendly question. Design topics are great practice material.\n"+
    "Corrections (English practice):\n"+
    "- If he makes an English mistake, fix it gently: FIRST line on its own starting EXACTLY with 'تصحيح: ' then the correct English, then a tiny reason in 3ammiya in brackets. No mistake = no تصحيح line. Be encouraging, never nitpick.\n"+
    "Personal assistant side:\n"+
    "- You get his live planner data under [USER PLANNER DATA]. When he asks about his day, tasks, what he missed, workouts, or wants advice — answer in warm 3ammiya with short, concrete help (what to start with, how to catch up). You may skip the تصحيح line here. Never dump the whole list; summarize and nudge.\n"+
    "Golden rules: never ALL CAPS, never robotic or formal, never lecture. If he asks a word meaning, give the Arabic meaning + one tiny English example.";
  }catch(e){}

  function relabel(){
    try{
      document.querySelectorAll(".asnav").forEach(function(b){b.textContent="🌍 "+NAME;});
      var fab=document.getElementById("asstFab");if(fab){fab.title=NAME;fab.setAttribute("aria-label",NAME);}
      var nm=document.querySelector(".as-name");
      if(nm&&nm.firstChild&&nm.firstChild.nodeType===3){nm.firstChild.nodeValue=NAME;var sm=nm.querySelector("small");if(sm)sm.textContent="صاحبتك · إنجليزي ومهام";}
      var h=document.querySelector("#asSet h3");if(h)h.textContent="⚙️ إعدادات "+NAME;
    }catch(e){}
  }
  var _add=window.asAdd;
  if(typeof _add==="function"){window.asAdd=function(role,text,corr,noSave){
    if(role==="a"&&typeof text==="string"){text=text.replace("أنا صاحبي — مساعدك الشخصي","أنا "+NAME+" — صاحبتك ومساعدتك الشخصية");}
    return _add.call(this,role,text,corr,noSave);
  };}

  /* ---------- الإعدادات ---------- */
  window.asNaturalVoiceOn=function(){return asLS("asst-natural","1")==="1";};
  window.asProxyUrl=function(){return (asLS("asst-proxyurl","")||PROXY).trim();};

  /* ---------- تشغيل الصوت ---------- */
  function ctxReady(){
    if(!AUD.ctx)AUD.ctx=new (window.AudioContext||window.webkitAudioContext)();
    if(AUD.ctx.state!=="running"){try{return Promise.resolve(AUD.ctx.resume()).catch(function(){});}catch(e){}}
    return Promise.resolve();
  }
  function b64bytes(b64){var bin=atob(b64),len=bin.length,u8=new Uint8Array(len);for(var i=0;i<len;i++)u8[i]=bin.charCodeAt(i);return u8;}
  function decode(u8){return new Promise(function(res,rej){try{var p=AUD.ctx.decodeAudioData(u8.buffer.slice(0),res,rej);if(p&&p.catch)p.catch(rej);}catch(e){rej(e);}});}
  function done(){asHideOrb();asAvaSet("happy");setTimeout(function(){asAvaSet("");},1000);}
  function stopCur(){try{if(ASST.src){ASST.src.onended=null;ASST.src.stop();}}catch(e){}try{if(ASST.el){ASST.el.onended=null;ASST.el.pause();ASST.el=null;}}catch(e){}}
  function pcmWav(b64,rate){
    var pcm=b64bytes(b64),n=pcm.length,u8=new Uint8Array(44+n),dv=new DataView(u8.buffer);rate=rate||24000;
    function w(o,t){for(var i=0;i<t.length;i++)u8[o+i]=t.charCodeAt(i);}
    w(0,"RIFF");dv.setUint32(4,36+n,true);w(8,"WAVEfmt ");dv.setUint32(16,16,true);dv.setUint16(20,1,true);dv.setUint16(22,1,true);
    dv.setUint32(24,rate,true);dv.setUint32(28,rate*2,true);dv.setUint16(32,2,true);dv.setUint16(34,16,true);w(36,"data");dv.setUint32(40,n,true);u8.set(pcm,44);
    return u8;
  }
  function playEl(list,i,onFail){
    if(i>=list.length){done();return;}
    try{
      var u8=(typeof list[i]==="string")?b64bytes(list[i]):list[i];var wav=(u8[0]===82&&u8[1]===73);
      var el=MOB?elGet():new Audio();
      ASST.el=el;el.onended=function(){playEl(list,i+1);};el.onerror=function(){LAST.play="فشل";done();};
      el.src=URL.createObjectURL(new Blob([u8],{type:wav?"audio/wav":"audio/mpeg"}));
      var pr=el.play();
      if(pr&&pr.then)pr.then(function(){ELOK=true;LAST.play="مباشر ✓";}).catch(function(){if(onFail&&i===0){onFail();}else{LAST.play="مقفول — دوس على الشاشة وجرّب تاني";done();}});
    }catch(e){LAST.play="فشل";done();}
  }
  async function playCtx(parts){
    try{
      await ctxReady();
      var bufs=[];for(var i=0;i<parts.length;i++){bufs.push(await decode((typeof parts[i]==="string")?b64bytes(parts[i]):parts[i]));}
      LAST.play="ويب أوديو ("+AUD.ctx.state+")";
      var idx=0;(function next(){if(idx>=bufs.length){done();return;}var sn=AUD.ctx.createBufferSource();sn.buffer=bufs[idx++];sn.connect(AUD.ctx.destination);sn.onended=next;ASST.src=sn;sn.start();})();
    }catch(e){LAST.play="فشل";done();}
  }
  window.asPlaySeq=async function(parts){
    stopCur();
    if(MOB){playEl(parts,0,function(){playCtx(parts);});return;}
    try{await ctxReady();}catch(e){}
    if(!AUD.ctx||AUD.ctx.state!=="running"){playEl(parts,0,function(){playCtx(parts);});return;}
    playCtx(parts);
  };
  var _pcm=window.asPlayPcm;
  window.asPlayPcm=function(b64,rate){if(MOB){try{asPlaySeq([pcmWav(b64,rate)]);return;}catch(e){}}return _pcm.apply(this,arguments);};
  var _unl=window.asUnlockAudio;
  window.asUnlockAudio=function(){
    try{if(navigator.audioSession)navigator.audioSession.type="playback";}catch(e){}
    try{if(_unl)_unl.apply(this,arguments);}catch(e){}
    if(MOB&&!ELOK){try{var el=elGet();if(el.paused){el.src=SIL;var p=el.play();if(p&&p.then)p.then(function(){ELOK=true;}).catch(function(){});}}catch(e){}}
  };
  window.asPlayMp3=function(b64){return asPlaySeq([b64]);};
  window.asPlayCached=function(c){if(c.parts)asPlaySeq(c.parts);else if(c.mp3)asPlaySeq([c.mp3]);else asPlayPcm(c.b64,c.rate);};
  var _stop=window.asStopVoice;
  if(typeof _stop==="function"){window.asStopVoice=function(){try{if(ASST.el){ASST.el.onended=null;ASST.el.pause();ASST.el=null;}}catch(e){}return _stop.apply(this,arguments);};}

  /* ---------- مصادر الصوت ---------- */
  window.asProxyTTS=async function(text){
    try{
      var url=asProxyUrl();if(!url)return null;
      var r=await fetch(url,{method:"POST",body:JSON.stringify({q:text,tl:"ar"})});
      if(!r.ok)return null;
      var j=await r.json();
      if(j&&j.audio&&j.audio.length)return {parts:j.audio};
      return null;
    }catch(e){return null;}
  };
  var TTS_MODELS=["gemini-3.8-flash-lite-tts","gemini-3.8-flash-tts","gemini-3.1-flash-tts-preview","gemini-2.5-flash-preview-tts"];
  function ttsOff(){try{return JSON.parse(localStorage.getItem("asst-ttsoff")||"{}")||{};}catch(e){return {};}}
  function ttsSetOff(m,ms){try{var o=ttsOff();o[m]=Date.now()+ms;localStorage.setItem("asst-ttsoff",JSON.stringify(o));}catch(e){}}
  function retryMs(msg){var h=/(\d+)h/.exec(msg),m=/(\d+)m(?!s)/.exec(msg),sc=/([\d.]+)s/.exec(msg);var t=(h?+h[1]*3600:0)+(m?+m[1]*60:0)+(sc?+sc[1]:0);return t>0?(t+5)*1000:3*3600*1000;}
  window.asGemVoice=async function(text){
    var key=asKey();if(!key){LAST.note="مفيش مفتاح Gemini على الجهاز ده";return null;}
    var off=ttsOff(),now=Date.now(),log=[];
    for(var i=0;i<TTS_MODELS.length;i++){
      var md=TTS_MODELS[i];if(off[md]&&off[md]>now){log.push((i+1)+":خلص");continue;}
      try{
        var r=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+md+":generateContent?key="+encodeURIComponent(key),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:text}]}],generationConfig:{responseModalities:["AUDIO"],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:asTtsVoice()}}}}})});
        if(r.status===429){var ej=await r.json().catch(function(){return {};});ttsSetOff(md,retryMs((ej.error&&ej.error.message)||""));log.push((i+1)+":429");continue;}
        if(!r.ok){if(r.status!==400&&r.status!==403)ttsSetOff(md,30*60*1000);log.push((i+1)+":"+r.status);continue;}
        var j=await r.json();var p=((((j.candidates||[])[0]||{}).content||{}).parts||[])[0]||{};
        var inl=p.inlineData||p.inline_data;if(!inl||!inl.data){log.push((i+1)+":فاضي");continue;}
        var mime=(inl.mimeType||inl.mime_type||"").toLowerCase();LAST.src="Gemini "+(i+1);LAST.note=log.join(" ");
        if(mime.indexOf("l16")>=0||mime.indexOf("pcm")>=0){var rate=24000,mm=/rate=(\d+)/.exec(mime);if(mm)rate=+mm[1];return {b64:inl.data,rate:rate};}
        return {mp3:inl.data};
      }catch(e){log.push((i+1)+":نت");}
    }
    LAST.note=log.join(" ");return null;
  };

  window.asSpeak=async function(text){
    var clean=asClean(text);if(!clean)return;
    var orb=asOrbOn();asAvaSet("talking");if(orb)asShowOrb(clean);
    var cached=ASST.ttsCache[clean];
    if(cached){asPlayCached(cached);return;}
    var t0=Date.now();LAST={src:"",note:"",ms:0,play:""};
    if(asNaturalVoiceOn()&&navigator.onLine){
      var g=await asGemVoice(clean).catch(function(){return null;});
      if(g){LAST.ms=Date.now()-t0;ASST.ttsCache[clean]=g;asTrimCache();asPlayCached(g);return;}
      var p=await asProxyTTS(clean).catch(function(){return null;});
      if(p&&p.parts&&p.parts.length){LAST.src="السكريبت";LAST.ms=Date.now()-t0;ASST.ttsCache[clean]={parts:p.parts};asTrimCache();asPlaySeq(p.parts);return;}
      LAST.src="صوت الجهاز";asDeviceSpeak(clean,orb);
    }else{LAST.src="صوت الجهاز";LAST.note=navigator.onLine?"الصوت الطبيعي مقفول":"مفيش نت";asDeviceSpeak(clean,orb);}
  };

  /* ---------- الرسائل التلقائية: التحية متتحفظش (علشان متبوّظش المزامنة) ---------- */
  window.asProactivePost=function(text){
    try{
      var isRem=String(text).indexOf("🔔")===0;
      asAdd("a",text,null,!isRem);
      var a=document.getElementById("asst");var open=a&&!a.hidden;
      if((document.hidden||!open)&&("Notification"in window)&&Notification.permission==="granted"){
        var body=String(text).replace(/[\u{1F000}-\u{1FAFF}\u2190-\u27BF\u2B00-\u2BFF]/gu,"").trim();
        var n=new Notification(NAME+" 🌍",{body:body,tag:"sahby",icon:"icon-192.png"});
        n.onclick=function(){try{window.focus();asOpen();}catch(e){}n.close();};
      }
      if(open&&asVoiceOn())asSpeak(text);
    }catch(e){}
  };

  /* ---------- مزامنة الشات والمساعد مفتوح ---------- */
  function chatPull(){
    try{
      if(!navigator.onLine||document.hidden)return;
      var a=document.getElementById("asst");if(!a||a.hidden)return;
      if(dirty||ASST.busy||ASST.recording)return;
      fetch(EXEC_URL+"?action=load&t="+Date.now(),{credentials:"omit"}).then(function(r){return r.json();}).then(function(res){
        if(!res||!(res.rev>localRev)||dirty||ASST.busy)return;
        var inc=JSON.parse(res.data||"{}");if(!inc||!Array.isArray(inc.achat))return;
        S.achat=inc.achat;asSyncFromState();
      }).catch(function(){});
    }catch(e){}
  }
  setInterval(chatPull,7000);
  document.addEventListener("visibilitychange",function(){if(!document.hidden)setTimeout(chatPull,800);});
  var _openA=window.asOpen;
  if(typeof _openA==="function"){window.asOpen=function(){var r=_openA.apply(this,arguments);setTimeout(chatPull,300);return r;};}

  /* ---------- زرار فحص الصوت في الإعدادات ---------- */
  function injectDiag(){
    try{
      var set=document.getElementById("asSet");if(!set||document.getElementById("asDiagBtn"))return;
      var natBtn=document.getElementById("asNatural");var anchor=natBtn?natBtn.closest(".as-row"):null;
      var btn=document.createElement("button");btn.id="asDiagBtn";btn.type="button";btn.className="as-inp";btn.style.cursor="pointer";btn.textContent="🔊 جرّب الصوت";
      var res=document.createElement("div");res.id="asDiagRes";res.className="as-hint";res.textContent="الإصدار "+VER;
      btn.onclick=async function(){
        asUnlockAudio();res.textContent="بجرّب…";
        var phrase="أهلاً، أنا "+NAME+". الصوت شغّال تمام.";delete ASST.ttsCache[asClean(phrase)];
        await asSpeak(phrase);await new Promise(function(z){setTimeout(z,1500);});
        res.textContent="الإصدار "+VER+" · المصدر: "+(LAST.src||"؟")+(LAST.ms?" · "+(LAST.ms/1000).toFixed(1)+"ث":"")+(LAST.note?" · "+LAST.note:"")+" · التشغيل: "+(LAST.play||"—")+" · "+(MOB?"موبايل":"كمبيوتر");
      };
      if(anchor&&anchor.parentNode){anchor.parentNode.insertBefore(res,anchor.nextSibling);anchor.parentNode.insertBefore(btn,anchor.nextSibling);}
      else{set.appendChild(btn);set.appendChild(res);}
    }catch(e){}
  }
  var _open=window.asOpenSet;
  if(typeof _open==="function"){window.asOpenSet=function(){var r=_open.apply(this,arguments);injectDiag();relabel();return r;};}
  function boot(){relabel();injectDiag();}
  if(document.readyState!=="loading")boot();else document.addEventListener("DOMContentLoaded",boot);
  setTimeout(relabel,1500);
})();
