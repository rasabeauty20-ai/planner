/* المخطط — التنقل بالسحب على الموبايل: حرّك صباعك يمين أو شمال تتنقل بين الصفحات */
(function(){
  if(window.__vpSwipe)return;window.__vpSwipe=1;
  var ORDER=["home","cal","study","miss","nb","gym","goals","work","rules","look","week","vision"];
  var NAMES={home:["الرئيسية","Home"],cal:["التقويم","Calendar"],study:["المذاكرة","Study"],miss:["اللي فاتني","Missed"],nb:["الدفتر","Notebook"],gym:["التمرين","Workout"],goals:["الأهداف","Goals"],work:["الأعمال","Work"],rules:["القواعد","Rules"],look:["المظهر","Appearance"],week:["أسبوعي","My week"],vision:["لوحة الأحلام","Vision"]};
  function boot(){
    var host=document.getElementById("vpHost");if(!host||!host.shadowRoot){return setTimeout(boot,300)}
    var R=host.shadowRoot;try{document.documentElement.style.overscrollBehaviorX="none";document.body.style.overscrollBehaviorX="none"}catch(e){}
    var st=document.createElement("style");
    st.textContent=".page.swR{animation:swR .42s cubic-bezier(.2,.8,.2,1)}.page.swL{animation:swL .42s cubic-bezier(.2,.8,.2,1)}@keyframes swR{from{opacity:0;transform:translateX(60px)}}@keyframes swL{from{opacity:0;transform:translateX(-60px)}}"+
      ".swInd{position:fixed;top:14px;left:50%;transform:translate(-50%,-80px);z-index:95;display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px 16px;border-radius:18px;background:var(--glass);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:var(--shadow);transition:transform .45s cubic-bezier(.3,1.5,.5,1);pointer-events:none;font-weight:600;font-size:14px}"+
      ".swInd.on{transform:translate(-50%,0)}.swInd .d{display:flex;gap:4px}.swInd .d i{width:6px;height:6px;border-radius:9px;background:var(--mute);opacity:.35;transition:width .3s,opacity .3s}.swInd .d i.on{width:16px;opacity:1;background:var(--acc)}"+
      ".swEdge{position:fixed;top:50%;width:46px;height:46px;margin-top:-23px;border-radius:50%;background:var(--glass);box-shadow:var(--shadow);display:grid;place-items:center;z-index:94;opacity:0;pointer-events:none;transition:opacity .15s}"+
      "@media (prefers-reduced-motion:reduce){.page.swR,.page.swL{animation:none}}";
    R.appendChild(st);
    var ind=document.createElement("div");ind.className="swInd";ind.setAttribute("role","status");R.appendChild(ind);
    var edge=document.createElement("div");edge.className="swEdge";edge.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 6l6 6-6 6"/></svg>';R.appendChild(edge);
    var en=function(){return host.getAttribute("lang")==="en"};
    var rtl=function(){return host.getAttribute("dir")!=="ltr"};
    var cur=function(){var p=R.querySelector(".page.on");return p?p.id.replace("p-",""):"home"};
    var t;
    function show(p){var i=ORDER.indexOf(p);ind.innerHTML="<span>"+(NAMES[p]?NAMES[p][en()?1:0]:p)+"</span><span class=\"d\">"+ORDER.map(function(x,j){return "<i class=\""+(j===i?"on":"")+"\"></i>"}).join("")+"</span>";ind.classList.add("on");clearTimeout(t);t=setTimeout(function(){ind.classList.remove("on")},1300)}
    function goTo(p,dir){var b=document.createElement("button");b.dataset.go=p;b.hidden=true;R.appendChild(b);b.click();b.remove();
      var pg=R.getElementById("p-"+p);if(pg){pg.classList.remove("swR","swL");void pg.offsetWidth;pg.classList.add(dir)}show(p)}
    var x0=0,y0=0,t0=0,ok=false,lock=null;
    function blocked(el){
      if(innerWidth>=900)return true;
      if(R.querySelector(".sh.on")||R.querySelector(".lvl.on"))return true;
      var a=document.getElementById("asst");if(a&&!a.hidden)return true;
      for(var n=el;n&&n!==R;n=n.parentNode||n.host){
        if(n.nodeType!==1)continue;
        var tg=n.tagName;
        if(tg==="INPUT"||tg==="TEXTAREA"||tg==="SELECT"||tg==="IFRAME"||n.isContentEditable)return true;
        if(n.classList&&(n.classList.contains("shelfR")||n.classList.contains("car")||n.classList.contains("dfBox")||n.classList.contains("arcBox")))return true;
        if(n.scrollWidth>n.clientWidth+4){var ox=getComputedStyle(n).overflowX;if(ox==="auto"||ox==="scroll")return true}
      }
      return false}
    R.addEventListener("touchstart",function(e){if(e.touches.length!==1){ok=false;return}var p=e.composedPath()[0];ok=!blocked(p);if(!ok)return;x0=e.touches[0].clientX;y0=e.touches[0].clientY;t0=Date.now();lock=null},{passive:true});
    R.addEventListener("touchmove",function(e){if(!ok)return;var dx=e.touches[0].clientX-x0,dy=e.touches[0].clientY-y0;
      if(lock===null&&(Math.abs(dx)>12||Math.abs(dy)>12))lock=Math.abs(dx)>Math.abs(dy)*1.4?"x":"y";
      if(lock!=="x"){edge.style.opacity=0;return}
      var right=dx>0;edge.style.left=right?"10px":"auto";edge.style.right=right?"auto":"10px";edge.firstChild.style.transform=right?"scaleX(-1)":"none";edge.style.opacity=Math.min(1,Math.abs(dx)/90)},{passive:true});
    R.addEventListener("touchend",function(e){edge.style.opacity=0;if(!ok||lock!=="x")return;ok=false;var c=e.changedTouches[0],dx=c.clientX-x0,dy=c.clientY-y0,dt=Date.now()-t0;
      if(Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*1.5||dt>900)return;
      var next=rtl()?dx>0:dx<0,i=ORDER.indexOf(cur());if(i<0)i=0;
      var j=next?i+1:i-1;if(j<0||j>=ORDER.length){show(ORDER[i]);return}
      goTo(ORDER[j],dx>0?"swL":"swR")},{passive:true});
    R.addEventListener("touchcancel",function(){ok=false;edge.style.opacity=0},{passive:true});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(boot,400)});else setTimeout(boot,400);
})();
/* تكرار تمرينة من يوم قديم على أيام جاية: بنفس الاسم والصور والأوزان */
(function(){
  if(window.__vpRep)return;window.__vpRep=1;
  function boot(){
    var host=document.getElementById("vpHost");if(!host||!host.shadowRoot||typeof S==="undefined"){return setTimeout(boot,300)}
    var R=host.shadowRoot,$=function(i){return R.getElementById(i)};
    var en=function(){return host.getAttribute("lang")==="en"},T=function(a,b){return en()?b:a};
    var p2=function(n){return String(n).padStart(2,"0")},K=function(d){return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate())},PK=function(k){var a=k.split("-").map(Number);return new Date(a[0],a[1]-1,a[2])},AD=function(k,n){var d=PK(k);d.setDate(d.getDate()+n);return K(d)};
    var TODAY=function(){return K(new Date())};
    var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
    var fmtD=function(k){return PK(k).toLocaleDateString(en()?"en-GB":"ar-EG-u-nu-latn",{weekday:"long",day:"numeric",month:"long"})};
    var st=document.createElement("style");
    st.textContent=".wRep{min-height:36px;padding:0 12px;border-radius:99px;background:var(--card);font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:6px}.wRep svg{width:15px;height:15px}"+
      ".rpD{display:flex;gap:8px;align-items:center;margin-bottom:8px}.rpD input{flex:1;margin:0!important}.rpD button{width:40px;height:40px;border-radius:50%;background:var(--card)}"+
      ".rpPrev{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 14px}.rpPrev span{font-size:12px;padding:4px 10px;border-radius:99px;background:var(--card2)}";
    R.appendChild(st);
    var ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/></svg>';
    function inject(){var L=$("woL");if(!L)return;L.querySelectorAll(".wo").forEach(function(c){if(c.querySelector(".wRep"))return;var b=c.querySelector("[data-wox]");if(!b)return;var row=c.querySelector("[data-wodel]");var btn=document.createElement("button");btn.className="wRep";btn.dataset.wrep=b.dataset.wox;btn.innerHTML=ICON+T("كرّرها في أيام جاية","Repeat on other days");if(row&&row.parentNode){row.parentNode.style.justifyContent="space-between";row.parentNode.insertBefore(btn,row)}else c.appendChild(btn)})}
    var L0=$("woL");if(L0){new MutationObserver(inject).observe(L0,{childList:true});inject()}
    var F={};
    function dates(){var out=[];if(F.mode==="one"){R.querySelectorAll("[data-rpd]").forEach(function(i){if(i.value)out.push(i.value)})}
      else{var a=$("rpFrom").value,b=$("rpTo").value;if(!a||!b||b<a)return[];var k=a,n=0;while(k<=b&&n<400){if(F.mode==="day"||PK(k).getDay()===PK(F.src.d).getDay())out.push(k);k=AD(k,1);n++}}
      return out.filter(function(k,i,A){return A.indexOf(k)===i}).sort()}
    function prev(){var D=dates(),x=F.src;var dup=D.filter(function(k){return S.wk.some(function(w){return w.d===k&&w.name===x.name&&w.tp===x.tp})});
      $("rpPrev").innerHTML=D.length?D.slice(0,40).map(function(k){return "<span"+(dup.indexOf(k)>-1?' style="opacity:.5;text-decoration:line-through"':"")+">"+esc(fmtD(k))+"</span>"}).join("")+(D.length>40?"<span>+"+(D.length-40)+"</span>":""):'<span>'+T("اختار يوم","Pick a day")+'</span>';
      var n=D.length-dup.length;$("rpGo").textContent=T("كرّرها","Repeat")+(n?" ("+n+")":"");$("rpGo").disabled=!n}
    function open(id){var x=S.wk.find(function(w){return w.id===id});if(!x)return;var nx=AD(TODAY()>x.d?TODAY():x.d,1);while(PK(nx).getDay()!==PK(x.d).getDay())nx=AD(nx,1);
      F={src:x,mode:"week"};var pn=$("pn");
      pn.innerHTML='<div class="gr"></div><h2>'+T("كرّر التمرينة","Repeat workout")+'</h2>'+
        '<div class="card" style="padding:12px 14px;margin-bottom:14px"><b>'+esc(x.name||x.tp)+'</b> · '+esc(x.tp)+'<div class="mute sm">'+esc(fmtD(x.d))+' · '+(x.ex||[]).length+T(" تمارين"," exercises")+'</div><div class="mute sm">'+(x.ex||[]).map(function(e){return esc(e.n)+(e.w?" "+esc(e.w):"")}).join(en()?", ":"، ")+'</div></div>'+
        '<span class="lb">'+T("كرّرها","Repeat")+'</span><div class="chips"><button data-rpm="week" class="on">'+T("كل أسبوع في نفس اليوم","Weekly, same day")+'</button><button data-rpm="day">'+T("كل يوم","Every day")+'</button><button data-rpm="one">'+T("أيام أختارها","Days I pick")+'</button></div>'+
        '<div id="rpRange"><div class="tms"><div><label class="lb" for="rpFrom">'+T("من","From")+'</label><input class="fld" id="rpFrom" type="date" value="'+nx+'"></div><div><label class="lb" for="rpTo">'+T("لحد","Until")+'</label><input class="fld" id="rpTo" type="date" value="'+AD(nx,21)+'"></div></div></div>'+
        '<div id="rpOne" hidden><div id="rpList"><div class="rpD"><input class="fld" type="date" data-rpd value="'+nx+'"></div></div><button class="btn lt" data-rpadd style="width:100%;margin-bottom:12px">+ '+T("يوم كمان","Another day")+'</button></div>'+
        '<label class="tog" style="margin-bottom:6px"><span>'+T("انسخ الأوزان كمان","Copy the weights too")+'</span><input type="checkbox" id="rpW" checked></label>'+
        '<label class="tog" style="margin-bottom:10px"><span>'+T("انسخ الملاحظات والميعاد","Copy notes and time")+'</span><input type="checkbox" id="rpN" checked></label>'+
        '<span class="lb">'+T("الأيام","Days")+'</span><div class="rpPrev" id="rpPrev"></div><p class="mute sm">'+T("الأيام اللي فيها نفس التمرينة بالفعل مش هتتكرر.","Days that already have this workout are skipped.")+'</p><button class="btn" id="rpGo" style="width:100%"></button>';
      $("sh").classList.add("on");prev()}
    function doIt(){var D=dates(),x=F.src,cw=$("rpW").checked,cn=$("rpN").checked,n=0;
      D.forEach(function(k){if(S.wk.some(function(w){return w.d===k&&w.name===x.name&&w.tp===x.tp}))return;
        S.wk.push({id:(typeof uid==="function"?uid():Math.random().toString(36).slice(2,9)),d:k,tp:x.tp,name:x.name,time:cn?x.time:"",n:cn?(x.n||""):"",x:false,ex:(x.ex||[]).map(function(e){return {n:e.n,img:e.img||"",w:cw?(e.w||""):""}})});n++});
      if(!n)return;if(save()===false){S.wk.splice(S.wk.length-n,n);return}
      $("sh").classList.remove("on");try{render()}catch(e){}
      var t=$("toast");if(t){t.innerHTML="<div><b>"+T("اتكررت على ","Repeated on ")+n+T(" يوم"," days")+"</b><div class=\"mute sm\">"+T("بالاسم والصور","with names and photos")+(cw?T(" والأوزان"," and weights"):"")+"</div></div>";t.classList.add("on");setTimeout(function(){t.classList.remove("on")},3000)}}
    R.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-wrep],[data-rpm],[data-rpadd],[data-rpx],#rpGo");if(!b)return;
      if(b.dataset.wrep){e.stopPropagation();return open(b.dataset.wrep)}
      if(b.dataset.rpm){F.mode=b.dataset.rpm;b.parentNode.querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x===b)});$("rpRange").hidden=F.mode==="one";$("rpOne").hidden=F.mode!=="one";return prev()}
      if(b.hasAttribute("data-rpadd")){var last=R.querySelectorAll("[data-rpd]"),v=last.length?last[last.length-1].value:TODAY();var d=document.createElement("div");d.className="rpD";d.innerHTML='<input class="fld" type="date" data-rpd value="'+AD(v||TODAY(),7)+'"><button data-rpx aria-label="'+T("شيل","Remove")+'">✕</button>';$("rpList").appendChild(d);return prev()}
      if(b.hasAttribute("data-rpx")){b.parentNode.remove();return prev()}
      if(b.id==="rpGo")return doIt()},true);
    R.addEventListener("input",function(e){if(e.target.id==="rpFrom"||e.target.id==="rpTo"||e.target.hasAttribute("data-rpd"))prev()});
    R.addEventListener("change",function(e){if(e.target.id==="rpFrom"||e.target.id==="rpTo"||e.target.hasAttribute("data-rpd"))prev()});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(boot,400)});else setTimeout(boot,400);
})();
/* لما تفتح نافذة من تحت، فريدة بتستخبى شوية عشان ماتغطيش عليها */
(function(){function b(){var h=document.getElementById("vpHost");if(!h||!h.shadowRoot)return setTimeout(b,300);var sh=h.shadowRoot.getElementById("sh");if(!sh)return;
  var st=document.createElement("style");st.textContent="html.vpSh #fdHead,html.vpSh .fd-hbub,html.vpSh #asstFab{visibility:hidden!important}";document.head.appendChild(st);
  new MutationObserver(function(){document.documentElement.classList.toggle("vpSh",sh.classList.contains("on"))}).observe(sh,{attributes:true,attributeFilter:["class"]})}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(b,400)});else setTimeout(b,400)})();
