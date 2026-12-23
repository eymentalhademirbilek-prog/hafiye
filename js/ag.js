/* Online: arkadaşlarla şehirde buluşma ve arenada düello.
   Herkes kendi yerini, canını ve vuruş defterini "durum" olarak yayar. Durum hep son halin tamamıdır,
   bu yüzden yolda kaybolan bir paket vuruş kaybettirmez. Karşıdan gelen her şey önce süzülür. */
const SOZ=['Selam!','Beni takip et','Gel, arenada dövüşelim','Ata bin, yaylaya gidelim','Bekle, geliyorum','İyi dövüştün','Sağ ol','Görüşürüz','Bekle burada','İlerle, yol temiz','Dikkat, muhafız var','Atlara dönelim','Gel, kaplıcaya gidelim','Gel, halaya katıl'];
/* oyunun Claude dışındaki adresi, belli olunca yazılır */
const SITE='https://eymentalhademirbilek-prog.github.io/hafiye/';
const DBAHIS=[0,100,300,1000],ESIT_CAN=160,ESIT_VUR={el:8,hancer:15,kilic:20,yay:26},GECIK=130;
const AG={
  oda:null,hal:'yok',ben:'',es:new Map,pr:{},d:null,L:null,gor:new Set,say:0,vn:0,sn:0,on:0,w:[],bek:0,sonP:'',sonT:0,
  /* ---- süzgeçler ---- */
  ad(x){return String(x??'').replace(/[^\p{L}\p{N} .'’-]/gu,'').trim().slice(0,18)||'Hafiye'},
  sayi(x,a,b,v=0){x=+x;return isFinite(x)?clamp(x,a,b):v},
  gorunum(g){
    const k={},o={},K_=g?.k||{},O=g?.o||{},renk=x=>typeof x==='string'&&/^#[0-9a-f]{6}$/i.test(x);
    for(const i of['boy','en','yuz','burun'])if(i in K_)k[i]=this.sayi(K_[i],.6,1.6,1);
    for(const i of['ten','goz','sacR','sakalR'])if(renk(K_[i]))k[i]=K_[i];
    if(['kel','kisa','uzun','topuz'].includes(K_.sac))k.sac=K_.sac;if(['yok','biyik','kisa','uzun','pala'].includes(K_.sakal))k.sakal=K_.sakal;
    for(const i of['coat','coat2','nokta','pants','boots','belt','hatC','hatC2','pece','pelerin','zirh','zirh2','pul','kolluk','manset','hamail'])if(renk(O[i]))o[i]=O[i];
    o.hat=['sarik','migfer','kapson','vezir','bork','taj','nadir','tarhan','kurk','sivri','morion','celik','takke'].includes(O.hat)?O.hat:'sarik';if(O.etek)o.etek=this.sayi(O.etek,.1,.45,.24);return{k,o}},
  profil(p){return{n:this.ad(p.n),l:this.sayi(p.l,1,999,1)|0,u:this.sayi(p.u,0,1e7)|0,a:this.sayi(p.a,0,1e9)|0,b:this.sayi(p.b,0,BOLUM.length)|0,g:this.sayi(p.g2,0,1e6)|0}},
  /* ---- bağlantı ---- */
  async bagla(){
    if(!this.claude())return;this.hal='bekle';this.bekT=Date.now();setTimeout(()=>{if(this.hal!=='var'&&this.pen&&dlg.open)UI.online()},9000);let o=null;try{o=await window.claude.use('room')}catch{}
    if(!o){this.hal='yok';return}this.oda=o;this.hal='kopuk';const bit=()=>{this.oda=null;this.hal='yok';this.es.clear();UI.hud()};
    o.onConnection(v=>{this.hal=v?'var':'kopuk';if(!v)this.kopT=Date.now();UI.hud()},bit);
    o.onPeers(c=>this.gel(c),bit);this.kimlik();if(S.online)this.yolla({...this.pr})},
  /* oyun claude.ai içinde mi: orada yalnız Claude'un kendi odası çalışır, dışarıda oda kodu kullanılır */
  claude:()=>typeof window.claude?.use==='function',
  odaAc(kod){this.odaKapat();if(!ODA.olur()){UI.toast('Bu tarayıcı oda bağlantısını desteklemiyor');return}try{localStorage.setItem('hafiye-oda',kod)}catch{}
    const o=ODA.ac(kod);this.oda=o;this.ben=o.ben;this.hal='bekle';this.bekT=Date.now();S.online=true;save();this.kj='';this.sonP='';
    o.onConnection(v=>{if(this.oda!==o)return;this.hal=v?'var':o.hata?'yok':'bekle';if(!v)this.kopT??=Date.now();else this.kopT=null;UI.hud();if(this.pen&&dlg.open)UI.online()});o.onPeers(c=>{if(this.oda===o)this.gel(c)});this.kimlik();this.yolla({...this.pr})},
  davetUrl(){return this.oda?.kod?`${SITE||location.href.split('#')[0]}#oda-${this.oda.kod.toLowerCase()}`:''},
  davetMetin(){return`Hafiye'de odama gel, bağlantıya dokunman yeter: ${this.davetUrl()}`},
  async davetKopya(){if(!this.oda?.kod)return;try{await navigator.clipboard.writeText(this.davetMetin());UI.toast('Davet kopyalandı. Arkadaşına yapıştır')}catch{UI.toast(`Kodu elle yolla: ${ODA.goster(this.oda.kod)}`,6)}},
  async davetYolla(){if(!this.oda?.kod)return;if(navigator.share)try{return await navigator.share({title:'Hafiye',text:"Hafiye'de odama gel",url:this.davetUrl()})}catch(e){if(e?.name==='AbortError')return}this.davetKopya()},
  odaKapat(){const o=this.oda;if(!o?.kapat)return;for(const E of this.es.values())this.sil(E);this.es.clear();this.say=0;this.oda=null;this.hal='yok';o.kapat();try{localStorage.removeItem('hafiye-oda-an')}catch{}UI.hud()},
  acik(){return !!this.oda&&this.hal==='var'&&S.online},
  yolla(p){Object.assign(this.pr,p);if(this.oda&&S.online)this.oda.presence(p).catch(()=>{})},
  ayar(v){if(!v&&this.oda?.kapat){this.birak();if(ORT.L)ORT.ayrildi(3);ORT.birak();S.online=false;save();return this.odaKapat()}S.online=v;save();if(!this.oda)return;if(v)this.kj='',this.kimlik(),this.oda.presence(this.pr).catch(()=>{});else{this.birak();if(ORT.L)ORT.ayrildi(3);ORT.birak();this.kapT=Date.now();this.sus_=()=>this.oda?.presence(Object.fromEntries(Object.keys(this.pr).map(k=>[k,null]))).catch(()=>{});this.sus_();for(const E of this.es.values())this.sil(E)}UI.hud()},
  kimlik(){if(!S.look)return;const k={};for(const i in DEFLOOK){const v=S.look[i]??DEFLOOK[i];k[i]=typeof v==='number'?Math.round(v*100)/100:v}
    const o={...P.outfit.call({kilik:G.L?.ort?P.kilik:null})};for(const i in o)if(!o[i])delete o[i];const p={v:1,n:this.ad(S.alias),l:S.lvl,u:S.nam,a:S.akce,b:Object.keys(S.done).length,g2:S.duello.k,g:{k,o},y:this.yer(),il:S.il||''},j=JSON.stringify(p);if(j!==this.kj){this.kj=j;this.yolla(p)}},
  yer(){if(!S.look)return'yok';if(UI.menude&&S.online)return'lobi';if(UI.menude||!G.play||!G.L)return'menu';const L=G.L;return L.tip==='arena'?(L.mod==='duello'&&!L.bitti?'duello':'arena'):L.tip},
  gel(c){
    for(const q of c.peers)if(q.sameTab)this.ben=q.peer;
    for(const q of c.left){const E=this.es.get(q.peer);if(E)E.gitti=Date.now()-(q.kesin?1e5:0)}
    for(const q of c.peers){if(q.sameTab||q.kind!=='viewer')continue;const p=q.presence;let E=this.es.get(q.peer);if(E&&E.ham===p){E.gitti=0;continue}
      if(p.v!==1||p.y==='yok'){if(E&&!E.gitti)E.gitti=Date.now()-14e3;continue}
      const yeni=!E;if(yeni)this.es.set(q.peer,E={peer:q.peer,by:q.by,benim:q.isMe,buf:[],off:1e18,fn:null,en:null});
      E.gitti=0;E.ham=p;E.pf=this.profil(p);E.ad=E.pf.n;E.son=Date.now();
      const y=['sehir','arena','duello','gorev','lobi','menu'].includes(p.y)?p.y:'menu',il=BOLUM.some(b=>b.id===p.il)?p.il:'',eskiY=E.y;if(y!==E.y||il!==E.il){E.buf.length=0;E.off=1e18}E.y=y;E.il=il;
      const gj=JSON.stringify(p.g);if(gj!==E.gj){E.gj=gj;E.g=this.gorunum(p.g);if(E.k&&!E.k.duel)this.sil(E)}
      if(Array.isArray(p.p)&&+p.t!==E.pt){E.pt=+p.t;this.ornek(E,p.p,E.pt)}
      const say=x=>Number.isSafeInteger(x)?x:0;
      if(Array.isArray(p.e)){const n=say(p.e[0]);if(E.en!==null&&n!==E.en&&SOZ[p.e[1]])this.soyle(E,SOZ[p.e[1]]);E.en=n}else E.en??=0;
      if(Array.isArray(p.q)){const n=say(p.q[0]);if(E.qn!=null&&n!==E.qn&&(p.q[1]===this.ben||p.q[1]==='*')&&this.ayniYer(E))this.cagri(E);E.qn=n}else E.qn??=0;
      if(eskiY!==y&&G.play)this.hudYaz=1;
      if(Array.isArray(p.f)){const n=say(p.f[0]);if(E.fn!==null&&n!==E.fn)this.okGel(E,p.f);E.fn=n}else E.fn??=0;
      if(E.by&&!E.benim){const T=S.tanidik;T[E.by]={...E.pf,t:Date.now()};const z=Object.keys(T);if(z.length>30)delete T[z.sort((a,b)=>T[a].t-T[b].t)[0]]}
      if(yeni||eskiY!==y&&eskiY==='menu')if(G.play&&S.online&&y!=='menu'&&!E.benim&&!(Date.now()-(E.hos||0)<6e4)){E.hos=Date.now();UI.toast(`${E.ad} oyuna girdi`,4)}}
    if(ORT.L)ORT.gel(ORT.L.ort.E);this.pazarlik();this.duelloBak();const n=this.canlar().length;if(n!==this.say||this.hudYaz){this.say=n;this.hudYaz=0;UI.hud()}this.pencereYenile()},
  canlar(){return[...this.es.values()].filter(E=>!E.gitti)},
  ornek(E,a,t){const s=this.sayi.bind(this),q={x:s(a[0],-400,400),y:s(a[1],-5,60),z:s(a[2],-400,600),yaw:s(a[3],-1e4,1e4),sp:s(a[4],0,20),fl:s(a[5],0,4095)|0,w:SILAH.includes(a[6])?a[6]:'el',kd:s(a[7],1,5,1)|0,at:s(a[8],0,4)|0,ger:s(a[9],0,1),s:s(a[10],0,1e9)|0},n=performance.now();
    if(!isFinite(t))return;if(E.buf.length&&t<=E.buf[E.buf.length-1].t0)E.off=1e18,E.buf.length=0;E.off=Math.min(E.off===1e18?1e18:E.off+.6,n-t);q.t0=t;q.t=t+E.off;const b=E.buf[E.buf.length-1];if(b&&q.t-b.t>450)E.buf.push({...b,t0:t-60,t:q.t-60});E.buf.push(q);while(E.buf.length>14)E.buf.shift()},
  /* iki örnek arasını doldurur, paket gecikirse az biraz ileri götürür */
  oku(E){const B=E.buf,n=performance.now()-(this.oda?.yavas?.()?290:GECIK);if(!B.length)return null;let i=B.length-1;while(i>0&&B[i].t>n)i--;const a=B[i],b=B[i+1];if(!b){const u=clamp((n-a.t)/1000,0,.15),h=a.fl&8?-1:1,v=a.sp>.3?a.sp*u*h:0;return{...a,x:a.x+Math.sin(a.yaw)*v,z:a.z+Math.cos(a.yaw)*v}}
    if(a.t>n)return a;const u=clamp((n-a.t)/(b.t-a.t||1),0,1);if(Math.hypot(b.x-a.x,b.z-a.z)>9)return b;return{...b,x:lerp(a.x,b.x,u),y:lerp(a.y,b.y,u),z:lerp(a.z,b.z,u),yaw:a.yaw+angDiff(b.yaw,a.yaw)*u,sp:lerp(a.sp,b.sp,u)}},
  /* ---- kendi durumun ---- */
  yayin(dt){const L=G.L;if(P.atk>0&&!this.pa)this.sn++;this.pa=P.atk>0;if(!this.oda||!S.online||(this.bek-=dt)>0)return;const du=L.mod==='duello',or=L.ort&&ORT.L===L&&!L.ort.yok;this.bek=du?.05:.085;
    const r=(x,k=100)=>Math.round((+x||0)*k)/k,geri=P.sp>.4&&!P.ride&&Math.cos(angDiff(Math.atan2(P.vx,P.vz),P.byaw??P.yaw))<-.2,fl=(P.egik()?1:0)|(IN.block&&P.w!=='el'?2:0)|(!P.zemin&&Math.abs(P.vy)>1.2?4:0)|(geri?8:0)|(P.climb?16:0)|(P.hidden||P.buffs.perde>0||L.yer?32:0)|(P.dead?64:0)|(L.canli||L.ort&&L.savas?128:0)|(L.ort&&P.ride&&L.esirAtta&&!L.ort.esirE?256:0)|(P.yuk?512:0)|(P.kap?1024:0)|(L.halay?.biz?2048:0);
    const p=[r(P.p.x),r(P.p.y),r(P.p.z),r(P.byaw??P.yaw),r(P.sp,10),fl,SILAH.includes(P.w)?P.w:'el',S.gear[P.w]||1,P.ride?P.ride.tier||1:0,r(P.draw,5),this.sn],j=p.join();const c=or&&(L.ort.cift^=1)&&!L.bitti?{c:ORT.paket(L)}:null;if(!c&&j===this.sonP&&!(du&&performance.now()-this.sonT>600))return;this.sonP=j;this.sonT=performance.now();this.yolla({p,t:Math.round(this.sonT),...c})},
  /* ---- başkasının sureti ---- */
  suret(L,E,duel,x=0,z=0,yaw=0){
    const g0=E.g||this.gorunum(),hm=!duel&&!!((E.buf[E.buf.length-1]?.fl||0)&1024),g=hm?{k:g0.k,o:hamamOut({...DEFLOOK,...g0.k},PES[2])}:g0,k=duel?rakipKoy(L,{ad:E.ad},{out:g.o,yuz:{...DEFLOOK,...g.k},x,z,yaw,hp:duel,dmg:0,kos:0}):new Kisi(L,{role:'uzak',ad:E.ad,out:g.o,yuz:{...DEFLOOK,...g.k},yol:[[x,z,yaw]]});
    if(!duel){L.ppl.splice(L.ppl.indexOf(k),1);k.canM=label(E.ad,{s:.62,bg:'#157f86'});k.canM.position.y=2.45;k.h.root.add(k.canM)}
    k.E=E;k.hm=hm;k.duel=!!duel;k.blok=0;k.at=null;k.sn=null;k.habersiz=()=>false;k.ozel=dt=>this.suretAdim(k,dt);k.hit=(d,yol)=>this.vur(k,d,yol);E.k=k;return k},
  sil(E){const k=E.k;if(!k)return;E.k=null;const L=k.L;k.sil=1;L.scene.remove(k.h.root);if(k.at)L.scene.remove(k.at.root);if(k.soz)this.sozSil(k);const i=L.ppl.indexOf(k);if(i>=0)L.ppl.splice(i,1)},
  suretAdim(k,dt){
    const E=k.E,s=k.duel&&E.y!=='duello'?null:this.oku(E);if(!s){anim(k.h,{y:k.p.y},dt);return}
    k.p.set(s.x,s.y,s.z);k.y=s.y;k.yaw=s.yaw;const f=s.fl;
    if(k.sl!==s.w+s.kd){k.sl=s.w+s.kd;k.h.tip=s.w;k.h.setW(null);k.h.setL(null);if(s.w==='yay'){const m=weapon('yay',s.kd);m.rotation.set(Math.PI/2,0,0);k.h.setL(m)}else if(s.w!=='el')k.h.setW(weapon(s.w,s.kd))}
    if(k.sn===null)k.sn=s.s;if(s.s!==k.sn){k.sn=s.s;k.vt=.01;sfxYer('savur',s.x,s.z,22)}if(k.vt>0&&(k.vt+=dt*(s.w==='el'?3:2.5))>=1)k.vt=0;k.blokta=!!(f&2);
    if(s.at&&!k.at){k.at=horse(s.at);k.L.scene.add(k.at.root)}const D=!s.at&&k.yedekAt;if(D&&!k.at){k.at=horse(D.tier);k.L.scene.add(k.at.root)}if(D){k.at.root.visible=true;k.at.root.position.set(D.x,k.L.h(D.x,D.z),D.z);k.at.root.rotation.y=D.yaw;k.at.anim(0,dt)}else if(k.at){k.at.root.visible=!!s.at;if(s.at){k.at.root.position.set(s.x,s.y,s.z);k.at.root.rotation.y=s.yaw;k.at.anim(s.sp,dt)}}
    if(!!(f&512)!==!!k.cv){if(k.cv){k.h.P.torso.remove(k.cv);k.cv=null}else{const m=k.cv=cuvalMesh();m.scale.setScalar(.82);m.position.set(-.2,.47,-.02);m.rotation.set(.12,.18,0);k.h.P.torso.add(m)}}
    if(f&256&&k.at&&!k.ce){const m=k.ce=cuvalMesh();m.scale.setScalar(.8);m.position.set(0,1.45,-.62);m.rotation.y=Math.PI/2;k.at.root.add(m)}
    k.h.root.visible=!(f&32);const y=s.y+(s.at?.62:0);if(k.vurT>0)k.vurT-=dt;
    if(f&2048&&k.L.halay?.konuk(k,dt))return;
    if(k.hal){k.hal=0;halayBitir(k.h)}
    if(!k.yakin(f&64||f&1024&&k.hm))k.h.root.position.y=y;
    else anim(k.h,f&1024&&s.sp<.5?{sit:1,kap:1,y}:f&64?{dead:k.oT=Math.min(1,(k.oT||0)+dt*1.6),y}:f&16?{climb:1,y}:s.at?{ride:1,speed:s.sp,atk:k.vt||0,aim:s.ger,y}:{speed:s.sp,crouch:!!(f&1),atk:k.vt||0,block:!!(f&2),omuz:!!(f&512),aim:s.ger,weapon:s.w!=='el',combat:!!(f&128),hava:!!(f&4),yon:f&8?-1:1,vuruldu:k.vurT>0?k.vurT:0,y},dt);
    if(!(f&64))k.oT=0;if(k.soz&&(k.soz.t-=dt)<=0)this.sozSil(k)},
  sozSil(k){const m=k.soz.m;k.h.root.remove(m);m.material.map?.dispose();m.material.dispose();k.soz=null},
  soyle(E,t){const k=E.k;if(!k||k.sil||k.L!==G.L)return;if(k.soz)this.sozSil(k);const m=label(t,{s:.72,bg:'#f6f9fb',fg:'#0d1f57'});m.position.y=k.duel?3.15:2.95;k.h.root.add(m);k.soz={m,t:4.5};if(t===SOZ[0])k.h.salute=1.6;if(G.L.ort||Math.hypot(k.p.x-P.p.x,k.p.z-P.p.z)<40)UI.toast(`${E.ad}: ${t}`,3.5)},
  soyleBen(i){this.yolla({e:[Date.now()%1e9,i]});if(!i&&P.h)P.h.salute=1.6;UI.toast(`Sen: ${SOZ[i]}`,2.5)},
  okGel(E,f){if(!E.k||E.k.sil||E.k.L!==G.L||G.L.arrows.length>40)return;const s=this.sayi.bind(this),o=new THREE.Vector3(s(f[1],-400,400),s(f[2],-5,60),s(f[3],-400,600));if(o.distanceTo(E.k.p)>9)return;ok(o,new THREE.Vector3(s(f[4],-70,70),s(f[5],-70,70),s(f[6],-70,70)),false,0);G.L.arrows[G.L.arrows.length-1].gos=1;sfxYer('ok',o.x,o.z,30)},
  /* ---- her kare ---- */
  adim(dt){
    const L=G.L;if(this.L!==L){this.L=L;for(const E of this.es.values())if(E.k?.L!==L)E.k=null;if(L.tip==='sehir')this.sehreBagla(L);this.kimlik()}
    this.yayin(dt);if(L.ort)ORT.adim(L,dt);if(!S.online)return;
    if(L.tip==='sehir'){let n=0;for(const E of this.es.values()){const var_=!E.gitti&&E.y==='sehir'&&E.il===(S.il||'')&&E.buf.length&&n<14;if(!var_){if(E.k)this.sil(E);continue}n++;if(E.k&&E.k.hm!==!!(E.buf[E.buf.length-1].fl&1024))this.sil(E);if(!E.k){const s=this.oku(E);this.suret(L,E,0,s.x,s.z,s.yaw)}E.k.update(dt)}}
    if(!P.dead&&!P.hidden&&!P.ride&&!P.climb&&!P.kap&&!L.halay?.biz)for(const E of this.es.values()){const k=E.k;if(!k||k.sil||k.dead||k.L!==L||!k.h.root.visible||Math.abs(k.p.y-P.p.y)>1.5)continue;const R=k.duel?1.05:.7,x=P.p.x-k.p.x,z=P.p.z-k.p.z,d=Math.hypot(x,z);if(d<R){const m=Math.min(R-d,dt*7),a=d>.02?Math.atan2(x,z):k.yaw;P.p.x+=Math.sin(a)*m;P.p.z+=Math.cos(a)*m;push(L,P.p,.35)}}
    if(L.mod==='duello')this.duelloAdim(L,dt)},
  sehreBagla(L){const d=L.dyn,i=L.isaret;L.dyn=add=>{d?.(add);if(!P.ride)for(const E of this.es.values()){const k=E.k;if(k&&!k.sil&&k.L===L&&k.h.root.visible&&Math.hypot(k.p.x-P.p.x,k.p.z-P.p.z)<2.6)add(k.p.x,k.p.z,`${E.ad} ile konuş`,()=>this.yanyana(E),.1)}};
    L.isaret=()=>{const m=[...(i?.()||[])];for(const E of this.es.values()){const k=E.k;if(k&&k.L===L&&Math.hypot(k.p.x-P.p.x,k.p.z-P.p.z)>16)m.push({x:k.p.x,y:k.p.y+2.5,z:k.p.z,ad:E.ad})}return m}},
  /* ---- düello: davet ---- */
  /* hikâye tek kişiliktir: bağlantı yalnız ana menüdeki Online bölümünde açılır. lobi, o bölümün ilk ekranıdır */
  geriD:()=>UI.menude?'<div class="row"><button data-a="geri">Geri</button></div>':'',
  musait(){const L=G.L;if(S.online&&S.look&&UI.menude)return !UI.kara&&!this.d&&(!!this.pen||!dlg.open);return S.online&&!!S.look&&G.play&&!UI.menude&&!UI.kara&&!G.studio&&!G.cine&&!this.d&&!P.eylem&&(!dlg.open||dlg.open&&this.sonuc)&&(L.tip==='sehir'&&!L.kovala&&!P.dead||L.mod==='duello'&&!!L.bitti)},
  davet(E,b,q,x){if(!this.acik())return UI.toast('Bağlantı yok');if(S.akce<b)return UI.toast('Akçen yetmiyor');if(E.gitti||!['sehir','arena','lobi'].includes(E.y))return UI.toast(`${E.ad} şu an gelemez`);
    this.d={e:E.peer,i:Math.random().toString(36).slice(2,10),b,q:q?1:0,s:1,...x};this.dT=Date.now();this.yolla({d:{...this.d}});this.sonuc=0;
    UI.ac(x?'Görev daveti':'Düello daveti',`<p class="soz">${esc(E.ad)} adlı hafiyeye haber gitti. Cevabı bekleniyor.</p><div class="sec"><button data-a="v">Vazgeç</button></div>`,{v:()=>{UI.kapa();this.bekD=0;this.vazgec()}},false);this.bekD=1},
  vazgec(t){if(!this.d)return;const lb=UI.menude&&S.online,g=this.d.m&&!G.play&&!lb;this.d=null;this.yolla({d:null});if(this.bekD){this.bekD=0;UI.kapa()}if(g){if(!G.L)UI.online();else UI.harita(true)}if(lb)UI.online();if(t)UI.toast(t,4)},
  pazarlik(){
    if(!S.online)return;
    const d=this.d;if(d&&d.s<3){const E=this.es.get(d.e),o=E?.ham?.d,sure=Date.now()-this.dT;
      if(!E||E.gitti&&Date.now()-E.gitti>4000)return this.vazgec('Arkadaşın oyundan çıktı');
      if(d.s===1){const r=E.ham.r;if(Array.isArray(r)&&r[0]===d.i)return this.vazgec(r[1]?`${E.ad} şu an meşgul`:`${E.ad} daveti kabul etmedi`);if(o?.i===d.i&&o.s===2){d.s=3;this.yolla({d:{...d}});return this.gir(E,0)}if(sure>45e3)return this.vazgec(`${E.ad} cevap vermedi`)}
      else{if(o?.i===d.i&&o.s===3)return this.gir(E,1);if(o?.i!==d.i||sure>20e3)return this.vazgec('Davet geri çekildi')}}
    for(const E of this.es.values()){const o=E.ham?.d;if(E.gitti||!o||o.s!==1||o.e!==this.ben||typeof o.i!=='string'||o.i.length>12||this.gor.has(o.i))continue;
      /* aynı anda birbirini çağıranlardan küçük numaralının daveti geçer */
      if(this.d?.s===1&&this.d.e===E.peer){if(this.ben<E.peer){this.gor.add(o.i);continue}this.vazgec()}
      if(!this.musait()){if(!this.d&&(E.meT??=Date.now())&&Date.now()-E.meT>30e3||this.d||['gorev','duello'].includes(this.yer())){this.gor.add(o.i);E.meT=null;this.yolla({r:[o.i,1]})}continue}
      E.meT=null;this.gor.add(o.i);if(o.m!==undefined){this.gorevDavet(E,o);break}const b=DBAHIS.includes(o.b)?o.b:0,q=o.q?1:0,i=o.i;this.sonuc=0;sfx('boru',.5);
      if(S.akce<b){this.yolla({r:[i,0]});UI.toast(`${E.ad} seni ${b} akçelik düelloya çağırdı ama akçen yetmiyor`,5);continue}
      UI.ac('Düelloya çağrıldın',`<p class="soz">${esc(E.ad)}, ${E.pf.l}. seviye hafiye, seni arenaya çağırıyor.</p><ul class="ipu"><li><b>Bahis</b>${b?`${akT(b)}, kazanan ikisini de alır`:'Yok'}</li><li><b>Güçler</b>${q?'Eşit. İkinizin canı ve vuruşu aynı':'Herkes kendi seviyesi ve silahıyla'}</li></ul><div class="sec"><button class="go" data-a="k">Kabul et</button><button data-a="r">Kabul etme</button></div>`,{
        k:()=>{UI.kapa();if(E.ham?.d?.i!==i||E.gitti)return UI.toast('Davet geri çekildi');this.d={e:E.peer,i,b,q,s:2};this.dT=Date.now();this.yolla({d:{...this.d}});this.pazarlik()},
        r:()=>{UI.kapa();this.yolla({r:[i,0]});if(UI.menude)UI.online()}},false);break}},
  gorevDavet(E,o){const M=BOLUM.find(b=>b.id===o.m),i=o.i,k=Number.isSafeInteger(o.k)?Math.abs(o.k)%1e9:0;if(!M)return this.yolla({r:[i,0]});this.sonuc=0;sfx('boru',.5);
    UI.ac('Göreve çağrıldın',`<p class="soz">${esc(E.ad)} seni ${M.sehir} kalesine birlikte sızmaya çağırıyor.</p><ul class="ipu"><li><b>Hedef</b>${M.ad}, ${M.ulke}</li><li><b>Kural</b>Yere düşen arkadaşını kaldırabilirsin</li>${ORT.acikMi(M)?'':'<li><b>Bu bölüm sende kapalı</b>Akçe ve tecrübe alırsın, bölüm bitmiş sayılmaz</li>'}</ul><div class="sec"><button class="go" data-a="k">Birlikte git</button><button data-a="r">Gitme</button></div>`,{
      k:()=>{UI.kapa();if(E.ham?.d?.i!==i||E.gitti)return UI.toast('Davet geri çekildi');this.d={e:E.peer,i,b:0,q:0,s:2,m:M.id,k};this.dT=Date.now();this.yolla({d:{...this.d}});this.pazarlik()},
      r:()=>{UI.kapa();this.yolla({r:[i,0]});if(UI.menude)UI.online()}},false)},
  /* ---- düello: dövüş ---- */
  gir(E,yan){const d=this.d;if(d.m)return ORT.gir(E,yan);d.s=3;this.bekD=0;UI.kapa();if(P.ride)P.in();addAkce(-d.b);this.vn=0;this.w=[];this.yolla({w:[],h:null,z:null,o:null});
    arenaya(L=>{Object.assign(L,{mod:'duello',d,E,yan,esit:d.q?ESIT_CAN:0,son:0,bas:0,hzr:0,girT:Date.now(),metin:`${E.ad} bekleniyor`});const z=yan?-9:9;P.reset(0,z,yan?0:Math.PI);P.sec('kilic',1);P.hp=maxHp();L.k=this.suret(L,E,d.q?ESIT_CAN:100,0,-z,yan?Math.PI:0);
      L.onDeath=()=>{this.canYolla(L);this.karar(L)};L.hzr=1;this.canYolla(L);this.yolla({z:d.i})})},
  canYolla(L){this.yolla({h:[L.d.i,Math.max(0,Math.round(P.hp*10)/10),maxHp()]})},
  duelloAdim(L,dt){if(L.bitti)return;const m=L.k;if(L.say>0){const a=Math.ceil(L.say);L.say-=dt;const b=Math.ceil(L.say);if(a!==b&&b>0){UI.toast(String(b),.9);sfx('tik')}if(L.say<=0){L.canli=1;L.metin=`Düello · ${L.E.ad}`;UI.kart('Dövüş!',L.d.b?`Ortada ${2*L.d.b} akçe var`:L.E.ad);sfx('boru',.8);L.alkis(.8);tension=1}}
    if(L.canli){const h=Math.round(P.hp*10)/10;if(h!==L.sonH){L.sonH=h;this.canYolla(L)}}if(m.dead)L.cosku=1},
  duelloBak(){
    const L=G.L;if(L?.mod!=='duello'||L.bitti||!L.k)return;const E=L.E,p=E.ham||{},i=L.d.i,simdi=Date.now(),benden=(r,b)=>Array.isArray(r)&&r[0]===i?b?r[1]:r:null;
    if(!L.canli&&!L.karT){if(benden(p.o,1)===9)return this.bitir(L,'gelmedi');if(p.z===i&&!L.bas){L.bas=1;L.say=3.02;L.metin='Hazırlan';UI.kart(E.ad,'Karşında')}if(!L.bas&&simdi-L.girT>30e3)return this.bitir(L,'gelmedi')}
    const h=benden(p.h);if(h&&!L.k.dead){L.k.hpMax=this.sayi(h[2],50,2000,100);L.k.hp=this.sayi(h[1],0,L.k.hpMax,L.k.hpMax);if(L.k.hp<=0){L.k.darbe??={x:Math.sin(P.yaw),z:Math.cos(P.yaw),g:2,t:G.t,h:1.3};L.k.darbe.t=G.t;L.k.ol(L.k.sonY||'kilic');this.karar(L)}}
    if(L.canli&&Array.isArray(p.w))for(const v of p.w.slice(-10)){if(!Array.isArray(v)||v[3]!==i)continue;const n=v[0];if(!Number.isSafeInteger(n)||n<=L.son||n>L.son+200)continue;L.son=n;if(P.dead)continue;let g=this.sayi(v[1],0,400);if(L.esit)g=Math.min(g,60)/(1-GEAR.zirh[S.gear.zirh].d-S.kal.zirh*.02);P.hurt(g,L.k.p)}
    const o=benden(p.o,1);if(o&&!L.karT){if(o===9)return this.bitir(L,'cekildi');if(o===1&&!P.dead)return this.bitir(L,'gec')}
    if(!this.oda||this.hal!=='var'){if(!this.oda||simdi-(this.kopT||simdi)>9000)this.bitir(L,'koptu');return}
    if(E.gitti&&simdi-E.gitti>20e3||!E.gitti&&L.bas&&simdi-E.son>45e3)this.bitir(L,L.canli?'ayrildi':'gelmedi')},
  vur(k,d,yol){const L=k.L;if(!k.duel||k.dead||L.bitti||!L.canli||L.karT||P.dead)return;const Y=GEAR.yay[S.gear.yay].d*(1+S.bec.ok*.1),bas=d>=999;let v;
    if(L.esit){v=ESIT_VUR[yol]??ESIT_VUR[P.w]??10;if(yol==='yay')v*=bas?1.5:clamp(d/Y,.3,1)}else v=bas?(yol==='yay'?Y:P.hasar())*1.6:d;
    v=Math.round(v*10)/10;k.sonY=yol;this.w.push([++this.vn,v,yol,L.d.i]);while(this.w.length>8)this.w.shift();this.yolla({w:this.w.map(x=>[...x])});
    const on=Math.abs(angDiff(Math.atan2(P.p.x-k.p.x,P.p.z-k.p.z),k.yaw))<1.2;if(k.blokta&&on){sfxYer('celik',k.p.x,k.p.z,40);return}k.vurT=.3;puffs(k.p);if(k.hp>0)darbeIz(k,yol,false);L.cosku=Math.min(1,L.cosku+.2)},
  /* iki taraf aynı anda düşebilir, karar için az beklenir */
  karar(L){if(L.karT||L.bitti)return;L.karT=1;tension=0;setTimeout(()=>{if(G.L!==L||L.bitti)return;const o=L.k.dead;this.bitir(L,P.dead?o?'berabere':'yenildin':'kazandin')},950)},
  bitir(L,n){if(L.bitti)return;L.bitti=1;L.canli=0;tension=0;const b=L.d.b,E=L.E,D=S.duello,kaz=['kazandin','cekildi','ayrildi'].includes(n),iade=['berabere','gelmedi','koptu'].includes(n);
    this.yolla({o:[L.d.i,kaz?1:n==='yenildin'||n==='gec'?2:3],d:null});this.d=null;if(kaz){addAkce(2*b);D.k++;namEkle(6);L.alkis(1.2)}else if(iade)addAkce(b);else{D.y++;L.alkis(.5)}save();this.kimlik();L.metin='Düello bitti';
    const T={kazandin:['Kazandın',`${E.ad} yere serildi.`],cekildi:['Kazandın',`${E.ad} dövüşten çekildi.`],ayrildi:['Kazandın',`${E.ad} oyundan çıktı.`],berabere:['Berabere','İkiniz de aynı anda düştünüz.'],gelmedi:['Düello olmadı',`${E.ad} arenaya gelmedi.`],koptu:['Bağlantı koptu','Düello yarım kaldı.'],yenildin:['Yenildin',`${E.ad} seni yere serdi. Hekimler kaldırdı, ölmedin.`],gec:['Yenildin','Bağlantın uzun süre kesildi, dövüş sensiz bitti.']}[n];
    setTimeout(()=>{if(G.L!==L||this.d||dlg.open&&!UI.menude&&this.bekD)return;this.sonuc=1;UI.ac(T[0],`<p class="soz">${esc(T[1])}</p><ul class="ipu"><li><b>Akçe</b>${b?kaz?`+${akT(b)}`:iade?'Bahsin geri verildi':`−${akT(b)}`:'Bahis yoktu'}</li>${kaz?'<li><b>Nam</b>+6</li>':''}<li><b>Düello sayın</b>${D.k} galibiyet, ${D.y} yenilgi</li></ul><div class="sec">${n==='gelmedi'||n==='koptu'||n==='ayrildi'?'':'<button class="go" data-a="r">Rövanş iste</button>'}<button data-a="s">Şehre dön</button></div>`,{r:()=>{UI.kapa();this.sonuc=0;this.davet(E,S.akce>=b?b:0,L.d.q)},s:()=>{this.sonuc=0;arenaCik()}},false)},n==='kazandin'?1600:900)},
  /* arenadan ya da oyundan çıkan dövüşü bırakmış sayılır */
  birak(){const L=G.L;if(this.d&&this.d.s<3)this.vazgec();this.sonuc=0;if(L?.mod!=='duello'||L.bitti)return;L.bitti=1;const oyn=L.canli||L.karT;L.canli=0;tension=0;this.d=null;this.yolla({o:[L.d.i,9],d:null});if(oyn){S.duello.y++;save()}else addAkce(L.d.b)},
  /* ---- pencereler ---- */
  yerAd(E){return E.y==='sehir'?ilAd(E.il)+' sokaklarında':({arena:'Arenada',duello:'Düelloda',gorev:'Görevde',lobi:'Online ekranında',menu:'Menüde'})[E.y]},
  liste(){const m=[{n:this.ad(S.alias),l:S.lvl,u:S.nam,a:S.akce,b:Object.keys(S.done).length,g:S.duello.k,ben:1}],var_=new Set;for(const E of this.canlar())if(!E.benim){m.push(E.pf);if(E.by)var_.add(E.by)}for(const k in S.tanidik)if(!var_.has(k)){const p=this.profil({...S.tanidik[k],g2:S.tanidik[k].g});m.push(p)}return m.sort((a,b)=>b.u-a.u||b.l-a.l).slice(0,15)},
  pencereYenile(){if(!this.pen||!dlg.open){this.pen=0;return}const j=this.canlar().map(E=>E.peer+E.y+E.il+E.ad).join()+this.hal;if(j!==this.penJ)UI.online()},
  yanyana(E){this.pen=0;const gv=G.L?.ort,sz=SOZ.map((t,i)=>[t,i]).filter(([,i])=>gv?i>7&&i<12||[1,4,6].includes(i):i<8||i>11);UI.ac(E.ad,`<p>${E.pf.l}. seviye, ${E.pf.u} nam, ${E.pf.g} düello kazandı.</p><h3>Bir şey söyle</h3><div class="sec">${sz.map(([t,i])=>`<button data-a="z${i}">${t}</button>`).join('')}</div>${gv?'':'<h3>Birlikte</h3><div class="sec"><button class="go" data-a="m">Göreve çağır</button><button class="go" data-a="d">Düelloya çağır</button></div>'}`,{m:()=>ORT.bolumSec(E),...Object.fromEntries(SOZ.map((_,i)=>['z'+i,()=>{UI.kapa();this.soyleBen(i)}])),d:()=>this.kosul(E)})},
  kosul(E){this.pen=0;let q=1;const A={};for(const b of DBAHIS)A['b'+b]=()=>{q=$('esitD').checked?1:0;UI.kapa();this.davet(E,b,q)};
    UI.ac(`${E.ad} ile düello`,`<p>Arenada teke tek dövüşürsünüz. Kazanan ortadaki paranın hepsini alır, kimse ölmez.</p><div class="set"><label for="esitD">Güçler eşit olsun: seviye ve silah farkı sayılmaz</label><input type="checkbox" id="esitD" checked></div><h3>Bahis</h3><div class="sec">${DBAHIS.map(b=>`<button data-a="b${b}" ${S.akce<b?'disabled':''} class="${b?'':'go'}">${b?akT(b):'Bahissiz'}</button>`).join('')}</div>${this.geriD()}`,{...A,geri:()=>UI.online()},!UI.menude)},
  /* ---- ışınlanma ---- */
  ayniYer(E){const L=G.L;if(!L||!G.play||E.gitti)return false;return L.tip==='sehir'?E.y==='sehir':!!L.ort&&!L.ort.yok&&L.ort.E===E&&E.y==='gorev'},
  yakinlar(){return this.canlar().filter(E=>this.ayniYer(E))},
  isinlan(E){const L=G.L,T=t=>UI.toast(t);if(!this.acik()||!G.play||UI.kara)return;
    if(!E&&!$('cagri').hidden&&this.cE){E=this.cE;$('cagri').hidden=true}
    if(!E){const c=this.yakinlar();if(!c.length)return T('Yanına ışınlanacak arkadaşın yok');if(c.length>1)return UI.ac('Işınlan',`<div class="sec">${c.map((E,i)=>`<button data-a="t${i}">${esc(E.ad)}</button>`).join('')}</div>`,Object.fromEntries(c.map((E,i)=>['t'+i,()=>{UI.kapa();this.isinlan(E)}])));E=c[0]}
    if(!this.ayniYer(E))return T(`${E.ad} şu an yanına gelinecek yerde değil`);if(L.tip==='sehir'&&E.il!==(S.il||''))return S.fetih[E.il]||!E.il?git('sehir','saray',E.il):T('O şehir sende yok');
    if(P.dead||L.bitti)return;if(L.city&&S.suc.length)return T('Asesler peşindeyken ışınlanamazsın');if(L.yer)return T('Önce tünelden çık');if(P.carry||P.it)return T('Önce elindekini bırak');if(P.eylem||P.climb)return T('Önce işini bitir');if(G.t-(this.isT??-9)<3)return T('Biraz bekle');
    const s=this.oku(E);if(!s)return T(`${E.ad} henüz yerini bildirmedi`);if(s.fl&16)return T(`${E.ad} tırmanıyor, birazdan dene`);if(s.fl&32&&!L.city)return T(`${E.ad} saklanıyor ya da tünelde, çıkınca dene`);
    if(P.kap)KAP.bitir();if(L.halay?.biz)L.halay.birak();if(P.ride)P.in();P.hidden=null;const e=P.p.clone(),q=new THREE.Vector3();let ok=0;
    if(L.city&&Math.hypot(s.x-KAPX,s.z-KAPZ)<17){q.set(KAPX+11,0,s.z);q.y=L.h(q.x,q.z);ok=1}
    for(const r of[1.4,.9,2.2]){for(let i=0;i<8&&!ok;i++){const a=s.yaw+Math.PI+i*Math.PI/4*(i%2?1:-1),x=s.x+Math.sin(a)*r,z=s.z+Math.cos(a)*r;q.set(x,s.y,z);push(L,q,.35);if(Math.hypot(q.x-x,q.z-z)>.3||!LOS(L,s.x,s.y+1.1,s.z,q.x,s.y+1.1,q.z))continue;q.y=floorY(L,q,.7);if(Math.abs(q.y-s.y)<1.1)ok=1}if(ok)break}
    if(!ok)q.set(s.x,s.y,s.z);puff(e,'#8fe6e0',1,.8);P.p.copy(q);P.vx=P.vz=P.vy=0;P.zemin=true;P.top=q.y;P.ce=null;P.bak(s.x,s.z);P.byaw=P.yaw;for(let i=0;i<5;i++)puff({x:q.x+rand(-.4,.4),y:q.y+rand(-.6,.6),z:q.z+rand(-.4,.4)},'#8fe6e0',1,.6);this.isT=G.t;sfx('iksir');T(`${E.ad} yanında`)},
  yanina(E){UI.kapa();this.isinlan(E)},
  cagir(E){this.yolla({q:[Date.now()%1e9,E?E.peer:'*']});UI.toast(E?`${E.ad} yanına çağrıldı`:'Arkadaşların yanına çağrıldı')},
  cagri(E){const c=$('cagri');c.replaceChildren();const s=document.createElement('span'),b=document.createElement('button');this.cE=E;s.textContent=`${E.ad} seni yanına çağırıyor`;b.textContent=IN.touch?'Işınlan':`${tusYazi('KeyJ')} · Işınlan`;b.onclick=()=>{c.hidden=true;this.isinlan(E)};c.append(s,b);c.hidden=false;sfx('boru',.4);clearTimeout(this.cT_);this.cT_=setTimeout(()=>c.hidden=true,15000)},
};
Object.assign(UI,{
/* Claude dışında: oda kur ya da koda gir */
odaEkran(){let son='';try{son=ODA.duzelt(localStorage.getItem('hafiye-oda'))}catch{}const gel=AG.gelenKod||'';
  this.ac('Online',`<p>Arkadaşınla şehirde buluşur, arenada dövüşür, aynı kaleye sızar, halay çekersin. Hesap gerekmez, ikinizin de aynı kodu yazması yeter.</p>
  <div class="sec"><button class="go" data-a="kur">Oda kur ve kod al</button></div><h3>Arkadaşının kodu var mı?</h3><form id="odaF"><label for="odaK">Oda kodu</label><input type="text" id="odaK" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABC-D23" value="${gel?ODA.goster(gel):''}"><p id="odaH" class="hata" role="alert"></p><button class="go">Odaya gir</button></form>
  ${son&&son!==gel?`<div class="row"><button data-a="son">Son odana dön: ${ODA.goster(son)}</button></div>`:''}<div class="row"><button data-a="geri">Geri</button></div><p class="kucuk">Takma adın ve karakterin yalnız odadakilere gider. Doğrudan bağlanırken cihazlarınız birbirinin internet adresini görür, odayı tanıdığın kişilerle paylaş.</p>`,
  {kur:()=>{AG.odaAc(ODA.yeniKod());this.online()},son:()=>{AG.odaAc(son);this.online()},geri:()=>{this.kapa();if(this.menude)AG.ayar(false)}},false);this.kapanmaz=false;AG.pen=0;
  $('odaF').onsubmit=e=>{e.preventDefault();const k=ODA.duzelt($('odaK').value);if(!k){$('odaH').textContent='Kod 6 harf ve rakamdan oluşur, örneğin ABC-D23.';return}AG.gelenKod='';AG.odaAc(k);this.online()}},
online(){
  const c=AG.canlar(),A={},lb=UI.menude,sh=lb||G.play&&G.L.tip==='sehir'&&!G.L.kovala,uy=E=>E.y==='sehir'||E.y==='lobi',sat=c.map((E,i)=>{const b=[],gid=sh&&!lb&&E.y==='sehir'&&(!E.il||S.fetih[E.il]);if(gid||G.play&&AG.ayniYer(E)){b.push(['g'+i,'Işınlan'],['h'+i,'Yanıma çağır']);A['g'+i]=()=>AG.yanina(E);A['h'+i]=()=>{this.kapa();AG.cagir(E)}}if(sh&&(uy(E)||E.y==='arena')){b.push(['d'+i,'Düello']);A['d'+i]=()=>AG.kosul(E)}if(sh&&uy(E)){b.push(['m'+i,'Birlikte sız']);A['m'+i]=()=>ORT.bolumSec(E)}if(G.L?.ort?.E===E&&!G.L.ort.yok){b.push(['s'+i,'Konuş']);A['s'+i]=()=>AG.yanyana(E)}return{ad:esc(E.ad)+(E.benim?' (öteki cihazın)':''),ne:`${E.pf.l}. seviye · ${Date.now()-E.son>7000?'Bağlantısı koptu, bekleniyor':AG.yerAd(E)}`,b}});
  const cl=AG.claude(),od=AG.oda?.kapat?AG.oda:null;
  if(!cl&&!od)return this.odaEkran();
  const gec=Date.now()-(AG.bekT||0)>8500,davet=cl?`<h3>Arkadaşını nasıl çağırırsın?</h3>${SITE?'<p>En kolayı yukarıdaki düğme. Burada, Claude içinde oynamak istersen:</p>':''}<ol class="adim"><li>Paylaş düğmesine bas, arkadaşının <b>e-postasını yazıp davet et</b>. Herkese açık bağlantıyla girenleri Claude birbirine bağlamaz.</li><li>Arkadaşın o e-postanın Claude hesabıyla giriş yapıp daveti açsın.</li><li>İkiniz de ana menüden “Online oyna”ya basın. Adı burada görünür.</li></ol>`:'';
  const l=AG.liste(),hal=!S.online?'<p>Online kapalı.</p>':od?`<div class="oda"><span>Oda kodun</span><b>${ODA.goster(od.kod)}</b><div class="row"><button class="go" data-a="yol">Arkadaşına yolla</button><a class="git wa" href="https://wa.me/?text=${encodeURIComponent(AG.davetMetin())}" target="_blank" rel="noopener">WhatsApp</a><button data-a="kop">Kopyala</button><button data-a="cik">Odadan çık</button></div></div>${AG.hal==='var'?c.length?'':'<p>Oda açık. Daveti arkadaşına yolla. Bağlantıya dokununca doğrudan bu odaya gelir.</p>':gec?'<p>Bağlantı kurulamadı, yeniden deneniyor. İnternetini değiştirip dene, bazı okul ve iş yeri ağları bunu engeller.</p>':'<p>Oda açılıyor…</p>'}`:AG.hal==='var'?c.length?'':'<p>Şu an senden başka kimse yok.</p>':AG.hal==='bekle'&&!gec?'<p>Bağlanıyor…</p>':'<p><b>Claude seni burada bağlamıyor.</b> Sayfaya herkese açık bağlantıyla ya da giriş yapmadan girilince böyle olur.</p>',yol=cl&&SITE&&!c.length?`<div class="oda"><span>Arkadaşınla oynamak için oyunu kendi adresinde açın. Oda kur, kodu yolla, hesap gerekmez.</span><a class="git" href="${SITE}" target="_blank" rel="noopener">Oda koduyla oyna</a><small>${SITE.replace(/^https:\/\/|\/$/g,'')}</small><small>Orada ayrı bir kayıtla başlarsın.</small></div>`:'';
  A.kop=()=>AG.davetKopya();A.yol=()=>AG.davetYolla();A.cik=()=>{AG.ayar(false);if(G.play&&!UI.menude){this.kapa();UI.toast('Odadan çıktın');UI.hud()}else{AG.ayar(true);this.odaEkran()}};
  if(lb)A.sehir=()=>{this.kapa();git('sehir')},A.menu=()=>{this.kapa();anaMenu()};
  this.ac('Online',`${lb?'<p>Burası hikâyeden ayrıdır. Arkadaşınla şehirde buluşur, arenada dövüşür ya da aynı kaleye sızarsın.</p>':''}${yol}${hal}${S.online&&sat.length?`<h3>Şimdi oyunda</h3>${this.mal(sat)}`:''}${sh||!c.length||G.L?.ort&&G.play?'':'<p class="kucuk">Yanına gitmek, göreve ya da düelloya çağırmak için şehre çık.</p>'}<h3>En namlılar</h3><table class="nam"><tr><th></th><th>Hafiye</th><th>Nam</th><th>Seviye</th><th>Bölüm</th><th>Düello</th></tr>${l.map((p,i)=>`<tr${p.ben?' class="ben"':''}><td>${i+1}</td><td>${esc(p.n)}</td><td>${p.u}</td><td>${p.l}</td><td>${p.b}</td><td>${p.g}</td></tr>`).join('')}</table>${davet}${lb?'<div class="sec"><button class="go" data-a="sehir">Şehre çık</button><button data-a="menu">Ana menü</button></div>':''}`,A,!lb);
  AG.pen=1;AG.penJ=c.map(E=>E.peer+E.y+E.il+E.ad).join()+AG.hal}});S.online=false;
dlg.addEventListener('close',()=>{if(!dlg.open)AG.pen=0});
{const f=P.okAt;P.okAt=function(q){f.call(this,q);const a=G.L.arrows[G.L.arrows.length-1];if(a?.ben&&AG.acik())AG.yolla({f:[++AG.on+AG.onB,...[a.m.position.x,a.m.position.y,a.m.position.z,a.v.x,a.v.y,a.v.z].map(x=>Math.round(x*100)/100)]})};AG.onB=Date.now()%1e6*100}
for(const[o,a]of[[P,'buyu'],[P,'icIksir'],[P,'sisAt'],[UI,'canta']]){const f=o[a];o[a]=function(...x){if(G.L?.mod==='duello'&&!G.L.bitti)return UI.toast('Düelloda çanta, iksir ve büyü yok');return f.apply(this,x)}}
setInterval(()=>{if(AG.oda?.kod&&Date.now()-(AG.anT||0)>3000){AG.anT=Date.now();try{localStorage.setItem('hafiye-oda-an',JSON.stringify({k:AG.oda.kod,t:AG.anT,y:AG.yer()}))}catch{}}if(!AG.oda)return;if(!S.online){if(Date.now()-(AG.kapT||0)<8e3)AG.sus_();return}AG.kimlik();const L=G.L;if(S.online&&performance.now()-AG.sonT>(L?.mod==='duello'&&!L.bitti?900:2200)){AG.sonT=performance.now();AG.yolla({t:Math.round(AG.sonT)})}for(const[k,E]of AG.es)if(E.gitti&&Date.now()-E.gitti>20e3&&L?.E!==E){AG.sil(E);AG.es.delete(k)}AG.pazarlik();AG.duelloBak();ORT.bak()},500);
/* davet bağlantısıyla gelen: kodu hazır yaz */
{const m=/^#oda-([a-z0-9]{6})$/i.exec(location.hash);if(m&&!AG.claude())AG.gelenKod=ODA.duzelt(m[1])}
/* sayfa yenilendiyse ya da telefon sekmeyi kapatıp açtıysa kendiliğinden aynı odaya döner; davetle gelen doğrudan girer */
AG.geriGel=()=>{if(AG.claude()||!S.look)return false;let k=AG.gelenKod,y='';try{const a=JSON.parse(localStorage.getItem('hafiye-oda-an')||'null');if(a&&Date.now()-a.t<150e3&&ODA.duzelt(a.k)&&(!k||k===a.k)){k=a.k;y=a.y}}catch{}if(!k)return false;AG.gelenKod='';AG.odaAc(k);if(['sehir','gorev','arena','duello'].includes(y)){$('menu').hidden=true;UI.menude=false;git('sehir');setTimeout(()=>UI.toast('Bağlantı koptu, odana geri döndün',5),1500)}else UI.online();return true};
/* sekme kapanırsa arkadaşlar beklemesin; yenilenirse aynı kimlikle hemen geri gelir */
addEventListener('pagehide',e=>{if(!e.persisted&&AG.oda?.kod)AG.oda.kapat()});
