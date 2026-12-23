/* فريدة — إضافات الشات: حدّد كلام → انطقه / اسأل عنه + الكلام كله يظهر على الشاشة وهي بتتكلم. v1 */
(function(){
  if(window.__fdx)return;window.__fdx=1;
  var css=''+
  '#fdSel{position:fixed;z-index:2000;display:none;gap:6px;padding:6px;border-radius:14px;background:#2a2236;box-shadow:0 8px 24px rgba(0,0,0,.28)}'+
  '#fdSel.on{display:flex}'+
  '#fdSel button{font:700 14px/1 inherit;color:#fff;background:#8a6fd1;border:0;border-radius:10px;padding:10px 12px;min-height:40px;cursor:pointer;white-space:nowrap}'+
  '#fdSel button+button{background:#4fa58c}'+
  '#fdAsk{display:none;align-items:flex-start;gap:8px;margin:0 12px 6px;padding:8px 10px;border-radius:12px;background:rgba(138,111,209,.12);border-inline-start:4px solid #8a6fd1;font-size:13px;line-height:1.6;color:inherit}'+
  '#fdAsk.on{display:flex}'+
  '#fdAsk .q{flex:1;max-height:4.8em;overflow:hidden;white-space:pre-wrap}'+
  '#fdAsk button{border:0;background:transparent;font-size:16px;cursor:pointer;color:inherit;padding:0 4px}'+
  '.as-orbcap{max-height:44vh;overflow-y:auto;padding:0 6px}'+
  '.fd-cap.fd-sub{top:auto!important;bottom:calc(18px + env(safe-area-inset-bottom));translate:-50% 0;width:min(90vw,560px);max-width:none;max-height:30vh;overflow-y:auto;border-radius:18px;text-align:right;white-space:pre-wrap;font-weight:600;font-size:16px;line-height:1.7;padding:12px 16px;background:rgba(20,14,28,.55);pointer-events:auto;scrollbar-width:thin}';
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

  /* ---------- 1) تحديد كلام في الشات ---------- */
  var menu=document.createElement("div");menu.id="fdSel";
  menu.innerHTML='<button type="button" data-a="say">🔊 انطقها</button><button type="button" data-a="ask">💬 اسأل عنها</button>';
  document.body.appendChild(menu);
  var SEL="",ASK="";
  function chat(){return document.getElementById("asBody");}
  function inChat(n){var b=chat();if(!b||!n)return false;if(n.nodeType===3)n=n.parentNode;return b.contains(n);}
  function hide(){menu.classList.remove("on");}
  function place(){
    var s=window.getSelection(),t=(s&&!s.isCollapsed)?String(s).trim():"";
    if(!t||!inChat(s.anchorNode)||!inChat(s.focusNode)){hide();return;}
    SEL=t.replace(/\s*🔊\s*$/,"").slice(0,1500);
    var r=s.getRangeAt(0).getBoundingClientRect();menu.classList.add("on");
    var mw=menu.offsetWidth||220,mh=menu.offsetHeight||52,touch=matchMedia("(pointer:coarse)").matches;
    var top=touch?r.bottom+12:r.top-mh-8;if(top<8)top=r.bottom+10;if(top+mh>innerHeight-8)top=Math.max(8,r.top-mh-8);
    var left=r.left+r.width/2-mw/2;left=Math.max(8,Math.min(left,innerWidth-mw-8));
    menu.style.top=top+"px";menu.style.left=left+"px";
  }
  var pt=null;document.addEventListener("selectionchange",function(){clearTimeout(pt);pt=setTimeout(place,150);});
  window.addEventListener("scroll",hide,true);
  menu.addEventListener("pointerdown",function(e){e.preventDefault();});
  menu.addEventListener("click",function(e){
    var b=e.target.closest("button");if(!b||!SEL)return;var t=SEL;
    if(b.dataset.a==="say"){try{asUnlockAudio();}catch(x){}try{asSpeak(t);}catch(x){}}
    else setAsk(t);
    hide();try{window.getSelection().removeAllRanges();}catch(x){}
  });

  /* شريط "بخصوص" فوق خانة الكتابة */
  var bar=document.createElement("div");bar.id="fdAsk";
  bar.innerHTML='<span>💬</span><div class="q"></div><button type="button" aria-label="إلغاء">✕</button>';
  bar.querySelector("button").onclick=function(){setAsk("");};
  function mountBar(){var i=document.getElementById("asIn");if(!i)return false;var box=i.closest("form")||i.parentElement;if(box&&box.parentElement&&!bar.parentElement)box.parentElement.insertBefore(bar,box);return true;}
  function setAsk(t){
    ASK=t||"";mountBar();
    bar.querySelector(".q").textContent=ASK?"بخصوص: «"+ASK+"»":"";bar.classList.toggle("on",!!ASK);
    var i=document.getElementById("asIn");
    if(i){i.placeholder=ASK?"اسأل عن الجزء ده…":"اكتب أو اتكلّم… (Type or talk)";if(ASK)i.focus();}
  }
  var _send=window.asSend;
  if(typeof _send==="function")window.asSend=function(){
    var i=document.getElementById("asIn");
    if(ASK&&i&&(i.value||"").trim()&&!ASST.busy){i.value="بخصوص الجزء ده: «"+ASK+"»\n"+i.value.trim();setAsk("");}
    return _send.apply(this,arguments);
  };

  /* ---------- 2) الكلام كله يظهر وهي بتتكلم ---------- */
  var SAY="",scrollT=0;
  var _speak=window.asSpeak;
  if(typeof _speak==="function")window.asSpeak=function(text){SAY=String(text||"");return _speak.apply(this,arguments);};
  function autoScroll(el,len){
    cancelAnimationFrame(scrollT);el.scrollTop=0;
    var dur=Math.max(3,len/13)*1000,t0=performance.now();
    (function f(now){var max=el.scrollHeight-el.clientHeight;if(max<=0)return;
      var p=Math.min(1,Math.max(0,(now-t0-900)/(dur-900)));el.scrollTop=max*p;if(p<1)scrollT=requestAnimationFrame(f);})(t0);
  }
  /* الدايرة اللي في نص الشاشة (من غير ما نقص الكلام) */
  var _orb=window.asShowOrb;
  if(typeof _orb==="function")window.asShowOrb=function(text){
    var r=_orb.apply(this,arguments);
    var c=document.getElementById("asOrbCap"),o=document.getElementById("asOrb");
    if(c&&o&&!o.hidden){c.textContent=String(text||"");autoScroll(c,c.textContent.length);}
    return r;
  };
  /* مسرح فريدة: ترجمة كاملة تحتها */
  function hookStage(){
    var s=document.getElementById("fdStage");if(!s)return false;var cap=s.querySelector(".fd-cap");if(!cap)return false;
    var on=false;
    new MutationObserver(function(){
      var talk=s.classList.contains("fd-talk");
      if(talk&&SAY){cap.textContent=SAY;cap.classList.add("fd-sub");if(!on)autoScroll(cap,SAY.length);on=true;}
      else if(!talk&&on){on=false;cap.classList.remove("fd-sub");cancelAnimationFrame(scrollT);}
    }).observe(s,{attributes:true,attributeFilter:["class"]});
    return true;
  }
  if(!hookStage()){var n=0,iv=setInterval(function(){if(hookStage()||++n>40)clearInterval(iv);},250);}
})();
