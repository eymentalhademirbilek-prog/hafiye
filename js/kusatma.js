/* Kuşatma: kırılan kapı ve sur, koçbaşı, tünel, sancak */
const ALET={may:{ad:'Maymuncuk',f:40,ne:'Kilitli ev kapılarını açar. Kalıcı alettir, çantada yer kaplamaz.'},koc:{ad:'Koçbaşı',f:650,ne:'Kapıyı ve çatlak suru kırar. Göreve seninle gelir'},lagim:{ad:'Kazma ve kürek',f:260,ne:'Tünel kazar, çatlak suru söker. Yanında 5 direk gelir'},direk:{ad:'5 tünel direği',f:60,ne:'Tüneli çökmekten korur'}};
const kocYari=()=>G.L.ram?.yar||0;

/* ---- kırılan parçalar ---- */
function parcaUcur(L,a,omur=0){ // a: [{m,v,w}]
  let t=0;const f=dt=>{t+=dt;let c=0;for(const q of a){if(q.dur)continue;c++;q.v.y-=14*dt;q.m.position.addScaledVector(q.v,dt);q.m.rotation.y+=q.w.y*dt;q.m.rotation.x+=q.w.x*dt;q.m.rotation.z+=q.w.z*dt;const y=L.h(q.m.position.x,q.m.position.z)+(q.r||.15);if(q.m.position.y<y){q.m.position.y=y;if(q.v.y<-3){q.v.y*=-.22;q.v.x*=.5;q.v.z*=.5;q.w.multiplyScalar(.4)}else{q.dur=1;if(q.yat)q.m.rotation.x=Math.PI/2+rand(-.06,.06)}}}
    if(omur&&t>omur||!omur&&!c||t>30){L.upd.splice(L.upd.indexOf(f),1);if(omur)for(const q of a){L.scene.remove(q.m);q.m.geometry.dispose()}}};L.upd.push(f)}
const kivilcim=(L,x,y,z,c,n=6)=>{for(let i=0;i<n;i++)puff({x:x+rand(-.9,.9),y:y-1+rand(-.5,.7),z:z+rand(-.4,.4)},c,rand(.5,1.1),rand(.25,.6))};
const kaleSesi=(L,x,z,r)=>{L.duy?.(x,z,r);if(P.p.z<KZ+90)P.ses=1;L.vurSes?.(x,z)};

/* ---- dış kapı: ancak kırılınca açık kalır ---- */
function kapiKur(L,T,zor){
  const GZ=KZ+DH-1,g=grp(0,0,GZ,L.scene),tah=[];
  function yarik(m,s){const b=new Build;for(let j=0;j<5;j++)b.box('#201711',.05*(j%2),j*.13,0,.028,.18,.014,{rz:j%2?.39:-.39});const p=b.mesh();p.position.set(rand(-.35,.35),-.9,s*.16);m.add(p)}
  for(let i=-2;i<=2;i++){const b=new Build;b.box(i%2?'#5a3d22':'#644527',0,0,0,1.27,4.8,.3);b.box('#4a3019',.42,rand(-1,1),.155,.05,rand(1,2.4),.02);for(const y of[-1.6,0,1.6]){b.box('#3b4349',0,y,.17,1.3,.16,.06);b.box('#3b4349',0,y,-.17,1.3,.16,.06);b.sph('#7f8b93',0,y,.21,.05,{n:5})}const m=b.mesh();m.position.set(i*1.3,2.4,0);g.add(m);tah.push(m)}
  const sb=new Build;sb.box('#4a2c16',0,1.7,-.34,6.3,.34,.24);for(const k of[-2.4,2.4])sb.box('#3b4349',k,1.7,-.34,.22,.6,.34);const surgu=sb.mesh();g.add(surgu);
  const c=L.box(0,-3.3,3.3,GZ-.3,GZ+.3,0,4.8,false),max=Math.round(105+zor*110),K=L.kapi={ad:'Kapı',x:0,z:GZ+.3,w:3,hp:max,max,kirik:0,acik:0,kal:0,sars:0};
  const yol=on=>{if(!!c.off===on)return;c.off=on;K.acik=on?1:0;L.renav()};
  K.vur=(d,ic)=>{if(K.kirik)return;K.hp-=d;
    if(K.hp<max*.74&&K.hp>0){
      const b=new Build;b.box('#84542b',0,0,0,.063,.49,.048);
      const m=b.mesh();m.position.set(rand(-1,1),1.6,GZ+(ic?-.26:.26));L.scene.add(m);
      ucucu(L,[{m,r:.08,v:new THREE.Vector3(rand(-1,1),1.6,ic?-2:2),w:new THREE.Vector3(4,2,3)}])
    }if(K.hp>0)yarik(tah[1+Math.floor(Math.random()*3)],ic?-1:1);surgu.rotation.z=.06*(1-K.hp/max);K.sars=1;sfxYer('balta',0,GZ,90,1.5);sfxYer('tahta',0,GZ,90,1.2);kivilcim(L,0,1.7,GZ+(ic?-.4:.5),'#b98a56',5);const h=clamp(K.hp/max,0,1);tah.forEach((m,i)=>{const e=[2,1,3,0,4].indexOf(i),q=clamp((1-h)*1.5-e*.16,0,1);m.rotation.z=(i%2?1:-1)*.09*q;m.rotation.x=(ic?.16:-.16)*q;m.position.z=(ic?.2:-.2)*q});kaleSesi(L,0,GZ,46);if(K.hp<=0)K.kir(ic)};
  K.kir=ic=>{if(K.kirik)return;K.kirik=1;K.hp=0;L.kapiT=1;yol(true);g.position.y=0;L.scene.updateMatrixWorld(true);const a=[];for(const m of[...tah,surgu]){m.getWorldPosition(_v);const p=_v.clone();g.remove(m);m.position.copy(p);L.scene.add(m);a.push({m,yat:1,r:.2,v:new THREE.Vector3(rand(-1.8,1.8),rand(1.5,4),(ic?1:-1)*rand(3,7.5)),w:new THREE.Vector3((ic?1:-1)*rand(2,4),0,rand(-1.5,1.5))})}parcaUcur(L,a);
    sfxYer('yikil',0,GZ,120,1.4);P.shake=.35;for(let i=0;i<9;i++)puff({x:rand(-3,3),y:rand(-.6,2.4),z:GZ+rand(-1.5,1.5)},'#c9b28a',1.6,1.1);UI.kart('Kapı kırıldı','Dış kale açık');sfx('seviye');addXp(12)};
  /* kale kapıyı atlılar için kısa süreliğine kaldırır */
  K.ac=(s=4)=>{if(K.kirik)return;if(!K.acik){yol(true);sfx('dusus')}K.kal=Math.max(K.kal,s)};
  L.kapiAc=()=>K.ac();
  L.upd.push(dt=>{if(K.sars>0){K.sars=Math.max(0,K.sars-dt*3);g.position.z=GZ+Math.sin(K.sars*22)*.05*K.sars}if(K.kirik)return;if(K.kal>0)K.kal-=dt;
    if(K.acik){const yakin=p=>Math.abs(p.x)<4&&Math.abs(p.z-GZ)<3.4;if(L.atlilar?.some(k=>!k.dead&&!k.gitti&&Math.hypot(k.p.x,k.p.z-GZ)<12))K.kal=Math.max(K.kal,1);if(K.kal<=0&&!yakin(P.p)&&!L.dost?.some(k=>!k.dead&&yakin(k.p))&&!L.ppl.some(k=>!k.dead&&yakin(k.p)))yol(false)}
    const y=K.acik?4.6:0;if(Math.abs(g.position.y-y)>.01)g.position.y=lerp(g.position.y,y,Math.min(1,dt*2.4))});
  (L.hedefler||=[]).push(K);
  L.int(0,KZ-1.2,3.4,'Kapının sürgüsünü kır',()=>{P.sec(S.lagim?'kazma':'el');P.bak(0,GZ);const v=()=>K.vur(max/4+1,1);P.yap('kaz',5.2,{an:[[.2,v],[.45,v],[.7,v],[.95,v]]})},{c:()=>!K.kirik&&P.p.z<GZ&&P.p.y<3&&!P.carry&&!P.ride});
  return K}
/* asker ya da sırtında çuval olan oyuncu sürgüyü içeriden kırar */
function surguKir(L,neden){const K=L.kapi;if(!K||K.kirik||K.kr)return;K.kr=1;UI.toast(neden);let t=0,n=0;const f=dt=>{t+=dt;if(t>1.2*(n+1)){n++;K.vur(K.max/4+1,1)}if(K.kirik)L.upd.splice(L.upd.indexOf(f),1)};L.upd.push(f)}

/* ---- çatlak sur: koçbaşı, kazma ya da barutla yıkılır ---- */
const GEN=2.5;
function gedikKur(L,T,x,zor){
  const W=SURH,w1=T.duvar,w2=T.duvar2,b=new Build,ky='#'+new THREE.Color(w1).offsetHSL(0,0,-.045).getHexString(),cat='#241d18';
  b.box(ky,x,W/2,KZ,GEN*2,W,DH*2);for(const k of[1,-1]){const Z=KZ+k*(DH+.02);for(let i=0;i<15;i++)b.box(i%3?w2:w1,x+rand(-2.1,2.1),rand(.4,W-.6),Z,rand(.4,.95),rand(.25,.45),rand(.08,.22),{rz:rand(-.12,.12)});for(const[a,y0,n]of[[-.7,.2,6],[.9,.3,5],[0,2.6,5]]){let u=x+a,y=y0;for(let i=0;i<n;i++){const l=rand(.6,.95),r=rand(-.75,.75);b.box(cat,u+Math.sin(r)*l/2,y+Math.cos(r)*l/2,Z+k*.12,.1-i*.009,l,.05,{rz:-r});u+=Math.sin(r)*l;y+=Math.cos(r)*l}}
    for(let i=0;i<7;i++)b.sph(i%2?w1:w2,x+rand(-2.3,2.3),.12,Z+k*rand(.2,.8),rand(.12,.3),{n:5,ky:.7})}
  for(let i=-2;i<=2;i+=2)for(const k of[1,-1])b.box(w1,x+i,W+.4,KZ+k*(DH-.25),1.05,.85,.45);
  const m=b.mesh();L.scene.add(m);const c=L.box(0,x-GEN,x+GEN,KZ-DH,KZ+DH,0,W,false),max=Math.round(190+zor*170),Q={ad:'Çatlak sur',x,z:KZ+DH,w:GEN-.4,hp:max,max,kirik:0,sars:0};
  Q.vur=(d,ic)=>{if(Q.kirik)return;Q.hp-=d;Q.sars=1;const Z=KZ+(ic?-1:1)*(DH+.2);sfxYer('balta',x,Z,90,1.4);sfxYer('tas',x,Z,90,1.2);kivilcim(L,x,1.6,Z,'#cfc6b4',5);const crack=new Build;for(let j=0;j<7;j++)crack.box("#291f18",x+Math.sin(j)*.09,1+j*.29+(1-Q.hp/max)*2,Z+(ic?.19:-.19),.052,.4,.04,{rz:Math.cos(j)*.53});m.add(crack.mesh());const a=[];for(let i=0;i<4;i++){const s=rand(.14,.32),p=new THREE.Mesh(tasGeo(),tasMat(i%2?w1:w2));p.scale.setScalar(s);p.position.set(x+rand(-1.4,1.4),rand(.8,3.4),Z);L.scene.add(p);a.push({m:p,r:s*.5,v:new THREE.Vector3(rand(-1.5,1.5),rand(.5,2.6),(ic?-1:1)*rand(1,3)),w:new THREE.Vector3(rand(-5,5),0,rand(-5,5))})}ucucu(L,a);kaleSesi(L,x,KZ,46);if(Q.hp<=0)Q.kir(ic)};
  Q.kir=ic=>{if(Q.kirik)return;Q.kirik=1;Q.hp=0;L.gedik=1;c.off=true;L.scene.remove(m);m.geometry.dispose();const a=[];for(let i=0;i<(IN.touch?16:30);i++){const s=rand(.35,1.05),p=new THREE.Mesh(tasGeo(),tasMat(i%3?w1:w2));p.scale.set(s,s*rand(.6,1),s*rand(.7,1.2));p.position.set(x+rand(-2.1,2.1),rand(.5,W),KZ+rand(-DH,DH));L.scene.add(p);a.push({m:p,r:s*.35,v:new THREE.Vector3(rand(-1.6,1.6),rand(0,3.4),(Math.random()<.7?(ic?1:-1):(ic?-1:1))*rand(.8,5)),w:new THREE.Vector3(rand(-4,4),0,rand(-4,4))})}parcaUcur(L,a);
    const r=new Build;for(let i=0;i<34;i++){const e=i%2?1:-1;r.sph(i%3?w1:w2,x+e*rand(1.2,2.7),rand(.05,.35),KZ+rand(-DH-1,DH+1),rand(.2,.6),{n:5,ky:.7})}for(const e of[1,-1])for(let i=0;i<9;i++)r.box(i%2?w1:w2,x+e*(GEN+rand(-.25,.05)),.5+i*.75,KZ+rand(-DH+.4,DH-.4),rand(.4,.8),.6,rand(.8,1.6));L.scene.add(r.mesh());
    sfxYer('yikil',x,KZ,140,1.8);sfxYer('patla',x,KZ,80,.5);P.shake=.6;for(let i=0;i<16;i++)puff({x:x+rand(-3,3),y:rand(-.6,5),z:KZ+rand(-3.5,3.5)},pick(['#cfc6b4','#b3a78f']),rand(1.4,2.6),rand(1,2));
    /* üstündeki okçu düşer, ötekiler gedikten geçmez */
    for(const g of L.ppl){if(g.dead||Math.abs(g.p.z-KZ)>DH+.5||g.p.y<W-1)continue;if(Math.abs(g.p.x-x)<GEN+.3){g.darbe={x:0,z:1,g:2,h:g.p.y+1,t:G.t};g.ol('barut');continue}const s=Math.sign(g.p.x-x);for(const y of g.yol)if((y[0]-x)*s<GEN+1)y[0]=x+s*(GEN+1.2)}
    L.ipler=L.ipler?.filter(r=>{const d=r.w.eks==='x'&&r.w.k===KZ&&Math.abs(r.x-x)<GEN+.6;if(d)for(const q of[r.k,r.m[1],r.m[-1]])q&&L.scene.remove(q);return !d});
    L.renav();UI.kart('Sur yıkıldı','Gedikten içeri gir');sfx('seviye');addXp(18)};
  L.upd.push(dt=>{if(Q.sars>0&&!Q.kirik){Q.sars=Math.max(0,Q.sars-dt*4);m.position.z=Math.sin(Q.sars*20)*.03*Q.sars}});
  (L.hedefler||=[]).push(Q);L.marks.push({x,y:3,z:KZ+DH,ad:'Çatlak sur',ne:'gedik',q:Q});
  L.int(x,KZ,DH+2,'Kazmayla suru sök',()=>{const ic=P.p.z<KZ;P.bak(P.p.x,KZ);P.yap('kaz',1.05,{an:[[.55,()=>{Q.vur(13+S.bec.guc*1.6,ic);if(G.fp)P.shake=.08}]]})},{c:()=>!Q.kirik&&P.w==='kazma'&&!P.ride&&!P.carry&&P.p.y<2&&Math.abs(P.p.x-x)<GEN});
  return Q}
const tasGeo=()=>geo('tasp',()=>new THREE.DodecahedronGeometry(.6,0)).clone(),_tm={},tasMat=c=>_tm[c]??=new THREE.MeshLambertMaterial({color:c,flatShading:true});
function ucucu(L,a){parcaUcur(L,a,5)}

/* ---- koçbaşı ---- */
function kocbasiKoy(L,x,z,yaw=Math.PI){
  const g=grp(x,0,z,L.scene),b=new Build,o='#6b4423',k='#4a2c16';
  const wheels=[];for(const s of[1,-1]){b.box(o,s*.95,.62,0,.18,.2,4.2);for(const u of[1.5,-1.5]){const rim=new Build;for(let j=0;j<4;j++)rim.box(o,0,0,0,.025,.77,.045,{rx:j*.785});const wheel=rim.mesh();wheel.position.set(s*1.25,.45,u);g.add(wheel);wheels.push(wheel);b.cyl(k,s*1.12,.45,u,.45,.45,.14,{rz:Math.PI/2,n:12});b.cyl('#8f5a2e',s*1.17,.45,u,.3,.3,.14,{rz:Math.PI/2,n:12});b.sph('#3b4349',s*1.27,.45,u,.09,{n:6});b.box(o,s*.95,1.55,u,.14,1.9,.14)}b.box(o,s*.95,2.45,0,.16,.16,4.4)}
  for(const u of[1.5,-1.5]){b.box(o,0,.62,u,1.9,.16,.16);b.box(o,0,2.5,u,1.9,.14,.14)}
  b.gable('#8a6238',0,2.5,0,2.7,.95,4.8);for(let i=0;i<7;i++)for(const s of[1,-1])b.box(i%2?'#7a4a24':'#94602f',s*.68,2.98,-2.05+i*.68,1.62,.07,.62,{rz:-s*.61});
  for(const s of[1,-1])b.cyl(k,s*.5,1.05,-2.4,.05,.05,.9,{rx:Math.PI/2,n:6});b.cyl(k,0,1.05,-2.85,.05,.05,1.5,{rz:Math.PI/2,n:6});g.add(b.mesh());
  const kol=grp(0,2.42,0,g),q=new Build;q.cyl('#5a3a1e',0,-1.12,.1,.24,.27,4.4,{rx:Math.PI/2,n:10});for(const u of[-1.4,-.2,1.1])q.cyl('#3b4349',0,-1.12,u,.285,.285,.1,{rx:Math.PI/2,n:10});q.cyl('#4d5861',0,-1.12,2.36,.3,.26,.4,{rx:Math.PI/2,n:10});q.sph('#59646d',0,-1.1,2.62,.3,{n:9});for(const s of[1,-1]){q.cyl('#c9b894',s*.27,-1.02,2.56,.075,.09,.3,{rz:s*1.1,n:7});q.cone('#c9b894',s*.38,-1.2,2.6,.075,.3,{rz:Math.PI-s*.3,n:7})}for(const u of[1.3,-1.3])for(const s of[.3,-.3])q.cyl('#b08d50',s*.6,-.5,u,.022,.022,1.05,{rz:s*.5,n:5});for(const z of [-1.3,1.3])for(const side of [-1,1])for(let j=0;j<8;j++)q.cyl(j%2?'#5a554b':'#b29a67',side*(.12+j*.014),-.09-j*.126,z,.042,.042,.09,{n:6,kz:j%2?.55:1});kol.add(q.mesh());g.rotation.y=yaw;
  const Q=L.ram={x,z,yaw,g,kol,yar:0,v:0,sal:0,nt:0,git:0};L.marks.push({x,y:3.4,z,ad:'Koçbaşı',ne:'ram'});
  const tmp=new THREE.Vector3();
  /* v hızıyla ileri; engele çarparsa durur */
  Q.yuru=(v,dt)=>{const s=Math.sin(Q.yaw),c=Math.cos(Q.yaw),x0=Q.x,z0=Q.z;Q.x+=s*v*dt;Q.z+=c*v*dt;for(const[u,r]of[[2.05,.5],[0,1.05],[-1.6,.9]]){tmp.set(Q.x+s*u,0,Q.z+c*u);const X=tmp.x,Z=tmp.z;push(L,tmp,r,2);Q.x+=tmp.x-X;Q.z+=tmp.z-Z}Q.x=clamp(Q.x,L.sinir.x0+3,L.sinir.x1-3);Q.z=clamp(Q.z,KB,L.sinir.z1-4);const d=Math.hypot(Q.x-x0,Q.z-z0);Q.v=lerp(Q.v,dt?d/dt:0,.3);for(const wheel of wheels)wheel.rotation.x+=Math.sign(v)*d/.45;Q.nt-=d;if(Q.nt<0){Q.nt=2.3;sfxYer('tekerlek',Q.x,Q.z,40);L.duy?.(Q.x,Q.z,9)}};
  Q.hedef=()=>{const s=Math.sin(Q.yaw),c=Math.cos(Q.yaw),fx=Q.x+s*2.5,fz=Q.z+c*2.5;return L.hedefler.find(h=>!h.kirik&&Q.z>KZ&&c<-.75&&Math.abs(fx-h.x)<h.w&&Math.abs(fz-h.z)<1.3)};
  Q.salla=()=>{if(Q.sal>0||!Q.hedef())return false;Q.sal=.001;return true};
  Q.guc=()=>10+S.bec.guc*1.1+Q.yar*4.2;
  L.upd.push(dt=>{Q.yar=L.dost?L.dost.filter(k=>!k.dead&&k.koc).length:0;
    if(Q.sal>0){const a=Q.sal;Q.sal+=dt/(1.5-Q.yar*.07);const t=Q.sal,u=t<.55?-yumus(t/.55)*.42:t<.68?-.42+(t-.55)/.13*.62:.2*(1-(t-.68)/.32);Q.kol.rotation.x=-u*.19;Q.kol.position.z=u*1.63;Q.kol.position.y=2.42+1.12-Math.sqrt(Math.max(.1,1.12**2-Q.kol.position.z**2));if(a<.68&&t>=.68){const h=Q.hedef();if(h){Q.shock=1;h.vur(Q.guc()*(P.it===Q||Q.yar?1:.6));if(P.it===Q||Math.hypot(P.p.x-Q.x,P.p.z-Q.z)<9)P.shake=Math.max(P.shake,.22)}}if(t>=1){Q.sal=0;Q.kol.position.z=0;Q.kol.position.y=2.42;Q.kol.rotation.x=0}}
    if(L.emir==='koc'&&!P.it&&Q.yar&&!L.bitti)kocKendi(L,Q,dt);else if(!P.it)Q.v=lerp(Q.v,0,Math.min(1,dt*5));
    g.position.set(Q.x,Math.abs(Math.sin(G.t*9))*.012*Q.v,Q.z);g.rotation.y=Q.yaw;const m=L.marks.find(m=>m.ne==='ram');m.x=Q.x;m.z=Q.z;
    Q.shock=Math.max(0,(Q.shock||0)-dt*3);g.rotation.z=.029*Q.shock*Math.sin(Q.shock*18);
    g.rotation.x=.024*Q.shock*Math.sin(Q.shock*13);g.position.z+=.046*Q.shock*Math.cos(Q.shock*16);
    if(!P.it&&!P.climb&&P.p.y<2){const dx=P.p.x-Q.x,dz=P.p.z-Q.z,s=Math.sin(Q.yaw),c=Math.cos(Q.yaw),f=dx*s+dz*c,y=dx*c-dz*s,r=P.ride?.8:.35;if(Math.abs(f)<2.5+r&&Math.abs(y)<1.2+r){const n=(1.2+r-Math.abs(y))*Math.sign(y||1);if(2.5+r-Math.abs(f)<Math.abs(n)){const e=(2.5+r-Math.abs(f))*Math.sign(f);P.p.x+=s*e;P.p.z+=c*e}else{P.p.x+=c*n;P.p.z-=s*n}}}});
  return Q}
/* askerler emirle koçbaşını kapıya götürüp vurur */
function kocKendi(L,Q,dt){
  const h=Q.hd&&!Q.hd.kirik?Q.hd:(Q.hd=L.kapi.kirik?null:L.kapi);if(!h){L.emir='takip';UI.toast('Kapı kırıldı. Askerler sana dönüyor');return UI.emirCiz()}
  if(Q.sal>0)return;if(Q.hedef()===h){Q.v=0;return void Q.salla()}
  const uz=Math.abs(Q.x-h.x)>.9&&Q.z<KZ+20,tz=uz?KZ+16:Q.z>KZ+14?KZ+12:h.z,a=Math.atan2(h.x-Q.x,tz-Q.z);Q.yaw+=clamp(angDiff(a,Q.yaw),-dt*.7,dt*.7);Q.yuru((.5+Q.yar*.36)*(Math.abs(angDiff(a,Q.yaw))>.5?.35:1),dt)}
/* oyuncu koçbaşının arkasında */
function kocSur(P,dt,mx,my){
  const L=G.L,Q=P.it,s0=Q.yaw;if(IN.jump){IN.jump=false;return kocBirak()}
  if(IN.atkHit||IN.atk){IN.atkHit=false;if(!Q.salla()&&!Q.sal&&!(G.t-(Q.uy??-9)<3)){Q.uy=G.t;UI.toast('Önce kapıya ya da çatlak sura dayan')}}
  if(!Q.sal){if(Math.abs(my)>.15)Q.yaw+=clamp(angDiff(P.yaw,Q.yaw),-1,1)*dt*(.55+Q.yar*.07);const h=(1.35+S.bec.guc*.07+Math.min(6,Q.yar)*.3)*(P.st>1?1:.6);Q.yuru(my>.15?h*my:my<-.15?h*.6*my:0,dt)}else Q.v=0;
  P.st=clamp(P.st+dt*(Q.v>.4?-4+Q.yar*.8:12),0,maxSt());const s=Math.sin(Q.yaw),c=Math.cos(Q.yaw);P.p.set(Q.x-s*3.15,L.h(Q.x,Q.z),Q.z-c*3.15);P.vx=P.vz=0;P.sp=Q.v;P.vy=0;P.zemin=true;P.byaw=Q.yaw;
  if(!dt)return;P.yaw+=angDiff(Q.yaw,s0)*.6;
  const H=P.h.root;H.position.set(P.p.x,0,P.p.z);H.rotation.y=Q.yaw;H.visible=!G.fp;const w=Q.sal;anim(P.h,{speed:Q.v,it:1,itg:w>0?(w<.55?-yumus(w/.55):1-(w-.55)/.45):0,y:P.p.y,yon:my<-.15?-1:1},dt);P.icerde=false}
function kocTut(){const Q=G.L.ram;P.sec('el');P.it=Q;IN.crouch=IN.run=false;P.draw=P.atk=0;P.yaw=Q.yaw;sfx('kumas');if(!S.ogren.koc){S.ogren.koc=1;save();UI.toast(IN.touch?'Kolu ileri it, sağa sola bakarak dön. Kapıya dayanınca Vur':'W ile sür, fareyle dön. Kapıya dayanınca sol tıkla vur',6)}}
function kocBirak(){const Q=P.it;if(!Q)return;P.it=null;const s=Math.sin(Q.yaw),c=Math.cos(Q.yaw);P.p.x-=s*.3;P.p.z-=c*.3;push(G.L,P.p,.35)}
const kocIstem=()=>P.it.sal?null:P.it.hedef()?{ad:`Koçbaşıyla vur (${Math.max(1,Math.ceil(P.it.hedef().hp/P.it.guc()))} vuruş)`,fn:()=>P.it.salla()}:{ad:'Koçbaşını bırak',fn:kocBirak};
/* asker koçbaşında yerini alır: true dönerse iş onda */
function askerKoc(k,dt){
  const L=k.L,Q=L.ram;k.koc=0;if(!Q||!(P.it===Q||L.emir==='koc')||k.sira>5||k.yuk)return false;if(k.hd&&!k.hd.dead&&Math.hypot(k.hd.p.x-k.p.x,k.hd.p.z-k.p.z)<5)return false;
  const s=Math.sin(Q.yaw),c=Math.cos(Q.yaw),y=(k.sira%2?1:-1)*1.62,f=1.3-(k.sira>>1)*1.35,x=Q.x+s*f+c*y,z=Q.z+c*f-s*y,d=Math.hypot(x-k.p.x,z-k.p.z);
  if(d>1.1){k.git(x,z,d>5?6:3.4,dt);return true}
  k.koc=1;const m=Math.min(1,dt*9);k.p.x=lerp(k.p.x,x,m);k.p.z=lerp(k.p.z,z,m);k.v=Q.v;k.don(Q.yaw,dt*9);return true}

/* ---- tünel ---- */
const YD=-3.1,HALKA=[[-.9,0],[-1.02,.72],[-.88,1.42],[-.48,1.98],[0,2.18],[.48,1.98],[.88,1.42],[1.02,.72],[.9,0],[0,-.03]];
const yerMat=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide,flatShading:true}),cizM=new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.92,depthTest:false,depthWrite:false,blending:THREE.AdditiveBlending}),cizS=cizM.clone(),cizD=new THREE.MeshBasicMaterial({color:'#ff6a55',transparent:true,opacity:.9,depthTest:false,depthWrite:false});cizS.opacity=.42;
yuzey(yerMat);
const surIci=(x,z)=>Math.abs(z-KZ)<DH&&Math.abs(x)<KX+DH||Math.abs(z-KB)<DH&&Math.abs(x)<KX+DH||Math.abs(Math.abs(x)-KX)<DH&&z<KZ&&z>KB||Math.abs(z-IZ)<IH&&Math.abs(x)<IX+IH||Math.abs(z-IB)<IH&&Math.abs(x)<IX+IH||Math.abs(Math.abs(x)-IX)<IH&&z<IZ&&z>IB;
function tunelAc(L,yaw){
  if(L.tun)tunelSil(L);
  const sc=new THREE.Scene();sc.background=new THREE.Color('#070504');sc.fog=new THREE.Fog('#070504',3,70);sc.add(new THREE.HemisphereLight('#a08a6c','#4a3a2a',.72));const isik=new THREE.PointLight('#ffcf8a',1.25,14,1.2);sc.add(isik);
  const T=L.tun={scene:sc,isik,n:[],seg:[],delik:[],dest:[],risk:0,son:0,tas:[]};
  /* beyaz çizgiler: surlar kalın, evler ince */
  const kalin=new Build,ince=new Build,ku=(b,x0,x1,z0,z1,h,r)=>{for(const y of[.02,h]){for(const z of[z0,z1])b.box('#fff',(x0+x1)/2,y,z,x1-x0,r,r);for(const x of[x0,x1])b.box('#fff',x,y,(z0+z1)/2,r,r,z1-z0)}for(const x of[x0,x1])for(const z of[z0,z1])b.box('#fff',x,h/2,z,r,h,r)};
  const W=SURH,V=ICH;{let u=-KX-DH;for(const[a,b]of[[-3.3,3.3]].concat(L.hedefler.filter(h=>h.ad!=='Kapı'&&h.kirik).map(h=>[h.x-GEN,h.x+GEN])).sort((a,b)=>a[0]-b[0]).concat([[KX+DH]])){ku(kalin,u,a,KZ-DH,KZ+DH,W,.09);u=b}}ku(kalin,-KX-DH,KX+DH,KB-DH,KB+DH,W,.09);for(const k of[1,-1]){ku(kalin,k*KX-DH,k*KX+DH,KB+DH,KZ-DH,W,.09);const m=k>0?-46:-70;ku(kalin,k*IX-IH,k*IX+IH,m+1.2,IZ-IH,V,.08);ku(kalin,k*IX-IH,k*IX+IH,IB+IH,m-1.2,V,.08);ku(kalin,k>0?3:-IX-IH,k>0?IX+IH:-3,IZ-IH,IZ+IH,V,.08)}ku(kalin,-IX-IH,IX+IH,IB-IH,IB+IH,V,.08);
  ku(kalin,-20.5,20.5,-72.5,-37.5,6.4,.08);for(const[a,b,c,d]of[[-20,20,-60.2,-59.8],[7.8,8.2,-60,-38],[8,20,-50.2,-49.8],[-41.5,-28,-35,-18],[28,40,-34,-20],[-36,-27,-60,-48]])ku(ince,a,b,c,d,3.4,.05);for(const e of L.evler)ku(ince,e.x-e.w/2,e.x+e.w/2,e.z-e.d/2,e.z+e.d/2,3.4,.04);
  const mk=kalin.mesh(cizM),mi=ince.mesh(cizS);mk.renderOrder=6;mi.renderOrder=5;mk.frustumCulled=mi.frustumCulled=false;sc.add(mk,mi);
  const et=(t,x,z,s=1,y=1)=>{const m=label(t,{s,depth:false,bg:'#0d1f57'});m.position.set(x,y,z);m.renderOrder=9;sc.add(m);T.et=(T.et||[]);T.et.push(m);return m};
  for(const x of[-62,-30,32,62])et('Dış sur',x,KZ,1.1,2);for(const k of[1,-1])for(const z of[40,0,-60,-100])et('Dış sur',k*KX,z,1.1,2);et('Kapı',0,KZ,1.2,2);for(const x of[-34,34])et('İç kale suru',x,IZ,1,2);for(const k of[1,-1])for(const z of[-30,-90])et('İç kale suru',k*IX,z,1,2);et('İç kapı',0,IZ,1.1,2);et('Saray',0,-37,1.2,2.6);et('Taht salonu',-6,-49,.8);et('Mutfak',14,-44,.8);et('Cephane',14,-55,.8);et('Yatak odası',-3,-66,.8);et('Kışla',-34.7,-26,.9);et('Hazine',34,-27,.9);et('Ahır',-31.5,-54,.8);
  T.sap=Array.from({length:14},()=>{const m=new THREE.Mesh(geo('yersap',()=>{const b=new Build;b.box('#fff',0,.75,0,.42,1.4,.28);b.sph('#fff',0,1.62,0,.17,{n:6});b.cone('#fff',0,.05,.55,.14,.4,{rx:Math.PI/2,n:4});const m=b.mesh(cizD).geometry;m.deleteAttribute('color');return m}),cizD);m.visible=false;m.renderOrder=7;sc.add(m);return m});
  const x=P.p.x,z=P.p.z;T.n.push(dugum(L,x,z,yaw));T.on=null;T.arka=kapak(T.n[0],-1);sc.add(T.arka);tunelUc(T);tunelIleri(L,yaw);tunelIleri(L,yaw);T.dest.push(0);delikAc(L,0);return T}
function dugum(L,x,z,yaw){const tas=surIci(x,z),r=()=>rand(-.09,.09);return{x,z,yaw,tas,h:HALKA.map(([a,b],i)=>{const u=a+(i<9?r():0),v=b+(i&&i<8?r():0);return[x-Math.cos(yaw)*u,YD+v,z+Math.sin(yaw)*u]})}}
const TOP=['#5a3f28','#66482e','#4e3723','#6f5135','#5d432c'],TAS=['#7d776c','#8a8478','#6b665d'];
function ucgen(a,tas){const b={p:[],c:[]},q=new THREE.Color();for(const[A,B,C]of a){b.p.push(...A,...B,...C);q.set(pick(tas?TAS:TOP)).offsetHSL(0,0,rand(-.025,.025));for(let i=0;i<3;i++)b.c.push(q.r,q.g,q.b)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(b.c,3));g.setAttribute('tur',new THREE.Float32BufferAttribute(new Float32Array(b.p.length/3).fill(6),1));g.computeVertexNormals();return new THREE.Mesh(g,yerMat)}
function kapak(n,s){const o=[n.x+Math.sin(n.yaw)*.28*s,YD+1.05,n.z+Math.cos(n.yaw)*.28*s];return ucgen(n.h.map((a,i)=>[a,n.h[(i+1)%10],o]),n.tas)}
function tunelUc(T){if(T.on){T.scene.remove(T.on);T.on.geometry.dispose()}T.on=kapak(T.n[T.n.length-1],1);T.scene.add(T.on)}
function tunelIleri(L,yaw){const T=L.tun,a=T.n[T.n.length-1],b=dugum(L,clamp(a.x+Math.sin(yaw),-116,116),clamp(a.z+Math.cos(yaw),-146,300),yaw);T.n.push(b);const u=[];for(let i=0;i<10;i++){const j=(i+1)%10;u.push([a.h[i],b.h[i],b.h[j]],[a.h[i],b.h[j],a.h[j]])}const m=ucgen(u,a.tas&&b.tas);T.scene.add(m);T.seg.push(m);
  const detay=new Build;
  for(let i=0;i<4;i++){const k=i%2?1:-1,dx=Math.cos(yaw)*k,dz=-Math.sin(yaw)*k;
    detay.sph(b.tas?'#655e52':'#443323',b.x+dx*.88,YD+.48+i*.28,b.z+dz*.88,.12,{ky:.65,n:6,t:6});
    detay.cyl('#362516',b.x+dx*.4,YD+1.92,b.z+dz*.4,.023,.005,.31,{rz:k*.36,n:5})
  }
  for(let i=0;i<4;i++)detay.box('#271c15',b.x+.036*Math.sin(i),YD+.018,b.z+i*.072,.024,.015,.1,{ry:i%2?.53:-.53});
  m.add(detay.mesh());
  /* kenarda biriken toprak */if(T.n.length%2){const q=new Build,s=T.n.length%4>1?1:-1;for(let i=0;i<5;i++)q.sph(pick(b.tas?TAS:TOP),b.x-Math.cos(yaw)*s*rand(.6,.85)+rand(-.2,.2),YD+.04,b.z+Math.sin(yaw)*s*rand(.6,.85)+rand(-.2,.2),rand(.1,.22),{n:5,ky:.6,t:6});const h=q.mesh();h.castShadow=false;m.add(h)}
  tunelUc(T)}
function tunelSil(L){const T=L.tun;for(const q of T.duman||[])q.m.material.dispose();T.scene.traverse(o=>o.geometry?.dispose?.());for(const d of T.delik)L.scene.remove(d.m);L.tun=null}
function delikAc(L,i){const T=L.tun,n=T.n[i],m=new Build;m.cyl('#0a0705',0,.05,0,.78,.78,.03,{n:12});for(let k=0;k<11;k++){const a=k*.571;m.sph(TOP[k%5],Math.sin(a)*.95,.06,Math.cos(a)*.95,rand(.18,.34),{n:6,ky:.7})}for(const s of[.24,-.24])m.cyl('#8a6238',s,.3,.4,.04,.04,1.1,{rx:-.35,n:5});for(const y of[.18,.5])m.cyl('#8a6238',0,y,.42-y*.15,.03,.03,.5,{rz:Math.PI/2,n:5});const M=m.mesh();M.position.set(n.x,L.h(n.x,n.z),n.z);M.rotation.y=n.yaw;L.scene.add(M);
  /* yeraltında merdiven ve ışık hüzmesi */
  const q=new Build;for(const s of[.24,-.24])q.cyl('#8a6238',s,1.3,0,.045,.045,2.8,{n:6});for(let y=.3;y<2.6;y+=.4)q.cyl('#8a6238',0,y,0,.03,.03,.5,{rz:Math.PI/2,n:5});const t=q.mesh();t.position.set(n.x-Math.cos(n.yaw)*.62,YD,n.z+Math.sin(n.yaw)*.62);t.rotation.y=n.yaw+Math.PI/2;T.scene.add(t);const hz=new THREE.Mesh(new THREE.CylinderGeometry(.5,.8,2.3,12,1,true),new THREE.MeshBasicMaterial({color:'#cfe6ff',transparent:true,opacity:.13,side:THREE.DoubleSide,depthWrite:false}));hz.position.set(n.x,YD+1.15,n.z);T.scene.add(hz);const e=label('Çıkış',{s:.8,depth:false,bg:'#157f86'});e.position.set(n.x,YD+2.5,n.z);e.renderOrder=9;T.scene.add(e);T.delik.push({i,x:n.x,z:n.z,m:M,ek:[t,hz,e]})}
const bosYer=(L,x,z,r=.55)=>{let d=0;yakinCol(L,x-r,x+r,z-r,z+r,c=>{if(!c.off&&c.y0<1.8&&c.y1>.35&&x>c.x0-r&&x<c.x1+r&&z>c.z0-r&&z<c.z1+r)d=1});return !d};
const suVar=(L,x,z)=>{let d=0;yakinCol(L,x,x,z,z,c=>{if(c.ghost&&x>c.x0&&x<c.x1&&z>c.z0&&z<c.z1)d=1});return d};
function ustNe(L,x,z){const p={x,y:0,z};if(suVar(L,x,z))return['Üstünde su var',0];const b=bosYer(L,x,z);if(!b)return[surIci(x,z)?'Üstünde sur var':'Üstünde duvar ya da eşya var',0];const ev=L.evler.some(e=>Math.abs(x-e.x)<e.w/2&&Math.abs(z-e.z)<e.d/2);return[ev?'Üstünde bir ev var':L.ic(p)?(z<-60?'Üstünde yatak odası var':x>8?z>-50?'Üstünde mutfak var':'Üstünde cephane var':'Üstünde taht salonu var'):L.kapali(p)?(x<0?'Üstünde kışla var':'Üstünde hazine var'):L.kalede(p)?'Üstün iç kale, açık alan':L.disari(p)?'Üstün sur dışı':'Üstün şehir, açık alan',1]}
/* yüzeyden: kazmaya başla ya da var olan tünele in */
function tunelDyn(L,add){
  if(P.ride||P.climb||P.hidden||P.eylem||P.p.y>1||L.gunduz&&!L.sabah)return;
  if(L.tun)for(const d of L.tun.delik)if(Math.hypot(d.x-P.p.x,d.z-P.p.z)<1.9&&(!P.carry||P.yuk)){add(d.x,d.z,'Tünele in',()=>yerIn(L,d),-.6);return}
  if(P.w!=='kazma'||P.carry||L.ic(P.p)||L.evde||L.kapali(P.p))return;const h=L.hedefler.some(h=>!h.kirik&&h.ad!=='Kapı'&&Math.abs(P.p.x-h.x)<GEN&&Math.abs(P.p.z-KZ)<DH+2);if(h)return;
  if(L.tun&&L.tun.delik.some(d=>Math.hypot(d.x-P.p.x,d.z-P.p.z)<6))return;
  add(P.p.x,P.p.z,L.tun?'Yeni tünel kaz':'Tünel kaz',()=>{if(!bosYer(L,P.p.x,P.p.z,.8)||suVar(L,P.p.x,P.p.z))return UI.toast('Burası kazılmaz, açık toprağa geç');const v=()=>{sfx('kaz');P.gurle(5);for(let i=0;i<4;i++)puff({x:P.p.x+Math.sin(P.yaw)*.8,y:-.8,z:P.p.z+Math.cos(P.yaw)*.8},'#6b4c30',.7,.3)};P.yap('kaz',3.6,{an:[[.14,v],[.35,v],[.56,v],[.77,v],[.96,v]],son(){tunelAc(L,P.yaw);yerIn(L,L.tun.delik[0]);if(!S.ogren.tunel){S.ogren.tunel=1;save();UI.toast('Beyaz çizgiler üstündeki surları ve evleri gösterir',6);setTimeout(()=>UI.toast('Her dört adımda bir direk koy, yoksa tünel çöker',6),3500)}}})},1)}
function yerIn(L,d){const T=L.tun,n=T.n[d.i];T.fp=G.fp;G.fp=true;L.yer=T;T.scene.add(P.h.root);P.p.set(d.x,YD,d.z);P.vx=P.vz=0;P.vy=0;P.ce=YD+1.5;IN.crouch=false;P.yaw=d.i>1?n.yaw+Math.PI:n.yaw;P.pitch=0;if(!P.carry)P.sec('kazma');sfx('toprak');UI.yerCiz()}
function yerCik(L,d){const T=L.tun;L.yer=null;L.scene.add(P.h.root);G.fp=T.fp;P.p.set(d.x,L.h(d.x,d.z),d.z);push(L,P.p,.35);P.ce=P.p.y+1;P.ct=1;P.vy=0;P.zemin=true;P.top=P.p.y;IN.crouch=true;IN.jump=false;sfx('toprak');P.gurle(4);UI.yerCiz();
  const g=T.delik.reduce((a,b)=>Math.hypot(b.x-d.x,b.z-d.z)>Math.hypot(a.x-d.x,a.z-d.z)?b:a);let i=0;if(g!==d&&L.emir==='takip')for(const k of L.dost||[]){if(k.dead||k.yuk||k.tirman||Math.hypot(k.p.x-d.x,k.p.z-d.z)<14||Math.hypot(k.p.x-g.x,k.p.z-g.z)>70)continue;k.tirman={tun:1,a:[g.x,g.z],b:[d.x,d.z],n:.5+i++*1.2,ev:0,s:0,u:Math.hypot(g.x-d.x,g.z-d.z)/4.5}}if(i)UI.toast('Askerlerin tünelden peşinden geliyor')}
function askerTunel(k,dt){const q=k.tirman,L=k.L;q.s+=dt;k.state='patrol';if(q.ev===0){if((q.n-=dt)>0)k.v=0;else if(Math.hypot(q.a[0]-k.p.x,q.a[1]-k.p.z)<1.2||k.git(...q.a,5.6,dt)){q.ev=1;q.s=0;k.h.root.visible=false;k.yerde=1;k.p.set(q.b[0],YD,q.b[1])}else if(q.s>40)k.tirman=null;return k.son(dt)}
  if(q.s>q.u){k.p.set(q.b[0]+rand(-.6,.6),0,q.b[1]+rand(-.6,.6));push(L,k.p,.35);k.y=k.p.y=0;k.h.root.visible=true;k.yerde=0;k.tirman=null;sfxYer('toprak',k.p.x,k.p.z,20)}}
const yerU=T=>T.n.length-1-Math.max(...T.dest);
/* tünelde hareket, kazma, çökme */
function yerAdim(P,dt,mx,my){
  const L=G.L,T=L.yer,N=T.n,son=N[N.length-1];let v=(P.carry?1.8:2.7)*(IN.crouch?.6:1);if(P.eylem)v=0;
  const s=Math.sin(P.yaw),c=Math.cos(P.yaw),a=1-Math.exp(-dt*10);P.vx=lerp(P.vx||0,(s*my-c*mx)*v,a);P.vz=lerp(P.vz||0,(c*my+s*mx)*v,a);P.p.x+=P.vx*dt;P.p.z+=P.vz*dt;P.p.y=YD;P.vy=0;P.zemin=true;P.top=YD;
  let b=null,bd=1e9;for(let i=0;i<N.length-1;i++){const t=segPt(N[i],N[i+1],P.p.x,P.p.z);if(t.d<bd){bd=t.d;b=[i,t.t]}}{const A=N[b[0]],B=N[b[0]+1],x=lerp(A.x,B.x,b[1]),z=lerp(A.z,B.z,b[1]);if(bd>.42){P.p.x=x+(P.p.x-x)/bd*.42;P.p.z=z+(P.p.z-z)/bd*.42}if(b[0]===N.length-2){const f=(P.p.x-B.x)*Math.sin(B.yaw)+(P.p.z-B.z)*Math.cos(B.yaw)+.35;if(f>0){P.p.x-=Math.sin(B.yaw)*f;P.p.z-=Math.cos(B.yaw)*f}}}
  const sp=P.sp=Math.hypot(P.vx,P.vz);if(sp>.6&&(P.stepT-=dt*sp)<=0){P.stepT=1.7;sfx('adim',.5)}P.icerde=true;P.h.root.visible=!G.fp;
  if(!G.fp){P.h.root.position.copy(P.p);P.h.root.rotation.y=P.yaw;anim(P.h,{speed:sp,crouch:IN.crouch,ey:P.eylem,y:YD,koru:G.t<P.coverUntil},dt)}P.st=Math.min(maxSt(),P.st+dt*10);
  const ik=G.fp?.25:-.75;T.isik.position.set(P.p.x+s*ik-(G.fp?0:.35*c),YD+1.75+Math.sin(G.t*7)*.02,P.p.z+c*ik+(G.fp?0:.35*s));T.isik.intensity=(G.fp?1.3:1.75)+Math.sin(G.t*11)*.06+Math.sin(G.t*23)*.04;
  const u=yerU(T),uc=Math.hypot(P.p.x-son.x,P.p.z-son.z)<1.5;T.ucta=uc;T.u=u;const zo=(1+.35*(BOLUM.indexOf(L.M)/13))*(L.M.st.hava==='yagmur'?1.2:1);
  T.risk=clamp(T.risk+(u>3?dt*.0065*(u-3)*zo:-dt*.12),0,1);
  for(const d of T.dm||[])d.m.rotation.z=T.risk**3*.075*Math.sin(d.i+G.t*1.4);
  T.isik.intensity+=.23*T.risk*Math.sin(G.t*34);
  if(T.risk>.25&&Math.random()<dt*T.risk*7)toprakAt(T,P.p.x+rand(-.6,.6),YD+2,P.p.z+rand(-.6,.6),0,0,0,T.risk>.7);
  if(P.eylem?.ad==='direk'){
    if(!T.frame){const f=T.frame=grp();T.scene.add(f);for(let j=0;j<3;j++){const b=new Build;b.box('#986238',0,j===2?0:1,0,j===2?1.94:.15,j===2?.15:2,.16);f.add(b.mesh())}}
    const f=T.frame,t=P.eylem.t;f.visible=true;f.position.set(son.x,YD,son.z);f.rotation.y=son.yaw;
    f.children.forEach((m,i)=>{const u=yumus(clamp((t-i*.22)/.22,0,1));m.visible=u>0;m.position.set(i===2?0:i?.8:-.8,i===2?1+u:0,0);m.rotation.x=i===2?0:(1-u)*1.42})
  }else if(T.frame)T.frame.visible=false;
  if(T.risk>.55){if((T.toz=(T.toz||0)-dt)<0){T.toz=rand(.15,1.1-T.risk);toprakDus(T,P.p.x+rand(-.6,.6),P.p.z+rand(-.6,.6));if(Math.random()<.35)sfx('catirti',T.risk)}if(!T.uy){T.uy=1;UI.toast('Tünel gıcırdıyor! Direk koy');sfx('supe')}}else if(T.risk<.4)T.uy=0;
  if(T.risk>=1)return cokus(L,T);
  if((T.gt=(T.gt||0)-dt)<0){T.gt=.15;let i=0;for(const g of L.ppl){if(i>=14)break;if(g.dead||g.gizli||Math.hypot(g.p.x-P.p.x,g.p.z-P.p.z)>30)continue;const m=T.sap[i++];m.visible=true;m.position.set(g.p.x,Math.max(0,g.p.y),g.p.z);m.rotation.y=g.yaw}for(;i<14;i++)T.sap[i].visible=false;for(const e of T.et||[])e.visible=Math.hypot(e.position.x-P.p.x,e.position.z-P.p.z)<46;T.us=ustNe(L,P.p.x,P.p.z)}
  for(const q of T.yigin||[]){q.t+=dt;q.heap.scale.y=.01+.99*yum01(.29,.87,q.t)}
  if(T.yigin?.length&&T.yigin[0].t>.87)T.yigin.shift();
  toprakAdim(T,dt);
  for(const q of T.duman||[])if(q.t>0){q.t-=dt;q.m.scale.setScalar(.09+.66*(1-q.t));q.m.position.y-=dt*.25;q.m.material.opacity=.19*Math.max(0,q.t);q.m.visible=q.t>0}
  if(IN.jump){IN.jump=false;yerYukari()}
  if((IN.atk||IN.atkHit)&&!P.eylem){IN.atkHit=false;yerKaz()}}
function yerKaz(){const L=G.L,T=L.yer;if(!T||P.eylem)return;if(P.carry)return UI.toast('Sırtında çuvalla kazamazsın');if(!T.ucta){if(!(G.t-(T.uk??-9)<2.5)){T.uk=G.t;UI.toast('Kazmak için tünelin ucuna yürü')}return}
  if(P.w!=='kazma')P.sec('kazma',true);const son=T.n[T.n.length-1],y=son.yaw+clamp(angDiff(P.yaw,son.yaw),-.62,.62),nx=son.x+Math.sin(y),nz=son.z+Math.cos(y),tas=surIci(nx,nz);if(Math.abs(nx)>116||nz<-146)return UI.toast('Buradan ötesi kaya');if(tas&&!T.tu){T.tu=1;UI.toast('Sur temeline geldin, taş daha zor kazılır')}if(!tas)T.tu=0;
  const vr=()=>{sfx(tas?'tas':'kaz');tunelTozu(T,son.x,YD+1,son.z,2);P.shake=tas?.095:.05;L.duy(P.p.x,P.p.z,tas?6:4);for(let i=0;i<5;i++)toprakAt(T,son.x+rand(-.5,.5),YD+rand(.6,1.7),son.z+rand(-.5,.5),-Math.sin(y)*rand(.3,1.6)+rand(-.5,.5),rand(0,1.4),-Math.cos(y)*rand(.3,1.6)+rand(-.5,.5),tas)};
  P.yap('kaz',(tas?2.1:1.25)/(1+S.bec.guc*.06),{tas,dongu:tas?3:2,an:tas?[[.2,vr],[.53,vr],[.87,vr]]:[[.3,vr],[.8,vr]],son(){if(G.L!==L||L.yer!==T)return;tunelIleri(L,y);const u=yerU(T);T.risk=Math.min(1,T.risk+(u>2?(.02+.026*(u-2))*(tas?.7:1):0));
    P.sec('kurek',true);P.yap('kurek',.8,{an:[[.18,()=>sfx('toprak')],[.52,()=>{sfx('savur',.4);tunelTozu(T,P.p.x,YD+.85,P.p.z,3);
      const pile=new Build;for(let i=0;i<8;i++)pile.sph(pick(TOP),rand(-.18,.18),rand(.02,.095),rand(-.21,.21),rand(.07,.15),{ky:.65,n:5});
      const heap=pile.mesh();heap.position.set(P.p.x-Math.sin(P.yaw)*1.4+Math.cos(P.yaw)*.52,YD,P.p.z-Math.cos(P.yaw)*1.4-Math.sin(P.yaw)*.52);
      heap.scale.y=.01;T.seg[T.seg.length-1]?.add(heap);(T.yigin||=[]).push({heap,t:0});const s=Math.sin(P.yaw),c=Math.cos(P.yaw);for(let i=0;i<11;i++)toprakAt(T,P.p.x+s*.5,YD+1.1,P.p.z+c*.5,-s*rand(1.6,3.4)+c*rand(.4,1.2),rand(1.2,2.8),-c*rand(1.6,3.4)-s*rand(.4,1.2),tas)}]],son:()=>P.sec('kazma',true)})}})}
function yerDestek(){const L=G.L,T=L.yer;if(!T||P.eylem||P.carry)return;const u=yerU(T);if(u<2)return UI.toast('Buranın direği var, biraz daha kaz');if(S.direk<1)return UI.toast('Direğin kalmadı. Kışladan ya da demirciden alırsın');if(!T.ucta)return UI.toast('Direği tünelin ucuna koy');
  const i=T.n.length-1,n=T.n[i];P.sec('el',true);P.yap('direk',1.5,{an:[[.2,()=>{sfx('tahta',.6);toprakDus(T,n.x,n.z)}],[.5,()=>{sfx('balta',.5);toprakDus(T,n.x,n.z)}],[.75,()=>{sfx('balta',.5);toprakDus(T,n.x,n.z)}]],son(){if(L.yer!==T)return;S.direk--;save();T.dest.push(i);T.risk=Math.max(0,T.risk-.65);destekKoy(T,n,i);sfx('iyi');P.sec('kazma',true);UI.yerCiz()}})}
function destekKoy(T,n,i){const b=new Build;for(const s of[1,-1]){b.cyl('#94683c',s*.8,.98,0,.085,.1,1.96,{n:7});b.cyl('#7a5230',s*.55,1.72,0,.05,.05,.62,{rz:s*.8,n:6})}b.box('#8a5f36',0,2,0,1.95,.15,.2);for(const s of[-.6,-.2,.2,.6])b.box('#a5763f',s,2.1,-.35,.34,.05,1.3);for(const s of [-1,1])b.box('#c69558',s*.78,1.9,0,.28,.064,.24,{rz:s*.11});const m=b.mesh();m.position.set(n.x-Math.sin(n.yaw)*.15,YD,n.z-Math.cos(n.yaw)*.15);m.rotation.y=n.yaw;T.scene.add(m);(T.dm||=[]).push({i,m})}
function yerYukari(){const L=G.L,T=L.yer;if(!T||P.eylem)return;const d=T.delik.find(d=>Math.hypot(d.x-P.p.x,d.z-P.p.z)<1.5);if(d)return yerCik(L,d);if(P.carry)return UI.toast('Çuvalla çıkmak için var olan bir çıkışa yürü');
  let i=0,m=1e9;T.n.forEach((n,k)=>{const q=Math.hypot(n.x-P.p.x,n.z-P.p.z);if(q<m){m=q;i=k}});const n=T.n[i],[ad,ok]=ustNe(L,n.x,n.z);if(!ok)return UI.toast(ad+', buradan çıkamazsın');
  P.sec('kazma',true);const v=()=>{sfx('kaz');for(let k=0;k<6;k++)toprakAt(T,P.p.x+rand(-.4,.4),YD+2,P.p.z+rand(-.4,.4),rand(-.6,.6),0,rand(-.6,.6))};P.pitch=.7;P.yap('kaz',2.4,{dongu:3,an:[[.2,v],[.5,v],[.85,v]],son(){if(L.yer!==T)return;delikAc(L,i);yerCik(L,T.delik[T.delik.length-1])}})}
function tunelTozu(T,x,y,z,n){
  const A=T.duman||=[];
  for(let i=0;i<n;i++){
    let q=A.find(q=>q.t<=0);
    if(!q){if(A.length>=(IN.touch?8:17))return;const m=new THREE.Mesh(geo('toz',()=>new THREE.SphereGeometry(1,8,6)),new THREE.MeshBasicMaterial({color:0xa68b68,transparent:true,depthWrite:false}));T.scene.add(m);A.push(q={m})}
    q.m.position.set(x+rand(-.4,.4),y+rand(-.22,.22),z+rand(-.4,.4));q.t=1;q.m.visible=true
  }
}
function cokus(L,T){
  P.coverUntil=G.t+1.15;  const k=Math.max(...T.dest);P.eylem=null;T.risk=0;T.uy=0;while(T.n.length-1>Math.max(1,k)){T.n.pop();const m=T.seg.pop();T.scene.remove(m);m.traverse(o=>o.geometry?.dispose())}T.delik=T.delik.filter(d=>{if(d.i<T.n.length)return true;L.scene.remove(d.m);d.ek.forEach(e=>T.scene.remove(e));return false});tunelUc(T);
  const n=T.n[T.n.length-1];P.p.set(n.x-Math.sin(n.yaw)*.6,YD,n.z-Math.cos(n.yaw)*.6);tunelTozu(T,n.x,YD+1,n.z,14);P.hp=Math.max(6,P.hp-34);UI.flash();P.shake=.8;sfx('yikil',1.4);L.duy(n.x,n.z,16);for(let i=0;i<40;i++)toprakAt(T,n.x+rand(-.7,.7),YD+rand(1,2.1),n.z+rand(-.7,.7),rand(-1.4,1.4),rand(-1,1),rand(-1.4,1.4));P.sec('kazma',true);UI.kart('Tünel çöktü','Son direğe kadar geri düştün');UI.yerCiz()}
/* toprak parçaları */
function toprakAt(T,x,y,z,vx,vy,vz,tas){const A=T.tp||=[];let q=A.find(q=>q.t<=0);if(!q){if(A.length>=90)return;const m=new THREE.Mesh(tasGeo(),tasMat(pick(tas?TAS:TOP)));T.scene.add(m);A.push(q={m,v:new THREE.Vector3})}q.m.material=tasMat(pick(tas?TAS:TOP));q.m.scale.setScalar(rand(.05,.15));q.m.position.set(x,y,z);q.m.visible=true;q.v.set(vx,vy,vz);q.t=2.6;q.stop=false;q.r=q.m.scale.x*.49;q.damp=tas?.39:.24}
const toprakDus=(T,x,z)=>{for(let i=0;i<4;i++)toprakAt(T,x+rand(-.2,.2),YD+2.05,z+rand(-.2,.2),rand(-.2,.2),0,rand(-.2,.2))};
function toprakAdim(T,dt){for(const q of T.tp||[]){if(q.t<=0)continue;q.t-=dt;if(!q.stop){
   q.v.y-=9.8*dt;q.m.position.addScaledVector(q.v,dt);q.m.rotation.x+=dt*q.v.z*3;q.m.rotation.z-=dt*q.v.x*3;
   if(q.m.position.y<=YD+q.r){q.m.position.y=YD+q.r;q.v.y*=-q.damp;q.v.x*=.51;q.v.z*=.51;q.stop=q.v.y<.42}
  }
  if(q.t<.32)q.m.scale.setScalar(q.r*2.04*Math.max(0,q.t)/.32);if(q.t<=0)q.m.visible=false}}
const yerIstem=()=>{const T=G.L.yer;if(P.eylem)return null;if(T.delik.some(d=>Math.hypot(d.x-P.p.x,d.z-P.p.z)<1.5))return{ad:'Yukarı çık',fn:yerYukari};if(!P.carry&&T.ucta&&T.u>=2&&S.direk>0)return{ad:`Direk koy (${S.direk})`,fn:yerDestek};return null};

/* ---- fetih ---- */
function sancakKur(L){
  const X=0,Z=-33.2,s=grp(X,0,Z,L.scene),b=new Build;b.cyl('#9a978c',0,.2,0,.7,.85,.4,{n:10});b.cyl('#6b4423',0,3.4,0,.06,.08,6.4,{n:7});b.sph('#e8bd55',0,6.7,0,.13);s.add(b.mesh());L.solid(X,Z,.8,.8,2);const f=new Build;prop.bayrak(f,0,0,0,['#c5301e',ak,'daire'],1.2);const m=f.mesh();m.visible=false;m.scale.setScalar(1.9);s.add(m);
  L.marks.push({x:X,y:4,z:Z,ad:'Sancak direği',ne:'sancak'});L.int(X,Z,2.8,'Sancağı dik',()=>P.yap('ac',3.2,{sancak:true,an:[[.05,()=>sfx('kumas')],[.3,()=>{m.visible=true;m.position.y=.6;sfx('ip')}],[.6,()=>sfx('ip')]],upd(t){if(t>.3)m.position.y=.6+(t-.3)/.7*4},kes(){m.visible=false},son(){sfx('borazan');UI.kart(`${L.M.sehir} alındı`,'Sancak kalenin burcunda');L.fethet()}}),{c:()=>(L.oldu||L.esir)&&!P.carry&&!P.ride&&!L.bitti});}
/* şehir değiştir: her şehrin dükkânları kendine ait */
function ilGec(id){id=id||'';if((S.il||'')===id)return;S.ilv[S.il||'p']={dukkan:S.dukkan,soy:S.soy};const q=S.ilv[id||'p'];S.dukkan=q?.dukkan||[null,null,null,null];S.soy=q?.soy||{};S.il=id;save()}
const vergi=id=>{const f=S.fetih[id];if(!f)return 0;return Math.floor(Math.min(24,(Date.now()-f.son)/60000)*(6+BOLUM.findIndex(b=>b.id===id)*1.5))};
/* kuşatma aletlerini satan satırlar */
function aletMal(ui,don){const r=[{ad:ALET.koc.ad,ne:ALET.koc.ne,b:[['kcb',S.kocbasi?'Sende':akT(ALET.koc.f),S.kocbasi]]},{ad:ALET.lagim.ad,ne:ALET.lagim.ne,b:[['lgm',S.lagim?'Sende':akT(ALET.lagim.f),S.lagim]]},{ad:ALET.direk.ad,ne:`${ALET.direk.ne}. Sende ${S.direk}`,b:[['drk',akT(ALET.direk.f),S.direk>=60]]}];
  return{html:`<h3>El aletleri</h3>${ui.mal([{ad:ALET.may.ad,ne:ALET.may.ne,b:[['may',S.maymuncuk?'Sende':akT(ALET.may.f),!!S.maymuncuk]]}])}<h3>Kuşatma aletleri</h3>${ui.mal(r)}`,act:{may:()=>!S.maymuncuk&&ui.ode(ALET.may.f,()=>{S.maymuncuk=1;don();ui.toast('Maymuncuğu kemerine taktın')}),kcb:()=>ui.ode(ALET.koc.f,()=>{S.kocbasi=1;don()}),lgm:()=>ui.ode(ALET.lagim.f,()=>{S.lagim=1;S.direk+=5;don()}),drk:()=>ui.ode(ALET.direk.f,()=>{S.direk+=5;don()})}}}
Object.assign(UI,{
  yerCiz(){const T=G.L?.yer,e=$('yer');e.hidden=!T||!G.play;$('cokme').hidden=!T;document.body.classList.toggle('yeralti',!!T);if(!T){this.yk=null;return}},
  yerFrame(){const L=G.L,T=L.yer;if(!T)return;$('bcok').style.width=Math.max(2,T.risk*100)+'%';$('cokme').className=T.risk>.6?'cok':T.risk>.3?'orta':'';const k=[tusKod('Space'),tusKod('KeyR'),T.us?.[0],S.direk,T.u>=2,T.n.length].join();if(this.yk===k)return;this.yk=k;$('yerus').textContent=T.us?.[0]||'';$('yer').innerHTML=`<b>Tünel ${T.n.length-1} m</b><button data-y="kaz"><small>Tık</small>Kaz</button><button data-y="direk" class="${T.u>=2&&S.direk?'on':''}"><small>${tusYazi("KeyR")}</small>Direk koy (${S.direk})</button><button data-y="cik" class="${T.us?.[1]?'':'yok'}"><small>${tusYazi("Space")}</small>Yukarı çık</button>`}});
$('yer').addEventListener('click',e=>{const b=e.target.closest('[data-y]');if(!b||!inGame())return;({kaz:yerKaz,direk:yerDestek,cik:yerYukari})[b.dataset.y]()});
