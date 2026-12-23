/* Kaplıca: sur kapısının dışında üç sıcak havuz. Oturunca peştemal giyilir, can hemen dolar. */
const KAPX=-44,KAPZ=166,KAPY=4.6,HAVUZ=[{x:0,z:0,r:5,n:10},{x:0,z:10,r:3,n:5},{x:0,z:-10,r:3,n:5}],KSU=.84;
const kapDuz=(x,z,y)=>{const t=clamp((Math.hypot(x-KAPX,z-KAPZ)-18)/14,0,1);return t>=1?y:lerp(KAPY,y,t*t*(3-2*t))};
/* taş basamaklar ve havuz içi: düz zeminin üstüne eklenen yükseklik */
const kapBas=(x,z)=>{x-=KAPX;z-=KAPZ;if(x*x+z*z>330)return 0;let m=0;for(const h of HAVUZ){const d=Math.hypot(x-h.x,z-h.z)-h.r;if(d<-.85)return .05;if(d<0)return .45;m=Math.max(m,d<1.7?.9:d<2.3?.6:d<2.9?.3:0)}return m};
const PES=['#c5301e','#16317f','#157f86','#b9772c'];
/* peştemal: baş açık, sakalsız olanlarda göğüsten sarılır */
const hamamOut=(look,c=PES[0])=>{const t=look?.ten||DEFLOOK.ten;return{hamam:1,coat:t,coat2:t,kol:t,manset:t,boots:t,pants:c,belt:c,pes:c,hat:null,pece:0,nokta:0,etek:.22,gogus:(look?.sakal||DEFLOOK.sakal)==='yok'?1:0}};
function kaplicaKoy(L){
  const M=IS.su({renk:'#2fb3b0',op:.5,dalga:.55,y:KAPY+KSU});
  const s=L.s,X=KAPX,Z=KAPZ,Y=KAPY,tas='#d8d2c2',tas2='#c3bba8',cini='#1d6f86',N=40;
  const halka=(cx,cz,r0,r1,y,h,c,kes)=>{const n=Math.round(N*r1/7)+8,r=(r0+r1)/2,w=2*Math.PI*r1/n*1.04;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,x=cx+Math.sin(a)*r,z=cz+Math.cos(a)*r;if(kes&&kes(x,z))continue;s.box(typeof c==='string'?c:c[i%c.length],X+x,Y+y-h/2,Z+z,w,h,r1-r0,{ry:a})}};
  for(const h of HAVUZ){const oteki=pay=>(x,z)=>HAVUZ.some(q=>q!==h&&Math.hypot(x-q.x,z-q.z)<q.r+pay);
    s.cyl('#7fc9c6',X+h.x,Y+.02,Z+h.z,h.r-.8,h.r-.8,.06,{n:32});
    halka(h.x,h.z,h.r-.85,h.r,.45,.5,'#9fd3cf');halka(h.x,h.z,h.r-.04,h.r+.1,.88,.95,[cini,'#f1f4ee','#16317f','#f1f4ee']);
    halka(h.x,h.z,h.r+.08,h.r+1.7,.9,1,[tas,tas2,'#cfc8b6'],oteki(.9));halka(h.x,h.z,h.r+1.7,h.r+2.3,.6,.7,tas2,oteki(1.9));halka(h.x,h.z,h.r+2.3,h.r+2.9,.3,.4,tas,oteki(2.5));
    const w=new THREE.Mesh(new THREE.CircleGeometry(h.r+.02,40).rotateX(-Math.PI/2),M);w.position.set(X+h.x,Y+KSU,Z+h.z);L.scene.add(w);L.sular.push(w)}
  // büyük havuzun direkleri ve üst kirişi
  const D=[.62,1.57,2.52,3.76,4.71,5.66].map(a=>[Math.sin(a)*6.35,Math.cos(a)*6.35]);
  D.forEach(([x,z],i)=>{s.cyl('#efe9da',X+x,Y+1,Z+z,.3,.34,.3,{n:10});s.cyl('#f3eee2',X+x,Y+2.55,Z+z,.17,.2,3.1,{n:12});s.cyl(cini,X+x,Y+3.4,Z+z,.2,.2,.18,{n:12});s.box('#efe9da',X+x,Y+4.16,Z+z,.55,.16,.55);L.solid(X+x,Z+z,.5,.5,4,Y+.8);
    if(i!==2&&i!==5){const[a,b]=D[i+1],q=Math.hypot(a-x,b-z);s.box('#6b4423',X+(x+a)/2,Y+4.33,Z+(z+b)/2,.24,.24,q+.4,{ry:Math.atan2(a-x,b-z)});
      const ux=X+(x+a)/2,uz=Z+(z+b)/2;s.cyl('#3b4349',ux,Y+3.95,uz,.012,.012,.6,{n:4});s.cyl('#e8bd55',ux,Y+3.6,uz,.12,.09,.06,{n:8});L.g.sph('#ffd88a',ux,Y+3.45,uz,.11,{n:8});s.cone('#e8bd55',ux,Y+3.72,uz,.13,.16,{n:8})}});
  L.lamp(X+5.5,Z,6);L.lamp(X-5.5,Z,6);L.lamp(X,Z+13,5);L.lamp(X,Z-13,5);
  // soyunmalık: kubbeli taş yapı, önü havuzlara bakar
  {const x=X-14;s.box('#d9cba8',x,Y+1.7,Z,5,3.6,12.4);s.box(cini,x+2.53,Y+2.75,Z,.06,.34,12.4);s.box(tas2,x,Y+3.58,Z,5.5,.26,12.9);for(const k of[-4,0,4]){s.cyl('#d9cba8',x,Y+3.95,Z+k,1.85,1.95,.6,{n:12});s.dome('#5d7f8a',x,Y+4.2,Z+k,k?1.75:1.85);s.sph('#e8bd55',x,Y+4.2+(k?1.8:1.92),Z+k,.14)}
    s.box('#4a2c16',x+2.5,Y+1.15,Z,.14,2.3,1.5);s.box('#efe9da',x+2.54,Y+2.4,Z,.16,.24,2);for(const k of[-4,4]){s.box('#efe9da',x+2.52,Y+1.7,Z+k,.1,1.3,1);s.box('#24414f',x+2.55,Y+1.7,Z+k,.1,1.1,.8)}
    L.solid(x,Z,5,12.4,5,Y);L.label('Kaplıca',x+2.9,Y+5.6,Z,1.7);
    for(const k of[-4.2,4.2]){const u=x+3.7,v=Z+k;for(const q of[-1.3,1.3])s.cyl('#6b4423',u,Y+.9,v+q,.05,.06,1.9,{n:6});s.cyl('#c9a86c',u,Y+1.78,v,.03,.03,2.8,{rx:Math.PI/2,n:6});for(let i=0;i<4;i++){const z=v-.95+i*.63;s.box(PES[i],u,Y+1.36,z,.07,.86,.5);for(const j of[-.34,.34])s.box('#f1f4ee',u,Y+1.36+j,z,.085,.05,.5)}L.solid(u,v,.4,2.9,1.7,Y)}}
  // büyük havuza sıcak su akıtan mermer çeşme
  s.box('#efe9da',X-5.7,Y+1.75,Z,.5,1.8,1.3);s.cone('#efe9da',X-5.7,Y+2.95,Z,.8,.6,{n:4,ry:Math.PI/4});s.box(cini,X-5.44,Y+2,Z,.04,.9,.8);s.cyl('#e8bd55',X-5.3,Y+1.9,Z,.05,.05,.4,{rz:Math.PI/2,n:8});L.solid(X-5.7,Z,.5,1.3,2,Y+.8);
  {const m=new THREE.Mesh(new THREE.CylinderGeometry(.05,.11,1.05,8),new THREE.MeshBasicMaterial({color:'#d6f4f2',transparent:true,opacity:.65}));m.position.set(X-5.08,Y+1.36,Z);L.scene.add(m)}
  for(const[x,z,r]of[[11,-6,1.1],[12.5,-4.7,.7],[10.6,7,1],[-10,14.5,1.2],[-9,-15,1.3],[6,17.5,.9],[5,-17.4,1]]){s.sph('#9a978c',X+x,Y+r*.25,Z+z,r,{ky:.7,n:7});L.solid(X+x,Z+z,r*1.3,r*1.3,r,Y)}
  // buhar
  const c=document.createElement('canvas');c.width=c.height=64;{const g=c.getContext('2d'),q=g.createRadialGradient(32,32,2,32,32,31);q.addColorStop(0,'#ffffffcc');q.addColorStop(.5,'#ffffff55');q.addColorStop(1,'#ffffff00');g.fillStyle=q;g.fillRect(0,0,64,64)}
  const T=new THREE.CanvasTexture(c),B=[];for(const h of HAVUZ)for(let i=0;i<(h.r>4?12:5)*(IN.touch?.6:1);i++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:T,transparent:true,depthWrite:false,opacity:0}));L.scene.add(m);B.push({m,h,t:Math.random(),y:0})}
  // yıkananlar
  const yk=[[0,2],[0,7],[1,3]].map(([i,o],n)=>{const yuz={...randLook(),sakal:pick(['kisa','uzun','pala'])},k=new Kisi(L,{role:'halk',yuz,out:hamamOut(yuz,PES[n+1])}),q=KAP.yer(HAVUZ[i],o);L.ppl.splice(L.ppl.indexOf(k),1);k.p.set(q.x,q.y,q.z);k.y=q.y;k.yaw=q.yaw;k.pose();return k});
  L.kap={yk};
  L.upd.push(dt=>{const d=Math.hypot(P.p.x-X,P.p.z-Z),v=d<95;for(const b of B){b.m.visible=v;if(!v)continue;b.t+=dt*.17;if(b.t>=1||!b.q){b.t=b.q?0:b.t;const a=rand(0,6.3),r=Math.sqrt(Math.random())*b.h.r*.95;b.q=[X+b.h.x+Math.sin(a)*r,Z+b.h.z+Math.cos(a)*r,rand(1.5,2.8)]}const[x,z,k]=b.q;b.m.position.set(x+b.t*.7,Y+KSU+.15+b.t*2.1,z+b.t*.3);b.m.scale.setScalar(k*(.6+b.t));b.m.material.opacity=Math.sin(b.t*Math.PI)*(P.kap?.3:.62)}
    for(const k of yk){k.h.root.visible=v;if(!v)continue;const y=k.y;if(k.yakin())anim(k.h,{sit:1,kap:1,bas:Math.sin(G.t*.4+k.jt)*.5,y},dt);else k.h.root.position.y=y-.42}});
  L.yMarks.push({x:X,y:Y+3.4,z:Z,ad:'Kaplıca'})}
const KAP={
  /* i numaralı oturma yeri, yüzü havuzun ortasına bakar */
  yer(h,i){const a=(i+.5)/h.n*Math.PI*2,r=h.r-.52;return{x:KAPX+h.x+Math.sin(a)*r,y:KAPY+.05,z:KAPZ+h.z+Math.cos(a)*r,yaw:a+Math.PI,a}},
  dolu(L,q){const v=k=>Math.hypot(k.p.x-q.x,k.p.z-q.z)<.9;return L.kap.yk.some(v)||[...AG.es.values()].some(E=>E.k&&!E.k.sil&&E.k.L===L&&v(E.k))},
  bos(L,h){let b=null,m=1e9;for(let i=0;i<h.n;i++){const q=this.yer(h,i),d=Math.hypot(q.x-P.p.x,q.z-P.p.z);if(d<m&&!this.dolu(L,q)){m=d;b=q}}return b},
  dyn(L,add){if(P.ride||P.kap||Math.hypot(P.p.x-KAPX,P.p.z-KAPZ)>19)return;for(const h of HAVUZ){const x=KAPX+h.x,z=KAPZ+h.z,d=Math.hypot(P.p.x-x,P.p.z-z);if(d<h.r+3)add(P.p.x,P.p.z,'Kaplıcaya gir',()=>this.gir(L,h),.4+d*.01)}},
  gir(L,h){if(P.carry||P.eylem||P.kap)return;if(S.suc.length)return UI.toast('Asesler peşindeyken kaplıcaya girilmez');const s=this.bos(L,h);if(!s)return UI.toast('Bu havuz dolu');
    P.kap={h,s,t:0,a:P.p.clone(),w:P.w,bos:0};P.w='el';P.draw=P.atk=0;IN.crouch=IN.run=IN.block=false;P.vx=P.vz=0;sfx('kumas');P.build()},
  cik(){const k=P.kap;if(!k||k.c)return;const r=k.h.r+1.1,x=KAPX+k.h.x+Math.sin(k.s.a)*r,z=KAPZ+k.h.z+Math.cos(k.s.a)*r;k.c=1;k.t=0;k.a=P.p.clone();k.b=new THREE.Vector3(x,G.L.h(x,z),z);sfx('kumas')},
  bitir(){const k=P.kap;P.kap=null;P.w=k.w;P.build();P.zemin=true;P.vy=0;P.top=P.p.y},
  adim(dt,l){
    const L=G.L,k=P.kap,H=P.h.root;IN.jump&&(k.zip=1);IN.jump=IN.atkHit=IN.atk=IN.crouch=false;P.atk=P.draw=0;P.ses=Math.max(0,(P.ses||0)-dt);P.st=Math.min(maxSt(),P.st+dt*16);
    if(k.t<1){k.t=Math.min(1,k.t+dt/1.1);const u=yumus(k.t),b=k.c?k.b:k.s;P.p.set(lerp(k.a.x,b.x,u),Math.max(lerp(k.a.y,b.y,u),L.h(lerp(k.a.x,b.x,u),lerp(k.a.z,b.z,u))*Math.sin(Math.PI*k.t)),lerp(k.a.z,b.z,u));P.sp=2;const w=k.c?k.s.yaw+Math.PI:k.t>.72?k.s.yaw:Math.atan2(b.x-k.a.x,b.z-k.a.z);P.byaw+=angDiff(w,P.byaw)*Math.min(1,dt*9);
      if(k.t>=1){if(k.c)return this.bitir();P.sp=0;P.p.set(k.s.x,k.s.y,k.s.z);if(!k.ot){k.ot=1;const az=P.hp<maxHp()-1;P.hp=maxHp();P.st=maxSt();sfx('iksir');for(let i=0;i<5;i++)puff({x:k.s.x+rand(-.5,.5),y:KAPY+KSU-.9,z:k.s.z+rand(-.5,.5)},'#e9fbfa',1.1,.4);UI.toast(az?'Sıcak su yaralarını kapattı. Canın doldu':'Sıcak su iyi geldi. Canın dolu',3.5);UI.hud()}}}
    else{P.hp=maxHp();P.byaw=k.s.yaw;P.sp=0;if(l<.12)k.bos=1;
      /* iki arkadaş aynı yere oturduysa küçük numaralı kayar */
      for(const E of AG.es.values()){const q=E.k;if(q&&!q.sil&&q.L===L&&q.hm&&AG.ben<E.peer&&Math.hypot(q.p.x-P.p.x,q.p.z-P.p.z)<.6){const s=this.bos(L,k.h);if(s){k.s=s;k.a=P.p.clone();k.t=0}break}}
      if(k.t>=1&&(k.bos&&l>.3||k.zip))this.cik();k.zip=0}
    H.position.x=P.p.x;H.position.z=P.p.z;H.rotation.y=P.byaw;H.visible=!G.fp;P.bl.visible=false;const o=k.t>=1;anim(P.h,o?{sit:1,kap:1,bas:clamp(angDiff(P.yaw,P.byaw),-1,1),y:P.p.y}:{speed:2,y:P.p.y},dt)},
  /* sudayken: arkadaşına bakıyorsan konuş, yoksa çık */
  istem(L){for(const E of AG.es.values()){const k=E.k;if(k&&!k.sil&&k.L===L&&P.aimAt(k,11,.93))return{ad:`${E.ad} ile konuş`,fn:()=>AG.yanyana(E)}}return P.kap.c||P.kap.t<1?null:{ad:'Kaplıcadan çık',fn:()=>this.cik()}}};
