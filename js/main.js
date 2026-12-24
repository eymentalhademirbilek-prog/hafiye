// Talim ve asıl oyunun ortak iskelet ve temas hesapları
const TALIM=(()=>{
 const V=THREE.Vector3, pi=Math.PI, smooth=x=>yumus(clamp(x,0,1));
 const span=(t,a,b)=>smooth((t-a)/(b-a));
 const lens={takla:1.02,tekme:.81};
 // Sürekli hız için örnekler arasında kübik Hermite eğrisi
 function spline(rows,t,i){
   let j=0;while(j<rows.length-2&&t>rows[j+1][0])j++;
   const a=rows[j],b=rows[j+1],l=rows[j-1]||a,r=rows[j+2]||b,d=b[0]-a[0],u=clamp((t-a[0])/d,0,1);
   const m=(p,q,s)=>(q[i]-p[i])*(s[i]-q[i])<=0?0:(s[i]-p[i])/(s[0]-p[0]);
   return lerp(a[i],b[i],yumus(u))+d*u*(1-u)*((1-u)*m(l,a,b)-u*m(a,b,r))
 }
 // Zaman, gövde, uyluk, diz, kol, dirsek, çene
 const roll=[
 [0,0,-.13,.25,-.15,-.29,0],
 [.14,.83,-.92,1.9,-1.66,-.24,.08],
 [.255,1.57,-.7,1.45,-1.99,-.35,.63],
 [.35,2.13,-.22,1.33,-1.48,-1.01,.98],
 [.46,2.85,.48,1.98,-.72,-1.55,1.06],
 [.59,3.95,1.51,2.44,-.58,-1.27,.98],
 [.72,5.29,2.84,2.39,-1.23,-.74,.75],
 [.805,6.36,4.58,2.36,-1.72,-.36,.15],
 [.89,6.86,5.26,1.7,-1.25,-.49,-.33],
 [1,2*pi,2*pi-.13,.25,-.15,-.29,0]];
 // Zaman, uyluk, diz, gövde, sol destek bacağının bükülmesi
 const kick=[[0,-.14,.25,0,.24],[.15,-.22,.73,.19,.68],[.34,-1.82,1.97,-.10,.42],[.47,-1.96,.42,-.31,.28],[.52,-1.83,.14,-.38,.23],[.59,-1.82,.45,-.29,.32],[.71,-1.55,1.88,-.11,.48],[.88,-.25,.69,.16,.62],[1,-.14,.25,0,.24]];
 const dist=t=>spline([[0,0],[.16,.18],[.32,.62],[.52,1.19],[.74,1.92],[.87,2.32],[1,2.46]],t,1);
 function neutral(h){
  if(!h?._action)return;
  const b=h.P;h.body.rotation.set(0,0,0);h.body.position.set(0,0,0);
  for(let i=0;i<2;i++){
    b.th[i].rotation.set(-.13,0,0);b.sh[i].rotation.set(.25,0,0);
    b.ua[i].rotation.set(-.15,0,i?.1:-.1);b.fa[i].rotation.set(-.28,0,0);
    b.hand[i].visible=true;
  }
  b.torso.rotation.set(0,0,0);b.head.rotation.set(0,0,0);b.head.position.set(0,.538,-.004);
  if(b.cape)b.cape.visible=true;
  h._action=false;
 }
 function pose(h,type,u){
  h._action=true;
  const b=h.P,rolls=type==='takla',rows=rolls?roll:kick,q=i=>spline(rows,u,i);
  const w=span(u,0,.24)*(1-span(u,.72,1)),s=h.body.scale.y;
  const rise=rolls?0:span(u,.22,.5)*(1-span(u,.54,.83));
  let ang=rolls?q(1):0, tilt=rolls?.52*span(u,.19,.42)*(1-span(u,.49,.72)):0;
  h.body.rotation.set(ang,0,tilt,'XZY');
  b.torso.rotation.set(rolls?0:q(3),rolls?-.23*w:.42*rise-.16*w,rolls?0:-.14*w);
  const tuck=rolls?span(u,.17,.39)*(1-span(u,.52,.71)):0;
  b.head.position.set(.044*tuck,.538-.108*tuck,-.004+.138*tuck);
  b.head.rotation.set(rolls?q(6)+.38*tuck:-.78*q(3),-b.torso.rotation.y*.9,rolls?.24*w:0);
  if(b.cape)b.cape.visible=!(rolls&&u>.1&&u<.91);
  for(let i=0;i<2;i++){
    const sign=i?1:-1;
    b.hand[i].visible=!rolls;
    if(rolls){
      const offset=sign*(.29*Math.sin(pi*u*2.45))*w;
      b.th[i].rotation.set(q(2)-ang+offset,0,sign*.14*w);
      b.sh[i].rotation.set(q(3)-offset*.58,0,0);
      b.ua[i].rotation.set(q(4)+sign*.22*w,0,sign*(.1+.24*w)+(i?0:.42*tuck));
      b.fa[i].rotation.set(q(5),0,0);
    }else{
      b.th[i].rotation.set(i?-.53*q(4)-.08*w:q(1),i?-.34*w:0,i?.085*w:.065*w);
      b.sh[i].rotation.set(i?q(4):q(2),0,0);
      b.ua[i].rotation.set(-.15-(i?.67:.44)*w+(i?-.16:.85)*rise,0,sign*(.10+(i?.17:.48)*w));
      b.fa[i].rotation.set(-.29-(i?1.47:1.12)*w+(i?0:.63)*rise,0,0);
    }
    b.avuc?.[i].kapat(rolls?.19:.21+.77*w);
  }
  // Ayak, omuz, el ve sırt temaslarından zemin yüksekliğini çöz.
  const offset=new V(0,.9,0).applyQuaternion(h.body.quaternion).multiplyScalar(s);
  h.body.position.set((.036*rise)*s-offset.x,-offset.y,.078*rise*s-offset.z);
  h.root.updateMatrixWorld(true);
  let min=1e3;
  const pt=new V(),base=h.root.position.y;
  function contact(node,y,z,r){pt.set(0,y,z).applyMatrix4(node.matrixWorld);min=Math.min(min,pt.y-base-r*s)}
  for(let i=0;i<2;i++){
    contact(b.sh[i],-.44,-.015,.038);contact(b.sh[i],-.446,.14,.033);
    contact(b.sh[i],0,0,.067);contact(b.hand[i],0,0,.059);contact(b.fa[i],0,0,.047);
    contact(b.ua[i],0,0,.085)
  }
  contact(b.head,.14,.027,.15);contact(b.torso,.09,0,.144);contact(b.torso,.34,0,.154);
  h.body.position.y-=min;
  h.root.updateMatrixWorld(true);
 }
 const boot=h=>new V(0,-.452,.07).applyMatrix4(h.P.sh[0].matrixWorld);
 // Kuvvet, ayak ucunun hedefe doğru hızına göre değişir.
 function impact(a,b,dx,dz,dt){return clamp(((b.x-a.x)*dx+(b.z-a.z)*dz)/Math.max(dt,.001),0,9)}
 function start(type){
  const l=G.L;
  if(inGame()&&!P.dead&&type==='tekme'&&P.eylem?.talim?.type==='takla'&&P.eylem.t>=.64){
    P.eylem.talim.kick=true;return
  }
  if(!inGame()||P.dead||P.eylem||P.climb||P.ride||P.hidden||P.yuk||P.carry||P.it||P.kap||P.taht||P.draw||P.atk||!P.zemin||l.halay?.biz||l.yer||l.izle||l.bitti)return;
  if(l.mod==='duello'){UI.toast('Düelloda takla ve tekme yok');return}
  const cost=type==='takla'?18:14;
  if(P.st<cost){UI.toast('Dayanıklılığını toparla.');return}
  const isRoll=type==='takla';
  const mx=IN.mx+(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0);
  const my=IN.my+(K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0);
  const dir=P.yaw+(isRoll&&Math.hypot(mx,my)>.16?Math.atan2(-mx,my):0),x=Math.sin(dir),z=Math.cos(dir);
  // Tekmede öne adım, yakındaki hedefin içine girmeden sonlanır.
  let stride=.56;
  if(!isRoll)for(const g of l.ppl){
   if(g.dead||g.gizli||Math.abs(g.p.y-P.p.y)>1.45)continue;
   const a=g.p.x-P.p.x,b=g.p.z-P.p.z,d=a*x+b*z;
   if(d>0&&Math.abs(a*z-b*x)<.56)stride=Math.min(stride,Math.max(0,d-1.06))
  }
  const factor=clamp(.98+P.sp*.031,.98,1.18),time=lens[type]/(isRoll?Math.sqrt(factor):1);
  if(isRoll){
   const v=P.p.clone();v.x+=x*.45;v.z+=z*.45;push(l,v,.37,1.55);
   if((v.x-P.p.x)*x+(v.z-P.p.z)*z<.36||Math.abs(floorY(l,v)-P.p.y)>.35)return UI.toast('Önünde takla için yer yok.')
  }
  let last=0,hit=false,blocked=false;
  const state={type,dir};
  if(!P.yap(type,time,{talim:state,son(){
    if(state.kick&&G.L===l&&P.zemin)start('tekme')
  },upd(t,dt){
   if(!blocked){
    let travel=isRoll?(dist(t)-dist(last))*factor:stride*(span(t,.015,.304)-span(last,.015,.304));
    while(travel>0){
      const d=Math.min(travel,.095),v=P.p.clone();
      v.x+=x*d;v.z+=z*d;push(l,v,.37,1.55);const floor=floorY(l,v);
      if(Math.abs(floor-P.p.y)>.35||(v.x-P.p.x)*x+(v.z-P.p.z)*z<d*.68||l.ppl.some(g=>!g.dead&&!g.gizli&&Math.abs(g.p.y-v.y)<1.55&&Math.hypot(g.p.x-v.x,g.p.z-v.z)<(isRoll?.86:.64)&&Math.hypot(g.p.x-v.x,g.p.z-v.z)<Math.hypot(g.p.x-P.p.x,g.p.z-P.p.z))){blocked=true;break}
      P.p.copy(v);P.p.y=floor;travel-=d;
    }
   }
   if(!isRoll&&!hit&&t>=.31&&last<.57){
    const h=P.h;h.root.position.copy(P.p);h.root.rotation.set(0,dir,0);
    const n=Math.max(1,Math.ceil((t-last)*90));
    pose(h,type,last);let prev=boot(h);
    for(let j=1;j<=n&&!hit;j++){
     const u=lerp(last,t,j/n);pose(h,type,u);const foot=boot(h),speed=impact(prev,foot,x,z,dt/n);prev=foot;
     if(speed<.36||u<.31||u>.57)continue;
     let best=null,near=.405;
     for(const g of l.ppl){
      if(g.dead||g.gizli||g.tutsak||g.dost||g.yat||g.hn)continue;
      const rx=g.p.x-P.p.x,rz=g.p.z-P.p.z,proj=rx*x+rz*z;
      if(proj<.3||foot.y<g.p.y+.45||foot.y>g.p.y+1.6)continue;
      const gap=Math.hypot(foot.x-g.p.x,foot.z-g.p.z);
      if(gap<near&&LOS(l,P.p.x,foot.y,P.p.z,g.p.x,foot.y,g.p.z)){best=g;near=gap}
     }
     if(best){
      hit=true;const g=best,old=g.hp,dmg=(9+speed*1.8)*(1+S.bec.guc*.04);
      g.darbe={x,z,g:2+speed*.55,kesY:1,h:foot.y,t:G.t};g.hit(dmg,'el');
      if(!g.dead&&g.hp<old){
       const power=(g.elit?.58:1)*(old-g.hp<dmg*.5?.23:1);
       if(power>.65&&g.atkT>0&&g.atkT<.42){g.atkT=0;g.cd=Math.max(.48,g.cd||0)}
       g.tki={x,z,v:power*(2.7+speed*.56)};g.sersem=Math.max(g.sersem||0,.4*power)
      }
      P.shake=.075;P.gurle(9);sfx('vur');$('tekme').classList.add('contact');setTimeout(()=>$('tekme').classList.remove('contact'),220)
     }
    }
   }
   last=t;
  }}))return;
  P.vx=P.vz=0;P.st-=cost;P.tkn=((P.tkn||0)+1)%50;
  if(isRoll)P.gurle(4)
 }
 function recoil(g,dt){
  const a=g.tki;if(!a)return;
  const before=a.v;a.v*=Math.exp(-6.4*dt);
  let d=(before-a.v)/6.4;
  while(d>0){
   const u=Math.min(.085,d),v=g.p.clone();v.x+=u*a.x;v.z+=u*a.z;
   push(g.L,v,.34);const y=floorY(g.L,v);
   if(Math.abs(y-g.p.y)>.4||v.distanceTo(g.p)<u*.4){a.v=0;break}
   g.p.copy(v);g.p.y=y;d-=u
  }
  if(a.v<.06)g.tki=null
 }
 /* taklanın orta yerinde vuruş boşa gider */
 const kacti=()=>{const e=P.eylem;return e?.talim?.type==='takla'&&e.t>.33&&e.t<.71};
 return {start,kacti,pose,neutral,boot,impact,lens,dist,recoil}
})();

/* ana menü ve döngü */
function temizle(){const L=G.L;if(!L)return;if(L.izK){L.izK.mesh.geometry.dispose();L.izK.mesh.material.dispose()}for(const q of L.izler||[])q.dot.material.dispose();L.sun?.shadow.map?.dispose();if(L.tun)tunelSil(L);L.scene.traverse(o=>{if(o.name==='halayKilim'){o.material.map.dispose();o.material.dispose()}if(o.isMesh&&o.geometry!==poolGeo&&o.geometry!==coneGeo)o.geometry.dispose();if(o.name==='otlar'||o.material?.map===dumanTex)o.material.dispose();if(o.isSprite&&o.material.map&&o.material.map!==dumanTex&&o.material.map!==glowTex&&!Object.values(SEMBOL).includes(o.material)){o.material.map.dispose();o.material.dispose()}})}
function yukle(t,fn){UI.kara=true;$('menu').hidden=true;UI.menude=false;const k=$('kara');k.textContent=t;k.classList.add('on');setTimeout(()=>{G.play=false;$('toasts').replaceChildren();temizle();fn();oyunaDon();portre();UI.hud();setTimeout(()=>{k.classList.remove('on');UI.kara=false;G_lock()},350)},420)}
function oyunaDon(){G.studio=null;G.play=true;tension=0;document.body.classList.add('oyun');document.body.classList.toggle('touch',IN.touch);UI.hud()}
function git(n,a,il=''){if(n==='sehir'&&!a&&AG.oda?.kod)a='ortak';ilGec(il);if(G.L?.tip==='gorev'){S.saat=8;S.gun=(S.gun||1)+1}yukle(ilAd(il),()=>{sehirKur(n==='yayla'?'yayla':a);if(!S.ogren.sehir){S.ogren.sehir=1;save();setTimeout(()=>UI.toast('Vezir saray kapısında. Seferleri ondan alırsın',6),900);setTimeout(()=>UI.toast('Demirci, büyücü, derici ve atçı meydanın çevresinde',6),4500)}})}
function baslat(M,gun,asker=0,kusat=0){yukle(kusat?`${M.sehir} kuşatması`:`${M.sehir}, ${M.yil}`,()=>{gorevKur(M,gun,asker,kusat);G.L.askerN=asker;if(!asker&&!kusat&&!gun)setTimeout(rehber,600);G.L.basH=P.hp;if(G.L.dost&&!S.ogren.emir){S.ogren.emir=1;save();setTimeout(()=>UI.toast(IN.touch?'Askerlerine “Emir” düğmesiyle emir ver':'Askerlerine 6, 7, 8 ve 9 tuşlarıyla emir ver',7),1500)}})}
function anaMenu(){if(G.L?.halay?.biz)G.L.halay.birak();if(G.L?.halay)G.L.halay.duy=false;AG.birak();ORT.birak();if(S.online)AG.ayar(false);G.play=false;G.studio=null;tension=0;document.body.classList.remove('oyun','sine','halayda','yakinis');$('pan').hidden=true;UI.menude=true;$('menu').hidden=false;durum()}
/* dünya adımı */
function dunya(dt,sade){const L=G.L;G.t+=sade===undefined?0:0;for(const k of L.ppl)k.update(dt);ayir(L,dt);arrowsUpd(L,dt);fxUpd(L,dt);izAdim(L,dt);for(const f of[...L.upd])f(dt);L.skyM.position.copy(cam.position).setY(0);if(L.starM){L.starM.position.set(cam.position.x,0,cam.position.z);L.moonM.position.set(cam.position.x-95,120,cam.position.z-215)}const s=L.sun,p=sade||G.play?P.p:cam.position;s.target.position.set(Math.round(p.x),L.city?Math.round(p.y):0,Math.round(p.z));s.position.copy(s.target.position).add(L.sunP)}
function adim(dt){G.t+=dt;P.update(dt);dunya(dt);camUpd(dt);IS.adim(G.L,dt);if(G.play){GOREN.adim(G.L);AG.adim(dt);UI.frame()}}
let son=0;
function dongu(t){requestAnimationFrame(dongu);const dt=Math.min(.05,(t-son)/1000||0);son=t;if(document.hidden||UI.menude&&!G.cine){KAL.t=KAL.n=0;return}if(G.play&&t>8000)KAL.gorevli(dt);
  if(G.cine){G.t+=dt;G.cine.update(dt);if(G.L&&!G.studio)IS.adim(G.L,dt);CIZ.kare();return}
  if(G.studio){G.t+=dt;G.studio.update(dt);if(G.studio)CIZ.kare();return}
  if(!G.L)return;if(G.play&&(!dlg.open||(G.L.mod==='duello'||G.L.ort||G.L.tip==='sehir'&&AG.acik())&&!G.L.bitti)&&!UI.kara)adim(dt);CIZ.kare()}
const durum=()=>{$('cont').childNodes[1].textContent=S.look?'Devam et':'Hikâyeye başla';$('new').hidden=!S.look;{const k=!AG.claude()&&S.look&&AG.kayitli();$('onls').textContent=k?`Sunucun ${ODA.goster(k)}`:''}$('who').textContent=S.alias&&S.look?`${S.alias}, seviye ${S.lvl}`:'';const n=S.found.length;$('hint').textContent=n===3?'Üç gizli notu da buldun.':n?`Gizli not: ${n}/3. Fenerini gezdirmeye devam et.`:'Fenerini manzarada gezdir, gizli notları bul.'};
{
/* Haliç görseli CSS içine gömülü. Notların alanı düğmelerden ayrı. */
/* menü düğmeleri */
const nav=[...document.querySelectorAll('nav button')];
for(const b of document.querySelectorAll('[data-ik]'))b.insertAdjacentHTML('afterbegin',ik(b.dataset.ik));
nav.forEach(b=>{b.addEventListener('pointerenter',()=>sfx('tik'))});
addEventListener('keydown',e=>{if(!UI.menude||dlg.open||!/^Arrow(Up|Down)$/.test(e.key))return;e.preventDefault();const list=nav.filter(b=>!b.hidden),i=list.indexOf(document.activeElement),d=e.key==='ArrowDown'?1:-1;list[i<0?(d>0?0:list.length-1):(i+d+list.length)%list.length].focus();sfx('tik')});
/* mektup */
const TXT='Adın hiçbir deftere yazılmadı. Yakalanırsan seni tanımayız. İlk durağın Eflak. Karanlıkta surları aş, hedefe yaklaş ve sabah olmadan atına dön. Bu mektubu okuyunca yak.',GL='ابجدهوزحطيكلمنسعفصقرشت';let dec;
const scr=k=>[...TXT].map((c,i)=>i<k||/[\s.,']/.test(c)?c:GL[Math.random()*GL.length|0]).join('');
const mektup=()=>{UI.ac('Mühürlü mektup',`<p id="letter">${scr(0)}</p><button id="seal" data-a="kir" aria-label="Mührü kır"><svg viewBox="0 0 128 128"><path fill="#c5301e" d="M64 5q14-3 23 8 15 0 20 14 14 8 11 23 9 14-1 26 0 16-14 22-7 15-23 13-12 12-27 5-16 4-24-10-16-4-18-20Q0 74 6 60 3 45 16 37q3-16 19-19Q47 5 64 5Z"/><circle cx="64" cy="62" r="40" fill="#a32313"/><path fill="#ff9c86" d="M70 34a29 29 0 1 0 0 56 23 23 0 1 1 0-56ZM76 38q10 14 3 34h-7q-3-20 4-34ZM66 73h20v4H66zM73 77h6v13h-6z"/></svg></button><div class="row" id="mb" hidden><button class="go" data-a="devam">Karakterini yap</button></div>`,{
  kir:()=>{sfx('ac');$('seal').hidden=true;let k=S.anim&&!matchMedia('(prefers-reduced-motion:reduce)').matches?0:999;clearInterval(dec);dec=setInterval(()=>{k+=3;const l=$('letter');if(!l)return clearInterval(dec);if(k>=TXT.length){clearInterval(dec);l.textContent=TXT;$('mb').hidden=false}else l.textContent=scr(k)},35)},
  devam:()=>{UI.kapa();yeniOyun();$('menu').hidden=true;UI.menude=false;karakterEkran(false,()=>sinema(()=>{S.look&&UI.harita(true)}))}},false);UI.kapanmaz=false};
$('new').onclick=()=>{if(S.look&&(S.xp||S.lvl>1||Object.keys(S.done).length))UI.ac('Yeni oyun',`<p>${esc(S.alias)} adlı kaydın silinecek: seviye ${S.lvl}, ${akT(S.akce)}, ${Object.keys(S.done).length} görev.</p><div class="row"><button class="go" data-a="e">Sil ve yeniden başla</button></div>`,{e:mektup});else mektup()};
$('onlb').onclick=()=>{if(!S.look){UI.ac('Online oyna','<p>Önce hikâyede karakterini yap. Online’a aynı karakterle girersin.</p><div class="row"><button class="go" data-a="m">Karakterini yap</button></div>',{m:()=>{UI.kapa();yeniOyun();$('menu').hidden=true;UI.menude=false;karakterEkran(false,()=>{anaMenu();AG.ayar(true);AG.geriGel()||UI.online()})}});return}const k=!AG.claude()&&(AG.gelenKod||AG.kayitli());if(k)return AG.sunucuyaGir(k);AG.ayar(true);UI.online()};
$('cont').onclick=()=>S.look?UI.harita(true):mektup();
$('opts').onclick=()=>UI.ayar();$('about').onclick=()=>UI.kilavuz();
/* fener */
const N=[[24,20,'Duka kadehini sol eliyle tutar'],[78,60,'Mutfak kapısı gece kilitlenmez'],[22,80,'Hain, kalem tutan bir eldir']];
$('notes').innerHTML=N.map(([x,y,t])=>`<span style="left:${x}%;top:${y}%">${t}</span>`).join('');
const sc=$('scene'),ink=$('ink');
const lamp=e=>{const b=sc.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;ink.style.setProperty('--x',x+'px');ink.style.setProperty('--y',y+'px');ink.classList.add('on');N.forEach(([u,v],i)=>{if(!S.found.includes(i)&&Math.hypot(x-u*b.width/100,y-v*b.height/100)<50){S.found.push(i);save();durum();sfx('iyi')}})};
sc.onpointermove=sc.onpointerdown=lamp;sc.onpointerleave=()=>ink.classList.remove('on');
if(IN.touch)document.body.classList.add('touch');document.body.classList.toggle('still',!S.anim);
gocur();resize();durum();requestAnimationFrame(dongu);
}
/* bütün dosyalar yüklendikten sonra */
AG.bagla();
/* sohbet satırı */
$('yazi').onsubmit=e=>{e.preventDefault();const k=$('yaziK');AG.yaz(k.value);k.value='';UI.yazKapa()};
$('yaziK').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();UI.yazKapa()}});$('yaziK').addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement!==$('yaziK')&&!$('yazi').contains(document.activeElement))UI.yazKapa()},180));
/* kendi adresinde: yeni sürüm yüklendiyse haber ver, yenileyince aynı odaya döner */
{const v=/ag\.js\?v=(\d+)/.exec([...document.scripts].map(s=>s.src).join())?.[1];if(v&&/^https?:$/.test(location.protocol)){let y='';const bak=async()=>{if(document.hidden)return;try{const r=await fetch('surum.txt?'+Date.now(),{cache:'no-store'});if(r.ok){const t=(await r.text()).trim();if(/^\d{6,14}$/.test(t)&&t!==v)y=t}}catch{}$('yenile').hidden=!y||!!(G.play&&G.L&&(G.L.tip==='gorev'||G.L.mod==='duello')&&!UI.menude)};setInterval(bak,60000);setTimeout(bak,4000);document.addEventListener('visibilitychange',bak);$('yenile').querySelector('button').onclick=()=>{save();location.replace(location.pathname+'?s='+y+location.hash)}}}
if(!AG.geriGel()&&AG.gelenKod)$('onlb').click();
/* iPhone büyütme ayarını dinlemez: hareketi durdur, yine de büyüdüyse eski haline getir */
for(const t of['gesturestart','gesturechange','dblclick'])document.addEventListener(t,e=>e.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{if(e.touches.length>1&&e.cancelable)e.preventDefault()},{passive:false});
{let son=0;$('hud').addEventListener('touchend',e=>{const t=Date.now();if(t-son<400&&e.cancelable&&!e.target.closest('button,#istem,form'))e.preventDefault();son=t},{passive:false});$('game').addEventListener('touchend',e=>{if(e.cancelable)e.preventDefault()},{passive:false})}
if(window.visualViewport){const v=visualViewport,m=document.querySelector('meta[name=viewport]'),ilk=m.content;let z;v.addEventListener('resize',()=>{clearTimeout(z);if(v.scale>1.02)z=setTimeout(()=>{m.content=ilk.replace('initial-scale=1','initial-scale=1.001');setTimeout(()=>m.content=ilk,60)},250)})}

(()=>{
 const area=$('practice'),cv=$('game'),open=$('drill'),back=$('playgame'),slow=$('slow');
 let sc,camera,hero,bag,shadow,bagShadow,raf,prev=0,elapsed=0,mode='combo',pace=.65,rot=.22,grab,clock=0;
 const M=TALIM,pi=Math.PI,rootX=.26,bagX=rootX+1.13*(S.look?.boy||1),hinge=2.93,arm=1.925;
 let paused=false;const bar=$('timeline'),play=$('pauseDemo');
 let phi=0,omega=0,contact=false,lastFoot,auto=true;
 function init(){
  sc=new THREE.Scene();camera=new THREE.PerspectiveCamera(33,1,.04,50);
  sc.background=new THREE.Color('#28394a');sc.fog=new THREE.Fog('#334356',7.6,25);
  sc.add(new THREE.HemisphereLight(0xfff6e7,0x887673,.86));
  const sun=new THREE.DirectionalLight(0xffdeb1,1.04);sun.position.set(5,6,3);sc.add(sun);
  const rim=new THREE.DirectionalLight(0x9acfff,1.25);rim.position.set(-4,4,-4);sc.add(rim);
  const b=new Build(),wood='#513326',brass='#c29657',stone='#685c52';
  let seed=242;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let z=-8;z<9;z++)for(let i=-10;i<11;i++)b.box(['#625c55','#635f59','#6b655e','#5f5b56'][Math.floor(rand()*4)],i*1.13+(z%2)*.565,-.072,z*.69,1.12,.14,.682);
  function ring(r,w,c,x=0,y=.003,z=0){
    const mesh=new THREE.Mesh(new THREE.RingGeometry(r,r+w,96),new THREE.MeshBasicMaterial({color:c}));
    mesh.rotation.x=-pi/2;mesh.position.set(x,y,z);sc.add(mesh)
  }
  b.cyl('#66503b',0,0,0,2.92,2.92,.006,{n:96});
  ring(2.72,.023,brass);ring(2.81,.008,brass);
  for(let j=0;j<48;j++){let a=j*pi/24;b.box('#d5b77b',2.765*Math.cos(a),.005,2.765*Math.sin(a),.038,.006,.038,{ry:-a+pi/4})}
  for(let i=-6;i<=6;i++){
   const x=i*2.9;
   for(const [y,r,h] of [[.14,.26,.28],[.34,.21,.13],[1.43,.145,2.12],[2.5,.22,.14],[2.62,.25,.12]])b.cyl(stone,x,y,-4.6,r,r,h,{n:12});
   b.box('#443933',x,.33,-4.78,2.92,.66,.22);b.box('#897360',x,.705,-4.78,2.93,.085,.32);
   b.box('#54463a',x,4.45,-4.6,2.92,1.19,.48);
   b.box(wood,x,4.18,-4.53,2.9,.14,.57);
   for(let j=0;j<22;j++){
    const a=(j+.5)*pi/22;
    b.box(j%2?'#746456':'#92806c',x+1.45+1.46*Math.cos(a),2.61+1.46*Math.sin(a),-4.6,.36,.213,.39,{rz:a})
   }
   for(const y of [2.47,.44])b.cyl(brass,x,y,-4.6,.182,.182,.049,{n:12});
   if(i%2===0){
    b.box('#562434',x,2.17,-4.338,.53,1.51,.03);b.box(brass,x,1.49,-4.31,.53,.024,.04);
    b.box(brass,x,2.14,-4.31,.22,.22,.022,{rz:pi/4});b.box('#562434',x,2.14,-4.295,.157,.157,.022,{rz:pi/4});
   }
   const j=x+1.45;
   b.cyl(wood,j,3.85,-4.53,.011,.011,.73);b.cyl(brass,j,3.5,-4.53,.045,.15,.16);b.cyl(brass,j,3.1,-4.53,.15,.04,.14);
   const bulb=new THREE.Mesh(new THREE.CylinderGeometry(.103,.103,.28,8),new THREE.MeshBasicMaterial({color:0xffcd74}));bulb.position.set(j,3.3,-4.53);sc.add(bulb);
   if(Math.abs(i)<2){const lamp=new THREE.PointLight(0xff9230,1.75,4);lamp.position.set(j,3.29,-4.15);sc.add(lamp)}
  }
  for(let i=0;i<74;i++){
    const x=rand()*38-19,z=-8-rand()*10,y=rand()*1.85+.3,c='#202738';
    b.box(c,x,y*.5,z,2.1,y,2);
    b.sph('#1d2936',x,y,z,1.04,{ky:.72,n:12});
    if(i%8===0){b.cyl(c,x,1.4,z,.111,.16,4.3);b.cyl(c,x,3.08,z,.19,.19,.095);b.cyl('#141c27',x,3.98,z,.004,.17,.91)}
    for(let k=0;k<5;k++)if(rand()>.45)b.box('#de9f57',x-.72+k*.36,y-.29,z+1.01,.095,.16,.02)
  }
  for(const i of [-1,1]){
    const x=i*4.9;
    b.box(wood,x,1.45,-.2,.25,2.92,.25);
    for(let j=0;j<4;j++)b.box('#5c4031',x, .14+j*.315,-2,2,.28,.65)
  }
  b.box(wood,3.39,1.68,0,.18,3.36,.21);b.box(wood,2.34,3.08,0,2.6,.2,.24);
  b.box(wood,2.97,2.64,0,.11,1,.16,{rz:.78});
  for(let x of [1.32,1.46,3.24,3.49])b.box(brass,x,3.08,0,.045,.226,.265);
  b.cyl(brass,bagX,2.95,0,.05,.05,.12);
  sc.add(b.mesh());
  const q=new Build();bag=new THREE.Group();sc.add(bag);bag.position.set(bagX,hinge,0);
  for(const i of [-1,1])for(const j of [-1,1])q.cyl('#bda17e',i*.069,-.67,j*.069,.012,.012,1.365,{rz:i*.102,rx:-j*.102});
  q.cyl('#824126',0,-arm,0,.253,.246,1.07,{n:24});
  q.sph('#532e20',0,-arm-.53,0,.249,{ky:.36,n:24});q.sph('#532e20',0,-arm+.53,0,.25,{ky:.32,n:24});
  for(const i of [-1,1]){
   q.cyl('#452619',0,-arm+i*.425,0,.262,.262,.116,{n:24});
   for(let j of [-1,1])q.cyl(brass,0,-arm+i*.425+j*.058,0,.264,.264,.012,{n:24});
  }
  for(let i=0;i<8;i++){
   let a=i*pi/4;
   for(let j of [-1,1])q.sph(brass,.259*Math.cos(a),-arm+j*.425,.259*Math.sin(a),.017);
  }
  q.box(brass,0,-arm,.247,.199,.199,.01,{rz:.785});q.box('#74391f',0,-arm,.255,.14,.14,.012,{rz:.785});
  bag.add(q.mesh());
  hero=human(S.look||{...DEFLOOK,sakal:'kisa'},{...CASUS,coat:'#284357',coat2:brass,hatC:'#213046',kolluk:'#683f27',belt:'#9b552f',pelerin:0,oyuncu:true,etek:0,nokta:brass});
  hero.tip='el';hero.root.rotation.y=pi/2;hero.ph=0;sc.add(hero.root);
  const shade=(a,b)=>{
    const canvas=document.createElement('canvas');canvas.width=canvas.height=96;
    const g=canvas.getContext('2d'),grad=g.createRadialGradient(48,48,0,48,48,48);
    grad.addColorStop(0,'rgba(0,0,0,.76)');grad.addColorStop(1,'transparent');g.fillStyle=grad;g.fillRect(0,0,96,96);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(a,b),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(canvas),transparent:true,depthWrite:false}));m.rotation.x=-pi/2;m.position.y=.014;sc.add(m);return m
  };
  shadow=shade(1.45,.77);bagShadow=shade(1.21,.79);
 }
 function freeze(v){
  paused=v;play.textContent=v?'Oynat':'Duraklat';play.setAttribute('aria-pressed',String(v))
 }
 function duration(){return mode==='combo'?rollLen+.12+kickLen:M.lens[mode]}
 function run(m,automatic=false){
  freeze(false);
  auto=automatic;mode=m;elapsed=0;omega=phi=0;lastFoot=null;contact=false;
  for(const b of area.querySelectorAll('[data-show]'))b.setAttribute('aria-pressed',String(m===b.dataset.show));
  $('readout').textContent='';$('progress').style.width='0%';
 }
 const start=.15,rollLen=M.lens.takla,kickLen=M.lens.tekme;
 function step(dt){
   clock+=dt;elapsed+=dt;const t=elapsed-start,combo=mode==='combo',r=mode!=='tekme',k=mode!=='takla';
   const kt=t-(combo?rollLen+.12:0),u=clamp(t/rollLen,0,1),v=clamp(kt/kickLen,0,1);
   const rolling=r&&u>0&&u<1,kicking=k&&v>0&&v<1;
   hero.root.position.x=rootX+(r?M.dist(u)-M.dist(1):0);
   if(rolling||kicking)M.pose(hero,rolling?'takla':'tekme',rolling?u:v);
   else{M.neutral(hero);anim(hero,{y:0},dt)}
   if(kicking){
    const foot=M.boot(hero),speed=lastFoot?M.impact(lastFoot,foot,1,0,dt):0;lastFoot=foot;
    if(!contact&&v>.3&&v<.56&&speed>.2&&foot.x+.105>=bagX+arm*Math.sin(phi)-.255){
     omega+=Math.min(1.57,.55+.175*speed);contact=true;
    }
   }
   omega+=(-9.81/arm*Math.sin(phi)-1.09*omega)*dt;phi+=omega*dt;
   bag.rotation.z=phi;bagShadow.position.x=bagX+arm*Math.sin(phi);
   shadow.position.x=hero.root.position.x;shadow.scale.x=rolling?1.47:1;
 }
 function draw(){
   const w=innerWidth,h=innerHeight,aspect=w/h;
   camera.aspect=aspect;camera.updateProjectionMatrix();
   const x=hero.root.position.x,focus=x+(mode==='takla'?.17:.57)+(w<h?.29:0);
   const height=clamp(3.36+(aspect<.85?.68:0),3.25,4.15);
   const D=Math.max(height,2.84/aspect)/.592;
   const aim=1.01-(h<510?.41:.24);
   camera.position.set(focus+D*Math.sin(rot),aim+.164*D,D*Math.cos(rot));camera.lookAt(focus,aim,0);
   R.setRenderTarget(null);R.clear();R.render(sc,camera);
   const t=elapsed-start,kt=t-(mode==='combo'?rollLen+.12:0),v=kt/kickLen;
   const len=duration();
   const pct=100*clamp(t/len,0,1);
   $('progress').style.width=pct+'%';
   bar.value=Math.round(pct*10);
   bar.setAttribute('aria-valuetext',Math.round(pct)+' %');
   let info=t<0?'Hazır':(mode!=='tekme'&&t<rollLen)?(t<.22?'Alçalma':t<.76?'Omuzdan yuvarlanma':'Ayağa kalkış'):(mode==='takla'||kt<0)?'Denge':v<.3?'Dizi çekme':v<.58?(contact?'Temas':'Bacağı uzatma'):v<1?'Geri çekilme':(contact?'İsabet':'Denge');
   if(info!==$('phase').textContent)$('phase').textContent=info;
   const msg=contact?'Torba salınımı  '+Math.round(Math.abs(phi)*180/pi)+'°':(mode!=='tekme'?'Mesafe  '+(x-rootX+M.dist(1)).toFixed(2).replace('.',',')+' m':'');
   if($('readout').textContent!==msg)$('readout').textContent=msg;
   if(auto&&t>len+2.1)run('combo',true);
   if(!auto&&t>len+2.1&&!paused)freeze(true);
 }
 function loop(ts){
   if(area.hidden){raf=requestAnimationFrame(loop);prev=0;return}
   let d=prev?Math.min((ts-prev)/1000,.12)*pace:0;prev=ts;
   if(paused){raf=requestAnimationFrame(loop);return}
   while(d>0){const dt=Math.min(1/120,d);step(dt);d-=dt}
   draw();raf=requestAnimationFrame(loop)
 }
 function enter(){
   if(!sc)init();cancelAnimationFrame(raf);
   $('menu').hidden=true;area.hidden=false;prev=0;
   run('combo',true);step(0);draw();raf=requestAnimationFrame(loop);
 }
 function leave(){
   cancelAnimationFrame(raf);area.hidden=true;$('menu').hidden=false;durum();prev=0;grab=null
 }
 area.querySelectorAll('[data-show]').forEach(btn=>btn.onclick=()=>run(btn.dataset.show));
 slow.onclick=()=>{if(paused&&elapsed>duration()+start+2)run(mode);pace=pace===.32?1:.32;slow.setAttribute('aria-pressed',String(pace===.32));$('pace').textContent=pace===.32?'0,32×':'1×'};
 play.onclick=()=>{
  if(paused&&elapsed>duration()+start+2){run(mode);return}
  freeze(!paused)
 };
 bar.oninput=()=>{
   const value=Number(bar.value)/1000,goal=duration()*value;
   run(mode);freeze(true);elapsed=start;step(0);
   let t=0;while(t<goal-1e-6){const dt=Math.min(1/120,goal-t);step(dt);t+=dt}
   draw()
 };
 addEventListener('resize',()=>{if(!area.hidden&&paused)draw()});
 open.onclick=enter;back.onclick=leave;
 area.addEventListener('pointerdown',e=>{if(e.target.closest('button,input'))return;grab=[e.clientX,rot];area.setPointerCapture(e.pointerId)});
 area.onpointermove=e=>{if(grab){rot=clamp(grab[1]+(e.clientX-grab[0])*.007,-1.28,1.28);if(paused)draw()}};
 area.onpointerup=area.onpointercancel=area.onlostpointercapture=()=>grab=null;
 window.addEventListener('keydown',e=>{
   if(area.hidden)return;
   e.stopImmediatePropagation();if(e.repeat)return;
   if(e.code==='Escape')leave();if(e.code==='Space'&&!e.target.closest('button')){e.preventDefault();play.click()}
   if(e.code==='KeyZ')run('takla');if(e.code==='KeyL')run('tekme');if(e.code==='KeyR')run('combo');
   if(e.code==='KeyY')slow.click()
 },true);
 for(const id of ['takla','tekme']){
  const b=$(id);
  b.onpointerdown=e=>{e.preventDefault();M.start(id)};
  b.onclick=e=>{if(!e.detail)M.start(id)}
 }
 
})();
