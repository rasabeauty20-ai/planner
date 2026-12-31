/* اخفي الشكل القديم لحد ما الجديد يجهز (من غير وميض). لو حصلت مشكلة بيظهر بعد 5 ثواني */
(function(){try{var de=document.documentElement,bg="";try{bg=localStorage.getItem("vp-bg")||""}catch(e){}if(!/^(#|rgb)/.test(bg))bg="#f7eef1";var st=document.createElement("style");st.id="vpPre";st.textContent="html{background:"+bg+"!important}html:not(.vp-on) body{visibility:hidden!important}";(document.head||de).appendChild(st);setTimeout(function(){de.classList.add("vp-on")},5000)}catch(e){}})();
/* نبدأ تحميل الشكل الجديد بدري (بالتوازي مع الصفحة) عشان يفتح أسرع */
(function(){try{window.__vpN=window.__vpN||Date.now();["vp.js?v=1&n="+window.__vpN,"vp-extra.js?v=1&n="+window.__vpN].forEach(function(h){var l=document.createElement("link");l.rel="preload";l.as="script";l.href=h;(document.head||document.documentElement).appendChild(l)})}catch(e){}})();
/* المخطط — بيحمّل الشكل الجديد (vp.js) والإضافات (vp-extra.js). البيانات زي ما هي. */
(function(){
  if(window.__vpLoader)return;window.__vpLoader=1;
  function add(src){var s=document.createElement("script");s.src=src;s.async=false;document.body.appendChild(s);}
  function go(){var n=window.__vpN||Date.now();add("vp.js?v=1&n="+n);add("vp-extra.js?v=1&n="+n);add("planner-plus.js?v=1&n="+n);}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();
