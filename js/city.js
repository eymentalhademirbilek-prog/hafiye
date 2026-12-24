/* Payitaht: kendi şehrimiz */
const FIYAT={kapasite:[8,12,16,24],f:[0,140,340,720]};
const birikim=i=>{const d=S.dukkan[i];if(!d)return 0;const saat=Math.min(240,(Date.now()-d.son)/60000);return Math.floor(saat*ARSA[i].g*(1+.35*((d.sev||1)-1))*gelirK(d.fiyat||1))};
const gelirK=f=>f<=1?.55+.45*f:1+(f-1)*.75;
function dukkanKoy(L,x,z,ry,ad,renk,ic){ // önü açık dükkân, ry: önün baktığı yön
  const q=new Build,W=7,D=5.4,H=3.7;q.box('#d8c49c',0,H/2,-D/2,W,H,.3);for(const k of[1,-1]){q.box('#cdb78c',k*W/2,H/2,-.2,.3,H,D-.4);q.box('#6b4423',k*W/2,H/2,D/2-.2,.34,H,.34)}q.box('#8a7a66',0,.06,0,W,.12,D);q.box('#6b4423',0,H,D/2-.2,W+.3,.34,.34);q.gable(SCATI,0,H+.1,0,D+1.6,1.9,W+1,Math.PI/2);
  for(let i=0;i<7;i++)q.box(i%2?ak:renk,-3+i,2.95,D/2+.65,1,.06,1.7,{rx:.3});q.box('#7a4a24',0,.55,D/2-.9,4.4,1,.7);q.box('#5a3018',0,1.08,D/2-.9,4.7,.1,.9);for(const side of [-1,1]){q.box('#774629',side*2.15,1.68,-2.35,2.08,.09,.43);
    for(let j=0;j<5;j++){const u=side*(1.42+.36*j);q.sph(j%2?renk:'#ad663d',u,1.9,-2.32,.14,{ky:1.32,n:7});q.cyl('#d2ae70',u,2.08,-2.32,.08,.054,.11,{n:7})}}
  for(const k of [-1,1]){
    for(const y of [.25,2.42,2.61,3.41])q.box('#bb8c4d',k*3.5,y,2.5,.41,.065,.41,{t:3});
    q.box('#724227',k*2.97,3.3,2.49,1.17,.14,.18,{rz:k*.68});
    q.cyl('#bd8240',k*3,2.36,3.49,.098,.16,.26,{n:8,t:3});
    q.sph('#ffcd7d',k*3,2.14,3.49,.152,{ky:1.38,n:8});
    q.cone('#755035',k*3,1.95,3.49,.148,.16,{rx:3.14,n:8});
  }
  for(let i=0;i<21;i++)q.sph((i/3|0)%2?ak:renk,(i-10)/3,2.69,4.14,.171,{n:6,kz:.18,ky:1.1,t:2});
  for(let i=-4;i<=4;i++)q.box('#886043',i*.47,.56,2.155,.44,.78,.022,{t:13});
  q.box(renk,0,.54,2.18,1.44,.92,.036,{t:11});
  ic&&ic(q);put(L.s,q,x,0,z,ry);
  const s=Math.sin(ry),c=Math.cos(ry),A=(u,v,w,d,h)=>{const X=x+u*c+v*s,Z=z-u*s+v*c,r=Math.abs(c)>.5;L.solid(X,Z,r?w:d,r?d:w,h)};A(0,-D/2,W,.4,5);A(W/2,-.2,.4,D,5);A(-W/2,-.2,.4,D,5);A(0,D/2-.9,4.7,.9,1.1);L.box(0,x-3.4,x+3.4,z-3.4,z+3.4,H,H+.6,false,false).ghost=0;
  L.label(ad,x+s*(D/2+.9),H+.95,z+c*(D/2+.9),1.25);return{x:x+s*(D/2-1.75),z:z+c*(D/2-1.75),ox:x+s*(D/2+.9),oz:z+c*(D/2+.9),yaw:ry}}
/* saat, gök ve ışık: [saat, gök üstü, gök altı, gök ışığı, yer ışığı, şiddet, güneş rengi, şiddet] */
const GOK=[[0,'#0b2036','#1c4f63','#8fb4e6','#454e52',.56,'#c4daf6',.5],[4.8,'#0b2036','#1c4f63','#8fb4e6','#454e52',.56,'#c4daf6',.5],[6.2,'#3f7fae','#f2b48a','#cfe2f2','#8a7458',.6,'#ffd2a0',.45],[8,'#397fad','#f9e7c8','#e8f3ff','#afa28e',.64,'#ffe1ac',.77],[12,'#3179ac','#e8f5fe','#e6f6ff','#a8967d',.61,'#fff1cf',.71],[16.5,'#4a9fc4','#e4efe6','#eaf6ff','#a09478',.56,'#fff0cf',.78],[18.8,'#35608f','#f0a070','#e6dade','#9a7a60',.66,'#ffb070',.72],[20.2,'#0b2036','#1c4f63','#8fb4e6','#454e52',.56,'#c4daf6',.5],[24,'#0b2036','#1c4f63','#8fb4e6','#454e52',.56,'#c4daf6',.5]];
const SKAPI=112,KIYI=108,BATI=-116,KUZEY=-104;
const VAKIT=h=>h<5?'Gece':h<7?'Şafak':h<11.5?'Sabah':h<14?'Öğle':h<18?'İkindi':h<20?'Akşam':'Gece';
const HALK=[['#8a4a2a','sarik',ak,'#c5301e'],['#2f6f9a','takke',ak,altin],['#5a7a40','sarik','#e9dcc0','#16317f'],['#94602f','sarik',ak,altin],['#6d757c','takke','#c5301e','#c5301e'],['#a3231a','sarik',ak,altin],['#7a3f8a','yemeni',ak,altin,1],['#c56a7a','yemeni','#e8c9d0',altin,1],['#2f7a8a','yemeni','#cfe3e0',altin,1],['#d9a03a','yemeni',ak,'#c5301e',1]].map(([c,h,hc,b,k])=>({coat:c,hat:h,hatC:hc,belt:b,...(k?{etek:.38}:{coat2:altin})}));
/* yayla: sur kapısından başlar, dağlara kadar uzanır */
const DERE=x=>232+Math.sin(x*.045)*15,GOL=[96,352,30];
const yaylaH=(x,z)=>{if(z<124)return 0;return kapDuz(x,z,yaylaH0(x,z))+siradag(x,z)},yaylaH0=(x,z)=>{const u=clamp((z-124)/42,0,1),d=Math.abs(z-DERE(x)),q=golUzak(x,z);let y=3.4+Math.sin(x*.035)*2.6+Math.cos(z*.043+1)*2.4+Math.sin((x+z)*.09)*.7+Math.sin(x*.014+1)*Math.cos(z*.016+.6)*6;y=araziKat(x,z,Math.max(.7,y));const k=clamp((d-3)/11,0,1),m=clamp(q/(q>0&&yayDis(x,z)>0?30:16),0,1);y=lerp(.1,y,k*k*(3-2*k));y=lerp(.1,y,m*m*(3-2*m));return y*u*u*(3-2*u)};

let SCATI='#a5442c';
/* Çarşı, kubbe ve çeşme bezemeleri. Tüm kabartmalar görseldir. */
function meydanSusle(L){
 const s=L.s,mer='#ede0bb',tun='#b78239',fir='#166978',lac='#15456a',m='#544638';
 for(const [y,r,a,h,c] of [[.12,3.26,3.32,.18,'#baab92'],[.51,3.17,3.13,.07,tun],[.66,3.18,3.19,.075,mer],[.79,.88,1.09,.16,mer],[1.12,.77,.89,.3,fir],[1.42,.69,.72,.055,tun],[2.72,.72,.63,.16,fir],[2.94,.9,.68,.24,mer],[3.13,1.38,.95,.15,fir],[3.24,1.53,1.46,.08,tun],[3.31,1.45,1.53,.05,mer],[4.58,.03,.092,.5,tun]])s.cyl(c,0,y,0,r,a,h,{n:8,t:c===tun?3:c===fir?11:0});
 s.sph(tun,0,4.85,0,.09,{t:3});
 for(let j=0;j<8;j++){
   const a=(j+.5)*Math.PI/4,sn=Math.sin(a),cs=Math.cos(a);
   for(let k=-3;k<=3;k++)s.box(k%2?fir:lac,sn*2.91+cs*k*.295,.33,cs*2.91-sn*k*.295,.288,.27,.07,{ry:a,t:11});
   s.box(fir,sn*.615,2.04,cs*.615,.45,1.08,.04,{ry:a,t:11});
   s.cyl(tun,sn*.75,1.73,cs*.75,.035,.054,.32,{rx:Math.PI/2,ry:a,t:3});
   s.sph(tun,sn*.63,1.73,cs*.63,.103,{t:3});
   const pipe=new THREE.CatmullRomCurve3(Array.from({length:6},(_,i)=>new THREE.Vector3(sn*(.9+.12*i),1.73-.039*i*i,cs*(.9+.12*i))));
   s.add(new THREE.TubeGeometry(pipe,8,.022,5,false),'#9bd9dc',0,0,0);
   for(let k=0;k<2;k++)s.cyl(mer,sn*(1.3+k*.08),3.35,cs*(1.3+k*.08),.033,.024,.18,{n:6})
 }
 const basin=new THREE.Mesh(new THREE.CircleGeometry(2.71,8).rotateX(-1.571),IS.su({renk:'#2a9aa3',op:.7,dalga:.5,y:.753}));
 basin.position.y=.753;L.scene.add(basin);L.sular.push(basin);
 // Kubbe kasnağı, şerefeler ve revaklar
 for(let i=0;i<16;i++){
   const a=(i+.5)*Math.PI/8,x=46+Math.sin(a)*7.69,z=-34+Math.cos(a)*7.69;
   s.box('#303f4b',x,8,z,.76,1.21,.12,{ry:a});
   s.box(mer,x,8,z,.075,1.24,.16,{ry:a});
 }
 for(const side of [-1,1]){
   for(let i=-3;i<=3;i++){
     const X=46+i*2.44,Z=-34+side*9.05;
     s.box('#324853',X,3.76,Z,1.11,2.8,.12);
     s.box(fir,X,5.38,Z,1.34,.34,.16,{t:11});
     for(let j=-1;j<=1;j++)s.box(mer,X+.36*j,3.76,Z,.053,2.85,.16);
     for(let j=-2;j<=2;j++)s.box(mer,X,3.76+.53*j,Z,1.16,.05,.16)
   }
   for(const y of [10.3,13.6,17.5]){
     s.cyl(mer,46+side*10,y,-24,1.17,.78,.54,{n:16});
     s.cyl(tun,46+side*10,y+.3,-24,1.2,1.2,.09,{n:16,t:3});
     for(let i=0;i<12;i++)s.cyl(mer,46+side*10+Math.sin(i*.524)*1.06,y+.57,-24+Math.cos(i*.524)*1.06,.057,.068,.48,{n:5});
     s.cyl(mer,46+side*10,y+.82,-24,1.17,1.17,.09,{n:16})
   }
   for(let i=0;i<5;i++){
     const x=side*(6+i*4),z=-53.77;
     s.box(m,x,4.6,z,.12,3.22,.12);
     for(const y of [3.6,4.6,5.6])s.box(tun,x,y,z,1.64,.054,.13,{t:3});
     s.box(fir,x,6.7,z,2.02,.71,.18,{t:11});
     s.box(mer,x+side*1.55,4.35,z,.52,8.7,.39)
   }
 }
 for(const [y,c] of [[7.85,lac],[8.14,fir],[8.55,tun]])s.box(c,0,y,-53.86,48,.25,.28,{t:11})
}
function yesillik(L,yol){
 const verts=[],colors=[],light=new THREE.Color();
 for(let i=0;i<(IN.touch?2600:7200);i++){
   const x=55*Math.sin(i*27.397)*Math.sin(i*.0135),z=45*Math.sin(i*17.415)+10;
   if(yol(x,z)||Math.abs(x+44)<4.6&&Math.abs(z-24)<4.2)continue;
   const h=.07+.095*(.5+.5*Math.sin(i*56.75));
   for(let j=0;j<6;j++){
     const a=i*3.15+j*2.4,u=x+.12*Math.sin(a),v=z+.13*Math.cos(a),w=.014*Math.cos(a),d=.014*Math.sin(a);
     verts.push(u-w,0,v-d,u+w,0,v+d,u+.058*Math.sin(a),h*(.7+.3*Math.cos(a*8)),v+.05*Math.cos(a));
     light.set(j===2&&i%9===1?'#eed394':i%3===0?'#9eab55':'#809449');
     for(const f of [.53,.53,1.2])colors.push(light.r*f,light.g*f,light.b*f)
   }
 }
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
 const mat=new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}),time={value:0};
 mat.onBeforeCompile=s=>{s.uniforms.wind=time;s.vertexShader='uniform float wind;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   transformed.x+=position.y*.23*sin(position.x*.81+position.z*1.16+wind*2.);
 `)};
 const m=new THREE.Mesh(g,mat);m.name='otlar';L.scene.add(m);
 L.upd.push(()=>{m.visible=!S.hafif&&Math.abs(P.p.x)<82&&Math.abs(P.p.z)<72;time.value=G.t;mat.color.setScalar(L.gece?.39:.83)})
}

function sehirKur(giris){
  const giz=typeof giris==='object'?giris:null;const L=G.L=level({tip:'sehir',city:1,gunduz:1,fog:IN.touch?[55,200]:[70,260]}),s=L.s,g=L.g,F=S.il&&BOLUM.find(b=>b.id===S.il),T=F?{ev:F.st.ev,evcati:F.st.evcati}:{ev:'#e0cfa8',evcati:'#a5442c'},KUB=F?F.st.cati:'#5d7f8a',SR=F?F.st.duvar:'#d9cba8',SR2=F?F.st.duvar2:'#e4d8b8',ADI=F?F.sehir:'Payitaht';SCATI=F?F.st.evcati:'#a5442c';
  if(AG.oda?.kod)S.saat=AG.sunucuSaat();S.saat??=9;S.gun??=1;S.soy??={};L.yaylada=p=>p.z>122;L.disari=p=>p.z>SKAPI+4;
  L.sky(GOK[3][1],GOK[3][2]);L.light('#eaf6ff','#a09478',.58,'#fff0cf',.6,[45,62,38]);L.stars();
  L.h=(x,z)=>z<124?0:KALE.duz(x,z,yaylaH(x,z))+(z<200?kapBas(x,z):0);const sok=v=>{const m=((v%14)+14)%14;return m<2.2||m>11.8};
  const mey=(x,z)=>Math.hypot(x,z)<20.5,yol=(x,z)=>mey(x,z)||x>-40&&x<0&&Math.abs(z+x*.64)<2.55||Math.abs(x)<4.4||Math.abs(z)<3.6&&x<KIYI-4||Math.abs(z-33)<2.8&&Math.abs(x)<100||z<-36&&z>-54&&Math.abs(x)<18||x<-63&&x>-112&&(sok(z-7)&&z>-90||Math.abs(x+80)<2.4||Math.abs(x+96)<2.4)||x>63&&x<KIYI-10&&(sok(z-7)&&z>-90||Math.abs(x-80)<2.4)||Math.abs(z-79)<2.4&&Math.abs(x)<64||Math.abs(z-66)<2&&Math.abs(x)<64;
  L.gy=(x,z)=>x>KIYI&&z<130?-.6:kapBas(x,z)?-kapBas(x,z)-.12:z>150&&Math.abs(z-DERE(x))<2.4?-.6:z>300&&golUzak(x,z)<-1?-.7:0;
  L.groundMesh(-150,190,-130,124,2.6,(x,z)=>x>KIYI?'#c7b485':mey(x,z)?((Math.floor(x/2)+Math.floor(z/2))&1?'#cfc2a6':'#c2b496'):yol(x,z)?'#bfae8c':'#7f9a5a');
  L.groundMesh(-192,192,124,508,IN.touch?64/12:4,(x,z)=>{const d=Math.abs(z-DERE(x)),a=Math.abs(x+Math.sin((z-124)*.03)*9),gl=Math.hypot(x-GOL[0],z-GOL[1]);return d<3.4||gl<GOL[2]+2?'#c9b88a':a<3&&z<420||z>=420&&Math.abs(x-YOL(z))<3?'#b8a478':Math.sin(x*.07)*Math.cos(z*.06)>.5?'#9ab552':Math.sin(x*.12)*Math.cos(z*.1)>.4?'#86ab4c':'#6f9e48'});
  const suM=IS.su({renk:'#1d7488',op:.84,y:-.06}),deM=IS.su({renk:'#14647e',op:.95,dalga:1.5,y:-.16});L.sular=[];
  for(const[w,d,x,z,m]of[[2440,44,0,232,suM],[72,72,GOL[0],GOL[1],suM],[300,300,KIYI+151,-24,deM]]){const su=new THREE.Mesh(new THREE.PlaneGeometry(w,d).rotateX(-Math.PI/2),m);su.position.set(x,m.suY,z);L.scene.add(su);L.sular.push(su)}
  // surlar
  const w=F?F.st.duvar:'#bfae90',K=SKAPI;L.box(w,BATI-2,BATI,KUZEY-2,K+1,0,6);L.box(w,BATI,KIYI,KUZEY-2,KUZEY,0,6);L.box(w,BATI,-4.2,K-1,K+1,0,6);L.box(w,4.2,KIYI,K-1,K+1,0,6);L.box(w,-4.2,4.2,K-1,K+1,4.8,6.6);L.solid(KIYI+1,2,2,232,6).ghost=1;
  for(let i=BATI+2;i<KIYI;i+=2.2)if(Math.abs(i)>4.4)s.box(w,i,6.35,K+.8,1.2,.7,.5);for(let i=KUZEY+2;i<K;i+=2.2)s.box(w,BATI-1.8,6.35,i,.5,.7,1.2);for(let x=-100;x<KIYI-4;x+=34){if(Math.abs(x)<12)continue;s.cyl(w,x,4.2,K,2.4,2.7,8.4,{n:12});s.cone(KUB,x,10,K,3,3.4,{n:12});L.solid(x,K,4.4,4.4,8)}
  for(const k of[1,-1]){s.cyl(w,k*6,4.4,K,2.3,2.6,8.8,{n:12});s.cone(KUB,k*6,10.6,K,2.9,3.8,{n:12});L.solid(k*6,K,3.7,3.7,8);prop.bayrak(s,k*6,12.3,K,['#c5301e',ak,'daire'],2);prop.mesale(s,g,k*3.9,2.8,K-1.3);prop.mesale(s,g,k*3.9,2.8,K+1.3)}L.lamp(0,K-3,7);L.lamp(0,K+4,7);
  /* surun iki yanındaki kayalık, yayladan şehrin arkasına geçirmez */
  for(const[a,b]of[[-200,BATI-1],[KIYI,200]]){L.solid((a+b)/2,K,b-a,3,30);for(let x=a;x<b;x+=5)s.sph(x%2?'#8f8b80':'#7c7a70',x,1.2,K+rand(1,4),rand(3,5.4),{ky:rand(.7,1.5),n:7})}
  // deniz, iskele, gemiler
  for(const[x,z,k]of[[126,-20,1],[138,22,1.3],[152,-56,1.6],[123,62,1.1]]){const q=new Build;q.sph('#6b4423',0,.3,0,1.6,{kz:2.6,ky:.6});q.box('#8a5a2e',0,.95,0,2.6,.2,6.4);q.cyl('#5a3d22',0,4,.3,.1,.14,6.6);q.box(ak,.0,4.6,.2,.08,3.4,3.6,{rx:.12});q.box('#c5301e',0,7,-.3,.05,.6,1.2);put(s,q,x,-.3,z,.3,k)}
  for(const z of[-12,30])for(let i=0;i<7;i++){s.box('#7a5a3a',KIYI-1+i*1.6,.12,z,1.5,.14,3);s.cyl('#5a3d22',KIYI-1+i*1.6,-.2,z+1.4,.1,.1,1)}
  // meydan çeşmesi
  s.cyl('#e4dcc6',0,.35,0,3,3.2,.7,{n:8});s.cyl('#4fb0b8',0,.72,0,2.6,2.6,.05,{n:8});s.cyl('#e4dcc6',0,1.8,0,.5,.7,2.9,{n:8});s.dome(KUB,0,3.3,0,1.3);for(let i=0;i<4;i++)s.box('#1d5fa8',Math.sin(i*1.57)*.62,1.9,Math.cos(i*1.57)*.62,.5,.9,.06,{ry:i*1.57});L.solid(0,0,5.4,5.4,2.5);
  // cami
  {const X=46,Z=-34;L.box('#e4dcc6',X-9,X+9,Z-9,Z+9,0,7);s.cyl('#e4dcc6',X,8,Z,7.6,8,2,{n:16});s.dome(KUB,X,9,Z,7.6);s.cone('#e8bd55',X,17.2,Z,.15,1.6);for(const[a,b]of[[-9,0],[9,0],[0,-9],[0,9]])s.dome(KUB,X+a*.75,7,Z+b*.75,3.4);for(const[a,b]of[[-10,10],[10,10]]){s.cyl('#ece6d4',X+a,9,Z+b,.75,.9,18,{n:12});s.cyl('#ece6d4',X+a,13,Z+b,1.2,.9,.6,{n:12});s.cone(KUB,X+a,20,Z+b,.85,4.2,{n:12});L.solid(X+a,Z+b,1.6,1.6,18)}for(let i=-6;i<=6;i+=3){s.box('#1d5fa8',X+i,3.4,Z+9.05,1.5,2.8,.1);s.box('#22303f',X+i,3.2,Z+9.1,1,2.2,.1)}}
  // saray
  {const Z=-58;L.box(SR,-26,26,Z-14,Z+4,0,9);for(const k of[1,-1]){L.box(SR2,k<0?-32:24,k<0?-24:32,Z-10,Z+8,0,12);s.dome(KUB,k*28,12,Z-1,4.6);s.cone('#e8bd55',k*28,17.6,Z-1,.13,1.4)}s.dome(KUB,0,9,Z-5,8);s.cone('#e8bd55',0,17.6,Z-5,.16,1.8);
   for(let i=-22;i<=22;i+=4){if(Math.abs(i)<5)continue;s.box('#22303f',i,4.6,Z+4.05,1.6,3.2,.1);s.box('#1d5fa8',i,6.7,Z+4.06,2,.7,.1);s.box('#c5301e',i,2.4,Z+4.06,2,.5,.1)}
   L.box('#e4dcc6',-5,5,Z+4,Z+7,5.2,6.2);for(const k of[1,-1]){s.cyl('#ece6d4',k*4.4,2.6,Z+6.6,.35,.4,5.2);L.solid(k*4.4,Z+6.6,.8,.8,5)}s.gable(KUB,0,6.2,Z+5.5,10.6,2,3.6);s.box('#16317f',0,2.4,Z+4.1,4.6,4.8,.15);s.box('#e8bd55',0,2.4,Z+4.2,.12,4.8,.1);prop.bayrak(s,-8,9,Z+3,['#c5301e',ak,'daire'],4);prop.bayrak(s,8,9,Z+3,['#c5301e',ak,'daire'],4);L.label('Saray',0,9.4,Z+7,1.8)}
  // dükkânlar
  const D={};
  D.demirci=dukkanKoy(L,-27,-13,Math.PI/2,'Demirci','#c5301e',q=>{q.box('#5b4a3a',-2,1,-1.6,1.8,2,1.4);q.box('#ff8a3c',-2,1.1,-.88,1.1,.7,.06);q.cyl('#5b4a3a',-2,3.4,-1.8,.4,.5,3);q.box('#3b4349',.6,.55,-.4,.5,1.1,.5);q.box('#4d5861',.6,1.15,-.4,1.1,.3,.45);for(let i=0;i<4;i++){const w=new Build;weaponInto(w,'kilic',i+1);put(q,w,1.2+i*.55,2.1,-2.4,0)}});
  D.buyucu=dukkanKoy(L,27,-13,-Math.PI/2,'Büyücü','#6a3f9a',q=>{for(let i=0;i<14;i++)q.cyl(['#e2432f','#58c4c0','#a9c43a','#7a5bd0','#1f8f5a'][i%5],-2.7+(i%7)*.9,1.75+(i>6?.8:0),-2.35,.09,.14,.32,{n:7});for(const y of[1.55,2.35])q.box('#5a3018',0,y,-2.35,6.2,.08,.45);q.sph('#2b2f36',2,.6,-.6,.6,{ky:.85,n:10});q.cyl('#5bd07a',2,.98,-.6,.45,.45,.05,{n:10})});
  D.derici=dukkanKoy(L,-27,12,Math.PI/2,'Derici','#a8551b',q=>{for(let i=0;i<5;i++)q.box(['#8a5a2e','#6b4423','#a8703a','#5a3018','#94602f'][i],-2.6+i*1.3,2,-2.3,.95,1.5,.06);for(let i=0;i<3;i++)q.sph('#7a4a24',-1.2+i*1.2,1.32,1.8,.24,{ky:.8})});
  D.atci=dukkanKoy(L,27,12,-Math.PI/2,'Atçı','#157f86',q=>{q.sph('#d2a944',2.2,.4,-1.5,.9,{ky:.7});for(let i=0;i<3;i++)q.sph('#5a3018',-2+i*1.2,1.9,-2.2,.3,{kz:1.4,ky:.6})});
  D.oduncu=dukkanKoy(L,-14,-25,0,'Oduncu','#6b7a4a',q=>{for(let i=0;i<12;i++){const u=i%4,y=i/4|0;q.cyl(i%2?'#6b4a2c':'#5a3d24',-2.6+u*.42+(y%2)*.2,.3+y*.36,-1.6,.17,.18,1.5,{rx:Math.PI/2,n:8});q.cyl('#e0bc86',-2.6+u*.42+(y%2)*.2,.3+y*.36,-.84,.14,.14,.01,{rx:Math.PI/2,n:8})}for(let i=0;i<4;i++){const w=new Build;weaponInto(w,i<3?'nacak':'cekic',Math.min(3,i+1));put(q,w,.6+i*.62,2.1,-2.35,0,1.2)}q.cyl('#6b4a2c',1.9,.4,-.4,.42,.46,.8,{n:12});{const w=new Build;weaponInto(w,'nacak',2);put(q,w,1.9,.95,-.6,.5)}});
  D.terzi=dukkanKoy(L,14,-25,0,'Terzi','#a3231a',q=>{['#c5301e','#157a55','#5b2a6a','#d9ceb4','#3f5a34','#16317f'].forEach((c,i)=>{const x=-2.8+i*1.12;q.box(c,x,1.75,-2.25,.7,1.15,.2,{t:2});q.box(c,x-.42,2.05,-2.25,.24,.7,.16,{t:2,rz:-.25});q.box(c,x+.42,2.05,-2.25,.24,.7,.16,{t:2,rz:.25});q.box('#e8bd55',x,1.5,-2.13,.72,.1,.04)});for(let i=0;i<7;i++)q.cyl(['#c5301e','#e8bd55','#157f86','#f6f9fb'][i%4],-1.7+i*.5,1.24,1.85,.1,.1,.42,{rx:Math.PI/2,n:8,t:2});q.cyl('#5a3d22',2.6,.9,-.5,.05,.2,1.6);q.sph('#d9ceb4',2.6,1.75,-.5,.28,{ky:1.4,n:8})});
  for(let i=2;i<5;i++){const a=horse(i,'#157f86');a.root.position.set(35,0,5+i*3.4);a.root.rotation.y=-Math.PI/2;L.scene.add(a.root);L.solid(35,5+i*3.4,2.4,.9,1.8);a.anim(0,0);L.upd.push(dt=>a.anim(0,dt))}
  // ev
  {const X=-44,Z=24;s.box('#8a6238',X,.05,Z,8.6,.1,7.6);const c='#e8dcc0';L.box(c,X-4.5,X+4.5,Z+3.7,Z+4,0,3.4);L.box(c,X-4.6,X-4.3,Z-4,Z+4,0,3.4);L.box(c,X-4.5,X+4.5,Z-4,Z-3.7,0,3.4);L.box(c,X+4.3,X+4.6,Z-4,Z-1.1,0,3.4);L.box(c,X+4.3,X+4.6,Z+1.1,Z+4,0,3.4);L.box(c,X+4.3,X+4.6,Z-1.1,Z+1.1,2.4,3.4);L.box('#6b4423',X-4.9,X+4.9,Z-4.3,Z+4.3,3.4,3.6).nav=false;s.gable(SCATI,X,3.6,Z,9.8,3.2,10.6,0);
   s.box('#5a3018',X-3,.35,Z+2.6,2.4,.5,1.7);s.box(ak,X-3,.68,Z+2.6,2.3,.18,1.6);s.box('#1d3f98',X-2.6,.79,Z+2.6,1.5,.08,1.65);s.box('#c5301e',X,.12,Z,3.4,.04,2.6);s.box('#e8bd55',X,.13,Z,2.9,.04,2.1);s.box('#6b4423',X-3.6,.45,Z-2.9,1.1,.8,.7);s.box('#e8bd55',X-3.6,.55,Z-2.52,.2,.2,.04);s.box('#8a6238',X-4.2,1.5,Z-.4,.1,1.9,1.1);s.box('#bfe3ea',X-4.13,1.5,Z-.4,.06,1.6,.8);prop.masa(s,X+2.6,Z-2.7,1.8,1);
   L.solid(X-3,Z+2.6,2.4,1.7,.8);L.solid(X-3.6,Z-2.9,1.1,.7,.85);L.solid(X+2.6,Z-2.7,1.8,1,.85);L.ic=p=>Math.abs(p.x-X)<4.3&&Math.abs(p.z-Z)<3.7;prop.mesale(s,g,X+4.75,2.2,Z+1.7);L.lamp(X+6,Z,5);L.label(S.alias?`${S.alias} evi`:'Evin',X+5.6,4.6,Z,1.2);
   L.int(X-3.6,Z-2.4,1.7,'Sandığı aç',()=>UI.sandik());L.int(X-3.6,Z-.4,1.6,'Aynaya bak',()=>UI.karakter(true));L.int(X-3,Z+1.4,1.7,'Dinlen',()=>{const uyu=h=>UI.karart(h===7?'Sabah oldu.':'Gece çöktü.',()=>{if(S.saat>=h)S.gun++;S.saat=h;P.hp=maxHp();P.st=maxSt();save();L.saatUygula(1);UI.hud()});UI.konus('Yatağın','Yaraların uyuyunca geçer. Ne zaman kalkmak istersin?',[['Sabaha kadar uyu',()=>uyu(7)],['Gece çökene kadar dinlen',()=>uyu(21)],['Vazgeç',0]])})}
  // kadı
  {const X=44,Z=26;L.box('#e4dcc6',X-6,X+6,Z-5,Z+5,0,5);s.gable(KUB,X,5,Z,11,3,13.4,Math.PI/2);s.box('#4a2c16',X,1.3,Z-5.06,1.8,2.6,.12);for(const k of[-4,-2.2,2.2,4])s.box('#22303f',X+k,2.8,Z-5.05,.9,1.6,.1);L.label('Kadı konağı',X,6.4,Z-5.6,1.2);L.int(X,Z-6,2.6,'Kadıya git',()=>S.suc.length?L.tutukla(1):UI.konus('Kadı efendi','Defterimde adına yazılmış bir suç yok. Hep böyle kal.',[['Selam verip çık',0]]))}
  // arsalar
  ARSA.forEach((a,i)=>{const x=[-14,14,-30,30][i],z=[42,42,44,44][i],d=S.dukkan[i];
    if(d){const o=dukkanKoy(L,x,z,Math.PI,d.ad,['#c5301e','#157f86','#e2b93b','#1d3f98'][i],q=>{for(let j=0;j<6;j++)prop.fici(q,-2.7+(j%3)*.9,-1.9,j>2?1:0);for(let j=0;j<8;j++)q.sph(pick(['#e2432f','#e8bd55','#5a7a40','#a8551b']),1+(j%4)*.5,1.2,1.7+(j>3?.3:0),.13)});new Kisi(L,{role:'halk',kor:1,yol:[[o.x,o.z,Math.PI]],out:{coat:'#a8551b',hat:'sarik',belt:ak}});L.int(o.ox,o.oz,2.7,'Dükkânını yönet',()=>UI.dukkan(i))}
    else{s.box('#9a8a6a',x,.04,z,7,.06,5.5);for(const[u,v]of[[-3.4,-2.6],[3.4,-2.6],[-3.4,2.6],[3.4,2.6]])s.cyl('#6b4423',x+u,.6,z+v,.07,.08,1.2);L.label(`Satılık: ${a.f} akçe`,x,2.4,z-2.6,1.05);L.int(x,z-3.2,3,'Dükkân aç',()=>UI.arsa(i))}});
  // mahalleler
  const EV=[[-46,-12,8,8],[-46,2,7,7],[-58,14,7,8],[-58,30,7,8],[-58,-4,7,8],[-58,-22,7,8],[-44,-28,8,7],[-34,-34,7,7],[-46,48,8,7],[-58,48,7,7],[-46,60,8,7],[-28,60,7,7],[-14,58,7,6],[14,58,7,6],[28,60,7,7],[46,48,8,7],[58,44,7,8],[58,30,7,8],[58,8,7,8],[46,60,8,7],[58,-8,7,7],[30,-32,7,6]],h1=(a,b)=>{const q=Math.sin(a*12.9898+b*78.233)*43758.5453;return q-Math.floor(q)},cok=IN.touch?.72:.9;
  for(let z=-83;z<106;z+=14){for(const x of[-72,-88,-104])EV.push([x,z,7,8,1]);for(const x of[72,89])EV.push([x,z,7,8,1])}for(const x of[-54,-41,-27,-13,13,27,41,54])for(const z of[72])EV.push([x,z,7.2,7,1]);for(const z of[-58,-72,-86])for(const x of[-58,-45,45,58])EV.push([x,z,7,8,1]);
  const renk=F?[T.ev,...[.03,-.03,.05,-.05,.015].map((d,i)=>'#'+new THREE.Color(T.ev).offsetHSL(0,i%2?.02:-.02,d).getHexString())]:['#e0cfa8','#dcc7b0','#d9d0b8','#e6d3b4','#cfd6c4','#e2c4a4'];
  for(const[x,z,w,d,y]of EV){const q=h1(x,z);if(y&&q>cok){if(q>.95){s.cyl('#d9cba8',x,.4,z,.85,.95,.8,{n:10});s.cyl('#17171d',x,.81,z,.65,.65,.02,{n:10});L.solid(x,z,1.7,1.7,.9)}tree(s,q*100%2<1?'cinar':'mese',x+2.4,0,z+1,1.1);L.solid(x+2.4,z+1,.6,.6,4);continue}evKoy(L,x,z,w,d,4+q*2,{...T,ev:renk[q*renk.length*7%renk.length|0]})}
  // pazar
  const mal=['#e2432f','#e8bd55','#5a7a40','#d9702e','#7a3f8a','#c98f68'];let n=0;for(let i=0;i<9;i++){const a=i*.698+.35;if(Math.abs(Math.sin(a))>.93||Math.abs(Math.cos(a))>.93)continue;const x=Math.sin(a)*12.5,z=Math.cos(a)*12.5,ry=a+Math.PI,q=new Build,c=['#c5301e','#16317f','#157f86','#e2b93b'][n%4];for(const u of[1,-1])for(const v of[1,-1])q.cyl('#6b4423',u*1.5,1.2,v*.8,.05,.05,2.4,{n:5});for(let k=0;k<6;k++)q.box(k%2?ak:c,-1.42+k*.57,2.5,0,.57,.06,2.3,{rx:.18});q.box('#8a6238',0,.85,.4,3,.1,1);q.box('#6b4423',0,.42,.4,2.8,.8,.8);for(let k=0;k<14;k++)q.sph(mal[(n+(k/5|0))%6],-1.2+(k%7)*.4,1,.2+(k>6?.35:0),.14,{n:6});for(let i=0;i<12;i++)q.sph((i>>1)%2?ak:c,-1.56+i*.284,2.28,1.12,.149,{ky:1.25,kz:.14,n:6,t:2});
    for(let i=-1;i<=1;i++){q.box('#986339',i*.93,.94,.872,.9,.21,.053,{t:13});q.box('#765132',i*.93+.44,.96,.49,.043,.23,.8);
      for(let j=0;j<8;j++)q.sph(mal[(n+i+6)%6],i*.93+Math.cos(j*2.4)*.255,1.11+.055*Math.cos(j*3),.45+Math.sin(j*2.4)*.26,.111,{n:6})}
    q.box(c,0,.52,.82,.92,.82,.05,{t:11});
    put(s,q,x,0,z,ry);L.solid(x,z,2.4,2.4,2);
    new Kisi(L,{role:'halk',kor:1,gunduzcu:1,yol:[[x-Math.sin(ry)*1.7,z-Math.cos(ry)*1.7,ry]],out:{coat:pick(['#2f6f9a','#8a4a2a','#5a7a40','#6a2a7a']),hat:pick(['sarik','takke']),hatC:ak,belt:'#e8bd55'}});
    L.int(x+Math.sin(ry)*1.9,z+Math.cos(ry)*1.9,1.9,'Tezgâha bak',()=>UI.konus('Pazarcı',pick(['Taze incir, buyur ağam!','Bağdat hurması bunlar, tadına bak.','Kadife mi istersin, çuha mı?','Bugün narh yine düştü, vay halimize.']),[['Yemek al (6 akçe, 20 can)',()=>{if(S.akce<6)return UI.toast('Akçen yetmiyor');addAkce(-6);P.hp=Math.min(maxHp(),P.hp+20);sfx('para');UI.hud()}],['Tezgâhtan çal',()=>{const k=Math.round(rand(8,26));if(Math.random()<.42+S.bec.dayan*.02)sucIsle('hirsiz','Pazarcı bağırdı: “Hırsız var!”');else{addAkce(k);UI.toast(`Kimse görmedi: ${k} akçe`);sfx('para')}}],['Geç',0]]),{c:()=>!L.gece});n++}
  for(const[x,z]of[[-8,-40],[8,-40],[-20,30],[20,30],[-36,3],[38,-20],[-65,40],[65,22],[-36,36],[36,38],[-30,-84],[-14,-90],[12,-86],[30,-90],[0,-96],[-24,-96],[22,-98],[-40,-98],[38,-80]]){tree(s,(x+z)%3?'mese':'servi',x,0,z,.9+h1(z,x)*.4);L.solid(x,z,.6,.6,4)}
  for(const[x,z]of[[-4.8,24],[4.8,40],[-4.8,56],[4.8,72],[-4.8,88],[4.8,102],[-4.8,-28],[4.8,-28],[-22,4.6],[22,-4.6],[-36,-4.6],[38,4.6],[64,-4.6],[-66,4.6],[-37,30.4],[37,30],[-65.4,-34],[-65.4,62],[65.4,58],[65.4,-40],[-81,-48],[-81,20],[-81,76],[81,-62],[81,20],[81,76],[-35,79],[35,79],[-52,-50],[52,-52]]){prop.direk(s,g,x,z);L.lamp(x,z,6)}L.lamp(0,0,9);
  L.label('Yayla yolu',0,8,K-1.2,1.5);
  kislaKoy(L);arenaKoy(L);yaylaDose(L);kaplicaKoy(L);if(F){L.int(-5.5,-46,2.4,'Vergiyi topla',()=>{const v=vergi(F.id);if(v<1)return UI.toast('Hazinede henüz vergi yok');S.fetih[F.id].son=Date.now();addAkce(v);sfx('para');UI.toast(`${ADI} vergisi: ${akT(v)}`);UI.hud()});L.marks.push({x:-5.5,y:2.6,z:-46,ad:'Vergi',ne:'yer'})}
  meydanSusle(L);yesillik(L,yol);KALE.kur(L);DUN.kur(L);YAPI.kur(L);
  L.finish(-116,110,-105,118,{x0:DX0+12,x1:DX1-12,z0:-103,z1:DZ1-14});L.aletVur=(w,f)=>w==='nacak'?DUN.vur(f):w==='cekic'?YAPI.cekic():0;
  // satıcılar
  const E=(d,ad,out,yuz,fn)=>{new Kisi(L,{role:'halk',kor:1,ad,yol:[[d.x,d.z,d.yaw]],out,yuz:{...randLook(),...yuz}});L.int(d.ox,d.oz,2.8,ad+' ile konuş',fn);L.marks.push({x:d.ox,y:2.8,z:d.oz,ad,ne:'yer'})};
  E(D.demirci,'Demirci',{coat:'#8f5a2e',coat2:'#4a2c16',belt:'#3b2415',kol:'#c98f68',hat:'takke',hatC:'#c5301e'},{en:1.25,sakal:'pala',sakalR:'#24160e'},()=>UI.demirci());E(D.buyucu,'Büyücü',{coat:'#4a2f7a',coat2:altin,nokta:altin,pelerin:'#2a1a52',hat:'yemeni',hatC:'#6a3f9a',etek:.36},{sakal:'yok',sac:'uzun',sacR:'#c9c5ba'},()=>UI.buyucu());
  E(D.derici,'Derici',{coat:'#6b4423',coat2:'#3a2415',belt:altin,hat:'sarik',hatC:'#e9dcc0',hatC2:'#cdbb94'},{sakal:'kisa'},()=>UI.derici());E(D.atci,'Atçı',{coat:'#157f86',coat2:altin,hat:'kurk',hatC:'#4a3322',belt:'#c5301e'},{sakal:'biyik'},()=>UI.atci());E(D.oduncu,'Oduncu',{coat:'#7a3b22',coat2:'#3a2415',belt:'#2b2320',hat:'kurk',hatC:'#5a3d22',kolluk:'#4a2c16'},{en:1.2,sakal:'uzun'},()=>UI.oduncu());E(D.terzi,'Terzi',{coat:'#5b2a6a',coat2:altin,nokta:altin,belt:altin,hat:'takke',hatC:'#f6f9fb'},{sakal:'biyik',en:.92},()=>UI.terzi());
  const vz=new Kisi(L,{role:'halk',kor:1,yol:[[0,-48.5,0]],out:{coat:F?'#16317f':'#157a55',coat2:altin,nokta:altin,pelerin:'#c5301e',kurkyaka:ak,hat:'vezir',hatC:ak,etek:.34},yuz:{sakal:'uzun',sakalR:'#d9d5c8'}});L.int(0,-46.6,3,F?'Sancak beyiyle konuş':'Vezirle konuş',()=>F?UI.konus('Sancak beyi',`${ADI} artık bizim. Demircisi, büyücüsü, pazarı emrinde. Hazinede ${akT(vergi(F.id))} vergi birikti.`,[['Seferleri göster',()=>UI.harita()],['Payitahta dön',()=>sehreGit('')],['Ayrıl',0]]):UI.vezir());L.marks.push({x:0,y:3,z:-47,ad:F?'Sancak beyi':'Vezir',ne:'yer'});
  new Kisi(L,{role:'halk',kor:1,yol:[[5.5,-47.5,-.4]],out:{coat:'#2f5f9a',coat2:ak,hat:'sarik',belt:ak},yuz:{sakal:'biyik'}});L.int(5.5,-46,2,'Divan kâtibi Safi',()=>UI.konus('Divan kâtibi Safi',pick(['Fermanları ben yazarım, sır tutmak zanaatımdır.','Kalemim bitti yine. Çok mektup yazıyorum bu aralar.','Seferden sağ dönmene şaşırdım. Yani, sevindim.']),[['Selam ver',0]]));
  for(const x of[-4.4,4.4]){new Kisi(L,{role:'ases',yol:[[x*1.6,-49.6,0]],gorus:20,out:{coat:'#c5301e',coat2:altin,pants:'#16317f',hat:'bork',hatC:ak,silah:'mizrak'}})}
  kislaHalk(L);
  // halk ve asesler
  const f0=L.field(0,24),yer=(x,z)=>{const k=Math.floor(x-L.b.x0)+Math.floor(z-L.b.z0)*L.nx;return !L.blk[k]&&f0[k]<65000&&!L.evler.some(e=>evIc(e,{x,y:0,z}))},havuz=[],mer=[[-16,16,5,9],[-16,16,-9,-5],[-3,3,22,104],[-3,3,-42,-20],[-55,-34,-2.5,2.5],[38,60,-2,2],[-45,45,31.5,34.5]];
  for(let i=0;i<400&&havuz.length<34;i++){const m=mer[i%7],[x,z]=i%2?[rand(m[0],m[1]),rand(m[2],m[3])]:[rand(-110,102),rand(-88,106)];if(yer(x,z)&&(i%2||yol(x,z)))havuz.push([x,z])}
  const nok=()=>pick(havuz),kapida=()=>{const e=pick(L.evler);return e};
  const kisiN=IN.touch?38:66;for(let i=0;i<kisiN;i++){const o=HALK[i%HALK.length],kad=!!o.etek;new Kisi(L,{role:'halk',kor:1,gezer:1,gececi:i<(IN.touch?5:8),hiz:rand(1.1,1.8),yol:[nok(),nok(),nok(),nok()],yuz:{...randLook(),...(kad?{sakal:'yok',boy:.94}:{})},out:o})}
  const as=i=>({coat:'#16317f',coat2:altin,pants:'#c5301e',hat:'bork',hatC:'#c5301e',capraz:altin,silah:i%2?'kilic':'mizrak'});
  for(let i=0;i<9;i++)new Kisi(L,{role:'ases',ad:'Ases',gorus:20,kos:5.9,hpMax:140,arazi:1,yol:i<2?[[i?3.2:-3.2,K-3.6,Math.PI]]:[nok(),nok(),nok()],out:as(i)});
  atKoy(L,S.gear.at,-36.5,28,0);
  KATIR.kur(L);
  // saat
  const gz=()=>S.saat>20||S.saat<5.6;let sT=9,sG=null;
  L.saatUygula=(hemen)=>{const h=S.saat;let i=0;while(i<GOK.length-2&&GOK[i+1][0]<=h)i++;const A=GOK[i],B=GOK[i+1],k=clamp((h-A[0])/(B[0]-A[0]),0,1),c=n=>'#'+new THREE.Color(A[n]).lerp(new THREE.Color(B[n]),k).getHexString(),v=n=>lerp(A[n],B[n],k),a=(h-6)/13*Math.PI;L.sky(c(1),c(2));const gn=h>5.6&&h<20;L.light(c(3),c(4),v(5),c(6),v(7),gn?[Math.cos(a)*62,15+Math.sin(a)*52,34]:[-38,52,46]);
    const y=h<4.8||h>20.2?1:h<6.2?1-(h-4.8)/1.4:h>18.8?(h-18.8)/1.4:0;L.starM.material.opacity=y;L.moonM.material.opacity=y;L.starM.visible=L.moonM.visible=y>.02;L.gece=gz();L.gunduz=L.gece?0:1;L.sonuk=h>6.6&&h<18.6;L.lampM.visible=!L.sonuk;
    if(L.gece!==sG||hemen){sG=L.gece;L.halay.gece(L.gece,hemen);for(const p of L.ppl){if(!p.halSira&&(p.gunduzcu||p.gezer&&!p.gececi)){if(p.dead)continue;if(L.gece){if(hemen||p.gunduzcu)p.gizli=1;else if(!p.gizli){const e=kapida();p.evine=[e.kx,e.kz]}}else{p.evine=0;if(p.gizli){p.gizli=0;if(p.gezer){const q=hemen?nok():(e=>[e.kx,e.kz])(kapida());p.p.set(q[0],0,q[1])}}}}}}};
  halayKur(L);L.saatUygula(1);L.upd.push(dt=>{if(G.cine)return;if(AG.oda?.kod)S.saat=AG.sunucuSaat();else S.saat+=dt/30;if(S.saat>=24){S.saat-=24;S.gun++;soyYaz()}if((sT-=dt)<0){sT=1.5;L.saatUygula()}if(L.starM.visible){}});
  // ev soygunu
  const soyYaz=()=>{for(const e of L.evler){e.bos=S.gun-(S.soy[e.i+'san']??-9)<2;e.rafBos=S.gun-(S.soy[e.i+'raf']??-9)<2}};soyYaz();
  evBitir(L,(e,ne)=>{S.soy[e.i+ne]=S.gun;save();return ne==='san'?Math.round(rand(12,38)):Math.round(rand(3,11))});
  // suç düzeni: suçu gören biri muhafıza ulaşırsa asesler gelir
  L.gurultu=()=>{};L.fark=()=>{};L.duy=(x,z,R)=>{for(const g of L.ppl)if(g.ev&&!g.dead){const d=Math.hypot(g.p.x-x,g.p.z-z);if(d<R&&d<R*(LOS(L,x,1.2,z,g.p.x,1.4,g.p.z)?1:.55))g.duy(x,z,1-d/R)}};
  const cagir=(x,z)=>{L.sonX=x;L.sonZ=z;L.aramaT=22;for(const k of L.ppl)if(k.role==='ases'&&!k.dead)k.state='saldir'};
  L.sikayet=(t,a,ne,x,z)=>{if(S.suc.includes(ne)&&G.t-(L.sonI??-99)<30)return;L.sonI=G.t;sucIsle(ne,`Bir tanık seni ihbar etti. Suç: ${SUC[ne][0]}`);cagir(x,z);sfx('borazan',.5)};
  L.yakaladi=ne=>{sucIsle(ne,`Ases seni suçüstü gördü. Suç: ${SUC[ne][0]}`);cagir(P.p.x,P.p.z)};
  L.tutukla=(kendi)=>{if(L.durus)return;if(P.eylem?.kilit)P.eylem=null;L.durus=1;tension=0;P.vx=P.vz=0;UI.kadi(kendi)};
  L.serbest=()=>{L.durus=0;S.suc=[];save();L.ara=0;L.aramaT=0;for(const p of L.ppl){if(p.role==='ases'||p.role==='atli'){p.state='patrol';p.sus=0}p.sik=null}P.reset(44,17,Math.PI)};
  L.onHit=(k)=>{if(k.role==='halk')k.tanikOl('yaralama');else L.yakaladi('yaralama')};
  L.onKill=(k)=>{P.suclu('cinayet',5);for(const q of L.ppl)if(q.role==='ases'&&!q.dead&&q!==k&&q.tanir()){L.yakaladi('cinayet');break}if(k.role==='halk')UI.toast('Gören olursa seni ihbar eder');L.upd.push((t=>dt=>{if(t>0&&(t-=dt)<=0)k.h.root.visible=false})(20))};
  L.onDeath=()=>setTimeout(()=>{P.hp=1;L.tutukla()},1500);
  L.dyn=add=>{if(P.climb||P.taht)return;if(YAPI.koy_){YAPI.dyn(L,add);return}if(P.odun)return ODUN.dyn(L,add);
    if(L.halay.biz)return add(P.p.x,P.p.z,'Halaydan ayrıl',()=>L.halay.birak(),-50);
    if(L.halay.acik&&!P.ride&&!P.carry&&!IN.crouch&&L.halay.uzak()<9.1&&!L.savas&&!P.eylem)
      return add(P.p.x,P.p.z,'Halaya katıl',()=>L.halay.katil(),-8);
if(P.ride)add(P.p.x,P.p.z,'Attan in',()=>P.in(),L.yaylada(P.p)?6:-1);else if(Math.hypot(L.at.pos.x-P.p.x,L.at.pos.z-P.p.z)<2.6)add(L.at.pos.x,L.at.pos.z,'Ata bin',()=>P.bin(L.at),.3);
    if(P.p.z>120){MAG.dyn(L,add);ODUN.dyn(L,add);YAPI.dyn(L,add);KALE.dyn(L,add);if(yayDis(P.p.x,P.p.z)<60){KAP.dyn(L,add);L.otDyn(add)}return}ODUN.dyn(L,add);if(P.ride)return;L.evDyn(add);
    for(const k of L.ppl){if(!k.gezer||k.dead||k.gizli||k.sik||k.kac>0)continue;const d=Math.hypot(k.p.x-P.p.x,k.p.z-P.p.z);if(d<2)add(k.p.x,k.p.z,IN.crouch?'Kesesini çal':'Selam ver',()=>{if(IN.crouch){k.soyuldu=1;if(Math.random()<(k.arkada()?.28:.7)-S.bec.zipla*.02){k.kac=0;UI.toast('“Kesem! Kesemi çaldı!”');k.tanikOl('hirsiz')}else{P.suclu('hirsiz',1);const q=Math.round(rand(6,22));addAkce(q);sfx('para');UI.toast(`${q} akçe aşırdın`)}}else UI.toast(pick(RIVAYET),4)},k.soyuldu&&IN.crouch?9:.6)}};
  L.sahne=()=>L.halay.biz?'Meydan halayı':S.suc.length?'Aranıyorsun: aseslerden kaç ya da kadıya teslim ol':L.evde&&!L.evde.benim?'Bir evin içindesin, sessiz ol':P.kap?'Kaplıca: dinleniyorsun':P.taht?'Tahtında oturuyorsun':L.yaylada(P.p)?(b=>b==='Yayla'?'Yayla: ot ve cevher topla':b)(DUN.bolge(P.p)):P.p.z>70?'Yayla yolu':ADI;
  const uz=(m,d)=>Math.hypot(m.x-P.p.x,m.z-P.p.z)>d;const yak=m=>Math.hypot(m.x-P.p.x,m.z-P.p.z)<430||m.uz,kaleM=()=>{const K=KALE.ben();return K&&Math.hypot(K.x-P.p.x,K.z-P.p.z)>45?[{x:K.x,y:K.y+13,z:K.z,ad:KALE.ad(K)}]:[]};L.isaret=()=>L.halay.biz?[]:(L.yaylada(P.p)?[...L.yMarks.filter(yak),...MAG.isaret(),...kaleM(),...(L.odunlar||[]).filter(o=>Math.hypot(o.x-P.p.x,o.z-P.p.z)<60).map(o=>({x:o.x,y:L.h(o.x,o.z)+1.3,z:o.z,ad:`${o.n} odun`}))]:(L.halay.acik?[L.halay.nisan,...L.marks]:L.marks)).filter(m=>uz(m,8)).concat(uz(L.at.pos,12)&&!P.ride?[{x:L.at.pos.x,y:L.at.pos.y+2.6,z:L.at.pos.z,ad:'Atın'}]:[]);
  L.upd.push(dt=>{if(!S.suc.length)return;L.ara=1;const b=L.ppl.filter(k=>k.role==='ases'&&!k.dead);let gor=0;for(const k of b){if(k.see){gor=1;k.state='saldir'}if(L.aramaT>0&&Math.hypot(k.p.x-P.p.x,k.p.z-P.p.z)<40&&k.state!=='saldir'){k.state='saldir';L.sonX=P.p.x;L.sonZ=P.p.z}}if(gor)L.aramaT=Math.max(L.aramaT||0,14);else L.aramaT=(L.aramaT||0)-dt;L.savas=L.aramaT>0?1:0;tension=L.savas;
    if(L.aramaT>0&&L.disari(P.p)&&!P.dead){L.atT=(L.atT||0)+dt;if(L.atT>2&&!L.atlilar?.some(k=>!k.dead&&!k.gitti)){L.atT=-15;atliSal(L,{n:3,out:[as(1)],hp:120,dmg:12,hiz:Math.max(8.6,GEAR.at[S.gear.at].d*.985),cik:[0,Math.abs(P.p.z-K)<10?K-24:K-5],don:[0,K-8],renk:'#16317f'});sfx('borazan',.8);UI.toast('Atlı asesler peşine düştü!')}}
    if(L.aramaT<=0){for(const k of b)k.state='patrol';for(const k of L.atlilar||[])k.state='patrol'}});
  OLAY.kur(L);
  const [gx,gzz,gy]=giz?[giz.x,giz.z,giz.yaw]:giris==='yayla'?[0,K+14,0]:giris==='saray'?[0,-40,0]:giris==='arena'?[-33,79.5,Math.PI]:giris==='ortak'?(a=>[Math.sin(a)*5.6,Math.cos(a)*5.6,a+Math.PI])((Math.random()-.5)*2.2):[-37.5,24,2.19];P.reset(gx,gzz,gy,L.h(gx,gzz));if(giris==='yayla'){L.at.pos.set(gx,L.h(gx,gzz),gzz);L.at.yaw=0;P.bin(L.at)}if(giz){DUN.hazirla(gx,gzz);const u=gx+Math.cos(gy)*2.8,v=gzz-Math.sin(gy)*2.8;L.at.pos.set(u,L.h(u,v),v);L.at.yaw=gy}KATIR.topla(L);YAPI.yay();return L}
const RIVAYET=['“Yaylada kantaron ile kuşburnu hep dere boyunda çıkarmış.”','“Demirci Bekir para almaz, demiri kendin döversen.”','“Muhtesip bu sabah narhı aşan fırıncıyı kadıya çıkarmış.”','“Kuşburnu, nane, kantaron: nenemin yara ilacı.”','“Divan kâtibi geceleri de yazarmış, mumu hiç sönmez.”','“Kır Arap atı gördüm, rüzgâr gibi geçti.”','“Sarayda biri dışarıya haber taşıyormuş diyorlar.”','“Çeşnicibaşısı usta olan krala kolay zehir işlemez.”','“Selamünaleyküm, yolun açık olsun.”','“Sis şişesini atan kendi de sisin içinde kalmalı.”'];
function sucIsle(t,m){S.suc.push(t);save();sfx('duduk');UI.toast(m||`Suç: ${SUC[t][0]}. Asesler peşinde`);const L=G.L;if(L.city){L.aramaT=14;L.sonX=P.p.x;L.sonZ=P.p.z}UI.hud()}

/* ---- yayla: şehir kapısının dışı ---- */
function yaylaDose(L){
  const s=L.s,H=L.h,gol=(x,z)=>Math.hypot(x-GOL[0],z-GOL[1])-GOL[2],pat=(x,z)=>Math.abs(x+Math.sin((z-124)*.03)*9),NX=-58,NZ=318;
  const bos=(x,z,r=4)=>Math.abs(z-DERE(x))>r&&gol(x,z)>r&&pat(x,z)>4.2&&Math.hypot(x-NX,z-NZ)>10&&Math.hypot(x-KAPX,z-KAPZ)>21,az=IN.touch?.5:1;
  for(let i=0;i<130*az;i++){const x=rand(-182,182),z=rand(128,474);if(pat(x,z)<4||Math.hypot(x-KAPX,z-KAPZ)<21)continue;s.sph(i%2?'#9a978c':'#86847a',x,H(x,z)+.1,z,rand(.4,1.8),{ky:.7,n:6})}
  for(let i=0;i<2000*az;i++){const x=rand(-160,160),z=rand(128,440);if(!bos(x,z,3.4))continue;const y=H(x,z);if(i%9===0)s.sph(['#e2432f','#e8bd55','#f6f9fb','#b9aef0'][i%4],x,y+.32,z,.08,{n:5});s.cone(i%2?'#5f8f3c':'#7fae48',x,y+.16,z,.05,.42,{n:3,rz:rand(-.3,.3)})}
  // köprü
  {const z=DERE(0),x=-Math.sin((z-124)*.03)*9;s.box('#8a6a45',x,.2,z,5,.16,11);for(const k of[1,-1]){for(let i=-5;i<=5;i+=2.5)s.cyl('#5a3d22',x+k*2.4,.7,z+i,.08,.09,1.2,{n:5});s.box('#5a3d22',x+k*2.4,1.2,z,.1,.1,10.6)}}
  // Otacı Nine ve çadırı
  {const X=NX,Z=NZ,y=H(X,Z);s.cone('#c5301e',X,y+2,Z,3.2,4,{n:10});s.cone(ak,X,y+3.1,Z,1.75,2.1,{n:10});s.box('#3a2415',X+2.1,y+.9,Z+1.7,1.1,1.9,.3,{ry:.9});L.solid(X,Z,4.4,4.4,4,y);const Y=H(X+4.6,Z+3);s.cyl('#3b4349',X+4.6,Y+.55,Z+3,.5,.4,.6,{n:10});for(let i=0;i<5;i++)s.cyl('#5a3d22',X+4.6+Math.sin(i*1.25)*.5,Y+.12,Z+3+Math.cos(i*1.25)*.5,.07,.07,.8,{rx:1.4,ry:i*1.25,n:5});L.g.alev.push([X+4.6,Y+.1,Z+3,1.3]);L.label('Otacı Nine',X+3,y+4.6,Z+3,1.2);L.nine=[X+2.6,Z+4.6];L.int(X+2.6,Z+5.4,3,'Otacı Nine ile konuş',()=>UI.nine(),{y:H(X+2.6,Z+5.4),at:1});L.yMarks=[{x:X+3,y:y+3,z:Z+5,ad:'Otacı Nine'},{x:0,y:7,z:SKAPI,ad:ilAd(S.il),uz:1}]}
  // koyunlar ve çoban çadırları
  for(const[a,b]of[[-70,196],[62,182],[-120,392],[30,418]])for(let i=0;i<8;i++){const x=a+rand(-9,9),z=b+rand(-8,8),y=H(x,z);s.sph(ak,x,y+.65,z,.42,{kz:1.45,n:8});s.sph('#2b2320',x,y+.85,z+.68,.2,{kz:1.3});for(const u of[.2,-.2])for(const v of[.3,-.3])s.cyl('#2b2320',x+u,y+.2,z+v,.05,.05,.45,{n:5})}
  for(const[X,Z,c]of[[-84,206,'#8a6238'],[-78,214,'#a8703a'],[74,172,'#157f86'],[-132,404,'#1d3f98']]){const y=H(X,Z);s.cone(c,X,y+1.7,Z,2.7,3.4,{n:9});s.box('#2b2320',X+1.7,y+.8,Z+1.3,.9,1.6,.3,{ry:.9});L.solid(X,Z,3.6,3.6,3.4,y)}
  // otlar ve cevher: yaylaya yaklaşınca serilir
  const ids=Object.keys(HERB),yer={};ids.forEach(k=>yer[k]=Array.from({length:4},()=>[rand(-150,150),rand(150,440)]));yer.cevher=[[120,250],[-140,300],[60,430],[-90,440],[150,400]];L.ot=[];
  const otKoy=id=>{for(let t=0;t<30;t++){const m=pick(yer[id]),x=clamp(m[0]+rand(-17,17),-165,165),z=clamp(m[1]+rand(-17,17),134,456);if(!bos(x,z,3.6))continue;let dolu=0;yakinCol(L,x-1,x+1,z-1,z+1,c=>{if(x>c.x0-1&&x<c.x1+1&&z>c.z0-1&&z<c.z1+1)dolu=1});if(dolu)continue;const b=new Build;if(id==='cevher'){b.sph('#5d6670',0,.3,0,.6,{ky:.8,n:6});b.sph('#7f8b93',.4,.2,.2,.4,{n:6});for(let i=0;i<7;i++)b.sph(i%2?'#c98a4a':'#dfe6ea',Math.sin(i*2)*.45,.35+i*.05,Math.cos(i*2)*.42,.09,{n:5})}else herbInto(b,id);const m2=b.mesh();m2.scale.setScalar(id==='cevher'?1:1.25);m2.position.set(x,H(x,z),z);m2.rotation.y=rand(0,6);m2.visible=false;L.scene.add(m2);L.ot.push({id,x,z,y:H(x,z),m:m2});return}};
  for(const id of ids)for(let i=0;i<13;i++)otKoy(id);for(let i=0;i<20;i++)otKoy('cevher');
  const E={};const et=id=>E[id]??=(()=>{const m=label(ITEM[id].ad,{s:.75,depth:false,bg:id==='cevher'?'#4d5861':'#16317f'});m.visible=false;L.scene.add(m);return m})();
  let t=0;L.upd.push(dt=>{for(const k in E)E[k].visible=false;L.bak=null;if(P.p.z<112)return;if((t-=dt)<0){t=.4;for(const o of L.ot)o.m.visible=!o.al&&Math.hypot(o.x-P.p.x,o.z-P.p.z)<75}
    let b=null,m=.13;const v=new THREE.Vector3(),a=cam.aspect;for(const o of L.ot){if(o.al)continue;const d=Math.hypot(o.x-P.p.x,o.z-P.p.z);if(d>26)continue;v.set(o.x,o.y+.45,o.z).project(cam);if(v.z>1)continue;const q=Math.min(Math.hypot(v.x*a,v.y),Math.hypot((v.x-IMLEC.x)*a,v.y-IMLEC.y))-1.1/(d+4)*.35+(d<3?-.2:0);if(q<m){m=q;b=o}}
    L.bak=b;if(b){const t=et(b.id);t.visible=true;t.position.set(b.x,b.y+1.35,b.z);t.scale.y=.45*clamp(Math.hypot(b.x-P.p.x,b.z-P.p.z)/7,.7,2.4);t.scale.x=t.scale.y*t.material.map.image.width/78}});
  new Kisi(L,{role:'halk',kor:1,gormez:1,yol:[[...L.nine,.6]],y:H(...L.nine),out:{coat:'#5a7a40',coat2:altin,hat:'yemeni',hatC:ak,etek:.36,belt:'#c5301e'},yuz:{sakal:'yok',boy:.88,en:1.1}});
  L.otDyn=add=>{for(const o of L.ot){if(o.al)continue;const d=Math.hypot(o.x-P.p.x,o.z-P.p.z);if(d<(P.ride?2.9:2.3))add(o.x,o.z,`${ITEM[o.id].ad} topla`,()=>{if(!ekle(o.id))return UI.toast('Çantan dolu. Dericiden daha büyük çanta al');o.al=1;L.scene.remove(o.m);sfx('tik');addXp(3);UI.toast(`${ITEM[o.id].ad}: ${say(o.id)}`);UI.hud();const id=o.id;setTimeout(()=>{if(G.L===L)otKoy(id)},40000)},o===L.bak?-.6:.2)}}}
const IMLEC=new THREE.Vector2(9,9);$('game').addEventListener('pointermove',e=>{if(!IN.locked&&e.pointerType==='mouse')IMLEC.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);else IMLEC.set(0,0)});

/* Meydan halayı. Süsler tek sefer hazırlanır, yalnız gece açılır.
   Kalabalık şehirdeki gezginlerden oluşur. Dükkânlar ve nöbetçiler yerinde kalır. */
function meydanKilim(){
 const c=document.createElement('canvas');c.width=c.height=1024;
 const p=c.getContext('2d');p.translate(512,512);
 function halka(r,renk){p.fillStyle=renk;p.beginPath();p.arc(0,0,r,0,6.284);p.fill()}
 function yildiz(x,n,r,k,col){
   p.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n,v=i%2?k:r;p.lineTo(x+Math.sin(a)*v,Math.cos(a)*v)}
   p.closePath();p.fillStyle=col;p.fill()
 }
 function dizi(n,y,r){
   for(let i=0;i<n;i++){
     yildiz(y,8,r,.6*r,'#ffc778');yildiz(y,8,.81*r,.41*r,'#2d6474');yildiz(y,4,.47*r,.2*r,'#ffe4a5');p.rotate(6.2831853/n)
   }
 }
 for(const [r,col]of [[512,'#643428'],[507,'#ffbb6a'],[502,'#173438'],[448,'#f0ba78'],[443,'#873126'],[431,'#db8747'],[426,'#772a2a'],[322,'#d6904e'],[318,'#762627'],[212,'#d39155'],[208,'#79262c'],[189,'#f5c77c'],[184,'#123540']])halka(r,col);
 dizi(64,475,24);dizi(33,367,19);dizi(26,267,17);dizi(18,154,23);
 yildiz(0,12,139,85,'#dca465');yildiz(0,12,126,72,'#8a3729');yildiz(0,8,79,46,'#ffcb83');yildiz(0,8,69,33,'#166565');yildiz(0,8,38,18,'#eead63');
 for(let i=-512;i<512;i+=3){p.fillStyle='#ffefcc12';p.fillRect(-512,i,1024,1);p.fillStyle='#26030822';p.fillRect(i,-512,1,1024)}
 const mat=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),color:'#b9a2a0',polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 const m=new THREE.Mesh(new THREE.CircleGeometry(8.24,80),mat);m.rotation.x=-Math.PI/2;m.position.y=.012;m.name='halayKilim';return m
}
function halaySus(L,Z){
 const root=grp(0,0,Z,L.scene),b=new Build,g=new Build,lights=[],N=10;
 const nok=(i,r=8.62)=>new THREE.Vector3(r*Math.sin((i+.5)*Math.PI*2/N),4.8,r*Math.cos((i+.5)*Math.PI*2/N));
 const alt='#eaba67',ah='#71462e';
 for(let i=0;i<N;i++){
   const a=nok(i),end=nok(i+1),{x,z}=a;
   b.cyl(ah,x,2.43,z,.049,.09,4.86,{t:DERI});b.cyl(alt,x,.16,z,.14,.183,.32,{t:METAL});
   for(const y of [1.94,2.59,4.7,4.91])b.cyl(alt,x,y,z,.158,.154,.09,{t:METAL});
   b.cone(alt,x,5.08,z,.16,.31);
   g.cyl('#ffcd68',x,2.26,z,.137,.137,.54,{n:8});
   for(let j=0;j<6;j++)b.cyl(ah,x+Math.sin(j*1.047)*.137,2.26,z+Math.cos(j*1.047)*.137,.012,.012,.56);
   lights.push({x,z:z+Z,r:4,y:-.3});
   for(let j=0;j<=12;j++){
     const pt=t=>{const q=a.clone().lerp(end,t);q.y-=Math.sin(Math.PI*t)*.91;return q};
     const q=pt(j/13),d=pt((j+1)/13),v=d.clone().sub(q),m=q.clone().lerp(d,.5);
     b.cyl('#392820',m.x,m.y,m.z,.013,.013,v.length()+.011,{q:new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize()),n:5});
     if(j===0)continue;
     if(j%2){
       b.cyl(ah,q.x,q.y-.109,q.z,.015,.015,.22);
       g.sph(j%4===1?'#ffd681':'#ff9854',q.x,q.y-.29,q.z,.124,{n:8,ky:1.34});
       for(const y of [-.14,-.44])b.cyl(alt,q.x,q.y+y,q.z,.084,.084,.045);
       b.cyl('#e48743',q.x,q.y-.538,q.z,.019,.006,.18)
     }else{
       b.cone(['#aa3027','#268582','#b48a49'][(i+j)%3],q.x,q.y-.24,q.z,.165,.49,{n:4,rx:Math.PI,ry:Math.atan2(v.x,v.z),kx:.12})
     }
   }
 }
 root.add(b.mesh(),g.mesh(GLOW),meydanKilim());
 return {root,lights}
}
/* Her kolu iki kemiğin uzunluğunu koruyarak komşunun eline uzat. */
function halayKolu(h,i,pos){
 const p=h.P,a=p.ua[i],b=p.fa[i],tor=p.torso;
 pos.sub(h.body.position).divideScalar(h.body.scale.y).sub(tor.position).applyQuaternion(tor.quaternion.clone().invert()).sub(a.position);
 const d=clamp(pos.length(),.08,.568),dir=pos.normalize(),pole=new THREE.Vector3(i?.23:-.23,-1,-.56);
 pole.addScaledVector(dir,-pole.dot(dir)).normalize();
 const x=(d*d+.28*.28-.29*.29)/(2*d);
 const el=dir.clone().multiplyScalar(x).addScaledVector(pole,Math.sqrt(Math.max(0,.28*.28-x*x)));
 const asagi=new THREE.Vector3(0,-1,0);
 a.quaternion.setFromUnitVectors(asagi,el.clone().normalize());
 b.quaternion.setFromUnitVectors(asagi,dir.multiplyScalar(d).sub(el).normalize().applyQuaternion(a.quaternion.clone().invert()))
}
function halayBitir(h){
 if(!h)return;
 for(const a of [...h.P.ua,...h.P.fa,...h.P.th,...h.P.sh])a.rotation.set(0,0,0);
 h.body.position.x=0;h.P.torso.rotation.set(0,0,0)
}
function halayPoz(h,s,rit,dt,lider){
 const p=h.P,t=rit+s.sira*.035,pi=Math.PI,u=t*pi,v=t%8;
 const zip=Math.pow(Math.max(0,Math.sin(2*u-.85)),2),bas=Math.cos(2*u-.14),tekme=yum01(2.85,3.38,v)*(1-yum01(3.45,3.95,v)),vur=yum01(6.82,7.3,v)*(1-yum01(7.4,7.95,v));
 const yan=Math.sin(u-.52),hiz=Math.sin(2*u),y=-.066-.045*bas+.021*zip-.033*(tekme+vur);
 h.t=(h.t||0)+dt;h.body.position.set(yan*.034,y,0);
 p.torso.rotation.set(.082+.061*bas+.10*(tekme+vur),.123*yan,-.066*yan);
 p.head.rotation.set(-.05+.08*Math.sin(2*u-.8),.24*Math.sin(.5*u+s.i*.37),.071*yan);
 const r=s.r+.047*Math.cos(Math.PI*rit);
 const aralik=r*Math.sin(s.d)/2,ileri=r*(1-Math.cos(s.d))*.5+.076;
 const sure=rit-(s.salla??-8),salla=lider?yum01(0,.55,sure)*(1-yum01(3.38,4,sure)):0;
 if(p.avuc){p.avuc[0].kapat(.91);p.avuc[1].kapat(.55)}
 for(let i=0;i<2;i++){
   const m=i?1:-1,faz=u+(i?pi:0),k=i?tekme:vur;
   const up=Math.pow(Math.max(0,Math.sin(faz)),2)*.129+.17*k;
   const [a,b]=bacak(.085*Math.sin(faz-.7)+.356*k,up,.897+y);
   p.th[i].rotation.set(a,-m*.09,m*(.135+.128*Math.sin(faz-.84)+.06*k));
   p.sh[i].rotation.set(b,0,0);
   const altura=1.174-.105*Math.cos(2*u-.69)+.064*Math.sin(u)+.05*(tekme+vur);
   const hedef=new THREE.Vector3(m*aralik-yan*.019,altura,ileri+.04*hiz);
   if(!i&&salla)hedef.lerp(new THREE.Vector3(-.36+.167*Math.sin(2*u),1.708+.067*Math.cos(2*u),.21+.085*yan),salla);
   halayKolu(h,i,hedef)
 }
 if(p.cape){p.cape.rotation.x=.11+.055*bas;p.cape.rotation.z=yan*.122}
 if(lider){
   const el=p.hand[0];el.updateWorldMatrix(true,false);
   lider.position.setFromMatrixPosition(el.matrixWorld);lider.rotation.set(.24*bas,h.root.rotation.y,-.54+.49*Math.sin(u*2-.6)-salla*(.82+1.13*Math.sin(2*u)));
   lider.children.forEach((a,i)=>{a.rotation.z=.2*Math.sin(2*u-i*.65);a.position.y=-.057*i+.04*Math.cos(2*u-i*.6);a.position.x=-.018*i-.06*Math.sin(2*u-i*.6)})
 }
}
function halaySesi(h,t){
 const n=Math.floor(2*t);
 if(!ac||n===h.sonVurus||!S.music||document.hidden||!G.play||UI.busy())return;
 h.sonVurus=n;
 const gain=h.biz?1:1-yum01(5,28,h.uzak());
 if(gain<=0)return;
 const prev=cikis;cikis=mg;
 try{
   const ezgi=[293.66,329.63,349.23,392,440,392,349.23,329.63,293.66,293.66,329.63,349.23,329.63,293.66,261.63,293.66,440,440,466.16,523.25,466.16,440,392,349.23,392,349.23,329.63,293.66,329.63,261.63,293.66,293.66];
   const f=ezgi[n%ezgi.length],b=n%8;
   if(b===0||b===4||b===5)tone(154,0,.235,.46*gain,'sine',52);
   if(b===2||b===3||b===6||b===7)noise(0,.082,(b%2?.065:.16)*gain,2360,.86);
   tone(f*1.028,0,.231,.144*gain,'triangle',f*.992);tone(f*2,0,.184,.04*gain,'sine',f*1.992);
   if(!(n%2))pluck(n%8?146.83:196,mg,0,.23*gain)
 }finally{cikis=prev}
}
function halayKur(L){
 const Z=22,T=Math.PI*2,folks=L.ppl.filter(k=>k.gezer&&k.role==='halk');
 const D=L.halay={acik:false,biz:false,duy:false,nisan:{x:0,y:4.9,z:Z,ad:'Gece halayı'},uzak:()=>Math.hypot(P.p.x,P.p.z-Z)};
 let dekor,bas=0,sira,bez;
 const tempo=()=>Math.max(0,(G.t-bas)*1.94);
 function yer(s){
   const t=tempo(),v=t%4,adim=Math.floor(t/4)*2+yum01(0,.86,v)+yum01(1,1.91,v)-.36*yum01(2,2.78,v)+.36*yum01(3,3.87,v);
   const a=s.a+(.326*adim+.079*Math.sin(Math.PI*t))/s.r;
   const r=s.r+.047*Math.cos(Math.PI*t);
   return [Math.sin(a)*r,Z+Math.cos(a)*r,a+Math.PI]
 }
 D.gece=(on,hemen)=>{
   if(!!on===D.acik)return;
   D.acik=!!on;
   if(!on){
     if(D.biz)D.birak();
     D.duy=false;dekor.root.visible=false;
     L.isik2=null;
     for(const k of folks){if(k.halSira){k.halSira=null;if(!k.dead)halayBitir(k.h)}}
     return
   }
   if(!dekor)dekor=halaySus(L,Z);
   dekor.root.visible=true;L.isik2=dekor.lights;bas=G.t;
   const grup=folks.filter(k=>!k.dead),m=grup.length;
   let j=0;
   for(let row=0;j<m||row===0;row++){
     const count=Math.min(row===0?17:row===1?22:29,m-j+(row===0?1:0)),d=T/count;
     const r=Math.max(2.86,Math.min(7.14,count*.187+row*.038));
     for(let i=0;i<count;i++){
       const s={a:Math.PI+i*d+row*.36,d,r,sira:row,i,yerinde:false};
       if(!row&&!i){sira=s;continue}
       const k=grup[j++];k.halSira=s;k.gizli=0;k.evine=0;
       if(hemen||Math.hypot(k.p.x-P.p.x,k.p.z-P.p.z)>34){
         const uzak=hemen?r:9+(i%4)*.6;k.p.set(uzak*Math.sin(s.a),0,Z+uzak*Math.cos(s.a))
       }
       k.h.root.visible=true
     }
   }
   if(G.play&&!G.cine&&!hemen)UI.toast('Fenerler yandı. Halk çeşmenin güneyinde halay çekiyor.',5)
 };
 /* çevrimiçi arkadaş: boş baş yerine ya da yanındaki kişinin yerine girer, o kişi o sırada çizilmez */
 D.konuk=(k,dt)=>{
   if(!D.acik)return false;if(D.kare!==G.t){D.kare=G.t;D.kn=D.biz?1:0}
   const n=D.kn++;let s=sira;if(n){const q=folks.find(q=>q.halSira&&q.halSira.sira===0&&q.halSira.i===n);if(!q)return false;q.konukT=G.t;s=q.halSira}
   const [x,z,a]=yer(s);k.p.set(x,0,z);k.y=0;k.yaw=a;k.h.root.visible=true;if(k.yakin(1))halayPoz(k.h,s,tempo(),dt);k.pose();k.h.root.position.y=0;k.hal=1;return true
 };
 D.kisi=(k,dt)=>{
   if(G.t-(k.konukT??-9)<.25){k.h.root.visible=false;return true}
   const s=k.halSira,[x,z,a]=yer(s),dist=Math.hypot(x-k.p.x,z-k.p.z);
   if(dist>.31&&(!s.yerinde||dist>1)){s.yerinde=false;
     if(Math.hypot(k.p.x,k.p.z-Z)>13)k.git(0,Z,2.85,dt);
     else{const dx=(x-k.p.x)/dist,dz=(z-k.p.z)/dist;k.don(Math.atan2(dx,dz),dt*8);k.v=Math.min(2.68,dist/dt);k.p.x+=dx*k.v*dt;k.p.z+=dz*k.v*dt}
     k.son(dt);return true
   }
   s.yerinde=true;k.v=0;k.p.set(x,0,z);k.yaw=a;k.pose();k.sp.visible=false;
   const distCam=Math.hypot(x-cam.position.x,z-cam.position.z);
   if(k.yakin(distCam<(IN.touch||S.hafif?6.8:12))){
     halayPoz(k.h,s,tempo(),dt)
   }else k.h.root.position.y=.052*Math.sin(tempo()*T)
   return true
 };
 D.katil=()=>{
   if(!D.acik||D.biz||P.ride||P.carry||P.eylem||P.dead||P.kap||L.savas||S.suc.length||P.sucT>0)return UI.toast('Önce tehlikeden uzaklaş.');
   D.eski=[P.w,P.sonW,G.fp,P.pitch];P.sec('el');durGirdi();IN.crouch=IN.run=false;G.fp=false;
   P.draw=P.atk=P.sp=P.vx=P.vz=P.vy=0;D.biz=true;
   if(!bez){
     bez=grp(0,0,0,L.scene);
     for(let i=0;i<6;i++){const b=new Build();b.box(i===4?'#ffd788':'#e32a28',0,0,0,.092+i*.014,.086,.022,{t:KUMAS});bez.add(b.mesh())}
   }
   sira.salla=-8;$('mendil').firstElementChild.textContent=tusYazi('Space');
   bez.visible=true;D.oyuncu(0)
 };
 D.birak=()=>{
   if(!D.biz)return;
   D.biz=false;document.body.classList.remove('halayda');bez.visible=false;halayBitir(P.h);
   const [w,once,fp,pitch]=D.eski;G.fp=fp;P.pitch=pitch;P.ce=null;P.ct=1;P.h.root.visible=!fp;
   P.p.x+=Math.sin(P.yaw)*.91;P.p.z+=Math.cos(P.yaw)*.91;
   P.sec(w,true);P.sonW=once;durGirdi();UI.hud()
 };
 D.davet=()=>{
   UI.karart('Gece halayı',()=>{
     if(G.L!==L)return;
     if(!D.acik){S.saat=21;save();L.saatUygula(1)}
     D.katil()
   })
 };
 D.oyuncu=dt=>{
   if(P.dead||L.savas||S.suc.length||!D.acik)return D.birak();
   if((IN.jump||IN.atkHit)&&tempo()-sira.salla>3.4){sira.salla=tempo();sfx('kumas');D.sallama=(D.sallama||0)+1}
   IN.lx=IN.ly=0;IN.jump=IN.atk=IN.atkHit=IN.block=IN.crouch=IN.run=false;
   const [x,z,a]=yer(sira);P.yaw=P.byaw=a;P.p.set(x,0,z);
   const r=P.h.root;r.visible=true;r.position.copy(P.p);r.rotation.set(0,a,0);
   halayPoz(P.h,sira,tempo(),dt,bez)
 };
 D.kamera=dt=>{
   const t=tempo(),side=S.sakin?0:.61*Math.sin(.43*t),a=P.yaw+(S.sakin?0:.23*Math.sin(.27*t));
   const d=(cam.aspect<1?3.19:2.79)+(S.sakin?0:.32*Math.sin(.35*t));
   cam.position.set(P.p.x+Math.sin(a)*d+Math.cos(a)*side,1.33+(S.sakin?0:.35*Math.sin(t*.28)),P.p.z+Math.cos(a)*d-Math.sin(a)*side);
   cam.lookAt(P.p.x,1.04,P.p.z);P.vm.visible=false;
   cam.fov=cam.aspect<1?62:51;cam.updateProjectionMatrix()
 };
 L.upd.push(()=>{
   D.duy=!!(D.acik&&G.play&&!G.cine&&!L.savas&&D.uzak()<28);
   if(D.duy)halaySesi(D,tempo())
 })
}
