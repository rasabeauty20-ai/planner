/* فريدة 3D — جسم واحد ناعم مدموج (WebGL raymarch) */
(function(){
  if(window.Farida3D)return;
  var VS="attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
  var FS=[
"precision highp float;",
"uniform vec2 uRes;uniform mat3 uRootInv;uniform vec3 uRootT;uniform float uSq;",
"uniform mat3 uHeadInv;uniform vec3 uHeadC;",
"uniform vec3 uSL,uEL,uHL,uSR,uER,uHR,uFL,uFR;",
"uniform vec4 uFace;uniform vec4 uMouth;uniform vec4 uCam;uniform float uT;uniform float uHeadOnly;",
"float hash(vec3 p){p=fract(p*0.3183099+.1);p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}",
"float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);",
" return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),",
"            mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}",
"float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}",
"float smax(float a,float b,float k){return -smin(-a,-b,k);}",
"float sdE(vec3 p,vec3 r){float k0=length(p/r);float k1=length(p/(r*r));return k0*(k0-1.)/max(k1,1e-4);}",
"float sdC(vec3 p,vec3 a,vec3 b,float r){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-r;}",
"vec3 toBody(vec3 p){vec3 q=uRootInv*(p-uRootT);q.y=(q.y+2.45)/uSq-2.45;q.xz*=sqrt(uSq);return q;}",
"vec3 toHead(vec3 q){return uHeadInv*(q-uHeadC);}",
/* map: x=dist y=material (1 fur, 2 face, 3 eye) */
"vec2 map(vec3 p){",
" vec3 q=toBody(p);vec3 h=toHead(q);",
" float hood=sdE(h,vec3(1.2,1.08,1.02));",
" hood=smin(hood,sdE(h-vec3(0.,-.66,-.05),vec3(.8,.42,.68)),.25);",                 /* hood flows into neck */
" hood=smax(hood,-sdE(h-vec3(0.,-.06,.94),vec3(.78,.68,.44)),.09);",                   /* face opening */
" float d=hood;float m=1.;",
" if(uHeadOnly<.5){",
"  float b=sdE(q-vec3(0.,-1.3,0.),vec3(.8,.84,.72));",
"  b=smin(b,sdE(q-vec3(0.,-1.75,.02),vec3(.8,.55,.72)),.3);",
"  b=smin(b,sdC(q,uSL,uEL,.19),.16);b=smin(b,sdC(q,uEL,uHL,.18),.08);b=smin(b,length(q-uHL)-.215,.07);",
"  b=smin(b,sdC(q,uSR,uER,.19),.16);b=smin(b,sdC(q,uER,uHR,.18),.08);b=smin(b,length(q-uHR)-.215,.07);",
"  vec3 hl=vec3(-.36,-2.0,0.),hr=vec3(.36,-2.0,0.);",
"  b=smin(b,sdC(q,hl,uFL,.23),.18);b=smin(b,sdE(q-uFL-vec3(0.,0.,.08),vec3(.27,.19,.33)),.1);",
"  b=smin(b,sdC(q,hr,uFR,.23),.18);b=smin(b,sdE(q-uFR-vec3(0.,0.,.08),vec3(.27,.19,.33)),.1);",
"  d=smin(d,b,.2);",
" }",
" float f=sdE(h-vec3(0.,-.06,.47),vec3(.74,.64,.44));",
" if(f<d){d=f;m=2.;}",
" vec3 ep=vec3(.28,.04+uFace.w*.04,.86);float eo=max(uFace.x*step(uFace.y,.5),.001);",
" float e=min(sdE(h-vec3(-ep.x+uFace.z*.1,ep.y,ep.z),vec3(.105,.125*eo,.06)),sdE(h-vec3(ep.x+uFace.z*.1,ep.y,ep.z),vec3(.105,.125*eo,.06)));",
" if(eo>.05&&e<d){d=e;m=3.;}",
" return vec2(d,m);",
"}",
"vec3 nrm(vec3 p){const vec2 k=vec2(1,-1);float e=.0015;",
" return normalize(k.xyy*map(p+k.xyy*e).x+k.yyx*map(p+k.yyx*e).x+k.yxy*map(p+k.yxy*e).x+k.xxx*map(p+k.xxx*e).x);}",
"float ao(vec3 p,vec3 n){float o=0.,s=1.;for(int i=1;i<5;i++){float h=.05*float(i);o+=(h-map(p+n*h).x)*s;s*=.7;}return clamp(1.-1.6*o,0.,1.);}",
"float fbm(vec3 p){return .6*vn(p)+.3*vn(p*2.1)+.1*vn(p*4.3);}",
"float ell(vec2 p,vec2 c,vec2 r){return length((p-c)/r);}",
"void main(){",
" vec2 uv=(gl_FragCoord.xy*2.-uRes)/uRes.y;",
" vec3 ro=vec3(0.,uCam.x,uCam.y);vec3 ta=vec3(0.,uCam.x,0.);",
" vec3 ww=normalize(ta-ro),uu=normalize(cross(ww,vec3(0,1,0))),vv=cross(uu,ww);",
" vec3 rd=normalize(uv.x*uu+uv.y*vv+uCam.z*ww);",
" float t=0.,minD=1e3,tMin=0.;vec2 r=vec2(1e3,0.);bool hit=false;",
" vec3 bc=vec3(0.,uCam.w,0.);float br=uHeadOnly>.5?1.75:2.9;",
" vec3 oc=ro-bc;float bb=dot(oc,rd),cc=dot(oc,oc)-br*br,disc=bb*bb-cc;",
" vec4 col=vec4(0.);",
" if(disc>0.){t=max(-bb-sqrt(disc),0.);float tE=-bb+sqrt(disc);",
"  for(int i=0;i<90;i++){vec3 p=ro+rd*t;r=map(p);if(r.x<minD){minD=r.x;tMin=t;}if(r.x<.0012){hit=true;break;}t+=r.x*.92;if(t>tE)break;}",
" }",
" vec3 L=normalize(vec3(-.55,.75,.65)),L2=normalize(vec3(.7,.15,.5));",
" vec3 fur=vec3(.97,.91,.8),furS=vec3(.7,.55,.43),peach=vec3(1.,.9,.82);",
" if(hit){",
"  vec3 p=ro+rd*t;vec3 n=nrm(p);vec3 q=toBody(p);vec3 h=toHead(q);",
"  vec3 alb;float spec=0.,sh=16.;",
"  if(r.y<1.5){",
"   vec3 fq=q*26.;float e=.07;",
"   vec3 g=vec3(fbm(fq+vec3(e,0,0))-fbm(fq-vec3(e,0,0)),fbm(fq+vec3(0,e,0))-fbm(fq-vec3(0,e,0)),fbm(fq+vec3(0,0,e))-fbm(fq-vec3(0,0,e)))/(2.*e);",
"   n=normalize(n+g*.05);float tuft=fbm(q*9.);",
"   alb=fur*(.9+.16*tuft)*(.92+.1*vn(q*60.));",
"  }else if(r.y<2.5){",
"   alb=peach;vec2 f=h.xy;",
"   float bl=1.-smoothstep(.2,1.,ell(f,vec2(-.44,-.2),vec2(.15,.09)));bl=max(bl,1.-smoothstep(.2,1.,ell(f,vec2(.44,-.2),vec2(.15,.09))));",
"   alb=mix(alb,vec3(1.,.58,.56),bl*.55);",
/* happy eyes ^^ */
"   if(uFace.y>.02){for(int s=0;s<2;s++){vec2 c=vec2(s==0?-.28:.28,.0);vec2 d2=f-c;float a=length(vec2(d2.x,d2.y*1.)-vec2(0.,-.07))-.1;",
"     float arc=1.-smoothstep(.012,.024,abs(a));arc*=step(-.04,d2.y);alb=mix(alb,vec3(.07),arc*step(.5,uFace.y));}}",
/* mouth */
"   vec2 mc=vec2(uFace.z*.06,-.3);vec2 mp=f-mc;",
"   float mo=uMouth.x;",
"   float sm=abs(length(mp-vec2(0.,.12))-.12);float smile=(1.-smoothstep(.011,.022,sm))*step(mp.y,.06)*step(abs(mp.x),.095)*(1.-smoothstep(.05,.2,mo));",
"   alb=mix(alb,vec3(.22,.13,.11),smile);",
"   float om=ell(mp,vec2(0.,-.015),vec2(.07+.02*mo,.015+.065*mo));",
"   float inside=1.-smoothstep(.85,1.,om);float tg=1.-smoothstep(.5,1.,ell(mp,vec2(0.,-.05*mo-.02),vec2(.05,.03*mo+.005)));",
"   alb=mix(alb,mix(vec3(.33,.12,.12),vec3(.93,.45,.45),tg),inside*smoothstep(.04,.12,mo));",
"   if(uFace.x<.4&&uFace.y<.5){float cl=1.-uFace.x/.4;for(int s=0;s<2;s++){vec2 d2=f-vec2(s==0?-.28:.28,.03);float a=abs(length(d2-vec2(0.,.12))-.12);float ln=(1.-smoothstep(.014,.026,a))*step(d2.y,.0)*step(abs(d2.x),.1);alb=mix(alb,vec3(.08),ln*cl);}}",
"   spec=.06;",
"  }else{alb=vec3(.035,.03,.035);spec=1.3;sh=90.;}",
"  float dif=clamp((dot(n,L)+.35)/1.35,0.,1.);float dif2=clamp(dot(n,L2),0.,1.);",
"  float occ=ao(p,n);vec3 v=-rd;float fr=pow(1.-clamp(dot(n,v),0.,1.),2.5);",
"  vec3 lin=vec3(1.,.96,.9)*dif*1.05+vec3(.55,.62,.75)*dif2*.35+vec3(.45,.42,.4)*occ;",
"  vec3 c=r.y>1.5&&r.y<2.5?alb*mix(vec3(.88,.72,.66),vec3(1.),dif)*(lin*.55+.42):alb*mix(furS*.92,vec3(1.),dif)*lin*.97;",
"  c*=mix(.72,1.,occ);",
"  if(r.y<1.5)c+=vec3(1.,.95,.85)*fr*.42*occ;else if(r.y<2.5)c+=vec3(1.,.9,.85)*fr*.12;",
"  vec3 hv=normalize(L+v);c+=spec*pow(clamp(dot(n,hv),0.,1.),sh)*vec3(1.);",
"  if(r.y>2.5){c+=vec3(.9)*pow(clamp(dot(n,normalize(vec3(-.3,.5,1.))),0.,1.),220.)*1.4;}",
"  col=vec4(pow(c,vec3(.95)),1.);",
" }else if(minD<.09){",
/* fluffy edge: fine strands just outside the silhouette */
"  vec3 p=ro+rd*tMin;vec3 q=toBody(p);float s=vn(q*70.)*.7+vn(q*140.)*.3;",
"  float a=smoothstep(.09,0.,minD)*smoothstep(.3,.75,s+.38-minD*5.);",
"  vec3 c=fur*vec3(.98,.95,.9)*.9;a*=.85;col=vec4(c*a,a);",
" }",
/* contact shadow on the floor */
" if(uHeadOnly<.5&&col.a<1.){float tp=(-2.5-ro.y)/rd.y;if(tp>0.){vec3 gp=ro+rd*tp;float lift=max(uRootT.y,0.);",
"   float sd=length(vec2(gp.x-uRootT.x,(gp.z)*1.2))/(1.1+lift*.4);float sa=(1.-smoothstep(.3,1.,sd))*.32/(1.+lift*1.5);",
"   col=vec4(col.rgb,col.a)+vec4(0.,0.,0.,sa*(1.-col.a));}}",
" gl_FragColor=col;",
"}"].join("\n");

  function m3(rx,ry,rz){ /* R = Ry*Rx*Rz ; returns inverse (transpose) column-major */
    var cx=Math.cos(rx),sx=Math.sin(rx),cy=Math.cos(ry),sy=Math.sin(ry),cz=Math.cos(rz),sz=Math.sin(rz);
    function mul(a,b){var r=[];for(var i=0;i<3;i++)for(var j=0;j<3;j++){var s=0;for(var k=0;k<3;k++)s+=a[i*3+k]*b[k*3+j];r[i*3+j]=s;}return r;}
    var Rx=[1,0,0,0,cx,-sx,0,sx,cx],Ry=[cy,0,sy,0,1,0,-sy,0,cy],Rz=[cz,-sz,0,sz,cz,0,0,0,1];
    var R=mul(Ry,mul(Rx,Rz)); /* row-major R; inverse=R^T ; column-major of R^T = row-major of R */
    return new Float32Array(R);
  }
  function rot(R,v){ /* R stored row-major(=inverse col-major); apply forward rotation: R^T^T... use rows */
    return [R[0]*v[0]+R[1]*v[1]+R[2]*v[2],R[3]*v[0]+R[4]*v[1]+R[5]*v[2],R[6]*v[0]+R[7]*v[1]+R[8]*v[2]];
  }

  var KEYS=["x","y","rz","ry","sq","nod","tilt","turn","aLs","aLe","aLf","aRs","aRe","aRf","lL","lR","eo","hap","lx","ly","mo","chin"];
  function make(canvas,opt){
    opt=opt||{};var headOnly=opt.mode==="head";
    var gl=canvas.getContext("webgl",{premultipliedAlpha:true,alpha:true,antialias:false,preserveDrawingBuffer:!!opt.keep});
    if(!gl)return null;
    function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){throw new Error(gl.getShaderInfoLog(o));}return o;}
    var pr=gl.createProgram();
    try{gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));}catch(e){console.warn("Farida3D",e);return null;}
    gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;
    gl.useProgram(pr);
    var buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    var al=gl.getAttribLocation(pr,"a");gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
    var U={};["uRes","uRootInv","uRootT","uSq","uHeadInv","uHeadC","uSL","uEL","uHL","uSR","uER","uHR","uFL","uFR","uFace","uMouth","uCam","uT","uHeadOnly"].forEach(function(n){U[n]=gl.getUniformLocation(pr,n);});
    gl.clearColor(0,0,0,0);

    var P={},T0=performance.now(),last=T0,raf=0,running=false,src=opt.src||canvas;
    var base={x:0,y:0,rz:0,ry:0,sq:1,nod:0,tilt:0,turn:0,aLs:.28,aLe:.35,aLf:.1,aRs:.28,aRe:.35,aRf:.1,lL:0,lR:0,eo:1,hap:0,lx:0,ly:0,mo:0,chin:0};
    KEYS.forEach(function(k){P[k]=base[k];});
    var mem={state:"",act:"",tS:0,tA:0,blinkUntil:0,look:[0,0],lookT:0,mouthN:0};

    function targets(t){
      var cl=src.classList,g={};KEYS.forEach(function(k){g[k]=base[k];});
      var st=cl.contains("fd-talk")?"talk":cl.contains("fd-listen")?"listen":cl.contains("fd-think")?"think":cl.contains("fd-happy")?"happy":"idle";
      var act="";for(var i=0;i<cl.length;i++){var c=cl[i];if(/^fd-a-|^fd-act-/.test(c)){act=c;break;}}
      if(cl.contains("fd-has")&&!act)act="has";
      if(st!==mem.state){mem.state=st;mem.tS=t;}
      if(act!==mem.act){mem.act=act;mem.tA=t;}
      var ts=t-mem.tS,ta=t-mem.tA,br=Math.sin(t*1.75);
      /* idle: breathing + soft sway + wandering eyes */
      g.sq=1+.018*br;g.rz=.035*Math.sin(t*.9);g.tilt=.05*Math.sin(t*.7+1);g.aLs=.3+.04*br;g.aRs=.3+.04*br;g.aLe=.35;g.aRe=.35;
      if(t>mem.lookT){mem.lookT=t+1.5+Math.random()*2.5;mem.look=Math.random()<.4?[0,0]:[(Math.random()*2-1)*.8,(Math.random()*2-1)*.5];}
      g.lx=mem.look[0];g.ly=mem.look[1];g.turn=mem.look[0]*.12;
      if(st==="talk"||act==="fd-a-dance"){
        var b=t*Math.PI*2/1.1,s=Math.sin(b),bt=Math.abs(Math.sin(b));
        g.x=.16*s;g.rz=-.11*s;g.y=.12*bt;g.sq=1-.05*(1-bt)+.02;g.tilt=.13*s;g.nod=-.05*bt;
        g.aLs=1.25+.25*Math.max(0,-s);g.aLe=1.75-.3*Math.max(0,s);g.aLf=.35;
        g.aRs=1.25+.25*Math.max(0,s);g.aRe=1.75-.3*Math.max(0,-s);g.aRf=.35;
        g.lL=.28*Math.max(0,Math.sin(b+Math.PI/2));g.lR=.28*Math.max(0,-Math.sin(b+Math.PI/2));
        g.lx=0;g.ly=.15;g.turn=.08*s;
        if(st==="talk"){mem.mouthN+=( .2+.8*Math.abs(Math.sin(t*9.3)*Math.sin(t*5.1+1))-mem.mouthN)*.5;g.mo=mem.mouthN;}
      }else if(st==="listen"){
        g.tilt=.2;g.nod=.06+.05*Math.sin(t*3.6);g.aRs=.55;g.aRe=2.45;g.aRf=.55;g.lx=-.2;g.ly=.2;g.eo=1.12;g.rz=-.04;
      }else if(st==="think"){
        g.tilt=-.14;g.lx=.7;g.ly=.8;g.aLs=.35;g.aLe=2.75;g.aLf=.75;g.chin=1;g.nod=-.08;g.rz=.03*Math.sin(t*1.2);
      }else if(st==="happy"){
        var j=Math.max(0,Math.sin(Math.min(ts/.6,1)*Math.PI));g.y=.55*j;g.sq=1+.08*j-(ts<.12?.08:0);
        g.aLs=2.25;g.aRs=2.25;g.aLe=.45;g.aRe=.45;g.aLf=.4;g.aRf=.4;g.hap=1;g.mo=.35;g.lL=.2*j;g.lR=.2*j;
      }
      if(act==="fd-a-wave"){g.aRs=2.05;g.aRe=.75+.45*Math.sin(ta*12);g.aRf=.5;g.tilt=.12;g.mo=.2;g.lx=.2;}
      else if(act==="fd-a-hop"||act==="fd-act-hop"){var hp=Math.abs(Math.sin(Math.min(ta/1.3,1)*Math.PI*2));g.y=.45*hp;g.sq=1+.06*hp;g.aLs=1;g.aRs=1;}
      else if(act==="fd-a-lookl"){g.turn=-.5;g.lx=-.9;g.tilt=-.08;}
      else if(act==="fd-a-lookr"){g.turn=.5;g.lx=.9;g.tilt=.08;}
      else if(act==="fd-a-wiggle"||act==="fd-act-wiggle"){g.rz=.18*Math.sin(ta*16)*Math.max(0,1-ta/.9);g.tilt=-g.rz;}
      else if(act==="fd-a-spin"){g.ry=Math.PI*2*Math.min(ta/.85,1);}
      else if(act==="fd-a-stretch"){var sp=Math.sin(Math.min(ta/1.4,1)*Math.PI);g.aLs=2.9*sp+.3;g.aRs=2.9*sp+.3;g.aLe=.1;g.aRe=.1;g.sq=1+.08*sp;g.hap=sp;g.mo=.25*sp;g.nod=-.15*sp;}
      else if(act==="fd-act-peek"){g.nod=-.2*Math.sin(Math.min(ta/1.1,1)*Math.PI);g.eo=1.2;}
      else if(act==="has"){var hb=t*Math.PI*2;g.y=.12*Math.abs(Math.sin(hb));g.tilt=.18*Math.sin(hb*.5);g.eo=1.15;g.mo=.25;}
      /* blink */
      if(cl.contains("fd-blink")||t<mem.blinkUntil)g.eo=0.05;
      if(cl.contains("fd-wink"))g.eo=.5;
      if(!opt.src&&t>mem.lookT-1&&Math.random()<.004)mem.blinkUntil=t+.12;
      return g;
    }
    function draw(t,dt){
      var g=targets(t);
      for(var i=0;i<KEYS.length;i++){var k=KEYS[i];var sp=(k==="eo")?28:(k==="mo"?22:(k==="ry"?30:9));
        if(k==="ry"&&Math.abs(g.ry-P.ry)>3){P.ry=g.ry;continue;}
        P[k]+=(g[k]-P[k])*(1-Math.exp(-dt*sp));}
      if(mem.act!=="fd-a-spin"&&P.ry>Math.PI*1.5){P.ry=0;}
      var w=canvas.width,h=canvas.height;gl.viewport(0,0,w,h);
      gl.uniform2f(U.uRes,w,h);
      gl.uniformMatrix3fv(U.uRootInv,false,m3(0,P.ry,P.rz));
      gl.uniform3f(U.uRootT,P.x,P.y,0);gl.uniform1f(U.uSq,P.sq);
      gl.uniformMatrix3fv(U.uHeadInv,false,m3(P.nod,P.turn,P.tilt));
      gl.uniform3f(U.uHeadC,0,.32,0);
      function arm(side,s,e,f){
        var S=[side*.7,-.82,.05];
        var u=[side*Math.sin(s),-Math.cos(s),0];u=[u[0]*Math.cos(f),u[1]*Math.cos(f)+0,Math.sin(f)*.9];
        var n=Math.hypot(u[0],u[1],u[2]);u=[u[0]/n,u[1]/n,u[2]/n];
        var E=[S[0]+u[0]*.5,S[1]+u[1]*.5,S[2]+u[2]*.5];
        var a2=s+e;var v=[side*Math.sin(a2),-Math.cos(a2),Math.sin(f)*.6];n=Math.hypot(v[0],v[1],v[2]);v=[v[0]/n,v[1]/n,v[2]/n];
        var H=[E[0]+v[0]*.46,E[1]+v[1]*.46,E[2]+v[2]*.46];
        return [S,E,H];
      }
      var L=arm(-1,P.aLs,P.aLe,P.aLf),R=arm(1,P.aRs,P.aRe,P.aRf);
      if(P.chin>.01){var hc=[-.1,-.3,.82];var k2=Math.min(P.chin,1);L[2]=[L[2][0]+(hc[0]-L[2][0])*k2,L[2][1]+(hc[1]-L[2][1])*k2,L[2][2]+(hc[2]-L[2][2])*k2];}
      gl.uniform3fv(U.uSL,L[0]);gl.uniform3fv(U.uEL,L[1]);gl.uniform3fv(U.uHL,L[2]);
      gl.uniform3fv(U.uSR,R[0]);gl.uniform3fv(U.uER,R[1]);gl.uniform3fv(U.uHR,R[2]);
      gl.uniform3f(U.uFL,-.4,-2.28+P.lL,.12*P.lL/.28);gl.uniform3f(U.uFR,.4,-2.28+P.lR,.12*P.lR/.28);
      gl.uniform4f(U.uFace,Math.min(P.eo,1.15),Math.min(P.hap,1),P.lx*.6,P.ly*.6);
      gl.uniform4f(U.uMouth,Math.max(P.mo,0),0,0,0);
      if(headOnly)gl.uniform4f(U.uCam,.2,7.2,5.6,.25);else gl.uniform4f(U.uCam,-.5,9.5,3.35,-.5);
      gl.uniform1f(U.uT,t);gl.uniform1f(U.uHeadOnly,headOnly?1:0);
      gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);
    }
    function size(){
      var r=canvas.getBoundingClientRect();if(!r.width)return false;
      var dpr=Math.min(window.devicePixelRatio||1,opt.maxDpr||2)*Q;
      var w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}return true;
    }
    var frameMs=opt.fps?1000/opt.fps:0,acc=0;
    var Q=1,fa=0,fn=0;
    function adapt(ms){if(!opt.adapt)return;fa+=ms;fn++;if(fn>=40){var av=fa/fn;fa=0;fn=0;
      if(av>24&&Q>.5)Q=Math.max(.5,Q*.82);else if(av<17.5&&Q<1)Q=Math.min(1,Q*1.08);}}
    function loop(now){
      if(!running)return;raf=requestAnimationFrame(loop);
      var dt=Math.min((now-last)/1000,.1);if(!frameMs&&!document.hidden)adapt(now-last);
      if(frameMs){acc+=now-last;last=now;if(acc<frameMs)return;dt=Math.min(acc/1000,.1);acc=0;}else last=now;
      if(document.hidden||!size())return;
      draw((now-T0)/1000,dt);
    }
    return {
      start:function(){if(running)return;running=true;last=performance.now();raf=requestAnimationFrame(loop);},
      stop:function(){running=false;cancelAnimationFrame(raf);},
      render:function(t,dt,cls){if(cls)src={classList:cls};size();draw(t,dt);},
      snap:function(w,h){var ow=canvas.width,oh=canvas.height;canvas.width=w;canvas.height=h;draw((performance.now()-T0)/1000,1);var u=canvas.toDataURL("image/png");canvas.width=ow;canvas.height=oh;return u;},
      pose:P
    };
  }
  window.Farida3D={make:make};
})();

/* فريدة — الشخصية الصوتية (الراس اللي برا + المسرح في نص الشاشة). v3 — 3D */
(function(){
  if(typeof asLS!=="function"||document.getElementById("fdHead"))return;

  /* ---------- الرسمة ---------- */
  function svg(p,full){
    var vb=full?"0 0 200 272":"22 2 156 156";
    return '<svg viewBox="'+vb+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+
    '<defs>'+
      '<filter id="'+p+'fur" x="-15%" y="-15%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G" result="d"/>'+
        '<feTurbulence type="fractalNoise" baseFrequency="1.7" numOctaves="1" seed="2" result="t"/><feColorMatrix in="t" type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.28  0 0 0 0.22 0" result="tc"/><feComposite in="tc" in2="d" operator="in" result="tx"/><feMerge><feMergeNode in="d"/><feMergeNode in="tx"/></feMerge></filter>'+
      '<radialGradient id="'+p+'g" cx="42%" cy="28%" r="80%"><stop offset="0" stop-color="#f4ead8"/><stop offset=".55" stop-color="#e6d6bb"/><stop offset="1" stop-color="#cdb895"/></radialGradient>'+
      '<radialGradient id="'+p+'f" cx="50%" cy="38%" r="70%"><stop offset="0" stop-color="#fcf1e4"/><stop offset="1" stop-color="#f0d9c0"/></radialGradient>'+
      '<filter id="'+p+'bl"><feGaussianBlur stdDeviation="3"/></filter>'+
      '<filter id="'+p+'sh"><feGaussianBlur stdDeviation="4"/></filter>'+
    '</defs>'+
    (full?'<ellipse class="fd-shadow" cx="100" cy="262" rx="62" ry="7" fill="#000" opacity=".16" filter="url(#'+p+'sh)"/>':'')+
    (full?'<g class="fd-body" filter="url(#'+p+'fur)" fill="url(#'+p+'g)">'+
      '<g class="fd-leg fd-leg-l"><ellipse cx="77" cy="246" rx="21" ry="17"/></g><g class="fd-leg fd-leg-r"><ellipse cx="123" cy="246" rx="21" ry="17"/></g>'+
      '<path d="M100 62C152 62 174 112 174 168C174 222 146 252 100 252C54 252 26 222 26 168C26 112 48 62 100 62Z"/>'+
      '<g class="fd-arm fd-arm-l"><rect x="19" y="120" width="28" height="58" rx="14"/><g class="fd-fore fd-fore-l"><rect x="19" y="158" width="28" height="60" rx="14"/></g></g>'+
      '<g class="fd-arm fd-arm-r"><rect x="153" y="120" width="28" height="58" rx="14"/><g class="fd-fore fd-fore-r"><rect x="153" y="158" width="28" height="60" rx="14"/></g></g>'+
    '</g>':'')+
    '<g class="fd-headg">'+
      '<path filter="url(#'+p+'fur)" fill="url(#'+p+'g)" d="M100 8C151 8 174 44 174 88C174 132 142 154 100 154C58 154 26 132 26 88C26 44 49 8 100 8Z"/>'+
      '<rect x="55" y="48" width="90" height="80" rx="40" fill="url(#'+p+'f)"/>'+
      '<rect x="55" y="48" width="90" height="80" rx="40" fill="none" stroke="#c9b08e" stroke-opacity=".35" stroke-width="2"/>'+
      '<ellipse cx="70" cy="104" rx="10" ry="6" fill="#f1a39b" opacity=".55" filter="url(#'+p+'bl)"/>'+
      '<ellipse cx="130" cy="104" rx="10" ry="6" fill="#f1a39b" opacity=".55" filter="url(#'+p+'bl)"/>'+
      '<g class="fd-eyes"><g class="fd-eye"><ellipse cx="83" cy="86" rx="6.2" ry="6.8" fill="#121212"/><circle cx="85.2" cy="83.6" r="1.9" fill="#fff"/></g>'+
        '<g class="fd-eye"><ellipse cx="117" cy="86" rx="6.2" ry="6.8" fill="#121212"/><circle cx="119.2" cy="83.6" r="1.9" fill="#fff"/></g></g>'+
      '<g class="fd-heyes"><path d="M77 88Q83 80 89 88" fill="none" stroke="#121212" stroke-width="3" stroke-linecap="round"/><path d="M111 88Q117 80 123 88" fill="none" stroke="#121212" stroke-width="3" stroke-linecap="round"/></g>'+
      '<path class="fd-smile" d="M93 103Q100 110 107 103" fill="none" stroke="#2b2320" stroke-width="2.4" stroke-linecap="round"/>'+
      '<ellipse class="fd-mouth" cx="100" cy="106" rx="5.5" ry="4.5" fill="#5a2f2a"/>'+
    '</g></svg>';
  }

  /* ---------- الستايل ---------- */
  var V="view-box";
  var css=
  '#asstFab{display:none!important}'+
  '#fdHead{position:fixed;inset-inline-end:14px;bottom:calc(70px + env(safe-area-inset-bottom,0px));width:68px;height:68px;border:none;padding:0;border-radius:50%;background:radial-gradient(circle at 50% 60%,rgba(255,250,240,.95),rgba(240,228,206,.9));box-shadow:0 8px 22px rgba(60,40,10,.28),0 0 0 3px rgba(255,255,255,.6);z-index:1300;cursor:pointer;-webkit-tap-highlight-color:transparent;animation:fdBob 3.4s ease-in-out infinite;transition:transform .2s}'+
  '#fdHead svg{width:100%;height:100%;display:block;overflow:visible}'+
  '#fdHead:active{transform:scale(.92)}'+
  'body.fd-panel #fdHead,body.fd-stage #fdHead{display:none}'+
  'body.fd-panel .fd-hbub{display:none!important}'+
  '@keyframes fdBob{0%,100%{translate:0 0;rotate:-3deg}50%{translate:0 -4px;rotate:3deg}}'+
  '#fdHead.fd-act-hop{animation:fdHHop .7s cubic-bezier(.3,1.6,.5,1)}'+
  '@keyframes fdHHop{0%{translate:0 0}35%{translate:0 -16px;scale:.95 1.08}70%{translate:0 0;scale:1.08 .92}100%{scale:1 1}}'+
  '#fdHead.fd-act-wiggle{animation:fdHWig .8s ease-in-out}'+
  '@keyframes fdHWig{0%,100%{rotate:0deg}20%{rotate:-14deg}40%{rotate:12deg}60%{rotate:-8deg}80%{rotate:5deg}}'+
  '#fdHead.fd-act-peek{animation:fdHPeek 1.1s ease-in-out}'+
  '@keyframes fdHPeek{0%,100%{scale:1}30%{scale:1.18}60%{scale:.96}}'+
  '#fdHead.fd-wink .fd-eye:last-child{transform:scaleY(.08)}'+
  '#fdHead .fd-eye{transform-box:fill-box;transform-origin:center;transition:transform .1s}'+
  '#fdHead.fd-has{animation:fdHHas 1s ease-in-out infinite}'+
  '@keyframes fdHHas{0%,100%{translate:0 0;rotate:0deg}25%{translate:0 -9px;rotate:-8deg}50%{translate:0 0}75%{translate:0 -6px;rotate:8deg}}'+
  '#fdHead.fd-has::after{content:"";position:absolute;top:2px;inset-inline-end:2px;width:14px;height:14px;border-radius:50%;background:#ff4d6d;border:2px solid #fff}'+
  '.fd-hbub{position:fixed;inset-inline-end:90px;bottom:calc(92px + env(safe-area-inset-bottom,0px));max-width:min(62vw,250px);background:#fff;color:#4a3a2c;font:700 13.5px/1.5 inherit;padding:10px 14px;border-radius:18px;box-shadow:0 8px 24px rgba(60,40,10,.2);z-index:1300;cursor:pointer;display:none;animation:fdPop .45s cubic-bezier(.3,1.6,.5,1)}'+
  '.fd-hbub.on{display:block}'+
  '@keyframes fdPop{from{transform:scale(.3);opacity:0}to{transform:scale(1);opacity:1}}'+
  '.fd-eyes,.fd-heyes{transform-box:fill-box;transform-origin:center;transition:transform .09s,opacity .15s}'+
  '.fd-blink .fd-eyes{transform:scaleY(.08)}'+
  '.fd-heyes{opacity:0}'+
  '.fd-mouth{opacity:0;transform-box:fill-box;transform-origin:center}'+
  '#fdStage{position:fixed;inset:0;z-index:1500;display:none;overflow:hidden}'+
  '#fdStage.on{display:block}'+
  '.fd-bg{position:absolute;inset:0;background:rgba(40,30,18,.28);backdrop-filter:blur(16px) saturate(1.1);-webkit-backdrop-filter:blur(16px) saturate(1.1);opacity:0;transition:opacity .4s}'+
  '#fdStage.open .fd-bg{opacity:1}'+
  '.fd-wrap{position:absolute;left:50%;top:45%;width:min(60vw,290px);aspect-ratio:200/272;translate:-50% -50%;cursor:pointer;-webkit-tap-highlight-color:transparent}'+
  '.fd-char{width:100%;height:100%}'+
  '.fd-char svg{width:100%;height:100%;overflow:visible;display:block;transform-origin:50% 95%}'+
  '.fd-body,.fd-headg,.fd-arm,.fd-fore,.fd-leg{transform-box:view-box}'+
  '.fd-body{transform-origin:100px 120px}'+
  '.fd-headg{transform-origin:100px 150px;transition:transform .35s}'+
  '.fd-arm-l{transform-origin:33px 132px}.fd-arm-r{transform-origin:167px 132px}'+
  '.fd-fore-l{transform-origin:33px 170px}.fd-fore-r{transform-origin:167px 170px}'+
  '.fd-leg-l{transform-origin:77px 236px}.fd-leg-r{transform-origin:123px 236px}'+
  '.fd-arm,.fd-fore,.fd-leg{transition:transform .35s cubic-bezier(.3,1.4,.5,1)}'+
  /* idle */
  '.fd-idle .fd-char svg{animation:fdBreath 3.6s ease-in-out infinite}'+
  '.fd-idle .fd-arm-l{animation:fdSwayL 3.6s ease-in-out infinite}.fd-idle .fd-arm-r{animation:fdSwayR 3.6s ease-in-out infinite}'+
  '@keyframes fdBreath{0%,100%{transform:scale(1,1)}50%{transform:scale(1.012,1.03)}}'+
  '@keyframes fdSwayL{0%,100%{transform:rotate(0)}50%{transform:rotate(5deg)}}'+
  '@keyframes fdSwayR{0%,100%{transform:rotate(0)}50%{transform:rotate(-5deg)}}'+
  /* dance while talking (like the reference video) */
  '.fd-talk .fd-char svg{animation:fdDance 1.1s ease-in-out infinite}'+
  '@keyframes fdDance{0%,100%{transform:rotate(-6deg) translate(-6px,0) scale(1,1)}25%{transform:rotate(0) translate(0,-7px) scale(.98,1.03)}50%{transform:rotate(6deg) translate(6px,0) scale(1,1)}75%{transform:rotate(0) translate(0,-7px) scale(.98,1.03)}}'+
  '.fd-talk .fd-arm-l{animation:fdDArmL 1.1s ease-in-out infinite}.fd-talk .fd-fore-l{animation:fdDForeL 1.1s ease-in-out infinite}'+
  '.fd-talk .fd-arm-r{animation:fdDArmR 1.1s ease-in-out infinite}.fd-talk .fd-fore-r{animation:fdDForeR 1.1s ease-in-out infinite}'+
  '@keyframes fdDArmL{0%,100%{transform:rotate(38deg)}50%{transform:rotate(-8deg)}}'+
  '@keyframes fdDForeL{0%,100%{transform:rotate(-135deg)}50%{transform:rotate(-85deg)}}'+
  '@keyframes fdDArmR{0%,100%{transform:rotate(8deg)}50%{transform:rotate(-38deg)}}'+
  '@keyframes fdDForeR{0%,100%{transform:rotate(85deg)}50%{transform:rotate(135deg)}}'+
  '.fd-talk .fd-leg-l{animation:fdLegL 1.1s ease-in-out infinite}.fd-talk .fd-leg-r{animation:fdLegR 1.1s ease-in-out infinite}'+
  '@keyframes fdLegL{0%,40%,100%{transform:none}20%{transform:translate(-3px,-10px) rotate(14deg)}}'+
  '@keyframes fdLegR{0%,50%,90%,100%{transform:none}70%{transform:translate(3px,-10px) rotate(-14deg)}}'+
  '.fd-talk .fd-headg{animation:fdHeadBop .55s ease-in-out infinite alternate}'+
  '@keyframes fdHeadBop{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}'+
  '.fd-talk .fd-smile{opacity:0}.fd-talk .fd-mouth{opacity:1;animation:fdMouth .2s ease-in-out infinite alternate}'+
  '@keyframes fdMouth{from{transform:scaleY(.35)}to{transform:scaleY(1.1)}}'+
  /* listening: hands together in front, lean in */
  '.fd-listen .fd-headg{transform:rotate(8deg)}'+
  '.fd-listen .fd-arm-l{transform:rotate(6deg)}.fd-listen .fd-fore-l{transform:rotate(-95deg)}'+
  '.fd-listen .fd-arm-r{transform:rotate(-6deg)}.fd-listen .fd-fore-r{transform:rotate(95deg)}'+
  '.fd-listen .fd-char svg{animation:fdNod 1.6s ease-in-out infinite}'+
  '@keyframes fdNod{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px) rotate(1.5deg)}}'+
  /* thinking: hand on chin */
  '.fd-think .fd-headg{transform:rotate(-9deg)}.fd-think .fd-eyes{translate:2px -3px}'+
  '.fd-think .fd-arm-r{transform:rotate(-12deg)}.fd-think .fd-fore-r{transform:rotate(155deg)}'+
  '.fd-think .fd-char svg{animation:fdBreath 2.2s ease-in-out infinite}'+
  /* happy */
  '.fd-happy .fd-eyes{opacity:0}.fd-happy .fd-heyes{opacity:1}'+
  '.fd-happy .fd-char svg{animation:fdJump .7s cubic-bezier(.3,1.6,.5,1) 1}'+
  '.fd-happy .fd-arm-l{transform:rotate(130deg)}.fd-happy .fd-arm-r{transform:rotate(-130deg)}'+
  '@keyframes fdJump{0%{transform:translateY(0)}40%{transform:translateY(-22px) scale(.97,1.05)}75%{transform:translateY(0) scale(1.05,.95)}100%{transform:none}}'+
  /* random idle actions */
  '.fd-a-wave .fd-arm-r{animation:none!important;transform:rotate(-150deg)}.fd-a-wave .fd-fore-r{animation:fdWave .35s ease-in-out infinite alternate}'+
  '@keyframes fdWave{from{transform:rotate(-30deg)}to{transform:rotate(25deg)}}'+
  '.fd-a-hop .fd-char svg{animation:fdJump .7s cubic-bezier(.3,1.6,.5,1) 2!important}'+
  '.fd-a-lookl .fd-eyes{translate:-5px 0}.fd-a-lookr .fd-eyes{translate:5px 0}'+
  '.fd-a-lookl .fd-headg{transform:rotate(-6deg)}.fd-a-lookr .fd-headg{transform:rotate(6deg)}'+
  '.fd-a-wiggle .fd-char svg{animation:fdWig .9s ease-in-out!important}'+
  '@keyframes fdWig{0%,100%{transform:none}20%{transform:rotate(-8deg) scale(1.03,.97)}40%{transform:rotate(7deg) scale(.97,1.03)}60%{transform:rotate(-5deg)}80%{transform:rotate(3deg)}}'+
  '.fd-a-spin .fd-char svg{animation:fdSpin .8s ease-in-out!important}'+
  '@keyframes fdSpin{0%{transform:scaleX(1)}25%{transform:scaleX(-1) translateY(-10px)}50%{transform:scaleX(1)}75%{transform:scaleX(-1) translateY(-6px)}100%{transform:scaleX(1)}}'+
  '.fd-a-dance .fd-char svg{animation:fdDance 1.1s ease-in-out 2!important}'+
  '.fd-a-dance .fd-arm-l{animation:fdDArmL 1.1s ease-in-out 2!important}.fd-a-dance .fd-fore-l{animation:fdDForeL 1.1s ease-in-out 2}'+
  '.fd-a-dance .fd-arm-r{animation:fdDArmR 1.1s ease-in-out 2!important}.fd-a-dance .fd-fore-r{animation:fdDForeR 1.1s ease-in-out 2}'+
  '.fd-a-dance .fd-leg-l{animation:fdLegL 1.1s ease-in-out 2}.fd-a-dance .fd-leg-r{animation:fdLegR 1.1s ease-in-out 2}'+
  '.fd-a-stretch .fd-arm-l{animation:none!important;transform:rotate(160deg)}.fd-a-stretch .fd-arm-r{animation:none!important;transform:rotate(-160deg)}'+
  '.fd-a-stretch .fd-char svg{animation:fdStretch 1.4s ease-in-out!important}'+
  '@keyframes fdStretch{0%,100%{transform:none}50%{transform:scale(.96,1.07)}}'+
  /* particles */
  '.fd-fx{position:absolute;inset:0;pointer-events:none}'+
  '.fd-p{position:absolute;font-size:22px;line-height:1;animation:fdFloat 1.8s ease-out forwards;opacity:0}'+
  '@keyframes fdFloat{0%{opacity:0;transform:translate(0,0) scale(.5) rotate(0)}15%{opacity:1}100%{opacity:0;transform:translate(var(--dx),-120px) scale(1.15) rotate(var(--rt))}}'+
  '.fd-ring{position:absolute;left:50%;bottom:-2%;width:70%;height:12%;translate:-50% 0;border-radius:50%;border:3px solid rgba(255,140,170,0);pointer-events:none}'+
  '.fd-listen .fd-ring{animation:fdRing 1.2s ease-out infinite}'+
  '@keyframes fdRing{0%{border-color:rgba(255,120,160,.75);scale:.7}100%{border-color:rgba(255,120,160,0);scale:1.35}}'+
  '.fd-dots{position:absolute;left:66%;top:-4%;display:none;gap:5px;background:#fff;border-radius:16px;padding:8px 11px;box-shadow:0 6px 16px rgba(0,0,0,.15)}'+
  '.fd-think .fd-dots{display:flex}'+
  '.fd-dots i{width:7px;height:7px;border-radius:50%;background:#c8a98a;animation:fdDot 1s infinite}'+
  '.fd-dots i:nth-child(2){animation-delay:.15s}.fd-dots i:nth-child(3){animation-delay:.3s}'+
  '@keyframes fdDot{0%,100%{translate:0 0;opacity:.5}50%{translate:0 -5px;opacity:1}}'+
  '.fd-cap{position:absolute;left:50%;top:calc(45% + min(41vw,197px) + 14px);translate:-50% 0;max-width:86vw;text-align:center;font:700 15px/1.5 inherit;color:#fff;background:rgba(0,0,0,.28);padding:9px 16px;border-radius:999px;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;transition:opacity .3s}'+
  '#fdStage.open .fd-cap{opacity:1}'+
  '.fd-x{position:absolute;top:calc(14px + env(safe-area-inset-top,0px));inset-inline-start:14px;width:44px;height:44px;border-radius:50%;border:none;background:rgba(255,255,255,.75);font-size:22px;color:#5b4a3a;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.15);opacity:0;transition:opacity .3s}'+
  '#fdStage.open .fd-x{opacity:1}'+
  '@media (prefers-reduced-motion:reduce){.fd-char svg,.fd-arm,.fd-fore,.fd-leg,.fd-headg,#fdHead{animation-duration:.01s!important;animation-iteration-count:1!important}}';
  css+='.fd-cv{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}#fdHead.fd-3d>svg,#fdStage.fd-3d .fd-char>svg{display:none}#fdHead{overflow:visible}.fd-char{position:relative;transform-origin:50% 92%}';
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

  /* ---------- العناصر ---------- */
  var head=document.createElement("button");
  head.id="fdHead";head.type="button";head.setAttribute("aria-label","فريدة");head.title="فريدة";
  head.innerHTML=svg("fh",false);
  document.body.appendChild(head);
  var hbub=document.createElement("div");hbub.className="fd-hbub";document.body.appendChild(hbub);

  var stage=document.createElement("div");stage.id="fdStage";
  stage.innerHTML='<div class="fd-bg"></div><button class="fd-x" type="button" aria-label="قفل">✕</button>'+
    '<div class="fd-wrap"><div class="fd-ring"></div><div class="fd-fx"></div><div class="fd-dots"><i></i><i></i><i></i></div><div class="fd-char">'+svg("fs",true)+'</div></div>'+
    '<div class="fd-cap">دوس عليّا واتكلم 🎤</div>';
  document.body.appendChild(stage);
  var wrap=stage.querySelector(".fd-wrap"),cap=stage.querySelector(".fd-cap"),fx=stage.querySelector(".fd-fx");
  var OPEN=false,CONVO=false,curState="",VAD=null,PEND=null;
  /* ---------- 3D ---------- */
  var R3H=null,R3S=null;
  try{if(window.Farida3D){
    var hc=document.createElement("canvas");hc.className="fd-cv";head.appendChild(hc);
    R3H=Farida3D.make(hc,{mode:"head",src:head,fps:30,maxDpr:2});
    if(R3H){head.classList.add("fd-3d");R3H.start();}else hc.remove();
    var scv=document.createElement("canvas");scv.className="fd-cv";stage.querySelector(".fd-char").appendChild(scv);
    R3S=Farida3D.make(scv,{src:stage,maxDpr:1.5,adapt:true});
    if(R3S)stage.classList.add("fd-3d");else scv.remove();
  }}catch(e){R3H=R3S=null;}

  /* ---------- رمش العين ---------- */
  function blinkLoop(el){
    (function tick(){
      setTimeout(function(){
        el.classList.add("fd-blink");
        setTimeout(function(){el.classList.remove("fd-blink");
          if(Math.random()<.25){setTimeout(function(){el.classList.add("fd-blink");setTimeout(function(){el.classList.remove("fd-blink");},110);},170);}
        },120);
        tick();
      },2200+Math.random()*3200);
    })();
  }
  blinkLoop(head);blinkLoop(stage);

  /* ---------- حركات عشوائية للراس اللي برا ---------- */
  (function headActs(){
    setTimeout(function(){
      if(!head.classList.contains("fd-has")&&!document.hidden){
        var a=["fd-act-hop","fd-act-wiggle","fd-act-peek","wink"][Math.floor(Math.random()*4)];
        if(a==="wink"){head.classList.add("fd-wink");setTimeout(function(){head.classList.remove("fd-wink");},350);}
        else{head.classList.add(a);setTimeout(function(){head.classList.remove(a);},1200);}
      }
      headActs();
    },7000+Math.random()*9000);
  })();

  /* ---------- مؤثرات (نوتات/قلوب/نجوم) ---------- */
  function puff(kind,n){
    var sets={notes:["♪","♫","♬","✦"],hearts:["💗","💖","✨","💕"],stars:["✨","⭐","✦","💫"]};
    var arr=sets[kind]||sets.stars;n=n||1;
    for(var i=0;i<n;i++){
      var e=document.createElement("span");e.className="fd-p";e.textContent=arr[Math.floor(Math.random()*arr.length)];
      e.style.left=(15+Math.random()*70)+"%";e.style.top=(10+Math.random()*30)+"%";
      e.style.setProperty("--dx",(Math.random()*80-40)+"px");e.style.setProperty("--rt",(Math.random()*60-30)+"deg");
      e.style.color=["#ff6f91","#b388ff","#ffb347","#4fc3f7"][Math.floor(Math.random()*4)];
      e.style.animationDelay=(i*0.12)+"s";
      fx.appendChild(e);(function(x){setTimeout(function(){x.remove();},2300+i*120);})(e);
    }
  }
  var NOTES=null;
  function notesOn(on){if(on&&!NOTES){NOTES=setInterval(function(){puff("notes",1);},650);}else if(!on&&NOTES){clearInterval(NOTES);NOTES=null;}}

  /* ---------- حركات عشوائية وهي واقفة ---------- */
  var ACTS=["fd-a-wave","fd-a-hop","fd-a-lookl","fd-a-lookr","fd-a-wiggle","fd-a-spin","fd-a-dance","fd-a-stretch"];
  var actT=null;
  function clearActs(){ACTS.forEach(function(c){stage.classList.remove(c);});}
  function idleLoop(){
    clearTimeout(actT);
    actT=setTimeout(function(){
      if(OPEN&&!curState){
        var a=ACTS[Math.floor(Math.random()*ACTS.length)];clearActs();stage.classList.add(a);
        if(a==="fd-a-dance")puff("notes",3);if(a==="fd-a-hop")puff("stars",2);
        setTimeout(function(){stage.classList.remove(a);},a==="fd-a-dance"?2300:1700);
      }
      if(OPEN)idleLoop();
    },3500+Math.random()*4000);
  }

  /* ---------- حالات الشخصية ---------- */
  function setCap(t){cap.textContent=t;}
  function setState(s){
    curState=s;clearActs();
    stage.classList.remove("fd-idle","fd-listen","fd-think","fd-talk","fd-happy");
    stage.classList.add(s?("fd-"+s):"fd-idle");
    notesOn(s==="talk");
    if(s==="happy")puff("hearts",4);
    if(s==="listen")setCap("بسمعك… 👂");
    else if(s==="think")setCap("ثانية واحدة…");
    else if(s==="talk")setCap("🎶");
    else if(!s)setCap(PEND?"دوس عليّا علشان أقولك 💬":(CONVO?"دوس عليّا لو عايز تتكلم 🎤":"دوس عليّا واتكلم 🎤"));
  }
  var _ava=window.asAvaSet;
  window.asAvaSet=function(s){
    var prev=curState;
    try{_ava.apply(this,arguments);}catch(e){}
    if(!OPEN)return;
    if(s==="talking")setState("talk");
    else if(s==="thinking")setState("think");
    else if(s==="happy"){setState("happy");}
    else if(!ASST.recording)setState("");
    if((prev==="talk")&&(s==="happy"||s==="")&&CONVO){setTimeout(function(){if(OPEN&&!ASST.recording&&!ASST.busy&&curState!=="talk")listen(true);},450);}
  };
  var _mic=window.asSetMic;
  window.asSetMic=function(on){try{_mic.apply(this,arguments);}catch(e){}if(OPEN){if(on)setState("listen");else if(curState==="listen")setState("");}};
  var _orb=window.asShowOrb;
  window.asShowOrb=function(){if(OPEN)return;return _orb.apply(this,arguments);};
  var _vo=window.asVoiceOn;
  window.asVoiceOn=function(){return OPEN||_vo();};
  var _add=window.asAdd;
  window.asAdd=function(role,text){
    var r=_add.apply(this,arguments);
    if(OPEN&&role==="a"&&/^[⚠🔑📴⏳🎤ℹ]/.test(String(text))){setCap(String(text).slice(0,120));CONVO=false;}
    return r;
  };

  /* ---------- رسالة عايزة تقولهالك (جوه الصفحة أو إشعار برا) ---------- */
  var ICON=null;
  function makeIcon(){
    return new Promise(function(res){
      if(ICON)return res(ICON);
      if(R3H){try{var u=R3H.snap(176,176),im=new Image();im.onload=function(){try{var c=document.createElement("canvas");c.width=c.height=192;var x=c.getContext("2d");x.fillStyle="#f3e7d3";x.beginPath();x.arc(96,96,96,0,7);x.fill();x.drawImage(im,8,8,176,176);ICON=c.toDataURL("image/png");}catch(e){}res(ICON);};im.onerror=function(){res(null);};im.src=u;return;}catch(e){}}
      try{
        var src=svg("fi",false).replace("<svg ",'<svg width="192" height="192" ');
        var img=new Image();
        img.onload=function(){try{var c=document.createElement("canvas");c.width=c.height=192;var x=c.getContext("2d");x.fillStyle="#f3e7d3";x.beginPath();x.arc(96,96,96,0,7);x.fill();x.drawImage(img,8,8,176,176);ICON=c.toDataURL("image/png");}catch(e){}res(ICON);};
        img.onerror=function(){res(null);};
        img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(src);
      }catch(e){res(null);}
    });
  }
  function setPending(t){PEND=t;try{localStorage.setItem("fd-pending",JSON.stringify({t:t,ts:Date.now()}));}catch(e){}}
  function clearPending(){PEND=null;head.classList.remove("fd-has");hbub.classList.remove("on");try{localStorage.removeItem("fd-pending");}catch(e){}}
  function showHeadMsg(t){
    head.classList.add("fd-has");
    var clean=String(t).replace(/[\u{1F000}-\u{1FAFF}\u2190-\u27BF\u2B00-\u2BFF]/gu,"").trim();
    hbub.textContent=clean.length>70?clean.slice(0,68)+"…":clean;hbub.classList.add("on");
  }
  function notify(t){
    if(!("Notification" in window)||Notification.permission!=="granted")return;
    var body=String(t).replace(/[\u{1F000}-\u{1FAFF}\u2190-\u27BF\u2B00-\u2BFF]/gu,"").trim();
    makeIcon().then(function(ic){
      var opt={body:body,tag:"farida",renotify:true,vibrate:[90,50,90,50,160],data:{text:t},icon:ic||undefined,badge:ic||undefined};
      if(navigator.serviceWorker&&navigator.serviceWorker.ready){
        navigator.serviceWorker.ready.then(function(reg){return reg.showNotification("فريدة 💬",opt);}).catch(function(){try{new Notification("فريدة 💬",opt);}catch(e){}});
      }else{try{new Notification("فريدة 💬",opt);}catch(e){}}
    });
  }
  window.asProactivePost=function(text){
    try{
      var isRem=String(text).indexOf("🔔")===0;
      _add.call(window,"a",text,null,!isRem);
      if(OPEN){asSpeak(text);return;}
      var pa=document.getElementById("asst");
      if(pa&&!pa.hidden&&!document.hidden){if(_vo())asSpeak(text);return;}
      setPending(text);
      if(document.hidden)notify(text);
      showHeadMsg(text);
    }catch(e){}
  };
  function sayPending(){var t=PEND;clearPending();if(t){setTimeout(function(){asSpeak(t);},250);return true;}return false;}

  /* ---------- كشف السكوت ---------- */
  function stopVAD(){if(VAD){clearInterval(VAD.t);try{VAD.ac.close();}catch(e){}VAD=null;}}
  function cancelRec(){
    try{if(ASST.mr&&ASST.mr.state!=="inactive"){ASST.mr.onstop=null;ASST.mr.stop();}}catch(e){}
    try{if(ASST.stream)ASST.stream.getTracks().forEach(function(t){t.stop();});}catch(e){}
    ASST.stream=null;ASST.chunks=[];ASST.recording=false;try{_mic(false);}catch(e){}
    if(OPEN)setState("");
  }
  function startVAD(auto){
    stopVAD();
    var tries=0;
    var wait=setInterval(function(){
      tries++;
      if(ASST.stream){clearInterval(wait);
        try{
          var AC=window.AudioContext||window.webkitAudioContext,ac=new AC();
          var srcn=ac.createMediaStreamSource(ASST.stream),an=ac.createAnalyser();an.fftSize=1024;srcn.connect(an);
          var buf=new Float32Array(an.fftSize),t0=Date.now(),floor=0.01,n=0,spoke=false,lastV=0;
          VAD={ac:ac,t:setInterval(function(){
            if(!ASST.recording){stopVAD();return;}
            an.getFloatTimeDomainData(buf);var s=0;for(var i=0;i<buf.length;i++)s+=buf[i]*buf[i];var rms=Math.sqrt(s/buf.length);
            var el=Date.now()-t0;
            if(el<450){floor=Math.max(floor,(floor*n+rms)/(n+1));n++;return;}
            var th=Math.max(0.018,floor*2.6);
            if(rms>th){spoke=true;lastV=Date.now();}
            if(spoke&&Date.now()-lastV>1300){stopVAD();asStopRec();}
            else if(!spoke&&el>(auto?7000:12000)){stopVAD();cancelRec();CONVO=false;setState("");}
            else if(el>30000){stopVAD();asStopRec();}
          },100)};
        }catch(e){}
      } else if(tries>60){clearInterval(wait);}
    },100);
  }
  function listen(auto){
    if(ASST.recording||ASST.busy)return;
    asStartListen();
    startVAD(auto);
  }

  /* ---------- فتح / قفل المسرح ---------- */
  var GREETS=["أهلاً! أنا هنا، قولي عامل ايه؟","إزيك؟ وحشتني، يلا نتكلم.","أخيرًا جيت! قولي يومك ماشي إزاي؟","أهلاً يا فنان، سامعاك."];
  function openStage(fromNotif){
    if(OPEN)return;OPEN=true;CONVO=false;
    try{asUnlockAudio();}catch(e){}
    hbub.classList.remove("on");
    document.body.classList.add("fd-stage");
    stage.classList.add("on");setState("");
    var hr=head.getBoundingClientRect();
    if(!hr.width){hr={left:innerWidth-80,top:innerHeight-140,width:68,height:68};}
    var cx=hr.left+hr.width/2,cy=hr.top+hr.height/2;
    var wr=wrap.getBoundingClientRect();
    var wx=wr.left+wr.width/2,wy=wr.top+wr.height/2;
    var sc=hr.width/wr.width*1.25;
    var body=R3S?stage.querySelector(".fd-char"):stage.querySelector(".fd-body");if(R3S)R3S.start();
    requestAnimationFrame(function(){stage.classList.add("open");});
    try{
      wrap.animate([{transform:"translate("+(cx-wx)+"px,"+(cy-wy+wr.height*0.18)+"px) scale("+sc+")"},{transform:"translate(0,-14px) scale(1.04)",offset:.7},{transform:"translate(0,0) scale(1)"}],{duration:720,easing:"cubic-bezier(.2,.9,.3,1.15)"});
      body.animate([{transform:"scale(.25,0)",opacity:0},{transform:"scale(.25,0)",opacity:0,offset:.3},{transform:"scale(1.08,1.06)",opacity:1,offset:.78},{transform:"scale(1,1)",opacity:1}],{duration:900,easing:"cubic-bezier(.3,1.4,.5,1)"});
    }catch(e){}
    setTimeout(function(){puff("stars",5);stage.classList.add("fd-a-wave");setTimeout(function(){stage.classList.remove("fd-a-wave");},1500);},780);
    idleLoop();
    if(PEND){if(!fromNotif)setTimeout(sayPending,900);else setState("");}
    else if(!window.__fdGreeted){window.__fdGreeted=true;setTimeout(function(){if(OPEN&&!ASST.recording)asSpeak(GREETS[Math.floor(Math.random()*GREETS.length)]);},950);}
  }
  function closeStage(){
    if(!OPEN)return;
    CONVO=false;stopVAD();notesOn(false);clearTimeout(actT);
    try{if(ASST.recording)cancelRec();}catch(e){}
    try{asStopVoice();}catch(e){}
    OPEN=false;
    document.body.classList.remove("fd-stage");
    var hr=head.getBoundingClientRect(),wr=wrap.getBoundingClientRect();
    document.body.classList.add("fd-stage");
    if(!hr.width){hr={left:innerWidth-80,top:innerHeight-140,width:68,height:68};}
    var dx=(hr.left+hr.width/2)-(wr.left+wr.width/2),dy=(hr.top+hr.height/2)-(wr.top+wr.height/2)+wr.height*0.18,sc=hr.width/wr.width*1.25;
    stage.classList.remove("open");
    var done=function(){if(R3S)R3S.stop();stage.classList.remove("on","fd-listen","fd-think","fd-talk","fd-happy");clearActs();document.body.classList.remove("fd-stage");};
    try{var a=wrap.animate([{transform:"translate(0,0) scale(1)"},{transform:"translate(0,-12px) scale(1.04)",offset:.25},{transform:"translate("+dx+"px,"+dy+"px) scale("+sc+")"}],{duration:520,easing:"cubic-bezier(.5,0,.7,.4)"});
      (R3S?stage.querySelector(".fd-char"):stage.querySelector(".fd-body")).animate([{transform:"scale(1,1)"},{transform:"scale(.25,0)"}],{duration:420,easing:"ease-in"});
      a.onfinish=done;}catch(e){done();}
  }
  head.addEventListener("click",function(e){e.stopPropagation();openStage(false);});
  hbub.addEventListener("click",function(e){e.stopPropagation();openStage(false);});
  stage.querySelector(".fd-bg").addEventListener("click",closeStage);
  stage.querySelector(".fd-x").addEventListener("click",closeStage);
  wrap.addEventListener("click",function(e){
    e.stopPropagation();
    try{asUnlockAudio();}catch(er){}
    if(PEND&&!ASST.recording&&curState!=="talk"){sayPending();return;}
    if(curState==="think"||ASST.busy)return;
    if(ASST.recording){stopVAD();asStopRec();return;}
    if(curState==="talk"){try{asStopVoice();}catch(er){}}
    CONVO=true;listen(false);
  });
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&OPEN)closeStage();});

  /* ---------- الإشعار لما يتداس عليه ---------- */
  function fromStorage(){try{var o=JSON.parse(localStorage.getItem("fd-pending")||"null");if(o&&o.t&&Date.now()-o.ts<6*3600*1000)return o.t;}catch(e){}return null;}
  if(navigator.serviceWorker){navigator.serviceWorker.addEventListener("message",function(ev){
    var d=ev.data||{};if(d.fd!=="open")return;
    if(d.text&&!PEND)PEND=d.text;else if(!PEND)PEND=fromStorage();
    var pa=document.getElementById("asst");if(pa&&!pa.hidden){try{asClose();}catch(e){}}
    setTimeout(function(){openStage(true);},300);
  });}
  (function(){
    var p=fromStorage();if(p){PEND=p;showHeadMsg(p);}
    if(/[?&]fd=1/.test(location.search)){
      try{history.replaceState(null,"",location.pathname);}catch(e){}
      setTimeout(function(){openStage(true);},1400);
    }
  })();

  /* ---------- القائمة اللي فوق: الراس تختفي جواها ---------- */
  function syncPanel(){var a=document.getElementById("asst");document.body.classList.toggle("fd-panel",!!(a&&!a.hidden));}
  try{var pa=document.getElementById("asst");if(pa)new MutationObserver(syncPanel).observe(pa,{attributes:true,attributeFilter:["hidden"]});syncPanel();}catch(e){}
})();
