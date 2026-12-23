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
/* Menüdeki Haliç manzarası tek sefer çizilir. Oyun dünyasının rastgele sayılarını etkilemez. */
let r=7;const rnd=()=>(r=r*16807%2147483647)/2147483647;
{
 const ctx=$('manzara').getContext('2d');
 ctx.scale(2,2);
 const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
 function renk(y,h,...cols){
   const g=ctx.createLinearGradient(0,y,0,y+h);
   cols.forEach((c,i)=>g.addColorStop(i/(cols.length-1),c));return g
 }
 function disk(x,y,w,h,c){ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fillStyle=c;ctx.fill()}
 function parlak(x,y,s,c){const g=ctx.createRadialGradient(x,y,0,x,y,s);g.addColorStop(0,c);g.addColorStop(1,'#ffc78300');disk(x,y,s,s,g)}
 function yol(d,c,l=0){const p=new Path2D(d);if(l){ctx.strokeStyle=c;ctx.lineWidth=l;ctx.stroke(p)}else{ctx.fillStyle=c;ctx.fill(p)}}
 rect(0,0,800,450,renk(0,428,'#040f22','#113553','#356781','#cb9990','#ffd293'));
 for(let i=0;i<480;i++){
   const x=rnd()*800,y=rnd()*281,a=rnd();disk(x,y,.2+a*.7,.2+a*.7,'#fff8dcaa');
   if(a>.97){parlak(x,y,7,'#bdf5ff70');rect(x-.3,y-3,.6,6,'#ffecb2ae')}
 }
 parlak(519,238,234,'#ffde8e8a');parlak(519,238,139,'#fff1a195');
 disk(519,238,84,84,renk(154,168,'#fffcde','#ffd697'));
 ctx.save();ctx.clip();
 for(let i=0;i<330;i++)disk(422+rnd()*182,140+rnd()*180,rnd()*15,rnd()*14,'#ac734508');ctx.restore();
 for(let i=0;i<72;i++){
   const x=rnd()*920-60,y=158+rnd()*180;
   disk(x,y,18+rnd()*92,rnd()*3.3,'#f6c0a01b')
 }
 for(let i=0;i<12;i++){ctx.save();ctx.translate(297+rnd()*120,168+rnd()*98);ctx.rotate(rnd()-.62);const k=.34+rnd()*.67;ctx.scale(k,k);yol('M-11 -4Q-6 -5 0 0Q6 -6 11 -4Q4 -3 0 3Q-6 -3 -11 -4','#102137');ctx.restore()}
 function kule(x,y,s,c){
   ctx.save();ctx.translate(x,y);ctx.scale(s,s);
   rect(-3,-149,6,149,c);rect(-4,-151,8,4,c);rect(-3,-147,1,141,'#e7ae7655');
   yol('M-4 -151L0 -183L4 -151Z',c);rect(-.6,-190,1.2,9,c);disk(0,-186,1.5,1.5,'#f4ca7c');
   for(const a of [-125,-102,-79]){
     rect(-6,a,12,3,c);yol('M-6 '+(a+3)+'h12l-3 5h-6Z',c);
     rect(-5,a+.5,10,.7,'#fed79780');rect(-2,a-6,1.5,4,'#fdd997')
   }ctx.restore()
 }
 function kubbe(x,y,s,c){
   ctx.save();ctx.translate(x,y);ctx.scale(s,s);
   disk(0,0,51,48,c);rect(-54,0,108,78,c);rect(-58,16,116,4,c);
   for(let i=-4;i<=4;i++){
     const j=i*10.5;
     yol('M'+j+' 0Q'+j+' -38 0 -48','#e0ab7340',.8);
     rect(j-1.5,5,3,7,'#ffcf80');disk(j,5,1.5,2,'#ffdfa1')
   }
   rect(-1,-62,2,16,c);disk(0,-52,3,3,c);yol('M-4 -65Q0 -56 4 -65Q0 -51 -4 -65',c);
   rect(-51,-1,102,2,'#eab57977');ctx.restore()
 }
 function cami(x,y,k,c){
   ctx.save();ctx.translate(x,y);ctx.scale(k,k);
   for(const i of [-1,1]){kule(i*95,0,1.1,c);kule(i*69,0,.88,c)}
   kubbe(0,-76,1,c);for(const i of [-1,1]){kubbe(i*48,-40,.62,c);kubbe(i*76,-21,.4,c)}
   kubbe(0,-29,.76,c);rect(-93,-14,186,17,c);ctx.restore()
 }
 function evler(y,h,c,f){
   for(let x=-16;x<820;){
     const w=5+rnd()*h,a=y-rnd()*h-13+f(x);
     rect(x,a,w,y+36-a,c);yol('M'+(x-2)+' '+a+'l'+(w/2+2)+' -6l'+(w/2+2)+' 6Z',c);
     if(rnd()<.6)rect(x+2,a-7,2,9,c);
     for(let u=x+3;u<x+w-2;u+=4)for(let v=a+3;v<y+23;v+=7)if(rnd()>.64){
       rect(u,v,1.7,3,rnd()>.6?'#ffe1a1':'#efa469ad');parlak(u,v,6,'#ffa84260')
     }
     x+=w-.7
   }
 }
 cami(194,376,.56,'#746375');cami(777,367,.43,'#796778');
 evler(367,16,'#6d6271',x=>14*Math.sin(x*.024));
 evler(385,20,'#474663',x=>8*Math.sin(x*.018));
 cami(516,408,1.07,'#20293f');cami(70,392,.81,'#1d2a40');
 evler(416,21,'#172538',x=>9*Math.sin(x*.033));
 for(let i=0;i<68;i++){const x=rnd()*800;disk(x,412,1+rnd()*4,6+rnd()*18,'#132539')}
 evler(438,17,'#0b1e31',x=>3*Math.sin(x*.08));
 rect(0,446,800,354,renk(446,270,'#658c9a','#1e4a64','#0a243e','#091925'));
 for(let i=0;i<2700;i++){
   const y=rnd()*295,x=rnd()*800,w=rnd()*(y*.11+9);
   const d=Math.abs(x-511)/(56+y*.42);
   rect(x-w/2,y+446,w,.45+rnd()*1.3,d<rnd()?'#fecc86ad':rnd()<.5?'#e7dad536':'#0a223975')
 }
 for(let i=0;i<32;i++){const x=rnd()*800;for(let j=0;j<13;j++)rect(x+rnd()*6,447+j*2,2+rnd()*8,1,'#ffc56576')}
 function tekne(x,y,k){
   ctx.save();ctx.translate(x,y);ctx.scale(k,k);
   yol('M-64 -16Q-2 -3 68 -23L45 -2Q18 5 -45 0Z','#071928');
   yol('M-64 -16Q-2 -3 68 -23','#ebb373',1.4);
   rect(-1,-88,2,82,'#0c2131');yol('M-4 -82L-47 -21L-5 -29Z','#172c40');yol('M3 -77L46 -24L3 -22Q17 -44 3 -77','#ad7657');
   rect(50,-36,1.4,20,'#152436');parlak(51,-32,20,'#ff9338');disk(51,-32,2.5,4,'#ffe598');
   for(let i=0;i<10;i++)rect(47+rnd()*6,4+i*2,3+rnd()*7,1.2,'#ffac5766');ctx.restore()
 }
 tekne(381,475,.35);tekne(616,544,.93);
 for(let i=0;i<3;i++){
   const c=['#14293c','#0b1d30','#051421'][i];
   for(let x=-100;x<850;){
     const y=586+58*i+rnd()*50-Math.abs(x-388)*.18,w=55+rnd()*81;
     rect(x,y,w,800-y,c);yol('M'+(x-12)+' '+y+'l'+(w*.5+12)+' -32l'+(w*.5+12)+' 32Z',c);
     rect(x-10,y,w+22,2,'#ad795983');rect(x+13,y-36,9,30,c);
     for(let j=x+7;j<x+w-13;j+=17)if(rnd()>.53){
       rect(j,y+14,11,19,'#b16437');rect(j+5,y+14,1,19,c);rect(j,y+19,11,2,c);parlak(j+4,y+24,22,'#ffa64a66')
     }
     x+=w
   }
 }
 // Silüet, kat kat pelerin, sırma şerit ve kemer.
 ctx.translate(-3,-12);
 const koyu='#04101d',ipek=renk(290,417,'#294258','#102438','#06121f');
 yol('M0 800L59 694Q109 632 136 491L153 441L203 411L283 396L347 442Q365 486 366 537L400 625L380 663L318 636L358 812Z',koyu);
 yol('M291 416L346 443Q364 483 365 543L401 625L377 647L341 591L305 534Z',ipek);
 yol('M355 539L381 583L347 603L328 569Z','#5d332e');
 yol('M343 443Q360 475 364 535L401 624L397 618L358 537L351 515L357 522Z','#eeb573');
 yol('M323 568L366 548L368 554L323 575ZM344 600L382 582L384 587L346 605Z','#ce9656');
 yol('M292 578L346 558L340 606L279 635Z','#912f25');
 yol('M305 615L339 599L344 613L307 632Z','#b77941');
 yol('M286 799L399 630L409 641L316 805Z','#0e2334');
 yol('M308 800L409 641L411 645L314 800Z','#cb9453');
 yol('M374 638L420 652M397 644L436 586','#deae65',6);disk(437,585,6,6,'#f5cc83');
 yol('M0 748Q116 610 143 456L205 405L298 419L340 450Q293 592 310 682L219 818H0Z',ipek);
 yol('M0 717Q117 628 163 461Q169 568 96 689Q175 620 241 462Q204 614 95 751Q204 646 272 511Q237 620 173 738L292 568L272 736L200 813H0Z','#061525');
 yol('M335 452Q282 632 308 692M329 454Q277 632 300 695','#a67a4c',2);
 yol('M197 425L174 391L195 327Q210 289 273 278L314 292Q335 304 345 347L333 352L323 403L339 433L280 467L218 452Z',koyu);
 yol('M167 403L188 337Q209 292 273 277L314 291Q337 304 345 347L325 322Q292 324 288 369L302 405L245 438Z',ipek);
 yol('M192 357Q221 292 280 281L257 298L298 291Q251 307 217 353L266 315L204 384Z','#344757');
 yol('M275 278L313 291Q337 301 346 349L331 324L312 305L319 311L299 291Z','#f4c385');
 yol('M323 343L332 370L324 375L322 390L303 372Z','#a05f42');
 yol('M294 357L331 349L318 361L300 363ZM300 374L332 368L325 401L333 418L288 409Z','#151622');
 yol('M126 475L170 395L235 373L328 400L354 445Q278 501 126 475Z',ipek);
 yol('M148 449L195 396Q253 397 306 420L212 411L282 438Z','#334456');
 yol('M145 467Q268 477 339 418M145 472Q272 484 341 424','#dcab63',2);
 yol('M326 399L350 442L327 429L337 420Z','#bf713d');
 for(let i=0;i<100000;i++)rect(rnd()*810,rnd()*820,1,1,rnd()<.5?'#fff9d00b':'#0308220f');
}
const tile=(v)=>{const t=`<svg xmlns="http://www.w3.org/2000/svg" width="34" height="68" viewBox="0 0 34 68"><path fill="#58c4c0" d="M0 0h34v3H0zM0 65h34v3H0z"/><path fill="none" stroke="#16317f" stroke-width="2.5" d="M17 62V34M17 56Q4 54 5 38M17 56Q30 54 29 38"/><path fill="#e2432f" d="M17 38Q5 30 9 12l5 7 3-11 3 11 5-7q4 18-8 26Z"/><circle cx="5" cy="35" r="3.5" fill="#16317f"/><circle cx="29" cy="35" r="3.5" fill="#16317f"/></svg>`;
return`url("data:image/svg+xml,${encodeURIComponent(v?t:t.replace('width="34" height="68" viewBox="0 0 34 68">','width="52" height="26" viewBox="0 0 68 34"><g transform="rotate(-90) translate(-34 0)">').replace('</svg>','</g></svg>'))}")`};
document.documentElement.style.setProperty('--cini',tile(false));
const mq=matchMedia('(max-width:620px)'),bord=()=>{const b=$('border').style;b.backgroundImage=tile(!mq.matches);b.backgroundSize=mq.matches?'48px 24px':'34px 68px'};bord();mq.addEventListener('change',bord);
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
