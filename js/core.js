/* kayıt, ses, girdi */
const $=i=>document.getElementById(i),KEY='hafiye-1';
let G_lock=()=>{};
const S={maymuncuk:0,tuslar:{},sakin:false,isaret:true,ters:false,music:45,fx:60,anim:true,cone:true,rag:true,kan:true,hafif:false,parlak:50,sens:50,found:[],alias:'',look:null,akce:120,xp:0,lvl:1,puan:0,
  bec:{can:0,dayan:0,guc:0,zipla:0,ok:0,kilic:0,demir:0,buyu:0},gear:{kilic:1,hancer:1,yay:1,zirh:0,at:1,nacak:0,cekic:0},kal:{kilic:0,hancer:0,zirh:0},oklar:12,kuburMax:20,kement:0,carik:0,
  bag:8,inv:[],sandik:[],tarif:['can'],buyu:[],buyuSec:'',done:{},dukkan:[null,null,null,null],suc:[],hain:0,giyim:'',fov:25,saat:9,gun:1,soy:{},kisla:0,asker:0,cesetAraba:0,kocbasi:0,lagim:0,direk:0,nam:0,fetih:{},il:'',ilv:{},turn:0,ceset:{n:0,v:0},kaftan:'#157f86',ogren:{},son:0,online:true,duello:{k:0,y:0},tanidik:{},dolap:[],katir:[],atOdun:0,yapi:[],kale:null,magara:{},kesif:'',hzm:[],kurek:0};
const DEF=JSON.parse(JSON.stringify(S));
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
for(const k of['bec','gear','kal'])S[k]={...DEF[k],...S[k]};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
function yeniOyun(){const k=['tuslar','sakin','isaret','ters','music','fx','anim','cone','rag','kan','hafif','parlak','sens','found','fov','online','tanidik'],o={};k.forEach(i=>o[i]=S[i]);Object.assign(S,JSON.parse(JSON.stringify(DEF)),o);P.sonW=null;P.w="el";S.inv=[{id:'casus',n:1},{id:'can',n:1}];S.v2=1;S.son=Date.now();save()}
const maxHp=()=>G.L?.esit||100+S.bec.can*14,maxSt=()=>100+S.bec.dayan*14,xpNeed=()=>Math.round(130*Math.pow(S.lvl,1.6));
function addXp(n){S.xp+=n;while(S.xp>=xpNeed()){S.xp-=xpNeed();S.lvl++;S.puan+=2;UI.toast(`Seviye ${S.lvl}. İki beceri puanın var.`);sfx('seviye')}save()}
function addAkce(n){S.akce=Math.max(0,Math.round(S.akce+n));save()}
const say=id=>S.inv.reduce((t,x)=>t+(x.id===id?x.n:0),0);
function ekle(id,n=1,arr=S.inv,cap=S.bag){while(n>0){let s=arr.find(x=>x.id===id&&x.n<ITEM[id].n);if(!s){if(arr.length>=cap)return false;arr.push(s={id,n:0})}s.n++;n--}save();return true}
function cikar(id,n=1,arr=S.inv){while(n>0){const i=arr.findIndex(x=>x.id===id);if(i<0)return false;if(--arr[i].n<=0)arr.splice(i,1);n--}save();return true}

/* eski kayıtlara casus kıyafeti */
function gocur(){if(S.v2)return;S.v2=1;if(S.look&&S.giyim!=='casus'&&!say('casus')&&!ekle('casus'))ekle('casus',1,S.sandik,99);save()}

/* ses */
let cikis=null;let ac,mg,fg,step=0,noiseB;const cache={};
const H=[146.8,155.6,185,196,220,233.1,261.6,293.7];
const M=[0,-1,1,2,1,-1,0,-1,3,2,1,-1,2,1,0,-1,4,-1,5,4,3,2,-1,1,4,3,2,1,0,-1,-1,-1];
const buf=f=>{const n=ac.sampleRate*1.8|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0),p=Math.round(ac.sampleRate/f);for(let i=0;i<n;i++)d[i]=i<p?Math.random()*2-1:(d[i-p]+(i>p?d[i-p-1]:0))*.4975;return b};
const pluck=(f,out,t=0,g=.5)=>{const s=ac.createBufferSource(),v=ac.createGain();s.buffer=cache[f]??=buf(f);v.gain.value=g;s.connect(v).connect(out);s.start(ac.currentTime+t)};
const vol=()=>{if(ac){mg.gain.value=S.music/100*.4;fg.gain.value=S.fx/100*.7}};
const tone=(f,t,d,g,type='sine',f2)=>{const o=ac.createOscillator(),v=ac.createGain(),T=ac.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,T);f2&&o.frequency.exponentialRampToValueAtTime(f2,T+d);v.gain.setValueAtTime(g,T);v.gain.exponentialRampToValueAtTime(.001,T+d);o.connect(v).connect(cikis||fg);o.start(T);o.stop(T+d)};
const noise=(t,d,g,fr,q=1)=>{const s=ac.createBufferSource(),v=ac.createGain(),b=ac.createBiquadFilter(),T=ac.currentTime+t;s.buffer=noiseB;b.type='bandpass';b.frequency.value=fr;b.Q.value=q;v.gain.setValueAtTime(g,T);v.gain.exponentialRampToValueAtTime(.001,T+d);s.connect(b).connect(v).connect(cikis||fg);s.start(T,Math.random());s.stop(T+d)};
/* borazan: süzgeçten geçen testere dalgası */
const boruTon=(f,t,d,g)=>{const T=ac.currentTime+t,v=ac.createGain(),b=ac.createBiquadFilter();b.type='lowpass';b.Q.value=1.4;b.frequency.setValueAtTime(260,T);b.frequency.linearRampToValueAtTime(1500,T+.22);b.frequency.linearRampToValueAtTime(900,T+d);v.gain.setValueAtTime(.0001,T);v.gain.linearRampToValueAtTime(g,T+.09);v.gain.setValueAtTime(g*.85,T+d*.8);v.gain.linearRampToValueAtTime(.0001,T+d);b.connect(v).connect(cikis||fg);for(const[k,a]of[[1,1],[1.006,.7],[.5,.35]]){const o=ac.createOscillator(),w=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f*k*.96,T);o.frequency.linearRampToValueAtTime(f*k,T+.12);w.gain.value=a*.5;o.connect(w).connect(b);o.start(T);o.stop(T+d+.05)}};
let tension=0;
const tick=()=>{if(S.music>0&&!document.hidden&&!G.L?.halay?.duy){if(tension){tone(step%4?58:72,0,.22,.5,'sine',38);if(step%8===6)pluck(H[1],mg,0,.5);if(step%8===0)pluck(H[4]/2,mg,0,.6)}else{const n=M[step%M.length];if(n>=0)pluck(H[n],mg,0,.55);if(step%8===0)pluck(73.4,mg,0,.7)}step++}setTimeout(tick,tension?250:step%4?380:430)};
const wake=()=>{if(ac){ac.state==='suspended'&&ac.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{ac=new A();mg=ac.createGain();fg=ac.createGain();mg.connect(ac.destination);fg.connect(ac.destination);noiseB=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=noiseB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;vol();tick()}catch{ac=null}};
addEventListener('pointerup',wake);addEventListener('keydown',wake);
function sfx(n,g=1){if(!ac||!S.fx)return;({
  kes:()=>{noise(0,.06,.8*g,700,1.1);tone(170,0,.1,.4*g,'square',80);noise(.03,.1,.25*g,2100,1)},devril:()=>{for(let i=0;i<7;i++)noise(i*.09,.12,.3*g,rand(300,900),1.2);noise(.55,.7,.5*g,260,.5);tone(180,0,.8,.12*g,'sawtooth',60)},
  ulu:()=>{tone(320,0,.5,.16*g,'sawtooth',620);tone(620,.45,1.1,.16*g,'sawtooth',430)},homur:()=>{tone(95,0,.7,.4*g,'sawtooth',60);noise(0,.7,.4*g,190,.7)},
  tik:()=>pluck(H[4],fg),ac:()=>pluck(H[0],fg),iyi:()=>{pluck(H[2],fg);pluck(H[4],fg,.12);pluck(H[7],fg,.24)},seviye:()=>[0,2,4,7].forEach((i,t)=>pluck(H[i]*1.0,fg,t*.1,.7)),
  adim:()=>noise(0,.07,.16*g,240,.8),nal:()=>{noise(0,.05,.3*g,700,2);noise(.09,.05,.22*g,560,2)},savur:()=>noise(0,.16,.25,1500,.7),vur:()=>{noise(0,.12,.6,380,.8);tone(130,0,.12,.4,'sine',60)},celik:()=>{tone(2300,0,.25,.12,'triangle',1700);noise(0,.05,.4,3200,2)},ok:()=>noise(0,.13,.35,2100,1.5),
  kumas:()=>{for(let i=0;i<3;i++)noise(i*.13,.16,.17*g,rand(900,1900),.6)},kanca:()=>{tone(1650,0,.3,.16*g,'triangle',1500);tone(2480,.02,.2,.1*g,'triangle');noise(0,.05,.3*g,2800,3)},ip:()=>noise(0,.22,.14*g,620,1.5),saman:()=>{for(let i=0;i<5;i++)noise(i*.05,.14,.2*g,rand(1800,3600),.8)},him:()=>{tone(150,0,.13,.2*g,'sawtooth',128);tone(120,.17,.24,.2*g,'sawtooth',172)},
  dusus:()=>{noise(0,.2,.5,140,.6);tone(80,0,.2,.4,'sine',40)},duduk:()=>{for(let i=0;i<3;i++)tone(2100,i*.22,.18,.16,'square',2350)},can:()=>{for(let i=0;i<7;i++){tone(620,i*.55,1.3,.3);tone(1240,i*.55,.8,.12);tone(1710,i*.55,.5,.07)}},boru:()=>{tone(196,0,1.1,.16,'sawtooth',220);tone(262,1,1.3,.16,'sawtooth',262)},
  borazan:()=>{const u=[[0,174.6,1.5],[1.7,174.6,.28],[2.05,233.1,1.8],[4.2,174.6,.28],[4.55,261.6,2.6]];for(const[t,f,d]of u)boruTon(f,t,d,.34*g);for(const[t,f,d]of u.slice(0,3))boruTon(f*.75,t+3.1,d,.13*g)},ciglik:()=>{tone(620,0,.34,.2*g,'sawtooth',980);tone(900,.36,.3,.16*g,'sawtooth',560)},balta:()=>{noise(0,.09,1.1,300,.7);tone(95,0,.22,.7,'sine',38)},
  kaz:()=>{noise(0,.07,.5*g,900,1.2);tone(150,0,.1,.3*g,'sine',70);noise(.05,.18,.2*g,420,.7)},tas:()=>{tone(1700,0,.09,.13*g,'triangle',1100);noise(0,.06,.5*g,2400,1.6);noise(.04,.22,.25*g,600,.7)},toprak:()=>{for(let i=0;i<4;i++)noise(i*.06,.2,.2*g,rand(300,800),.6)},tahta:()=>{noise(0,.1,.5*g,520,1.4);tone(210,0,.12,.25*g,'square',120);noise(.09,.12,.3*g,900,1.2)},catirti:()=>{for(let i=0;i<3;i++)tone(rand(150,260),i*.09,.07,.12*g,'sawtooth',rand(90,140))},yikil:()=>{noise(0,1.5,.9*g,160,.4);tone(60,0,.9,.6*g,'sine',26);for(let i=0;i<9;i++)noise(.1+i*.12,.16,.35*g,rand(250,1100),.8)},tekerlek:()=>{tone(rand(260,330),0,.22,.05*g,'sawtooth',rand(190,240));noise(0,.2,.16*g,240,.8)},tezahurat:()=>{for(let i=0;i<5;i++)noise(i*.16,.9,.13*g,rand(500,1300),.5)},
  patla:()=>{noise(0,1.4,1.2,90,.4);tone(70,0,1,1,'sine',25)},iksir:()=>{for(let i=0;i<6;i++)tone(rand(300,700),i*.06,.12,.14,'sine',rand(600,1000))},supe:()=>tone(430,0,.18,.12,'triangle',520),para:()=>{tone(1900,0,.12,.13,'triangle');tone(2500,.07,.2,.13,'triangle')},cam:()=>{for(let i=0;i<9;i++)noise(i*.03,.2,.4,rand(2500,6000),4)}
})[n]?.()}

/* dünyadaki bir noktadan gelen ses: uzaklıkla kısılır, sağdan ya da soldan duyulur */
function sfxYer(n,x,z,men=18,g=1){if(!ac||!S.fx)return;const dx=x-P.p.x,dz=z-P.p.z,d=Math.hypot(dx,dz);if(d>men)return;const v=ac.createGain();v.gain.value=Math.pow(1-d/men,1.6);let u=v;if(ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=d<.5?0:clamp((-dx*Math.cos(P.yaw)+dz*Math.sin(P.yaw))/d,-1,1)*.85;v.connect(p);u=p}u.connect(fg);cikis=v;try{sfx(n,g)}finally{cikis=null}setTimeout(()=>u.disconnect(),2500)}

/* girdi */
const K={},IN={mx:0,my:0,lx:0,ly:0,atk:false,atkHit:false,block:false,run:false,jump:false,crouch:false,use:false,locked:false,touch:matchMedia('(pointer:coarse)').matches};
const inGame=()=>G.play&&!UI.busy();
/* Kısayollar, eski kayıtlarla uyumlu bir eşleme tablosunda tutulur. */
const tuslar={KeyZ:'Takla',KeyL:'Tekme',KeyW:'İleri',KeyS:'Geri',KeyA:'Sola',KeyD:'Sağa',KeyE:'Etkileşim',Space:'Zıpla',KeyC:'Eğil',ShiftLeft:'Koş',KeyI:'Çanta',KeyV:'Kamera',KeyH:'Can iksiri',KeyG:'Sis şişesi',KeyQ:'Büyü',KeyK:'Beceriler',KeyT:'Tarifler',KeyX:'Kazma',KeyR:'Destek direği',KeyB:'Önceki silah',KeyM:'İşaretler',KeyJ:'Arkadaşına ışınlan',KeyN:'Dünya haritası'};
const tusAd=k=>({ShiftLeft:'Sol Shift',Space:'Boşluk',ShiftRight:'Sağ Shift',Tab:'Tab'}[k]||k.replace('Key',''));
const tusKod=k=>S.tuslar?.[k]||k,tusYazi=k=>tusAd(tusKod(k));
const islev=c=>Object.keys(tuslar).find(k=>tusKod(k)===c)||(!tuslar[c]?c:'');
function durGirdi(){
 for(const k in K)K[k]=0;
 IN.mx=IN.my=IN.lx=IN.ly=0;IN.atk=IN.atkHit=IN.block=IN.use=IN.jump=false;
 $('nub').style.transform='';
 for(const b of document.querySelectorAll('#tus .on'))b.classList.remove('on')
}
function oncekiSilah(){
 if(!P.sonW||!silahVar(P.sonW)||P.sonW==='kazma'&&!S.lagim)return P.sec('el');
 P.sec(P.sonW)
}
function isaretDegistir(){S.isaret=!S.isaret;save();$('isaret').hidden=!S.isaret}
addEventListener('keydown',e=>{
 if(e.target.matches?.('input[type=text],textarea,[contenteditable=true]')||e.metaKey||e.altKey||e.isComposing)return;
 if(UI.tusBekle&&dlg.open){
   e.preventDefault();if(e.repeat)return;
   const k=UI.tusBekle;
   if(e.code!=='Escape'){
     if(!/^(Key[A-Z]|Space|ShiftLeft)$/.test(e.code)||['KeyF','KeyP','KeyO'].includes(e.code))return UI.toast('Bir harf, sol Shift veya boşluk seç. F, P ve O ayrılmıştır.');
     const eski=islev(e.code);
     if(tuslar[eski])S.tuslar[eski]=tusKod(k);
     S.tuslar[k]=e.code;save()
   }
   UI.tusBekle='';UI.tusAyar(k);return
 }
 if(e.ctrlKey&&e.code!=='ControlLeft')return;
 const c=islev(e.code);
 if(dlg.open){
   if(dlg.classList.contains('canta')&&e.target.matches?.('.bolmeler .slot')){
     if(c==='Enter'){e.preventDefault();if(!e.repeat)dlg.querySelector('[data-a="use"]:enabled')?.click();return}
     if(c?.startsWith('Arrow')){
       e.preventDefault();
       const row=e.target.parentElement,cols=getComputedStyle(row).gridTemplateColumns.split(' ').length;
       const move={ArrowLeft:-1,ArrowRight:1,ArrowUp:-cols,ArrowDown:cols}[c];
       row.children[[...row.children].indexOf(e.target)+move]?.click();return
     }
   }
   if(dlg.classList.contains('canta')&&!e.repeat&&(c==='KeyI'||c==='Tab'&&!e.shiftKey)){
     e.preventDefault();UI.kapa()
   }
   return
 }
 if(!inGame())return;
 if(G.L?.halay?.biz&&!['KeyE','KeyF','Space','Escape','KeyP','Enter'].includes(c)){e.preventDefault();return}
 if(['Space','Tab','Enter','NumpadEnter','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(c))e.preventDefault();
 if(!c||K[c]||e.repeat)return;K[c]=1;
 const n={KeyZ:()=>TALIM.start('takla'),KeyL:()=>TALIM.start('tekme'),Space:()=>IN.jump=true,KeyE:()=>IN.use=true,KeyF:()=>IN.use=true,KeyC:()=>IN.crouch=!IN.crouch,ControlLeft:()=>IN.crouch=!IN.crouch,KeyV:()=>G.kamera(),KeyQ:()=>P.buyu(),KeyO:()=>!S.online||G.L?.mod==='duello'?0:UI.online(),KeyI:()=>UI.canta(),Tab:()=>UI.canta(),KeyK:()=>UI.beceri(),KeyT:()=>UI.tarif(),KeyH:()=>P.icIksir(),KeyG:()=>P.sisAt(),KeyB:oncekiSilah,KeyN:()=>UI.dunya(),KeyM:isaretDegistir,KeyJ:()=>AG.acik()?AG.isinlan():0,Enter:()=>UI.yaz(),NumpadEnter:()=>UI.yaz(),Escape:()=>UI.duraklat(),KeyP:()=>UI.duraklat()}[c];n&&n();
 if(/^Digit[1-5]$/.test(c))P.sec(SILAH[+c[5]-1]);else if(/^Digit[67]$/.test(c)&&silahVar(SILAH[+c[5]-1]))P.sec(P.w===SILAH[+c[5]-1]?'el':SILAH[+c[5]-1]);
 if(c==='KeyX'&&S.lagim)P.sec(P.w==='kazma'?'el':'kazma');
 if(c==='KeyR'&&G.L?.yer)yerDestek();
 if(/^Digit[06789]$/.test(c))emirVer(Object.keys(EMIR)[c==='Digit0'?4:+c[5]-6])
});
addEventListener('keyup',e=>{K[islev(e.code)]=0});
addEventListener('blur',()=>{durGirdi();IN.run=false});
const SILAH=['el','hancer','kilic','yay','kement','nacak','cekic'],SILAHAD={nacak:'Balta',cekic:'Çekiç',el:'Boş el',hancer:'Hançer',kilic:'Kılıç',yay:'Yay',kement:'İpek kement',kazma:'Kazma',kurek:'Kürek'};
{
  const c=$('game');let drag=null,red=false;document.addEventListener('pointerlockerror',()=>red=true);
  const lock=()=>{if(IN.touch)return;try{const r=c.requestPointerLock();r?.catch?.(()=>red=true)}catch{red=true}};G_lock=lock;
  c.addEventListener('contextmenu',e=>e.preventDefault());
  c.addEventListener('pointerdown',e=>{if(!inGame())return;if(e.pointerType==='touch'){UI.touchOn();if(drag===null){drag=e.pointerId;c._x=e.clientX;c._y=e.clientY;try{c.setPointerCapture(e.pointerId)}catch{}}return}
    if(!IN.locked){lock();drag=e.pointerId;c._x=e.clientX;c._y=e.clientY;if(!red&&e.button===0){setTimeout(()=>{if(!IN.locked)red=true},600);return}}
    if(e.button===0){IN.atk=IN.atkHit=true}if(e.button===2)IN.block=true});
  c.addEventListener('pointermove',e=>{if(!inGame())return;if(IN.locked){IN.lx+=e.movementX;IN.ly+=e.movementY}else if(drag===e.pointerId){const m=e.pointerType==='touch'?2.1:1.6;IN.lx+=(e.clientX-c._x)*m;IN.ly+=(e.clientY-c._y)*m;c._x=e.clientX;c._y=e.clientY}});
  const up=e=>{if(e.pointerId===drag)drag=null;if(e.pointerType!=='touch'){if(e.button===0)IN.atk=false;if(e.button===2)IN.block=false}};
  addEventListener('pointerup',up);addEventListener('pointercancel',up);
  let teker=-100;
  c.addEventListener('wheel',e=>{if(!inGame()||G.L?.yer||!e.deltaY||e.ctrlKey||e.timeStamp-teker<122)return;teker=e.timeStamp;const l=SILAH.filter(silahVar),i=l.indexOf(P.w);P.sec(l[(i+(e.deltaY>0?1:-1)+l.length)%l.length])},{passive:true});
  document.addEventListener('pointerlockchange',()=>{const was=IN.locked;IN.locked=document.pointerLockElement===c;if(was&&!IN.locked&&inGame()&&$('yazi').hidden)UI.duraklat()});
  // dokunmatik kol
  const J=$('joy'),n=$('nub');let id=null;
  const mv=e=>{const b=J.getBoundingClientRect(),r=b.width/2;let x=(e.clientX-b.left-r)/r,y=(e.clientY-b.top-r)/r;const l=Math.hypot(x,y),f=l?Math.min(1,Math.max(0,(l-.09)/.91))/l:0;x*=f;y*=f;IN.mx=x;IN.my=-y;n.style.transform=`translate(${x*r*.6}px,${y*r*.6}px)`};
  J.addEventListener('pointerdown',e=>{id=e.pointerId;try{J.setPointerCapture(id)}catch{}mv(e)});J.addEventListener('pointermove',e=>{if(e.pointerId===id&&inGame())mv(e)});
  const end=e=>{if(e.pointerId!==id)return;id=null;IN.mx=IN.my=0;n.style.transform=''};J.addEventListener('pointerup',end);J.addEventListener('pointercancel',end);J.addEventListener('lostpointercapture',end);
  const hold=(i,d,u)=>{const b=$(i);b.addEventListener('pointerdown',e=>{e.preventDefault();if(!inGame())return;try{b.setPointerCapture(e.pointerId)}catch{}d();b.classList.add('on')});for(const t of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(t,()=>{if(u)u();if(i!=='tCro'&&i!=='tRun')b.classList.remove('on')})};
  hold('tAtk',()=>{IN.atk=IN.atkHit=true},()=>IN.atk=false);hold('tBlk',()=>IN.block=true,()=>IN.block=false);hold('tJmp',()=>IN.jump=true);hold('tUse',()=>IN.use=true);
  hold('tCro',()=>IN.crouch=!IN.crouch);hold('tRun',()=>IN.run=!IN.run);
}
