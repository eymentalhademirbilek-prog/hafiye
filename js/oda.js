/* Oda kodu ile bağlantı: Claude hesabı ve sunucu gerekmez.
   İki cihaz aynı kodu yazar. Kod hem buluşma yerini hem şifreyi üretir. Buluşma için herkese açık bir ileti
   aktarıcısı (MQTT) kullanılır, sonra cihazlar doğrudan (WebRTC) konuşur. Doğrudan yol kapalıysa oyun aynı
   aktarıcıdan şifreli sürer. Dışarıya Claude'daki "room" ile aynı işlevleri verir, oyunun kalanı farkı bilmez. */
const ODA={
  /* birden çok aktarıcı: biri kapalıysa öteki çalışır */
  brk:['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'],
  buz:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']},{urls:'stun:stun.cloudflare.com:3478'}],
  harf:'ABCDEFGHJKLMNPRSTUVYZ23456789',enCok:7,dogrudan:true,
  olur(){return typeof WebSocket==='function'&&!!globalThis.crypto?.subtle},
  yeniKod(){const r=crypto.getRandomValues(new Uint8Array(24));let s='';for(const x of r)if(x<232&&s.length<6)s+=this.harf[x%29];return s.length<6?this.yeniKod():s},
  duzelt(k){k=String(k||'').toLocaleUpperCase('en').replace(/İ/g,'I').replace(/[^A-Z0-9]/g,'');return k.length===6&&[...k].every(c=>this.harf.includes(c))?k:''},
  goster:k=>k.slice(0,3)+'-'+k.slice(3),
  async anahtar(kod){const e=new TextEncoder(),m=await crypto.subtle.importKey('raw',e.encode(kod),'PBKDF2',false,['deriveBits']),b=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:e.encode('hafiye-oda-1'),iterations:120000},m,384));
    return{konu:'hafiye/1/'+[...b.slice(0,16)].map(x=>x.toString(16).padStart(2,'0')).join(''),k:await crypto.subtle.importKey('raw',b.slice(16),'AES-GCM',false,['encrypt','decrypt'])}},
  ac(kod){return new Oda(kod)}};

/* küçük MQTT 3.1.1 istemcisi: bağlan, bir konuyu dinle, ileti yolla (QoS 0) */
class Aktarici{
  constructor(url,konu,al,hal){Object.assign(this,{url,konu,al,hal,acik:false,bek:1500,buf:new Uint8Array(0)});this.bagla()}
  static uz(n){const r=[];do{let b=n%128;n=n/128|0;if(n)b|=128;r.push(b)}while(n);return r}
  static yazi(s){const b=new TextEncoder().encode(s);return[b.length>>8,b.length&255,...b]}
  bagla(){if(this.bitti)return;let w;try{w=this.ws=new WebSocket(this.url,'mqtt')}catch{return this.yine()}w.binaryType='arraybuffer';this.buf=new Uint8Array(0);
    const kes=setTimeout(()=>w.close(),9000);
    w.onopen=()=>{const g=[...Aktarici.yazi('MQTT'),4,2,0,50,...Aktarici.yazi('hfy'+Math.random().toString(36).slice(2,14))];w.send(new Uint8Array([0x10,...Aktarici.uz(g.length),...g]))};
    this.duy=Date.now();w.onmessage=e=>{this.duy=Date.now();if(!(e.data instanceof ArrayBuffer))return;const a=new Uint8Array(e.data),b=new Uint8Array(this.buf.length+a.length);b.set(this.buf);b.set(a,this.buf.length);this.buf=b;this.ayir(kes)};
    w.onclose=()=>{clearTimeout(kes);clearInterval(this.nabiz);if(this.ws!==w)return;const v=this.acik;this.acik=false;if(v)this.hal();this.yine()};w.onerror=()=>{}}
  yine(){if(this.bitti)return;clearTimeout(this.yT);this.yT=setTimeout(()=>this.bagla(),this.bek);this.bek=Math.min(20000,this.bek*1.7)}
  ayir(kes){for(;;){const b=this.buf;if(b.length<2)return;let n=0,k=1,i=1;for(;;){if(i>=b.length)return;n+=(b[i]&127)*k;k*=128;if(!(b[i++]&128))break;if(i>5)return this.ws.close()}if(n>65536)return this.ws.close();if(b.length<i+n)return;const g=b.slice(i,i+n),t=b[0]>>4;this.buf=b.slice(i+n);
    if(t===2){if(g[1])return this.ws.close();clearTimeout(kes);const k=[0,1,...Aktarici.yazi(this.konu),0];this.ws.send(new Uint8Array([0x82,...Aktarici.uz(k.length),...k]))}
    else if(t===9){this.acik=true;this.bek=1500;clearInterval(this.nabiz);this.nabiz=setInterval(()=>{if(Date.now()-this.duy>38000)return this.tazele();if(this.ws.readyState===1)this.ws.send(new Uint8Array([0xc0,0]))},15000);this.hal()}
    else if(t===3){const u=(g[0]<<8|g[1])+2+((b[0]>>1&3)?2:0);this.al(g.slice(u))}}}
  tazele(){const w=this.ws;this.ws=null;clearInterval(this.nabiz);try{w.close()}catch{}const v=this.acik;this.acik=false;if(v)this.hal();this.bek=400;this.yine()}
  yolla(v){if(!this.acik||this.ws?.readyState!==1||this.ws.bufferedAmount>2e5)return false;const k=Aktarici.yazi(this.konu),h=[0x30,...Aktarici.uz(k.length+v.length),...k],p=new Uint8Array(h.length+v.length);p.set(h);p.set(v,h.length);this.ws.send(p);return true}
  kapat(){this.bitti=1;clearTimeout(this.yT);clearInterval(this.nabiz);try{if(this.ws.readyState===1)this.ws.send(new Uint8Array([0xe0,0]));this.ws.close()}catch{}}}

class Oda{
  constructor(kod){Object.assign(this,{kod,ben:Oda.kimlik(),ot:Math.floor(Math.random()*1e9),pr:{},es:new Map,hs:[],cs:[],kirli:false,no:Date.now(),gor:new Set,A:[],son:0,sonA:0,bag:null,merT:0});this.kur()}
  static kimlik(){const y=()=>Array.from(crypto.getRandomValues(new Uint8Array(9)),x=>'abcdefghijklmnopqrstuvwxyz234567'[x&31]).join('');try{const k=sessionStorage.getItem('hafiye-ben');if(/^[a-z2-7]{9}$/.test(k))return k;const n=y();sessionStorage.setItem('hafiye-ben',n);return n}catch{return y()}}
  async kur(){let a;try{a=await ODA.anahtar(this.kod)}catch{this.hata=1;return this.durum()}if(this.bitti)return;this.anh=a.k;
    this.A=ODA.brk.map(u=>new Aktarici(u,a.konu,v=>this.coz(v),()=>{this.durum();this.merhaba(0)}));
    this.t1=setInterval(()=>this.akit(),33);this.t2=setInterval(()=>this.bak(),1000);this.gT=setTimeout(()=>this.durum(),12000);this.gor_=()=>this.gorunum(document.hidden);document.addEventListener('visibilitychange',this.gor_);this.ag_=()=>{for(const a of this.A)a.tazele()};addEventListener('online',this.ag_)}
  /* telefon başka uygulamaya geçince: arkadaşlar beklesin, dönünce hemen toparlan */
  gorunum(g){this.uz=g?1:0;for(const p of this.es.values()){try{p.dc?.send(JSON.stringify({u:this.uz}))}catch{}if(!g)p.son=p.dcSon=Date.now()}if(!g)for(const a of this.A)if(Date.now()-a.duy>20000||!a.acik)a.tazele();this.merhaba(0);this.kirli=this.kirliA=true}
  /* ---- oyunun kullandığı işlevler ---- */
  connected(){return this.A.some(a=>a.acik)||[...this.es.values()].some(p=>p.dc)}
  onConnection(f){this.cs.push(f);f(this.connected())}
  onPeers(f){this.hs.push(f);this.haber([...this.peers()],[],[])}
  peers(){return[{peer:this.ben,by:null,isMe:true,sameTab:true,kind:'viewer',guest:false,presence:this.pr,updatedAt:Date.now()},...[...this.es.values()].filter(p=>p.g).map(p=>p.g)]}
  async presence(y){const p={...this.pr};for(const k in y)if(y[k]===null)delete p[k];else p[k]=y[k];if(JSON.stringify(p).length>5000)throw{code:'invalid_argument'};this.pr=p;this.kirli=this.kirliA=true}
  /* bir arkadaş aktarıcıdan geliyorsa hareketler daha geniş tamponla gösterilir */
  yavas(){for(const p of this.es.values())if(p.g&&!this.iyi(p))return true;return false}
  iyi(p){return !!p.dc&&Date.now()-p.dcSon<3500}
  kapat(){if(this.bitti)return;this.akit(1);this.gonder(0,'b');for(const p of this.es.values()){try{p.dc?.send('{"b":1}')}catch{}}this.bitti=1;clearInterval(this.t1);clearInterval(this.t2);clearTimeout(this.gT);document.removeEventListener('visibilitychange',this.gor_);removeEventListener('online',this.ag_);setTimeout(()=>{for(const p of this.es.values())this.sok(p);for(const a of this.A)a.kapat()},250)}
  /* ---- iç işleyiş ---- */
  durum(){const v=this.connected();if(v!==this.bag){this.bag=v}for(const f of this.cs)f(v)}
  haber(joined,left,updated){const peers=this.peers();for(const f of this.hs)f({peers,joined,left,updated})}
  async gonder(t,k,d,tek){const n=++this.no,ham=new TextEncoder().encode(JSON.stringify({f:this.ben,t,n,k,d}));if(!this.anh)return;const iv=crypto.getRandomValues(new Uint8Array(12)),s=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},this.anh,ham)),v=new Uint8Array(12+s.length);v.set(iv);v.set(s,12);if(tek){let n=0;for(const i of tek)if(this.A[i]?.yolla(v))n++;if(n)return}for(const a of this.A)a.yolla(v)}
  async coz(v){if(v.length<30||v.length>20000||this.bitti)return;let m;try{m=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:v.slice(0,12)},this.anh,v.slice(12))))}catch{return}
    if(this.bitti||!m||typeof m.f!=='string'||!/^[a-z2-7]{9}$/.test(m.f)||m.f===this.ben||m.t&&m.t!==this.ben||!Number.isSafeInteger(m.n))return;
    const a=m.f+m.n;if(this.gor.has(a))return;this.gor.add(a);if(this.gor.size>600)this.gor=new Set([...this.gor].slice(-300));
    let p=this.es.get(m.f);if(m.k==='b')return this.cikar(p,1);
    if(!p){if(this.es.size>=ODA.enCok)return;p={id:m.f,son:Date.now(),dn:0,sn:-1};this.es.set(m.f,p);this.merhaba(m.f);this.kirli=this.kirliA=true;if(this.ben<m.f)this.cagir(p)}
    p.son=Date.now();
    if(m.k==='h'){p.uz=m.d?.u?1:0;if(Number.isSafeInteger(m.d?.o)&&m.d.o!==p.ot){if(p.ot!==undefined){this.sok(p);p.sn=-1;p.dn=0;p.cT=0;this.kirli=this.kirliA=true}p.ot=m.d.o}if(Array.isArray(m.d?.b))p.b=m.d.b.filter(x=>Number.isInteger(x)&&x>=0&&x<9);if(!m.t&&Date.now()-(p.mT||0)>1500){p.mT=Date.now();this.merhaba(m.f)}}
    else if(m.k==='p')this.hal(p,m.d,m.n);
    else if(m.k==='o'||m.k==='a')this.isaret(p,m)}
  merhaba(t){if(!this.connected())return;this.merT=Date.now();this.gonder(t,'h',{b:this.A.map((a,i)=>a.acik?i:-1).filter(i=>i>=0),u:this.uz||0,o:this.ot})}
  hal(p,d,n){if(!d||typeof d!=='object'||Array.isArray(d)||n<=p.sn)return;p.sn=n;p.son=Date.now();const y=!p.g;p.g=Object.freeze({peer:p.id,by:null,isMe:false,sameTab:false,kind:'viewer',guest:true,presence:d,updatedAt:Date.now()});this.haber(y?[p.g]:[],[],y?[]:[p.g])}
  akit(hemen){const s=Date.now();if(this.bitti||!this.es.size)return;
    if(this.kirli||s-this.son>1400){let j=null;for(const p of this.es.values())if(p.dc&&p.dc.readyState==='open'&&p.dc.bufferedAmount<6e4){j??=JSON.stringify({n:++this.no,p:this.pr});try{p.dc.send(j)}catch{}}this.kirli=false;this.son=s}
    const u=[...this.es.values()].filter(p=>!this.iyi(p));if(u.length&&(hemen||this.kirliA&&s-this.sonA>115||s-this.sonA>1900)){this.kirliA=false;this.sonA=s;const o=this.A.map((a,i)=>i).filter(i=>this.A[i].acik&&u.every(p=>p.b?.includes(i))).slice(0,2);this.gonder(0,'p',this.pr,o.length?o:undefined)}}
  bak(){const s=Date.now();for(const p of[...this.es.values()]){if(p.dc&&!p.uz&&s-p.dcSon>9000){this.sok(p);p.cT=0;p.dn=0}if(s-p.son>(p.uz?240000:60000)){this.cikar(p);continue}if(!p.dc&&this.ben<p.id&&s-(p.cT||0)>(p.dn<3?9000:45000))this.cagir(p)}if(s-this.merT>(this.es.size?5000:3500))this.merhaba(0)}
  /* kesin: kendi isteğiyle çıktı, geri dönmesi beklenmez */
  cikar(p,kesin){if(!p||!this.es.has(p.id))return;this.es.delete(p.id);this.sok(p);if(p.g)this.haber([],[{...p.g,kesin}],[]);this.durum()}
  sok(p){const c=p.pc;p.pc=null;p.dc=null;try{c?.close()}catch{}}
  /* ---- doğrudan yol ---- */
  yeniPc(p){this.sok(p);const c=p.pc=new RTCPeerConnection({iceServers:ODA.buz});c.onconnectionstatechange=()=>{if(p.pc===c&&['failed','closed'].includes(c.connectionState)){p.dc=null;this.durum()}};return c}
  kanal(p,c,d){d.onopen=()=>{if(p.pc!==c)return;p.dc=d;p.dn=0;p.uz=0;p.son=p.dcSon=Date.now();this.kirli=true;this.durum()};d.onclose=()=>{if(p.dc===d){p.dc=null;p.cT=0;this.kirliA=true;this.durum()}};
    d.onmessage=e=>{if(typeof e.data!=='string'||e.data.length>9000)return;let m;try{m=JSON.parse(e.data)}catch{return}if(m?.b)return this.cikar(p,1);p.son=p.dcSon=Date.now();if(m?.u!==undefined){p.uz=m.u?1:0;return}p.uz=0;if(Number.isSafeInteger(m?.n))this.hal(p,m.p,m.n)}}
  toplan(c){return new Promise(r=>{if(c.iceGatheringState==='complete')return r();const t=setTimeout(r,2600);c.addEventListener('icegatheringstatechange',()=>{if(c.iceGatheringState==='complete'){clearTimeout(t);r()}})})}
  async cagir(p){if(!ODA.dogrudan||typeof RTCPeerConnection!=='function')return;p.cT=Date.now();p.dn++;const s=p.s=Math.floor(Math.random()*1e9);try{const c=this.yeniPc(p);this.kanal(p,c,c.createDataChannel('o',{ordered:false,maxRetransmits:0}));await c.setLocalDescription(await c.createOffer());await this.toplan(c);if(p.pc===c)this.gonder(p.id,'o',{s,d:c.localDescription.sdp})}catch{}}
  async isaret(p,m){const d=m.d;if(!ODA.dogrudan||typeof RTCPeerConnection!=='function'||typeof d?.d!=='string'||d.d.length>12000||!Number.isSafeInteger(d.s))return;try{
    if(m.k==='o'){if(this.ben<p.id)return;const c=this.yeniPc(p);c.ondatachannel=e=>this.kanal(p,c,e.channel);await c.setRemoteDescription({type:'offer',sdp:d.d});await c.setLocalDescription(await c.createAnswer());await this.toplan(c);if(p.pc===c)this.gonder(p.id,'a',{s:d.s,d:c.localDescription.sdp})}
    else if(p.s===d.s&&p.pc?.signalingState==='have-local-offer')await p.pc.setRemoteDescription({type:'answer',sdp:d.d})}catch{}}}
