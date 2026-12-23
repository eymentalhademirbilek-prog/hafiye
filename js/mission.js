/* görev haritası: sur dışı, şehir, saray */
function kule(L,t,x,z,r,h,cati,duvar,duvar2,y0=0){const s=L.s;s.cyl(duvar,x,(y0+h)/2,z,r*.94,r,h-y0,{n:12});s.cyl(duvar2,x,h-.25,z,r*1.08,r*1.08,.5,{n:12});
  if(t==='koni')s.cone(cati,x,h+r*1.05,z,r*1.22,r*2.1,{n:12});
  else if(t==='kubbe'){s.dome(cati,x,h,z,r*1.02,{ky:1.15});s.cone('#e8bd55',x,h+r*1.4,z,.09,.7,{n:5})}
  else if(t==='sogan'){s.cyl(duvar,x,h+.4,z,r*.6,r*.7,.8,{n:12});s.sph(cati,x,h+.8+r*.75,z,r*.95,{n:12});s.cone(cati,x,h+.8+r*1.85,z,r*.5,r*1.3,{n:12});s.sph('#e8bd55',x,h+.9+r*2.5,z,.13)}
  else if(t==='siv'){s.box(duvar,x,h+.5,z,r*1.5,1,r*1.5);s.cone(cati,x,h+1+r*1.6,z,r*1.25,r*3.2,{n:4,ry:Math.PI/4});s.sph('#e8bd55',x,h+1+r*3.25,z,.14)}
  else for(let i=0;i<8;i++)s.box(duvar,x+Math.sin(i*.785)*r*.95,h+.3,z+Math.cos(i*.785)*r*.95,.55,.7,.4,{ry:i*.785})}

/* ölçüler: dış sur ±KX, ön KZ, arka KB; iç kale ±IX, ön IZ, arka IB */
const KX=90,KZ=84,KB=-130,IX=58,IZ=-4,IB=-108,SURH=7,ICH=5.6,DH=2.4,IH=1.6;/* DH, IH: surların yarı kalınlığı */
/* tek kapılı küçük bina. kapı: [duvar 'x+','x-','z+','z-', merkez] */
function oda(L,x0,x1,z0,z1,h,kapi,T,c){const s=L.s,g=L.g,t=.5,c2=T.duvar2;const d=(ad,x,a,b)=>{const eks=ad[0],yaz=(u,v,y0,y1)=>{if(v-u<.05)return;eks==='x'?L.box(c,x-t/2,x+t/2,u,v,y0,y1):L.box(c,u,v,x-t/2,x+t/2,y0,y1)};if(kapi[0]!==ad)return yaz(a,b,0,h);const m=kapi[1];yaz(a,m-1.2,0,h);yaz(m+1.2,b,0,h);yaz(m-1.2,m+1.2,2.6,h);for(const q of[1.2,-1.2])eks==='x'?s.box(c2,x,1.3,m+q,t+.2,2.6,.25):s.box(c2,m+q,1.3,x,.25,2.6,t+.2);eks==='x'?s.box(c2,x,2.65,m,t+.2,.25,2.7):s.box(c2,m,2.65,x,2.7,.25,t+.2)};
  d('x+',x1,z0,z1);d('x-',x0,z0,z1);d('z+',z1,x0,x1);d('z-',z0,x0,x1);L.box(c2,x0-.4,x1+.4,z0-.4,z1+.4,h,h+.3).nav=false;s.box('#7d6d59',(x0+x1)/2,.02,(z0+z1)/2,x1-x0,.05,z1-z0);
  const X=(x0+x1)/2,Z=(z0+z1)/2;if(T.duz){for(const k of[z0,z1])s.box(c,X,h+.55,k,x1-x0+.8,.5,.3);s.dome(T.cati,X,h+.3,Z,Math.min(x1-x0,z1-z0)*.33)}else s.gable(T.cati,X,h+.3,Z,x1-x0+1.2,(x1-x0)*.42,z1-z0+1.2);
  for(let z=z0+2;z<z1-1;z+=3.4)for(const k of[x0-t/2-.02,x1+t/2+.02])if(!(kapi[0][0]==='x'&&Math.abs(z-kapi[1])<2))g.box('#ffc66b',k,2.4,z,.05,.8,.6)}

/* ort: birlikte sızmada {seed, yan}. tz, telefon ve bilgisayarda aynı harita çıksın diye rastgeleliği baştan başlatır */
function gorevKur(M,gunduz,asker=0,kusat=0,ort=0){
  const tz=n=>ort&&ORT.tohum(ort.seed+n*7919);tz(1);
  const T=M.st,idx=BOLUM.indexOf(M),zor=idx/(BOLUM.length-1),L=G.L=level({tip:'gorev',M,gunduz,kusat,fog:T.hava==='sis'?[18,125]:[60,IN.touch?210:260],kar:T.hava==='kar',goz:.72+zor*.35}),s=L.s,g=L.g,su=T.su;
  L.sky(...(gunduz?['#5fa9cf','#dcebe6']:kusat?['#4f7ba6','#f0b48c']:T.sema));if(kusat){L.light('#d6e0ee','#857058',.62,'#ffc890',.8,[52,34,-38]);L.stars();L.starM.material.opacity=L.moonM.material.opacity=0}else if(gunduz)L.light('#e8f4ff','#8a8068',.52,'#fff1d0',.8,[40,60,30]);else{L.light('#9dbdec','#4e5854',.63,'#c9def2',.6,[-38,52,46]);L.stars()}
  L.disari=p=>p.z>KZ+1||Math.abs(p.x)>KX+1||p.z<KB-1;L.kalede=p=>Math.abs(p.x)<IX&&p.z<IZ&&p.z>IB;
  const kv=z=>Math.sin(z*.07)*(z>KZ+3?2.2:0),yol=(x,z)=>Math.abs(x+kv(z))<3.6;
  L.gy=(x,z)=>su&&z>KZ+4&&z<KZ+72&&Math.abs(x)>15?-.35:0;
  const ze=new THREE.Color(T.zemin),yo=new THREE.Color(T.yol),kar_=k=>'#'+ze.clone().lerp(yo,k).getHexString(),Z1=kar_(.5),Z2=kar_(.15),Z3=kar_(.55),sokak=v=>{const m=((v%15)+15)%15;return m<2.2||m>12.8};
  L.groundMesh(-122,122,-152,174,IN.touch?3.2:2.2,(x,z)=>{if(su&&(z>KZ+4&&z<KZ+72&&Math.abs(x)>14||Math.abs(x)>KX+14||z<KB-12))return gunduz?'#3f9ea2':'#1f6470';if(yol(x,z)&&z>-37)return T.yol;if(Math.abs(x)<IX&&z<IZ&&z>IB)return z<-26&&z>-38&&Math.abs(x)<20||z>-24&&Math.abs(x)<24?T.yol:z<-73?Z2:Z1;if(Math.abs(x)<KX&&z<KZ&&z>KB)return sokak(Math.abs(x)-26)||z>IZ&&sokak(z-65)?T.yol:Z3;return T.zemin});
  L.groundMesh(-122,122,173.5,330,5,(x,z)=>yol(x,z)?T.yol:T.zemin);
  if(su){const m=IS.su({renk:gunduz||kusat?'#1f8794':'#145a68',op:.9,dalga:1.1,y:.02});L.sular=[];for(const[a,b,c,d]of[[15.5,122,KZ+6,KZ+70],[-122,-15.5,KZ+6,KZ+70],[KX+16,122,-152,KZ+6],[-122,-KX-16,-152,KZ+6],[-KX-16,KX+16,-152,KB-14]]){const q=new THREE.Mesh(new THREE.PlaneGeometry(b-a,d-c).rotateX(-Math.PI/2),m);q.position.set((a+b)/2,.02,(c+d)/2);L.scene.add(q);L.sular.push(q)}
    L.solid(-68,KZ+38,108,68,3).ghost=1;L.solid(68,KZ+38,108,68,3).ghost=1;for(let i=0;i<10;i++){const k=i%2?1:-1,z=KZ+10+i*6.2;s.cyl(i%3?'#c5301e':'#16317f',k*16.5,1,z,.12,.14,3.4);s.cyl(ak,k*16.5,1.5,z,.125,.13,.5);s.sph('#e8bd55',k*16.5,2.8,z,.17);if(i%3===0){s.box('#17171d',k*20,.05,z,1.1,.4,6);s.cone('#17171d',k*20,.6,z+3.3,.3,1.4,{rx:.4});s.box('#c5301e',k*20,.3,z,.8,.12,1.5)}}}
  // orman
  const agac=[],as=IN.touch?.6:1;if(T.agac!=='direk'){for(let i=0;i<210*as;i++){const x=rand(-118,118),z=rand(KZ+7,172);if(Math.abs(x+kv(z))<5.4||su&&Math.abs(x)>13&&z<KZ+74||Math.abs(x)<70&&z<KZ+12)continue;agac.push([x,z])}for(let i=0;i<120*as;i++){const x=rand(-60,60),z=rand(172,326);if(Math.abs(x+kv(z))>6)agac.push([x,z])}for(let i=0;i<80*as;i++){const k=i%2?1:-1;agac.push([k*rand(KX+12,118),rand(-146,KZ)])}
    for(let i=0;i<22;i++)agac.push([rand(-52,52),rand(-104,-86)]);for(let i=0;i<20;i++)agac.push([rand(-84,84),rand(-127,-124)])}
  const bos_=[[24,-78],[-19,-80],[0,-97.5],[-32,-97],[-12,-74]];
  for(const[x,z]of agac){if(z<-73&&z>-109&&(bos_.some(q=>Math.hypot(q[0]-x,q[1]-z)<3)||Math.abs(x)>47))continue;const k=rand(.8,1.45)*(z<-72&&Math.abs(x)<IX?.7:1);tree(s,T.agac,x,0,z,k);L.solid(x,z,.5,.5,4)}
  for(let i=0;i<40;i++){const x=rand(-80,80),z=rand(KZ+7,300);if(Math.abs(x+kv(z))<5||su&&Math.abs(x)>12&&z<KZ+74)continue;s.sph(i%3?'#6d6a62':'#5d7a44',x,.15,z,rand(.4,1.1),{ky:.7,n:6})}
  // surlar
  const W=SURH,V=ICH,w1=T.duvar,w2=T.duvar2;
  const duv=(x0,x1,z0,z1,y0,y1)=>L.box(w1,x0,x1,z0,z1,y0,y1);
  /* k: duvarın ekseni, n: dışarı yönü */
  const kan=(eks,k,a,b,half,H,n)=>L.surlar.push({eks,k,a,b,half,H,nx:eks==='z'?n:0,nz:eks==='x'?n:0});
  const GED=su?[-11.5,11.5]:[-41.5,26.5];for(const[a,b]of[[-KX,-3.3],[3.3,KX]]){let u=a;for(const c of GED.filter(c=>c>a&&c<b)){duv(u,c-GEN,KZ-DH,KZ+DH,0,W);u=c+GEN}duv(u,b,KZ-DH,KZ+DH,0,W)}duv(-3.3,3.3,KZ-DH,KZ+DH,4.8,W);duv(-KX,KX,KB-DH,KB+DH,0,W);duv(-KX-DH,-KX+DH,KB,KZ,0,W);duv(KX-DH,KX+DH,KB,KZ,0,W);
  for(const[a,b]of su?[[-KX+5,-15],[15,KX-5]]:[[-KX+5,-45],[-38,-10],[10,23],[30,KX-5]])kan('x',KZ,a,b,DH,W,1);kan('x',KB,-KX+5,KX-5,DH,W,-1);kan('z',-KX,KB+5,KZ-5,DH,W,-1);kan('z',KX,KB+5,KZ-5,DH,W,1);
  duv(-IX,-3,IZ-IH,IZ+IH,0,V);duv(3,IX,IZ-IH,IZ+IH,0,V);duv(-3,3,IZ-IH,IZ+IH,4.3,V);duv(-IX,IX,IB-IH,IB+IH,0,V);
  for(const k of[1,-1]){const m=k>0?-46:-70;duv(k*IX-IH,k*IX+IH,m+1.2,IZ,0,V);duv(k*IX-IH,k*IX+IH,IB,m-1.2,0,V);duv(k*IX-IH,k*IX+IH,m-1.2,m+1.2,2.6,V);for(const q of[1.3,-1.3])s.box(w2,k*IX,1.3,m+q,IH*2+.2,2.6,.22);kan('z',k*IX,m+2.5,IZ-3,IH,V,k);kan('z',k*IX,IB+3,m-2.5,IH,V,k);prop.mesale(s,g,k*(IX+IH+.15),2.2,m+2);L.lamp(k*(IX+IH+1.1),m,4.5)}
  kan('x',IZ,-IX+3,-7,IH,V,1);kan('x',IZ,7,IX-3,IH,V,1);kan('x',IB,-IX+3,IX-3,IH,V,-1);
  // sur eteği ve taşlar: kapı ağızları açık kalır
  for(const k of[1,-1]){{let u=7.6;for(const c of GED.filter(c=>c*k>0).map(Math.abs)){s.box(w2,k*(u+c-GEN)/2,.5,KZ+DH+.1,c-GEN-u,1,.3);u=c+GEN}s.box(w2,k*(KX+u)/2,.5,KZ+DH+.1,KX-u,1,.3)}s.box(w2,k*(IX+6.3)/2,.4,IZ+IH+.1,IX-6.3,.8,.25);s.box(w2,k*(KX+DH+.1),.5,(KZ+KB)/2,.3,1,KZ-KB);for(let z=KB+12;z<KZ-6;z+=19)s.box(w2,k*(KX+DH+.2),W/2-.4,z,.7,W-.8,1.4);for(let x=16;x<KX-6;x+=15)s.box(w2,k*x,W/2-.4,KZ+DH+.2,1.4,W-.8,.7)}
  const kap=(i,u)=>Math.abs(i)<u,ged=i=>GED.some(c=>Math.abs(i-c)<GEN+.5);
  for(let i=-KX+1;i<KX;i+=1.9){if(!ged(i))s.box(w1,i,W+.4,KZ+DH-.25,1.05,.85,.45);s.box(w1,i,W+.4,KB-DH+.25,1.05,.85,.45);if(!kap(i,8.6)&&!ged(i))s.box(w2,i,rand(1.6,W-1),KZ+DH+.03,rand(.6,1.4),.35,.1)}for(let z=KB+1;z<KZ;z+=1.9)for(const k of[1,-1])s.box(w1,k*(KX+DH-.25),W+.4,z,.45,.85,1.05);
  for(let i=-IX+1;i<IX;i+=1.9){s.box(w1,i,V+.35,IZ+IH-.2,1.05,.7,.4);s.box(w1,i,V+.35,IB-IH+.2,1.05,.7,.4);if(!kap(i,7))s.box(w2,i,rand(1.3,V-1),IZ+IH+.03,rand(.5,1.2),.3,.08)}for(let z=IB+1;z<IZ;z+=1.9)for(const k of[1,-1])s.box(w1,k*(IX+IH-.2),V+.35,z,.4,.7,1.05);
  for(const[x,z]of[[-KX,KZ],[KX,KZ],[-KX,KB],[KX,KB],[-KX,-24],[KX,-24]]){kule(L,T.kule,x,z,3.8,12.6,T.cati,w1,w2);L.solid(x,z,6,6,12.6)}
  for(const[x,z]of[[-IX,IZ],[IX,IZ],[-IX,IB],[IX,IB]]){kule(L,T.kule,x,z,2.8,9.8,T.cati,w1,w2);L.solid(x,z,4.4,4.4,9.8)}
  const by=T.kule==='kubbe'?2.3:T.kule==='dis'?.2:4.4;
  for(const k of[1,-1]){kule(L,T.kule,k*6.1,KZ+1.7,2.4,10,T.cati,w1,w2);L.solid(k*6.1,KZ+2.7,3.6,3.2,W);prop.bayrak(s,k*6.1-.1,10.3+by,KZ+1.7,T.bayrak);prop.mesale(s,g,k*3.6,2.8,KZ+DH+.4);L.lamp(k*3.6,KZ+4.4,6.5);prop.bayrak(s,k*36,W+.2,KZ,T.bayrak,2);
    kule(L,T.kule,k*5,IZ,1.75,8,T.cati,w1,w2);L.solid(k*5,IZ,3,3.2,V);prop.bayrak(s,k*5-.1,8+by*.8,IZ,T.bayrak,2);prop.mesale(s,g,k*3.1,2.4,IZ+IH+.4);L.lamp(k*3.1,IZ+3.6,5.5)}
  for(let i=-2;i<=2;i++){s.box('#3b4349',i*1.05,4.3,IZ+.6,.1,1.2,.1);s.cone('#3b4349',i*1.05,3.6,IZ+.6,.07,.25,{rx:Math.PI,n:4})}
  kapiKur(L,T,zor);for(const c of GED)gedikKur(L,T,c,zor);
  if(T.fil){elephantInto(s,-22,KZ+12,1.2);elephantInto(s,-28,KZ+16,.6);L.solid(-22,KZ+12,3.4,3,3);L.solid(-28,KZ+16,3.2,3.4,3)}
  // kanca atmaya elverişli, az bakılan yerler
  const kn=(x,z,y=3)=>L.marks.push({x,y,z,ad:'İp at',ne:y>3?'ic':'giris'});kn(su?-46:-52,KZ+DH+.5);kn(50,KZ+DH+.5);if(!su){kn(-KX-DH-.5,-8);kn(KX+DH+.5,-52)}kn(-30,IZ+IH+.3,3.1);kn(33,IZ+IH+.3,3.1);kn(-IX-IH-.3,-36,3.1);kn(IX+IH+.3,-76,3.1);
  // şehir: kapısı olan, içine girilen evler
  tz(2);const bolge=[...[72,58,44,30,16].flatMap(z=>[-79,-64,-49,-34,-19,19,34,49,64,79].map(x=>[x,z])),...[1,-1].flatMap(k=>[-16,-31,-46,-61,-76,-91,-106,-119].flatMap(z=>[...(k>0&&z===-46?[]:[[k*66.5,z]]),[k*80.5,z]]))];
  for(const[x,z]of bolge){if(Math.random()<.09){tree(s,T.agac==='direk'?'cinar':T.agac,x,0,z,1);L.solid(x,z,.5,.5,4);s.cyl(w2,x+2.4,.4,z,.75,.85,.8,{n:10});s.cyl('#17171d',x+2.4,.81,z,.6,.6,.02,{n:10});L.solid(x+2.4,z,1.5,1.5,.9);continue}evKoy(L,x+rand(-.4,.4),z,rand(6.4,7.6),rand(7,8.4),rand(4,5.9),T)}
  for(const[x,z]of[[-10,65],[10,51],[-10,37],[10,23]])evKoy(L,x,z,5.4,6.4,rand(3.8,4.6),T);
  for(let i=0;i<8;i++){const k=i%2?1:-1,z=78-i*10;prop.direk(s,g,k*5.2,z);L.lamp(k*5.2,z,6)}
  for(const[x,z]of[[-41.5,37.5],[41.5,65.5],[26.5,37],[-26.5,65],[-72,23],[72,51],[-62,-38],[62,-24],[-73.4,-84],[73.4,-68],[-62,-99],[62,-98]]){prop.direk(s,g,x,z);L.lamp(x,z,5.5)}
  for(const[x,z]of[[-24,37.4],[24,9.5],[-14,70],[13,-20],[-62,-54],[86.3,24],[-86.3,52],[44,52],[-54,24],[86,-84]]){prop.fici(s,x,z);prop.fici(s,x+.8,z+.3);prop.sandik(s,x-.9,z-.2);L.solid(x,z,2.6,1.1,1)}
  // iç kapı önündeki pazar
  for(const[x,z,c]of[[-17,6.5,'#c5301e'],[-28,6.5,'#157f86'],[17,6.5,'#1d3f98'],[29,6.5,'#a8551b']]){for(const a of[-1.4,1.4])for(const b of[-.9,.9])s.cyl('#5a3d22',x+a,1.15,z+b,.05,.06,2.3,{n:5});for(let i=0;i<5;i++)s.box(i%2?ak:c,x-1.36+i*.68,2.42,z,.68,.07,2.5,{rx:.16});s.box('#7a5a3a',x,.85,z,2.8,.1,1.1);for(let i=0;i<7;i++)s.sph(['#e2432f','#e8bd55','#5a7a40','#a8551b'][i%4],x-1.1+i*.36,1,z+(i%2)*.4-.2,.13,{n:6});L.solid(x,z,2.8,1.2,1)}
  // meydan
  s.cyl(w2,0,.3,-29,2.6,2.8,.6,{n:14});s.cyl('#4f9fae',0,.62,-29,2.3,2.3,.06,{n:14});s.cyl(w1,0,1.1,-29,.35,.5,1.6);s.sph(T.cati,0,2.1,-29,.5);L.solid(0,-29,5,5,1.2);
  for(const k of[1,-1])for(const z of[-31,-17]){prop.direk(s,g,k*11,z,0,3);L.lamp(k*11,z,7)}
  const mangal=(x,z)=>{s.cyl('#3b4349',x,.35,z,.45,.25,.35,{n:9});for(let i=0;i<3;i++)s.cyl('#3b4349',x+Math.sin(i*2.1)*.25,.12,z+Math.cos(i*2.1)*.25,.03,.03,.3,{n:4});g.alev.push([x,.5,z,1.7]);L.solid(x,z,.8,.8,.7);L.lamp(x,z,5)};mangal(5.6,23);mangal(-13,-13.4);mangal(30,-88);
  // kışla: iki yatan nöbetçi, ok sandığı
  oda(L,-41.5,-28,-35,-18,3.6,['x+',-26],T,w1);for(const z of[-33,-30.4,-22.4,-19.8]){s.box('#5a3d22',-39.9,.25,z,2.4,.5,1.15);s.box('#c9b894',-39.8,.53,z,2.2,.12,1);s.box(M.er.coat,-39.2,.6,z,1.2,.06,1.04);s.box(ak,-40.7,.63,z,.4,.12,.7);L.solid(-39.9,z,2.4,1.15,.5)}prop.masa(s,-34,-31.5,2.4,1.1);L.solid(-34,-31.5,2.4,1.1,.85);for(let i=0;i<3;i++)s.cyl('#a8551b',-34.7+i*.6,.93,-31.5+(i%2)*.3,.06,.05,.14);
  for(let i=0;i<5;i++)s.cyl('#6b4423',-33+i*.35,1.1,-18.5,.02,.02,2.2,{rx:-.12,n:5});prop.mesale(s,g,-34,2.2,-34.6);L.lamp(-34,-26,5);prop.sandik(s,-29.4,-33.8);L.solid(-29.4,-33.8,.9,.9,.8);L.int(-29.9,-33,1.8,'Kışladan ok al',()=>{L.okA=1;S.oklar=Math.min(S.kuburMax,S.oklar+8);save();sfx('ok');UI.toast('8 ok aldın');UI.hud()},{c:()=>!L.okA&&!P.ride});
  // hazine
  oda(L,28,40,-34,-20,3.8,['x-',-27],T,w1);s.box('#5a3018',37.6,.45,-27,1.1,.8,1.7);s.box('#e8bd55',37.6,.88,-27,1.16,.1,1.74);s.box('#e8bd55',37.02,.6,-27,.06,.25,.25);L.solid(37.6,-27,1.1,1.7,1);for(let i=0;i<12;i++)s.cyl('#e8bd55',36.4+Math.sin(i*2.4)*(.12+i*.055),.07+(i<4?.05:0),-24.6+Math.cos(i*2.4)*(.12+i*.055),.13,.13,.05,{n:8});for(const z of[-32.6,-21.4]){prop.sandik(s,38.6,z,0,1);L.solid(38.6,z,1.1,1.1,1)}prop.mesale(s,g,39.6,2.2,-29.5);L.lamp(35,-27,5);
  L.int(36.6,-27,1.9,'Hazine sandığını aç',()=>P.yap('ac',2.4,{egil:1,an:[[.2,()=>sfx('ip')],[.6,()=>sfx('ip')]],kes(){},son(){L.haz=1;const n=Math.round(70+zor*260);addAkce(n);sfx('para');UI.toast(`Sandıktan ${n} akçe aldın`);UI.hud()}}),{c:()=>!L.haz&&!P.carry});
  L.kapali=p=>p.x>-41.5&&p.x<-28&&p.z>-35&&p.z<-18||p.x>28&&p.x<40&&p.z>-34&&p.z<-20;
  // nöbetçi kuleleri ve talim yeri
  const gozcu=[[-48,-15],[48,-15],[-50,-92],[50,-92]];for(const[x,z]of gozcu){for(const a of[-1.1,1.1])for(const b of[-1.1,1.1])s.cyl('#5a3d22',x+a,2.6,z+b,.1,.13,5.2,{n:6});L.box('#6b4c2c',x-1.4,x+1.4,z-1.4,z+1.4,3.6,3.78).nav=false;L.solid(x,z,2.4,2.4,3.5);for(const a of[-1.35,1.35]){s.box('#5a3d22',x,4.6,z+a,2.8,.1,.1);s.box('#5a3d22',x+a,4.6,z,.1,.1,2.8);s.box('#6b4c2c',x,4.15,z+a,2.8,.55,.05);s.box('#6b4c2c',x+a,4.15,z,.05,.55,2.8)}s.cone(T.evcati,x,6.1,z,2.3,1.7,{n:4,ry:Math.PI/4});for(let i=0;i<8;i++)s.box('#5a3d22',x+1.5,.35+i*.44,z,.08,.07,.7)}
  for(const z of[-68,-74,-80]){s.cyl('#5a3d22',45,.8,z,.07,.08,1.6);s.cyl('#d2a944',45,1.35,z,.26,.22,.8,{n:8});s.sph('#c9a86c',45,1.95,z,.17);s.box('#5a3d22',45,1.5,z,1.3,.08,.08);L.solid(45,z,.6,.6,2)}for(const z of[-60,-64]){s.cyl('#d2a944',52,1.3,z,.7,.7,.25,{rz:Math.PI/2,n:14});s.cyl(ak,51.85,1.3,z,.45,.45,.04,{rz:Math.PI/2,n:14});s.cyl('#c5301e',51.82,1.3,z,.2,.2,.04,{rz:Math.PI/2,n:10});s.cyl('#5a3d22',52.1,.5,z,.06,.07,1);L.solid(52,z,.5,1.4,2)}
  // saman: hem saklanılır hem ceset atılır
  const sm=(x,z,k=1)=>{prop.saman(s,x,z,k);L.saman.push([x,z,k]);if(k>=1)L.int(x,z,2.1,'Samana saklan',()=>{P.p.set(x,L.h(x,z),z);P.hidden=1;P.vx=P.vz=0;sfx('saman');UI.toast('Saklandın. Çıkmak için yürü.')},{c:()=>!P.hidden&&!P.ride&&!P.carry})};
  for(const q of[[-41.5,51],[12,58],[-12,44],[-13.5,2.2],[43,37.5],[-56.5,65],[27,3],[14.5,78],[-57,8],[57,23],[-73,-24],[73,-39],[-61.6,-83],[61.6,-62],[-73,-112],[73,-98],[0,-97.5],[-32,-97],[22,-19],[-25,-41],[-17,-15],[24,-78],[-19,-80],[23.5,-56],[-34.4,-57.6],[-52,-40],[50,-32],[su?-12:-21,su?KZ+9:KZ+8],[su?12:34,su?KZ+13:KZ+8]])sm(...q);sm(18.5,-40.2,.6);
  // kılık
  const kilik=(x,z,ad,o)=>{s.cyl('#5a3d22',x-1.1,1,z,.04,.05,2);s.cyl('#5a3d22',x+1.1,1,z,.04,.05,2);s.box('#c9a86c',x,1.9,z,2.2,.03,.03);s.box(o.coat,x-.35,1.45,z,.6,.85,.06);s.box(o.pants||ak,x+.45,1.4,z,.45,.9,.06);L.int(x,z,1.9,ad+' kıyafetini giy',()=>P.yap('giy',1.4,{an:[[.05,()=>sfx('kumas')],[.5,()=>{P.kilik={...o,silah:0};P.build()}]],son(){UI.toast('Kılık değiştin. Kumandanlar yine de tanıyabilir.');sfx('iyi')}}),{c:()=>!P.kilik&&!P.ride&&!L.alarm&&!P.carry});L.marks.push({x,y:2,z,ad:'Kılık',ne:'yakin'})};
  tz(3);const yer=pick([[-26.5,23],[27,51],[-41,23]]);kilik(...yer,'Muhafız',M.er);kilik(24.5,-46,'Aşçı',{coat:ak,coat2:'#d9e2e6',pants:'#6d757c',belt:'#a8551b',hat:'takke',hatC:ak,etek:.3});
  // araba
  const AZ=KZ+18;prop.araba(s,9.5,AZ,-.5,1);L.solid(9.5,AZ,2.6,3,1.5);L.int(9.5,AZ,3.2,'Ot arabasına saklanıp gir',()=>{if(L.ppl.some(q=>!q.dead&&q.see))return UI.toast('Seni izleyen biri var');UI.karart('Arabacı uyandı, ot arabası kapıdan geçti.',()=>{L.sure-=60;P.p.set(-13.5,0,2.2);P.hidden=1})},{c:()=>!P.ride&&!L.alarm&&!gunduz&&!L.oldu&&!P.carry});L.marks.push({x:9.5,y:2.6,z:AZ,ad:'Araba',ne:'giris'});
  // kapı işleri
  L.int(0,KZ+6.5,4.5,'Muhafızla konuş',()=>UI.konus('Kapı muhafızı',gunduz?`Dur! Kıyafetin de konuşman da yabancı. ${M.ulke} topraklarına Osmanlı tebaası giremez. Dön geldiğin yere.`:'Gece kapı açılmaz. Yaklaşma, yoksa haber veririm!',gunduz?[['Ben sadece tüccarım',()=>UI.konus('Kapı muhafızı','Hepsi öyle der. Bir adım daha atarsan zindana gidersin.',[['Geri çekil',0]])],['Geri çekil',0]]:[['Geri çekil',0]]),{c:()=>gunduz&&P.p.z>KZ+1});
  if(asker&&S.cesetAraba){const x=7.5,z=KZ+66;L.cAraba={x,z,n:CARABA[S.cesetAraba].n};prop.araba(s,x,z,0);L.solid(x,z,2,2.8,1.3);L.label('Ceset arabası',x,3.2,z,.9)}
  tz(4);sarayKur(L,M,T);
  if(T.hava==='kar')L.weather('kar');if(T.hava==='yagmur')L.weather('yagmur');
  L.finish(-122,122,-150,172,{x0:-118,x1:118,z0:-148,z1:322});
  tz(5);evBitir(L,(e,ne)=>Math.round((ne==='san'?16+zor*34:5+zor*9)*rand(.7,1.4)));
  // muhafızlar
  const er=(yol,q={})=>new Kisi(L,{out:M.er,yol,koni:1,hpMax:74+zor*76,dmg:12.5+zor*15.5,gorus:20.5+zor*7,kos:5.4+zor*.8,...q}),el=(yol,q={})=>er(yol,{out:M.elit,hpMax:126+zor*132,dmg:17+zor*20,elit:1,...q});
  er([[-5,KZ+5.8,0]],{kapici:1});er([[5,KZ+5.8,0]],{kapici:1});
  if(gunduz){el([[-3.4,KZ+7.5,0]]);el([[3.4,KZ+7.5,0]])}
  else{const dz=su?KZ+4.4:KZ+6.5,ok_=M.er.silah==='tufek'?M.er:{...M.er,silah:'yay'},so=y=>({y,duz:1,sabit:1,gorus:21+zor*7,out:ok_}),
      /* surda okçu: a ile b arasında gidip gelir */
      okcu=(eks,k,a,b,y)=>{const n=k===KB||k===IB||k<0&&eks==='z'?-1:1;k+=n*((y===W?DH:IH)-1.3);return er([[a],[b]].map(([u])=>eks==='x'?[u,k]:[k,u]),so(y))};
    er([[-14,dz],[-60,dz]]);er([[14,dz],[60,dz]]);if(zor>.15)er([[-7.5,KZ+12],[7.5,KZ+12]]);if(!su){er([[-KX-7,60],[-KX-7,-60]]);er([[KX+7,-60],[KX+7,60]]);if(zor>.4)er([[-60,KB-6],[60,KB-6]])}
    // dış surlarda okçular
    okcu('x',KZ,-84,-58,W);okcu('x',KZ,84,58,W);okcu('x',KZ,-12,-34,W);okcu('x',KZ,12,36,W);okcu('z',-KX,70,20,W);okcu('z',KX,20,70,W);if(zor>.2){okcu('z',-KX,-34,-76,W);okcu('z',KX,-76,-34,W)}if(zor>.45){okcu('z',-KX,-86,-122,W);okcu('z',KX,-122,-86,W);okcu('x',KB,-70,-10,W);okcu('x',KB,70,10,W)}
    // şehir içi: az devriye
    er([[2,78],[2,3]]);er([[-26.5,72],[-26.5,9.5]]);er([[41.5,9.5],[41.5,72]]);if(zor>.35)er([[-16,51],[-56.5,51]]);if(zor>.65)er([[71.5,72],[71.5,9.5]]);er([[4.6,23,Math.PI/2]],{konus:1});er([[6.7,23.2,-Math.PI/2]],{konus:2});
    // iç surun çevresi
    er([[-61.4,-8],[-61.4,-116]]);er([[61.4,-116],[61.4,-8]]);if(zor>.3)er([[-54,-114],[54,-114]]);if(zor>.6){er([[-73.5,-12],[-73.5,-112]]);er([[73.5,-112],[73.5,-12]])}
    // sonradan eklenen nöbetler
    okcu('x',KZ,-38,-56,W);okcu('x',KZ,56,38,W);okcu('z',-IX,-76,-100,V);okcu('z',IX,-10,-40,V);er([[-54.6,-12],[-54.6,-34],[-46,-34],[-46,-12]]);er([[50,-60],[50,-100],[36,-100]]);el([[-7.5,-34.6,0]]);el([[7.5,-34.6,0]]);if(zor>.25){el([[22.6,-44,Math.PI/2]]);er([[-30,-64],[-30,-94]])}if(zor>.5){el([[-16,-68],[-16,-64]]);er([[12,-90],[12,-104],[-12,-104]])}
    // iç kale
    el([[-3.9,IZ+3.2,0]]);el([[3.9,IZ+3.2,0]]);okcu('x',IZ,-52,-12,V);okcu('x',IZ,52,12,V);if(zor>.1){okcu('z',-IX,-10,-40,V);okcu('z',IX,-70,-104,V)}if(zor>.4){okcu('x',IB,-50,50,V);okcu('z',-IX,-76,-104,V)}
    gozcu.forEach(([x,z],i)=>{if(i<2||zor>.25)er([[x,z,i%2?-2.2:2.2]],{...so(3.78),out:ok_})});
    el([[-3.4,-36.6,0]]);el([[3.4,-36.6,0]]);if(zor>.3){el([[-10.5,-36.4,0]]);el([[10.5,-36.4,0]])}
    er([[25,-40],[25,-74],[-25,-74],[-25,-44]]);er([[-46,-42],[-46,-84],[42,-84],[42,-44]]);er([[-22,-11],[22,-11]]);if(zor>.35)er([[40,-90],[-40,-90]]);if(zor>.55)el([[-52,-20],[-52,-66]]);er([[-23.6,-58],[-23.6,-47]]);er([[48,-40],[48,-56]]);
    er([[-13.9,-13.4,Math.PI/2]],{konus:1});er([[-12.1,-13.6,-Math.PI/2]],{konus:2});
    el([[26.8,-24.6,-Math.PI/2]]);for(const z of zor>.4?[-33,-30.4,-22.4]:[-33,-22.4])er([[-38.8,z,Math.PI/2]],{y:.62,yat:1,uyku:1e9,dogal:1});er([[-31,-29],[-31,-21]]);
    // saray: taht salonu, mutfak ve hükümdarın yatak odası
    el([[-17,-41],[4,-41],[4,-57],[-17,-52]]);er([[14,-42],[14,-48.4]]);if(zor>.5)el([[4,-54],[-16,-55],[-16,-42]]);
    el([[-10.6,-57.6,.35]]);if(zor>.3)el([[-1.4,-57.6,-.35]]);
    el([[9.5,-64.5],[16.5,-62.5],[9.5,-64.5],[-9.5,-62.6]],{wait:5});if(zor>.4)el([[17.6,-70,-.9]]);
    el([[-10,-27],[10,-27],[10,-20],[-10,-20]],{role:'kumandan',gorus:22+zor*6,hpMax:170+zor*140,out:{...M.elit,pelerin:M.kral.coat==='#17171d'?'#c5301e':M.kral.coat}});hukumdar(L,M,zor,el)}
  const AX=ort&&ort.yan%2?1.9:-2.5,AZ_=ort&&ort.yan>1?5.5:0;atKoy(L,S.gear.at,AX,KZ+66+AZ_,Math.PI);
  P.reset(AX,KZ+66+AZ_,Math.PI);P.bin(L.at);
  if(S.kocbasi&&!gunduz&&!ort)kocbasiKoy(L,1.6,KZ+57);if(kusat)sancakKur(L);gorevKural(L,M,zor,gunduz);if((asker||kusat)&&!gunduz)birlikKur(L,Math.min(asker,S.asker),kusat?gonullu():0);UI.emirCiz();return L}

/* ---- kancalı ip ---- */
function ipSistemi(L){
  L.ipler=[];const mt=new THREE.MeshLambertMaterial({color:'#c9a86c'}),cg=new THREE.CylinderGeometry(1,1,1,6);
  const yer=(w,u)=>w.eks==='x'?[u,w.k]:[w.k,u],dik=(w,p)=>w.eks==='x'?(p.z-w.k)*w.nz:(p.x-w.k)*w.nx,boy=(w,p)=>w.eks==='x'?p.x:p.z;
  const sark=(r,t)=>{if(r.m[t])return;const g=r.m[t]=grp(r.x+r.nx*t*(r.half+.12),0,r.z+r.nz*t*(r.half+.12),L.scene),b=new Build;for(let i=0;i<Math.round(r.H/.55);i++)b.cyl(i%2?'#c9a86c':'#b08d50',Math.sin(i*1.7)*.012,.3+i*.55,0,.032,.032,.56,{n:5}),b.sph('#a5834a',0,.58+i*.55,0,.05,{n:5});b.cyl('#c9a86c',-r.nx*t*.4,r.H+.06,-r.nz*t*.4,.03,.03,.9,r.nx?{rz:Math.PI/2,n:5}:{rx:Math.PI/2,n:5});g.add(b.mesh())};
  const kur=(w,u,t)=>{const[x,z]=yer(w,u),r={w,x,z,u,nx:w.nx,nz:w.nz,half:w.half,H:w.H,m:{}};const k=r.k=kancaMesh();k.position.set(x-w.nx*t*(w.half-.25),w.H+.1,z-w.nz*t*(w.half-.25));k.rotation.set(w.nz*t*1.3,0,-w.nx*t*1.3);L.scene.add(k);sark(r,t);L.ipler.push(r);if(L.ipler.length>3){const e=L.ipler.shift();for(const q of[e.k,e.m[1],e.m[-1]])q&&L.scene.remove(q)}return r};
  const cik=(r,t)=>{const x=r.x+r.nx*t*(r.half+.55),z=r.z+r.nz*t*(r.half+.55),k=-t*1.2;P.climb={t:0,sure:(2.8-.1*S.bec.zipla)*r.H/6,a:new THREE.Vector3(x,P.p.y,z),b:new THREE.Vector3(x,r.H+.1,z),son:new THREE.Vector3(r.nx*k,0,r.nz*k),yaw:Math.atan2(-r.nx*t,-r.nz*t)};P.yaw=P.byaw=P.climb.yaw;IN.crouch=false;sfx('ip')};
  const in_=(r,t)=>{sark(r,t);sark(r,-t);L.olay?.('ip',L.surlar.indexOf(r.w),r.u,t,1);L.dostTirman?.(r,t);const x=r.x+r.nx*t*(r.half+.55),z=r.z+r.nz*t*(r.half+.55);P.climb={t:0,sure:1.7,a:new THREE.Vector3(x,r.H,z),b:new THREE.Vector3(x,.02,z),yaw:Math.atan2(-r.nx*t,-r.nz*t)};P.yaw=P.byaw=Math.atan2(r.nx*t,r.nz*t);IN.crouch=true;sfx('ip')};
  /* baktığın surda kanca atılacak yer */
  const hedef=()=>{const f=P.fwd(new THREE.Vector3()),l=Math.hypot(f.x,f.z)||1;let b=null,bd=8.5;for(const w of L.surlar){const q=dik(w,P.p),t=Math.sign(q),d=Math.abs(q)-w.half;if(d<.2||d>=bd)continue;const c=-t*(f.x*w.nx+f.z*w.nz)/l;if(c<.6)continue;const u=boy(w,P.p);if(u<w.a||u>w.b)continue;const[x,z]=yer(w,u);if(!LOS(L,P.p.x,1.5,P.p.z,x+w.nx*t*(w.half+.2),1.5,z+w.nz*t*(w.half+.2)))continue;b={w,u,t,x,z,d};bd=d}return b};
  L.kancaHedef=hedef;
  const at=h=>{P.sec('el');P.bak(h.x,h.z);const k=kancaMesh(),ip=new THREE.Mesh(cg,mt),A=new THREE.Vector3(),B=new THREE.Vector3(),el=new THREE.Vector3(),w=h.w,son=new THREE.Vector3(h.x-w.nx*h.t*(w.half-.25),w.H+.1,h.z-w.nz*h.t*(w.half-.25));L.scene.add(k,ip);let n=0;const sil=()=>L.scene.remove(k,ip);
    const eli=()=>{const s=Math.sin(P.yaw),c=Math.cos(P.yaw),y=P.p.y+(G.fp?1.66:2)*(S.look?.boy||1),i=G.fp?.85:.35;return el.set(P.p.x-c*.3+s*i,y,P.p.z+s*.3+c*i)};
    P.yap('kanca',1.45,{kes:sil,upd:t=>{eli();if(t<.52){const a=G.t*13,r=G.fp?.3:.62;k.position.set(el.x-Math.cos(P.yaw)*Math.cos(a)*r,el.y+(G.fp?.08:.25)+Math.sin(a)*r*.75,el.z+Math.sin(P.yaw)*Math.cos(a)*r);k.rotation.z=a;if((n+=1)%14===1)sfx('savur',.4)}else{const q=(t-.52)/.48;A.copy(el);k.position.lerpVectors(A,son,q);k.position.y+=Math.sin(q*Math.PI)*1.6;k.rotation.x=q*9}
      B.copy(k.position).sub(el);const l=B.length();ip.position.copy(el).addScaledVector(B,.5);ip.scale.set(.014,l,.014);ip.quaternion.setFromUnitVectors(_up,B.normalize())},an:[[.53,()=>sfx('savur')]],son:()=>{sil();kur(w,h.u,h.t);sfx('kanca');P.gurle(6);L.olay?.('ip',L.surlar.indexOf(w),h.u,h.t,0);UI.toast('Kanca tuttu. İpe tutunup tırman')}})};
  L.ipKur=(i,u,t,iki)=>{const w=L.surlar[i];if(!w)return;const r=L.ipler.find(r=>r.w===w&&Math.abs(r.u-u)<.2)||kur(w,clamp(u,w.a,w.b),t);if(iki){sark(r,1);sark(r,-1)}else sark(r,t)};
  L.ipDyn=add=>{if(P.ride||P.carry&&!P.yuk?.esir||P.eylem)return;const f=P.fwd(new THREE.Vector3());
    if(P.p.y>3.5){const w=L.surlar.find(w=>Math.abs(P.p.y-w.H)<.9&&Math.abs(dik(w,P.p))<w.half+.4&&boy(w,P.p)>w.a-2&&boy(w,P.p)<w.b+2);if(!w)return;const u=boy(w,P.p),t=f.x*w.nx+f.z*w.nz>0?1:-1;let r=L.ipler.filter(r=>r.w===w&&Math.abs(r.u-u)<2.2)[0];const ad=t>0?'Dışarı in':'İçeri in';if(r)add(P.p.x,P.p.z,ad,()=>in_(r,t),.4);else if(u>w.a&&u<w.b)add(P.p.x,P.p.z,'İp sarkıt: '+ad.toLocaleLowerCase('tr'),()=>in_(kur(w,u,t),t),.6);return}
    for(const r of L.ipler)for(const t of[1,-1]){if(!r.m[t])continue;const x=r.x+r.nx*t*(r.half+.55),z=r.z+r.nz*t*(r.half+.55);if(Math.hypot(x-P.p.x,z-P.p.z)<2.8)return add(x,z,'İple tırman',()=>cik(r,t),0)}
    const h=hedef();if(h)add(P.p.x,P.p.z,'Kancalı ip at',()=>at(h),2)}}
const _up=new THREE.Vector3(0,1,0);

/* ---- ceset: çuvala sar, sırtla, samana at ---- */
function cesetSistemi(L){
  const yon=g=>{const k=-(g.h.yon||1);return[Math.sin(g.yaw)*k,Math.cos(g.yaw)*k]};
  L.govde=g=>{if(g.cuval||g.ragli)return[g.p.x,g.p.z];const[a,b]=yon(g);return[g.p.x+a*.85,g.p.z+b*.85]};
  const al=g=>{P.sec('el');P.yuk=g;P.carry=1;g.cuval.visible=false;P.fm=cuvalMesh();P.fm.scale.setScalar(.82);P.fm.position.set(-.2,.47,-.02);P.fm.rotation.set(.12,.18,0);P.h.P.torso.add(P.fm);P.fv=cuvalMesh();P.fv.scale.setScalar(.42);P.fv.position.set(.27,.03,-.5);P.fv.rotation.set(-.1,.25,0);P.vm.add(P.fv);UI.toast(g.esir?'Hükümdar sırtında. Atına götür':L.cAraba?'Çuvalı arabaya ya da samana at':'Çuvalı bir saman yığınına at')};
  const birak=()=>{P.fm?.parent?.remove(P.fm);P.fv?.parent?.remove(P.fv);const g=P.yuk;P.yuk=null;P.carry=0;return g};
  const sirtla=g=>{const[x,z]=L.govde(g);P.bak(x,z);sfx('kumas');P.yap('sirtla',.8,{son:()=>al(g)})};
  L.yukAt=()=>{birak()};L.yukBirak=()=>{const g=birak();if(!g)return;const s=Math.sin(P.yaw),c=Math.cos(P.yaw);g.p.set(P.p.x+s*.7,P.p.y,P.p.z+c*.7);push(L,g.p,.3);g.cuval.position.copy(g.p);g.cuval.rotation.y=P.yaw+1.57;g.cuval.visible=true;g.bulundu=0;sfx('dusus',.6);P.gurle(5)};
  const sar=g=>{ragDur(g);const[a,b]=yon(g),[x,z]=L.govde(g),y=g.p.y;P.sec('el');const d=Math.hypot(P.p.x-x,P.p.z-z);{const n0=(P.p.x-x)*b-(P.p.z-z)*a>0?1:-1,q=new THREE.Vector3();for(const n of d<.8?[n0,-n0]:[]){const X=x+b*n*.85,Z=z-a*n*.85;q.set(X,P.p.y,Z);push(L,q,.35);if(Math.hypot(q.x-X,q.z-Z)<.15&&LOS(L,x,y+.6,z,X,y+.6,Z)){P.p.x=q.x;P.p.z=q.z;break}}}P.bak(x,z);
    const m=cuvalMesh();L.scene.add(m);m.rotation.y=Math.atan2(a,b);const iptal=()=>{L.scene.remove(m);g.h.body.scale.setScalar(1)};const k0=g.h.body.scale.x;
    const ses=()=>{sfx('kumas');P.gurle(1.6)};
    P.yap('sar',3.2,{egil:1,bag:m,aci:Math.atan2(a,b),yer:[x,y,z],kes:()=>{iptal();g.h.root.visible=true;g.h.body.scale.setScalar(k0);UI.toast('Çuvalı bıraktın')},upd:t=>{const k=yum01(0,.48,t);m.scale.set(.75+.25*k,.7+.3*k+Math.sin(G.t*9)*.03*(1-k),Math.max(.06,k));m.position.set(x+a*.8*(k-1),y,z+b*.8*(k-1));g.h.body.scale.set(k0*(1-.25*k),k0*(1-.05*k),k0*(1-.3*k));if(t>.445)g.h.root.visible=false},an:[[.04,ses],[.3,ses],[.55,ses],[.8,ses]],
      son:()=>{g.h.root.visible=false;g.cuval=m;m.scale.setScalar(1);g.p.set(x,y,z);m.position.copy(g.p);sirtla(g)}})};
  const ucur=(g,A,B,yuk,son)=>{const m=g.cuval;m.visible=true;let t=0;m.rotation.y=P.yaw+1.4;const f=dt=>{if(t>=1)return;t=Math.min(1,t+dt*1.9);m.position.lerpVectors(A,B,t);m.position.y+=Math.sin(t*Math.PI)*yuk;m.rotation.x=t*1.1;if(t>=1){son();L.upd.splice(L.upd.indexOf(f),1)}};L.upd.push(f)};
  const firlat=(x,y,z,yuk,son)=>{P.bak(x,z);P.yap('firlat',.95,{an:[[.5,()=>{const g=birak();if(!g)return;sfx('savur');const A=new THREE.Vector3(P.p.x+Math.sin(P.yaw)*.4,P.p.y+1.4,P.p.z+Math.cos(P.yaw)*.4);ucur(g,A,new THREE.Vector3(x,y,z),yuk,()=>son(g))}]]})};
  L.sirtla=al;const samana=([x,z,k])=>firlat(x,.25*k,z,.7,g=>{g.sakli=1;g.p.set(x,0,z);g.cuval.visible=false;sfx('saman');P.gurle(3.5);for(let i=0;i<9;i++)puff({x:x+rand(-.9,.9),y:rand(-.6,.4),z:z+rand(-.9,.9)},i%2?'#ecd07a':'#d2a944',.9,.3);addXp(4);UI.toast('Ceset samanın içinde. Kimse bulamaz')});
  const surdan=()=>{const w=L.surlar.find(w=>Math.abs(P.p.y-w.H)<.9&&Math.abs(w.eks==='x'?P.p.z-w.k:P.p.x-w.k)<w.half+.4);if(!w)return;const x=P.p.x+(w.nx?w.k+w.nx*(w.half+1.6)-P.p.x:0),z=P.p.z+(w.nz?w.k+w.nz*(w.half+1.6)-P.p.z:0);firlat(x,0,z,.8,g=>{g.sakli=1;g.p.set(x,0,z);g.cuval.position.y=0;g.cuval.rotation.x=0;sfx('dusus');L.duy(x,z,7);UI.toast('Çuval surun dibindeki çalılara düştü')})};
  L.cesetDyn=add=>{
    if(P.yuk?.esir){if(P.p.y<3){const at=L.at.pos;if(Math.hypot(at.x-P.p.x,at.z-P.p.z)<3)add(at.x,at.z,'Hükümdarı ata bağla',()=>{birak();esirAta(L)},-1);else add(P.p.x,P.p.z,'Çuvalı yere bırak',L.yukBirak,3)}return false}
    if(P.yuk){const c=L.cAraba;if(c&&L.cesN<c.n&&P.p.y<2&&Math.hypot(c.x-P.p.x,c.z-P.p.z)<3.4){add(c.x,c.z,'Çuvalı arabaya koy',()=>firlat(c.x,1.1,c.z,.6,g=>arabaKoy(L,g)),-2);return true}
      if(P.p.y>3.5){add(P.p.x,P.p.z,'Çuvalı surdan aşağı at',surdan,-1);return true}
      const h=L.saman.map(q=>[Math.hypot(q[0]-P.p.x,q[1]-P.p.z),q]).sort((a,b)=>a[0]-b[0])[0];if(h&&h[0]<3.2)add(P.p.x,P.p.z,'Çuvalı samana at',()=>samana(h[1]),-1);else add(P.p.x,P.p.z,'Çuvalı yere bırak',L.yukBirak,-1);return true}
    if(P.carry||P.eylem)return false;
    for(const g of L.ppl){if(!g.dead||g.sakli||g.dT<1||Math.abs(g.p.y-P.p.y)>1.2)continue;const[x,z]=L.govde(g);if(Math.min(Math.hypot(x-P.p.x,z-P.p.z),Math.hypot(g.p.x-P.p.x,g.p.z-P.p.z))<1.8)add(x,z,g.esir?'Hükümdarı sırtla':g.cuval?'Çuvalı sırtla':'Cesedi çuvala sar',()=>g.cuval?sirtla(g):sar(g),.9)}return false}}

function sarayKur(L,M,T){
  const s=L.s,g=L.g,H=6.4,c=T.duvar,c2=T.duvar2,ic='#'+new THREE.Color(T.ev).offsetHSL(0,0,.05).getHexString(),kr=M.kral.coat==='#17171d'?'#7d1f18':M.kral.coat;
  L.ic=p=>p.x>-20&&p.x<20&&p.z<-38.5&&p.z>-72;
  // duvar + kapı boşluğu: [eksen, sabit, a, b, kapılar[[merkez,genişlik,yükseklik]]]
  const dv=(eks,k,a,b,kap,t=.8,cc=c)=>{const yaz=(u,v,y0,y1)=>{if(v-u<.01)return;eks==='x'?L.box(cc,u,v,k-t/2,k+t/2,y0,y1):L.box(cc,k-t/2,k+t/2,u,v,y0,y1)};let u=a;for(const[m,w,h]of kap){yaz(u,m-w/2,0,H);yaz(m-w/2,m+w/2,h,H);for(const q of[1,-1])eks==='x'?s.box(c2,m+q*w/2,h/2,k,.25,h,t+.2):s.box(c2,k,h/2,m+q*w/2,t+.2,h,.25);eks==='x'?s.box(c2,m,h,k,w+.25,.25,t+.2):s.box(c2,k,h,m,t+.2,.25,w+.25);u=m+w/2}yaz(u,b,0,H)};
  dv('x',-38,-20.4,20.4,[[0,4,3.1]],1);dv('x',-72,-20.4,20.4,[[-12,2.2,2.6]],1);dv('z',-20,-72,-38,[],1);dv('z',20,-72,-38,[[-44,2.2,2.6]],1);
  dv('x',-60,-20,20,[[-14,2.4,2.7],[14,2.2,2.6]],.5,ic);dv('z',8,-60,-38,[[-56,2.2,2.6],[-43,2.4,2.7]],.5,ic);dv('x',-50,8,20,[[12,2.2,2.6]],.5,ic);
  const cat=L.box(c2,-20.8,20.8,-72.8,-37.2,H,H+.5);cat.nav=false;
  // zemin ve halılar
  s.box('#8a7a66',0,.018,-55,39,.03,33);for(let x=10;x<20;x+=2)for(let z=-58;z<-39;z+=2)if(((x+z)/2|0)&1)s.box('#a59680',x,.035,z,1.9,.03,1.9);
  const S_=sarayIci(L,M,kr);
    s.box(kr,-6,.105,-46.5,3,.03,16,{t:KUMAS});for(const q of[-7.6,-4.4])s.box('#e8bd55',q,.11,-46.5,.18,.03,16,{t:KUMAS});s.box(kr,-3,.105,-65.6,10,.03,6,{t:KUMAS});s.box('#e8bd55',-3,.11,-65.6,8.6,.03,4.7,{t:KUMAS});s.box(kr,-3,.115,-65.6,8.1,.03,4.2,{t:KUMAS});
  const style=BOLUM.indexOf(M),trim=M.kral.hatC||'#d6b065';
  for(let i=0;i<12;i++){
    const z=-39.4-i*1.3;
    for(const side of [-1,1]){
      s.box(trim,-6+side*1.18,.127,z,.23,.012,.23,{ry:.785});
      s.box('#efddb8',-6+side*.93,.128,z,.105,.012,.105,{ry:.785})
    }
    for(let j=0;j<2;j++)s.box(j?'#e3bb68':kr,-6,.124+j*.006,z,j?.32:.56,.008,j?.32:.56,{ry:.785+(style%4)*.17})
  }
  for(let i=0;i<9;i++)for(const z of [-67.9,-63.3])s.box(kr,-6.6+i*.9,.135,z,.3,.01,.3,{ry:.785});
  for(const x of [-12,-6,6,12]){
    s.box(kr,x,4.6,-37.17,1.1,2.6,.048);
    for(let j=0;j<3+style%4;j++)s.box(trim,x,5.55-j*.37,-37.13,.245,.245,.035,{rz:.785})
  }
  // dış süs ve çatı
  for(let x=-18;x<=18;x+=4){if(Math.abs(x)<3)continue;g.box('#ffc66b',x,3.4,-37.46,.9,1.7,.06);s.box(c2,x,2.45,-37.4,1.3,.18,.3);s.box(c2,x,4.4,-37.4,1.3,.2,.3);s.box(c2,x+2,3.2,-37.45,.35,6.4,.2)}
  for(let z=-68;z<=-42;z+=5)for(const k of[1,-1])if(!(k>0&&z===-43))g.box('#ffc66b',k*20.53,4.3,z,.05,1.3,.7);
  for(const k of[1,-1])prop.mesale(s,g,k*2.7,2.6,-37.3),L.lamp(k*2.7,-35.5,6.5);
  const y=H+.5;if(T.kule==='kubbe'){s.cyl(c,0,y+.8,-55,8.4,8.4,1.6,{n:20});s.dome(T.cati,0,y+1.6,-55,8.2,{ky:.85});s.cone('#e8bd55',0,y+9.3,-55,.16,1.6,{n:6});for(const[x,z]of[[-15,-44],[15,-44],[-15,-66],[15,-66]])s.dome(T.cati,x,y,z,3)}
  else if(T.kule==='sogan'){s.gable(T.cati,0,y,-55,37,5,42,Math.PI/2);for(const[x,r]of[[0,3],[-10,2.2],[10,2.2]])kule({s},'sogan',x,-55,r,y+(x?5:8.5),x?T.cati:'#e8bd55',c,c2,y)}
  else if(T.kule==='dis'){for(let i=-20;i<=20;i+=1.8)for(const z of[-37.4,-72.6])s.box(c,i,y+.4,z,1,.8,.4);for(let i=0;i<5;i++)s.dome(c,-12+i*6,y,-55,2.4)}
  else{s.gable(T.cati,0,y,-55,37,7,42,Math.PI/2);if(T.hava==='kar')s.gable('#eef4f6',0,y+.2,-55,31,5.9,42.1,Math.PI/2)}
  for(const[x,z]of[[-20,-38],[20,-38],[-20,-72],[20,-72]]){kule(L,T.kule,x,z,2.2,9.6,T.cati,c,c2);L.solid(x,z,3.4,3.4,9)}
  for(const k of[1,-1])prop.bayrak(s,k*8,y,-37.6,T.bayrak,3);
  // taht salonu
  L.box(c2,-9,-3,-59.6,-56.6,0,.32);s.box('#e8bd55',-6,.34,-58,5.4,.04,2.6,{t:KUMAS});L.solid(-6,-59.25,1.7,.5,3);
  prop.masa(s,-6,-47,4.4,1.5);L.solid(-6,-47,4.4,1.5,.85);
  L.avize=grp(-6,5,-45.6,L.scene);L.avize.add(...avizeKur(S_));
  s.cyl('#c9a86c',7.55,3.4,-49,.035,.035,5.6,{n:5});s.box('#4a2c16',7.6,1,-49,.15,.3,.15);
  for(const[x,z]of[[-19.2,-47],[-19.2,-55],[7.4,-53]])prop.mesale(s,g,x,2.6,z);L.lamp(-6,-46,6);L.lamp(-17,-51,4.5);L.lamp(-6,-56,4.5);
  // mutfak
  prop.masa(s,14.5,-45.5,3.4,1.3);L.solid(14.5,-45.5,3.4,1.3,.85);s.cyl('#cfd8dc',14.2,.88,-45.5,.42,.36,.06,{n:14});s.sph('#a8551b',14.2,1,-45.5,.24,{kz:1.3,ky:.7});s.sph('#e2432f',14.5,.98,-45.3,.09);s.cyl('#e8bd55',15.4,1,-45.5,.08,.05,.28);
  s.box('#5b4a3a',14,1.1,-39.1,3.4,2.2,1.2);s.box('#17171d',14,.9,-38.7-.0,2.2,1.3,.9);g.cone('#ff9a3c',14,.7,-38.45-.2,.4,.8,{n:6});L.solid(14,-39.2,3.4,1.3,2.2);s.cyl('#3b4349',14,1.55,-38.2,.42,.34,.5,{n:10});prop.fici(s,18.8,-48.8);prop.fici(s,18.8,-47.8);prop.sandik(s,9.4,-39.4);L.solid(18.8,-48.3,.9,1.9,1);L.solid(9.4,-39.4,.9,.9,.8);L.lamp(14,-42,5.5);
  // cephane
  for(const[x,z]of[[18.6,-52],[18.6,-53],[17.7,-52.1],[18.6,-54]]){prop.fici(s,x,z,0,'#4a2c16');s.box('#c5301e',x,.5,z,.76,.12,.3)}L.solid(18.4,-53,1.4,2.8,1);prop.sandik(s,10,-51.4,0,1);L.solid(10,-51.4,1.1,1.1,1);for(let i=0;i<4;i++)s.cyl('#6b4423',19.2,1.1,-57-i*.35,.02,.02,2.2,{rz:.1,n:5});
  // yatak odası
  L.solid(-3,-69.6,3.2,4,.85);
  s.box('#5a3018',6,.9,-71,2.4,1.8,.8);L.solid(6,-71,2.4,.8,1.8);for(let i=0;i<9;i++)s.box(['#c5301e','#16317f','#157f86','#e8bd55'][i%4],5+i*.24,1.35,-70.7,.17,.55,.3);prop.masa(s,14,-68,2,1);L.solid(14,-68,2,1,.85);s.cyl(ak,14.5,1,-68,.05,.05,.3);g.cone('#ffe08a',14.5,1.25,-68,.05,.18);prop.mesale(s,g,-19.2,2.6,-66);prop.mesale(s,g,19.2,2.6,-66);L.lamp(13,-66,4.5);
  // ahır
  for(const x of[-36,-27])for(const z of[-60,-48])s.cyl('#5a3d22',x,1.6,z,.12,.14,3.2,{n:6});L.box('#7a5a3a',-36.2,-35.8,-60,-48,0,2.6);L.box('#7a5a3a',-36,-27,-60.2,-59.9,0,2.6);s.gable(T.duz?'#a5804f':T.evcati,-31.5,3.2,-54,10.6,2,13.4);s.sph('#d2a944',-34.5,.3,-58,1,{ky:.6});prop.direk(s,g,-25.5,-47.5);L.lamp(-25.5,-48,6);
  atKoy(L,4,-31,-54,Math.PI/2,false);L.solid(-31,-54,2.4,1,1.8);
}
/* ---- hükümdarın düzeni ---- */
function hukumdar(L,M,zor,el){
  const D=L.durak=[{ad:'sofra',x:-6,z:-45.3,yaw:Math.PI,t:24,poz:'dur'},{ad:'taht',x:-6,z:-57.45,yaw:0,t:26,poz:'otur'},{ad:'ahir',x:-28.4,z:-52.4,yaw:-Math.PI/2,t:17,poz:'dur'},{ad:'yatak',x:-6.2,z:-68.6,yaw:Math.PI/2,t:32,poz:'dur'}];
  L.siginak=[5,-65];
  const k=L.kral=new Kisi(L,{role:'ruler',out:M.kral,yuz:{...randLook(),...M.yuz},yol:[[-6,-56,0]],hpMax:70+zor*60,hiz:1.55,koni:1,gorus:10});k.don(0,1);k.di=1;k.bt=8;L.durum=()=>D[k.di].ad;
  k.takip=dt=>{const d=D[k.di];if(k.bt>0){k.bt-=dt;k.v=0;k.don(d.yaw+Math.sin(G.t*.45)*.35,dt*2.5);k.otur=d.poz==='otur'&&Math.hypot(k.p.x-d.x,k.p.z-d.z)<1;if(k.otur&&k.p.y<.3)k.p.y=k.y=.42;if(k.otur)k.p.z=lerp(k.p.z,-58.3,Math.min(1,dt*4));k.burada=1;if(L.durakta)L.durakta(d.ad,d.t-k.bt,dt);if(k.bt<=0){k.burada=0;k.otur=0;if(k.p.z<-57.6&&k.p.z>-59)k.p.z=-57.45;k.p.y=k.y=0;k.di=(k.di+1)%D.length}}else if(k.git(d.x,d.z,k.hiz,dt)){k.bt=d.t;L.vardi?.(d.ad)}};
  const n=zor>.6?2:1;for(let i=0;i<n;i++){const b=el([[-9+i*6,-54,0]],{role:'yakin'});b.takip=dt=>{if(k.dead)return b.devriye(dt);const u=D[k.di].ad==='yatak'&&Math.hypot(k.p.x+6,k.p.z+66)<10,h=u?[-14+(i?-2:0),-57.5]:[k.p.x-Math.sin(k.yaw)*2.6+(i?1.6:-1.2),k.p.z-Math.cos(k.yaw)*2.6];if(Math.hypot(h[0]-b.p.x,h[1]-b.p.z)>1.5)b.git(h[0],h[1],2,dt);else{b.v=0;b.don(u?0:k.yaw+Math.sin(G.t*.6+i*2)*1.3,dt*2)}}}
}
const KACZ=292;
/* ---- kurallar: şüphe, alarm, öldürme yolları, kaçış ---- */
function gorevKural(L,M,zor,gunduz){
  L.sure=L.kusat?900:600;L.olum=0;L.gorT=0;L.zehirli=0;L.stat={fark:0,alarm:0,kill:0,t:0};
  L.sahne=()=>P.it?'Koçbaşını kapıya ya da çatlak sura dayayıp vur':L.yer?'Beyaz çizgilere bak, çıkacağın yeri seç':L.kusat&&(L.oldu||L.esir)?'Sarayın önündeki direğe sancağı dik':L.kusat&&L.disari(P.p)&&!L.kapi.kirik&&!L.gedik?(L.ram?'Koçbaşını kapıya sür':'Surları aş ya da tünel kaz'):P.yuk?.esir?'Hükümdarı atına götür':L.esir&&!L.esirAtta?'Hükümdarın çuvalını atına taşı':L.esirAtta&&!P.ride?'Atına bin ve kaç':L.oldu?P.ride?'Yoldan uzaklaş, atlıları atlat':'Atına dön ve kaç':gunduz?'Kapıdaki muhafızlarla konuş':P.yuk?'Çuvalı samana sakla':L.disari(P.p)?(L.kapi.kirik?'Kırık kapıdan gir':L.gedik?'Gedikten gir':'Surları aş'):L.ic(P.p)?'Hükümdarı öldür':L.kalede(P.p)?'Saraya sız':'İç kaleye gir';
  L.isaret=()=>{if(L.yer||P.it)return[...L.yer?[]:L.marks.filter(m=>m.ne==='gedik'&&!m.q.kirik),...L.yer||L.kapi.kirik?[]:[{x:0,y:3,z:KZ+DH,ad:'Kapı'}]];if(L.kusat&&(L.oldu||L.esir))return L.marks.filter(m=>m.ne==='sancak');if(L.esir&&!L.oldu)return P.yuk||L.esirAtta?[{x:L.at.pos.x,y:2.6,z:L.at.pos.z,ad:'Atın'}]:[{x:L.esir.p.x,y:1.8,z:L.esir.p.z,ad:'Hükümdar'}];if(P.yuk&&L.cAraba&&L.disari(P.p))return[{x:L.cAraba.x,y:3,z:L.cAraba.z,ad:'Araba'}];if(P.yuk)return L.saman.map(([x,z,k])=>({x,z,y:1.8*k,ad:'Saman',d:Math.hypot(x-P.p.x,z-P.p.z)})).sort((a,b)=>a.d-b.d).slice(0,2);if(L.oldu&&P.ride)return[{x:-Math.sin(KACZ*.07)*2.2,y:3,z:KACZ,ad:'Kaçış yolu'}];if(L.oldu)return[{x:L.at.pos.x,y:2.6,z:L.at.pos.z,ad:'Atın'}];if(gunduz)return[{x:0,y:2.6,z:KZ+6,ad:'Kapı'}];const yk=n=>L.marks.filter(m=>m.ne===n).sort((a,b)=>Math.hypot(a.x-P.p.x,a.z-P.p.z)-Math.hypot(b.x-P.p.x,b.z-P.p.z)).slice(0,n==='ic'?2:3);if(!L.disari(P.p)&&!L.kalede(P.p))return[{x:0,y:3.4,z:IZ,ad:'İç kapı'},...yk('ic'),...(P.kilik?[]:L.marks.filter(m=>m.ne==='yakin'&&Math.hypot(m.x-P.p.x,m.z-P.p.z)<26))];if(L.disari(P.p))return L.marks.filter(m=>m.ne==='giris'&&!L.kusat||m.ne==='ram'||m.ne==='gedik'&&!m.q.kirik&&(L.ram||S.lagim)||L.kusat&&m.ne==='gedik'&&m.q.kirik).concat(L.kusat?[{x:0,y:3,z:KZ+DH,ad:L.kapi.kirik?'Kırık kapı':'Kapı'}]:[]).sort((a,b)=>Math.hypot(a.x-P.p.x,a.z-P.p.z)-Math.hypot(b.x-P.p.x,b.z-P.p.z)).slice(0,L.ram?4:3);const a=L.ic(P.p)?[]:[{x:0,y:3.4,z:-38,ad:'Saray'},{x:20.5,y:2.8,z:-44,ad:'Mutfak kapısı'}];return a.concat(P.kilik?[]:L.marks.filter(m=>m.ne==='yakin'&&Math.hypot(m.x-P.p.x,m.z-P.p.z)<26))};
  const hk=new THREE.Mesh(new THREE.RingGeometry(.955,1,48).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#a9e6e2',transparent:true,opacity:0,depthWrite:false,fog:false}));hk.visible=false;L.scene.add(hk);let hkT=1,hkR=1;
  L.duy=(x,z,R)=>{if(L.bitti||gunduz)return;R*=L.kar?1.2:1;if(R>2.4&&S.cone){hk.position.set(x,P.p.y+.08,z);hkR=R;hkT=0;hk.visible=true}if(P.kilik)R*=.35;for(const g of L.ppl){if(g.dead||g===P.yuk)continue;const d=Math.hypot(g.p.x-x,g.p.z-z);if(d<R&&d<R*(LOS(L,x,P.p.y+1.2,z,g.p.x,g.p.y+1.4,g.p.z)?1:.55))g.duy(x,z,1-d/R)}};
  L.upd.push(dt=>{if(hkT<1){hkT=Math.min(1,hkT+dt*2.2);hk.scale.setScalar(Math.max(.1,hkR*(1-(1-hkT)*(1-hkT))));hk.material.opacity=.42*(1-hkT);if(hkT>=1)hk.visible=false}});
  ipSistemi(L);cesetSistemi(L);
  L.gurultu=(x,z,r)=>{r*=(L.kar?1.2:1)*(S.carik?.85:1);for(const g of L.ppl)if(!g.dead&&g.dogal&&Math.hypot(g.p.x-x,g.p.z-z)<r*.6)g.uyan();for(const g of L.ppl)if(!g.dead&&!g.sabit&&!g.kapici&&g.role!=='halk'&&Math.hypot(g.p.x-x,g.p.z-z)<r)g.incele(x,z)};
  L.tanik=g=>L.gurultu(g.p.x,g.p.z,24);L.sikayet=(t,g,ne,x,z)=>{if(!g||L.bitti)return;L.sonX=x;L.sonZ=z;g.sus=1;L.fark(g,'Ev sahibi seni ihbar etti')};
  const uyar=(g)=>{if(g.role==='halk'||g.dead||g.uyku>0||g.state==='saldir')return;if(g.ayna)ORT.al(g);g.state='saldir';g.sus=1;g.cd=.5};
  L.fark=(g,ne)=>{if(g.dead||gunduz&&0)return;if(g.ayna)ORT.al(g);L.stat.fark++;if(!ne){L.sonX=P.p.x;L.sonZ=P.p.z}uyar(g);for(const q of L.ppl)if(q!==g&&!q.sabit&&q.role!=='ruler'&&!q.dead&&Math.hypot(q.p.x-g.p.x,q.p.z-g.p.z)<7)uyar(q);if(P.kilik&&!ne){P.kilik=null;P.build();UI.toast('Kılığın düştü')}sfx('duduk');L.savas=1;L.gorT=0;if(!L.kusat&&!L.alarm&&!(L.geri>0)){L.geri=10;L.olay?.('gor');UI.toast(ne?`${ne}! Muhafızı 10 saniyede sustur`:'Görüldün! Muhafızı 10 saniyede sustur')}};
  L.alarmVer=()=>{if(L.kusat){if(G.t-(L.kaT??-99)>40){L.kaT=G.t;sfx('can',.7)}for(const g of L.ppl)if(g.role!=='halk'&&g.role!=='ruler'&&Math.hypot(g.p.x-P.p.x,g.p.z-P.p.z)<30){if(g.dogal)g.uyan();uyar(g)}return}if(L.alarm)return;L.alarm=1;L.olay?.('alm',Math.round(L.sonX??P.p.x),Math.round(L.sonZ??P.p.z));L.geri=0;L.stat.alarm++;sfx('can');borazanCal(L);tension=1;UI.toast('Alarm! Bütün muhafızlar peşinde');for(const g of L.ppl){if(g.role==='halk'||g.ayna)continue;if(g.dogal)g.uyan();uyar(g)}if(P.kilik){P.kilik=null;P.build()}};
  L.onHit=(g)=>{if(g.role==='halk')return g.tanikOl('yaralama');if(g.state!=='saldir')L.fark(g)};
  const bitir=(yol)=>{if(L.oldu)return;L.oldu=yol;UI.kart(`${M.ad} öldü`,YONTEM[yol]+(yol===M.odul?' · padişahın istediği yöntem':''));sfx('seviye');if(!L.alarm)setTimeout(()=>{if(G.L===L&&!L.bitti)UI.toast('Cesedi bulmadan atına ulaş')},2600)};
  L.onKill=(g,yol)=>{const uz=L.uzOl;g.olYol=g===L.kral?L.nasil||yol||'hancer':yol;if(!uz)L.stat.kill++;if(g===L.kral){k.p.y=k.y=0;bitir(L.nasil||yol||'hancer');addXp(60);if(['yemek','yuzuk'].includes(L.nasil||yol)){g.bulundu=1;let t=35;L.upd.push(dt=>{if(t>0&&(t-=dt)<=0&&!g.sakli)g.bulundu=0})}else if(!uz){for(const q of L.ppl)if(!q.dead&&q!==g&&!(q.uyku>0)&&Math.hypot(q.p.x-g.p.x,q.p.z-g.p.z)<11&&LOS(L,q.p.x,1.5,q.p.z,g.p.x,1.2,g.p.z)&&(yol!=='kement'))L.fark(q,'Hükümdar vuruldu')}return}
    if(g.role==='halk'||uz)return;addXp(g.elit?16:9);if(g.kapici&&!L.kese){L.kese=1;addAkce(25);UI.toast('Kapıcının kesesinden 25 akçe')}if(g.role==='kumandan'){addAkce(40);UI.toast('Kumandanın kesesinden 40 akçe')}};
  const k=L.kral;
  if(k){
    k.onAlarm=1;const oldur=y=>{L.nasil=y;k.ol(y)};
    const zehirler=()=>['zehir1','zehir2','zehir3'].filter(say),I=ITEM;
    L.int(14.3,-45.5,2.1,'Yemeğe zehir kat',()=>{const z=zehirler().sort((a,b)=>I[a].z-I[b].z),u=z.find(q=>I[q].z>=M.zehir)||z.pop();if(!u)return UI.toast('Zehrin yok. Büyücüden al ya da kendin yap');cikar(u);L.zehirli=u;L.olay?.('z',u);sfx('iksir');UI.toast(`${I[u].ad} yemeğe karıştı. Sofraya oturmasını bekle`);UI.hud()},{c:()=>!L.zehirli&&!L.oldu&&!L.alarm});
    L.avDusur=uz=>{if(L.ipk)return;L.ipk=1;if(!uz)L.olay?.('av');sfx('savur');L.avDus=0;L.upd.push(dt=>{const a=L.avize;if(a.position.y<=.3)return;L.avDus+=dt*16;a.position.y-=L.avDus*dt;if(a.position.y<=.3){a.position.y=.3;a.rotation.z=.16;sfx('cam');sfx('dusus');P.shake=.2;for(let i=0;i<8;i++)puff({x:-6+rand(-1.5,1.5),y:-.6,z:-45.6+rand(-1.5,1.5)},'#ffd98a',1.2,.6);for(const g of L.ppl)if(!g.dead&&!(uz&&g.ayna)&&Math.hypot(g.p.x+6,g.p.z+45.6)<1.9){if(g===k)oldur('avize');else g.hit(999,'avize')}if(Math.hypot(P.p.x+6,P.p.z+45.6)<1.7)P.hurt(70);L.gurultu(-6,-45.6,26)}})};L.int(7.2,-49,1.7,'Avizenin ipini kes',()=>L.avDusur(),{c:()=>!L.ipk});
    L.int(-30,-52.7,2.2,'Eyerin kolanını kes',()=>{L.ey=1;L.olay?.('ey');sfx('savur');UI.toast('Kolan kesildi. Atına binmesini bekle')},{c:()=>!L.ey&&!L.oldu});
    const tasi=on=>{P.carry=on?1:0;P.fm?.parent?.remove(P.fm);P.fv?.parent?.remove(P.fv);if(on){const b=()=>{const q=new Build;prop.fici(q,0,0,-.5,'#4a2c16');return q.mesh()};P.sec('el');P.fm=b();P.fm.scale.setScalar(.75);P.fm.position.set(0,.25,.42);P.h.P.torso.add(P.fm);P.fv=b();P.fv.scale.setScalar(.38);P.fv.position.set(0,-.24,-.55);P.vm.add(P.fv)}};L.tasi=tasi;L.ficiler=[];
    L.int(17.2,-53,2.3,'Barut fıçısını al',()=>{tasi(1);UI.toast('Fıçıyı hükümdarın durduğu yere koy')},{c:()=>!P.carry&&!L.barut&&!P.ride});
    L.birak=()=>{const x=P.p.x+Math.sin(P.yaw)*.9,z=P.p.z+Math.cos(P.yaw)*.9;tasi(0);L.olay?.('fi',x,P.p.y,z);L.ficiKoy(x,P.p.y,z)};
    L.ficiKoy=(x,y0,z)=>{const b=new Build;prop.fici(b,0,0,0,'#4a2c16');const m=b.mesh();m.position.set(x,y0,z);L.scene.add(m);const I=L.int(x,z,2.2,'Fitili ateşle',()=>{L.olay?.('fa',x,z);UI.toast('6 saniyen var, uzaklaş!');I.yak()},{c:()=>I.ad,y:y0});L.barut=1;L.ficiler.push(I);I.yak=uz=>{if(!I.ad)return;I.ad='';let t=6;L.upd.push(dt=>{if(t<=-9)return;t-=dt;if(t>0){if(Math.random()<dt*14)puff({x,y:y0+.1,z},'#ffb066',.5,.16)}else{t=-10;L.scene.remove(m);sfx('patla');L.pat=[x,z];P.shake=.8;for(const h of L.hedefler)if(!h.kirik&&Math.hypot(h.x-x,h.z-DH-z)<6.5)h.kir(z<KZ);for(let i=0;i<22;i++)puff({x:x+rand(-3.5,3.5),y:rand(-.6,3),z:z+rand(-3.5,3.5)},pick(['#ff9a3c','#ffe08a','#5b5b5b','#e2432f']),rand(.7,2),rand(.8,2));for(const g of L.ppl){const d=Math.hypot(g.p.x-x,g.p.z-z);if(!g.dead&&!(uz&&g.ayna)&&d<6.5&&(d<3.2||LOS(L,x,1.2,z,g.p.x,1.2,g.p.z))){if(g===k)oldur('barut');else g.hit(999,'barut')}}const d=P.p.distanceTo(m.position);if(d<7)P.hurt(130*(1-d/8));L.alarmVer()}})}};
    L.durakta=(ad,t)=>{if(L.oldu)return;if(ad==='sofra'&&L.zehirli&&t>5){const z=ITEM[L.zehirli].z;if(z<M.zehir){L.zehirli=0;L.olay?.('z',0);UI.toast('Çeşnicibaşı zehri tanıdı. Daha güçlü zehir gerek');sfx('duduk');L.fark(L.ppl.find(g=>g.role==='yakin'&&!g.dead)||k,'Zehir fark edildi')}else if(t>9-z)oldur('yemek')}
      if(ad==='ahir'&&L.ey&&t>4){sfx('dusus');oldur('eyer')}};
    L.upd.push(dt=>{if(L.yz>0&&!L.oldu&&(L.yz-=dt)<=0)oldur('yuzuk')});
    L.yuzukVer=()=>{cikar('yuzuk');L.yz=14;L.olay?.('yz');UI.konus(M.ad,'Yaklaş bakalım. Kimsin, ne istersin?',[['Elini öp ve geri çekil',()=>{UI.toast('Yüzük işini yapacak. Sessizce uzaklaş');sfx('iyi')}]])};
  }
  L.yasak=()=>L.ic(P.p);
  // dinamik etkileşimler
  L.dyn=add=>{if(P.climb||P.hidden||P.eylem||P.it||L.yer)return;
    if(P.ride){add(P.p.x,P.p.z,'Attan in',()=>{P.in()},-1);return}
    if(L.cesetDyn(add))return;
    if(P.carry&&!P.yuk){add(P.p.x,P.p.z,'Fıçıyı bırak',L.birak,-1);return}
    L.ipDyn(add);tunelDyn(L,add);if(P.yuk){if(!L.kapi.kirik&&!L.kapi.kr&&Math.abs(P.p.x)<5&&P.p.z<KZ+1&&P.p.z>KZ-6)add(0,KZ-1,'Kapının sürgüsünü kır',()=>surguKir(L,'Sürgüyü omuzluyorsun, sesi duyarlar'),.2);return}L.evDyn(add);if(L.ram&&!P.ride&&P.p.y<1.5&&Math.hypot(L.ram.x-P.p.x,L.ram.z-P.p.z)<3.9)add(L.ram.x,L.ram.z,'Koçbaşını sür',kocTut,-2);
    if(k&&!k.dead&&!L.oldu&&Math.hypot(k.p.x-P.p.x,k.p.z-P.p.z)<2.1&&Math.abs(k.p.y-P.p.y)<1.2){const sak=k.habersiz()&&k.arkada(),yalniz=k.state==='saldir'&&!L.ppl.some(g=>!g.dead&&g!==k&&!(g.uyku>0)&&g.role!=='halk'&&Math.hypot(g.p.x-k.p.x,g.p.z-k.p.z)<7&&LOS(L,g.p.x,1.5,g.p.z,k.p.x,1.4,k.p.z));if(P.w==='el'&&(sak||yalniz))add(k.p.x,k.p.z,'Bayılt ve kaçır',()=>{k.tutsak=1;if(sak){P.p.set(k.p.x-Math.sin(k.yaw)*.62,k.p.y,k.p.z-Math.cos(k.yaw)*.62);P.yaw=k.yaw}else P.bak(k.p.x,k.p.z);P.yap('bogma',1.7,{kes(){k.tutsak=0;if(!k.dead)L.fark(k)},an:[[.05,()=>sfx('kumas')],[.6,()=>sfx('kumas')]],son(){if(k.dead)return;esirAl(L,k);L.sirtla(k)}})},-3)}
    if(L.at&&Math.hypot(L.at.pos.x-P.p.x,L.at.pos.z-P.p.z)<2.6&&P.p.y<2)if(!P.yuk)add(L.at.pos.x,L.at.pos.z,L.oldu||L.esirAtta?'Atına bin ve kaç':gunduz&&L.red?'Geceyi bekle':'Ata bin',()=>{if(gunduz&&L.red)return UI.karart('Gece çöktü.',()=>baslat(M,false));P.bin(L.at);if(L.esirAtta&&!L.oldu)L.oldu='kacir';if(L.oldu){if(L.alarm||L.savas)UI.toast('Atlılar peşinde, yoldan uzaklaş!');else if(!L.ort||ORT.hazir(L))L.kazan();else UI.toast('Arkadaşın atına binince birlikte kaçarsınız. Beklemek istemezsen yola çık',5)}},.5);
    for(const g of L.ppl){const d=Math.hypot(g.p.x-P.p.x,g.p.z-P.p.z);if(d>2||Math.abs(g.p.y-P.p.y)>1.2)continue;
      if(g.dead||g.tutsak)continue;
      if(g===k&&P.kilik&&say('yuzuk')&&g.habersiz()&&!L.yz)add(g.p.x,g.p.z,'Huzura çık (yüzük)',L.yuzukVer,-.5);
      else if(g.habersiz()&&g.arkada()){const b=P.w==='kement'&&S.kement;add(g.p.x,g.p.z,b?'Kementle boğ':g.uyku>0?'Uykusunda hançerle':'Arkadan hançerle',()=>{if(!b)P.sec('hancer');const u=g.uyku>0;if(!u){g.tutsak=1;P.p.set(g.p.x-Math.sin(g.yaw)*.62,g.p.y,g.p.z-Math.cos(g.yaw)*.62);P.yaw=g.yaw}else P.bak(g.p.x,g.p.z);const kes=()=>{g.tutsak=0;if(!g.dead)L.fark(g)};
        P.yap(b?'bogma':'bicak',b?1.6:.85,{kes,an:b?[[.02,()=>sfx('kumas')]]:[[.02,()=>sfx('kumas')],[.52,()=>{g.ol('hancer');sfx('vur');P.gurle(3.4)}]],son:()=>{if(!g.dead)g.ol('kement')}})},0)}}};
  L.onDeath=()=>{L.bitti=1;tension=0;if(L.dost)S.asker=L.asker0;setTimeout(()=>{if(G.L===L)infaz(L,()=>UI.kaybet('Kellen alındı','Büyücü Mürüvet kum saatini geri çevirdi. Yaraların kapandı, canın dolu. O geceye yeniden girebilirsin.'))},1700)};
  L.kazan=()=>{if(L.bitti)return;L.bitti=1;const acik=!L.ort||ORT.acikMi(M);if(L.ort)L.ort.sonuc=1;tension=0;arabaTeslim(L);const y=L.oldu||'kacir',st=L.stat,hay=!st.fark&&!st.alarm,rut=hay?'Hayalet':!st.alarm?'Gölge':'Fırtına',ilk=!S.done[M.id]&&acik;let a=260+BOLUM.indexOf(M)*110,q=[['Görev',a]];if(!ilk){a=Math.round(a*.45);q=[['Tekrar görevi',a]]}const p=Math.round(a*(hay?.6:st.alarm?0:.25));if(p)q.push([rut+' primi',p]);if(y==='kacir')q.push(['Hükümdar diri',Math.round(a*.9)]);if(L.kusat){const f0=!S.fetih[M.id];q.push([f0?'Fetih ganimeti':'Ganimet',Math.round(a*(f0?1.6:.4))]);if(f0)S.fetih[M.id]={gun:S.gun,son:Date.now()};namEkle(f0?60:10)}if(L.ort)q.push(['Birlikte sızma payı',Math.round(a*.2)]);if(L.cesN)q.push([`${L.cesN} ceset arabada, satınca`,0]);if(y===M.odul)q.push(['İstenen yöntem',Math.round(a*.4)]);const z=Math.round(L.sure/600*a*.25);if(z>0)q.push(['Hız primi',z]);const t=q.reduce((s,x)=>s+x[1],0);addAkce(t);addXp(120+BOLUM.indexOf(M)*25+(hay?60:0));
    const rank={Hayalet:3,'Gölge':2,'Fırtına':1};if(acik&&(rank[S.done[M.id]?.r]||0)<=rank[rut])S.done[M.id]={r:rut,y,t:Math.round(600-L.sure)};S.oklar=Math.max(S.oklar,10);save();sfx('para');UI.zafer(M,rut,y,q,t,ilk)};
  L.fethet=()=>{for(const g of L.ppl)if(!g.dead&&g.role!=='halk'){g.state='patrol';g.kor=1;g.sus=0}L.savas=0;setTimeout(()=>{if(G.L===L)L.kazan()},2600)};
  let ipn=0;const ipu=['Çantanı aç, kapüşonlu casus kıyafetini giy.','Eğilerek yürü. Koşarsan ayak sesini uzaktan duyarlar.','Sura yaklaş, yüzünü dön ve kancalı ip at.','Öldürdüğünü çuvala sar, saman yığınına at.','Hükümdara boş elle arkadan yaklaşırsan onu kaçırabilirsin.'];
  L.upd.push(dt=>{
    if(L.sis){for(const s of L.sis)s.t-=dt;L.sis=L.sis.filter(s=>s.t>0)}
    if(L.bitti)return;L.stat.t+=dt;
    if(!S.ogren.gorev&&!L.ort&&!G.cine&&!gunduz&&!L.kusat&&!L.yer&&!P.it&&L.stat.t>3+ipn*9){UI.toast(ipu[ipn++],6);if(ipn>4){S.ogren.gorev=1;save()}}
    if(gunduz){if(!L.red&&P.p.z<KZ+11&&P.p.z>KZ+1&&Math.abs(P.p.x)<9){L.red=1;L.ints.find(i=>i.ad==='Muhafızla konuş').fn();UI.gorevNot='Atına bin, geceyi bekle'}if(L.red)L.sahne=()=>'Atının yanına dön ve geceyi bekle',L.isaret=()=>[{x:L.at.pos.x,y:2.6,z:L.at.pos.z,ad:'Atın'}];if(L.red&&P.ride&&P.p.z>KZ+30){L.bitti=1;UI.karart('Gece çöktü.',()=>baslat(M,false))}for(const g of L.ppl)g.sus=Math.min(g.sus,.3);return}
    L.sure-=dt;const sab=L.kusat?0:clamp(1-L.sure/110,0,1);if(sab>0){const q=(sab*20|0);if(q!==L.sq){L.sq=q;const A=new THREE.Color(M.st.sema[0]).lerp(new THREE.Color('#6fa9c9'),sab),B=new THREE.Color(M.st.sema[1]).lerp(new THREE.Color('#ffd2a6'),sab);L.sky('#'+A.getHexString(),'#'+B.getHexString());L.light('#cfe2f2','#6a6250',.72,'#ffe2b8',.55+sab*.2,[-38,52,46]);L.starM.material.opacity=1-sab}}
    if(L.sure<=60&&!L.u60){L.u60=1;UI.toast(L.kusat?'Düşmana yardım yaklaşıyor, bir dakikan var':'Sabaha bir dakika kaldı')}
    if(L.sure<=0&&L.kusat){L.bitti=1;tension=0;return UI.kaybet('Kuşatma kalktı','Düşmana yardım kuvveti yetişti. Ordunu toplayıp yeniden dene.')}
    if(L.sure<=0&&!L.sabah){L.sabah=1;L.gunduz=1;if(L.oldu){L.alarmVer()}else if(L.disari(P.p)){L.bitti=1;tension=0;UI.kaybet('Sabah oldu','Kapıdaki muhafızlar seni tanıdı ve içeri almadı. Geceyi bekleyip yeniden dene.')}else{UI.toast('Sabah oldu, saklanacak karanlık kalmadı');L.alarmVer()}}
    const sal=L.ppl.filter(g=>!g.dead&&g.state==='saldir'&&!(g.uyku>0));L.savas=sal.length?1:0;
    if(L.geri>0){if(!sal.length){L.geri=0;UI.toast('Muhafızı susturdun');sfx('iyi')}else if((L.geri-=dt)<=0)L.alarmVer()}
    // surların dışında kovalanan casusun peşine atlılar çıkar
    if(L.oldu&&P.ride&&P.p.z>KACZ&&!L.kusat)return L.kazan();if(L.oldu&&P.ride&&!L.alarm&&!sal.length&&!L.kusat&&(!L.ort||ORT.hazir(L)))return L.kazan();
    if(L.disari(P.p)&&!L.yer&&(L.alarm||sal.length)&&!L.sabah&&(!L.kusat||L.kapi.kirik)&&(!L.ort||L.ort.gor<20)){L.atT=(L.atT||0)+dt;L.icT=0;if(!L.atlilar?.some(k=>!k.dead&&!k.gitti)&&L.atT>(L.atN?18:2.2)&&(L.atN||0)<(L.kusat?1:3)){L.atN=(L.atN||0)+1;L.atT=0;L.kapiAc();const v=GEAR.at[S.gear.at].d,ma=Math.abs(P.p.z-KZ)<9&&Math.abs(P.p.x)<12;atliSal(L,{n:2+Math.round(zor*3),out:[{...M.er,silah:M.er.silah==='tufek'?'kilic':M.er.silah},{...M.elit,silah:'kilic'},{...M.er,silah:'yay'}],hp:55+zor*70,dmg:9+zor*11,hiz:Math.max(9.5,v*1.2),cik:[0,ma?KZ-26:KZ-6],don:[0,KZ-7]});sfx('borazan',.8);UI.toast(L.kapi.kirik?'Atlılar kapıdan çıktı, peşine düştü!':'Kapı kalktı, atlılar çıkınca yine kapanacak')}}
    else if(L.atlilar?.length&&(!L.ort||!L.disari(P.p))){L.icT=(L.icT||0)+dt;if(L.icT>3)for(const k of L.atlilar)k.state='patrol'}
    L.gorT+=dt;if(L.gorT>(L.alarm?24:13)&&sal.length&&!L.sabah){for(const g of L.ppl){if(g.state==='saldir'){g.state='patrol';g.sus=.2}}L.alarm=0;L.geri=0;tension=0;UI.toast('İzini kaybettiler')}
    tension=L.alarm||sal.length?1:0;
  });
}
