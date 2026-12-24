/* arayüz: gösterge, pencereler, dükkânlar */
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const dlg=$('dlg'),akT=n=>`${Math.round(n)} akçe`;
const nokta=c=>`<i class="dot" style="background:${c}"></i>`;
/* Aynı simgeler çanta, sandık ve hızlı erişim çubuğunda kullanılır. */
function simge(id){
 const t=ITEM[id],c=t?.c||'#68c5be';
 const paths={
  kilic:'M7 27 24 10 36 4 30 16 13 33ZM5 24l11 11M10 30l-6 6M3 34l3 3M14 26l14-14',
  hancer:'M10 25Q17 13 35 7Q30 19 15 30ZM7 22l11 11M12 28l-8 8M3 33l4 4',
  el:'M12 36 5 24Q4 19 8 21L13 26 10 11Q10 6 14 9L17 20 16 6Q18 2 20 6L22 19 23 8Q25 4 27 9L27 21 31 14Q35 13 34 17L30 30 26 36Z',
  yay:'M5 5Q27 5 35 35ZM4 36 32 8M24 8h8v8M4 29l6 6',
  kement:'M9 29C-5 7 32-5 34 16S9 37 9 20 26 9 26 18 15 23 17 16M7 26l-2 9 10-3',
  kazma:'M7 35 27 13M8 10Q22 1 32 13 38 20 32 32 30 15 8 10ZM5 33l3 3',
  dur:'M5 10h30M5 20h30M5 30h30',
  kam:'M3 20Q20 0 37 20Q20 40 3 20ZM27 20a7 7 0 1 0-14 0 7 7 0 1 0 14 0Z',
  canta:'M9 12V8Q20 0 31 8v4M6 12H34L36 34H4ZM6 14 20 24 34 14M17 21h6v7h-6Z',
  buyu:'M20 2 25 14 37 20 25 25 20 38 15 25 3 20 15 14ZM20 14l6 6-6 6-6-6Z',
  emir:'M9 37V4M9 6Q18 1 24 6T36 6L33 22Q25 25 20 21T9 22',
  onl:'M25 12a6 6 0 1 0-12 0 6 6 0 1 0 12 0ZM6 34q0-12 13-12T32 34ZM27 7q9 4 3 11M31 22l6 9',
  yuzuk:'M32 25a12 12 0 1 0-24 0 12 12 0 1 0 24 0ZM11 9l5-6h8l5 6-9 9Z'
 };
 let body='<path d="'+(paths[id]||paths.canta)+'"/>';
 if(HERB[id])body=`<path d="M10 37 25 9M14 29Q3 26 6 14Q16 18 14 29M17 24Q28 18 33 21Q28 29 17 24" stroke="#338772" fill="#61ae75"/><path d="M25 17Q11 15 18 7L23 9Q21 0 29 4L29 9Q38 6 34 14L29 15Z" fill="${c}" stroke="#916b45"/>`;
 else if(id==='casus')body='<path fill="#243654" stroke="#c89b58" d="M6 36 10 21Q9 5 20 3Q31 5 30 21L36 36 23 32 20 36 16 32Z"/><path fill="#0c1425" stroke="#6aa9a1" d="M12 21Q14 12 20 9 26 12 28 21L20 26Z"/><path d="M17 19h6" stroke="#eec689"/>';
 else if(t?.post)body=`<path fill="${t.c}" stroke="#2b1a10" d="M8 4 14 7H26L32 4 33 12 30 17 31 27 36 34 28 35 24 31H16L12 35 4 34 9 27 10 17 7 12Z"/><path fill="${t.c2}" stroke="none" d="M16 12h8l1 8-2 8h-6l-2-8Z"/>`;
 else if(id==='et')body='<path fill="#b5442f" stroke="#5a1a12" d="M6 14Q10 4 22 6 34 9 32 20 29 30 18 30 7 28 6 14Z"/><path fill="#e8a08a" stroke="none" d="M12 15q4-6 11-3 5 4 1 9-7 4-12-6Z"/><path stroke="#f3ead2" stroke-width="4" d="M29 27l7 7"/>';
 else if(id==='cevher')body='<path fill="#708898" stroke="#283c4a" d="M3 29 9 13 23 5 34 14 37 29 22 36Z"/><path fill="#a2b6be" stroke="#314250" d="M9 13 21 17 34 14 23 5ZM21 17 15 29 22 36"/>';
 else if(t&&id!=='yuzuk')body=`<path fill="#905531" stroke="#c99e5f" d="M15 3h10v6H15Z"/><path d="M15 10H25V16Q35 20 33 30Q32 37 20 37T7 30Q5 20 15 16Z" stroke="#7f9d9e" fill="#d7eee9"/><path fill="${c}" stroke="#537586" stroke-width="1" d="M10 24Q16 21 21 24T30 24Q34 35 20 35T10 24Z"/><path stroke="#fff" d="M12 27q-1 3 2 5"/>${t.z?'<path stroke="#352a46" d="M17 26l6 6m0-6-6 6"/>':''}`;
 return `<svg class="ikon" aria-hidden="true" viewBox="0 0 40 40" stroke="currentColor" fill="none" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`
}
function simgeBar(){
 for(const k of document.querySelectorAll('#silah small,#hizli small'))if(/^[A-Z]$/.test(k.textContent))k.textContent=tusYazi('Key'+k.textContent);
 $('istem').querySelector('kbd').textContent=tusYazi('KeyE');$('isaret').hidden=!S.isaret
}

function temaUygula(secim){
  S.tema=secim==='beyaz'?'beyaz':'siyah';
  document.documentElement.dataset.tema=S.tema;
}
temaUygula(S.tema);

const UI={
  menude:true,kara:false,gorevNot:'',
  busy(){return this.menude||this.kara||dlg.open||!!G.studio||!!G.cine||G.L?.bitti===2},
  touchOn(){if(IN.touch&&document.body.classList.contains('touch'))return;IN.touch=true;document.body.classList.add('touch')},
  toast(t,s=3.2){if(G.cine)return;(dlg.open?dlg:document.body).append($('toasts'));const d=document.createElement('p');d.textContent=t;$('toasts').append(d);while($('toasts').children.length>3)$('toasts').firstChild.remove();setTimeout(()=>d.remove(),s*1000)},
  kart(a,b){const k=$('kart');k.querySelector('b').textContent=a;k.querySelector('span').textContent=b;k.classList.add('on');setTimeout(()=>k.classList.remove('on'),3400)},
  flash(){const f=$('vurul');f.classList.remove('on');void f.offsetWidth;f.classList.add('on')},
  karart(t,fn){this.kara=true;const k=$('kara');k.textContent=t;k.classList.add('on');setTimeout(()=>{try{fn?.()}finally{setTimeout(()=>{k.classList.remove('on');this.kara=false},450)}},650)},
  ac(baslik,html,act={},kapat=true){dlg.classList.remove('canta');this.tusBekle='';this.act=act;document.body.append($('toasts'));try{document.exitPointerLock?.()}catch{}durGirdi();
    // Kılavuzdaki renk tariflerini ve Tab ipucunu görünen arayüzle eşleştir.
    if(baslik==='Kılavuz')html=html
      .replace('<td>Kırmızı</td>','<td>Üst çubuk</td>')
      .replace('<td>Turkuaz</td>','<td>Orta çubuk</td>')
      .replace('veya Tab ile açıp kapatabilirsin.', 'ile açıp kapatabilirsin. Tab ile de çantayı açabilir ve içindeki düğmeler arasında gezebilirsin.')
      .replace('kenardaki kırmızı ok','kenardaki ok');
    dlg.innerHTML=`<div class="strip"></div><div class="ic"><header><h2 tabindex="-1" autofocus>${esc(baslik)}</h2>${G.play||S.look?`<span class="kese">${akT(S.akce)}</span>`:''}</header>${html}${kapat?'<div class="row"><button data-a="kapat">Kapat</button></div>':''}</div>`;this.kapanmaz=!kapat;if(!dlg.open)dlg.showModal();
    dlg.querySelector('h2').focus({preventScroll:true});dlg.scrollTop=0},
  kapa(){if(dlg.open)dlg.close()},
  konus(kim,soz,sec){this.ac(kim,`<p class="soz">${esc(soz)}</p><div class="sec">${sec.map((s,i)=>`<button data-a="s${i}">${esc(s[0])}</button>`).join('')}</div>`,Object.fromEntries(sec.map((s,i)=>['s'+i,()=>{this.kapa();s[1]&&s[1]()}])),false);this.kapanmaz=false},
  hud(){if(!G.play)return;$('takla').querySelector('kbd').textContent=tusYazi('KeyZ');$('tekme').querySelector('kbd').textContent=tusYazi('KeyL');
    $('extraMoves').hidden=!!(G.L?.mod==='duello'||G.L?.izle);
    const w=SILAH.filter(silahVar);$('silah').innerHTML=w.map(x=>`<button data-w="${x}" class="${P.w===x?'on':''}"><small>${SILAH.indexOf(x)+1}</small>${ik(x)}${SILAHAD[x].replace('İpek kement','Kement')}${x==='yay'?` ${S.oklar}`:''}</button>`).join('')+(S.lagim&&!G.L?.city?`<button data-w="kazma" class="${P.w==='kazma'?'on':''}"><small>X</small>${ik('kazma')}Kazma</button>`:'');
    $('ad').textContent=S.alias;$('sev').textContent=S.lvl;$('akce').textContent=akT(S.akce);const c=say('can'),s=say('sis');$('hizli').innerHTML=`<button data-h="can"><small>H</small>${ik('iksir')}İksir ${c}</button>${s?`<button data-h="sis"><small>G</small>${ik('sis')}Sis ${s}</button>`:''}${S.buyuSec?`<button data-h="buyu" id="bBuyu"><small>Q</small>${ik('buyu')}${BUYU[S.buyuSec].ad}</button>`:''}${G.L?.dost&&!G.L.city?`<button data-h="emir" class="emr">${ik('emir')}Emir</button>`:''}${AG.acik()&&G.L?.mod!=='duello'?`<button data-h="onl"><small>O</small>${ik('onl')}Online ${AG.canlar().length}</button>`:''}${AG.acik()&&AG.yakinlar().length?`<button data-h="tp"><small>J</small>${ik('buyu')}Işınlan</button>`:''}${AG.acik()&&AG.canlar().length?`<button data-h="yaz"><small>Enter</small>${ik('sohbet')}Sohbet</button>`:''}${G.L?.tip==='sehir'?`<button data-h="dunya"><small>N</small>${ik('dunya')}Harita</button>`:''}<button data-h="canta"><small>I</small>${ik('canta')}Çanta</button><button data-h="kam"><small>V</small>${ik('kam')}Kamera</button><button data-h="dur"><small>Esc</small>${ik('dur')}Menü</button>`;this.emirCiz();simgeBar()},
  frame(){const L=G.L;
    if(IN.touch){
      $('tRun').classList.toggle('on',!!IN.run);$('tCro').classList.toggle('on',!!IN.crouch);
      const title=L.yer?'Kaz':P.w==='yay'?(IN.atk?'Bırak':'Ger'):'Vur';
      if($('tAtk').lastChild.textContent!==title)$('tAtk').lastChild.textContent=title
    }
    document.body.classList.toggle('halayda',!!L.halay?.biz);
    document.body.classList.toggle('yakinis',!!L.yakinPlan);
    const ey=P.eylem?.talim?null:P.eylem||P.climb,prog=$('surec');
    prog.hidden=!ey;
    if(ey){prog.firstElementChild.textContent=ey.yazi||({kaz:'Kazılıyor',kurek:'Toprak atılıyor',direk:'Direk kuruluyor',may:'Kilit açılıyor',sar:ey.t>.69?'İp sıkılıyor':ey.t>.39?'Düğüm atılıyor':'Çuvala sarılıyor',giy:'Kıyafet değişiyor',ac:'Hazırlanıyor',sirtla:'Omuzlanıyor',kanca:'Kanca atılıyor',bogma:'Etkisiz hâle getiriliyor',firlat:'Fırlatılıyor',bicak:'Hançer'})[ey.ad]||'Tırmanılıyor';prog.lastElementChild.style.transform='scaleX('+clamp(ey.t||0,0,1)+')'}
    $('bcan').style.width=P.hp/maxHp()*100+'%';$('bdyn').style.width=P.st/maxSt()*100+'%';$('bxp').style.width=S.xp/xpNeed()*100+'%';
    if((this.f=(this.f||0)+1)%6===0){$('akce').textContent=akT(S.akce);$('sev').textContent=S.lvl;$('hedef').textContent=L.sahne?.()||'';const z=$('sure');z.hidden=L.tip==='arena'||L.magara||L.tip==='gorev'&&L.gunduz&&!L.sabah;if(L.city){const h=S.saat;z.textContent=`${VAKIT(h)} ${String(h|0).padStart(2,'0')}.${String((h%1*6|0)*10).padStart(2,'0')}`;z.classList.remove('az')}else if(!z.hidden){const t=Math.max(0,L.sure);z.textContent=`${t/60|0}:${String(t%60|0).padStart(2,'0')}`;z.classList.toggle('az',t<60)}const b=$('bBuyu');if(b)b.classList.toggle('bekle',P.buyuT>0);
      const sb=$('sesb');sb.hidden=L.tip!=='gorev'||L.gunduz&&!L.sabah;$('durum').textContent=P.hidden?'Saklısın':P.buffs.perde?'Görünmezsin':P.kilik?'Kılık değiştirdin':P.buffs.golge?'Gölge iksiri':IN.crouch?(P.isik?'Eğildin, ışıktasın':'Eğildin'):P.isik&&L.tip==='gorev'?'Işıktasın':'';}
    {const v=P.ses||0,b=$('bses');b.style.width=Math.max(3,v*100)+'%';b.className=v>.62?'cok':v>.25?'orta':''}
    let m=0;for(const g of L.ppl)if(!g.dead&&g.sus>m&&g.role!=='halk'&&!(g.uyku>0))m=g.sus;const sb=$('supe');sb.hidden=L.tip!=='gorev'||L.mgE>0||m<.03||L.geri>0||L.alarm;$('bsup').style.width=m*100+'%';sb.classList.toggle('cok',m>.6);
    const gr=$('geri');gr.hidden=L.tip==='arena'||!(L.geri>0||L.alarm);if(!gr.hidden)gr.textContent=L.alarm?'Alarm':Math.ceil(L.geri);gr.classList.toggle('al',!!L.alarm);
    // etkileşim
    if(P.eylem?.talim){IN.use=false;this.pr=null;$('istem').hidden=true;return}let best=null,bs=9;const add=(x,z,ad,fn,on=0)=>{const d=Math.hypot(x-P.p.x,z-P.p.z)+on;if(d<bs){bs=d;best={ad,fn}}};for(const i of L.ints){if(P.yuk||!i.ad||Math.hypot(i.x-P.p.x,i.z-P.p.z)>i.r||Math.abs(i.y-P.p.y)>2.3||i.c&&!i.c())continue;if(P.ride&&L.tip==='sehir'&&!i.at)continue;add(i.x,i.z,i.ad,i.fn,.2)}if(!P.climb&&!P.dead)L.dyn?.(add);if(P.climb||P.dead||P.hidden||P.eylem)best=null;if(P.hidden)best={ad:'Dışarı çık',fn:()=>P.cik()};if(P.it)best=kocIstem();if(P.kap)best=KAP.istem(L);if(P.taht)best=KALE.istem();if(L.yer){best=yerIstem();this.yerFrame()}
    if(best?.ad!==this.pr){this.pr=best?.ad;$('istem').hidden=!best;if(best)$('istemT').textContent=best.ad;$('tUse').classList.toggle('var',!!best)}if(IN.use){IN.use=false;if(best){best.fn();this.pr=null}}
    // işaretler
    const ms=L.isaret?.()||[],box=$('isaret');while(box.children.length<ms.length)box.append(document.createElement('span'));const dolu=[];for(let i=0;i<box.children.length;i++){const e=box.children[i],q=ms[i];if(!q){e.hidden=true;continue}const v=_v.set(q.x,q.y,q.z).project(cam);if(v.z>1||Math.abs(v.x)>.96||Math.abs(v.y)>.9){e.hidden=true;continue}const X=(v.x+1)/2*innerWidth;let Y=(1-v.y)/2*innerHeight;for(const[a,b]of dolu)if(Math.abs(a-X)<105&&Math.abs(b-Y)<25)Y=b-25;dolu.push([X,Y]);e.hidden=false;const d=Math.hypot(q.x-P.p.x,q.z-P.p.z)|0;if(e.dataset.t!==q.ad+d){e.dataset.t=q.ad+d;e.textContent=`${q.ad} ${d} m`}e.style.transform=`translate(-50%,-100%) translate(${X|0}px,${Y|0}px)`}
    $('nisan').hidden=!!L.yer||!!P.it||P.w!=='yay'&&!G.fp&&!L.yaylada?.(P.p)},
  /* --- pencereler --- */
  duraklat(){this.ac('Mola',`<div class="sec"><button class="go" data-a="kapat">Oyuna dön</button>${G.L.mod==='duello'||!S.online?'':'<button data-a="onl">Online</button>'}${G.L.halay&&!S.online&&!P.ride&&!P.carry&&!P.kap&&!P.eylem&&!P.climb&&!P.dead&&!G.L.evde&&!S.suc.length&&!G.L.savas&&!(P.sucT>0)?'<button data-a="halay">'+(G.L.halay.biz?'Halaydan ayrıl':G.L.gece?'Halay meydanına git':'Akşamı bekle ve halaya git')+'</button>':''}<button data-a="kilavuz">Kılavuz</button><button data-a="ayar">Ayarlar</button>${G.L.magara?'<button data-a="mg">Mağaradan çık</button>':G.L.tip==='gorev'?'<button data-a="sehir">Görevi bırak, şehre dön</button>':G.L.tip==='arena'?`<button data-a="are">${G.L.mod==='duello'&&!G.L.bitti?'Düellodan çekil':G.L.mod==='turnuva'?'Turnuvadan çekil':'Arenadan çık'}</button>`:S.il?'<button data-a="sehir">Payitahta dön</button>':''}<button data-a="menu">Ana menü</button></div>`,{halay:()=>{this.kapa();const h=G.L.halay;h.biz?h.birak():h.davet()},onl:()=>this.online(),kilavuz:()=>this.kilavuz(),ayar:()=>this.ayar(),sehir:()=>{this.kapa();git('sehir')},are:arenaCik,mg:()=>MAG.cik(G.L),menu:()=>{this.kapa();anaMenu()}},false);this.kapanmaz=false},
  ayar(){const r=(id,ad)=>`<div class="set"><label for="${id}">${ad}</label><input type="range" id="${id}" min="0" max="100" value="${S[id]}"></div>`,c=(id,ad)=>`<div class="set"><label for="${id}">${ad}</label><input type="checkbox" id="${id}" ${S[id]?'checked':''}></div>`;this.ac('Ayarlar',`<div class="set"><label for="tema">Tema</label><select id="tema"><option value="siyah">Siyah</option><option value="beyaz">Beyaz</option></select></div>`+r('music','Müzik')+r('fx','Sesler')+r('sens','Bakış hızı')+r('fov','Kamera genişliği')+c('cone','Muhafızların görüşünü ve sesini göster')+c('kan','Kan ve parçalanma')+c('rag','Ragdoll: vurulanlar gerçekçi düşsün')+r('parlak','Parlaklık')+c('hafif','Hafif görüntü: oyun takılıyorsa aç, yansıma ve parlama kapanır')+c('anim','Menü hareketleri')+c('sakin','Kamera sarsıntısını azalt')+c('ters','Dikey bakışı ters çevir')+c('isaret','Yön işaretlerini göster')+'<div class="row"><button data-a="tus">Tuş düzeni</button></div>',{tus:()=>this.tusAyar()});
    $('tema').value=S.tema;
    $('tema').onchange=e=>{temaUygula(e.target.value);save()};
    dlg.querySelectorAll('input').forEach(i=>i.oninput=()=>{S[i.id]=i.type==='checkbox'?i.checked:+i.value;if(i.id==='kan'&&!S.kan&&G.L)izSil(G.L);if(i.id==='hafif')resize();if(i.id==='isaret')$('isaret').hidden=!S.isaret;vol();document.body.classList.toggle('still',!S.anim);save()})},
  tusAyar(focus){
    const a={geri:()=>this.ayar(),sifir:()=>{S.tuslar={};save();this.tusAyar()}};
    const keys=Object.entries(tuslar).map(([k,v])=>{
      a[k]=()=>{this.tusBekle=k;dlg.querySelectorAll('.binding button').forEach(b=>b.textContent=b.dataset.a===k?'Tuşa bas':tusYazi(b.dataset.a))};
      return `<div class="binding"><span>${v}</span><button data-a="${k}">${esc(tusYazi(k))}</button></div>`
    }).join('');
    this.ac('Tuş düzeni',`<p>Değiştirmek istediğin tuşu seç. Yeni tuş başka bir işlevdeyse ikisi yer değiştirir. Esc ile vazgeçebilirsin.</p><div class="binds">${keys}</div><div class="row"><button data-a="geri">Ayarlara dön</button><button data-a="sifir">Varsayılana dön</button></div>`,a);
    if(focus)dlg.querySelector('[data-a="'+focus+'"]')?.focus()
  },
  canta(secilen,filtre='all',onay=false){
    if(!G.play)return;
    const ids=[...new Set(S.inv.map(x=>x.id))],kategori=id=>ITEM[id].ot||ITEM[id].post||id==='cevher'?'mal':id==='casus'||id==='yuzuk'?'esya':'iksir';
    const listed=ids.filter(id=>filtre==='all'||kategori(id)===filtre);
    listed.sort((x,y)=>['can','sis','hiz','golge','casus'].indexOf(y)>=0?(['can','sis','hiz','golge','casus',...ids].indexOf(x)-['can','sis','hiz','golge','casus',...ids].indexOf(y)):['can','sis','hiz','golge','casus'].includes(x)?-1:ITEM[x].ad.localeCompare(ITEM[y].ad,'tr'));
    const id=listed.includes(secilen)?secilen:listed[0],t=ITEM[id];
    const a={bec:()=>this.beceri(),tar:()=>this.tarif(),buy:()=>this.buyuler(),csc:()=>{this.kapa();P.giy()},at:()=>this.canta(id,filtre,true),iptal:()=>this.canta(id,filtre),evet:()=>{if(id&&id!=='casus'&&say(id))cikar(id);this.hud();this.canta(id,filtre)}};
    const groups={all:'Tümü',iksir:'İksir ve zehir',mal:'Malzeme',esya:'Eşya'};
    const tabs=Object.entries(groups).map(([k,v])=>{
      a['f_'+k]=()=>this.canta(id,k);return `<button aria-pressed="${filtre===k}" data-a="f_${k}">${v}</button>`
    }).join('');
    const items=listed.map(k=>{
      a['item_'+k]=()=>this.canta(k,filtre);
      return `<button class="slot" data-a="item_${k}" aria-pressed="${k===id}">${simge(k)}<b>${ITEM[k].ad}</b><small>×${say(k)}</small></button>`
    }).join('');
    let info='<p>Bu bölüm boş.</p>';
    if(t){
      const recipes=Object.entries(TARIF).filter(([k,v])=>S.tarif.includes(k)&&v.m.includes(id)).map(([k])=>ITEM[k].ad);
      const use=({casus:'Giy',sis:'Sis at',can:'İç',hiz:'İç',golge:'İç',et:'Ye'})[id];
      a.use=()=>{if(!say(id)||!use)return;this.kapa();
        if(id==='casus')P.giy();else if(id==='can')P.icIksir();else if(id==='sis')P.sisAt();
        else if(id==='et'){cikar('et');P.hp=Math.min(maxHp(),P.hp+30);sfx('iyi');this.toast('Av etini yedin')}
        else{cikar(id);P.buffs[id]=id==='hiz'?30:45;sfx('iksir');this.toast(t.ad+' içtin')}this.hud()
      };
      info=`<div class="detaybas">${simge(id)}<div><h3>${t.ad}</h3><small>${say(id)} adet · Bölme başına ${t.n}</small></div></div>
      <p>${t.ne}.${t.z?' Görev sırasında uygun hedefte kullanılır.':''}</p>
      ${recipes.length?'<p>Bilinen tarifler<br><b>'+recipes.join(', ')+'</b></p>':''}
      ${onay?`<p>Bir tane atılsın mı?</p><button class="go" data-a="evet">Evet, at</button> <button data-a="iptal">Vazgeç</button>`:
       (use?`<button class="go" data-a="use" ${id==='can'&&P.hp>=maxHp()-2?'disabled':''}>${id==='can'&&P.hp>=maxHp()-2?'Canın dolu':use}</button>`:'')+
       (id!=='casus'?' <button class="at" data-a="at">Birini at</button>':'')}`
    }
    const ek=['kilic','hancer','yay','zirh','at'].map(k=>{
      const gear=GEAR[k][S.gear[k]],sil=k!=='zirh'&&k!=='at',d=k==='zirh'?'Koruma %'+Math.round((gear.d+S.kal.zirh*.02)*100):k==='at'?'Hız '+gear.d:k==='yay'?S.oklar+' / '+S.kuburMax+' ok':'Taban hasar '+gear.d;
      a['tak_'+k]=()=>{this.kapa();P.sec(k)};
      return `<li><span><b>${gear.ad}</b>${S.kal[k]?' +'+S.kal[k]:''}<small>${d}</small></span>${sil?`<button data-a="tak_${k}" ${P.w===k?'disabled':''}>${P.w===k?'Elde':'Kuşan'}</button>`:''}</li>`
    }).join('');
    this.ac('Çanta',`<button class="xclose" aria-label="Çantayı kapat" data-a="kapat">×</button>
      <div class="yuk"><span>${S.inv.length} / ${S.bag} bölme</span><meter min="0" value="${S.inv.length}" max="${S.bag}"></meter><span>${S.bag-S.inv.length} boş</span></div>
      <div class="tabs">${tabs}</div><div class="cantagovde"><div class="bolmeler">${items||'<p>Burada eşya yok.</p>'}</div><section class="detay">${info}</section></div>
      <details class="kusam"><summary>Kuşandıkların · ${S.giyim==='casus'?'Casus kıyafeti':KIYAFET[S.giyim]?.ad||'Kaftan'}</summary>
      <ul class="gear">${S.maymuncuk?'<li><span><b>Maymuncuk</b><small>Kilitli ev kapılarında kullanılır</small></span>Kemerde</li>':''}${S.giyim==='casus'?'<li>Casus kıyafeti<button data-a="csc">Çıkar</button></li>':''}${S.dolap.map(k=>{a['ky_'+k]=()=>{this.kapa();P.giyKiyafet(k)};return`<li><span><b>${KIYAFET[k].ad}</b><small>${KIYAFET[k].ne}</small></span><button data-a="ky_${k}">${S.giyim===k?'Çıkar':'Giy'}</button></li>`}).join('')}${ek}</ul></details>
      <div class="row erisim"><button data-a="bec">Beceriler${S.puan?' ('+S.puan+')':''}</button><button data-a="tar">Tarifler</button>${S.buyu.length?'<button data-a="buy">Büyüler</button>':''}<button data-a="kapat">Oyuna dön</button></div>`,a,false);
    this.kapanmaz=false;dlg.classList.add('canta');
    const next=dlg.querySelector(onay?'[data-a="iptal"]':'[data-a="item_'+id+'"]');
    if(next){next.focus({preventScroll:true});const parent=next.parentElement;if(!onay&&next.offsetTop+next.offsetHeight>parent.clientHeight)parent.scrollTop=Math.max(0,next.offsetTop-parent.clientHeight+next.offsetHeight)}
  },
  esya(i){if(S.inv[i])this.canta(S.inv[i].id)},
  beceri(){this.ac('Beceriler',`<p>Seviye ${S.lvl}, tecrübe ${S.xp}/${xpNeed()}. Kullanılacak puan: <b>${S.puan}</b><br>Namın: <b>${NAM[namKat()][1]}</b> (${S.nam})</p><ul class="bec">${Object.entries(BECERI).map(([k,[a,n]])=>`<li><span><b>${a}</b>${n}</span><span class="bar"><i style="width:${S.bec[k]*10}%"></i></span><button data-a="${k}" ${S.puan&&S.bec[k]<10?'':'disabled'} aria-label="${a} artır">${S.bec[k]}<b> +</b></button></li>`).join('')}</ul>`,Object.fromEntries(Object.keys(BECERI).map(k=>[k,()=>{S.puan--;S.bec[k]++;if(k==='can')P.hp+=14;save();sfx('iyi');this.beceri()}])))},
  sise:c=>`<svg viewBox="0 0 40 56" aria-hidden="true"><path fill="#a8703a" d="M15 1h10v9H15z"/><path fill="#dbe9f0" stroke="#16317f" stroke-width="2" d="M16 10h8v10q12 6 12 19 0 15-16 15T4 39q0-13 12-19Z"/><path fill="${c}" d="M7 36q13-6 26 0 2 16-13 16T7 36Z"/></svg>`,
  tarif(){this.ac('Tarif kitabı',`<ul class="tarif">${Object.keys(TARIF).map(k=>{const v=S.tarif.includes(k),t=TARIF[k];return`<li class="${v?'':'yok'}">${this.sise(v?ITEM[k].c:'#c4ced6')}<div><b>${v?ITEM[k].ad:'Bilinmeyen tarif'}</b><span>${v?t.m.map(m=>`${nokta(HERB[m].c)}${HERB[m].ad} (${say(m)})`).join(' '):`Büyücüden ${t.f} akçeye, Otacı Nine’den daha ucuza öğrenilir`}</span>${v?`<span>${ITEM[k].ne}</span>`:''}</div></li>`}).join('')}</ul>`)},
  buyuler(){this.ac('Büyüler',`<div class="sec">${S.buyu.map(k=>`<button data-a="${k}" class="${S.buyuSec===k?'go':''}">${BUYU[k].ad}: ${BUYU[k].ne}</button>`).join('')}</div>`,Object.fromEntries(S.buyu.map(k=>[k,()=>{S.buyuSec=k;save();this.hud();this.buyuler()}])))},
  sandik(){const li=(a,p)=>a.length?a.map((x,i)=>`<button class="slot" data-a="${p}${i}">${simge(x.id)}<b>${ITEM[x.id].ad}</b><small>${x.n}</small></button>`).join(''):'<p>Boş</p>',A={};S.inv.forEach((x,i)=>A['c'+i]=()=>{const id=x.id;if(ekle(id,1,S.sandik,30))cikar(id);else this.toast('Sandığın dolu');this.sandik()});S.sandik.forEach((x,i)=>A['s'+i]=()=>{const id=x.id;if(ekle(id))cikar(id,1,S.sandik);else this.toast('Çantan dolu');this.sandik()});this.ac('Sandık',`<h3>Çantan: dokununca sandığa koyar</h3><div class="slots">${li(S.inv,'c')}</div><h3>Sandık: dokununca çantana alır</h3><div class="slots">${li(S.sandik,'s')}</div>`,A)},
  /* dükkân satırı */
  mal(rows){return`<ul class="mal">${rows.map(r=>`<li><span><b>${r.ad}</b>${r.ne}</span>${r.b.map(([a,t,off])=>`<button data-a="${a}" ${off?'disabled':''}>${t}</button>`).join('')}</li>`).join('')}</ul>`},
  ode(f,fn){if(S.akce<f)return this.toast('Akçen yetmiyor');addAkce(-f);sfx('para');fn();save();this.hud()},
  demirci(){const A={},row=(k,t)=>{const g=GEAR[k][t],s=S.gear[k],var_=s>=t,ore=t*2,bek=S.bec.demir<t-2;const ne=k==='zirh'?`Hasarı %${Math.round(g.d*100)} azaltır`:`Hasar ${g.d}`;A[`a${k}${t}`]=()=>this.ode(g.f,()=>{S.gear[k]=t;S.kal[k]=0;P.build();this.demirci()});A[`d${k}${t}`]=()=>{if(say('cevher')<ore)return this.toast(`${ore} demir cevheri gerek. Yaylada bulunur`);cikar('cevher',ore);uretDemir(k,t)};
      return{ad:g.ad,ne:k!=='yay'?`${ne} · ${ore} cevher${bek?` · demircilik ${t-2} ister`:''}`:ne,b:var_?[['x',s===t?'Sende':'Geçtin',1]]:k==='yay'?[[`a${k}${t}`,akT(g.f)]]:[[`a${k}${t}`,akT(g.f)],[`d${k}${t}`,'Kendin döv',bek]]}};
    const al=aletMal(this,()=>this.demirci());this.ac('Demirci',`<p>Hazır alabilirsin ya da demiri örste kendin döversin. Cevherin: <b>${say('cevher')}</b></p>${al.html}<h3>Kılıçlar</h3>${this.mal([2,3,4,5].map(t=>row('kilic',t)))}<h3>Hançerler</h3>${this.mal([2,3].map(t=>row('hancer',t)))}<h3>Zırhlar</h3>${this.mal([1,2,3,4].map(t=>row('zirh',t)))}<h3>Yay ve diğerleri</h3>${this.mal([...[2,3].map(t=>row('yay',t)),{ad:'10 ok',ne:`Sende ${S.oklar}/${S.kuburMax}`,b:[['ok','20 akçe',S.oklar>=S.kuburMax]]},{ad:'Demir cevheri',ne:ITEM.cevher.ne,b:[['cv',akT(ITEM.cevher.f)]]},{ad:'Zehirli yüzük',ne:ITEM.yuzuk.ne,b:[['yz',akT(ITEM.yuzuk.f),say('yuzuk')>0]]}])}`,
      {...A,...al.act,ok:()=>this.ode(20,()=>{S.oklar=Math.min(S.kuburMax,S.oklar+10);this.demirci()}),cv:()=>this.al('cevher',()=>this.demirci()),yz:()=>this.al('yuzuk',()=>this.demirci())})},
  al(id,son){if(S.akce<ITEM[id].f)return this.toast('Akçen yetmiyor');if(!ekle(id))return this.toast('Çantan dolu');addAkce(-ITEM[id].f);sfx('para');this.hud();son()},
  buyucu(){const A={},ik=Object.keys(TARIF);const iks=ik.map(k=>{const t=TARIF[k],b=S.tarif.includes(k),bek=S.bec.buyu<t.s,ek=t.m.some(m=>!say(m));A['a'+k]=()=>this.al(k,()=>this.buyucu());A['t'+k]=()=>this.ode(t.f,()=>{S.tarif.push(k);sfx('iyi');this.buyucu()});A['u'+k]=()=>{if(ek)return this.toast('Malzemen eksik: '+t.m.filter(m=>!say(m)).map(m=>HERB[m].ad).join(', '));uretIksir(k)};
      return{ad:ITEM[k].ad,ne:`${ITEM[k].ne}${b?' · '+t.m.map(m=>`${HERB[m].ad} (${say(m)})`).join(', '):''}${bek?` · büyücülük ${t.s} ister`:''}`,b:[['a'+k,akT(ITEM[k].f)],b?['u'+k,'Kendin yap',bek]:['t'+k,`Tarif ${t.f}`]]}});
    const bu=Object.keys(BUYU).map(k=>{const b=BUYU[k];A['b'+k]=()=>this.ode(b.f,()=>{S.buyu.push(k);S.buyuSec=k;this.buyucu()});return{ad:b.ad,ne:b.ne+(b.s?` · büyücülük ${b.s} ister`:''),b:[['b'+k,S.buyu.includes(k)?'Biliyorsun':akT(b.f),S.buyu.includes(k)||S.bec.buyu<b.s]]}});
    const sat=S.inv.filter((x,i,a)=>a.findIndex(y=>y.id===x.id)===i&&!['yuzuk','casus','et'].includes(x.id)&&!ITEM[x.id].post).map(x=>{const f=satisF(Math.max(3,Math.floor(ITEM[x.id].f*.5)));A['s'+x.id]=()=>{cikar(x.id);addAkce(f);sfx('para');this.hud();this.buyucu()};return{ad:ITEM[x.id].ad,ne:`Sende ${say(x.id)}`,b:[['s'+x.id,`Sat ${f}`]]}});
    this.ac('Büyücü Mürüvet',`<h3>İksir ve zehir</h3>${this.mal(iks)}<h3>Büyüler</h3>${this.mal(bu)}<h3>Sat</h3>${sat.length?this.mal(sat):'<p>Satacak malın yok. Yayladan ot getirirsen alırım.</p>'}`,A)},
  derici(){const i=FIYAT.kapasite.indexOf(S.bag),n=FIYAT.kapasite[i+1],r=[];if(n)r.push({ad:`${n} bölmeli çanta`,ne:`Şimdiki çantan ${S.bag} bölme`,b:[['bag',akT(FIYAT.f[i+1])]]});r.push({ad:'İpek kement',ne:'Arkadan yaklaşınca hiç ses çıkarmadan boğar',b:[['kem',S.kement?'Sende':'160 akçe',S.kement]]},{ad:'Keçe tabanlı çarık',ne:'Koşarken daha az duyulursun',b:[['car',S.carik?'Sende':'190 akçe',S.carik]]},{ad:'Büyük ok kuburu',ne:'35 ok taşırsın',b:[['kub',S.kuburMax>20?'Sende':'150 akçe',S.kuburMax>20]]});
    this.ac('Derici',this.mal(r),{bag:()=>this.ode(FIYAT.f[i+1],()=>{S.bag=n;this.derici()}),kem:()=>this.ode(160,()=>{S.kement=1;this.derici()}),car:()=>this.ode(190,()=>{S.carik=1;this.derici()}),kub:()=>this.ode(150,()=>{S.kuburMax=35;S.oklar+=10;this.derici()})})},
  atci(){const kn=S.katir.length;this.ac('Atçı',`<h3>Atlar</h3>${this.mal([2,3,4].map(t=>({ad:GEAR.at[t].ad,ne:`Dörtnala hızı ${GEAR.at[t].d}, seninki ${GEAR.at[S.gear.at].d}`,b:[['t'+t,S.gear.at>=t?'Sende':akT(GEAR.at[t].f),S.gear.at>=t]]})))}<h3>Yük hayvanı</h3>${this.mal([{ad:'Katır',ne:`${KYUK} odun taşır, yularla atının peşinden gelir. Sende ${kn}/3`,b:[['kt',kn>=3?'Ahır dolu':akT(KATIR_F[kn]),kn>=3]]}])}`,Object.assign(Object.fromEntries([2,3,4].map(t=>['t'+t,()=>this.ode(GEAR.at[t].f,()=>{S.gear.at=t;save();const o=G.L.at;G.L.scene.remove(o.g.root);if(P.ride)P.in();atKoy(G.L,t,o.pos.x,o.pos.z,o.yaw);KATIR.yuk(G.L);this.atci()})])),{kt:()=>this.ode(KATIR_F[kn],()=>{const s={n:0};S.katir.push(s);save();KATIR.koy(G.L,s);KATIR.yuk(G.L);this.atci()})}))},
  vezir(){const h=S.hain,n=Object.keys(S.done).length;this.konus('Vezir',n?'Haberin senden önce geldi. Sıradaki sefer hazır, kum saati de öyle.':'Sultanımız seni bekliyordu. Kum saati hazır. İlk durağın Eflak.',[['Seferleri göster',()=>this.harita()],...(n>=3&&h<2?[['Haini açıkla',()=>this.hain()]]:[]),['İpuçlarını oku',()=>this.ipucu()],['Ayrıl',0]])},
  ipucu(){const l=BOLUM.filter(b=>S.done[b.id]);this.ac('İçimizdeki hain',`<p>Payitaht’tan biri düşmana haber satıyor. Her görev yeni bir ipucu getirir.</p>${l.length?`<ul class="ipu">${l.map(b=>`<li><b>${b.sehir}</b>${b.ipucu}</li>`).join('')}</ul>`:'<p>Henüz ipucun yok.</p>'}`)},
  hain(){this.konus('Vezir','Emin misin? Yanlış kişiyi söylersen gerçek hain tetikte olur.',SUPHELI.map((s,i)=>[s,()=>{if(i===HAIN){S.hain=2;addAkce(1500);addXp(400);this.konus('Vezir','Safi’nin odasında duka dolu bir sandık bulduk. Devlet sana borçlu. Bu 1500 akçe senin.',[['Sağ ol',0]]);sfx('seviye')}else{addAkce(-150);this.konus('Vezir',`${s} suçsuz çıktı. Diyetini senden kestik: 150 akçe. İpuçlarını yeniden oku.`,[['Anladım',0]])}}]))},
  nine(){const A={},r=Object.keys(TARIF).filter(k=>!S.tarif.includes(k)).map(k=>{const f=Math.round(TARIF[k].f*.35),m=TARIF[k].m.map(x=>HERB[x].ad).join(', ');A['t'+k]=()=>this.ode(f,()=>{S.tarif.push(k);sfx('iyi');this.nine()});A['o'+k]=()=>{const c=['papatya','nane'];if(c.some(x=>!say(x)))return this.toast('Papatya ve nane getir, öğreteyim');c.forEach(x=>cikar(x));S.tarif.push(k);save();sfx('iyi');this.hud();this.nine()};return{ad:ITEM[k].ad,ne:ITEM[k].ne,b:[['t'+k,akT(f)],['o'+k,'Ot karşılığı']]}});
    this.ac('Otacı Nine',`<p class="soz">Paran yoksa dert etme evladım. Bana bir papatya, bir nane getir, tarifi söyleyeyim.</p>${r.length?this.mal(r):'<p>Bildiğim her şeyi öğrendin.</p>'}`,A)},
  arsa(i){const a=ARSA[i];this.ac('Dükkân aç',`<p>Bu arsa ${akT(a.f)}. Saatte yaklaşık ${a.g} akçe kazandırır. Oyunda bir saat, gerçekte bir dakikadır.</p><label for="dT">Ne dükkânı?</label><select id="dT">${ZANAAT.map(z=>`<option>${z}</option>`).join('')}</select><label for="dA">Tabelada ne yazsın?</label><input type="text" id="dA" maxlength="18" autocomplete="off" value="${esc(S.alias)} Meyhanesi"><div class="row"><button class="go" data-a="al">${akT(a.f)} öde ve aç</button></div>`,{al:()=>{const ad=$('dA').value.trim()||$('dT').value,tur=$('dT').value;this.ode(a.f,()=>{S.dukkan[i]={ad,tur,fiyat:1,sev:1,son:Date.now()};save();this.kapa();this.karart('Tabela asıldı.',()=>{const x=P.p.x,z=P.p.z;sehirKur();P.reset(x,z-1,0);this.hud()})})}})},
  dukkan(i){const d=S.dukkan[i],b=birikim(i),gun=Math.round(ARSA[i].g*(1+.35*(d.sev-1))*gelirK(d.fiyat)),yf=Math.round(ARSA[i].f*.7*d.sev);
    this.ac(d.ad,`<p>${d.tur}, ${d.sev}. kademe. Saatte ${gun}, günde ${gun*24} akçe getirir.</p><p class="buyuk">${akT(b)}<small> kasada</small></p><label for="fy">Fiyatlar: <output id="fo"></output></label><input type="range" id="fy" min="0.8" max="2.6" step="0.1" value="${d.fiyat}"><div class="row"><button class="go" data-a="topla" ${b?'':'disabled'}>Kasayı boşalt</button><button data-a="yuk" ${d.sev>=5?'disabled':''}>${d.sev>=5?'En üst kademe':`Büyüt: ${akT(yf)}`}</button></div>`,{
      topla:()=>{const r=Math.max(0,d.fiyat-1.25)*.42;d.son=Date.now();addAkce(b);sfx('para');this.hud();if(Math.random()<r){this.kapa();S.suc.push('pahali');save();this.konus('Muhtesip',`Narh belli, senin fiyatın belli. ${d.ad} için kadının önüne çıkacaksın.`,[['Kadıya git',()=>G.L.tutukla()],['Kaç',()=>sucIsle('pahali','Muhtesip asesleri çağırdı')]])}else this.dukkan(i)},
      yuk:()=>this.ode(yf,()=>{d.sev++;this.dukkan(i)})});
    const f=$('fy'),o=()=>{$('fo').textContent=d.fiyat<=.95?'ucuz':d.fiyat<=1.25?'narha uygun':d.fiyat<1.8?'pahalı, muhtesip bakabilir':'çok pahalı, yakalanabilirsin'};o();f.oninput=()=>{d.fiyat=+f.value;o()};f.onchange=()=>{save();this.dukkan(i)}},
  kadi(kendi){const say_={};S.suc.forEach(s=>say_[s]=(say_[s]||0)+1);let t=Object.entries(say_).reduce((a,[k,n])=>a+SUC[k][1]*n,0)||40;if(kendi)t=Math.round(t*.7);const son=()=>{G.L.serbest();this.hud()},zindan=()=>{this.kapa();S.dukkan.forEach(d=>{if(d)d.son=Date.now()});S.inv=S.inv.filter(x=>!ITEM[x.id].z);S.akce=Math.floor(S.akce*.5);save();this.karart('Üç gün zindanda kaldın. Zehirlerine, akçenin yarısına ve dükkân kasalarına el kondu.',son)};
    this.ac('Kadının huzurunda',`<p>${kendi?'Kendin geldiğin için ceza hafifledi.':'Subaşı seni kadının önüne çıkardı.'}</p><ul class="ipu">${Object.entries(say_).map(([k,n])=>`<li><b>${SUC[k][0]}${n>1?` × ${n}`:''}</b>${akT(SUC[k][1]*n)}</li>`).join('')}</ul><p class="buyuk">${akT(t)}<small> ceza</small></p><div class="sec"><button class="go" data-a="ode">Cezayı öde</button><button data-a="sav">Kendini savun</button><button data-a="zin">Zindana gir</button></div>`,{ode:()=>{if(S.akce<t)return this.toast('Akçen yetmiyor');addAkce(-t);sfx('para');this.kapa();this.karart('Kadı seni serbest bıraktı.',son)},sav:()=>{const ok=Math.random()<.4;this.kapa();if(ok){addAkce(-Math.min(S.akce,t*.35));this.karart('Kadı sana inandı. Cezanın küçük bir kısmını ödedin.',son)}else{t=Math.round(t*1.4);if(S.akce>=t){addAkce(-t);this.karart(`Yalanın ortaya çıktı. ${t} akçe ödedin.`,son)}else zindan()}},zin:zindan},false)},
  kaybet(b,t){G.L.bitti=1;const o=G.L.ort;if(G.L.dost){S.asker=G.L.asker0;save()}this.ac(b,`<p class="soz">${t}</p><div class="sec">${o?'':'<button class="go" data-a="y">Yeniden dene</button>'}<button data-a="s">Payitaht’a dön</button></div>`,{y:()=>{this.kapa();baslat(G.L.M,false,Math.min(S.asker,G.L.askerN||0),G.L.kusat)},s:()=>{this.kapa();git('sehir')}},false)},
  zafer(M,rut,y,q,t,ilk){const i=BOLUM.indexOf(M),n=BOLUM[i+1];this.ac(`${M.sehir} görevi tamam`,`<p class="buyuk">${rut}<small> ${{Hayalet:'· kimse seni görmedi','Gölge':'· alarm çalmadı','Fırtına':'· bütün şehir uyandı'}[rut]}</small></p><p>${y==='kacir'?`${M.ad} payitahta diri getirildi.`:`${M.ad} öldü: ${YONTEM[y].toLocaleLowerCase('tr')}.`}</p><ul class="ipu">${q.map(x=>`<li><b>${x[0]}</b>${x[1]?akT(x[1]):'Hekimbaşı'}</li>`).join('')}<li><b>Toplam</b><b>${akT(t)}</b></li></ul>${G.L.kusat?`<p><b>${M.sehir} fethedildi.</b> Seferler haritasından bu şehre gidebilir, oradaki dükkânları, kışlayı ve arenayı kullanabilir, vergisini toplayabilirsin.</p>`:''}<h3>Hainle ilgili ipucu</h3><p>${M.ipucu}</p>${ilk&&n?`<p><b>${n.sehir}</b> yolunun zinciri kırıldı.</p>`:!n?'<p><b>Bütün seferler bitti.</b> Adın hiçbir deftere yazılmadı ama devlet ayakta.</p>':''}<div class="sec"><button class="go" data-a="s">Payitaht’a dön</button><button data-a="h">Sıradaki sefer</button>${G.L.kusat?`<button data-a="f">${M.sehir} şehrine gir</button>`:''}</div>`,{f:()=>sehreGit(M.id),s:()=>{this.kapa();git('sehir','saray')},h:()=>{this.kapa();G.play=false;document.body.classList.remove('oyun');this.harita(true)}},false);if(ilk&&n)S.yeni=n.id;save()},
  harita(tek){const zn='<svg class="zincir" viewBox="0 0 200 120" preserveAspectRatio="none" aria-hidden="true">'+[[0,12,200,108],[0,108,200,12]].map(([a,b,c,d])=>Array.from({length:13},(_,i)=>{const t=i/12,x=a+(c-a)*t,y=b+(d-b)*t,r=Math.atan2(d-b,c-a)*57.3;return`<rect x="${x-10}" y="${y-(i%2?2:4.5)}" width="20" height="${i%2?4:9}" rx="4" transform="rotate(${r} ${x} ${y})" fill="${i%2?'#7f8b93':'none'}" stroke="#aab5bb" stroke-width="${i%2?0:3}"/>`}).join('')).join('')+'</svg>';
    const ac_=i=>i===0||S.done[BOLUM[i-1].id],sil=b=>{const t=b.st;return`<svg class="sil" viewBox="0 0 200 90" aria-hidden="true" preserveAspectRatio="xMidYMax slice"><rect width="200" height="90" fill="${t.sema[1]}"/><circle cx="150" cy="28" r="15" fill="#f2f4dc"/><path fill="${t.duvar}" d="M20 90V52h34V40h26V30h40v10h26v12h34v38Z"/><path fill="${t.cati}" d="${t.kule==='kubbe'?'M78 30q22-34 44 0ZM52 40q14-18 28 0ZM120 40q14-18 28 0Z':t.kule==='sogan'?'M84 30q-10-14 16-28 26 14 16 28ZM56 40q-7-10 11-20 18 10 11 20ZM122 40q-7-10 11-20 18 10 11 20Z':t.kule==='dis'?'M80 30v-7h8v7h8v-7h8v7h8v-7h8v7Z':'M76 30 100 2l24 28ZM52 40 67 18l14 22ZM119 40l14-22 15 22Z'}"/><path fill="${t.bayrak[0]}" d="M99 3h2v-1h16v9h-16v5h-2Z"/><path fill="${t.duvar2}" d="M92 90V72q8-9 16 0v18Z"/></svg>`};
    const A={ev:()=>{this.kapa();if(G.play&&!S.il)return;git('sehir')},men:()=>{this.kapa();anaMenu()}};BOLUM.forEach((b,i)=>{A['b'+i]=()=>{this.kapa();dosya(b)};A['f_'+b.id]=()=>{if(G.play&&S.il===b.id)return this.kapa();sehreGit(b.id)}});
    this.ac('Seferler',`<div class="hrt"><button data-a="ev" class="ev"><svg class="sil" viewBox="0 0 200 90" aria-hidden="true" preserveAspectRatio="xMidYMax slice"><rect width="200" height="90" fill="#4a9fc4"/><path fill="#5d7f8a" d="M62 58q38-60 76 0Z"/><path fill="#ece6d4" d="M50 90V58h100v32ZM36 90V22l4-14 4 14v68ZM156 90V22l4-14 4 14v68Z"/><path fill="#c5301e" d="M100 14h16v9h-16z"/></svg><b>Payitaht</b><span>Evin, pazar, arena, kışla ve saray</span></button>${BOLUM.filter(b=>S.fetih[b.id]).map(b=>`<button data-a="f_${b.id}" class="ev">${sil({st:{...b.st,bayrak:['#c5301e']}})}<b>${b.sehir}</b><span>Senin şehrin · ${akT(vergi(b.id))} vergi</span></button>`).join('')}${BOLUM.map((b,i)=>{const o=ac_(i),d=S.done[b.id];return`<button data-a="b${i}" ${o?'':'disabled'} class="${S.yeni===b.id?'yeni':''}">${sil(b)}${o&&S.yeni!==b.id?'':zn}<b>${b.sehir}, ${b.yil}</b><span>${o?`${b.ad}${d?` · ${d.r}`:''}${S.fetih[b.id]?' · fethedildi':''}`:'Zincirli'}</span></button>`}).join('')}</div>${G.play?'':'<div class="row"><button data-a="men">Ana menü</button></div>'}`,A,!!G.play);this.kapanmaz=!G.play;if(S.yeni){delete S.yeni;save()}},
  karakter(ayna){karakterEkran(ayna)}
};
// Çantada da Tab ile odağı pencere içinde gezin.
dlg.addEventListener('keydown',e=>{
  if(e.key!=='Tab'||UI.tusBekle)return;
  e.stopPropagation();
  const list=[...dlg.querySelectorAll('button:enabled,input:enabled,select:enabled,a[href],summary,textarea:enabled')].filter(el=>el.getClientRects().length);
  const i=list.indexOf(document.activeElement);
  if(list.length && (e.shiftKey?i<=0:i===list.length-1)){
    e.preventDefault();list[e.shiftKey?list.length-1:0].focus()
  }
});
dlg.addEventListener('cancel',e=>{if(UI.kapanmaz)e.preventDefault()});
dlg.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const a=b.dataset.a;if(a==='kapat'){UI.kapa();return}const f=UI.act[a];if(f){sfx('tik');f()}});
dlg.addEventListener('close',()=>{UI.tusBekle='';document.body.append($('toasts'));if(G.play)UI.hud();if(inGame())G_lock()});
$('silah').addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(b&&inGame())P.sec(b.dataset.w)});
$('hizli').addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(b&&inGame())({can:()=>P.icIksir(),sis:()=>P.sisAt(),buyu:()=>P.buyu(),emir:()=>$('emir').classList.toggle('ac'),dunya:()=>UI.dunya(),canta:()=>UI.canta(),onl:()=>UI.online(),tp:()=>AG.isinlan(),yaz:()=>UI.yaz(),kam:()=>G.kamera(),dur:()=>UI.duraklat()})[b.dataset.h]()});
$('emir').addEventListener('click',e=>{const b=e.target.closest('[data-e]');if(b&&inGame()){emirVer(b.dataset.e);$('emir').classList.remove('ac')}});

$('mendil').addEventListener('click',()=>{if(inGame()&&G.L?.halay?.biz)IN.jump=true});
$('istem').addEventListener('pointerdown',e=>{if(inGame()){e.preventDefault();IN.use=true}});
$('silah').addEventListener('contextmenu',e=>e.preventDefault());
