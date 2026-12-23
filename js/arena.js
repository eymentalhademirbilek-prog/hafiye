/* Arena: turnuva, idman, bahis, nam; fethedilen şehirlere yolculuk */
const NAM=[[0,'Adsız'],[40,'Tanınmış'],[130,'Namlı'],[300,'Şanlı'],[650,'Efsane'],[1200,'Cihan pehlivanı']];
const namKat=()=>{let i=0;while(NAM[i+1]&&S.nam>=NAM[i+1][0])i++;return i};
function namEkle(n){const a=namKat();S.nam+=n;save();const b=namKat();if(b>a){UI.kart(NAM[b][1],'Namın yayıldı, kuşatmana daha çok gönüllü katılır');sfx('seviye')}}
const TURNUVA=[{ad:'Mahalle kupası',ucret:60,odul:420,nam:22,min:0},{ad:'Payitaht kupası',ucret:180,odul:1150,nam:48,min:40},{ad:'Serhat kupası',ucret:420,odul:2700,nam:95,min:130},{ad:'Sultan kupası',ucret:900,odul:6200,nam:210,min:300}];
const TUR_AD=['İlk tur','İkinci tur','Çeyrek final','Yarı final','Final'];
const DOVUSCU=[
  {ad:'Deli Mustafa',silah:'kilic',c:'#a8551b',hat:'takke',hc:'#c5301e'},{ad:'Rüzgâr Yusuf',silah:'mec',c:'#157f86',hat:'yemeni',hc:'#e9dcc0',hiz:.7},{ad:'Balta Hamza',silah:'balta',c:'#5a3d22',hat:'kurk',hc:'#3b2a1c',can:1.25,hiz:-.5},{ad:'Mızraklı İlyas',silah:'mizrak',c:'#16317f',hat:'migfer',hc:'#aab5bb'},{ad:'Çerkes Davut',silah:'kilic',c:'#3b4349',hat:'kurk',hc:'#17171d',hiz:.4},{ad:'Kara Bekir',silah:'balta',c:'#2a2020',hat:'takke',hc:'#7d1f18',can:1.2},{ad:'Arnavut Leka',silah:'kilic',c:'#ece6d4',hat:'takke',hc:'#f6f9fb'},{ad:'Tatar Kutluk',silah:'mizrak',c:'#7a5a34',hat:'sivri',hc:'#5a3018',hiz:.3},{ad:'Zeybek Efe',silah:'kilic',c:'#c5301e',hat:'sarik',hc:'#e8bd55',hiz:.4},{ad:'Demir Osman',silah:'balta',c:'#6d757c',hat:'migfer',hc:'#cfd8dc',can:1.35,hiz:-.4}];
const SAMPIYON=[{ad:'Fırıncı Rüstem',silah:'balta',c:'#8a4a2a',hat:'sarik',hc:'#f6f9fb'},{ad:'Yeniçeri Karaca',silah:'mizrak',c:'#c5301e',hat:'bork',hc:'#f6f9fb'},{ad:'Serdengeçti Tuğrul',silah:'kilic',c:'#16317f',hat:'migfer',hc:'#aab5bb'},{ad:'Demirbaş Hüsrev',silah:'balta',c:'#17171d',hat:'migfer',hc:'#e8bd55'}];
const dovusOut=d=>({coat:d.c,coat2:altin,nokta:altin,pants:'#24304f',belt:'#c5301e',hat:d.hat,hatC:d.hc,hatC2:'#c5301e',silah:d.silah,zirh:'#7a4a24',zirh2:'#4a2c16'});
/* seninle rakibin arasındaki güç oranı: 0..1 kazanma ihtimali */
const benGuc=()=>maxHp()/(1-GEAR.zirh[S.gear.zirh].d-S.kal.zirh*.02)*(GEAR.kilic[S.gear.kilic].d+S.kal.kilic*3)*(1+S.bec.guc*.05+S.bec.kilic*.07);
const sans=(a,b)=>clamp(Math.pow(a,.8)/(Math.pow(a,.8)+Math.pow(b,.8)),.08,.9),oranY=p=>Math.round(clamp(.9/p,1.12,6)*100)/100;

/* ---- şehirdeki bina ---- */
function arenaKoy(L){
  const s=L.s,g=L.g,X=-33,Z=95,c='#d2bd94',c2='#b59f78',n=22;
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2,x=X+Math.sin(a)*12,z=Z+Math.cos(a)*10,ry=Math.atan2(Math.sin(a)/12,Math.cos(a)/10);const kap=Math.abs(angDiff(a,Math.PI))<.12;s.box(c,x,kap?5.4:3.4,z,3.6,kap?2.8:6.8,1.3,{ry});s.box(c2,x,6.9,z,3.7,.35,1.6,{ry});s.box(c2,x,3.5,z,3.65,.22,1.5,{ry});if(!kap){const ox=x+Math.sin(ry)*.67,oz=z+Math.cos(ry)*.67;for(const y of[1.6,5])s.box('#2b2320',ox,y,oz,1.4,1.9,.06,{ry}),s.cyl('#2b2320',ox,y+.95,oz,.7,.7,.06,{rx:Math.PI/2,ry,n:12})}if(i%4===0)prop.bayrak(s,x,7,z,['#c5301e',ak,'daire'],2.4)}
  s.cyl('#c9ad78',X,6.2,Z,10.5,10.5,.1,{n:22});for(let i=0;i<8;i++){const a=i*.785;s.box(i%2?ak:'#c5301e',X+Math.sin(a)*6.5,7.6,Z+Math.cos(a)*5.6,5,.08,6,{ry:a,rx:.2})}
  L.solid(X,Z,24,12,7);L.solid(X,Z,15,20.6,7);s.box('#2b2320',X,2,Z-9.4,3,4,.3);for(const k of[1,-1]){s.cyl(c2,X+k*2.2,2.4,Z-11,.35,.42,4.8,{n:9});prop.mesale(s,g,X+k*2.2,3,Z-11.5);L.solid(X+k*2.2,Z-11,.8,.8,4)}s.box(c2,X,4.9,Z-11,5.4,.4,1.2);L.lamp(X,Z-13,7);L.label('Arena',X,6.2,Z-11.6,1.7);L.marks.push({x:X,y:4,z:Z-12,ad:'Arena',ne:'yer'});
  L.int(X,Z-12.6,3.6,'Arenaya gir',()=>UI.arena(),{at:1})}

/* ---- arenanın içi ---- */
const AR=14.6;
function arenaKur(){
  const L=G.L=level({tip:'arena',gunduz:1,fog:[60,220],alarm:1}),s=L.s,g=L.g,c='#d6c29a',c2='#b8a27a';L.sky('#4a9fc4','#f0e2c4');L.light('#eaf6ff','#a08c68',.62,'#fff0cf',.62,[38,56,24]);
  L.groundMesh(-34,34,-34,34,1.7,(x,z)=>{const r=Math.hypot(x,z);return r>15.4?'#a8946c':Math.sin(x*1.3)*Math.cos(z*1.1)>.45?'#cfae72':'#d9bd84'});
  const N=36,h=[];for(let i=0;i<N;i++){const a=i/N*Math.PI*2,x=Math.sin(a),z=Math.cos(a),kap=Math.abs(z)>.985;if(!kap){s.box(c,x*16,1.4,z*16,2.9,2.8,.8,{ry:a});s.box(i%2?'#c5301e':'#157f86',x*15.56,1.5,z*15.56,1.5,1.9,.05,{ry:a});s.sph('#e8bd55',x*15.52,1.6,z*15.52,.28,{kz:.2,n:8})}else{s.box(c2,x*16,3.6,z*16,3,1.2,1.4,{ry:a});s.box('#4a2c16',x*16.3,1.5,z*16.3,2.9,3,.3,{ry:a});for(const k of[-.9,0,.9])s.box('#3b4349',x*16.1+z*k,1.5,z*16.1,.1,3,.1)}s.box(c2,x*16,2.9,z*16,2.95,.25,1,{ry:a});L.solid(x*16.7,z*16.7,2.2,2.2,3.2);
    for(let t=0;t<5;t++){const r=17.6+t*1.75;s.box(t%2?c:c2,x*r,1.5+t*.42,z*r,r*.178,3+t*.84,1.8,{ry:a})}s.box(c,x*27,4.6,z*27,4.9,9.2,1,{ry:a});s.box('#3a2c20',x*26.45,7.2,z*26.45,1.8,2.4,.06,{ry:a});s.box(c2,x*27,9.3,z*27,5,.4,1.5,{ry:a});if(i%3===0){prop.bayrak(s,x*27,9.4,z*27,i%2?['#16317f',ak,'yatay']:['#c5301e',ak,'daire'],3);s.box(i%2?ak:'#c5301e',x*23.4,9.4,z*23.4,4.6,.07,7,{ry:a,rx:-.16})}}
  /* loca */s.box('#6b4423',-19.5,4.3,0,4,.3,7);for(const k of[-3,3]){for(const u of[-1.6,1.6])s.cyl('#e8bd55',-19.5+u,6,k,.1,.12,3.6,{n:7})}s.gable('#157f86',-19.5,7.8,0,7.6,1.5,5,Math.PI/2);s.box('#c5301e',-17.6,4.9,0,.12,1.1,7);s.box('#e8bd55',-17.54,4.9,0,.05,.2,7);
  for(const k of[1,-1])for(const u of[-2.6,2.6])prop.mesale(s,g,u,2.4,k*15.4);
  /* seyirciler */const turler=[0,1,2,3,4,5].map(i=>{const o=HALK[i%HALK.length],q=human(randLook(),{...o,sade:1});anim(q,{sit:i%2,y:0},.5);const m=tekParca(q);return m.geometry}),yer=turler.map(()=>[]);for(let t=0;t<5;t++){const r=17.5+t*1.75,m=Math.floor(r*2*Math.PI/(IN.touch?1.75:1.15));for(let i=0;i<m;i++){const a=i/m*Math.PI*2+t*.3;if(Math.random()<.14||Math.abs(Math.sin(a)+1)<.02+.02*t&&t<3)continue;yer[Math.random()*6|0].push([Math.sin(a)*r,3+t*.84-(t?.0:.0),Math.cos(a)*r,a+Math.PI,rand(0,6.3)])}}
  const im=turler.map((ge,i)=>{const m=new THREE.InstancedMesh(ge,MAT,yer[i].length);m.frustumCulled=false;L.scene.add(m);return m}),M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),Y=new THREE.Vector3(0,1,0),B=new THREE.Vector3(1,1,1),V=new THREE.Vector3();L.cosku=.3;let kt=0;
  const otur=()=>im.forEach((m,i)=>{yer[i].forEach((q,j)=>{const u=Math.max(0,Math.sin(G.t*(5+q[4]%2)+q[4]))*L.cosku;m.setMatrixAt(j,M4.compose(V.set(q[0],q[1]+u*.3,q[2]),Q.setFromAxisAngle(Y,q[3]+Math.sin(G.t+q[4])*.12),B))});m.instanceMatrix.needsUpdate=true});otur();
  L.upd.push(dt=>{L.cosku=Math.max(.18,L.cosku-dt*.22);if((kt-=dt)<0){kt=IN.touch?.09:.045;otur()}});
  /* Ön sırada kol hareketi olan seyirciler, kalan tribünler örneklenir. */
  for(let j=0;j<(IN.touch?4:10);j++){
    const a=.56+j*2.02/(IN.touch?4:10),h=human(randLook(),HALK[j%HALK.length]);
    h.root.position.set(Math.sin(a)*17,3,Math.cos(a)*17);h.root.rotation.y=a+Math.PI;L.scene.add(h.root);
    const flag=j%3===0;
    if(flag){const b=new Build;b.cyl('#805432',0,0,.36,.018,.018,.87,{rx:1.57});b.box(j%2?'#bd382a':'#147579',.25,0,.65,.5,.026,.29);h.setW(b.mesh())}
    L.upd.push(dt=>{const wave=Math.sin(G.t*11+j),stand=L.cosku>.55;
      anim(h,{sit:!stand,y:stand?3:3.37},dt);
      for(const i of [0,1]){
        h.P.ua[i].rotation.set(flag&&!i?-2.65+wave*.24:-1.15,0,(i?1:-1)*(-.34+.14*wave));
        h.P.fa[i].rotation.x=flag&&!i?-.3:-.98
      }
    })
  }
  L.finish(-18,18,-18,18);L.fark=k=>{k.state='saldir';k.sus=1};L.onHit=k=>{k.state='saldir';L.cosku=Math.min(1,L.cosku+.18)};L.tanik=()=>{};L.duy=()=>{};L.siginak=[0,0];
  const cek=p=>{const r=Math.hypot(p.x,p.z);if(r>AR){p.x*=AR/r;p.z*=AR/r}};L.upd.push(()=>{if(!L.izle)cek(P.p);for(const k of L.ppl)if(!k.dead)cek(k.p)});
  L.alkis=(g=1)=>{if(!L.izle&&L.ppl.every(k=>k.dead))P.h.win=1.5;L.cosku=1;sfx('tezahurat',g)};L.sahne=()=>L.metin||'Arena';L.isaret=()=>[];L.dyn=()=>{};
  L.int(0,13.4,2.6,'Arenadan çık',()=>arenaCik(),{c:()=>L.mod!=='turnuva'&&!L.izle&&(L.mod!=='duello'||L.bitti)});
  P.reset(0,11,Math.PI);P.sec('kilic',1);return L}
function rakipKoy(L,d,o){const k=new Kisi(L,{role:'er',ad:d.ad,out:o.out||dovusOut(d),yol:[[o.x,o.z,o.yaw||0]],yaw:o.yaw||0,hpMax:Math.round(o.hp*(d.can||1)),dmg:o.dmg,kos:Math.max(4.6,o.kos+(d.hiz||0)),gorus:60,blok:o.blok||0,elit:o.elit||0,yuz:o.yuz||{...randLook(),en:(o.elit?1.2:1)*rand(.96,1.1),boy:rand(.97,1.05)}});k.h.salute=.85;k.d=d;k.metin=o.metin;if(o.metin>2)k.hiz2=Math.min(.5,(o.metin-1.8)*.16);k.canM=label(d.ad,{s:.62,bg:'#7d1f18'});k.canM.position.y=2.6;k.h.root.add(k.canM);const m=new THREE.Mesh(geo('canb',()=>new THREE.PlaneGeometry(1,.1)),new THREE.MeshBasicMaterial({color:'#ff6a55',depthTest:false,side:THREE.DoubleSide}));m.renderOrder=8;L.scene.add(m);L.upd.push(()=>{m.visible=!k.dead&&!k.sil;if(!m.visible)return;m.position.set(k.p.x,k.p.y+2.28,k.p.z);m.quaternion.copy(cam.quaternion);m.scale.x=Math.max(.02,k.hp/k.hpMax)});return k}
function cesetKaldir(L,k,t=5){let u=t;const f=dt=>{if((u-=dt)<=0){k.sil=1;L.scene.remove(k.h.root);if(k.yerS)L.scene.remove(k.yerS);const i=L.ppl.indexOf(k);if(i>=0)L.ppl.splice(i,1);L.upd.splice(L.upd.indexOf(f),1)}};if(k.canM)k.canM.visible=false;L.upd.push(f)}
function arenaCik(){AG.birak();UI.kapa();git('sehir','arena',S.il)}
const arenaya=fn=>{UI.kapa();yukle('Arena',()=>{arenaKur();fn(G.L)})};

/* ---- idman: bitmeyen dalgalar ---- */
function idmanBas(){arenaya(L=>{L.mod='idman';L.dalga=0;L.kes=0;L.xp0=0;let bek=2.2,canli=[];UI.toast('İdman başlıyor. İstediğin an kapıdan ya da menüden çıkabilirsin',5);
  L.metin='Hazırlan';const dalga=()=>{const n=++L.dalga,ad=Math.min(1+(n>>1),IN.touch?4:6),l=S.lvl;canli=[];for(let i=0;i<ad;i++){const a=Math.PI+(i-(ad-1)/2)*.32,d=pick(DOVUSCU);canli.push(rakipKoy(L,{...d,ad:'İdmancı'},{x:Math.sin(a)*12.5,z:Math.cos(a)*12.5,hp:(42+l*8)*(1+n*.06),dmg:(5.5+l*1.05)*(1+n*.045),kos:4.9+Math.min(1.4,n*.06),blok:Math.min(.4,.04+n*.02)}))}for(const k of canli){k.state='saldir';k.sus=1}L.metin=`${n}. dalga · ${ad} rakip`;UI.toast(`${n}. dalga`);sfx('boru',.4);tension=1};
  L.onKill=k=>{L.kes++;const x=Math.round((4+S.lvl*.55)*(1+L.dalga*.05));L.xp0+=x;addXp(x);cesetKaldir(L,k);L.cosku=Math.min(1,L.cosku+.4);if(canli.every(q=>q.dead)){bek=3.2;L.alkis(.7);tension=0;P.hp=Math.min(maxHp(),P.hp+maxHp()*.2);L.metin='Soluklan, yenileri geliyor'}};
  L.upd.push(dt=>{if(L.bitti)return;if(bek>0&&(bek-=dt)<=0)dalga()});
  L.onDeath=()=>{L.bitti=1;tension=0;setTimeout(()=>{if(G.L!==L)return;UI.ac('İdman bitti',`<p class="buyuk">${L.dalga}. dalga<small> ${L.kes} rakip yendin</small></p><p>${L.xp0} tecrübe kazandın. İdmanda kimse ölmez, yaraların sarıldı.</p><div class="sec"><button class="go" data-a="y">Bir daha</button><button data-a="s">Şehre dön</button></div>`,{y:idmanBas,s:arenaCik},false)},1500)}})}

/* ---- turnuva ---- */
function turnuvaBas(t){const Q=TURNUVA[t];if(S.akce<Q.ucret)return UI.toast('Akçen yetmiyor');addAkce(-Q.ucret);const sira=[...DOVUSCU].sort(()=>Math.random()-.5).slice(0,4).concat(SAMPIYON[t]);
  arenaya(L=>{L.mod='turnuva';let r=0,bahis=0,oran=1,rakip=[];L.metin=Q.ad;
    const ozellik=r=>({hp:(118+t*108)*(1+r*.2)+S.lvl*6,dmg:(12.5+t*9.6)*(1+r*.11),kos:5.3+t*.3+r*.12,blok:Math.min(.6,.14+t*.09+r*.05),metin:1.8+t*.7+r*.15,elit:r===4||t>1});
    const guc=o=>o.hp*o.dmg*(1+o.blok)*1.15,sor=()=>{const d=sira[r],o=ozellik(r),p=sans(benGuc()*.5,guc(o)*(d.can||1)*(r===4&&t>1?1.35:1));oran=oranY(p);bahis=0;const pot=Math.round((260+t*520+S.nam*5)*(1+r*.35)/10)*10,pay=Math.round(p*100);L.pot=pot;tension=0;
      const b=[100,300,1000].filter(x=>x<=S.akce),A={yok:()=>basla()};b.forEach(x=>A['b'+x]=()=>{addAkce(-x);bahis=x;sfx('para');basla()});
      UI.ac(`${Q.ad}: ${TUR_AD[r]}`,`<p class="soz">Rakibin <b>${d.ad}</b>. Silahı ${({kilic:'kılıç',balta:'balta',mizrak:'mızrak',mec:'ince meç'})[d.silah]}.${r===4?' Kupanın şampiyonu o.':''}</p><ul class="ipu"><li><b>Rakibin canı</b>${Math.round(o.hp*(d.can||1))}</li><li><b>Vuruşu</b>${Math.round(o.dmg)}</li><li><b>Senin canın</b>${Math.round(P.hp)}/${maxHp()}</li><li><b>Tribünün bahsi</b>${akT(pot)}, %${pay} sana</li></ul><p>Kendine bahis oynarsan kazanınca paranın <b>${String(oran).replace('.',',')}</b> katını alırsın.</p><div class="sec"><button class="go" data-a="yok">Bahissiz dövüş</button>${b.map(x=>`<button data-a="b${x}">Kendime ${x} akçe</button>`).join('')}</div>`,A,false)};
    const basla=()=>{UI.kapa();const d=sira[r],o=ozellik(r);P.p.set(0,0,9);P.yaw=P.byaw=Math.PI;P.vx=P.vz=0;P.st=maxSt();rakip=[rakipKoy(L,d,{...o,x:0,z:-9})];if(r===4&&t>1)rakip.push(rakipKoy(L,{...pick(DOVUSCU),ad:'Çırağı'},{...o,hp:o.hp*.45,dmg:o.dmg*.7,elit:0,x:4,z:-10}));L.metin=`${TUR_AD[r]} · ${d.ad}`;UI.kart(d.ad,TUR_AD[r]);sfx('boru',.8);L.alkis(.8);for(const k of rakip){k.sersem=1.4;k.state='saldir';k.sus=1}tension=1};
    L.onKill=k=>{L.cosku=1;cesetKaldir(L,k,6);if(!rakip.every(q=>q.dead)||L.bitti)return;tension=0;L.alkis(1.2);addXp(16+t*14+r*7);const pay=Math.round(L.pot*.05),kz=bahis?Math.round(bahis*oran):0;addAkce(pay+kz);UI.toast(`Seyirci payı ${pay} akçe${kz?`, bahisten ${kz} akçe`:''}`,5);r++;P.hp=Math.min(maxHp(),P.hp+maxHp()*.25);
      setTimeout(()=>{if(G.L!==L||L.bitti)return;if(r<5)return sor();L.bitti=1;const ilk=S.turn<=t;S.turn=Math.max(S.turn,t+1);addAkce(Q.odul);addXp(90+t*90);namEkle(Q.nam);sfx('borazan',.6);UI.ac(`${Q.ad} senin`,`<p class="buyuk">${akT(Q.odul)}<small> · +${Q.nam} nam</small></p><p class="soz">Tribünler adını haykırıyor: ${esc(S.alias)}! ${ilk&&TURNUVA[t+1]?`Artık ${TURNUVA[t+1].ad.toLocaleLowerCase('tr')} için de adın geçiyor.`:''}</p><p>Unvanın: <b>${NAM[namKat()][1]}</b> (${S.nam} nam)</p><div class="sec"><button class="go" data-a="s">Şehre dön</button></div>`,{s:arenaCik},false)},2600)};
    L.onDeath=()=>{L.bitti=1;tension=0;L.alkis(.5);setTimeout(()=>{if(G.L!==L)return;const n=r*4;if(n)namEkle(n);UI.ac('Turnuvadan elendin',`<p class="soz">${TUR_AD[r]} dövüşünde yere serildin. Hekimler seni kaldırdı, ölmedin.</p><p>${bahis?`${bahis} akçelik bahsin yandı. `:''}${n?`${n} nam kazandın. `:''}İdmanda güçlenip yeniden dene.</p><div class="sec"><button class="go" data-a="s">Şehre dön</button><button data-a="i">İdmana geç</button></div>`,{s:arenaCik,i:idmanBas},false)},1700)};
    setTimeout(()=>{if(G.L===L)sor()},900)})}

/* ---- başkalarının dövüşüne bahis ---- */
function bahisBas(){arenaya(L=>{L.mod='bahis';L.izle=1;P.h.root.visible=false;L.metin='Bahis';
  const kr=()=>{const A=L.izA,B=L.izB,mx=A?(A.p.x+B.p.x)/2:0,mz=A?(A.p.z+B.p.z)/2:0,u=G.t*.12;L.kx=lerp(L.kx??0,mx,.05);L.kz=lerp(L.kz??0,mz,.05);cam.position.set(L.kx+Math.cos(u)*9.5,4.4,L.kz+Math.sin(u)*9.5);const r=Math.hypot(cam.position.x,cam.position.z);if(r>14.6){cam.position.x*=14.6/r;cam.position.z*=14.6/r}cam.lookAt(L.kx,1,L.kz);const f=innerHeight>innerWidth?72:52;if(cam.fov!==f){cam.fov=f;cam.updateProjectionMatrix()}};L.kam=kr;
  const mac=()=>{for(const k of[L.izA,L.izB])if(k&&!k.sil){k.sil=1;L.scene.remove(k.h.root);if(k.yerS)L.scene.remove(k.yerS)}L.ppl.length=0;const[a,b]=[...DOVUSCU].sort(()=>Math.random()-.5),q=()=>({hp:rand(150,250),dmg:rand(15,24),kos:rand(4.9,5.8),blok:rand(.05,.35)}),oa=q(),ob=q(),gu=(o,d)=>o.hp*(d.can||1)*o.dmg*(1+o.blok)*({mizrak:1.15,balta:1.08,mec:1.04}[d.silah]||1),p=sans(gu(oa,a),gu(ob,b)),A=L.izA=rakipKoy(L,a,{...oa,x:-6,z:0,yaw:Math.PI/2}),B=L.izB=rakipKoy(L,b,{...ob,x:6,z:0,yaw:-Math.PI/2});A.canM.material.map;let kime=null,m=0,bas=0;
    for(const[k,T]of[[A,B],[B,A]]){k.kor=1;k.ozel=dt=>{if(k.sersem>0){k.sersem-=dt;k.v=0;return k.son(dt)}if(bas&&!T.dead){k.state='saldir';dovus(k,T,dt,d=>{T.state='saldir';T.hit(d,'kilic')},true)}else{k.state='patrol';k.v=0}k.son(dt);k.sp.visible=false}}
    L.onKill=k=>{const w=k===A?B:A;L.alkis(1.2);tension=0;const kz=kime===w?Math.round(m*oranY(w===A?p:1-p)):0;setTimeout(()=>{if(G.L!==L)return;if(kz){addAkce(kz);sfx('para')}UI.ac(`${w.ad} kazandı`,`<p class="buyuk">${kime?kz?`+${akT(kz-m)}`:`−${akT(m)}`:'Bahis oynamadın'}</p><div class="sec"><button class="go" data-a="y">Sıradaki dövüş</button><button data-a="s">Şehre dön</button></div>`,{y:()=>{UI.kapa();mac()},s:arenaCik},false)},2300)};
    const kart=(k,d,o,p)=>`<li><b>${d.ad}</b>can ${k.hpMax}, vuruş ${Math.round(o.dmg)}, ${String(oranY(p)).replace('.',',')} kat</li>`,go=(k,x)=>()=>{if(x){addAkce(-x);sfx('para')}kime=k;m=x;UI.kapa();bas=1;sfx('boru',.7);L.alkis(.8);tension=1;L.metin=x?`${k.ad} üstüne ${x} akçe`:`${a.ad} ile ${b.ad}`},pr=[50,200,800].filter(x=>x<=S.akce),act={izle:go(null,0),s:arenaCik};for(const x of pr){act['a'+x]=go(A,x);act['b'+x]=go(B,x)}
    UI.ac('Bahis',`<p>Tribün iki dövüşçüye de para yatırıyor. Sen kime oynarsın?</p><ul class="ipu">${kart(A,a,oa,p)}${kart(B,b,ob,1-p)}</ul>${pr.length?[[a,'a'],[b,'b']].map(([d,h])=>`<h3>${d.ad}</h3><div class="row">${pr.map(x=>`<button data-a="${h}${x}">${x} akçe</button>`).join('')}</div>`).join(''):'<p>Bahis için en az 50 akçe gerek.</p>'}<div class="sec"><button data-a="izle">Bahissiz izle</button><button data-a="s">Şehre dön</button></div>`,act,false)};
  setTimeout(()=>{if(G.L===L)mac()},700)})}

/* ---- kuşatma ve şehirler ---- */
const ilAd=id=>id?BOLUM.find(b=>b.id===id)?.sehir||'Payitaht':'Payitaht';
function sehreGit(id){UI.kapa();git('sehir','saray',id)}
function kusatSor(M){const v=(a,b)=>`<li><b>${a}</b>${b}</li>`;UI.ac(`${M.sehir} kuşatması`,`<p class="soz">Şafak vakti ordunla surların önündesin. 15 dakikan var.</p><ol class="adim"><li>Kapıyı koçbaşıyla kır, çatlak suru yık ya da tünel kazıp içeri çık.</li><li>İç kaleye gir, hükümdarı öldür ya da bayılt.</li><li>Sarayın önündeki direğe sancağı dik.</li></ol><ul class="ipu">${v('Kendi askerin',S.asker||'Yok')}${v('Gönüllüler',`${gonullu()} kişi, namınla artar`)}${v('Koçbaşı',S.kocbasi?'Hazır':'Yok. Kışladan ya da demirciden alırsın')}${v('Kazma ve kürek',S.lagim?`Hazır, ${S.direk} direk`:'Yok')}${v('Ganimet','Şehir senin olur, vergi toplarsın')}</ul><div class="sec"><button class="go" data-a="b">Kuşatmayı başlat</button><button data-a="g">Geri dön</button></div>`,{b:()=>{UI.kapa();baslat(M,false,S.asker,1)},g:()=>{UI.kapa();dosya(M)}},false)}
Object.assign(UI,{
  arena(){const k=namKat(),s=NAM[k+1],A={id:idmanBas,ba:bahisBas,onl:()=>this.online()};TURNUVA.forEach((q,i)=>A['t'+i]=()=>turnuvaBas(i));
    this.ac('Arena',`<p>Unvanın <b>${NAM[k][1]}</b>, ${S.nam} nam.${s?` ${s[1]} olmak için ${s[0]-S.nam} nam daha gerek.`:''}</p><h3>Turnuva</h3><p class="kucuk">Beş rakip üst üste. Aralarda yaralarının azı iyileşir. Yenilirsen elenirsin ama ölmezsin.</p>${this.mal(TURNUVA.map((q,i)=>({ad:q.ad,ne:S.nam<q.min?`${q.min} nam ister`:`Ödül ${akT(q.odul)}, ${q.nam} nam${S.turn>i?' · kazandın':''}`,b:[['t'+i,akT(q.ucret),S.nam<q.min||S.akce<q.ucret]]})))}<h3>İdman</h3>${this.mal([{ad:'İdman dövüşü',ne:'Bitmeyen dalgalar, seviyene göre rakipler. Tecrübe kazandırır',b:[['id','Bedava']]}])}${!S.online?'':'<h3>Arkadaşınla</h3>'+this.mal([{ad:'Online düello',ne:AG.hal==='var'&&AG.canlar().length?`Şu an ${AG.canlar().length} arkadaşın oyunda`:'Bağlantıyı açan arkadaşınla teke tek dövüş',b:[['onl','Bak']]}])}<h3>Bahis</h3>${this.mal([{ad:'Dövüş izle',ne:'İki dövüşçüden birine para yatır',b:[['ba','İzle']]}])}`,A)}});
