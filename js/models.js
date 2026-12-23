/* 3D modeller: her şey tek köşe-renkli malzemede birleştirilir */
const MAT=new THREE.MeshLambertMaterial({vertexColors:true});
/* Doku koordinatları yerel geometriyle birlikte hareket eder. */
/* Tek bir döşenebilir doku. Kırmızı kanal bulutlar ve zemin için çok
   ölçekli gürültü, yeşil lif, mavi yüzey tanesi. Oyun rastgelesini tüketmez. */
const dokuAlan=(()=>{
 let seed=71;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const N=256,data=new Uint8Array(N*N*4),a=new Float32Array(N*N);
 for(let n=4;n<=128;n*=2){
   const p=Float32Array.from({length:n*n},rnd),w=Math.pow(4/n,.63)*.405;
   for(let j=0,k=0;j<N;j++)for(let i=0;i<N;i++,k++){
     const u=i*n/N,v=j*n/N,x=u|0,y=v|0,r=(x+1)%n,b=(y+1)%n;
     let f=u-x,g=v-y;f*=f*(3-2*f);g*=g*(3-2*g);
     a[k]+=w*((p[y*n+x]*(1-f)+p[y*n+r]*f)*(1-g)+(p[b*n+x]*(1-f)+p[b*n+r]*f)*g-.5);
     if(n===64)data[k*4+1]=Math.floor(255*p[y*n+x])
   }
 }
 a.forEach((s,k)=>{data[k*4]=Math.max(0,Math.min(255,128+s*305));data[k*4+2]=rnd()*256;data[k*4+3]=255});
 const t=new THREE.DataTexture(data,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.generateMipmaps=true;t.minFilter=THREE.LinearMipMapLinearFilter;t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t
})();
const ortam={doku:{value:dokuAlan},sade:{value:0}};
/* ışıktan sonra: parlama, gök yansıması, kenar ışığı, meşale sıcaklığı, güneşe göre renklenen sis */
const MAT_SON=`if(uSade<.5){float ht=floor(hTur+.5);vec3 N=normalize(hN),V=normalize(uKam-hW),H=normalize(V+uIsik),Rr=reflect(-V,N);float nv=clamp(dot(N,V),0.,1.),nh=max(dot(N,H),0.),fr=pow(1.-nv,4.);
  float sp=.05,pw=14.,en=0.,kn=0.;if(ht==1.){sp=.16;pw=20.;kn=.16;}else if(ht==2.){sp=.05;pw=8.;kn=.16;}else if(ht==3.){sp=1.15;pw=64.;en=.5;kn=.3;}else if(ht==4.){sp=.42;pw=28.;en=.05;kn=.2;}else if(ht==5.){sp=.1;pw=12.;kn=.16;}else if(ht==11.){sp=.5;pw=46.;en=.14;kn=.2;}else if(ht==13.){sp=.12;pw=16.;}else if(ht==7.||ht==8.||ht==12.){sp=.03;}
  vec3 gk=gokR(normalize(vec3(Rr.x,abs(Rr.y),Rr.z)));if(Rr.y<0.)gk=mix(gk*.45,uAlt*.28,.5);vec3 dc=diffuseColor.rgb;
  gl_FragColor.rgb=mix(gl_FragColor.rgb,gk*(.35+.9*dc),en*(.4+.6*fr));
  gl_FragColor.rgb+=uIsikR*sp*pow(nh,pw)*gm_*step(0.,dot(N,uIsik))*(ht==3.?.45+.55*dc:vec3(1.));gl_FragColor.rgb+=gk*fr*kn;
  float lm=0.,ls=0.;for(int i=0;i<${LAMN};i++){vec4 q=uLam[i];if(q.w<=0.)continue;vec3 l=q.xyz-hW;float d2=dot(l,l),a=max(0.,1.-d2/110.);if(a<=0.)continue;l*=inversesqrt(d2);a=q.w*a*a/(1.+d2*.09);lm+=a*(.3+.7*max(dot(N,l),0.));ls+=a*pow(max(dot(Rr,l),0.),pw*.5);}
  gl_FragColor.rgb+=(dc*.95*lm+min(sp,.7)*ls)*vec3(1.,.6,.26);
  }
#ifdef USE_FOG
  {float ff=smoothstep(fogNear,fogFar,fogDepth);vec3 vd=normalize(hW-uKam);gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor+uGunR*uGunG*pow(max(dot(vd,uGun),0.),5.)*.16*(1.-.45*fogColor),ff);}
#endif
`;
function yuzey(mat){
 mat.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,IS.u);Object.assign(shader.uniforms,ortam);
   const vars='varying vec3 hPos,hNorm,hW,hN; varying float hTur; uniform float sade;\n';
   shader.vertexShader=vars+'attribute float tur;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    hPos=position;hNorm=normal;hTur=tur;
    vec4 w_=vec4(transformed,1.);vec3 n_=normal;
    #ifdef USE_INSTANCING
    w_=instanceMatrix*w_;n_=mat3(instanceMatrix)*n_;
    #endif
    hW=(modelMatrix*w_).xyz;hN=mat3(modelMatrix)*n_;`);
   shader.fragmentShader=vars+GLSL_IS+`uniform vec4 uLam[${LAMN}]; float gm_=1.; uniform sampler2D doku;
    float hRand(vec2 p){
      vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
      p3+=dot(p3,p3.yzx+33.33);
      return fract((p3.x+p3.y)*p3.z);
    }
    // Farklı büyüklükte, kenarları kırık kesme taşlar
    float yonuTas(vec2 uv, float kum,float uzak){
      vec2 p=uv+vec2(kum*.06,kum*.045);
      float row=floor(p.y);
      p.x+=hRand(vec2(row,7.))*1.4;
      vec2 cell=floor(p);
      float id=hRand(cell);
      vec2 e=fract(p)-.5;
      vec2 r=abs(e)*vec2(1.7,1.);
      vec2 d=vec2(.85,.5)-r;
      float m=min(d.x,d.y)-max(0.,.11-d.x-d.y)*.4;
      float a=.007+uzak*.0018;
      float joint=smoothstep(.009-a,.035+a,m);
      float bevel=(1.-smoothstep(.027,.064+a,m))*(d.x<d.y?sign(e.x):sign(e.y));
      return (.91+.17*id)*(.65+.35*joint+.13*bevel*joint);
    }
    `+shader.fragmentShader.replace('* getShadowMask();','* (gm_=getShadowMask());').replace('#include <fog_fragment>',MAT_SON).replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 hp=hPos, hn=abs(hNorm), hc=diffuseColor.rgb;
    vec2 uv=hn.y>.75?hp.xz:(hn.x>.7?hp.zy:hp.xy);
    float ht=floor(hTur+.5);
    float distH=1./gl_FragCoord.w;
    float reach=mix(45.,17.,sade);
    if(distH<reach){
      vec3 grains=texture2D(doku,uv*.42).rgb-.5;
      float macro=texture2D(doku,uv*.085).r-.5;
      float g=grains.r,grain=grains.b;
      vec3 N=normalize(hN);
      float wear=1.+grain*.11+g*.12;
      if(ht==1.){wear=1.+grain*.037;}
      else if(ht==2.){
        float weave=sin(uv.x*420.)*sin(uv.y*370.);
        wear+=.085*weave*(1.-smoothstep(.5,3.,distH))+.21*g+.058*grains.g;
      }else if(ht==3.){
        wear+=.13*g+.1*grain+.14*smoothstep(-.1,.18,N.y);
      }else if(ht==4.){wear+=.18*grain+.25*g;}
      else if(ht==5.){wear+=.45*(texture2D(doku,hp.xy*vec2(5.,.62)).r-.5)+.12*grain;}
      else if(ht==6.){
        float earth=texture2D(doku,uv*vec2(.5,1.8)).r-.5;
        wear+=.77*earth+.39*g+.33*grain-.11;
      }else if(ht==7.||ht==8.||ht==9.){
        float grit=texture2D(doku,uv*1.28).r-.5;
        float lawn=smoothstep(.005,.073,hc.g-hc.r+g*.085);
        float road=ht==7.?smoothstep(.002,.07,hc.r-hc.g+g*.06):0.;
        if(ht==7.&&hp.z>122.)road=0.;
        wear+=macro*.23+grit*.36+grain*.22;
        wear*=mix(1.,.87+g*.42+grains.g*.13+macro*.17,lawn);
        diffuseColor.rgb=mix(hc,hc*vec3(1.03,.97,.93),lawn);
        if(road>.001){
          vec2 pav=uv*vec2(1.91,3.2);
          wear*=mix(1.,yonuTas(pav,grit+grain*.4,distH),road);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.71,.65,.55)+macro*.19,road*.73);
        }
        if(ht==9.)wear+=.19*g+.24*grit;
      }else if(ht==10.){
        vec2 k=fract(uv*vec2(3.,3.3));
        wear+=.145*sin(k.x*6.283)-.24*smoothstep(.91,1.,k.y)+g*.15;
      }else if(ht==11.){
        vec2 k=abs(fract(uv*3.)-.5);
        float star=max(min(max(k.x,k.y),.707*(k.x+k.y)),.0);
        diffuseColor.rgb=mix(hc,vec3(.94,.75,.42),.78*(1.-smoothstep(.006,.031,abs(star-.29))));
        wear+=.065*grain;
      }else if(ht==12.){wear+=.58*g+.42*macro+.18*grains.g;}
      else if(ht==13.||hc.r>hc.g*1.21&&hc.g>hc.b*1.24){
        vec2 wood=hn.y>.5?uv:uv.yx;
        wear+=.32*(texture2D(doku,wood*vec2(.12,2.2)).r-.5)+.047*sin(wood.y*130.+g*17.);
      }else if(hc.g>hc.r*1.03&&hc.g>hc.b*1.15){wear+=.39*g+.37*macro+.16*grains.g;}
      else if(hc.b>hc.r+.02){wear+=.16*g;}
      else if(hc.r-hc.b<.28){wear*=yonuTas(uv*vec2(1.28,2.68),grain*.5+g,distH);wear+=macro*.25+.15*g;}
      float fall=1.-smoothstep(reach*.43,reach,distH);
      diffuseColor.rgb*=mix(1.,wear,fall);
    }
    `);
 };
}
yuzey(MAT);

const GLOW=new THREE.MeshBasicMaterial({vertexColors:true});
const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler(),_v=new THREE.Vector3(),_s=new THREE.Vector3(),_n3=new THREE.Matrix3(),_c=new THREE.Color();
const geoCache={};
const geo=(k,f)=>geoCache[k]??=(g=>g.index?g.toNonIndexed():g)(f());
class Build{
  constructor(){this.p=[];this.n=[];this.c=[];this.t=[]}
  add(g,col,x,y,z,o={}){
    _e.set(o.rx||0,o.ry||0,o.rz||0,'YXZ');o.q?_q.copy(o.q):_q.setFromEuler(_e);_m.compose(_v.set(x,y,z),_q,_s.set(o.sx??1,o.sy??1,o.sz??1));_n3.getNormalMatrix(_m);
    const P=g.attributes.position,N=g.attributes.normal;_c.set(col);const{r,g:gg,b}=_c,T=o.t??this.tv?.[col]??0,M=o.c2&&g.attributes.m;if(M)_c.set(o.c2);
    for(let i=0;i<P.count;i++){
      _v.fromBufferAttribute(P,i).applyMatrix4(_m);this.p.push(_v.x,_v.y,_v.z);
      _v.fromBufferAttribute(N,i).applyMatrix3(_n3).normalize();this.n.push(_v.x,_v.y,_v.z);if(M){const k=M.getX(i);this.c.push(r+(_c.r-r)*k,gg+(_c.g-gg)*k,b+(_c.b-b)*k)}else this.c.push(r,gg,b);this.t.push(T)}
    return this}
  box(col,x,y,z,w,h,d,o={}){return this.add(geo('b',()=>new THREE.BoxGeometry(1,1,1)),col,x,y,z,{...o,sx:w,sy:h,sz:d})}
  cyl(col,x,y,z,rt,rb,h,o={}){const n=o.n||8,k=rb||1e-3;return this.add(geo(`c${(rt/k).toFixed(3)}_${n}`,()=>new THREE.CylinderGeometry(rt/k,1,1,n)),col,x,y,z,{...o,sx:k*(o.kx||1),sy:h,sz:k*(o.kz||1)})}
  cone(col,x,y,z,r,h,o={}){return this.cyl(col,x,y,z,0,r,h,o)}
  sph(col,x,y,z,r,o={}){return this.add(geo('s'+(o.n||8),()=>new THREE.SphereGeometry(1,o.n||8,Math.max(5,(o.n||8)*.75|0))),col,x,y,z,{...o,sx:r*(o.kx||1),sy:r*(o.ky||1),sz:r*(o.kz||1)})}
  dome(col,x,y,z,r,o={}){return this.add(geo('d',()=>new THREE.SphereGeometry(1,14,7,0,Math.PI*2,0,Math.PI/2)),col,x,y,z,{...o,sx:r,sy:r*(o.ky||1),sz:r})}
  gable(col,x,y,z,w,h,d,ry=0){ // beşik çatı, sırt z boyunca
    const g=geo('g',()=>{const s=new THREE.Shape();s.moveTo(-.5,0);s.lineTo(.5,0);s.lineTo(0,1);s.lineTo(-.5,0);const e=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});e.translate(0,0,-.5);return e});
    return this.add(g,col,x,y,z,{ry,sx:w,sy:h,sz:d,t:10})}
  mesh(mat=MAT){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.setAttribute('tur',new THREE.Float32BufferAttribute(this.t,1));
    const m=new THREE.Mesh(g,mat);m.castShadow=m.receiveShadow=mat===MAT;this.p=this.n=this.c=this.t=null;return m}
}
/* dünyayı karelere bölen yapıcı: kamera dışındaki kareler çizilmez */
class Parcali extends Build{
  constructor(k=44){super();this.k=k;this.m=new Map}
  al(x,z){const a=Math.floor(x/this.k)+'_'+Math.floor(z/this.k);let q=this.m.get(a);if(!q)this.m.set(a,q=new Build);return q}
  add(g,c,x,y,z,o){this.al(x,z).add(g,c,x,y,z,o);return this}
  parcalar(mat){const r=[...this.m.values()].filter(b=>b.p.length).map(b=>b.mesh(mat));this.m=new Map;return r}
}
const grp=(x=0,y=0,z=0,par)=>{const g=new THREE.Group();g.position.set(x,y,z);par&&par.add(g);return g};
const rand=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
const angDiff=(a,b)=>{let d=(a-b)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;return d};

/* --- silahlar: kabza başlangıçta, namlu +z yönünde --- */
const BLADE=['#8a7a66','#b9c4ca','#d3dde2','#8fb3c9','#f0f4f6'],HILT=['#5a3a22','#6b4423','#1d3f98','#157f86','#e2432f'];
function weaponInto(b,type,tier=1){
  const t=clamp(tier-1,0,4),bl=BLADE[t],hi=HILT[t],au=t>1?'#e8bd55':'#9a8a6a';b.tv={[bl]:METAL,[au]:METAL,'#4d5861':METAL,'#59646d':METAL,'#aab5bb':METAL,'#d3dde2':METAL,'#b9c4ca':METAL,[hi]:DERI};
  if(type==='kilic'){b.cyl(hi,0,0,0,.022,.026,.16,{rx:Math.PI/2});b.sph(au,0,0,-.1,.035);b.box(au,0,0,.09,.05,.2,.03);let y=0,z=.1,a=0;for(let i=0;i<7;i++){const L=.115;b.box(bl,0,y+Math.sin(a)*L/2,z+Math.cos(a)*L/2,.014,.055-(i>5?.025:0),L+.012,{rx:-a});y+=Math.sin(a)*L;z+=Math.cos(a)*L;a+=.085}if(t>2)b.box(au,0,.03,.3,.016,.012,.3,{rx:-.12})}
  else if(type==='hancer'){b.cyl(hi,0,0,0,.02,.024,.13,{rx:Math.PI/2});b.sph(au,0,0,-.08,.03);b.box(au,0,0,.075,.03,.11,.025);b.box(bl,0,.004,.15,.012,.045,.14);b.box(bl,0,.022,.26,.01,.032,.12,{rx:-.25});b.cone(bl,0,.045,.34,.014,.07,{rx:Math.PI/2-.4,n:4})}
  else if(type==='yay'){const c=['#7a4a24','#a8551b','#c5301e'][t]||'#7a4a24';b.box('#2b1a10',0,0,0,.035,.16,.04);for(const s of[1,-1]){let y=.08*s,z=0,a=.25;for(let i=0;i<5;i++){b.box(c,0,y+s*Math.cos(a)*.055,z-Math.sin(a)*.055,.03,.12,.022,{rx:-a*s});y+=s*Math.cos(a)*.11;z-=Math.sin(a)*.11;a+=i<3?.18:-.5}}b.box('#f3ead2',0,0,-.2,.005,1.05,.005)}
  else if(type==='mizrak'||type==='balta'){b.cyl('#6b4423',0,0,.45,.018,.02,2.2,{rx:Math.PI/2,n:6});b.cone(bl,0,0,1.68,.045,.28,{rx:Math.PI/2,n:4});if(type==='balta'){b.box(bl,0,.12,1.4,.015,.2,.22);b.box(bl,0,-.09,1.4,.015,.12,.05)}}
  else if(type==='kazma'){b.cyl('#7a5230',0,0,.32,.019,.022,1.02,{rx:Math.PI/2,n:7});b.box('#4d5861',0,0,.8,.055,.1,.075);for(const s of[1,-1]){b.box('#59646d',0,s*.12,.79,.035,.17,.05,{rx:s*.16});b.cone('#aab5bb',0,s*.27,.755,.024,.2,{rx:s>0?.3:Math.PI-.3,n:4})}}
  else if(type==='nacak'){b.cyl('#7a5230',0,0,.24,.019,.023,.84,{rx:Math.PI/2,n:7});b.box(bl,0,.05,.58,.03,.12,.1);b.box(bl,0,.14,.585,.018,.1,.17);b.box(bl,0,.2,.585,.008,.03,.21);b.box('#4d5861',0,-.02,.58,.045,.05,.09)}
  else if(type==='cekic'){b.cyl('#7a5230',0,0,.17,.018,.021,.6,{rx:Math.PI/2,n:7});b.box('#59646d',0,.03,.44,.075,.2,.085);b.box('#aab5bb',0,.135,.44,.09,.03,.1);b.box('#4d5861',0,-.07,.44,.05,.05,.07)}
  else if(type==='kurek'){b.cyl('#7a5230',0,0,.3,.018,.02,1,{rx:Math.PI/2,n:7});b.box('#59646d',0,0,.93,.2,.022,.27);b.cone('#59646d',0,0,1.1,.1,.12,{rx:Math.PI/2,n:4,kz:.12});b.cyl('#4d5861',0,.012,.8,.024,.024,.1,{rx:Math.PI/2,n:6})}
  else if(type==='tufek'){b.box('#5a3318',0,0,.35,.045,.055,1);b.box('#5a3318',0,-.05,-.18,.04,.12,.28,{rx:-.2});b.cyl('#6d757c',0,.035,.5,.014,.016,1,{rx:Math.PI/2,n:6});b.box('#b9c4ca',0,.05,.05,.03,.05,.08)}
  else if(type==='mec'){b.cyl(hi,0,0,0,.018,.02,.14,{rx:Math.PI/2});b.sph(au,0,0,.09,.06,{kz:.5});b.box('#d3dde2',0,0,.6,.012,.02,1)}
  else if(type==='kement'){for(let i=0;i<9;i++)b.sph(i%2?'#c5301e':'#e2432f',Math.sin(i*.8)*.05,-Math.abs(i-4)*.012,i*.045-.1,.022)}
  else if(type==='mesale'){b.cyl('#5a3a22',0,0,.2,.02,.03,.6,{rx:Math.PI/2})}
  return b}
const weapon=(type,tier)=>{const g=new THREE.Group();g.name='elde';if(type&&type!=='el'){const m=weaponInto(new Build,type,tier).mesh();g.add(m)}return g};

/* --- başlıklar --- */
function hat(b,type,c1,c2){
  const Y=.27;
  const bas_=b.t.length,tur_=['migfer','morion','celik','tac'].includes(type)?METAL:type==='kurk'?KURK:KUMAS;
  if(type==='sarik'){b.halka('kulah','#c5301e',[[Y,.1,.1],[Y+.12,.085,.085],[Y+.18,.05,.05],[Y+.2,.012,.012]],{n:12});for(let i=0;i<4;i++){const N=[],q=[.139,.15,.146,.122][i],h=[-.028,.006,.044,.08][i];for(let j=0;j<=16;j++){const a=j/16*Math.PI*2+i*1.6;N.push([Math.sin(a)*q,Y+h+.014*Math.sin(a*(i%2?1:-1)+i*2),Math.cos(a)*q])}b.boru('sarik'+i,i===1?c2||c1:c1,N,N.map((_,j)=>.0285*(1+.1*Math.sin(j*1.9+i))),{n:7})}}
  else if(type==='vezir'){b.cyl(c1,0,Y+.17,0,.1,.13,.36,{n:16});b.box('#e8bd55',.03,Y+.17,.12,.05,.34,.03,{rz:-.2});b.sph(c1,0,Y,0,.15,{ky:.4})}
  else if(type==='bork'){b.cyl(c1,0,Y+.12,0,.12,.13,.26,{n:16});b.box(c1,0,Y+.08,-.14,.2,.36,.04,{rx:.15});b.cyl('#e8bd55',0,Y+.01,0,.137,.137,.05,{n:16})}
  else if(type==='migfer'){b.cone(c1,0,Y+.12,0,.145,.3,{n:16});b.cyl(c1,0,Y+.4,0,.006,.012,.28,{n:5});b.box(c2,0,Y+.5,-.03,.01,.07,.1);b.cyl('#7f8b93',0,Y-.15,-.04,.138,.165,.24,{n:16,kz:.84});b.box('#e8bd55',0,Y-.03,.13,.02,.14,.015)}
  else if(type==='taj'){b.cyl('#d4261a',0,Y+.27,0,.022,.04,.34,{n:7});b.sph(c1,0,Y+.05,0,.18,{ky:.62,n:16});for(let i=0;i<6;i++)b.box(c2||'#e8bd55',Math.sin(i*1.05)*.165,Y+.07,Math.cos(i*1.05)*.165,.03,.12,.02,{ry:i*1.05})}
  else if(type==='nadir'){b.cyl(c1,0,Y+.1,0,.13,.13,.2,{n:16});for(let i=0;i<4;i++)b.cone(c1,Math.sin(i*1.57+.8)*.08,Y+.25,Math.cos(i*1.57+.8)*.08,.05,.14,{n:4});b.cyl(c2,0,Y+.03,0,.137,.137,.06,{n:16});b.box('#f6f9fb',.05,Y+.24,.11,.02,.2,.02)}
  else if(type==='tarhan'){b.cone(c1,0,Y+.17,0,.13,.34,{n:14});b.cyl(c2,0,Y+.01,0,.165,.17,.07,{n:16});b.sph('#e2432f',0,Y+.35,0,.025)}
  else if(type==='kurk'){b.cyl(c1,0,Y+.06,0,.15,.155,.15,{n:16});b.sph(c2||c1,0,Y+.14,0,.13,{ky:.6})}
  else if(type==='sivri'){b.cone(c1,.01,Y+.18,0,.13,.34,{n:14,rz:-.12});b.cyl(c2,0,Y+.02,0,.155,.155,.08,{n:16})}
  else if(type==='morion'){b.sph(c1,0,Y+.03,0,.15,{ky:.9});b.box(c1,0,Y+.15,0,.025,.13,.28);b.cone(c1,0,Y,.17,.1,.16,{rx:1.2,kz:.4,n:6});b.cone(c1,0,Y,-.17,.1,.16,{rx:-1.2,kz:.4,n:6});b.box(c2,.06,Y+.17,-.1,.03,.16,.1,{rx:-.5})}
  else if(type==='celik'){b.sph(c1,0,Y+.02,0,.155,{ky:.95});b.box(c1,0,Y+.02,.17,.2,.02,.08);b.box(c1,0,Y-.14,-.14,.2,.2,.03,{rx:.3});b.box(c1,.145,Y-.1,.03,.02,.16,.1);b.box(c1,-.145,Y-.1,.03,.02,.16,.1);if(c2)b.box(c2,0,Y+.17,-.02,.02,.08,.22)}
  else if(type==='uckose'){b.sph(c1,0,Y+.05,0,.135,{ky:.75});for(let i=0;i<3;i++)b.box(c1,Math.sin(i*2.094+1.047)*.13,Y+.07,Math.cos(i*2.094+1.047)*.13,.3,.13,.025,{ry:i*2.094+1.047,rx:.25});for(let i=0;i<3;i++)b.box(c2,Math.sin(i*2.094+1.047)*.145,Y+.135,Math.cos(i*2.094+1.047)*.145,.3,.02,.03,{ry:i*2.094+1.047})}
  else if(type==='ikikose'){b.sph(c1,0,Y+.03,0,.14,{ky:.7});b.box(c1,0,Y+.12,.07,.46,.17,.04,{rx:-.1});b.box(c1,0,Y+.14,-.06,.42,.2,.04,{rx:.1});b.box(c2,.1,Y+.13,.1,.05,.1,.02)}
  else if(type==='mitre'){b.cone(c2,0,Y+.17,.03,.145,.4,{n:8,kz:.7});b.box(c1,0,Y+.12,.11,.2,.24,.02,{rx:-.2});b.sph('#f6f9fb',0,Y+.38,.03,.03)}
  else if(type==='corno'){b.sph(c1,0,Y+.03,0,.15,{ky:.6});b.cone(c1,0,Y+.17,-.07,.1,.24,{n:8,rx:-.35});b.cyl(c2,0,Y,0,.155,.155,.06,{n:16})}
  else if(type==='tac'){b.cyl('#e8bd55',0,Y+.05,0,.15,.14,.07,{n:16});for(let i=0;i<8;i++)b.cone(i%2?'#e2432f':'#e8bd55',Math.sin(i*.785)*.14,Y+.12,Math.cos(i*.785)*.14,.03,.1,{n:4})}
  else if(type==='peruk'){b.sph(c1,0,Y+.03,-.03,.17,{ky:.8});b.sph(c1,.13,Y-.13,-.02,.09,{ky:1.7});b.sph(c1,-.13,Y-.13,-.02,.09,{ky:1.7});b.sph(c1,0,Y-.12,-.12,.13,{ky:1.4})}
  else if(type==='takke'){b.sph(c1,0,Y+.01,-.01,.145,{ky:.75})}
  else if(type==='kapson'){b.sph(c1,0,Y-.055,-.045,.168,{ky:1.12,n:16});b.sph(c1,0,Y+.05,-.09,.12,{ky:.9,kz:1.2,n:8});b.cone(c1,0,Y+.07,-.2,.07,.16,{rx:-1.9,n:7});for(let i=0;i<9;i++){const a=-2.1+i*.525;b.box(i%2?c1:c2,Math.sin(a)*.148,Y-.05+Math.cos(a)*.165,.062,.095,.05,.12,{rz:-a,rx:.12})}b.cyl(c1,0,Y-.25,-.03,.12,.2,.16,{n:16,kz:.85})}
  else if(type==='yemeni'){b.sph(c1,0,Y-.03,-.03,.17,{ky:1.1});b.cyl(c1,0,Y-.25,-.04,.13,.2,.28,{n:14})}
  for(let i=bas_;i<b.t.length;i++)b.t[i]||=tur_
}

/* --- insan --- */
const SKIN=['#f1c9a5','#dca57c','#c98f68','#a56b47','#75482f'];
const DEFLOOK={boy:1,en:1,yuz:1,burun:1,ten:'#c98f68',goz:'#4a2f1b',sac:'kisa',sacR:'#24160e',sakal:'kisa',sakalR:'#24160e'};
const randLook=()=>({...DEFLOOK,boy:rand(.94,1.05),en:rand(.9,1.15),yuz:rand(.92,1.08),burun:rand(.8,1.4),ten:pick(SKIN.slice(0,4)),sac:'kisa',sakal:pick(['yok','biyik','kisa','uzun','pala']),sacR:pick(['#24160e','#4a2c16','#7d5a34','#8b8b88']),sakalR:pick(['#24160e','#4a2c16','#7d5a34'])});
function headInto(b,k,o){
  const w=k.yuz,sd=o.sade,B=k.sakalR,h=k.sacR,kapali=o.hat&&o.hat!=='tac',ort=['migfer','celik','kapson','yemeni','peruk'].includes(o.hat),T={t:TEN},kiz='#'+new THREE.Color(k.ten).lerp(new THREE.Color('#b0503f'),.3).getHexString();
  b.halka('boyun'+(sd?1:0),k.ten,[[-.05,.072,.066,0,-.012],[0,.062,.061,0,-.012],[.05,.057,.059,0,-.008],[.1,.055,.06,0,-.004]],{n:sd?7:11,alt:0},T);
  b.add(basGeo(sd),k.ten,0,0,0,{t:TEN,sx:w,c2:kiz});
  b.add(burunGeo(sd),k.ten,0,.19,.1085,{t:TEN,sx:.75+.3*k.burun,sy:.9+.1*k.burun,sz:.55+.5*k.burun});
  for(const s of[1,-1]){b.add(kulakGeo(),k.ten,s*.106*w,.196,-.004,{t:TEN,q:s<0?_q0.setFromEuler(_e.set(0,0,0)):_q0.identity(),sx:s});
    b.sph('#f4efe6',s*.041*w,.212,.0905,.0172,{t:TEN,n:sd?6:10});b.sph(k.goz,s*.0405*w,.2115,.1025,.0096,{t:TEN,kz:.72,n:sd?6:10});if(!sd){b.sph('#08080c',s*.0405*w,.2115,.108,.0048,{kz:.55,n:7});b.sph('#ffffff',s*.0405*w+.0022,.2142,.1105,.0013,{n:5});b.sph(k.ten,s*.041*w,.2005,.093,.0165,{t:TEN,ky:.42,n:8});b.sph(k.ten,s*.0135*(.75+.3*k.burun),.1675,.1145,.0072,{t:TEN,kz:1.25,n:6})}
    else b.box(B,s*.041*w,.244,.108,.045,.009,.012,{rz:-s*.1,t:KURK})}
  if(k.sac!=='kel'){const alt=k.sac==='uzun';if(ort);else if(!kapali||alt)b.add(sacGeo(alt?'uzun':'kisa',sd),h,0,0,0,{t:KURK,sx:w});else b.halka('ense'+(sd?1:0),h,[[.225,.114,.118,0,-.012],[.17,.111,.112,0,-.016],[.12,.088,.088,0,-.026]],{n:sd?8:14,alt:1,uc:0,f:u=>Math.cos(u)>.1?.82:1.03},{t:KURK,sx:w});if(k.sac==='topuz'&&!kapali)b.sph(h,0,.372,-.05,.045,{t:KURK})}
  if(!o.pece){
    if(k.sakal==='kisa'||k.sakal==='uzun')b.add(sakalGeo(k.sakal,sd),B,0,0,0,{t:KURK,sx:w});
    if(k.sakal!=='yok')for(const s of[1,-1]){const u=k.sakal==='pala'?1:0,g=sd?5:7;b.boru('biyik'+s+u+g,B,u?[[0,.136,.1255],[s*.018,.1345,.1245],[s*.04,.131,.114],[s*.062,.139,.1],[s*.073,.153,.093]]:[[0,.1355,.125],[s*.015,.134,.1235],[s*.03,.1265,.1155],[s*.04,.1155,.1055]],u?[.0055,.0085,.0078,.005,.0018]:[.005,.0072,.0058,.0022],{n:g,t:KURK,sx:w})}
  }else{b.sph(o.pece,0,.115,.022,.112,{kx:.98*w,ky:.82,n:sd?8:14,t:KUMAS});b.halka('pece'+(sd?1:0),o.pece,[[.1,.09,.1,0,.012],[.03,.085,.09,0,.01],[-.05,.13,.12]],{n:sd?8:14,alt:1,uc:0,f:bezKat(7,.06)},{t:KUMAS})}
  if(o.hat)hat(b,o.hat,o.hatC||'#f6f9fb',o.hatC2||'#a9cdd6')}
const _q0=new THREE.Quaternion();
/* giysili beden parçaları; e en, s sade */
const GOVDE=[[-.03,.15,.112],[.05,.147,.108,0,-.002],[.13,.151,.112,0,.001],[.23,.168,.123,0,.006],[.33,.184,.13,0,.006],[.405,.19,.122,0,0],[.462,.183,.102,0,-.008],[.498,.142,.086,0,-.012],[.53,.092,.075,0,-.01],[.555,.066,.066,0,-.008]];
function human(look,out={}){
  const k={...DEFLOOK,...look},o={coat:'#157f86',coat2:'#0f5f66',pants:'#2b3345',boots:'#2a1a12',belt:'#c5301e',...out};
  const root=grp(),body=grp(0,0,0,root),e=k.en,P={};root.rotation.order='YXZ';
  body.scale.setScalar(k.boy);
  // gövde
  const sd=o.sade?1:0,tl=IN.touch?1:0,hips=grp(0,.92,0,body),K2={t:KUMAS},EX={t:KUMAS,sx:e,sz:lerp(1,e,.8)},ez=EX.sz;let b=new Build;const hm=o.hamam;
  const zOn=y=>{let i=0;while(i<GOVDE.length-2&&GOVDE[i+1][0]<y)i++;const A=GOVDE[i],B=GOVDE[i+1],t=(y-A[0])/(B[0]-A[0]);return(lerp(A[2],B[2],t)+lerp(A[4]||0,B[4]||0,t))*ez};
  b.halka('govde'+sd,o.coat,sd?GOVDE.filter((_,i)=>i%2===0||i===9):GOVDE,{n:sd?8:tl?12:18,alt:sd||tl?0:1},hm?{...EX,t:TEN}:EX);
  if(o.gogus)b.halka('gogusP'+sd,o.pes,[[.03,.156,.118],[.13,.158,.119],[.23,.176,.131,0,.006],[.33,.192,.139,0,.006],[.4,.196,.13]],{n:sd?8:18,alt:sd?0:1,uc:0},EX);
  if(!sd&&!o.zirh&&!o.parcali&&!hm)b.boru('pat',o.coat2,[.02,.1,.2,.3,.4,.47,.51].map(y=>{const g=GOVDE,i=Math.max(1,g.findIndex(q=>q[0]>=y)),t=(y-g[i-1][0])/(g[i][0]-g[i-1][0]);return[0,y,lerp(g[i-1][2],g[i][2],t)+lerp(g[i-1][4]||0,g[i][4]||0,t)+.0015]}),[.03,.03,.031,.033,.033,.03,.022],{...EX,n:8,ky:.18,t:KUMAS});
  if(!sd){if(!o.zirh&&!o.parcali&&!hm)for(let j=0;j<6;j++)b.sph(o.dugme||o.nokta||'#d8b060',0,.12+j*.06,zOn(.12+j*.06)+.006,.0085,{t:METAL,n:6});
    b.halka('kusak',o.belt,[[-.005,.153,.114],[.012,.165,.125],[.03,.161,.121],[.046,.167,.127],[.064,.161,.121],[.08,.165,.124],[.098,.152,.112]],{n:18,alt:1,uc:0,f:(u,t)=>1+.012*Math.sin(u*5+t*9)},EX);
    b.boru('uc',o.belt,[[.075,.055,.115],[.09,-.02,.135],[.098,-.12,.147],[.1,-.2,.158]],[.018,.026,.03,.034],{...EX,n:6,ky:.35})}
  else{b.halka('kusak1',o.belt,[[0,.163,.123],[.09,.163,.123]],{n:8,alt:0,uc:0},EX);b.box(o.coat2,0,.3,zOn(.3)-.004,.06,.4,.02)}
  if(o.etek!==0){const E=(o.etek||.27)*.9;b.halka('etek'+E+sd,o.pes||o.coat,[[.045,.153,.114],[0,.172,.134],[-.06,.186,.15],[-.18,lerp(.186,E,.5),lerp(.15,E*.8,.5)],[-.3,lerp(.186,E,.85),lerp(.15,E*.8,.85)],[-.37,E*.97,E*.79]],{n:sd?9:tl?20:30,alt:sd||tl?0:1,uc:2,f:sd?null:bezKat(9,.075,.15)},EX);
    if(!sd)b.halka('etekU'+E,hm?'#f1f4ee':o.coat2,[[-.335,E*.95,E*.765],[-.372,E*.985,E*.8]],{n:30,alt:0,uc:0,f:u=>1.008+.069*(.6*Math.cos(u*9)+.4*Math.cos(u*15+1))},EX)}
  if(o.serit)for(let i=-2;i<3;i++)b.box(o.serit,i*.062*e,.3,.098*e-Math.abs(i)*.012,.024,.36,.07*e,K2);
  if(o.hamail){b.boru('hamail',o.hamail,[[-.15,.47,.045],[-.1,.4,.108],[0,.27,.138],[.09,.13,.112],[.14,.04,.05]],[.024,.024,.024,.024,.024],{...EX,ky:.22,n:6,t:DERI});b.halka('kemer'+sd,o.hamail,[[.035,.168,.128],[.08,.168,.128]],{n:sd?8:18,alt:0,uc:0},{...EX,t:DERI});for(const x of[-.12,.12])b.box('#6b4423',x*e,.035,.125*e,.065,.085,.045,{t:DERI})}
  if(o.capraz)for(const s of o.capraz2?[1,-1]:[1])b.boru('capraz'+s,o.capraz,[[-s*.155,.46,.045],[-s*.1,.4,.108],[0,.27,.138],[s*.09,.13,.112],[s*.14,.05,.05]],[.027,.027,.027,.027,.027],{...EX,ky:.2,n:6,t:DERI});
  if(o.zirh&&!o.parcali){b.halka('zirhG'+sd,o.zirh,[[.1,.166,.13],[.2,.182,.142],[.32,.204,.152,0,.004],[.41,.206,.14],[.47,.18,.114,0,-.008]],{n:sd?8:18,alt:sd?0:1,uc:0},{...EX,t:METAL});b.box(o.zirh2||'#e8bd55',0,.29,.153*ez,.014,.33,.014,{t:METAL})}
  if(o.pul)for(let r=0;r<5;r++)for(let i=-2;i<3;i++)b.box((r+i)&1?o.pul:'#4d5861',i*.058*e,.13+r*.066,.108*ez-Math.abs(i)*.012,.052,.06,.05,{t:METAL,ry:i*.24,rx:-.12});
  if(o.nokta&&!sd)for(const[x,y]of[[-.075,.38],[.075,.38],[-.078,.27],[.078,.27],[-.07,.17],[.07,.17]])for(const[u,v]of[[-.013,0],[.013,0],[0,-.021]])b.sph(o.nokta,(x+u)*e,y+v,zOn(y)-.017,.0095,{t:METAL,n:6,kz:.6});
  if(o.yaka)b.halka('yaka'+sd,o.yaka,[[.485,.14,.098,0,-.012],[.53,.108,.095,0,-.008],[.565,.094,.09,0,-.002]],{n:sd?8:16,alt:0,uc:0,f:(u)=>1+.05*Math.cos(u*12)},EX);
  if(o.kanat)for(const s of[1,-1])for(let i=0;i<9;i++)b.box(i%2?'#f6f9fb':'#cfd8dc',s*(.12+.01*i),.35+i*.13,-.17-Math.sin(i*.33)*.12+(i>6?(i-6)*.09:0),.075,.15,.12,{rx:-.4+i*.12});
  if(o.kurkyaka)b.halka('kurkY'+sd,o.kurkyaka,[[.385,.22,.15],[.44,.225,.152,0,-.004],[.5,.18,.13,0,-.01],[.555,.116,.108,0,-.01]],{n:sd?8:20,alt:sd?0:1,uc:0,f:(u,t)=>1+.025*Math.sin(u*17+t*9)},{...EX,t:KURK});
  if(!sd&&!hm&&!o.parcali){
    // Kaftanın arka yakası, çapraz deri kayış ve işlemeli kemer
    b.halka('arkaYaka',o.coat2,[[.464,.188,.11,0,-.012],[.487,.172,.101,0,-.012],[.525,.11,.081,0,-.012]],{n:16,alt:1,uc:0},EX);
    if(o.pece){
      b.boru('deriAskı','#553422',[[-.146,.482,-.069],[-.119,.438,-.109],[-.065,.35,-.135],[.005,.264,-.135],[.076,.167,-.109],[.126,.09,-.082]],[.024,.027,.027,.027,.027,.024],{...EX,n:8,ky:.27,t:DERI});
      for(let j=0;j<4;j++)b.box('#bc914e',(-.019+j*.011)*e,.296-j*.015,-.143*ez,.054,.006,.008,{rz:.64,t:METAL});
      b.box('#54321f',.13*e,.035,-.098*ez,.104,.111,.065,{rz:.12,t:DERI});
      b.box('#73432a',.13*e,.059,-.135*ez,.108,.052,.014,{rz:.12,t:DERI});
      b.sph('#e4b761',.13*e,.042,-.146*ez,.012,{t:METAL,n:6});
      for(const y of [.009,.083])b.halka('belTel'+y,'#c99a51',[[y,.169,.13],[y+.007,.169,.13]],{n:20,alt:0,uc:0},{...EX,t:METAL});
      for(let j=0;j<2;j++)b.halka('inceSerit'+j,o.coat2,[[-.294-j*.021,.239+j*.002,.19+j*.003],[-.301-j*.021,.24+j*.002,.191+j*.003]],{n:30,alt:0,uc:0,f:bezKat(9,.073,.15)},EX);
    }
  }
  hips.add(b.mesh());P.torso=hips;
  P.head=grp(0,.538,-.004,hips);P.head.scale.setScalar(.9);b=new Build;headInto(b,k,o.parcali?{...o,hat:null}:o);P.head.add(b.mesh());
  let yuz=null;if(!sd){yuz=new Yuz(k,o);P.head.add(yuz.m)}
  if(o.pelerin){const q=new Build;P.cape=grp(0,.485,-.07,hips);q.add(pelerinGeo(sd),o.pelerin,0,0,0,{t:KUMAS,sx:e});
    q.halka('omuzluk'+sd,o.pelerin,[[-.13,.232,.146,0,.064],[-.09,.226,.143,0,.062],[-.035,.216,.135,0,.06],[.02,.15,.112,0,.056],[.055,.1,.094,0,.058]],{n:sd?8:18,alt:sd?0:1,uc:0},EX);P.cape.add(q.mesh())}
  // kollar ve bacaklar: 0 sağ (-x), 1 sol
  P.ua=[];P.fa=[];P.th=[];P.sh=[];P.hand=[];
  const sl=o.kol||o.coat,ek=lerp(1,e,.75),KE={t:KUMAS,sx:ek,sz:ek},KT=hm?{...KE,t:TEN}:KE,nK=sd?6:tl?8:12;
  for(const i of[0,1]){const s=i?1:-1,kat=(u,t)=>1+.035*Math.sin(u*3+t*17+i)*Math.min(1,t*2);
    const ua=grp(s*.182*e,.442,-.006,hips);b=new Build;b.halka('ustkol'+s+sd,sl,[[.044,.018,.024,-s*.028],[.034,.042,.05,-s*.018],[.006,.058,.062,-s*.002],[-.05,.0565,.06,s*.002],[-.13,.049,.053],[-.21,.0455,.049],[-.285,.044,.047],[-.305,.03,.032]],{n:nK,alt:sd||tl?0:1,f:sd?null:kat},KT);if(o.zirh&&!o.parcali)b.halka('omuzZ'+s+sd,o.zirh,[[.05,.02,.03,-s*.014],[.04,.055,.062,-s*.006],[0,.071,.074,s*.002],[-.055,.072,.074,s*.004]],{n:nK,alt:0,uc:1},{...KE,t:METAL});ua.add(b.mesh());
    const fa=grp(0,-.28,0,ua);b=new Build;b.halka('onkol'+sd,o.parcali?sl:o.kolluk||sl,[[.026,.026,.03],[.008,.042,.045],[-.05,.0455,.0475],[-.12,.041,.043],[-.2,.0335,.036]],{n:nK,alt:sd||tl?0:1,f:sd?null:kat},{...KE,t:hm?TEN:o.kolluk?DERI:KUMAS});b.halka('manset'+sd,o.manset||o.belt,[[-.182,.037,.04],[-.19,.0405,.0435],[-.222,.0385,.0415],[-.228,.03,.033]],{n:nK,alt:0},KT);
    if(o.oyuncu){
      const av=avucKur(s,k.ten);(P.avuc??=[]).push(av);av.position.set(0,-.29,0);
      av.quaternion.setFromEuler(new THREE.Euler(1.37,Math.PI,0)).invert();
      fa.add(av);b.sph(k.ten,0,-.23,0,.028,{ky:1.18,t:TEN})
    }else b.add(elGeo(s,o.silah||o.tut?i===0:0,sd),k.ten,0,0,.0,{t:TEN,sx:1.04,sy:1,sz:1.04});
    fa.add(b.mesh());
    const hand=grp(0,-.29,0,fa);
    const th=grp(s*.088*e,0,0,body);th.position.y=.9;b=new Build;b.halka('uyluk'+sd,o.pants,[[.04,.035,.045],[.01,.062,.075],[-.08,.08,.092],[-.2,.081,.09],[-.32,.072,.08],[-.4,.068,.074],[-.445,.05,.056]],{n:nK,alt:sd||tl?0:1,f:sd?null:(u,t)=>1+.045*Math.sin(u*4+t*7+i*2)*t},KE);th.add(b.mesh());
    const sh=grp(0,-.42,0,th);b=new Build;b.halka('baldir'+sd,o.boots,[[-.035,.06,.063],[-.05,.0645,.0675],[-.13,.0595,.0655,0,-.007],[-.23,.049,.0545,0,-.004],[-.34,.042,.048],[-.42,.043,.05]],{n:nK,alt:sd||tl?0:1},{t:hm?TEN:DERI,sx:ek,sz:ek});if(!sd&&!hm)b.halka('konc',o.belt,[[-.032,.0665,.069],[-.06,.0675,.071]],{n:nK,alt:0,uc:0},KE);b.halka('diz'+sd,hm?k.ten:o.pants,[[.035,.045,.05],[.01,.064,.07],[-.03,.066,.071],[-.055,.055,.06]],{n:nK,alt:0},KT);
    b.halka('ayak'+sd,o.boots,[[-.085,.022,.026,0,.445],[-.072,.037,.043,0,.434],[-.02,.044,.056,0,.42],[.045,.0475,.042,0,.4345],[.11,.0475,.029,0,.447],[.158,.036,.0195,0,.4545],[.185,.012,.009,0,.4555]],{n:sd?6:12,alt:sd||tl?0:1},{t:hm?TEN:DERI,rx:Math.PI/2});if(!sd&&!hm)b.box('#17100b',0,-.4705,.045,.078,.011,.21,{t:DERI});sh.add(b.mesh());
    P.ua.push(ua);P.fa.push(fa);P.th.push(th);P.sh.push(sh);P.hand.push(hand)}
  const h={root,body,P,yuz,ph:Math.random()*6,setW(m){P.hand[0].clear();m&&P.hand[0].add(m)},setL(m){P.hand[1].clear();m&&P.hand[1].add(m)}};
  if(o.silah)h.setW(weapon(o.silah,o.kademe||2));
  h.tip=o.silah;h.plaka={};h.ph0=h.ph;
  if(o.parcali){
    const metal=o.zirh||'#626b73',edge=o.zirh2||'#c69a54';
    function parca(id,parent,b,y,rad,soft=false){
      const m=b.mesh();parent.add(m);h.plaka[id]={m,y,rad,soft,evre:0}
    }
    b=new Build;hat(b,o.hat||'migfer',o.hatC||metal,o.hatC2||edge);
    parca('bas',P.head,b,.31,.146,!!o.hat&&o.hat!=='migfer');
    b=new Build;b.halka('gogusZ'+sd,metal,[[.095,.164,.128],[.11,.17,.134],[.2,.182,.144,0,.003],[.32,.205,.155,0,.005],[.41,.207,.142],[.468,.182,.116,0,-.008],[.478,.15,.1,0,-.01]],{n:sd?8:20,alt:sd?0:1,uc:0},{...EX,t:METAL});
    for(const[y,x,z]of[[.12,.176,.14],[.442,.2,.134]])b.halka('gogusK'+y+sd,edge,[[y-.012,x,z,0,-.002],[y,x+.005,z+.005,0,-.002],[y+.012,x,z,0,-.002]],{n:sd?8:20,alt:0,uc:0},{...EX,t:METAL});
    if(!sd)b.sph(edge,0,.315,.157*ez,.042,{kz:.3,n:12,t:METAL});
    parca('gogus',hips,b,.3,.158*e);
    for(const i of [0,1]){const s=i?1:-1;
      b=new Build;for(let j=0;j<(sd?1:3);j++)b.halka('omuzP'+s+j,j===2?edge:metal,[[.056-j*.044,.02+j*.03,.026+j*.03,-s*(.012-j*.006)],[.042-j*.044,.058+j*.006,.066+j*.004,-s*(.004-j*.002)],[.004-j*.042,.0725+j*.002,.077+j*.001,s*.003],[-.016-j*.042,.074+j*.002,.0785+j*.001,s*.004]],{n:nK,alt:0,uc:j?0:1},{...KE,t:METAL});
      parca('omuz'+i,P.ua[i],b,-.04,.078*e);
      b=new Build;b.halka('kolP'+sd,o.kolluk||metal,[[-.03,.05,.053],[-.05,.0525,.055],[-.12,.0475,.0495],[-.185,.0415,.044]],{n:nK,alt:0,uc:0},{...KE,t:METAL});if(!sd)b.halka('kolK',edge,[[-.17,.0445,.047],[-.19,.0445,.047]],{n:nK,alt:0,uc:0},{...KE,t:METAL});
      parca('kol'+i,P.fa[i],b,-.11,.05*e)
    }
  }
  return h}
/* yordamsal canlandırma. a: speed,yon,crouch,atk(0..1),block,aim,dead(0..1),ride,sit,kneel,carry,omuz,hava,bogul,vuruldu,yat,uzun,bas(baş dönüşü),konus,jest,ey{ad,t} */
/* iki kemikli bacak: ayak d kadar önde, y kadar yerden yüksek, kalça h yükseklikte */
const bacak=(d,y,h)=>{const a=.42,b=.475,H=Math.max(.05,h-y),l=clamp(Math.hypot(d,H),.2,a+b-.003),k=Math.acos(clamp((a*a+b*b-l*l)/(2*a*b),-1,1));return[-(Math.atan2(d,H)+Math.acos(clamp((a*a+l*l-b*b)/(2*a*l),-1,1))),Math.PI-k]};
const yumus=t=>t*t*(3-2*t);
function sapKavra(B){
 const arm=B.ua[1],fore=B.fa[1],right=B.hand[0],t=B.torso;
 const target=t.worldToLocal(right.localToWorld(new THREE.Vector3(0,0,.23))).sub(arm.position);
 const length=clamp(target.length(),.045,.568),dir=target.normalize();
 const pole=new THREE.Vector3(.82,-.84,-.26);pole.addScaledVector(dir,-pole.dot(dir)).normalize();
 const proj=(.28*.28-.29*.29+length*length)/(2*length);
 const elbow=dir.clone().multiplyScalar(proj).addScaledVector(pole,Math.sqrt(Math.max(0,.28*.28-proj*proj)));
 const down=new THREE.Vector3(0,-1,0);
 arm.quaternion.setFromUnitVectors(down,elbow.clone().normalize());
 fore.quaternion.setFromUnitVectors(down,dir.multiplyScalar(length).sub(elbow).normalize().applyQuaternion(arm.quaternion.clone().invert()))
}
/* Eylem süresini değiştirmeden, gerçek temas anlarına göre poz örnekle. */
function isPoz(e){
 const t=e.t,S=x=>yumus(clamp(x,0,1)),p=e.an||[],n=p.length||4,i=Math.min(n-1,Math.floor(t*n));
 const u=t*n-i,hit=clamp((p[i]?.[0]??((i+.6)/n))*n-i,.36,.86),d=u-hit;
 const g=S(u/(hit*.72))*(1-S((u-hit*.72)/(hit*.28))),v=d<0?0:Math.exp(-d*13)*Math.sin(d*72)*(e.tas?.19:.06);
 const lift=S((t-.18)/.32)*(1-S((t-.66)/.34)),turn=S((t-.4)/.19)*(1-S((t-.68)/.32));
 return {g,v,pry:Math.sin(Math.PI*S(d/(1-hit))),lift,turn,knee:Math.sin(Math.PI*S(t/.36)),hoist:S((t-.43)/.24),tap:Math.max(0,1-Math.abs(t-.75)*18)};
}
function elAleti(e,el){
 let m=el.children.find(o=>o.name==='isAleti');
 const ad=e?.ad;
 if(m&&m.userData.ad!==ad){el.remove(m);m.geometry.dispose();m=null}
 if(ad!=='direk'&&ad!=='kurek')return;
 if(!m){const b=new Build;
  if(ad==='direk'){b.cyl('#995e34',0,0,.13,.018,.021,.36,{rx:1.57});b.box('#594536',0,0,.28,.12,.16,.09)}
  else for(let j=0;j<7;j++)b.sph('#624128',Math.sin(j*5)*.056,.033,.91+Math.cos(j*5)*.07,.055,{n:5});
  m=b.mesh();m.name='isAleti';m.userData.ad=ad;el.add(m)}
 m.visible=ad==='direk'?e.t>.62:e.t>.18&&e.t<.52;
}
function anim(h,a,dt){
  const P=h.P,sp=a.speed||0,TAU=Math.PI*2,kos=sp>4.6&&!a.crouch,k=Math.min(1,dt*12),kb=Math.min(1,dt*24);h.t=(h.t||0)+dt;
  const f=a.crouch?.78+sp*.36:kos?1.75+sp*.13:.72+sp*.31,st=kos?.4:a.crouch?.64:.58;if(sp>.1)h.ph+=dt*f*TAU*(a.yon||1);
  const w=clamp(sp/.9,0,1),X=Math.min(sp*st/(2*f),kos?.5:.52),c1=Math.cos(h.ph),c2=Math.cos(h.ph*2);
  let y=a.crouch?-.33+c2*.012*w:kos?-.07+c2*.035:-.022*w+c2*.016*w,tx=a.crouch?.58:sp*.026,ty=c1*(kos?.2:.09)*w,tz=0,hx=a.crouch?-.5:0,hy=a.bas||0,am=kos?.95:.42,
    ua=[[c1*am*w,.08],[-c1*am*w,.08]],fa=kos?[-1.45,-1.45]:[-.22-w*.25,-.22-w*.25],bc=[];
  for(const i of[0,1]){let p=(h.ph/TAU+i*.5)%1;if(p<0)p+=1;let d,v=0;if(p<st)d=X*(1-2*p/st);else{const q=(p-st)/(1-st);d=X*(2*yumus(q)-1);v=Math.sin(q*Math.PI)*(kos?.3:a.crouch?.13:.12)}
    const d0=a.crouch?(i?.22:-.2):(i?.05:-.04);bc.push([lerp(d0,d+(a.crouch?.02:0),w),v*w])}
  if(sp<.1){tx+=Math.sin(h.t*1.6)*.014;ua[0][1]+=Math.sin(h.t*1.6)*.012;ua[1][1]+=Math.sin(h.t*1.6)*.012;tz=Math.sin(h.t*.55+h.ph)*.018}
  if(a.crouch){ua=[[-.62+c1*.16*w,.2],[-.75-c1*.16*w,.22]];fa=[-1.05,-1.2]}
  if(a.uzun&&!a.combat&&!a.crouch){ua[0]=[-.45+c1*.05*w,.06];fa[0]=-1.85}
  if(a.weapon&&!a.crouch&&a.combat){ua[0]=[-.75+c1*.15*w,.12];fa[0]=-.9;ua[1]=[-.45,.25];fa[1]=-.9;tx+=.08;if(sp<.1){y-=.06+Math.sin(h.t*5)*.012;bc=[[-.2,0],[.22,0]]}}
  if(a.hava){bc=[[.2,.24],[-.18,.12]];ua=[[-.5,.75],[-.5,.75]];fa=[-.5,-.5];tx+=.12}
  if(a.in>0){y-=.26*a.in;tx+=.35*a.in}
  if(a.jest&&sp<.1){const t=a.jest.t,g=Math.sin(Math.min(1,Math.min(t,1-t)*5)*Math.PI/2);if(a.jest.ad==='esne'){ua[1]=[lerp(ua[1][0],-1.75,g),.1-.35*g];fa[1]=lerp(fa[1],-2,g);hx-=.3*g;tx-=.08*g}
    else if(a.jest.ad==='kasin'){ua[1]=[lerp(ua[1][0],-2.35,g),.1+.25*g];fa[1]=lerp(fa[1],-2+Math.sin(h.t*16)*.14,g);tz+=.05*g}
    else if(a.jest.ad==='ufuk'){ua[1]=[lerp(ua[1][0],-1.9,g),.1];fa[1]=lerp(fa[1],-1.75,g);hy+=Math.sin(t*TAU)*.8*g;tx+=.1*g}
    else{ua[0][0]=lerp(ua[0][0],-.2,g);ua[1]=[lerp(ua[1][0],-2.9,g),.12+.2*g];fa[1]=lerp(fa[1],-.25,g);ty+=Math.sin(t*TAU)*.25*g;tx-=.12*g}}
  if(a.konus){const q=h.t*2.3+h.ph;ua[1]=[-.6+Math.sin(q)*.28,.15+Math.sin(q*.7)*.12];fa[1]=-1.25+Math.sin(q*1.7)*.35;hx+=Math.sin(q*1.3)*.07;hy+=Math.sin(q*.6)*.15}
  if(a.block){ua[0]=[-1.35,-.5];fa[0]=-1.1}
  if(a.carry){ua=[[-1.2,.1],[-1.2,.1]];fa=[-.5,-.5]}
  if(a.it){const g=a.itg||0;ua=[[-1.32-g*.12,.12],[-1.32-g*.12,.12]];fa=[-.35+g*.3,-.35+g*.3];tz=.04*c1*w;tx=.42+g*.16;hx=-.1;y-=.07;if(sp<.1)bc=[[-.32-g*.08,0],[.2,0]]}
  if(a.omuz){ua[0]=[-1.95,.42];fa[0]=-1.75;tx+=.2;tz=.09+c1*.03*w;hx-=.12;y-=.03}
  if(a.aim){ua[1]=[-1.5,.05];fa[1]=-.05;ua[0]=[-1.45,.55];fa[0]=-1.75+(1-a.aim)*.5}
  if(a.atk>0){const q=a.atk,z=q<.35?yumus(q/.35):1-(q-.35)/.65;ua[0]=[q<.35?-.7-z*1.9:-2.6+(1-z)*2.1,.3-(1-z)*.7];fa[0]=-.5*z-.15;tx+=q<.35?-.12*z:.3*z;ty=q<.35?-.45*z:.5*z;if(sp<.5)bc=[[-.18,0],[.12+.2*z,0]]}
  if(a.sapla&&a.atk>0){const q=a.atk,g=q<.35?yumus(q/.35):1-yumus((q-.35)/.65)*.7,b=q<.35?0:g;ua[0]=q<.35?[.8*g-.1,.1]:[lerp(-.1,-.55,b),.02];fa[0]=q<.35?-1.05*g:-.06;ua[1]=[-.75-b*.35,-.3];fa[1]=-.75+b*.45;tx=q<.35?-.08*g:.42*b;ty=q<.35?-.5*g:.45*b;if(sp<.5)bc=[[-.3*b-.1,0],[.18+.24*b,0]];y-=.07*b}
  if(a.boru){ua[1]=[-1.55,-.2];fa[1]=-1.3;hx=-.3;tx=-.12+Math.sin(h.t*3)*.02}
  if(a.vuruldu>0){const g=Math.sin(Math.min(1,a.vuruldu*3)*Math.PI/2);tx-=.45*g;tz+=.2*g;hx+=.4*g;ua=[[-.6*g,.7*g],[-.9*g,.8*g]];bc=[[-.28*g,0],[.1,0]]}
  if(a.bogul){ua=[[-1.75+Math.sin(h.t*19)*.12,-.25],[-1.75+Math.sin(h.t*17)*.12,-.25]];fa=[-1.95,-1.95];tx=-.3+Math.sin(h.t*13)*.05;hx=-.3;y-=.08;bc=[[.12,Math.max(0,Math.sin(h.t*12))*.12],[.22,Math.max(0,-Math.sin(h.t*12))*.14]]}
  const e=a.ey;let diz=a.kneel;
  if(e){const t=e.t,q=h.t*5.2;
    if(e.ad==='may'){
      const g=yum01(0,.18,t)*(1-yum01(.83,1,t));hx=.33*g;ty=-.15*g;tx=.12*g;
      ua=[[-.83*g,.16],[-.99*g,.13]];fa=[-.31-.92*g+.09*Math.sin(t*31),-.23-.62*g];bc=[[-.16,0],[.13,0]]
    }else if(e.ad==='sar'){diz=1;tx=.62+Math.sin(q*.5)*.1;hx=.2;ty=Math.sin(q*.5)*.2;ua=[[-.95-Math.sin(q)*.42,.12+Math.cos(q)*.2],[-.95+Math.sin(q)*.42,.12-Math.cos(q)*.2]];fa=[-.55-Math.cos(q)*.3,-.55+Math.cos(q)*.3]}
    else if(e.ad==='kaz'){const {g,v,pry}=isPoz(e);ua=[[-.58-2.08*g+v,-.32],[-.81-1.9*g,-.46]];fa=[-.38-.4*g-.28*pry,-.3-.5*g];tx=.67-.85*g-.16*pry;ty=.24-.63*g+.17*pry;tz=.08*pry;y=-.15+.14*g;bc=[[-.23,0],[.24,.04*g]]}
    else if(e.ad==='kurek'){const {lift:g,turn:q,knee:j}=isPoz(e);ua=[[-.5-1.6*g,-.35],[-.78-1.55*g,-.4]];fa=[-.3-.61*g,-.28-.44*g];tx=.64-.78*g;ty=1.28*q-.28*g;y=-.17+.13*g;bc=[[-.21,0],[.22+.12*j,.2*j]]}
    else if(e.ad==='direk'){const {hoist:g,tap:v}=isPoz(e),s=Math.sin(t*12.57);ua=[[-1.5-s*.72-g+v*.72,.16],[-1.5+s*.72-g,.16]];fa=[-.5,-.4];ty=.36*s*(1-g);tx=.32-.46*g;hx=-.32*g;y=-.13*(1-g)}
    else if(e.ad==='sirtla'){diz=0;const g=yumus(t);y=-.4*(1-g);tx=.8*(1-g)+.15;bc=[[-.15,0],[.2,0]];ua=[[lerp(-.7,-2,g),.3],[lerp(-.7,-1.6,g),.1]];fa=[lerp(-.3,-1.7,g),lerp(-.3,-1.1,g)]}
    else if(e.ad==='firlat'){const g=t<.45?yumus(t/.45):1,b=t<.45?0:yumus((t-.45)/.55);tx=-.15*g+.6*b;ty=-.5*g*(1-b)+.3*b;ua=[[-2.3*g+1.1*b,.3],[-2*g+.9*b,.15]];fa=[-1.4*(1-b),-1*(1-b)];bc=[[-.22,0],[.16+.16*b,0]];y=-.06*b}
    else if(e.ad==='kanca'){const g=clamp((t-.52)/.14,0,1);if(t<.52){ua[0]=[-2.75+Math.sin(h.t*13)*.22,.35+Math.cos(h.t*13)*.3];fa[0]=-.35;hx=-.35;ty=-.25}else{ua[0]=[-3+g*1.55,.2];fa[0]=-.25;tx=.28*g;ty=-.35+g*.65;hx=-.4}ua[1]=[-.8,.2];fa[1]=-.9;bc=[[-.24,0],[.22+g*.08,0]];y=-.05}
    else if(e.ad==='giy'){const g=Math.sin(t*Math.PI);ua=[[-2.4*g,.45*g],[-2.4*g,.45*g]];fa=[-1.7*g+Math.sin(q*2)*.2,-1.7*g-Math.sin(q*2)*.2];hx=.35*g}
    else if(e.ad==='bicak'){const g=t<.5?yumus(t*2):1-yumus((t-.5)*2);ua=[[t<.5?.7*g:-1.2*g-.3,.25],[-1.45,-.35]];fa=[-1.3,-1.35];tx=.12;bc=[[-.2,0],[.15,0]]}
    else if(e.ad==='bogma'){ua=[[-1.35,-.2],[-1.35,-.2]];fa=[-1+Math.sin(h.t*15)*.08,-1-Math.sin(h.t*15)*.08];tx=-.16;bc=[[-.26,0],[.14,0]];y=-.05}
    else if(e.ad==='ac'){diz=!e.sancak;tx=.45;ua=[[-1.05+Math.sin(q*2)*.15,.1],[-1.05-Math.sin(q*2)*.15,.1]];fa=[-.6,-.6];if(e.sancak){tx=.04;hx=-.28;ua=[[-1.86+.6*Math.sin(q*2),.12],[-1.86-.6*Math.sin(q*2),.12]]}}}
  let ham=null;
  if(a.ride){y=.02+Math.abs(Math.sin(h.t*(4+sp*.4)))*.03*Math.min(1,sp/4);tx=a.atk>0||a.aim?tx:sp>8?.35:.04;ham=[[-1.15,1.2],[-1.15,1.2]];if(!(a.atk>0||a.aim||a.block)){ua=[[-.75,.1],[-.75,.1]];fa=[-.7,-.7]}}
  if(a.sit){y=-.42;tz=0;ham=[[-1.5,1.5],[-1.5,1.5]];ua=[[-.45,.1],[-.45,.1]];fa=[-.7,-.7];if(a.uyur){hx=.55+Math.sin(h.t*1.3)*.06;tx=.12}}
  if(a.kap){const q=Math.sin(h.t*.8+h.ph)*.05;tx=-.1;ham=[[-1.38,1.15+q],[-1.38,1.15-q]];ua=[[.12,1.12],[.12,1.12]];fa=[-.32+q,-.32-q];hx=-.06}
  if(diz){y=-.42;ham=[[-1.5,1.5],[.15,1.7]];if(!e){tx=.25;hx=.35;ua=[[-.5,.1],[-.2,.1]];fa=[-1,-.4]}}
  if(a.tutuklu){tx=.55+.35*a.tutuklu;hx=.55;ua=[[.75,-.18],[.75,-.18]];fa=[-.5,-.5]}
  if(a.balta!==undefined){const g=a.balta;ham=null;bc=[[-.26,0],[.24,0]];if(g<1){ua=[[-.5-2.3*yumus(g),-.12],[-.5-2.3*yumus(g),-.12]];fa=[-.5,-.5];tx=-.16*g;hx=.25}else{const q=Math.min(1,g-1);ua=[[-2.8+2.2*q,-.12],[-2.8+2.2*q,-.12]];fa=[-.5+.35*q,-.5+.35*q];tx=-.16+.75*q;y=-.14*q}}
  if(a.climb){const q=Math.sin(h.t*7);tx=.1;hx=-.45;ua=[[-2.45+q*.5,.1],[-2.45-q*.5,.1]];fa=[-.55-q*.3,-.55+q*.3];ham=[[-1+q*.45,1.25-q*.35],[-1-q*.45,1.25+q*.35]]}
  const D=a.dead||0;if(D){h.yon??=pick([1,1,-1]);h.kv??=[rand(.3,1.3),rand(.3,1.3),rand(-.5,.4),rand(-.2,.5)];const q=yumus(Math.min(1,D*1.3));y=lerp(0,-.12,Math.sin(D*Math.PI));tx=.12*(1-q);ty=h.kv[2]*.3*q;hy=h.kv[2]*q;ua=[[-.35*q,h.kv[0]*q],[-.5*q,h.kv[1]*q]];fa=[-.6*q,-.25*q];ham=[[h.kv[3]*q*.5-.1,.25+.4*q*(1-D)],[-h.kv[3]*q*.6,.15+.5*h.kv[0]*q*.4]]}
  if(a.yat){y=0;tx=0;hx=0;hy=0;ham=[[0,.02],[-.05,.1]];ua=[[-.35,.05],[-.35,.05]];fa=[-1.1,-1.1]}
  if(a.arena&&!D&&!a.atk&&!a.vuruldu){const side=Math.sin(h.t*3+h.ph*.05);ty+=side*.19;tz+=side*.076;bc[0][0]-=.055;bc[1][0]+=.055}
  if(a.koru){tx=.66;y=-.32;ua=[[-2.48,.18],[-2.48,.18]];fa=[-1.44,-1.44];hx=.35}
  if(h.yuzAc!==false)ifade(h,a,dt);
  if(!D&&!ham&&!e&&!a.hava&&!a.it){
    const step=Math.sin(h.ph)*w;
    tz+=step*(kos?.052:.033);hy-=ty*.13;hx+=.017*c2*w;
    h.body.position.x=lerp(h.body.position.x,step*(kos?.026:.018),k);
    if(h.tip==='hancer'&&a.atk>0){
      const wind=yum01(0,.25,a.atk)*(1-yum01(.25,.38,a.atk)),jab=yum01(.24,.4,a.atk)*(1-yum01(.48,1,a.atk));
      ua[0]=[-.52+.84*wind-1.1*jab,.18-.28*jab];fa[0]=-1.3+1.21*jab;
      ty=-.41*wind+.53*jab;tx=.09+.28*jab;y-=.085*jab
    }
  }else h.body.position.x=lerp(h.body.position.x,0,k);
  if(a.it){const surge=a.itg||0;tx+=.08*w+.08*surge;ty+=.106*c1*w;tz+=.038*Math.sin(h.ph);fa[0]+=.09*c1*w;fa[1]-=.09*c1*w}
  if(P.cape){
    const cape=P.cape,target=.052+Math.min(sp,10)*.051+.043*Math.sin(h.t*4)+.18*(a.in||0);
    h.cv=((h.cv||0)+(target-cape.rotation.x)*78*dt)*Math.exp(-dt*9);
    cape.rotation.x+=dt*h.cv;cape.rotation.z=lerp(cape.rotation.z,.05*Math.sin(h.t*3)+ty*.26,k*.6)
  }
  if(h.yara&&!D&&!a.ride&&!a.yat&&!e){tz+=.08+.08*Math.sin(h.ph);y-=.055*Math.max(0,c1)*w;if(!a.atk&&!a.aim){ua[1]=[-.42,-.62];fa[1]=-1.45}}
  if(h.binme>0||h.inme>0){const up=h.binme>0,id=up?'binme':'inme',t=h[id]/(up?.62:.52);h[id]=Math.max(0,h[id]-dt);y+=(up?-.62:.54)*yumus(t);tz+=.47*Math.sin(t*Math.PI);tx+=.33*t;ua[1]=[-1.36,.2]}
  if(h.salute>0&&!a.atk&&!D){h.salute-=dt;ua[0]=[-1.19,-.55];fa[0]=-1.56;hx=.24}
  if(h.win>0&&!D){h.win-=dt;ua=[[-2.64,.32],[-2.72,.32]];fa=[-.26,-.26];hx=-.28}
  if(a.atk>0&&h.tip==='balta'){tx+=.26*Math.sin(a.atk*5);ua[0][0]-=.42*Math.sin(a.atk*3.14);ua[1]=[ua[0][0]+.12,-.46];fa[1]=fa[0]-.08}
  if(!D&&!a.atk&&!e&&!a.block&&!a.hava&&!a.ride&&!a.climb&&!a.carry&&!a.omuz&&!a.it&&!a.aim&&!a.yat&&!a.sit&&!a.jest&&!a.boru&&!a.bogul&&!a.kneel&&!a.vuruldu&&!a.uzun){
    const q=h.t*1.84+h.ph0,br=Math.sin(q)*.048;
    ua[1][0]-=.08+br;fa[1]-=.09+.085*Math.sin(q*.73);
    if(h.tip==='kilic'||h.tip==='hancer'){
      ua[0][1]+=.23+br;fa[0]-=.32+.06*Math.cos(q);ua[0][0]+=.12*w-.04;
    }else if(!a.weapon){ua[0][0]+=br-.04;fa[0]-=.1+.076*Math.cos(q*.86)}
  }
  if(a.atk>0&&!a.sapla&&h.tip==='kilic'){
    if(!h.oyuncu){if(!(h.sonAtak>0)||h.sonAtak>a.atk)h.kesim=((h.kesim??-1)+1)%4}
    const {s,u,v,w,b,ust,alt}=kesPoz(h.kesim,a.atk);
    ty=.72*s*(u-v)+.08*b;tz=-.145*s*w+.09*s*v;
    tx+=-.14*u+(.22+ust*.13)*v-.08*alt*v;
    hx=-.14*tx;hy=-ty*.25;
    ua[0]=[-.48-.98*w-.45*ust*u+.7*alt*u+.3*ust*v-.64*alt*v,.16+s*(.86*u-.95*v)];
    fa[0]=-.72-.67*u+.55*b-.08*v;
    ua[1]=[-.45-.34*u+.91*v,.25+.26*w];fa[1]=-1.07-.24*u+.74*v;
    if(!a.ride&&sp<.5){bc=[[-.15-.17*v,0],[.14+.065*u,.08*u]];y-=.085*w}
  }else if(a.atk>0&&h.tip==='el'&&h.sol){ua.reverse();fa.reverse();ty=-ty}
  h.sonAtak=a.atk||0;
  const L=(o,p,v,q=k)=>o[p]+=(v-o[p])*q;
  L(h.body.position,'y',y,kb);L(P.torso.rotation,'x',tx);L(P.torso.rotation,'y',ty);L(P.torso.rotation,'z',tz);L(P.head.rotation,'x',hx-tx*.6);L(P.head.rotation,'y',hy-ty*.7,k*.6);
  for(const i of[0,1]){const m=i?1:-1,[t,s]=ham?ham[i]:bacak(bc[i][0],bc[i][1],.9+h.body.position.y);L(P.ua[i].rotation,'x',ua[i][0]);L(P.ua[i].rotation,'z',m*ua[i][1]);L(P.fa[i].rotation,'x',fa[i]);L(P.th[i].rotation,'x',t,kb);P.th[i].rotation.z=a.arena&&!D&&!a.atk?m*.14+.074*Math.sin(h.t*4+i):a.ride?m*.42:D?m*.12*D:0;L(P.sh[i].rotation,'x',s,kb)}
  if(P.avuc)for(const i of [0,1]){
    const tut=i?h.tip==='yay'||a.ride||a.it||a.climb||e?.ad==='kaz'||e?.ad==='kurek':h.tip!=='el'||a.it||a.climb;
    const sal=.11*Math.sin(h.t*2+i)+.065*w*Math.sin(h.ph+i*Math.PI);
    P.avuc[i].kapat(tut?1:e?.ad==='sar'?.45+.53*yum01(.38,.68,e.t):.21+sal+.27*w+.78*Math.sin((a.atk||0)*3.14));
    P.avuc[i].quaternion.setFromEuler(new THREE.Euler(1.37,Math.PI,0)).invert();
    if(!tut)P.avuc[i].rotateX(sal)
  }
  if(h.tip==='kilic'&&P.hand[0].children[0]?.name==='elde'){
    const m=P.hand[0].children[0],A=a.atk||0;
    const {s,u,v,w,b,ust,alt}=kesPoz(h.kesim,A);
    const yatay=s*(1.22*(v-u))*(1-ust*.52);
    const egim=-.4-.65*u+.57*v-.43*ust*u+.44*ust*v+alt*(1.46*u-1.14*v);
    const goal=new THREE.Quaternion().setFromEuler(new THREE.Euler(egim,yatay,-s*.7*w,'YXZ'));
    const arm=P.ua[0].quaternion.clone().multiply(P.fa[0].quaternion).invert();
    m.rotation.set(.24+.055*Math.cos(h.t*2),-.26,.08);
    if(A>0&&!a.sapla)m.quaternion.slerp(arm.multiply(goal),Math.min(1,w*1.5))
  }
  if(e||h.lastAction)elAleti(e,P.hand[0]);h.lastAction=e;
  if(e?.ad==='kaz'||e?.ad==='kurek')sapKavra(P);
  else if(h.grip){P.ua[1].rotation.y=0;P.fa[1].rotation.y=P.fa[1].rotation.z=0}
  h.grip=e?.ad==='kaz'||e?.ad==='kurek';
  const dq=a.yat?1:D*D;h.root.rotation.x=(a.yat?-1:-(h.yon||1))*dq*Math.PI/2;h.root.position.y=(a.y||0)+(a.yat?.13:D*.14)}

/* uzaktaki kişi: bütün parçalar tek çizimde */
function tekParca(h){h.root.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(h.root.matrixWorld).invert(),b=new Build,m=new THREE.Matrix4(),n=new THREE.Matrix3();h.body.traverseVisible(o=>{if(!o.isMesh||o.material!==MAT)return;m.multiplyMatrices(inv,o.matrixWorld);n.getNormalMatrix(m);const g=o.geometry.attributes;for(let i=0;i<g.position.count;i++){_v.fromBufferAttribute(g.position,i).applyMatrix4(m);b.p.push(_v.x,_v.y,_v.z);_v.fromBufferAttribute(g.normal,i).applyMatrix3(n).normalize();b.n.push(_v.x,_v.y,_v.z);b.c.push(g.color.getX(i),g.color.getY(i),g.color.getZ(i));b.t.push(g.tur?g.tur.getX(i):0)}});return b.mesh()}
/* çuval: +z boyunca uzanır, ağzı +z ucunda */
function cuvalMesh(){const b=new Build,c='#a98a5b';b.sph(c,0,.2,-.42,.25,{kz:1.35,ky:.82,n:9});b.sph('#b39564',.02,.23,.02,.28,{kz:1.45,ky:.84,n:9});b.sph(c,-.01,.2,.46,.23,{kz:1.35,ky:.82,n:9});for(const z of[-.22,0,.26]){b.cyl('#6b4423',0,.21,z,.262,.262,.035,{rx:Math.PI/2,n:10,kz:.86})}b.cyl('#6b4423',0,.2,.76,.09,.09,.06,{rx:Math.PI/2,n:7});b.cone('#b39564',0,.2,.86,.13,.2,{rx:-Math.PI/2,n:7});return b.mesh()}
function kancaMesh(){const b=new Build,c='#8f9aa2';b.cyl(c,0,.1,0,.02,.025,.26,{n:6});for(let i=0;i<3;i++){const a=i*2.094,x=Math.sin(a),z=Math.cos(a);b.box(c,x*.07,-.02,z*.07,.03,.03,.16,{ry:a,rx:.25});b.cone(c,x*.15,.05,z*.15,.022,.13,{n:4})}b.sph('#c9a86c',0,.24,0,.035);return b.mesh()}

function boruMesh(){const b=new Build,c='#e8bd55';let x=0,y=0,z=0;for(let i=0;i<9;i++){const a=i*.09,r=.014+i*i*.0011;b.cyl(i%3===2?'#7a4a24':c,0,y,z,r+.004,r,.075,{rx:Math.PI/2-a,n:8});z+=Math.cos(a)*.066;y+=Math.sin(a)*.066}b.cyl(c,0,y,z,.125,.09,.03,{rx:Math.PI/2-.8,n:10});return b.mesh()}

/* --- at --- */
const HORSE=[null,['#7a5230','#3a2415','Doru'],['#a9723e','#f0e2c4','Kula'],['#2a2220','#15100e','Yağız'],['#eef0ee','#cfd6d8','Kır Arap']];
function horse(tier=1,sad='#c5301e'){
  const[c,m]=HORSE[tier]||HORSE[1],root=grp(),body=grp(0,1.12,0,root),legs=[];let b=new Build;
  b.sph(c,0,.02,0,.33,{kz:2.15,ky:1.02,n:12});b.sph(c,0,.05,.5,.31,{ky:1.1,n:10});b.sph(c,0,.07,-.5,.34,{ky:1.02,n:10});
  b.box(sad,0,.33,-.02,.5,.05,.6);b.box(sad,.33,.08,-.02,.03,.5,.5);b.box(sad,-.33,.08,-.02,.03,.5,.5);b.box('#e8bd55',.348,-.15,-.02,.01,.05,.5);b.box('#e8bd55',-.348,-.15,-.02,.01,.05,.5);b.sph('#5a3018',0,.4,-.02,.2,{ky:.45,kz:1.2});b.box('#5a3018',0,.46,.2,.1,.14,.05);
  for(const s of[1,-1]){b.box('#3a2415',s*.36,-.15,.05,.02,.35,.03);b.box('#b9c4ca',s*.37,-.34,.05,.07,.03,.13)}
  for(const side of [-1,1]){
    for(const z of [-.48,.48])b.sph(c,side*.165,.023,z,.189,{ky:1.55,kz:1.17,n:10,t:5});
    for(const z of [-.22,.18])b.box('#d2a153',side*.351,.068,z,.015,.46,.017,{t:3});
    b.box('#cd9e49',side*.353,.1,-.056,.014,.16,.16,{rx:.785,t:3});
    b.box(sad,side*.366,.1,-.056,.014,.106,.106,{rx:.785,t:2});
  }
  body.add(b.mesh());
  const neck=grp(0,.22,.62,body);b=new Build;b.cyl(c,0,.26,.13,.13,.21,.66,{rx:.5,kx:.75});b.box(m,0,.36,.0,.05,.62,.14,{rx:.5});
  b.sph(c,0,.6,.35,.13,{kz:1.3,kx:.85});b.cyl(c,0,.5,.52,.075,.1,.36,{rx:1.95});b.sph(m,0,.44,.66,.075,{ky:.9});for(const s of[1,-1]){b.cone(c,s*.06,.76,.28,.03,.12,{n:4});b.sph('#0a0a10',s*.1,.63,.42,.02)}for(const s of [-1,1]){
    b.sph(c,s*.068,.565,.35,.088,{ky:1.16,n:10,t:5});
    b.sph('#24190f',s*.05,.452,.705,.016,{ky:.66,n:6});
    b.boru('dizgin'+s,'#49291b',[[s*.068,.48,.615],[s*.127,.555,.41],[s*.1,.696,.282]],[.012,.014,.01],{t:DERI});
    b.sph('#d7af64',s*.135,.556,.41,.022,{t:METAL,n:6})
  }b.cyl('#50301e',0,.473,.596,.086,.092,.039,{rx:1.99,n:12,t:4});neck.add(b.mesh());
  const mane=grp(0,.54,.1,neck),tuft=new Build;
  for(let j=0;j<8;j++)tuft.cone(m,0,-j*.062,-j*.03,.06,.21,{rx:-2.35,n:6});
  mane.add(tuft.mesh());
  const tail=grp(0,.2,-.82,body);b=new Build;b.cone(m,0,-.36,-.07,.09,.8,{rx:Math.PI+.15});tail.add(b.mesh());
  for(const[x,z]of[[-.18,.5],[.18,.5],[-.18,-.55],[.18,-.55]]){const u=grp(x,-.12,z,body);b=new Build;b.cyl(c,0,-.22,0,.1,.065,.5);b.sph(c,0,-.096,0,.127,{ky:1.7,kz:1.1});u.add(b.mesh());const l=grp(0,-.46,0,u);b=new Build;b.cyl(c,0,-.2,0,.055,.045,.42);b.sph(c,0,-.02,0,.064,{ky:1.42,t:5});b.sph(c,0,-.39,.018,.056,{ky:1.19,kz:1.23,t:5});b.cyl('#1a120d',0,-.47,0,.055,.075,.12);l.add(b.mesh());legs.push([u,l])}
  return{root,body,legs,neck,tail,ph:0,anim(sp,dt){const walk=sp<3,gallop=sp>6,w=clamp(sp/2.6,0,1),f=walk?.64+.19*sp:gallop?1.27+sp*.092:1.04+sp*.138;
    if(sp>.08)this.ph+=dt*6.283*f;
    const stance=walk?.61:gallop?.295:.425,step=Math.min(.69,sp*stance/(2*f));
    const bob=w*(gallop?.076*Math.sin(this.ph):.034*Math.sin(this.ph*2));
    body.position.y=1.085+bob;
    legs.forEach(([u,l],i)=>{
      const shift=(walk?[0,.5,.25,.75]:gallop?[0,.13,.48,.61]:[0,.5,.5,0])[i];
      const t=(this.ph/6.283+shift)%1,r=clamp((t-stance)/(1-stance),0,1);
      const z=step*(t<stance?1-2*t/stance:2*yumus(r)-1);
      const dy=(gallop?.34:walk?.15:.22)*Math.sin(Math.PI*r)*w,H=body.position.y-.12-dy;
      const dist=clamp(Math.hypot(z,H),.26,.989),side=i<2?1:-1;
      const a=Math.acos(clamp((.46*.46+dist*dist-.53*.53)/(.92*dist),-1,1));
      u.rotation.x=-Math.atan2(z,H)-side*a;
      l.rotation.x=side*Math.acos(clamp((dist*dist-.46*.46-.53*.53)/(.92*.53),-1,1))
    });
    this.tm=(this.tm||0)+dt;neck.rotation.x=Math.sin(this.ph+.56)*.098*w+.025*Math.sin(this.tm*2);mane.rotation.z=.12*Math.sin(this.ph+1)*w;
    tail.rotation.z=.16*Math.sin(this.tm*2.2+this.ph*.6);tail.rotation.x=.52*w+Math.sin(this.tm*2)*.05
  }}}
function elephantInto(b,x,z,ry=0){const q=new Build,c='#77808a';q.sph(c,0,1.9,0,.95,{kz:1.45,n:12});q.sph(c,0,2.35,1.55,.62,{n:10});for(const s of[1,-1]){q.sph('#6a737c',s*.72,2.4,1.35,.5,{kx:.18});q.cone('#f3ead2',s*.28,1.85,2.25,.07,.7,{rx:2});for(const k of[1,-1])q.cyl(c,s*.5,.65,k*.8,.27,.29,1.3)}for(let i=0;i<6;i++)q.sph(c,0,2.1-i*.3,2.1+Math.sin(i*.6)*.12,.2-i*.018);q.box('#c5301e',0,2.75,0,1.5,.12,1.6);q.box('#7a4a24',0,3.1,0,1.2,.6,1.2);q.box('#e8bd55',0,3.42,0,1.3,.08,1.3);put(b,q,x,0,z,ry)}
function put(b,q,x,y,z,ry=0,s=1){if(b.al)b=b.al(x,z);const C=Math.cos(ry)*s,S=Math.sin(ry)*s;for(let i=0;i<q.p.length;i+=3){const a=q.p[i],c=q.p[i+2],n=q.n[i],m=q.n[i+2];b.p.push(a*C+c*S+x,q.p[i+1]*s+y,-a*S+c*C+z);b.n.push((n*C+m*S)/s,q.n[i+1],(-n*S+m*C)/s);b.c.push(q.c[i],q.c[i+1],q.c[i+2]);b.t.push(q.t[i/3]||0)}}

/* --- doğa ve eşya --- */
/* Aynı dal katını farklı açılarla tekrarla. Ayrı ağaç başına çizim çağrısı yok. */
function camDali(){
  const g=new THREE.BufferGeometry(),pos=[],n=IN.touch?16:26;
  const uc=i=>{
    const a=i*Math.PI*2/n,r=i%2?.68:1+.12*Math.sin(5*a);
    return [Math.sin(a)*r,i%2?.19:.068*Math.cos(a*7),Math.cos(a)*r]
  };
  for(let i=0;i<n;i++){
    const p=uc(i),q=uc(i+1);
    pos.push(...p,...q,0,1,0,...q,...p,0,.23,0)
  }
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.computeVertexNormals();return g
}
function tree(b,t,x,y,z,s=1){const g=rand(-.03,.03);const sh=c=>'#'+new THREE.Color(c).offsetHSL(0,0,g).getHexString();
  if(t==='cam'){
    b.cyl('#473426',x,y+1.4*s,z,.095*s,.2*s,2.8*s,{n:7});
    const dal=geo('camdali',camDali);
    for(let i=0;i<7;i++){
      const a=x*.2+z+i*2.13,r=(1.62-i*.18+.08*Math.cos(a))*s;
      b.add(dal,sh(['#193d36','#214939','#21503d','#1d4635','#2b5741','#28533c','#326143'][i]),
        x,y+(.89+i*.607+.1*Math.sin(a))*s,z,{ry:a,rz:.07*Math.sin(a),sx:r,sy:(1.73-.075*i)*s,sz:r})
    }
  }

  else if(t==='karli'){b.cyl('#4a3120',x,y+.8*s,z,.12*s,.2*s,1.6*s,{n:6});for(let i=0;i<4;i++){b.cone('#2a5a50',x,y+(1.7+i*1.05)*s,z,(1.7-i*.36)*s,1.5*s,{n:7,ry:i});b.cone('#e9f2f5',x,y+(1.95+i*1.05)*s,z,(1.2-i*.27)*s,1.05*s,{n:7,ry:i})}}
  else if(t==='servi'){b.cyl('#4a3120',x,y+.4*s,z,.1*s,.14*s,.8*s,{n:6});b.sph(sh('#1d4a3c'),x,y+3*s,z,.75*s,{ky:3.4,n:8})}
  else if(t==='hurma'){let X=x,Y=y;for(let i=0;i<6;i++){b.cyl('#8a6a44',X,Y+.45*s,z,.13*s,.17*s,.95*s,{n:6,rz:-.05});X+=.05*s;Y+=.85*s}for(let i=0;i<8;i++){const a=i*.785;b.box(sh('#3f7a3f'),X+Math.sin(a)*1*s,Y+.02*s,z+Math.cos(a)*1*s,.32*s,.04*s,2*s,{ry:a,rx:.42})}b.sph('#8a4a1e',X,Y-.15*s,z,.25*s)}
  else if(t==='hus'){b.cyl('#e4e6e0',x,y+1.6*s,z,.09*s,.14*s,3.2*s,{n:6});for(let i=0;i<4;i++)b.box('#2a2a2a',x,y+(.5+i*.7)*s,z+.1*s,.12*s,.05*s,.06*s);b.sph(sh('#8fae4c'),x,y+3.7*s,z,1.05*s,{ky:1.5});b.sph(sh('#7d9d42'),x+.5*s,y+3*s,z,.7*s)}
  else{b.cyl('#5a3d26',x,y+.9*s,z,.16*s,.26*s,1.8*s,{n:6});for(let j=0;j<(IN.touch?7:13);j++){
    const a=j*2.4,r=s*(j%3===0?.57:1.21),u=x+Math.cos(a)*r,v=z+Math.sin(a)*r,h=y+s*(2.24+.64*Math.sin(j*1.5)+(j%3===0?1.17:.22));
    b.sph(sh(['#51743b','#486635','#67853d','#385e36'][j%4]),u,h,v,s*(.7+.23*Math.cos(j*8)),{ky:.88,n:6,t:12});
    if(j<6)b.cyl('#554126',x+.53*r*Math.cos(a),y+1.82*s,z+.53*r*Math.sin(a),.071*s,.116*s,1.83*s,{ry:-a,rz:-.77,n:5})
  }
  b.sph(sh('#3d6b35'),x,y+2.9*s,z,1.28*s,{ky:.85,t:12});b.sph(sh('#4b7c3d'),x+.8*s,y+2.4*s,z+.3*s,.95*s);b.sph(sh('#34602f'),x-.8*s,y+2.5*s,z-.3*s,1*s)}}
const prop={
  fici(b,x,z,y=0,c='#7a4a24'){b.cyl(c,x,y+.25,z,.36,.3,.5,{n:10});b.cyl(c,x,y+.72,z,.3,.36,.45,{n:10});b.cyl('#4d5861',x,y+.25,z,.355,.345,.06,{n:10});b.cyl('#4d5861',x,y+.72,z,.345,.355,.06,{n:10})},
  sandik(b,x,z,y=0,s=.8,c='#8a6238'){b.box(c,x,y+s/2,z,s,s,s,{ry:.2});b.box('#5a3d22',x,y+s*.95,z,s*1.06,s*.1,s*1.06,{ry:.2});b.box('#5a3d22',x,y+s*.08,z,s*1.06,s*.1,s*1.06,{ry:.2})},
  saman(b,x,z,k=1){b.sph('#d2a944',x,.35*k,z,1.35*k,{ky:.85,n:9});b.sph('#e0bc5c',x+.5*k,.5*k,z-.3*k,.95*k,{n:8});b.sph('#c29a38',x-.6*k,.3*k,z+.4*k,.8*k);for(let i=0;i<9;i++){const a=i*.7+x;b.box(i%2?'#ecd07a':'#b98f34',x+Math.sin(a)*1.15*k,.35*k+(i%3)*.22*k,z+Math.cos(a)*1.15*k,.03,.03,.5*k,{ry:a*1.7,rx:.5})}},
  araba(b,x,z,ry=0,ot){const q=new Build;q.box('#7a4a24',0,.85,0,1.5,.12,2.6);for(const s of[1,-1]){q.box('#8f5a2e',s*.75,1.15,0,.08,.55,2.6);q.box('#5a3018',s*.35,.8,2.1,.08,.08,1.8);for(const k of[.75,-.75]){q.cyl('#4a2c16',s*.88,.55,k,.55,.55,.1,{rz:Math.PI/2,n:12});q.cyl('#8f5a2e',s*.92,.55,k,.38,.38,.1,{rz:Math.PI/2,n:12});q.sph('#4a2c16',s*.98,.55,k,.12)}}if(ot){q.sph('#d2a944',0,1.4,0,.9,{kz:1.35,ky:.8});q.sph('#e0bc5c',.2,1.7,.3,.6)}put(b,q,x,0,z,ry)},
  direk(b,g,x,z,y=0,h=2.4){b.cyl('#3a2a1e',x,y+h/2,z,.05,.07,h,{n:6});b.box('#2a1a12',x,y+h+.02,z,.3,.05,.3);if(g.alev)g.alev.push([x,y+h+.05,z,.75]);g.sph('#ffcf7a',x,y+h+.2,z,g.alev?.09:.14);b.cone('#2a1a12',x,y+h+.45,z,.2,.2,{n:4})},
  mesale(b,g,x,y,z){b.cyl('#4a2c16',x,y,z,.05,.03,.6,{n:6});if(g.alev)return void g.alev.push([x,y+.28,z,1]);g.cone('#ff9a3c',x,y+.48,z,.12,.4,{n:6});g.cone('#ffe08a',x,y+.42,z,.07,.26,{n:6})},
  masa(b,x,z,w,d,y=0,c='#6b4423'){b.box(c,x,y+.8,z,w,.09,d);for(const s of[1,-1])for(const k of[1,-1])b.box(c,x+s*(w/2-.1),y+.4,z+k*(d/2-.1),.1,.8,.1)},
  bayrak(b,x,y,z,c,h=2.4){b.cyl('#5a3d22',x,y+h/2,z,.03,.04,h,{n:5});if(b.bay){b.bay.c=c;b.bay.push([x,y+h-.35,z]);return}b.box(c[0],x+.5,y+h-.35,z,1,.6,.03);if(c[2]==='hac'){b.box(c[1],x+.5,y+h-.35,z,1,.14,.045);b.box(c[1],x+.5,y+h-.35,z,.16,.6,.045)}else if(c[2]==='yatay')b.box(c[1],x+.5,y+h-.35,z,1,.2,.045);else if(c[2]==='uc'){b.box(c[1],x+.5,y+h-.35,z,.34,.6,.045);b.box(c[3],x+.83,y+h-.35,z,.34,.6,.045)}else b.cyl(c[1],x+.5,y+h-.35,z,.17,.17,.05,{rx:Math.PI/2,n:10})}
};
function bayrakGeo(c){const W=12,H=6,p=[],n=[],q=[],C=c.filter(x=>x[0]==='#').map(x=>new THREE.Color(x)),renk=(u,v)=>{const d=Math.hypot((u-.5)*1,(v-.5)*.6);return c[2]==='hac'?(Math.abs(u-.5)<.09||Math.abs(v-.5)<.13?C[1]:C[0]):c[2]==='yatay'?(Math.abs(v-.5)<.17?C[1]:C[0]):c[2]==='uc'?(u<.34?C[0]:u<.67?C[1]:C[2]||C[0]):d<.17?C[1]:C[0]};
  for(const s of[1,-1])for(let i=0;i<W;i++)for(let j=0;j<H;j++){const a=[i/W,j/H],b=[(i+1)/W,j/H],d=[(i+1)/W,(j+1)/H],e=[i/W,(j+1)/H],r=renk((i+.5)/W,(j+.5)/H);for(const t of s>0?[a,b,d,a,d,e]:[a,d,b,a,e,d]){p.push(t[0],(t[1]-.5)*.62,s*.004);n.push(0,.25,s*.97);q.push(r.r,r.g,r.b)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(q,3));const P0=g.attributes.position,z0=P0.array.slice();
  g.dalga=t=>{for(let i=0;i<P0.count;i++){const x=z0[i*3],y=z0[i*3+1];P0.setZ(i,z0[i*3+2]+Math.sin(x*7-t*6.5+y*1.5)*.13*x);P0.setY(i,y-x*.07+Math.sin(x*5-t*5)*.03*x)}P0.needsUpdate=true};return g}
/* --- yayla otları --- */
function herbInto(b,id,y=0){const H=HERB[id],g='#4b8a3c',g2='#2f6a34',c=H.c;
  if(H.s==='semsiye'){for(let i=0;i<4;i++){const a=i*1.7,x=Math.sin(a)*.16,z=Math.cos(a)*.16,h=.6+i*.1;b.cyl(g,x*.5,y+h/2,z*.5,.012,.018,h,{n:5,rz:-x,rx:z});for(let j=0;j<6;j++)b.sph(c,x+Math.sin(j)*.08,y+h,z+Math.cos(j)*.08,.035,{n:5})}b.sph(g2,0,y+.12,0,.2,{ky:.5,n:6})}
  else if(H.s==='basak'){for(let i=0;i<4;i++){const a=i*1.6,x=Math.sin(a)*.12,z=Math.cos(a)*.12;b.cyl(g,x,y+.25,z,.014,.02,.5,{n:5});for(let j=0;j<6;j++)b.sph(c,x+Math.sin(j*2)*.035,y+.42+j*.075,z+Math.cos(j*2)*.035,.05-j*.004,{n:5})}b.sph(g2,0,y+.1,0,.2,{ky:.5,n:6})}
  else if(H.s==='cali'){b.sph(g2,0,y+.28,0,.32,{n:7});b.sph(g,.18,y+.4,.08,.22,{n:6});for(let i=0;i<11;i++)b.sph(c,Math.sin(i*2.4)*.32,y+.2+i*.035,Math.cos(i*2.4)*.32,.05,{n:5})}
  else if(H.s==='yaprak'){for(let i=0;i<11;i++){const a=i*2.4,r=.1+i*.014;b.sph(i%2?c:g,Math.sin(a)*r,y+.1+i*.04,Math.cos(a)*r,.11,{ky:.3,kx:.6,ry:a,rx:-.6,n:5})}}
  else{for(let i=0;i<6;i++){const a=i*1.05,x=Math.sin(a)*.17,z=Math.cos(a)*.17,h=.3+(i%3)*.09;b.cyl(g,x,y+h/2,z,.01,.014,h,{n:4});for(let j=0;j<6;j++)b.sph(c,x+Math.sin(j*1.05)*.05,y+h,z+Math.cos(j*1.05)*.05,.033,{ky:.4,n:5});b.sph(H.c2||'#ffd23f',x,y+h+.015,z,.028,{n:5})}b.sph(g2,0,y+.06,0,.2,{ky:.35,n:6})}}

/* --- yazı levhası --- */
function label(txt,{bg='#0b2534',fg='#f9deaa',s=1,depth=true}={}){const c=document.createElement('canvas'),x=c.getContext('2d');const F='700 44px "Aref Ruqaa",Georgia,serif';x.font=F;c.width=Math.ceil(x.measureText(txt).width+56);c.height=78;x.font=F;x.fillStyle=bg;x.beginPath();x.moveTo(16,0);x.lineTo(c.width-16,0);x.lineTo(c.width,39);x.lineTo(c.width-16,78);x.lineTo(16,78);x.lineTo(0,39);x.fill();x.strokeStyle=fg;x.lineWidth=2.5;x.stroke();x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,c.width/2,40);
  const m=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:depth,fog:false}));m.scale.set(c.width/78*.6*s,.6*s,1);return m}
const glowTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,205,120,.75)');g.addColorStop(.5,'rgba(255,170,80,.25)');g.addColorStop(1,'rgba(255,150,60,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const poolMat=new THREE.MeshBasicMaterial({map:glowTex,transparent:true,opacity:.36,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
const poolGeo=new THREE.PlaneGeometry(2,2).rotateX(-Math.PI/2);
const blobMat=new THREE.MeshBasicMaterial({map:(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(0,0,0,.55)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,32,32);return new THREE.CanvasTexture(c)})(),transparent:true,depthWrite:false});
const blob=(r=.55)=>{const m=new THREE.Mesh(poolGeo,blobMat);m.scale.setScalar(r);m.position.y=.04;m.renderOrder=1;return m};

/* --- birinci şahıs: el ve elde tutulan eşya --- */
function viewModel(look,out,type,tier){
  const g=grp(),k={...DEFLOOK,...look},sl=out.kol||out.coat;
  const arm=(s,fist)=>{const a=grp(s*.2,-.165,-.4,g),b=new Build;const eg={rx:Math.PI/2-.25};b.add(fpKol(),sl,0,0,0,{...eg,t:KUMAS});b.halka('fpman',out.manset||out.belt||'#c5301e',[[.056,.03,.031],[.06,.0385,.04],[.096,.041,.0425],[.101,.036,.037]],{n:14,alt:0},{...eg,t:KUMAS});if(out.zirh)b.halka('fpzir',out.zirh,[[.115,.052,.054],[.125,.056,.058],[.3,.064,.066],[.31,.058,.06]],{n:14,alt:0},{...eg,t:METAL});
    b.sph(k.ten,0,-.009,.056,.032,{n:10,kz:1.24,t:TEN});
    a.add(b.mesh());a.avuc=avucKur(s,k.ten);a.add(a.avuc);a.avuc.kapat(fist?1:.2);return a};
  const R=arm(1,type!=='el'),W=weapon(type,tier);g.R=R;
  if(type==='yay'){R.position.set(.13,-.2,-.27);const L=arm(-1,true);L.position.set(-.17,-.17,-.62);L.scale.setScalar(.8);W.rotation.set(0,Math.PI,.38);W.scale.setScalar(.8);L.add(W);const ok=new Build;ok.cyl('#d8b27a',0,0,0,.004,.004,.62,{rx:Math.PI/2,n:5});ok.cone('#b9c4ca',0,0,-.33,.012,.04,{rx:-Math.PI/2,n:4});for(let i=0;i<3;i++)ok.box('#e2432f',Math.sin(i*2.1)*.014,Math.cos(i*2.1)*.014,.26,.006,.03,.07,{rz:-i*2.1});g.ok=ok.mesh();g.ok.position.set(-.09,-.15,-.5);g.ok.rotation.y=.12;g.add(g.ok);g.L=L}
  else if(type==='kement'){const L=arm(-1,true);W.rotation.y=-Math.PI/2;W.position.set(-.35,-.02,-.05);W.scale.set(1,1,1.15);R.add(W);g.L=L}
  else if(type!=='el'){W.rotation.set(0,Math.PI,0);W.rotation.x=.72;W.position.set(0,-.018,-.045);W.scale.setScalar(.85);R.add(W);}
  else{const L=arm(-1,false);L.position.x=-.22;g.L=L}
  g.W=W;if(!g.L){g.L=arm(-1,true);g.L.position.set(-.19,-.187,-.48)}if(g.L)g.L0=g.L.position.clone();return g}

/* El, kılıç ve bilek aynı zaman çizelgesinde. Temas mevcut hasar anında (%40). */
function kesPoz(i,t){
  const ust=+(i===2),alt=+(i===3),s=i===1||i===3?-1:1;
  const w=yum01(0,.235,t)*(1-yum01(.64,1,t)),k=yum01(.245,.565,t);
  return {s,w,u:w*(1-k),v:w*k,b:w*Math.sin(Math.PI*k),ust,alt}
}
/* Parmakların üç boğumunu avuçla tek çizimde tut. Her parmak farklı anda kapanır. */
function avucKur(s,ten){
 const b=new Build,q=new THREE.Quaternion().setFromEuler(new THREE.Euler(1.37,Math.PI,0)),c=new THREE.Vector3(0,.29,0).applyQuaternion(q);
 const ekle=g=>b.add(g.index?g.toNonIndexed():g,ten,c.x,c.y,c.z,{q,t:TEN});
 ekle(halkaGeo([[-.218,.022,.026],[-.247,.022,.032],[-.28,.02,.043,-s*.005],[-.305,.015,.04,-s*.004],[-.317,.008,.033]],{n:12,alt:0}));
 const ek=[];
 for(let j=0;j<4;j++){
   const z=(1.5-j)*.0196,sz=[.95,1,.94,.78][j],r=[.0095,.0097,.0093,.0084][j];
   const model=u=>{
     let x=-s*.004,y=-.299;const pts=[[x,y,z]];
     for(const len of [.031,.024,.019]){
       const a=.08+(pts.length===1?.86:pts.length===2?2.03:3.21)*u;
       x+=s*sz*len*Math.sin(a);y-=sz*len*Math.cos(a);pts.push([x,y,z*(1+.033*pts.length*(1-u))])
     }
     return boruGeo(pts,[r,r*.98,r*.88,r*.69],9)
   };
   const start=b.p.length;ekle(model(0));const end=b.p.length;
   const dest=new Build;dest.add(model(1).toNonIndexed(),ten,c.x,c.y,c.z,{q,t:TEN});
   ek.push({start,end,dest})
 }
 const start=b.p.length;
 ekle(boruGeo([[0,-.248,.02],[s*.009,-.266,.043],[s*.019,-.29,.053],[s*.023,-.31,.05]],[.014,.013,.011,.009],9));
 const dest=new Build;dest.add(boruGeo([[0,-.248,.02],[s*.014,-.262,.038],[s*.028,-.278,.033],[s*.032,-.298,.018]],[.014,.013,.011,.009],9).toNonIndexed(),ten,c.x,c.y,c.z,{q,t:TEN});
 ek.push({start,end:b.p.length,dest});
 const m=b.mesh(),a=m.geometry.attributes,p=a.position.array,n=a.normal.array,p0=p.slice(),n0=n.slice();
 m.kapat=k=>{
   k=Math.round(clamp(k,0,1)*40)/40;if(k===m.son)return;m.son=k;
   ek.forEach(({start,end,dest},j)=>{
     const v=clamp(k+(j===4?-.08:j*.044)*Math.sin(k*Math.PI),0,1);
     for(let i=start;i<end;i++){p[i]=lerp(p0[i],dest.p[i-start],v);n[i]=lerp(n0[i],dest.n[i-start],v)}
   });a.position.needsUpdate=a.normal.needsUpdate=true
 };return m
}
function elHareket(v,A,dt){
 const r=v.R,l=v.L,w=P.w,t=G.t,h=P.h,
 run=clamp(P.sp/6,0,1),phase=h.ph,sol=h.sol;
 for(const [a,s] of [[l,-1],[r,1]]){
   const kavra=w==='el'?.28:.42;
   a.avuc.kapat(w==='yay'||s===1&&w!=='el'||w==='kement'||IN.block?1:kavra+.075*Math.sin(t*2+s)+.18*run+.65*Math.sin(A*3.14))
 }
 if(!['el','hancer','kilic'].includes(w)||IN.block)return;
 const k=1-yum01(0,.235,A)+yum01(.64,1,A);
 for(const [a,s] of [[r,1],[l,-1]]){
   const swing=run*s*Math.sin(phase),br=Math.sin(t*1.84+s*.66);
   a.position.set(s*(.202+.016*br+.028*run),-.172+.012*br+.046*swing,-.437+.095*swing+.012*Math.cos(t*1.42+s));
   a.rotation.set(.15*swing+.08*br,.085*s+.09*swing,s*(.16+.12*br+.22*swing));
   if(w==='el'){a.position.y+=.022;a.rotation.x+=.24;a.rotation.y+=.23*s}
 }
 if(w==='kilic'&&A){
   const {s,u,v:f,b,ust,alt,w:g}=kesPoz(h.kesim,A);
   r.position.set(.20*k+.045*g+s*(.195*u-.187*f),-.165+u*(.108+ust*.12-alt*.145)+f*(-.03-ust*.084+alt*.164)+.105*b,-.43+.08*u-.16*b-.057*f);
   r.rotation.set(.22*u-.88*f+.49*ust*(u-f)+alt*(1.21*f-1.46*u),s*(-1.04*u+1.07*f)*(1-.75*ust),s*(-.54*u+.8*f)*(1-.68*ust));
   l.position.x-=.065*g;l.position.y+=.09*u-.073*f;l.rotation.z-=.8*u+.24*f
 }else if(A){
   const a=w==='el'&&sol?l:r,other=a===l?r:l,s=a===l?-1:1;
   const u=yum01(0,.22,A)*(1-yum01(.22,.4,A)),b=yum01(.19,.41,A)*(1-yum01(.46,.96,A));
   a.position.set(s*(.2+.05*u-.145*b),-.15+.068*b,-.43+.08*u-.234*b);
   a.rotation.set(.25*u-.57*b,s*.28*b,s*.9*b);other.position.y+=.06*(u+b)
 }
 kolYon(l,-1);kolYon(r,1)
}
