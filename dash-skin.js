/* المخطط — بيحمّل الشكل الجديد (vp.js) والإضافات (vp-extra.js). البيانات زي ما هي. */
(function(){
  if(window.__vpLoader)return;window.__vpLoader=1;
  function add(src){var s=document.createElement("script");s.src=src;s.async=false;document.body.appendChild(s);}
  function go(){add("vp.js?v=1");add("vp-extra.js?v=1");}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();
