/* فريدة — الشخصية الفيديو + البوق بياخد شكل الحرف اللي بيتنطق (أشكال من فيديو Kling). v6 */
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
  var LIP={img:"data:image/jpeg;base64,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",n:8,hx:36,hy:22,oy:3,rings:[[0.846, 0.639, 0.506], [0.842, 0.635, 0.506], [0.833, 0.621, 0.488], [0.837, 0.613, 0.485], [0.852, 0.643, 0.512], [0.847, 0.624, 0.501], [0.827, 0.618, 0.48], [0.856, 0.656, 0.522]],pos:[273, 260, 273, 260, 273, 260, 273, 260, 273, 260, 273, 262, 273, 267, 274, 272, 274, 277, 275, 277, 276, 274, 276, 269, 276, 262, 276, 257, 277, 255, 277, 254, 277, 254, 277, 254, 277, 254, 277, 254, 277, 254, 277, 254, 277, 256, 278, 259, 277, 265, 277, 271, 276, 277, 275, 279, 275, 276, 274, 270, 273, 262, 273, 257, 272, 253, 272, 252, 272, 252, 272, 252, 272, 252, 271, 252, 272, 252, 271, 253, 271, 253, 271, 253, 271, 253, 271, 253, 271, 253, 272, 256, 273, 262, 274, 268, 274, 275, 275, 279, 276, 278, 277, 274, 278, 267, 279, 261, 279, 256, 280, 254, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 280, 253, 279, 256, 279, 260, 277, 266, 277, 271, 275, 275, 274, 275, 273, 271, 272, 264, 272, 259, 271, 255, 271, 254, 271, 253, 271, 253, 271, 253, 271, 253, 271, 254, 271, 254, 271, 254, 271, 254, 271, 254, 271, 254, 271, 254, 271, 254, 270, 254, 270, 254, 270, 254, 270, 254, 271, 255, 271, 261, 273, 268, 274, 274, 274, 278, 274, 279, 274, 275, 274, 269, 274, 262, 274, 257, 274, 255, 274, 254, 274, 254, 274, 255, 274, 255, 273, 256, 273, 257, 273, 258, 273, 259, 273, 260, 273, 260, 273, 260, 273, 260, 273, 260]};
  var ANS=[],ENV={},CUR_EL=null,lastAud=0;
  /* أشكال البوق: 0 مقفول، 1 مفتوح شوية، 2 آ نص، 3 آ على الآخر، 4 و مدوّر، 5 و مفتوح، 6 ي/إ، 7 س/ش (سنان) */
  var WARP=[[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1]];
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
  var PK=-40,W=[1,0,0,0,0,0,0,0],MO={a:0,b:0,fr:0},LV=0,VW=[.25,.25,.25,.25];
  function sig(x){return 1/(1+Math.exp(-x));}
  function mouth(now,dt){var R=rawLevel(now);
    if(R)lastAud=now;
    var db=R&&R.r>0?20*Math.log(R.r)/Math.LN10:-90;if(db>PK)PK=db;else PK=Math.max(-40,PK-dt*6);var o=R&&R.r>0?Math.max(0,Math.min(1,(db-PK+20)/16)):0;
    LV+=(o-LV)*Math.min(1,dt*(o>LV?30:16));
    var fr=0;
    if(R&&R.f){var vw=PROTO.map(function(p){var dx=(R.f[0]-p[0])/7,dy=(R.f[1]-p[1])/7;return Math.exp(-(dx*dx+dy*dy)/2)+.02;}),sm=vw[0]+vw[1]+vw[2]+vw[3];
      for(var q=0;q<4;q++)VW[q]+=(vw[q]/sm-VW[q])*Math.min(1,dt*22);fr=sig((R.f[2]+4)/3);}
    var sil=1-Math.min(1,LV*8),sp=1-sil,v=(1-fr)*sp;
    var T=[0,0,0,0,0,0,0,0];
    var vb=[VW[0]+.6,VW[1]*.8,VW[2]*.8,VW[3]*.6],vs=vb[0]+vb[1]+vb[2]+vb[3];
    T[0]=sil+v*vb[3]/vs;
    var a=v*vb[0]/vs;T[1]+=a*Math.max(0,1-Math.abs(LV-.2)/.3);T[2]+=a*Math.max(0,1-Math.abs(LV-.55)/.3);T[3]+=a*Math.max(0,Math.min(1,(LV-.55)/.3));
    var u=v*vb[1]/vs;T[4]+=u*Math.max(0,1-LV/.6);T[5]+=u*Math.min(1,LV/.6);
    T[6]+=v*vb[2]/vs;T[7]+=fr*sp;
    var tot=0;for(var c=0;c<8;c++)tot+=T[c];if(tot<1e-4){T[0]=1;tot=1;}
    var best1=0,best2=1;for(c=0;c<8;c++){W[c]+=(T[c]/tot-W[c])*Math.min(1,dt*18);}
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
    var MV="attribute vec2 p;varying vec2 q;varying vec2 f;uniform mediump vec4 R;uniform vec4 c;void main(){q=vec2(p.x*.5+.5,.5-p.y*.5);f=R.xy+q*R.zw;vec2 s=(f-c.xy)/c.zw;gl_Position=vec4(s.x*2.-1.,1.-s.y*2.,0.,1.);}";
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
