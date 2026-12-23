/* Işık: gökyüzü (güneş, ay, bulut), su ve yansıma, meşale ışığı, metal parlaması ve ekran katmanı (parlama, ışık huzmesi, renk) */
const DOKUN=matchMedia('(pointer:coarse)').matches,LAMN=DOKUN?3:6;
const V3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),RNK=c=>new THREE.Color(c);
const IS={
  /* bütün malzemeler aynı değerleri paylaşır */
  u:{uZ:{value:0},uKam:{value:V3()},uIsik:{value:V3(0,1,0)},uIsikR:{value:RNK('#fff')},uGun:{value:V3(0,1,0)},uGunG:{value:0},uGunR:{value:RNK('#ffd9a0')},uAy:{value:V3(-95,120,-215).normalize()},uAyG:{value:0},uUst:{value:RNK('#4a9fc4')},uAlt:{value:RNK('#e4efe6')},uGece:{value:0},uSis:{value:new THREE.Vector2(60,260)},uSade:{value:0},uBulut:{value:.5},uLam:{value:Array.from({length:LAMN},()=>new THREE.Vector4(0,-99,0,0))}},
  lt:0,secili:[],
  /* her kare: güneşin ve ayın yeri, en yakın meşaleler */
  adim(L,dt){
    const u=this.u;u.uZ.value=G.t;u.uSade.value=S.hafif||KAL.sade?1:0;ortam.sade.value=u.uSade.value||(DOKUN?.72:0);const h=S.saat;let g=0;
    if(L.tip==='sehir'){const a=(h-6)/13*Math.PI;g=clamp((h-5.3)/.9,0,1)*clamp((19.7-h)/.6,0,1);u.uGun.value.set(Math.cos(a),Math.sin(a)*.82+.045,.46).normalize();u.uGunR.value.set('#ff8a3c').lerp(_c.set('#fff0c8'),clamp(u.uGun.value.y*2.3,0,1))}
    else if(L.kusat){g=1;u.uGun.value.set(.72,.2,-.62).normalize();u.uGunR.value.set('#ffa45c')}
    else if(L.gunduz){g=1;u.uGun.value.copy(L.sunP).normalize();u.uGunR.value.set('#fff0c8')}
    const ay=L.moonM&&L.moonM.visible?L.moonM.material.opacity:0;u.uGunG.value=g;u.uAyG.value=ay;u.uGece.value=clamp(ay-g*.5,0,1);
    if(L.skyA){u.uUst.value.copy(L.skyA);u.uAlt.value.copy(L.skyB)}if(L.scene.fog)u.uSis.value.set(L.scene.fog.near,L.scene.fog.far);u.uBulut.value=L.M?.st.hava?.72:L.kusat?.6:.52;
    if(g>.05){u.uIsik.value.copy(u.uGun.value);u.uIsikR.value.copy(u.uGunR.value).multiplyScalar(g)}else{u.uIsik.value.copy(u.uAy.value);u.uIsikR.value.set('#b9d2ff').multiplyScalar(.55*ay)}
    this.lamba(L,dt)},
  lamba(L,dt){
    const v=this.u.uLam.value,kar=L.yer||L.sonuk?0:L.tip==='sehir'?clamp(L.moonM?.material.opacity||0,0,1):L.gunduz?0:L.kusat?.45:1;
    if((this.lt-=dt)<0||this.lL!==L){this.lt=.25;this.lL=L;const c=G.play?P.p:cam.position;this.secili=kar>0?(L.isik2?L.lamps.concat(L.isik2):L.lamps).map(a=>[Math.hypot(a.x-c.x,a.z-c.z),a]).filter(a=>a[0]<34).sort((a,b)=>a[0]-b[0]).slice(0,LAMN).map(a=>a[1]):[]}
    const c=G.play?P.p:cam.position;for(let i=0;i<LAMN;i++){const a=this.secili[i];if(!a||!kar){v[i].w=0;continue}const d=Math.hypot(a.x-c.x,a.z-c.z),t=G.t*8+a.x;v[i].set(a.x,(a.y||0)+L.h(a.x,a.z)+2.5,a.z,kar*clamp((34-d)/12,0,1)*(1+.09*Math.sin(t)+.06*Math.sin(t*2.3)))}},
  /* stüdyo ve portre: sabit, yumuşak ışık */
  studyo(k,z){const u=this.u;u.uZ.value=G.t;u.uKam.value.copy(k.position);u.uIsik.value.set(-.45,.62,.64).normalize();u.uIsikR.value.set('#fff0d0');u.uUst.value.set('#9fd8e6');u.uAlt.value.set('#fff3dc');u.uGece.value=0;u.uGunG.value=0;for(const l of u.uLam.value)l.w=0;this.lt=0},
  /* birinci şahıs elleri kendi sahnesinde durur: ışık kameraya göre çevrilir */
  eller(k){const u=this.u;u.uKam.value.set(0,0,0);u.uIsik.value.transformDirection(k.matrixWorldInverse);const G_=G.L&&!G.L.gunduz?.8:0,v=u.uLam.value,en=v[0].w*clamp(1-Math.hypot(v[0].x-P.p.x,v[0].z-P.p.z)/8,0,1);for(const l of v)l.w=0;v[0].set(-.6,1.2,-1.2,en)}
};
/* ---- ortak gölgelendirici parçaları ---- */
const GLSL_IS=`uniform float uZ,uSade,uGunG,uAyG,uGece,uBulut;uniform vec3 uKam,uIsik,uIsikR,uGun,uGunR,uAy,uUst,uAlt;uniform vec2 uSis;
vec3 gokR(vec3 d){float t=clamp(1.-d.y*1.55,0.,1.);vec3 c=mix(uUst,uAlt,t*t);float s=max(dot(d,uGun),0.);c+=uGunR*uGunG*(pow(s,5.)*.16+pow(s,48.)*.34)*(1.-.45*c);float a=max(dot(d,uAy),0.);c+=vec3(.55,.7,.95)*uAyG*(pow(a,18.)*.11+pow(a,260.)*.3);return c;}
`;
const GURULTU2=`float h2(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*31.7);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<${DOKUN?3:5};i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
`;
/* ---- gökyüzü ---- */
IS.gokM=new THREE.ShaderMaterial({uniforms:IS.u,side:THREE.BackSide,depthWrite:false,
  vertexShader:'varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=vec4(p.xy,p.w*.99999,p.w);}',
  fragmentShader:GLSL_IS+GURULTU2+`varying vec3 vD;
void main(){vec3 d=normalize(vD);vec3 c=gokR(d);float mask=0.;
  float s=dot(d,uGun),disk=smoothstep(.99915,.99945,s)*uGunG;
  /* ay: kraterli, kenarı koyulan bir yuvarlak */
  vec3 ar=normalize(cross(vec3(0,1,0),uAy)),au=cross(uAy,ar);vec2 q=vec2(dot(d,ar),dot(d,au))/.058;float r=length(q),am=dot(d,uAy)>0.?smoothstep(1.,.965,r)*uAyG:0.;
  if(am>0.){float k=n2(q*2.1+7.)*.55+n2(q*5.3+3.)*.3+n2(q*12.)*.15;vec3 m=mix(vec3(.62,.68,.74),vec3(1.,.985,.9),smoothstep(.32,.62,k))*(1.-.28*r*r)*(.8+.28*dot(q,normalize(vec2(.7,.6))));c=mix(c,m,am);mask+=am*.1;}
  c=mix(c,vec3(1.,.97,.86)+uGunR*.2,disk);mask+=disk+uGunG*pow(max(s,0.),160.)*.35;
  /* bulutlar güneşe bakan yandan aydınlanır */
  if(d.y>.015&&uSade<.5){vec2 p=d.xz/(d.y+.16)*1.25+vec2(uZ*.006,uZ*.0025);float f=fbm(p),es=.93-uBulut*.95,b=smoothstep(es,es+.26,f)*smoothstep(.015,.16,d.y);
    if(b>.003){float g=n2(p+normalize(uIsik.xz+.001)*.34)*.5+f*.5;float is=clamp((f-g)*2.4+.62,0.,1.);vec3 gn=mix(mix(uUst,vec3(.62,.68,.76),.55),vec3(1.,.985,.96)+uGunR*.08,is),gc=mix(uUst*.75,uAlt*.85+vec3(.05,.07,.1),is);
      vec3 bc=mix(gc,gn,clamp(uGunG,0.,1.)*(1.-uGece));bc+=uGunR*uGunG*pow(max(s,0.),10.)*.45*(1.-b*.5);bc+=vec3(.5,.62,.8)*uAyG*pow(max(dot(d,uAy),0.),40.)*.45*(1.-b*.4);
      c=mix(c,bc,b*.86);mask*=1.-b*.75;}}
  c+=(h2(gl_FragCoord.xy)-.5)/200.;gl_FragColor=vec4(c,1.-clamp(mask,0.,1.));}`});
IS.gok=(L)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(300,24,14),IS.gokM);m.renderOrder=60;m.frustumCulled=false;return m};
/* ---- su: dalga, gök yansıması, güneş ve ay parıltısı, yakında gerçek yansıma ---- */
IS.su=({renk='#1f7f8f',op=.86,dalga=1,y=0}={})=>{const o={uRenk:{value:RNK(renk)},uOp:{value:op},uDal:{value:dalga},uYan:{value:null},uYanM:{value:new THREE.Matrix4()},uYanV:{value:0}};
  const m=new THREE.ShaderMaterial({uniforms:{...IS.u,...o},transparent:true,depthWrite:false,
  vertexShader:'uniform mat4 uYanM;varying vec3 vW;varying vec4 vY;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vY=uYanM*w;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:GLSL_IS+GURULTU2+`uniform vec3 uRenk;uniform float uOp,uDal,uYanV;uniform sampler2D uYan;varying vec3 vW;varying vec4 vY;
void main(){vec3 V=uKam-vW;float uz=length(V);V/=uz;vec2 p=vW.xz;float z=uZ;
  vec2 g=vec2(cos(p.x*1.7+p.y*.6+z*1.3),cos(p.y*1.9-p.x*.4+z*1.1))*.5+vec2(cos(p.x*4.1-p.y*2.3-z*2.1),cos(p.y*4.6+p.x*1.9+z*1.8))*.32;
  float a=n2(p*2.4+vec2(z*.5,-z*.35)),b=n2(p*2.4+vec2(9.-z*.4,z*.45));g+=(vec2(a,b)-.5)*1.7;
  g+=vec2(cos(p.x*.55+p.y*.8+z*.7),cos(p.y*.6-p.x*.7+z*.6))*.5;float k=uDal*.05/(1.+uz*.02);vec3 N=normalize(vec3(g.x*k,1.,g.y*k));
  float nv=max(dot(N,V),0.),F=.08+.92*pow(1.-nv,3.);vec3 R=reflect(-V,N);R.y=abs(R.y);vec3 yan=gokR(normalize(R));
  if(uYanV>.5){vec2 t=vY.xy/vY.w+N.xz*vec2(.3,.42);yan=mix(yan,texture2D(uYan,clamp(t,.002,.998)).rgb,.93);}
  float pr=max(dot(normalize(R),uIsik),0.);
  vec3 c=uRenk*mix(vec3(1.),uAlt*.55+uUst*.65,.55)*(.86+.22*(a+b-1.)+.12*g.x);c=mix(c,yan,clamp(.12+F*.9,0.,1.));
  c+=uIsikR*(pow(pr,420.)*2.6+pow(pr,60.)*.55+pow(pr,12.)*.1);
  float s=smoothstep(uSis.x,uSis.y,uz);c=mix(c,uAlt,s);gl_FragColor=vec4(c,clamp(mix(uOp,1.,F)+s+pow(pr,60.),0.,1.));}`});m.su=o;m.suY=y;return m};
/* ekrana bakan bölümde en yakın su yüzeyi için sahneyi aynadan bir kez daha çizer */
const AYNA={rt:null,k:null,
  uygun(){return !DOKUN&&!S.hafif&&!KAL.sade&&KAL.pr>=.8},
  ciz(L,k){
    const l=L.sular;if(!l?.length)return;let e=null,m=62;const f=new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse));
    for(const s of l){s.material.su.uYanV.value=0;if(!s.kutu)s.updateMatrixWorld();if(!s.visible||!this.uygun()||k.position.y<s.material.suY+.05||!f.intersectsObject(s))continue;const b=s.kutu??=new THREE.Box3().setFromObject(s),d=b.distanceToPoint(k.position);if(d<m){m=d;e=s}}
    if(!e)return;const y=e.material.suY,w=Math.min(960,innerWidth*.6|0),h=w*innerHeight/innerWidth|0;
    if(!this.rt||this.rt.width!==w||this.rt.height!==h){this.rt?.dispose();this.rt=new THREE.WebGLRenderTarget(w,h)}
    const v=this.k??=new THREE.PerspectiveCamera(),d=V3();k.getWorldDirection(d);v.position.set(k.position.x,2*y-k.position.y,k.position.z);v.up.set(0,1,0);v.lookAt(d.set(d.x,-d.y,d.z).add(v.position));v.near=k.near;v.far=k.far;v.projectionMatrix.copy(k.projectionMatrix);v.updateMatrixWorld();v.matrixWorldInverse.copy(v.matrixWorld).invert();
    const M=e.material.su.uYanM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(v.projectionMatrix).multiply(v.matrixWorldInverse);
    /* suyun altında kalanı kes */
    const pl=new THREE.Plane(V3(0,1,0),-y+.02).applyMatrix4(v.matrixWorldInverse),c=new THREE.Vector4(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant),E=v.projectionMatrix.elements,q=new THREE.Vector4((Math.sign(c.x)+E[8])/E[0],(Math.sign(c.y)+E[9])/E[5],-1,(1+E[10])/E[14]);c.multiplyScalar(2/c.dot(q));E[2]=c.x;E[6]=c.y;E[10]=c.z+1;E[14]=c.w;v.projectionMatrixInverse.copy(v.projectionMatrix).invert();
    const go=l.map(s=>s.visible),pv=P.h?.root.visible;for(const s of l)s.visible=false;if(P.h&&G.fp&&G.play)P.h.root.visible=true;const sa=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;IS.u.uKam.value.copy(v.position);R.setRenderTarget(this.rt);R.clear();R.render(L.scene,v);R.setRenderTarget(null);R.shadowMap.autoUpdate=sa;l.forEach((s,i)=>s.visible=go[i]);if(P.h)P.h.root.visible=pv;
    for(const s of l)if(s.material===e.material||Math.abs(s.material.suY-y)<.02){s.material.su.uYan.value=this.rt.texture;s.material.su.uYanV.value=1;s.material.su.uYanM.value.copy(M)}}};
/* ---- havada uçuşan toz, gece ateşböceği ---- */
IS.zerre=L=>{const n=DOKUN?34:80,p=[],r=[];for(let i=0;i<n;i++){p.push(i*.618%1*26,i*.377%1*7,i*.755%1*26);r.push(i*.913%1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('r',new THREE.Float32BufferAttribute(r,1));
  const m=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:{...IS.u,uOlc:{value:1}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:`uniform float uZ,uOlc,uGece;uniform vec3 uKam;attribute float r;varying float vR;varying float vA;void main(){vec3 q=position+vec3(uZ*(.12+r*.2),sin(uZ*.5+r*40.)*.5,uZ*.09+cos(uZ*.4+r*30.)*.6);q.xz=mod(q.xz-uKam.xz,26.)-13.+uKam.xz;q.y=uKam.y-2.+q.y;vec4 v=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*v;gl_PointSize=uOlc*(mix(11.,26.,uGece)*(.5+r))/max(1.,-v.z);vR=r;vA=smoothstep(13.,7.,-v.z)*smoothstep(.6,2.,-v.z);}`,
    fragmentShader:`uniform float uZ,uGece,uGunG;varying float vR,vA;void main(){float d=length(gl_PointCoord-.5)*2.;float a=exp(-d*d*4.)*vA;float yan=smoothstep(.2,1.,sin(uZ*(1.+vR*1.6)+vR*60.));vec3 c=mix(vec3(1.,.9,.66)*.32*uGunG,vec3(.85,1.,.35)*yan*step(.45,vR),uGece);gl_FragColor=vec4(c*a,a*.0);}`}));
  m.frustumCulled=false;m.renderOrder=7;L.scene.add(m);L.upd.push(()=>{m.visible=!P.icerde&&!L.yer&&!S.hafif;m.material.uniforms.uOlc.value=innerHeight/300*KAL.pr*Math.min(devicePixelRatio||1,2)*4})};
/* ---- ekran katmanı ---- */
const CIZ={
  rt:null,b:[],
  acik(){return R.capabilities.isWebGL2&&!S.hafif&&!KAL.sade},
  mal(f,u){return new THREE.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 v;'+f})},
  kur(){if(this.sc)return;this.sc=new THREE.Scene();this.kr=new THREE.Camera();this.q=new THREE.Mesh(new THREE.PlaneGeometry(2,2));this.q.frustumCulled=false;this.sc.add(this.q);const T=()=>({value:null}),D=()=>({value:new THREE.Vector2()});
    this.m={
      sec:this.mal(`uniform sampler2D t;uniform vec2 d;uniform float es;void main(){vec4 a=vec4(0.);vec3 k=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i==0||i==2?-1.:1.,i<2?-1.:1.)*d;vec4 c=texture2D(t,v+o);float m=max(c.r,max(c.g,c.b));k+=c.rgb*smoothstep(es,1.08,m);a.a+=1.-c.a;}gl_FragColor=vec4(k*.25,a.a*.25);}`,{t:T(),d:D(),es:{value:.8}}),
      bul:this.mal(`uniform sampler2D t;uniform vec2 d;void main(){vec4 c=texture2D(t,v)*.227;c+=(texture2D(t,v+d*1.385)+texture2D(t,v-d*1.385))*.3162;c+=(texture2D(t,v+d*3.231)+texture2D(t,v-d*3.231))*.0703;gl_FragColor=c;}`,{t:T(),d:D()}),
      huz:this.mal(`uniform sampler2D t;uniform vec2 g;void main(){vec2 p=v,s=(g-v)/${DOKUN?'14.':'26.'}*.92;float a=0.,w=1.;for(int i=0;i<${DOKUN?14:26};i++){p+=s;a+=texture2D(t,p).a*w;w*=.955;}gl_FragColor=vec4(vec3(a/${DOKUN?'9.':'14.'}),1.);}`,{t:T(),g:D()}),
      son:this.mal(`uniform sampler2D t,b1,b2,hz;uniform float k,ge,pa,hg,zm;uniform vec3 hr;
void main(){vec3 c=texture2D(t,v).rgb;vec3 b=texture2D(b1,v).rgb*.75+texture2D(b2,v).rgb*.95;c+=b*k*(1.-c*.45);
  if(hg>0.)c+=hr*texture2D(hz,v).r*hg*(1.-c*.5);
  c=c*pa;c=1.-exp(-c*1.02-c*c*.72-c*c*c*.55);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,mix(1.17,1.04,ge));vec3 s=c*c*(3.-2.*c);c=mix(c,s,.34);
  l=clamp(l,0.,1.);c*=mix(mix(vec3(.94,.99,1.06),vec3(1.035,1.01,.95),smoothstep(.15,.8,l)),mix(vec3(.80,.93,1.16),vec3(1.04,1.,.96),smoothstep(.22,.75,l)),ge);
  vec2 q=v-.5;c*=1.-dot(q,q)*mix(.5,.72,ge);float n=fract(sin(dot(gl_FragCoord.xy+zm,vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)/180.;gl_FragColor=vec4(c,1.);}`,{t:T(),b1:T(),b2:T(),hz:T(),k:{value:.5},ge:{value:0},pa:{value:1},hg:{value:0},hr:{value:RNK('#ffd9a0')},zm:{value:0}})}},
  boy(){const s=R.getDrawingBufferSize(this.s??=new THREE.Vector2()),w=s.x|0,h=s.y|0;if(this.rt&&this.w===w&&this.h===h)return;this.w=w;this.h=h;this.rt?.dispose();for(const r of this.b)r.dispose();
    this.rt=new THREE.WebGLMultisampleRenderTarget(w,h);this.rt.samples=Math.min(4,R.capabilities.maxSamples||4);const f=(n)=>new THREE.WebGLRenderTarget(Math.max(8,w/n|0),Math.max(8,h/n|0),{depthBuffer:false});const n=DOKUN?5:4;this.b=[f(n),f(n),f(n*2.5),f(n*2.5),f(n)]},
  gec(m,hedef,u){for(const i in u){const x=m.uniforms[i];if(x.value?.isVector2&&Array.isArray(u[i]))x.value.set(...u[i]);else x.value=u[i]}this.q.material=m;R.setRenderTarget(hedef);R.render(this.sc,this.kr)},
  /* sahne: çizilecek sahne; el: birinci şahıs eli çizilsin mi */
  ciz(sahne,k,{el=0,st=0}={}){
    const L=G.L;k.updateMatrixWorld();if(st)IS.studyo(k);else{if(L&&!L.yer&&sahne===L.scene)AYNA.ciz(L,k);IS.u.uKam.value.copy(k.position)}
    const a=this.acik();if(a){this.kur();this.boy();R.setRenderTarget(this.rt)}else R.setRenderTarget(null);
    R.clear();R.render(sahne,k);if(el){R.clearDepth();IS.eller(k);R.render(vmS,vmC)}
    const pa=.72+S.parlak*.0056;if(!a){const c=$('game').style,f=S.parlak===50?'':`brightness(${pa.toFixed(2)})`;if(c.filter!==f)c.filter=f;return}if($('game').style.filter)$('game').style.filter='';
    const[b0,b1,b2,b3,b4]=this.b,u=IS.u,ge=st?0:L.yer?.8:u.uGece.value,ic=!st&&(P.icerde||L.yer),m=this.m;
    this.gec(m.sec,b0,{t:this.rt.texture,d:[1/this.w,1/this.h],es:st?.86:lerp(.84,.7,ge)});
    let hg=0;const g=_v.copy(u.uGunG.value>.05?u.uGun.value:u.uAy.value);if(!st&&!L.yer){const gz=k.getWorldDirection(V3()).dot(g);g.multiplyScalar(200).add(k.position).project(k);if(gz>.12&&Math.abs(g.x)<1.7&&Math.abs(g.y)<1.7)hg=(u.uGunG.value>.05?u.uGunG.value*.85:u.uAyG.value*.9)*clamp((gz-.12)*3,0,1)*clamp((1.7-Math.max(Math.abs(g.x),Math.abs(g.y)))*2,0,1);if(KAL.lod<1)hg=0}
    if(hg>0)this.gec(m.huz,b4,{t:b0.texture,g:[g.x*.5+.5,g.y*.5+.5]});
    this.gec(m.bul,b1,{t:b0.texture,d:[1/b0.width,0]});this.gec(m.bul,b0,{t:b1.texture,d:[0,1/b0.height]});
    this.gec(m.bul,b2,{t:b0.texture,d:[1/b2.width,0]});this.gec(m.bul,b3,{t:b2.texture,d:[0,1/b2.height]});this.gec(m.bul,b2,{t:b3.texture,d:[2/b2.width,0]});this.gec(m.bul,b3,{t:b2.texture,d:[0,2/b2.height]});
    m.son.uniforms.hr.value.copy(u.uGunG.value>.05?u.uGunR.value:RNK('#a9c6ff'));
    this.gec(m.son,null,{t:this.rt.texture,b1:b0.texture,b2:b3.texture,hz:b4.texture,k:st?.35:lerp(.42,.95,ge),ge,pa,hg,zm:G.t%7})},
  kare(){
    if(G.studio)return this.ciz(G.studio.scene,G.studio.cam,{st:1});const L=G.L;if(!L)return;
    const el=G.fp&&P.vm?.visible&&G.play&&!G.cine;if(el){const n=L.gece||L.yer||L.tip==='gorev'&&!L.gunduz&&!L.kusat;vmH.intensity=n?.62:.95;vmD.intensity=n?.35:.6}
    this.ciz(L.yer?.scene||L.scene,cam,{el})}};
