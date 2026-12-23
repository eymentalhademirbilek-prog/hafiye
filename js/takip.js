/* Atlı kovalama ve idam sahnesi */
/* o: {n, out:[..], hp, dmg, hiz, cik:[x,z], don:[x,z], renk, city} */
function atliSal(L,o){
  L.atlilar=(L.atlilar||[]).filter(k=>!k.dead&&!k.gitti);
  for(let i=0;i<o.n;i++){const out=o.out[i%o.out.length],x=o.cik[0]+(i%2?1.3:-1.3),z=o.cik[1]-i*2.6;
    const k=new Kisi(L,{role:'atli',ad:'Atlı',out,yol:[[x,z,0]],hpMax:o.hp,dmg:o.dmg,gorus:60,elit:1});k.state='saldir';k.sus=1;k.vm=o.hiz;k.sp_=6;k.yan=rand(-1,1);k.menz+=.9;k.don_=o.don;
    const h=k.hn=horse(1+(i%3),o.renk||out.coat);h.root.add(blob(1.3));L.scene.add(h.root);
    k.ozel=dt=>atliBeyin(k,dt);const y0=k.yakin;k.yakin=function(z){const r=y0.call(this,z);return r};
    L.upd.push(dt=>{if(k.gitti)return;h.root.position.set(k.dead?k.ax:k.p.x,L.h(k.dead?k.ax:k.p.x,k.dead?k.az:k.p.z),k.dead?k.az:k.p.z);if(k.dead){k.av=Math.max(0,(k.av??k.sp_)-dt*2.2);k.ax+=Math.sin(k.ay)*k.av*dt;k.az+=Math.cos(k.ay)*k.av*dt;h.root.rotation.y=k.ay}else{h.root.rotation.y=k.yaw;k.ax=k.p.x;k.az=k.p.z;k.ay=k.yaw}h.anim(k.dead?k.av:k.sp_,dt)});
    L.atlilar.push(k)}}
function atliBeyin(k,dt){
  const L=k.L,p=k.p;if(k.gitti)return;k.cd-=dt;if(k.sersem>0)k.sersem-=dt;
  const dx=P.p.x-p.x,dz=P.p.z-p.z,d=k.dist=Math.hypot(dx,dz);
  if((k.tk-=dt)<=0){k.tk=.15;k.see=P.gorunur()&&d<(P.egik()?16:62)&&LOS(L,p.x,p.y+2.4,p.z,P.p.x,P.p.y+(P.egik()?.85:1.5),P.p.z)?1:0;if(k.see){L.sonX=P.p.x;L.sonZ=P.p.z;L.gorT=0;}}
  const sal=k.state==='saldir';let hx,hz,want;
  if(sal){const s=k.see||d<9,l=Math.min(1.1,d/16);hx=s?P.p.x+(P.vx||0)*l+Math.cos(P.yaw)*k.yan*1.8:L.sonX??P.p.x;hz=s?P.p.z+(P.vz||0)*l-Math.sin(P.yaw)*k.yan*1.8:L.sonZ??P.p.z;
    const pv=P.ride?P.sp:0;want=P.ride?clamp(d>18?pv*1.12+1:d>6?pv*1.05+.4:pv*.99,6.5,k.vm):d>9?k.vm*.86:6.2;if(!s&&Math.hypot(hx-p.x,hz-p.z)<4){hx=p.x+Math.sin(G.t*.4+k.yan*3)*14;hz=p.z+Math.cos(G.t*.4+k.yan*3)*14;want=4}}
  else{[hx,hz]=k.don_;want=5.5;if(Math.hypot(hx-p.x,hz-p.z)<3){k.gitti=1;L.scene.remove(k.hn.root);L.evSil?.(k)||L.scene.remove(k.h.root);const i=L.ppl.indexOf(k);if(i>=0)L.ppl.splice(i,1);return}}
  let a=Math.atan2(hx-p.x,hz-p.z);const g=3+k.sp_*.6,acik=q=>ray(L,p.x,p.y+.9,p.z,p.x+Math.sin(q)*g,p.y+.9,p.z+Math.cos(q)*g)>1;
  if(d>3.4&&!acik(a))for(const q of[.45,-.45,.9,-.9,1.4,-1.4])if(acik(a+q)){a+=q;break}
  k.don(a,dt*(2+3/(1+k.sp_*.2)));k.sp_=lerp(k.sp_,want*(Math.abs(angDiff(a,k.yaw))>1?.55:1),Math.min(1,dt*1.8));
  if(!P.ride&&d<1.7&&sal)k.sp_=Math.min(k.sp_,2.4);
  p.x+=Math.sin(k.yaw)*k.sp_*dt;p.z+=Math.cos(k.yaw)*k.sp_*dt;push(L,p,.7,2.4);for(const o of L.atlilar)if(o!==k&&!o.dead){const x=p.x-o.p.x,z=p.z-o.p.z,m=Math.hypot(x,z);if(m<1.9&&m>.01){p.x+=x/m*dt*3;p.z+=z/m*dt*3}}
  p.y=k.y=L.h(p.x,p.z);if(L.city&&k.see)L.aramaT=Math.max(L.aramaT||0,14);k.nt=(k.nt||0)-dt*k.sp_;if(k.nt<=0){k.nt=2.7;sfxYer('nal',p.x,p.z,34,1.2)}
  if(L.city&&sal&&d<2.7&&!P.dead)return void L.tutukla();
  if(k.atkT>0){const b=k.atkT;k.atkT+=dt*1.8;if(b<.42&&k.atkT>=.42&&d<k.menz+.35&&!P.hidden)P.hurt(k.dmg*rand(.85,1.15),p);if(k.atkT>=1)k.atkT=0}
  else if(sal&&k.see&&k.cd<=0&&!(k.sersem>0)){if(k.menzilli&&d>3.5&&d<34){k.cd=rand(2.2,3.4);const o=new THREE.Vector3(p.x,p.y+2.3,p.z),s=.03+d*.003+(P.sp>4?.03:0),t=d/34,v=new THREE.Vector3(P.p.x+(P.vx||0)*t*.8-o.x,P.p.y+(P.ride?2:1.1)+t*t*4.5-o.y,P.p.z+(P.vz||0)*t*.8-o.z).normalize();v.x+=rand(-s,s);v.y+=rand(-s,s)*.5;v.z+=rand(-s,s);ok(o.addScaledVector(v,1.2),v.multiplyScalar(34),false,k.dmg*.9,k.out.silah==='tufek');sfxYer('ok',p.x,p.z,40)}else if(d<k.menz+.3){k.atkT=.01;k.cd=rand(1.5,2.5);sfxYer('savur',p.x,p.z,20)}}
  anim(k.h,{ride:1,speed:k.sp_,atk:k.atkT,sapla:k.sapla,weapon:1,combat:sal,aim:sal&&k.menzilli&&k.cd<.7&&d>3.5?1:0,vuruldu:k.sersem,y:p.y+.62},dt);k.sp.visible=sal;if(sal)k.sp.material=sembol('!')}

/* borazanı en yakın iki nöbetçi çalar */
function borazanCal(L){sfx('borazan');const a=L.ppl.filter(g=>!g.dead&&!g.hn&&!g.ayna&&!(g.uyku>0)&&['er','ases'].includes(g.role)&&!g.kapici).sort((u,v)=>(u.sabit?0:9)+u.p.distanceTo(P.p)*.2-(v.sabit?0:9)-v.p.distanceTo(P.p)*.2).slice(0,2);for(const g of a){g.boruT=6.5;g.don(Math.atan2(P.p.x-g.p.x,P.p.z-g.p.z),1);const m=boruMesh();m.position.set(0,.02,.02);m.rotation.x=1.25;g.h.setL(m)}}

/* yakalanan casusun sonu: kesme anında ekran kararır */
function infaz(L,bitince){
  const M=L.M,T=M.st,sc=L.scene,A=[],ek=[];G.play=false;document.body.classList.remove('oyun');document.body.classList.add('sine');
  const Z=IZ-13,yakin=(x,z)=>Math.hypot(x,z-Z)<15;for(const g of L.ppl)if(yakin(g.p.x,g.p.z))g.h.root.visible=false;for(const g of L.dost||[])g.h.root.visible=false;P.h.root.visible=false;for(const m of L.parca)m.visible=true;
  const kisi=(look,out,x,z,yaw,a)=>{const h=human(look,out);h.root.position.set(x,0,z);h.root.rotation.y=yaw;h.root.add(blob());sc.add(h.root);const o={h,a:a||{},x,z};A.push(o);ek.push(h.root);return o};
  const b=new Build;b.box('#6b4423',0,.14,Z,5.4,.28,4.4);for(let i=-2;i<3;i++)b.box('#5a3820',i*1.08,.29,Z,.04,.02,4.4);b.cyl('#5a3d26',0,.52,Z+.62,.36,.4,.46,{n:12});b.cyl('#c9a271',0,.76,Z+.62,.34,.34,.03,{n:12});for(const x of[-2.5,2.5])for(const z of[-2,2])b.cyl('#3a2a1e',x,1.1,Z+z,.05,.06,2.2,{n:6});const q=b.mesh();sc.add(q);ek.push(q);
  for(const x of[-2.5,2.5])for(const z of[-2,2]){const f=new THREE.Mesh(alevGeo,GLOW);f.position.set(x,2.2,Z+z);sc.add(f);ek.push(f)}
  const ben=kisi(S.look,{...P.outfit.call({kilik:null}),pelerin:0},0,Z-.35,0,{kneel:1,tutuklu:1});ben.h.root.position.y=.28;
  const cel=kisi({...DEFLOOK,en:1.25,boy:1.08,sakal:'yok'},{coat:'#2a2020',coat2:'#5a120d',pants:'#17171d',belt:'#7d1f18',hat:'kapson',hatC:'#17171d',hatC2:'#2a2020',pece:'#17171d',manset:'#5a3420'},-1.05,Z+.35,1.15,{balta:0});cel.h.root.position.y=.28;{const w=new Build;w.cyl('#6b4423',0,0,.45,.025,.028,1.5,{rx:Math.PI/2,n:6});w.box('#cfd8dc',0,.17,1.08,.03,.34,.3);w.box('#aab5bb',0,.36,1.08,.02,.06,.38);cel.h.setW(w.mesh())}
  for(let i=0;i<9;i++){const a=-1.9+i*.475;kisi(randLook(),i%3?M.er:M.elit,Math.sin(a)*5.6,Z-Math.cos(a)*5.2,-a,{uzun:1})}
  for(let i=0;i<10;i++){const s=i%2?1:-1;kisi(randLook(),EVLI[i%5],s*(4.2+(i>>2)*1.1+rand(0,.5)),Z+2.4+(i%4)*1.15,s>0?-1.9:1.9,{konus:i%3===0})}
  if(L.kral&&!L.kral.dead)kisi({...DEFLOOK,...M.yuz},M.kral,0,Z-4.4,0,{});
  // kapıda asılı
  const kz=KZ+3.6,w=new Build;w.cyl('#5a3d22',0,1.9,0,.05,.06,3.8,{n:6});w.sph('#b39564',0,3.86,0,.2,{ky:1.15});w.cyl('#6b4423',0,3.68,0,.1,.12,.07);w.cone('#b39564',0,3.58,0,.13,.16,{rx:Math.PI});{const hh=new Build;hat(hh,S.giyim==='casus'?'kapson':'sarik',S.giyim==='casus'?'#18213a':ak,S.giyim==='casus'?'#22304e':'#dfe9ec');put(w,hh,0,S.giyim==='casus'?3.72:3.68,0)}const direk=w.mesh();direk.position.set(2.1,0,kz);sc.add(direk);ek.push(direk);
  const alt=$('alt'),kara=$('kara');kara.textContent='';let t=0,vur=0,ikinci=0,bitti=0;const son=()=>{if(bitti)return;bitti=1;for(const o of ek)sc.remove(o);G.cine=null;document.body.classList.remove('sine');kara.classList.remove('on');$('gec').onclick=null;bitince()};
  $('toasts').replaceChildren();alt.textContent='Seni kalenin meydanına çıkardılar.';kara.classList.remove('on');$('gec').onclick=son;sfx('borazan',.7);
  const F=()=>{cam.fov=innerHeight>innerWidth?70:46;cam.updateProjectionMatrix()};
  G.cine={update(dt){t+=dt;dunyaIsik(L,0,t<8.6?Z:KZ);
    if(t<8){const u=t/7.6;cel.a.balta=t<4.6?0:t<6.2?(t-4.6)/1.6:t<7.2?1:Math.min(2,1+(t-7.2)*6);if(t>3.3)alt.textContent=t<5.4?`${M.ulke} topraklarında casusun cezası ölümdür.`:'Cellat baltasını kaldırdı.';
      if(t<3.4){const k=t/3.4;cam.position.set(lerp(5.4,3.2,k),lerp(2.9,2.1,k),Z+lerp(8.5,5.6,k));cam.lookAt(0,1.2,Z-.4)}else{const k=(t-3.4)/4;cam.position.set(lerp(2.3,1.5,k),lerp(1.15,.95,k),Z+lerp(3.6,3,k));cam.lookAt(-.25,lerp(1.25,1.45,k),Z+.1)}F();
      if(t>=7.36&&!vur){vur=1;kara.style.transition='none';kara.classList.add('on');sfx('balta');setTimeout(()=>kara.style.transition='',60)}}
    else if(t>8.7){if(!ikinci){ikinci=1;alt.textContent='Kellen, sabaha kadar kale kapısında asılı kaldı.';kara.classList.remove('on');sfx('can',.6)}const k=clamp((t-8.7)/4,0,1);cam.position.set(lerp(4.6,.4,k),lerp(2.8,3.4,k),kz+lerp(5.5,11.5,k));cam.lookAt(1.9,lerp(3.7,4.6,k),kz-1);F();if(t>12.6)son()}
    for(const o of A)anim(o.h,{...o.a,y:o.h===ben.h||o.h===cel.h?.28:0},dt);L.skyM.position.copy(cam.position).setY(0);if(L.starM){L.starM.position.set(cam.position.x,0,cam.position.z);L.moonM.position.set(cam.position.x-95,120,cam.position.z-215)}}}}
const dunyaIsik=(L,x,z)=>{const s=L.sun;s.target.position.set(x,0,z);s.position.copy(s.target.position).add(L.sunP)};
