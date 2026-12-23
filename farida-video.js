/* فريدة — الشخصية الفيديو + الشفايف ماشية على الصوت نفسه. v2 */
(function(){
  if(window.__fdv)return;window.__fdv=1;
  var stage=document.getElementById("fdStage"),head=document.getElementById("fdHead");
  if(!stage||!head)return;
  var gl0=document.createElement("canvas").getContext("webgl");if(!gl0)return; /* من غير WebGL تفضل القديمة */

  var css=''+
  '#fdStage.fd-vid .fd-char>svg,#fdStage.fd-vid .fd-char>.fd-cv,#fdHead.fd-vid>svg,#fdHead.fd-vid>.fd-cv{display:none!important}'+
  '.fd-vcv{position:absolute;left:-4%;width:108%;bottom:0;aspect-ratio:544/720;transform-origin:50% 96%;will-change:transform;pointer-events:none;display:block}'+
  '.fd-vsh{position:absolute;left:24%;right:24%;bottom:1%;height:5%;border-radius:50%;background:radial-gradient(closest-side,rgba(40,20,60,.32),rgba(40,20,60,0));pointer-events:none}'+
  '#fdHead.fd-vid{overflow:hidden}'+
  '#fdHead .fd-hcv{position:absolute;inset:0;width:100%;height:100%;border-radius:50%;pointer-events:none;display:block}';
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

  /* ---------- الفيديوهات (لون فوق + قناع تحت) ---------- */
  function mkVid(src){var v=document.createElement("video");v.src=src;v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute("playsinline","");v.preload="auto";v.autoplay=true;
    v.style.cssText="position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:0;top:0";document.body.appendChild(v);return v;}
  var CL={idle:mkVid("farida-idle-a.mp4?v=1"),talk:mkVid("farida-talk-a.mp4?v=1")};
  var okIdle=false;
  CL.idle.addEventListener("loadeddata",function(){if(okIdle)return;okIdle=true;stage.classList.add("fd-vid");head.classList.add("fd-vid");});
  function playAll(){Object.keys(CL).forEach(function(k){CL[k].play().catch(function(){});});}
  playAll();["pointerdown","touchstart","keydown"].forEach(function(e){document.addEventListener(e,playAll,{once:true,passive:true});});
  document.addEventListener("visibilitychange",function(){if(!document.hidden)playAll();});


  /* ---------- مستوى الصوت (علشان الشفايف) ---------- */
  var LIP={img:"data:image/jpeg;base64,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",n:7,hx:36,hy:22,oy:3,rings:[[0.8, 0.6, 0.5], [0.8, 0.6, 0.5], [0.9, 0.6, 0.5], [0.9, 0.6, 0.5], [0.9, 0.6, 0.5], [0.8, 0.6, 0.5], [0.8, 0.6, 0.4]],pos:[273, 260, 273, 260, 273, 260, 273, 260, 273, 260, 273, 262, 273, 267, 274, 272, 274, 277, 275, 277, 276, 274, 276, 269, 276, 262, 276, 257, 277, 255, 277, 254, 277, 254, 277, 254, 277, 254, 277, 254, 277, 254, 277, 254, 277, 256, 278, 259, 277, 265, 277, 271, 276, 277, 275, 279, 275, 276, 274, 270, 273, 262, 273, 257, 272, 253, 272, 252, 272, 252, 272, 252, 272, 252, 271, 252, 272, 252, 271, 253, 271, 253, 271, 253, 271, 253, 271, 253, 271, 253, 272, 256, 273, 262, 274, 268, 274, 275, 275, 279, 276, 278, 277, 274, 278, 267, 279, 261, 279, 256, 280, 254, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 279, 256, 279, 260, 277, 266, 277, 271, 275, 275, 274, 275, 273, 271, 272, 264, 272, 259, 271, 255, 271, 254, 271, 253, 271, 253, 271, 253, 271, 253, 271, 254, 271, 254, 271, 254, 271, 254, 271, 254, 271, 254, 271, 254, 271, 254, 270, 254, 270, 254, 270, 254, 270, 254, 271, 255, 271, 261, 273, 268, 274, 274, 274, 278, 274, 279, 274, 275, 274, 269, 274, 262, 274, 257, 274, 255, 274, 254, 274, 254, 274, 255, 274, 255, 273, 256, 273, 257, 273, 258, 273, 259, 273, 260, 273, 260, 273, 260, 273, 260, 273, 260]};
  var ANS=[],ENV={},CUR_EL=null,lastAud=0;
  try{var oc=AudioNode.prototype.connect;
    AudioNode.prototype.connect=function(dst){var r=oc.apply(this,arguments);
      try{if(dst&&typeof AudioDestinationNode!=="undefined"&&dst instanceof AudioDestinationNode&&!this.__fdA){var ctx=this.context,A=ctx.__fdAn;
        if(!A){A=ctx.createAnalyser();A.fftSize=512;var g=ctx.createGain();g.gain.value=0;A.__fdA=1;g.__fdA=1;oc.call(A,g);oc.call(g,ctx.destination);ctx.__fdAn=A;A.__buf=new Float32Array(A.fftSize);ANS.push(A);}
        oc.call(this,A);}}catch(e){}
      return r;};}catch(e){}
  function envFromPcm(f,rate){var hop=Math.round(rate/60),n=Math.floor(f.length/hop),e=new Float32Array(n);for(var i=0;i<n;i++){var s=0;for(var j=i*hop;j<i*hop+hop;j++)s+=f[j]*f[j];e[i]=Math.sqrt(s/hop);}return e;}
  function mkEnv(u,blob){blob.arrayBuffer().then(function(ab){
      var dv=new DataView(ab);
      if(ab.byteLength>44&&dv.getUint32(0)===0x52494646){var ch=dv.getUint16(22,true),rate=dv.getUint32(24,true),bits=dv.getUint16(34,true),p=12;
        while(p+8<=ab.byteLength){var id=dv.getUint32(p),sz=dv.getUint32(p+4,true);if(id===0x64617461){if(bits!==16)break;var n=Math.floor(Math.min(sz,ab.byteLength-p-8)/(2*ch)),f=new Float32Array(n);for(var i=0;i<n;i++)f[i]=dv.getInt16(p+8+i*2*ch,true)/32768;ENV[u]=envFromPcm(f,rate);return;}p+=8+sz+(sz&1);}}
      var OC=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!OC)return;
      var oc2=new OC(1,1,44100);var pr=oc2.decodeAudioData(ab,function(b){ENV[u]=envFromPcm(b.getChannelData(0),b.sampleRate);},function(){});if(pr&&pr.catch)pr.catch(function(){});
    }).catch(function(){});}
  try{var oURL=URL.createObjectURL;URL.createObjectURL=function(o){var u=oURL.apply(URL,arguments);try{if(o&&o.type&&/^audio\//.test(o.type))mkEnv(u,o);}catch(e){}return u;};}catch(e){}
  try{var oplay=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){if(typeof HTMLAudioElement!=="undefined"&&this instanceof HTMLAudioElement&&!/^data:/.test(this.src||""))CUR_EL=this;return oplay.apply(this,arguments);};}catch(e){}
  /* يرجّع مستوى من 0 لـ1، أو -1 لو مفيش صوت شغال */
  function rawLevel(now){
    var best=-1;
    if(CUR_EL&&!CUR_EL.paused&&!CUR_EL.ended&&CUR_EL.currentTime>0){var e=ENV[CUR_EL.src];
      if(e){var k=Math.floor(CUR_EL.currentTime*60);best=k<e.length?e[k]:0;}
      else best=.05+.05*Math.abs(Math.sin(now*.019)*Math.sin(now*.031));}
    for(var i=0;i<ANS.length;i++){var A=ANS[i];if(A.context.state!=="running")continue;A.getFloatTimeDomainData(A.__buf);var s=0,b=A.__buf;for(var j=0;j<b.length;j++)s+=b[j]*b[j];var r=Math.sqrt(s/b.length);if(r>.002)best=Math.max(best,r);}
    return best;
  }
  var MO=0;
  function mouth(now,dt){var r=rawLevel(now);
    if(r>=0)lastAud=now;
    var o=r>0?Math.max(0,Math.min(1,(20*Math.log(r)/Math.LN10+44)/30)):0;
    var a=o>MO?Math.min(1,dt*28):Math.min(1,dt*14);MO+=(o-MO)*a;
    return now-lastAud<220;}

  /* ---------- رسّام WebGL ---------- */
  function painter(cv,crop){
    var gl=cv.getContext("webgl",{premultipliedAlpha:true,alpha:true});if(!gl)return null;
    var VS="attribute vec2 p;varying vec2 u;uniform vec4 c;void main(){vec2 q=vec2(p.x*.5+.5,.5-p.y*.5);u=c.xy+q*c.zw;gl_Position=vec4(p,0.,1.);}";
    var FS="precision mediump float;varying vec2 u;uniform sampler2D t;uniform float k;void main(){vec3 col=texture2D(t,vec2(u.x,u.y*.5)).rgb;float a=texture2D(t,vec2(u.x,u.y*.5+.5)).r;a=smoothstep(.04,.96,a)*k;gl_FragColor=vec4(col*a,a);}";
    function sh(ty,s){var o=gl.createShader(ty);gl.shaderSource(o,s);gl.compileShader(o);return o;}
    var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
    var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    var al=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
    var uk=gl.getUniformLocation(pr,"k"),uc=gl.getUniformLocation(pr,"c");gl.uniform4f(uc,crop[0],crop[1],crop[2],crop[3]);
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    var tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);
    [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(k){gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);});
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    function size(){var r=cv.getBoundingClientRect();if(!r.width)return false;var d=Math.min(window.devicePixelRatio||1,2);var w=Math.round(r.width*d),h=Math.round(r.height*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}gl.viewport(0,0,cv.width,cv.height);return true;}
    function one(v,k){if(!v||v.readyState<2||k<=0)return;gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,v);gl.uniform1f(uk,k);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
    /* برنامج البوق */
    var MV="attribute vec2 p;varying vec2 q;varying vec2 f;uniform vec4 R;uniform vec4 c;void main(){q=vec2(p.x*.5+.5,.5-p.y*.5);f=R.xy+q*R.zw;vec2 s=(f-c.xy)/c.zw;gl_Position=vec4(s.x*2.-1.,1.-s.y*2.,0.,1.);}";
    var MF="precision mediump float;varying vec2 q;varying vec2 f;uniform sampler2D t;uniform sampler2D m;uniform vec4 R;uniform float i0;uniform float i1;uniform float fr;uniform float n;uniform vec3 r0;uniform vec3 r1;uniform float k;"+
      "vec3 sm(vec2 o){vec2 z=R.xy+R.zw*(.5+.45*o);return texture2D(t,vec2(z.x,z.y*.5)).rgb;}"+
      "void main(){vec3 c0=texture2D(m,vec2((i0+q.x)/n,q.y)).rgb,c1=texture2D(m,vec2((i1+q.x)/n,q.y)).rgb;vec3 col=mix(c0,c1,fr);"+
      "vec3 br=(sm(vec2(1.,0.))+sm(vec2(.7071,.7071))+sm(vec2(0.,1.))+sm(vec2(-.7071,.7071))+sm(vec2(-1.,0.))+sm(vec2(-.7071,-.7071))+sm(vec2(0.,-1.))+sm(vec2(.7071,-.7071)))/8.;"+
      "col=clamp(col+br-mix(r0,r1,fr),0.,1.);float r=length((q-.5)*2.);float a=clamp((1.-r)/.45,0.,1.);a*=smoothstep(.04,.96,texture2D(t,vec2(f.x,f.y*.5+.5)).r)*k;gl_FragColor=vec4(col*a,a);}";
    var mp=gl.createProgram();gl.attachShader(mp,sh(gl.VERTEX_SHADER,MV));gl.attachShader(mp,sh(gl.FRAGMENT_SHADER,MF));gl.linkProgram(mp);
    var mok=gl.getProgramParameter(mp,gl.LINK_STATUS),mu={};
    if(mok){["R","c","t","m","i0","i1","fr","n","r0","r1","k"].forEach(function(nm){mu[nm]=gl.getUniformLocation(mp,nm);});
      gl.useProgram(mp);gl.uniform4f(mu.c,crop[0],crop[1],crop[2],crop[3]);gl.uniform1i(mu.t,0);gl.uniform1i(mu.m,1);gl.uniform1f(mu.n,LIP.n);gl.useProgram(pr);}
    var mtx=null;
    function atl(){if(mtx||!ATL.ok)return mtx;mtx=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,mtx);
      [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(k){gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);});
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,ATL.img);gl.activeTexture(gl.TEXTURE0);return mtx;}
    function lips(v,o){if(!mok||!atl()||!v||v.readyState<2)return;
      var fi=Math.floor(v.currentTime*36)%(LIP.pos.length/2),x=LIP.pos[fi*2],y=LIP.pos[fi*2+1]+LIP.oy;
      var s=o*(LIP.n-1),a=Math.floor(s),b=Math.min(LIP.n-1,a+1),fr=s-a;
      gl.useProgram(mp);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,mtx);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tx);
      gl.uniform4f(mu.R,(x-LIP.hx)/544,(y-LIP.hy)/720,2*LIP.hx/544,2*LIP.hy/720);gl.uniform1f(mu.i0,a);gl.uniform1f(mu.i1,b);gl.uniform1f(mu.fr,fr);
      var A=LIP.rings[a],B=LIP.rings[b];gl.uniform3f(mu.r0,A[0],A[1],A[2]);gl.uniform3f(mu.r1,B[0],B[1],B[2]);gl.uniform1f(mu.k,1);
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.useProgram(pr);}
    return {draw:function(a,ka,b2,kb,lo){if(!size())return;gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);one(a,ka);one(b2,kb);
      if(lo!=null){var v=b2&&kb>0?b2:a;if(v===CL.talk)lips(v,lo);}}};
  }

  var ATL={img:new Image(),ok:false};ATL.img.onload=function(){ATL.ok=true;};ATL.img.src=LIP.img;

  /* المسرح */
  var box=stage.querySelector(".fd-char");if(!box)return;box.style.position="relative";
  var shd=document.createElement("div");shd.className="fd-vsh";box.appendChild(shd);
  var scv=document.createElement("canvas");scv.className="fd-vcv";box.appendChild(scv);
  var SP=painter(scv,[0,0,1,1]);
  /* الراس اللي برا: نقص على الوش */
  var hcv=document.createElement("canvas");hcv.className="fd-hcv";head.appendChild(hcv);
  var HP=painter(hcv,[0.235,0.07,0.53,0.40]);
  if(!SP||!HP)return;

  /* ---------- اختيار الكليب + حركة الجسم حسب المود (سبرينج) ---------- */
  var cur=CL.idle,prev=null,fadeT=0;
  function useClip(n){var v=CL[n]||CL.idle;if(v===cur)return;prev=cur;cur=v;try{cur.currentTime=0;}catch(e){}cur.play().catch(function(){});fadeT=performance.now();}
  var P={x:0,y:0,r:0,sx:1,sy:1},V={x:0,y:0,r:0,sx:0,sy:0},K={x:[120,.45],y:[220,.35],r:[140,.4],sx:[260,.3],sy:[260,.3]};
  var lastMood="",tM=0;
  function hop(u){if(u<.18)return{y:0,s:-.08*u/.18};if(u<.75){var k=(u-.18)/.57;return{y:Math.sin(k*Math.PI),s:.06*Math.cos(k*Math.PI)};}var k2=(u-.75)/.25;return{y:0,s:-.07*Math.sin(k2*Math.PI)};}
  function moodOf(){var c=stage.className.match(/fd-m-([a-z]+)/);return c?c[1]:"";}
  function target(t){
    var T={x:0,y:0,r:0,sx:1,sy:1},br=Math.sin(t*1.8),cl=stage.classList,m=moodOf();
    if(m!==lastMood){lastMood=m;tM=t;}var s=t-tM;
    T.sy=1+.012*br;T.sx=1-.006*br;T.r=.6*Math.sin(t*.8);
    if(cl.contains("fd-talk")){var w=Math.sin(t*Math.PI*2/1.6);T.x=2.5*w;T.r=.8*w;}
    if(cl.contains("fd-listen")){T.r=-3;T.y=-2*Math.abs(Math.sin(t*3));}
    if(cl.contains("fd-think")){T.r=-4+1.5*Math.sin(t*1.3);T.x=-3;}
    if(cl.contains("fd-happy")&&!/sad|angry|annoyed/.test(m)){var h0=hop(Math.min((t%5)/0.9,1));T.y=-30*h0.y;T.sy=1+h0.s;}
    if(m==="laugh"){var a=Math.abs(Math.sin(t*17)),bend=Math.max(0,Math.sin(t*2.4));T.y=-6*a;T.sy=1-.06*bend+.03*a;T.sx=1+.03*bend;T.r=4*Math.sin(t*8.5);}
    else if(m==="happy"||m==="excited"){var h=hop((s%.9)/.9);T.y=-(m==="excited"?38:22)*h.y;T.sy=1+h.s;T.sx=1-h.s*.6;T.r=3*Math.sin(t*6);}
    else if(m==="angry"){var stp=Math.sin(t*Math.PI*2*1.2),imp=Math.pow(1-Math.abs(stp),6);T.x=5*stp+1.6*Math.sin(t*47);T.y=5*imp;T.sy=1-.06*imp;T.sx=1+.04*imp;T.r=2*stp;}
    else if(m==="annoyed"){T.r=-5;T.x=-6;T.y=-3*Math.max(0,Math.sin(t*Math.PI*2*1.6));T.sy=.99;}
    else if(m==="sad"){T.sy=.95;T.sx=1.02;T.y=6;T.r=1.5*Math.sin(t*1.1);T.x=4*Math.sin(t*.55);}
    else if(m==="shy"||m==="love"){T.r=6*Math.sin(t*1.7);T.x=8*Math.sin(t*1.7);T.sy=.98;}
    else if(m==="surprised"){if(s<.8){var h2=hop(Math.min(s/.6,1));T.y=-30*h2.y;T.sy=1+h2.s*1.5;}else T.sy=1.03;T.sx=1/T.sy;}
    else if(m==="sleepy"){T.r=4*Math.sin(t*.7);T.sy=.97;T.y=3;}
    else if(m==="confused"){T.r=-6+1.5*Math.sin(t*1.3);T.x=-3;}
    /* حركات صغيرة وهي فاضية */
    if(cl.contains("fd-a-hop")){var h3=hop((t%.75)/.75);T.y=-26*h3.y;T.sy=1+h3.s;}
    if(cl.contains("fd-a-wiggle")){T.r=5*Math.sin(t*15);T.x=6*Math.sin(t*15);}
    if(cl.contains("fd-a-dance")){var b2=Math.sin(t*Math.PI*2/1.05);T.x=8*b2;T.r=-3*b2;T.y=-6*Math.abs(b2);}
    if(cl.contains("fd-a-lookl"))T.r=-3;if(cl.contains("fd-a-lookr"))T.r=3;
    return T;
  }
  var last=performance.now(),hlast=0;
  function loop(now){
    requestAnimationFrame(loop);if(document.hidden)return;
    var dt=Math.min((now-last)/1000,.05);last=now;
    var open=stage.classList.contains("open")||stage.classList.contains("on");
    if(okIdle&&open){
      var spk=mouth(now,dt);
      useClip(stage.classList.contains("fd-talk")||spk?"talk":"idle");
      var T=target(now/1000),n=Math.ceil(dt/(1/120))||1;
      for(var i=0;i<n;i++)for(var k in K){var sp=K[k],w=Math.sqrt(sp[0]),c=2*sp[1]*w;V[k]+=(sp[0]*(T[k]-P[k])-c*V[k])*(dt/n);P[k]+=V[k]*(dt/n);}
      var stretch=Math.max(-.08,Math.min(.1,-V.y*.0025));
      scv.style.transform="translate("+P.x.toFixed(2)+"px,"+P.y.toFixed(2)+"px) rotate("+P.r.toFixed(2)+"deg) scale("+(P.sx*(1-stretch*.5)).toFixed(4)+","+(P.sy*(1+stretch)).toFixed(4)+")";
      var lift=Math.max(0,-P.y);shd.style.transform="translateX("+P.x.toFixed(1)+"px) scale("+(1-lift/120).toFixed(3)+")";shd.style.opacity=(1-lift/90).toFixed(3);
      var f=Math.min(1,(now-fadeT)/220);
      var lo=spk?MO:null;
      if(prev&&f<1)SP.draw(prev,1-f,cur,f,lo);else{if(prev){prev=null;}SP.draw(cur,1,null,0,lo);}
    }
    /* الراس برا: 15 فريم في الثانية بس علشان البطارية */
    if(okIdle&&!open){var hs=mouth(now,dt);if(hs&&CL.talk.paused)CL.talk.play().catch(function(){});
      if(now-hlast>(hs?33:66)&&head.getBoundingClientRect().width>0){hlast=now;if(hs)HP.draw(CL.talk,1,null,0,MO);else HP.draw(CL.idle,1,null,0);}}
  }
  requestAnimationFrame(loop);
})();
