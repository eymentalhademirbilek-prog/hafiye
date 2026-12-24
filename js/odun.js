/* Odunculuk: balta, odun yükü, katırlar, oduncu dükkânı. Terzi ve özellikli kıyafetler. */
const KATIR_F=[320,420,560],KYUK=20,ATYUK=8,ODF=9,SIRT=8;
const KIYAFET={
  oduncu:{ad:'Oduncu kıyafeti',f:260,ne:'Her ağaçtan 2 odun fazla çıkar',out:{coat:'#7a3b22',coat2:'#3a2415',pants:'#4a4a34',boots:'#2a1a12',belt:'#2b2320',hat:'kurk',hatC:'#5a3d22',hatC2:'#7d5a34',kolluk:'#4a2c16',etek:.24}},
  avci:{ad:'Avcı kıyafeti',f:380,ne:'Oklar %20 daha sert vurur, yay daha çabuk gerilir',out:{coat:'#3f5a34',coat2:'#8a6238',pants:'#4a3a24',boots:'#2a1a12',belt:'#5a3420',hamail:'#5a3420',hat:'sivri',hatC:'#3a5030',hatC2:'#7d5a34',pelerin:'#2f4428',etek:.24}},
  dervis:{ad:'Derviş hırkası',f:450,ne:'Dövüşte değilken canın kendiliğinden dolar',out:{coat:'#d9ceb4',coat2:'#8a7a5a',pants:'#6b5a3c',boots:'#4a2c16',belt:'#6b4423',hat:'tarhan',hatC:'#b99a6a',hatC2:'#8a7048',etek:.38}},
  akinci:{ad:'Akıncı kıyafeti',f:520,ne:'At üstünde %12 daha hızlısın, atın yarı yarıya yorulur',out:{coat:'#a3231a',coat2:altin,pants:'#24304f',boots:'#17100c',belt:'#e8bd55',hat:'kurk',hatC:'#2c211a',hatC2:'#c5301e',pelerin:'#4a3322',hamail:'#4a2c16',etek:.22}},
  tuccar:{ad:'Tüccar kaftanı',f:600,ne:'Sattığın her şey %15 fazla eder',out:{coat:'#5b2a6a',coat2:altin,nokta:altin,pants:'#2b3345',boots:'#3b2415',belt:'#e8bd55',hat:'sarik',hatC:'#f6f9fb',hatC2:'#e8bd55',etek:.34}},
  yeniceri:{ad:'Yeniçeri üniforması',f:900,ne:'Aldığın hasar %12 azalır, kılıcın %10 sert vurur',out:{coat:'#c5301e',coat2:altin,pants:'#16317f',boots:'#c9882e',belt:ak,hat:'bork',hatC:ak,kolluk:'#7a4a24',etek:.28}},
  bey:{ad:'Bey kaftanı',f:1600,ne:'Kalene askerler dörtte bir daha çabuk gelir, asker ücreti %20 düşer',out:{coat:'#157a55',coat2:altin,nokta:altin,pants:'#24304f',boots:'#4a1a12',belt:'#e8bd55',hat:'vezir',hatC:ak,pelerin:'#7d1f18',etek:.36}}};
/* düelloda herkes eşit: kıyafet gücü sayılmaz */
const giyer=k=>S.giyim===k&&!P.kilik&&G.L?.mod!=='duello';
const satisF=n=>Math.round(n*(giyer('tuccar')?1.15:1));
/* elde olan silah ve aletler. Balta ve çekiç yalnız şehirde ve dünyada işe yarar */
const silahVar=x=>x==='kement'?!!S.kement:x==='nacak'||x==='cekic'?!!S.gear[x]&&!!G.L?.city:true;
P.giyKiyafet=function(id){
  if(this.kap)return UI.toast('Önce kaplıcadan çık');if(this.kilik)return UI.toast('Önce kılığını çıkarman gerek');if(this.ride)return UI.toast('Önce attan in');if(this.carry)return UI.toast('Elin dolu');if(!S.dolap.includes(id))return;const on=S.giyim===id;
  if(S.giyim==='casus'&&S.inv.length>=S.bag&&!S.inv.some(x=>x.id==='casus'))return UI.toast('Casus kıyafetini koymak için çantanda yer aç');
  this.yap('giy',1.5,{an:[[.05,()=>sfx('kumas')],[.5,()=>{if(S.giyim==='casus')ekle('casus');S.giyim=on?'':id;save();this.build();if(G.studio===null)portre();sfx('kumas')}]],son:()=>UI.toast(on?'Kaftanını giydin':`${KIYAFET[id].ad}: ${KIYAFET[id].ne.toLocaleLowerCase('tr')}`,4.5)})};

const ODUN={
  yigin(n){const b=new Build,r=(i,c)=>{const u=i<3?(i-1)*.34:i<5?(i-3.5)*.34:0,y=i<3?.17:i<5?.46:.75;b.cyl(c,u,y,0,.155,.165,1.25,{rx:Math.PI/2,n:8});for(const s of[1,-1])b.cyl('#e0bc86',u,y,s*.628,.13,.13,.01,{rx:Math.PI/2,n:8})};for(let i=0;i<Math.min(6,Math.ceil(n/2)+1);i++)r(i,i%2?'#6b4a2c':'#5a3d24');return b.mesh()},
  birak(L,x,z,n){const m=this.yigin(n);m.position.set(x,L.h(x,z),z);m.rotation.y=rand(0,6);L.scene.add(m);L.odunlar.push({x,z,n,m,t:G.t});if(!S.ogren.odun){S.ogren.odun=1;save();UI.toast('Odunu sırtla, atına ya da katırına yükle. Şehirdeki oduncu satın alır',6)}},
  toplam:()=>(S.atOdun||0)+S.katir.reduce((t,k)=>t+k.n,0)+(P.odun||0),
  /* sırtta taşıma */
  sirtla(n){P.sec('el');P.odun=n;P.carry=1;P.fm=this.yigin(n);P.fm.scale.setScalar(.62);P.fm.position.set(0,.2,.36);P.fm.rotation.y=Math.PI/2;P.h.P.torso.add(P.fm);P.fv=this.yigin(n);P.fv.scale.setScalar(.34);P.fv.position.set(0,-.3,-.6);P.fv.rotation.y=Math.PI/2;P.vm.add(P.fv)},
  indir(){P.fm?.parent?.remove(P.fm);P.fv?.parent?.remove(P.fv);const n=P.odun;P.odun=0;P.carry=0;return n},
  /* yakındaki at ve katırlar: [yer var mı, ad, yükle] */
  binek(L,r){const l=[];if(Math.hypot(L.at.pos.x-P.p.x,L.at.pos.z-P.p.z)<r&&(S.atOdun||0)<ATYUK)l.push({p:L.at.pos,ad:'ata',bos:ATYUK-(S.atOdun||0),ko:n=>S.atOdun=(S.atOdun||0)+n});for(const k of L.katirlar||[])if(Math.hypot(k.p.x-P.p.x,k.p.z-P.p.z)<r&&k.s.n<KYUK)l.push({p:k.p,ad:'katıra',bos:KYUK-k.s.n,ko:n=>k.s.n+=n});return l.sort((a,b)=>b.bos-a.bos)},
  yukle(L,n,r=9){for(const b of this.binek(L,r)){const k=Math.min(n,b.bos);b.ko(k);n-=k;if(!n)break}save();KATIR.yuk(L);return n},
  /* yakındaki yükten ve depodan odun düş */
  yakin(L,r=45){let n=P.odun||0;if(Math.hypot(L.at.pos.x-P.p.x,L.at.pos.z-P.p.z)<r)n+=S.atOdun||0;for(const k of L.katirlar||[])if(Math.hypot(k.p.x-P.p.x,k.p.z-P.p.z)<r)n+=k.s.n;for(const y of YAPI.liste())if(y.t==='depo'&&Math.hypot(y.x-P.p.x,y.z-P.p.z)<70)n+=y.n||0;return n},
  harca(L,n,r=45){if(this.yakin(L,r)<n)return false;const al=(v,f)=>{const k=Math.min(n,v);n-=k;f(k)};for(const y of YAPI.liste())if(y.t==='depo'&&Math.hypot(y.x-P.p.x,y.z-P.p.z)<70)al(y.n||0,k=>y.n-=k);for(const q of L.katirlar||[])if(Math.hypot(q.p.x-P.p.x,q.p.z-P.p.z)<r)al(q.s.n,k=>q.s.n-=k);if(Math.hypot(L.at.pos.x-P.p.x,L.at.pos.z-P.p.z)<r)al(S.atOdun||0,k=>S.atOdun-=k);if(n&&P.odun){const v=this.indir();if(v>n)this.sirtla(v-n);n=0}save();KATIR.yuk(L);return true},
  dyn(L,add){
    if(P.odun){const b=this.binek(L,3.4)[0];if(b)return add(b.p.x,b.p.z,`Odunu ${b.ad} yükle`,()=>{const n=this.indir();sfx('kumas');const k=this.yukle(L,n,3.6);sfx('tahta',.6);if(k)this.sirtla(k);UI.hud()},-6);
      for(const y of YAPI.liste())if(y.t==='depo'&&Math.hypot(y.x-P.p.x,y.z-P.p.z)<4.2)return add(y.x,y.z,'Odunu depoya koy',()=>{y.n=(y.n||0)+this.indir();save();sfx('tahta',.6);UI.toast(`Depoda ${y.n} odun`)},-6);
      return add(P.p.x,P.p.z,'Odunu yere bırak',()=>{const n=this.indir();this.birak(L,P.p.x+Math.sin(P.yaw)*1.1,P.p.z+Math.cos(P.yaw)*1.1,n);sfx('dusus',.6)},4)}
    if(P.ride||P.carry||P.eylem)return;
    for(const o of L.odunlar||[]){const d=Math.hypot(o.x-P.p.x,o.z-P.p.z);if(d>2.5)continue;const b=this.binek(L,9)[0];add(o.x,o.z,b?`${o.n} odunu ${b.ad} yükle`:`${o.n} odunu sırtla`,()=>{P.bak(o.x,o.z);sfx('kumas');P.yap('sirtla',b?1:.7,{egil:1,son:()=>{if(!L.odunlar.includes(o))return;let n=o.n;if(b)n=this.yukle(L,n,11);L.odunlar.splice(L.odunlar.indexOf(o),1);L.scene.remove(o.m);sfx('tahta',.6);if(b){if(n)this.birak(L,o.x,o.z,n);UI.toast(n?`Yük doldu. ${n} odun yerde kaldı`:`Odun yüklendi. Toplam ${this.toplam()}`,2.4)}else{this.sirtla(Math.min(SIRT,n));if(n>SIRT)this.birak(L,o.x,o.z,n-SIRT)}}})},-2)}
    KATIR.dyn(L,add)}
};

/* ---- katırlar: yularla birbirine ve ata bağlı yürür ---- */
const KATIR={
  model(){const h=horse(1,'#7a5a34'),b=new Build;h.root.scale.setScalar(.84);for(const s of[1,-1]){b.sph('#8a6a44',s*.41,.02,-.05,.2,{ky:1.25,kz:1.8,n:8,t:DERI});b.box('#4a2c16',s*.36,.25,-.05,.03,.4,.7)}b.box('#b08a54',0,.38,-.05,.62,.1,.86);h.body.add(b.mesh());const k=new Build;for(const s of[1,-1])k.cone('#5a4028',s*.085,.93,.2,.045,.34,{n:5,rz:-s*.25});h.neck.add(k.mesh());return h},
  kur(L){L.katirlar=[];L.yular='at';S.katir.forEach(s=>this.koy(L,s));this.yuk(L);L.upd.push(dt=>this.adim(L,dt))},
  koy(L,s){const i=L.katirlar.length,h=this.model(),a=L.at.pos,y=L.at.yaw,p=new THREE.Vector3(a.x-Math.sin(y)*3*(i+1),0,a.z-Math.cos(y)*3*(i+1));push(L,p,.5,2);p.y=L.h(p.x,p.z);h.root.add(blob(1.2));L.scene.add(h.root);
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(27),3));const ip=new THREE.Line(g,this.ipM??=new THREE.LineBasicMaterial({color:'#3a2415'}));ip.frustumCulled=false;L.scene.add(ip);L.katirlar.push({h,p,s,yaw:y,sp:0,ip,yk:null})},
  topla(L){(L.katirlar||[]).forEach((k,i)=>{const a=L.at.pos,y=L.at.yaw;k.p.set(a.x-Math.sin(y)*3*(i+1),0,a.z-Math.cos(y)*3*(i+1));push(L,k.p,.5,2);k.p.y=L.h(k.p.x,k.p.z);k.yaw=y})},
  /* yük görünümü */
  yuk(L){const ciz=(kok,o,n,y,s)=>{if(o.yk){kok.remove(o.yk);o.yk.geometry.dispose();o.yk=null}if(!n)return;const b=new Build,m=Math.min(4,Math.ceil(n/4));for(const u of[1,-1])for(let i=0;i<m;i++){const x=u*(.5+(i%2)*.24),Y=y+(i>>1)*.24;b.cyl(i%2?'#6b4a2c':'#5a3d24',x,Y,-.05,.115,.12,1.3,{rx:Math.PI/2,n:7});b.cyl('#e0bc86',x,Y,.605,.09,.09,.01,{rx:Math.PI/2,n:7});b.cyl('#e0bc86',x,Y,-.705,.09,.09,.01,{rx:Math.PI/2,n:7})}o.yk=b.mesh();kok.add(o.yk)};
    for(const k of L.katirlar||[])if(k.gn!==k.s.n){k.gn=k.s.n;ciz(k.h.body,k,k.s.n,.02)}if(L.at&&(L.atOdG!==S.atOdun||L.atOdA!==L.at)){L.atOdG=S.atOdun;if(L.atOdA!==L.at){L.atOdA=L.at;L.atY={}}ciz(L.at.g.body,L.atY,S.atOdun||0,-.02)}},
  adim(L,dt){if(L.atOdA!==L.at)this.yuk(L);let on=L.yular==='ben'&&!P.ride?P.p:L.at.pos,ony=1.15;if(P.ride)L.yular='at';
    for(const k of L.katirlar){const dx=on.x-k.p.x,dz=on.z-k.p.z,d=Math.hypot(dx,dz),m=on===P.p?2.3:3.3;let v=0;if(d>70)this.topla(L);else if(d>m){const w=Math.min(d-m,Math.max(3,(d-m)*6)*dt+(d>m+2.5?d-m-2.5:0));k.p.x+=dx/d*w;k.p.z+=dz/d*w;if(d<14)push(L,k.p,.5,2,.6);v=w/Math.max(dt,.001);k.yaw+=angDiff(Math.atan2(dx,dz),k.yaw)*Math.min(1,dt*7)}
      k.sp=lerp(k.sp,Math.min(v,17),Math.min(1,dt*9));k.p.y=lerp(k.p.y,floorY(L,k.p,.6),Math.min(1,dt*12));const u=Math.hypot(k.p.x-cam.position.x,k.p.z-cam.position.z)<120;k.h.root.visible=k.ip.visible=u;
      if(u){k.h.root.position.copy(k.p);k.h.root.rotation.y=k.yaw;k.h.anim(k.sp,dt);const a=k.ip.geometry.attributes.position,x0=k.p.x+Math.sin(k.yaw)*1.05,z0=k.p.z+Math.cos(k.yaw)*1.05,y0=k.p.y+1.35,y1=on.y+ony;for(let i=0;i<9;i++){const t=i/8;a.setXYZ(i,lerp(x0,on.x,t),lerp(y0,y1,t)-Math.sin(t*Math.PI)*.32,lerp(z0,on.z,t))}a.needsUpdate=true}
      on=k.p;ony=1.1}},
  dyn(L,add){for(const k of L.katirlar||[])if(Math.hypot(k.p.x-P.p.x,k.p.z-P.p.z)<2.2)return add(k.p.x,k.p.z,L.yular==='ben'?'Yuları ata bağla':'Yuları tut, katırı götür',()=>{L.yular=L.yular==='ben'?'at':'ben';sfx('ip');UI.toast(L.yular==='ben'?'Katırlar peşinden geliyor':'Katırlar atının yanında duracak',2.5)},1.4)}
};

Object.assign(UI,{
  oduncu(){const L=G.L,k=S.gear.nacak,c=S.gear.cekic,n=ODUN.yakin(L,60),f=satisF(ODF*n),A={},r=[];for(const t of[1,2,3]){const g=GEAR.nacak[t];A['n'+t]=()=>this.ode(g.f,()=>{S.gear.nacak=t;if(P.w==='nacak')P.sec('nacak',true);this.oduncu()});r.push({ad:g.ad,ne:`Ağacı ${[0,5,4,2][t]} vuruşta devirir, ağaç başına ${3+t} odun`,b:[['n'+t,k>=t?'Sende':akT(g.f),k>=t]]})}
    r.push({ad:GEAR.cekic[1].ad,ne:'Dünyada çit, kulübe, kule, değirmen ve kendi kaleni kurarsın',b:[['ck',c?'Sende':akT(GEAR.cekic[1].f),!!c]]});
    r.push({ad:'Kürek',ne:'Gömülü hazineyi kazmak için',b:[['kr',S.kurek||S.lagim?'Sende':'80 akçe',!!(S.kurek||S.lagim)]]},{ad:'Eski hazine haritası',ne:`Dünyada gömülü bir sandığı gösterir. Sende ${(S.hzm||[]).length}/3`,b:[['hz','150 akçe',(S.hzm||[]).length>=3]]});A.kr=()=>this.ode(80,()=>{S.kurek=1;this.oduncu()});A.hz=()=>{if(S.akce<150)return this.toast('Akçen yetmiyor');if(!OLAY.haritaVer())return;addAkce(-150);sfx('para');this.hud();this.oduncu();this.toast('Haritayı Harita düğmesinden açabilirsin',4)};
    this.ac('Oduncu Salih',`<p class="soz">Surların dışı ağaç dolu, kes getir. Odunun tanesine ${satisF(ODF)} akçe veririm.</p><h3>Odun sat</h3><p>Yanındaki yük: <b>${n} odun</b>${n?'':'. Atın ve katırların dükkâna yakın olmalı'}</p><div class="sec"><button class="go" data-a="sat" ${n?'':'disabled'}>${n?`Hepsini sat: ${akT(f)}`:'Satacak odun yok'}</button></div><h3>Aletler</h3>${this.mal(r)}`,{...A,ck:()=>this.ode(GEAR.cekic[1].f,()=>{S.gear.cekic=1;this.oduncu();this.toast('Çekici eline al, surların dışında vur düğmesine bas',5)}),sat:()=>{if(!ODUN.harca(L,n,60))return;addAkce(f);sfx('para');addXp(Math.round(n*.8));this.hud();this.oduncu();this.toast(`${n} odun sattın: ${akT(f)}`)}})},
  terzi(){const A={},ps=Object.keys(ITEM).filter(k=>ITEM[k].post&&say(k)),pf=satisF(ps.reduce((t,k)=>t+ITEM[k].f*say(k),0));A.pst=()=>{for(const k of ps)cikar(k,say(k));addAkce(pf);sfx('para');this.hud();this.terzi();this.toast(`Postlar satıldı: ${akT(pf)}`)};this.ac('Terzi Zülfikar',`<p class="soz">Her kıyafetin bir marifeti var ağam. Üstündekini istediğin zaman çantandan değiştirirsin. Av postu getirirsen de alırım.</p>${ps.length?`<div class="sec"><button class="go" data-a="pst">Postları sat: ${akT(pf)}</button></div>`:''}${this.mal(Object.entries(KIYAFET).map(([k,q])=>{const v=S.dolap.includes(k);A['t'+k]=()=>v?(this.kapa(),P.giyKiyafet(k)):this.ode(q.f,()=>{S.dolap.push(k);save();this.terzi()});return{ad:q.ad,ne:q.ne,b:[['t'+k,v?S.giyim===k?'Çıkar':'Giy':akT(q.f)]]}}))}`,A)}
});
