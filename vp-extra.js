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
        if(n.classList&&(n.classList.contains("shelfR")||n.classList.contains("car")||n.classList.contains("dfBox")||n.classList.contains("arcBox")||n.classList.contains("pz")))return true;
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
