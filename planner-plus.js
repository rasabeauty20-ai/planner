/* planner-plus.js — الماليات، لوحة الإلهام (على Drive)، المكافآت، التظليل، القفل والتشفير، فريدة بتدير المهام، وترحيل المهام اللي فاتت */
(function(){
"use strict";
if(window.__plus)return;window.__plus=1;

/* ================= أدوات ================= */
var pad=function(n){return String(n).padStart(2,"0")};
var key=function(d){return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())};
var TK=function(){return key(new Date())};
var PK=function(s){var a=s.split("-").map(Number);return new Date(a[0],a[1]-1,a[2])};
var addD=function(s,n){var d=PK(s);d.setDate(d.getDate()+n);return key(d)};
var addM=function(s,n){var d=PK(s),day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+n);var last=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();d.setDate(Math.min(day,last));return key(d)};
var diff=function(a,b){return Math.round((PK(a)-PK(b))/864e5)};
var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var uid=function(){return Math.random().toString(36).slice(2,10)};
var WD=["الأحد","الاتنين","التلات","الأربع","الخميس","الجمعة","السبت"];
var MO=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
var fDay=function(s){var d=PK(s);return WD[d.getDay()]+" "+d.getDate()+" "+MO[d.getMonth()]};
var rel=function(s){var n=diff(s,TK());return n===0?"النهارده":n===1?"بكرة":n===-1?"امبارح":(n>1&&n<7)?"يوم "+WD[PK(s).getDay()]:fDay(s)};
var f12=function(t){if(!t)return"";var p=t.split(":").map(Number),h=p[0],m=p[1]||0,ap=h<12?"ص":"م";h=h%12||12;return h+(m?":"+pad(m):"")+" "+ap};
var isDone=function(x){return x.st==="done"||x.x===true};
var ORIG_STR=JSON.stringify.bind(JSON);
function hasS(){try{return typeof S!=="undefined"&&S&&typeof S==="object"}catch(e){return false}}
function V(){if(!S.vp||typeof S.vp!=="object")S.vp={};return S.vp}
function P(){var v=V();var p=v.plus;if(!p||typeof p!=="object")p=v.plus={};
  if(!Array.isArray(p.fin))p.fin=[];if(!Array.isArray(p.paylog))p.paylog=[];if(!Array.isArray(p.insp))p.insp=[];if(!Array.isArray(p.hl))p.hl=[];
  if(!p.rw||typeof p.rw!=="object")p.rw={};if(!Array.isArray(p.rw.done))p.rw.done=[];if(!Array.isArray(p.rw.custom))p.rw.custom=[];if(typeof p.rw.spent!=="number")p.rw.spent=0;
  if(!p.cur)p.cur="ج.م";if(!p.locks)p.locks={};if(!p.vault)p.vault={};if(!p.finN)p.finN={};if(!p.img)p.img={url:"",tok:""};return p}
var svT=0;function sv(){clearTimeout(svT);svT=setTimeout(function(){try{save()}catch(e){}},500)}
function money(n){return Math.round(n||0).toLocaleString("ar-EG")+" "+(P().cur||"ج.م")}
function rerender(){try{if(typeof render==="function")render()}catch(e){}}

/* ================= التشفير ================= */
var b64e=function(buf){var s="",a=new Uint8Array(buf);for(var i=0;i<a.length;i+=0x8000)s+=String.fromCharCode.apply(null,a.subarray(i,i+0x8000));return btoa(s)};
var b64d=function(s){var b=atob(s),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a};
async function deriveKey(pw,saltB64,it){var base=await crypto.subtle.importKey("raw",new TextEncoder().encode(pw),"PBKDF2",false,["deriveKey"]);
  return crypto.subtle.deriveKey({name:"PBKDF2",salt:b64d(saltB64),iterations:it||200000,hash:"SHA-256"},base,{name:"AES-GCM",length:256},false,["encrypt","decrypt"])}
async function enc(k,str){var iv=crypto.getRandomValues(new Uint8Array(12));var ct=await crypto.subtle.encrypt({name:"AES-GCM",iv:iv},k,new TextEncoder().encode(str));return{iv:b64e(iv),ct:b64e(ct)}}
async function dec(k,o){var pt=await crypto.subtle.decrypt({name:"AES-GCM",iv:b64d(o.iv)},k,b64d(o.ct));return new TextDecoder().decode(pt)}

/* القوايم اللي ممكن تتقفل وبياناتها */
function wkImgKeys(wk){var u={};(wk||[]).forEach(function(w){(w.ex||[]).forEach(function(e){if(e.img&&String(e.img).indexOf("data:")!==0)u[e.img]=1})});return u}
var SEC={
  nb:{n:"الدفتر",pages:["nb"],ic:"📓",
    get:function(){return{pages:(S.pages||[]).filter(function(p){return!/^hl-/.test(p.id)}),dn:V().dn||{}}},
    put:function(o){var hl=(S.pages||[]).filter(function(p){return/^hl-/.test(p.id)});S.pages=(o.pages||[]).concat(hl);V().dn=o.dn||{}},
    clear:function(){S.pages=(S.pages||[]).filter(function(p){return/^hl-/.test(p.id)});V().dn={}},
    strip:function(c){c.pages=(c.pages||[]).filter(function(p){return/^hl-/.test(p.id)});c.vp.dn={}}},
  gym:{n:"التمرين",pages:["gym"],ic:"🏋️",
    get:function(){var u=wkImgKeys(S.wk),im={};Object.keys(u).forEach(function(k){if(S.imgs&&S.imgs[k])im[k]=S.imgs[k]});return{wk:S.wk||[],imgs:im,goal:S.goal,tp:S.tp}},
    put:function(o){S.wk=o.wk||[];if(!S.imgs)S.imgs={};Object.assign(S.imgs,o.imgs||{});if(o.goal)S.goal=o.goal;if(o.tp)S.tp=o.tp},
    clear:function(){S.wk=[]},
    strip:function(c){var u=wkImgKeys(S.wk);c.wk=[];var im={};Object.keys(S.imgs||{}).forEach(function(k){if(!u[k])im[k]=S.imgs[k]});c.imgs=im}},
  goals:{n:"الأهداف ولوحة الأحلام",pages:["goals","vision"],ic:"🎯",
    get:function(){return{goals:S.goals||[]}},put:function(o){S.goals=o.goals||[]},clear:function(){S.goals=[]},strip:function(c){c.goals=[]}},
  des:{n:"ديزاينير",pages:["des"],ic:"✏️",
    get:function(){return{des:V().des||{c:{}}}},put:function(o){V().des=o.des||{c:{}}},clear:function(){V().des={c:{}}},strip:function(c){c.vp.des={c:{}}}},
  fin:{n:"الماليات",pages:["pxfin"],ic:"💰",
    get:function(){return{fin:P().fin,paylog:P().paylog}},put:function(o){P().fin=o.fin||[];P().paylog=o.paylog||[]},clear:function(){P().fin=[];P().paylog=[]},strip:function(c){c.vp.plus.fin=[];c.vp.plus.paylog=[]}},
  insp:{n:"لوحة الإلهام",pages:["pxinsp"],ic:"🖼️",
    get:function(){return{insp:P().insp}},put:function(o){P().insp=o.insp||[]},clear:function(){P().insp=[]},strip:function(c){c.vp.plus.insp=[]}},
  hl:{n:"التظليلات",pages:["pxhl"],ic:"🖍️",
    get:function(){return{hl:P().hl}},put:function(o){P().hl=o.hl||[];hlPages()},clear:function(){P().hl=[];S.pages=(S.pages||[]).filter(function(p){return!/^hl-/.test(p.id)})},
    strip:function(c){c.vp.plus.hl=[];c.pages=(c.pages||[]).filter(function(p){return!/^hl-/.test(p.id)})}},
  rw:{n:"المكافآت",pages:["pxrw"],ic:"🎁",
    get:function(){return{rw:P().rw}},put:function(o){P().rw=o.rw||{spent:0,done:[],custom:[]};P()},clear:function(){var s=P().rw.spent;P().rw={spent:s,done:[],custom:[]}},strip:function(c){c.vp.plus.rw={spent:P().rw.spent,done:[],custom:[]}}}
};
var UNL={},LASTJ={};
function isOn(s){var L=P().locks[s];return!!(L&&L.on)}
function locked(s){return isOn(s)&&!UNL[s]}
function anyOn(){return Object.keys(SEC).some(isOn)}
/* أي حفظ لـ S (على الجهاز أو السحابة) بيطلع من غير بيانات القوايم المقفولة — بيتحفظ بس نسختها المتشفرة */
JSON.stringify=function(v){
  if(arguments.length===1&&hasS()&&v===S&&anyOn()){
    try{var c=Object.assign({},S);c.vp=Object.assign({},S.vp||{});c.vp.plus=Object.assign({},P());c.vp.plus.rw=Object.assign({},P().rw);
      Object.keys(SEC).forEach(function(s){if(isOn(s))SEC[s].strip(c)});return ORIG_STR(c)}catch(e){}
  }
  return ORIG_STR.apply(JSON,arguments)};
function persist(){try{localStorage.setItem("rt-state",JSON.stringify(S))}catch(e){}try{if(typeof markDirty==="function")markDirty()}catch(e){}}
async function sealNow(s){if(!UNL[s])return;var j=ORIG_STR(SEC[s].get());if(j===LASTJ[s])return false;P().vault[s]=await enc(UNL[s],j);LASTJ[s]=j;return true}
async function sealAll(){var ch=false;for(var s in UNL){try{if(await sealNow(s))ch=true}catch(e){}}if(ch)persist()}
var lastS=null;
async function onNewS(){lastS=S;P();
  for(var s in SEC){if(!isOn(s))continue;
    if(UNL[s]&&P().vault[s]){try{var j=await dec(UNL[s],P().vault[s]);SEC[s].put(JSON.parse(j));LASTJ[s]=j}catch(e){delete UNL[s];SEC[s].clear()}}
    else{delete UNL[s];SEC[s].clear()}}
  rerender()}
setInterval(function(){if(!hasS())return;if(S!==lastS){onNewS();return}sealAll()},1500);
async function relock(s){if(!UNL[s])return;try{await sealNow(s)}catch(e){}delete UNL[s];delete LASTJ[s];SEC[s].clear();persist();rerender();applyLockUI()}
async function unlock(s,pw){var L=P().locks[s];var k=await deriveKey(pw,L.salt,L.it);var j=await dec(k,P().vault[s]);UNL[s]=k;LASTJ[s]=j;SEC[s].put(JSON.parse(j));persist();rerender();return true}

/* ================= الواجهة جوه المخطط ================= */
var R,app,nav,pn;
var CSS=""+
".pxW{padding:0 16px 30px}@media(min-width:900px){.pxW{padding:0 28px 30px}}"+
".pxC{background:var(--card);border-radius:24px;padding:16px;margin-bottom:14px;box-shadow:var(--shadow)}"+
".pxG{display:grid;gap:12px}.pxG2{grid-template-columns:1.25fr 1fr}.pxG4{grid-template-columns:repeat(4,minmax(0,1fr))}@media(max-width:820px){.pxG2{grid-template-columns:1fr}.pxG4{grid-template-columns:1fr 1fr}}"+
".pxB{border:0;background:var(--card2);color:var(--ink);padding:8px 14px;border-radius:99px;font:inherit;font-size:13px;cursor:pointer;white-space:nowrap}.pxB.p{background:var(--acc);color:#fff;font-weight:600}.pxB.s{padding:5px 11px;font-size:12px}.pxB:disabled{opacity:.45;cursor:not-allowed}.pxB.g{background:transparent}"+
".pxCh{display:flex;gap:6px;flex-wrap:wrap}.pxCh button{border:0;padding:7px 13px;border-radius:99px;background:var(--card2);color:var(--ink);font:inherit;font-size:13px;cursor:pointer}.pxCh button.on{background:var(--ink);color:var(--bg);font-weight:600}"+
".pxF{width:100%;box-sizing:border-box;background:var(--card2);border:1px solid var(--line);border-radius:14px;padding:10px 12px;color:var(--ink);font:inherit;outline:none}.pxF:focus{border-color:var(--acc)}"+
".pxL{display:block;font-size:12px;color:var(--mute);margin:10px 2px 4px}.pxR{display:flex;gap:10px;align-items:center}.pxSp{flex:1}.pxM{color:var(--mute)}.pxS{font-size:12px}"+
".pxSt b{display:block;font-size:22px;font-family:Amiri,serif;line-height:1.2}.pxSt span{font-size:12px;color:var(--mute)}.pxSt.w b{color:#d79a2b}.pxSt.r b{color:#d0564f}"+
".pxI{display:flex;gap:10px;align-items:center;padding:11px 0;border-top:1px solid var(--line)}.pxI:first-child{border-top:0}.pxIc{width:40px;height:40px;border-radius:14px;background:var(--card2);display:grid;place-items:center;font-size:18px;flex:0 0 auto}.pxI .tt{flex:1;min-width:0}.pxI .am{font-weight:700;white-space:nowrap}"+
".pxDu{font-size:11px;padding:2px 9px;border-radius:99px;background:var(--card2);color:var(--mute);white-space:nowrap}.pxDu.s{background:rgba(215,154,43,.18);color:#c98d1f}.pxDu.l{background:rgba(208,86,79,.16);color:#d0564f}.pxDu.t{background:rgba(233,116,138,.2);color:#d4566f}"+
".pxBar{height:6px;border-radius:9px;background:var(--card2);overflow:hidden}.pxBar i{display:block;height:100%;background:var(--acc);border-radius:9px;transition:width .6s}"+
".pxCat{display:flex;align-items:center;gap:10px;font-size:13px;margin:7px 0}.pxCat .pxBar{flex:1}"+
".pxNote{font-size:12px;color:var(--mute);background:var(--card2);border-radius:12px;padding:8px 12px;margin-top:10px}"+
".pxMa{columns:4 210px;column-gap:12px}.pxCd{break-inside:avoid;margin:0 0 12px;background:var(--card);border-radius:18px;overflow:hidden;cursor:zoom-in;box-shadow:var(--shadow)}.pxCd .im{width:100%;min-height:120px;background:var(--card2);display:block}.pxCd img{display:block;width:100%;height:auto}.pxCd .b{padding:9px 11px}"+
".pxPal{display:flex;gap:4px;margin:4px 0}.pxPal i{flex:1;height:16px;border-radius:5px;cursor:copy}.pxTg{display:inline-block;font-size:11px;padding:1px 8px;border-radius:99px;background:var(--card2);color:var(--acc)}"+
".pxDrop{border:1.5px dashed var(--line);border-radius:18px;padding:16px;text-align:center;color:var(--mute);font-size:13px}.pxDrop.ov{border-color:var(--acc);color:var(--acc)}"+
".pxRg{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:12px}.pxRw{display:flex;flex-direction:column;gap:6px;background:var(--card);border-radius:20px;padding:14px;box-shadow:var(--shadow)}.pxRw .em{font-size:28px}.pxRw .co{font-weight:700;color:#d79a2b}"+
".pxPts{font-family:Amiri,serif;font-size:44px;line-height:1}"+
".pxHi{border-inline-start:4px solid;padding:8px 12px;margin:8px 0;background:var(--card2);border-radius:10px;font-family:Amiri,serif;font-size:17px}.pxHi small{display:block;font-family:inherit;font-size:12px;color:var(--mute)}"+
".pxFl{min-height:160px;display:grid;place-items:center;text-align:center;font-family:Amiri,serif;font-size:21px;padding:18px;background:var(--card2);border-radius:18px}.pxBl{display:inline-block;min-width:64px;border-bottom:2px solid var(--acc);color:transparent}"+
".pxSw{width:46px;height:26px;border-radius:99px;background:var(--line);position:relative;border:0;cursor:pointer;flex:0 0 auto}.pxSw::after{content:'';position:absolute;top:3px;right:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:.25s;box-shadow:0 1px 3px rgba(0,0,0,.3)}.pxSw.on{background:#5aa36a}.pxSw.on::after{right:23px}"+
".pxLocked>*:not(.pxLk){display:none!important}.pxLk{max-width:380px;margin:60px auto;text-align:center;background:var(--card);border-radius:26px;padding:26px 20px;box-shadow:var(--shadow)}.pxLk .big{font-size:52px}"+
".pxOv{position:fixed;inset:0;z-index:2147482000;background:rgba(6,8,14,.55);backdrop-filter:blur(6px);display:grid;place-items:center;padding:16px}.pxMd{background:var(--bg);color:var(--ink);border-radius:24px;padding:18px;width:min(520px,100%);max-height:88vh;overflow:auto;box-shadow:0 30px 80px -20px rgba(0,0,0,.5)}.pxMd.w{width:min(900px,100%)}"+
".pxSub{display:flex;align-items:center;gap:6px;font-size:11.5px;opacity:.85;margin-top:4px}.pxSub .pxBar{flex:1;height:4px}"+
".pxSt2{margin:0 0 14px}.pxSt2 li{display:flex;gap:10px;align-items:center;padding:6px 0;list-style:none}.pxSt2 ul{margin:0;padding:0}.pxSt2 input[type=checkbox]{width:18px;height:18px;accent-color:var(--acc)}.pxSt2 li.d span{text-decoration:line-through;color:var(--mute)}.pxSt2 li button{margin-inline-start:auto}"+
".pxToast{position:fixed;left:50%;bottom:110px;transform:translateX(-50%);z-index:2147483001;background:var(--ink);color:var(--bg);padding:10px 16px;border-radius:99px;font-weight:600;font-size:14px;box-shadow:0 10px 30px -10px rgba(0,0,0,.5);display:flex;gap:10px;align-items:center;max-width:90vw;transition:opacity .3s}.pxToast button{border:0;background:var(--acc);color:#fff;border-radius:99px;padding:5px 11px;font:inherit;font-size:12px;cursor:pointer}";
function toast(m,act,fn){var t=document.createElement("div");t.className="pxToast";t.innerHTML="<span>"+esc(m)+"</span>"+(act?'<button>'+esc(act)+'</button>':"");if(act)t.querySelector("button").onclick=function(){t.remove();fn()};(R||document.body).appendChild(t);setTimeout(function(){t.style.opacity=0},act?7000:2600);setTimeout(function(){t.remove()},act?7400:3000)}
function modal(h,wide){var o=document.createElement("div");o.className="pxOv";o.innerHTML='<div class="pxMd'+(wide?" w":"")+'">'+h+"</div>";o.addEventListener("click",function(e){if(e.target===o)o.remove()});R.appendChild(o);return o}
function pageHTML(t,s,btns){return'<div class="hd"><div><h1>'+t+'</h1><div class="mute sm">'+s+'</div></div><div class="pxR">'+(btns||"")+'</div></div><div class="pxW" data-pxb></div>'}
var PG={};
function mkPage(id,t,s,btns,fn){var sec=document.createElement("section");sec.className="page";sec.id="p-"+id;sec.innerHTML=pageHTML(t,s,btns);app.insertBefore(sec,nav);PG[id]={sec:sec,fn:fn};
  new MutationObserver(function(){if(sec.classList.contains("on"))showPage(id)}).observe(sec,{attributes:true,attributeFilter:["class"]});return sec}
function body(id){return PG[id].sec.querySelector("[data-pxb]")}
function secOfPage(p){for(var s in SEC)if(SEC[s].pages.indexOf(p)>=0)return s;return null}
function showPage(id){var s=secOfPage(id);if(s&&locked(s))return;try{PG[id].fn()}catch(e){console.error(e)}}
/* شاشة القفل على أي قايمة */
var curPage=null;
function applyLockUI(){if(!R)return;R.querySelectorAll("section.page").forEach(function(sec){var p=sec.id.slice(2),s=secOfPage(p);var on=sec.classList.contains("on");
  if(s&&locked(s)&&on){if(!sec.classList.contains("pxLocked")){sec.classList.add("pxLocked");var d=document.createElement("div");d.className="pxLk";
      d.innerHTML='<div class="big">🔒</div><h2 style="font-family:Amiri,serif">'+esc(SEC[s].n)+' مقفولة</h2><p class="mute sm">بياناتها متشفرة. اكتب الباسورد عشان تفتحها</p><input class="pxF" type="password" autocomplete="off" placeholder="الباسورد"><button class="pxB p" style="width:100%;margin-top:10px">افتح</button><p class="mute sm" data-e></p>';
      sec.insertBefore(d,sec.firstChild);var inp=d.querySelector("input"),b=d.querySelector("button"),e=d.querySelector("[data-e]");
      var go=async function(){b.disabled=true;e.textContent="بيفتح…";try{await unlock(s,inp.value);sec.classList.remove("pxLocked");d.remove();if(PG[p])showPage(p)}catch(x){e.textContent="الباسورد مش صح";inp.select()}b.disabled=false};
      b.onclick=go;inp.onkeydown=function(ev){if(ev.key==="Enter")go()};setTimeout(function(){inp.focus()},80)}}
  else if(sec.classList.contains("pxLocked")&&(!s||!locked(s)||!on)){sec.classList.remove("pxLocked");var o=sec.querySelector(".pxLk");if(o)o.remove()}});
  var cur=R.querySelector("section.page.on"),cs=cur&&secOfPage(cur.id.slice(2)),mid=R.getElementById("mid");if(mid)mid.style.visibility=(cs&&locked(cs))?"hidden":""}
function watchPages(){var prev=null;var mo=new MutationObserver(function(){var on=R.querySelector("section.page.on");var p=on?on.id.slice(2):null;
    if(p!==prev){var ps=prev&&secOfPage(prev),ns=p&&secOfPage(p);if(ps&&UNL[ps]&&ps!==ns)relock(ps);prev=p}applyLockUI()});
  R.querySelectorAll("section.page").forEach(function(sec){mo.observe(sec,{attributes:true,attributeFilter:["class"]})})}

/* ================= الماليات ================= */
var FT={inst:["💳","قسط"],renew:["🔁","تجديد/اشتراك"],due:["📌","عليا"],buy:["🛍️","مشتريات"]};
var EV={week:["كل أسبوع",function(d){return addD(d,7)}],month:["كل شهر",function(d){return addM(d,1)}],"3m":["كل 3 شهور",function(d){return addM(d,3)}],year:["كل سنة",function(d){return addM(d,12)}]};
var BUYC=["أكل","لبس","تكنولوجيا","تعليم","مواصلات","بيت","صحة","خروجات","هدايا","تانية"];
var finTab="up";
function nextOf(x){return x.type==="inst"?(x.paid>=x.count?null:addM(x.start,x.paid)):x.type==="renew"?x.next:x.type==="due"?(x.paid?null:x.date):null}
function amtOf(x){return x.type==="inst"?x.monthly:x.amount}
function dueB(d){var n=diff(d,TK()),c=n<0?"l":n===0?"t":n<=3?"s":"";return'<span class="pxDu '+c+'">'+(n<0?"متأخر "+(-n)+" يوم":n===0?"النهارده":n===1?"بكرة":"بعد "+n+" يوم")+"</span>"}
function rFin(){var B=body("pxfin"),L0=P().fin,t=TK(),mS=t.slice(0,8)+"01";var d30=0,w=0,late=0,left=0;
  L0.forEach(function(x){var d=nextOf(x),a=amtOf(x)||0;if(x.type==="inst")left+=(x.count-x.paid)*x.monthly;if(!d)return;var n=diff(d,t);if(n<=30)d30+=a;if(n<0)late+=a;else if(n<=7)w+=a});
  var spent=L0.filter(function(x){return x.type==="buy"&&x.date>=mS&&x.date<=t}).reduce(function(s,x){return s+(+x.amount||0)},0)+P().paylog.filter(function(p){return p.d>=mS}).reduce(function(s,p){return s+p.a},0);
  var L;if(finTab==="up")L=L0.filter(nextOf).sort(function(a,b){return nextOf(a).localeCompare(nextOf(b))});
  else if(finTab==="buy")L=L0.filter(function(x){return x.type==="buy"}).sort(function(a,b){return b.date.localeCompare(a.date)});
  else L=L0.filter(function(x){return x.type===finTab}).sort(function(a,b){return(nextOf(a)||"9999").localeCompare(nextOf(b)||"9999")});
  var cats={};L0.filter(function(x){return x.type==="buy"&&x.date>=mS}).forEach(function(x){cats[x.cat]=(cats[x.cat]||0)+(+x.amount||0)});var mx=Math.max.apply(null,[1].concat(Object.values(cats)));
  var insts=L0.filter(function(x){return x.type==="inst"});
  B.innerHTML='<div class="pxG pxG4" style="margin-bottom:12px"><div class="pxC pxSt" style="margin:0"><b>'+money(d30)+'</b><span>مطلوب خلال 30 يوم</span></div><div class="pxC pxSt w" style="margin:0"><b>'+money(w)+'</b><span>مستحق خلال 7 أيام</span></div><div class="pxC pxSt r" style="margin:0"><b>'+money(late)+'</b><span>متأخر</span></div><div class="pxC pxSt" style="margin:0"><b>'+money(left)+'</b><span>باقي في كل الأقساط</span></div></div>'+
  '<div class="pxCh" data-ft style="margin-bottom:12px">'+[["up","📅 الجاي"],["inst","💳 الأقساط"],["renew","🔁 التجديدات والاشتراكات"],["due","📌 اللي عليا"],["buy","🛍️ المشتريات"]].map(function(a){return'<button class="'+(finTab===a[0]?"on":"")+'" data-k="'+a[0]+'">'+a[1]+"</button>"}).join("")+'</div>'+
  '<div class="pxG pxG2"><div class="pxC" data-fl>'+(L.length?L.map(fRow).join(""):'<p class="mute" style="text-align:center;padding:20px">مفيش حاجة هنا لسه — دوس «+ إضافة»</p>')+'</div>'+
  '<div class="pxC"><h3 style="font-family:Amiri,serif;margin:0">مصاريف الشهر ده</h3><p class="mute sm" style="margin:2px 0 8px">'+money(spent)+' (مشتريات + مدفوعات)</p>'+(Object.keys(cats).sort(function(a,b){return cats[b]-cats[a]}).map(function(k){return'<div class="pxCat"><span style="width:80px">'+esc(k)+'</span><div class="pxBar"><i style="width:'+(cats[k]/mx*100)+'%"></i></div><span class="pxS">'+money(cats[k])+"</span></div>"}).join("")||'<p class="mute sm">مفيش مشتريات الشهر ده</p>')+
  (insts.length?'<h3 style="font-family:Amiri,serif;margin:16px 0 0">الأقساط</h3>'+insts.map(function(x){return'<div style="margin:10px 0"><div class="pxR"><b style="font-weight:600">'+esc(x.name)+'</b><span class="pxSp"></span><span class="pxS pxM">'+x.paid+" من "+x.count+'</span></div><div class="pxBar" style="margin-top:5px"><i style="width:'+(x.paid/x.count*100)+'%;background:#5aa36a"></i></div><div class="pxS pxM" style="margin-top:3px">'+(x.paid>=x.count?"خلص 🎉":"باقي "+money((x.count-x.paid)*x.monthly)+" · آخر قسط "+fDay(addM(x.start,x.count-1)))+"</div></div>"}).join(""):"")+
  '<div class="pxNote">فريدة بتفكرك قبل كل ميعاد بـ 3 أيام ويوم الميعاد نفسه. وأي قسط أو تجديد بتدفعه بيتسجل لوحده في مصاريف الشهر.</div><div class="pxR" style="margin-top:10px"><span class="pxS pxM">العملة:</span><div class="pxCh" data-cur>'+["ج.م","ر.س","$"].map(function(c){return'<button class="'+(P().cur===c?"on":"")+'">'+c+"</button>"}).join("")+"</div></div></div></div>";
  B.querySelector("[data-ft]").onclick=function(e){var b=e.target.closest("button");if(b){finTab=b.dataset.k;rFin()}};
  B.querySelector("[data-cur]").onclick=function(e){var b=e.target.closest("button");if(b){P().cur=b.textContent;sv();rFin()}};
  B.querySelector("[data-fl]").onclick=function(e){var b=e.target.closest("[data-fa]");if(!b)return;var x=P().fin.find(function(i){return i.id===b.closest("[data-id]").dataset.id});if(!x)return;var a=b.dataset.fa;
    if(a==="pay"){var am=amtOf(x);P().paylog.push({d:TK(),a:+am||0,n:x.name});if(x.type==="inst")x.paid++;else if(x.type==="renew")x.next=EV[x.every][1](x.next);else x.paid=true;sv();toast("اتسجل إنك دفعت "+money(am)+" ✔️");rFin()}
    if(a==="ed")finForm(x.type,x);
    if(a==="del"&&confirm("تمسح «"+x.name+"»؟")){P().fin=P().fin.filter(function(i){return i!==x});sv();rFin()}}}
function fRow(x){var ic=FT[x.type][0],d=nextOf(x),sub="";
  if(x.type==="inst")sub="قسط "+Math.min(x.paid+1,x.count)+" من "+x.count+(d?" · "+fDay(d):" · خلص");
  if(x.type==="renew")sub=EV[x.every][0]+" · الجاي "+fDay(x.next);
  if(x.type==="due")sub=(x.to?"لـ "+esc(x.to)+" · ":"")+(x.paid?"اتدفع ✔️":fDay(x.date));
  if(x.type==="buy")sub=esc(x.cat)+" · "+fDay(x.date);
  return'<div class="pxI" data-id="'+x.id+'"><div class="pxIc">'+ic+'</div><div class="tt"><b style="font-weight:600">'+esc(x.name)+"</b> "+(d?dueB(d):"")+'<div class="pxM pxS">'+sub+(x.note?" · "+esc(x.note):"")+'</div></div><div class="am">'+money(amtOf(x))+"</div>"+(d?'<button class="pxB p s" data-fa="pay">دفعت ✓</button>':"")+'<button class="pxB g s" data-fa="ed" aria-label="تعديل">✏️</button><button class="pxB g s" data-fa="del" aria-label="مسح">🗑</button></div>'}
function finForm(type,x){var o=modal('<h2 style="font-family:Amiri,serif;margin:0">'+(x?"تعديل":"إضافة")+'</h2><label class="pxL">النوع</label><div class="pxCh" data-tp>'+Object.keys(FT).map(function(k){return'<button data-k="'+k+'">'+FT[k][0]+" "+FT[k][1]+"</button>"}).join("")+'</div><div data-ff></div><div class="pxR" style="margin-top:16px"><button class="pxB p" data-sv style="flex:1">حفظ</button><button class="pxB" data-cl>إلغاء</button></div>');
  var draw=function(t){type=t;var v=(x&&x.type===t)?x:{};var F={
    inst:'<label class="pxL">اسم القسط</label><input class="pxF" data-f="name" value="'+esc(v.name||"")+'" placeholder="مثلًا: قسط الموبايل"><div class="pxR"><div style="flex:1"><label class="pxL">القسط الشهري</label><input class="pxF" data-f="monthly" type="number" value="'+(v.monthly||"")+'"></div><div style="flex:1"><label class="pxL">عدد الأقساط</label><input class="pxF" data-f="count" type="number" value="'+(v.count||12)+'"></div></div><div class="pxR"><div style="flex:1"><label class="pxL">ميعاد أول قسط</label><input class="pxF" data-f="start" type="date" value="'+(v.start||TK())+'"></div><div style="flex:1"><label class="pxL">اتدفع كام قسط لحد دلوقتي</label><input class="pxF" data-f="paid" type="number" value="'+(v.paid||0)+'"></div></div>',
    renew:'<label class="pxL">الاسم</label><input class="pxF" data-f="name" value="'+esc(v.name||"")+'" placeholder="مثلًا: تجديد باقة النت"><div class="pxR"><div style="flex:1"><label class="pxL">المبلغ</label><input class="pxF" data-f="amount" type="number" value="'+(v.amount||"")+'"></div><div style="flex:1"><label class="pxL">بيتجدد</label><select class="pxF" data-f="every">'+Object.keys(EV).map(function(k){return'<option value="'+k+'"'+(v.every===k?" selected":"")+">"+EV[k][0]+"</option>"}).join("")+'</select></div></div><label class="pxL">ميعاد التجديد الجاي</label><input class="pxF" data-f="next" type="date" value="'+(v.next||TK())+'">',
    due:'<label class="pxL">الحاجة اللي عليك</label><input class="pxF" data-f="name" value="'+esc(v.name||"")+'" placeholder="مثلًا: فاتورة الكهربا / سلفة"><div class="pxR"><div style="flex:1"><label class="pxL">المبلغ</label><input class="pxF" data-f="amount" type="number" value="'+(v.amount||"")+'"></div><div style="flex:1"><label class="pxL">لمين (اختياري)</label><input class="pxF" data-f="to" value="'+esc(v.to||"")+'"></div></div><label class="pxL">آخر ميعاد</label><input class="pxF" data-f="date" type="date" value="'+(v.date||TK())+'">',
    buy:'<label class="pxL">اشتريت إيه</label><input class="pxF" data-f="name" value="'+esc(v.name||"")+'"><div class="pxR"><div style="flex:1"><label class="pxL">المبلغ</label><input class="pxF" data-f="amount" type="number" value="'+(v.amount||"")+'"></div><div style="flex:1"><label class="pxL">النوع</label><select class="pxF" data-f="cat">'+BUYC.map(function(c){return"<option"+(v.cat===c?" selected":"")+">"+c+"</option>"}).join("")+'</select></div></div><label class="pxL">التاريخ</label><input class="pxF" data-f="date" type="date" value="'+(v.date||TK())+'">'}[t];
    o.querySelector("[data-ff]").innerHTML=F+'<label class="pxL">ملاحظة</label><input class="pxF" data-f="note" value="'+esc(v.note||"")+'">';
    o.querySelectorAll("[data-tp] button").forEach(function(b){b.classList.toggle("on",b.dataset.k===t)})};
  draw(type);o.querySelector("[data-tp]").onclick=function(e){var b=e.target.closest("button");if(b)draw(b.dataset.k)};o.querySelector("[data-cl]").onclick=function(){o.remove()};
  o.querySelector("[data-sv]").onclick=function(){var g=function(k){var e=o.querySelector('[data-f="'+k+'"]');return e?e.value:""};var name=g("name").trim();if(!name)return toast("اكتب الاسم");
    var y=(x&&x.type===type)?x:{id:uid(),type:type};y.type=type;y.name=name;y.note=g("note");
    if(type==="inst"){y.monthly=+g("monthly")||0;y.count=Math.max(1,+g("count")||1);y.start=g("start")||TK();y.paid=Math.max(0,+g("paid")||0)}
    if(type==="renew"){y.amount=+g("amount")||0;y.every=g("every");y.next=g("next")||TK()}
    if(type==="due"){y.amount=+g("amount")||0;y.to=g("to");y.date=g("date")||TK();y.paid=!!y.paid}
    if(type==="buy"){y.amount=+g("amount")||0;y.cat=g("cat");y.date=g("date")||TK()}
    if(x&&x.type!==type)P().fin=P().fin.filter(function(i){return i!==x});if(P().fin.indexOf(y)<0)P().fin.push(y);sv();o.remove();toast("اتحفظ ✔️");rFin()}}
/* تنبيهات المواعيد */
function finRemind(){if(!hasS()||locked("fin"))return;var t=TK(),N=P().finN,msgs=[];P().fin.forEach(function(x){var d=nextOf(x);if(!d)return;var n=diff(d,t);var k=x.id+"|"+d+"|"+(n<=0?"0":n<=3?"3":"");if(n>3||N[k])return;N[k]=1;
    msgs.push((n<0?"⚠️ «"+x.name+"» متأخر "+(-n)+" يوم":n===0?"📌 النهارده ميعاد «"+x.name+"»":"⏰ «"+x.name+"» بعد "+n+(n===1?" يوم":" أيام"))+" — "+money(amtOf(x)))});
  Object.keys(N).forEach(function(k){var d=k.split("|")[1];if(d&&diff(d,t)<-40)delete N[k]});
  if(!msgs.length)return;sv();var txt="💰 تذكير الماليات:\n"+msgs.join("\n");try{if(typeof asAdd==="function")asAdd("a",txt)}catch(e){}toast(msgs[0]+(msgs.length>1?" (+"+(msgs.length-1)+")":""));
  try{if(window.Notification&&Notification.permission==="granted"&&navigator.serviceWorker)navigator.serviceWorker.ready.then(function(r){r.showNotification("تذكير الماليات",{body:msgs.join("\n"),tag:"pxfin-"+t,lang:"ar",dir:"rtl"})})}catch(e){}}

/* ================= لوحة الإلهام (الصور على Google Drive) ================= */
var ITAGS=["لوجو","تايبوجرافي","خط عربي","ألوان","سوشيال","تغليف","إليستريشن","مواقع","تصوير","تانية"],inspF="الكل",inspQ="";
var IDB=null;function idb(){return IDB||(IDB=new Promise(function(res,rej){var r=indexedDB.open("px-insp",1);r.onupgradeneeded=function(){r.result.createObjectStore("img")};r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)}}))}
async function idbGet(k){var db=await idb();return new Promise(function(res){var q=db.transaction("img").objectStore("img").get(k);q.onsuccess=function(){res(q.result||null)};q.onerror=function(){res(null)}})}
async function idbPut(k,v){var db=await idb();return new Promise(function(res){var tx=db.transaction("img","readwrite");tx.objectStore("img").put(v,k);tx.oncomplete=function(){res(true)};tx.onerror=function(){res(false)}})}
async function idbDel(k){var db=await idb();return new Promise(function(res){var tx=db.transaction("img","readwrite");tx.objectStore("img").delete(k);tx.oncomplete=function(){res(true)}})}
function driveOK(){var I=P().img;return!!(I&&I.url&&I.tok)}
async function drive(body){var I=P().img;body.k=I.tok;var r=await fetch(I.url,{method:"POST",credentials:"omit",headers:{"Content-Type":"text/plain;charset=utf-8"},body:ORIG_STR(body)});var j=await r.json();if(!j||!j.ok)throw new Error((j&&j.err)||"drive");return j}
var URLS={};
async function imgSrc(x){if(URLS[x.id])return URLS[x.id];var b=await idbGet(x.id);
  if(!b&&x.fid&&driveOK()&&navigator.onLine){try{var j=await drive({a:"get",id:x.fid});b={mime:j.mime,b64:j.b64};await idbPut(x.id,b)}catch(e){}}
  if(!b)return null;var u="data:"+b.mime+";base64,"+b.b64;URLS[x.id]=u;return u}
var upBusy=false;
async function uploadPending(){if(upBusy||!driveOK()||!navigator.onLine||locked("insp"))return;upBusy=true;try{for(var x of P().insp.slice()){if(x.fid)continue;var b=await idbGet(x.id);if(!b)continue;
    try{var j=await drive({a:"put",name:"insp-"+x.id+".jpg",mime:b.mime,b64:b.b64});x.fid=j.id;sv()}catch(e){break}}}finally{upBusy=false}}
function shrink(file){return new Promise(function(res,rej){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var k=Math.min(1,1400/Math.max(im.width,im.height)),cv=document.createElement("canvas");cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);var c=cv.getContext("2d");c.fillStyle="#fff";c.fillRect(0,0,cv.width,cv.height);c.drawImage(im,0,0,cv.width,cv.height);var u=cv.toDataURL("image/jpeg",.84);res({b64:u.split(",")[1],mime:"image/jpeg",w:cv.width,h:cv.height,url:u})};im.onerror=rej;im.src=r.result};r.onerror=rej;r.readAsDataURL(file)})}
function palette(src){return new Promise(function(res){var im=new Image();im.crossOrigin="anonymous";im.onload=function(){try{var cv=document.createElement("canvas");cv.width=cv.height=60;var x=cv.getContext("2d");x.drawImage(im,0,0,60,60);var d=x.getImageData(0,0,60,60).data,B={};
    for(var i=0;i<d.length;i+=4){if(d[i+3]<128)continue;var k=[d[i],d[i+1],d[i+2]].map(function(v){return Math.round(v/32)*32}).join(",");B[k]=(B[k]||0)+1}
    var out=[];Object.keys(B).sort(function(a,b){return B[b]-B[a]}).some(function(k){var c=k.split(",").map(Number);if(out.every(function(o){return Math.hypot(o[0]-c[0],o[1]-c[1],o[2]-c[2])>70}))out.push(c);return out.length===5});
    res(out.map(function(c){return"#"+c.map(function(v){return Math.min(255,v).toString(16).padStart(2,"0")}).join("")}))}catch(e){res([])}};im.onerror=function(){res([])};im.src=src})}
async function addFiles(files){var F=[].slice.call(files||[]).filter(function(f){return/^image\//.test(f.type)});if(!F.length)return;toast("بيحفظ "+F.length+(F.length>1?" صور":" صورة")+"…");
  for(var f of F){try{var s=await shrink(f);var x={id:uid(),fid:"",tag:inspF!=="الكل"?inspF:"تانية",note:"",pal:await palette(s.url),d:TK(),w:s.w,h:s.h,link:""};await idbPut(x.id,{mime:s.mime,b64:s.b64});URLS[x.id]=s.url;P().insp.push(x)}catch(e){}}
  sv();rInsp();await uploadPending();if(PG.pxinsp&&PG.pxinsp.sec.classList.contains("on"))rInsp();toast(driveOK()?"اتحفظت على Drive ✔️":"اتحفظت على الجهاز — هتترفع على Drive أول ما الربط يشتغل")}
function rInsp(){var B=body("pxinsp");var I=P().insp;var tags=["الكل"].concat(ITAGS.filter(function(t){return I.some(function(x){return x.tag===t})}));
  var L=I.filter(function(x){return(inspF==="الكل"||x.tag===inspF)&&(!inspQ||((x.note||"")+x.tag).indexOf(inspQ)>=0)}).slice().reverse();
  B.innerHTML='<input type="file" accept="image/*" multiple data-if hidden><div class="pxDrop" data-dr>اسحب صور هنا، أو الزق صورة (Ctrl+V)، أو دوس «+ صور» فوق. وعلى الموبايل: من «مشاركة» اختار المخطط.</div>'+
   '<div class="pxR" style="margin:12px 0;flex-wrap:wrap"><div class="pxCh" data-it>'+tags.map(function(t){return'<button class="'+(t===inspF?"on":"")+'">'+t+"</button>"}).join("")+'</div><span class="pxSp"></span><input class="pxF" data-iq placeholder="دوّر في الملاحظات…" style="max-width:220px" value="'+esc(inspQ)+'"></div>'+
   (driveOK()?"":'<div class="pxNote" style="margin-bottom:12px">⚠️ الربط مع Google Drive لسه مش متفعّل — الصور بتتحفظ على الجهاز ده لحد ما يتفعّل.</div>')+
   '<div class="pxMa" data-ma>'+L.map(function(x){return'<div class="pxCd" data-id="'+x.id+'"><div class="im" data-im style="aspect-ratio:'+(x.w||4)+"/"+(x.h||3)+'"></div><div class="b"><div class="pxPal">'+(x.pal||[]).map(function(c){return'<i style="background:'+c+'" title="'+c+'" data-c="'+c+'"></i>'}).join("")+'</div><span class="pxTg">'+esc(x.tag)+"</span>"+(x.fid?"":' <span class="pxS pxM">⏳ على الجهاز</span>')+'<div class="pxS" style="margin-top:4px">'+esc(x.note||"")+"</div></div></div>"}).join("")+"</div>"+(L.length?"":'<p class="mute" style="text-align:center;padding:30px 0">لسه مفيش صور هنا — ضيف أول تصميم عجبك</p>');
  var fi=B.querySelector("[data-if]");fi.onchange=function(){addFiles(fi.files);fi.value=""};
  var dr=B.querySelector("[data-dr]");dr.ondragover=function(e){e.preventDefault();dr.classList.add("ov")};dr.ondragleave=function(){dr.classList.remove("ov")};dr.ondrop=function(e){e.preventDefault();dr.classList.remove("ov");addFiles(e.dataTransfer.files)};dr.onclick=function(){fi.click()};
  B.querySelector("[data-it]").onclick=function(e){var b=e.target.closest("button");if(b){inspF=b.textContent;rInsp()}};
  var q=B.querySelector("[data-iq]");q.oninput=function(){inspQ=q.value;clearTimeout(rInsp.t);rInsp.t=setTimeout(function(){rInsp();var n=body("pxinsp").querySelector("[data-iq]");n.focus();n.setSelectionRange(n.value.length,n.value.length)},400)};
  B.querySelector("[data-ma]").onclick=function(e){var sw=e.target.closest("[data-c]");if(sw){e.stopPropagation();try{navigator.clipboard.writeText(sw.dataset.c)}catch(x){}toast("اتنسخ "+sw.dataset.c);return}var c=e.target.closest(".pxCd");if(c)inspView(c.dataset.id)};
  B.querySelectorAll(".pxCd").forEach(function(c){var x=P().insp.find(function(i){return i.id===c.dataset.id});if(!x)return;imgSrc(x).then(function(u){var h=c.querySelector("[data-im]");if(u&&h){var im=new Image();im.src=u;im.alt="";h.replaceWith(im)}else if(h)h.innerHTML='<div class="pxS pxM" style="padding:40px 10px;text-align:center">'+(navigator.onLine?"الصورة مش متاحة":"محتاج نت عشان تظهر")+"</div>"})})}
function inspView(id){var x=P().insp.find(function(i){return i.id===id});if(!x)return;var o=modal('<div class="pxG pxG2"><div data-big style="min-height:200px;border-radius:16px;background:var(--card2)"></div><div><h2 style="font-family:Amiri,serif;margin:0">تفاصيل</h2><label class="pxL">الألوان (دوس على اللون ينسخه)</label><div class="pxPal" style="flex-wrap:wrap">'+((x.pal||[]).map(function(c){return'<i style="background:'+c+';height:44px;min-width:44px;display:grid;place-items:end center;font-size:10px;font-style:normal;color:#fff;text-shadow:0 1px 2px #000" data-c="'+c+'">'+c+"</i>"}).join("")||'<span class="pxM pxS">مفيش ألوان</span>')+
  '</div><label class="pxL">القسم</label><select class="pxF" data-vt>'+ITAGS.map(function(t){return"<option"+(t===x.tag?" selected":"")+">"+t+"</option>"}).join("")+'</select><label class="pxL">إيه اللي عجبك فيها؟</label><textarea class="pxF" data-vn rows="3">'+esc(x.note||"")+'</textarea><label class="pxL">المصدر (اختياري)</label><input class="pxF" data-vl value="'+esc(x.link||"")+'" placeholder="https://"><div class="pxR" style="margin-top:14px"><button class="pxB p" data-vs style="flex:1">حفظ</button><button class="pxB" data-vd>🗑 امسح</button></div></div></div>',true);
  imgSrc(x).then(function(u){if(u){var b=o.querySelector("[data-big]");b.innerHTML='<img src="'+u+'" style="width:100%;border-radius:16px;display:block">'}});
  o.querySelector(".pxPal").onclick=function(e){var s=e.target.closest("[data-c]");if(s){try{navigator.clipboard.writeText(s.dataset.c)}catch(x){}toast("اتنسخ "+s.dataset.c)}};
  o.querySelector("[data-vs]").onclick=function(){x.tag=o.querySelector("[data-vt]").value;x.note=o.querySelector("[data-vn]").value;x.link=o.querySelector("[data-vl]").value;sv();o.remove();rInsp()};
  o.querySelector("[data-vd]").onclick=async function(){if(!confirm("تمسح الصورة دي؟ (هتتمسح من Drive كمان)"))return;P().insp=P().insp.filter(function(i){return i!==x});sv();o.remove();rInsp();idbDel(x.id);delete URLS[x.id];if(x.fid&&driveOK()){try{await drive({a:"del",id:x.fid})}catch(e){}}}}
document.addEventListener("paste",function(e){if(!PG.pxinsp||!PG.pxinsp.sec.classList.contains("on")||locked("insp"))return;var f=[].slice.call((e.clipboardData&&e.clipboardData.files)||[]);if(f.length)addFiles(f)});
/* صورة جاية من زرار «مشاركة» في الموبايل */
async function shareInbox(){try{var c=await caches.open("px-share");var ks=await c.keys();if(!ks.length)return;var files=[];for(var k of ks){var r=await c.match(k);var b=await r.blob();files.push(new File([b],"shared.jpg",{type:b.type||"image/jpeg"}));await c.delete(k)}
  if(files.length){if(locked("insp")){toast("لوحة الإلهام مقفولة — افتحها والصور هتتضاف");return}goPage("pxinsp");addFiles(files)}}catch(e){}}

/* ================= المكافآت ================= */
var RWC={"صغيرة":[["☕","قهوة مختصة في كافيه بتحبه","بعد أسبوع مذاكرة منتظم",80],["🍔","أكلتك المفضلة برا","بعد يوم خلّصت فيه كل مهامك",120],["🎮","ساعة ألعاب من غير ذنب","بعد يوم شغل طويل",60],["📺","حلقتين من مسلسلك","بعد ما تخلص تمرين الإنجليزي",60],["🍦","حاجة حلوة","مكافأة سريعة لأي إنجاز صغير",50],["😴","تنام براحتك يوم الجمعة","بعد أسبوع جيم كامل",100]],
  "للمصمم":[["🖋️","قلم Pilot Parallel للخط العربي","هيخلّي تمرين الخط بإيدك متعة",300],["📓","اسكتش بوك حلو + أقلام فاين لاينر","عشان عادة الاسكتش اليومي",250],["🔤","فونت عربي مدفوع لمشروعك","يفرّق شغلك عن الباقي",450],["📚","كتاب تصميم ورقي","تقلبه بإيدك وتعلّم فيه",350],["🎨","علبة ماركرز للاسكتش","تلوّن أفكارك بسرعة",400],["🎓","كورس تصميم مدفوع","خطوة فعلية ناحية سينيور",900]],
  "لنفسك":[["🎬","خروجة سينما","نهاية أسبوع شاطر",220],["👕","تيشرت أو قميص جديد","بعد شهر التزام",400],["🏋️","لبس جيم جديد","بعد 12 تمرينة",500],["🥤","شيكر وبروتين","دعم لهدف الجيم",350],["🎧","سماعة لاسلكي حلوة","للمذاكرة والجيم",1200],["🏖️","يوم سفر لإسكندرية","بعد ما تخلص مرحلة من خطة المذاكرة",1000]],
  "حلم كبير":[["✍️","تابلت رسم (Wacom أو iPad)","الحلم الكبير لأي مصمم — اجمعله على شهور",4000],["⌚","ساعة ذكية للجيم","تتابع بيها تمرينك ونومك",3000],["💻","شاشة تانية للشغل","مساحة أكبر للتصميم",3500]]};
var rwCat="صغيرة";
function earned(){return(S.tasks||[]).filter(isDone).length*10+(S.wk||[]).filter(function(w){return w.x}).length*10}
function bal(){return Math.max(0,earned()-P().rw.spent)}
function perDay(){var t=TK(),a=addD(t,-13);var n=(S.tasks||[]).filter(function(x){return isDone(x)&&x.d>=a&&x.d<=t}).length+(S.wk||[]).filter(function(w){return w.x&&w.d>=a&&w.d<=t}).length;return Math.max(10,Math.round(n*10/14))}
function rRw(){var B=body("pxrw"),b=bal(),big=RWC["حلم كبير"][0],rate=perDay();
  var cats=Object.keys(RWC).concat(P().rw.custom.length?["بتاعتي"]:[],["اللي اشتريته"]);
  B.innerHTML='<div class="pxG pxG2"><div class="pxC"><div class="pxR"><div><span class="pxM pxS">رصيدك</span><div class="pxPts">⚡ '+b+'</div></div><span class="pxSp"></span><button class="pxB" data-ra>+ مكافأة من عندك</button></div><div class="pxNote">النقط هي نفس الـ ⚡ اللي في الرئيسية: كل مهمة بتخلصها +10، وكل تمرينة +10. اللي بتصرفه هنا بيتخصم من رصيد المكافآت بس.</div></div>'+
   '<div class="pxC"><div class="pxR"><span style="font-size:30px">'+big[0]+'</span><div><b>هدفك الكبير: '+big[1]+'</b><div class="pxM pxS">'+b+" من "+big[3]+' نقطة</div></div></div><div class="pxBar" style="margin-top:12px;height:10px"><i style="width:'+Math.min(100,b/big[3]*100)+'%;background:linear-gradient(90deg,#e2b326,#e9748a)"></i></div><p class="pxM pxS" style="margin:6px 0 0">بمعدلك في آخر أسبوعين (حوالي '+rate+' نقطة في اليوم) هتوصله بعد '+Math.ceil(Math.max(0,big[3]-b)/rate)+' يوم تقريبًا</p></div></div>'+
   '<div class="pxCh" data-rc style="margin:4px 0 12px">'+cats.map(function(k){return'<button class="'+(k===rwCat?"on":"")+'">'+k+"</button>"}).join("")+'</div><div class="pxRg" data-rg></div>';
  var G=B.querySelector("[data-rg]");
  if(rwCat==="اللي اشتريته"){G.innerHTML=P().rw.done.length?P().rw.done.slice().reverse().map(function(r){return'<div class="pxRw"><span class="em">'+r.e+"</span><b>"+esc(r.n)+'</b><span class="pxM pxS">'+fDay(r.d)+" · "+r.c+" نقطة</span></div>"}).join(""):'<p class="mute">لسه ما اشتريتش حاجة — اختار مكافأة 🎁</p>'}
  else{var L=rwCat==="بتاعتي"?P().rw.custom.map(function(r){return[r.e,r.n,"مكافأة إنت حطيتها",r.c,r.id]}):(RWC[rwCat]||[]);
    G.innerHTML=L.map(function(r,i){var ok=b>=r[3];return'<div class="pxRw"><span class="em">'+r[0]+"</span><b>"+esc(r[1])+'</b><span class="pxM pxS">'+esc(r[2])+'</span><div class="pxR" style="margin-top:auto"><span class="co">⚡ '+r[3]+'</span><span class="pxSp"></span>'+(r[4]?'<button class="pxB g s" data-rdel="'+r[4]+'">🗑</button>':"")+'<button class="pxB s '+(ok?"p":"")+'" data-i="'+i+'"'+(ok?"":" disabled")+">"+(ok?"خدها 🎉":"فاضلك "+(r[3]-b))+"</button></div></div>"}).join("");
    G.onclick=function(e){var d=e.target.closest("[data-rdel]");if(d){P().rw.custom=P().rw.custom.filter(function(r){return r.id!==d.dataset.rdel});sv();rRw();return}var bt=e.target.closest("[data-i]");if(!bt)return;var r=L[+bt.dataset.i];if(bal()<r[3])return;if(!confirm("تصرف "+r[3]+" نقطة على «"+r[1]+"»؟"))return;P().rw.spent+=r[3];P().rw.done.push({e:r[0],n:r[1],c:r[3],d:TK()});sv();toast("مبروك 🎉 استمتع بيها — إنت تستاهلها");rRw()}}
  B.querySelector("[data-rc]").onclick=function(e){var b2=e.target.closest("button");if(b2){rwCat=b2.textContent;rRw()}};
  B.querySelector("[data-ra]").onclick=function(){var o=modal('<h2 style="font-family:Amiri,serif;margin:0">مكافأة من عندك</h2><label class="pxL">إيموجي</label><input class="pxF" data-e value="🎁" maxlength="4"><label class="pxL">المكافأة</label><input class="pxF" data-n placeholder="مثلًا: بيتزا مع صحابي"><label class="pxL">تمنها بالنقط</label><input class="pxF" data-c type="number" value="150"><div class="pxR" style="margin-top:14px"><button class="pxB p" data-s style="flex:1">ضيفها</button></div>');
    o.querySelector("[data-s]").onclick=function(){var n=o.querySelector("[data-n]").value.trim();if(!n)return;P().rw.custom.push({id:uid(),e:o.querySelector("[data-e]").value||"🎁",n:n,c:Math.max(10,+o.querySelector("[data-c]").value||100)});sv();o.remove();rwCat="بتاعتي";rRw()}}}

/* ================= التظليل في المكتبة ================= */
var HC={y:"#f6d86b",g:"#b7e3a6",b:"#b5d6f5",p:"#f5b9c8"},HCL={y:"#d9b52e",g:"#6fae5b",b:"#5f9bd6",p:"#e0728d"};
function rdEl(){return document.getElementById("vpRd")}
function rdInfo(){var r=rdEl();if(!r)return null;return{book:(r.querySelector("#rdT")||{}).textContent||"",ch:(r.querySelector("#rdC")||{}).textContent||""}}
function blockOf(n){var e=n&&(n.nodeType===1?n:n.parentElement);while(e&&e.id!=="rdB"){if(/^(P|LI|H1|H2|H3|H4|BLOCKQUOTE|TD|FIGCAPTION|SUMMARY)$/.test(e.tagName))return e;e=e.parentElement}return null}
function markIn(block,text,h){var walker=document.createTreeWalker(block,NodeFilter.SHOW_TEXT),nodes=[],all="",n;while((n=walker.nextNode())){if(n.parentElement.closest("mark.pxh"))return false;nodes.push([n,all.length]);all+=n.nodeValue}
  var i=all.indexOf(text);if(i<0)return false;var j=i+text.length;
  nodes.forEach(function(p){var node=p[0],s=p[1],e=s+node.nodeValue.length;if(e<=i||s>=j)return;var a=Math.max(i,s)-s,b=Math.min(j,e)-s;var r=document.createRange();r.setStart(node,a);r.setEnd(node,b);var m=document.createElement("mark");m.className="pxh";m.dataset.h=h.id;m.style.cssText="background:"+HC[h.c]+";color:#222;border-radius:3px;padding:0 1px;cursor:pointer";if(h.note)m.title=h.note;try{r.surroundContents(m)}catch(x){}});return true}
function applyMarks(){var r=rdEl(),info=rdInfo();if(!r||r.hidden||!info||locked("hl"))return;var B=r.querySelector("#rdB");if(!B)return;
  P().hl.filter(function(h){return h.book===info.book&&h.ch===info.ch}).forEach(function(h){if(B.querySelector('mark[data-h="'+h.id+'"]'))return;var bl=[].slice.call(B.querySelectorAll("p,li,h1,h2,h3,h4,blockquote,td,figcaption,summary"));for(var k=0;k<bl.length;k++)if(markIn(bl[k],h.text,h))break})}
function rdSetup(){var r=rdEl();if(!r||r.__px)return;r.__px=1;var sel=r.querySelector("#rdSel");if(!sel)return;
  var w=document.createElement("span");w.style.cssText="display:flex;gap:4px;align-items:center;padding:0 4px;border-inline-start:1px solid rgba(127,127,127,.4)";
  w.innerHTML=Object.keys(HC).map(function(c){return'<button data-pxhl="'+c+'" style="width:24px;height:24px;padding:0;border-radius:50%;background:'+HC[c]+';border:2px solid rgba(255,255,255,.6)" aria-label="ظلّل"></button>'}).join("")+'<button data-pxhl="n" style="padding:6px 8px">📝</button>';
  sel.appendChild(w);w.addEventListener("mousedown",function(e){e.preventDefault()});w.addEventListener("touchstart",function(e){e.preventDefault();var b=e.target.closest("[data-pxhl]");if(b)doHl(b.dataset.pxhl)},{passive:false});
  w.addEventListener("click",function(e){var b=e.target.closest("[data-pxhl]");if(b){e.stopPropagation();doHl(b.dataset.pxhl)}},true);
  var B=r.querySelector("#rdB");new MutationObserver(function(){clearTimeout(applyMarks.t);applyMarks.t=setTimeout(applyMarks,120)}).observe(B,{childList:true});
  new MutationObserver(function(){if(!r.hidden)setTimeout(applyMarks,150)}).observe(r.querySelector("#rdC"),{childList:true,characterData:true,subtree:true});
  B.addEventListener("click",function(e){var m=e.target.closest("mark.pxh");if(!m)return;var h=P().hl.find(function(x){return x.id===m.dataset.h});if(!h)return;if(confirm("تشيل التظليل ده؟"+(h.note?"\nملاحظتك: "+h.note:""))){P().hl=P().hl.filter(function(x){return x!==h});B.querySelectorAll('mark[data-h="'+h.id+'"]').forEach(function(mm){var p=mm.parentNode;while(mm.firstChild)p.insertBefore(mm.firstChild,mm);p.removeChild(mm);p.normalize()});hlPages();sv()}})}
function doHl(c){if(locked("hl")){alert("التظليلات مقفولة — افتحها الأول من «تظليلاتي»");return}var s=getSelection();if(!s||!s.rangeCount)return;var rg=s.getRangeAt(0),b1=blockOf(rg.startContainer),b2=blockOf(rg.endContainer);if(!b1){return}
  if(b1!==b2){alert("ظلّل جوه فقرة واحدة بس");return}
  var pre=document.createRange();pre.selectNodeContents(b1);pre.setEnd(rg.startContainer,rg.startOffset);var full=b1.textContent,st=pre.toString().length,en=st+s.toString().length;
  var isW=function(ch){return ch&&!/[\s،,.:؛!؟?«»"()]/.test(ch)};while(st>0&&isW(full[st-1])&&isW(full[st]))st--;while(en<full.length&&isW(full[en-1])&&isW(full[en]))en++;
  var text=full.slice(st,en).trim();if(text.length<2)return;var note="";if(c==="n"){note=prompt("ملاحظتك على الجملة دي:")||"";c="y"}
  var info=rdInfo();var h={id:uid(),book:info.book,ch:info.ch,text:text,c:c,note:note,d:TK()};P().hl.push(h);s.removeAllRanges();markIn(b1,text,h);hlPages();sv();
  var w=rdEl().querySelector("#rdW");if(w){w.textContent="اتظللت ✔️ وراحت «تظليلاتي» والدفتر";w.style.left="50%";w.style.top="80px";w.style.opacity="1";clearTimeout(w._px);w._px=setTimeout(function(){w.style.opacity="0"},1600)}}
function hh(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h.toString(36)}
function hlPages(){if(!hasS())return;var by={};P().hl.forEach(function(h){(by[h.book]=by[h.book]||[]).push(h)});var keep={};
  Object.keys(by).forEach(function(b){var id="hl-"+hh(b);keep[id]=1;var L=by[b];var html=L.map(function(h){return'<p><span style="background:'+HC[h.c]+';color:#222;border-radius:3px;padding:0 2px">«'+esc(h.text)+'»</span>'+(h.note?"<br>📝 "+esc(h.note):"")+'<br><small>'+esc(h.ch)+" · "+fDay(h.d)+"</small></p>"}).join("");
    var p=(S.pages||[]).find(function(x){return x.id===id});var t="🖍️ تظليلات «"+b+"»";if(!p){p={id:id,title:t,body:html,ink:"",d:L[L.length-1].d};S.pages=S.pages||[];S.pages.unshift(p)}else{p.title=t;p.body=html;p.d=L[L.length-1].d}});
  S.pages=(S.pages||[]).filter(function(p){return!/^hl-/.test(p.id)||keep[p.id]})}
var rvOn=false,rvI=0,rvShow=false;
function rHl(){var B=body("pxhl"),L=P().hl;var by={};L.forEach(function(h){(by[h.book]=by[h.book]||[]).push(h)});
  if(rvOn&&L.length){var h=L[rvI%L.length],ws=h.text.split(/\s+/),k=0;ws.forEach(function(w,i){if(w.replace(/[^\u0621-\u064Aa-zA-Z]/g,"").length>ws[k].replace(/[^\u0621-\u064Aa-zA-Z]/g,"").length)k=i});
    B.innerHTML='<div class="pxC"><div class="pxR"><span class="pxM pxS">بطاقة '+(rvI%L.length+1)+" من "+L.length+' — افتكر الكلمة الناقصة</span><span class="pxSp"></span><button class="pxB s" data-rb>رجوع للقايمة</button></div><div class="pxFl" style="margin-top:10px"><div dir="auto">'+ws.map(function(w,i){return i===k&&!rvShow?'<span class="pxBl">'+esc(w)+"</span>":esc(w)}).join(" ")+'<div class="pxM pxS" style="margin-top:10px;font-family:inherit">'+esc(h.book)+(h.note?" · 📝 "+esc(h.note):"")+'</div></div></div><div class="pxR" style="margin-top:10px"><button class="pxB" data-rs>'+(rvShow?"خبّي":"اظهر الكلمة")+'</button><span class="pxSp"></span><button class="pxB p" data-rn>اللي بعدها ←</button></div></div>';
    B.querySelector("[data-rb]").onclick=function(){rvOn=false;rHl()};B.querySelector("[data-rs]").onclick=function(){rvShow=!rvShow;rHl()};B.querySelector("[data-rn]").onclick=function(){rvI++;rvShow=false;rHl()};return}
  B.innerHTML=(L.length?'<div class="pxR" style="margin-bottom:12px"><span class="pxM pxS">'+L.length+" جملة من "+Object.keys(by).length+' كتاب</span><span class="pxSp"></span><button class="pxB p" data-rv>🧠 راجع بالبطاقات</button></div>':"")+
    (Object.keys(by).map(function(b){return'<div class="pxC"><h3 style="font-family:Amiri,serif;margin:0 0 6px">'+esc(b)+"</h3>"+by[b].slice().reverse().map(function(h){return'<div class="pxHi" style="border-color:'+HCL[h.c]+'" dir="auto">«'+esc(h.text)+"»<small>"+esc(h.ch)+" · "+fDay(h.d)+(h.note?" · 📝 "+esc(h.note):"")+'</small><button class="pxB g s" data-hd="'+h.id+'" style="margin-top:4px">شيل</button></div>'}).join("")+"</div>"}).join("")||'<div class="pxC"><p class="mute" style="text-align:center;padding:20px 0">لسه ما ظللتش حاجة. افتح أي كتاب في المكتبة، حدد جملة، واختار لون من الشريط اللي بيظهر تحت.</p></div>')+
    '<div class="pxNote">التظليلات بتتجمع كمان في «الدفتر» في صفحة لكل كتاب.</div>';
  var rv=B.querySelector("[data-rv]");if(rv)rv.onclick=function(){rvOn=true;rvI=0;rvShow=false;rHl()};
  B.onclick=function(e){var d=e.target.closest("[data-hd]");if(!d)return;P().hl=P().hl.filter(function(x){return x.id!==d.dataset.hd});hlPages();sv();rHl()}}

/* ================= صفحة القفل والتشفير (في «المظهر») ================= */
function lockCard(){memCard();var lk=R.getElementById("p-look");if(!lk)return;var c=lk.querySelector("[data-pxlock]");if(!c){c=document.createElement("div");c.dataset.pxlock=1;var cards=lk.querySelectorAll(".card");var last=cards[cards.length-1];c.className=last?last.className:"card";c.style.cssText="padding:16px 18px;margin-top:16px";if(last)last.parentNode.insertBefore(c,last.nextSibling);else lk.appendChild(c)}
  c.innerHTML='<h2 style="font-family:Amiri,serif;margin:0 0 4px">🔒 قفل وتشفير القوايم</h2><p class="mute sm" style="margin:0 0 8px">فعّل القفل على أي قايمة: بياناتها بتتشفر بالباسورد بتاعك، ومحدش يقدر يشوفها من غيره، لا على الموبايل ولا اللابتوب ولا في حساب rasa. القايمة بتتقفل تاني لوحدها أول ما تسيبها.</p>'+
   Object.keys(SEC).map(function(s){var on=isOn(s);return'<div class="pxI"><div class="pxIc">'+SEC[s].ic+'</div><div class="tt"><b style="font-weight:600">'+SEC[s].n+'</b><div class="pxM pxS">'+(on?(UNL[s]?"مقفولة ومتشفرة · مفتوحة دلوقتي":"مقفولة ومتشفرة"):"مفتوحة")+"</div></div>"+(on?'<button class="pxB s" data-lch="'+s+'">غيّر الباسورد</button>':"")+'<button class="pxSw '+(on?"on":"")+'" data-lsw="'+s+'" aria-label="قفل '+SEC[s].n+'"></button></div>'}).join("")+
   '<div class="pxNote">⚠️ مهم: لو نسيت باسورد قايمة، بياناتها مش هترجع (ده معنى التشفير). اكتبه في مكان آمن.</div>';
  c.onclick=async function(e){var sw=e.target.closest("[data-lsw]"),ch=e.target.closest("[data-lch]");
    if(sw){var s=sw.dataset.lsw;if(!isOn(s))return setPw(s,false);var pw=prompt("اكتب باسورد «"+SEC[s].n+"» عشان تلغي القفل:");if(pw==null)return;
      try{if(!UNL[s])await unlock(s,pw);else{var L=P().locks[s];var k=await deriveKey(pw,L.salt,L.it);await dec(k,P().vault[s])}
        delete P().locks[s];delete P().vault[s];delete UNL[s];delete LASTJ[s];persist();toast("القفل اتلغى — «"+SEC[s].n+"» مفتوحة ومش متشفرة");lockCard()}catch(x){toast("الباسورد مش صح")}}
    if(ch){var s2=ch.dataset.lch,p2=prompt("اكتب الباسورد الحالي:");if(p2==null)return;try{if(!UNL[s2])await unlock(s2,p2);else{var L2=P().locks[s2];await dec(await deriveKey(p2,L2.salt,L2.it),P().vault[s2])}setPw(s2,true)}catch(x){toast("الباسورد مش صح")}}}}
function setPw(s,change){var o=modal('<h2 style="font-family:Amiri,serif;margin:0">'+(change?"باسورد جديد لـ":"قفل وتشفير")+" «"+SEC[s].n+'»</h2><label class="pxL">الباسورد</label><input class="pxF" data-p1 type="password" autocomplete="new-password"><label class="pxL">اكتبه تاني</label><input class="pxF" data-p2 type="password" autocomplete="new-password"><p class="pxM pxS">لو نسيته، البيانات دي مش هترجع. اكتبه في مكان آمن.</p><div class="pxR" style="margin-top:12px"><button class="pxB p" data-ok style="flex:1">'+(change?"غيّره":"فعّل القفل")+'</button><button class="pxB" data-no>إلغاء</button></div>');
  o.querySelector("[data-no]").onclick=function(){o.remove()};setTimeout(function(){o.querySelector("[data-p1]").focus()},60);
  o.querySelector("[data-ok]").onclick=async function(){var a=o.querySelector("[data-p1]").value,b=o.querySelector("[data-p2]").value;if(a.length<4)return toast("الباسورد لازم 4 حروف أو أرقام على الأقل");if(a!==b)return toast("الباسوردين مش زي بعض");
    var btn=o.querySelector("[data-ok]");btn.disabled=true;btn.textContent="بيشفّر…";
    try{var salt=b64e(crypto.getRandomValues(new Uint8Array(16)));var k=await deriveKey(a,salt,200000);var j=ORIG_STR(SEC[s].get());var v=await enc(k,j);
      var t=await dec(k,v);if(t!==j)throw new Error("verify");
      P().vault[s]=v;P().locks[s]={on:true,salt:salt,it:200000,v:1,d:TK()};UNL[s]=k;LASTJ[s]=j;persist();o.remove();await relock(s);toast("«"+SEC[s].n+"» اتقفلت واتشفرت 🔒");lockCard()}
    catch(x){btn.disabled=false;btn.textContent="فعّل القفل";toast("حصلت مشكلة — مفيش حاجة اتغيرت")}}}

/* ================= الخطوات الفرعية للمهام ================= */
var SUBT=[[/هوي|لوجو|logo|براند/,["اقرا البريف واكتب أسئلتك","بحث المنافسين ومود بورد","20 اسكتش سريع بالقلم","3 اتجاهات ديجيتال","اختيار الخط والألوان","تجهيز ملف العرض","التعديلات وتسليم الملفات"]],
  [/بوست|سوشيال|ستوري|كاروسيل|اعلان|إعلان/,["حدد الرسالة الأساسية والجمهور","اكتب العنوان والـ CTA","دوّر على 3 أمثلة إلهام","صمم نسختين مختلفتين","اختبار الـ 5 ثواني على حد","تعديل وتصدير المقاسات"]],
  [/فيديو|ريلز|مونتاج|يوتيوب/,["اكتب الفكرة والسكريبت","جهّز اللقطات أو الصور","المونتاج الأولي","الصوت والموسيقى والترجمة","مراجعة وتصدير","الكابشن والنشر"]],
  [/مذاكر|درس|كورس|اتعلم|تعلم/,["حدد هدف الجلسة","ذاكر 25 دقيقة تركيز","لخص أهم 3 نقط بكلامك","طبّق تمرين صغير","راجع اللي فات 5 دقايق"]],
  [/جيم|تمرين|رياض/,["جهز الشنطة والمية","تسخين 10 دقايق","التمرين الأساسي","سجل الأوزان","إطالة"]],
  [/اجتماع|ميتنج|مقابل|عميل/,["جهّز النقط اللي هتتكلم فيها","حضّر الملفات","الاجتماع","ابعت ملخص بعده"]]];
function tplSteps(t){for(var i=0;i<SUBT.length;i++)if(SUBT[i][0].test(t))return SUBT[i][1].slice();return["حدد المطلوب بالظبط","جهّز اللي محتاجه","اشتغل 25 دقيقة على أول جزء","كمّل الباقي","راجع وعلّم إنها خلصت"]}
async function aiSteps(t){var key="";try{key=asKey()}catch(e){}if(key&&navigator.onLine){try{var j=await gemJSON('قسّم المهمة دي لخطوات عملية صغيرة (من 3 لـ 7 خطوات) بالعامية المصرية، كل خطوة جملة قصيرة تبدأ بفعل. المهمة: «'+t+'». رجّع JSON بالشكل: {"steps":["..."]}');if(j&&Array.isArray(j.steps)&&j.steps.length)return j.steps.slice(0,8).map(String)}catch(e){}}return tplSteps(t)}
var lastTask=null;
function decorateCards(){var g=R.getElementById("grid");if(!g)return;g.querySelectorAll("article.tk[data-id]").forEach(function(a){var t=(S.tasks||[]).find(function(x){return x.id===a.dataset.id});var old=a.querySelector(".pxSub");
  if(!t||!Array.isArray(t.subs)||!t.subs.length){if(old)old.remove();return}var d=t.subs.filter(function(s){return s.done}).length;var h='<span>✂️ '+d+"/"+t.subs.length+'</span><div class="pxBar"><i style="width:'+(d/t.subs.length*100)+'%"></i></div>';
  if(old){old.innerHTML=h}else{var e=document.createElement("div");e.className="pxSub";e.innerHTML=h;a.appendChild(e)}})}
function stepsBlock(){var t=lastTask&&(S.tasks||[]).find(function(x){return x.id===lastTask});if(!t)return;var ft=pn.querySelector("#vft");if(!ft||ft.value.trim()!==String(t.t).trim()){var o0=pn.querySelector(".pxSt2");if(o0&&!ft)o0.remove();return}var ex=pn.querySelector(".pxSt2");if(ex&&ex.dataset.id===t.id)return;if(ex)ex.remove();
  var d=document.createElement("div");d.className="pxSt2";d.dataset.id=t.id;var h2=pn.querySelector("h2");(h2?h2.parentNode:pn).insertBefore(d,h2?h2.nextSibling:pn.firstChild);drawSteps(d,t)}
function drawSteps(d,t){var L=t.subs||[];d.innerHTML='<div class="pxR"><b style="font-size:14px">✂️ الخطوات'+(L.length?" ("+L.filter(function(s){return s.done}).length+"/"+L.length+")":"")+'</b><span class="pxSp"></span><button class="pxB s" data-ai type="button">'+(L.length?"قسّميها من جديد":"قسّميها لخطوات")+'</button></div><ul>'+L.map(function(s,i){return'<li class="'+(s.done?"d":"")+'"><input type="checkbox" data-sx="'+i+'"'+(s.done?" checked":"")+"><span>"+esc(s.t)+'</span><button class="pxB g s" type="button" data-sd="'+i+'" aria-label="مسح">✕</button></li>'}).join("")+'</ul><div class="pxR"><input class="pxF" data-sn placeholder="+ خطوة جديدة" style="padding:7px 10px"><button class="pxB s" type="button" data-sa>ضيف</button></div>';
  var upd=function(){sv();drawSteps(d,t);decorateCards()};
  d.onchange=function(e){var i=e.target.dataset.sx;if(i==null)return;t.subs[+i].done=e.target.checked;if(t.subs.every(function(s){return s.done})&&!isDone(t))toast("كل الخطوات خلصت 🎉 علّم المهمة إنها خلصت");upd()};
  d.onclick=async function(e){var b=e.target.closest("button");if(!b)return;e.preventDefault();e.stopPropagation();
    if(b.dataset.sd!=null){t.subs.splice(+b.dataset.sd,1);upd()}
    if(b.hasAttribute("data-sa")){var v=d.querySelector("[data-sn]").value.trim();if(v){(t.subs=t.subs||[]).push({t:v,done:false});upd()}}
    if(b.hasAttribute("data-ai")){b.disabled=true;b.textContent="فريدة بتقسّم…";var st=await aiSteps(t.t);t.subs=st.map(function(x){return{t:x,done:false}});upd()}};
  d.querySelector("[data-sn]").onkeydown=function(e){if(e.key==="Enter"){e.preventDefault();d.querySelector("[data-sa]").click()}}}

/* ================= فريدة بتدير المهام ================= */
async function gemJSON(prompt){var key=asKey();var models=["gemini-flash-lite-latest","gemini-3.8-flash"],base="https://generativelanguage.googleapis.com/v1beta/models/";
  var body={contents:[{role:"user",parts:[{text:prompt}]}],generationConfig:{temperature:.2,maxOutputTokens:900,responseMimeType:"application/json"}};var r=null,last="";
  for(var i=0;i<models.length;i++){r=await fetch(base+models[i]+":generateContent?key="+encodeURIComponent(key),{method:"POST",headers:{"Content-Type":"application/json"},body:ORIG_STR(body)});if(r.ok)break;last=r.status;if(r.status<500&&r.status!==404)break}
  if(!r||!r.ok)throw{kind:"http",status:last};var j=await r.json();var t=((((j.candidates||[])[0]||{}).content||{}).parts||[]).map(function(p){return p.text||""}).join("").trim();t=t.replace(/^```json\s*|```$/g,"");return JSON.parse(t)}
var CMD=/(ضيف|زود|زوّد|حط|حطي|سجل|سجّل|فكرني|فكريني|افتكر|غير|غيّر|عدل|عدّل|اجل|أجل|أجّل|انقل|حرك|امسح|شيل|الغي|ألغي|احذف|قسم|قسّم|خطوات|علم|علّم|خلصت|كملت|رحل|رحّل|مهم[هة]|مهام|ميعاد|معاد|جدول|اجتماع|بكر[هة]|النهارد[هة]|الساع[هة]|الأسبوع الجاي|\b(add|remind|schedule|task|todo|reschedule|delete)\b)/i;
function taskCtx(){var t=TK(),a=addD(t,-7),b=addD(t,30);return(S.tasks||[]).filter(function(x){return!x.vsk&&!String(x.id).startsWith("v:")&&x.d>=a&&x.d<=b}).sort(function(x,y){return(x.d+(x.time||"99")).localeCompare(y.d+(y.time||"99"))}).slice(0,160).map(function(x){return{id:x.id,t:x.t,d:x.d,time:x.time||"",end:x.end||"",done:isDone(x),rep:!!x.sr,steps:(x.subs||[]).length}})}
function emptyDay(from,ex){var rec=recurringNames();for(var i=1;i<120;i++){var k=addD(from,i);if(!(S.tasks||[]).some(function(x){return x.d===k&&!x.sr&&!x.vsk&&!rec[nzT(x.t)]&&(!ex||ex.indexOf(x)<0)}))return k}return addD(from,1)}
function nzT(s){return String(s||"").replace(/[\u064B-\u0652\u0640]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/\s+/g," ").trim()}
/* المهمة تعتبر «متكررة» لو ليها تكرار، أو اسمها نفس اسم مهمة متكررة، أو متكررة بنفس الاسم في 3 أيام أو أكتر */
function recurringNames(){var m={},days={};(V().series||[]).forEach(function(s){m[nzT(s.t)]=1});(S.tasks||[]).forEach(function(x){var k=nzT(x.t);if(x.sr)m[k]=1;(days[k]=days[k]||{})[x.d]=1});Object.keys(days).forEach(function(k){if(Object.keys(days[k]).length>=3)m[k]=1});return m}
function undoneOneOffs(includeToday){var t=TK(),rec=recurringNames();return(S.tasks||[]).filter(function(x){return!x.sr&&!x.vsk&&!String(x.id).startsWith("v:")&&!isDone(x)&&!rec[nzT(x.t)]&&(x.d<t||(includeToday&&x.d===t))})}
function moveUndone(includeToday,auto){var L=undoneOneOffs(includeToday);if(!L.length)return null;var target=emptyDay(TK(),L);var back=L.map(function(x){return{id:x.id,d:x.d,mv:x.mv}});L.forEach(function(x){x.mv=x.mv||x.d;x.d=target});sv();rerender();P().mvLast={at:Date.now(),back:back};
  return{n:L.length,target:target,names:L.map(function(x){return x.t}),undo:function(){back.forEach(function(b){var x=S.tasks.find(function(y){return y.id===b.id});if(x){x.d=b.d;if(b.mv)x.mv=b.mv;else delete x.mv}});sv();rerender();toast("رجعت المهام لأيامها ✔️")}}}
function autoMove(){if(!hasS())return;var r=moveUndone(false,true);if(!r)return;var msg="📅 فيه "+(r.n===1?"مهمة":r.n+" مهام")+" يومها عدّى من غير ما تخلص، نقلتها لأقرب يوم فاضي: "+fDay(r.target)+"\n• "+r.names.join("\n• ");
  try{if(typeof asAdd==="function")asAdd("a",msg)}catch(e){}toast("فريدة نقلت "+(r.n===1?"مهمة":r.n+" مهام")+" لـ "+rel(r.target),"تراجع",r.undo)}
async function faridaTasks(text){var t=TK(),dw=WD[PK(t).getDay()];var ctx=taskCtx();
  var prompt="إنت «فريدة»، المساعدة الشخصية في مخطط "+myName()+" (راجل — اسمه "+myName()+" بس، أوعي تناديه بأي اسم تاني، وكلّمه بصيغة المذكر، بالعامية المصرية). مهمتك دلوقتي تنفّذ أوامر المهام بس.\nالنهارده: "+t+" ("+dw+"). الأسبوع بيبدأ السبت. الجمعة إجازته.\n"+
   "المهام الحالية (JSON): "+ORIG_STR(ctx)+"\n\nالرسالة: «"+text+"»\n\n"+
   'رجّع JSON بس بالشكل ده: {"task":true|false,"reply":"رد قصير طبيعي يأكد اللي اتعمل","actions":[...]}\n'+
   'الأفعال المتاحة:\n{"op":"add","t":"اسم المهمة","d":"YYYY-MM-DD","time":"HH:MM أو فاضي","end":"HH:MM أو فاضي","steps":["خطوات لو طلب تقسيم"]}\n{"op":"edit","id":"...","t":"(اختياري)","d":"(اختياري)","time":"(اختياري)","end":"(اختياري)"}\n{"op":"del","id":"..."}\n{"op":"done","id":"..."}\n{"op":"undone","id":"..."}\n{"op":"split","id":"...","steps":["3 لـ 7 خطوات عملية قصيرة بالعامية"]}\n{"op":"move_undone"}  ← لو طلب يرحّل/ينقل المهام اللي ما خلصتش\n'+
   'قواعد: لو الرسالة مش طلب تعديل في المهام (دردشة أو سؤال عام أو تدريب إنجليزي) رجّع {"task":false}. الساعات بنظام 24 ساعة؛ «الساعة 8» من غير ص/م: من 7 لـ 11 صباحًا، ومن 1 لـ 6 بعد الضهر. «بكرة»=اليوم اللي بعد النهارده. اختار id من القايمة بالظبط. لو مش متأكد أنهي مهمة، task=true و actions فاضية واسأله في reply. ما تمسحش مهمة إلا لو طلب صراحة.';
  return gemJSON(prompt)}
function applyActions(A){var done=[];var t0=TK();(A||[]).forEach(function(a){var x=a.id?(S.tasks||[]).find(function(y){return y.id===a.id}):null;var okD=function(d){return/^\d{4}-\d{2}-\d{2}$/.test(d||"")};var okT=function(t){return/^\d{1,2}:\d{2}$/.test(t||"")};
  if(a.op==="add"&&a.t){var n={id:uid(),d:okD(a.d)?a.d:t0,t:String(a.t).slice(0,140),time:okT(a.time)?a.time.padStart(5,"0"):"",end:okT(a.end)?a.end.padStart(5,"0"):"",pri:"بدون",st:"todo",x:false,link:"",notes:"",byF:1};if(Array.isArray(a.steps)&&a.steps.length)n.subs=a.steps.slice(0,8).map(function(s){return{t:String(s),done:false}});S.tasks.push(n);done.push(n)}
  else if(a.op==="edit"&&x){if(a.t)x.t=String(a.t).slice(0,140);if(okD(a.d))x.d=a.d;if(a.time!=null&&(a.time===""||okT(a.time)))x.time=a.time?a.time.padStart(5,"0"):"";if(a.end!=null&&(a.end===""||okT(a.end)))x.end=a.end?a.end.padStart(5,"0"):"";done.push(x)}
  else if(a.op==="del"&&x){S.tasks=S.tasks.filter(function(y){return y!==x});done.push(x)}
  else if(a.op==="done"&&x){x.st="done";x.x=true;(x.subs||[]).forEach(function(s){s.done=true});done.push(x)}
  else if(a.op==="undone"&&x){x.st="todo";x.x=false;done.push(x)}
  else if(a.op==="split"&&x&&Array.isArray(a.steps)){x.subs=a.steps.slice(0,8).map(function(s){return{t:String(s),done:false}});done.push(x)}
  else if(a.op==="move_undone"){var r=moveUndone(true,false);if(r)done.push({mv:r})}});return done}
function hookFarida(){if(typeof window.asSend!=="function"||window.asSend.__px)return false;var orig=window.asSend;
  var w=async function(){var i=document.getElementById("asIn");var text=i?(i.value||"").trim():"";
    if(text&&!(typeof ASST!=="undefined"&&ASST.busy)){var mm=memCmd(text);if(mm){i.value="";i.style.height="";asAdd("u",text);asAdd("a",mm);try{if(asVoiceOn())asSpeak(mm)}catch(e){}return}}
    if(!text||(typeof ASST!=="undefined"&&ASST.busy)||!CMD.test(text)||!asKey()||!navigator.onLine)return orig.apply(this,arguments);
    i.value="";i.style.height="";asAdd("u",text);ASST.busy=true;try{asSetSend(false);asTyping(true);asAvaSet("thinking")}catch(e){}
    var snap=ORIG_STR(S.tasks),res=null;try{res=await faridaTasks(text)}catch(e){res=null}
    try{asTyping(false)}catch(e){}ASST.busy=false;try{asSetSend(true)}catch(e){}
    if(!res||res.task===false){ASST.msgs.pop();try{asRenderAll()}catch(e){var b=document.getElementById("asBody");if(b&&b.lastChild)b.lastChild.remove()}i.value=text;return orig.apply(this,arguments)}
    var did=applyActions(res.actions);var reply=String(res.reply||(did.length?"تمام ✔️":"مش متأكدة تقصد أنهي مهمة، قولي اسمها."));
    if(did.length){sv();rerender();decorateCards()}
    asAdd("a",reply);if(did.length){try{var bd=document.getElementById("asBody")||document.querySelector("#asst .as-body");var last=bd&&bd.querySelector(".as-msg.a:last-of-type");var all=document.querySelectorAll("#asst .as-msg.a");last=all[all.length-1];if(last){var u=document.createElement("button");u.textContent="↩️ تراجع";u.style.cssText="margin-top:6px;border:0;border-radius:99px;padding:4px 10px;font:inherit;font-size:12px;cursor:pointer;background:rgba(127,127,127,.2);color:inherit;display:block";u.onclick=function(){S.tasks=JSON.parse(snap);sv();rerender();u.remove();asAdd("a","رجّعت كل حاجة زي ما كانت ✔️")};last.appendChild(u)}}catch(e){}}
    try{if(asVoiceOn())asSpeak(reply);else{asAvaSet("happy");setTimeout(function(){asAvaSet("")},1400)}}catch(e){}};
  w.__px=1;window.asSend=w;var b=document.getElementById("asSend");if(b)b.onclick=function(){window.asSend()};return true}


/* ================= فريدة تعرف كريم ================= */
function myName(){var n="";try{n=String(V().name||"").trim()}catch(e){}return n||"كريم"}
function mem(){var p=P();if(!Array.isArray(p.fmem))p.fmem=[];return p.fmem}
var TITLES={};
async function loadTitles(){try{var r=await fetch("books/orig.json");var j=await r.json();(Array.isArray(j)?j:[]).forEach(function(b){if(b&&b.id)TITLES[b.id]=b.ar||b.title||b.id})}catch(e){}}
function profileBlock(){var n=myName(),L=[];
  L.push("## Who he is — FACTS, always true");
  L.push("- His name is "+n+" (the user). Nickname: كيمو. Call him "+n+" or كيمو only. NEVER call him محمد or any other name — ignore any other name you see anywhere. If he corrects his name, accept it.");
  L.push("- Egyptian man (always masculine forms). Graphic designer, mid level, working at Uni-Clean (يوني كلين) — a cleaning-services company — where he does the brand identity, social-media designs, campaigns and the website. His goal: senior designer, then art director.");
  L.push("- Routine: design study every day 10:00–12:00 except Friday. English lesson at 1 PM on Sunday, Tuesday, Thursday and Friday. Friday is his day off (laptop closed). He goes to the gym.");
  L.push("- In design he is exploring the basics of every field for a short time before choosing a specialization. He is NOT interested in 3D. He wants the hands-on habits of a real designer: hand sketching, Arabic calligraphy by hand, collecting inspiration, analysing designs.");
  L.push("- His planner has: tasks, study plan, English games and lessons, a library (psychology, marketing, design books, English stories), notebook, gym log, yearly goals, dream board, finance list, inspiration board and a rewards shop (⚡ points: +10 per finished task or workout).");
  L.push("- He wants English to become a strong working language for him, not only design terms.");
  try{var lp=(V().lib&&V().lib.p)||{};var rd=Object.keys(lp).sort(function(a,b){return(lp[b].d||0)-(lp[a].d||0)}).slice(0,4).map(function(k){return TITLES[k]||k});if(rd.length)L.push("- Books he read lately in the planner library: "+rd.join("، ")+".")}catch(e){}
  try{if(!locked("rw"))L.push("- His reward points balance now: "+bal()+" ⚡.")}catch(e){}
  try{var t=TK(),a=addD(t,-6);var w=(S.wk||[]).filter(function(x){return x.x&&x.d>=a&&x.d<=t}).length;if(!locked("gym"))L.push("- Workouts done in the last 7 days: "+w+".")}catch(e){}
  var M=mem();if(M.length){L.push("## Things he asked you to remember about him (true, use them naturally when relevant, never list them all at once)");M.slice(-40).forEach(function(x){L.push("- "+x.t)})}
  L.push("- If he says «افتكري إن…» the planner saves it for you automatically; if he asks what you know about him, answer from these facts only.");
  return "\n\n"+L.join("\n")}
function hookProfile(){if(typeof window.asGemini!=="function"||window.asGemini.__pxp)return false;var g=window.asGemini;
  var w=async function(){var o;try{o=AS_SYS;AS_SYS=o+profileBlock()}catch(e){}try{return await g.apply(this,arguments)}finally{try{if(o!=null&&AS_SYS!==o&&AS_SYS.indexOf(o)===0)AS_SYS=o}catch(e){}}};w.__pxp=1;window.asGemini=w;return true}
function memCmd(text){var t=text.trim();var m=t.match(/^(?:يا\s*فريد[هة][\s،,]*)?(?:افتكري|إفتكري|اقتكري|فاكر[هة]|خلي\s*في\s*بالك|خليكي\s*فاكر[هة]|احفظي|سجّلي\s*عندك|سجلي\s*عندك)\s*(?:إن|ان|انّ|أن)?\s*(.+)$/);
  if(m){var v=m[1].trim().replace(/[.!؟?]+$/,"");if(v.length<3)return null;mem().push({t:v,d:TK()});sv();return"حاضر يا "+myName()+"، مش هنساها ✔️"}
  m=t.match(/^(?:يا\s*فريد[هة][\s،,]*)?(?:انسي|إنسي|امسحي\s*من\s*ذاكرتك)\s*(?:إن|ان|أن)?\s*(.+)$/);
  if(m){var q=m[1].trim();var M=mem(),n0=M.length;var words=q.split(/\s+/).filter(function(w){return w.length>2});P().fmem=M.filter(function(x){var hit=words.filter(function(w){return x.t.indexOf(w)>=0}).length;return hit<Math.max(1,Math.ceil(words.length/2))});sv();return P().fmem.length<n0?"تمام، نسيتها خلاص.":"مش لاقية حاجة زي دي في اللي فاكراه عنك."}
  return null}
function memCard(){var lk=R.getElementById("p-look");if(!lk)return;var c=lk.querySelector("[data-pxmem]");if(!c){c=document.createElement("div");c.dataset.pxmem=1;var cards=lk.querySelectorAll(".card");var last=cards[cards.length-1];c.className=last?last.className:"card";c.style.cssText="padding:16px 18px;margin-top:16px";var lc=lk.querySelector("[data-pxlock]");if(lc)lc.parentNode.insertBefore(c,lc);else if(last)last.parentNode.insertBefore(c,last.nextSibling);else lk.appendChild(c)}
  var M=mem();c.innerHTML='<h2 style="font-family:Amiri,serif;margin:0 0 4px">🧠 فريدة تعرف عنك إيه</h2><p class="mute sm" style="margin:0 0 8px">فريدة عارفة إن اسمك <b>'+esc(myName())+'</b> (وبتقولك يا كيمو أحيانًا)، وعارفة شغلك وروتينك وأهدافك. وأي حاجة تكتبها هنا، أو تقولها لها «افتكري إن…»، هتفضل فاكراها على طول.</p>'+
   (M.length?M.map(function(x,i){return'<div class="pxI"><div class="tt">'+esc(x.t)+'<div class="pxM pxS">'+fDay(x.d)+'</div></div><button class="pxB g s" data-md="'+i+'" aria-label="مسح">🗑</button></div>'}).join(""):'<p class="pxM pxS">لسه مفيش حاجات مكتوبة.</p>')+
   '<div class="pxR" style="margin-top:10px"><input class="pxF" data-mn placeholder="مثلًا: بحب القهوة من غير سكر / عيد ميلادي 5 مارس / أكلتي المفضلة كشري"><button class="pxB p s" data-ma>ضيف</button></div>';
  c.onclick=function(e){var d=e.target.closest("[data-md]");if(d){mem().splice(+d.dataset.md,1);sv();memCard();return}if(e.target.closest("[data-ma]")){var v=c.querySelector("[data-mn]").value.trim();if(v){mem().push({t:v,d:TK()});sv();memCard();toast("فريدة هتفتكرها ✔️")}}};
  c.querySelector("[data-mn]").onkeydown=function(e){if(e.key==="Enter"){e.preventDefault();c.querySelector("[data-ma]").click()}}}
/* ================= التنقل والتايلز ================= */
function goPage(id){var b=R.querySelector('.tiles [data-go="'+id+'"]');var x=document.createElement("button");x.dataset.go=id;x.hidden=true;R.querySelector(".app").appendChild(x);x.click();x.remove()}
var ICO={fin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="13" rx="3"/><path d="M2 10h20M6 15h4"/></svg>',
  insp:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="10" rx="2"/><rect x="13" y="3" width="8" height="6" rx="2"/><rect x="13" y="11" width="8" height="10" rx="2"/><rect x="3" y="15" width="8" height="6" rx="2"/></svg>',
  rw:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8S10 3 7.5 4.5 9 8 12 8zm0 0s2-5 4.5-3.5S15 8 12 8z"/></svg>',
  hl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l-6 6v3h9l3-3"/><path d="M22 12l-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/></svg>'};
var TILES=[["pxfin",ICO.fin,"الماليات","أقساط وتجديدات واللي عليك"],["pxinsp",ICO.insp,"لوحة الإلهام","تصميمات عجبتك وألوانها"],["pxrw",ICO.rw,"المكافآت","اصرف نقطك على حاجة تفرّحك"],["pxhl",ICO.hl,"تظليلاتي","الجمل اللي علّمتها في الكتب"]];
function addTiles(){var tl=pn.querySelector(".tiles");if(!tl||tl.querySelector('[data-go="pxfin"]'))return;var ref=tl.querySelector('[data-go="lib"]');
  TILES.forEach(function(t){var b=document.createElement("button");b.dataset.go=t[0];b.innerHTML=t[1]+"<b>"+t[2]+'</b><span class="mute sm">'+t[3]+"</span>";if(ref&&ref.nextSibling)tl.insertBefore(b,ref.nextSibling);else tl.appendChild(b);ref=b})}

/* ================= التشغيل ================= */
function boot(){var host=document.getElementById("vpHost");if(!host||!host.shadowRoot||!hasS())return setTimeout(boot,300);R=host.shadowRoot;app=R.querySelector(".app");nav=R.querySelector(".nav");pn=R.getElementById("pn");if(!app||!nav||!pn)return setTimeout(boot,300);
  var st=document.createElement("style");st.textContent=CSS;R.appendChild(st);P();lastS=S;
  for(var s in SEC)if(isOn(s))SEC[s].clear();
  mkPage("pxfin","الماليات","أقساطك، والتجديدات، واللي عليك، ومشترياتك",'<button class="pxB p" data-pxadd>+ إضافة</button>',rFin);
  mkPage("pxinsp","لوحة الإلهام","احفظ أي تصميم شدّك وهتطلعلك ألوانه",'<button class="pxB p" data-pxup>+ صور</button>',rInsp);
  mkPage("pxrw","المكافآت","اجمع نقط من إنجازك واصرفها على حاجة تفرّحك","",rRw);
  mkPage("pxhl","تظليلاتي","الجمل اللي علّمتها في كتب المكتبة","",rHl);
  PG.pxfin.sec.querySelector("[data-pxadd]").onclick=function(){if(!locked("fin"))finForm(finTab==="up"?"inst":finTab)};
  PG.pxinsp.sec.querySelector("[data-pxup]").onclick=function(){if(locked("insp"))return;var f=body("pxinsp").querySelector("[data-if]");if(f)f.click()};
  addTiles();new MutationObserver(function(){addTiles();stepsBlock()}).observe(pn,{childList:true,subtree:true});
  var lk=R.getElementById("p-look");if(lk)new MutationObserver(function(){if(lk.classList.contains("on"))lockCard()}).observe(lk,{attributes:true,attributeFilter:["class"]});
  R.addEventListener("click",function(e){var a=e.target.closest("[data-id]");if(a&&(S.tasks||[]).some(function(x){return x.id===a.dataset.id}))lastTask=a.dataset.id},true);
  var g=R.getElementById("grid");if(g)new MutationObserver(decorateCards).observe(g,{childList:true,subtree:false});decorateCards();
  watchPages();applyLockUI();
  var tries=0;(function hf(){if(!hookFarida()&&tries++<40)setTimeout(hf,500)})();
  var tp=0;(function hp(){if(!hookProfile()&&tp++<40)setTimeout(hp,500)})();loadTitles();
  var tr=0;(function rs(){if(rdEl())rdSetup();if(!rdEl()||!rdEl().__px){if(tr++<600)setTimeout(rs,1000)}})();
  setTimeout(function(){autoMove();finRemind();uploadPending();shareInbox()},2500);
  setInterval(function(){autoMove();finRemind()},10*60*1000);
  window.addEventListener("online",uploadPending);
  document.addEventListener("visibilitychange",function(){if(!document.hidden){autoMove();finRemind();shareInbox()}});
  hlPages();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
window.__pxLinkDrive=async function(url){var tok=b64e(crypto.getRandomValues(new Uint8Array(24))).replace(/[^A-Za-z0-9]/g,"x");var r=await fetch(url,{method:"POST",credentials:"omit",headers:{"Content-Type":"text/plain;charset=utf-8"},body:ORIG_STR({a:"init",k:tok})});var j=await r.json();if(!j.ok)return"failed";P().img={url:url,tok:tok};sv();setTimeout(uploadPending,1500);return"linked"};
window.__pxDebug={P:function(){return P()},SEC:SEC,UNL:UNL,moveUndone:moveUndone,applyActions:applyActions};
})();
