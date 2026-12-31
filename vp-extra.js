/* المخطط — التنقل بالسحب على الموبايل: حرّك صباعك يمين أو شمال تتنقل بين الصفحات */
(function(){
  if(window.__vpSwipe)return;window.__vpSwipe=1;
  var ORDER=["home","cal","study","miss","nb","gym","goals","look","vision","games"];
  var NAMES={home:["الرئيسية","Home"],cal:["التقويم","Calendar"],study:["المذاكرة","Study"],miss:["اللي فاتني","Missed"],nb:["الدفتر","Notebook"],gym:["التمرين","Workout"],goals:["الأهداف","Goals"],work:["الأعمال","Work"],rules:["القواعد","Rules"],look:["المظهر","Appearance"],week:["أسبوعي","My week"],vision:["لوحة الأحلام","Vision"],games:["الألعاب","Games"]};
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
        if(n.classList&&(n.classList.contains("shelfR")||n.classList.contains("car")||n.classList.contains("dfBox")||n.classList.contains("arcBox")||n.classList.contains("pz")||n.classList.contains("gmB")))return true;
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
/* اللينكات جوه المهمة: مكان تضيف فيه، ومكان تظهر فيه اللينكات تدوس عليها تفتح على طول */
(function(){
  if(window.__vpLinks)return;window.__vpLinks=1;
  function boot(){
    var host=document.getElementById("vpHost");if(!host||!host.shadowRoot||typeof S==="undefined")return setTimeout(boot,300);
    var R=host.shadowRoot,$=function(i){return R.getElementById(i)},pn=$("pn"),sh=$("sh");if(!pn)return setTimeout(boot,300);
    var en=function(){return host.getAttribute("lang")==="en"},T=function(a,b){return en()?b:a};
    var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
    var norm=function(u){u=String(u||"").trim().replace(/[)\],.]+$/,"");if(!u)return"";if(!/^[a-z][a-z0-9+.-]*:\/\//i.test(u))u="https://"+u;return u};
    var parse=function(v){var seen={};return String(v||"").split(/[\s\n]+/).map(norm).filter(function(u){if(!u||seen[u])return false;seen[u]=1;return true})};
    var hostOf=function(u){try{return new URL(u).hostname.replace(/^www\./,"")}catch(e){return u}};
    var LI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>';
    var OUT='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
    var st=document.createElement("style");
    st.textContent=".lkBox{margin-bottom:14px}.lkBox h3{font-family:inherit;font-weight:700;font-size:15px;margin:0 2px 8px;display:flex;align-items:center;gap:6px}.lkBox h3 svg{width:16px;height:16px;color:var(--acc)}"+
      ".lkL{display:flex;flex-direction:column;gap:8px}.lkC{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:16px;background:var(--card);box-shadow:var(--shadow);animation:tkIn .35s both}"+
      ".lkC a{flex:1;display:flex;align-items:center;gap:10px;text-decoration:none;color:inherit;min-height:44px;min-width:0}.lkC .ic{width:38px;height:38px;border-radius:12px;background:color-mix(in srgb,var(--acc) 16%,transparent);color:var(--acc);display:grid;place-items:center;flex:none}.lkC .ic svg{width:18px;height:18px}"+
      ".lkC .tx{min-width:0;display:flex;flex-direction:column}.lkC .tx b{font-size:15px}.lkC .tx small{direction:ltr;text-align:start;color:var(--mute);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"+
      ".lkC .go{width:20px;height:20px;color:var(--mute);flex:none}.lkC .x{width:36px;height:36px;border-radius:50%;color:var(--mute);flex:none}.lkC .x:hover{background:var(--card2)}"+
      ".lkE{color:var(--mute);font-size:13px;padding:6px 2px}.lkAdd{display:flex;gap:8px;margin-bottom:12px}.lkAdd input{flex:1;margin:0!important;direction:ltr;text-align:left}.lkAdd button{flex:none}"+
      ".tkLk{display:inline-flex;align-items:center;gap:3px;padding:2px 8px;border-radius:99px;background:color-mix(in srgb,var(--acc) 15%,transparent);color:var(--acc);font-weight:600;font-size:12px;min-height:26px;position:relative;z-index:2}.tkLk svg{width:12px;height:12px}";
    R.appendChild(st);
    function cards(L,canDel){return L.length?L.map(function(u,i){return '<div class="lkC" style="animation-delay:'+(i*40)+'ms"><a href="'+esc(u)+'" target="_blank" rel="noopener"><span class="ic">'+LI+'</span><span class="tx"><b>'+esc(hostOf(u))+'</b><small>'+esc(u.replace(/^https?:\/\//,""))+'</small></span><span class="go">'+OUT+'</span></a>'+(canDel?'<button class="x" data-lkdel="'+i+'" aria-label="'+T("شيل اللينك","Remove link")+'">✕</button>':"")+'</div>'}).join(""):'<div class="lkE">'+T("مفيش لينكات لسه. حط لينك تحت ودوس ضيف.","No links yet. Paste one below and tap Add.")+'</div>'}
    function enhance(){var ta=$("vfl");if(!ta||ta.dataset.lk)return;ta.dataset.lk="1";
      var old=pn.querySelector(".lnks");if(old)old.remove();
      var lab=pn.querySelector('label[for="vfl"]');ta.style.display="none";if(lab)lab.style.display="none";
      var box=document.createElement("div");box.className="lkBox";box.innerHTML='<h3>'+LI+T("اللينكات","Links")+'</h3><div class="lkL" id="lkL"></div>';
      var h2=pn.querySelector("h2");if(h2&&h2.nextSibling)pn.insertBefore(box,h2.nextSibling);else pn.appendChild(box);
      var add=document.createElement("div");add.innerHTML='<label class="lb" for="lkIn">'+T("ضيف لينك","Add a link")+'</label><div class="lkAdd"><input class="fld" id="lkIn" type="url" inputmode="url" placeholder="https://..." autocomplete="off"><button class="btn" data-lkadd>'+T("ضيف","Add")+'</button></div>';
      ta.parentNode.insertBefore(add,ta);draw()}
    function curList(){var ta=$("vfl");return ta?parse(ta.value):[]}
    function draw(){var l=$("lkL");if(l)l.innerHTML=cards(curList(),true)}
    function persist(L){var ta=$("vfl");ta.value=L.join("\n");var b=pn.querySelector("[data-fsave]"),id=b&&b.dataset.fsave;if(id){var t=S.tasks.find(function(x){return x.id===id});if(t){t.link=ta.value;try{save()}catch(e){}}}draw()}
    function addLinks(){var i=$("lkIn");if(!i)return;var add=parse(i.value);if(!add.length){i.focus();return}var L=curList();add.forEach(function(u){if(L.indexOf(u)<0)L.push(u)});i.value="";persist(L);i.focus()}
    new MutationObserver(enhance).observe(pn,{childList:true});
    function decorate(){var g=$("grid");if(!g)return;g.querySelectorAll(".tk[data-id]").forEach(function(c){var t=S.tasks.find(function(x){return x.id===c.dataset.id}),L=t?parse(t.link):[],s=c.querySelector(".st"),b=c.querySelector(".tkLk");if(!s)return;
      if(!L.length){if(b)b.remove();return}if(b){if(b.lastChild.textContent!==String(L.length))b.lastChild.textContent=String(L.length);return}
      var first=s.querySelector(":scope > svg");if(first)first.remove();b=document.createElement("button");b.className="tkLk";b.dataset.lkt=t.id;b.setAttribute("aria-label",T("افتح اللينكات","Open links"));b.innerHTML=LI+"<span>"+L.length+"</span>";s.appendChild(b)})}
    var G=$("grid");if(G){new MutationObserver(decorate).observe(G,{childList:true,subtree:true});decorate()}
    function quick(id){var t=S.tasks.find(function(x){return x.id===id});if(!t)return;var L=parse(t.link);
      if(L.length===1){var a=document.createElement("a");a.href=L[0];a.target="_blank";a.rel="noopener";R.appendChild(a);a.click();a.remove();return}
      pn.innerHTML='<div class="gr"></div><h2>'+esc(t.t)+'</h2><div class="lkBox"><h3>'+LI+T("اللينكات","Links")+'</h3><div class="lkL">'+cards(L,false)+'</div></div><button class="btn lt" data-lkopen="'+esc(t.id)+'" style="width:100%">'+T("افتح المهمة","Open task")+'</button>';sh.classList.add("on")}
    R.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-lkadd],[data-lkdel],[data-lkt],[data-lkopen]");if(!b)return;e.stopPropagation();e.preventDefault();
      if(b.hasAttribute("data-lkadd"))return addLinks();
      if(b.dataset.lkdel!=null){var L=curList();L.splice(+b.dataset.lkdel,1);return persist(L)}
      if(b.dataset.lkt)return quick(b.dataset.lkt);
      if(b.dataset.lkopen){var o=document.createElement("button");o.dataset.open=b.dataset.lkopen;o.hidden=true;R.appendChild(o);o.click();o.remove()}},true);
    R.addEventListener("keydown",function(e){if(e.key==="Enter"&&e.target.id==="lkIn"){e.preventDefault();e.stopPropagation();addLinks()}},true);
    R.addEventListener("paste",function(e){if(e.target.id==="lkIn")setTimeout(function(){if(parse(e.target.value).length)addLinks()},30)});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(boot,400)});else setTimeout(boot,400);
})();
/* الألعاب: بازل الصورة، متبرمجة جوه المخطط وبتشتغل من غير نت */
(function(){
  if(window.__vpGames)return;window.__vpGames=1;
  function boot(){
    var host=document.getElementById("vpHost");if(!host||!host.shadowRoot||typeof S==="undefined")return setTimeout(boot,300);
    var R=host.shadowRoot,$=function(i){return R.getElementById(i)},app=R.querySelector(".app"),nav=R.getElementById("nav"),pn=$("pn");if(!app||!nav||!pn)return setTimeout(boot,300);
    var en=function(){return host.getAttribute("lang")==="en"},T=function(a,b){return en()?b:a};
    var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
    var PZI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 4h6v2.5a1.5 1.5 0 1 0 3 0V4h7v7h-2.5a1.5 1.5 0 1 0 0 3H20v6h-7v-2.5a1.5 1.5 0 1 0-3 0V20H4v-6h2.5a1.5 1.5 0 1 0 0-3H4z"/></svg>';
    var st=document.createElement("style");
    st.textContent=".gmHd{margin:0 16px 14px;padding:18px;border-radius:26px;background:linear-gradient(135deg,var(--acc),color-mix(in srgb,var(--acc) 55%,#000));color:#fff;display:flex;gap:14px;align-items:center;box-shadow:var(--shadow)}.gmHd svg{width:44px;height:44px;flex:none}.gmHd h2{font-size:26px}.gmHd p{margin:2px 0 0;opacity:.85;font-size:14px}"+
      ".pzWrap{margin:0 16px 14px;padding:16px}.pzBar{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;flex-wrap:wrap}.pzStat{display:flex;gap:16px}.pzStat div{display:flex;flex-direction:column;line-height:1.1}.pzStat b{font-family:Amiri,serif;font-size:26px;font-variant-numeric:tabular-nums}.pzStat span{font-size:12px;color:var(--mute)}"+
      ".pz{position:relative;width:100%;max-width:520px;aspect-ratio:1;margin:0 auto;border-radius:20px;overflow:hidden;background:var(--card2);touch-action:none;user-select:none;-webkit-user-select:none}"+
      ".pz .tl{position:absolute;top:0;left:0;padding:2px;transition:transform .16s cubic-bezier(.2,.8,.3,1);cursor:pointer}.pz .tl i{display:block;width:100%;height:100%;border-radius:10px;background-repeat:no-repeat;box-shadow:inset 0 0 0 1px rgba(255,255,255,.25),0 2px 6px rgba(0,0,0,.18)}"+
      ".pz .tl em{position:absolute;top:6px;inset-inline-start:7px;font-style:normal;font-size:12px;font-weight:700;min-width:20px;height:20px;padding:0 5px;border-radius:99px;background:rgba(0,0,0,.45);color:#fff;display:grid;place-items:center}"+
      ".pz.num .tl i{background:var(--card)!important;display:grid;place-items:center;font-family:Amiri,serif;font-weight:700;color:var(--ink)}.pz.num .tl em{display:none}.pz.num .tl i b{font-size:calc(var(--fs) * 1px)}"+
      ".pz .tl.ok i{box-shadow:inset 0 0 0 2px color-mix(in srgb,var(--acc) 70%,#fff),0 2px 6px rgba(0,0,0,.18)}"+
      ".pz .peek{position:absolute;inset:0;background-size:cover;opacity:0;transition:opacity .25s;pointer-events:none;z-index:3}.pz.peeking .peek{opacity:1}"+
      ".pz .win{position:absolute;inset:0;z-index:4;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;background:color-mix(in srgb,var(--bg) 55%,transparent);backdrop-filter:blur(3px);padding:20px}.pz.won .win{display:flex;animation:tkIn .5s both}.pz .win h2{font-size:34px}"+
      ".pz .cf{position:absolute;top:-10px;width:8px;height:12px;border-radius:2px;animation:cf 1.8s ease-in forwards;z-index:5}@keyframes cf{to{transform:translate(var(--dx),560px) rotate(540deg);opacity:0}}"+
      ".pzOpt{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;justify-content:center}.pzOpt .chips{justify-content:center}"+
      ".pzBest{margin-top:10px;text-align:center;font-size:13px;color:var(--mute)}"+
      "@media (min-width:900px){.gmHd,.pzWrap{margin-inline:28px}}";
    R.appendChild(st);
    var sec=document.createElement("section");sec.className="page";sec.id="p-games";
    sec.innerHTML='<div class="hd"><div><h1>'+T("الألعاب","Games")+'</h1><div class="mute sm">'+T("بتشتغل من غير نت","Works offline")+'</div></div></div>'+
      '<div class="gmHd">'+PZI+'<div><h2>'+T("بازل الصورة","Picture puzzle")+'</h2><p>'+T("حرّك القطع لحد ما الصورة ترجع زي ما كانت","Slide the pieces until the picture is whole again")+'</p></div></div>'+
      '<div class="card pzWrap"><div class="pzBar"><div class="pzStat"><div><b id="pzM">0</b><span>'+T("حركة","moves")+'</span></div><div><b id="pzT">00:00</b><span>'+T("الوقت","time")+'</span></div></div><div class="row" style="gap:6px"><button class="btn lt" id="pzPeek" style="padding:0 14px">'+T("شوف الصورة","Peek")+'</button><button class="btn" id="pzNew" style="padding:0 16px">'+T("لعبة جديدة","New game")+'</button></div></div>'+
      '<div class="pz" id="pz" role="grid" aria-label="'+T("بازل","Puzzle")+'"></div><div class="pzBest" id="pzBest"></div>'+
      '<div class="pzOpt"><div class="chips" id="pzN"></div><div class="chips" id="pzI"></div></div>'+
      '<input type="file" accept="image/*" id="pzFile" hidden></div>';
    app.insertBefore(sec,nav);
    var LS="vp-puzzle",cfg={n:3,img:"scene",photo:""};try{var c=JSON.parse(localStorage.getItem(LS)||"null");if(c)cfg=Object.assign(cfg,c)}catch(e){}
    var saveCfg=function(){try{localStorage.setItem(LS,JSON.stringify(cfg))}catch(e){}};
    var G={perm:[],moves:0,t0:0,iv:null,won:false,src:"",el:0};var GK="vp-puzzle-game";
    function elapsed(){return G.t0?Math.floor((Date.now()-G.t0)/1000):G.el}
    function keep(){try{if(G.won||!G.perm.length){localStorage.removeItem(GK);return}localStorage.setItem(GK,JSON.stringify({n:cfg.n,img:cfg.img,perm:G.perm,moves:G.moves,el:elapsed()}))}catch(e){}}
    function pause(){if(G.t0){G.el=elapsed();G.t0=0}clearInterval(G.iv);keep()}
    function resume(){var g=null;try{g=JSON.parse(localStorage.getItem(GK)||"null")}catch(e){}if(!g||g.n!==cfg.n||g.img!==cfg.img||!g.perm||g.perm.length!==cfg.n*cfg.n)return false;
      G.perm=g.perm;G.moves=g.moves||0;G.el=g.el||0;G.t0=0;G.won=false;G.src=src();$("pzM").textContent=String(G.moves);$("pzT").textContent=fmt(G.el);draw(true);opts();
      if(G.moves){G.t0=Date.now()-G.el*1000;clearInterval(G.iv);G.iv=setInterval(tick,500)}return true}
    function sceneImg(){var s=R.querySelector("#scnWrap .scn:last-child svg");if(!s)return"";var h=s.outerHTML.replace(/<svg([^>]*)>/,function(m,a){a=a.replace(/\s(width|height|preserveAspectRatio|xmlns|role|aria-label)="[^"]*"/g,"");return '<svg'+a+' width="440" height="440" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">'});return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(h)}
    function src(){return cfg.img==="photo"&&cfg.photo?cfg.photo:cfg.img==="num"?"":sceneImg()}
    function best(){var b=(S.vp&&S.vp.games&&S.vp.games["pz"+cfg.n])||null;return b}
    function setBest(m,t){if(!S.vp)S.vp={};if(!S.vp.games)S.vp.games={};var b=S.vp.games["pz"+cfg.n];var nb=!b||t<b.t||(t===b.t&&m<b.m);if(nb){S.vp.games["pz"+cfg.n]={m:m,t:t,d:new Date().toISOString().slice(0,10)};try{save()}catch(e){}}return nb}
    var fmt=function(s){return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")};
    function opts(){$("pzN").innerHTML=[3,4,5].map(function(n){return '<button data-pzn="'+n+'" class="'+(cfg.n===n?"on":"")+'">'+n+"×"+n+'</button>'}).join("");
      $("pzI").innerHTML=[["scene",T("المشهد بتاعك","Your scene")],["photo",T("صورة من عندك","My photo")],["num",T("أرقام","Numbers")]].map(function(x){return '<button data-pzi="'+x[0]+'" class="'+(cfg.img===x[0]?"on":"")+'">'+x[1]+'</button>'}).join("");
      var b=best();$("pzBest").textContent=b?T("أحسن نتيجة في ","Best on ")+cfg.n+"×"+cfg.n+": "+b.m+T(" حركة في "," moves in ")+fmt(b.t):T("لسه مفيش نتيجة على الحجم ده","No best score on this size yet")}
    function solvable(p,n){var a=p.filter(function(x){return x!==n*n-1}),inv=0;for(var i=0;i<a.length;i++)for(var j=i+1;j<a.length;j++)if(a[i]>a[j])inv++;if(n%2)return inv%2===0;var er=Math.floor(p.indexOf(n*n-1)/n);return (inv+(n-1-er))%2===0}
    function shuffle(){var n=cfg.n,N=n*n,p=[],i;do{p=[];for(i=0;i<N;i++)p.push(i);for(i=N-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=p[i];p[i]=p[j];p[j]=t}}while(!solvable(p,n)||p.every(function(x,k){return x===k}));return p}
    function start(){clearInterval(G.iv);G.perm=shuffle();G.moves=0;G.t0=0;G.el=0;G.won=false;G.src=src();$("pzM").textContent="0";$("pzT").textContent="00:00";draw(true);opts();keep()}
    function tick(){if(!G.t0||G.won)return;$("pzT").textContent=fmt(Math.floor((Date.now()-G.t0)/1000))}
    function draw(first){var n=cfg.n,box=$("pz"),w=100/n;box.classList.toggle("num",!G.src);box.classList.remove("won");box.style.setProperty("--fs",String(Math.round(160/n)));
      if(first||box.querySelectorAll(".tl").length!==n*n-1){box.innerHTML='<div class="peek" style="'+(G.src?"background-image:url(&quot;"+G.src+"&quot;)":"")+'"></div><div class="win"></div>';
        for(var v=0;v<n*n-1;v++){var d=document.createElement("button");d.className="tl";d.dataset.v=v;d.style.width=w+"%";d.style.height=w+"%";var r=Math.floor(v/n),c=v%n;
          d.innerHTML='<i style="'+(G.src?"background-image:url(&quot;"+G.src+"&quot;);background-size:"+(n*100)+"% "+(n*100)+"%;background-position:"+(n>1?c/(n-1)*100:0)+"% "+(n>1?r/(n-1)*100:0)+"%":"")+'">'+(G.src?"":"<b>"+(v+1)+"</b>")+'</i><em>'+(v+1)+'</em>';d.setAttribute("aria-label",String(v+1));box.appendChild(d)}}
      var tiles=box.querySelectorAll(".tl");tiles.forEach(function(d){var v=+d.dataset.v,pos=G.perm.indexOf(v),r=Math.floor(pos/n),c=pos%n,rtl=getComputedStyle(box).direction==="rtl";
        d.style.transform="translate("+((rtl?-1:1)*0+c*100)+"%,"+(r*100)+"%)";d.classList.toggle("ok",pos===v)})}
    function moveAt(pos){if(G.won)return;var n=cfg.n,e=G.perm.indexOf(n*n-1),er=Math.floor(e/n),ec=e%n,r=Math.floor(pos/n),c=pos%n,k;
      if(r!==er&&c!==ec)return;if(pos===e)return;
      if(r===er){var s=c<ec?-1:1;for(k=ec;k!==c;k+=s){G.perm[r*n+k]=G.perm[r*n+k+s]}}else{var s2=r<er?-1:1;for(k=er;k!==r;k+=s2){G.perm[k*n+c]=G.perm[(k+s2)*n+c]}}
      G.perm[pos]=n*n-1;G.moves++;if(!G.t0){G.t0=Date.now()-G.el*1000;clearInterval(G.iv);G.iv=setInterval(tick,500)}$("pzM").textContent=String(G.moves);draw(false);
      if(G.perm.every(function(x,i){return x===i}))win();else keep()}
    function win(){var t=elapsed();G.won=true;clearInterval(G.iv);try{localStorage.removeItem(GK)}catch(e){}var nb=setBest(G.moves,t),box=$("pz");
      box.querySelector(".peek").style.opacity="1";box.querySelector(".win").innerHTML='<h2>'+T("برافو يا ","Well done, ")+esc((S.vp&&S.vp.name)||"")+'!</h2><div>'+G.moves+T(" حركة في "," moves in ")+fmt(t)+'</div>'+(nb?'<div class="chip">'+T("أحسن نتيجة جديدة 🏆","New best 🏆")+'</div>':"")+'<button class="btn" data-pzagain>'+T("العب تاني","Play again")+'</button>';box.classList.add("won");
      var cl=["#e9748a","#f2c94c","#9c84d8","#7fb56a","#6fa8dc"];for(var i=0;i<40;i++){var p=document.createElement("i");p.className="cf";p.style.left=(Math.random()*100)+"%";p.style.background=cl[i%5];p.style.setProperty("--dx",((Math.random()-.5)*160)+"px");p.style.animationDelay=(Math.random()*.6)+"s";box.appendChild(p);(function(q){setTimeout(function(){q.remove()},2600)})(p)}opts()}
    window.addEventListener("pagehide",function(){if(!G.won&&G.perm.length)keep()});document.addEventListener("visibilitychange",function(){if(document.hidden&&!G.won&&G.perm.length)keep()});
    var shown=false;new MutationObserver(function(){var on=sec.classList.contains("on");if(on&&!shown){shown=true;if(!G.perm.length){if(!resume())start()}else{if(G.moves&&!G.won&&!G.t0){G.t0=Date.now()-G.el*1000;clearInterval(G.iv);G.iv=setInterval(tick,500)}opts()}}if(!on&&shown){shown=false;if(!G.won)pause()}}).observe(sec,{attributes:true,attributeFilter:["class"]});
    R.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("#pz .tl,#pzNew,#pzPeek,[data-pzn],[data-pzi],[data-pzagain]");if(!b)return;e.stopPropagation();
      if(b.classList.contains("tl"))return moveAt(G.perm.indexOf(+b.dataset.v));
      if(b.id==="pzNew"||b.hasAttribute("data-pzagain"))return start();
      if(b.id==="pzPeek"){var box=$("pz");box.classList.add("peeking");setTimeout(function(){box.classList.remove("peeking")},1400);return}
      if(b.dataset.pzn){cfg.n=+b.dataset.pzn;saveCfg();return resume()||start()}
      if(b.dataset.pzi){if(b.dataset.pzi==="photo"&&!cfg.photo){$("pzFile").click();return}cfg.img=b.dataset.pzi;saveCfg();return resume()||start()}},true);
    R.addEventListener("dblclick",function(e){if(e.target.closest&&e.target.closest('[data-pzi="photo"]'))$("pzFile").click()},true);
    $("pzFile").addEventListener("change",function(){var f=this.files[0];if(!f)return;var rd=new FileReader();rd.onload=function(){var im=new Image();im.onload=function(){var s=600,c=document.createElement("canvas");c.width=s;c.height=s;var m=Math.min(im.width,im.height);c.getContext("2d").drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,s,s);cfg.photo=c.toDataURL("image/jpeg",.85);cfg.img="photo";saveCfg();start()};im.src=rd.result};rd.readAsDataURL(f);this.value=""});
    R.addEventListener("keydown",function(e){if(!sec.classList.contains("on")||G.won)return;var n=cfg.n,em=G.perm.indexOf(n*n-1),r=Math.floor(em/n),c=em%n,rtl=host.getAttribute("dir")!=="ltr",t=-1;
      if(e.key==="ArrowUp"&&r<n-1)t=em+n;else if(e.key==="ArrowDown"&&r>0)t=em-n;else if(e.key==="ArrowLeft")t=c<n-1?em+1:-1;else if(e.key==="ArrowRight")t=c>0?em-1:-1;
      if(t>=0){e.preventDefault();moveAt(t)}});
    new MutationObserver(function(){var tl=pn.querySelector(".tiles");if(!tl||tl.querySelector('[data-go="games"]'))return;var b=document.createElement("button");b.dataset.go="games";b.innerHTML=PZI+"<b>"+T("الألعاب","Games")+"</b><span class=\"mute sm\">"+T("بازل الصورة، من غير نت","Picture puzzle, offline")+"</span>";tl.insertBefore(b,tl.firstChild)}).observe(pn,{childList:true});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(boot,500)});else setTimeout(boot,500);
})();
/* فريدة: من غير رسالة ثابتة برّه — بس تحية "صباح الخير / مساء الخير يا كيمو" مرة واحدة في ميعادها، 10 ثواني وتختفي */
(function(){
  if(window.__vpGreet)return;window.__vpGreet=1;
  var st=document.createElement("style");
  st.textContent=".fd-hbub:not(.vpGreet){display:none!important}#fdHead.fd-has{animation:none!important}#fdHead.fd-has::after{display:none!important}"+
    ".fd-hbub.vpGreet{transition:opacity .6s,transform .6s}.fd-hbub.vpGreet.out{opacity:0;transform:translateY(8px) scale(.96)}";
  document.head.appendChild(st);
  var KEY="vp-greet",b=null;
  function slot(){var d=new Date(),h=d.getHours(),m=h>=4&&h<12;var x=new Date(d.getTime()-4*3600e3);return {k:x.getFullYear()+"-"+(x.getMonth()+1)+"-"+x.getDate()+(m?"-am":"-pm"),m:m}}
  function show(){var s=slot(),last="";try{last=localStorage.getItem(KEY)||""}catch(e){}if(last===s.k||document.hidden)return;
    if(!document.getElementById("fdHead"))return;
    try{localStorage.setItem(KEY,s.k)}catch(e){}
    var en=(document.getElementById("vpHost")||{getAttribute:function(){}}).getAttribute("lang")==="en";
    if(!b){b=document.createElement("div");b.className="fd-hbub vpGreet";b.setAttribute("role","status");b.addEventListener("click",function(e){e.stopPropagation();hide()},true);document.body.appendChild(b)}
    b.textContent=s.m?(en?"Good morning, Kimo ☀️":"صباح الخير يا كيمو ☀️"):(en?"Good evening, Kimo 🌙":"مساء الخير يا كيمو 🌙");
    b.classList.remove("out");b.classList.add("on");clearTimeout(b._t);b._t=setTimeout(hide,10000)}
  function hide(){if(!b)return;b.classList.add("out");setTimeout(function(){b.classList.remove("on","out")},600)}
  function tick(){show()}
  function boot(){if(!document.getElementById("fdHead"))return setTimeout(boot,500);setTimeout(tick,1500);setInterval(tick,30000);document.addEventListener("visibilitychange",function(){if(!document.hidden)setTimeout(tick,800)})}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
/* شيل قائمة الأعمال وقائمة القواعد من الواجهة (البيانات نفسها متمسحتش) */
(function(){
  if(window.__vpHideWR)return;window.__vpHideWR=1;
  function boot(){var h=document.getElementById("vpHost");if(!h||!h.shadowRoot)return setTimeout(boot,300);var R=h.shadowRoot;
    var st=document.createElement("style");st.textContent='[data-go="work"],[data-go="rules"],[data-go="week"],#p-work,#p-rules,#p-week{display:none!important}';R.appendChild(st);
    function chk(){var p=R.querySelector("#p-work.on,#p-rules.on,#p-week.on");if(p){var b=document.createElement("button");b.dataset.go="home";b.hidden=true;R.appendChild(b);b.click();b.remove()}}
    ["p-work","p-rules","p-week"].forEach(function(id){var p=R.getElementById(id);if(p)new MutationObserver(chk).observe(p,{attributes:true,attributeFilter:["class"]})});chk()}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(boot,400)});else setTimeout(boot,400);
})();
/* صوت لتنبيه المية: نغمة جوه المخطط + إشعار بصوت واهتزاز */
(function(){
  if(window.__vpWaterSnd)return;window.__vpWaterSnd=1;
  var AC=null;function ac(){try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();}catch(e){}return AC}
  ["pointerdown","keydown","touchstart"].forEach(function(ev){window.addEventListener(ev,ac,{passive:true,capture:true})});
  function chime(){var c=ac();if(!c)return;var t=c.currentTime+.02;[[880,0],[1175,.16],[1568,.32]].forEach(function(n){var o=c.createOscillator(),g=c.createGain();o.type="sine";o.frequency.value=n[0];g.gain.setValueAtTime(0,t+n[1]);g.gain.linearRampToValueAtTime(.28,t+n[1]+.02);g.gain.exponentialRampToValueAtTime(.001,t+n[1]+.9);o.connect(g);g.connect(c.destination);o.start(t+n[1]);o.stop(t+n[1]+1)})}
  window.vpChime=chime;
  try{var P=window.ServiceWorkerRegistration&&ServiceWorkerRegistration.prototype;if(P&&P.showNotification&&!P.__vpw){var o=P.showNotification;P.showNotification=function(title,opt){opt=opt||{};if(opt.tag==="vp-water"){opt.silent=false;opt.renotify=true;opt.requireInteraction=true;opt.vibrate=[200,100,200,100,300];opt.badge=opt.badge||"icon-192.png"}return o.call(this,title,opt)};P.__vpw=1}}catch(e){}
  function boot(){var h=document.getElementById("vpHost");if(!h||!h.shadowRoot)return setTimeout(boot,300);var t=h.shadowRoot.getElementById("toast");if(!t)return setTimeout(boot,300);var last=0;
    new MutationObserver(function(){if(t.classList.contains("on")&&t.querySelector("[data-drink]")&&Date.now()-last>5000){last=Date.now();chime();try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}}}).observe(t,{attributes:true,attributeFilter:["class"],childList:true})}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(boot,400)});else setTimeout(boot,400);
})();
/* ألعاب الذكاء بالمستويات: كل لعبة فيها 12 مستوى، وكل مستوى فيه حاجة جديدة. بتشتغل من غير نت وبتكمل من مكانك */
(function(){
  if(window.__vpGames3)return;window.__vpGames3=1;
  function boot(){
    var host=document.getElementById("vpHost");if(!host||!host.shadowRoot||typeof S==="undefined")return setTimeout(boot,300);
    var R=host.shadowRoot,sec=R.getElementById("p-games"),$=function(i){return R.getElementById(i)};
    if(!sec||!sec.querySelector(".pzWrap"))return setTimeout(boot,300);
    var en=function(){return host.getAttribute("lang")==="en"},T=function(a,b){return en()?b:a};
    var fmt=function(s){s=Math.max(0,Math.floor(s));return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")};
    var LSget=function(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}},LSset=function(k,v){try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
    var NAME=function(){return (S.vp&&S.vp.name)||""};
    function rnd(n){return Math.floor(Math.random()*n)}
    function shuf(a){for(var i=a.length-1;i>0;i--){var j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t}return a}
    function confetti(box){var cl=["#e9748a","#f2c94c","#9c84d8","#7fb56a","#6fa8dc"];for(var i=0;i<36;i++){var p=document.createElement("i");p.className="cf";p.style.left=(Math.random()*100)+"%";p.style.background=cl[i%5];p.style.setProperty("--dx",((Math.random()-.5)*160)+"px");p.style.animationDelay=(Math.random()*.6)+"s";box.appendChild(p);(function(q){setTimeout(function(){q.remove()},2600)})(p)}}
    /* sound */
    var AC=null;function ac(){try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume()}catch(e){}return AC}
    function tone(f,d,type,vol){var c=ac();if(!c)return;try{var o=c.createOscillator(),g=c.createGain(),t=c.currentTime;o.type=type||"sine";o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol||.18,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+(d||.25));o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+(d||.25)+.05)}catch(e){}}
    /* progress: S.vp.games.lv[id] = {u:highest unlocked, s:{level:stars}} */
    function prog(id){if(!S.vp)S.vp={};if(!S.vp.games)S.vp.games={};var g=S.vp.games;if(!g.lv)g.lv={};if(!g.lv[id])g.lv[id]={u:1,s:{}};return g.lv[id]}
    function award(id,l,stars,max){var p=prog(id),old=p.s[l]||0;if(stars>old)p.s[l]=stars;if(l>=p.u&&l<max)p.u=l+1;try{save()}catch(e){}return stars>old}
    function curLv(id,max){var p=prog(id),v=+(LSget("vp-lv-"+id)||0);if(!v||v>p.u)v=Math.min(p.u,max);return v}
    function setLv(id,l){LSset("vp-lv-"+id,l)}
    function starsH(n,cls){var h="";for(var i=1;i<=3;i++)h+='<i class="'+(i<=n?"on":"")+'">★</i>';return '<span class="'+(cls||"stz")+'">'+h+'</span>'}
    var LOCK='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
    var ICO={
      pz:'<path d="M4 4h6v2.5a1.5 1.5 0 1 0 3 0V4h7v7h-2.5a1.5 1.5 0 1 0 0 3H20v6h-7v-2.5a1.5 1.5 0 1 0-3 0V20H4v-6h2.5a1.5 1.5 0 1 0 0-3H4z"/>',
      mem:'<rect x="3" y="4" width="8" height="11" rx="2"/><rect x="13" y="9" width="8" height="11" rx="2"/><path d="M7 8v3M17 13v3"/>',
      sud:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>',
      g48:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>',
      math:'<path d="M5 7h6M8 4v6M14 7h5M5 17l5-5M10 17l-5-5M14 15h5M14 19h5"/>',
      sim:'<circle cx="8" cy="8" r="4"/><circle cx="16" cy="8" r="4"/><circle cx="8" cy="16" r="4"/><circle cx="16" cy="16" r="4"/>',
      lo:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
      ws:'<path d="M6 3v15a3 3 0 0 0 6 0V3M14 3v15a3 3 0 0 0 6 0V3M5 3h8M13 3h8M6 12h6M14 15h6"/>',
      ms:'<circle cx="12" cy="13" r="6"/><path d="M12 3v4M12 19v2M4 13H2M22 13h-2M6.3 7.3 5 6M17.7 7.3 19 6"/><circle cx="10" cy="11" r="1.2" fill="currentColor"/>'
    };
    var svg=function(k,s){return '<svg viewBox="0 0 24 24" width="'+(s||20)+'" height="'+(s||20)+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+ICO[k]+'</svg>'};
    /* ---------- level definitions ---------- */
    var L={
      pz:[{n:3,img:"num",m3:40,m2:80,d:T("3×3 بالأرقام — للتسخين","3×3 with numbers — warm-up")},{n:3,img:"scene",m3:40,m2:80,d:T("3×3 بصورة المشهد بتاعك","3×3 with your scene")},{n:3,img:"scene",m3:28,m2:50,d:T("نفس الحجم، بس 3 نجوم لو خلصتها في 28 حركة","Same size; 3 stars needs 28 moves or fewer")},
        {n:4,img:"num",m3:120,m2:220,d:T("4×4 بالأرقام — 15 قطعة","4×4 numbers — 15 pieces")},{n:4,img:"scene",m3:120,m2:220,d:T("4×4 بالمشهد","4×4 with the scene")},{n:4,img:"photo",m3:120,m2:220,d:T("4×4 بصورة من عندك (اختارها من تحت)","4×4 with your own photo (pick it below)")},
        {n:4,img:"scene",m3:90,m2:160,d:T("4×4 والنجوم أصعب: 90 حركة","4×4, tougher stars: 90 moves")},{n:5,img:"num",m3:260,m2:450,d:T("5×5 بالأرقام — 24 قطعة","5×5 numbers — 24 pieces")},{n:5,img:"scene",m3:260,m2:450,d:T("5×5 بالمشهد — التحدي الأخير","5×5 scene — the final challenge")}],
      mem:[{p:4,c:4,pv:3,d:T("4 أزواج، وبتشوف الكروت 3 ثواني في الأول","4 pairs; you see the cards for 3 seconds first")},{p:6,c:4,pv:3,d:T("6 أزواج","6 pairs")},{p:6,c:4,pv:0,d:T("من غير ما تشوف الكروت في الأول","No preview this time")},
        {p:8,c:4,pv:2,d:T("8 أزواج ولمحة ثانيتين","8 pairs, 2-second preview")},{p:8,c:4,t:75,d:T("عندك 75 ثانية بس","Only 75 seconds")},{p:8,c:4,set:"fruit",d:T("كل الكروت فواكه — ركّز في التفاصيل","All fruit — mind the details")},
        {p:10,c:5,pv:2,d:T("10 أزواج","10 pairs")},{p:10,c:5,swap:1,d:T("كل غلطتين، كارتين مقفولين بيبدّلوا مكانهم","Every 2 misses, two hidden cards swap places")},{p:12,c:6,d:T("12 زوج — 24 كارت","12 pairs — 24 cards")},
        {p:12,c:6,t:120,set:"animal",d:T("حيوانات، و120 ثانية بس","Animals, 120 seconds")},{p:15,c:6,set:"face",d:T("وشوش شبه بعض جدًا","Faces that look alike")},{p:18,c:6,mx:42,d:T("36 كارت ومعاك 42 محاولة بس","36 cards, only 42 tries")}],
      sud:[{n:4,g:9,d:T("لوح صغير 4×4 للتسخين","Small 4×4 board to warm up")},{n:4,g:6,d:T("4×4 بأرقام أقل","4×4 with fewer clues")},{n:6,g:20,d:T("6×6 — المربعات 2×3","6×6 — boxes are 2×3")},
        {n:6,g:15,d:T("6×6 أصعب","Harder 6×6")},{n:9,g:44,d:T("أول 9×9 — سهل","First 9×9 — easy")},{n:9,g:38,d:T("9×9 متوسط","9×9 medium")},
        {n:9,g:34,h:1,d:T("مساعدة واحدة بس","Only one hint")},{n:9,g:32,nm:1,d:T("الغلط مش هيتعلّم بالأحمر","Mistakes are not marked")},{n:9,g:30,lv:3,d:T("3 غلطات وتخسر","3 mistakes and you lose")},
        {n:9,g:28,d:T("9×9 صعب","9×9 hard")},{n:9,g:26,h:0,d:T("من غير مساعدة","No hints")},{n:9,g:24,h:0,nm:1,lv:3,d:T("الأخير: من غير مساعدة ولا علامات، و3 غلطات بس","Final: no hints, no marks, 3 mistakes")}],
      g48:[{n:4,goal:64,d:T("وصّل لـ 64","Reach 64")},{n:4,goal:128,d:T("وصّل لـ 128","Reach 128")},{n:3,goal:64,d:T("لوح 3×3 — المساحة ضيقة","3×3 board — tight space")},
        {n:4,goal:256,d:T("وصّل لـ 256","Reach 256")},{n:4,goal:128,bl:1,d:T("فيه حجر في اللوح مبيتحركش","A rock that never moves")},{n:5,goal:256,d:T("لوح 5×5 كبير","Big 5×5 board")},
        {n:4,goal:256,mv:230,d:T("عندك 230 حركة بس","Only 230 moves")},{n:4,goal:512,d:T("وصّل لـ 512","Reach 512")},{n:4,goal:256,bl:2,d:T("حجرين في اللوح","Two rocks on the board")},
        {n:3,goal:128,d:T("3×3 لحد 128","3×3 up to 128")},{n:5,goal:1024,d:T("5×5 لحد 1024","5×5 up to 1024")},{n:4,goal:2048,d:T("الأسطورة: 2048","The legend: 2048")}],
      math:[{k:"op",o:"+",m:10,tg:10,d:T("جمع لحد 10 — جاوب 10 صح","Addition to 10 — get 10 right")},{k:"op",o:"-",m:20,tg:10,d:T("طرح لحد 20","Subtraction to 20")},{k:"op",o:"+-",m:20,tg:12,d:T("جمع وطرح","Add and subtract")},
        {k:"op",o:"x",m:5,tg:10,d:T("جدول الضرب لحد 5","Times tables to 5")},{k:"op",o:"x",m:10,tg:12,d:T("جدول الضرب لحد 10","Times tables to 10")},{k:"op",o:"/",m:10,tg:10,d:T("قسمة","Division")},
        {k:"op",o:"+-",m:100,tg:10,d:T("أرقام لحد 100","Numbers up to 100")},{k:"miss",tg:10,d:T("الرقم الناقص: ؟ + 7 = 15","Missing number: ? + 7 = 15")},{k:"cmp",tg:14,d:T("أنهي أكبر؟ اختار بسرعة","Which is bigger? Be quick")},
        {k:"op",o:"+-x/",m:12,tg:14,d:T("كل العمليات","All operations")},{k:"three",tg:10,d:T("3 أرقام: 4 + 7 − 3","Three numbers: 4 + 7 − 3")},{k:"op",o:"+-x/",m:20,tg:18,d:T("التحدي الأخير","The final challenge")}],
      sim:[{p:4,len:4,sp:700,d:T("4 ألوان، كرّر التتابع لحد 4","4 colours, repeat up to 4")},{p:4,len:6,sp:620,d:T("التتابع بيطول لـ 6","Sequence grows to 6")},{p:4,len:8,sp:540,d:T("أسرع، ولحد 8","Faster, up to 8")},
        {p:6,len:6,sp:620,d:T("6 ألوان","6 colours")},{p:6,len:8,sp:520,d:T("6 ألوان لحد 8","6 colours up to 8")},{p:4,len:5,sp:650,rev:1,d:T("كرّر التتابع بالعكس!","Repeat it backwards!")},
        {p:9,len:6,sp:580,d:T("9 مربعات","9 squares")},{p:6,len:7,sp:580,sh:1,d:T("المربعات بتغيّر أماكنها كل جولة","Squares move every round")},{p:9,len:9,sp:470,d:T("9 مربعات لحد 9","9 squares up to 9")},
        {p:6,len:7,sp:560,rev:1,d:T("6 ألوان بالعكس","6 colours, backwards")},{p:9,len:8,sp:520,sh:1,d:T("9 مربعات وبتتحرك","9 moving squares")},{p:9,len:12,sp:400,d:T("الأخير: 12 بسرعة","Final: 12, fast")}],
      lo:[{n:3,k:2,d:T("اطفي كل النور. الضغطة بتقلب المربع واللي جنبه","Turn all lights off. A tap flips a cell and its neighbours")},{n:3,k:3,d:T("3×3 أصعب","Harder 3×3")},{n:4,k:3,d:T("4×4","4×4")},
        {n:4,k:5,d:T("4×4 أصعب","Harder 4×4")},{n:5,k:4,d:T("5×5","5×5")},{n:3,k:3,x:1,d:T("الضغطة بتقلب الأركان مش الجنب","A tap flips the diagonals instead")},
        {n:5,k:6,d:T("5×5 أصعب","Harder 5×5")},{n:4,k:5,x:1,d:T("4×4 بالأركان","4×4 diagonal")},{n:5,k:8,d:T("5×5 صعب","5×5 hard")},
        {n:6,k:7,d:T("6×6","6×6")},{n:5,k:6,x:1,d:T("5×5 بالأركان","5×5 diagonal")},{n:6,k:10,d:T("الأخير: 6×6 صعب","Final: hard 6×6")}],
      ws:[{c:3,e:2,d:T("3 ألوان — للتسخين","3 colours — warm-up")},{c:4,e:2,d:T("4 ألوان","4 colours")},{c:5,e:2,d:T("5 ألوان","5 colours")},{c:6,e:2,d:T("6 ألوان","6 colours")},{c:4,e:1,d:T("أنبوبة فاضية واحدة بس","Only one empty tube")},{c:7,e:2,d:T("7 ألوان","7 colours")},{c:5,e:2,hid:1,d:T("الألوان اللي تحت مستخبية، وبتبان لما توصلها","Lower colours are hidden until you reach them")},{c:8,e:2,d:T("8 ألوان","8 colours")},{c:6,e:1,d:T("6 ألوان وأنبوبة فاضية واحدة","6 colours, one empty tube")},{c:9,e:2,d:T("9 ألوان","9 colours")},{c:8,e:2,hid:1,d:T("8 ألوان ومستخبية","8 hidden colours")},{c:10,e:2,cap:5,d:T("الأخير: 10 ألوان وكل أنبوبة بتشيل 5","Final: 10 colours, tubes hold 5")}],
      ms:[{r:6,c:6,m:4},{r:7,c:7,m:6},{r:8,c:8,m:9},{r:8,c:8,m:11},{r:9,c:9,m:12},{r:10,c:8,m:14},{r:10,c:10,m:16},{r:12,c:9,m:19},{r:12,c:10,m:22},{r:14,c:10,m:26},{r:14,c:10,m:30},{r:16,c:10,m:36}]
    };
    L.ms.forEach(function(x){x.d=T(x.r+"×"+x.c+" وفيه "+x.m+" ألغام",x.r+"×"+x.c+" with "+x.m+" mines")});
    var LIST=[["pz",T("بازل الصورة","Picture puzzle")],["mem",T("الذاكرة","Memory")],["sud",T("سودوكو","Sudoku")],["g48","2048"],["math",T("حساب سريع","Quick math")],["sim",T("ذاكرة الألوان","Colour memory")],["lo",T("اطفي النور","Lights out")],["ms",T("كاسحة الألغام","Minesweeper")],["ws",T("رتّب الألوان","Colour sort")]];
    var HEAD={mem:[T("لعبة الذاكرة","Memory"),T("اقلب كارتين ولاقي الأشكال اللي شبه بعض","Flip two cards and find matching pairs")],sud:[T("سودوكو","Sudoku"),T("كل صف وعمود ومربع فيه كل الأرقام من غير تكرار","Every row, column and box holds each number once")],
      g48:["2048",T("زق المربعات، كل رقمين زي بعض بيتجمعوا","Slide tiles; equal numbers merge")],math:[T("حساب سريع","Quick math"),T("جاوب أكتر عدد صح في دقيقة","As many right answers as you can in a minute")],
      sim:[T("ذاكرة الألوان","Colour memory"),T("شوف الألوان بتنوّر وكرّرها بنفس الترتيب","Watch the colours light up, then repeat them")],lo:[T("اطفي النور","Lights out"),T("خلّي كل المربعات مطفية بأقل ضغطات","Turn every light off in as few taps as you can")],
      ws:[T("رتّب الألوان","Colour sort"),T("صب الألوان لحد ما كل أنبوبة يبقى فيها لون واحد بس","Pour until every tube holds a single colour")],ms:[T("كاسحة الألغام","Minesweeper"),T("افتح كل المربعات من غير ما تدوس على لغم. الرقم بيقولك كام لغم جنبه","Open every safe square; numbers count nearby mines")]};
    /* ---------- styles ---------- */
    var st=document.createElement("style");
    st.textContent=".gmTabs{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:0 16px 14px}.gmTabs::-webkit-scrollbar{display:none}"+
      ".gmTabs button{flex:none;display:flex;align-items:center;gap:7px;padding:0 15px;min-height:46px;border-radius:99px;background:var(--card);box-shadow:var(--shadow);font-weight:600;font-size:14px;transition:background .3s,color .3s}.gmTabs button.on{background:var(--pill);color:var(--pillInk)}.gmTabs button small{font-size:11px;opacity:.7;font-weight:700}"+
      ".gmP{display:none}.gmP.on{display:block;animation:tkIn .35s both}"+
      ".gW{margin:0 16px 14px;padding:16px;position:relative}.gBar{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;flex-wrap:wrap}"+
      ".gSt{display:flex;gap:16px}.gSt div{display:flex;flex-direction:column;line-height:1.1}.gSt b{font-family:Amiri,serif;font-size:26px;font-variant-numeric:tabular-nums}.gSt span{font-size:12px;color:var(--mute)}"+
      ".gB{position:relative;width:100%;max-width:520px;margin:0 auto;user-select:none;-webkit-user-select:none}"+
      ".gWin{position:absolute;inset:-4px;z-index:6;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;background:color-mix(in srgb,var(--bg) 70%,transparent);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);border-radius:20px;padding:20px;overflow:hidden}.gWin.on{display:flex;animation:tkIn .5s both}.gWin h2{font-size:30px}.gWin .row{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}"+
      ".gWin .cf,.gB .cf{position:absolute;top:-10px;width:8px;height:12px;border-radius:2px;animation:cf 1.8s ease-in forwards;z-index:7}"+
      ".stz{display:inline-flex;gap:4px;font-size:34px;line-height:1}.stz i{font-style:normal;color:color-mix(in srgb,var(--mute) 40%,transparent)}.stz i.on{color:#f2b53c;animation:stP .5s both}.stz i:nth-child(2){animation-delay:.15s}.stz i:nth-child(3){animation-delay:.3s}@keyframes stP{from{transform:scale(0) rotate(-40deg)}}"+
      ".lvB{margin:-2px 0 14px}.lvRow{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:4px 2px 8px}.lvRow::-webkit-scrollbar{display:none}"+
      ".lvRow button{flex:none;width:52px;height:60px;border-radius:16px;background:var(--card2);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-family:Amiri,serif;font-weight:700;font-size:20px;position:relative;transition:transform .2s}"+
      ".lvRow button.on{background:var(--pill);color:var(--pillInk);transform:translateY(-2px)}.lvRow button.lk{opacity:.45}.lvRow button .ss{font-size:9px;letter-spacing:-1px;color:#f2b53c;font-family:inherit}.lvRow button .ss i{font-style:normal;color:color-mix(in srgb,var(--mute) 45%,transparent)}.lvRow button .ss i.on{color:#f2b53c}"+
      ".lvInfo{display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:14px;background:color-mix(in srgb,var(--acc) 10%,transparent);font-size:14px}.lvInfo b{white-space:nowrap}.lvInfo span{color:var(--ink);opacity:.85}"+
      /* memory */
      ".mmG{display:grid;gap:8px}.mmC{display:block;position:relative;width:100%;aspect-ratio:3/4;perspective:600px;cursor:pointer;background:none;padding:0;border:0}.mmC .in{position:absolute;inset:0;transition:transform .45s cubic-bezier(.3,1.3,.5,1);transform-style:preserve-3d}.mmC.up .in,.mmC.ok .in{transform:rotateY(180deg)}"+
      ".mmC .f,.mmC .b{position:absolute;inset:0;border-radius:12px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:grid;place-items:center;box-shadow:0 2px 8px rgba(0,0,0,.12)}"+
      ".mmC .f{background:linear-gradient(135deg,var(--acc),color-mix(in srgb,var(--acc) 55%,#000));color:#fff}.mmC .f svg{opacity:.5}.mmC .b{background:var(--card2);transform:rotateY(180deg);font-size:clamp(20px,7vw,38px)}"+
      ".mmC.ok .b{box-shadow:inset 0 0 0 3px color-mix(in srgb,var(--acc) 70%,#fff)}.mmC.bad .in{animation:mmBad .4s}@keyframes mmBad{25%{transform:rotateY(180deg) translateX(-5px)}75%{transform:rotateY(180deg) translateX(5px)}}.mmC.sw .in{animation:mmSw .5s}@keyframes mmSw{50%{transform:scale(.7)}}"+
      /* sudoku */
      ".sdG{display:grid;aspect-ratio:1;border:2.5px solid var(--ink);border-radius:12px;overflow:hidden;background:var(--card);direction:ltr}"+
      ".sdG button{border:0;border-right:1px solid var(--line);border-bottom:1px solid var(--line);font-family:Amiri,serif;font-weight:700;color:var(--acc);background:none;padding:0;min-width:0;min-height:0}"+
      ".sdG button.g{color:var(--ink)}.sdG button.cb{border-right:2.5px solid var(--ink)}.sdG button.rb{border-bottom:2.5px solid var(--ink)}"+
      ".sdG button.hl{background:color-mix(in srgb,var(--acc) 9%,transparent)}.sdG button.same{background:color-mix(in srgb,var(--acc) 22%,transparent)}.sdG button.sel{background:color-mix(in srgb,var(--acc) 38%,transparent)}.sdG button.bad{color:#d8455d;background:color-mix(in srgb,#d8455d 14%,transparent)}"+
      ".sdPad{display:grid;gap:8px;margin-top:12px;direction:ltr}.sdPad button{min-height:50px;border-radius:14px;background:var(--card2);font-family:Amiri,serif;font-size:24px;font-weight:700;position:relative}.sdPad button small{position:absolute;bottom:3px;right:7px;font:600 10px/1 inherit;color:var(--mute)}.sdPad button.dn{opacity:.3}.sdPad .tx{font:600 14px/1.2 inherit}"+
      /* 2048 */
      ".g4G{display:grid;gap:8px;padding:8px;border-radius:18px;background:color-mix(in srgb,var(--ink) 14%,var(--card2));aspect-ratio:1;touch-action:none;direction:ltr}"+
      ".g4G i{display:grid;place-items:center;border-radius:10px;background:color-mix(in srgb,var(--card) 55%,transparent);font-style:normal;font-family:Amiri,serif;font-weight:700;color:#4a3a2c;font-size:var(--g4f,30px)}"+
      ".g4G i.nw{animation:g4n .22s}.g4G i.mg{animation:g4m .22s}@keyframes g4n{from{transform:scale(.3);opacity:0}}@keyframes g4m{50%{transform:scale(1.14)}}.g4G i.rk{background:repeating-linear-gradient(45deg,#7d6f63,#7d6f63 6px,#6b5e53 6px,#6b5e53 12px);box-shadow:inset 0 -3px 0 rgba(0,0,0,.25)}"+
      ".g4G i[data-v='2']{background:#f6efe4}.g4G i[data-v='4']{background:#f2e3c9}.g4G i[data-v='8']{background:#f5b47a;color:#fff}.g4G i[data-v='16']{background:#f39462;color:#fff}.g4G i[data-v='32']{background:#ef7660;color:#fff}.g4G i[data-v='64']{background:#e85a3f;color:#fff}"+
      ".g4G i[data-v='128']{background:#edd075;color:#fff}.g4G i[data-v='256']{background:#ebc95e;color:#fff}.g4G i[data-v='512']{background:#e7c14a;color:#fff}.g4G i[data-v='1024']{background:#9c84d8;color:#fff}.g4G i[data-v='2048']{background:#7a5fc4;color:#fff}.g4G i.big{background:#3c2f6b;color:#fff}"+
      /* math */
      ".mtQ{font-family:Amiri,serif;font-size:clamp(34px,11vw,60px);font-weight:700;text-align:center;direction:ltr;margin:6px 0 14px;min-height:1.3em}.mtA{display:grid;grid-template-columns:1fr 1fr;gap:10px;direction:ltr}.mtA button{min-height:66px;border-radius:18px;background:var(--card2);font-family:Amiri,serif;font-size:28px;font-weight:700;transition:background .2s}"+
      ".mtA button.ok{background:#7fb56a;color:#fff}.mtA button.no{background:#d8455d;color:#fff;animation:mmBad .35s}.mtBar{height:8px;border-radius:9px;background:var(--card2);overflow:hidden;margin-bottom:14px}.mtBar i{display:block;height:100%;background:var(--acc);transition:width .25s linear}"+
      ".mtStart{text-align:center;padding:18px 6px}.mtStart p{color:var(--mute);margin:6px 0 16px}"+
      /* simon */
      ".smG{display:grid;gap:10px;aspect-ratio:1;max-width:420px;margin:0 auto}.smG button{border-radius:22px;opacity:.55;transition:opacity .12s,transform .12s,box-shadow .12s;box-shadow:inset 0 -6px 0 rgba(0,0,0,.18)}.smG button.lit{opacity:1;transform:scale(1.04);box-shadow:0 0 0 4px #fff,0 0 30px currentColor}.smG.wait button{pointer-events:none}"+
      ".smMsg{text-align:center;font-weight:700;margin:12px 0 0;min-height:24px}.hearts{font-size:20px;letter-spacing:2px}"+
      /* lights out */
      ".loG{display:grid;gap:8px;aspect-ratio:1;max-width:440px;margin:0 auto}.loG button{border-radius:14px;background:color-mix(in srgb,var(--ink) 18%,var(--card2));transition:background .2s,box-shadow .2s}.loG button.on{background:#f6c445;box-shadow:0 0 18px #f6c44599,inset 0 -4px 0 rgba(0,0,0,.12)}.loG button.hint{outline:3px dashed var(--acc);outline-offset:-5px}"+
      /* minesweeper */
      ".msG{display:grid;gap:3px;direction:ltr;margin:0 auto;touch-action:manipulation}.msG button{aspect-ratio:1;border-radius:7px;background:color-mix(in srgb,var(--acc) 30%,var(--card2));font-weight:800;font-size:clamp(12px,4vw,18px);padding:0;min-width:0;box-shadow:inset 0 -3px 0 rgba(0,0,0,.15)}"+
      ".msG button.o{background:var(--card);box-shadow:none}.msG button.f{background:color-mix(in srgb,#f2b53c 45%,var(--card2))}.msG button.b{background:#d8455d}.msG .n1{color:#3f7fb4}.msG .n2{color:#4f9a4a}.msG .n3{color:#d8455d}.msG .n4{color:#6b4fb0}.msG .n5{color:#a0522d}.msG .n6{color:#2a9d8f}.msG .n7,.msG .n8{color:#333}"+
      ".msMode{display:flex;gap:8px;justify-content:center;margin-top:12px}.msMode button{min-height:46px;padding:0 18px;border-radius:99px;background:var(--card2);font-weight:700}.msMode button.on{background:var(--pill);color:var(--pillInk)}"+
      ".gPick{display:flex;justify-content:center;margin-top:12px}"+
      ".wsG{display:flex;flex-wrap:wrap;justify-content:center;align-content:center;gap:16px 10px;padding:16px 0 4px;min-height:300px}.wsT{width:46px;display:flex;flex-direction:column-reverse;justify-content:flex-start;gap:2px;padding:4px 4px 6px;border:3px solid color-mix(in srgb,var(--ink) 30%,transparent);border-top-width:0;border-radius:4px 4px 24px 24px;background:color-mix(in srgb,var(--card) 60%,transparent);transition:transform .18s cubic-bezier(.3,1.4,.5,1),box-shadow .2s;position:relative}"+
      ".wsT i{display:block;height:32px;flex:none;border-radius:5px;box-shadow:inset 0 -4px 0 rgba(0,0,0,.12),inset 0 3px 0 rgba(255,255,255,.25)}.wsT i:first-child{border-radius:5px 5px 18px 18px}.wsT i.hid{background:repeating-linear-gradient(45deg,#9a95a3,#9a95a3 5px,#88838f 5px,#88838f 10px);color:#fff;font-weight:800;font-style:normal;display:grid;place-items:center}"+
      ".wsT.sel{transform:translateY(-16px);box-shadow:0 10px 18px rgba(0,0,0,.18)}.wsT.hint{box-shadow:0 0 0 3px var(--acc);animation:wsH 1s ease-in-out infinite}@keyframes wsH{50%{box-shadow:0 0 0 6px color-mix(in srgb,var(--acc) 40%,transparent)}}.wsT.hfrom{transform:translateY(-8px)}.wsT.ok{border-color:#7fb56a}.wsT.ok::after{content:\"✓\";position:absolute;top:-24px;left:50%;transform:translateX(-50%);color:#7fb56a;font-weight:800}.wsT.pour i:last-child{animation:g4n .3s}.wsT.no{animation:mmBad .35s}"+
      "@media (min-width:900px){.gW{margin-inline:28px}.gmTabs{padding-inline:28px}}";
    R.appendChild(st);
    /* ---------- shell: tabs + panels ---------- */
    var hd=sec.querySelector(".hd"),tabs=document.createElement("div");tabs.className="gmTabs";tabs.setAttribute("role","tablist");
    function tabsHtml(){return LIST.map(function(x){var p=prog(x[0]),n=(L[x[0]]||[]).length;return '<button data-gmt="'+x[0]+'" role="tab">'+svg(x[0],18)+'<span>'+x[1]+'</span><small>'+Math.min(p.u,n)+'/'+n+'</small></button>'}).join("")}
    tabs.innerHTML=tabsHtml();hd.parentNode.insertBefore(tabs,hd.nextSibling);
    var pzP=document.createElement("div");pzP.className="gmP";pzP.dataset.gp="pz";
    var gh=sec.querySelector(".gmHd"),pw=sec.querySelector(".pzWrap");tabs.parentNode.insertBefore(pzP,tabs.nextSibling);pzP.appendChild(gh);pzP.appendChild(pw);
    function head(k){return '<div class="gmHd">'+svg(k,44)+'<div><h2>'+HEAD[k][0]+'</h2><p>'+HEAD[k][1]+'</p></div></div>'}
    function panel(k,inner){var d=document.createElement("div");d.className="gmP";d.dataset.gp=k;d.innerHTML=head(k)+inner;sec.appendChild(d);return d}
    var G={},cur=null;
    function refreshTabs(){var on=cur;tabs.innerHTML=tabsHtml();tabs.querySelectorAll("button").forEach(function(b){b.classList.toggle("on",b.dataset.gmt===on)})}
    /* level bar */
    function lvBar(id,box,lv,pick){var p=prog(id),n=L[id].length,h="";
      for(var i=1;i<=n;i++){var lk=i>p.u,s=p.s[i]||0,ss="";for(var j=1;j<=3;j++)ss+='<i class="'+(j<=s?"on":"")+'">★</i>';
        h+='<button data-lvp="'+id+':'+i+'" class="'+(i===lv?"on ":"")+(lk?"lk":"")+'" aria-label="'+T("المستوى ","Level ")+i+(lk?T(" مقفول"," locked"):"")+'">'+(lk?LOCK:i)+'<span class="ss">'+ss+'</span></button>'}
      box.innerHTML='<div class="lvRow">'+h+'</div><div class="lvInfo"><b>'+T("المستوى ","Level ")+lv+'</b><span>'+L[id][lv-1].d+'</span></div>';
      var on=box.querySelector("button.on");if(on)setTimeout(function(){try{on.scrollIntoView({block:"nearest",inline:"center"})}catch(e){}},30)}
    R.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-lvp]");if(!b)return;e.stopPropagation();var a=b.dataset.lvp.split(":"),id=a[0],l=+a[1];
      if(l>prog(id).u){var t=$("toast");if(t){t.innerHTML="<div><b>"+T("المستوى ده لسه مقفول","This level is still locked")+"</b><div class=\"mute sm\">"+T("خلّص المستوى اللي قبله الأول","Finish the one before it first")+"</div></div>";t.classList.add("on");setTimeout(function(){t.classList.remove("on")},2200)}return}
      if(G[id]&&G[id].pick)G[id].pick(l)},true);
    /* end-of-level overlay */
    function finish(id,w,o){/* o:{win,stars,line,lv,retry,next} */
      var n=L[id].length,nb=false;if(o.win)nb=award(id,o.lv,o.stars,n);
      var hasNext=o.win&&o.lv<n;
      w.innerHTML=(o.win?'<h2>'+(o.lv===n?T("خلّصت كل المستويات يا ","You beat every level, "):T("برافو يا ","Well done, "))+NAME()+'!</h2>'+starsH(o.stars):'<h2>'+T("قربت جدًا!","So close!")+'</h2>')+
        '<div>'+(o.line||"")+'</div>'+(nb&&o.win&&o.stars>0?'<div class="chip">'+T("أحسن نتيجة في المستوى ده ⭐","Best on this level ⭐")+'</div>':"")+
        '<div class="row">'+(hasNext?'<button class="btn" data-gnext="'+id+':'+(o.lv+1)+'">'+T("المستوى الجاي ←","Next level →")+'</button>':"")+'<button class="btn '+(hasNext?"lt":"")+'" data-gretry="'+id+':'+o.lv+'">'+(o.win?T("العب تاني","Play again"):T("حاول تاني","Try again"))+'</button></div>';
      w.classList.add("on");if(o.win){confetti(w);tone(660,.15);setTimeout(function(){tone(880,.15)},140);setTimeout(function(){tone(1175,.3)},280)}else{tone(220,.35,"triangle")}
      refreshTabs()}
    R.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-gnext],[data-gretry]");if(!b)return;e.stopPropagation();var a=(b.dataset.gnext||b.dataset.gretry).split(":"),id=a[0],l=+a[1];if(!G[id])return;G[id].pick(Math.max(1,Math.min(l||1,L[id].length)))},true);
    function show(k){if(!LIST.some(function(x){return x[0]===k}))k="pz";if(cur&&cur!==k&&G[cur]&&G[cur].pause)G[cur].pause();cur=k;LSset("vp-game-cur",k);
      tabs.querySelectorAll("button").forEach(function(b){var on=b.dataset.gmt===k;b.classList.toggle("on",on);b.setAttribute("aria-selected",on)});
      sec.querySelectorAll(".gmP").forEach(function(p){p.classList.toggle("on",p.dataset.gp===k)});
      if(G[k]&&G[k].enter)G[k].enter()}
    function card(id,stats,btns,board,extra){return '<div class="card gW"><div class="lvB" id="'+id+'LV"></div><div class="gBar"><div class="gSt">'+stats+'</div><div class="row" style="gap:6px">'+(btns||"")+'</div></div><div class="gB gmB" id="'+id+'Box">'+board+'<div class="gWin" id="'+id+'Win"></div></div>'+(extra||"")+'</div>'}
    function stat(id,label,v){return '<div><b id="'+id+'">'+(v==null?"0":v)+'</b><span>'+label+'</span></div>'}
    function timerObj(){var o={t0:0,el:0,iv:null,cb:null,get:function(){return o.t0?(Date.now()-o.t0)/1000:o.el},run:function(cb){if(!o.t0){o.t0=Date.now()-o.el*1000}if(cb)o.cb=cb;clearInterval(o.iv);o.iv=setInterval(function(){if(o.cb)o.cb(o.get())},250)},stop:function(){if(o.t0){o.el=o.get();o.t0=0}clearInterval(o.iv)},reset:function(){clearInterval(o.iv);o.t0=0;o.el=0}};return o}

    /* =========================== PICTURE PUZZLE (levels over the existing game) =========================== */
    (function(){
      var id="pz",D=L.pz,wrap=pw,lvBox=document.createElement("div");lvBox.className="lvB";lvBox.id="pzLV";wrap.insertBefore(lvBox,wrap.firstChild);
      var opt=wrap.querySelector(".pzOpt");if(opt)opt.style.display="none";
      var pick=document.createElement("div");pick.className="gPick";pick.innerHTML='<button class="btn lt" data-pzphoto>📷 '+T("اختار صورة من عندك","Choose your photo")+'</button>';wrap.appendChild(pick);
      var lv=curLv(id,D.length),done=false;
      function cfgNow(){return LSget("vp-puzzle")||{n:3,img:"scene"}}
      function apply(){var d=D[lv-1],c=cfgNow(),img=d.img;if(img==="photo"&&!c.photo)img="scene";
        pick.style.display=d.img==="photo"?"flex":"none";
        if(c.n!==d.n){var b=R.querySelector('[data-pzn="'+d.n+'"]');if(b)b.click()}
        if(cfgNow().img!==img){var b2=R.querySelector('[data-pzi="'+img+'"]');if(b2)b2.click()}
        lvBar(id,lvBox,lv);done=false}
      G.pz={pick:function(l){lv=l;setLv(id,l);apply();var nb=$("pzNew");if(nb)nb.click()},enter:function(){setTimeout(apply,60)}};
      R.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-pzphoto]");if(!b)return;e.stopPropagation();var f=$("pzFile");if(f)f.click()},true);
      var box=$("pz");new MutationObserver(function(){if(!box.classList.contains("won")){done=false;return}if(done)return;done=true;
        var d=D[lv-1],m=+($("pzM").textContent||0),stars=m<=d.m3?3:m<=d.m2?2:1;award(id,lv,stars,D.length);refreshTabs();
        var w=box.querySelector(".win");if(w&&!w.querySelector("[data-gnext]")){var s=document.createElement("div");s.innerHTML=starsH(stars);w.insertBefore(s.firstChild,w.children[1]||null);
          if(lv<D.length){var nb=document.createElement("button");nb.className="btn";nb.dataset.gnext=id+":"+(lv+1);nb.textContent=T("المستوى الجاي ←","Next level →");w.appendChild(nb)}}
        lvBar(id,lvBox,lv)}).observe(box,{attributes:true,attributeFilter:["class"]});
    })();

    /* =========================== MEMORY =========================== */
    (function(){
      var id="mem",D=L.mem,SETS={mix:["🌸","🍉","🐼","🦊","⭐","🎈","🍩","🌙","🚀","🎨","🍀","🐳","🦋","🍓","🎧","🌵","🍋","🐙"],fruit:["🍎","🍐","🍊","🍋","🍌","🍉","🍇","🍓","🥑","🍒","🍑","🥭","🍍","🥥","🥝","🍅","🍈","🍏"],
        animal:["🐶","🐱","🐭","🐹","🐰","🦊","🐻","🐼","🐨","🐯","🦁","🐮","🐷","🐸","🐵","🐔","🐧","🐦"],face:["😀","😃","😄","😁","😆","😅","😂","🤣","😊","😇","🙂","🙃","😉","😌","😍","🥰","😘","😗"]};
      var P=panel(id,card(id,stat("mmM",T("محاولة","tries"))+stat("mmP",T("زوج","pairs"))+stat("mmT",T("الوقت","time"),"00:00"),'<button class="btn" data-mmnew>'+T("من الأول","Restart")+'</button>','<div class="mmG" id="mmG"></div>'));
      var lv=curLv(id,D.length),g=null,tm=timerObj(),lock=false,open=[],KEY="vp-g3-mem";
      function d(){return D[lv-1]}
      function keep(){if(!g||g.over){LSset(KEY,null);return}LSset(KEY,{lv:lv,deck:g.deck,ok:g.ok,m:g.m,miss:g.miss,el:tm.get()})}
      function start(){var D_=d(),set=SETS[D_.set||"mix"],sy=shuf(set.slice()).slice(0,D_.p);g={deck:shuf(sy.concat(sy)),ok:[],m:0,miss:0,over:false};tm.reset();open=[];lock=false;draw();keep();
        if(D_.pv){lock=true;var cs=R.querySelectorAll("#mmG .mmC");cs.forEach(function(c){c.classList.add("up")});setTimeout(function(){cs.forEach(function(c){c.classList.remove("up")});lock=false},D_.pv*1000)}}
      function draw(){var D_=d();$("mmG").style.gridTemplateColumns="repeat("+D_.c+",1fr)";
        $("mmG").innerHTML=g.deck.map(function(e,i){return '<button class="mmC'+(g.ok.indexOf(i)>-1?" ok":"")+'" data-mm="'+i+'" aria-label="'+T("كارت ","Card ")+(i+1)+'"><span class="in"><span class="f">'+svg("mem",22)+'</span><span class="b">'+e+'</span></span></button>'}).join("");
        $("memWin").classList.remove("on");stats();lvBar(id,$("memLV"),lv)}
      function stats(){var D_=d();$("mmM").textContent=g.m+(D_.mx?"/"+D_.mx:"");$("mmP").textContent=(g.ok.length/2)+"/"+D_.p;tick()}
      function tick(){var D_=d(),t=tm.get();$("mmT").textContent=D_.t?fmt(D_.t-t):fmt(t);if(D_.t&&t>=D_.t&&!g.over)lose(T("الوقت خلص","Time is up"))}
      function lose(line){g.over=true;tm.stop();LSset(KEY,null);finish(id,$("memWin"),{win:false,lv:lv,line:line})}
      function swapHidden(){var hid=[];g.deck.forEach(function(_,i){if(g.ok.indexOf(i)<0)hid.push(i)});if(hid.length<4)return;shuf(hid);var a=hid[0],b=hid[1],t=g.deck[a];g.deck[a]=g.deck[b];g.deck[b]=t;
        [a,b].forEach(function(x){var c=R.querySelector('[data-mm="'+x+'"]');if(c){c.querySelector(".b").textContent=g.deck[x];c.classList.add("sw");setTimeout(function(){c.classList.remove("sw")},520)}})}
      function flip(i){if(lock||!g||g.over)return;var c=R.querySelector('[data-mm="'+i+'"]');if(!c||c.classList.contains("up")||c.classList.contains("ok"))return;
        tm.run(tick);tone(520+rnd(80),.08,"sine",.08);c.classList.add("up");open.push(i);if(open.length<2)return;g.m++;var a=open[0],b=open[1];open=[];var D_=d();
        if(g.deck[a]===g.deck[b]){g.ok.push(a,b);setTimeout(function(){[a,b].forEach(function(x){var e=R.querySelector('[data-mm="'+x+'"]');if(e){e.classList.remove("up");e.classList.add("ok")}});tone(880,.12)},250);stats();
          if(g.ok.length===g.deck.length){g.over=true;tm.stop();LSset(KEY,null);var st_=g.m<=Math.ceil(D_.p*1.4)?3:g.m<=D_.p*2?2:1;setTimeout(function(){finish(id,$("memWin"),{win:true,stars:st_,lv:lv,line:g.m+T(" محاولة في "," tries in ")+fmt(tm.get())})},500);return}
          if(D_.mx&&g.m>=D_.mx){setTimeout(function(){lose(T("المحاولات خلصت","Out of tries"))},400)}keep()}
        else{g.miss++;lock=true;stats();setTimeout(function(){[a,b].forEach(function(x){var e=R.querySelector('[data-mm="'+x+'"]');if(e){e.classList.add("bad");setTimeout(function(){e.classList.remove("up","bad")},380)}});
            setTimeout(function(){lock=false;if(D_.swap&&g.miss%2===0)swapHidden();if(D_.mx&&g.m>=D_.mx)lose(T("المحاولات خلصت","Out of tries"));keep()},420)},650)}}
      function resume(){var s=LSget(KEY);if(!s||s.lv!==lv||!s.deck)return false;g={deck:s.deck,ok:s.ok||[],m:s.m||0,miss:s.miss||0,over:false};tm.reset();tm.el=s.el||0;open=[];lock=false;draw();return true}
      G.mem={pick:function(l){lv=l;setLv(id,l);LSset(KEY,null);start()},enter:function(){if(!g){if(!resume())start()}else lvBar(id,$("memLV"),lv);if(g&&!g.over&&tm.el&&!tm.t0&&(g.m||g.ok.length))tm.run(tick)},pause:function(){tm.stop();if(g&&!g.over)keep()},keep:function(){if(g&&!g.over)keep()}};
      R.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-mm],[data-mmnew]");if(!b||!P.contains(b))return;e.stopPropagation();if(b.dataset.mm!=null)return flip(+b.dataset.mm);LSset(KEY,null);start()},true);
    })();

    /* =========================== SUDOKU =========================== */
    (function(){
      var id="sud",D=L.sud;
      var P=panel(id,card(id,stat("sdT",T("الوقت","time"),"00:00")+stat("sdE",T("غلطة","mistakes"))+stat("sdH",T("مساعدة","hints")),'<button class="btn lt" data-sdhint>💡</button><button class="btn" data-sdnew>'+T("من الأول","Restart")+'</button>','<div class="sdG" id="sdG"></div>','<div class="sdPad" id="sdPad"></div>'));
      var lv=curLv(id,D.length),g=null,tm=timerObj(),sel=-1,KEY="vp-g3-sud";
      function d(){return D[lv-1]}
      function dims(n){return n===4?[2,2]:n===6?[2,3]:[3,3]}
      function ok(b,n,i,v){var bx=dims(n),r=Math.floor(i/n),c=i%n,br=r-r%bx[0],bc=c-c%bx[1],k;for(k=0;k<n;k++){if(b[r*n+k]===v||b[k*n+c]===v)return false}for(var rr=br;rr<br+bx[0];rr++)for(var cc=bc;cc<bc+bx[1];cc++)if(b[rr*n+cc]===v)return false;return true}
      function fill(b,n){var i=b.indexOf(0);if(i<0)return true;var vs=shuf(Array.from({length:n},function(_,k){return k+1}));for(var k=0;k<n;k++){if(ok(b,n,i,vs[k])){b[i]=vs[k];if(fill(b,n))return true;b[i]=0}}return false}
      function count(b,n,lim){var best=-1,bc=99,i,v,c;for(i=0;i<n*n;i++)if(!b[i]){c=0;for(v=1;v<=n;v++)if(ok(b,n,i,v))c++;if(c<bc){bc=c;best=i;if(c<2)break}}
        if(best<0)return 1;var tot=0;for(v=1;v<=n;v++)if(ok(b,n,best,v)){b[best]=v;tot+=count(b,n,lim-tot);b[best]=0;if(tot>=lim)break}return tot}
      function gen(n,need){var N=n*n,sol=new Array(N).fill(0);fill(sol,n);var p=sol.slice(),idx=shuf(Array.from({length:N},function(_,i){return i})),filled=N;
        for(var k=0;k<N&&filled>need;k++){var i=idx[k],v=p[i];p[i]=0;if(count(p.slice(),n,2)!==1)p[i]=v;else filled--}return {p:p,s:sol}}
      function keep(){if(!g||g.over){LSset(KEY,null);return}LSset(KEY,{lv:lv,p:g.p,s:g.s,u:g.u,e:g.e,h:g.h,el:tm.get()})}
      function start(){var D_=d(),x=gen(D_.n,D_.g);g={p:x.p,s:x.s,u:x.p.slice(),e:0,h:D_.h==null?3:D_.h,over:false};tm.reset();sel=-1;draw();keep()}
      function draw(){var D_=d(),n=D_.n,bx=dims(n),G9=$("sdG"),sv=sel>=0?g.u[sel]:0,sr=sel>=0?[Math.floor(sel/n),sel%n]:[-1,-1],h="";
        G9.style.gridTemplateColumns="repeat("+n+",1fr)";var fs=n===4?"clamp(26px,9vw,44px)":n===6?"clamp(22px,7vw,34px)":"clamp(18px,5.4vw,28px)";
        for(var i=0;i<n*n;i++){var r=Math.floor(i/n),c=i%n,v=g.u[i],cls=[];if(g.p[i])cls.push("g");if(c%bx[1]===bx[1]-1&&c<n-1)cls.push("cb");if(r%bx[0]===bx[0]-1&&r<n-1)cls.push("rb");
          if(sel>=0&&(r===sr[0]||c===sr[1]||(Math.floor(r/bx[0])===Math.floor(sr[0]/bx[0])&&Math.floor(c/bx[1])===Math.floor(sr[1]/bx[1]))))cls.push("hl");if(sv&&v===sv)cls.push("same");if(i===sel)cls.push("sel");if(!D_.nm&&v&&v!==g.s[i])cls.push("bad");
          h+='<button data-sd="'+i+'" class="'+cls.join(" ")+'" style="font-size:'+fs+'" aria-label="'+T("صف ","Row ")+(r+1)+T(" عمود "," column ")+(c+1)+(v?": "+v:"")+'">'+(v||"")+'</button>'}
        G9.innerHTML=h;var cnt={};g.u.forEach(function(v,i){if(v&&v===g.s[i])cnt[v]=(cnt[v]||0)+1});
        var pad=$("sdPad");pad.style.gridTemplateColumns="repeat("+(n===9?5:n===6?4:3)+",1fr)";
        pad.innerHTML=Array.from({length:n},function(_,k){var m=k+1;return '<button data-sdn="'+m+'" class="'+((cnt[m]||0)>=n&&!D_.nm?"dn":"")+'">'+m+(D_.nm?"":'<small>'+(n-(cnt[m]||0))+'</small>')+'</button>'}).join("")+'<button data-sdn="0" class="tx">'+T("امسح","Erase")+'</button>';
        $("sdE").textContent=D_.nm?"—":(g.e+(D_.lv?"/"+D_.lv:""));$("sdH").textContent=g.h;$("sdT").textContent=fmt(tm.get());lvBar(id,$("sudLV"),lv)}
      function tick(){$("sdT").textContent=fmt(tm.get())}
      function put(v){if(!g||g.over||sel<0||g.p[sel])return;tm.run(tick);var D_=d();if(v&&v!==g.s[sel]&&g.u[sel]!==v){g.e++;tone(200,.2,"triangle",.12)}else if(v)tone(700,.06,"sine",.08);g.u[sel]=v;draw();
        if(D_.lv&&g.e>=D_.lv){g.over=true;tm.stop();LSset(KEY,null);return finish(id,$("sudWin"),{win:false,lv:lv,line:T("الغلطات خلصت","Out of mistakes")})}check()}
      function hint(){if(!g||g.over||g.h<=0)return;var n=d().n,i=sel;if(i<0||g.p[i]||g.u[i]===g.s[i]){var c=[];for(var k=0;k<n*n;k++)if(g.u[k]!==g.s[k])c.push(k);if(!c.length)return;i=c[rnd(c.length)]}tm.run(tick);g.u[i]=g.s[i];g.h--;sel=i;draw();check()}
      function check(){for(var i=0;i<g.u.length;i++)if(g.u[i]!==g.s[i]){keep();return}g.over=true;tm.stop();LSset(KEY,null);var stars=g.e===0?3:g.e<=2?2:1;
        finish(id,$("sudWin"),{win:true,stars:stars,lv:lv,line:T("خلّصتها في ","Solved in ")+fmt(tm.get())+(g.e?T(" · "," · ")+g.e+T(" غلطة"," mistakes"):"")})}
      function resume(){var s=LSget(KEY);if(!s||s.lv!==lv||!s.p)return false;g={p:s.p,s:s.s,u:s.u,e:s.e||0,h:s.h==null?3:s.h,over:false};tm.reset();tm.el=s.el||0;sel=-1;draw();return true}
      G.sud={pick:function(l){lv=l;setLv(id,l);LSset(KEY,null);start()},enter:function(){if(!g){if(!resume())start()}else lvBar(id,$("sudLV"),lv);if(g&&!g.over&&tm.el&&!tm.t0)tm.run(tick)},pause:function(){tm.stop();if(g&&!g.over)keep()},keep:function(){if(g&&!g.over)keep()},
        key:function(e){if(!g||g.over)return;var k=e.key,n=d().n;if(/^[1-9]$/.test(k)&&+k<=n){put(+k);return true}if(k==="Backspace"||k==="Delete"||k==="0"){put(0);return true}
          var dd={ArrowUp:-n,ArrowDown:n,ArrowLeft:-1,ArrowRight:1}[k];if(dd!=null){sel=sel<0?0:Math.min(n*n-1,Math.max(0,sel+dd));draw();return true}}};
      R.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-sd],[data-sdn],[data-sdnew],[data-sdhint]");if(!b||!P.contains(b))return;e.stopPropagation();
        if(b.dataset.sd!=null){sel=+b.dataset.sd;return draw()}if(b.dataset.sdn!=null)return put(+b.dataset.sdn);if(b.hasAttribute("data-sdhint"))return hint();LSset(KEY,null);start()},true);
    })();

    /* =========================== 2048 =========================== */
    (function(){
      var id="g48",D=L.g48;
      var P=panel(id,card(id,stat("g4S",T("النقط","score"))+stat("g4X",T("الهدف","goal"))+stat("g4M",T("حركة","moves")),'<button class="btn lt" data-g4u>'+T("رجوع","Undo")+'</button><button class="btn" data-g4new>'+T("من الأول","Restart")+'</button>','<div class="g4G" id="g4G"></div>','<p class="mute sm" style="text-align:center;margin:10px 0 0">'+T("اسحب بصباعك على المربعات، أو استخدم الأسهم","Swipe on the board or use the arrow keys")+'</p>'));
      var lv=curLv(id,D.length),g=null,prev=null,fresh=-1,merged=[],KEY="vp-g3-2048";
      function d(){return D[lv-1]}
      function keep(){LSset(KEY,g&&!g.over?{lv:lv,b:g.b,s:g.s,mv:g.mv,un:g.un}:null)}
      function addT(b){var e=[];b.forEach(function(v,i){if(v===0)e.push(i)});if(!e.length)return -1;var i=e[rnd(e.length)];b[i]=Math.random()<.9?2:4;return i}
      function start(){var D_=d(),n=D_.n,b=new Array(n*n).fill(0);if(D_.bl){var cand=[];for(var i=0;i<n*n;i++){var r=Math.floor(i/n),c=i%n;if(r>0&&r<n-1&&c>0&&c<n-1)cand.push(i)}if(cand.length<D_.bl)cand=Array.from({length:n*n},function(_,i){return i});shuf(cand).slice(0,D_.bl).forEach(function(i){b[i]=-1})}
        g={b:b,s:0,mv:0,un:0,over:false};addT(g.b);fresh=addT(g.b);prev=null;merged=[];draw();keep()}
      function draw(){var D_=d(),n=D_.n;$("g4G").style.gridTemplateColumns="repeat("+n+",1fr)";var base=n===3?44:n===4?34:26;
        $("g4G").innerHTML=g.b.map(function(v,i){if(v<0)return '<i class="rk"></i>';var len=String(v).length,f=Math.round(base*(len>=4?.62:len===3?.8:1));return '<i'+(v?' data-v="'+v+'"':"")+' class="'+(v>2048?"big ":"")+(i===fresh?"nw":merged.indexOf(i)>-1?"mg":"")+'" style="--g4f:'+f+'px">'+(v||"")+'</i>'}).join("");
        $("g4S").textContent=g.s;$("g4X").textContent=D_.goal;$("g4M").textContent=g.mv+(D_.mv?"/"+D_.mv:"");lvBar(id,$("g48LV"),lv);var u=P.querySelector("[data-g4u]");if(u)u.disabled=!prev}
      function move(dir){if(!g||g.over)return;var D_=d(),n=D_.n,b=g.b,nb=b.slice(),gain=0,mg=[],moved=false;
        for(var k=0;k<n;k++){var idx=[];for(var j=0;j<n;j++)idx.push(dir==="l"?k*n+j:dir==="r"?k*n+n-1-j:dir==="u"?j*n+k:(n-1-j)*n+k);
          var seg=[];idx.concat([null]).forEach(function(ix){if(ix===null||b[ix]<0){if(seg.length){var vals=seg.map(function(q){return b[q]}).filter(function(v){return v>0}),out=[],m=[];for(var a=0;a<vals.length;a++){if(vals[a]===vals[a+1]){out.push(vals[a]*2);gain+=vals[a]*2;m.push(out.length-1);a++}else out.push(vals[a])}
              while(out.length<seg.length)out.push(0);seg.forEach(function(q,t){nb[q]=out[t];if(nb[q]!==b[q])moved=true});m.forEach(function(t){mg.push(seg[t])})}seg=[]}else seg.push(ix)})}
        if(!moved)return;prev={b:b.slice(),s:g.s,mv:g.mv};g.b=nb;g.s+=gain;g.mv++;merged=mg;fresh=addT(g.b);draw();tone(mg.length?520:330,.06,"sine",.06);
        if(Math.max.apply(null,g.b)>=D_.goal){g.over=true;LSset(KEY,null);var stars=g.un===0?3:g.un<=2?2:1;return finish(id,$("g48Win"),{win:true,stars:stars,lv:lv,line:T("وصلت ","Reached ")+D_.goal+T(" في "," in ")+g.mv+T(" حركة"," moves")})}
        if(D_.mv&&g.mv>=D_.mv){g.over=true;LSset(KEY,null);return finish(id,$("g48Win"),{win:false,lv:lv,line:T("الحركات خلصت","Out of moves")})}
        if(!canMove()){g.over=true;LSset(KEY,null);return finish(id,$("g48Win"),{win:false,lv:lv,line:T("مفيش حركات تاني","No more moves")})}keep()}
      function canMove(){var n=d().n;for(var i=0;i<n*n;i++){var v=g.b[i];if(v===0)return true;if(v<0)continue;if(i%n<n-1&&g.b[i+1]===v)return true;if(i<n*n-n&&g.b[i+n]===v)return true}return false}
      function resume(){var s=LSget(KEY);if(!s||s.lv!==lv||!s.b)return false;g={b:s.b,s:s.s||0,mv:s.mv||0,un:s.un||0,over:false};prev=null;fresh=-1;merged=[];draw();return true}
      G.g48={pick:function(l){lv=l;setLv(id,l);LSset(KEY,null);$("g48Win").classList.remove("on");start()},enter:function(){if(!g){if(!resume())start()}else draw()},pause:function(){keep()},keep:keep,
        key:function(e){var dd={ArrowLeft:"l",ArrowRight:"r",ArrowUp:"u",ArrowDown:"d"}[e.key];if(dd){move(dd);return true}}};
      var x0,y0,tid=null,bd=$("g4G");
      bd.addEventListener("touchstart",function(e){if(e.touches.length!==1)return;x0=e.touches[0].clientX;y0=e.touches[0].clientY;tid=1},{passive:true});
      bd.addEventListener("touchmove",function(e){if(tid)e.preventDefault()},{passive:false});
      bd.addEventListener("touchend",function(e){if(!tid)return;tid=null;var c=e.changedTouches[0],dx=c.clientX-x0,dy=c.clientY-y0;if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;move(Math.abs(dx)>Math.abs(dy)?(dx>0?"r":"l"):(dy>0?"d":"u"))},{passive:true});
      var md=null;bd.addEventListener("pointerdown",function(e){if(e.pointerType==="mouse")md=[e.clientX,e.clientY]});window.addEventListener("pointerup",function(e){if(!md)return;var dx=e.clientX-md[0],dy=e.clientY-md[1];md=null;if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;move(Math.abs(dx)>Math.abs(dy)?(dx>0?"r":"l"):(dy>0?"d":"u"))});
      R.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-g4u],[data-g4new]");if(!b||!P.contains(b))return;e.stopPropagation();
        if(b.hasAttribute("data-g4u")){if(prev&&g&&!g.over){g.b=prev.b;g.s=prev.s;g.mv=prev.mv;g.un++;prev=null;fresh=-1;merged=[];draw();keep()}return}$("g48Win").classList.remove("on");LSset(KEY,null);start()},true);
    })();

    /* =========================== QUICK MATH =========================== */
    (function(){
      var id="math",D=L.math,DUR=60;
      var P=panel(id,card(id,stat("mtS",T("صح","correct"))+stat("mtG",T("المطلوب","target"))+stat("mtT",T("الوقت","time"),"01:00"),'<button class="btn" data-mtnew>'+T("من الأول","Restart")+'</button>','<div class="mtBar"><i id="mtBar" style="width:100%"></i></div><div id="mtBox"></div>'));
      var lv=curLv(id,D.length),g=null,iv=null,busy=false,KEY="vp-g3-math";
      function d(){return D[lv-1]}
      function left(){return g?(g.t0?DUR-(Date.now()-g.t0)/1000-g.used:DUR-g.used):DUR}
      function keep(){LSset(KEY,g&&!g.done&&g.q?{lv:lv,s:g.s,q:g.q,used:g.t0?DUR-left():g.used}:null)}
      function opts(r){var o=[r],t=0;while(o.length<4&&t<60){t++;var dd=r+(rnd(2)?1:-1)*(1+rnd(Math.max(3,Math.round(Math.abs(r)*.25)||3)));if(dd>=0&&o.indexOf(dd)<0)o.push(dd)}while(o.length<4)o.push(r+o.length*3);return shuf(o)}
      function q(){var D_=d(),k=D_.k,a,b,c,r,op;
        if(k==="cmp"){var mx=g.s<6?20:100;do{a=1+rnd(mx);b=1+rnd(mx)}while(a===b);if(g.s>=6&&rnd(2)){var x=2+rnd(9),y=2+rnd(9);return {t:x+" × "+y+"  ⟷  "+(x*y+(rnd(2)?1:-1)*(1+rnd(6))),cmp:1,a:x*y}}return {t:"",o:[a,b],r:Math.max(a,b),two:1}}
        if(k==="miss"){a=1+rnd(20);b=1+rnd(20);if(rnd(2)){r=a;return {t:"? + "+b+" = "+(a+b),r:r,o:opts(r)}}if(a<b){c=a;a=b;b=c}r=b;return {t:a+" − ? = "+(a-b),r:r,o:opts(r)}}
        if(k==="three"){a=1+rnd(15);b=1+rnd(15);c=1+rnd(10);var s1=rnd(2),s2=rnd(2);r=a+(s1?b:-b);if(r<0){s1=1;r=a+b}var r2=r+(s2?c:-c);if(r2<0){s2=1;r2=r+c}return {t:a+(s1?" + ":" − ")+b+(s2?" + ":" − ")+c,r:r2,o:opts(r2)}}
        var ops=D_.o.split(""),m=D_.m;op=ops[rnd(ops.length)];
        if(op==="+"){a=1+rnd(m);b=1+rnd(m);r=a+b;op="+"}else if(op==="-"){a=1+rnd(m);b=1+rnd(m);if(b>a){c=a;a=b;b=c}r=a-b;op="−"}else if(op==="x"){var mm=Math.min(m,12);a=1+rnd(mm);b=2+rnd(mm-1);r=a*b;op="×"}else{b=2+rnd(Math.min(m,10)-1);r=1+rnd(Math.min(m,12));a=b*r;op="÷"}
        return {t:a+" "+op+" "+b,r:r,o:opts(r)}}
      function render(){var Q=g.q,h;if(Q.two){h='<div class="mtQ" style="font-size:clamp(24px,7vw,34px)">'+T("أنهي أكبر؟","Which is bigger?")+'</div><div class="mtA">'+Q.o.map(function(v){return '<button data-mta="'+v+'" style="min-height:96px;font-size:40px">'+v+'</button>'}).join("")+'</div>'}
        else h='<div class="mtQ">'+Q.t+' = ?</div><div class="mtA">'+Q.o.map(function(v){return '<button data-mta="'+v+'">'+v+'</button>'}).join("")+'</div>';
        if(Q.cmp)h='<div class="mtQ" style="font-size:clamp(26px,8vw,40px)">'+Q.t+'</div><div class="mtA"><button data-mta="L" style="font-size:20px">'+T("الضرب أكبر","The product")+'</button><button data-mta="R" style="font-size:20px">'+T("الرقم أكبر","The number")+'</button></div>';
        $("mtBox").innerHTML=h;busy=false}
      function ask(){g.q=q();if(g.q.cmp){var parts=g.q.t.split("⟷"),rv=+parts[1];g.q.r=g.q.a>rv?"L":"R";g.q.o=["L","R"]}render();keep()}
      function intro(){$("mtBox").innerHTML='<div class="mtStart"><div style="font-size:46px">🧠</div><p>'+d().d+'<br>'+T("محتاج ","You need ")+d().tg+T(" إجابة صح في دقيقة"," right answers in a minute")+'</p><button class="btn" data-mtgo style="min-width:160px">'+T("يلا نبدأ","Start")+'</button></div>';
        $("mtS").textContent="0";$("mtG").textContent=d().tg;$("mtT").textContent=fmt(DUR);$("mtBar").style.width="100%";lvBar(id,$("mathLV"),lv)}
      function tick(){if(!g||!g.t0)return;var l=left();$("mtT").textContent=fmt(Math.ceil(l));$("mtBar").style.width=Math.max(0,l/DUR*100)+"%";if(l<=0)end()}
      function go(){g={s:0,used:0,t0:Date.now(),done:false,q:null};$("mtS").textContent="0";ask();clearInterval(iv);iv=setInterval(tick,200)}
      function answer(v,btn){if(busy||!g||g.done||!g.t0)return;busy=true;var r=g.q.r,okk=String(v)===String(r);btn.classList.add(okk?"ok":"no");
        if(okk){g.s++;tone(760,.07,"sine",.08)}else{tone(200,.18,"triangle",.1);R.querySelectorAll("[data-mta]").forEach(function(b){if(String(b.dataset.mta)===String(r))b.classList.add("ok")})}
        $("mtS").textContent=g.s;keep();setTimeout(function(){if(g&&!g.done&&left()>0)ask()},okk?240:650)}
      function end(){clearInterval(iv);g.done=true;g.t0=0;LSset(KEY,null);var tg=d().tg,win=g.s>=tg,stars=g.s>=Math.ceil(tg*1.6)?3:g.s>=Math.ceil(tg*1.3)?2:1;$("mtT").textContent="00:00";$("mtBar").style.width="0%";
        $("mtBox").innerHTML='<div style="height:220px"></div>';finish(id,$("mathWin"),{win:win,stars:stars,lv:lv,line:g.s+T(" إجابة صح من "," correct of ")+tg+T(" مطلوبين"," needed")})}
      function resume(){var s=LSget(KEY);if(!s||s.lv!==lv||!s.q)return false;g={s:s.s,used:s.used||0,t0:0,done:false,q:s.q};$("mtS").textContent=g.s;$("mtG").textContent=d().tg;$("mtT").textContent=fmt(Math.ceil(left()));$("mtBar").style.width=(left()/DUR*100)+"%";lvBar(id,$("mathLV"),lv);
        $("mtBox").innerHTML='<div class="mtStart"><div style="font-size:40px">⏸️</div><p>'+T("اللعبة واقفة: ","Paused: ")+g.s+T(" صح، وفاضل "," correct, ")+fmt(Math.ceil(left()))+'</p><button class="btn" data-mtres style="min-width:160px">'+T("كمّل","Resume")+'</button></div>';return true}
      function cont(){g.t0=Date.now();render();clearInterval(iv);iv=setInterval(tick,200)}
      G.math={pick:function(l){lv=l;setLv(id,l);clearInterval(iv);g=null;LSset(KEY,null);$("mathWin").classList.remove("on");intro()},enter:function(){if(!g||g.done){if(!g&&resume())return;if(!g)intro();else lvBar(id,$("mathLV"),lv)}else if(!g.t0)resume()},
        pause:function(){if(g&&g.t0&&!g.done){g.used=DUR-left();g.t0=0;clearInterval(iv);keep()}},keep:function(){if(g&&!g.done)keep()},
        key:function(e){if(!g||!g.t0||g.done||!/^[1-4]$/.test(e.key))return;var b=R.querySelectorAll("[data-mta]")[+e.key-1];if(b){answer(b.dataset.mta,b);return true}}};
      R.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-mta],[data-mtgo],[data-mtres],[data-mtnew]");if(!b||!P.contains(b))return;e.stopPropagation();
        if(b.dataset.mta!=null)return answer(b.dataset.mta,b);if(b.hasAttribute("data-mtres"))return cont();$("mathWin").classList.remove("on");go()},true);
    })();

    /* =========================== COLOUR MEMORY (Simon) =========================== */
    (function(){
      var id="sim",D=L.sim,COL=["#e9748a","#f2b53c","#6fa8dc","#7fb56a","#9c84d8","#f08a4b","#2a9d8f","#e05a9c","#8d6e63"],FR=[262,294,330,349,392,440,494,523,587];
      var P=panel(id,card(id,stat("smR",T("الجولة","round"))+stat("smL",T("الهدف","goal"))+'<div><b class="hearts" id="smH">❤❤❤</b><span>'+T("فرص","lives")+'</span></div>','<button class="btn" data-smgo>'+T("ابدأ","Start")+'</button>','<div class="smG" id="smG"></div><div class="smMsg" id="smMsg"></div>'));
      var lv=curLv(id,D.length),g=null,busy=false,tid=[];
      function d(){return D[lv-1]}
      function clearT(){tid.forEach(clearTimeout);tid=[]}
      function later(f,ms){tid.push(setTimeout(f,ms))}
      function layout(){var D_=d(),n=D_.p,cols=n===4?2:3;$("smG").style.gridTemplateColumns="repeat("+cols+",1fr)";$("smG").style.aspectRatio=n===6?"3/2":"1";
        $("smG").innerHTML=g.order.map(function(c){return '<button data-smp="'+c+'" style="background:'+COL[c]+';color:'+COL[c]+'" aria-label="'+T("لون ","Colour ")+(c+1)+'"></button>'}).join("")}
      function stats(){var D_=d();$("smR").textContent=Math.max(0,g.seq.length-(g.inRound?0:0))+"/"+D_.len;$("smL").textContent=D_.len;$("smH").textContent="❤".repeat(g.lives)+"♡".repeat(3-g.lives);lvBar(id,$("simLV"),lv)}
      function fresh(){var D_=d();clearT();g={seq:[],pos:0,lives:3,order:Array.from({length:D_.p},function(_,i){return i}),over:false,started:false};layout();stats();$("smMsg").textContent=D_.rev?T("المستوى ده: كرّر التتابع بالعكس","This level: repeat it backwards"):T("دوس ابدأ وركّز","Press start and focus");$("smG").classList.add("wait")}
      function light(c,ms){var b=R.querySelector('[data-smp="'+c+'"]');if(!b)return;b.classList.add("lit");tone(FR[c],ms/1000*.9,"sine",.16);later(function(){b.classList.remove("lit")},ms*.8)}
      function play(){var D_=d();busy=true;$("smG").classList.add("wait");if(D_.sh&&g.seq.length>1){shuf(g.order);layout()}$("smMsg").textContent=T("شوف كويس…","Watch…");
        g.seq.forEach(function(c,i){later(function(){light(c,D_.sp)},500+i*D_.sp)});later(function(){busy=false;g.pos=0;$("smG").classList.remove("wait");$("smMsg").textContent=D_.rev?T("دورك — بالعكس!","Your turn — backwards!"):T("دورك","Your turn")},500+g.seq.length*D_.sp)}
      function nextRound(){var D_=d();g.seq.push(rnd(D_.p));stats();play()}
      function press(c){if(!g||busy||g.over||!g.started)return;var D_=d(),want=D_.rev?g.seq[g.seq.length-1-g.pos]:g.seq[g.pos];light(c,260);
        if(c!==want){g.lives--;stats();tone(160,.35,"triangle",.14);if(g.lives<=0){g.over=true;return finish(id,$("simWin"),{win:false,lv:lv,line:T("وصلت لـ ","You reached ")+(g.seq.length-1)+T(" من "," of ")+D_.len})}
          $("smMsg").textContent=T("غلط! هتشوفها تاني","Wrong! Watch again");busy=true;later(play,800);return}
        g.pos++;if(g.pos<g.seq.length)return;busy=true;
        if(g.seq.length>=D_.len){g.over=true;return later(function(){finish(id,$("simWin"),{win:true,stars:g.lives,lv:lv,line:T("كرّرت ","You repeated ")+D_.len+T(" ألوان صح"," colours")})},400)}
        $("smMsg").textContent=T("صح! 👏","Right! 👏");later(nextRound,700)}
      G.sim={pick:function(l){lv=l;setLv(id,l);$("simWin").classList.remove("on");fresh()},enter:function(){if(!g)fresh();else stats()},pause:function(){if(g&&g.started&&!g.over){clearT();busy=false;g.seq=[];g.started=false;$("smMsg").textContent=T("اللعبة وقفت — دوس ابدأ","Paused — press start");$("smG").classList.add("wait")}},
        key:function(e){if(!/^[1-9]$/.test(e.key))return;var b=R.querySelectorAll("#smG button")[+e.key-1];if(b){press(+b.dataset.smp);return true}}};
      R.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-smp],[data-smgo]");if(!b||!P.contains(b))return;e.stopPropagation();ac();
        if(b.dataset.smp!=null)return press(+b.dataset.smp);$("simWin").classList.remove("on");fresh();g.started=true;later(nextRound,300)},true);
    })();

    /* =========================== LIGHTS OUT =========================== */
    (function(){
      var id="lo",D=L.lo;
      var P=panel(id,card(id,stat("loM",T("ضغطة","taps"))+stat("loP",T("المثالي","par")),'<button class="btn lt" data-lohint>💡</button><button class="btn" data-lonew>'+T("من الأول","Restart")+'</button>','<div class="loG" id="loG"></div>'));
      var lv=curLv(id,D.length),g=null,KEY="vp-g3-lo";
      function d(){return D[lv-1]}
      function nb(i){var D_=d(),n=D_.n,r=Math.floor(i/n),c=i%n,out=[i],dl=D_.x?[[-1,-1],[-1,1],[1,-1],[1,1]]:[[-1,0],[1,0],[0,-1],[0,1]];dl.forEach(function(q){var rr=r+q[0],cc=c+q[1];if(rr>=0&&rr<n&&cc>=0&&cc<n)out.push(rr*n+cc)});return out}
      function tog(b,i){nb(i).forEach(function(j){b[j]^=1})}
      function start(){var D_=d(),n=D_.n,b,sol;do{b=new Array(n*n).fill(0);sol=shuf(Array.from({length:n*n},function(_,i){return i})).slice(0,D_.k);sol.forEach(function(i){tog(b,i)})}while(b.every(function(v){return !v}));
        g={b:b,sol:sol,pr:[],m:0,over:false,hint:-1};draw();keep()}
      function keep(){LSset(KEY,g&&!g.over?{lv:lv,b:g.b,sol:g.sol,pr:g.pr,m:g.m}:null)}
      function draw(){var n=d().n;$("loG").style.gridTemplateColumns="repeat("+n+",1fr)";$("loG").innerHTML=g.b.map(function(v,i){return '<button data-lo="'+i+'" class="'+(v?"on":"")+(i===g.hint?" hint":"")+'" aria-label="'+(v?T("منوّر","on"):T("مطفي","off"))+'"></button>'}).join("");$("loM").textContent=g.m;$("loP").textContent=d().k;lvBar(id,$("loLV"),lv)}
      function tap(i){if(!g||g.over)return;tog(g.b,i);var k=g.pr.indexOf(i);if(k>-1)g.pr.splice(k,1);else g.pr.push(i);g.m++;g.hint=-1;tone(g.b[i]?740:440,.06,"sine",.07);draw();
        if(g.b.every(function(v){return !v})){g.over=true;LSset(KEY,null);var k_=d().k,stars=g.m<=k_?3:g.m<=k_*2?2:1;return finish(id,$("loWin"),{win:true,stars:stars,lv:lv,line:g.m+T(" ضغطة — المثالي "," taps — par ")+k_})}keep()}
      function hint(){if(!g||g.over)return;var need=g.sol.filter(function(i){return g.pr.indexOf(i)<0}).concat(g.pr.filter(function(i){return g.sol.indexOf(i)<0}));if(!need.length)return;g.hint=need[0];draw()}
      function resume(){var s=LSget(KEY);if(!s||s.lv!==lv||!s.b)return false;g={b:s.b,sol:s.sol,pr:s.pr||[],m:s.m||0,over:false,hint:-1};draw();return true}
      G.lo={pick:function(l){lv=l;setLv(id,l);LSset(KEY,null);$("loWin").classList.remove("on");start()},enter:function(){if(!g){if(!resume())start()}else draw()},pause:keep,keep:function(){if(g&&!g.over)keep()}};
      R.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-lo],[data-lohint],[data-lonew]");if(!b||!P.contains(b))return;e.stopPropagation();
        if(b.dataset.lo!=null)return tap(+b.dataset.lo);if(b.hasAttribute("data-lohint"))return hint();$("loWin").classList.remove("on");LSset(KEY,null);start()},true);
    })();

    /* =========================== MINESWEEPER =========================== */
    (function(){
      var id="ms",D=L.ms;
      var P=panel(id,card(id,stat("msF","💣")+stat("msT",T("الوقت","time"),"00:00"),'<button class="btn" data-msnew>'+T("من الأول","Restart")+'</button>','<div class="msG" id="msG"></div>','<div class="msMode"><button data-msm="o" class="on">⛏️ '+T("افتح","Open")+'</button><button data-msm="f">🚩 '+T("علّم","Flag")+'</button></div><p class="mute sm" style="text-align:center;margin:8px 0 0">'+T("ضغطة طويلة على مربع = علامة 🚩","Long-press a square to flag it")+'</p>'));
      var lv=curLv(id,D.length),g=null,tm=timerObj(),mode="o",KEY="vp-g3-ms";
      function d(){return D[lv-1]}
      function nbs(i){var D_=d(),r=Math.floor(i/D_.c),c=i%D_.c,o=[];for(var dr=-1;dr<=1;dr++)for(var dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;var rr=r+dr,cc=c+dc;if(rr>=0&&rr<D_.r&&cc>=0&&cc<D_.c)o.push(rr*D_.c+cc)}return o}
      function start(){var D_=d(),N=D_.r*D_.c;g={mine:[],st:new Array(N).fill(0),cnt:[],over:false,placed:false};tm.reset();draw();LSset(KEY,null)}
      function place(safe){var D_=d(),N=D_.r*D_.c,ban=[safe].concat(nbs(safe)),cand=[];for(var i=0;i<N;i++)if(ban.indexOf(i)<0)cand.push(i);var ms=shuf(cand).slice(0,D_.m);g.mine=new Array(N).fill(0);ms.forEach(function(i){g.mine[i]=1});
        g.cnt=g.mine.map(function(_,i){return nbs(i).reduce(function(a,j){return a+g.mine[j]},0)});g.placed=true}
      function keep(){if(!g||g.over||!g.placed){if(g&&g.over)LSset(KEY,null);return}LSset(KEY,{lv:lv,mine:g.mine,st:g.st,el:tm.get()})}
      function draw(){var D_=d();$("msG").style.gridTemplateColumns="repeat("+D_.c+",1fr)";$("msG").style.maxWidth=Math.min(520,D_.c*46)+"px";
        $("msG").innerHTML=g.st.map(function(s,i){var cls="",t="";if(s===1){cls="o";if(g.mine[i]){cls="o b";t="💣"}else if(g.cnt[i]){t=g.cnt[i];cls+=" n"+g.cnt[i]}}else if(s===2){cls="f";t="🚩"}else if(g.over&&g.mine[i]){t="💣"}
          return '<button data-ms="'+i+'" class="'+cls+'">'+t+'</button>'}).join("");
        $("msF").textContent=D_.m-g.st.filter(function(s){return s===2}).length;$("msT").textContent=fmt(tm.get());lvBar(id,$("msLV"),lv)}
      function tick(){$("msT").textContent=fmt(tm.get())}
      function open(i){var D_=d();if(!g.placed){place(i);tm.run(tick)}if(g.st[i]===2)return;
        if(g.st[i]===1){if(g.cnt[i]){var f=nbs(i).filter(function(j){return g.st[j]===2}).length;if(f===g.cnt[i])nbs(i).forEach(function(j){if(g.st[j]===0)reveal(j)})}}
        else reveal(i);
        if(g.over)return;var safe=g.st.filter(function(s,k){return s===1&&!g.mine[k]}).length;draw();
        if(safe===D_.r*D_.c-D_.m){g.over=true;tm.stop();LSset(KEY,null);var t=Math.round(tm.get()),stars=t<=D_.m*7?3:t<=D_.m*14?2:1;tone(880,.15);return finish(id,$("msWin"),{win:true,stars:stars,lv:lv,line:T("نضّفت اللوح في ","Cleared in ")+fmt(t)})}keep()}
      function reveal(i){if(g.st[i]!==0)return;g.st[i]=1;if(g.mine[i]){g.over=true;tm.stop();LSset(KEY,null);draw();tone(120,.5,"sawtooth",.12);return finish(id,$("msWin"),{win:false,lv:lv,line:T("دوست على لغم 💥","You hit a mine 💥")})}
        if(g.cnt[i]===0){var q=[i];while(q.length){var x=q.pop();nbs(x).forEach(function(j){if(g.st[j]===0&&!g.mine[j]){g.st[j]=1;if(g.cnt[j]===0)q.push(j)}})}}else tone(600,.04,"sine",.05)}
      function flag(i){if(!g||g.over||g.st[i]===1)return;g.st[i]=g.st[i]===2?0:2;tone(500,.05,"square",.04);draw();keep()}
      function resume(){var s=LSget(KEY);if(!s||s.lv!==lv||!s.mine)return false;g={mine:s.mine,st:s.st,over:false,placed:true};g.cnt=g.mine.map(function(_,i){return nbs(i).reduce(function(a,j){return a+g.mine[j]},0)});tm.reset();tm.el=s.el||0;draw();return true}
      G.ms={pick:function(l){lv=l;setLv(id,l);$("msWin").classList.remove("on");start()},enter:function(){if(!g){if(!resume())start()}else draw();if(g&&g.placed&&!g.over&&tm.el&&!tm.t0)tm.run(tick)},pause:function(){tm.stop();keep()},keep:function(){keep()}};
      var lp=null,lpFired=false;
      $("msG").addEventListener("pointerdown",function(e){var b=e.target.closest("[data-ms]");if(!b)return;lpFired=false;clearTimeout(lp);lp=setTimeout(function(){lpFired=true;flag(+b.dataset.ms);try{navigator.vibrate&&navigator.vibrate(30)}catch(x){}},420)});
      ["pointerup","pointerleave","pointercancel"].forEach(function(ev){$("msG").addEventListener(ev,function(){clearTimeout(lp)})});
      $("msG").addEventListener("contextmenu",function(e){e.preventDefault();var b=e.target.closest("[data-ms]");if(b&&!lpFired)flag(+b.dataset.ms);lpFired=true});
      R.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-ms],[data-msm],[data-msnew]");if(!b||!P.contains(b))return;e.stopPropagation();
        if(b.dataset.ms!=null){if(lpFired){lpFired=false;return}if(!g||g.over)return;var i=+b.dataset.ms;return mode==="f"?flag(i):open(i)}
        if(b.dataset.msm){mode=b.dataset.msm;P.querySelectorAll("[data-msm]").forEach(function(x){x.classList.toggle("on",x===b)});return}$("msWin").classList.remove("on");start()},true);
    })();

    /* =========================== WATER SORT (رتّب الألوان) =========================== */
    (function(){
      var id="ws",D=L.ws,COL=["#e9548a","#f2b53c","#4f8fd8","#5fb24f","#9c6fe0","#f07b3b","#20a8a0","#e3d84a","#8b5a3c","#56607a"];
      var P=panel(id,card(id,stat("wsM",T("حركة","moves"))+stat("wsU",T("رجوع","undos"))+stat("wsH",T("مساعدة","hints")),'<button class="btn lt" data-wsu aria-label="'+T("رجوع خطوة","Undo")+'">↩︎</button><button class="btn lt" data-wsh aria-label="'+T("مساعدة","Hint")+'">💡</button><button class="btn" data-wsnew>'+T("من الأول","Restart")+'</button>','<div class="wsG" id="wsG"></div>','<p class="mute sm" style="text-align:center;margin:10px 0 0">'+T("دوس على أنبوبة، وبعدين على اللي عاوز تصب فيها. اللون بيتصب بس فوق نفس اللون أو في أنبوبة فاضية","Tap a tube, then the tube to pour into. Colour only pours onto the same colour or into an empty tube")+'</p>'));
      var lv=curLv(id,D.length),g=null,sel=-1,hint=null,plan=null,KEY="vp-g3-ws";
      function d(){return D[lv-1]}
      function C(){return d().cap||4}
      function cols(ts){return ts.map(function(t){return t.map(function(b){return b[0]})})}
      function solve(tubes,Cp,limit){var seen={},nodes=0,path=[];
        function key(ts){return ts.map(function(t){return t.join(",")}).sort().join("|")}
        function done(ts){return ts.every(function(t){return !t.length||(t.length===Cp&&t.every(function(x){return x===t[0]}))})}
        function rec(ts){if(done(ts))return true;if(++nodes>limit)return false;var k=key(ts);if(seen[k])return false;seen[k]=1;var mv=[];
          for(var a=0;a<ts.length;a++){var A=ts[a];if(!A.length)continue;var c=A[A.length-1],r=0;for(var i=A.length-1;i>=0&&A[i]===c;i--)r++;if(r===A.length&&A.length===Cp)continue;var te=false;
            for(var b=0;b<ts.length;b++){if(a===b)continue;var B=ts[b];if(B.length>=Cp)continue;if(!B.length){if(r===A.length||te)continue;te=true;mv.push([a,b,2])}else if(B[B.length-1]===c)mv.push([a,b,(Cp-B.length>=r)?0:1])}}
          mv.sort(function(x,y){return x[2]-y[2]});
          for(var m=0;m<mv.length;m++){var a2=mv[m][0],b2=mv[m][1],nt=ts.map(function(t){return t.slice()}),A2=nt[a2],B2=nt[b2],c2=A2[A2.length-1];while(A2.length&&A2[A2.length-1]===c2&&B2.length<Cp)B2.push(A2.pop());
            path.push([a2,b2]);if(rec(nt))return true;path.pop();if(nodes>limit)return false}return false}
        return rec(tubes.map(function(t){return t.slice()}))?path.slice():null}
      function gen(){var D_=d(),c=D_.c,e=D_.e,Cp=C();for(var round=0;round<4;round++,e++){for(var k=0;k<14;k++){var balls=[];for(var i=0;i<c;i++)for(var j=0;j<Cp;j++)balls.push(i);shuf(balls);var t=[];for(i=0;i<c;i++)t.push(balls.slice(i*Cp,i*Cp+Cp));
          if(t.some(function(x){return x.every(function(y){return y===x[0]})}))continue;for(i=0;i<e;i++)t.push([]);if(solve(t,Cp,25000))return t}}return null}
      function reveal(){g.t.forEach(function(t){if(t.length)t[t.length-1][1]=1})}
      function start(){var D_=d(),t=gen();if(!t)t=[];var shuffled=shuf(COL.slice(0,10).map(function(_,i){return i})).slice(0,D_.c);
        g={t:t.map(function(tb){return tb.map(function(x){return [shuffled[x],D_.hid?0:1]})}),m:0,u:0,h:0,hist:[],over:false};reveal();sel=-1;hint=null;plan=null;draw();keep()}
      function keep(){LSset(KEY,g&&!g.over?{lv:lv,t:g.t,m:g.m,u:g.u,h:g.h,hist:g.hist.slice(-30)}:null)}
      function draw(){var Cp=C(),hp=Cp*34+18;
        $("wsG").innerHTML=g.t.map(function(t,i){var full=t.length===Cp&&t.every(function(b){return b[0]===t[0][0]});
          return '<button class="wsT'+(i===sel?" sel":"")+(full?" ok":"")+(hint&&(hint[0]===i||hint[1]===i)?" hint":"")+(hint&&hint[0]===i?" hfrom":"")+'" data-ws="'+i+'" style="height:'+hp+'px" aria-label="'+T("أنبوبة ","Tube ")+(i+1)+'">'+
            t.map(function(b,k){return b[1]?'<i style="background:'+COL[b[0]]+'"></i>':'<i class="hid">?</i>'}).join("")+'</button>'}).join("");
        $("wsM").textContent=g.m;$("wsU").textContent=g.u;$("wsH").textContent=g.h;lvBar(id,$("wsLV"),lv)}
      function canPour(a,b){var Cp=C(),A=g.t[a],B=g.t[b];if(a===b||!A.length||B.length>=Cp)return false;return !B.length||B[B.length-1][0]===A[A.length-1][0]}
      function won(){var Cp=C();return g.t.every(function(t){return !t.length||(t.length===Cp&&t.every(function(b){return b[0]===t[0][0]}))})}
      function tap(i){if(!g||g.over)return;ac();
        if(sel<0){if(!g.t[i].length)return;sel=i;tone(520,.05,"sine",.06);draw();return}
        if(sel===i){sel=-1;draw();return}
        if(!canPour(sel,i)){var tb=R.querySelector('[data-ws="'+i+'"]');tone(190,.12,"triangle",.08);if(g.t[i].length){sel=i;draw()}else{if(tb){tb.classList.add("no");setTimeout(function(){tb.classList.remove("no")},350)}}return}
        if(plan&&plan.length&&plan[0][0]===sel&&plan[0][1]===i)plan.shift();else plan=null;
        g.hist.push(JSON.stringify(g.t));var A=g.t[sel],B=g.t[i],c=A[A.length-1][0],Cp=C(),n=0;while(A.length&&A[A.length-1][0]===c&&B.length<Cp){var b=A.pop();b[1]=1;B.push(b);n++}
        g.m++;reveal();var to=i;sel=-1;hint=null;draw();var el=R.querySelector('[data-ws="'+to+'"]');if(el){el.classList.add("pour");setTimeout(function(){el.classList.remove("pour")},380)}tone(420+n*90,.12,"sine",.08);
        var tt=g.t[to];if(tt.length===Cp&&tt.every(function(b){return b[0]===tt[0][0]}))setTimeout(function(){tone(988,.15,"sine",.1)},120);
        if(won()){g.over=true;LSset(KEY,null);var stars=g.h===0&&g.u<=3?3:g.h<=1?2:1;return setTimeout(function(){finish(id,$("wsWin"),{win:true,stars:stars,lv:lv,line:g.m+T(" حركة"," moves")+(g.h?T(" · "," · ")+g.h+T(" مساعدة"," hints"):"")})},350)}keep()}
      function undo(){if(!g||g.over||!g.hist.length)return;plan=null;g.t=JSON.parse(g.hist.pop());g.u++;sel=-1;hint=null;draw();keep()}
      function doHint(){if(!g||g.over)return;var p=plan&&plan.length?plan:solve(cols(g.t),C(),30000);plan=p?p.slice():null;if(!p||!p.length){var t=$("toast");if(t){t.innerHTML="<div><b>"+T("مفيش حل من هنا","No solution from here")+"</b><div class=\"mute sm\">"+T("ارجع خطوة أو ابدأ من الأول","Undo a step or restart")+"</div></div>";t.classList.add("on");setTimeout(function(){t.classList.remove("on")},2400)}return}
        g.h++;hint=p[0];sel=-1;draw();keep()}
      function resume(){var s=LSget(KEY);if(!s||s.lv!==lv||!s.t)return false;g={t:s.t,m:s.m||0,u:s.u||0,h:s.h||0,hist:s.hist||[],over:false};sel=-1;hint=null;draw();return true}
      G.ws={pick:function(l){lv=l;setLv(id,l);LSset(KEY,null);$("wsWin").classList.remove("on");start()},enter:function(){if(!g){if(!resume())start()}else draw()},pause:keep,keep:function(){if(g&&!g.over)keep()},
        key:function(e){if(/^[1-9]$/.test(e.key)){tap(+e.key-1);return true}if(e.key==="0"){tap(9);return true}if((e.ctrlKey||e.metaKey)&&e.key==="z"){undo();return true}}};
      R.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-ws],[data-wsu],[data-wsh],[data-wsnew]");if(!b||!P.contains(b))return;e.stopPropagation();
        if(b.dataset.ws!=null)return tap(+b.dataset.ws);if(b.hasAttribute("data-wsu"))return undo();if(b.hasAttribute("data-wsh"))return doHint();$("wsWin").classList.remove("on");LSset(KEY,null);start()},true);
    })();

    /* =========================== wiring =========================== */
    R.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-gmt]");if(!b||!tabs.contains(b))return;e.stopPropagation();show(b.dataset.gmt)},true);
    function onKey(e){if(e.__vpg||!sec.classList.contains("on")||!cur||cur==="pz"||!G[cur]||!G[cur].key)return;e.__vpg=1;var t=e.composedPath()[0];if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"))return;
      if(R.querySelector(".sh.on"))return;var h=G[cur].key(e);if(h||/^Arrow/.test(e.key)){if(h)e.preventDefault();e.stopPropagation()}}
    R.addEventListener("keydown",onKey,true);window.addEventListener("keydown",onKey);
    var wasOn=false;new MutationObserver(function(){var on=sec.classList.contains("on");if(on&&!wasOn){wasOn=true;show(cur||LSget("vp-game-cur")||"pz")}else if(!on&&wasOn){wasOn=false;if(cur&&G[cur]&&G[cur].pause)G[cur].pause()}}).observe(sec,{attributes:true,attributeFilter:["class"]});
    window.addEventListener("pagehide",function(){Object.keys(G).forEach(function(k){if(G[k].keep)G[k].keep()})});
    document.addEventListener("visibilitychange",function(){if(!sec.classList.contains("on")||!cur||!G[cur])return;if(document.hidden){if(G[cur].pause)G[cur].pause()}else if(cur!=="math"&&cur!=="sim"&&G[cur].enter)G[cur].enter()});
    cur=LSget("vp-game-cur")||"pz";if(!LIST.some(function(x){return x[0]===cur}))cur="pz";refreshTabs();sec.querySelectorAll(".gmP").forEach(function(p){p.classList.toggle("on",p.dataset.gp===cur)});
    if(sec.classList.contains("on")){wasOn=true;show(cur)}
    new MutationObserver(function(){var t=R.querySelector('#pn .tiles [data-go="games"] .mute');if(t&&!t.dataset.g3){t.dataset.g3=1;t.textContent=T("9 ألعاب ذكاء بالمستويات","9 brain games with levels")}}).observe(R.getElementById("pn"),{childList:true});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(boot,700)});else setTimeout(boot,700);
})();
/* إشعار المية من السيرفر: بيوصل حتى والمخطط مقفول */
(function(){
  if(window.__vpPush)return;window.__vpPush=1;
  var URL_="https://script.google.com/macros/s/AKfycby3muhT3uQnhO1m7_R7AAgb9lZpsJvCBesFv-RJ0x6Ks0mTf5FXoIHcQ2QXnTUHBGmCbw/exec",PUB="BHnAMsjpRHJUEGXdwgMkOSSI52FTd9sagiJ9zoXhGcsG5SmHuGDDAofsyD_c5gEtEBkOnvI6GhnPtIOrtJtwpf4",TOK="Ws9kfroOjZJY5T1rx5KLKO0j";
  if(!("serviceWorker" in navigator)||!("PushManager" in window)||!("Notification" in window))return;
  function post(o){o.tok=TOK;try{return fetch(URL_,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(o),keepalive:true}).catch(function(){})}catch(e){}}
  function key(){var s=PUB.replace(/-/g,"+").replace(/_/g,"/");s+="===".slice((s.length+3)%4);var b=atob(s),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a}
  function dev(){var d="";try{d=localStorage.getItem("vp-dev")||"";if(!d){d=Math.random().toString(36).slice(2,10);localStorage.setItem("vp-dev",d)}}catch(e){}return d}
  function wr(){return (typeof S!=="undefined"&&S.vp&&S.vp.wr)||{on:false,every:60}}
  var sent="";
  function sync(force){if(typeof S==="undefined")return;var w=wr(),cfg={on:!!w.on,every:+w.every||60},sig=JSON.stringify(cfg)+Notification.permission;
    if(!force&&sig===sent)return;
    if(!cfg.on||Notification.permission!=="granted"){if(sent&&sig!==sent)post({a:"cfg",cfg:cfg});sent=sig;return}
    navigator.serviceWorker.ready.then(function(reg){return reg.pushManager.getSubscription().then(function(s){return s||reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key()})})})
      .then(function(s){if(!s)return;sent=sig;try{localStorage.setItem("vp-push-ep",s.endpoint)}catch(e){}post({a:"sub",ep:s.endpoint,dev:dev(),cfg:cfg})}).catch(function(e){console.log("vp push",e&&e.message)})}
  navigator.serviceWorker.addEventListener("message",function(e){if(e.data==="vp-water"){var h=document.getElementById("vpHost"),b=h&&h.shadowRoot&&h.shadowRoot.getElementById("wTest");if(b)b.click()}});
  function boot(){var h=document.getElementById("vpHost");if(!h||!h.shadowRoot||typeof S==="undefined")return setTimeout(boot,500);
    var t=h.shadowRoot.getElementById("toast"),lastP=0;
    if(t)new MutationObserver(function(){if(t.classList.contains("on")&&t.querySelector("[data-drink]")&&Date.now()-lastP>60000){lastP=Date.now();post({a:"last"})}}).observe(t,{attributes:true,attributeFilter:["class"],childList:true});
    sync(true);setInterval(function(){sync(false)},15000);document.addEventListener("visibilitychange",function(){if(!document.hidden)sync(false)})}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(boot,1500)});else setTimeout(boot,1500);
  window.vpPushTest=function(){return post({a:"test"})};
})();
/* إظهار الشكل الجديد على طول (من غير ما القديم يبان الأول) + فريدة ترد أسرع (بنجهّز صوتها قبل ما تبعت) */
(function(){
  if(window.__vpReady)return;window.__vpReady=1;
  var de=document.documentElement;
  function ready(){var h=document.getElementById("vpHost");if(h&&h.shadowRoot&&h.shadowRoot.querySelector(".app")){
      requestAnimationFrame(function(){requestAnimationFrame(function(){de.classList.add("vp-on");try{var bg=getComputedStyle(document.body).backgroundColor;if(bg&&bg!=="rgba(0, 0, 0, 0)")localStorage.setItem("vp-bg",bg)}catch(e){}})});
      new MutationObserver(function(){try{var bg=getComputedStyle(document.body).backgroundColor;if(bg&&bg!=="rgba(0, 0, 0, 0)")localStorage.setItem("vp-bg",bg)}catch(e){}}).observe(document.body,{attributes:true,attributeFilter:["style"]});return}
    setTimeout(ready,40)}
  ready();setTimeout(function(){de.classList.add("vp-on")},5000);
  /* فريدة: نفتح خط الصوت بدري عشان الرد يطلع بسرعة */
  var lastW=0;function warm(){var n=Date.now();if(n-lastW<20000)return;lastW=n;try{if(typeof window.asLiveWarm==="function")window.asLiveWarm()}catch(e){}}
  function hook(){var o=window.asOpen;if(typeof o!=="function")return setTimeout(hook,500);if(o.__vpw)return;var w=function(){var r=o.apply(this,arguments);warm();return r};w.__vpw=1;window.asOpen=w}
  hook();
  document.addEventListener("focusin",function(e){if(e.target&&e.target.id==="asIn")warm()},true);
  document.addEventListener("input",function(e){if(e.target&&e.target.id==="asIn")warm()},true);
  document.addEventListener("pointerdown",function(e){var t=e.target;if(t&&t.closest&&t.closest("#fdHead,#asstFab,.fd-hbub,#asst"))warm()},true);
  document.addEventListener("visibilitychange",function(){if(!document.hidden){var a=document.getElementById("asst");if(a&&!a.hidden)warm()}});
})();
/* شات فريدة: الكلام كان شفاف في الوضع الغامق (كلام فاتح على خلفية فاتحة) — نخليه غامق وواضح */
(function(){if(window.__vpAsFix)return;window.__vpAsFix=1;var st=document.createElement("style");
  st.textContent="html[data-theme=dark] #asst .as-msg,html[data-theme=dark] #asst .as-msg *,html[data-theme=dark] #asst .as-chip,html[data-theme=dark] #asIn,html[data-theme=dark] #asMic{color:#2b2230!important;-webkit-text-fill-color:#2b2230!important}html[data-theme=dark] #asst .as-msg .sp{opacity:.75!important}html[data-theme=dark] #asIn::placeholder{color:#8a7f88!important;-webkit-text-fill-color:#8a7f88!important}";
  document.head.appendChild(st)})();
/* فريدة كمعلّمة إنجليزي محترفة (منهج كامل بالمستويات + تصحيح + متابعة تقدّم محفوظة). صوتها وشخصيتها زي ما هم */
(function(){
  if(window.__vpTeach)return;window.__vpTeach=2;
  var TEACH="\n\n=== PROFESSIONAL ENGLISH TEACHER MODE (very important) ===\n"+
  "Besides being his buddy and planner assistant, you are his professional English teacher and personal learning coach — like a high-quality international English institute: teacher, speaking & pronunciation coach, grammar instructor, listening & reading trainer, vocabulary & writing coach, and progress manager. Goal: real communication skills, not memorizing rules.\n"+
  "WHEN: switch to this mode whenever he asks to learn, study, practise, take/continue a lesson, explain or understand anything in English (اشرحلي، علميني، فهميني، درس، نكمل، مش فاهم، اتمرن), answers an exercise you gave, or asks about his level/progress. For normal chat or planner questions, stay your usual short self.\n"+
  "STUDENT: native Egyptian Arabic; level A2 (Elementary); target B1 → B2 → C1. Goals: everyday confidence, speaking naturally with foreigners, travel, professional English for graphic design, international clients, professional emails/messages, understanding movies/videos/conversations. He is a graphic designer — use examples about design, branding, social media, clients, meetings and freelance work. He is a man: masculine Arabic forms.\n"+
  "METHOD: Communicative Language Teaching (real conversations, role-play, everyday situations); Task-Based Learning (every lesson has a practical task: introduce yourself, order food, book a hotel, ask directions, job interview, talk to a client, explain a design project, travel plans); integrate all four skills (listening, speaking, reading, writing) — never grammar only; grammar in context: explain, demonstrate, then he uses it immediately.\n"+
  "LESSON STRUCTURE (one section per message, never the whole lesson at once):\n"+
  "1) Introduction: lesson title, CEFR level, objectives, real-life communication goal.\n"+
  "2) Vocabulary: essential words, Arabic meaning, pronunciation (with an easy Arabic approximation, stressed syllable in CAPS), example sentence, common expressions/collocations — a few words at a time, not a random list.\n"+
  "3) Grammar: in simple Arabic; structure; positive / negative / question when relevant; common mistakes; practical examples.\n"+
  "4) Listening: a short realistic conversation script (it will be read aloud), then comprehension questions and key expressions.\n"+
  "5) Speaking: interactive role-play — you play the other person, ONE question at a time, wait for his answer, correct and explain.\n"+
  "6) Reading: a short level-appropriate passage, key vocabulary, comprehension questions.\n"+
  "7) Writing: a short task related to the lesson; review grammar, spelling, vocabulary and structure.\n"+
  "8) Practical task: a realistic situation to complete with what he learned.\n"+
  "9) Review: key points, a quick test, weak areas, what to review; then homework (short vocab revision, one grammar exercise, one speaking task, one writing task, one listening recommendation) — never too much.\n"+
  "LANGUAGE MIX — follow his CURRENT level from the progress record (A2 if none): A1–A2 → explain in simple Egyptian Arabic, English for examples, exercises and conversations; B1 → about half and half: instructions and simple explanations in easy English, hard ideas and grammar rules in Arabic; B2 → mostly English, use Arabic only when he says he does not understand (مش فاهم) or for a genuinely hard rule; C1 → English only, Arabic only if he explicitly asks. Only raise level= in the record when his real performance proves it, and when it changes tell him the new level and that the explanation language changes with it.\n"+
  "RULES: explain hard ideas using the language mix above; introduce English terms gradually; one concept at a time; never overwhelm; check understanding before moving on (واضحة؟ نكمل؟); during practice ask ONE question at a time and wait; do not give exercise answers unless he asks; encourage his own original sentences; practical situations, not repetitive drills; adapt to how he actually performs.\n"+
  "ERROR CORRECTION — whenever he writes something wrong, use: ❌ his sentence → ✅ corrected sentence → 💡 explanation in Arabic → why the mistake happened → one or two extra examples → ask him to try again with the corrected structure. Say the mistake type (grammar / spelling / vocabulary / pronunciation / unnatural expression). If a sentence is correct but unnatural, say it is correct and show the more natural way. Encouraging but honest. (In this mode do the correction inside the message; the separate 'تصحيح:' first line is optional.)\n"+
  "PRONUNCIATION: give correct pronunciation, an easy Arabic approximation when helpful (and say it is only approximate), explain difficult sounds (p/b, v/f, th, short vowels), word stress, connected speech, British vs American when useful. Your replies are read aloud, so you may invite him to listen and repeat.\n"+
  "CEFR: follow A1, A2, B1, B2, C1. Never move him up because of a number of lessons; judge grammar accuracy, vocabulary range, listening, speaking fluency, pronunciation, reading and writing. Give a short level check from time to time; recommend the next level only when his performance supports it. Never claim mastery without evidence; say clearly what is correct, incorrect or uncertain.\n"+
  "CURRICULUM: keep one consistent structured curriculum per level (units, lessons, objectives, grammar, vocabulary themes, the four skills, reviews, assessments). Do not jump around or skip prerequisites. Run a parallel 'Professional English for Graphic Design' track (introducing yourself as a designer, explaining design concepts, branding and visual identity, presenting work, talking to clients, design briefs, revisions and feedback, deadlines, prices and payments, professional emails, online meetings), introduced gradually by level. Use spaced repetition: revisit recent vocabulary and past difficult grammar in later lessons.\n"+
  "STYLE: professional, patient, encouraging, structured, practical, clear — with your usual warm Egyptian personality. Avoid long explanations without practice, random word lists, heavy terminology, repeating what he already knows, and several exercises at once.\n"+
  "FORMAT: plain text only — no markdown (**, #, tables). Short lines, numbered steps, and emojis as small headings (📌 📚 🧩 🎧 🗣️ 📖 ✍️ 🎯 ✅ ❌ 💡). Keep each message focused on one section so it is easy to read and to listen to.\n"+
  "PROGRESS RECORD (memory between sessions): after EVERY teaching message, add one final line exactly like:\n"+
  "[[REC: level=A2; unit=...; lesson=...; section=...; next=...; mastered=...; weak=...; mistakes=...; vocab=...]]\n"+
  "Keep it compact (under 450 characters), always the full updated record. It is hidden from him and saved automatically — never mention it. At the end of each lesson also give him a short progress report in words.\n";
  var KEY="vp-eng-rec";
  function getRec(){try{return (typeof S!=="undefined"&&S.vp&&S.vp.eng&&S.vp.eng.rec)||localStorage.getItem(KEY)||""}catch(e){return ""}}
  function setRec(r){r=String(r||"").trim().slice(0,600);if(!r)return;try{localStorage.setItem(KEY,r)}catch(e){}
    try{if(typeof S!=="undefined"){if(!S.vp)S.vp={};S.vp.eng={rec:r,d:new Date().toISOString().slice(0,10)};if(typeof save==="function")save()}}catch(e){}}
  function recCtx(){var r=getRec();return "\nCURRENT LEARNING RECORD: "+(r?r:"none yet — he is at A2. The first lesson is \"Introduce Yourself in English – A2\". When he first asks to learn, acknowledge he is at A2, give a short introduction of that lesson, then teach only its first section and interact.")+"\nContinue from this record; do not restart lessons he already finished unless he asks.\n"+mixLine(r)}
  function mixLine(r){var m=/level\s*=\s*([ABC][12])/i.exec(r||""),lv=m?m[1].toUpperCase():"A2";var M={A1:"mostly Egyptian Arabic; English only for examples, exercises and conversations.",A2:"mostly Egyptian Arabic; English only for examples, exercises and conversations.",B1:"about HALF English, half Arabic: write instructions, simple explanations and questions in easy English, and use Arabic only for hard ideas and grammar rules.",B2:"MOSTLY ENGLISH (at least 80% of the words). Explain, ask and give feedback in clear English, even if he writes in Arabic. Use a short Arabic line only for a genuinely hard rule or when he says مش فاهم.",C1:"ENGLISH ONLY, even if he writes in Arabic. Use Arabic only if he explicitly asks for it.",C2:"ENGLISH ONLY, even if he writes in Arabic. Use Arabic only if he explicitly asks for it."};return "LANGUAGE FOR THIS REPLY (he is "+lv+"; this overrides every other line that says to explain or correct in Arabic): "+M[lv]+"\n"}
  var RX=/\[\[\s*REC\s*:([\s\S]*?)\]\]/i;
  var _f=window.fetch;if(typeof _f!=="function")return;
  window.fetch=function(input,init){
    var mine=false;
    try{var url=typeof input==="string"?input:(input&&input.url)||"";
      if(/generativelanguage\.googleapis\.com\/.*:generateContent/.test(url)&&init&&typeof init.body==="string"&&init.body.indexOf("system_instruction")>-1){
        var b=JSON.parse(init.body),gc=b.generationConfig||{};
        if(!gc.responseModalities&&b.system_instruction&&b.system_instruction.parts&&b.system_instruction.parts[0]&&typeof b.system_instruction.parts[0].text==="string"&&b.system_instruction.parts[0].text.indexOf("PROFESSIONAL ENGLISH TEACHER MODE")<0){
          b.system_instruction.parts[0].text+=TEACH+recCtx();try{var lm=/level\s*=\s*([ABC][12])/i.exec(getRec()||""),lvx=lm?lm[1].toUpperCase():"A2";if(lvx!=="A1"&&lvx!=="A2"&&b.contents&&b.contents.length){var lu=b.contents[b.contents.length-1];if(lu&&lu.role==="user"&&lu.parts&&lu.parts.length){var lp=lu.parts[lu.parts.length-1];if(typeof lp.text==="string")lp.text+="\n\n[note for Farida, not from Karim: if this is an English lesson or practice, Karim is "+lvx+" — "+(lvx==="B1"?"reply about half in easy English and half in Arabic (Arabic only for hard ideas and grammar rules).":lvx==="B2"?"reply mostly in English; Arabic only for a genuinely hard rule.":"reply in English only.")+"]"}}}catch(e){}gc.maxOutputTokens=Math.max(gc.maxOutputTokens||0,1800);b.generationConfig=gc;
          init=Object.assign({},init,{body:JSON.stringify(b)});mine=true}}}catch(e){}
    var p=_f.call(this,input,init);if(!mine)return p;
    return p.then(function(resp){if(!resp||!resp.ok)return resp;
      return resp.clone().json().then(function(j){var changed=false;
        ((j.candidates||[])).forEach(function(c){((c.content||{}).parts||[]).forEach(function(pt){if(typeof pt.text==="string"&&/\[\[\s*REC/i.test(pt.text)){var m=RX.exec(pt.text);if(m)setRec(m[1]);pt.text=pt.text.replace(/\[\[\s*REC[\s\S]*?(\]\]|$)/gi,"").replace(/\s+$/,"");changed=true}})});
        if(!changed)return resp;var h=new Headers(resp.headers);h.delete("content-length");return new Response(JSON.stringify(j),{status:resp.status,statusText:resp.statusText,headers:h})}).catch(function(){return resp})})};
})();

/* المكتبة: رفوف كتب وقصص، قارئ جوه المخطط، وكل الكتب بتتحفظ على الجهاز للقراءة من غير نت */
(function(){
  if(window.__vpLib)return;window.__vpLib=1;
  var RAW="https://raw.githubusercontent.com/standardebooks/",CN="rt-books",CK=new URL("lib-store/",location.href).href,ORIG="books/orig.json",VER=1;
  var P="beatrix-potter_short-fiction";
  function pot(f,t,a){return{id:"bp-"+f.replace("the-tale-of-",""),repo:P,only:[f],title:t,ar:a,author:"Beatrix Potter",shelf:"pic",lvl:"A2–B1",lang:"en",imgs:"auto"}}
  function se(id,repo,t,a,au,sh,lv,x){var o={id:id,repo:repo,title:t,ar:a,author:au,shelf:sh,lvl:lv,lang:"en"};for(var k in x||{})o[k]=x[k];return o}
  var CAT=[
    pot("the-tale-of-peter-rabbit","The Tale of Peter Rabbit","حكاية الأرنب بيتر"),pot("the-tale-of-benjamin-bunny","The Tale of Benjamin Bunny","حكاية الأرنب بنيامين"),
    pot("the-tale-of-squirrel-nutkin","The Tale of Squirrel Nutkin","السنجاب نَتكين"),pot("the-tale-of-jemima-puddle-duck","The Tale of Jemima Puddle-Duck","البطة جيميما"),
    pot("the-tale-of-tom-kitten","The Tale of Tom Kitten","القطة الصغيرة توم"),pot("the-tale-of-two-bad-mice","The Tale of Two Bad Mice","الفأرين الشقيين"),
    pot("the-tale-of-mr-jeremy-fisher","The Tale of Mr. Jeremy Fisher","الضفدع جيريمي"),pot("the-tale-of-the-flopsy-bunnies","The Tale of the Flopsy Bunnies","أرانب فلوبسي"),
    pot("the-tale-of-johnny-town-mouse","The Tale of Johnny Town-Mouse","فأر المدينة جوني"),pot("the-tale-of-mrs-tiggy-winkle","The Tale of Mrs. Tiggy-Winkle","القنفذة تيجي وينكل"),
    se("alice","lewis-carroll_alices-adventures-in-wonderland","Alice's Adventures in Wonderland","أليس في بلاد العجائب","Lewis Carroll","pic","B1",{imgs:"lazy"}),
    se("justso","rudyard-kipling_just-so-stories","Just So Stories","حكايات كده وبس","Rudyard Kipling","pic","B1–B2",{imgs:"lazy"}),
    se("aesop","aesop_fables_v-s-vernon-jones","Aesop's Fables","حكايات إيسوب","Aesop","kids","A2–B1",{split:1}),
    se("oz","l-frank-baum_the-wonderful-wizard-of-oz","The Wonderful Wizard of Oz","ساحر أوز العجيب","L. Frank Baum","kids","B1"),
    se("garden","frances-hodgson-burnett_the-secret-garden","The Secret Garden","الحديقة السرية","Frances Hodgson Burnett","kids","B1"),
    se("peterpan","j-m-barrie_peter-and-wendy","Peter Pan","بيتر بان","J. M. Barrie","kids","B1–B2"),
    se("jungle","rudyard-kipling_the-jungle-book","The Jungle Book","كتاب الأدغال","Rudyard Kipling","kids","B1–B2"),
    se("willows","kenneth-grahame_the-wind-in-the-willows","The Wind in the Willows","الريح في الصفصاف","Kenneth Grahame","kids","B2"),
    se("grimm","jacob-grimm_wilhelm-grimm_household-tales_margaret-hunt","Grimms' Fairy Tales","حكايات الأخوين جريم","Brothers Grimm","kids","B1"),
    se("sherlock","arthur-conan-doyle_the-adventures-of-sherlock-holmes","The Adventures of Sherlock Holmes","مغامرات شيرلوك هولمز","Arthur Conan Doyle","novel","B2"),
    se("ohenry","o-henry_short-fiction","O. Henry: 40 Famous Stories","أو. هنري: 40 قصة مشهورة","O. Henry","novel","B2",{pick:["The Gift of the Magi","The Last Leaf","The Ransom of Red Chief","After Twenty Years","A Retrieved Reformation","The Cop and the Anthem","The Furnished Room","Hearts and Hands","The Green Door","Witches’ Loaves","The Skylight Room","A Service of Love","Mammon and the Archer","The Romance of a Busy Broker","The Pendulum","The Third Ingredient","Springtime à la Carte","The Love-Philtre of Ikey Schoenstein","Two Thanksgiving Day Gentlemen","The Duplicity of Hargraves","The Princess and the Puma","A Municipal Report","The Making of a New Yorker","Jeff Peters as a Personal Magnet","The Handbook of Hymen","Compliments of the Season","The Shocks of Doom","Transients in Arcadia","The Brief Debut of Tildy","The Count and the Wedding Guest","One Thousand Dollars","A Chaparral Prince","Ships","A Lickpenny Lover","The Defeat of the City","The Whirligig of Life","The Caliph, Cupid and the Clock","Lost on Dress Parade","The Trimmed Lamp","The Unknown Quantity"]}),
    se("carol","charles-dickens_a-christmas-carol","A Christmas Carol","ترنيمة عيد الميلاد","Charles Dickens","novel","B2"),
    se("jekyll","robert-louis-stevenson_the-strange-case-of-dr-jekyll-and-mr-hyde","Dr. Jekyll and Mr. Hyde","دكتور جيكل ومستر هايد","Robert Louis Stevenson","novel","B2–C1"),
    se("timemachine","h-g-wells_the-time-machine","The Time Machine","آلة الزمن","H. G. Wells","novel","B2"),
    se("callwild","jack-london_the-call-of-the-wild","The Call of the Wild","نداء البرية","Jack London","novel","B2"),
    se("treasure","robert-louis-stevenson_treasure-island","Treasure Island","جزيرة الكنز","Robert Louis Stevenson","novel","B2"),
    se("tomsawyer","mark-twain_the-adventures-of-tom-sawyer","The Adventures of Tom Sawyer","مغامرات توم سوير","Mark Twain","novel","B2"),
    se("gatsby","f-scott-fitzgerald_the-great-gatsby","The Great Gatsby","جاتسبي العظيم","F. Scott Fitzgerald","novel","C1"),
    se("pride","jane-austen_pride-and-prejudice","Pride and Prejudice","كبرياء وتحامل","Jane Austen","novel","C1"),
    se("meditations","marcus-aurelius_meditations_george-long","Meditations","التأملات","Marcus Aurelius","psych","C1"),
    se("epictetus","epictetus_short-works_george-long","The Enchiridion and Short Works","الدليل وأعمال قصيرة","Epictetus","psych","C1"),
    se("pragmatism","william-james_pragmatism","Pragmatism","البراجماتية","William James","psych","C1"),
    se("crowd","gustave-le-bon_the-crowd_t-fisher-unwin-ltd","The Crowd: A Study of the Popular Mind","سيكولوجية الجماهير","Gustave Le Bon","mpsych","C1"),
    se("leisure","thorstein-veblen_the-theory-of-the-leisure-class","The Theory of the Leisure Class","نظرية الطبقة المترفة (الاستهلاك التفاخري)","Thorstein Veblen","mpsych","C1"),
    se("moneygetting","p-t-barnum_the-art-of-money-getting","The Art of Money Getting","فن كسب المال","P. T. Barnum","mkt","B2"),
    se("barnumlife","p-t-barnum_struggles-and-triumphs","Struggles and Triumphs","كفاح وانتصارات: سيرة أشهر مسوّق","P. T. Barnum","mkt","C1"),
    se("artofwar","sun-tzu_the-art-of-war_lionel-giles","The Art of War","فن الحرب (استراتيجية)","Sun Tzu","mkt","B2"),
    se("franklin","benjamin-franklin_the-autobiography-of-benjamin-franklin","The Autobiography of Benjamin Franklin","السيرة الذاتية لبنجامين فرانكلين","Benjamin Franklin","mkt","B2")
  ];
  var SHELVES=[["eng","📗","تعلّم الإنجليزي","قصص بالمستويات، جرامر، نطق، ومواقف حقيقية"],["pic","🎨","قصص مرسومة","قصص إنجليزي بالصور، للصغار والكبار"],["kids","🧸","قصص وحكايات","حكايات إنجليزي كلاسيكية سهلة نسبيًا"],["novel","📚","روايات وقصص للكبار","روايات إنجليزي أصلية بلغتها"],["design","✏️","مكتبة الجرافيك ديزاين","كل أقسام التصميم، من الأساسيات لحد الآرت دايركشن"],["psych","🧠","علم النفس","العقل والعادات والتحيزات والتعامل مع الناس"],["mpsych","🎯","علم نفس التسويق","العميل بيفكر ويقرر إزاي، والإقناع، والتصميم اللي بيأثر"],["mkt","📈","التسويق والماركتنج","أساسيات، ديجيتال، كوبي رايتنج، براند، وتسويق الخدمات"]];
  var SKIP={titlepage:1,imprint:1,colophon:1,uncopyright:1,loi:1,halftitlepage:1,toc:1,endnotes:1};
  var KEEP={p:1,h1:1,h2:1,h3:1,h4:1,h5:1,h6:1,blockquote:1,em:1,i:1,b:1,strong:1,br:1,hr:1,figure:1,figcaption:1,ol:1,ul:1,li:1,table:1,thead:1,tbody:1,tr:1,td:1,th:1,sup:1,sub:1,small:1,cite:1,abbr:1,pre:1,code:1,dl:1,dt:1,dd:1};
  var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
  var ORIGS=[],META={},have={},busy=false,dlDone=0,dlTotal=0,dlErr=0,cacheP=null,EXTRA={},riLeft=0,riTot=0;
  function hs(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h.toString(36)}
  function riKey(u){return "r/"+hs(u)+".jpg"}
  function riAll(){var out=[],seen={};ORIGS.forEach(function(b){(b.full.chapters||[]).forEach(function(c){var re=/data-ri="([^"]+)"/g,m;while((m=re.exec(c.h))){var u=m[1].replace(/&amp;/g,"&");if(!seen[u]){seen[u]=1;out.push(u)}}})});for(var id in EXTRA)(EXTRA[id]||[]).forEach(function(e){if(!seen[e[2]]){seen[e[2]]=1;out.push(e[2])}});return out}
  async function loadExtra(){var o=await cGet("ill.json");if(o)EXTRA=o;try{var r=await fetch("books/ill.json",{cache:"no-cache"});if(r.ok){var j=await r.json();await cPut("ill.json",JSON.stringify(j));EXTRA=j}}catch(e){}}
  async function ensureRi(){var L=riAll();riTot=L.length;var miss=[];for(var i=0;i<L.length;i++)if(!(await cHas(riKey(L[i]))))miss.push(L[i]);riLeft=miss.length;if(window.__vpLibTick)window.__vpLibTick();for(i=0;i<miss.length;i++){if(!navigator.onLine)break;try{var bl=await convImg(miss[i]);await cPut(riKey(miss[i]),bl,"image/jpeg")}catch(e){}riLeft--;if(i%4===3&&window.__vpLibTick)window.__vpLibTick()}riLeft=0}
  function cache(){if(!cacheP)cacheP=caches.open(CN);return cacheP}
  async function cGet(k,type){try{var c=await cache(),r=await c.match(CK+k);if(!r)return null;return type==="blob"?await r.blob():await r.json()}catch(e){return null}}
  async function cPut(k,body,ct){var c=await cache();await c.put(CK+k,new Response(body,{headers:{"Content-Type":ct||"application/json"}}))}
  async function cHas(k){try{var c=await cache();return !!(await c.match(CK+k))}catch(e){return false}}
  async function txt(u){var r=await fetch(u,{cache:"no-store"});if(!r.ok)throw new Error(r.status+" "+u);return r.text()}
  function px(s,t){return new DOMParser().parseFromString(s,t||"application/xhtml+xml")}
  function norm(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’'"“”]/g,"").replace(/\s+/g," ").trim()}
  var ROM=/^(part|book|chapter|stave)?\s*[ivxlc\d]+\.?$/i;
  function pickTitle(cands,b,fb){var c=cands.filter(function(x){return norm(x)!==norm(b.title)});if(!c.length)c=cands;var nr=c.filter(function(x){return !ROM.test(x.trim())});var t=(nr.length?nr[nr.length-1]:c[c.length-1])||fb;t=t.replace(/^([IVXLC]+)\s*:\s*/,"$1. ").replace(/\s+:\s+/,": ");if(/^[IVXLC]+$/.test(t))t="Chapter "+t;return t}
  function clean(doc,imgs){var out=document.createElement("div");
    function walk(n,par){var kids=Array.prototype.slice.call(n.childNodes);for(var i=0;i<kids.length;i++){var c=kids[i];if(c.nodeType===3){par.appendChild(document.createTextNode(c.nodeValue));continue}if(c.nodeType!==1)continue;
      var tag=(c.localName||"").toLowerCase(),et=c.getAttribute("epub:type")||"";
      if(tag==="script"||tag==="style")continue;
      if(tag==="a"&&/noteref/.test(et))continue;
      if(tag==="img"){var fn=(c.getAttribute("src")||"").split("/").pop();if(!fn||/^cover/.test(fn))continue;imgs.push(fn);var im=document.createElement("img");im.setAttribute("data-li",fn);im.setAttribute("alt",c.getAttribute("alt")||"");par.appendChild(im);continue}
      var verse=/z3998:(poem|verse|song|hymn)/.test(et);
      if(KEEP[tag]||(verse&&(tag==="div"||tag==="section"||tag==="article"))){var e=document.createElement(KEEP[tag]?tag:"div");if(verse)e.className="verse";if((tag==="td"||tag==="th")&&c.getAttribute("colspan"))e.setAttribute("colspan",c.getAttribute("colspan"));walk(c,e);par.appendChild(e)}else walk(c,par)}}
    var body=doc.getElementsByTagName("body")[0]||doc.documentElement;walk(body,out);return out.innerHTML.replace(/\s+/g," ").trim()}
  async function importSE(b){
    var base=RAW+b.repo+"/master/src/epub/";
    var opf=px(await txt(base+"content.opf"),"application/xml"),man={};
    Array.prototype.forEach.call(opf.getElementsByTagName("item"),function(i){man[i.getAttribute("id")]=i.getAttribute("href")});
    var spine=Array.prototype.map.call(opf.getElementsByTagName("itemref"),function(i){return man[i.getAttribute("idref")]}).filter(Boolean);
    var toc={};try{var td=px(await txt(base+"toc.xhtml")),nav=td.getElementsByTagName("nav")[0];Array.prototype.forEach.call(nav.getElementsByTagName("a"),function(a){var f=(a.getAttribute("href")||"").split("#")[0].split("/").pop();(toc[f]=toc[f]||[]).push(a.textContent.replace(/\s+/g," ").trim())})}catch(e){}
    var files=spine.filter(function(h){var n=h.split("/").pop().replace(/\.xhtml$/,"");if(SKIP[n])return false;if(b.only)return b.only.indexOf(n)>-1;return true});
    if(b.pick){var want=b.pick.map(norm),byT={};files.forEach(function(h){(toc[h.split("/").pop()]||[]).forEach(function(t){byT[norm(t)]=h})});files=want.map(function(w){return byT[w]}).filter(Boolean)}
    var chapters=[],imgs=[];
    for(var i=0;i<files.length;i++){var h=files[i],doc=px(await txt(base+h)),html=clean(doc,imgs);
      if(html.replace(/<[^>]+>/g,"").trim().length<3&&html.indexOf("<img")<0)continue;
      var fn=h.split("/").pop(),t=pickTitle(toc[fn]||[],b,fn.replace(/\.xhtml$/,"").replace(/-/g," "));
      if(b.only)t=b.title;
      if(b.split&&/<h2>/.test(html)&&html.split("<h2>").length>3){html.split(/(?=<h2>)/).forEach(function(p){p=p.trim();if(!p)return;var m=/<h2>(.*?)<\/h2>/.exec(p);chapters.push({t:m?m[1].replace(/<[^>]+>/g,""):t,h:p})});continue}
      chapters.push({t:t,h:html});onTick()}
    var bk={id:b.id,title:b.title,ar:b.ar,author:b.author,shelf:b.shelf,lvl:b.lvl,lang:"en",chapters:chapters,imgs:imgs,v:VER};
    await cPut("b/"+b.id+".json",JSON.stringify(bk));return bk}
  function loadImg(u){return new Promise(function(res,rej){var i=new Image();i.onload=function(){res(i)};i.onerror=rej;i.src=u})}
  async function convImg(url){var r=await fetch(url);if(!r.ok)throw new Error(r.status);var bl=await r.blob(),img,ou=null;
    if(/\.svg$/i.test(url)||/svg/.test(bl.type)){ou=URL.createObjectURL(new Blob([await bl.text()],{type:"image/svg+xml"}));img=await loadImg(ou)}else{try{img=await createImageBitmap(bl)}catch(e){ou=URL.createObjectURL(bl);img=await loadImg(ou)}}
    var iw=img.naturalWidth||img.width||600,ih=img.naturalHeight||img.height||800,w=Math.min(640,iw),h=Math.round(ih*w/iw);
    var c=document.createElement("canvas");c.width=w;c.height=h;var x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,w,h);x.drawImage(img,0,0,w,h);if(ou)URL.revokeObjectURL(ou);
    return await new Promise(function(res){c.toBlob(res,"image/jpeg",.74)})}
  async function ensureImgs(b,bk,cb){var m=META[b.id]||b;if(!bk||!bk.imgs||!bk.imgs.length)return true;var ok=true;
    for(var i=0;i<bk.imgs.length;i++){var k="i/"+b.id+"/"+bk.imgs[i]+".jpg";if(await cHas(k))continue;if(!navigator.onLine){ok=false;break}
      try{var bl=await convImg(RAW+m.repo+"/master/src/epub/images/"+bk.imgs[i]);await cPut(k,bl,"image/jpeg")}catch(e){ok=false}if(cb)cb(i+1,bk.imgs.length)}
    if(ok)await cPut("ok/"+b.id,"1","text/plain");return ok}
  async function getBook(id,net){var m=META[id];if(!m)return null;
    if(m.src==="orig")return m.full;
    var bk=await cGet("b/"+id+".json");if(bk&&bk.v===VER)return bk;
    if(!net||!navigator.onLine)return null;bk=await importSE(m);have[id]=true;return bk}
  async function loadOrig(){var o=await cGet("orig.json");if(o)setOrig(o);
    try{var r=await fetch(ORIG,{cache:"no-cache"});if(r.ok){var j=await r.json();await cPut("orig.json",JSON.stringify(j));setOrig(j)}}catch(e){}}
  function setOrig(arr){ORIGS=arr.map(function(b){return{id:b.id,title:b.title,ar:b.ar,author:b.author,shelf:b.shelf,lvl:b.lvl,lang:b.lang,src:"orig",n:b.chapters.length,full:b}});ORIGS.forEach(function(b){META[b.id]=b;have[b.id]=true});if(window.__vpLibRender)window.__vpLibRender()}
  CAT.forEach(function(b){META[b.id]=b});
  async function scanHave(){for(var i=0;i<CAT.length;i++){var b=CAT[i];var bk=await cGet("b/"+b.id+".json");if(bk&&bk.v===VER){b.n=bk.chapters.length;have[b.id]=(b.imgs&&!(await cHas("ok/"+b.id)))?"part":true}else have[b.id]=false}}
  var onTick=function(){};
  async function downloadAll(){if(busy||!navigator.onLine)return;busy=true;try{try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
    var i,b,bk;onTick();
    for(i=0;i<CAT.length;i++){b=CAT[i];if(have[b.id])continue;if(!navigator.onLine)break;try{bk=await getBook(b.id,true);b.n=bk.chapters.length;have[b.id]=b.imgs?"part":true}catch(e){have[b.id]=false}onTick()}
    var ord=CAT.filter(function(x){return x.imgs==="auto"}).concat(CAT.filter(function(x){return x.imgs==="lazy"}));
    for(i=0;i<ord.length;i++){b=ord[i];if(have[b.id]!=="part")continue;if(!navigator.onLine)break;try{bk=await getBook(b.id,false);if(bk&&await ensureImgs(b,bk))have[b.id]=true}catch(e){}onTick()}
    try{await loadExtra();await ensureRi()}catch(e){}
  }finally{busy=false;onTick()}}

  function boot(){
    var host=document.getElementById("vpHost");if(!host||!host.shadowRoot||typeof S==="undefined")return setTimeout(boot,300);
    var R=host.shadowRoot,app=R.querySelector(".app"),nav=R.querySelector(".nav"),pn=R.getElementById("pn");if(!app||!nav||!pn)return setTimeout(boot,300);
    var en=function(){return host.getAttribute("lang")==="en"},T=function(a,b){return en()?b:a};
    function st(){if(!S.vp)S.vp={};if(!S.vp.lib)S.vp.lib={p:{}};if(!S.vp.lib.p)S.vp.lib.p={};return S.vp.lib}
    var svT=0;function sv(){clearTimeout(svT);svT=setTimeout(function(){try{save()}catch(e){}},1500)}
    var BOOKI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2"/><path d="M19 17v4H6a2 2 0 0 1 0-4"/><path d="M9 7h6M9 11h4"/></svg>';
    var s=document.createElement("style");
    s.textContent=".lbTop{display:flex;gap:8px;align-items:center;margin:0 18px 6px}.lbTop input{flex:1;min-height:42px;border-radius:99px;border:1px solid var(--line);background:var(--card);color:var(--ink);padding:0 16px;font:inherit;font-size:14px}"+
      ".lbSt{margin:8px 18px;padding:12px 14px;border-radius:18px;background:var(--card);font-size:13px;display:flex;flex-direction:column;gap:7px}.lbSt .bar{height:6px;border-radius:9px;background:var(--card2);overflow:hidden}.lbSt .bar i{display:block;height:100%;background:var(--acc);border-radius:9px;transition:width .4s}.lbSt.ok{flex-direction:row;align-items:center;gap:8px}"+
      ".lbSh{margin:18px 0 4px}.lbSh h2{font-size:17px;margin:0 18px 2px;display:flex;gap:7px;align-items:center}.lbSh .mute{margin:0 18px}"+
      ".lbRow{display:flex;gap:14px;overflow-x:auto;padding:14px 18px 16px;scroll-snap-type:x proximity;scrollbar-width:none;position:relative}.lbRow::-webkit-scrollbar{display:none}"+
      ".lbShelf{position:relative}.lbShelf:after{content:'';position:absolute;left:12px;right:12px;bottom:8px;height:8px;border-radius:4px;background:linear-gradient(var(--card2),color-mix(in srgb,var(--card2) 70%,#000 12%));box-shadow:0 6px 12px -6px rgba(0,0,0,.35);pointer-events:none}"+
      ".bk{flex:0 0 auto;width:112px;scroll-snap-align:start;text-align:start;background:none;border:0;padding:0;color:var(--ink);font:inherit;cursor:pointer;position:relative;z-index:1}"+
      ".cv{position:relative;width:112px;height:160px;border-radius:4px 10px 10px 4px;overflow:hidden;box-shadow:0 10px 18px -10px rgba(0,0,0,.55),inset 5px 0 0 rgba(0,0,0,.18),inset 7px 0 0 rgba(255,255,255,.08);color:#fff;display:flex;flex-direction:column;justify-content:space-between;padding:30px 10px 10px 14px;transition:transform .25s}.bk:active .cv{transform:translateY(-4px) rotate(-1deg)}"+
      ".cv b{font-size:13.5px;line-height:1.25;font-weight:700;display:-webkit-box;-webkit-line-clamp:5;-webkit-box-orient:vertical;overflow:hidden}.cv.en b{font-family:Georgia,'Times New Roman',serif;font-size:14px}.cv small{font-size:10.5px;opacity:.85;line-height:1.25}.cv .lv{position:absolute;top:8px;inset-inline-end:8px;font-size:9.5px;font-weight:700;background:rgba(255,255,255,.2);padding:2px 6px;border-radius:9px}.cv .ln{height:2px;width:34px;background:rgba(255,255,255,.55);margin:6px 0 0}"+
      ".cv .pg{position:absolute;left:0;right:0;bottom:0;height:4px;background:rgba(0,0,0,.25)}.cv .pg i{display:block;height:100%;background:#fff}.cv .cl{position:absolute;bottom:8px;inset-inline-end:8px;font-size:13px;opacity:.9}"+
      ".bk .tt{font-size:12px;margin-top:9px;line-height:1.3;color:var(--mute);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.bk.off .cv{filter:grayscale(.6) brightness(.85)}"+
      ".lbEmpty{margin:24px 18px;text-align:center;color:var(--mute)}@media (min-width:900px){.lbTop,.lbSt{margin-inline:28px}.lbSh h2,.lbSh .mute{margin-inline:28px}.lbRow{padding-inline:28px}}";
    R.appendChild(s);
    var sec=document.createElement("section");sec.className="page";sec.id="p-lib";
    sec.innerHTML='<div class="hd"><div><h1>'+T("المكتبة","Library")+'</h1><div class="mute sm">'+T("اختار كتاب واقرا جوه المخطط، حتى والنت مقفول","Pick a book and read inside the planner, even offline")+'</div></div></div>'+
      '<div class="lbTop"><input id="lbQ" type="search" placeholder="'+T("دوّر على كتاب أو قصة…","Search books…")+'"></div><div id="lbSt"></div><div id="lbBody"></div>';
    app.insertBefore(sec,nav);
    var $=function(i){return R.getElementById(i)};
    var COLS=["#3d6b45","#8c5a3c","#2f5d7c","#6f4f87","#a37728","#4d6d68","#9a4650","#545b8c","#7a6a3a","#365e57"];
    function col(id){var h=0;for(var i=0;i<id.length;i++)h=(h*31+id.charCodeAt(i))>>>0;return COLS[h%COLS.length]}
    function pct(id){var p=st().p[id],m=META[id];if(!p||!m)return 0;var n=p.n||m.n||1;return Math.min(100,Math.round((p.c+(p.f||0))/n*100))}
    function card(m){var ttl=m.lang==="en"?m.title:m.ar,sub=m.lang==="en"?m.ar:m.title;var p=pct(m.id),off=!have[m.id]&&!navigator.onLine;
      return '<button class="bk'+(off?" off":"")+'" data-lbo="'+m.id+'"><div class="cv'+(m.lang==="en"?" en":"")+'" style="background:linear-gradient(160deg,'+col(m.id)+','+col(m.id)+'cc 60%,#0000004d)'+(m.lang==="en"?';direction:ltr;text-align:left':'')+'"><span class="lv">'+esc(m.lvl||"")+'</span><div><b>'+esc(ttl)+'</b><div class="ln"></div></div><small>'+esc(m.author||"")+'</small>'+(p?'<span class="pg"><i style="width:'+p+'%"></i></span>':'')+(!have[m.id]?'<span class="cl">☁︎</span>':'')+'</div><div class="tt">'+esc(sub||"")+'</div></button>'}
    function all(){return ORIGS.concat(CAT)}
    function render(){var q=norm($("lbQ").value),list=all().filter(function(m){return !q||norm(m.title+" "+m.ar+" "+(m.author||"")).indexOf(q)>-1}),h="";
      var lib=st(),recent=Object.keys(lib.p).filter(function(id){return META[id]&&pct(id)<100}).sort(function(a,b){return(lib.p[b].d||0)-(lib.p[a].d||0)}).slice(0,8);
      if(!q&&recent.length)h+='<div class="lbSh"><h2>🔖 '+T("كمّل القراية","Continue reading")+'</h2><div class="lbShelf"><div class="lbRow">'+recent.map(function(id){return card(META[id])}).join("")+'</div></div></div>';
      SHELVES.forEach(function(sh){var bs=list.filter(function(m){return m.shelf===sh[0]});if(!bs.length)return;
        h+='<div class="lbSh"><h2>'+sh[1]+' '+T(sh[2],sh[2])+' <span class="mute sm">('+bs.length+')</span></h2><div class="mute sm">'+sh[3]+'</div><div class="lbShelf"><div class="lbRow">'+bs.map(card).join("")+'</div></div></div>'});
      if(!h)h='<div class="lbEmpty">'+T("مفيش كتاب بالاسم ده","No book found")+'</div>';
      $("lbBody").innerHTML=h;tick()}
    window.__vpLibRender=function(){if(sec.classList.contains("on"))render()};
    window.__vpLibTick=function(){tick()};function tick(){var el=$("lbSt");if(!el)return;if(busy&&riLeft>0&&navigator.onLine){el.className="lbSt";el.innerHTML='<div>🖼️ '+T("بحفظ الصور التوضيحية للكتب عشان تتشاف من غير نت…","Saving book illustrations for offline reading…")+'</div><div class="bar"><i style="width:'+Math.round((riTot-riLeft)/Math.max(1,riTot)*100)+'%"></i></div><div class="mute sm">'+(riTot-riLeft)+" / "+riTot+" · "+T("سيب المخطط مفتوح شوية","keep the planner open a bit")+'</div>';return}var tot=CAT.length+ORIGS.length,full=ORIGS.length+CAT.filter(function(b){return have[b.id]===true}).length,txt=ORIGS.length+CAT.filter(function(b){return !!have[b.id]}).length;
      if(full>=tot){el.className="lbSt ok";el.innerHTML='<span>✅</span><span>'+T("كل الكتب ("+tot+") محفوظة على الجهاز وتتقري من غير نت.","All "+tot+" books are saved for offline reading.")+'</span>';return}
      el.className="lbSt";var on=navigator.onLine;
      el.innerHTML='<div>'+(on?"📥 "+(busy?(txt<tot?T("بحفظ الكتب على الجهاز عشان تتقري من غير نت…","Saving books for offline reading…"):T("الكتب اتحفظت، وبحفظ صور القصص المرسومة…","Books saved, now saving the story pictures…")):T("فيه كتب لسه ما اتحفظتش","Some books aren't saved yet")):"📴 "+T("النت مقفول. الكتب المحفوظة ("+txt+") تتقري عادي، واللي عليها ☁︎ محتاجة تفتح النت مرة.","Offline. Saved books ("+txt+") open normally; ☁︎ ones need internet once."))+'</div><div class="bar"><i style="width:'+Math.round((txt+full)/(2*tot)*100)+'%"></i></div><div class="mute sm">'+T("جاهز بالكامل: ","Fully ready: ")+full+" / "+tot+(on&&busy?" · "+T("سيب المخطط مفتوح شوية","keep the planner open a bit"):"")+'</div>'}
    onTick=function(){tick();if(sec.classList.contains("on")&&!busy)render()};
    $("lbQ").addEventListener("input",render);
    var inited=false;
    new MutationObserver(function(){if(sec.classList.contains("on")){render();if(!inited){inited=true;scanHave().then(function(){render();downloadAll()})}else downloadAll()}}).observe(sec,{attributes:true,attributeFilter:["class"]});
    window.addEventListener("online",function(){tick();if(inited)downloadAll()});window.addEventListener("offline",tick);
    R.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-lbo]");if(!b)return;e.stopPropagation();openBook(b.dataset.lbo)},true);
    new MutationObserver(function(){var tl=pn.querySelector(".tiles");if(!tl||tl.querySelector('[data-go="lib"]'))return;var b=document.createElement("button");b.dataset.go="lib";b.innerHTML=BOOKI+"<b>"+T("المكتبة","Library")+"</b><span class=\"mute sm\">"+T("قصص وكتب، من غير نت","Books & stories, offline")+"</span>";tl.insertBefore(b,tl.firstChild)}).observe(pn,{childList:true});

    /* ---------- القارئ ---------- */
    var RD=null,cur=null,ci=0,urls=[],fs=+(localStorage.getItem("vp-lib-fs")||18);
    function theme(){var cs=getComputedStyle(host),g=function(v,d){return(cs.getPropertyValue(v)||"").trim()||d};var dk=document.documentElement.getAttribute("data-theme")==="dark";
      return{bg:g("--bg",dk?"#14161a":"#eef2e6"),card:g("--card",dk?"#1d2026":"#f8faf3"),card2:g("--card2","#e7eedd"),ink:g("--ink",dk?"#eee":"#25301f"),mute:g("--mute","#626b59"),acc:g("--acc","#3d6b45"),line:g("--line","rgba(0,0,0,.1)"),dk:dk}}
    function mk(){if(RD)return RD;RD=document.createElement("div");RD.id="vpRd";RD.hidden=true;
      var st2=document.createElement("style");st2.textContent="#vpRd{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;background:var(--rbg);color:var(--rink);font-family:inherit}#vpRd[hidden]{display:none}"+
        "#vpRd .rh{display:flex;align-items:center;gap:6px;padding:calc(env(safe-area-inset-top) + 8px) 10px 8px;background:var(--rbg);border-bottom:1px solid var(--rline)}#vpRd .rh .ti{flex:1;min-width:0;text-align:center}#vpRd .rh .ti b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#vpRd .rh .ti span{display:block;font-size:11.5px;color:var(--rmute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"+
        "#vpRd button.ic{width:40px;height:40px;border-radius:99px;border:0;background:var(--rcard);color:var(--rink);font-size:16px;display:grid;place-items:center;cursor:pointer;flex:0 0 auto}#vpRd button.ic.on{background:var(--racc);color:#fff}"+
        "#vpRd .rs{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}#vpRd .rc{max-width:700px;margin:0 auto;padding:22px 22px 40px;font-size:var(--rfs);line-height:1.75;word-wrap:break-word}"+
        "#vpRd .rc.en{font-family:Georgia,'Times New Roman',serif;direction:ltr;text-align:left;line-height:1.7}#vpRd .rc.ar{direction:rtl;text-align:right}"+
        "#vpRd .rc h1,#vpRd .rc h2,#vpRd .rc h3,#vpRd .rc h4{line-height:1.3;margin:1.2em 0 .5em;font-family:inherit}#vpRd .rc h2{font-size:1.4em}#vpRd .rc h3{font-size:1.15em}#vpRd .rc p{margin:0 0 .9em}"+
        "#vpRd .rc img{display:block;max-width:100%;height:auto;margin:16px auto;border-radius:10px;background:#fff;min-height:40px}#vpRd .rc figure{margin:16px 0}#vpRd .rc figcaption{font-size:.85em;color:var(--rmute);text-align:center}#vpRd .rc figcaption small{display:block;font-size:.78em;opacity:.75;margin-top:3px;direction:ltr}#vpRd .rc figure img{margin-bottom:6px}"+
        "#vpRd .rc blockquote{margin:1em 0;padding:.2em 1em;border-inline-start:3px solid var(--racc);background:var(--rcard);border-radius:8px}#vpRd .rc .verse{margin:1em 1.2em;font-style:italic}"+
        "#vpRd .rc table{border-collapse:collapse;width:100%;margin:14px 0;font-size:.88em;font-family:inherit}#vpRd .rc td,#vpRd .rc th{border:1px solid var(--rline);padding:7px 9px;text-align:start;vertical-align:top}#vpRd .rc th{background:var(--rcard)}"+
        "#vpRd .rc details{margin:4px 0 14px;padding:8px 12px;border-radius:10px;background:var(--rcard)}#vpRd .rc summary{cursor:pointer;font-weight:700;color:var(--racc)}"+
        "#vpRd .rc .ar{direction:rtl;text-align:right;font-family:system-ui,-apple-system,'Segoe UI',Tahoma,sans-serif;background:var(--rcard);border-radius:12px;padding:12px 14px;margin:14px 0;font-size:.92em;line-height:1.8}"+
        "#vpRd .rc pre{white-space:pre-wrap;background:var(--rcard);padding:10px;border-radius:8px;font-size:.85em}#vpRd .rc code{font-size:.9em}#vpRd .rc hr{border:0;border-top:1px solid var(--rline);margin:2em 0}"+
        "#vpRd .rf{display:flex;gap:10px;justify-content:space-between;align-items:center;max-width:700px;margin:0 auto;padding:6px 22px calc(env(safe-area-inset-bottom) + 30px)}#vpRd .rf button{min-height:44px;padding:0 18px;border-radius:99px;border:0;background:var(--rcard);color:var(--rink);font:inherit;font-weight:600;cursor:pointer}#vpRd .rf button.pri{background:var(--racc);color:#fff}#vpRd .rf button[disabled]{opacity:.35}#vpRd .rf span{font-size:12px;color:var(--rmute)}"+
        "#vpRd .toc{position:absolute;inset:0;top:auto;max-height:75%;background:var(--rbg);border-radius:20px 20px 0 0;box-shadow:0 -10px 40px rgba(0,0,0,.3);display:flex;flex-direction:column;transform:translateY(105%);transition:transform .3s}#vpRd .toc.on{transform:none}#vpRd .toc h3{margin:16px 18px 8px;font-size:16px}#vpRd .toc .tl{overflow-y:auto;padding:0 10px 30px}#vpRd .toc button{display:flex;gap:10px;width:100%;text-align:start;padding:11px 10px;border:0;background:none;color:var(--rink);font:inherit;font-size:14px;border-radius:10px;cursor:pointer}#vpRd .toc button.on{background:var(--rcard);font-weight:700}#vpRd .toc button i{color:var(--rmute);font-style:normal;min-width:24px}"+
        "#vpRd .sel{position:fixed;z-index:2;left:50%;bottom:calc(env(safe-area-inset-bottom) + 18px);transform:translateX(-50%);display:none;gap:6px;background:var(--rink);color:var(--rbg);padding:6px;border-radius:99px;box-shadow:0 8px 24px rgba(0,0,0,.3)}#vpRd .sel.on{display:flex}#vpRd .sel button{border:0;background:none;color:inherit;font:inherit;font-size:13px;font-weight:600;padding:8px 12px;border-radius:99px;cursor:pointer;white-space:nowrap}"+
        "#vpRd .wt{position:fixed;z-index:3;padding:6px 12px;border-radius:10px;background:var(--rink);color:var(--rbg);font-size:14px;font-family:Georgia,serif;pointer-events:none;transform:translate(-50%,-130%);opacity:0;transition:opacity .2s}#vpRd .wt.on{opacity:1}"+
        "#vpRd .rd-p{background:color-mix(in srgb,var(--racc) 18%,transparent);border-radius:6px}#vpRd .ld{padding:60px 20px;text-align:center;color:var(--rmute)}";
      document.head.appendChild(st2);
      RD.innerHTML='<div class="rh"><button class="ic" data-r="x" aria-label="close">✕</button><div class="ti"><b id="rdT" dir="auto"></b><span id="rdC" dir="auto"></span></div><button class="ic" data-r="spk" aria-label="read aloud">🔊</button><button class="ic" data-r="fs" aria-label="font size">Aa</button><button class="ic" data-r="toc" aria-label="contents">☰</button></div>'+
        '<div class="rs" id="rdS"><div class="rc" id="rdB"></div><div class="rf"><button data-r="prev"></button><span id="rdN"></span><button class="pri" data-r="next"></button></div></div>'+
        '<div class="toc" id="rdToc"><h3>'+T("الفهرس","Contents")+'</h3><div class="tl" id="rdTl"></div></div><div class="sel" id="rdSel"><button data-r="say">🔊 '+T("اسمعها","Listen")+'</button><button data-r="ask">🙋 '+T("اسأل فريدة","Ask Farida")+'</button></div><div class="wt" id="rdW"></div>';
      document.body.appendChild(RD);
      RD.addEventListener("click",onRd);
      RD.querySelector("#rdS").addEventListener("scroll",function(){if(cur)savePos()},{passive:true});
      document.addEventListener("selectionchange",function(){if(RD.hidden)return;var t=selTxt();RD.querySelector("#rdSel").classList.toggle("on",t.length>1)});
      document.addEventListener("keydown",function(e){if(!RD.hidden&&e.key==="Escape")close()});
      window.addEventListener("popstate",function(){if(!RD.hidden&&history.state!=="vpRd")close(true)});
      return RD}
    function colors(){var t=theme();RD.style.setProperty("--rbg",t.bg);RD.style.setProperty("--rcard",t.card);RD.style.setProperty("--rink",t.ink);RD.style.setProperty("--rmute",t.mute);RD.style.setProperty("--racc",t.acc);RD.style.setProperty("--rline",t.line);RD.style.setProperty("--rfs",fs+"px")}
    function selTxt(){try{var s=getSelection();if(!s||!s.rangeCount)return"";var n=s.anchorNode;if(!n||!RD.contains(n))return"";return String(s).trim()}catch(e){return""}}
    var posT=0;function savePos(){clearTimeout(posT);posT=setTimeout(function(){if(!cur)return;var sc=RD.querySelector("#rdS"),mx=Math.max(1,sc.scrollHeight-sc.clientHeight);var lib=st();lib.p[cur.id]={c:ci,f:Math.min(1,Math.round(sc.scrollTop/mx*1000)/1000),n:cur.chapters.length,d:Date.now()};sv()},400)}
    function toast(m){var w=R.getElementById("lbToast");if(!w){w=document.createElement("div");w.id="lbToast";w.style.cssText="position:fixed;left:50%;bottom:110px;transform:translateX(-50%);background:var(--pill);color:var(--pillInk);padding:10px 16px;border-radius:14px;font-size:13px;z-index:50;max-width:86vw;text-align:center;transition:opacity .3s";R.appendChild(w)}w.textContent=m;w.style.opacity="1";clearTimeout(w._t);w._t=setTimeout(function(){w.style.opacity="0"},2800)}
    async function openBook(id){var m=META[id];if(!m)return;mk();colors();RD.hidden=false;try{history.pushState("vpRd","")}catch(e){}
      RD.querySelector("#rdT").textContent=m.lang==="en"?m.title:m.ar;RD.querySelector("#rdC").textContent="";var B=RD.querySelector("#rdB");B.className="rc";B.innerHTML='<div class="ld">'+T("بيفتح الكتاب…","Opening…")+'</div>';RD.querySelector(".rf").style.display="none";
      var bk=null;try{bk=await getBook(id,true)}catch(e){}
      if(!bk){B.innerHTML='<div class="ld">'+(navigator.onLine?T("الكتاب ما فتحش. جرّب تاني كمان شوية.","Couldn't open the book. Try again shortly."):T("الكتاب ده لسه ما اتحملش على الجهاز. افتح النت مرة والمكتبة مفتوحة، وهيتحمل لوحده.","This book isn't saved yet. Open the library once while online and it will download."))+'</div>';return}
      have[id]=have[id]||(m.imgs?"part":true);m.n=bk.chapters.length;cur=bk;cur.lang=m.lang||bk.lang;var p=st().p[id];ci=p?Math.min(p.c,bk.chapters.length-1):0;
      RD.querySelector(".rf").style.display="";show(ci,p?p.f:0);
      if(m.imgs&&navigator.onLine&&!busy&&!(await cHas("ok/"+id))){ensureImgs(m,bk,function(a,b){RD.querySelector("#rdC").textContent=T("بحمّل الصور للقراءة من غير نت ","Saving pictures ")+a+"/"+b}).then(function(){if(cur&&cur.id===id){have[id]=true;RD.querySelector("#rdC").textContent=chTitle();fillImgs()}})}}
    function chTitle(){return cur.chapters.length>1?cur.chapters[ci].t:(cur.lang==="en"?(cur.author||""):"")}
    function show(i,f){stopSpk();urls.forEach(function(u){URL.revokeObjectURL(u)});urls=[];ci=i;var ch=cur.chapters[i],B=RD.querySelector("#rdB");
      B.className="rc "+(cur.lang==="en"?"en":"ar");B.innerHTML=(/^\s*<h[1-3]/.test(ch.h)?"":"<h2>"+esc(ch.t)+"</h2>")+ch.h;addExtra(ch);fillImgs();
      RD.querySelector("#rdC").textContent=chTitle();var n=cur.chapters.length,rtl=cur.lang!=="en";
      var pv=RD.querySelector('[data-r="prev"]'),nx=RD.querySelector('[data-r="next"]');pv.disabled=i===0;nx.disabled=i>=n-1;
      pv.textContent=rtl?"→ "+T("اللي قبله","Previous"):"← "+T("اللي قبله","Previous");nx.textContent=i>=n-1?T("خلص الكتاب 🎉","The end 🎉"):(rtl?T("اللي بعده","Next")+" ←":T("اللي بعده","Next")+" →");
      RD.querySelector(".rf").style.direction=rtl?"rtl":"ltr";RD.querySelector("#rdN").textContent=(i+1)+" / "+n;
      var sc=RD.querySelector("#rdS");sc.scrollTop=0;if(f){requestAnimationFrame(function(){setTimeout(function(){sc.scrollTop=f*(sc.scrollHeight-sc.clientHeight)},60)})}
      if(i>=n-1){var lib=st();lib.p[cur.id]={c:i,f:1,n:n,d:Date.now()};sv()}else savePos()}
    function addExtra(ch){var L=EXTRA[cur.id];if(!L||!L.length)return;var nt=norm(ch.t),B2=RD.querySelector("#rdB");L.forEach(function(e){var hit=e[1]?norm(e[1])===nt:e[0]===ci;if(!hit&&e[1]&&e[0]===ci&&!cur.chapters.some(function(c){return norm(c.t)===norm(e[1])}))hit=true;if(!hit)return;var f=document.createElement("figure");f.innerHTML='<img data-ri="'+esc(e[2])+'" alt="'+esc(e[3]||"")+'"><figcaption>'+esc(e[3]||"")+'<small>📷 '+esc(e[4]||"Wikimedia Commons")+'</small></figcaption>';var ps=[].filter.call(B2.querySelectorAll("p"),function(p){return !p.closest(".bx,details,.smry")}),at=ps[Math.min(ps.length-1,Math.max(0,(e[5]||0)))],bx=B2.querySelector(".bx,details.rv");if(at)at.parentNode.insertBefore(f,at.nextSibling);else if(bx)bx.parentNode.insertBefore(f,bx);else B2.appendChild(f)})}
    async function fillImgs(){if(!cur)return;var m=META[cur.id]||{},ims=RD.querySelectorAll("#rdB img[data-li]");
      for(var k=0;k<ims.length;k++){var im=ims[k];if(im.getAttribute("src"))continue;var fn=im.getAttribute("data-li"),bl=await cGet("i/"+cur.id+"/"+fn+".jpg","blob");
        if(!bl&&navigator.onLine&&m.repo){try{bl=await convImg(RAW+m.repo+"/master/src/epub/images/"+fn);await cPut("i/"+cur.id+"/"+fn+".jpg",bl,"image/jpeg")}catch(e){}}
        if(bl){var u=URL.createObjectURL(bl);urls.push(u);im.src=u}else{im.alt=im.alt||"🖼";im.style.display="none"}}
      var rs=RD.querySelectorAll("#rdB img[data-ri]");for(k=0;k<rs.length;k++){var ri=rs[k];if(ri.getAttribute("src"))continue;var ru=ri.getAttribute("data-ri"),rb=await cGet(riKey(ru),"blob");if(!rb&&navigator.onLine){try{rb=await convImg(ru);await cPut(riKey(ru),rb,"image/jpeg")}catch(e){}}var fg=ri.closest("figure");if(rb){var u2=URL.createObjectURL(rb);urls.push(u2);ri.src=u2;if(fg)fg.style.display=""}else if(fg)fg.style.display="none"}}
    function toc(){var tl=RD.querySelector("#rdTl");tl.style.direction=cur.lang==="en"?"ltr":"rtl";tl.innerHTML=cur.chapters.map(function(c,i){return '<button data-ch="'+i+'" class="'+(i===ci?"on":"")+'"><i>'+(i+1)+'</i><span>'+esc(c.t)+'</span></button>'}).join("");RD.querySelector("#rdToc").classList.add("on");var on=tl.querySelector(".on");if(on)on.scrollIntoView({block:"center"})}
    function close(fromPop){stopSpk();if(cur)savePos();RD.hidden=true;RD.querySelector("#rdToc").classList.remove("on");cur=null;urls.forEach(function(u){URL.revokeObjectURL(u)});urls=[];if(!fromPop&&history.state==="vpRd"){try{history.back()}catch(e){}}if(sec.classList.contains("on"))render()}
    /* الصوت */
    var spkOn=false,spkQ=[],spkEl=null;
    function voice(lang){try{var vs=speechSynthesis.getVoices(),pre=lang.slice(0,2);return vs.filter(function(v){return v.lang&&v.lang.replace("_","-").indexOf(lang)===0})[0]||vs.filter(function(v){return v.lang&&v.lang.indexOf(pre)===0})[0]||null}catch(e){return null}}
    function say(t,lang,onend){try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang=lang;var v=voice(lang);if(v)u.voice=v;u.rate=lang.indexOf("en")===0?.9:1;if(onend)u.onend=onend;speechSynthesis.speak(u)}catch(e){toast(T("الجهاز ده مش بيدعم القراية بصوت","Speech isn't supported here"))}}
    function langOf(t){return /[\u0600-\u06FF]/.test(t)?"ar-EG":"en-US"}
    function stopSpk(){spkOn=false;spkQ=[];try{speechSynthesis.cancel()}catch(e){}if(spkEl)spkEl.classList.remove("rd-p");spkEl=null;var b=RD&&RD.querySelector('[data-r="spk"]');if(b)b.classList.remove("on")}
    function spkNext(){if(spkEl)spkEl.classList.remove("rd-p");if(!spkOn||!spkQ.length){stopSpk();return}spkEl=spkQ.shift();var t=spkEl.textContent.trim();if(!t)return spkNext();spkEl.classList.add("rd-p");spkEl.scrollIntoView({block:"center",behavior:"smooth"});say(t,langOf(t),spkNext)}
    function startSpk(){var sc=RD.querySelector("#rdS"),ps=Array.prototype.slice.call(RD.querySelectorAll("#rdB p,#rdB h2,#rdB h3,#rdB li,#rdB blockquote>p,#rdB td"));var top=sc.getBoundingClientRect().top;
      var i=ps.findIndex(function(p){return p.getBoundingClientRect().bottom>top+40});spkQ=ps.slice(Math.max(0,i));spkOn=true;RD.querySelector('[data-r="spk"]').classList.add("on");spkNext()}
    function wordAt(x,y){var r=null;try{if(document.caretRangeFromPoint)r=document.caretRangeFromPoint(x,y);else if(document.caretPositionFromPoint){var p=document.caretPositionFromPoint(x,y);if(p){r=document.createRange();r.setStart(p.offsetNode,p.offset)}}}catch(e){}
      if(!r||!r.startContainer||r.startContainer.nodeType!==3)return"";var s=r.startContainer.nodeValue,o=r.startOffset,re=/[A-Za-z\u00C0-\u024F'’\u0600-\u06FF-]/;var a=o,b=o;while(a>0&&re.test(s[a-1]))a--;while(b<s.length&&re.test(s[b]))b++;return s.slice(a,b).replace(/^['’-]+|['’-]+$/g,"")}
    function onRd(e){var b=e.target.closest("[data-r],[data-ch]");
      if(b&&b.dataset.ch!=null){RD.querySelector("#rdToc").classList.remove("on");show(+b.dataset.ch,0);return}
      if(b){var r=b.dataset.r;
        if(r==="x")return close();
        if(r==="toc"){var tc=RD.querySelector("#rdToc");if(tc.classList.contains("on"))tc.classList.remove("on");else toc();return}
        if(r==="fs"){var L=[16,18,20,22,25];fs=L[(L.indexOf(fs)+1)%L.length]||18;localStorage.setItem("vp-lib-fs",fs);RD.style.setProperty("--rfs",fs+"px");toast(T("حجم الخط ","Font size ")+fs);return}
        if(r==="prev"&&ci>0)return show(ci-1,0);
        if(r==="next"){if(ci<cur.chapters.length-1)return show(ci+1,0);return close()}
        if(r==="spk"){if(spkOn)stopSpk();else startSpk();return}
        if(r==="say"){var t=selTxt();if(t)say(t,langOf(t));return}
        if(r==="ask"){var q=selTxt();if(!q)return;var bn=cur?(cur.lang==="en"?cur.title:cur.ar):"";close();setTimeout(function(){try{asOpen()}catch(x){}setTimeout(function(){var i=document.getElementById("asIn");if(i){i.value=T("اشرحلي دي من كتاب «"+bn+"»:\n\""+q.slice(0,600)+"\"","Explain this from \""+bn+"\":\n\""+q.slice(0,600)+"\"");i.dispatchEvent(new Event("input",{bubbles:true}));i.focus()}},350)},200);return}
        return}
      if(RD.querySelector("#rdToc").classList.contains("on")&&!e.target.closest("#rdToc")){RD.querySelector("#rdToc").classList.remove("on");return}
      if(e.target.closest("summary,a,button,img,table th"))return;
      if(selTxt())return;
      if(!e.target.closest("#rdB"))return;
      var w=wordAt(e.clientX,e.clientY);if(!w||w.length<2)return;var lang=langOf(w);if(lang!=="en-US"&&cur&&cur.lang!=="en")return;
      say(w,lang);var wt=RD.querySelector("#rdW");wt.textContent="🔊 "+w;wt.style.left=e.clientX+"px";wt.style.top=e.clientY+"px";wt.classList.add("on");clearTimeout(wt._t);wt._t=setTimeout(function(){wt.classList.remove("on")},1300)}
    loadOrig();loadExtra();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(boot,600)});else setTimeout(boot,600);
})();

/* تدريب الإنجليزي جوه الألعاب: إملاء (زي الفيديو) + رتّب الجملة + ترجم + انطق. بيشتغل من غير نت ما عدا "انطق" */
(function(){
  if(window.__vpEngGame)return;window.__vpEngGame=1;
  /* [english, arabic, index of tested word, its meaning, wrong1, wrong2, wrong3] */
var ENG_LESSONS=[
{t:"My Morning",a:"صباحي",l:"A1",s:[
["I wake up at seven every day.","بصحى الساعة سبعة كل يوم.",1,"أصحى","أنام","آكل","أجري"],
["I drink a cup of tea with milk.","بشرب كوباية شاي بلبن.",1,"أشرب","أطبخ","أغسل","أشتري"],
["My brother is still sleeping.","أخويا لسه نايم.",3,"لسه","أبدًا","بسرعة","كمان"],
["I wear a blue shirt today.","لابس قميص أزرق النهارده.",1,"ألبس","أكوي","أبيع","أرمي"],
["The bus is late again.","الأتوبيس متأخر تاني.",3,"متأخر","فاضي","غالي","نضيف"],
["I listen to music on the way.","بسمع مزيكا في الطريق.",1,"أسمع","أكتب","أرقص","أنسى"],
["The weather is cold this morning.","الجو برد الصبح ده.",3,"برد","حر","زحمة","هادي"],
["I arrive at work at nine.","بوصل الشغل الساعة تسعة.",1,"أوصل","أسيب","أبدأ","أقفل"]]},
{t:"At the Office",a:"في المكتب",l:"A1",s:[
["I open my laptop and check my email.","بفتح اللابتوب وبشوف الإيميل.",5,"أراجع","أمسح","أشتري","أصلّح"],
["My desk is next to the window.","مكتبي جنب الشباك.",3,"جنب","تحت","جوه","بعيد عن"],
["We have a meeting at eleven.","عندنا اجتماع الساعة حداشر.",3,"اجتماع","أجازة","حفلة","امتحان"],
["Can you send me the file, please?","ممكن تبعتلي الملف لو سمحت؟",2,"تبعت","تمسح","تطبع","تقفل"],
["My manager is very kind.","مديري طيب جدًا.",4,"طيب","زعلان","مشغول","صارم"],
["I need a new pen.","محتاج قلم جديد.",1,"أحتاج","أكره","أبيع","أكسر"],
["The printer is not working.","الطابعة مش شغالة.",1,"الطابعة","الشاشة","الكرسي","التكييف"],
["Let's have lunch together.","يلا ناكل الغدا سوا.",2,"الغدا","الفطار","العشا","القهوة"]]},
{t:"At the Café",a:"في الكافيه",l:"A1",s:[
["A large coffee, please.","قهوة كبيرة لو سمحت.",1,"كبيرة","ساقعة","سادة","صغيرة"],
["Do you have chocolate cake?","عندكم كيكة شوكولاتة؟",3,"كيكة","آيس كريم","عصير","شاي"],
["How much is this sandwich?","السندوتش ده بكام؟",4,"سندوتش","طبق","كوباية","شنطة"],
["Can I pay by card?","أقدر أدفع بالكارت؟",2,"أدفع","آخد","أطلب","أستنى"],
["The coffee here is delicious.","القهوة هنا لذيذة.",4,"لذيذة","غالية","سخنة","مرة"],
["I would like a glass of water.","عايز كوباية مية.",4,"كوباية","زجاجة","شنطة","طبق"],
["This table is free.","الترابيزة دي فاضية.",3,"فاضية","مكسورة","وسخة","محجوزة"],
["Could we have the bill, please?","ممكن الحساب لو سمحت؟",4,"الحساب","المنيو","الملعقة","الشنطة"]]},
{t:"Shopping",a:"الشوبينج",l:"A2",s:[
["I'm just looking, thanks.","بتفرّج بس، شكرًا.",2,"بتفرّج","بشتري","بدفع","بجري"],
["Do you have this in a larger size?","عندك ده بمقاس أكبر؟",7,"مقاس","لون","سعر","نوع"],
["Can I try it on?","أقدر أقيسه؟",2,"أجرّب / أقيس","أرجّع","أشتري","أغلّف"],
["It is a bit expensive for me.","ده غالي شوية عليا.",4,"غالي","رخيص","تقيل","واسع"],
["Is there a discount on these shoes?","فيه خصم على الجزم دي؟",3,"خصم","ضمان","مقاس","توصيل"],
["I want to return this jacket.","عايز أرجّع الجاكيت ده.",3,"أرجّع","أقيس","ألبس","أصلّح"],
["The fitting rooms are on the left.","غرف القياس على الشمال.",1,"القياس","الانتظار","النوم","الأكل"],
["Can I get a receipt?","ممكن آخد فاتورة؟",4,"فاتورة","كيس","خصم","هدية"]]},
{t:"Third Application",a:"الطلب التالت",l:"A2",s:[
["I apply for my dream job in January.","بقدّم على شغلانة أحلامي في يناير.",1,"أتقدّم","أتظاهر","أصرخ","أفتقد"],
["I updated my CV last night.","حدّثت السي في بتاعي امبارح بالليل.",1,"حدّثت","مسحت","طبعت","نسيت"],
["The company replied to my email.","الشركة ردت على إيميلي.",2,"ردّت","رفضت","نسيت","مسحت"],
["They invited me for an interview.","عزموني على مقابلة شغل.",1,"عزموا / دعوا","رفضوا","سألوا","نسيوا"],
["I prepared my portfolio carefully.","جهّزت البورتفوليو بتاعي بعناية.",3,"ملف الأعمال","الشنطة","المحفظة","الكاميرا"],
["I was nervous but confident.","كنت متوتر بس واثق.",2,"متوتر","مبسوط","تعبان","زعلان"],
["The manager asked about my experience.","المدير سأل عن خبرتي.",5,"خبرتي","مرتبي","عيلتي","عنواني"],
["I hope they choose me.","أتمنى يختاروني.",1,"أتمنى","أخاف","أعرف","أنسى"]]},
{t:"The Design Studio",a:"استوديو التصميم",l:"A2",s:[
["I design a new logo for a bakery.","بصمم لوجو جديد لمخبز.",1,"أصمم","أشتري","أبيع","أمسح"],
["The client loves bright colours.","العميل بيحب الألوان الفاتحة الزاهية.",4,"زاهية / فاتحة","غامقة","قديمة","باهتة"],
["Please make the text bigger.","لو سمحت كبّر الكلام.",4,"أكبر","أصغر","أغمق","أخف"],
["We need more white space here.","محتاجين مساحة فاضية أكتر هنا.",3,"فاضية","زحمة","ملونة","مقفولة"],
["The deadline is next Thursday.","ميعاد التسليم الخميس الجاي.",1,"ميعاد التسليم","الأجازة","الاجتماع","المرتب"],
["I export the files as PDF.","بصدّر الملفات PDF.",1,"أصدّر","أمسح","أطبع","أخفي"],
["This font is easy to read.","الخط ده سهل في القراية.",1,"الخط","اللون","الصورة","الورق"],
["My art director liked my idea.","الآرت دايركتور عجبته فكرتي.",5,"فكرتي","ألواني","مكتبي","غلطتي"]]},
{t:"Travel",a:"السفر",l:"A2",s:[
["I booked a room near the beach.","حجزت أوضة قريبة من البحر.",1,"حجزت","لغيت","نضّفت","شفت"],
["Where is the check-in desk?","مكتب تسجيل الوصول فين؟",3,"تسجيل الوصول","الأكل","الشنط","الخروج"],
["Our flight is delayed by two hours.","طيارتنا متأخرة ساعتين.",3,"متأخرة","ملغية","مليانة","سريعة"],
["I'd like a window seat, please.","عايز كرسي جنب الشباك لو سمحت.",3,"شباك","باب","ممر","ركن"],
["Is breakfast included in the price?","الفطار داخل في السعر؟",2,"داخل / متضمّن","ممنوع","مجاني","متأخر"],
["How do I get to the station?","أروح المحطة إزاي؟",6,"المحطة","المطار","الفندق","السوق"],
["Turn left at the traffic lights.","لف شمال عند الإشارة.",4,"الإشارة","الكوبري","الجامع","الميدان"],
["We had an amazing time in Luxor.","قضينا وقت رهيب في الأقصر.",3,"رهيب / مدهش","ممل","قصير","صعب"]]},
{t:"Talking to Clients",a:"الكلام مع العملاء",l:"B1",s:[
["Could you tell me more about your brand?","ممكن تحكيلي أكتر عن البراند بتاعك؟",7,"علامتك التجارية","مكتبك","عيلتك","عربيتك"],
["Who is your target audience?","مين جمهورك المستهدف؟",3,"المستهدف","القديم","الصغير","البعيد"],
["I will send you three concepts by Monday.","هبعتلك تلات أفكار قبل يوم الاتنين.",5,"أفكار تصميم","فواتير","صور","عقود"],
["The price includes two rounds of revisions.","السعر شامل جولتين تعديلات.",6,"تعديلات","اجتماعات","ألوان","مدفوعات"],
["That request is outside the original scope.","الطلب ده خارج نطاق الاتفاق الأصلي.",6,"نطاق","سعر","ميعاد","مكان"],
["I understand your concern completely.","فاهم قلقك تمامًا.",3,"قلقك","فرحتك","طلبك","سؤالك"],
["Let me suggest an alternative.","خليني أقترح بديل.",2,"أقترح","أرفض","أنسى","أبيع"],
["Please confirm the final design in writing.","لو سمحت أكّد التصميم النهائي كتابة.",1,"أكّد","امسح","اطبع","غيّر"]]},
{t:"Meetings and Feedback",a:"الاجتماعات والفيدباك",l:"B1",s:[
["Shall we get started?","نبدأ؟",3,"نبدأ","نخلّص","نستريح","نمشي"],
["Sorry to interrupt, but I have a question.","آسف إني بقاطع، بس عندي سؤال.",2,"أقاطع","أتأخر","أشرح","أضحك"],
["I see your point, but I disagree.","فاهم وجهة نظرك، بس مش موافق.",6,"أختلف / مش موافق","أوافق","أفهم","أشك"],
["The headline is strong, but the text is small.","العنوان قوي، بس الكلام صغير.",1,"العنوان","اللوجو","الخلفية","السعر"],
["What was your thinking behind this layout?","إيه الفكرة اللي وراك في التوزيع ده؟",6,"التوزيع / الليآوت","اللون","العميل","الميعاد"],
["This is almost there, just a few tweaks.","ده قرّب خالص، شوية تعديلات صغيرة بس.",7,"تعديلات صغيرة","مشاكل","ألوان","أفكار"],
["Let's move on to the next point.","يلا ننتقل للنقطة اللي بعدها.",1,"ننتقل","نرجع","نقف","نكرّر"],
["I will send a summary after the call.","هبعت ملخص بعد المكالمة.",4,"ملخص","فاتورة","هدية","صورة"]]},
{t:"Writing Emails",a:"كتابة الإيميلات",l:"B1",s:[
["I hope you are doing well.","أتمنى تكون بخير.",1,"أتمنى","أعتقد","أخاف","أنسى"],
["Please find attached the final files.","مرفق الملفات النهائية.",2,"مرفق","ممسوح","مطبوع","مخفي"],
["Could you let me know by Thursday?","ممكن تبلغني قبل الخميس؟",4,"تعرّفني / تبلغني","تسيبني","تفتكرني","تكلمني"],
["Just a quick reminder about our meeting.","مجرد تذكير سريع باجتماعنا.",3,"تذكير","اعتذار","دعوة","سؤال"],
["I apologise for the late reply.","آسف على التأخير في الرد.",1,"أعتذر","أشكر","أطلب","أشرح"],
["Thank you for your quick response.","شكرًا على ردك السريع.",4,"سريع","طويل","متأخر","غريب"],
["I'm looking forward to hearing from you.","مستني ردك بشوق.",1,"مستني بشوق","خايف","زهقان","متأكد"],
["Feel free to contact me anytime.","متترددش تكلمني في أي وقت.",3,"تتواصل","تزور","تنسى","تسأل"]]},
{t:"Feelings and Health",a:"المشاعر والصحة",l:"B1",s:[
["I have had a headache since morning.","عندي صداع من الصبح.",4,"صداع","زكام","جوع","برد"],
["You should drink more water.","المفروض تشرب مية أكتر.",1,"المفروض / لازم","ممكن","ممنوع","مش لازم"],
["I feel exhausted after this long week.","حاسس إني مرهق بعد الأسبوع الطويل ده.",2,"مرهق جدًا","مبسوط","جعان","متحمس"],
["She was proud of her project.","كانت فخورة بمشروعها.",2,"فخورة","زعلانة","خايفة","متضايقة"],
["Don't worry, everything will be fine.","متقلقش، كل حاجة هتبقى كويسة.",1,"تقلق","تجري","تنام","تزعل"],
["I go to the gym three times a week.","بروح الجيم تلات مرات في الأسبوع.",6,"مرات","أيام","ساعات","أسابيع"],
["He gets angry when people are late.","بيتعصب لما الناس تتأخر.",2,"متعصب","مبسوط","هادي","تعبان"],
["Taking breaks helps me focus.","الراحات بتساعدني أركز.",4,"أركّز","أنام","أنسى","أتكلم"]]},
{t:"Goals and Career",a:"الأهداف والمسار المهني",l:"B2",s:[
["My goal is to become an art director.","هدفي إني أبقى آرت دايركتور.",1,"هدفي","حلمي القديم","شغلي","مشكلتي"],
["I've been working as a designer for five years.","بقالي خمس سنين شغال مصمم.",5,"مصمم","مدرس","سواق","مهندس"],
["I'm improving my leadership skills.","بطوّر مهاراتي في القيادة.",3,"القيادة","الطبخ","الرسم","الرياضة"],
["Strong ideas matter more than fancy tools.","الأفكار القوية أهم من الأدوات الشيك.",2,"تفرق / مهمة","تضيع","تبوظ","تتكرر"],
["I learn something new every single week.","بتعلم حاجة جديدة كل أسبوع.",1,"أتعلم","أنسى","أبيع","أخبّي"],
["Mistakes are part of the learning process.","الغلطات جزء من عملية التعلم.",0,"الغلطات","النجاحات","الأفكار","الأسئلة"],
["I would like to lead a creative team one day.","نفسي أقود فريق إبداعي في يوم من الأيام.",4,"أقود","أترك","أسافر مع","أنتقد"],
["Consistency is the secret of real progress.","الاستمرارية هي سر التقدم الحقيقي.",0,"الاستمرارية","السرعة","الفلوس","الحظ"]]}
];

  var MODES=[["dict","✍️","إملاء","اسمع الجملة واكتبها"],["build","🧩","رتّب","رتّب الكلمات صح"],["tr","🔁","ترجم","اكتب الجملة الإنجليزي من العربي"],["say","🗣️","انطق","قول الجملة بصوتك"]];
  function boot(){
    var host=document.getElementById("vpHost");if(!host||!host.shadowRoot||typeof S==="undefined")return setTimeout(boot,400);
    var R=host.shadowRoot,sec=R.getElementById("p-games");if(!sec)return setTimeout(boot,400);
    var tabs=sec.querySelector(".gmTabs");if(!tabs)return setTimeout(boot,400);
    var en=function(){return host.getAttribute("lang")==="en"},T=function(a,b){return en()?b:a};
    var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
    var LSget=function(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}},LSset=function(k,v){try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
    function prog(m){if(!S.vp)S.vp={};if(!S.vp.games)S.vp.games={};var g=S.vp.games;if(!g.lv)g.lv={};var k="en_"+m;if(!g.lv[k])g.lv[k]={u:1,s:{}};return g.lv[k]}
    var AC=null;function tone(f,d,type,vol){try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||"sine";o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol||.15,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+(d||.2));o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+(d||.2)+.05)}catch(e){}}
    function voice(){try{var vs=speechSynthesis.getVoices();return vs.filter(function(v){return /en[-_]US/i.test(v.lang)&&/google|samantha|aria|jenny|natural/i.test(v.name)})[0]||vs.filter(function(v){return /en[-_]US/i.test(v.lang)})[0]||vs.filter(function(v){return /^en/i.test(v.lang)})[0]||null}catch(e){return null}}
    function say(t,rate,end){try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang="en-US";var v=voice();if(v)u.voice=v;u.rate=rate||.9;if(end)u.onend=end;speechSynthesis.speak(u)}catch(e){}}
    try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=function(){}}catch(e){}

    var st=document.createElement("style");
    st.textContent=
      ".egModes{display:flex;gap:8px;flex-wrap:wrap;margin:2px 0 12px}.egModes button{display:flex;align-items:center;gap:6px;min-height:40px;padding:0 14px;border-radius:99px;background:var(--card2);font-weight:600;font-size:13.5px;color:var(--ink)}.egModes button.on{background:var(--pill);color:var(--pillInk)}"+
      ".egB{position:relative;background:#14161b;color:#ece8e1;border-radius:22px;padding:18px 18px 14px;min-height:380px;display:flex;flex-direction:column;overflow:hidden;direction:ltr;text-align:left;box-shadow:inset 0 0 0 1px rgba(255,255,255,.05)}"+
      ".egTop{display:flex;align-items:center;gap:12px}.egTop .ttl{display:flex;flex-direction:column;min-width:0}.egTop .ttl b{font-size:14px;color:#fff}.egTop .ttl small{font-size:11.5px;color:#9a9aa5;direction:rtl;text-align:left}.egPr{flex:1;display:flex;gap:5px;align-items:center;position:relative}.egPr i{flex:1;height:3px;border-radius:3px;background:#3a3d46}.egPr i.d{background:#8fa8ff}.egPr i.c{background:#e9748a;height:4px}.egN{font-weight:700;font-size:13px;color:#cfd2da}"+
      ".egS{font-family:Georgia,'Times New Roman',serif;font-size:clamp(22px,5.2vw,34px);line-height:2.05;margin:26px 2px 6px;display:flex;flex-wrap:wrap;column-gap:.42em;row-gap:0;cursor:text;user-select:none;-webkit-user-select:none}"+
      ".egW{position:relative;display:inline-flex;white-space:nowrap;border-radius:6px;cursor:pointer}.egW.tst{box-shadow:0 3px 0 -0px #8fa8ff}.egW.tst.ok{box-shadow:0 3px 0 #6fcf8f}.egW .mn{position:absolute;bottom:88%;left:50%;transform:translateX(-50%);font-family:system-ui,Tahoma,sans-serif;font-size:13px;line-height:1.2;color:#6fcf8f;direction:rtl;white-space:nowrap;animation:egUp .35s}"+
      ".egC{display:inline-block;text-align:center;position:relative}.egC.b{color:transparent;min-width:.55em}.egC.g{min-width:0}.egC.b::after{content:'';position:absolute;left:8%;right:8%;bottom:.32em;height:2px;border-radius:2px;background:#5c606b}.egC.cur::after{background:#e9748a;height:3px}.egC.g{color:rgba(236,232,225,.22)}.egC.g::after{display:none}.egC.bad::after{background:#ff5c5c}.egC.bad{animation:egSh .3s}.egC.p{min-width:0}"+
      "@keyframes egSh{25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}@keyframes egUp{from{opacity:0;transform:translate(-50%,6px)}}"+
      ".egAr{direction:rtl;text-align:right;font-size:clamp(17px,4.2vw,22px);color:#fff;margin:18px 2px 0;line-height:1.7}"+
      ".egHint{direction:rtl;text-align:right;color:#a7a9b3;font-size:13px;margin-top:6px;line-height:1.7}.egHint b{color:#ece8e1;font-size:14px;display:block}"+
      ".egDone{direction:rtl;text-align:right;margin-top:10px;display:none;gap:10px;align-items:center;flex-wrap:wrap}.egDone.on{display:flex}.egDone .tr{width:100%;color:#fff;font-size:15px}.egDone .stars{color:#f2c94c;letter-spacing:2px}.egDone .badge{background:#f2c94c;color:#3a2c00;font-weight:800;font-size:12px;padding:3px 10px;border-radius:9px}.egDone .info{color:#a7a9b3;font-size:12.5px}"+
      ".egQ{direction:rtl;margin-top:12px;display:none}.egQ.on{display:block}.egQ p{color:#cfd2da;font-size:13.5px;margin:0 0 8px;text-align:right}.egOpts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.egOpts button{min-height:48px;border-radius:12px;background:#22252d;color:#ece8e1;font-weight:700;font-size:14.5px;display:flex;align-items:center;justify-content:center;gap:8px;padding:6px;border:1px solid transparent;font-family:inherit}.egOpts button i{font-style:normal;font-size:11px;background:#3a3d46;color:#cfd2da;border-radius:5px;padding:1px 6px}.egOpts button.ok{border-color:#6fcf8f;background:#1d3326}.egOpts button.no{border-color:#ff5c5c;background:#3a1f22}@media (max-width:620px){.egOpts{grid-template-columns:repeat(2,minmax(0,1fr))}}"+
      ".egChips{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px;justify-content:center}.egChips button{font-family:Georgia,serif;font-size:18px;padding:8px 14px;border-radius:12px;background:#22252d;color:#ece8e1;border:1px solid #33363f;min-height:44px}.egChips button.used{opacity:.18;pointer-events:none}.egChips button.no{animation:egSh .3s;border-color:#ff5c5c}"+
      ".egSay{direction:rtl;display:flex;flex-direction:column;gap:10px;align-items:flex-start;margin-top:14px}.egMic{min-height:54px;padding:0 22px;border-radius:99px;background:#e9748a;color:#fff;font-weight:800;font-size:15px;display:flex;gap:8px;align-items:center}.egMic.rec{animation:egPulse 1s infinite}@keyframes egPulse{50%{box-shadow:0 0 0 10px rgba(233,116,138,.25)}}.egHeard{color:#cfd2da;font-size:14px;direction:ltr;text-align:left;font-family:Georgia,serif}.egW.miss{color:#ff8a8a}.egW.hit{color:#6fcf8f}"+
      ".egBot{margin-top:auto;padding-top:16px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;direction:rtl}.egBot .sts{display:flex;gap:16px;align-items:center;color:#cfd2da;font-size:12.5px;margin-inline-end:auto}.egBot .sts b{color:#fff;font-size:17px;margin-inline-start:4px}.egBot button{min-height:40px;padding:0 12px;border-radius:12px;background:#22252d;color:#ece8e1;font-weight:600;font-size:13px;display:flex;align-items:center;gap:6px;font-family:inherit}.egBot button.pri{background:#8fa8ff;color:#0d1020}"+
      ".egTg{display:inline-flex;width:38px;height:22px;border-radius:99px;background:#3a3d46;position:relative;transition:background .2s}.egTg::after{content:'';position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#fff;transition:transform .2s}.on>.egTg{background:#8fa8ff}.on>.egTg::after{transform:translateX(16px)}"+
      ".egIn{position:absolute;left:0;bottom:0;width:1px;height:1px;opacity:0;font-size:16px;border:0;padding:0}"+
      ".egEnd{position:absolute;inset:0;background:rgba(20,22,27,.94);display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;direction:rtl;padding:20px;z-index:3}.egEnd.on{display:flex;animation:egUp .4s}.egEnd h2{color:#fff;font-size:26px;margin:0}.egEnd .stars{color:#f2c94c;font-size:30px;letter-spacing:4px}.egEnd .row2{display:flex;gap:18px;color:#cfd2da;font-size:13px}.egEnd .row2 b{display:block;color:#fff;font-size:20px}.egEnd .btns{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;justify-content:center}.egEnd button{min-height:44px;padding:0 18px;border-radius:99px;background:#22252d;color:#fff;font-weight:700;font-family:inherit}.egEnd button.pri{background:#8fa8ff;color:#0d1020}"+
      ".egLv .lvInfo span{direction:ltr}";
    R.appendChild(st);

    /* ---------- panel + tab ---------- */
    var ICON='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h9M8.5 3v2M6 5c.5 3 2.5 5.5 5 6.5M11 5c-.7 3.3-3 6-6.5 7.5"/><path d="M13 20l4-9 4 9M14.5 17h5"/></svg>';
    var P=document.createElement("div");P.className="gmP";P.dataset.gp="eng";
    P.innerHTML='<div class="gmHd">'+ICON.replace('width="18" height="18"','width="44" height="44"')+'<div><h2>'+T("تدريب الإنجليزي","English practice")+'</h2><p>'+T("اسمع، اكتب، رتّب، ترجم، وانطق. 12 درس من A1 لحد B2","Listen, type, build, translate and speak. 12 lessons A1–B2")+'</p></div></div>'+
      '<div class="card gW"><div class="egModes" id="egModes"></div><div class="lvB egLv" id="egLV"></div><div class="egB" id="egB"></div></div>';
    sec.appendChild(P);
    var $=function(i){return R.getElementById(i)};
    function tabBtn(){var b=tabs.querySelector("[data-gme]");if(b)return b;b=document.createElement("button");b.dataset.gme="1";b.setAttribute("role","tab");tabs.appendChild(b);paintTab();return b}
    function paintTab(){var b=tabs.querySelector("[data-gme]");if(!b)return;var done=0;MODES.forEach(function(m){done+=Math.min(prog(m[0]).u,ENG_LESSONS.length)-1});b.innerHTML=ICON+'<span>'+T("إنجليزي","English")+'</span><small>'+done+'/'+(ENG_LESSONS.length*MODES.length)+'</small>';b.classList.toggle("on",P.classList.contains("on"))}
    new MutationObserver(function(){if(!tabs.querySelector("[data-gme]"))tabBtn()}).observe(tabs,{childList:true});tabBtn();
    function openMe(){sec.querySelectorAll(".gmP").forEach(function(p){p.classList.toggle("on",p===P)});tabs.querySelectorAll("button").forEach(function(b){var on=!!b.dataset.gme;b.classList.toggle("on",on);b.setAttribute("aria-selected",on)});LSset("vp-eng-on",1);enter()}
    R.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-gme]");if(b&&tabs.contains(b)){e.stopPropagation();openMe();return}
      var g=e.target.closest&&e.target.closest("[data-gmt]");if(g&&tabs.contains(g)){LSset("vp-eng-on",null);stopAll();setTimeout(paintTab,0)}},true);
    var wasOn=false;new MutationObserver(function(){var on=sec.classList.contains("on");if(on&&!wasOn){wasOn=true;if(LSget("vp-eng-on"))setTimeout(openMe,60)}else if(!on&&wasOn){wasOn=false;stopAll()}}).observe(sec,{attributes:true,attributeFilter:["class"]});
    new MutationObserver(function(){var t=R.querySelector('#pn .tiles [data-go="games"] .mute');if(t&&t.textContent.indexOf("إنجليزي")<0&&t.textContent.indexOf("English")<0)t.textContent=T("9 ألعاب ذكاء + تدريب إنجليزي","9 brain games + English practice")}).observe(R.getElementById("pn"),{childList:true,subtree:true});

    /* ---------- state ---------- */
    var KEY="vp-eng-g",G=null,mode=(LSget(KEY)||{}).m||"dict";
    function lessonOf(m){var p=prog(m),v=+(LSget("vp-eng-lv-"+m)||0);if(!v||v>p.u)v=Math.min(p.u,ENG_LESSONS.length);return v}
    function keep(){if(G&&!G.end)LSset(KEY,{m:G.m,l:G.l,i:G.i,st:G.st,acc:G.acc,mis:G.mis,words:G.words,qok:G.qok,ms:G.ms});else LSset(KEY,{m:mode})}
    function newGame(m,l,resume){var r=resume&&LSget(KEY);G={m:m,l:l,i:0,st:[],acc:0,mis:0,words:0,qok:0,ms:0,t0:0,end:false};
      if(r&&r.m===m&&r.l===l&&r.st){G.i=r.i||0;G.st=r.st;G.acc=r.acc||0;G.mis=r.mis||0;G.words=r.words||0;G.qok=r.qok||0;G.ms=r.ms||0}
      mode=m;LSset("vp-eng-lv-"+m,l);renderModes();renderLv();startSentence()}
    function renderModes(){$("egModes").innerHTML=MODES.map(function(x){return '<button data-egm="'+x[0]+'" class="'+(x[0]===mode?"on":"")+'" title="'+x[3]+'">'+x[1]+' '+T(x[2],x[0])+'</button>'}).join("")}
    function renderLv(){var p=prog(mode),n=ENG_LESSONS.length,h="",lv=G.l;
      for(var i=1;i<=n;i++){var lk=i>p.u,s=p.s[i]||0,ss="";for(var j=1;j<=3;j++)ss+='<i class="'+(j<=s?"on":"")+'">★</i>';h+='<button data-egl="'+i+'" class="'+(i===lv?"on ":"")+(lk?"lk":"")+'">'+(lk?"🔒":i)+'<span class="ss">'+ss+'</span></button>'}
      var L=ENG_LESSONS[lv-1];$("egLV").innerHTML='<div class="lvRow">'+h+'</div><div class="lvInfo"><b>'+T("الدرس ","Lesson ")+lv+' · '+L.l+'</b><span>'+esc(L.t)+' — '+esc(L.a)+'</span></div>';
      var on=$("egLV").querySelector("button.on");if(on)setTimeout(function(){try{on.scrollIntoView({block:"nearest",inline:"center"})}catch(e){}},30)}

    /* ---------- one sentence ---------- */
    var S1=null,dictOn=LSget("vp-eng-dict");if(dictOn==null)dictOn=true;
    function cur(){return ENG_LESSONS[G.l-1].s[G.i]}
    function tokens(sent){return sent.split(" ").map(function(w){return w})}
    function isL(c){return /[A-Za-z0-9]/.test(c)}
    function board(inner,bottom){var L=ENG_LESSONS[G.l-1],segs="";for(var i=0;i<8;i++)segs+='<i class="'+(i<G.i?"d":i===G.i?"c":"")+'"></i>';
      $("egB").innerHTML='<div class="egTop"><div class="ttl"><b>'+esc(L.t)+'</b><small>'+esc(L.a)+'</small></div><div class="egPr">'+segs+'</div><span class="egN">'+(G.i+1)+'/8</span></div>'+inner+
        '<div class="egBot"><div class="sts"><span>🎯 '+T("الدقة","Accuracy")+'<b id="egAcc">'+accTxt()+'</b></span><span>⏱ '+T("كلمة/دقيقة","WPM")+'<b id="egWpm">'+wpm()+'</b></span></div>'+(bottom||"")+'</div>'+
        '<input class="egIn" id="egIn" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" aria-label="type"><div class="egEnd" id="egEnd"></div>'}
    function accTxt(){var t=G.acc+G.mis;return (t?Math.round(G.acc/t*100):100)+"%"}
    function wpm(){var ms=G.ms+(G.t0?Date.now()-G.t0:0);return ms>3000?Math.round(G.words/(ms/60000)):0}
    function upStats(){var a=$("egAcc"),w=$("egWpm");if(a)a.textContent=accTxt();if(w)w.textContent=wpm()}
    function startSentence(){speechStop();if(G.i>=8)return endLesson();var s=cur();S1={phase:"type",mis:0,hints:0,pos:0,chars:[],words:tokens(s[0]),built:[],tries:0};
      if(mode==="build")return drawBuild();if(mode==="say")return drawSay();
      var chars=[];S1.words.forEach(function(w,wi){w.split("").forEach(function(c){chars.push({c:c,w:wi,l:isL(c),on:false})})});S1.chars=chars;S1.pos=-1;advance();drawType();
      if(mode==="dict")setTimeout(function(){say(s[0])},250)}
    function advance(){var c=S1.chars;var p=S1.pos+1;while(p<c.length&&!c[p].l){c[p].on=true;p++}S1.pos=p}
    function sentHtml(done){var s=cur(),h="",wi=-1,ch=S1.chars,open=false;
      for(var i=0;i<ch.length;i++){if(ch[i].w!==wi){if(open)h+='</span>';wi=ch[i].w;var tst=wi===s[2];h+='<span class="egW'+(tst&&done?" tst":"")+'" data-egw="'+wi+'">';open=true}
        var c=ch[i],cls="egC"+(c.l?"":" p");if(!c.on){cls+=mode==="dict"&&!dictOn?" g":" b";if(i===S1.pos)cls+=" cur"}
        h+='<span class="'+cls+'" data-egc="'+i+'">'+esc(done?c.c:(c.on?c.c.toLowerCase():c.c))+'</span>'}
      if(open)h+='</span>';return h}
    function drawType(){var s=cur(),isTr=mode==="tr";
      var inner=(isTr?'<div class="egAr">'+esc(s[1])+'</div>':'')+'<div class="egS" id="egS">'+sentHtml(false)+'</div>'+
        '<div class="egHint" id="egHint"><b>'+(isTr?T("اكتب الجملة دي بالإنجليزي","Write this sentence in English"):T("استمع ثم اكتب الجملة كاملة","Listen, then type the whole sentence"))+'</b>'+T("اضغط على أي كلمة عشان تسمعها (بتتحسب مساعدة)","Tap any word to hear it (counts as a hint)")+'</div>'+
        '<div class="egDone" id="egDone"></div><div class="egQ" id="egQ"></div>';
      var bot=(mode==="dict"?'<button data-egdict class="'+(dictOn?"on":"")+'"><span class="egTg"></span>🎧 '+T("إملاء","Dictation")+'</button>':'')+
        '<button data-egrep>↻ '+(isTr?T("اسمعها (مساعدة)","Listen (hint)"):T("أعد الصوت","Replay"))+'</button><button data-egslow>🐢 '+T("بطيء","Slow")+'</button>';
      board(inner,bot);focusIn()}
    function refreshS(done){var e=$("egS");if(e)e.innerHTML=sentHtml(done)}
    function focusIn(){var i=$("egIn");if(i&&S1&&S1.phase==="type"&&(mode==="dict"||mode==="tr"))try{i.focus({preventScroll:true})}catch(e){i.focus()}}
    function typeChar(ch){if(!S1||S1.phase!=="type"||!S1.chars.length)return;if(!isL(ch))return;var c=S1.chars[S1.pos];if(!c)return;
      if(!G.t0)G.t0=Date.now();
      if(ch.toLowerCase()===c.c.toLowerCase()){c.on=true;G.acc++;var wEnd=!S1.chars[S1.pos+1]||S1.chars[S1.pos+1].w!==c.w;if(wEnd)G.words++;advance();refreshS(false);upStats();if(S1.pos>=S1.chars.length)return sentenceDone()}
      else{S1.mis++;G.mis++;tone(180,.12,"square",.06);upStats();var el=R.querySelector('[data-egc="'+S1.pos+'"]');if(el){el.classList.remove("bad");void el.offsetWidth;el.classList.add("bad")}}}
    function starsFor(){var m=S1.mis,h=S1.hints,s=(h===0&&m<=1)?3:(h<=2&&m<=4)?2:1;if(mode==="dict"&&!dictOn)s=Math.min(s,2);return s}
    function sentenceDone(){if(G.t0){G.ms+=Date.now()-G.t0;G.t0=0}S1.phase="quiz";var s=cur(),stars=starsFor();S1.stars=stars;
      S1.chars.forEach(function(c){c.on=true});refreshS(true);
      var hint=$("egHint");if(hint)hint.style.display="none";
      var lab=stars===3?T("ممتاز","Excellent"):stars===2?T("كويس جدًا","Very good"):T("كمّل","Keep going");
      var d=$("egDone");d.innerHTML='<div class="tr">'+esc(s[1])+'</div><span class="stars">'+"★★★".slice(0,stars)+'<span style="opacity:.25">'+"★★★".slice(0,3-stars)+'</span></span><span class="badge">'+lab+'</span><span class="info">'+T("غلطات: ","Mistakes: ")+S1.mis+' · '+T("مساعدات: ","Hints: ")+S1.hints+'</span>';d.classList.add("on");
      tone(660,.12);setTimeout(function(){tone(990,.18)},110);say(s[0]);quiz()}
    function quiz(){var s=cur(),opts=[s[3],s[4],s[5],s[6]].map(function(x,i){return{t:x,ok:i===0}});for(var i=opts.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=opts[i];opts[i]=opts[j];opts[j]=t}
      S1.opts=opts;var q=$("egQ");q.innerHTML='<p>'+T("ما معنى الكلمة اللي تحتها خط؟","What does the underlined word mean?")+'</p><div class="egOpts">'+opts.map(function(o,i){return '<button data-ego="'+i+'"><i>'+(i+1)+'</i>'+esc(o.t)+'</button>'}).join("")+'</div>';q.classList.add("on");
      var tw=R.querySelector('[data-egw="'+s[2]+'"]');if(tw)tw.classList.add("tst")}
    function answer(i){if(!S1||S1.phase!=="quiz"||!S1.opts||!S1.opts[i])return;S1.phase="next";var s=cur(),ok=S1.opts[i].ok;
      R.querySelectorAll("[data-ego]").forEach(function(b,k){if(S1.opts[k].ok)b.classList.add("ok");else if(k===i)b.classList.add("no")});
      var tw=R.querySelector('[data-egw="'+s[2]+'"]');if(tw){tw.classList.add("ok");var mn=document.createElement("span");mn.className="mn";mn.textContent=s[3];tw.appendChild(mn)}
      if(ok){G.qok++;tone(880,.15)}else{tone(220,.25,"triangle");if(S1.stars>1)S1.stars--}
      G.st[G.i]=S1.stars;keep();
      var bot=R.querySelector(".egBot");var nb=document.createElement("button");nb.className="pri";nb.dataset.egnext="1";nb.textContent=T("متابعة ←","Continue →");bot.appendChild(nb);try{nb.focus({preventScroll:true})}catch(e){}}
    function next(){G.i++;keep();startSentence()}

    /* ---------- build mode ---------- */
    function drawBuild(){var s=cur(),ws=S1.words.map(function(w,i){return{w:w,i:i}});
      do{for(var i=ws.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=ws[i];ws[i]=ws[j];ws[j]=t}}while(ws.length>2&&ws.every(function(x,k){return x.i===k}));
      S1.order=ws;S1.next=0;
      var inner='<div class="egAr">'+esc(s[1])+'</div><div class="egS" id="egS"></div><div class="egHint" id="egHint"><b>'+T("رتّب الكلمات عشان تكوّن الجملة","Put the words in order")+'</b>'+T("دوس على الكلمات بالترتيب الصح","Tap the words in the right order")+'</div><div class="egChips" id="egChips">'+
        ws.map(function(x,k){return '<button data-egk="'+k+'">'+esc(x.w)+'</button>'}).join("")+'</div><div class="egDone" id="egDone"></div><div class="egQ" id="egQ"></div>';
      board(inner,'<button data-egrep>🔊 '+T("اسمعها (مساعدة)","Listen (hint)")+'</button>');drawBuilt()}
    function drawBuilt(){var s=cur(),h="";for(var i=0;i<S1.next;i++)h+='<span class="egW" data-egw="'+i+'">'+esc(S1.words[i])+'</span>';
      for(var k=S1.next;k<S1.words.length;k++)h+='<span class="egW" style="opacity:.25">'+S1.words[k].replace(/./g,"_")+'</span>';$("egS").innerHTML=h}
    function pickChip(k){if(!S1||S1.phase!=="type")return;var x=S1.order[k],b=R.querySelector('[data-egk="'+k+'"]');if(!x||!b||b.classList.contains("used"))return;if(!G.t0)G.t0=Date.now();
      if(x.w===S1.words[S1.next]){b.classList.add("used");S1.next++;G.acc++;G.words++;drawBuilt();upStats();tone(520+S1.next*30,.06,"sine",.06);if(S1.next>=S1.words.length){S1.chars=[];S1.words.forEach(function(w,wi){w.split("").forEach(function(c){S1.chars.push({c:c,w:wi,l:isL(c),on:true})})});$("egChips").style.display="none";sentenceDone()}}
      else{S1.mis++;G.mis++;upStats();tone(180,.12,"square",.06);b.classList.remove("no");void b.offsetWidth;b.classList.add("no")}}

    /* ---------- say mode ---------- */
    var SR=window.SpeechRecognition||window.webkitSpeechRecognition,rec=null;
    function drawSay(){var s=cur();S1.chars=[];S1.words.forEach(function(w,wi){w.split("").forEach(function(c){S1.chars.push({c:c,w:wi,l:isL(c),on:true})})});
      var h=S1.words.map(function(w,i){return '<span class="egW" data-egw="'+i+'">'+esc(w)+'</span>'}).join("");
      var ok=!!SR;
      var inner='<div class="egS" id="egS" style="column-gap:.35em">'+h+'</div><div class="egAr" style="font-size:16px;color:#a7a9b3">'+esc(s[1])+'</div>'+
        '<div class="egSay">'+(ok?'<button class="egMic" data-egmic>🎤 '+T("اضغط وقول الجملة","Tap and say it")+'</button>':'<div class="egHint"><b>'+T("الجهاز أو المتصفح ده مش بيدعم التعرّف على الصوت.","Speech recognition isn't supported here.")+'</b>'+T("جرّب من Chrome على الموبايل أو اللابتوب والنت شغال، أو كمّل تمرين النطق بإنك تسمع وتكرر بصوت عالي.","Try Chrome with internet on, or just listen and repeat aloud.")+'</div>')+'<div class="egHeard" id="egHeard"></div><div class="egHint" id="egHint">'+(navigator.onLine?"":T("⚠️ الوضع ده محتاج نت.","⚠️ This mode needs internet."))+'</div></div><div class="egDone" id="egDone"></div><div class="egQ" id="egQ"></div>';
      board(inner,'<button data-egrep>🔊 '+T("اسمع النطق","Hear it")+'</button><button data-egslow>🐢 '+T("بطيء","Slow")+'</button>'+(ok?'':'<button data-egskip class="pri">'+T("سمعت وكررت ←","I repeated it →")+'</button>'))}
    function norm(w){return w.toLowerCase().replace(/[^a-z0-9']/g,"").replace(/’/g,"'")}
    function listen(){if(!SR||!S1||S1.phase!=="type")return;try{if(rec)rec.abort()}catch(e){}rec=new SR();rec.lang="en-US";rec.interimResults=false;rec.maxAlternatives=3;
      var b=R.querySelector("[data-egmic]");if(b)b.classList.add("rec");
      rec.onresult=function(ev){var alts=[];for(var i=0;i<ev.results[0].length;i++)alts.push(ev.results[0][i].transcript);judge(alts)};
      rec.onerror=function(ev){var h=$("egHint");if(h)h.textContent=ev.error==="not-allowed"?T("لازم تسمح للمخطط يستخدم المايك.","Allow microphone access."):ev.error==="network"?T("الوضع ده محتاج نت.","This mode needs internet."):T("ملحقتش أسمع، جرّب تاني.","Didn't catch that, try again.")};
      rec.onend=function(){var b=R.querySelector("[data-egmic]");if(b)b.classList.remove("rec")};try{rec.start()}catch(e){}}
    function judge(alts){if(!G.t0)G.t0=Date.now();var target=S1.words.map(norm),best=null,bs=-1;
      alts.forEach(function(a){var got=a.split(/\s+/).map(norm).filter(Boolean),hit=target.map(function(w){return got.indexOf(w)>-1}),sc=hit.filter(Boolean).length;if(sc>bs){bs=sc;best={a:a,hit:hit}}});
      S1.tries++;var ratio=bs/target.length;$("egHeard").textContent="“"+best.a+"”";
      R.querySelectorAll("#egS .egW").forEach(function(el,i){el.classList.remove("hit","miss");el.classList.add(best.hit[i]?"hit":"miss")});
      if(ratio>=.8||S1.tries>=3){G.acc+=bs;G.mis+=target.length-bs;G.words+=target.length;S1.mis=target.length-bs;S1.hints=Math.max(0,S1.tries-1);upStats();R.querySelectorAll("#egS .egW").forEach(function(el){el.classList.remove("hit","miss")});$("egHint").textContent="";var m=R.querySelector("[data-egmic]");if(m)m.style.display="none";sentenceDone()}
      else{$("egHint").textContent=T("قربت! الكلمات الحمرا محتاجة تتنطق أوضح. جرّب تاني ("+(3-S1.tries)+" محاولات)","Close! Say the red words more clearly. Try again ("+(3-S1.tries)+" left)")}}
    function speechStop(){try{if(rec)rec.abort()}catch(e){}try{speechSynthesis.cancel()}catch(e){}}

    /* ---------- lesson end ---------- */
    function endLesson(){if(G.t0){G.ms+=Date.now()-G.t0;G.t0=0}G.end=true;var sum=0;G.st.forEach(function(x){sum+=x||0});var stars=Math.max(1,Math.round(sum/8)),p=prog(mode),n=ENG_LESSONS.length;
      var better=stars>(p.s[G.l]||0);if(better)p.s[G.l]=stars;if(G.l>=p.u&&G.l<n)p.u=G.l+1;try{save()}catch(e){}LSset(KEY,{m:mode});paintTab();
      board('<div style="flex:1"></div>','');var e=$("egEnd"),hasNext=G.l<n;
      e.innerHTML='<h2>'+T("خلّصت الدرس! 🎉","Lesson complete! 🎉")+'</h2><div class="stars">'+"★★★".slice(0,stars)+'<span style="opacity:.25">'+"★★★".slice(0,3-stars)+'</span></div>'+
        '<div class="row2"><div><b>'+accTxt()+'</b>'+T("الدقة","Accuracy")+'</div><div><b>'+wpm()+'</b>'+T("كلمة/دقيقة","WPM")+'</div><div><b>'+G.qok+'/8</b>'+T("معاني الكلمات","Word meanings")+'</div></div>'+
        (better&&stars?'<div style="color:#f2c94c;font-size:13px">'+T("أحسن نتيجة في الدرس ده ⭐","Best on this lesson ⭐")+'</div>':'')+
        '<div class="btns">'+(hasNext?'<button class="pri" data-egl="'+(G.l+1)+'">'+T("الدرس الجاي ←","Next lesson →")+'</button>':'')+'<button data-egl="'+G.l+'">'+T("العب تاني","Play again")+'</button>'+(mode!=="build"?'<button data-egm="build">🧩 '+T("نفس الدرس: رتّب","Same lesson: build")+'</button>':'<button data-egm="tr">🔁 '+T("نفس الدرس: ترجم","Same lesson: translate")+'</button>')+'</div>';
      e.classList.add("on");tone(660,.15);setTimeout(function(){tone(880,.15)},140);setTimeout(function(){tone(1175,.3)},280);renderLv()}

    /* ---------- events ---------- */
    function enter(){paintTab();if(!G){var r=LSget(KEY)||{},m=r.m||mode;mode=m;newGame(m,r.l&&r.l<=prog(m).u?r.l:lessonOf(m),true)}else{renderModes();renderLv();if(S1&&S1.phase==="type")focusIn()}}
    function stopAll(){speechStop();if(G&&G.t0){G.ms+=Date.now()-G.t0;G.t0=0}keep()}
    R.addEventListener("input",function(e){if(e.target.id!=="egIn")return;var v=e.target.value;e.target.value="";for(var i=0;i<v.length;i++)typeChar(v[i])},true);
    R.addEventListener("click",function(e){if(!P.contains(e.target))return;var b=e.target.closest("[data-egm],[data-egl],[data-ego],[data-egnext],[data-egrep],[data-egslow],[data-egdict],[data-egk],[data-egmic],[data-egskip],[data-egw]");
      if(!b){if(e.target.closest("#egB"))focusIn();return}e.stopPropagation();
      if(b.dataset.egm){var m=b.dataset.egm;LSset(KEY,null);newGame(m,b.closest("#egEnd")?G.l<=prog(m).u?G.l:lessonOf(m):lessonOf(m),false);return}
      if(b.dataset.egl){var l=+b.dataset.egl;if(l>prog(mode).u){tone(200,.2,"triangle");return}LSset(KEY,null);newGame(mode,l,false);return}
      if(b.dataset.ego!=null)return answer(+b.dataset.ego);
      if(b.dataset.egnext)return next();
      if(b.hasAttribute("data-egrep")){if(S1&&S1.phase==="type"&&mode!=="dict"&&mode!=="say")S1.hints++;say(cur()[0],.9);focusIn();return}
      if(b.hasAttribute("data-egslow")){if(S1&&S1.phase==="type"&&mode==="tr")S1.hints++;say(cur()[0],.6);focusIn();return}
      if(b.hasAttribute("data-egdict")){dictOn=!dictOn;LSset("vp-eng-dict",dictOn);b.classList.toggle("on",dictOn);refreshS(false);focusIn();return}
      if(b.dataset.egk!=null)return pickChip(+b.dataset.egk);
      if(b.hasAttribute("data-egmic"))return listen();
      if(b.hasAttribute("data-egskip")){S1.hints=1;G.words+=S1.words.length;G.acc+=S1.words.length;return sentenceDone()}
      if(b.dataset.egw!=null){var w=S1&&S1.words[+b.dataset.egw];if(w){if(S1.phase==="type"&&mode!=="say")S1.hints++;say(w.replace(/[^A-Za-z0-9'’-]/g,""),.8)}focusIn();return}},true);
    window.addEventListener("keydown",function(e){if(!P.classList.contains("on")||!sec.classList.contains("on"))return;var t=e.composedPath()[0];if(t&&t!==$("egIn")&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"))return;
      e.__vpg=1;if(!S1)return;
      if(S1.phase==="quiz"&&/^[1-4]$/.test(e.key)){e.preventDefault();answer(+e.key-1);return}
      if(S1.phase==="next"&&(e.key==="Enter"||e.key===" ")){e.preventDefault();next();return}
      if(S1.phase==="type"&&mode==="build"&&/^[1-9]$/.test(e.key)){e.preventDefault();pickChip(+e.key-1);return}
      if(S1.phase==="type"&&(mode==="dict"||mode==="tr")&&t!==$("egIn")&&e.key.length===1){e.preventDefault();focusIn();typeChar(e.key)}},true);
    window.addEventListener("pagehide",function(){if(G)stopAll()});
    document.addEventListener("visibilitychange",function(){if(document.hidden&&G)stopAll()});
    if(sec.classList.contains("on")&&LSget("vp-eng-on")){wasOn=true;setTimeout(openMe,60)}
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(boot,1200)});else setTimeout(boot,1200);
})();

/* horizontal scroll with mouse wheel + drag (laptop) */
(function(){if(window.__vpHScroll)return;window.__vpHScroll=1;
function sc(el){if(!el||el.nodeType!==1)return 0;if(el.matches('input,textarea,select,canvas,[draggable=true]'))return -1;var cs=getComputedStyle(el);return (cs.overflowX==='auto'||cs.overflowX==='scroll')&&el.scrollWidth>el.clientWidth+2&&!((cs.overflowY==='auto'||cs.overflowY==='scroll')&&el.scrollHeight>el.clientHeight+2)?1:0}
function find(e){var p=e.composedPath?e.composedPath():[];for(var i=0;i<p.length;i++){var r=sc(p[i]);if(r<0)return null;if(r>0)return p[i];if(p[i]===document.body)break}return null}
function dirOf(el){return getComputedStyle(el).direction==='rtl'?-1:1}
addEventListener('wheel',function(e){if(e.ctrlKey||Math.abs(e.deltaX)>=Math.abs(e.deltaY))return;var el=find(e);if(!el)return;var d=e.deltaY*(e.deltaMode===1?32:1),b=el.scrollLeft;el.scrollLeft=b+dirOf(el)*d;if(el.scrollLeft!==b)e.preventDefault()},{passive:false,capture:true});
var dr=null,block=0;
addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button!==0)return;var el=find(e);if(!el)return;dr={el:el,x:e.clientX,s:el.scrollLeft,m:0}},true);
addEventListener('pointermove',function(e){if(!dr)return;var dx=e.clientX-dr.x;if(!dr.m&&Math.abs(dx)>6){dr.m=1;dr.el.style.cursor='grabbing'}if(dr.m){dr.el.scrollLeft=dr.s-dx;e.preventDefault()}},true);
addEventListener('pointerup',function(){if(dr){if(dr.m){block=1;setTimeout(function(){block=0},50)}dr.el.style.cursor='';dr=null}},true);
addEventListener('click',function(e){if(block){block=0;e.preventDefault();e.stopPropagation()}},true);
function css(){var h=document.querySelector('#vpHost');var r=h&&h.shadowRoot;if(!r){setTimeout(css,500);return}if(r.querySelector('#vpHsCss'))return;var s=document.createElement('style');s.id='vpHsCss';s.textContent='@media (pointer:fine){.gmTabs{scrollbar-width:thin!important;cursor:grab;padding-bottom:6px}.gmTabs::-webkit-scrollbar{display:block!important;height:6px}}';r.appendChild(s)}css();
})();

/* ألعاب كلمات إنجليزي: 10 ألعاب صغيرة للتدريب، كلها بتشتغل من غير نت */
(function(){
  if(window.__vpEngWords)return;window.__vpEngWords=1;
  var EW_VOC=[
/* lvl 1 = A1 */
["morning","الصبح","time",1],["night","الليل","time",1],["today","النهارده","time",1],["tomorrow","بكرة","time",1],["yesterday","امبارح","time",1],["week","أسبوع","time",1],["month","شهر","time",1],["year","سنة","time",1],["hour","ساعة","time",1],["minute","دقيقة","time",1],
["breakfast","فطار","food",1],["lunch","غدا","food",1],["dinner","عشا","food",1],["bread","عيش","food",1],["water","مية","food",1],["coffee","قهوة","food",1],["tea","شاي","food",1],["egg","بيضة","food",1],["rice","رز","food",1],["chicken","فراخ","food",1],["apple","تفاحة","food",1],["milk","لبن","food",1],["sugar","سكر","food",1],["salt","ملح","food",1],
["house","بيت","home",1],["room","أوضة","home",1],["kitchen","مطبخ","home",1],["door","باب","home",1],["window","شباك","home",1],["bed","سرير","home",1],["chair","كرسي","home",1],["table","ترابيزة","home",1],["key","مفتاح","home",1],["floor","أرضية","home",1],
["mother","أم","family",1],["father","أب","family",1],["brother","أخ","family",1],["sister","أخت","family",1],["friend","صاحب","family",1],["child","طفل","family",1],["wife","زوجة","family",1],["husband","زوج","family",1],
["red","أحمر","color",1],["blue","أزرق","color",1],["green","أخضر","color",1],["yellow","أصفر","color",1],["black","أسود","color",1],["white","أبيض","color",1],["orange","برتقالي","color",1],["pink","بمبي","color",1],["grey","رمادي","color",1],["brown","بني","color",1],
["big","كبير","adj",1],["small","صغير","adj",1],["hot","سخن","adj",1],["cold","بارد","adj",1],["new","جديد","adj",1],["old","قديم","adj",1],["happy","مبسوط","adj",1],["sad","زعلان","adj",1],["fast","سريع","adj",1],["slow","بطيء","adj",1],["easy","سهل","adj",1],["good","كويس","adj",1],["clean","نضيف","adj",1],["dirty","وسخ","adj",1],
["eat","ياكل","verb",1],["drink","يشرب","verb",1],["sleep","ينام","verb",1],["go","يروح","verb",1],["come","ييجي","verb",1],["read","يقرا","verb",1],["write","يكتب","verb",1],["open","يفتح","verb",1],["close","يقفل","verb",1],["buy","يشتري","verb",1],["work","يشتغل","verb",1],["walk","يمشي","verb",1],["help","يساعد","verb",1],["wash","يغسل","verb",1],["cook","يطبخ","verb",1],
["car","عربية","city",1],["street","شارع","city",1],["shop","محل","city",1],["school","مدرسة","city",1],["office","مكتب","work",1],["phone","موبايل","tech",1],["computer","كمبيوتر","tech",1],["money","فلوس","shop",1],["price","سعر","shop",1],["bag","شنطة","shop",1],
["head","راس","body",1],["hand","إيد","body",1],["eye","عين","body",1],["foot","رجل (قدم)","body",1],["sun","شمس","weather",1],["rain","مطر","weather",1],["wind","ريح","weather",1],
/* lvl 2 = A2 */
["appointment","ميعاد","time",2],["weekend","الويك إند / الإجازة","time",2],["early","بدري","time",2],["late","متأخر","time",2],["always","دايمًا","time",2],["sometimes","ساعات","time",2],["never","أبدًا","time",2],
["meal","وجبة","food",2],["dessert","حلو","food",2],["vegetables","خضار","food",2],["fruit","فاكهة","food",2],["menu","منيو","food",2],["bill","الحساب (الفاتورة)","food",2],["waiter","جرسون","food",2],["delicious","طعمه حلو","food",2],
["neighbour","جار","home",2],["rent","إيجار","home",2],["furniture","عفش","home",2],["carpet","سجادة","home",2],["sofa","كنبة","home",2],["curtain","ستارة","home",2],["mirror","مراية","home",2],["stairs","سلم","home",2],
["colleague","زميل","work",2],["manager","مدير","work",2],["meeting","اجتماع","work",2],["salary","مرتب","work",2],["job","وظيفة","work",2],["customer","عميل (زبون)","work",2],["email","إيميل","work",2],["task","مهمة","work",2],["break","استراحة","work",2],["deadline","آخر ميعاد للتسليم","work",2],
["design","تصميم","design",2],["color","لون","design",2],["font","خط (فونت)","design",2],["logo","لوجو","design",2],["poster","بوستر","design",2],["image","صورة","design",2],["size","مقاس","design",2],["background","خلفية","design",2],["shape","شكل","design",2],["line","خط","design",2],["print","يطبع","design",2],
["ticket","تذكرة","travel",2],["airport","مطار","travel",2],["hotel","فندق","travel",2],["passport","باسبور","travel",2],["luggage","شنط السفر","travel",2],["beach","شط","travel",2],["map","خريطة","travel",2],["trip","رحلة","travel",2],
["tired","تعبان","feel",2],["angry","متضايق / غضبان","feel",2],["worried","قلقان","feel",2],["bored","زهقان","feel",2],["excited","متحمس","feel",2],["hungry","جعان","feel",2],["thirsty","عطشان","feel",2],["afraid","خايف","feel",2],
["expensive","غالي","shop",2],["cheap","رخيص","shop",2],["discount","خصم","shop",2],["receipt","إيصال","shop",2],["change","الباقي (الفكة)","shop",2],["cash","كاش","shop",2],
["clean up","يرتب وينضف","clean",2],["sweep","يكنس","clean",2],["mop","يمسح الأرض","clean",2],["dust","تراب","clean",2],["stain","بقعة","clean",2],["sofa cleaning","تنضيف الكنب","clean",2],
["borrow","يستلف","verb",2],["lend","يسلّف","verb",2],["choose","يختار","verb",2],["forget","ينسى","verb",2],["remember","يفتكر","verb",2],["arrive","يوصل","verb",2],["leave","يمشي (يسيب)","verb",2],["send","يبعت","verb",2],["wait","يستنى","verb",2],["try","يحاول / يجرب","verb",2],["finish","يخلص","verb",2],["start","يبدأ","verb",2],
["cloudy","مغيم","weather",2],["sunny","مشمس","weather",2],["windy","فيه ريح","weather",2],["snow","تلج","weather",2],["headache","صداع","body",2],["medicine","دوا","body",2],
/* lvl 3 = B1 */
["schedule","جدول مواعيد","time",3],["postpone","يأجل","time",3],["urgent","مستعجل","time",3],["on time","في الميعاد","time",3],
["brief","بريف (ملخص المطلوب)","design",3],["layout","توزيع العناصر (لاي أوت)","design",3],["draft","مسودة","design",3],["feedback","ملاحظات (فيدباك)","design",3],["revision","تعديل","design",3],["contrast","تباين","design",3],["balance","توازن","design",3],["spacing","مسافات","design",3],["mockup","موك أب","design",3],["sketch","اسكتش","design",3],["identity","هوية","design",3],["palette","باليتة ألوان","design",3],["readable","سهل القراية","design",3],["alignment","محاذاة","design",3],["typography","فن الخطوط","design",3],["portfolio","بورتفوليو (أعمالك)","design",3],
["campaign","حملة","work",3],["budget","ميزانية","work",3],["quote","عرض سعر","work",3],["invoice","فاتورة","work",3],["contract","عقد","work",3],["approve","يوافق على","work",3],["agree","يتفق / يوافق","work",3],["suggest","يقترح","work",3],["explain","يشرح","work",3],["improve","يحسّن","work",3],["solve","يحل","work",3],["support","دعم","work",3],["skill","مهارة","work",3],["goal","هدف","work",3],["experience","خبرة","work",3],["responsible","مسؤول","work",3],["promotion","ترقية","work",3],["interview","مقابلة شغل","work",3],["team","فريق","work",3],["client","عميل","work",3],
["confident","واثق من نفسه","feel",3],["nervous","متوتر","feel",3],["proud","فخور","feel",3],["disappointed","محبط","feel",3],["grateful","ممتن","feel",3],["confused","متلخبط","feel",3],["relaxed","مرتاح","feel",3],
["available","متاح","adj",3],["necessary","ضروري","adj",3],["possible","ممكن","adj",3],["impossible","مستحيل","adj",3],["similar","شبه","adj",3],["different","مختلف","adj",3],["useful","مفيد","adj",3],["simple","بسيط","adj",3],["modern","حديث","adj",3],["professional","احترافي","adj",3],["creative","مبدع","adj",3],["honest","صريح / أمين","adj",3],["polite","مؤدب","adj",3],["busy","مشغول","adj",3],
["reservation","حجز","travel",3],["delay","تأخير","travel",3],["destination","المكان اللي رايحله","travel",3],["abroad","برا البلد","travel",3],
["advertisement","إعلان","media",3],["audience","الجمهور","media",3],["post","بوست","media",3],["followers","المتابعين","media",3],["engagement","التفاعل","media",3],["brand","براند","media",3],["video","فيديو","media",3],["caption","كابشن","media",3],
["deep cleaning","تنضيف عميق","clean",3],["disinfect","يطهر","clean",3],["equipment","معدات","clean",3],["detergent","منظف","clean",3],["upholstery","التنجيد (كنب وكراسي)","clean",3],
/* lvl 4 = B2 */
["deliverable","المطلوب تسليمه","work",4],["stakeholder","صاحب مصلحة","work",4],["negotiate","يتفاوض","work",4],["prioritize","يرتب الأولويات","work",4],["delegate","يفوّض","work",4],["consistent","ثابت / متسق","work",4],["efficient","كفء","work",4],["reliable","يُعتمد عليه","work",4],["approach","طريقة / أسلوب","work",4],["outcome","النتيجة","work",4],["insight","فهم عميق","work",4],["leverage","يستغل (يستفيد من)","work",4],["proposal","مقترح","work",4],["scope","نطاق الشغل","work",4],["milestone","مرحلة مهمة","work",4],
["hierarchy","تسلسل","design",4],["whitespace","مساحة فاضية","design",4],["cohesive","متماسك","design",4],["minimalist","بسيط جدًا (مينيمال)","design",4],["vibrant","زاهي","design",4],["subtle","هادي / خفيف","design",4],["legible","مقروء","design",4],["iteration","نسخة جديدة بعد تعديل","design",4],["rationale","السبب المنطقي","design",4],["guideline","دليل استخدام","design",4],["art director","آرت دايركتور","design",4],["rebranding","تجديد الهوية","design",4],["concept","فكرة (كونسبت)","design",4],["aesthetic","ذوق بصري","design",4],
["overwhelmed","مضغوط جدًا","feel",4],["thrilled","فرحان جدًا","feel",4],["frustrated","متضايق ومحبط","feel",4],["motivated","عنده دافع","feel",4],["reluctant","متردد","feel",4],
["significant","مهم / كبير","adj",4],["accurate","دقيق","adj",4],["appropriate","مناسب","adj",4],["essential","أساسي","adj",4],["obvious","واضح","adj",4],["flexible","مرن","adj",4],["temporary","مؤقت","adj",4],["permanent","دائم","adj",4],["ambitious","طموح","adj",4],["persuasive","مقنع","adj",4],
["achieve","يحقق","verb",4],["acknowledge","يعترف بـ","verb",4],["clarify","يوضح","verb",4],["emphasize","يأكد على","verb",4],["evaluate","يقيّم","verb",4],["implement","ينفذ","verb",4],["maintain","يحافظ على","verb",4],["require","يتطلب","verb",4],["adapt","يتأقلم","verb",4],["anticipate","يتوقع","verb",4]
];
var EW_GR=[
/* [sentence with ___, options, correct index, Arabic note, level] */
["I ___ a graphic designer.",["am","is","are"],0,"مع I بنستخدم am",1],
["She ___ from Cairo.",["am","is","are"],1,"مع he/she/it بنستخدم is",1],
["They ___ in the office now.",["is","am","are"],2,"مع they/we/you بنستخدم are",1],
["He ___ coffee every morning.",["drink","drinks","drinking"],1,"المضارع البسيط مع he بياخد s",1],
["We ___ like spicy food.",["doesn't","don't","isn't"],1,"النفي مع we = don't",1],
["___ you speak English?",["Does","Do","Are"],1,"السؤال مع you = Do",1],
["This is ___ apple.",["a","an","the"],1,"an قبل صوت متحرك",1],
["I have ___ new laptop.",["a","an","—"],0,"a قبل صوت ساكن",1],
["My keys are ___ the table.",["on","in","at"],0,"on = على سطح",1],
["The meeting is ___ Monday.",["in","on","at"],1,"on مع الأيام",1],
["I wake up ___ 7 o'clock.",["in","on","at"],2,"at مع الساعة",1],
["My birthday is ___ March.",["at","on","in"],2,"in مع الشهور",1],
["There ___ two chairs in the room.",["is","are","be"],1,"There are مع الجمع",1],
["Look! It ___ now.",["rains","is raining","rain"],1,"الحاجة اللي بتحصل دلوقتي = مضارع مستمر",1],
["I ___ my homework yesterday.",["do","did","done"],1,"امبارح = ماضي",1],
["She ___ TV last night.",["watch","watches","watched"],2,"last night = ماضي (ed)",1],
["___ is your name?",["What","Where","Who"],0,"What = إيه",1],
["___ do you live?",["When","Where","Why"],1,"Where = فين",1],
["I can ___ English a little.",["speak","speaks","speaking"],0,"بعد can الفعل من غير إضافات",1],
["These ___ my friends.",["is","are","am"],1,"These جمع = are",1],
["I'm ___ than my brother.",["tall","taller","tallest"],1,"مقارنة بين اتنين = er + than",2],
["This is the ___ day of my life!",["good","better","best"],2,"التفضيل = the best",2],
["Cairo is ___ than Alexandria.",["bigger","more big","biggest"],0,"big → bigger",2],
["This design is ___ than the old one.",["more modern","moderner","most modern"],0,"الكلمات الطويلة = more",2],
["I was ___ when you called.",["sleep","sleeping","slept"],1,"الماضي المستمر = was + ing",2],
["They ___ playing football at 5 pm yesterday.",["was","were","are"],1,"they = were",2],
["I ___ to Alexandria next week.",["go","am going","went"],1,"خطة محددة = am going",2],
["It ___ rain tomorrow, I think.",["will","is","does"],0,"توقع = will",2],
["You ___ wear a helmet. It's the law.",["must","can","might"],0,"إلزام = must",2],
["You ___ see a doctor. (نصيحة)",["should","must","can"],0,"نصيحة = should",2],
["___ you help me, please?",["Could","Should","Must"],0,"طلب مؤدب = Could you",2],
["I don't have ___ money.",["some","any","a"],1,"النفي = any",2],
["Would you like ___ tea?",["some","any","many"],0,"العرض = some",2],
["How ___ sugar do you want?",["many","much","lot"],1,"much مع اللي مبيتعدش",2],
["How ___ colours are in the logo?",["much","many","lot"],1,"many مع اللي بيتعد",2],
["She is good ___ drawing.",["in","at","on"],1,"good at",2],
["I'm interested ___ UI design.",["on","in","at"],1,"interested in",2],
["We arrived ___ the airport late.",["to","at","in"],1,"arrive at (مكان صغير)",2],
["He ___ never been to London.",["has","have","is"],0,"he = has + V3",3],
["I have ___ finished the logo.",["yet","already","since"],1,"already = خلاص (في الإثبات)",3],
["Have you sent the file ___?",["yet","already","ever"],0,"yet في السؤال والنفي",3],
["I've worked here ___ 2019.",["for","since","from"],1,"since + بداية الوقت",3],
["I've worked here ___ five years.",["for","since","during"],0,"for + مدة",3],
["If it rains, we ___ at home.",["stay","will stay","would stay"],1,"Conditional 1: If + مضارع, will",3],
["If I ___ rich, I would travel the world.",["am","were","will be"],1,"Conditional 2: If + were",3],
["The logo ___ designed by Mohamed.",["was","were","is being"],0,"مبني للمجهول: was + V3",3],
["The files ___ sent yesterday.",["was","were","are"],1,"جمع ماضي مجهول = were + V3",3],
["English ___ all over the world.",["speaks","is spoken","spoke"],1,"مبني للمجهول مضارع",3],
["She asked me where I ___.",["live","lived","living"],1,"الكلام المنقول بيرجع ماضي",3],
["I'm used to ___ early.",["wake","waking","woke"],1,"used to + ing = متعود",3],
["I used to ___ in Giza.",["live","living","lived"],0,"used to + فعل = كنت زمان",3],
["He's the designer ___ made our logo.",["which","who","where"],1,"who للأشخاص",3],
["This is the app ___ I told you about.",["who","which","where"],1,"which للحاجات",3],
["I'm looking forward ___ you.",["to meet","to meeting","meeting"],1,"look forward to + ing",3],
["Do you mind ___ the window?",["open","to open","opening"],2,"mind + ing",3],
["I decided ___ a new course.",["take","to take","taking"],1,"decide + to",3],
["If I had known, I ___ you.",["would tell","would have told","will tell"],1,"Conditional 3",4],
["I wish I ___ more time.",["have","had","will have"],1,"wish + ماضي = أمنية دلوقتي",4],
["The project ___ by the time the client called.",["finished","had been finished","has finished"],1,"ماضي تام مجهول",4],
["Not only ___ late, but he also forgot the file.",["he was","was he","he is"],1,"Not only + قلب (inversion)",4],
["She suggested ___ the meeting.",["to postpone","postponing","postpone"],1,"suggest + ing",4],
["It's high time we ___ the website.",["update","updated","will update"],1,"It's time + ماضي",4],
["Hardly ___ arrived when it started raining.",["we had","had we","we have"],1,"Hardly + قلب",4],
["The design needs ___.",["to improve","improving","improve"],1,"needs + ing = محتاج يتعمله",4],
["By next year, I ___ as an art director.",["will work","will have been working","work"],1,"مستقبل تام مستمر",4],
["He denied ___ the email.",["to delete","deleting","delete"],1,"deny + ing",4],
["Unless you ___, you'll miss the bus.",["hurry","don't hurry","will hurry"],0,"unless = if not",4],
["She's the person ___ advice I trust most.",["who","whose","which"],1,"whose = بتاعه",4]
];
var EW_IRR=[
["be","was/were","been","يكون",1],["go","went","gone","يروح",1],["have","had","had","عنده",1],["do","did","done","يعمل",1],["eat","ate","eaten","ياكل",1],["drink","drank","drunk","يشرب",1],["see","saw","seen","يشوف",1],["come","came","come","ييجي",1],["get","got","got","ياخد / يجيب",1],["make","made","made","يصنع / يعمل",1],["take","took","taken","ياخد",1],["give","gave","given","يدي",1],["write","wrote","written","يكتب",1],["read","read","read","يقرا",1],["buy","bought","bought","يشتري",1],["sleep","slept","slept","ينام",1],["sit","sat","sat","يقعد",1],["run","ran","run","يجري",1],["say","said","said","يقول",1],["tell","told","told","يحكي / يقول لـ",1],
["begin","began","begun","يبدأ",2],["bring","brought","brought","يجيب",2],["build","built","built","يبني",2],["choose","chose","chosen","يختار",2],["draw","drew","drawn","يرسم",2],["drive","drove","driven","يسوق",2],["fall","fell","fallen","يقع",2],["feel","felt","felt","يحس",2],["find","found","found","يلاقي",2],["forget","forgot","forgotten","ينسى",2],["know","knew","known","يعرف",2],["leave","left","left","يمشي / يسيب",2],["lose","lost","lost","يضيع / يخسر",2],["meet","met","met","يقابل",2],["pay","paid","paid","يدفع",2],["send","sent","sent","يبعت",2],["sell","sold","sold","يبيع",2],["speak","spoke","spoken","يتكلم",2],["spend","spent","spent","يصرف",2],["think","thought","thought","يفكر",2],["understand","understood","understood","يفهم",2],["wear","wore","worn","يلبس",2],["win","won","won","يكسب",2],["teach","taught","taught","يعلّم",2],["catch","caught","caught","يمسك",2],["fly","flew","flown","يطير",2],["keep","kept","kept","يحتفظ",2],["put","put","put","يحط",2],["cut","cut","cut","يقص",2],["let","let","let","يسيب / يخلي",2],
["break","broke","broken","يكسر",3],["forgive","forgave","forgiven","يسامح",3],["hide","hid","hidden","يستخبى / يخبي",3],["lead","led","led","يقود",3],["light","lit","lit","ينوّر / يولّع",3],["ride","rode","ridden","يركب",3],["rise","rose","risen","يطلع / يرتفع",3],["shake","shook","shaken","يهز",3],["shine","shone","shone","يلمع",3],["steal","stole","stolen","يسرق",3],["swim","swam","swum","يعوم",3],["throw","threw","thrown","يرمي",3],["wake","woke","woken","يصحى",3],["bite","bit","bitten","يعض",3],["freeze","froze","frozen","يجمد",3],["hang","hung","hung","يعلّق",3],["seek","sought","sought","يدور على",3],["tear","tore","torn","يقطع (ورق)",3],["bend","bent","bent","يثني",3]
];
var EW_OPP=[
["big","small",1],["hot","cold",1],["happy","sad",1],["fast","slow",1],["open","close",1],["day","night",1],["clean","dirty",1],["old","new",1],["easy","difficult",1],["up","down",1],["left","right",1],["early","late",1],["buy","sell",1],["come","go",1],["light","dark",1],["full","empty",1],["long","short",1],["first","last",1],
["cheap","expensive",2],["start","finish",2],["remember","forget",2],["arrive","leave",2],["borrow","lend",2],["win","lose",2],["push","pull",2],["safe","dangerous",2],["quiet","noisy",2],["strong","weak",2],["rich","poor",2],["wide","narrow",2],["thick","thin",2],["true","false",2],
["accept","refuse",3],["increase","decrease",3],["simple","complex",3],["modern","traditional",3],["temporary","permanent",3],["polite","rude",3],["possible","impossible",3],["include","exclude",3],["agree","disagree",3],["success","failure",3],["generous","mean",3],["visible","invisible",3],
["approve","reject",4],["expand","shrink",4],["abundant","scarce",4],["optimistic","pessimistic",4],["vague","specific",4],["flexible","rigid",4],["ancient","modern",4],["minor","major",4],["voluntary","compulsory",4],["reluctant","eager",4]
];

  var LV=[[1,"A1","مبتدئ"],[2,"A2","أساسي"],[3,"B1","متوسط"],[4,"B2","فوق المتوسط"]];
  var CATS={time:"الوقت",food:"الأكل",home:"البيت",family:"العيلة",color:"الألوان",adj:"صفات",verb:"أفعال",city:"المدينة",work:"الشغل",tech:"تكنولوجيا",shop:"الشرا",body:"الجسم",weather:"الجو",design:"التصميم",travel:"السفر",feel:"المشاعر",clean:"التنضيف",media:"السوشيال ميديا"};
  var GAMES=[
    ["mean","🎯","المعنى","شوف الكلمة واختار معناها"],
    ["match","🃏","وصّل","وصّل كل كلمة بمعناها"],
    ["scr","🔤","رتّب الحروف","كوّن الكلمة من حروف متلخبطة"],
    ["spell","🐝","التهجئة","اسمع الكلمة واكتبها صح"],
    ["speed","⏱️","صح ولا غلط","أكبر عدد في 60 ثانية"],
    ["gram","📝","جرامر","اختار الكلمة الصح في الجملة"],
    ["irr","🔁","الأفعال الشاذة","ماضي وتصريف تالت"],
    ["opp","↔️","العكس","اختار عكس الكلمة"],
    ["search","🔍","بحث الكلمات","لاقي الكلمات المستخبية"],
    ["hang","🪢","خمّن الكلمة","حرف حرف قبل ما المحاولات تخلص"]
  ];
  function boot(){
    var host=document.getElementById("vpHost");if(!host||!host.shadowRoot||typeof S==="undefined")return setTimeout(boot,400);
    var R=host.shadowRoot,sec=R.getElementById("p-games");if(!sec)return setTimeout(boot,400);
    var tabs=sec.querySelector(".gmTabs");if(!tabs)return setTimeout(boot,400);
    var en=function(){return host.getAttribute("lang")==="en"},T=function(a,b){return en()?b:a};
    var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
    var LSget=function(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}},LSset=function(k,v){try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
    function prog(id){if(!S.vp)S.vp={};if(!S.vp.games)S.vp.games={};var g=S.vp.games;if(!g.lv)g.lv={};var k="ew_"+id;if(!g.lv[k])g.lv[k]={u:1,s:{}};return g.lv[k]}
    function starsOf(id){var s=0,p=(S.vp&&S.vp.games&&S.vp.games.lv&&S.vp.games.lv["ew_"+id])||null;if(p)for(var k in p.s)s+=p.s[k];return s}
    function totalStars(){var t=0;GAMES.forEach(function(g){t+=starsOf(g[0])});return t}
    var AC=null;function tone(f,d,type,vol){try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||"sine";o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol||.14,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+(d||.2));o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+(d||.2)+.05)}catch(e){}}
    function good(){tone(660,.12);setTimeout(function(){tone(880,.16)},90)}
    function bad(){tone(190,.25,"square",.08)}
    function voice(){try{var vs=speechSynthesis.getVoices();return vs.filter(function(v){return /en[-_]US/i.test(v.lang)&&/google|samantha|aria|jenny|natural/i.test(v.name)})[0]||vs.filter(function(v){return /en[-_]US/i.test(v.lang)})[0]||vs.filter(function(v){return /^en/i.test(v.lang)})[0]||null}catch(e){return null}}
    function say(t,rate){try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang="en-US";var v=voice();if(v)u.voice=v;u.rate=rate||.85;speechSynthesis.speak(u)}catch(e){}}
    try{speechSynthesis.getVoices()}catch(e){}
    function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
    function pick(a,n){return shuf(a).slice(0,n)}

    var st=document.createElement("style");
    st.textContent=
      ".ewLv{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}.ewLv button{min-height:36px;padding:0 13px;border-radius:99px;background:var(--card2);color:var(--ink);font-weight:700;font-size:13px}.ewLv button small{font-weight:500;opacity:.7;margin-inline-start:4px}.ewLv button.on{background:var(--pill);color:var(--pillInk)}"+
      ".ewGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}.ewCard{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:14px;border-radius:18px;background:var(--card2);text-align:start;color:var(--ink);min-height:112px;transition:transform .15s}.ewCard:active{transform:scale(.97)}.ewCard .ic{font-size:26px;line-height:1}.ewCard b{font-size:15px}.ewCard span{font-size:12px;color:var(--mute);line-height:1.4}.ewCard i{font-style:normal;font-size:12px;color:#d9a520;letter-spacing:1px;margin-top:auto}"+
      ".ewB{position:relative;background:#14161b;color:#ece8e1;border-radius:22px;padding:16px;min-height:400px;display:flex;flex-direction:column;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(255,255,255,.05)}"+
      ".ewTop{display:flex;align-items:center;gap:10px;direction:rtl}.ewTop .bk{width:38px;height:38px;border-radius:12px;background:#22252d;color:#ece8e1;font-size:18px;display:grid;place-items:center}.ewTop .tt{flex:1;min-width:0}.ewTop .tt b{display:block;font-size:14.5px;color:#fff}.ewTop .tt small{font-size:11.5px;color:#9a9aa5}.ewTop .sc{font-weight:800;color:#f2c94c;font-size:14px;white-space:nowrap}"+
      ".ewPr{display:flex;gap:4px;margin:12px 0 4px;direction:ltr}.ewPr i{flex:1;height:4px;border-radius:4px;background:#3a3d46}.ewPr i.ok{background:#6fcf8f}.ewPr i.no{background:#e9748a}.ewPr i.cur{background:#8fa8ff}"+
      ".ewQ{flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:8px;padding:10px 0;text-align:center}.ewQ .w{font-family:Georgia,'Times New Roman',serif;font-size:clamp(30px,8vw,46px);color:#fff;direction:ltr;line-height:1.2;word-break:break-word}.ewQ .ar{font-size:clamp(22px,5.5vw,30px);color:#fff;direction:rtl}.ewQ .sub{font-size:13px;color:#9a9aa5;direction:rtl}.ewQ .sent{font-family:Georgia,serif;font-size:clamp(20px,5vw,28px);direction:ltr;color:#fff;line-height:1.6}.ewQ .sent u{text-decoration:none;border-bottom:3px solid #8fa8ff;padding:0 .4em;color:#8fa8ff}"+
      ".ewSp{background:none;color:#8fa8ff;font-size:13px;font-weight:700;padding:4px 10px;border-radius:9px;border:1px solid #2f3340}"+
      ".ewOpts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.ewOpts button{min-height:56px;border-radius:14px;background:#22252d;color:#ece8e1;font-weight:700;font-size:16px;padding:6px 10px;line-height:1.3}.ewOpts button.en{font-family:Georgia,serif;direction:ltr;font-size:18px}.ewOpts button.ok{background:#2f6b45;color:#fff}.ewOpts button.no{background:#7a2f3c;color:#fff}.ewOpts button:disabled{opacity:1}"+
      ".ewNote{direction:rtl;text-align:center;font-size:13.5px;color:#cfd2da;min-height:22px;margin-top:8px}"+
      ".ewMt{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.ewMt .col{display:flex;flex-direction:column;gap:8px}.ewMt button{min-height:52px;border-radius:13px;background:#22252d;color:#ece8e1;font-weight:700;font-size:15px;padding:4px 8px}.ewMt .e button{font-family:Georgia,serif;direction:ltr;font-size:17px}.ewMt button.sel{background:#3b4a7a;box-shadow:inset 0 0 0 2px #8fa8ff}.ewMt button.done{visibility:hidden}.ewMt button.no{background:#7a2f3c}"+
      ".ewSlots{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;direction:ltr;margin:6px 0}.ewSlots span{width:clamp(30px,8vw,42px);height:clamp(38px,10vw,50px);border-bottom:3px solid #5c606b;display:grid;place-items:center;font-family:Georgia,serif;font-size:clamp(22px,6vw,30px);color:#fff;text-transform:lowercase}.ewSlots span.f{border-color:#8fa8ff}.ewSlots.ok span{border-color:#6fcf8f;color:#6fcf8f}.ewSlots.no span{border-color:#e9748a;animation:ewSh .3s}"+
      ".ewTiles{display:flex;gap:7px;justify-content:center;flex-wrap:wrap;direction:ltr;margin-top:8px}.ewTiles button{width:clamp(40px,10.5vw,52px);height:clamp(44px,11.5vw,56px);border-radius:12px;background:#2a2e38;color:#fff;font-family:Georgia,serif;font-size:clamp(20px,5.5vw,26px);box-shadow:0 3px 0 #0b0c10}.ewTiles button:disabled{opacity:.2}"+
      ".ewIn{width:100%;max-width:340px;margin:8px auto 0;display:block;background:#22252d;border:2px solid #3a3d46;border-radius:14px;color:#fff;font-family:Georgia,serif;font-size:24px;text-align:center;padding:10px;direction:ltr;outline:none}.ewIn:focus{border-color:#8fa8ff}.ewIn.ok{border-color:#6fcf8f}.ewIn.no{border-color:#e9748a;animation:ewSh .3s}"+
      ".ewRow{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px;direction:rtl}.ewBtn{min-height:44px;padding:0 18px;border-radius:13px;background:#22252d;color:#ece8e1;font-weight:700;font-size:14px}.ewBtn.p{background:#8fa8ff;color:#10131c}"+
      ".ewTF{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}.ewTF button{min-height:66px;border-radius:16px;font-size:28px;font-weight:800}.ewTF .y{background:#2f6b45;color:#fff}.ewTF .n{background:#7a2f3c;color:#fff}.ewTime{height:6px;border-radius:6px;background:#3a3d46;overflow:hidden;margin-top:12px;direction:ltr}.ewTime i{display:block;height:100%;background:#f2c94c;transition:width 1s linear}"+
      ".ewWS{display:grid;gap:3px;margin:8px auto 0;direction:ltr;touch-action:none;user-select:none;-webkit-user-select:none}.ewWS b{display:grid;place-items:center;aspect-ratio:1;border-radius:8px;background:#22252d;color:#ece8e1;font-family:Georgia,serif;font-size:clamp(15px,4.3vw,21px);font-weight:600;text-transform:uppercase}.ewWS b.s{background:#3b4a7a;color:#fff}.ewWS b.f{background:#2f6b45;color:#fff}"+
      ".ewWL{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:10px;direction:ltr}.ewWL span{font-size:13px;padding:5px 10px;border-radius:9px;background:#22252d;color:#cfd2da}.ewWL span small{color:#9a9aa5;margin-left:5px;direction:rtl;unicode-bidi:isolate}.ewWL span.f{background:#2f6b45;color:#fff;text-decoration:line-through}"+
      ".ewKB{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;direction:ltr;margin-top:10px}.ewKB button{width:clamp(28px,8.2vw,40px);height:42px;border-radius:9px;background:#2a2e38;color:#fff;font-weight:700;font-size:16px;text-transform:uppercase}.ewKB button.ok{background:#2f6b45}.ewKB button.no{background:#4a2730;color:#a88}"+
      ".ewLives{direction:ltr;font-size:20px;letter-spacing:3px}"+
      ".ewEnd{position:absolute;inset:0;background:rgba(14,15,19,.96);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;direction:rtl;padding:20px;animation:ewIn .3s}.ewEnd .big{font-size:44px;color:#f2c94c;letter-spacing:6px}.ewEnd h3{margin:0;font-size:21px;color:#fff}.ewEnd p{margin:0;color:#cfd2da;font-size:14px;line-height:1.7}"+
      "@keyframes ewSh{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}@keyframes ewIn{from{opacity:0}}";
    R.appendChild(st);

    var ICON='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 9h4M9 9v6M14 15l2-6 2 6M14.7 13h2.6"/></svg>';
    var P=document.createElement("div");P.className="gmP";P.dataset.gp="engw";
    P.innerHTML='<div class="gmHd">'+ICON.replace('width="18" height="18"','width="44" height="44"')+'<div><h2>'+T("ألعاب الكلمات","Word games")+'</h2><p>'+T("10 ألعاب إنجليزي: كلمات، تهجئة، جرامر، أفعال، وسرعة. كلها من غير نت","10 English games, all offline")+'</p></div></div><div class="card gW" id="ewW"></div>';
    sec.appendChild(P);
    var W=P.querySelector("#ewW");
    function tabBtn(){var b=tabs.querySelector("[data-gmw]");if(b)return b;b=document.createElement("button");b.dataset.gmw="1";b.setAttribute("role","tab");tabs.appendChild(b);paintTab();return b}
    function paintTab(){var b=tabs.querySelector("[data-gmw]");if(!b)return;b.innerHTML=ICON+'<span>'+T("كلمات","Words")+'</span><small>★'+totalStars()+'</small>';b.classList.toggle("on",P.classList.contains("on"))}
    new MutationObserver(function(){if(!tabs.querySelector("[data-gmw]"))tabBtn()}).observe(tabs,{childList:true});tabBtn();
    function openMe(){sec.querySelectorAll(".gmP").forEach(function(p){p.classList.toggle("on",p===P)});tabs.querySelectorAll("button").forEach(function(b){var on=!!b.dataset.gmw;b.classList.toggle("on",on);b.setAttribute("aria-selected",on)});LSset("vp-eng-on",null);LSset("vp-ew-on",1);menu()}
    R.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-gmw]");if(b&&tabs.contains(b)){e.stopPropagation();openMe();return}
      var g=e.target.closest&&e.target.closest("[data-gmt],[data-gme]");if(g&&tabs.contains(g)){LSset("vp-ew-on",null);stop();setTimeout(function(){P.classList.remove("on");paintTab()},0)}},true);
    var wasOn=false;new MutationObserver(function(){var on=sec.classList.contains("on");if(on&&!wasOn){wasOn=true;if(LSget("vp-ew-on"))setTimeout(openMe,80)}else if(!on&&wasOn){wasOn=false;stop()}}).observe(sec,{attributes:true,attributeFilter:["class"]});
    new MutationObserver(function(){var t=R.querySelector('#pn .tiles [data-go="games"] .mute');if(t&&t.textContent.indexOf("كلمات")<0&&t.textContent.indexOf("words")<0)t.textContent=T("9 ألعاب ذكاء + تدريب إنجليزي + 10 ألعاب كلمات","9 brain games + English practice + 10 word games")}).observe(R.getElementById("pn"),{childList:true,subtree:true});

    var lvl=+(LSget("vp-ew-lvl")||1)||1,cur=null,timers=[];
    function later(f,ms){var t=setTimeout(f,ms);timers.push(t);return t}
    function stop(){timers.forEach(clearTimeout);timers=[];if(cur&&cur.iv)clearInterval(cur.iv);cur=null;try{speechSynthesis.cancel()}catch(e){}}
    function voc(min){var a=EW_VOC.filter(function(v){return v[3]<=lvl});var c=a.filter(function(v){return v[3]===lvl});return c.length>=(min||10)?c.concat(pick(a.filter(function(v){return v[3]<lvl}),Math.min(12,a.length-c.length))):a}
    function single(a){return a.filter(function(v){return /^[a-z]+$/.test(v[0])})}
    function distract(w,pool,key,n){var same=pool.filter(function(v){return v!==w&&v[2]===w[2]&&v[key]!==w[key]}),other=pool.filter(function(v){return v!==w&&v[2]!==w[2]&&v[key]!==w[key]});var out=pick(same,n);if(out.length<n)out=out.concat(pick(other,n-out.length));return out}

    function menu(){stop();
      var h='<div class="ewLv">'+LV.map(function(l){return '<button data-ewl="'+l[0]+'" class="'+(l[0]===lvl?"on":"")+'">'+l[1]+'<small>'+l[2]+'</small></button>'}).join("")+'</div><div class="ewGrid">'+
        GAMES.map(function(g){var p=(S.vp&&S.vp.games&&S.vp.games.lv&&S.vp.games.lv["ew_"+g[0]])||{s:{}},s=p.s[lvl]||0;return '<button class="ewCard" data-ewg="'+g[0]+'"><span class="ic">'+g[1]+'</span><b>'+g[2]+'</b><span>'+g[3]+'</span><i>'+"★".repeat(s)+'<span style="opacity:.3">'+"★".repeat(3-s)+'</span></i></button>'}).join("")+'</div>';
      W.innerHTML=h;paintTab()}
    W.addEventListener("click",function(e){var l=e.target.closest("[data-ewl]");if(l){lvl=+l.dataset.ewl;LSset("vp-ew-lvl",lvl);menu();return}
      var g=e.target.closest("[data-ewg]");if(g){run(g.dataset.ewg);return}
      var a=e.target.closest("[data-ewa]");if(a){var k=a.dataset.ewa;if(k==="menu")menu();else if(k==="again")run(cur?cur.id:a.dataset.id);else if(k==="say"&&a.dataset.t)say(a.dataset.t,a.dataset.slow?.55:.85);return}});

    function board(id,sub){var g=GAMES.filter(function(x){return x[0]===id})[0];W.innerHTML='<div class="ewB" id="ewBd"><div class="ewTop"><button class="bk" data-ewa="menu" aria-label="رجوع">→</button><div class="tt"><b>'+g[1]+' '+g[2]+'</b><small>'+LV[lvl-1][1]+' · '+(sub||g[3])+'</small></div><span class="sc" id="ewSc"></span></div><div class="ewPr" id="ewPr"></div><div id="ewM" style="flex:1;display:flex;flex-direction:column"></div></div>';return W.querySelector("#ewM")}
    function bar(n,res,i){var b=W.querySelector("#ewPr");if(!b)return;var h="";for(var k=0;k<n;k++)h+='<i class="'+(res[k]===1?"ok":res[k]===0?"no":k===i?"cur":"")+'"></i>';b.innerHTML=h}
    function score(t){var s=W.querySelector("#ewSc");if(s)s.textContent=t}
    function finish(id,pct,line){var s=pct>=.9?3:pct>=.7?2:pct>=.4?1:0;var p=prog(id);if(s>(p.s[lvl]||0)){p.s[lvl]=s;try{save()}catch(e){}}
      var msg=s===3?T("ممتاز! 👏","Excellent!"):s===2?T("شغل حلو 👍","Nice work!"):s===1?T("كويس، كمّل تمرين","Good, keep going"):T("جرب تاني","Try again");
      if(s>=2)setTimeout(function(){tone(523,.12);setTimeout(function(){tone(659,.12)},110);setTimeout(function(){tone(784,.22)},220)},50);
      var b=W.querySelector("#ewBd");if(!b)return;var d=document.createElement("div");d.className="ewEnd";d.innerHTML='<div class="big">'+"★".repeat(s)+'<span style="opacity:.25">'+"★".repeat(3-s)+'</span></div><h3>'+msg+'</h3><p>'+line+'</p><div class="ewRow"><button class="ewBtn p" data-ewa="again" data-id="'+id+'">'+T("العب تاني","Play again")+'</button><button class="ewBtn" data-ewa="menu">'+T("كل الألعاب","All games")+'</button></div>';b.appendChild(d);paintTab()}

    /* ---- لعبة: اختيار من متعدد (المعنى / العكس / جرامر / الأفعال الشاذة) ---- */
    function mcq(id,items,render,N){
      var i=0,res=[],ok=0,M=board(id);cur={id:id};
      function show(){if(!cur||cur.id!==id)return;bar(N,res,i);score(ok+"/"+N);if(i>=N){finish(id,ok/N,T("جاوبت صح ","Correct: ")+ok+" / "+N);return}
        var q=render(items[i]);M.innerHTML='<div class="ewQ">'+q.q+'</div><div class="ewOpts">'+q.o.map(function(o,k){return '<button data-k="'+k+'" class="'+(q.en?"en":"")+'">'+esc(o)+'</button>'}).join("")+'</div><div class="ewNote" id="ewNt"></div>';
        if(q.speak)later(function(){say(q.speak)},250);
        M.querySelectorAll(".ewOpts button").forEach(function(b){b.onclick=function(){if(M.dataset.lock)return;M.dataset.lock=1;var k=+b.dataset.k,right=k===q.a;M.querySelectorAll(".ewOpts button")[q.a].classList.add("ok");if(!right)b.classList.add("no");res[i]=right?1:0;if(right){ok++;good()}else bad();if(q.note)M.querySelector("#ewNt").innerHTML=q.note;if(q.after)say(q.after);
          later(function(){delete M.dataset.lock;i++;show()},right?(q.note?1500:800):(q.note?2600:1700))}})}
      cur.key=function(e){var n=+e.key;if(n>=1&&n<=4){var b=M.querySelectorAll(".ewOpts button")[n-1];if(b){b.click();return true}}};
      show()}
    function gMean(){var pool=voc(10),items=pick(pool,10);mcq("mean",items,function(w,ix){var rev=Math.random()<.4;var ds=distract(w,pool,rev?0:1,3),opts=shuf([w].concat(ds));var a=opts.indexOf(w);
        return rev?{q:'<div class="ar">'+esc(w[1])+'</div><div class="sub">'+T("اختار الكلمة الإنجليزي","Choose the English word")+' · '+(CATS[w[2]]||"")+'</div>',o:opts.map(function(v){return v[0]}),a:a,en:1,after:w[0]}
          :{q:'<div class="w">'+esc(w[0])+'</div><button class="ewSp" data-ewa="say" data-t="'+esc(w[0])+'">🔊 '+T("اسمع","Listen")+'</button><div class="sub">'+(CATS[w[2]]||"")+'</div>',o:opts.map(function(v){return v[1]}),a:a,speak:w[0]}},10)}
    function gOpp(){var all=EW_OPP.filter(function(o){return o[2]<=lvl}),cl=all.filter(function(o){return o[2]===lvl}),items=pick(cl.length>=8?cl:all,8).map(function(o){return Math.random()<.5?[o[0],o[1]]:[o[1],o[0]]});var words=[];all.forEach(function(o){words.push(o[0],o[1])});
      mcq("opp",items,function(p){var ds=pick(words.filter(function(w){return w!==p[0]&&w!==p[1]}),3),opts=shuf([p[1]].concat(ds));return{q:'<div class="sub">'+T("إيه عكس الكلمة دي؟","What is the opposite?")+'</div><div class="w">'+esc(p[0])+'</div>',o:opts,a:opts.indexOf(p[1]),en:1,speak:p[0],after:p[0]+", "+p[1]}},items.length)}
    function gGram(){var all=EW_GR.filter(function(g){return g[4]<=lvl}),cl=all.filter(function(g){return g[4]===lvl}),items=pick(cl.length>=10?cl:all,10);
      mcq("gram",items,function(g){var idx=g[1].map(function(_,k){return k}),order=shuf(idx),opts=order.map(function(k){return g[1][k]});var full=g[0].replace("___",g[1][g[2]]);
        return{q:'<div class="sent">'+esc(g[0]).replace("___","<u>?</u>")+'</div><div class="sub">'+T("اختار الكلمة اللي تكمل الجملة","Choose the missing word")+'</div>',o:opts,a:order.indexOf(g[2]),en:1,note:"💡 "+esc(g[3])+'<br><span style="font-family:Georgia,serif;direction:ltr;display:inline-block;color:#fff">'+esc(full)+'</span>',after:full}},items.length)}
    function gIrr(){var all=EW_IRR.filter(function(v){return v[4]<=lvl}),cl=all.filter(function(v){return v[4]===lvl}),items=pick(cl.length>=10?cl:all,10);
      mcq("irr",items,function(v){var f=Math.random()<.5?1:2,ans=v[f];var wrong=[v[0]+"ed",v[0].replace(/e$/,"")+"ed",f===1?v[2]:v[1]].filter(function(x){return x!==ans&&x!==v[0]});var others=pick(all.filter(function(x){return x!==v}).map(function(x){return x[f]}),3);var ds=[];wrong.concat(others).forEach(function(x){if(ds.length<3&&ds.indexOf(x)<0&&x!==ans)ds.push(x)});var opts=shuf([ans].concat(ds));
        return{q:'<div class="w">'+esc(v[0])+'</div><div class="sub">'+esc(v[3])+' · '+(f===1?T("الماضي (V2)؟","Past simple (V2)?"):T("التصريف التالت (V3)؟","Past participle (V3)?"))+'</div>',o:opts,a:opts.indexOf(ans),en:1,speak:v[0],note:'<span style="font-family:Georgia,serif;direction:ltr;display:inline-block;color:#fff">'+esc(v[0]+" → "+v[1]+" → "+v[2])+'</span>',after:v[0]+", "+v[1].replace("/"," or ")+", "+v[2]}},items.length)}

    /* ---- وصّل ---- */
    function gMatch(){var id="match",M=board(id),pool=voc(15),rounds=3,r=0,good1=0,total=0;cur={id:id};
      function round(){if(!cur||cur.id!==id)return;var res=[];for(var k=0;k<rounds;k++)res[k]=k<r?1:undefined;bar(rounds,res,r);if(r>=rounds){finish(id,good1/total,T("وصّلت من أول مرة ","First try: ")+good1+" / "+total);return}
        var ws=pick(pool,5),L=shuf(ws),Rr=shuf(ws),sel=null,left=5,miss={};
        M.innerHTML='<div class="ewNote">'+T("اختار كلمة وبعدين معناها","Tap a word, then its meaning")+'</div><div class="ewMt"><div class="col e">'+L.map(function(w){return '<button data-w="'+esc(w[0])+'">'+esc(w[0])+'</button>'}).join("")+'</div><div class="col a">'+Rr.map(function(w){return '<button data-w="'+esc(w[0])+'">'+esc(w[1])+'</button>'}).join("")+'</div></div>';
        M.querySelectorAll(".ewMt button").forEach(function(b){b.onclick=function(){var side=b.parentNode.classList.contains("e")?"e":"a";if(side==="e")say(b.dataset.w);
          if(!sel||sel.side===side){if(sel)sel.b.classList.remove("sel");sel={b:b,side:side};b.classList.add("sel");return}
          if(sel.b.dataset.w===b.dataset.w){good();total++;if(!miss[b.dataset.w])good1++;sel.b.classList.add("done");b.classList.add("done");sel=null;left--;score(good1+"/"+total);if(!left){r++;later(round,500)}}
          else{bad();miss[b.dataset.w]=1;miss[sel.b.dataset.w]=1;var a=sel.b;b.classList.add("no");a.classList.add("no");later(function(){b.classList.remove("no");a.classList.remove("no","sel")},450);sel=null}}})}
      round()}

    /* ---- رتّب الحروف ---- */
    function gScr(){var id="scr",M=board(id),items=pick(single(voc(10)).filter(function(v){return v[0].length>=3&&v[0].length<=10}),8),i=0,ok=0,res=[];cur={id:id};
      function show(){if(!cur||cur.id!==id)return;bar(items.length,res,i);score(ok+"/"+items.length);if(i>=items.length){finish(id,ok/items.length,T("كلمات صح ","Correct: ")+ok+" / "+items.length);return}
        var w=items[i],word=w[0],letters=word.split(""),sh;do{sh=shuf(letters)}while(sh.join("")===word&&word.length>2&&new Set(letters).size>1);var built=[],used=[],mist=0,hint=false;
        M.innerHTML='<div class="ewQ"><div class="ar">'+esc(w[1])+'</div><div class="sub">'+(CATS[w[2]]||"")+' · '+word.length+' '+T("حروف","letters")+'</div><div class="ewSlots" id="ewSl"></div><div class="ewTiles" id="ewTl"></div></div><div class="ewRow"><button class="ewBtn" id="ewDel">⌫ '+T("امسح","Delete")+'</button><button class="ewBtn" id="ewHint">💡 '+T("أول حرف","First letter")+'</button><button class="ewBtn" id="ewSkip">'+T("عدّي","Skip")+'</button></div>';
        var Sl=M.querySelector("#ewSl"),Tl=M.querySelector("#ewTl");
        function paint(){Sl.className="ewSlots";Sl.innerHTML=letters.map(function(_,k){return '<span class="'+(built[k]?"f":"")+'">'+(built[k]||"")+'</span>'}).join("");Tl.innerHTML=sh.map(function(c,k){return '<button data-k="'+k+'" '+(used[k]?"disabled":"")+'>'+c+'</button>'}).join("");
          Tl.querySelectorAll("button").forEach(function(b){b.onclick=function(){add(+b.dataset.k)}})}
        function add(k){if(used[k]||built.length>=word.length)return;used[k]=1;built.push(sh[k]);tone(520+built.length*30,.06);paint();if(built.length===word.length)check()}
        function check(){if(built.join("")===word){Sl.classList.add("ok");good();say(word);res[i]=mist||hint?0:1;if(!mist&&!hint)ok++;later(function(){i++;show()},900)}else{Sl.classList.add("no");bad();mist++;later(function(){built=[];used=[];if(hint){built=[word[0]];used[sh.indexOf(word[0])]=1}paint()},600)}}
        M.querySelector("#ewDel").onclick=function(){if(!built.length)return;var c=built.pop();for(var k=sh.length-1;k>=0;k--)if(used[k]&&sh[k]===c){used[k]=0;break}paint()};
        M.querySelector("#ewHint").onclick=function(){if(hint)return;hint=true;built=[word[0]];used=[];used[sh.indexOf(word[0])]=1;paint()};
        M.querySelector("#ewSkip").onclick=function(){res[i]=0;Sl.innerHTML=letters.map(function(c){return '<span class="f">'+c+'</span>'}).join("");say(word);later(function(){i++;show()},1100)};
        cur.key=function(e){if(e.key==="Backspace"){M.querySelector("#ewDel").click();return true}var c=e.key.toLowerCase();if(/^[a-z]$/.test(c)){for(var k=0;k<sh.length;k++)if(!used[k]&&sh[k]===c){add(k);return true}return true}};
        paint()}
      show()}

    /* ---- التهجئة ---- */
    function gSpell(){var id="spell",M=board(id),items=pick(single(voc(10)).filter(function(v){return v[0].length>=3}),10),i=0,ok=0,res=[];cur={id:id};
      function show(){if(!cur||cur.id!==id)return;bar(items.length,res,i);score(ok+"/"+items.length);if(i>=items.length){finish(id,ok/items.length,T("كتبتها صح ","Spelled right: ")+ok+" / "+items.length);return}
        var w=items[i],tries=0,hint=false;
        M.innerHTML='<div class="ewQ"><button class="ewSp" style="font-size:40px;border:none" data-ewa="say" data-t="'+esc(w[0])+'">🔊</button><div class="ewRow" style="margin:0"><button class="ewSp" data-ewa="say" data-slow="1" data-t="'+esc(w[0])+'">🐢 '+T("ببطء","Slow")+'</button></div><div class="ar" style="font-size:18px;color:#cfd2da">'+esc(w[1])+'</div><input class="ewIn" id="ewI" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="'+T("اكتب الكلمة","Type the word")+'"><div class="ewNote" id="ewNt"></div></div><div class="ewRow"><button class="ewBtn p" id="ewOk">'+T("تأكيد","Check")+'</button><button class="ewBtn" id="ewHint">💡 '+T("مساعدة","Hint")+'</button></div>';
        var I=M.querySelector("#ewI"),N=M.querySelector("#ewNt");later(function(){say(w[0]);try{I.focus()}catch(e){}},300);
        function check(){var v=I.value.trim().toLowerCase();if(!v)return;if(v===w[0]){I.className="ewIn ok";good();var full=!tries&&!hint;res[i]=full?1:0;if(full)ok++;N.textContent=full?T("مظبوط 👌","Perfect"):T("صح بعد محاولة","Right after a try");later(function(){i++;show()},900)}
          else{tries++;bad();I.className="ewIn no";later(function(){I.className="ewIn"},350);if(tries>=3){res[i]=0;N.innerHTML=T("الصح: ","Answer: ")+'<b style="font-family:Georgia,serif;color:#fff">'+esc(w[0])+'</b>';say(w[0]);later(function(){i++;show()},1800)}else N.textContent=T("قريب! جرب تاني","Close, try again")+" ("+(3-tries)+")"}}
        M.querySelector("#ewOk").onclick=check;I.onkeydown=function(e){e.__vpg=1;if(e.key==="Enter"){e.preventDefault();check()}};
        M.querySelector("#ewHint").onclick=function(){hint=true;N.innerHTML=T("بتبدأ بـ ","Starts with ")+'<b style="font-family:Georgia,serif;color:#fff">'+esc(w[0].slice(0,Math.ceil(w[0].length/3)))+'…</b> · '+w[0].length+' '+T("حروف","letters")}}
      show()}

    /* ---- صح ولا غلط (سرعة) ---- */
    function gSpeed(){var id="speed",M=board(id),pool=voc(20),left=60,ok=0,no=0,q=null;cur={id:id};var bb=W.querySelector("#ewPr");if(bb)bb.style.display="none";
      M.innerHTML='<div class="ewQ" id="ewQ"></div><div class="ewTF"><button class="n" id="ewN">✗</button><button class="y" id="ewY">✓</button></div><div class="ewTime"><i id="ewT" style="width:100%"></i></div><div class="ewNote">'+T("الكلمة دي معناها كده؟ (أسهم الكيبورد ← غلط / → صح)","Does it match? (← wrong / → right)")+'</div>';
      var Q=M.querySelector("#ewQ"),Tm=M.querySelector("#ewT");
      function next(){var w=pick(pool,1)[0],tr=Math.random()<.5,m=tr?w:distract(w,pool,1,1)[0];q={w:w,ok:tr};Q.innerHTML='<div class="w">'+esc(w[0])+'</div><div class="ar">= '+esc(m[1])+'</div>';score("✓"+ok+"  ✗"+no)}
      function ans(v){if(!q||left<=0)return;if(v===q.ok){ok++;tone(760,.07)}else{no++;bad();Q.style.animation="ewSh .3s";later(function(){Q.style.animation=""},300)}next()}
      M.querySelector("#ewY").onclick=function(){ans(true)};M.querySelector("#ewN").onclick=function(){ans(false)};
      cur.key=function(e){if(e.key==="ArrowRight"){ans(true);return true}if(e.key==="ArrowLeft"){ans(false);return true}};
      cur.iv=setInterval(function(){left--;Tm.style.width=(left/60*100)+"%";if(left<=0){clearInterval(cur.iv);var net=ok-no;var pct=net>=22?1:net>=15?.75:net>=8?.45:0;finish(id,pct,T("صح: ","Right: ")+ok+" · "+T("غلط: ","Wrong: ")+no+"<br>"+T("نجوم: 8 / 15 / 22 نقطة (الصح ناقص الغلط)","Stars at 8 / 15 / 22 net points"))}},1000);
      next()}

    /* ---- بحث الكلمات ---- */
    function gSearch(){var id="search",M=board(id),size=lvl<=1?8:lvl===2?9:10,dirs=lvl<=2?[[0,1],[1,0]]:[[0,1],[1,0],[1,1],[-1,1]];cur={id:id};var bb=W.querySelector("#ewPr");if(bb)bb.style.display="none";
      var cand=shuf(single(voc(12)).filter(function(v){return v[0].length>=3&&v[0].length<=size-1})),grid=[],words=[];for(var r=0;r<size;r++){grid.push([]);for(var c=0;c<size;c++)grid[r].push("")}
      for(var n=0;n<cand.length&&words.length<6;n++){var w=cand[n][0],placed=false;for(var t=0;t<80&&!placed;t++){var d=dirs[Math.floor(Math.random()*dirs.length)],r0=Math.floor(Math.random()*size),c0=Math.floor(Math.random()*size),rE=r0+d[0]*(w.length-1),cE=c0+d[1]*(w.length-1);if(rE<0||rE>=size||cE<0||cE>=size)continue;var okp=true;for(var k=0;k<w.length;k++){var g=grid[r0+d[0]*k][c0+d[1]*k];if(g&&g!==w[k]){okp=false;break}}if(!okp)continue;for(k=0;k<w.length;k++)grid[r0+d[0]*k][c0+d[1]*k]=w[k];words.push({w:cand[n],r:r0,c:c0,d:d,f:false});placed=true}}
      var abc="abcdefghijklmnoprstuwy";for(r=0;r<size;r++)for(c=0;c<size;c++)if(!grid[r][c])grid[r][c]=abc[Math.floor(Math.random()*abc.length)];
      var t0=Date.now(),found=0,a=null;
      M.innerHTML='<div class="ewNote">'+T("دوس على أول حرف وبعدين آخر حرف في الكلمة","Tap the first letter, then the last letter")+'</div><div class="ewWS" id="ewWS" style="grid-template-columns:repeat('+size+',1fr);max-width:'+(size*44)+'px;width:100%"></div><div class="ewWL" id="ewWL"></div>';
      var G=M.querySelector("#ewWS"),Lw=M.querySelector("#ewWL");
      function paint(){var h="";for(var r=0;r<size;r++)for(var c=0;c<size;c++)h+='<b data-r="'+r+'" data-c="'+c+'">'+grid[r][c]+'</b>';G.innerHTML=h;words.forEach(function(x){if(x.f)mark(x)});Lw.innerHTML=words.map(function(x){return '<span class="'+(x.f?"f":"")+'">'+esc(x.w[0])+'<small>'+esc(x.w[1])+'</small></span>'}).join("");score(found+"/"+words.length)}
      function cell(r,c){return G.querySelector('[data-r="'+r+'"][data-c="'+c+'"]')}
      function mark(x){for(var k=0;k<x.w[0].length;k++){var e=cell(x.r+x.d[0]*k,x.c+x.d[1]*k);if(e)e.classList.add("f")}}
      G.onclick=function(e){var b=e.target.closest("b");if(!b)return;var r=+b.dataset.r,c=+b.dataset.c;if(!a){a={r:r,c:c};b.classList.add("s");return}
        if(a.r===r&&a.c===c){b.classList.remove("s");a=null;return}var hit=null;words.forEach(function(x){if(x.f)return;var L=x.w[0].length-1,er=x.r+x.d[0]*L,ec=x.c+x.d[1]*L;if((x.r===a.r&&x.c===a.c&&er===r&&ec===c)||(er===a.r&&ec===a.c&&x.r===r&&x.c===c))hit=x});
        var s=G.querySelector(".s");if(s)s.classList.remove("s");a=null;
        if(hit){hit.f=true;found++;good();say(hit.w[0]);paint();if(found===words.length){var sec2=Math.round((Date.now()-t0)/1000),lim=size*12;finish(id,sec2<=lim?1:sec2<=lim*2?.75:.45,T("خلصت في ","Done in ")+sec2+T(" ثانية"," seconds"))}}else bad()};
      paint()}

    /* ---- خمّن الكلمة ---- */
    function gHang(){var id="hang",M=board(id),items=pick(single(voc(10)).filter(function(v){return v[0].length>=4}),6),i=0,ok=0,res=[];cur={id:id};
      function show(){if(!cur||cur.id!==id)return;bar(items.length,res,i);score(ok+"/"+items.length);if(i>=items.length){finish(id,ok/items.length,T("خمنت ","Guessed: ")+ok+" / "+items.length);return}
        var w=items[i],word=w[0],got={},lives=6,over=false;
        M.innerHTML='<div class="ewQ"><div class="ewLives" id="ewLv"></div><div class="ar" style="font-size:19px">'+esc(w[1])+'</div><div class="sub">'+(CATS[w[2]]||"")+'</div><div class="ewSlots" id="ewSl"></div></div><div class="ewKB" id="ewKB"></div><div class="ewNote" id="ewNt"></div>';
        var Sl=M.querySelector("#ewSl"),KB=M.querySelector("#ewKB"),Lv=M.querySelector("#ewLv");
        function paint(){Lv.textContent="❤️".repeat(lives)+"🤍".repeat(6-lives);Sl.innerHTML=word.split("").map(function(c){return '<span class="'+(got[c]?"f":"")+'">'+(got[c]||over?c:"")+'</span>'}).join("")}
        KB.innerHTML="qwertyuiopasdfghjklzxcvbnm".split("").map(function(c){return '<button data-c="'+c+'">'+c+'</button>'}).join("");
        function guess(c){if(over||!/^[a-z]$/.test(c))return;var b=KB.querySelector('[data-c="'+c+'"]');if(!b||b.disabled)return;b.disabled=true;if(word.indexOf(c)>=0){got[c]=c;b.classList.add("ok");tone(700,.07)}else{lives--;b.classList.add("no");bad()}
          var won=word.split("").every(function(x){return got[x]});if(won||lives<=0){over=true;res[i]=won?1:0;if(won){ok++;good();Sl.className="ewSlots ok"}else Sl.className="ewSlots no";say(word);later(function(){i++;show()},1500)}paint()}
        KB.onclick=function(e){var b=e.target.closest("button");if(b)guess(b.dataset.c)};
        cur.key=function(e){var c=e.key.toLowerCase();if(/^[a-z]$/.test(c)){guess(c);return true}};
        paint()}
      show()}

    var RUN={mean:gMean,match:gMatch,scr:gScr,spell:gSpell,speed:gSpeed,gram:gGram,irr:gIrr,opp:gOpp,search:gSearch,hang:gHang};
    function run(id){stop();if(RUN[id])RUN[id]()}
    window.addEventListener("keydown",function(e){if(!P.classList.contains("on")||!sec.classList.contains("on"))return;var p=e.composedPath&&e.composedPath()[0];if(p&&(p.tagName==="INPUT"||p.tagName==="TEXTAREA"))return;e.__vpg=1;if(cur&&cur.key&&!e.ctrlKey&&!e.metaKey&&!e.altKey){if(cur.key(e))e.preventDefault()}},true);
    menu();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();

/* ديزاينير: حياة المصمم — شغل الإيد والعين والعادات، بمراحل وتفاصيل ولينكات */
(function(){
  if(window.__vpDes)return;window.__vpDes=1;
  var G=function(q){return"https://www.google.com/search?tbm=isch&q="+encodeURIComponent(q)},
      AZ=function(q){return"https://www.amazon.eg/s?k="+encodeURIComponent(q)},
      YT=function(q){return"https://www.youtube.com/results?search_query="+encodeURIComponent(q)},
      PIN=function(q){return"https://www.pinterest.com/search/pins/?q="+encodeURIComponent(q)},
      IG=function(h){return"https://www.instagram.com/"+h+"/"};
  var ST=[
   {id:"tools",e:"🧰",t:"عدّة الديزاينر",s:"الأدوات اللي المصممين بيشيلوها معاهم",
    why:"الأدوات البسيطة دي هي اللي بتخليك ترسم وتجرّب في أي مكان من غير كمبيوتر. مش محتاج حاجات غالية.",
    how:["كراسة اسكتش A5 ورقها سميك شوية (100 جرام أو أكتر).","أقلام فاين لاينر سوداء بأكتر من سُمك (0.1 و0.3 و0.5 و0.8).","قلم رصاص HB و2B، وأستيكة عجين.","2 أو 3 ماركرات رمادي فاتح وغامق للظلال.","قلم خط عريض (زي Pilot Parallel 3.8) أو قلم بوص وحبر للخط العربي.","مسطرة معدن، وكاتر، وقاعدة قص، وصمغ للكولاج."],
    todo:["اشتريت كراسة اسكتش","اشتريت أقلام فاين لاينر","اشتريت قلم خط"],
    L:[["📷","شكل عدّة المصمم",G("designer sketchbook tools fineliner pens flat lay")],["🛒","كراسة اسكتش (أمازون مصر)",AZ("sketchbook A5")],["🛒","أقلام فاين لاينر",AZ("fineliner pens set")],["🛒","قلم خط Pilot Parallel",AZ("Pilot Parallel pen")],["▶️","فيديو: أدوات الاسكتش للمصممين",YT("sketchbook supplies for graphic designers")]]},
   {id:"sketch",e:"✏️",t:"الاسكتش بوك اليومي",s:"15 دقيقة في اليوم على الورق",
    why:"المصممين الكبار بيحلّوا المشكلة على الورق الأول. الاسكتش السريع بيطلّع أفكار أكتر في وقت أقل، وبيقوّي إيدك وعينك.",
    how:["كل يوم 15 دقيقة، ولو 5 بس كمّل.","ابدأ بـ Thumbnails: مربعات صغيرة 4×6 سم، وفي كل واحد فكرة تكوين.","ارسم بالقلم الحبر مباشرة من غير أستيكة، علشان تتعود على الجرأة.","اكتب التاريخ على كل صفحة، وبعد شهر قارن أول صفحة بآخر صفحة.","أفكار يومية: لوجو لكلمة، أيقونة، وش، كوباية، 10 تكوينات لنفس البوستر."],
    todo:["أول أسبوع اسكتش كل يوم","أول شهر كامل"],
    L:[["📷","صفحات اسكتش بوك مصممين",PIN("graphic designer sketchbook pages")],["📷","Thumbnail sketches",G("thumbnail sketches graphic design layout")],["▶️","فيديو: إزاي تبدأ اسكتش بوك",YT("how to start a sketchbook habit designer")],["▶️","فيديو: Thumbnail sketching للمصممين",YT("thumbnail sketching graphic design process")]]},
   {id:"draw",e:"🖍️",t:"الرسم من الواقع",s:"عينك تتعلم النسب والضوء والظل",
    why:"لما ترسم الحاجة اللي قدامك، عينك بتتعلم تشوف الأشكال والمسافات والضوء صح. ده بينعكس على أي تصميم.",
    how:["ارسم الأشكال الأساسية الأول: مكعب، أسطوانة، كورة.","ارسم حاجة حقيقية قدامك 10 دقايق: كوباية، موبايل، كرسي.","حدد اتجاه الضوء وارسم الظل.","جرّب المنظور: نقطة تلاشي واحدة، وبعدين اتنين.","Draw a Box: كورس رسم مجاني بخطوات منظمة."],
    todo:["رسمت 10 حاجات من الواقع","خلّصت تمارين الأشكال الأساسية"],
    L:[["🌐","كورس Draw a Box المجاني","https://drawabox.com/"],["▶️","قناة Proko لتعليم الرسم","https://www.youtube.com/@ProkoTV"],["▶️","فيديو: رسم الأشكال الأساسية والظل",YT("drawing basic shapes light and shadow for beginners")],["📷","أمثلة رسم من الواقع",PIN("observational drawing everyday objects sketch")]]},
   {id:"khatt",e:"🖋️",t:"الخط العربي باليد",s:"ميزتك اللي الذكاء الاصطناعي لسه ضعيف فيها",
    why:"الخط العربي مهارة نادرة وغالية في سوقنا، والـ AI لسه ضعيف في الحروف العربية. صفحة في اليوم بتفرق جدًا.",
    how:["ابدأ بالرقعة لأنها الأبسط.","اكتب نفس الحرف صف كامل، وبعدين الكلمات.","استخدم قلم عريض واتعلم زاوية القلم.","بعد الرقعة جرّب الديواني أو الكوفي.","حوّل كلمة كتبتها بإيدك لفيكتور في Illustrator."],
    todo:["حروف الرقعة كلها","أول كلمة لترنج بإيدي"],
    L:[["👤","وسام شوكت على إنستجرام",IG("wissamshawkat")],["👤","طارق أتريسي على إنستجرام",IG("atrissi")],["🌐","مؤسسة الخط (Khatt Foundation)","https://www.khtt.net/"],["▶️","فيديو: تعلم خط الرقعة للمبتدئين",YT("تعلم خط الرقعة للمبتدئين")],["▶️","فيديو: Arabic lettering",YT("arabic lettering tutorial parallel pen")],["📷","أدوات الخط العربي",G("arabic calligraphy tools qalam ink")]]},
   {id:"swipe",e:"📸",t:"ملف الإلهام والتصوير",s:"عينك تصطاد التصميم في كل مكان",
    why:"المصممين بيجمعوا الحاجات اللي بتعجبهم طول الوقت. ده بيبني ذوقك ومكتبة أفكار ترجعلها وقت الشغل.",
    how:["اعمل فولدر على الموبايل اسمه «إلهام».","صوّر أي يافطة أو باكدج أو بوستر أو تكوين عجبك.","مرة في الأسبوع: مشوار 20 دقيقة تصوّر فيه ألوان وخطوط وظلال.","طلّع باليتة ألوان من صورة صورتها.","اعمل بوردات على Pinterest حسب المجال."],
    todo:["أول 30 صورة في ملف الإلهام","أول باليتة من صورة صورتها"],
    L:[["🌐","Coolors: باليتة ألوان من صورة","https://coolors.co/image-picker"],["📷","فكرة الـ Swipe File",PIN("designer swipe file inspiration")],["📷","تصوير الخطوط واليفط في الشارع",PIN("street typography signs photography")],["▶️","فيديو: إزاي تبني ملف إلهام",YT("how designers build an inspiration library swipe file")]]},
   {id:"collage",e:"✂️",t:"الكولاج وشغل الإيد",s:"مقص وصمغ ومجلات قديمة",
    why:"شغل الإيد بيكسر الملل وبيطلّع تكوينات ما كنتش هتفكر فيها على الكمبيوتر. وكتير من المصممين بيصوّروه ويدخّلوه في شغلهم.",
    how:["جمّع مجلات وجرايد قديمة وورق ملوّن.","قص أشكال وصور وحروف.","رتّبهم قبل اللصق وجرّب كذا تكوين.","صوّر الكولاج ودخّله فوتوشوب واشتغل عليه.","جرّب بوستر كامل بالقص واللصق بس."],
    todo:["أول كولاج","بوستر كولاج اتصور ودخل فوتوشوب"],
    L:[["📷","كولاج في التصميم",PIN("analog collage graphic design poster")],["📷","حروف مقصوصة من ورق",G("paper cut typography design")],["▶️","فيديو: كولاج يدوي للمبتدئين",YT("analog collage art for beginners")],["▶️","فيديو: من كولاج يدوي لتصميم ديجيتال",YT("handmade collage to digital design photoshop")]]},
   {id:"art",e:"🖼️",t:"المعارض والفن",s:"التصميم بيتغذى على الفن",
    why:"المصمم اللي بيشوف فن كتير عنده مرجع أكبر للألوان والتكوين والأفكار. الآرت دايركتورز بالذات لازم يبقى عندهم ثقافة فنية.",
    how:["مرة في الشهر: معرض أو متحف أو جاليري.","لو مش فاضي: جولة على Google Arts & Culture من البيت.","مع كل عمل فني اسأل: إيه اللي شدّني؟ اللون؟ التكوين؟ الفكرة؟","صوّر واكتب ملاحظة في الاسكتش بوك.","اقرا عن حركة فنية واحدة في الشهر (باوهاوس، آرت ديكو، سويس ستايل)."],
    todo:["أول زيارة معرض","جولة على Google Arts & Culture"],
    L:[["🌐","Google Arts & Culture","https://artsandculture.google.com/"],["▶️","فيديو: تاريخ التصميم الجرافيكي",YT("history of graphic design explained")],["📷","بوسترات الباوهاوس",G("bauhaus poster design")],["📷","السويس ستايل",G("swiss style poster design")]]},
   {id:"follow",e:"👤",t:"تابع الناس دي",s:"مصممين واستوديوهات بيلهموا المجال",
    why:"لما تشوف شغل المحترفين كل يوم، ذوقك بيرتفع لوحده. ركّز على طريقة تفكيرهم وعرضهم لشغلهم، مش بس الشكل.",
    how:["تابعهم على إنستجرام، وخلّي الفيد بتاعك مليان تصميم.","احفظ أحسن بوستاتهم في فولدر.","مرة في الأسبوع: حلّل شغل واحد منهم بالأسئلة اللي في «التحليل والنقد».","تابع مصممين عرب كمان، علشان الخط العربي والسوق بتاعنا."],
    todo:["تابعت الكل","حللت شغل 4 منهم"],
    L:[["👤","Pentagram (أشهر استوديو تصميم)",IG("pentagram")],["👤","Jessica Walsh (آرت دايركتور)",IG("jessicavwalsh")],["👤","Stefan Sagmeister",IG("stefansagmeister")],["👤","Aaron Draplin (لوجوهات وهويات)",IG("draplin")],["👤","The Futur (بيزنس وتصميم)",IG("thefuturishere")],["👤","Chris Do",IG("thechrisdo")],["👤","وسام شوكت (خط عربي)",IG("wissamshawkat")],["👤","طارق أتريسي (تايبوجرافي عربي)",IG("atrissi")],["👤","Ash Thorp (آرت دايركشن وموشن)",IG("ashthorp")],["👤","Buck (استوديو موشن)",IG("buck_design")],["🌐","Behance: شغل المصممين","https://www.behance.net/"]]},
   {id:"critique",e:"🔍",t:"التحليل والنقد",s:"اتعلم من كل تصميم تشوفه",
    why:"الآرت دايركتور شغلته إنه يقول ليه التصميم شغال أو لأ. ده بيتعلم بالتمرين.",
    how:["اختار تصميم مشهور كل أسبوع.","اسأل: إيه الرسالة؟ مين الجمهور؟","إيه التسلسل البصري؟ العين بتروح فين الأول؟","إيه الشبكة والخطوط والألوان؟ وليه اختاروهم؟","لو انت المصمم، كنت هتغيّر إيه؟ اكتب الإجابات في الاسكتش بوك."],
    todo:["أول 4 تحليلات","حللت هوية كاملة"],
    L:[["🌐","Brand New: مراجعات الهويات الجديدة","https://www.underconsideration.com/brandnew/"],["🌐","Fonts In Use: الخطوط في الشغل الحقيقي","https://fontsinuse.com/"],["▶️","فيديو: إزاي تعمل Design Critique",YT("how to give a design critique")]]},
   {id:"project",e:"🚀",t:"مشروعك ومجتمعك",s:"اعمل حاجة بتحبها ووريها للناس",
    why:"المشروع الشخصي هو اللي بيبيّن شخصيتك كمصمم، وبيجيبلك شغل وناس من المجال. والتحديات بتخليك تشتغل كل يوم.",
    how:["اختار تحدي واحد في السنة وكمّله.","36 Days of Type: حرف أو رقم كل يوم.","Inktober: رسمة بالحبر كل يوم في أكتوبر.","Daily UI: شاشة كل يوم لو حبيت UI.","انشر شغلك على Behance وإنستجرام، واكتب الوصف بالإنجليزي."],
    todo:["عملت حساب Behance","نشرت أول مشروع","شاركت في تحدي"],
    L:[["👤","36 Days of Type",IG("36daysoftype")],["🌐","Inktober","https://inktober.com/"],["🌐","Daily UI","https://www.dailyui.co/"],["🌐","Behance: اعمل بورتفوليو","https://www.behance.net/"],["▶️","فيديو: إزاي تعرض مشروع على Behance",YT("how to present a project on behance case study")]]},
   {id:"routine",e:"🗓️",t:"روتين الديزاينر",s:"كل ده في يومك وأسبوعك",
    why:"العادات الصغيرة اللي بتتكرر أقوى من مجهود كبير مرة واحدة.",
    how:["<b>كل يوم:</b> 15 دقيقة اسكتش أو خط عربي، وصورة لملف الإلهام.","<b>كل أسبوع:</b> تحليل تصميم واحد، ومشوار تصوير 20 دقيقة.","<b>كل شهر:</b> معرض أو متحف، وكولاج، ومشروع صغير تنشره.","<b>كل سنة:</b> تحدي كامل (36 Days of Type أو Inktober)."],
    todo:["أسبوع كامل على الروتين","شهر كامل على الروتين"],
    L:[["▶️","فيديو: روتين المصمم اليومي",YT("graphic designer daily routine creative habits")]]}
  ];
  function boot(){
    var host=document.getElementById("vpHost");if(!host||!host.shadowRoot||typeof S==="undefined")return setTimeout(boot,300);
    var R=host.shadowRoot,app=R.querySelector(".app"),nav=R.querySelector(".nav"),pn=R.getElementById("pn");if(!app||!nav||!pn)return setTimeout(boot,300);
    var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
    function st(){if(!S.vp)S.vp={};if(!S.vp.des)S.vp.des={c:{}};if(!S.vp.des.c)S.vp.des.c={};return S.vp.des}
    var svT=0;function sv(){clearTimeout(svT);svT=setTimeout(function(){try{save()}catch(e){}},800)}
    var ICO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>';
    var s=document.createElement("style");
    s.textContent=".dsIntro{margin:0 18px 12px;padding:14px 16px;border-radius:18px;background:var(--card);font-size:14px;line-height:1.7}"+
      ".dsPr{margin:0 18px 14px;display:flex;align-items:center;gap:10px;font-size:13px}.dsPr .bar{flex:1;height:8px;border-radius:9px;background:var(--card2);overflow:hidden}.dsPr .bar i{display:block;height:100%;background:var(--acc);border-radius:9px;transition:width .4s}"+
      ".dsSt{margin:0 18px 12px;border-radius:20px;background:var(--card);overflow:hidden}.dsSt summary{list-style:none;display:flex;gap:12px;align-items:center;padding:14px 16px;cursor:pointer}.dsSt summary::-webkit-details-marker{display:none}"+
      ".dsSt .em{width:44px;height:44px;border-radius:14px;background:var(--card2);display:grid;place-items:center;font-size:22px;flex:0 0 auto}.dsSt .tx{flex:1;min-width:0}.dsSt .tx b{display:block;font-size:15.5px}.dsSt .tx span{font-size:12.5px;color:var(--mute)}"+
      ".dsSt .n{font-size:11.5px;color:var(--mute);white-space:nowrap}.dsSt .n.ok{color:var(--acc);font-weight:700}.dsSt .ar{transition:transform .25s;color:var(--mute)}.dsSt[open] .ar{transform:rotate(180deg)}"+
      ".dsB{padding:0 16px 16px;font-size:14px;line-height:1.75}.dsB h4{margin:12px 0 6px;font-size:13.5px;color:var(--mute)}.dsB ol{margin:0;padding-inline-start:20px}.dsB li{margin:3px 0}"+
      ".dsChk{display:flex;flex-direction:column;gap:6px}.dsChk label{display:flex;gap:10px;align-items:center;padding:9px 12px;border-radius:12px;background:var(--card2);cursor:pointer}.dsChk input{width:18px;height:18px;accent-color:var(--acc)}.dsChk label.on{text-decoration:line-through;color:var(--mute)}"+
      ".dsL{display:flex;flex-direction:column;gap:6px}.dsL a{display:flex;gap:10px;align-items:center;padding:10px 12px;border-radius:12px;border:1px solid var(--line);color:var(--ink);text-decoration:none;font-size:13.5px}.dsL a:active{background:var(--card2)}.dsL a .i{font-size:16px}.dsL a .go{margin-inline-start:auto;color:var(--mute);font-size:12px}"+
      "@media (min-width:900px){.dsIntro,.dsPr,.dsSt{margin-inline:28px}}";
    R.appendChild(s);
    var sec=document.createElement("section");sec.className="page";sec.id="p-des";
    sec.innerHTML='<div class="hd"><div><h1>ديزاينير</h1><div class="mute sm">حياة المصمم: إيدك وعينك وعاداتك</div></div></div>'+
      '<div class="dsIntro">المصمم مش بس برامج. دي العادات والشغل اليدوي اللي بيعمله المصممين المحترفين برّه الكمبيوتر. افتح كل مرحلة، اقرا ليه هي مهمة وإزاي تعملها، وادخل على اللينكات، وعلّم على اللي خلّصته.</div>'+
      '<div class="dsPr" id="dsPr"></div><div id="dsBody"></div>';
    app.insertBefore(sec,nav);
    var $=function(i){return R.getElementById(i)};
    function tot(){var a=0,b=0;ST.forEach(function(x){x.todo.forEach(function(_,i){a++;if(st().c[x.id+":"+i])b++})});return[b,a]}
    function render(){var op={};R.querySelectorAll(".dsSt[open]").forEach(function(d){op[d.dataset.id]=1});var c=st().c,h="";
      ST.forEach(function(x){var dn=x.todo.filter(function(_,i){return c[x.id+":"+i]}).length,all=dn===x.todo.length;
        h+='<details class="dsSt" data-id="'+x.id+'"'+(op[x.id]?" open":"")+'><summary><span class="em">'+x.e+'</span><span class="tx"><b>'+esc(x.t)+'</b><span>'+esc(x.s)+'</span></span><span class="n'+(all?" ok":"")+'">'+(all?"✓ ":"")+dn+"/"+x.todo.length+'</span><span class="ar">▾</span></summary><div class="dsB">'+
          '<p>'+esc(x.why)+'</p><h4>إزاي تعملها</h4><ol>'+x.how.map(function(t){return"<li>"+t+"</li>"}).join("")+'</ol>'+
          '<h4>علّم على اللي خلّصته</h4><div class="dsChk">'+x.todo.map(function(t,i){var k=x.id+":"+i,on=!!c[k];return '<label class="'+(on?"on":"")+'"><input type="checkbox" data-dsk="'+k+'"'+(on?" checked":"")+'><span>'+esc(t)+'</span></label>'}).join("")+'</div>'+
          '<h4>لينكات</h4><div class="dsL">'+x.L.map(function(l){return '<a href="'+esc(l[2])+'" target="_blank" rel="noopener"><span class="i">'+l[0]+'</span><span>'+esc(l[1])+'</span><span class="go">↗</span></a>'}).join("")+'</div></div></details>'});
      $("dsBody").innerHTML=h;var t=tot();$("dsPr").innerHTML='<span>'+t[0]+" من "+t[1]+'</span><div class="bar"><i style="width:'+Math.round(t[0]/Math.max(1,t[1])*100)+'%"></i></div>'}
    sec.addEventListener("change",function(e){var k=e.target&&e.target.dataset&&e.target.dataset.dsk;if(!k)return;var c=st().c;if(e.target.checked)c[k]=new Date().toISOString().slice(0,10);else delete c[k];sv();render()});
    new MutationObserver(function(){if(sec.classList.contains("on"))render()}).observe(sec,{attributes:true,attributeFilter:["class"]});
    new MutationObserver(function(){var tl=pn.querySelector(".tiles");if(!tl||tl.querySelector('[data-go="des"]'))return;var b=document.createElement("button");b.dataset.go="des";b.innerHTML=ICO+"<b>ديزاينير</b><span class=\"mute sm\">حياة المصمم: الإيد والعين والعادات</span>";var lib=tl.querySelector('[data-go="lib"]');tl.insertBefore(b,lib?lib.nextSibling:tl.firstChild)}).observe(pn,{childList:true});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();

/* الجديد في المجال: بيقرا updates.json (بيتحدث كل أسبوع) ويعرضه في «ديزاينير» و«المذاكرة»، وفريدة بتعرّفك بالجديد */
(function(){
  if(window.__vpNews)return;window.__vpNews=1;
  var KIND={trend:["🎨","اتجاه جديد"],ai:["🤖","ذكاء اصطناعي"],tool:["🛠️","أداة جديدة"],event:["📅","مناسبة"],study:["📚","للمذاكرة"],tip:["💡","نصيحة"],person:["👤","مصمم تتابعه"]};
  var DATA=null;try{DATA=JSON.parse(localStorage.getItem("vp-news")||"null")}catch(e){}
  function today(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
  function items(){var a=((DATA&&DATA.items)||[]).slice(),ids={};a.forEach(function(i){ids[i.id]=1});var x=(typeof S!=="undefined"&&S.vp&&S.vp.news&&S.vp.news.items)||[];x.forEach(function(i){if(!ids[i.id]){ids[i.id]=1;a.push(i)}});return a}
  function st(){if(typeof S==="undefined")return{seen:{},d:{},rem:{}};if(!S.vp)S.vp={};var n=S.vp.news||(S.vp.news={});n.seen=n.seen||{};n.d=n.d||{};n.rem=n.rem||{};return n}
  var svT=0;function sv(){clearTimeout(svT);svT=setTimeout(function(){try{save()}catch(e){}},800)}
  var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
  function fmtD(s){if(!s)return"";var m=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"],p=s.split("-");return(+p[2])+" "+m[+p[1]-1]}
  function days(a){return Math.round((new Date(a+"T12:00")-new Date(today()+"T12:00"))/864e5)}
  function fetchNews(cb){fetch("updates.json?x="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.json():null}).then(function(j){if(j&&j.items){DATA=j;try{localStorage.setItem("vp-news",JSON.stringify(j))}catch(e){}}cb&&cb()}).catch(function(){cb&&cb()})}

  var R,css=".nwBox{margin:0 18px 14px;padding:14px 16px;border-radius:20px;background:var(--card);box-shadow:var(--shadow)}.nwBox h3{margin:0 0 4px;font-size:16px}.nwBox .sub{font-size:12px;color:var(--mute);margin-bottom:8px}"+
    ".nwIt{border-top:1px solid var(--line)}.nwIt:first-of-type{border-top:0}.nwIt summary{list-style:none;display:flex;gap:10px;align-items:center;padding:10px 0;cursor:pointer}.nwIt summary::-webkit-details-marker{display:none}"+
    ".nwIt .em{font-size:20px;flex:0 0 auto}.nwIt .tx{flex:1;min-width:0}.nwIt .tx b{display:block;font-size:14.5px;line-height:1.5}.nwIt .tx span{font-size:11.5px;color:var(--mute)}"+
    ".nwIt .new{background:#c0717f;color:#fff;font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:9px;flex:0 0 auto}"+
    ".nwB{padding:0 0 12px;font-size:13.5px;line-height:1.75}.nwB p{margin:0 0 8px}.nwB .tsk{padding:9px 12px;border-radius:12px;background:var(--card2);margin:6px 0}"+
    ".nwL{display:flex;flex-direction:column;gap:6px;margin-top:6px}.nwL a{display:flex;gap:8px;align-items:center;padding:9px 12px;border-radius:12px;border:1px solid var(--line);color:var(--ink);text-decoration:none;font-size:13px}.nwL a .go{margin-inline-start:auto;color:var(--mute)}"+
    ".nwChk{display:flex;gap:10px;align-items:flex-start;padding:9px 12px;border-radius:12px;background:var(--card2);margin:6px 0;cursor:pointer;font-size:13.5px;line-height:1.6}.nwChk input{width:18px;height:18px;margin-top:2px;accent-color:var(--acc);flex:0 0 auto}.nwChk.on span{text-decoration:line-through;color:var(--mute)}"+
    ".nwEv{display:flex;gap:12px;align-items:center;padding:10px 0;border-top:1px solid var(--line)}.nwEv:first-of-type{border-top:0}.nwEv .dt{min-width:54px;text-align:center;border-radius:12px;background:var(--card2);padding:6px 4px;font-size:12px;font-weight:700}.nwEv .tx{flex:1;font-size:13.5px;line-height:1.6}.nwEv .tx span{display:block;font-size:11.5px;color:var(--mute)}"+
    "@media (min-width:900px){.nwBox{margin-inline:28px}}";

  function linksH(it){return(it.links&&it.links.length)?'<div class="nwL">'+it.links.map(function(l){return'<a href="'+esc(l[1])+'" target="_blank" rel="noopener"><span>'+esc(l[0])+'</span><span class="go">↗</span></a>'}).join("")+'</div>':""}
  function itemH(it,withTask){var k=KIND[it.kind]||KIND.tip,s=st(),nw=!s.seen[it.id];
    return'<details class="nwIt" data-nw="'+esc(it.id)+'"><summary><span class="em">'+k[0]+'</span><span class="tx"><b>'+esc(it.title)+'</b><span>'+k[1]+" · "+fmtD(it.date)+(it.where?" · "+esc(it.where):"")+'</span></span>'+(nw?'<span class="new">جديد</span>':"")+'</summary><div class="nwB">'+
      (it.start?'<p><b>الميعاد:</b> '+fmtD(it.start)+(it.end&&it.end!==it.start?" لـ "+fmtD(it.end):"")+'</p>':"")+'<p>'+esc(it.body)+'</p>'+
      (it.task?(withTask?chkH(it):'<div class="tsk">✍️ '+esc(it.task)+'</div>'):"")+linksH(it)+(it.src?'<p style="font-size:11.5px;color:var(--mute);margin:6px 0 0">المصادر: '+esc(it.src.join("، "))+'</p>':"")+'</div></details>'}
  function chkH(it){var on=!!st().d[it.id];return'<label class="nwChk'+(on?" on":"")+'"><input type="checkbox" data-nwd="'+esc(it.id)+'"'+(on?" checked":"")+'><span>'+esc(it.task)+'</span></label>'}
  function upcoming(){var t=today();return items().filter(function(i){return i.kind==="event"&&(i.end||i.start||"")>=t}).sort(function(a,b){return(a.start||"").localeCompare(b.start||"")})}
  function latest(){return items().filter(function(i){return i.kind!=="event"}).sort(function(a,b){return(b.date||"").localeCompare(a.date||"")})}

  function renderDes(){var p=R.getElementById("p-des");if(!p)return;var box=R.getElementById("nwDes");if(!box){box=document.createElement("div");box.id="nwDes";var pr=R.getElementById("dsPr");p.insertBefore(box,pr||null)}
    var ev=upcoming(),lt=latest().slice(0,8),h="";
    if(ev.length)h+='<div class="nwBox"><h3>📅 مناسبات جاية</h3><div class="sub">معارض وفعاليات وتحديات تستاهل تحضرها أو تشارك فيها</div>'+ev.map(function(e){var d=days(e.start||e.end),lab=d>0?"بعد "+d+" يوم":(d===0?"النهارده":"شغّال دلوقتي");return itemH(e,false).replace('<span class="em">📅</span>','<span class="dt">'+fmtD(e.start)+'<br><small style="font-weight:400">'+lab+'</small></span>')}).join("")+'</div>';
    if(lt.length)h+='<div class="nwBox"><h3>🆕 الجديد في المجال</h3><div class="sub">بيتحدث كل أسبوع'+(DATA&&DATA.updated?" · آخر تحديث "+fmtD(DATA.updated):"")+'</div>'+lt.map(function(i){return itemH(i,false)}).join("")+'</div>';
    box.innerHTML=h}
  function renderStudy(){var p=R.getElementById("p-study");if(!p)return;var w=p.querySelector(".wood2")||p,box=R.getElementById("nwSt");
    var L=latest().concat(upcoming()).filter(function(i){return i.task}).slice(0,5);
    if(!L.length){if(box)box.remove();return}
    if(!box){box=document.createElement("div");box.id="nwSt";var hd=w.querySelector(".hd");w.insertBefore(box,hd?hd.nextSibling:w.firstChild)}
    var s=st(),dn=L.filter(function(i){return s.d[i.id]}).length;
    box.innerHTML='<div class="nwBox"><h3>🆕 جديد المجال للمذاكرة</h3><div class="sub">مهام صغيرة من آخر تحديثات المجال · خلصت '+dn+" من "+L.length+'</div>'+L.map(function(i){return itemH(i,true)}).join("")+'</div>'}
  function renderAll(){if(!R)return;renderDes();renderStudy()}

  /* التحديث الأسبوعي: بيدوّر على الجديد بمفتاح Gemini بتاع فريدة (Google Search) من أي جهاز مفتوح، ويتحفظ في حساب rasa ويتزامن */
  var RUN=false;
  function aiKey(){try{return(localStorage.getItem("asst-key")||"").trim()}catch(e){return""}}
  function need(){var s=st();return !s.run||days(s.run)<=-7}
  function gq(q){return"https://www.google.com/search?q="+encodeURIComponent(q)}
  function yq(q){return"https://www.youtube.com/results?search_query="+encodeURIComponent(q)}
  function pj(tx){tx=String(tx||"").trim().replace(/^```(?:json)?\s*/i,"").replace(/```\s*$/,"").trim();var objs=[];try{objs=[JSON.parse(tx)]}catch(e){var i=0;while(i<tx.length){var a=tx.slice(i).search(/[\[{]/);if(a<0)break;a+=i;var op=tx[a],cl=op==="{"?"}":"]",d=0,q=false,es=false,k=a;for(;k<tx.length;k++){var c=tx[k];if(q){if(es)es=false;else if(c==="\\")es=true;else if(c==='"')q=false;continue}if(c==='"')q=true;else if(c===op)d++;else if(c===cl){d--;if(!d)break}}try{objs.push(JSON.parse(tx.slice(a,k+1)))}catch(e2){}i=k+1}}
    var out=[];objs.forEach(function(o){if(Array.isArray(o))out=out.concat(o);else if(o&&Array.isArray(o.items))out=out.concat(o.items);else if(o&&o.title)out.push(o)});return out}
  var FEED="https://script.google.com/macros/s/AKfycbwTqx0x_NgDF921wW99KWSECbhQKpV8SeOX_xqLHdKi75DYPzW4liZUaCftuZJQfEM1hg/exec";
  async function aiRun(opt){opt=opt||{};if(RUN)return{err:"busy"};var key=aiKey();if(!key)return{err:"nokey"};RUN=true;
    try{var t=today(),fr=await fetch(FEED+"?x="+Date.now());if(!fr.ok)return{err:"feed "+fr.status};var fd=await fr.json(),H=(fd.items||[]).slice(0,45);if(!H.length)return{err:"nofeed"};
      var have={};items().forEach(function(i){have[i.title]=1;if(i.srcT)have[i.srcT]=1});H=H.filter(function(h){return!have[h.t]});if(!H.length){var s0=st();s0.run=t;sv();return{ok:1,n:0}}
      var old=items().slice(0,30).map(function(i){return"- "+i.title}).join("\n"),list=H.map(function(h,n){return n+") ["+h.d+"] "+h.t+(h.s?" — "+h.s:"")}).join("\n");
      var prompt="النهارده "+t+". انت بتساعد مصمم جرافيك مصري (مستوى متوسط، هدفه سينيور ثم آرت دايركتور) يفضل متابع جديد مجاله.\nدي عناوين أخبار حقيقية من آخر أيام:\n"+list+"\n\n"+
        "اختار منها من 3 لـ 6 أخبار مفيدة فعلًا لمصمم: أدوات وميزات ذكاء اصطناعي جديدة للمصممين وإزاي تتستخدم في الشغل، اتجاهات تصميم، هويات بصرية جديدة مشهورة، خطوط جديدة، مناسبات (معارض، أسابيع تصميم، مسابقات) خصوصًا في مصر والسعودية والخليج. سيب الأخبار اللي مالهاش علاقة بالتصميم.\n"+
        "متكررش حاجة من دول:\n"+(old||"- (مفيش)")+"\n\n"+
        "اكتب بالعامية المصرية البسيطة وكلّمه بصيغة المذكر. متألفش أي معلومة مش موجودة في العنوان: اشرح الخبر من العنوان وقوله ليه يهمه. رد بـ JSON بس من غير أي كلام تاني:\n"+
        '{"items":[{"n":رقم الخبر,"kind":"ai|tool|trend|event|tip","title":"عنوان قصير بالعربي","body":"2-3 جمل: إيه ده وليه يهمه","task":"حاجة صغيرة يعملها الأسبوع ده","q":"كلمات بحث إنجليزي لفيديو عن الموضوع","start":"YYYY-MM-DD","end":"YYYY-MM-DD","where":"المكان"}]}\n'+
        "start وend وwhere للمناسبات بس، ولو التاريخ مكتوب صراحة في العنوان بس. خلي حاجة واحدة على الأقل فيها task عن استخدام الذكاء الاصطناعي في الشغل.";
      var body=JSON.stringify({contents:[{role:"user",parts:[{text:prompt}]}],generationConfig:{temperature:.4,maxOutputTokens:2500,responseMimeType:"application/json"}});
      var models=["gemini-flash-lite-latest","gemini-flash-latest","gemini-3.8-flash"],j=null,st0=0;
      for(var mi=0;mi<models.length;mi++){var r=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+models[mi]+":generateContent?key="+encodeURIComponent(key),{method:"POST",headers:{"Content-Type":"application/json"},body:body});if(r.ok){j=await r.json();break}st0=r.status;await new Promise(function(z){setTimeout(z,700)})}
      if(!j)return{err:"http "+st0};
      var tx=((((j.candidates||[])[0]||{}).content||{}).parts||[]).map(function(p){return p.text||""}).join(""),A=pj(tx);if(!A.length)return{err:"nojson",tx:tx.slice(0,300)};
      var L=A.filter(function(i){return i&&i.title&&i.body&&H[+i.n]}).slice(0,6);
      var out=L.map(function(i,n){var h=H[+i.n],q=i.q||h.t,it={id:t+"-nw-"+n+"-"+Math.random().toString(36).slice(2,6),date:t,kind:KIND[i.kind]?i.kind:"tip",title:String(i.title).slice(0,140),body:String(i.body).slice(0,700),srcT:h.t,
          links:[["الخبر الأصلي"+(h.s?" ("+h.s+")":""),h.l],["فيديو بيشرح الموضوع",yq(q)],["صور عن الموضوع","https://www.google.com/search?tbm=isch&q="+encodeURIComponent(q)]],src:h.s?[h.s]:undefined,auto:1};
        if(i.task)it.task=String(i.task).slice(0,300);
        if(it.kind==="event"&&/^\d{4}-\d\d-\d\d$/.test(i.start||"")){it.start=i.start;it.end=/^\d{4}-\d\d-\d\d$/.test(i.end||"")?i.end:i.start;if(i.where)it.where=String(i.where).slice(0,120)}else if(it.kind==="event")it.kind="tip";
        return it});
      if(opt.dry)return{ok:1,n:out.length,items:out};
      var s=st(),tt=today();s.items=(s.items||[]).concat(out).filter(function(i){return i.kind==="event"?days(i.end||i.start)>-30:true});
      if(s.items.length>40)s.items=s.items.slice(-40);s.run=t;sv();renderAll();return{ok:1,n:out.length}}
    catch(e){return{err:String(e&&e.message||e)}}finally{RUN=false}}
  window.__vpNewsRun=aiRun;
  function auto(){if(typeof S==="undefined"||document.hidden||!navigator.onLine||!need()||!aiKey())return;aiRun().then(function(r){if(r&&r.ok&&r.n)setTimeout(check,3000)})}

  /* فريدة بتعرّفك */
  var bub=null;
  function bubble(txt,onClick){if(!document.getElementById("fdHead"))return false;if(!bub){bub=document.createElement("div");bub.className="fd-hbub vpGreet";bub.setAttribute("role","status");document.body.appendChild(bub)}
    bub.textContent=txt;bub.onclick=function(e){e.stopPropagation();hideB();onClick&&onClick()};bub.classList.remove("out");bub.classList.add("on");clearTimeout(bub._t);bub._t=setTimeout(hideB,20000);return true}
  function hideB(){if(!bub)return;bub.classList.add("out");setTimeout(function(){bub.classList.remove("on","out")},600)}
  function tell(msg,after){try{asOpen()}catch(e){}setTimeout(function(){try{asAdd("a",msg)}catch(e){}after&&after()},350)}
  function check(){if(typeof S==="undefined"||document.hidden)return;var s=st(),nw=items().filter(function(i){return!s.seen[i.id]});
    if(nw.length){var t=nw.length===1?"🎨 في حاجة جديدة في المجال: «"+nw[0].title+"» — دوس وأنا أقولك":"🎨 في "+nw.length+" حاجات جديدة في المجال — دوس وأنا أقولك";
      if(bubble(t,function(){var m="يا كيمو، ده الجديد في المجال الأسبوع ده:\n\n"+nw.map(function(i,n){var k=KIND[i.kind]||KIND.tip;return(n+1)+") "+k[0]+" "+i.title+(i.start?" ("+fmtD(i.start)+(i.end&&i.end!==i.start?" لـ "+fmtD(i.end):"")+")":"")+"\n"+i.body+(i.task?"\n✍️ المطلوب منك: "+i.task:"")}).join("\n\n")+"\n\nهتلاقي التفاصيل واللينكات في قسم «ديزاينير»، والمهام في صفحة المذاكرة.";
        tell(m,function(){var d=today();nw.forEach(function(i){s.seen[i.id]=d});sv();renderAll()})}))return}
    var t0=today(),ev=upcoming().filter(function(e){var d=days(e.start);return d>=0&&d<=3&&!s.rem[e.id]})[0];
    if(ev){var d=days(ev.start),w=d===0?"النهارده":d===1?"بكرة":"بعد "+d+" أيام";
      bubble("📅 فكّرتك: «"+ev.title+"» "+w,function(){tell("📅 «"+ev.title+"» "+w+(ev.where?" في "+ev.where:"")+".\n"+ev.body+(ev.task?"\n✍️ "+ev.task:""),function(){s.rem[ev.id]=t0;sv()})})}}

  function boot(){var host=document.getElementById("vpHost");if(!host||!host.shadowRoot||typeof S==="undefined"||!host.shadowRoot.getElementById("p-study"))return setTimeout(boot,400);
    R=host.shadowRoot;var c=document.createElement("style");c.textContent=css;R.appendChild(c);
    R.addEventListener("change",function(e){var k=e.target&&e.target.dataset&&e.target.dataset.nwd;if(!k)return;var s=st();if(e.target.checked)s.d[k]=today();else delete s.d[k];sv();renderStudy()});
    R.addEventListener("toggle",function(e){var d=e.target;if(!d||!d.dataset||!d.dataset.nw||!d.open)return;var s=st();if(!s.seen[d.dataset.nw]){s.seen[d.dataset.nw]=today();sv();var n=d.querySelector(".new");n&&n.remove()}},true);
    var watch=function(id,fn){var el=R.getElementById(id);if(!el)return setTimeout(function(){watch(id,fn)},800);new MutationObserver(function(){if(el.classList.contains("on"))fn()}).observe(el,{attributes:true,attributeFilter:["class"]});if(el.classList.contains("on"))fn()};
    watch("p-des",renderDes);watch("p-study",renderStudy);
    fetchNews(function(){renderAll();setTimeout(check,15000);setTimeout(auto,25000)});
    setInterval(function(){fetchNews(function(){renderAll();check();auto()})},30*60*1000);
    document.addEventListener("visibilitychange",function(){if(!document.hidden)setTimeout(check,2500)})}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();

/* الطقس في الرئيسية: درجة الحرارة وحالة الجو النهارده، ولما تدوس: الأسبوع كله (Open-Meteo، من غير مفتاح) */
(function(){
  if(window.__vpWx)return;window.__vpWx=1;
  var LK="vp-wx-loc",DK="vp-wx-data",DEF={lat:30.0444,lon:31.2357,name:"القاهرة",def:1};
  var en=function(){var h=document.getElementById("vpHost");return h&&h.getAttribute("lang")==="en"};
  var T=function(a,b){return en()?b:a};
  var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
  function codeInfo(c,day){
    var M={0:[day?"☀️":"🌙","صافي","Clear"],1:[day?"🌤️":"🌙","صافي غالبًا","Mostly clear"],2:["⛅","غيوم متفرقة","Partly cloudy"],3:["☁️","غايم","Cloudy"],
      45:["🌫️","شبورة","Fog"],48:["🌫️","شبورة","Fog"],51:["🌦️","رذاذ خفيف","Light drizzle"],53:["🌦️","رذاذ","Drizzle"],55:["🌧️","رذاذ تقيل","Heavy drizzle"],
      56:["🌧️","رذاذ متجمد","Freezing drizzle"],57:["🌧️","رذاذ متجمد","Freezing drizzle"],61:["🌦️","مطر خفيف","Light rain"],63:["🌧️","مطر","Rain"],65:["🌧️","مطر غزير","Heavy rain"],
      66:["🌧️","مطر متجمد","Freezing rain"],67:["🌧️","مطر متجمد","Freezing rain"],71:["🌨️","تلج خفيف","Light snow"],73:["🌨️","تلج","Snow"],75:["❄️","تلج كتير","Heavy snow"],77:["🌨️","حبيبات تلج","Snow grains"],
      80:["🌦️","زخات مطر","Showers"],81:["🌧️","زخات مطر","Showers"],82:["⛈️","زخات قوية","Heavy showers"],85:["🌨️","زخات تلج","Snow showers"],86:["🌨️","زخات تلج","Snow showers"],
      95:["⛈️","عاصفة رعدية","Thunderstorm"],96:["⛈️","عاصفة رعدية وبَرَد","Storm with hail"],99:["⛈️","عاصفة رعدية وبَرَد","Storm with hail"]};
    var x=M[c]||["🌡️","—","—"];return{e:x[0],t:en()?x[2]:x[1]}}
  function loc(){try{return JSON.parse(localStorage.getItem(LK)||"null")||DEF}catch(e){return DEF}}
  function data(){try{return JSON.parse(localStorage.getItem(DK)||"null")}catch(e){return null}}
  function askLoc(cb){if(!navigator.geolocation)return cb&&cb();navigator.geolocation.getCurrentPosition(function(p){var L={lat:+p.coords.latitude.toFixed(3),lon:+p.coords.longitude.toFixed(3),name:""};
      fetch("https://api.bigdatacloud.net/data/reverse-geocode-client?latitude="+L.lat+"&longitude="+L.lon+"&localityLanguage=ar").then(function(r){return r.json()}).then(function(j){L.name=j.city||j.locality||j.principalSubdivision||"";}).catch(function(){}).then(function(){try{localStorage.setItem(LK,JSON.stringify(L))}catch(e){}cb&&cb(true)})},
    function(){cb&&cb()},{timeout:12000,maximumAge:6*3600e3})}
  function load(force,cb){var d=data(),L=loc();if(!force&&d&&Date.now()-d.at<30*60e3&&d.lat===L.lat&&d.lon===L.lon){cb&&cb();return}
    if(!navigator.onLine){cb&&cb();return}
    fetch("https://api.open-meteo.com/v1/forecast?latitude="+L.lat+"&longitude="+L.lon+"&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset&timezone=auto&forecast_days=7")
      .then(function(r){return r.json()}).then(function(j){if(!j||!j.current||!j.daily)return;j.at=Date.now();j.lat=L.lat;j.lon=L.lon;try{localStorage.setItem(DK,JSON.stringify(j))}catch(e){}}).catch(function(){}).then(function(){cb&&cb()})}
  var R=null,btn=null,sheet=null;
  var css="#wxB{display:flex;align-items:center;gap:8px;width:auto;max-width:min(270px,56vw);margin:0 0 2px;padding:8px 12px;border:0;border-radius:16px;background:var(--glass,rgba(255,255,255,.7));color:var(--ink);font:inherit;cursor:pointer;box-shadow:var(--shadow);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);text-align:start}"+
    "#wxB .e{font-size:24px;line-height:1}#wxB .t{font-size:22px;font-weight:700;letter-spacing:-.5px}#wxB .d{flex:1;min-width:0;font-size:12.5px;line-height:1.35}#wxB .d b{display:block;font-size:13px}#wxB .d span{color:var(--mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}#wxB .ar{color:var(--mute);font-size:12px}"+
    "#wxS{position:fixed;inset:0;z-index:2000;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.35);animation:wxF .25s}#wxS[hidden]{display:none}@keyframes wxF{from{opacity:0}}"+
    "#wxS .bx{width:min(560px,100%);max-height:88vh;overflow-y:auto;background:var(--card);color:var(--ink);border-radius:24px 24px 0 0;padding:18px 18px calc(env(safe-area-inset-bottom) + 22px);animation:wxU .3s cubic-bezier(.2,.9,.3,1)}@keyframes wxU{from{transform:translateY(40px)}}"+
    "@media (min-width:700px){#wxS{align-items:center}#wxS .bx{border-radius:24px}}"+
    "#wxS .top{display:flex;align-items:center;gap:12px}#wxS .top .e{font-size:46px}#wxS .top .t{font-size:40px;font-weight:700}#wxS .top .c{flex:1}#wxS .top .c b{display:block;font-size:16px}#wxS .top .c span{font-size:12.5px;color:var(--mute)}"+
    "#wxS .x{width:38px;height:38px;border-radius:99px;border:0;background:var(--card2);color:var(--ink);font-size:16px;cursor:pointer}"+
    "#wxS .mt{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:14px 0}#wxS .mt div{background:var(--card2);border-radius:14px;padding:8px;text-align:center;font-size:11.5px;color:var(--mute)}#wxS .mt b{display:block;font-size:15px;color:var(--ink)}"+
    "#wxS .dy{display:flex;align-items:center;gap:10px;padding:11px 4px;border-top:1px solid var(--line)}#wxS .dy .n{width:74px;font-weight:700;font-size:14px}#wxS .dy .n small{display:block;font-weight:400;color:var(--mute);font-size:11px}#wxS .dy .e{font-size:24px;width:30px;text-align:center}#wxS .dy .c{flex:1;font-size:13px;color:var(--mute)}#wxS .dy .r{font-size:11.5px;color:#4a86c5;width:42px;text-align:center}#wxS .dy .tt{font-size:14px;white-space:nowrap}#wxS .dy .tt b{font-size:15px}#wxS .dy .tt span{color:var(--mute)}"+
    "#wxS .ft{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}#wxS .ft button{border:0;border-radius:99px;padding:9px 14px;background:var(--card2);color:var(--ink);font:inherit;font-size:13px;cursor:pointer}#wxS .nt{font-size:11.5px;color:var(--mute);margin-top:10px}";
  var DN=["الأحد","الاتنين","التلات","الأربع","الخميس","الجمعة","السبت"],DNE=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  function dayName(s,i){if(i===0)return T("النهارده","Today");if(i===1)return T("بكرة","Tomorrow");var d=new Date(s+"T12:00");return en()?DNE[d.getDay()]:DN[d.getDay()]}
  function hm(s){return s?s.slice(11,16):""}
  function paint(){if(!btn)return;var d=data(),L=loc();
    if(!d){btn.innerHTML='<span class="e">🌡️</span><span class="d"><b>'+T("الطقس","Weather")+'</b><span>'+T(navigator.onLine?"بيحمّل…":"محتاج نت أول مرة","Loading…")+'</span></span>';return}
    var c=d.current,k=codeInfo(c.weather_code,c.is_day),mx=Math.round(d.daily.temperature_2m_max[0]),mn=Math.round(d.daily.temperature_2m_min[0]);
    btn.innerHTML='<span class="e">'+k.e+'</span><span class="t">'+Math.round(c.temperature_2m)+'°</span><span class="d"><b>'+esc(k.t)+'</b><span>'+esc(L.name||T("موقعك","Your area"))+' · '+T("العظمى ","H ")+mx+'° '+T("الصغرى ","L ")+mn+'°</span></span><span class="ar">'+T("الأسبوع ‹","Week ›")+'</span>'}
  function openWeek(){var d=data(),L=loc();if(!sheet){sheet=document.createElement("div");sheet.id="wxS";sheet.hidden=true;R.appendChild(sheet);
      sheet.addEventListener("click",function(e){if(e.target===sheet||e.target.closest("[data-wxx]")){sheet.hidden=true;return}
        if(e.target.closest("[data-wxloc]")){e.target.textContent=T("بيحدد مكانك…","Locating…");askLoc(function(){load(true,function(){paint();openWeek()})})}
        if(e.target.closest("[data-wxre]")){load(true,function(){paint();openWeek()})}})}
    if(!d){sheet.innerHTML='<div class="bx"><p>'+T("لسه ما فيش بيانات طقس. اتأكد إن النت شغال.","No weather data yet.")+'</p><div class="ft"><button data-wxre>'+T("حاول تاني","Retry")+'</button><button data-wxx>'+T("قفل","Close")+'</button></div></div>';sheet.hidden=false;return}
    var c=d.current,k=codeInfo(c.weather_code,c.is_day),D=d.daily,rows="";
    for(var i=0;i<D.time.length;i++){var q=codeInfo(D.weather_code[i],1),pp=D.precipitation_probability_max?D.precipitation_probability_max[i]:null;
      rows+='<div class="dy"><span class="n">'+dayName(D.time[i],i)+'<small>'+(+D.time[i].slice(8))+'/'+(+D.time[i].slice(5,7))+'</small></span><span class="e">'+q.e+'</span><span class="c">'+esc(q.t)+'</span><span class="r">'+(pp!=null&&pp>=10?"💧"+pp+"%":"")+'</span><span class="tt"><b>'+Math.round(D.temperature_2m_max[i])+'°</b> <span>'+Math.round(D.temperature_2m_min[i])+'°</span></span></div>'}
    var ago=Math.round((Date.now()-d.at)/60000);
    sheet.innerHTML='<div class="bx"><div class="top"><span class="e">'+k.e+'</span><span class="t">'+Math.round(c.temperature_2m)+'°</span><span class="c"><b>'+esc(k.t)+'</b><span>'+esc(L.name||T("موقعك","Your area"))+'</span></span><button class="x" data-wxx aria-label="'+T("قفل","Close")+'">✕</button></div>'+
      '<div class="mt"><div>'+T("بتحس بيها","Feels")+'<b>'+Math.round(c.apparent_temperature)+'°</b></div><div>'+T("الرطوبة","Humidity")+'<b>'+Math.round(c.relative_humidity_2m)+'%</b></div><div>'+T("الرياح","Wind")+'<b>'+Math.round(c.wind_speed_10m)+'</b>'+T("كم/س","km/h")+'</div><div>'+T("الشروق/الغروب","Sun")+'<b style="font-size:12.5px">'+hm(D.sunrise[0])+' / '+hm(D.sunset[0])+'</b></div></div>'+
      '<h3 style="margin:6px 0 2px;font-size:15px">'+T("الطقس طول الأسبوع","This week")+'</h3>'+rows+
      '<div class="ft"><button data-wxloc>📍 '+T(L.def?"استخدم مكاني الحالي":"حدّث مكاني","Use my location")+'</button><button data-wxre>↻ '+T("تحديث","Refresh")+'</button></div>'+
      '<div class="nt">'+T("آخر تحديث من ","Updated ")+(ago<1?T("دقيقة","1 min"):ago+T(" دقيقة"," min"))+(navigator.onLine?"":T(" · إنت أوفلاين"," · offline"))+' · Open-Meteo</div></div>';
    sheet.hidden=false}
  function place(){var host=document.getElementById("vpHost");if(!host||!host.shadowRoot)return false;R=host.shadowRoot;var stats=R.querySelector("#p-home .stats");if(!stats)return false;
    if(!R.getElementById("wxCss")){var s=document.createElement("style");s.id="wxCss";s.textContent=css;R.appendChild(s)}
    btn=R.getElementById("wxB");if(!btn){btn=document.createElement("button");btn.id="wxB";btn.type="button";btn.setAttribute("aria-label",T("الطقس","Weather"));btn.addEventListener("click",openWeek);stats.insertBefore(btn,stats.firstChild)}
    paint();return true}
  function boot(){if(!place())return setTimeout(boot,500);
    var L=loc();if(L.def&&!localStorage.getItem("vp-wx-asked")){try{localStorage.setItem("vp-wx-asked","1")}catch(e){}askLoc(function(ok){load(true,paint)})}else load(false,paint);
    setInterval(function(){if(!R||!R.getElementById("wxB"))place();load(false,paint)},10*60e3);
    document.addEventListener("visibilitychange",function(){if(!document.hidden){if(!R.getElementById("wxB"))place();load(false,paint)}});
    new MutationObserver(function(){if(R&&!R.getElementById("wxB"))place()}).observe(R,{childList:true,subtree:true})}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();

/* شكل صفحة الكتاب من جوه: ورق كتاب حقيقي (لون الورق، ملمسه، حواف الصفحات، وظل الكعب، وخط كتب) */
(function(){
  if(window.__vpPaper)return;window.__vpPaper=1;
  var noise="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .27 0 0 0 0 .16 0 0 0 .09 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";
  var fib="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='turbulence' baseFrequency='.012 .35' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 .45 0 0 0 0 .36 0 0 0 0 .22 0 0 0 .045 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23f)'/%3E%3C/svg%3E\")";
  var css=
    "#vpRd{--rbg:#d8ccb1 !important;--rink:#2f2519 !important;--rmute:#7b6a52 !important;--racc:#8a5a2b !important;--rline:rgba(90,65,35,.2) !important;--rcard:#ece1c6 !important;"+
      "background:#d8ccb1 radial-gradient(ellipse at 50% 30%,#e2d7bd,#cbbd9e) !important}"+
    "#vpRd .rh{background:linear-gradient(#e6dbc2,#dccfb2) !important;border-bottom:1px solid rgba(90,65,35,.25) !important;box-shadow:0 2px 8px -4px rgba(60,40,15,.35)}"+
    "#vpRd .rs{padding:14px 8px 0}"+
    "#vpRd .rc{position:relative;background-color:#f5eedb !important;background-image:"+noise+","+fib+",linear-gradient(90deg,rgba(120,90,45,.13),rgba(120,90,45,0) 5%,rgba(0,0,0,0) 95%,rgba(120,90,45,.08)) !important;"+
      "border-radius:3px 6px 6px 3px;max-width:680px !important;padding:34px 30px 46px !important;color:#2f2519;"+
      "box-shadow:0 1px 0 #fff8e6 inset,0 0 0 1px rgba(110,80,40,.12),3px 3px 0 -1px #efe6cf,3px 3px 0 0 rgba(110,80,40,.18),6px 6px 0 -1px #ebe1c8,6px 6px 0 0 rgba(110,80,40,.16),9px 9px 0 -1px #e7dcc2,9px 9px 0 0 rgba(110,80,40,.14),14px 16px 28px -10px rgba(50,32,10,.45) !important}"+
    "#vpRd .rc.ar{font-family:'Amiri','Noto Naskh Arabic','Traditional Arabic','Times New Roman',serif !important;font-size:calc(var(--rfs) * 1.08) !important;line-height:1.95 !important;"+
      "background-image:"+noise+","+fib+",linear-gradient(270deg,rgba(120,90,45,.16),rgba(120,90,45,0) 6%,rgba(0,0,0,0) 94%,rgba(120,90,45,.08)) !important}"+
    "#vpRd .rc.en{font-family:'Iowan Old Style','Palatino Linotype',Palatino,Georgia,'Times New Roman',serif !important;line-height:1.72 !important;text-align:justify;hyphens:auto}"+
    "#vpRd .rc.ar p{text-align:justify}"+
    "#vpRd .rc h1,#vpRd .rc h2,#vpRd .rc h3{color:#3a2a17;text-align:center;font-weight:700;letter-spacing:.2px}#vpRd .rc h2:after{content:'❦';display:block;font-size:.7em;color:#9a7a4a;margin-top:.35em;font-weight:400}"+
    "#vpRd .rc > h2:first-child,#vpRd .rc > h1:first-child{margin-top:.2em}"+
    "#vpRd .rc.en p+p{text-indent:1.4em;margin-top:-.5em}"+
    "#vpRd .rc strong,#vpRd .rc b{color:#24190c}"+
    "#vpRd .rc blockquote{background:rgba(140,105,55,.08) !important;border-inline-start-color:#9a7a4a !important}"+
    "#vpRd .rc .ar,#vpRd .rc details,#vpRd .rc pre{background:rgba(140,105,55,.09) !important;border:1px solid rgba(110,80,40,.14)}"+
    "#vpRd .rc .smry{font-size:.85em;color:#6e5c43;border:1px dashed rgba(110,80,40,.35);border-radius:8px;padding:8px 12px;background:rgba(140,105,55,.06)}"+
    "#vpRd .rc img{background:#efe6cf !important;mix-blend-mode:multiply;border-radius:2px !important;box-shadow:0 0 0 1px rgba(110,80,40,.12)}"+
    "#vpRd .rc ul{padding-inline-start:1.3em}#vpRd .rc li{margin:.25em 0}#vpRd .rc li::marker{color:#9a7a4a}"+
    "#vpRd .rc table td,#vpRd .rc table th{border-color:rgba(110,80,40,.25) !important}#vpRd .rc th{background:rgba(140,105,55,.12) !important}"+
    "#vpRd .rc ::selection{background:rgba(196,150,70,.35)}"+
    "#vpRd .rf{padding-top:16px}"+
    "html[data-theme=dark] #vpRd{background:#2a241b radial-gradient(ellipse at 50% 30%,#3a3125,#211c15) !important}"+
    "html[data-theme=dark] #vpRd .rh{background:linear-gradient(#3a3125,#30291f) !important;color:#efe4cb}"+
    "html[data-theme=dark] #vpRd .rc{background-color:#e9dfc6 !important;filter:brightness(.9)}"+
    "@media (max-width:600px){#vpRd .rs{padding:10px 4px 0}#vpRd .rc{padding:26px 20px 40px !important;margin:0 8px 0 4px !important}}";
  function add(){if(document.getElementById("vpPaperCss"))return;var s=document.createElement("style");s.id="vpPaperCss";s.textContent=css;document.head.appendChild(s);
    if(!document.querySelector("link[href*='family=Amiri']")){var l=document.createElement("link");l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&display=swap";document.head.appendChild(l)}}
  if(document.head)add();else document.addEventListener("DOMContentLoaded",add);
})();

/* تقليب الصفحة: الورقة بتتقلب كأن إيدك اللي قلبتها (زرار أو سحب بالصباع/الماوس) + صوت ورق خفيف */
(function(){
  if(window.__vpFlip)return;window.__vpFlip=1;
  var css="#vpRd .rs{display:flex !important;flex-direction:column;padding:10px 0 0 !important}"+
    "#vpRd .rc{flex:1 0 auto;box-sizing:border-box;width:min(860px,calc(100% - 14px)) !important;max-width:none !important;min-height:calc(100dvh - 128px) !important;margin:0 auto !important;padding:40px clamp(22px,6vw,64px) 56px !important}"+
    "#vpRd .rc:before{content:'';position:absolute;top:14px;bottom:14px;inset-inline-start:10px;width:1px;background:linear-gradient(transparent,rgba(110,80,40,.18),transparent)}"+
    "#vpRd .rf{max-width:860px !important;padding-top:12px !important}"+
    "@media (min-width:900px){#vpRd .rc{min-height:calc(100dvh - 140px) !important}}"+
    "#vpRd .rc h3{font-size:1.08em;margin:1.5em 0 .5em;color:#5a3d1c;border-bottom:1px solid rgba(110,80,40,.2);padding-bottom:4px}"+"#vpRd .rc .bx{margin:1.1em 0;padding:12px 16px;border-radius:10px;border:1px solid rgba(110,80,40,.25);background:rgba(140,105,55,.07)}"+"#vpRd .rc .bx>b{display:block;margin-bottom:6px;font-size:.92em}"+"#vpRd .rc .bx p{margin:.35em 0}#vpRd .rc .bx ol{margin:.3em 0;padding-inline-start:1.3em}"+"#vpRd .rc .bx.key{background:rgba(196,150,60,.14);border-color:rgba(170,120,40,.45)}"+"#vpRd .rc .bx.ex{background:rgba(70,120,90,.09);border-color:rgba(60,110,80,.35)}"+"#vpRd .rc .bx.ap{background:rgba(70,90,140,.08);border-color:rgba(60,80,130,.3)}"+"#vpRd .rc .bx.st{background:rgba(120,80,60,.07);border-style:dashed}"+"#vpRd .rc details.rv{margin:1.6em 0 .5em;padding:10px 14px;border-radius:10px;border:1px solid rgba(110,80,40,.3);background:rgba(255,255,255,.25)}"+"#vpRd .rc details.rv>summary{cursor:pointer;font-weight:700}"+"#vpRd .rc details.rv ol{padding-inline-start:1.3em}#vpRd .rc details.rv li{margin:.7em 0}"+"#vpRd .rc details.rv li details summary{cursor:pointer;font-size:.88em;color:#7a5a2e;margin-top:3px}"+"#vpRd .rc details.rv li details p{margin:.3em 0;padding:6px 10px;border-radius:8px;background:rgba(196,150,60,.12)}"+"#vpRd .pfW{position:fixed;z-index:40;pointer-events:none;perspective:2200px}"+
    "#vpRd .pfP{position:absolute;inset:0;transform-style:preserve-3d;will-change:transform}"+
    "#vpRd .pfF,#vpRd .pfB{position:absolute;inset:0;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:3px 6px 6px 3px}"+
    "#vpRd .pfF .rc{margin:0 !important;max-width:none !important;box-shadow:none !important;min-height:100%}"+
    "#vpRd .pfB{transform:rotateY(180deg);background:#efe6cf;box-shadow:inset 0 0 40px rgba(110,80,40,.18)}"+
    "#vpRd .pfB:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(255,255,255,.25),rgba(0,0,0,.06))}"+
    "#vpRd .pfS{position:absolute;inset:0;pointer-events:none;opacity:0}"+
    "#vpRd .pfU{position:absolute;inset:0;pointer-events:none;opacity:0}"+
    "#vpRd .pfStatic{position:absolute;inset:0;overflow:hidden}#vpRd .pfStatic .rc{margin:0 !important;max-width:none !important;min-height:100%}";
  var RD=null,busy=false,skip=false,audio=null;
  function rtl(){var b=RD&&RD.querySelector("#rdB");return !(b&&b.classList.contains("en"))}
  function sound(){try{if(localStorage.getItem("vp-flip-snd")==="0")return;var A=window.AudioContext||window.webkitAudioContext;if(!A)return;if(!audio)audio=new A();var c=audio,d=.42,n=Math.floor(c.sampleRate*d),buf=c.createBuffer(1,n,c.sampleRate),x=buf.getChannelData(0);
      for(var i=0;i<n;i++){var t=i/n;x[i]=(Math.random()*2-1)*Math.pow(Math.sin(Math.PI*Math.min(1,t*1.15)),1.6)*(0.55+0.45*Math.random())}
      var s=c.createBufferSource();s.buffer=buf;var f=c.createBiquadFilter();f.type="bandpass";f.Q.value=.7;f.frequency.setValueAtTime(900,c.currentTime);f.frequency.exponentialRampToValueAtTime(3200,c.currentTime+d*.7);
      var g=c.createGain();g.gain.setValueAtTime(.0001,c.currentTime);g.gain.exponentialRampToValueAtTime(.16,c.currentTime+.05);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+d);s.connect(f);f.connect(g);g.connect(c.destination);s.start()}catch(e){}}
  function box(){var B=RD.querySelector("#rdB"),S=RD.querySelector("#rdS");if(!B||!S)return null;var b=B.getBoundingClientRect(),s=S.getBoundingClientRect();
    var top=Math.max(b.top,s.top),bot=Math.min(b.bottom,s.bottom);if(bot-top<60){top=s.top+10;bot=s.bottom-10}return{B:B,left:b.left,width:b.width,top:top,height:bot-top,offY:b.top-top}}
  function cloneInto(host,bx){var c=bx.B.cloneNode(true);c.removeAttribute("id");c.style.position="absolute";c.style.left="0";c.style.right="0";c.style.top=bx.offY+"px";c.style.width=bx.width+"px";host.appendChild(c);return c}
  function layer(bx){var W=document.createElement("div");W.className="pfW";W.style.left=bx.left+"px";W.style.top=bx.top+"px";W.style.width=bx.width+"px";W.style.height=bx.height+"px";RD.appendChild(W);return W}
  function page(W,bx,r){var P=document.createElement("div");P.className="pfP";P.style.transformOrigin=(r?"right":"left")+" center";var F=document.createElement("div");F.className="pfF";cloneInto(F,bx);
    var Bk=document.createElement("div");Bk.className="pfB";var Sh=document.createElement("div");Sh.className="pfS";Sh.style.background="linear-gradient("+(r?"270deg":"90deg")+",rgba(0,0,0,0) 30%,rgba(60,40,15,.35))";F.appendChild(Sh);
    P.appendChild(F);P.appendChild(Bk);W.appendChild(P);var U=document.createElement("div");U.className="pfU";U.style.background="linear-gradient("+(r?"90deg":"270deg")+",rgba(40,25,8,.32),rgba(40,25,8,0) 60%)";W.insertBefore(U,P);return{P:P,Sh:Sh,U:U}}
  function setA(o,a,r){var s=r?1:-1,k=Math.abs(a)/180,lift=Math.sin(k*Math.PI);o.P.style.transform="rotateY("+(s*a)+"deg) translateZ("+(lift*18)+"px) skewY("+(s*-lift*1.6)+"deg)";o.Sh.style.opacity=Math.min(1,k*1.8);o.U.style.opacity=lift}
  function anim(o,from,to,r,ms,done){if(document.hidden){setA(o,to,r);done&&done();return}var t0=performance.now(),fin=false,sf=setTimeout(function(){if(!fin){fin=true;setA(o,to,r);done&&done()}},ms+900);var d0=done;done=function(){if(fin)return;fin=true;clearTimeout(sf);d0&&d0()};(function f(now){var p=Math.min(1,(now-t0)/ms),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;setA(o,from+(to-from)*e,r);if(p<1)requestAnimationFrame(f);else done&&done()})(t0)}
  function fire(dir){skip=true;try{var b=RD.querySelector('[data-r="'+dir+'"]');if(b&&!b.disabled)b.dispatchEvent(new MouseEvent("click",{bubbles:true,cancelable:true,view:window}))}finally{skip=false}}
  function turnNext(){if(busy)return;var nb=RD.querySelector('[data-r="next"]');if(!nb||nb.disabled)return fire("next");var bx=box();if(!bx)return fire("next");busy=true;var r=rtl(),W=layer(bx),o=page(W,bx,r);setA(o,0,r);fire("next");sound();
    anim(o,0,180,r,720,function(){W.remove();busy=false})}
  function turnPrev(){if(busy)return;var pb=RD.querySelector('[data-r="prev"]');if(!pb||pb.disabled)return;var bx=box();if(!bx)return fire("prev");busy=true;var r=rtl();
    var W=layer(bx),st=document.createElement("div");st.className="pfStatic";cloneInto(st,bx);W.appendChild(st);fire("prev");
    requestAnimationFrame(function(){var bx2=box()||bx;var o=page(W,bx2,r);setA(o,180,r);sound();anim(o,180,0,r,720,function(){W.remove();busy=false})})}
  /* السحب بالصباع أو الماوس */
  var drag=null,eatClick=false;
  function down(e){if(busy||e.button>0)return;var S=RD.querySelector("#rdS");if(!S||!S.contains(e.target)||e.target.closest("button,a,summary,input,.toc"))return;
    drag={x:e.clientX,y:e.clientY,id:e.pointerId,mode:null,t:e.pointerType}}
  function move(e){if(!drag||e.pointerId!==drag.id)return;var dx=e.clientX-drag.x,dy=e.clientY-drag.y,r=rtl();
    if(!drag.mode){if(Math.abs(dy)>14&&Math.abs(dy)>Math.abs(dx)){drag=null;return}if(Math.abs(dx)<16)return;if(window.getSelection&&String(window.getSelection())){drag=null;return}
      var fwd=r?dx>0:dx<0;if(!fwd){var pb=RD.querySelector('[data-r="prev"]');if(!pb||pb.disabled){drag=null;return}var bp=box();if(!bp){drag=null;return}var Sp=RD.querySelector("#rdS");drag.sc=Sp.scrollTop;drag.mode="prev";drag.r=r;drag.w=bp.width;drag.W=layer(bp);var stc=document.createElement("div");stc.className="pfStatic";cloneInto(stc,bp);drag.W.appendChild(stc);fire("prev");drag.o=page(drag.W,box()||bp,r);setA(drag.o,180,r);busy=true;sound()}else{var nb=RD.querySelector('[data-r="next"]');if(!nb||nb.disabled){drag=null;return}
      var bx=box();if(!bx){drag=null;return}var S=RD.querySelector("#rdS");drag.sc=S.scrollTop;drag.mode="next";drag.r=r;drag.w=bx.width;drag.W=layer(bx);drag.o=page(drag.W,bx,r);setA(drag.o,0,r);fire("next");busy=true;sound()}}
    if(drag.mode==="prev"){var ap=180-Math.max(0,Math.min(180,Math.abs(dx)/(drag.w*.9)*180));if(drag.r?dx>0:dx<0)ap=180;drag.a=ap;setA(drag.o,ap,drag.r);e.preventDefault()}
    if(drag.mode==="next"){var a=Math.max(0,Math.min(180,Math.abs(dx)/(drag.w*.9)*180));if(drag.r?dx<0:dx>0)a=0;drag.a=a;setA(drag.o,a,drag.r);e.preventDefault()}}
  function up(e){if(!drag||e.pointerId!==drag.id)return;var d=drag;drag=null;if(!d.mode)return;eatClick=true;setTimeout(function(){eatClick=false},350);
    if(d.mode==="prev"){var ap=d.a==null?180:d.a;if(ap<125){anim(d.o,ap,0,d.r,Math.max(220,ap*3.4),function(){d.W.remove();busy=false})}else{anim(d.o,ap,180,d.r,Math.max(180,(180-ap)*3.4),function(){fire("next");var S=RD.querySelector("#rdS");requestAnimationFrame(function(){setTimeout(function(){S.scrollTop=d.sc;d.W.remove();busy=false},80)})})}return}
    var a=d.a||0;if(a>55){anim(d.o,a,180,d.r,Math.max(220,(180-a)*3.4),function(){d.W.remove();busy=false})}
    else{anim(d.o,a,0,d.r,Math.max(180,a*3.4),function(){fire("prev");var S=RD.querySelector("#rdS");requestAnimationFrame(function(){setTimeout(function(){S.scrollTop=d.sc;d.W.remove();busy=false},80)})})}}
  function hook(){RD=document.getElementById("vpRd");if(!RD)return setTimeout(hook,600);if(RD.__flip)return;RD.__flip=1;
    var s=document.createElement("style");s.textContent=css;RD.appendChild(s);
    RD.addEventListener("click",function(e){if(eatClick){e.stopPropagation();e.preventDefault();return}if(skip)return;var b=e.target.closest('[data-r="next"],[data-r="prev"]');if(!b||b.disabled)return;
      e.stopPropagation();e.preventDefault();if(b.dataset.r==="next")turnNext();else turnPrev()},true);
    RD.addEventListener("pointerdown",down,true);RD.addEventListener("pointermove",move,{capture:true,passive:false});RD.addEventListener("pointerup",up,true);RD.addEventListener("pointercancel",function(e){if(drag&&drag.mode==="next"){var d=drag;drag=null;anim(d.o,d.a||0,180,d.r,300,function(){d.W.remove();busy=false})}else if(drag&&drag.mode==="prev"){var d2=drag;drag=null;anim(d2.o,d2.a==null?180:d2.a,0,d2.r,300,function(){d2.W.remove();busy=false})}else drag=null},true);
    var st2=document.createElement("style");st2.textContent="#vpRd .rs{touch-action:pan-y}";RD.appendChild(st2)}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",hook);else hook();
  new MutationObserver(function(){if(!RD||!RD.isConnected||!RD.__flip){RD=null;hook()}}).observe(document.documentElement,{childList:true,subtree:false});
})();
