/* فريدة — الشخصية الفيديو (واقفة / بتتكلم) بدل الـ3D، والمشاعر بتيجي لوحدها من الكلام. v1 */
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
    return {draw:function(a,ka,b2,kb){if(!size())return;gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);one(a,ka);one(b2,kb);}};
  }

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
      useClip(stage.classList.contains("fd-talk")?"talk":"idle");
      var T=target(now/1000),n=Math.ceil(dt/(1/120))||1;
      for(var i=0;i<n;i++)for(var k in K){var sp=K[k],w=Math.sqrt(sp[0]),c=2*sp[1]*w;V[k]+=(sp[0]*(T[k]-P[k])-c*V[k])*(dt/n);P[k]+=V[k]*(dt/n);}
      var stretch=Math.max(-.08,Math.min(.1,-V.y*.0025));
      scv.style.transform="translate("+P.x.toFixed(2)+"px,"+P.y.toFixed(2)+"px) rotate("+P.r.toFixed(2)+"deg) scale("+(P.sx*(1-stretch*.5)).toFixed(4)+","+(P.sy*(1+stretch)).toFixed(4)+")";
      var lift=Math.max(0,-P.y);shd.style.transform="translateX("+P.x.toFixed(1)+"px) scale("+(1-lift/120).toFixed(3)+")";shd.style.opacity=(1-lift/90).toFixed(3);
      var f=Math.min(1,(now-fadeT)/220);
      if(prev&&f<1)SP.draw(prev,1-f,cur,f);else{if(prev){prev=null;}SP.draw(cur,1,null,0);}
    }
    /* الراس برا: 15 فريم في الثانية بس علشان البطارية */
    if(okIdle&&!open&&now-hlast>66&&head.getBoundingClientRect().width>0){hlast=now;HP.draw(CL.idle,1,null,0);}
  }
  requestAnimationFrame(loop);
})();
