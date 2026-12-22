/* فريدة — الشخصية الصوتية (الراس اللي برا + المسرح في نص الشاشة). v1 */
(function(){
  if(typeof asLS!=="function"||document.getElementById("fdHead"))return;

  /* ---------- الرسمة ---------- */
  function svg(p,full){
    var vb=full?"0 0 200 272":"22 2 156 156";
    return '<svg viewBox="'+vb+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+
    '<defs>'+
      '<filter id="'+p+'fur" x="-15%" y="-15%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G" result="d"/>'+
        '<feTurbulence type="fractalNoise" baseFrequency="1.7" numOctaves="1" seed="2" result="t"/><feColorMatrix in="t" type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.28  0 0 0 0.22 0" result="tc"/><feComposite in="tc" in2="d" operator="in" result="tx"/><feMerge><feMergeNode in="d"/><feMergeNode in="tx"/></feMerge></filter>'+
      '<radialGradient id="'+p+'g" cx="42%" cy="28%" r="80%"><stop offset="0" stop-color="#f4ead8"/><stop offset=".55" stop-color="#e6d6bb"/><stop offset="1" stop-color="#cdb895"/></radialGradient>'+
      '<radialGradient id="'+p+'f" cx="50%" cy="38%" r="70%"><stop offset="0" stop-color="#fcf1e4"/><stop offset="1" stop-color="#f0d9c0"/></radialGradient>'+
      '<filter id="'+p+'bl"><feGaussianBlur stdDeviation="3"/></filter>'+
      '<filter id="'+p+'sh"><feGaussianBlur stdDeviation="4"/></filter>'+
    '</defs>'+
    (full?'<ellipse class="fd-shadow" cx="100" cy="262" rx="62" ry="7" fill="#000" opacity=".16" filter="url(#'+p+'sh)"/>':'')+
    (full?'<g class="fd-body" filter="url(#'+p+'fur)" fill="url(#'+p+'g)">'+
      '<ellipse cx="77" cy="246" rx="21" ry="17"/><ellipse cx="123" cy="246" rx="21" ry="17"/>'+
      '<path d="M100 62C152 62 174 112 174 168C174 222 146 252 100 252C54 252 26 222 26 168C26 112 48 62 100 62Z"/>'+
      '<g class="fd-arm fd-arm-l"><ellipse cx="34" cy="176" rx="16" ry="44" transform="rotate(10 34 176)"/></g>'+
      '<g class="fd-arm fd-arm-r"><ellipse cx="166" cy="176" rx="16" ry="44" transform="rotate(-10 166 176)"/></g>'+
    '</g>':'')+
    '<g class="fd-headg">'+
      '<path filter="url(#'+p+'fur)" fill="url(#'+p+'g)" d="M100 8C151 8 174 44 174 88C174 132 142 154 100 154C58 154 26 132 26 88C26 44 49 8 100 8Z"/>'+
      '<rect x="55" y="48" width="90" height="80" rx="40" fill="url(#'+p+'f)"/>'+
      '<rect x="55" y="48" width="90" height="80" rx="40" fill="none" stroke="#c9b08e" stroke-opacity=".35" stroke-width="2"/>'+
      '<ellipse cx="70" cy="104" rx="10" ry="6" fill="#f1a39b" opacity=".55" filter="url(#'+p+'bl)"/>'+
      '<ellipse cx="130" cy="104" rx="10" ry="6" fill="#f1a39b" opacity=".55" filter="url(#'+p+'bl)"/>'+
      '<g class="fd-eyes"><g class="fd-eye"><ellipse cx="83" cy="86" rx="6.2" ry="6.8" fill="#121212"/><circle cx="85.2" cy="83.6" r="1.9" fill="#fff"/></g>'+
        '<g class="fd-eye"><ellipse cx="117" cy="86" rx="6.2" ry="6.8" fill="#121212"/><circle cx="119.2" cy="83.6" r="1.9" fill="#fff"/></g></g>'+
      '<path class="fd-smile" d="M93 103Q100 110 107 103" fill="none" stroke="#2b2320" stroke-width="2.4" stroke-linecap="round"/>'+
      '<ellipse class="fd-mouth" cx="100" cy="106" rx="5.5" ry="4.5" fill="#5a2f2a"/>'+
    '</g></svg>';
  }

  /* ---------- الستايل ---------- */
  var css=
  '#asstFab{display:none!important}'+
  '#fdHead{position:fixed;inset-inline-end:14px;bottom:calc(70px + env(safe-area-inset-bottom,0px));width:68px;height:68px;border:none;padding:0;border-radius:50%;background:radial-gradient(circle at 50% 60%,rgba(255,250,240,.95),rgba(240,228,206,.9));box-shadow:0 8px 22px rgba(60,40,10,.28),0 0 0 3px rgba(255,255,255,.6);z-index:1300;cursor:pointer;-webkit-tap-highlight-color:transparent;animation:fdBob 3.4s ease-in-out infinite;transition:bottom .35s,transform .2s}'+
  '#fdHead svg{width:100%;height:100%;display:block;overflow:visible}'+
  '#fdHead:active{transform:scale(.92)}'+
  'body.fd-panel #fdHead{bottom:calc(132px + env(safe-area-inset-bottom,0px))}'+
  'body.fd-stage #fdHead{opacity:0;pointer-events:none}'+
  '@keyframes fdBob{0%,100%{translate:0 0;rotate:-3deg}50%{translate:0 -4px;rotate:3deg}}'+
  '.fd-eyes{transform-box:fill-box;transform-origin:center;transition:transform .09s}'+
  '.fd-blink .fd-eyes{transform:scaleY(.08)}'+
  '.fd-mouth{opacity:0;transform-box:fill-box;transform-origin:center}'+
  '#fdStage{position:fixed;inset:0;z-index:1500;display:none}'+
  '#fdStage.on{display:block}'+
  '.fd-bg{position:absolute;inset:0;background:rgba(40,30,18,.28);backdrop-filter:blur(16px) saturate(1.1);-webkit-backdrop-filter:blur(16px) saturate(1.1);opacity:0;transition:opacity .4s}'+
  '#fdStage.open .fd-bg{opacity:1}'+
  '.fd-wrap{position:absolute;left:50%;top:45%;width:min(60vw,290px);aspect-ratio:200/272;translate:-50% -50%;cursor:pointer;-webkit-tap-highlight-color:transparent}'+
  '.fd-char{width:100%;height:100%}'+
  '.fd-char svg{width:100%;height:100%;overflow:visible;display:block}'+
  '.fd-body{transform-box:view-box;transform-origin:100px 120px}'+
  '.fd-headg{transform-box:view-box;transform-origin:100px 150px;transition:transform .35s}'+
  '.fd-arm{transform-box:view-box}'+
  '.fd-arm-l{transform-origin:46px 140px}.fd-arm-r{transform-origin:154px 140px}'+
  '.fd-idle .fd-char svg{animation:fdBreath 3.6s ease-in-out infinite;transform-origin:50% 96%}'+
  '.fd-idle .fd-arm-l{animation:fdSwayL 3.6s ease-in-out infinite}.fd-idle .fd-arm-r{animation:fdSwayR 3.6s ease-in-out infinite}'+
  '@keyframes fdBreath{0%,100%{transform:scale(1,1)}50%{transform:scale(1.012,1.03)}}'+
  '@keyframes fdSwayL{0%,100%{transform:rotate(0)}50%{transform:rotate(4deg)}}'+
  '@keyframes fdSwayR{0%,100%{transform:rotate(0)}50%{transform:rotate(-4deg)}}'+
  '.fd-wave .fd-arm-r{animation:fdWave .5s ease-in-out 3 alternate!important}'+
  '@keyframes fdWave{from{transform:rotate(-8deg)}to{transform:rotate(-115deg)}}'+
  '.fd-listen .fd-headg{transform:rotate(7deg)}'+
  '.fd-think .fd-headg{transform:rotate(-8deg)}.fd-think .fd-eyes{translate:0 -3px}'+
  '.fd-talk .fd-smile{opacity:0}.fd-talk .fd-mouth{opacity:1;animation:fdMouth .22s ease-in-out infinite alternate}'+
  '@keyframes fdMouth{from{transform:scaleY(.35)}to{transform:scaleY(1.1)}}'+
  '.fd-talk .fd-char svg{animation:fdTalkBounce .45s ease-in-out infinite alternate;transform-origin:50% 96%}'+
  '@keyframes fdTalkBounce{from{transform:translateY(0) scale(1,1)}to{transform:translateY(-3px) scale(1.01,1.02)}}'+
  '.fd-happy .fd-char svg{animation:fdJump .6s cubic-bezier(.3,1.6,.5,1) 1;transform-origin:50% 96%}'+
  '@keyframes fdJump{0%{transform:translateY(0)}40%{transform:translateY(-18px) scale(.98,1.04)}100%{transform:translateY(0)}}'+
  '.fd-ring{position:absolute;left:50%;bottom:-2%;width:70%;height:12%;translate:-50% 0;border-radius:50%;border:3px solid rgba(255,140,170,.0);pointer-events:none}'+
  '.fd-listen .fd-ring{animation:fdRing 1.2s ease-out infinite}'+
  '@keyframes fdRing{0%{border-color:rgba(255,120,160,.75);scale:.7}100%{border-color:rgba(255,120,160,0);scale:1.35}}'+
  '.fd-dots{position:absolute;left:66%;top:-4%;display:none;gap:5px;background:#fff;border-radius:16px;padding:8px 11px;box-shadow:0 6px 16px rgba(0,0,0,.15)}'+
  '.fd-think .fd-dots{display:flex}'+
  '.fd-dots i{width:7px;height:7px;border-radius:50%;background:#c8a98a;animation:fdDot 1s infinite}'+
  '.fd-dots i:nth-child(2){animation-delay:.15s}.fd-dots i:nth-child(3){animation-delay:.3s}'+
  '@keyframes fdDot{0%,100%{translate:0 0;opacity:.5}50%{translate:0 -5px;opacity:1}}'+
  '.fd-cap{position:absolute;left:50%;top:calc(45% + min(41vw,197px) + 14px);translate:-50% 0;max-width:86vw;text-align:center;font:700 15px/1.5 inherit;color:#fff;background:rgba(0,0,0,.28);padding:9px 16px;border-radius:999px;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;transition:opacity .3s}'+
  '#fdStage.open .fd-cap{opacity:1}'+
  '.fd-x{position:absolute;top:calc(14px + env(safe-area-inset-top,0px));inset-inline-start:14px;width:44px;height:44px;border-radius:50%;border:none;background:rgba(255,255,255,.75);font-size:22px;color:#5b4a3a;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.15);opacity:0;transition:opacity .3s}'+
  '#fdStage.open .fd-x{opacity:1}';
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

  /* ---------- العناصر ---------- */
  var head=document.createElement("button");
  head.id="fdHead";head.type="button";head.setAttribute("aria-label","فريدة");head.title="فريدة";
  head.innerHTML=svg("fh",false);
  document.body.appendChild(head);

  var stage=document.createElement("div");stage.id="fdStage";
  stage.innerHTML='<div class="fd-bg"></div><button class="fd-x" type="button" aria-label="قفل">✕</button>'+
    '<div class="fd-wrap"><div class="fd-ring"></div><div class="fd-dots"><i></i><i></i><i></i></div><div class="fd-char">'+svg("fs",true)+'</div></div>'+
    '<div class="fd-cap">دوس عليّا واتكلم 🎤</div>';
  document.body.appendChild(stage);
  var wrap=stage.querySelector(".fd-wrap"),cap=stage.querySelector(".fd-cap");
  var OPEN=false,CONVO=false,curState="",VAD=null;

  /* ---------- رمش العين ---------- */
  function blinkLoop(el){
    (function tick(){
      setTimeout(function(){
        el.classList.add("fd-blink");
        setTimeout(function(){el.classList.remove("fd-blink");
          if(Math.random()<.25){setTimeout(function(){el.classList.add("fd-blink");setTimeout(function(){el.classList.remove("fd-blink");},110);},170);}
        },120);
        tick();
      },2200+Math.random()*3200);
    })();
  }
  blinkLoop(head);blinkLoop(stage);

  /* ---------- حالات الشخصية ---------- */
  function setCap(t){cap.textContent=t;}
  function setState(s){
    curState=s;
    stage.classList.remove("fd-idle","fd-listen","fd-think","fd-talk","fd-happy");
    stage.classList.add(s?("fd-"+s):"fd-idle");
    if(s==="listen")setCap("بسمعك… 👂");
    else if(s==="think")setCap("ثانية واحدة…");
    else if(s==="talk")setCap("🗣️");
    else if(!s)setCap(CONVO?"دوس عليّا لو عايز تتكلم 🎤":"دوس عليّا واتكلم 🎤");
  }
  var _ava=window.asAvaSet;
  window.asAvaSet=function(s){
    var prev=curState;
    try{_ava.apply(this,arguments);}catch(e){}
    if(!OPEN)return;
    if(s==="talking")setState("talk");
    else if(s==="thinking")setState("think");
    else if(s==="happy"){setState("happy");}
    else if(!ASST.recording)setState("");
    if((prev==="talk")&&(s==="happy"||s==="")&&CONVO){setTimeout(function(){if(OPEN&&!ASST.recording&&!ASST.busy&&curState!=="talk")listen(true);},450);}
  };
  var _mic=window.asSetMic;
  window.asSetMic=function(on){try{_mic.apply(this,arguments);}catch(e){}if(OPEN){if(on)setState("listen");else if(curState==="listen")setState("");}};
  var _orb=window.asShowOrb;
  window.asShowOrb=function(){if(OPEN)return;return _orb.apply(this,arguments);};
  var _vo=window.asVoiceOn;
  window.asVoiceOn=function(){return OPEN||_vo();};
  var _add=window.asAdd;
  window.asAdd=function(role,text){
    var r=_add.apply(this,arguments);
    if(OPEN&&role==="a"&&/^[⚠🔑📴⏳🎤ℹ]/.test(String(text))){setCap(String(text).slice(0,120));CONVO=false;}
    return r;
  };

  /* ---------- كشف السكوت (يقفل التسجيل لوحده) ---------- */
  function stopVAD(){if(VAD){clearInterval(VAD.t);try{VAD.ac.close();}catch(e){}VAD=null;}}
  function cancelRec(){
    try{if(ASST.mr&&ASST.mr.state!=="inactive"){ASST.mr.onstop=null;ASST.mr.stop();}}catch(e){}
    try{if(ASST.stream)ASST.stream.getTracks().forEach(function(t){t.stop();});}catch(e){}
    ASST.stream=null;ASST.chunks=[];ASST.recording=false;try{_mic(false);}catch(e){}
    if(OPEN)setState("");
  }
  function startVAD(auto){
    stopVAD();
    var tries=0;
    var wait=setInterval(function(){
      tries++;
      if(ASST.stream){clearInterval(wait);
        try{
          var AC=window.AudioContext||window.webkitAudioContext,ac=new AC();
          var srcn=ac.createMediaStreamSource(ASST.stream),an=ac.createAnalyser();an.fftSize=1024;srcn.connect(an);
          var buf=new Float32Array(an.fftSize),t0=Date.now(),floor=0.01,n=0,spoke=false,lastV=0;
          VAD={ac:ac,t:setInterval(function(){
            if(!ASST.recording){stopVAD();return;}
            an.getFloatTimeDomainData(buf);var s=0;for(var i=0;i<buf.length;i++)s+=buf[i]*buf[i];var rms=Math.sqrt(s/buf.length);
            var el=Date.now()-t0;
            if(el<450){floor=Math.max(floor,(floor*n+rms)/(n+1));n++;return;}
            var th=Math.max(0.018,floor*2.6);
            if(rms>th){spoke=true;lastV=Date.now();}
            if(spoke&&Date.now()-lastV>1300){stopVAD();asStopRec();}
            else if(!spoke&&el>(auto?7000:12000)){stopVAD();cancelRec();CONVO=false;setState("");}
            else if(el>30000){stopVAD();asStopRec();}
          },100)};
        }catch(e){}
      } else if(tries>60){clearInterval(wait);}
    },100);
  }
  function listen(auto){
    if(ASST.recording||ASST.busy)return;
    asStartListen();
    startVAD(auto);
  }

  /* ---------- فتح / قفل المسرح ---------- */
  var GREETS=["أهلاً! أنا هنا، قولي عامل ايه؟","إزيك؟ وحشتني، يلا نتكلم.","أخيرًا جيت! قولي يومك ماشي إزاي؟","أهلاً يا فنان، سامعاك."];
  function openStage(){
    if(OPEN)return;OPEN=true;CONVO=false;
    try{asUnlockAudio();}catch(e){}
    document.body.classList.add("fd-stage");
    stage.classList.add("on");setState("");
    var hr=head.getBoundingClientRect();
    var cx=hr.left+hr.width/2,cy=hr.top+hr.height/2;
    var wr=wrap.getBoundingClientRect();
    var wx=wr.left+wr.width/2,wy=wr.top+wr.height/2;
    var sc=hr.width/wr.width*1.25;
    var body=stage.querySelector(".fd-body");
    requestAnimationFrame(function(){stage.classList.add("open");});
    try{
      wrap.animate([{transform:"translate("+(cx-wx)+"px,"+(cy-wy+wr.height*0.18)+"px) scale("+sc+")"},{transform:"translate(0,-14px) scale(1.04)",offset:.7},{transform:"translate(0,0) scale(1)"}],{duration:720,easing:"cubic-bezier(.2,.9,.3,1.15)"});
      body.animate([{transform:"scale(.25,0)",opacity:0},{transform:"scale(.25,0)",opacity:0,offset:.3},{transform:"scale(1.08,1.06)",opacity:1,offset:.78},{transform:"scale(1,1)",opacity:1}],{duration:900,easing:"cubic-bezier(.3,1.4,.5,1)"});
    }catch(e){}
    setTimeout(function(){stage.classList.add("fd-wave");setTimeout(function(){stage.classList.remove("fd-wave");},1600);},820);
    if(!window.__fdGreeted){window.__fdGreeted=true;setTimeout(function(){if(OPEN&&!ASST.recording)asSpeak(GREETS[Math.floor(Math.random()*GREETS.length)]);},950);}
  }
  function closeStage(){
    if(!OPEN)return;
    CONVO=false;stopVAD();
    try{if(ASST.recording)cancelRec();}catch(e){}
    try{asStopVoice();}catch(e){}
    OPEN=false;
    var hr=head.getBoundingClientRect(),wr=wrap.getBoundingClientRect();
    var dx=(hr.left+hr.width/2)-(wr.left+wr.width/2),dy=(hr.top+hr.height/2)-(wr.top+wr.height/2)+wr.height*0.18,sc=hr.width/wr.width*1.25;
    stage.classList.remove("open");
    var done=function(){stage.classList.remove("on","fd-listen","fd-think","fd-talk","fd-happy");document.body.classList.remove("fd-stage");};
    try{var a=wrap.animate([{transform:"translate(0,0) scale(1)"},{transform:"translate(0,-12px) scale(1.04)",offset:.25},{transform:"translate("+dx+"px,"+dy+"px) scale("+sc+")"}],{duration:520,easing:"cubic-bezier(.5,0,.7,.4)"});
      stage.querySelector(".fd-body").animate([{transform:"scale(1,1)"},{transform:"scale(.25,0)"}],{duration:420,easing:"ease-in"});
      a.onfinish=done;}catch(e){done();}
  }
  head.addEventListener("click",function(e){e.stopPropagation();openStage();});
  stage.querySelector(".fd-bg").addEventListener("click",closeStage);
  stage.querySelector(".fd-x").addEventListener("click",closeStage);
  wrap.addEventListener("click",function(e){
    e.stopPropagation();
    try{asUnlockAudio();}catch(er){}
    if(curState==="think"||ASST.busy)return;
    if(ASST.recording){stopVAD();asStopRec();return;}
    if(curState==="talk"){try{asStopVoice();}catch(er){}}
    CONVO=true;listen(false);
  });
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&OPEN)closeStage();});

  /* ---------- الراس فوق القائمة ---------- */
  function syncPanel(){var a=document.getElementById("asst");document.body.classList.toggle("fd-panel",!!(a&&!a.hidden));}
  try{var pa=document.getElementById("asst");if(pa)new MutationObserver(syncPanel).observe(pa,{attributes:true,attributeFilter:["hidden"]});syncPanel();}catch(e){}
})();
