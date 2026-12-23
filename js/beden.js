/* İnsan bedeni: akıcı yüzeyler (halka dizisi, boru, yontulmuş baş), eller ve yüz ifadesi.
   Yüzey türleri (Build "t"): 1 ten 2 kumaş 3 metal 4 deri 5 kürk ve saç */
const TEN=1,KUMAS=2,METAL=3,DERI=4,KURK=5;
const yum01=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},can2=(x,y,sx,sy)=>Math.exp(-(x*x)/(sx*sx)-(y*y)/(sy*sy));
function yuzeyGeo(p,I,m){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(I);g.computeVertexNormals();if(m)g.setAttribute('m',new THREE.Float32BufferAttribute(m,1));return g}
/* halkalar: [y, genişlik, derinlik, x kayması, z kayması]; aradaki halkalar eğriyle doldurulur */
function halkaGeo(H,{n=12,alt=1,f=null,uc=3}={}){
  const R_=[];for(let i=0;i<H.length;i++){R_.push(H[i]);if(i<H.length-1)for(let j=1;j<=alt;j++){const t=j/(alt+1),a=H[Math.max(0,i-1)],b=H[i],c=H[i+1],d=H[Math.min(H.length-1,i+2)];R_.push([0,1,2,3,4].map(k=>{const A=a[k]||0,B=b[k]||0,C=c[k]||0,D=d[k]||0,v=.5*(2*B+(C-A)*t+(2*A-5*B+4*C-D)*t*t+(3*B-A-3*C+D)*t*t*t);return k===1||k===2?Math.max(.001,v):v}))}}
  const p=[],I=[],M=R_.length;for(let i=0;i<M;i++){const[y,a,b,x=0,z=0]=R_[i];for(let j=0;j<n;j++){const u=j/n*Math.PI*2,q=f?f(u,i/(M-1)):1;p.push(x+Math.sin(u)*a*q,y,z+Math.cos(u)*b*q)}}
  const ters=R_[0][0]>R_[M-1][0];for(let i=0;i<M-1;i++)for(let j=0;j<n;j++){const a=i*n+j,b=i*n+(j+1)%n,c=a+n,d=b+n;ters?I.push(a,c,b,b,c,d):I.push(a,b,c,b,d,c)}
  for(const[bit,i]of[[1,0],[2,M-1]])if(uc&bit){const[y,,,x=0,z=0]=R_[i],o=p.length/3;p.push(x,y,z);for(let j=0;j<n;j++){const a=i*n+j,b=i*n+(j+1)%n;(i===0)!==ters?I.push(o,b,a):I.push(o,a,b)}}
  return yuzeyGeo(p,I)}
/* boru: noktalar boyunca, yarıçap listesiyle */
function boruGeo(N,r,n=6,ky=1){
  const p=[],I=[],V=N.map(q=>new THREE.Vector3(...q)),M=V.length,u=new THREE.Vector3(),a=new THREE.Vector3(),b=new THREE.Vector3();
  for(let i=0;i<M;i++){u.subVectors(V[Math.min(M-1,i+1)],V[Math.max(0,i-1)]).normalize();a.set(0,0,1);if(Math.abs(u.z)>.9)a.set(1,0,0);b.crossVectors(u,a).normalize();a.crossVectors(b,u).normalize();for(let j=0;j<n;j++){const t=j/n*Math.PI*2,c=Math.cos(t)*r[i]*ky,s=Math.sin(t)*r[i];p.push(V[i].x+a.x*c+b.x*s,V[i].y+a.y*c+b.y*s,V[i].z+a.z*c+b.z*s)}}
  for(let i=0;i<M-1;i++)for(let j=0;j<n;j++){const q=i*n+j,w=i*n+(j+1)%n;I.push(q,w,q+n,w,w+n,q+n)}
  for(const i of[0,M-1]){const o=p.length/3,e=u.subVectors(V[i],V[i?M-2:1]).normalize().multiplyScalar(r[i]*.55);p.push(V[i].x+e.x,V[i].y+e.y,V[i].z+e.z);for(let j=0;j<n;j++){const q=i*n+j,w=i*n+(j+1)%n;i?I.push(o,q,w):I.push(o,w,q)}}
  return yuzeyGeo(p,I)}
function birlesik(L){const p=[],n=[];for(const g0 of L){const g=g0.index?g0.toNonIndexed():g0;p.push(...g.attributes.position.array);n.push(...g.attributes.normal.array)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));return g}
Build.prototype.halka=function(k,col,H,s={},o={}){return this.add(geo('h_'+k,()=>halkaGeo(H,s)),col,o.x||0,o.y||0,o.z||0,o)};
Build.prototype.boru=function(k,col,N,r,o={}){return this.add(geo('t_'+k,()=>boruGeo(N,r,o.n||6,o.ky||1)),col,o.x||0,o.y||0,o.z||0,o)};

/* --- baş: yön -> yüzey noktası --- */
function basNokta(x,y,z){
  let X=x*.116,Y=.2+y*.147,Z=z*.124-.004;const on=yum01(-.1,.55,z),al=yum01(.2,.06,Y),s=Math.abs(X);
  X*=1-.22*al*(1-.25*(1-on));                                   // çeneye daralma
  if(z<0)Z*=1-.24*al;                                           // ense
  Z-=.012*on*yum01(.05,.11,s)*yum01(.3,.2,Y);                   // yanak kenarı geriye
  Z+=on*(-.0135*can2(s-.041,Y-.212,.024,.017)                   // göz çukuru
    +.0075*can2(s-.036,Y-.243,.042,.013)                        // kaş kemeri
    +.0065*can2(s-.064,Y-.172,.024,.02)                         // elmacık
    -.004*can2(s-.058,Y-.13,.02,.026)                           // yanak çukuru
    +.007*can2(X,Y-.122,.034,.024)+.0135*can2(X,Y-.071,.03,.02) // ağız, çene ucu
    -.0035*can2(X,Y-.094,.026,.008)+.004*can2(X,Y-.2,.012,.05));
  X-=Math.sign(X)*.006*can2(Y-.238,z-.3,.03,.4);                // şakak
  return[X,Y,Z]}
function basIzgara(nu,nv,f){ // f(nokta,yön)->[nokta,maske] ya da null
  const p=[],m=[],I=[],var_=[];for(let i=0;i<=nv;i++)for(let j=0;j<=nu;j++){const v=i/nv*Math.PI,t=j/nu*Math.PI*2,u=t-.32*Math.sin(t),x=Math.sin(u)*Math.sin(v),y=Math.cos(v),z=Math.cos(u)*Math.sin(v),q=f(basNokta(x,y,z),x,y,z);p.push(...q[0]);m.push(q[1]);var_.push(q[2]!==false)}
  const W=nu+1;for(let i=0;i<nv;i++)for(let j=0;j<nu;j++){const a=i*W+j,b=a+1,c=a+W,d=c+1;if(var_[a]||var_[b]||var_[c]||var_[d]){if(i)I.push(a,c,b);if(i<nv-1)I.push(b,c,d)}}
  const g=yuzeyGeo(p,I,m),N=g.attributes.normal;for(let i=0;i<=nv;i++){const a=i*W,b=a+nu;const x=N.getX(a)+N.getX(b),y=N.getY(a)+N.getY(b),z=N.getZ(a)+N.getZ(b),l=Math.hypot(x,y,z)||1;N.setXYZ(a,x/l,y/l,z/l);N.setXYZ(b,x/l,y/l,z/l)}
  return g}
const IZG=s=>s?[14,10]:IN.touch?[24,17]:[32,23];
const basGeo=s=>geo('bas'+(s?1:0),()=>basIzgara(...IZG(s),(p,x,y,z)=>[p,clamp(.75*can2(Math.abs(p[0])-.058,p[1]-.165,.03,.026)*(z>0)+.5*can2(p[0],p[1]-.075,.05,.03)*(z>0),0,1)]));
/* yüzeye oturan saç ve sakal kabuğu */
function kabukGeo(s,mask,kal,ek){return basIzgara(...IZG(s),(p,x,y,z)=>{const k=mask(p,x,y,z),h=k>0?kal*Math.min(1,k*2.2)*(1+.12*Math.sin(x*40+y*23)):Math.max(-.008,kal*1.6*k),q=[p[0]+x*h,p[1]+y*h*.7,p[2]+z*h];if(k>0&&ek)ek(q,k,x,y,z);return[q,0,k>0]})}
const sakalM=p=>{const s=Math.abs(p[0]),y=p[1],z=p[2];const ust=lerp(.108,.205,yum01(.03,.098,s)),a=ust-y;return Math.min(clamp(a/.03,-1,1),clamp(z/.02,-1,1),clamp(Math.max((z-.03)/.02,(y-.05)/.02),-1,1))};
const sakalGeo=(t,s)=>geo('sakal'+t+(s?1:0),()=>kabukGeo(s,sakalM,t==='uzun'?.017:t==='kisa'?.012:.004,t==='uzun'?(q,k,x)=>{const c=k*yum01(.13,.05,q[1])*yum01(.085,.01,Math.abs(q[0]));q[1]-=.15*c;q[2]+=.018*c+.004*Math.sin(x*60)*c;q[0]*=1-.25*c}:t==='kisa'?(q,k)=>{const c=k*yum01(.12,.05,q[1])*yum01(.07,.01,Math.abs(q[0]));q[1]-=.022*c;q[2]+=.007*c}:null));
const sacM=(p,x,y,z)=>{const c=z>.1?lerp(.2,.292,yum01(.1,.6,z)):lerp(.2,.09,yum01(.1,-.3,z));return clamp((p[1]-c)/.022,-1,1)};
const sacGeo=(t,s)=>geo('sac'+t+(s?1:0),()=>kabukGeo(s,sacM,t==='uzun'?.02:.0135,t==='uzun'?(q,k,x,y,z)=>{const c=yum01(.2,.1,q[1])*yum01(.15,-.2,z);q[1]-=.13*c;q[2]-=.012*c;q[0]*=1+.12*c}:null));
const burunGeo=s=>geo('burun'+(s?1:0),()=>halkaGeo([[.046,.0055,.006,0,-.004],[.03,.0075,.0105,0,0],[.006,.0095,.0145,0,.004],[-.012,.0125,.0185,0,.0075],[-.024,.0155,.0185,0,.0065],[-.0315,.0125,.0125,0,.003]],{n:s?6:10,alt:s?0:1}));
const kulakGeo=()=>geo('kulak',()=>birlesik([boruGeo([[0,.024,.004],[.007,.031,-.006],[.011,.02,-.018],[.009,0,-.018],[.004,-.018,-.006],[0,-.026,.004]],[.006,.007,.0075,.007,.0065,.005],5),new THREE.SphereGeometry(1,7,5).scale(.006,.02,.012).translate(.003,.002,-.007)]));

/* yüz ifadesi: kaş, göz kapağı, dudaklar tek bir çizimde durur, köşeleri ifadeye göre oynatılır */
class Yuz{
  constructor(k,o){this.k=k;this.w={cat:0,kal:0,goz:0,ac:0,gul:0,dis:0};this.h={...this.w};this.son='';const W=this.W=k.yuz,b=new Build;this.bol=[];
    const par=(ad,x,y,z,f)=>{const a=b.p.length/3;f();this.bol.push({ad,x,y,z,a,b:b.p.length/3})},kas=k.sakalR;
    for(const s of[1,-1])par('kas'+s,s*.04*W,.243,.112,()=>b.boru('kas'+s,kas,[[-s*.023,-.004,.0035],[-s*.01,.0015,.0045],[s*.008,.004,.0005],[s*.024,-.003,-.011]],[.0036,.0052,.0046,.002],{t:KURK,ky:.8,n:5}));
    const kapak=()=>geo('kapak',()=>new THREE.SphereGeometry(.0187,10,5,0,Math.PI*2,0,Math.PI*.5));
    for(const s of[1,-1])par('kap'+s,s*.041*W,.212,.0905,()=>b.add(kapak(),k.ten,0,0,0,{t:TEN,sx:1.12}));
    const dud=new THREE.Color(k.ten).lerp(new THREE.Color('#9c3b38'),.42),K_='#'+dud.getHexString(),alt='#'+dud.clone().multiplyScalar(1.07).getHexString();
    if(!o.pece){
      par('ic',0,.1125,.1165,()=>{b.sph('#3a0f10',0,0,0,1,{n:9});});
      par('dis',0,.1165,.1195,()=>b.box('#e9e0cc',0,0,0,1,1,1,{t:TEN}));
      par('ust',0,.1165,.1195,()=>b.boru('dudU',K_,[[-.026,-.003,-.0085],[-.013,.0008,-.0005],[0,-.0008,.0015],[.013,.0008,-.0005],[.026,-.003,-.0085]],[.0014,.0038,.0036,.0038,.0014],{t:TEN,n:6}));
      par('alt',0,.1095,.1185,()=>b.boru('dudA',alt,[[-.024,.0035,-.008],[-.012,-.0005,0],[0,-.0018,.002],[.012,-.0005,0],[.024,.0035,-.008]],[.0014,.0042,.005,.0042,.0014],{t:TEN,n:6}))}
    this.taban=Float32Array.from(b.p);this.m=b.mesh();this.m.castShadow=false;this.m.name='yuz';this.kur()}
  kur(){const w=this.w,A=this.m.geometry.attributes.position,T=this.taban,a=A.array,B_=this.bol,W=this.W;
    for(const q of B_){let dx=0,dy=0,dz=0,sx=1,sy=1,sz=1,r=0,rz=0;const s=q.ad.endsWith('-1')?-1:1,ad=q.ad.replace(/-?1$/,'');
      if(ad==='kas'){dy=-.0085*w.cat+.011*w.kal;dx=-s*.004*w.cat;rz=s*(.34*w.cat-.3*w.kal)*1;dz=.002*w.cat}
      else if(ad==='kap'){r=lerp(-.36,1.32,clamp(w.goz+.22*w.cat-.25*w.kal,-.12,1))}
      else if(ad==='ic'){sx=(.0205-.004*w.ac+.006*w.gul)*W;sy=.0006+.0175*w.ac+.005*w.dis;sz=.0048;dy=-.0085*w.ac}
      else if(ad==='dis'){sx=(.025+.006*w.gul)*W;sy=.0002+.0055*Math.max(w.dis,Math.min(1,w.ac*1.4)*.8);sz=.004;dy=-.002-.002*w.ac;dz=-.0045}
      else if(ad==='ust'){dy=.0022*w.ac+.0035*w.dis;sx=W*(1+.16*w.gul-.12*w.ac)}
      else if(ad==='alt'){dy=-.021*w.ac-.004*w.dis;sx=W*(1+.16*w.gul-.12*w.ac);dz=-.003*w.ac}
      const c=Math.cos(r),n=Math.sin(r),C=Math.cos(rz),N=Math.sin(rz),gul=ad==='ust'||ad==='alt'?w.gul-.8*w.cat*.5:0;
      for(let i=q.a*3;i<q.b*3;i+=3){let x=T[i]*sx,y=T[i+1]*sy,z=T[i+2]*sz;if(r){const y0=y;y=y*c-z*n;z=y0*n+z*c}if(rz){const x0=x;x=x*C-y*N;y=x0*N+y*C}if(gul)y+=gul*.0085*Math.min(1,(x*x)/(.0006));a[i]=q.x+dx+x;a[i+1]=q.y+dy+y;a[i+2]=q.z+dz+z}}
    A.needsUpdate=true}
  adim(dt){const w=this.w,h=this.h;let d=0;for(const k in w){const f=(h[k]-w[k])*Math.min(1,dt*(k==='goz'?26:k==='ac'?18:9));w[k]+=f;d+=Math.abs(f)}if(d>.004)this.kur()}
}
/* duruma göre ifade: öfke, korku, acı, konuşma, uyku, ölüm */
function ifade(h,a,dt){const Y=h.yuz;if(!Y)return;const H=Y.h,t=h.t,kirp=((t+h.ph0*.7)%3.9)<.13;let c=0,k=0,g=kirp?1:0,ac=0,gu=.12,d=0;
  if(a.combat){c=.85;gu=-.2;d=.35}
  if(a.atk>0){c=1;d=1;ac=.45*Math.sin(Math.min(1,a.atk*1.4)*Math.PI);gu=0}
  if(a.suphe>0){c=Math.max(c,.35);k=.2}
  if(h.yara){c=Math.max(c,.6);d=Math.max(d,.35)}
  if(a.korku){c=0;k=1;ac=.5+.2*Math.sin(t*9);g=0;gu=-.5;d=0}
  if(a.vuruldu>0){c=1;k=0;g=.75;ac=.75;d=1;gu=-.4}
  if(a.konus){ac=Math.max(ac,.32*Math.max(0,Math.sin(t*9.3)+.5*Math.sin(t*15.7+1)));k=Math.max(k,.35*Math.max(0,Math.sin(t*1.3)));gu=.35}
  if(a.boru){ac=.2;k=.4}
  if(a.bogul){k=1;ac=.8;g=.1}
  if(h.win>0){k=.5;ac=.8;gu=1;c=0}
  if(a.uyur||a.yat){g=1;ac=.1;c=0;k=0;d=0}
  if(a.dead){g=.82;ac=.35;c=0;k=.15;d=0;gu=-.2}
  if(h.ifade)Object.assign(H,{cat:c,kal:k,goz:g,ac,gul:gu,dis:d},h.ifade,{goz:kirp?1:h.ifade.goz||0});else{H.cat=c;H.kal=k;H.goz=g;H.ac=ac;H.gul=gu;H.dis=d}
  Y.adim(dt)}

/* --- el: bilek y=-.24, kavrama merkezi (0,-.29,0), parmaklar z boyunca dizili; s dışa bakan yan --- */
function elGeo(s,tut,sade){return geo(`el${s}${tut?1:0}${sade?1:0}`,()=>{const L=[],B=sade?4:6;
  L.push(halkaGeo(tut?[[-.225,.02,.025],[-.25,.0185,.031,s*.007],[-.275,.0185,.0415,s*.014],[-.302,.0165,.0405,s*.019],[-.316,.009,.034,s*.016]]:[[-.225,.02,.025],[-.25,.0175,.031,s*.002],[-.275,.017,.041,s*.003],[-.3,.015,.0405,s*.002],[-.312,.009,.036,0]],{n:sade?6:9,alt:0}));
  for(let j=0;j<4;j++){const z=(1.5-j)*.0196,u=[.94,1,.96,.8][j],r=[.0092,.0097,.0092,.0082][j];if(sade&&j%2)continue;const R0=sade?r*1.7:r;
    L.push(tut?boruGeo([[s*.021,-.298,z],[s*.013,-.322,z],[-s*.012,-.3235*1,z],[-s*.0245,-.302,z],[-s*.016,-.283,z]],[R0,R0,R0*.97,R0*.92,R0*.72],B):boruGeo([[s*.002,-.302,z],[-s*.001,-.302-.026*u,z*1.04],[-s*.007,-.302-.048*u,z*1.05],[-s*.017,-.302-.068*u,z*1.02]],[R0,R0*.98,R0*.9,R0*.68],B))}
  L.push(tut?boruGeo([[s*.006,-.247,.02],[-s*.006,-.263,.041],[-s*.02,-.283,.037],[-s*.026,-.3,.022]],[.0125,.0125,.0112,.0085],B):boruGeo([[0,-.246,.019],[-s*.005,-.268,.043],[-s*.011,-.291,.052],[-s*.017,-.31,.051]],[.0125,.012,.0106,.008],B));
  return birlesik(L)})}
const bezKat=(n,g,b=.3)=>(u,t)=>1+g*Math.max(0,(t-b)/(1-b))*(.6*Math.cos(u*n)+.4*Math.cos(u*(n*2-3)+1));

/* pelerin: iki yüzlü kıvrımlı kumaş */
const pelerinGeo=s=>geo('peler'+(s?1:0),()=>{const L=[],U=s?6:18,V=s?4:10;for(const yon of[1,-1]){const p=[],I=[];for(let j=0;j<=V;j++)for(let i=0;i<=U;i++){const u=i/U*2-1,v=j/V,a=u*1.3,k=.02*v*Math.cos(u*13);p.push(Math.sin(a)*(.205+.1*v),.03-1.03*v,-.078-.2*Math.pow(v,1.25)+(1-Math.cos(a))*(.13-.03*v)+k+(yon<0?.007:0))}
  for(let j=0;j<V;j++)for(let i=0;i<U;i++){const a=j*(U+1)+i,b=a+1,c=a+U+1,d=c+1;yon>0?I.push(a,b,c,b,d,c):I.push(a,c,b,b,c,d)}L.push(yuzeyGeo(p,I))}return birlesik(L)});
/* birinci şahıs kolu: bilekten (+y) omza */
const fpKol=()=>geo('fpkol',()=>halkaGeo([[.052,.03,.031],[.062,.035,.036],[.16,.041,.043],[.3,.051,.053],[.45,.06,.06],[.75,.058,.058],[1.06,.05,.05]],{n:14,alt:2,f:(u,t)=>1+.03*Math.sin(u*3+t*31)}));
