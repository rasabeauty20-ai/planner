/* صاحبي — ترقية الصوت: صوت Gemini الحلو أولًا، وبعد حده اليومي صوت السكريبت (جوجل) بلا حدود، وآخر حاجة صوت الجهاز. من غير كارت. */
(function(){
  if(typeof asLS!=="function"){return;}

  window.asNaturalVoiceOn=function(){return asLS("asst-natural","1")==="1";};
  window.asProxyUrl=function(){return (asLS("asst-proxyurl","")||"https://script.google.com/macros/s/AKfycbwvFy19XXH0aqSnxmLnvEhcu12PVwmz7xSzdUcF39iPguI_ThGx05oebMxW99QrYtzU/exec").trim();};

  window.asPlayMp3=async function(b64){
    try{
      if(!AUD.ctx)AUD.ctx=new (window.AudioContext||window.webkitAudioContext)();
      if(AUD.ctx.state==="suspended"){try{await AUD.ctx.resume();}catch(e){}}
      var bin=atob(b64),len=bin.length,u8=new Uint8Array(len);for(var i=0;i<len;i++)u8[i]=bin.charCodeAt(i);
      var abuf=await AUD.ctx.decodeAudioData(u8.buffer);
      try{if(ASST.src){ASST.src.onended=null;ASST.src.stop();}}catch(e){}
      var src=AUD.ctx.createBufferSource();src.buffer=abuf;src.connect(AUD.ctx.destination);
      src.onended=function(){asHideOrb();asAvaSet("happy");setTimeout(function(){asAvaSet("");},1000);};
      ASST.src=src;src.start();
    }catch(e){asHideOrb();asAvaSet("");}
  };

  window.asPlaySeq=async function(parts){
    try{
      if(!AUD.ctx)AUD.ctx=new (window.AudioContext||window.webkitAudioContext)();
      if(AUD.ctx.state==="suspended"){try{await AUD.ctx.resume();}catch(e){}}
      try{if(ASST.src){ASST.src.onended=null;ASST.src.stop();}}catch(e){}
      var bufs=[];
      for(var i=0;i<parts.length;i++){var bin=atob(parts[i]),len=bin.length,u8=new Uint8Array(len);for(var k=0;k<len;k++)u8[k]=bin.charCodeAt(k);bufs.push(await AUD.ctx.decodeAudioData(u8.buffer));}
      var idx=0;(function next(){if(idx>=bufs.length){asHideOrb();asAvaSet("happy");setTimeout(function(){asAvaSet("");},1000);return;}var s=AUD.ctx.createBufferSource();s.buffer=bufs[idx++];s.connect(AUD.ctx.destination);s.onended=next;ASST.src=s;s.start();})();
    }catch(e){asHideOrb();asAvaSet("");}
  };

  window.asPlayCached=function(c){if(c.parts)asPlaySeq(c.parts);else if(c.mp3)asPlayMp3(c.mp3);else asPlayPcm(c.b64,c.rate);};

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

  window.asSpeak=async function(text){
    var clean=asClean(text);if(!clean)return;
    var orb=asOrbOn();asAvaSet("talking");if(orb)asShowOrb(clean);
    var cached=ASST.ttsCache[clean];
    if(cached){asPlayCached(cached);return;}
    if(asNaturalVoiceOn()&&navigator.onLine){
      if(!ASST._ttsDisabled&&asKey()){
        var g=await asGeminiTTS(clean).catch(function(){return null;});
        if(g&&g.b64){ASST.ttsCache[clean]=g;asTrimCache();asPlayPcm(g.b64,g.rate);return;}
        if(g==="limit"){ASST._ttsDisabled=true;if(!ASST._limitNoted){ASST._limitNoted=true;asAdd("a","ℹ️ خلص حد صوت Gemini النهاردة — هكمّل بصوت جوجل التاني (برضه حلو وبلا حدود). 👍",null,true);}}
      }
      if(asProxyUrl()){
        var p=await asProxyTTS(clean).catch(function(){return null;});
        if(p&&p.parts&&p.parts.length){ASST.ttsCache[clean]={parts:p.parts};asTrimCache();asPlaySeq(p.parts);return;}
      }
      asDeviceSpeak(clean,orb);
    }else{asDeviceSpeak(clean,orb);}
  };

  function injectField(){
    try{
      var set=document.getElementById("asSet");if(!set||document.getElementById("asProxyUrl"))return;
      var natBtn=document.getElementById("asNatural");
      var anchor=natBtn?natBtn.closest(".as-row"):null;
      var lbl=document.createElement("label");lbl.className="as-lbl";lbl.textContent="رابط صوت السكريبت (بلا حدود)";
      var inp=document.createElement("input");inp.className="as-inp";inp.id="asProxyUrl";inp.type="text";inp.setAttribute("dir","ltr");inp.placeholder="https://script.google.com/…/exec";inp.value=asProxyUrl();
      inp.addEventListener("input",function(){try{localStorage.setItem("asst-proxyurl",(inp.value||"").trim());}catch(e){}});
      var hint=document.createElement("div");hint.className="as-hint";hint.textContent="رابط سكريبت الصوت من الدرايف — صوت جوجل بلا أي حد يومي ومن غير كارت. لما Gemini يخلص حده اليومي، المساعد يكمّل منه.";
      if(anchor&&anchor.parentNode){anchor.parentNode.insertBefore(hint,anchor.nextSibling);anchor.parentNode.insertBefore(inp,anchor.nextSibling);anchor.parentNode.insertBefore(lbl,anchor.nextSibling);}
      else{set.appendChild(lbl);set.appendChild(inp);set.appendChild(hint);}
    }catch(e){}
  }
  var _open=window.asOpenSet;
  if(typeof _open==="function"){window.asOpenSet=function(){var r=_open.apply(this,arguments);injectField();var pu=document.getElementById("asProxyUrl");if(pu)pu.value=asProxyUrl();return r;};}
  if(document.readyState!=="loading")injectField();else document.addEventListener("DOMContentLoaded",injectField);
})();
