/* فريدة — الشخصية الفيديو + البوق بياخد شكل الحرف اللي بيتنطق. v3 */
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
  var LIP={img:"data:image/jpeg;base64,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",n:8,hx:36,hy:22,oy:3,rings:[[0.848, 0.633, 0.475], [0.81, 0.582, 0.436], [0.855, 0.645, 0.495], [0.842, 0.623, 0.475], [0.859, 0.641, 0.487], [0.802, 0.572, 0.421], [0.868, 0.661, 0.509], [0.855, 0.645, 0.492]],pos:[273, 260, 273, 260, 273, 260, 273, 260, 273, 260, 273, 262, 273, 267, 274, 272, 274, 277, 275, 277, 276, 274, 276, 269, 276, 262, 276, 257, 277, 255, 277, 254, 277, 254, 277, 254, 277, 254, 277, 254, 277, 254, 277, 254, 277, 256, 278, 259, 277, 265, 277, 271, 276, 277, 275, 279, 275, 276, 274, 270, 273, 262, 273, 257, 272, 253, 272, 252, 272, 252, 272, 252, 272, 252, 271, 252, 272, 252, 271, 253, 271, 253, 271, 253, 271, 253, 271, 253, 271, 253, 272, 256, 273, 262, 274, 268, 274, 275, 275, 279, 276, 278, 277, 274, 278, 267, 279, 261, 279, 256, 280, 254, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 279, 256, 279, 260, 277, 266, 277, 271, 275, 275, 274, 275, 273, 271, 272, 264, 272, 259, 271, 255, 271, 254, 271, 253, 271, 253, 271, 253, 271, 253, 271, 254, 271, 254, 271, 254, 271, 254, 271, 254, 271, 254, 271, 254, 271, 254, 270, 254, 270, 254, 270, 254, 270, 254, 271, 255, 271, 261, 273, 268, 274, 274, 274, 278, 274, 279, 274, 275, 274, 269, 274, 262, 274, 257, 274, 255, 274, 254, 274, 254, 274, 255, 274, 255, 273, 256, 273, 257, 273, 258, 273, 259, 273, 260, 273, 260, 273, 260, 273, 260, 273, 260]};
  var ANS=[],ENV={},CUR_EL=null,lastAud=0;
  /* أشكال البوق: 0 مقفول، 1 مفتوح شوية، 2 آ نص، 3 آ على الآخر، 4 و مدوّر، 5 و مفتوح، 6 ي/إ، 7 س/ش (سنان) */
  var WARP=[[1,1],[1,1],[1,1],[1,1],[1,1],[.78,1.15],[1.12,.72],[1.05,.55]];
  try{var oc=AudioNode.prototype.connect;
    AudioNode.prototype.connect=function(dst){var r=oc.apply(this,arguments);
      try{if(dst&&typeof AudioDestinationNode!=="undefined"&&dst instanceof AudioDestinationNode&&!this.__fdA){var ctx=this.context,A=ctx.__fdAn;
        if(!A){A=ctx.createAnalyser();A.fftSize=1024;A.smoothingTimeConstant=.35;var g=ctx.createGain();g.gain.value=0;A.__fdA=1;g.__fdA=1;oc.call(A,g);oc.call(g,ctx.destination);ctx.__fdAn=A;A.__buf=new Float32Array(A.fftSize);A.__fq=new Float32Array(A.frequencyBinCount);ANS.push(A);}
        oc.call(this,A);}}catch(e){}
      return r;};}catch(e){}
  /* خصائص الصوت من الطيف (dB لكل bin): فرق النطاقات بيحدد الحرف */
  function feat(db,hz,n){function band(a,b){var s=0,c=0;for(var i=Math.max(1,Math.floor(a/hz));i<=Math.min(n-1,Math.floor(b/hz));i++){s+=Math.max(db[i],-130);c++;}return c?s/c:-130;}
    var b1=band(200,550),b2=band(600,1300),b3=band(1700,3200),b4=band(4000,8000);return [b2-b1,b3-b2,b4-Math.max(b1,b2,b3)];}
  /* FFT صغيرة علشان الموبايل (الصوت بيشتغل في عنصر audio) */
  function fftDb(x,N){var re=new Float32Array(N),im=new Float32Array(N),i,j=0,k,m;
    for(i=0;i<N;i++){re[i]=(x[i]||0)*(.5-.5*Math.cos(2*Math.PI*i/(N-1)));}
    for(i=1;i<N;i++){m=N>>1;while(j&m){j^=m;m>>=1;}j|=m;if(i<j){var t=re[i];re[i]=re[j];re[j]=t;}}
    for(var L=2;L<=N;L<<=1){var a=-2*Math.PI/L,wr=Math.cos(a),wi=Math.sin(a);for(i=0;i<N;i+=L){var cr=1,ci=0;for(k=0;k<L/2;k++){var p=i+k,q=p+L/2,tr=re[q]*cr-im[q]*ci,ti=re[q]*ci+im[q]*cr;re[q]=re[p]-tr;im[q]=im[p]-ti;re[p]+=tr;im[p]+=ti;var nr=cr*wr-ci*wi;ci=cr*wi+ci*wr;cr=nr;}}}
    var o=new Float32Array(N/2);for(i=0;i<N/2;i++)o[i]=10*Math.log10((re[i]*re[i]+im[i]*im[i])/(N*N)+1e-14);return o;}
  function envFromPcm(f,rate){var hop=Math.round(rate/60),n=Math.floor(f.length/hop),N=rate>32000?1024:512,e={r:new Float32Array(n),f:new Float32Array(n*3)};
    for(var i=0;i<n;i++){var s=0,st=i*hop;for(var j=st;j<st+hop;j++)s+=f[j]*f[j];e.r[i]=Math.sqrt(s/hop);
      if(e.r[i]>.003){var c=st+(hop>>1)-(N>>1);var w=f.subarray(Math.max(0,c),Math.max(0,c)+N);var ft=feat(fftDb(w,N),rate/N,N/2);e.f[i*3]=ft[0];e.f[i*3+1]=ft[1];e.f[i*3+2]=ft[2];}}
    return e;}
  function mkEnv(u,blob){blob.arrayBuffer().then(function(ab){
      var dv=new DataView(ab);
      if(ab.byteLength>44&&dv.getUint32(0)===0x52494646){var ch=dv.getUint16(22,true),rate=dv.getUint32(24,true),bits=dv.getUint16(34,true),p=12;
        while(p+8<=ab.byteLength){var id=dv.getUint32(p),sz=dv.getUint32(p+4,true);if(id===0x64617461){if(bits!==16)break;var n=Math.floor(Math.min(sz,ab.byteLength-p-8)/(2*ch)),f=new Float32Array(n);for(var i=0;i<n;i++)f[i]=dv.getInt16(p+8+i*2*ch,true)/32768;ENV[u]=envFromPcm(f,rate);return;}p+=8+sz+(sz&1);}}
      var OC=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!OC)return;
      var oc2=new OC(1,1,44100);var pr=oc2.decodeAudioData(ab,function(b){ENV[u]=envFromPcm(b.getChannelData(0),b.sampleRate);},function(){});if(pr&&pr.catch)pr.catch(function(){});
    }).catch(function(){});}
  try{var oURL=URL.createObjectURL;URL.createObjectURL=function(o){var u=oURL.apply(URL,arguments);try{if(o&&o.type&&/^audio\//.test(o.type))mkEnv(u,o);}catch(e){}return u;};}catch(e){}
  try{var oplay=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){if(typeof HTMLAudioElement!=="undefined"&&this instanceof HTMLAudioElement&&!/^data:/.test(this.src||""))CUR_EL=this;return oplay.apply(this,arguments);};}catch(e){}
  /* يرجّع {r: قوة الصوت, f:[خصائص] أو null} أو null لو مفيش صوت */
  function rawLevel(now){
    var best=null;
    if(CUR_EL&&!CUR_EL.paused&&!CUR_EL.ended&&CUR_EL.currentTime>0){var e=ENV[CUR_EL.src];
      if(e){var k=Math.floor(CUR_EL.currentTime*60);best=k<e.r.length?{r:e.r[k],f:e.r[k]>.003?[e.f[k*3],e.f[k*3+1],e.f[k*3+2]]:null}:{r:0,f:null};}
      else best={r:.05+.05*Math.abs(Math.sin(now*.019)*Math.sin(now*.031)),f:null};}
    for(var i=0;i<ANS.length;i++){var A=ANS[i];if(A.context.state!=="running")continue;A.getFloatTimeDomainData(A.__buf);var s=0,b=A.__buf;for(var j=0;j<b.length;j++)s+=b[j]*b[j];var r=Math.sqrt(s/b.length);
      if(r>.002&&(!best||r>best.r)){A.getFloatFrequencyData(A.__fq);best={r:r,f:feat(A.__fq,A.context.sampleRate/A.fftSize,A.frequencyBinCount)};}}
    return best;
  }
  /* نماذج الحروف في مساحة (فرق النطاقات): آ ، و ، ي ، م */
  var PROTO=[[3,-33],[-3.5,-19],[-22,0],[-26,-7]];
  var W=[1,0,0,0,0,0,0,0],MO={a:0,b:0,fr:0},LV=0,VW=[.25,.25,.25,.25];
  function sig(x){return 1/(1+Math.exp(-x));}
  function mouth(now,dt){var R=rawLevel(now);
    if(R)lastAud=now;
    var o=R&&R.r>0?Math.max(0,Math.min(1,(20*Math.log(R.r)/Math.LN10+44)/30)):0;
    LV+=(o-LV)*Math.min(1,dt*(o>LV?30:16));
    var fr=0;
    if(R&&R.f){var vw=PROTO.map(function(p){var dx=(R.f[0]-p[0])/7,dy=(R.f[1]-p[1])/7;return Math.exp(-(dx*dx+dy*dy)/2)+.02;}),sm=vw[0]+vw[1]+vw[2]+vw[3];
      for(var q=0;q<4;q++)VW[q]+=(vw[q]/sm-VW[q])*Math.min(1,dt*22);fr=sig((R.f[2]+4)/3);}
    var sil=1-Math.min(1,LV*8),sp=1-sil,v=(1-fr)*sp;
    var T=[0,0,0,0,0,0,0,0];
    T[0]=sil+v*VW[3];
    var a=v*VW[0];T[1]+=a*Math.max(0,1-Math.abs(LV-.2)/.3);T[2]+=a*Math.max(0,1-Math.abs(LV-.55)/.3);T[3]+=a*Math.max(0,Math.min(1,(LV-.55)/.3));
    var u=v*VW[1];T[4]+=u*Math.max(0,1-LV/.6);T[5]+=u*Math.min(1,LV/.6);
    T[6]+=v*VW[2];T[7]+=fr*sp;
    var tot=0;for(var c=0;c<8;c++)tot+=T[c];if(tot<1e-4){T[0]=1;tot=1;}
    var best1=0,best2=1;for(c=0;c<8;c++){W[c]+=(T[c]/tot-W[c])*Math.min(1,dt*26);}
    for(c=0;c<8;c++)if(W[c]>W[best1])best1=c;best2=best1===0?1:0;for(c=0;c<8;c++)if(c!==best1&&W[c]>W[best2])best2=c;
    MO={a:best1,b:best2,fr:W[best2]/(W[best1]+W[best2]+1e-6)};
    return now-lastAud<220;}
  window.__fdLip=function(){return {m:MO,lv:LV,vw:VW};};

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
    function size(){var rw=cv.offsetWidth,rh=cv.offsetHeight;if(!rw)return false;var d=Math.min(window.devicePixelRatio||1,2);var w=Math.round(rw*d),h=Math.round(rh*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}gl.viewport(0,0,cv.width,cv.height);return true;}
    function one(v,k){if(!v||v.readyState<2||k<=0)return;gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,v);gl.uniform1f(uk,k);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
    /* برنامج البوق */
    var MV="attribute vec2 p;varying vec2 q;varying vec2 f;uniform vec4 R;uniform vec4 c;void main(){q=vec2(p.x*.5+.5,.5-p.y*.5);f=R.xy+q*R.zw;vec2 s=(f-c.xy)/c.zw;gl_Position=vec4(s.x*2.-1.,1.-s.y*2.,0.,1.);}";
    var MF="precision mediump float;varying vec2 q;varying vec2 f;uniform sampler2D t;uniform sampler2D m;uniform vec4 R;uniform float i0;uniform float i1;uniform float fr;uniform float n;uniform vec3 r0;uniform vec3 r1;uniform float k;uniform vec2 w0;uniform vec2 w1;"+
      "vec3 sm(vec2 o){vec2 z=R.xy+R.zw*(.5+.45*o);return texture2D(t,vec2(z.x,z.y*.5)).rgb;}"+
      "vec2 wp(vec2 s){vec2 d=q-.5;float rr=length(d*2.);vec2 sc=mix(vec2(1.),s,1.-smoothstep(.55,1.,rr));return clamp(.5+d/sc,vec2(.01),vec2(.99));}"+
      "void main(){vec2 u0=wp(w0),u1=wp(w1);vec3 c0=texture2D(m,vec2((i0+u0.x)/n,u0.y)).rgb,c1=texture2D(m,vec2((i1+u1.x)/n,u1.y)).rgb;vec3 col=mix(c0,c1,fr);"+
      "vec3 br=(sm(vec2(1.,0.))+sm(vec2(.7071,.7071))+sm(vec2(0.,1.))+sm(vec2(-.7071,.7071))+sm(vec2(-1.,0.))+sm(vec2(-.7071,-.7071))+sm(vec2(0.,-1.))+sm(vec2(.7071,-.7071)))/8.;"+
      "col=clamp(col+br-mix(r0,r1,fr),0.,1.);float r=length((q-.5)*2.);float a=clamp((1.-r)/.45,0.,1.);a*=smoothstep(.04,.96,texture2D(t,vec2(f.x,f.y*.5+.5)).r)*k;gl_FragColor=vec4(col*a,a);}";
    var mp=gl.createProgram();gl.attachShader(mp,sh(gl.VERTEX_SHADER,MV));gl.attachShader(mp,sh(gl.FRAGMENT_SHADER,MF));gl.linkProgram(mp);
    var mok=gl.getProgramParameter(mp,gl.LINK_STATUS),mu={};
    if(mok){["R","c","t","m","i0","i1","fr","n","r0","r1","k","w0","w1"].forEach(function(nm){mu[nm]=gl.getUniformLocation(mp,nm);});
      gl.useProgram(mp);gl.uniform4f(mu.c,crop[0],crop[1],crop[2],crop[3]);gl.uniform1i(mu.t,0);gl.uniform1i(mu.m,1);gl.uniform1f(mu.n,LIP.n);gl.useProgram(pr);}
    var mtx=null;
    function atl(){if(mtx||!ATL.ok)return mtx;mtx=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,mtx);
      [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(k){gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);});
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,ATL.img);gl.activeTexture(gl.TEXTURE0);return mtx;}
    function lips(v,o){if(!mok||!atl()||!v||v.readyState<2)return;
      var fi=Math.floor(v.currentTime*36)%(LIP.pos.length/2),x=LIP.pos[fi*2],y=LIP.pos[fi*2+1]+LIP.oy;
      var a=o.a,b=o.b,fr=o.fr;
      gl.useProgram(mp);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,mtx);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tx);
      gl.uniform4f(mu.R,(x-LIP.hx)/544,(y-LIP.hy)/720,2*LIP.hx/544,2*LIP.hy/720);gl.uniform1f(mu.i0,a);gl.uniform1f(mu.i1,b);gl.uniform1f(mu.fr,fr);
      var A=LIP.rings[a],B=LIP.rings[b];gl.uniform3f(mu.r0,A[0],A[1],A[2]);gl.uniform3f(mu.r1,B[0],B[1],B[2]);gl.uniform1f(mu.k,1);gl.uniform2f(mu.w0,WARP[a][0],WARP[a][1]);gl.uniform2f(mu.w1,WARP[b][0],WARP[b][1]);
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
