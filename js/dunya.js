/* Büyük dünya: yaylanın ötesi. Arazi 64 metrelik karelerden oluşur. Bir kare ancak oyuncu yaklaşıp o yöne
   bakınca kurulur, uzakta ya da arkada kalınca silinir. Her şey karenin numarasından hesaplanır, bu yüzden
   arkadaşların haritası da aynıdır. Ağaçlar tek tek kesilebilir ve bir süre sonra yeniden çıkar. */
const DK=64,DX0=-1216,DX1=1216,DZ0=124,DZ1=2556,DNX=38;
const kr=(a,b,s=0)=>{let h=Math.imul(a,374761393)+Math.imul(b,668265263)+Math.imul(s+1,1274126177)|0;h=Math.imul(h^h>>>13,1274126177);h=Math.imul(h^h>>>15,2246822519);return((h^h>>>16)>>>0)/4294967296};
const yums=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
const gur=(x,z,s)=>{const i=Math.floor(x),j=Math.floor(z);let u=x-i,v=z-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const a=kr(i,j,s),b=kr(i+1,j,s),c=kr(i,j+1,s),d=kr(i+1,j+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
const GOLLER=[[96,352,30],[-520,690,58],[470,880,72],[-250,1330,66],[820,1560,84],[-880,1420,70],[180,2050,80],[-600,2180,60]];
/* tozlu yol: şehir kapısından kuzeye uzanır */
const YOL=z=>-Math.sin((z-124)*.03)*9*(1-yums((z-420)/140))+Math.sin((z-420)/230)*120*yums((z-420)/500);
const yayDis=(x,z)=>Math.max(Math.abs(x)-150,z-430,0);
/* 0..1: kar kuzeyde, bozkır doğuda */
const KAR=(x,z)=>yums((z-1840+(gur(x/130,z/130,7)-.5)*190)/150),BOZ=(x,z)=>yums((x-420+(gur(x/140,z/140,8)-.5)*200)/170)*(1-KAR(x,z));
const ORMAN=(x,z)=>gur(x/105,z/105,5)*.7+gur(x/38,z/38,6)*.3;
/* haydut mağaraları: 300 metrelik her gözde en çok bir tane */
const MGOZ=300,mgHaf=new Map;
const magaraGoz=(i,j)=>{const k=i*1000+j;if(mgHaf.has(k))return mgHaf.get(k);let m=null;const x=(i+.18+kr(i,j,21)*.64)*MGOZ,z=(j+.18+kr(i,j,22)*.64)*MGOZ;
  if(kr(i,j,20)<.8&&Math.abs(x)<1120&&z<2440&&z>330&&(Math.abs(x)>250||z>570)&&Math.abs(z-DERE(x))>34&&Math.abs(x-YOL(z))>26&&!GOLLER.some(g=>Math.hypot(x-g[0],z-g[1])<g[2]+40)){
    const d=Math.hypot(x,z-SKAPI);m={id:`mg_${i}_${j}`,x,z,ry:Math.atan2(-x*.4+(kr(i,j,23)-.5)*900,-600+(kr(i,j,24)-.5)*700),zor:clamp(1+Math.floor((d-260)/430),1,5)};m.y=arazi0(x,z)}
  mgHaf.set(k,m);return m};
const magaraYakin=(x,z)=>magaraGoz(Math.floor(x/MGOZ),Math.floor(z/MGOZ));
let MAGARALAR=null;const magaralar=()=>MAGARALAR??=(()=>{const l=[];for(let i=-5;i<5;i++)for(let j=1;j<9;j++){const m=magaraGoz(i,j);if(m)l.push(m)}return l})();
/* yaylanın dışındaki tepeler ve dağlar, akarsuyla göller oyulmadan önce */
function arazi0(x,z){
  const dag=yums((gur(x/380,z/380,3)-.52)/.2);let y=5+(gur(x/150,z/150,1)-.5)*17+(gur(x/52,z/52,2)-.5)*4.5;
  if(dag>0)y+=dag*(10+30*(1-Math.abs(2*gur(x/135,z/135,4)-1)));return Math.max(.9,y)}
/* yayla ile dünyayı birleştirir; y: eski yayla yüksekliği */
const araziKat=(x,z,y)=>{const d=yayDis(x,z);if(d>0){let w=arazi0(x,z);const m=magaraYakin(x,z);if(m){const q=Math.hypot(x-m.x,z-m.z);if(q<34)w=lerp(m.y,w,yums((q-13)/21))}y=lerp(y,w,yums(d/95))}return y+Math.max(0,Math.abs(x)-1160,z-2496)*.9};
/* surun iki yanından doğuya ve batıya uzanan sıradağ */
const siradag=(x,z)=>{const c=yums((Math.abs(x)-196)/30);return c&&z<206?c*(24+14*gur(x/40,1,9))*Math.min(yums((z-124)/18),yums((206-z)/56)):0};
const golUzak=(x,z)=>{let m=1e9;for(const g of GOLLER){const d=Math.hypot(x-g[0],z-g[1])-g[2];if(d<m)m=d}return m};

const AGAC=['cam','mese','hus','servi','karli'];
const agacUzak=t=>{const b=new Build;if(t==='cam'||t==='karli'){b.cyl('#473426',0,.7,0,.1,.2,1.4,{n:4});b.cone(t==='karli'?'#c9d8dc':'#1f4a3a',0,2.3,0,1.6,3,{n:6});b.cone(t==='karli'?'#eef5f7':'#28533c',0,4.2,0,1,2.8,{n:5})}
  else if(t==='servi'){b.sph('#1d4a3c',0,3,0,.75,{ky:3.4,n:5})}
  else if(t==='hus'){b.cyl('#e4e6e0',0,1.5,0,.09,.14,3,{n:4});b.sph('#86a548',0,3.6,0,1.1,{ky:1.4,n:6})}
  else{b.cyl('#5a3d26',0,.9,0,.17,.26,1.8,{n:4});b.sph('#527444',0,2.8,0,1.75,{ky:.82,n:7})}return b.mesh().geometry};
const DUN={
  kare:new Map,geo:null,kesik:new Map,/* kesilen ağaç -> yeniden çıkacağı an */
  R(){return IN.touch||S.hafif||KAL.sade?205:268},
  /* ---- kurulum: sehirKur içinden, L.finish'ten önce ---- */
  kur(L){
    this.L=L;this.kare=new Map;this.sonCiz=0;this.cx=1e9;L.odunlar=[];
    for(const[a,b]of[[DX0,-196],[196,DX1]])L.box(0,a,b,SKAPI-1,SKAPI+10,0,90,false,false);
    if(!this.geo){this.geo={};const f=Math.random;Math.random=()=>.5;for(const t of AGAC){const b=new Build;tree(b,t,0,0,0,1);this.geo[t]=[b.mesh().geometry,agacUzak(t)]}Math.random=f}
    this.im={};for(const t of AGAC)this.im[t]=this.geo[t].map((g,i)=>{const m=new THREE.InstancedMesh(g,MATI,i?2600:IN.touch?160:420);m.count=0;m.frustumCulled=false;m.castShadow=!i;m.receiveShadow=!i;m.name='orman';L.scene.add(m);return m});
    for(const[x,z,r]of GOLLER.slice(1)){const w=new THREE.Mesh(new THREE.PlaneGeometry(r*2.5,r*2.5).rotateX(-Math.PI/2),L.sular[0].material);w.position.set(x,L.sular[0].material.suY,z);L.scene.add(w);L.sular.push(w)}
    L.upd.push(dt=>this.adim(L,dt))},
  /* çarpışma kutusu ekle, çıkar */
  col(L,x,z,w,d,h,y){const c={x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,y0:y,y1:y+h,nav:false,dm:0};for(let i=Math.floor(c.x0/HC);i<=Math.floor(c.x1/HC);i++)for(let j=Math.floor(c.z0/HC);j<=Math.floor(c.z1/HC);j++){const k=hk_(i,j),a=L.hc.get(k);a?a.push(c):L.hc.set(k,[c])}return c},
  colSil(L,c){for(let i=Math.floor(c.x0/HC);i<=Math.floor(c.x1/HC);i++)for(let j=Math.floor(c.z0/HC);j<=Math.floor(c.z1/HC);j++){const k=hk_(i,j),a=L.hc.get(k);if(!a)continue;const n=a.indexOf(c);if(n>=0)a.splice(n,1);if(!a.length)L.hc.delete(k)}},
  renk(x,z,y,eg){
    const k=KAR(x,z),b=BOZ(x,z),d=Math.abs(z-DERE(x)),g=golUzak(x,z),n=gur(x/9,z/9,11);
    if(d<3.4||g<2)return k>.5?'#a9b8bd':'#c9b88a';if(eg>.95||y>38)return k>.4?'#b9c4c8':n>.5?'#8f8f86':'#7c7a70';if(Math.abs(x-YOL(z))<2.6+n&&z>130&&z<2420)return k>.6?'#b7b3a8':'#b8a478';
    const o=ORMAN(x,z);const a=_c.set(o>.56?(n>.5?'#5d8a42':'#527d3b'):n>.62?'#9ab552':n>.4?'#7fa84c':'#6f9e48');if(b>0)a.lerp(_r1.set(n>.5?'#c2ac66':'#b39a56'),b*.9);if(k>0)a.lerp(_r1.set(n>.55?'#eef4f6':'#dfe9ec'),k);return a},
  bolge(p){if(p.z<122)return'';if(yayDis(p.x,p.z)<30)return'Yayla';const k=KAR(p.x,p.z);if(k>.5)return'Karlı kuzey';if(BOZ(p.x,p.z)>.5)return'Doğu bozkırı';return arazi0(p.x,p.z)>17?'Dağlık':ORMAN(p.x,p.z)>.54?'Derin orman':'Kırlık'},
  /* ---- bir kareyi kur ---- */
  yap(L,i,j){
    const x0=i*DK,z0=DZ0+j*DK,c={i,j,x:x0+DK/2,z:z0+DK/2,ag:[],col:[],m:[],t:G.t},H=L.h,ev=i>=-3&&i<3&&j<6,n=IN.touch?12:16,q=DK/n;let ym=0;
    if(!ev){const g=new THREE.BufferGeometry(),N=n+1,p=new Float32Array(N*N*3),nr=new Float32Array(N*N*3),cl=new Float32Array(N*N*3),ix=[];
      const y=new Float32Array((N+2)*(N+2));for(let b=0;b<N+2;b++)for(let a=0;a<N+2;a++)y[a+b*(N+2)]=H(x0+(a-1)*q,z0+(b-1)*q);
      for(let b=0,k=0;b<N;b++)for(let a=0;a<N;a++,k+=3){const x=x0+a*q,z=z0+b*q,o=a+1+(b+1)*(N+2),h=y[o],dx=(y[o-1]-y[o+1])/(2*q),dz=(y[o-N-2]-y[o+N+2])/(2*q),l=Math.hypot(dx,1,dz);p[k]=x;p[k+1]=h+L.gy(x,z);p[k+2]=z;nr[k]=dx/l;nr[k+1]=1/l;nr[k+2]=dz/l;
        const r=_r2.set(this.renk(x,z,h,Math.hypot(dx,dz)));const u=(kr(Math.round(x*4),Math.round(z*4),12)-.5)*.035;cl[k]=clamp(r.r+u,0,1);cl[k+1]=clamp(r.g+u,0,1);cl[k+2]=clamp(r.b+u,0,1);ym=Math.max(ym,h);if(a<n&&b<n){const e=a+b*N;ix.push(e,e+N,e+1,e+1,e+N,e+N+1)}}
      g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(nr,3));g.setAttribute('color',new THREE.BufferAttribute(cl,3));g.setAttribute('tur',new THREE.BufferAttribute(new Float32Array(N*N).fill(8),1));g.setIndex(ix);
      const m=new THREE.Mesh(g,MAT);m.receiveShadow=true;m.name='arazi';L.scene.add(m);c.m.push(m)}
    /* ağaçlar */
    const say=IN.touch?26:42;for(let k=0;k<say;k++){const s=k*7+31,x=x0+kr(i*64+k,j,s)*DK,z=z0+kr(i,j*64+k,s+1)*DK,o=ORMAN(x,z),r=kr(i+k,j-k,s+2),kar=KAR(x,z),bz=BOZ(x,z);
      if(o<.5?r>.17:r>.3+(o-.5)*5)continue;if(bz>.4&&r>.2||!this.bos(x,z,2.6))continue;const y=H(x,z);if(y>40)continue;const t=kar>.5?'karli':bz>.45?(r<.1?'servi':'mese'):y>15?'cam':['cam','mese','cam','hus','mese'][kr(k,i+j,s+3)*5|0],b=.85+kr(k,j,s+4)*.75;
      const A={k,x,y:y-.12,z,s:b,r:kr(k,i,s+5)*6.28,t,c,yok:0};A.col=this.col(L,x,z,.62,.62,5*b,y-.5);c.col.push(A.col);const w=this.kesik.get(`${i},${j},${k}`);if(w>Date.now()){A.yok=1;A.col.off=true}c.ag.push(A)}
    /* kayalar, çalılar, çiçekler */
    if(!ev){const b=new Build;for(let k=0;k<(IN.touch?16:34);k++){const s=k*5+301,x=x0+kr(i*64+k,j,s)*DK,z=z0+kr(i,j*64+k,s+1)*DK,r=kr(k,i-j,s+2);if(!this.bos(x,z,1.2))continue;const y=H(x,z),kar=KAR(x,z);
        if(k<6){const e=.35+r*(y>15?2.2:1.1);b.sph(kar>.5?'#c3cdd1':r>.5?'#9a978c':'#86847a',x,y+e*.12,z,e,{ky:.72,n:6,ry:r*6,t:6});if(e>.95)c.col.push(this.col(L,x,z,e*1.4,e*1.4,e*.8,y))}
        else if(kar>.5)continue;else if(k%7===0)b.sph(BOZ(x,z)>.5?'#a8924e':'#4d7a3a',x,y+.25,z,.4+r*.5,{ky:.7,n:6,t:12});else{for(let u=0;u<4;u++)b.cone(BOZ(x,z)>.5?'#c9b35e':u%2?'#5f8f3c':'#7fae48',x+Math.sin(u*2)*.3,y+.18,z+Math.cos(u*2)*.3,.05,.46,{n:3,rz:(u-1.5)*.14});if(k%4===0)b.sph(['#e2432f','#e8bd55','#f6f9fb','#b9aef0'][r*4|0],x,y+.36,z,.09,{n:5})}}
      if(b.p.length){const m=b.mesh();m.castShadow=false;m.name='sus';L.scene.add(m);c.m.push(m);c.sus=m}}
    const mg=magaraYakin(c.x,c.z)||null,ic=mg&&mg.x>=x0&&mg.x<x0+DK&&mg.z>=z0&&mg.z<z0+DK?mg:null;if(ic)MAG.agiz(L,c,ic);
    c.r=Math.hypot(DK*.71,Math.max(14,ym*.5+8));c.y=ym*.5+3;this.kare.set(i+','+j,c);this.cx=1e9;return c},
  bos(x,z,r){if(Math.abs(z-DERE(x))<r+3||golUzak(x,z)<r+2||Math.abs(x-YOL(z))<3.4+r*.4&&z<2430||Math.hypot(x-KAPX,z-KAPZ)<22||Math.hypot(x+58,z-318)<11)return false;const m=magaraYakin(x,z);if(m&&Math.hypot(x-m.x,z-m.z)<13+r)return false;return !YAPI.dolu(x,z,r)},
  sil(L,c){for(const m of c.m){L.scene.remove(m);m.geometry.dispose()}for(const q of c.col)this.colSil(L,q);if(c.bit)c.bit();this.kare.delete(c.i+','+c.j);this.cx=1e9},
  /* zemini değişen yerleri yeniden kur (kale temeli) */
  tazele(x,z,r){const L=this.L;for(const c of[...this.kare.values()])if(Math.abs(c.x-x)<r+DK/2&&Math.abs(c.z-z)<r+DK/2){const[i,j]=[c.i,c.j];this.sil(L,c);this.yap(L,i,j)}},
  /* oyuncu bir anda uzağa gittiyse ayağının altını hemen hazırla */
  hazirla(x,z,r=1){const L=this.L,a=Math.floor(x/DK),b=Math.floor((z-DZ0)/DK);for(let i=a-r;i<=a+r;i++)for(let j=b-r;j<=b+r;j++)if(this.icinde(i,j)&&!this.kare.has(i+','+j))this.yap(L,i,j)},
  icinde:(i,j)=>i>=-19&&i<19&&j>=0&&j<DNX,
  adim(L,dt){
    /* ışınlanınca kamera bir kare geriden gelir */
    const p=G.play&&!G.cine&&Math.hypot(cam.position.x-P.p.x,cam.position.z-P.p.z)>40?P.p:cam.position,R_=this.R(),f=cam.getWorldDirection(_v),l=Math.hypot(f.x,f.z)||1,fx=f.x/l,fz=f.z/l;
    if(P.p.z>DZ0-4){const a=Math.floor(P.p.x/DK),b=Math.floor((P.p.z-DZ0)/DK);if(this.icinde(a,b)&&!this.kare.has(a+','+b))this.hazirla(P.p.x,P.p.z)}
    if((this.t=(this.t||0)-dt)<=0){this.t=.2;const a=Math.floor(p.x/DK),b=Math.floor((p.z-DZ0)/DK),n=Math.ceil((R_+46)/DK),s=[];
      for(let i=a-n;i<=a+n;i++)for(let j=b-n;j<=b+n;j++){if(!this.icinde(i,j)||this.kare.has(i+','+j))continue;const x=(i+.5)*DK-p.x,z=DZ0+(j+.5)*DK-p.z,d=Math.hypot(x,z);if(d<R_+30&&(d<105||(x*fx+z*fz)/d>.1))s.push([d,i,j])}
      s.sort((x,y)=>x[0]-y[0]);this.sira=s;
      for(const c of[...this.kare.values()]){const x=c.x-p.x,z=c.z-p.z,d=Math.hypot(x,z);if(d<120||(x*fx+z*fz)/d>-.05)c.t=G.t;if(d>R_+95||G.t-c.t>9)this.sil(L,c);else{if(c.sus)c.sus.visible=d<125;if(c.mg)c.mg.visible=Math.hypot(c.mgv.x-p.x,c.mgv.z-p.z)<88}}
      MAG.bul(L)}
    if(this.sira?.length){const s=this.sira.shift();if(!this.kare.has(s[1]+','+s[2]))this.yap(L,s[1],s[2])}
    /* ağaç örneklerini yalnız bakılan karelerden doldur */
    const y=Math.atan2(fx,fz);if(Math.hypot(p.x-this.cx,p.z-this.cz)>2.5||Math.abs(angDiff(y,this.cy||0))>.05||this.fv!==cam.fov){this.cx=p.x;this.cz=p.z;this.cy=y;this.fv=cam.fov;this.ciz(L,p,fx,fz)}
    for(const a of this.dusen||[])this.dusur(L,a,dt);if(this.dusen)this.dusen=this.dusen.filter(a=>!a.bit);
    if((this.bT=(this.bT||0)-dt)<=0){this.bT=4;const s=Date.now();for(const[k,t]of this.kesik)if(t<s){this.kesik.delete(k);const[i,j,n]=k.split(',').map(Number),A=this.kare.get(i+','+j)?.ag.find(a=>a.k===n);if(A){if(Math.hypot(A.x-P.p.x,A.z-P.p.z)<14){this.kesik.set(k,s+3e4);continue}A.yok=0;A.can=undefined;A.col.off=false;this.cx=1e9}}}},
  ciz(L,p,fx,fz){
    const say={},yk=(IN.touch?30:56)*KAL.lod,y2=yk*yk,R2=this.R()**2,ac=Math.atan(Math.tan(cam.fov*Math.PI/360)*cam.aspect)+.2,cs=Math.cos(Math.min(ac,1.5)),sn=Math.sin(Math.min(ac,1.5));for(const t of AGAC)say[t]=[0,0];
    for(const c of this.kare.values()){const x=c.x-p.x,z=c.z-p.z,d=Math.hypot(x,z);if(d>75){const on=x*fx+z*fz,yan=Math.abs(x*fz-z*fx);if(yan*cs-on*sn>c.r)continue}
      for(const a of c.ag){if(a.yok)continue;const u=a.x-p.x,v=a.z-p.z,q=u*u+v*v;if(q>R2)continue;const w=q<y2?0:1,m=this.im[a.t][w],n=say[a.t][w];if(n>=m.instanceMatrix.count)continue;say[a.t][w]++;
        const e=m.instanceMatrix.array,k=n*16,C=Math.cos(a.r)*a.s,S_=Math.sin(a.r)*a.s;e[k]=C;e[k+1]=0;e[k+2]=-S_;e[k+3]=0;e[k+4]=0;e[k+5]=a.s;e[k+6]=0;e[k+7]=0;e[k+8]=S_;e[k+9]=0;e[k+10]=C;e[k+11]=0;e[k+12]=a.x+(a.sal||0);e[k+13]=a.y;e[k+14]=a.z;e[k+15]=1}}
    for(const t of AGAC)for(const w of[0,1]){const m=this.im[t][w];m.count=say[t][w];m.visible=m.count>0;m.instanceMatrix.updateRange.count=m.count*16;m.instanceMatrix.needsUpdate=true}},
  /* ---- ağaç kesme ---- */
  agacBul(x,z,r,f){let b=null,m=r;const a=Math.floor(x/DK),q=Math.floor((z-DZ0)/DK);for(let i=a-1;i<=a+1;i++)for(let j=q-1;j<=q+1;j++)for(const A of this.kare.get(i+','+j)?.ag||[]){if(A.yok)continue;const u=A.x-x,v=A.z-z,d=Math.hypot(u,v);if(d<m&&(!f||(u*f.x+v*f.z)/(d*Math.hypot(f.x,f.z)+.001)>.45)){m=d;b=A}}return b},
  vur(f){const L=this.L,A=this.agacBul(P.p.x,P.p.z,2.5,f);if(!A)return 0;const k=S.gear.nacak;A.can??=Math.max(2,Math.round((6.4-k*1.4)*(.7+A.s*.35)));A.can--;sfxYer('kes',A.x,A.z,40);for(let i=0;i<4;i++)puff({x:A.x+rand(-.4,.4)-f.x*.3,y:A.y+rand(-.2,.5),z:A.z+rand(-.4,.4)-f.z*.3},'#d9b27a',.5,.22);
    P.shake=Math.max(P.shake,.07);if(A.can>0){A.sal=.05;this.cx=1e9;setTimeout(()=>{A.sal=0;this.cx=1e9},90);return 1}this.kes(A,Math.atan2(A.x-P.p.x,A.z-P.p.z),1);return 1},
  /* ben: odunu bana düşer; arkadaşın kestiği yalnız devrilir */
  kes(A,yon,ben){const L=this.L;if(A.yok)return;A.yok=1;A.col.off=true;this.kesik.set(`${A.c.i},${A.c.j},${A.k}`,Date.now()+42e4);this.cx=1e9;const m=new THREE.Mesh(this.geo[A.t][0],MAT);m.position.set(A.x,A.y,A.z);m.scale.setScalar(A.s);m.castShadow=true;m.rotation.order='YXZ';m.rotation.y=yon;L.scene.add(m);(this.dusen??=[]).push({m,A,t:0,ben,yon});sfxYer('devril',A.x,A.z,70);
    if(ben){ODUN.say=(ODUN.say||0)+1;this.duyur(A)}},
  dusur(L,a,dt){a.t+=dt;const u=Math.min(1,a.t/1.25);a.m.rotation.x=u*u*1.5;if(u>=1&&!a.y){a.y=1;sfxYer('dusus',a.A.x,a.A.z,60);for(let i=0;i<9;i++)puff({x:a.A.x+Math.sin(a.yon)*(1+i*.45)+rand(-.6,.6),y:a.A.y-.4,z:a.A.z+Math.cos(a.yon)*(1+i*.45)+rand(-.6,.6)},'#cbb990',.9,.5)}
    if(a.t>2){a.bit=1;L.scene.remove(a.m);if(a.ben){const x=a.A.x+Math.sin(a.yon)*1.6,z=a.A.z+Math.cos(a.yon)*1.6;ODUN.birak(L,x,z,3+S.gear.nacak+(giyer('oduncu')?2:0))}}},
  /* kestiğim son ağaçları arkadaşlara bildir */
  duyur(A){if(!AG.acik())return;this.kn=(this.kn||Date.now()%1e9)+1;this.kl=[...(this.kl||[]),[this.kn,A.c.i,A.c.j,A.k]].slice(-5);AG.yolla({ks:this.kl})},
  duyuldu(E,l){if(!Array.isArray(l)){E.kn??=0;return}const g=l.slice(-5).filter(q=>Array.isArray(q)&&q.every(Number.isSafeInteger));if(E.kn===undefined){E.kn=Math.max(0,...g.map(q=>q[0]));return}
    for(const[n,i,j,k]of g){if(n<=E.kn)continue;E.kn=n;if(E.il!==(S.il||''))continue;const A=G.L===this.L&&this.kare.get(i+','+j)?.ag.find(a=>a.k===k);if(A)this.kes(A,E.k?Math.atan2(A.x-E.k.p.x,A.z-E.k.p.z):0,0);else if(this.icinde(i,j))this.kesik.set(`${i},${j},${k}`,Date.now()+42e4)}},
  /* ---- gezilen yerler: harita için kare başına bir işaret ---- */
  kesif(x,z){const i=Math.floor(x/DK)+19,j=Math.floor((z-DZ0)/DK);if(j<0)return;const s=S.kesif=S.kesif?.length===361?S.kesif:'0'.repeat(361);let a=null;for(let u=-1;u<2;u++)for(let v=-1;v<2;v++){const I=i+u,J=j+v;if(I<0||J<0||I>=DNX||J>=DNX)continue;const n=I+J*DNX,k=n>>2,b=1<<(n&3),h=parseInt((a||s)[k],16);if(!(h&b)){a??=[...s];a[k]=(h|b).toString(16)}}if(a){S.kesif=a.join('');save()}},
  gezildi(i,j){const n=i+19+j*DNX;return !!(parseInt(S.kesif?.[n>>2]||'0',16)&1<<(n&3))}
};
const _r1=new THREE.Color,_r2=new THREE.Color;
const MATI=new THREE.MeshLambertMaterial({vertexColors:true});yuzey(MATI);

/* ---- harita penceresi ---- */
UI.dunya=function(){
  if(G.L?.tip!=='sehir')return;const N=6,A={},K=S.kale&&!S.il?S.kale:null,bul=magaralar().filter(m=>S.magara[m.id]?.b),kol=!S.suc.length&&!P.dead&&!P.carry&&!P.kap&&!P.eylem&&!G.L.savas;
  A.sehir=()=>{this.kapa();DUN.yolcu(0,SKAPI+12,Math.PI,'Şehir kapısı')};if(K)A.kale=()=>{this.kapa();const[x,z]=KALE.dun(K,0,KALE.B+9);DUN.yolcu(x,z,Math.atan2(K.x-x,K.z-z),'Kalen')};
  A.hzm=()=>this.hazine();
  this.ac('Dünya haritası',`<canvas id="dh" width="${DNX*N*2}" height="${(DNX+3)*N*2}" role="img" aria-label="Gezdiğin yerlerin haritası"></canvas><p>Gezdiğin yerler açılır. Bulduğun haydut mağarası: <b>${bul.length}</b>. Bütün dünyada ${magaralar().length} mağara var.</p><div class="sec">${P.p.z>150&&kol?'<button data-a="sehir">Şehir kapısına git</button>':''}${K&&K.ev>0&&kol&&Math.hypot(P.p.x-K.x,P.p.z-K.z)>70?'<button data-a="kale">Kalene git</button>':''}${S.hzm?.length&&!S.il?`<button data-a="hzm">Hazine haritaların (${S.hzm.length})</button>`:''}</div>`,A);
  const c=$('dh').getContext('2d');c.scale(2,2);const w=DNX*N,h=(DNX+3)*N,X=x=>(DX1-x)/DK*N,Y=z=>h-3*N-(z-DZ0)/DK*N;c.fillStyle='#d9cba6';c.fillRect(0,0,w,h);
  for(let i=-19;i<19;i++)for(let j=0;j<DNX;j++){const v=DUN.gezildi(i,j);for(let a=0;a<2;a++)for(let b=0;b<2;b++){const x=(i+a*.5+.25)*DK,z=DZ0+(j+b*.5+.25)*DK;if(v){const y=yaylaH(x,z),q=golUzak(x,z)<4||Math.abs(z-DERE(x))<12?'#3b8fa3':'#'+_r2.set(DUN.renk(x,z,y,0)).multiplyScalar(clamp(.8+y*.012,.75,1.2)).getHexString();c.fillStyle=q}else c.fillStyle=(i+j+a+b)&1?'#cdbd94':'#c8b78c';c.fillRect(X(x)-N*.25,Y(z)-N*.25,N*.5+.3,N*.5+.3)}}
  c.fillStyle='#8a4a34';c.fillRect(X(112),h-3*N+1,X(-112)-X(112),2.6*N);const yaz=(x,y,t,r='#0d1f57')=>{c.font='700 9px "Alegreya Sans",sans-serif';c.textAlign='center';c.lineWidth=2.5;c.strokeStyle='#f6f1df';c.strokeText(t,x,y);c.fillStyle=r;c.fillText(t,x,y)};
  yaz(X(0),h-3,ilAd(S.il));for(const m of bul){const d=MAG.bekler(m);c.fillStyle=d?'#8b8b88':'#c5301e';c.beginPath();c.arc(X(m.x),Y(m.z),3,0,7);c.fill();c.lineWidth=1;c.strokeStyle='#fff';c.stroke()}
  if(K){c.fillStyle='#16317f';c.fillRect(X(K.x)-3.5,Y(K.z)-3.5,7,7);yaz(X(K.x),Y(K.z)-6,'Kalen')}for(const E of AG.canlar?.()||[])if(E.k&&!E.k.sil){c.fillStyle='#157f86';c.beginPath();c.arc(X(E.k.p.x),Y(Math.max(DZ0-90,E.k.p.z)),3,0,7);c.fill();yaz(X(E.k.p.x),Y(E.k.p.z)-5,E.ad)}
  OLAY.harita(c,X,Y,yaz);
  const px=X(P.p.x),pz=Math.min(h-4,Y(P.p.z)),a=P.yaw;c.save();c.translate(px,pz);c.rotate(-a);c.fillStyle='#ffd23f';c.strokeStyle='#17171d';c.lineWidth=1;c.beginPath();c.moveTo(0,-6);c.lineTo(4,4);c.lineTo(0,2);c.lineTo(-4,4);c.closePath();c.fill();c.stroke();c.restore()};
/* haritadan hızlı yolculuk: at ve katırlar da gelir */
DUN.yolcu=function(x,z,yaw,ad){UI.karart(`${ad}`,()=>{const L=G.L;if(L.tip!=='sehir')return;const b=P.ride;if(b)P.in();this.L=L;this.hazirla(x,z);P.p.set(x,L.h(x,z),z);P.yaw=P.byaw=yaw;P.ce=null;P.top=P.p.y;P.vx=P.vz=0;push(L,P.p,.35);const u=x+Math.cos(yaw)*2.6,v=z-Math.sin(yaw)*2.6;L.at.pos.set(u,L.h(u,v),v);L.at.yaw=yaw;L.at.sync(0,0);KATIR.topla(L);UI.hud()})};
