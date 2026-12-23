/* Birlikte sızma: iki ile dört hafiye aynı kalede.
   Harita ortak bir sayıdan kurulur, bu yüzden bütün ekranlarda aynıdır. Her muhafızı ona yakın olan oyuncunun
   ekranı yönetir, ötekiler onu "ayna" olarak gösterir. Sahiplik numarası (ep) büyük olan, eşitse sırası (yan) küçük olan kazanır.
   q.ark: öteki oyuncuların her biri için ayrı defter (E, yan, aldığım ve onun aldığı son iş, düşme süresi, atlıları).
   Ölüler liste halinde, tek seferlik işler ise herkes "aldım" diyene kadar yeniden gönderilir. */
const SFR=(()=>{let s='';for(let i=33;i<127;i++)if(i!==34&&i!==92)s+=String.fromCharCode(i);return s})(),SFI=Object.fromEntries([...SFR].map((c,i)=>[c,i]));
const s1=n=>SFR[clamp(Math.round(n)||0,0,91)],s2=n=>{n=clamp(Math.round(n)||0,0,8463);return SFR[n/92|0]+SFR[n%92]},o1=(s,i)=>SFI[s[i]]??0,o2=(s,i)=>o1(s,i)*92+o1(s,i+1);
const OYOL=['hancer','kilic','yay','el','kement','balta','mec','mizrak','tufek','barut','avize','yemek','eyer','yuzuk','bicak','asker','esir'],DURM=['patrol','bak','saldir'],KAYIT=15,ATKAY=11,GECIK2=270,DUSME=[45,35,25,15];
const ORT={
  L:null,rng:null,
  /* ---- ortak rastgelelik ---- */
  tohum(n){let a=n>>>0;this.rng=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}},
  kur(M,o){const m=Math.random;this.tohum(o.seed);Math.random=()=>this.rng();let L;try{L=M.magara?magaraKur(M,0,o):gorevKur(M,false,0,0,o)}finally{Math.random=m;this.rng=null}this.basla(L,o);return L},
  girGrup(M,k,i,l,yan){
    const ark=l.map((p,n)=>({E:AG.es.get(p),yan:n})).filter(a=>a.yan!==yan&&a.E);UI.kapa();if(G.studio)panelKapa();if(P.kap)KAP.bitir();if(G.L?.halay?.biz)G.L.halay.birak();if(P.ride)P.in();AG.yolla({c:null});
    yukle(`${M.magara?'Mağaraya giriyorsunuz':M.sehir}, ${this.adlar(ark)} ile birlikte`,()=>{this.kur(M,{ark,yan,i,seed:k})})},
  adlar(l){const a=l.map(x=>x.E.ad);return a.length<2?a[0]||'':a.slice(0,-1).join(', ')+' ve '+a[a.length-1]},
  /* hâlâ görevde olanlar; E verilirse onun defteri */
  var_:q=>q.ark.filter(a=>!a.yok),
  def(E){return this.L?.ort.ark.find(a=>a.E===E)},
  icinde(E){const a=this.def(E);return !!a&&!a.yok},
  basla(L,o){
    const T=performance.now(),q=L.ort={...o,gor:99,cik:[],n:0,dus:0,dusN:0,bt:null,atN:0,yok:0,geldi:0,bas:Date.now(),gorP:0,ct:0,koru:0};this.L=L;L.askerN=0;L.basH=P.hp;
    for(const a of q.ark)Object.assign(a,{al:0,ack:0,son:0,off:1e18,q:0,at:new Map,yok:0,geldi:0,eDus:0,bayat:0,gorP:0});if(!q.ark.length)q.yok=1;
    L.ppl.forEach((g,i)=>{g.no=i;g.ep=0;g.sh=0;g.ayna=o.yan?1:0;g.bf=[];g.son_=T;g.cs='00'});q.baz=[...L.ppl];
    L.olay=(...a)=>{if(L.uzOl||q.yok||L.bitti)return;q.cik.push([++q.n,...a])};
    const K_=L.kapi,ac=K_.ac,kir=K_.kir;K_.ac=s=>{if(!K_.acik)L.olay('ga');ac(s)};K_.kir=ic=>{if(!K_.kirik)L.olay('gk',ic?1:0);kir(ic)};
    L.hedefler.forEach((Q,i)=>{if(Q===K_)return;const f=Q.kir;Q.kir=ic=>{if(!Q.kirik)L.olay('dk',i,ic?1:0);f(ic)}});
    q.olum=L.onDeath;L.onDeath=()=>this.dustum(L);
    const sahne=L.sahne,isaret=L.isaret,dyn=L.dyn,V=()=>this.var_(q),yarali=()=>V().find(a=>a.eDus>0);
    L.sahne=()=>{const y=yarali(),t=L.esir?.tas&&L.esir.tasE;return P.dead?`Yaralısın. Arkadaşın seni kaldırabilir: ${Math.max(0,Math.ceil(q.dus))} sn`:y?`${y.E.ad} yerde yatıyor, kaldır`:t?`${t.E.ad} hükümdarı taşıyor, onu koru`:L.oldu&&P.ride&&!this.hazir(L)?'Arkadaşlarını bekle ya da yola çık':sahne()};
    L.isaret=()=>{const m=isaret()||[];for(const a of V()){const k=a.E.k;if(!k||k.sil)continue;const d=Math.hypot(k.p.x-P.p.x,k.p.z-P.p.z);if(a.eDus>0)m.push({x:k.p.x,y:k.p.y+1.5,z:k.p.z,ad:`${a.E.ad} yaralı`});else if(d>5)m.push({x:k.p.x,y:k.p.y+2.7,z:k.p.z,ad:a.E.ad})}return m};
    L.dyn=add=>{if(!P.ride&&!P.climb&&!P.hidden&&!P.eylem&&!P.carry&&!P.dead)for(const a of V()){const k=a.E.k,ad=a.E.ad;if(k&&!k.sil&&a.eDus>0&&Math.hypot(k.p.x-P.p.x,k.p.z-P.p.z)<2.2&&Math.abs(k.p.y-P.p.y)<1.4){P.sec('el');return add(k.p.x,k.p.z,`${ad} adlı hafiyeyi kaldır`,()=>{P.bak(k.p.x,k.p.z);P.yap('sar',2.6,{egil:1,kes(){},an:[[.1,()=>sfx('kumas')],[.6,()=>sfx('kumas')]],son:()=>{L.olay('kal',a.E.peer);sfx('iyi');UI.toast(`${ad} ayağa kalkıyor`)}})},-6)}}dyn(add)};
    setTimeout(()=>{if(G.L===L&&!L.bitti)UI.toast('Görev ortak. Yere düşen arkadaşını yanına gidip kaldırabilirsin',6)},1500)},
  /* ---- muhafız sahipliği ---- */
  al(g){if(!g.ayna||g.aid!==undefined)return;const q=this.L.ort;g.ayna=0;g.sh=q.yan;g.ep=(g.ep||0)+1;g.clT=G.t;g.bf.length=0;g.nt=g.tk=0;g.cd=Math.max(g.cd||0,.35);if(g.uzT){g.uzT=0;g.tutsak=0}if(g===this.L.kral&&q.bt!==null)g.bt=q.bt;if(this.L.sonX===undefined&&q.sonX!==undefined){this.L.sonX=q.sonX;this.L.sonZ=q.sonZ}},
  ver(g,yan){g.ayna=1;g.sh=yan;g.bf.length=0;g.son_=performance.now();g.uzT=0},
  /* aynadaki muhafız benim sesimi duydu: arkadaşımla uğraşmıyorsa bana geçer */
  duyar(g){if(g.aid!==undefined||g.uzT||g.uzS||g.state==='saldir')return false;if(this.uzak(g)<Math.hypot(P.p.x-g.p.x,P.p.z-g.p.z)*.75)return false;this.al(g);return true},
  /* muhafızı yöneten arkadaşın ona uzaklığı */
  uzak(g){const a=this.L.ort.ark.find(a=>a.yan===g.sh),b=a?.E.buf[a.E.buf.length-1];return !a||a.yok||a.bayat||!b?1e9:Math.hypot(b.x-g.p.x,b.z-g.p.z)},
  bagla(B,g,dt,gec){const n=performance.now()-gec;let i=B.length-1;while(i>0&&B[i].t>n)i--;const a=B[i],b=B[i+1];if(!b){const u=clamp((n-a.t)/1000,0,.2)*a.v;g.p.x=a.x+Math.sin(a.yaw)*u;g.p.z=a.z+Math.cos(a.yaw)*u;g.p.y=a.y;g.yaw=a.yaw;g.v=a.v}
    else{const u=clamp((n-a.t)/(b.t-a.t||1),0,1),h=Math.hypot(b.x-a.x,b.z-a.z)>9?1:u;g.p.x=lerp(a.x,b.x,h);g.p.z=lerp(a.z,b.z,h);g.p.y=lerp(a.y,b.y,h);g.yaw=a.yaw+angDiff(b.yaw,a.yaw)*h;g.v=lerp(a.v,b.v,u)}},
  ayna(g,dt){
    const L=this.L,q=L.ort;if(g.tutsak&&!g.uzT)return this.al(g);if(g.bf.length)this.bagla(g.bf,g,dt,AG.oda?.yavas?.()?430:GECIK2);else g.v=0;
    if(g.atkT>0&&(g.atkT+=dt*1.9)>=1)g.atkT=0;if(g.uyku>0)g.uyku=Math.max(g.uyku,3);
    if((g.tk-=dt)>0)return;g.tk=.22;const uy=g.uyku>0,s=g.kor||uy||P.dead?0:g.gor();if(s&&(g.sus>.12||g.state==='saldir'))g.gorduT=G.t;g.dist=Math.hypot(P.p.x-g.p.x,P.p.z-g.p.z);
    if(g.uzT||g.gizli||G.t-(g.clT||-9)<.9||g===L.reis&&L.mgD!==undefined&&L.mgD!==q.yan&&!q.yok)return;const a=g.dist,b=this.uzak(g),n=performance.now()-g.son_;
    if(q.yok||n>2600||s&&!g.uzS||!g.uzS&&!P.dead&&a<45&&a<b*.72-1.5)this.al(g)},
  /* ---- giden paket ---- */
  paket(L){
    const q=L.ort;if(L.bitti)return{i:q.i,b:q.sonuc||2};let m='',x='',h='';
    for(const g of q.baz){if(g.dead){x+=s1(g.no)+s1(Math.max(0,OYOL.indexOf(g.esir?'esir':g.olYol)));continue}if(g.ayna)continue;
      let y=g.yaw%6.28319;if(y<0)y+=6.28319;m+=s1(g.no)+s2((g.p.x+130)*32)+s2((g.p.z+150)*17.5)+s1((g.p.y+.5)*10)+SFR[(y/6.28319*92|0)%92]+s1((g.v||0)*10)+s1(DURM.indexOf(g.state)+(g.tutsak?4:0)+(g.uyku>0?8:0)+(g.see>0?16:0)+(g.otur?32:0))+s1(g.sus*90)+s1(Math.max(1,g.hp/g.hpMax*91))+s1((g.sn_||0)%9*10+(g.atis||0)%9)+s1(g===L.kral?g.di:g.i)+s2(g.ep)}
    for(const k of L.atlilar||[]){if(k.ayna||k.gitti)continue;k.aid_??=q.atN++%92;let y=k.yaw%6.28319;if(y<0)y+=6.28319;h+=s1(k.aid_)+s2((k.p.x+130)*32)+s2((k.p.z+150)*17.5)+SFR[(y/6.28319*92|0)%92]+s1((k.sp_||0)*5)+s1((k.dead?1:0)+(k.state==='saldir'?2:0))+s1(Math.max(1,k.hp/k.hpMax*91))+s1((k.sn_||0)%9)+' '}
    const r=v=>Math.round((v||0)*10)/10,o=[];let u=0;for(const e of q.cik){u+=JSON.stringify(e).length+1;if(o.length>=24||u>900)break;o.push(e)}
    return{i:q.i,q:Math.round(performance.now()),m,x,h,o,a:Object.fromEntries(q.ark.map(a=>[a.E.peer,a.al])),s:[r(L.sure),r(q.gor),r(L.sonX),r(L.sonZ),L.kral.ayna||L.kral.dead?-1:r(Math.max(0,L.kral.bt)),P.dead?r(Math.max(.1,q.dus)):0,Math.round(P.hp/maxHp()*100)],t:L.at?[r(L.at.pos.x),r(L.at.pos.z),r(L.at.yaw),L.at.tier]:0}},
  /* ---- gelen paket ---- */
  gel(){const L=this.L;if(!L||L!==G.L)return;for(const a of L.ort.ark){if(L.bitti)return;this.gelen(L,L.ort,a)}},
  gelen(L,q,A){
    const E=A.E,c=E.ham?.c;if(A.yok||!c||c.i!==q.i)return;if(c.b){A.geldi=1;return this.ayrildi(c.b,A)}
    const S_=AG.sayi,t=+c.q;if(!isFinite(t)||t===A.q)return;const n=performance.now();if(!A.geldi){A.geldi=1;q.geldi=1;if(q.ark.every(a=>a.geldi||a.yok))AG.yolla({gd:null,gr:null});UI.toast(`${E.ad} kalede. Birlikte sızın`,5)}
    if(t<A.q){A.off=1e18;for(const g of q.baz)if(g.sh===A.yan)g.bf.length=0}A.off=Math.min(A.off===1e18?1e18:A.off+.8,n-t);A.q=t;A.son=n;A.bayat=0;const T=t+A.off,m=typeof c.m==='string'?c.m:'',s=Array.isArray(c.s)?c.s:[],x=typeof c.x==='string'?c.x:'';
    this.uz(L,()=>{for(let i=0;i+1<x.length&&i<184;i+=2){const g=q.baz[o1(x,i)],y=OYOL[o1(x,i+1)]||'hancer';if(!g||g.dead)continue;if(y==='esir'){if(g===L.kral&&!L.oldu)esirAl(L,g,E.ad);continue}
      if(g===L.kral)L.nasil=y;const k=E.k;if(k&&Math.hypot(k.p.x-g.p.x,k.p.z-g.p.z)<4){const l=Math.hypot(g.p.x-k.p.x,g.p.z-k.p.z)||1;g.darbe={x:(g.p.x-k.p.x)/l,z:(g.p.z-k.p.z)/l,g:2,h:g.p.y+1.2,t:G.t}}g.ol(y)}});
    for(let i=0;i+KAYIT<=m.length&&i<KAYIT*92;i+=KAYIT){const g=q.baz[o1(m,i)];if(!g||g.dead)continue;const ep=o2(m,i+13);
      if(!g.ayna){if(g.tutsak&&ep>=g.ep){g.ep=ep+1;continue}if(ep>g.ep||ep===g.ep&&A.yan<q.yan)this.ver(g,A.yan);else continue}else if(ep<g.ep||ep===g.ep&&A.yan>g.sh)continue;else if(g.sh!==A.yan){g.sh=A.yan;g.bf.length=0;g.usn=g.uat=undefined}
      g.ep=ep;g.son_=n;const f=o1(m,i+8),hp=o1(m,i+10)/91*g.hpMax,a=o1(m,i+11),u=!!(f&8);
      g.bf.push({t:T,x:o2(m,i+1)/32-130,z:o2(m,i+3)/17.5-150,y:o1(m,i+5)/10-.5,yaw:(o1(m,i+6)+.5)/92*6.28319,v:o1(m,i+7)/10});if(g.bf.length>7)g.bf.shift();
      g.state=DURM[f&3]||'patrol';g.uzS=f&16?1:0;g.see=0;g.otur=f&32?1:0;g.sus=o1(m,i+9)/90;if(hp<g.hp)g.hp=hp;
      const tu=f&4?1:0;if(tu){g.tutsak=1;g.uzT=1}else if(g.uzT){g.uzT=0;g.tutsak=0}
      if(u&&!(g.uyku>0))g.uyku=5;else if(!u&&g.uyku>0){this.uy=1;g.uyan();this.uy=0;g.sus=0}
      const v=a/10|0,w=a%10;if(g.usn!==undefined&&v!==g.usn)g.atkT=.01;if(g.uat!==undefined&&w!==g.uat&&g.menzilli)this.atisGos(g,E);g.usn=v;g.uat=w;g.sn_=v;g.atis=w;
      if(g===L.kral)g.di=Math.min(L.durak.length-1,o1(m,i+12));else g.i=o1(m,i+12)%g.yol.length}
    this.atlilar(L,A,typeof c.h==='string'?c.h:'',T);
    const su=Number.isFinite(s[0])?S_(s[0],0,600,600):600;if(su<L.sure-1.5&&!L.sabah)L.sure=su;const gr=S_(s[1],0,999,99);q.sonX=S_(s[2],-200,200);q.sonZ=S_(s[3],-200,400);if(gr+1<L.gorT&&gr<24){L.gorT=gr;L.sonX=q.sonX;L.sonZ=q.sonZ;q.gorP=gr}if(L.kral.ayna&&s[4]>=0)q.bt=L.kral.bt=S_(s[4],0,60);
    const ed=S_(s[5],0,60);if(ed>0&&!(A.eDus>0)){sfx('duduk');UI.toast(`${E.ad} yere düştü! ${Math.ceil(ed)} saniye içinde kaldır`,5)}A.eDus=ed;
    A.eAt=Array.isArray(c.t)?{x:S_(c.t[0],-200,200),z:S_(c.t[1],-200,400),yaw:S_(c.t[2],-999,999),tier:S_(c.t[3],1,5,1)|0}:null;
    const al=c.a&&typeof c.a==='object'&&Object.hasOwn(c.a,AG.ben)?c.a[AG.ben]:null;if(Number.isSafeInteger(al))A.ack=Math.max(A.ack,Math.min(al,q.n));this.temizle(q);
    if(Array.isArray(c.o))for(const e of c.o)if(Array.isArray(e)&&e[0]===A.al+1){A.al++;this.uz(L,()=>this.isle(L,q,A,e[1],e.slice(2)))}},
  /* herkesin aldığı işler kuyruktan çıkar */
  temizle(q){const v=this.var_(q),n=v.length?Math.min(...v.map(a=>a.ack)):q.n;q.cik=q.cik.filter(e=>e[0]>n)},
  /* karşıdan gelen işi uygularken yeniden karşıya gönderilmesin */
  uz(L,f){const o=L.uzOl;L.uzOl=1;try{f()}finally{L.uzOl=o}},
  isle(L,q,A,t,a){
    const E=A.E;    for(const i of[0,1])if(a[i]&&typeof a[i]==='object')a[i]=0;const no=Number.isInteger(a[0])&&a[0]>=0?a[0]:-1,S_=AG.sayi,X=i=>S_(a[i],-125,125),Z=i=>S_(a[i],-150,330),ad=E.ad;
    if(t==='mgs'||t==='mgk')return L.mgIs?.(t,a,A);if(t==='z'){L.zehirli=['zehir1','zehir2','zehir3'].includes(a[0])?a[0]:0;UI.toast(L.zehirli?`${ad} yemeğe zehir kattı`:'Çeşnicibaşı zehri tanıdı')}
    else if(t==='av')L.avDusur(1);else if(t==='ey'){L.ey=1;UI.toast(`${ad} eyerin kolanını kesti`)}
    else if(t==='fi'){L.ficiKoy(X(0),S_(a[1],-.5,9),Z(2));UI.toast(`${ad} barut fıçısını yerleştirdi`)}
    else if(t==='fa'){const f=(L.ficiler||[]).filter(f=>f.ad).sort((u,v)=>Math.hypot(u.x-X(0),u.z-Z(1))-Math.hypot(v.x-X(0),v.z-Z(1)))[0];if(f){f.yak(1);UI.toast(`${ad} fitili ateşledi, uzaklaş!`)}}
    else if(t==='yz')L.yz=14;else if(t==='si')(L.sis??=[]).push({x:X(0),z:Z(1),t:8}),[...Array(12)].forEach(()=>puff({x:X(0)+rand(-3,3),y:rand(0,1.5),z:Z(1)+rand(-3,3)},'#dfe9ec',8,2.6));
    else if(t==='ip')L.ipKur(S_(a[0],0,99)|0,S_(a[1],-130,130),a[2]<0?-1:1,!!a[3]);
    else if(t==='ka'){const e=L.evler[no];if(e)evAc(L,e,a[1]?1:0)}
    else if(t==='gor')UI.toast(`${ad} görüldü! Muhafızı susturması için 10 saniyesi var`);
    else if(t==='alm'){L.sonX=X(0);L.sonZ=Z(1);L.gorT=0;q.gorP=0;L.alarmVer()}
    else if(t==='ga')L.kapi.ac();else if(t==='gk')L.kapi.kir(a[0]);else if(t==='dk'){const h=L.hedefler[no];if(h&&h!==L.kapi)h.kir(a[1])}
    else if(t==='kal'){if(P.dead&&a[0]===AG.ben){P.dead=false;P.olu=0;P.hp=maxHp()*.45;P.st=maxSt()*.6;P.vy=0;P.zemin=true;q.dus=0;q.koru=2.5;UI.flash?.();UI.hud();sfx('iyi');UI.toast(`${ad} seni kaldırdı`)}}
    else if(t==='hv'){if(a[0]!==AG.ben)return;const k=(L.atlilar||[]).find(k=>k.aid_===a[1]&&!k.ayna&&!k.dead);if(k){k.darbe={x:0,z:0,g:2,h:k.p.y+1.4,t:G.t};k.hit(S_(a[2],0,999),OYOL.includes(a[3])?a[3]:'kilic')}}
    else if(t==='cs'){const g=q.baz[no];if(g?.dead)this.ceset(L,q,A,g,a[1],a[2]?1:0,X(3),S_(a[4],-1,9),Z(5))}},
  atisGos(g,E){const s=E.buf[E.buf.length-1];if(!s||G.L.arrows.length>40)return;const o=new THREE.Vector3(g.p.x,g.p.y+1.45,g.p.z),v=new THREE.Vector3(s.x-o.x+rand(-.5,.5),s.y+1.1-o.y,s.z-o.z+rand(-.5,.5)).normalize(),tf=g.out.silah==='tufek';ok(o.addScaledVector(v,.7),v.multiplyScalar(34),false,0,tf);G.L.arrows[G.L.arrows.length-1].gos=1;sfxYer(tf?'vur':'ok',o.x,o.z,36)},
  /* ---- cesetler ve çuvallar ---- */
  cesetKod(L,g){return P.yuk===g?2:g.tas?4:g.esir&&L.esirAtta?5:g.sakli?3:g.cuval?g.cuval.visible?1:-1:0},
  cesetBak(L,q){for(const g of q.baz){if(!g.dead||g.tas)continue;const c=this.cesetKod(L,g);if(c<0)continue;const k=`${c}${g.bulundu?1:0}`;if(k===g.cs)continue;g.cs=k;L.olay('cs',g.no,c,g.bulundu?1:0,...[g.p.x,g.p.y,g.p.z].map(v=>Math.round(v*10)/10))}},
  ceset(L,q,A,g,c,bul,x,y,z){
    const E=A.E;if(c===2&&P.yuk===g){if(q.yan<A.yan){g.cs='';return}L.yukAt();UI.toast(`${E.ad} çuvalı senden önce aldı`)}
    if(P.yuk===g)return;if(c){if(g.rag)ragDur(g);g.h.root.visible=false;if(!g.cuval){g.cuval=cuvalMesh();L.scene.add(g.cuval)}}
    g.tas=c===2?1:0;g.tasE=c===2?A:null;if(c===1||c===3||c===5){g.p.set(x,y,z);g.cuval.position.copy(g.p);g.cuval.rotation.set(0,g.yaw,0)}
    if(c)g.cuval.visible=c===1;g.sakli=c===1?0:c?1:g.sakli;g.bulundu=c===1?bul:g.bulundu||bul;g.cs=`${c}${g.bulundu?1:0}`;
    if(c===2&&g.esir)UI.toast(`${E.ad} hükümdarı sırtladı. Yolu aç`);if(c===5&&!L.esirAtta){L.esirAtta=1;q.esirE=A;UI.toast('Hükümdar atta. Atına bin ve kaç')}},
  /* ---- arkadaşın peşindeki atlılar ---- */
  atlilar(L,A,h,T){const var_=new Set;
    for(let i=0;i+ATKAY<=h.length+1&&i<ATKAY*12;i+=ATKAY){const id=o1(h,i),f=o1(h,i+7);var_.add(id);let k=A.at.get(id);const b={t:T,x:o2(h,i+1)/32-130,z:o2(h,i+3)/17.5-150,yaw:(o1(h,i+5)+.5)/92*6.28319,v:o1(h,i+6)/5};b.y=L.h(b.x,b.z);if(!k){if(f&1)continue;k=this.atliKoy(L,A,id,b)}if(k.dead)continue;
      k.bf.push(b);if(k.bf.length>7)k.bf.shift();k.state=f&2?'saldir':'patrol';k.hp=o1(h,i+8)/91*k.hpMax;const a=o1(h,i+9);if(k.usn!==undefined&&a!==k.usn)k.atkT=.01;k.usn=a;if(f&1)this.uz(L,()=>k.ol('kilic'))}
    for(const[id,k]of A.at)if(!var_.has(id)&&!k.dead){A.at.delete(id);this.atliSil(L,k)}},
  atliKoy(L,A,id,b){const M=L.M,out={...(id%3===1?M.elit:M.er),silah:'kilic'},k=new Kisi(L,{role:'atli',ad:'Atlı',out,yol:[[b.x,b.z,b.yaw]],hpMax:100,dmg:0,elit:1});k.ayna=1;k.aid=id;k.bf=[];k.sp_=b.v;k.bulundu=1;k.habersiz=()=>false;const h=k.hn=horse(1+id%3,out.coat);h.root.add(blob(1.3));L.scene.add(h.root);
    k.hit=(d,yol)=>{if(k.dead)return;L.olay('hv',A.E.peer,id,Math.round(d),yol||'kilic');puffs(k.p);k.sersem=.3};
    k.ozel=dt=>{if(k.bf.length)this.bagla(k.bf,k,dt,AG.oda?.yavas?.()?430:GECIK2);k.sp_=k.v;if(k.sersem>0)k.sersem-=dt;if(k.atkT>0&&(k.atkT+=dt*1.8)>=1)k.atkT=0;h.root.position.set(k.p.x,k.p.y,k.p.z);h.root.rotation.y=k.yaw;h.anim(k.sp_,dt);anim(k.h,{ride:1,speed:k.sp_,atk:k.atkT,weapon:1,combat:1,vuruldu:k.sersem,y:k.p.y+.62},dt);k.sp.visible=k.state==='saldir';if(k.sp.visible)k.sp.material=sembol('!')};A.at.set(id,k);return k},
  atliSil(L,k){L.scene.remove(k.hn.root);L.scene.remove(k.h.root);const i=L.ppl.indexOf(k);if(i>=0)L.ppl.splice(i,1)},
  /* ---- her kare ---- */
  adim(L,dt){
    const q=L.ort;if(L.bitti){if(!q.bildi){q.bildi=1;AG.yolla({c:this.paket(L)})}return}
    if(q.koru>0)q.koru-=dt;q.gor=L.gorT<q.gorP?0:Math.min(999,q.gor+dt);if(L.gorT<q.gorP&&L.gorT>.5)q.gor=L.gorT;q.gorP=L.gorT;
    for(const a of q.ark){const E=a.E;if(!a.yok&&a.geldi&&!E.gitti&&E.y==='gorev'&&E.buf.length){if(!E.k){const s=AG.oku(E);AG.suret(L,E,0,s.x,s.z,s.yaw)}E.k.yedekAt=a.eAt;E.k.update(dt)}}
    for(const l of[q.baz,L.atlilar||[]])for(const g of l){if(g.dead){if(g.tas&&g.tasE?.E.k)g.p.copy(g.tasE.E.k.p);continue}if(!g.ayna){if(g.atkT>0&&!(g.pA>0))g.sn_=((g.sn_||0)+1)%9;g.pA=g.atkT}}
    if((q.ct-=dt)<=0){q.ct=.2;this.cesetBak(L,q);for(const a of this.var_(q))if(a.geldi)a.bayat=performance.now()-a.son>6000?1:0}
    if(P.dead&&!q.bitis){q.dus-=dt;if(!this.ayakta(q)&&q.dus>2.2)q.dus=2.2;if(q.dus<=0){q.bitis=1;q.olum()}}},
  /* beni kaldırabilecek biri var mı */
  ayakta(q){return this.var_(q).some(a=>a.geldi&&!a.bayat&&!(a.eDus>0))},
  dustum(L){const q=L.ort;if(L.reisDuello?.())return L.duelloYenil();P.climb=null;P.eylem=null;P.hidden=null;P.draw=P.atk=0;if(P.yuk)L.yukBirak();else if(P.carry)L.tasi?.(0);P.p.y=floorY(L,P.p);if(!this.ayakta(q)){q.bitis=1;return q.olum()}q.dus=DUSME[Math.min(q.dusN++,3)];UI.kart('Yaralandın',`Arkadaşın ${q.dus} saniye içinde yanına gelirse seni kaldırır`)},
  /* herkes atında ve peşinizde kimse yoksa birlikte kaçarsınız */
  hazir(L){return this.var_(L.ort).every(a=>a.bayat||!a.geldi||!!a.E.buf[a.E.buf.length-1]?.at)},
  /* A: çıkan arkadaşın defteri. Verilmezse hepsi */
  ayrildi(b,A){const L=this.L,q=L.ort;if(!A){for(const a of this.var_(q))this.ayrildi(b,a);return}if(A.yok)return;const E=A.E;A.yok=1;A.eDus=0;const s=E.buf[E.buf.length-1],v=this.var_(q);if(!v.length)q.yok=1;
    for(const g of q.baz){if(!g.dead){if(g.ayna&&g.sh===A.yan)this.al(g)}else if(g.tas&&g.tasE===A){g.tas=0;g.tasE=null;g.sakli=0;g.bulundu=0;if(s)g.p.set(s.x,0,s.z);g.p.y=floorY(L,g.p);g.cuval.position.copy(g.p);g.cuval.visible=true}}
    if(b===1&&L.esir&&!L.oldu)L.esirAtta=1;else if(q.esirE===A&&!L.oldu&&L.esir){L.esirAtta=0;q.esirE=0;const g=L.esir;g.sakli=0;g.p.set(s?.x??0,0,s?.z??KZ+20);g.p.y=floorY(L,g.p);g.cuval.position.copy(g.p);g.cuval.visible=true}
    for(const k of A.at.values())if(!k.dead)this.atliSil(L,k);A.at.clear();AG.sil(E);this.temizle(q);L.mgAyrildi?.(A.yan);const son=v.length?`Kalan: ${this.adlar(v)}`:'Göreve yalnız devam ediyorsun';UI.toast(b===1?`${E.ad} kurtuldu. ${v.length?son:'Sıra sende'}`:b===2?`${E.ad} yakalandı. ${v.length?son:'Artık yalnızsın'}`:`${E.ad} ayrıldı. ${son}`,6)},
  /* yarım saniyede bir: gelmeyen ya da çıkan arkadaş */
  bak(){const L=this.L;if(!L)return;const q=L.ort;if(G.L!==L){this.birak();return}if(L.bitti)return;
    if(Date.now()-q.bas>46e3&&AG.pr.gd)AG.yolla({gd:null,gr:null});
    for(const A of this.var_(q)){const E=A.E;if(!A.geldi){if(Date.now()-q.bas>45e3)this.ayrildi(3,A);continue}if(E.gitti&&Date.now()-E.gitti>20e3||E.y!=='gorev'&&!E.gitti||E.ham?.c&&E.ham.c.i!==q.i)this.ayrildi(E.ham?.c?.i===q.i&&E.ham.c.b||3,A)}},
  birak(){const L=this.L;if(!L)return;this.L=null;AG.yolla({gd:null,gr:null,c:{i:L.ort.i,b:L.ort.sonuc||(L.bitti?2:3)}})},
  /* ---- davet ---- */
  acikMi:M=>{if(M.magara)return true;const i=BOLUM.indexOf(M);return i===0||!!S.done[BOLUM[i-1].id]},
  EN:3,
  bolum:id=>BOLUM.find(b=>b.id===id)||MAG.bolum(id),
  davet(E,M){UI.kapa();AG.grupDavet([E],M,Math.floor(Math.random()*1e9))},
  bolumSec(E){AG.pen=0;const l=BOLUM.filter(this.acikMi),A={};l.forEach((M,i)=>A['m'+i]=()=>this.kimlerle(M,E));UI.ac(E?`${E.ad} ile sefer`:'Birlikte sefer',`<p>Aynı kaleye aynı anda, en çok ${this.EN+1} kişi girersiniz. Hükümdarı hanginiz indirirse indirsin, görev hepinize yazılır.</p><div class="sec">${l.map((M,i)=>`<button data-a="m${i}" class="${S.done[M.id]?'':'go'}">${M.sehir}, ${M.yil}</button>`).join('')}</div>${AG.geriD()}`,{...A,geri:()=>UI.online()},!UI.menude)},
  uygun(){return AG.acik()?AG.canlar().filter(E=>['sehir','lobi','arena'].includes(E.y)&&E.ham?.w===AG.SURUM):[]},
  /* tek arkadaş varsa doğrudan çağır, çoksa kimlerin geleceğini seçtir */
  kimlerle(M,E){const c=this.uygun();if(c.length<2)return c.length?this.davet(c[0],M):UI.toast(E&&E.ham?.w!==AG.SURUM?`${E.ad} eski sürümde. Sayfasını yenilesin`:'Şu an gelebilecek arkadaşın yok',5);
    UI.ac(`${M.sehir} seferi`,`<p>Kimlerle gideceksin? En çok ${this.EN} arkadaş seçebilirsin.</p><div class="kisiler">${c.map((q,i)=>`<label class="set"><span>${esc(q.ad)}</span><input type="checkbox" id="ks${i}" ${i<this.EN?'checked':''}></label>`).join('')}</div><div class="sec"><button class="go" data-a="k">Hepsini çağır</button><button data-a="g">Geri</button></div>`,{
      k:()=>{const l=c.filter((q,i)=>$('ks'+i).checked);if(!l.length)return UI.toast('En az bir arkadaş seç');if(l.length>this.EN)return UI.toast(`En çok ${this.EN} arkadaş seçebilirsin`);UI.kapa();AG.grupDavet(l,M,Math.floor(Math.random()*1e9))},g:()=>M.magara?UI.kapa():this.bolumSec(E)},false)},
  kimle(M){const geri=()=>{UI.kapa();if(!G.L)return UI.online();UI.harita(true)};if(!this.uygun().length)return UI.ac('Arkadaşınla sız',`<p>${AG.acik()?'Şu an şehirde arkadaşın yok. Oyunu açıp şehre çıkınca burada görünür.':'Bağlantı yok. Ana menüden “Online oyna”ya basıp bağlan.'}</p><div class="sec"><button data-a="g">Seferlere dön</button></div>`,{g:geri},false);this.kimlerle(M)}
};
