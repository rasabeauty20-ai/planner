/* فريدة — الشخصية الصوتية (الراس اللي برا + المسرح في نص الشاشة). v2 */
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
      '<g class="fd-leg fd-leg-l"><ellipse cx="77" cy="246" rx="21" ry="17"/></g><g class="fd-leg fd-leg-r"><ellipse cx="123" cy="246" rx="21" ry="17"/></g>'+
      '<path d="M100 62C152 62 174 112 174 168C174 222 146 252 100 252C54 252 26 222 26 168C26 112 48 62 100 62Z"/>'+
      '<g class="fd-arm fd-arm-l"><rect x="19" y="120" width="28" height="58" rx="14"/><g class="fd-fore fd-fore-l"><rect x="19" y="158" width="28" height="60" rx="14"/></g></g>'+
      '<g class="fd-arm fd-arm-r"><rect x="153" y="120" width="28" height="58" rx="14"/><g class="fd-fore fd-fore-r"><rect x="153" y="158" width="28" height="60" rx="14"/></g></g>'+
    '</g>':'')+
    '<g class="fd-headg">'+
      '<path filter="url(#'+p+'fur)" fill="url(#'+p+'g)" d="M100 8C151 8 174 44 174 88C174 132 142 154 100 154C58 154 26 132 26 88C26 44 49 8 100 8Z"/>'+
      '<rect x="55" y="48" width="90" height="80" rx="40" fill="url(#'+p+'f)"/>'+
      '<rect x="55" y="48" width="90" height="80" rx="40" fill="none" stroke="#c9b08e" stroke-opacity=".35" stroke-width="2"/>'+
      '<ellipse cx="70" cy="104" rx="10" ry="6" fill="#f1a39b" opacity=".55" filter="url(#'+p+'bl)"/>'+
      '<ellipse cx="130" cy="104" rx="10" ry="6" fill="#f1a39b" opacity=".55" filter="url(#'+p+'bl)"/>'+
      '<g class="fd-eyes"><g class="fd-eye"><ellipse cx="83" cy="86" rx="6.2" ry="6.8" fill="#121212"/><circle cx="85.2" cy="83.6" r="1.9" fill="#fff"/></g>'+
        '<g class="fd-eye"><ellipse cx="117" cy="86" rx="6.2" ry="6.8" fill="#121212"/><circle cx="119.2" cy="83.6" r="1.9" fill="#fff"/></g></g>'+
      '<g class="fd-heyes"><path d="M77 88Q83 80 89 88" fill="none" stroke="#121212" stroke-width="3" stroke-linecap="round"/><path d="M111 88Q117 80 123 88" fill="none" stroke="#121212" stroke-width="3" stroke-linecap="round"/></g>'+
      '<path class="fd-smile" d="M93 103Q100 110 107 103" fill="none" stroke="#2b2320" stroke-width="2.4" stroke-linecap="round"/>'+
      '<ellipse class="fd-mouth" cx="100" cy="106" rx="5.5" ry="4.5" fill="#5a2f2a"/>'+
    '</g></svg>';
  }

  /* ---------- الستايل ---------- */
  var V="view-box";
  var css=
  '#asstFab{display:none!important}'+
  '#fdHead{position:fixed;inset-inline-end:14px;bottom:calc(70px + env(safe-area-inset-bottom,0px));width:68px;height:68px;border:none;padding:0;border-radius:50%;background:radial-gradient(circle at 50% 60%,rgba(255,250,240,.95),rgba(240,228,206,.9));box-shadow:0 8px 22px rgba(60,40,10,.28),0 0 0 3px rgba(255,255,255,.6);z-index:1300;cursor:pointer;-webkit-tap-highlight-color:transparent;animation:fdBob 3.4s ease-in-out infinite;transition:transform .2s}'+
  '#fdHead svg{width:100%;height:100%;display:block;overflow:visible}'+
  '#fdHead:active{transform:scale(.92)}'+
  'body.fd-panel #fdHead,body.fd-stage #fdHead{display:none}'+
  'body.fd-panel .fd-hbub{display:none!important}'+
  '@keyframes fdBob{0%,100%{translate:0 0;rotate:-3deg}50%{translate:0 -4px;rotate:3deg}}'+
  '#fdHead.fd-act-hop{animation:fdHHop .7s cubic-bezier(.3,1.6,.5,1)}'+
  '@keyframes fdHHop{0%{translate:0 0}35%{translate:0 -16px;scale:.95 1.08}70%{translate:0 0;scale:1.08 .92}100%{scale:1 1}}'+
  '#fdHead.fd-act-wiggle{animation:fdHWig .8s ease-in-out}'+
  '@keyframes fdHWig{0%,100%{rotate:0deg}20%{rotate:-14deg}40%{rotate:12deg}60%{rotate:-8deg}80%{rotate:5deg}}'+
  '#fdHead.fd-act-peek{animation:fdHPeek 1.1s ease-in-out}'+
  '@keyframes fdHPeek{0%,100%{scale:1}30%{scale:1.18}60%{scale:.96}}'+
  '#fdHead.fd-wink .fd-eye:last-child{transform:scaleY(.08)}'+
  '#fdHead .fd-eye{transform-box:fill-box;transform-origin:center;transition:transform .1s}'+
  '#fdHead.fd-has{animation:fdHHas 1s ease-in-out infinite}'+
  '@keyframes fdHHas{0%,100%{translate:0 0;rotate:0deg}25%{translate:0 -9px;rotate:-8deg}50%{translate:0 0}75%{translate:0 -6px;rotate:8deg}}'+
  '#fdHead.fd-has::after{content:"";position:absolute;top:2px;inset-inline-end:2px;width:14px;height:14px;border-radius:50%;background:#ff4d6d;border:2px solid #fff}'+
  '.fd-hbub{position:fixed;inset-inline-end:90px;bottom:calc(92px + env(safe-area-inset-bottom,0px));max-width:min(62vw,250px);background:#fff;color:#4a3a2c;font:700 13.5px/1.5 inherit;padding:10px 14px;border-radius:18px;box-shadow:0 8px 24px rgba(60,40,10,.2);z-index:1300;cursor:pointer;display:none;animation:fdPop .45s cubic-bezier(.3,1.6,.5,1)}'+
  '.fd-hbub.on{display:block}'+
  '@keyframes fdPop{from{transform:scale(.3);opacity:0}to{transform:scale(1);opacity:1}}'+
  '.fd-eyes,.fd-heyes{transform-box:fill-box;transform-origin:center;transition:transform .09s,opacity .15s}'+
  '.fd-blink .fd-eyes{transform:scaleY(.08)}'+
  '.fd-heyes{opacity:0}'+
  '.fd-mouth{opacity:0;transform-box:fill-box;transform-origin:center}'+
  '#fdStage{position:fixed;inset:0;z-index:1500;display:none;overflow:hidden}'+
  '#fdStage.on{display:block}'+
  '.fd-bg{position:absolute;inset:0;background:rgba(40,30,18,.28);backdrop-filter:blur(16px) saturate(1.1);-webkit-backdrop-filter:blur(16px) saturate(1.1);opacity:0;transition:opacity .4s}'+
  '#fdStage.open .fd-bg{opacity:1}'+
  '.fd-wrap{position:absolute;left:50%;top:45%;width:min(60vw,290px);aspect-ratio:200/272;translate:-50% -50%;cursor:pointer;-webkit-tap-highlight-color:transparent}'+
  '.fd-char{width:100%;height:100%}'+
  '.fd-char svg{width:100%;height:100%;overflow:visible;display:block;transform-origin:50% 95%}'+
  '.fd-body,.fd-headg,.fd-arm,.fd-fore,.fd-leg{transform-box:view-box}'+
  '.fd-body{transform-origin:100px 120px}'+
  '.fd-headg{transform-origin:100px 150px;transition:transform .35s}'+
  '.fd-arm-l{transform-origin:33px 132px}.fd-arm-r{transform-origin:167px 132px}'+
  '.fd-fore-l{transform-origin:33px 170px}.fd-fore-r{transform-origin:167px 170px}'+
  '.fd-leg-l{transform-origin:77px 236px}.fd-leg-r{transform-origin:123px 236px}'+
  '.fd-arm,.fd-fore,.fd-leg{transition:transform .35s cubic-bezier(.3,1.4,.5,1)}'+
  /* idle */
  '.fd-idle .fd-char svg{animation:fdBreath 3.6s ease-in-out infinite}'+
  '.fd-idle .fd-arm-l{animation:fdSwayL 3.6s ease-in-out infinite}.fd-idle .fd-arm-r{animation:fdSwayR 3.6s ease-in-out infinite}'+
  '@keyframes fdBreath{0%,100%{transform:scale(1,1)}50%{transform:scale(1.012,1.03)}}'+
  '@keyframes fdSwayL{0%,100%{transform:rotate(0)}50%{transform:rotate(5deg)}}'+
  '@keyframes fdSwayR{0%,100%{transform:rotate(0)}50%{transform:rotate(-5deg)}}'+
  /* dance while talking (like the reference video) */
  '.fd-talk .fd-char svg{animation:fdDance 1.1s ease-in-out infinite}'+
  '@keyframes fdDance{0%,100%{transform:rotate(-6deg) translate(-6px,0) scale(1,1)}25%{transform:rotate(0) translate(0,-7px) scale(.98,1.03)}50%{transform:rotate(6deg) translate(6px,0) scale(1,1)}75%{transform:rotate(0) translate(0,-7px) scale(.98,1.03)}}'+
  '.fd-talk .fd-arm-l{animation:fdDArmL 1.1s ease-in-out infinite}.fd-talk .fd-fore-l{animation:fdDForeL 1.1s ease-in-out infinite}'+
  '.fd-talk .fd-arm-r{animation:fdDArmR 1.1s ease-in-out infinite}.fd-talk .fd-fore-r{animation:fdDForeR 1.1s ease-in-out infinite}'+
  '@keyframes fdDArmL{0%,100%{transform:rotate(38deg)}50%{transform:rotate(-8deg)}}'+
  '@keyframes fdDForeL{0%,100%{transform:rotate(-135deg)}50%{transform:rotate(-85deg)}}'+
  '@keyframes fdDArmR{0%,100%{transform:rotate(8deg)}50%{transform:rotate(-38deg)}}'+
  '@keyframes fdDForeR{0%,100%{transform:rotate(85deg)}50%{transform:rotate(135deg)}}'+
  '.fd-talk .fd-leg-l{animation:fdLegL 1.1s ease-in-out infinite}.fd-talk .fd-leg-r{animation:fdLegR 1.1s ease-in-out infinite}'+
  '@keyframes fdLegL{0%,40%,100%{transform:none}20%{transform:translate(-3px,-10px) rotate(14deg)}}'+
  '@keyframes fdLegR{0%,50%,90%,100%{transform:none}70%{transform:translate(3px,-10px) rotate(-14deg)}}'+
  '.fd-talk .fd-headg{animation:fdHeadBop .55s ease-in-out infinite alternate}'+
  '@keyframes fdHeadBop{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}'+
  '.fd-talk .fd-smile{opacity:0}.fd-talk .fd-mouth{opacity:1;animation:fdMouth .2s ease-in-out infinite alternate}'+
  '@keyframes fdMouth{from{transform:scaleY(.35)}to{transform:scaleY(1.1)}}'+
  /* listening: hands together in front, lean in */
  '.fd-listen .fd-headg{transform:rotate(8deg)}'+
  '.fd-listen .fd-arm-l{transform:rotate(6deg)}.fd-listen .fd-fore-l{transform:rotate(-95deg)}'+
  '.fd-listen .fd-arm-r{transform:rotate(-6deg)}.fd-listen .fd-fore-r{transform:rotate(95deg)}'+
  '.fd-listen .fd-char svg{animation:fdNod 1.6s ease-in-out infinite}'+
  '@keyframes fdNod{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px) rotate(1.5deg)}}'+
  /* thinking: hand on chin */
  '.fd-think .fd-headg{transform:rotate(-9deg)}.fd-think .fd-eyes{translate:2px -3px}'+
  '.fd-think .fd-arm-r{transform:rotate(-12deg)}.fd-think .fd-fore-r{transform:rotate(155deg)}'+
  '.fd-think .fd-char svg{animation:fdBreath 2.2s ease-in-out infinite}'+
  /* happy */
  '.fd-happy .fd-eyes{opacity:0}.fd-happy .fd-heyes{opacity:1}'+
  '.fd-happy .fd-char svg{animation:fdJump .7s cubic-bezier(.3,1.6,.5,1) 1}'+
  '.fd-happy .fd-arm-l{transform:rotate(130deg)}.fd-happy .fd-arm-r{transform:rotate(-130deg)}'+
  '@keyframes fdJump{0%{transform:translateY(0)}40%{transform:translateY(-22px) scale(.97,1.05)}75%{transform:translateY(0) scale(1.05,.95)}100%{transform:none}}'+
  /* random idle actions */
  '.fd-a-wave .fd-arm-r{animation:none!important;transform:rotate(-150deg)}.fd-a-wave .fd-fore-r{animation:fdWave .35s ease-in-out infinite alternate}'+
  '@keyframes fdWave{from{transform:rotate(-30deg)}to{transform:rotate(25deg)}}'+
  '.fd-a-hop .fd-char svg{animation:fdJump .7s cubic-bezier(.3,1.6,.5,1) 2!important}'+
  '.fd-a-lookl .fd-eyes{translate:-5px 0}.fd-a-lookr .fd-eyes{translate:5px 0}'+
  '.fd-a-lookl .fd-headg{transform:rotate(-6deg)}.fd-a-lookr .fd-headg{transform:rotate(6deg)}'+
  '.fd-a-wiggle .fd-char svg{animation:fdWig .9s ease-in-out!important}'+
  '@keyframes fdWig{0%,100%{transform:none}20%{transform:rotate(-8deg) scale(1.03,.97)}40%{transform:rotate(7deg) scale(.97,1.03)}60%{transform:rotate(-5deg)}80%{transform:rotate(3deg)}}'+
  '.fd-a-spin .fd-char svg{animation:fdSpin .8s ease-in-out!important}'+
  '@keyframes fdSpin{0%{transform:scaleX(1)}25%{transform:scaleX(-1) translateY(-10px)}50%{transform:scaleX(1)}75%{transform:scaleX(-1) translateY(-6px)}100%{transform:scaleX(1)}}'+
  '.fd-a-dance .fd-char svg{animation:fdDance 1.1s ease-in-out 2!important}'+
  '.fd-a-dance .fd-arm-l{animation:fdDArmL 1.1s ease-in-out 2!important}.fd-a-dance .fd-fore-l{animation:fdDForeL 1.1s ease-in-out 2}'+
  '.fd-a-dance .fd-arm-r{animation:fdDArmR 1.1s ease-in-out 2!important}.fd-a-dance .fd-fore-r{animation:fdDForeR 1.1s ease-in-out 2}'+
  '.fd-a-dance .fd-leg-l{animation:fdLegL 1.1s ease-in-out 2}.fd-a-dance .fd-leg-r{animation:fdLegR 1.1s ease-in-out 2}'+
  '.fd-a-stretch .fd-arm-l{animation:none!important;transform:rotate(160deg)}.fd-a-stretch .fd-arm-r{animation:none!important;transform:rotate(-160deg)}'+
  '.fd-a-stretch .fd-char svg{animation:fdStretch 1.4s ease-in-out!important}'+
  '@keyframes fdStretch{0%,100%{transform:none}50%{transform:scale(.96,1.07)}}'+
  /* particles */
  '.fd-fx{position:absolute;inset:0;pointer-events:none}'+
  '.fd-p{position:absolute;font-size:22px;line-height:1;animation:fdFloat 1.8s ease-out forwards;opacity:0}'+
  '@keyframes fdFloat{0%{opacity:0;transform:translate(0,0) scale(.5) rotate(0)}15%{opacity:1}100%{opacity:0;transform:translate(var(--dx),-120px) scale(1.15) rotate(var(--rt))}}'+
  '.fd-ring{position:absolute;left:50%;bottom:-2%;width:70%;height:12%;translate:-50% 0;border-radius:50%;border:3px solid rgba(255,140,170,0);pointer-events:none}'+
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
  '#fdStage.open .fd-x{opacity:1}'+
  '@media (prefers-reduced-motion:reduce){.fd-char svg,.fd-arm,.fd-fore,.fd-leg,.fd-headg,#fdHead{animation-duration:.01s!important;animation-iteration-count:1!important}}';
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

  /* ---------- العناصر ---------- */
  var head=document.createElement("button");
  head.id="fdHead";head.type="button";head.setAttribute("aria-label","فريدة");head.title="فريدة";
  head.innerHTML=svg("fh",false);
  document.body.appendChild(head);
  var hbub=document.createElement("div");hbub.className="fd-hbub";document.body.appendChild(hbub);

  var stage=document.createElement("div");stage.id="fdStage";
  stage.innerHTML='<div class="fd-bg"></div><button class="fd-x" type="button" aria-label="قفل">✕</button>'+
    '<div class="fd-wrap"><div class="fd-ring"></div><div class="fd-fx"></div><div class="fd-dots"><i></i><i></i><i></i></div><div class="fd-char">'+svg("fs",true)+'</div></div>'+
    '<div class="fd-cap">دوس عليّا واتكلم 🎤</div>';
  document.body.appendChild(stage);
  var wrap=stage.querySelector(".fd-wrap"),cap=stage.querySelector(".fd-cap"),fx=stage.querySelector(".fd-fx");
  var OPEN=false,CONVO=false,curState="",VAD=null,PEND=null;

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

  /* ---------- حركات عشوائية للراس اللي برا ---------- */
  (function headActs(){
    setTimeout(function(){
      if(!head.classList.contains("fd-has")&&!document.hidden){
        var a=["fd-act-hop","fd-act-wiggle","fd-act-peek","wink"][Math.floor(Math.random()*4)];
        if(a==="wink"){head.classList.add("fd-wink");setTimeout(function(){head.classList.remove("fd-wink");},350);}
        else{head.classList.add(a);setTimeout(function(){head.classList.remove(a);},1200);}
      }
      headActs();
    },7000+Math.random()*9000);
  })();

  /* ---------- مؤثرات (نوتات/قلوب/نجوم) ---------- */
  function puff(kind,n){
    var sets={notes:["♪","♫","♬","✦"],hearts:["💗","💖","✨","💕"],stars:["✨","⭐","✦","💫"]};
    var arr=sets[kind]||sets.stars;n=n||1;
    for(var i=0;i<n;i++){
      var e=document.createElement("span");e.className="fd-p";e.textContent=arr[Math.floor(Math.random()*arr.length)];
      e.style.left=(15+Math.random()*70)+"%";e.style.top=(10+Math.random()*30)+"%";
      e.style.setProperty("--dx",(Math.random()*80-40)+"px");e.style.setProperty("--rt",(Math.random()*60-30)+"deg");
      e.style.color=["#ff6f91","#b388ff","#ffb347","#4fc3f7"][Math.floor(Math.random()*4)];
      e.style.animationDelay=(i*0.12)+"s";
      fx.appendChild(e);(function(x){setTimeout(function(){x.remove();},2300+i*120);})(e);
    }
  }
  var NOTES=null;
  function notesOn(on){if(on&&!NOTES){NOTES=setInterval(function(){puff("notes",1);},650);}else if(!on&&NOTES){clearInterval(NOTES);NOTES=null;}}

  /* ---------- حركات عشوائية وهي واقفة ---------- */
  var ACTS=["fd-a-wave","fd-a-hop","fd-a-lookl","fd-a-lookr","fd-a-wiggle","fd-a-spin","fd-a-dance","fd-a-stretch"];
  var actT=null;
  function clearActs(){ACTS.forEach(function(c){stage.classList.remove(c);});}
  function idleLoop(){
    clearTimeout(actT);
    actT=setTimeout(function(){
      if(OPEN&&!curState){
        var a=ACTS[Math.floor(Math.random()*ACTS.length)];clearActs();stage.classList.add(a);
        if(a==="fd-a-dance")puff("notes",3);if(a==="fd-a-hop")puff("stars",2);
        setTimeout(function(){stage.classList.remove(a);},a==="fd-a-dance"?2300:1700);
      }
      if(OPEN)idleLoop();
    },3500+Math.random()*4000);
  }

  /* ---------- حالات الشخصية ---------- */
  function setCap(t){cap.textContent=t;}
  function setState(s){
    curState=s;clearActs();
    stage.classList.remove("fd-idle","fd-listen","fd-think","fd-talk","fd-happy");
    stage.classList.add(s?("fd-"+s):"fd-idle");
    notesOn(s==="talk");
    if(s==="happy")puff("hearts",4);
    if(s==="listen")setCap("بسمعك… 👂");
    else if(s==="think")setCap("ثانية واحدة…");
    else if(s==="talk")setCap("🎶");
    else if(!s)setCap(PEND?"دوس عليّا علشان أقولك 💬":(CONVO?"دوس عليّا لو عايز تتكلم 🎤":"دوس عليّا واتكلم 🎤"));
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

  /* ---------- رسالة عايزة تقولهالك (جوه الصفحة أو إشعار برا) ---------- */
  var ICON=null;
  function makeIcon(){
    return new Promise(function(res){
      if(ICON)return res(ICON);
      try{
        var src=svg("fi",false).replace("<svg ",'<svg width="192" height="192" ');
        var img=new Image();
        img.onload=function(){try{var c=document.createElement("canvas");c.width=c.height=192;var x=c.getContext("2d");x.fillStyle="#f3e7d3";x.beginPath();x.arc(96,96,96,0,7);x.fill();x.drawImage(img,8,8,176,176);ICON=c.toDataURL("image/png");}catch(e){}res(ICON);};
        img.onerror=function(){res(null);};
        img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(src);
      }catch(e){res(null);}
    });
  }
  function setPending(t){PEND=t;try{localStorage.setItem("fd-pending",JSON.stringify({t:t,ts:Date.now()}));}catch(e){}}
  function clearPending(){PEND=null;head.classList.remove("fd-has");hbub.classList.remove("on");try{localStorage.removeItem("fd-pending");}catch(e){}}
  function showHeadMsg(t){
    head.classList.add("fd-has");
    var clean=String(t).replace(/[\u{1F000}-\u{1FAFF}\u2190-\u27BF\u2B00-\u2BFF]/gu,"").trim();
    hbub.textContent=clean.length>70?clean.slice(0,68)+"…":clean;hbub.classList.add("on");
  }
  function notify(t){
    if(!("Notification" in window)||Notification.permission!=="granted")return;
    var body=String(t).replace(/[\u{1F000}-\u{1FAFF}\u2190-\u27BF\u2B00-\u2BFF]/gu,"").trim();
    makeIcon().then(function(ic){
      var opt={body:body,tag:"farida",renotify:true,vibrate:[90,50,90,50,160],data:{text:t},icon:ic||undefined,badge:ic||undefined};
      if(navigator.serviceWorker&&navigator.serviceWorker.ready){
        navigator.serviceWorker.ready.then(function(reg){return reg.showNotification("فريدة 💬",opt);}).catch(function(){try{new Notification("فريدة 💬",opt);}catch(e){}});
      }else{try{new Notification("فريدة 💬",opt);}catch(e){}}
    });
  }
  window.asProactivePost=function(text){
    try{
      var isRem=String(text).indexOf("🔔")===0;
      _add.call(window,"a",text,null,!isRem);
      if(OPEN){asSpeak(text);return;}
      var pa=document.getElementById("asst");
      if(pa&&!pa.hidden&&!document.hidden){if(_vo())asSpeak(text);return;}
      setPending(text);
      if(document.hidden)notify(text);
      showHeadMsg(text);
    }catch(e){}
  };
  function sayPending(){var t=PEND;clearPending();if(t){setTimeout(function(){asSpeak(t);},250);return true;}return false;}

  /* ---------- كشف السكوت ---------- */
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
  function openStage(fromNotif){
    if(OPEN)return;OPEN=true;CONVO=false;
    try{asUnlockAudio();}catch(e){}
    hbub.classList.remove("on");
    document.body.classList.add("fd-stage");
    stage.classList.add("on");setState("");
    var hr=head.getBoundingClientRect();
    if(!hr.width){hr={left:innerWidth-80,top:innerHeight-140,width:68,height:68};}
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
    setTimeout(function(){puff("stars",5);stage.classList.add("fd-a-wave");setTimeout(function(){stage.classList.remove("fd-a-wave");},1500);},780);
    idleLoop();
    if(PEND){if(!fromNotif)setTimeout(sayPending,900);else setState("");}
    else if(!window.__fdGreeted){window.__fdGreeted=true;setTimeout(function(){if(OPEN&&!ASST.recording)asSpeak(GREETS[Math.floor(Math.random()*GREETS.length)]);},950);}
  }
  function closeStage(){
    if(!OPEN)return;
    CONVO=false;stopVAD();notesOn(false);clearTimeout(actT);
    try{if(ASST.recording)cancelRec();}catch(e){}
    try{asStopVoice();}catch(e){}
    OPEN=false;
    document.body.classList.remove("fd-stage");
    var hr=head.getBoundingClientRect(),wr=wrap.getBoundingClientRect();
    document.body.classList.add("fd-stage");
    if(!hr.width){hr={left:innerWidth-80,top:innerHeight-140,width:68,height:68};}
    var dx=(hr.left+hr.width/2)-(wr.left+wr.width/2),dy=(hr.top+hr.height/2)-(wr.top+wr.height/2)+wr.height*0.18,sc=hr.width/wr.width*1.25;
    stage.classList.remove("open");
    var done=function(){stage.classList.remove("on","fd-listen","fd-think","fd-talk","fd-happy");clearActs();document.body.classList.remove("fd-stage");};
    try{var a=wrap.animate([{transform:"translate(0,0) scale(1)"},{transform:"translate(0,-12px) scale(1.04)",offset:.25},{transform:"translate("+dx+"px,"+dy+"px) scale("+sc+")"}],{duration:520,easing:"cubic-bezier(.5,0,.7,.4)"});
      stage.querySelector(".fd-body").animate([{transform:"scale(1,1)"},{transform:"scale(.25,0)"}],{duration:420,easing:"ease-in"});
      a.onfinish=done;}catch(e){done();}
  }
  head.addEventListener("click",function(e){e.stopPropagation();openStage(false);});
  hbub.addEventListener("click",function(e){e.stopPropagation();openStage(false);});
  stage.querySelector(".fd-bg").addEventListener("click",closeStage);
  stage.querySelector(".fd-x").addEventListener("click",closeStage);
  wrap.addEventListener("click",function(e){
    e.stopPropagation();
    try{asUnlockAudio();}catch(er){}
    if(PEND&&!ASST.recording&&curState!=="talk"){sayPending();return;}
    if(curState==="think"||ASST.busy)return;
    if(ASST.recording){stopVAD();asStopRec();return;}
    if(curState==="talk"){try{asStopVoice();}catch(er){}}
    CONVO=true;listen(false);
  });
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&OPEN)closeStage();});

  /* ---------- الإشعار لما يتداس عليه ---------- */
  function fromStorage(){try{var o=JSON.parse(localStorage.getItem("fd-pending")||"null");if(o&&o.t&&Date.now()-o.ts<6*3600*1000)return o.t;}catch(e){}return null;}
  if(navigator.serviceWorker){navigator.serviceWorker.addEventListener("message",function(ev){
    var d=ev.data||{};if(d.fd!=="open")return;
    if(d.text&&!PEND)PEND=d.text;else if(!PEND)PEND=fromStorage();
    var pa=document.getElementById("asst");if(pa&&!pa.hidden){try{asClose();}catch(e){}}
    setTimeout(function(){openStage(true);},300);
  });}
  (function(){
    var p=fromStorage();if(p){PEND=p;showHeadMsg(p);}
    if(/[?&]fd=1/.test(location.search)){
      try{history.replaceState(null,"",location.pathname);}catch(e){}
      setTimeout(function(){openStage(true);},1400);
    }
  })();

  /* ---------- القائمة اللي فوق: الراس تختفي جواها ---------- */
  function syncPanel(){var a=document.getElementById("asst");document.body.classList.toggle("fd-panel",!!(a&&!a.hidden));}
  try{var pa=document.getElementById("asst");if(pa)new MutationObserver(syncPanel).observe(pa,{attributes:true,attributeFilter:["hidden"]});syncPanel();}catch(e){}
})();
