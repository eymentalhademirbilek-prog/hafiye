/* Kışla, askerler, emirler, padişahı kaçırma ve ceset arabası */
const KISLA=[null,
  {ad:'Acemi ocağı',f:400,n:2,hp:95,d:13,ucret:35,out:[{coat:'#7a5a34',coat2:'#5a3d22',pants:ak,belt:'#c5301e',hat:'takke',hatC:'#c5301e',silah:'mizrak'}]},
  {ad:'Azap ocağı',f:900,n:4,hp:120,d:16,ucret:50,out:[{coat:'#157f86',coat2:ak,pants:ak,belt:'#c5301e',hat:'sarik',hatC:ak,silah:'mizrak'},{coat:'#157f86',coat2:ak,pants:ak,belt:'#c5301e',hat:'sarik',hatC:ak,silah:'yay'}]},
  {ad:'Yeniçeri ortası',f:1800,n:6,hp:150,d:20,ucret:70,out:[{coat:'#c5301e',coat2:altin,pants:'#16317f',hat:'bork',hatC:ak,silah:'kilic'},{coat:'#c5301e',coat2:altin,pants:'#16317f',hat:'bork',hatC:ak,silah:'mizrak'},{coat:'#c5301e',coat2:altin,pants:'#16317f',hat:'bork',hatC:ak,silah:'yay'}]},
  {ad:'Serdengeçti bölüğü',f:3200,n:8,hp:185,d:25,ucret:95,out:[{coat:'#16317f',coat2:altin,nokta:altin,pants:'#c5301e',hat:'migfer',hatC:'#aab5bb',capraz:altin,silah:'kilic'},{coat:'#16317f',coat2:altin,pants:'#c5301e',hat:'migfer',hatC:'#aab5bb',silah:'balta'},{coat:'#16317f',coat2:altin,pants:'#c5301e',hat:'bork',hatC:ak,silah:'yay'}]},
  {ad:'Solak muhafızları',f:5200,n:10,hp:230,d:31,ucret:130,out:[{coat:'#157a55',coat2:altin,nokta:altin,pelerin:'#c5301e',pants:'#16317f',hat:'migfer',hatC:'#e8bd55',capraz:altin,silah:'kilic'},{coat:'#157a55',coat2:altin,nokta:altin,pants:'#16317f',hat:'migfer',hatC:'#e8bd55',silah:'mizrak'},{coat:'#157a55',coat2:altin,pants:'#16317f',hat:'bork',hatC:ak,silah:'yay'}]}];
const CARABA=[null,{ad:'El arabası',f:350,n:8},{ad:'Kağnı',f:950,n:20}];
const CDEGER={er:18,yakin:36,kumandan:80,atli:30,ases:18},cesetPara=g=>Math.round((CDEGER[g.role]||18)*(g.elit&&g.role==='er'?1.9:1));
const EMIR={takip:['Beni takip et','Askerler arkana diziliyor'],saldir:['Saldır','Hücum!'],geri:['Geri çekil','Askerler atının yanına çekiliyor'],ceset:['Cesetleri götür','Askerler cesetleri topluyor'],koc:['Koçbaşını sür','Askerler koçbaşına yapışıyor']};
/* kuşatmaya payitahttan katılan gönüllüler: namın arttıkça çoğalır */
const gonullu=()=>Math.min(IN.touch?6:9,5+namKat());

/* ---- iki tarafın da kullandığı dövüş ---- */
function dovus(k,T,dt,vur,bizim){
  const L=k.L,dx=T.p.x-k.p.x,dz=T.p.z-k.p.z,d=Math.hypot(dx,dz),dy=Math.abs(T.p.y-k.p.y),A=Math.atan2(dx,dz);k.cd-=dt;
  if(k.atkT>0){const b=k.atkT;k.atkT+=dt*1.9;k.v=0;if(b<.42){k.don(A,dt*9);if(!k.sabit&&d>1.5&&dy<1.6){const m=Math.min(k.kos*1.2*dt,d-1.4);k.p.x+=Math.sin(k.yaw)*m;k.p.z+=Math.cos(k.yaw)*m;push(L,k.p,.3,1.6,.5);k.v=k.kos}}if(b<.42&&k.atkT>=.42&&d<k.menz+.4&&dy<1.6){T.darbe={sahip:k,tur:k.out.silah,x:Math.sin(k.yaw),z:Math.cos(k.yaw),g:2.7,h:T.p.y+1.25,t:G.t};vur(k.dmg*rand(.85,1.15))}if(k.atkT>=1)k.atkT=0;return}
  if(k.menzilli&&d>3.5&&d<34&&LOS(L,k.p.x,k.p.y+1.5,k.p.z,T.p.x,T.p.y+1.3,T.p.z)){k.v=0;k.don(A,dt*7);if(k.cd<=0){k.cd=rand(2.1,3.2);const o=new THREE.Vector3(k.p.x,k.p.y+1.45,k.p.z),t=d/34,s=.015+d*.002,v=new THREE.Vector3(T.p.x-o.x,T.p.y+1.15+t*t*4-o.y,T.p.z-o.z).normalize();v.x+=rand(-s,s);v.y+=rand(-s,s)*.5;v.z+=rand(-s,s);ok(o.addScaledVector(v,.8),v.multiplyScalar(34),bizim,k.dmg*1.1,k.out.silah==='tufek');sfxYer('ok',k.p.x,k.p.z,34)}return}
  if(d>k.menz*.85||dy>1.6){if(!k.sabit)k.git(T.p.x,T.p.z,k.kos,dt);else k.v=0}else{k.v=0;k.don(A,dt*8);if(k.cd<=0){k.atkT=.01;k.cd=rand(.8,1.5)*(1-(k.hiz2||0));sfxYer('savur',k.p.x,k.p.z,20)}}}

/* düşman muhafız: askerlerini görürse onlarla dövüşür */
function dostaBak(g,dt){
  const L=g.L;if(g.role==='ruler'||g.tutsak)return false;
  if((g.dtk=(g.dtk||Math.random()*.3)-dt)<=0){g.dtk=.35;g.dh=null;const sav=g.state==='saldir'||L.alarm;let m=1e9;for(const a of L.dost){if(a.dead||a.tirman||L.bitti)continue;const d=Math.hypot(a.p.x-g.p.x,a.p.z-g.p.z);if(d>=m)continue;const r=(sav?g.sabit?30:20:(a.cok?7.5:15)*(g.sabit?.9:1));if(d>r||!sav&&d>2.2&&Math.abs(angDiff(Math.atan2(a.p.x-g.p.x,a.p.z-g.p.z),g.yaw))>1.05)continue;if(Math.abs(a.p.y-g.p.y)>2&&!g.menzilli)continue;if(!LOS(L,g.p.x,g.p.y+1.6,g.p.z,a.p.x,a.p.y+1.2,a.p.z))continue;m=d;g.dh=a}if(g.dh&&g.see&&g.dist<m-1)g.dh=null}
  const a=g.dh;if(!a||a.dead)return false;if(g.state!=='saldir'){g.sus=1;L.fark(g,'Askerlerin görüldü')}
  dovus(g,a,dt,d=>askerVur(a,d),false);return true}
function askerVur(a,d){if(a.dead)return;a.hp-=d;darbeIz(a,'asker',a.hp<=0);puffs(a.p);sfxYer('vur',a.p.x,a.p.z,26);if(!(G.t-(a.sonS??-9)<1.2)){a.sersem=.25;a.sonS=G.t}if(a.hp<=0){const L=a.L;a.dead=true;a.dT=0;a.sp.visible=false;if(a.yuk)askerBirak(a);ragBas(a,'asker');if(a.kd)return a.kd(a);if(!a.gon)S.asker=Math.max(0,S.asker-1);save();UI.toast(`Bir askerin düştü. Kalan: ${L.dost.filter(q=>!q.dead).length}`);UI.emirCiz()}}
/* sırtındaki çuvalı yere bırakır */
function askerBirak(k){const b=k.yuk;k.yuk=null;if(k.cm){k.cm.parent?.remove(k.cm);k.cm=null}if(!b)return;b.sakli=0;b.alan=null;b.p.set(k.p.x,k.p.y,k.p.z);if(!b.cuval){b.cuval=cuvalMesh();k.L.scene.add(b.cuval)}b.cuval.position.copy(b.p);b.cuval.rotation.y=k.yaw+1.57;b.cuval.visible=true;b.h.root.visible=false}

/* görevde asker birliği */
function birlikKur(L,n,gn=0){
  const Q=KISLA[birlikTur()]||(gn?KISLA[2]:0),n0=n;n+=gn;L.dost=[];L.emir='takip';L.asker0=S.asker;L.cesN=0;L.cesV=0;if(!Q)return;
  for(let i=0;i<n;i++){const go=i>=n0,q=go?KISLA[Math.max(2,Math.min(4,S.kisla))]:Q;const k=new Kisi(L,{role:'asker',gon:go,out:q.out[i%q.out.length],yol:[[(i%2?1:-1)*(3+(i%8>>2)*1.4)-2.5,KZ+68+(i%4)*1.5+(i>>3)*4,Math.PI]],hpMax:q.hp,dmg:q.d,kos:6,kor:1,sira:i});L.ppl.splice(L.ppl.indexOf(k),1);L.dost.push(k);k.ozel=dt=>askerBeyin(k,dt)}
  L.dostTirman=(r,t)=>{if(L.emir!=='takip')return;let i=0;for(const k of L.dost){if(k.dead||k.yuk)continue;const yan=r.nx?(k.p.x-r.x)*r.nx:(k.p.z-r.z)*r.nz;if(yan*t>0||Math.hypot(k.p.x-r.x,k.p.z-r.z)>50)continue;k.tirman={r,t,n:.4+i++*1.1,ev:0,s:0}}if(i)UI.toast('Askerlerin iple peşinden geliyor')};
  L.upd.push(dt=>{for(const k of L.dost)if(k.gizle!==2)k.update(dt);const a=L.dost;for(let i=0;i<a.length;i++)for(let j=0;j<i;j++){const g=a[i],h=a[j];if(g.dead||h.dead||g.tirman||h.tirman)continue;const x=g.p.x-h.p.x,z=g.p.z-h.p.z,d=Math.hypot(x,z);if(d<.8&&d>.01){g.p.x+=x/d*dt*1.6;g.p.z+=z/d*dt*1.6;h.p.x-=x/d*dt*1.6;h.p.z-=z/d*dt*1.6}}})}
function emirVer(e){const L=G.L;if(L?.city||!L?.dost?.some(k=>!k.dead)||!EMIR[e]||L.bitti)return;if(e==='koc'&&!L.ram)return UI.toast('Koçbaşın yok. Kışladan ya da demirciden al');L.emir=e;L.topT=0;for(const k of L.dost){k.hd=null;k.ht=0;if(k.is_){k.is_.alan=null;k.is_=null}if(e!=='takip')if(k.tirman?.ev===0)k.tirman=null;if(e!=='ceset'&&k.yuk&&!k.yuk.esir)askerBirak(k)}sfx(e==='saldir'?'borazan':'duduk',.35);if(e==='saldir')P.gurle(12);UI.toast(EMIR[e][1]);UI.emirCiz()}
const ulasir=(L,k,x,z)=>{const f=L.field(x,z),i=clamp(Math.floor(k.p.x-L.b.x0),0,L.nx-1),j=clamp(Math.floor(k.p.z-L.b.z0),0,L.nz-1);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(f[i+a+(j+b)*L.nx]<65000)return true;return false};
function askerBeyin(k,dt){
  const L=k.L;k.cok=0;if(k.sersem>0){k.sersem-=dt;k.v=0;return k.son(dt)}
  if(k.tirman)return k.tirman.tun?askerTunel(k,dt):askerTirman(k,dt);
  const E=L.bitti||L.magara&&L.emir==='ceset'?'takip':L.emir;
  if((k.ht-=dt)<=0||!(k.ht>-9)){k.ht=.35;k.hd=null;const R=k.yuk?0:E==='saldir'?42:E==='takip'?17:E==='ceset'?8:4;let m=R;for(const g of L.ppl){if(g.dead||g.role==='halk'||g.role==='ruler'||g.uyku>0&&E!=='saldir')continue;if(g.p.y>2&&!k.menzilli)continue;if(E!=='saldir'&&g.state!=='saldir')continue;const d=Math.hypot(g.p.x-k.p.x,g.p.z-k.p.z)+(g.p.y>2?14:0);if(d<m&&(d<14?LOS(L,k.p.x,1.5,k.p.z,g.p.x,g.p.y+1.4,g.p.z)||E==='saldir':E==='saldir')){if(g.p.y>2&&!LOS(L,k.p.x,1.5,k.p.z,g.p.x,g.p.y+1.4,g.p.z))continue;m=d;k.hd=g}}if(k.hd&&!k.menzilli&&!ulasir(L,k,k.hd.p.x,k.hd.p.z))k.hd=null}
  k.state=k.hd?'saldir':'patrol';k.sus=0;
  if(askerKoc(k,dt)){k.son(dt);k.sp.visible=false;return}
  if(k.hd&&!k.hd.dead){const T=k.hd;dovus(k,T,dt,d=>T.hit(d,'asker'),true)}
  else if(k.yuk)askerTasi(k,dt);
  else if(E==='ceset')askerTopla(k,dt);
  else if(E==='geri'&&L.geriYer){if(k.git(L.geriYer[0]+(k.sira%3-1)*1.4,L.geriYer[1]+(k.sira/3|0)*1.4,5,dt))k.don(Math.PI,dt*3)}
  else if(E==='geri'){if(k.git(-7+(k.sira%5)*1.5,KZ+61+(k.sira/5|0)*1.6,5.6,dt))k.don(Math.PI,dt*3);kapiAcar(k)}
  else if(E==='saldir'&&L.kral&&!L.kral.dead&&!L.magara){const q=L.kral.p,d=Math.hypot(q.x-k.p.x,q.z-k.p.z);if(d>5+k.sira*.4)k.git(q.x,q.z,4.4,dt);else{k.v=0;k.don(Math.atan2(q.x-k.p.x,q.z-k.p.z),dt*3)}kapiAcar(k)}
  else{const s=Math.sin(P.byaw??P.yaw),c=Math.cos(P.byaw??P.yaw),r=1.7+(k.sira>>1)*1.35,y=(k.sira%2?1:-1)*(.8+(P.ride?.7:0)),x=P.p.x-s*r-c*y,z=P.p.z-c*r+s*y,d=Math.hypot(x-k.p.x,z-k.p.z),D=Math.hypot(P.p.x-k.p.x,P.p.z-k.p.z);k.cok=P.egik()&&D<14?1:0;
    if(P.p.y>3||P.climb||L.yer)k.v=0;else if(d>1.1||k.v>.5&&d>.45){const v=k.cok?Math.max(2.4,d*.7):d>8?6.6:d>2.6?Math.max(3.9,P.sp*1.05):2.2;if(D>7)k.git(P.p.x,P.p.z,Math.min(v,7.4),dt);else k.git(x,z,Math.min(v,7.4),dt)}else{k.v=0;k.don(P.byaw??P.yaw,dt*2)}}
  k.son(dt);k.sp.visible=false}
/* kapalı kapının iç yanındaysa açar */
function kapiAcar(k){const L=k.L;if(L.kapi.kirik||L.kapi.kr||L.disari(k.p))return;if(k.p.z>KZ-9&&Math.abs(k.p.x)<6)surguKir(L,'Askerler kapının sürgüsünü içeriden kırıyor')}
function askerTasi(k,dt){
  const L=k.L,b=k.yuk;let x,z,ne;if(b.esir){x=L.at.pos.x+1.9;z=L.at.pos.z;ne='at'}else if(L.cAraba&&L.cesN<L.cAraba.n){x=L.cAraba.x-2.1;z=L.cAraba.z;ne='araba'}else{const s=k.sh??=L.saman.filter(q=>q[2]>=1).sort((u,v)=>Math.hypot(u[0]-k.p.x,u[1]-k.p.z)-Math.hypot(v[0]-k.p.x,v[1]-k.p.z))[0];[x,z]=s;ne='saman'}
  if(ne!=='saman'&&!ulasir(L,k,x,z)){k.git(0,KZ-4,3.4,dt);kapiAcar(k);return}
  if(Math.hypot(x-k.p.x,z-k.p.z)>1.5&&!k.git(x,z,3.4,dt))return;
  k.yuk=null;k.sh=null;k.cm?.parent?.remove(k.cm);k.cm=null;k.v=0;
  if(ne==='at')esirAta(L);else if(ne==='araba')arabaKoy(L,b);else{b.sakli=1;b.p.set(x,0,z);if(b.cuval)b.cuval.visible=false;sfxYer('saman',x,z,20)}}
function askerTopla(k,dt){
  const L=k.L;let b=k.is_;if(!b||b.sakli||b===P.yuk||b.alan!==k){b=null;let m=1e9;for(const g of L.ppl){if(!g.dead||g.sakli||g.alan&&!g.alan.dead||g===P.yuk||g.p.y>2)continue;const d=Math.hypot(g.p.x-k.p.x,g.p.z-k.p.z)-(g.esir?500:0);if(d<m){m=d;b=g}}k.is_=b;if(b)b.alan=k;k.ct=0}
  if(!b){k.v=0;k.diz=0;if(!L.dost.some(q=>!q.dead&&(q.yuk||q.is_))&&!L.topT){L.topT=1;L.emir='takip';UI.toast('Toplanacak ceset kalmadı. Askerler sana dönüyor');UI.emirCiz()}return}
  if(!ulasir(L,k,b.p.x,b.p.z)){k.git(0,KZ-4,4,dt);kapiAcar(k);return}
  if(Math.hypot(b.p.x-k.p.x,b.p.z-k.p.z)>1.3)return void k.git(b.p.x,b.p.z,4.4,dt);
  k.v=0;k.diz=1;k.ct+=dt;if(k.ct>1.6){k.diz=0;k.is_=null;b.sakli=1;b.h.root.visible=false;if(b.cuval)b.cuval.visible=false;k.yuk=b;const m=k.cm=cuvalMesh();m.scale.setScalar(.82);m.position.set(-.2,.47,-.02);m.rotation.set(.12,.18,0);k.h.P.torso.add(m);sfxYer('kumas',k.p.x,k.p.z,18)}}
/* ipten sırayla geçerler */
function askerTirman(k,dt){
  const q=k.tirman,r=q.r,t=q.t,A=r.half+.55,ax=r.x-r.nx*t*A,az=r.z-r.nz*t*A,bx=r.x+r.nx*t*A,bz=r.z+r.nz*t*A;q.s+=dt;k.state='patrol';
  if(q.ev===0){if((q.n-=dt)>0){k.v=0;return k.son(dt)}if(Math.hypot(ax-k.p.x,az-k.p.z)<1||k.git(ax,az,5.4,dt)){q.ev=1;q.s=0;q.y=k.p.y}else if(q.s>26)k.tirman=null;k.son(dt);k.sp.visible=false;return}
  const s=q.ev===1?q.s/(r.H*.42):q.ev===2?q.s/1.2:q.s/1.5,u=Math.min(1,s);if(q.ev===1){k.p.set(ax,u*r.H,az);k.yaw=Math.atan2(r.nx*t,r.nz*t)}else if(q.ev===2)k.p.set(lerp(ax,bx,u),r.H+.05,lerp(az,bz,u));else k.p.set(bx,(1-u)*r.H,bz);
  k.y=k.p.y;k.yakin();anim(k.h,q.ev===2?{speed:2,y:k.p.y}:{climb:1,y:k.p.y},dt);k.pose();if(u>=1){q.ev++;q.s=0;if(q.ev>3){k.tirman=null;k.p.y=k.y=0}}}

/* ---- ceset arabası ---- */
function arabaKoy(L,b){b.sakli=1;b.h.root.visible=false;if(!b.cuval){b.cuval=cuvalMesh();L.scene.add(b.cuval)}const i=L.cesN++,m=b.cuval;m.visible=true;m.scale.setScalar(.8);m.rotation.set(0,(i%2?.15:-.15),0);m.position.set(L.cAraba.x+(i%2?.36:-.36),1.05+(i/6|0)*.3,L.cAraba.z+((i%6>>1)-1)*.8);b.p.set(m.position.x,0,m.position.z);L.cesV+=cesetPara(b);sfxYer('dusus',L.cAraba.x,L.cAraba.z,26);UI.toast(`Arabada ${L.cesN} ceset var${L.cesN>=L.cAraba.n?', araba doldu':''}`)}
/* görev bitince arabadakiler payitahta gelir */
function arabaTeslim(L){if(!L.cesN)return;S.ceset.n+=L.cesN;S.ceset.v+=L.cesV}

/* ---- padişahı kaçırma ---- */
function esirAl(L,k,uz){k.esir=1;k.dead=true;k.dT=1;k.uyku=0;k.tutsak=0;k.bulundu=1;k.sp.visible=false;if(k.cone)k.cone.visible=false;k.p.y=k.y=0;k.h.root.visible=false;k.cuval=cuvalMesh();k.cuval.position.copy(k.p);L.scene.add(k.cuval);L.esir=k;addXp(60);sfx('iyi');UI.kart(`${k.L.M.ad} ${uz?'yakalandı':'elinde'}`,uz?`${uz} hükümdarı bayılttı`:'Diri götürürsen çok daha fazla akçe alırsın');if(uz)return;
  for(const q of L.ppl)if(!q.dead&&q!==k&&!(q.uyku>0)&&q.role!=='halk'&&Math.hypot(q.p.x-k.p.x,q.p.z-k.p.z)<11&&LOS(L,q.p.x,1.5,q.p.z,k.p.x,1.2,k.p.z)){L.fark(q,'Kaçırırken görüldün');break}}
function esirAta(L){const k=L.esir;if(!k||L.esirAtta)return;L.esirAtta=1;k.sakli=1;const m=k.cuval;m.visible=true;m.scale.setScalar(.8);L.scene.remove(m);L.at.g.root.add(m);m.position.set(0,1.45,-.62);m.rotation.set(0,Math.PI/2,0);sfx('kumas');UI.toast(P.ride===L.at?'Hükümdar atında':'Hükümdar atına bağlandı. Bin ve kaç')}

/* ---- payitahttaki kışla ---- */
function kislaKoy(L){
  const s=L.s,g=L.g,X=34,Z=95,n=S.kisla,w='#d9cba8',c='#8a4a34';L.marks.push({x:12,y:3.2,z:90,ad:'Kışla',ne:'yer'});
  if(!n){for(let x=13;x<=55;x+=6)for(const z of[84,104]){s.cyl('#6b4423',x,.6,z,.07,.08,1.2);if(x<55)s.box('#8a6238',x+3,.8,z,6,.08,.06)}for(let z=84;z<=104;z+=5){s.cyl('#6b4423',55,.6,z,.07,.08,1.2)}s.box('#9a8a6a',34,.04,94,42,.06,20);for(let i=0;i<5;i++)s.box('#8a5a2e',30+i*.3,.25+i*.12,97,.25,.2,4);s.sph('#9a978c',40,.4,98,1.3,{ky:.6,n:7});L.label('Kışla arsası',14,3,90,1.3)}
  else{const H=3.6+n*.35;s.box('#b8a684',34,.04,94,44,.06,22);
    /* koğuş */L.box(w,X-13,X+19,Z+2,Z+9,0,H);s.gable(c,X+3,H,Z+5.5,8.6,3.2,33.4,Math.PI/2);for(let i=0;i<8;i++){const x=X-11+i*4;if(i===3){s.box('#4a2c16',x,1.3,Z+1.95,1.7,2.6,.12);s.box('#e8bd55',x,2.75,Z+1.93,2,.16,.1)}else{s.box('#22303f',x,H*.55,Z+1.96,1,1.3,.08);g.box('#ffc66b',x,H*.55,Z+1.93,1,1.3,.05);s.box('#6b4423',x,H*.55-.78,Z+1.9,1.3,.12,.2)}}
    /* avlu duvarı ve kapı */for(const[a,b,q,r]of[[11,55,83.6,84],[54.6,55,84,97]])L.box(w,a,b,q,r,0,1.5);for(const z of[86.6,93.4]){s.cyl(w,11,1.8,z,.6,.7,3.6,{n:10});s.dome('#5d7f8a',11,3.6,z,.7);L.solid(11,z,1.2,1.2,3)}L.box(w,10.8,11.2,83.8,86,0,1.5);L.box(w,10.8,11.2,94,97,0,1.5);s.box('#6b4423',11,3.5,90,.3,.35,7);
    prop.bayrak(s,X-9,H+2.4,Z+5.5,['#c5301e',ak,'daire'],3);if(n>=3){for(const k of[-13,19]){s.cyl(w,X+k,H/2+1.2,Z+3,1.5,1.7,H+2.4,{n:12});s.cone('#5d7f8a',X+k,H+3.9,Z+3,2,3,{n:12});L.solid(X+k,Z+3,3,3,H)}}if(n>=5){s.dome('#e8bd55',X+3,H+2.6,Z+5.5,1.6)}
    /* talim yeri */for(let i=0;i<3;i++){const x=46+i*2.6,z=87;s.cyl('#5a3d22',x,.8,z,.07,.08,1.6);s.cyl('#d2a944',x,1.35,z,.26,.22,.8,{n:8});s.sph('#c9a86c',x,1.95,z,.17);s.box('#5a3d22',x,1.5,z,1.3,.08,.08);L.solid(x,z,.6,.6,2)}for(const x of[18,21]){s.cyl('#d2a944',x,1.3,85.4,.7,.7,.25,{rx:Math.PI/2,n:14});s.cyl(ak,x,1.3,85.55,.45,.45,.04,{rx:Math.PI/2,n:14});s.cyl('#c5301e',x,1.3,85.58,.2,.2,.04,{rx:Math.PI/2,n:10});L.solid(x,85.4,1.4,.5,2)}for(let i=0;i<4;i++)s.cyl('#6b4423',38+i*.4,1.1,96.7,.02,.02,2.2,{rx:.12,n:5});prop.mesale(s,g,X,2.4,Z+1.8);L.lamp(X,Z-1,7);L.lamp(13,90,5);L.label(`Kışla · ${KISLA[n].ad}`,11,4.9,90,1.3)}
  if(S.cesetAraba){prop.araba(s,16,88,.2);L.solid(16,88,2.2,3.4,1.4);const m=Math.min(6,S.ceset.n);for(let i=0;i<m;i++){const q=cuvalMesh();q.scale.setScalar(.8);q.position.set(16+(i%2?.36:-.36),1.05,88+((i>>1)-1)*.8);L.scene.add(q);(L.cesetM||=[]).push(q)}}
  L.int(13,90.2,3.4,n?'Kışlayı yönet':'Kışla kur',()=>UI.kisla());L.int(18.6,88,2.4,'Cesetleri sat',()=>UI.cesetSat(),{c:()=>S.cesetAraba>0})}
/* talim yapan askerler: L.finish sonrası */
function kislaHalk(L){const Q=KISLA[S.kisla];if(!Q)return;const n=Math.min(S.asker,IN.touch?5:8);for(let i=0;i<n;i++){const u=i<3?[46+i*2.6,88.8,Math.PI]:i<5?[18+(i-3)*3,92.4,Math.PI]:[24+(i-5)*2.4,95.4,Math.PI];const k=new Kisi(L,{role:'halk',kor:1,gormez:1,duz:1,yol:[u],out:Q.out[i<3?0:i<5?Q.out.length-1:i%Q.out.length]});if(i<3){let t=rand(0,1);k.ozel=dt=>{t+=dt*(L.gece?0:.55);k.v=0;anim(k.h,{atk:t%1<.55?t%1/.55:0,sapla:k.sapla,weapon:1,combat:1},dt);k.h.root.visible=Math.hypot(k.p.x-cam.position.x,k.p.z-cam.position.z)<90}}}}
Object.assign(UI,{
  kisla(){const n=S.kisla,Q=KISLA[n],ucret=Q?Math.round(Q.ucret*(giyer('bey')?.8:1)):0,U=KISLA[n+1],C=CARABA[S.cesetAraba+1],r=[];
    if(U)r.push({ad:n?`${n+1}. seviye: ${U.ad}`:U.ad,ne:`${U.n} asker. Her birinin canı ${U.hp}, vuruşu ${U.d}`,b:[['yap',akT(U.f)]]});
    if(Q)r.push({ad:'Asker yaz',ne:`${S.asker}/${Math.max(Q.n,orduSinir())} asker hazır`,b:[['yaz',S.asker>=orduSinir()?'Dolu':akT(ucret),S.asker>=orduSinir()]]});
    if(C)r.push({ad:C.ad,ne:`Ceset arabası, ${C.n} ceset taşır. Göreve seninle gelir`,b:[['ar',akT(C.f)]]});
    const al=aletMal(this,()=>this.kisla());this.ac(Q?`Kışla: ${Q.ad}`:'Kışla',`<p>${Q?'Göreve çıkarken “Askerlerle baskın” seç. Düşen asker geri gelmez, yenisini yazman gerekir. Kaleyi büsbütün almak için “Kaleyi kuşat”ı seç; gönüllüler de gelir.':'Kışla kurarsan görevlere askerlerinle gidersin. Onlara takip, saldırı, geri çekilme ve ceset toplama emri verirsin.'}</p>`+this.mal(r)+al.html,{...al.act,
      yap:()=>this.ode(U.f,()=>{S.kisla=n+1;S.asker=Math.min(U.n,S.asker+2);save();this.kapa();this.karart(n?'Kışla büyüdü.':'Kışla kuruldu.',()=>{sehirKur();P.reset(8,90,Math.PI/2);this.hud()})}),
      yaz:()=>this.ode(ucret,()=>{S.asker++;save();this.kisla()}),
      ar:()=>this.ode(C.f,()=>{S.cesetAraba++;save();this.kapa();this.karart('Araba kışlanın önüne çekildi.',()=>{sehirKur();P.reset(8,90,Math.PI/2);this.hud()})})})},
  cesetSat(){const c=S.ceset;if(!c.n)return this.konus('Hekimbaşı Davud','Araban boş. Medresede ders için ceset lazım. Seferden getirirsen hepsini alırım.',[['Peki',0]]);
    this.konus('Hekimbaşı Davud',`${c.n} ceset getirmişsin. Tıp medresesi hepsi için ${akT(c.v)} verir.`,[[`Hepsini sat: ${akT(c.v)}`,()=>{addAkce(c.v);sfx('para');this.toast(`${c.n} ceset sattın: ${akT(c.v)}`);S.ceset={n:0,v:0};save();for(const m of G.L.cesetM||[])G.L.scene.remove(m);this.hud()}],['Şimdi değil',0]])},
  emirCiz(){const L=G.L,e=$('emir'),n=L?.dost?.filter(k=>!k.dead).length||0;e.hidden=!n||!G.play||!!L.city;if(!n||L.city)return;e.innerHTML=`<b>${n} asker</b>`+Object.keys(EMIR).filter(k=>(k!=='koc'||L.ram)&&(k!=='ceset'||!L.magara)).map((k,i)=>`<button data-e="${k}" class="${L.emir===k?'on':''}"><small>${(i+6)%10}</small>${EMIR[k][0]}</button>`).join('')}});
