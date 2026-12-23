/* Girilebilen evler: kapı, ev sahibi, sandık, tanıklar */
const EVK={gen:.95,yuk:2.3};
const kapiGeo=(()=>{const b=new Build;for(let i=0;i<4;i++)b.box(i%2?'#4a2c16':'#5a3820',0,1.13,.24+i*.475,.1,2.26,.46);for(const y of[.45,1.8])b.box('#3b4349',0,y,.95,.13,.1,1.8);b.sph('#e8bd55',.08,1.1,1.68,.05,{n:6});b.sph('#e8bd55',-.08,1.1,1.68,.05,{n:6});for(const k of [-1,1]){
    b.box('#322319',k*.058,1.19,1.46,.026,.285,.155,{t:DERI});
    b.box('#b48241',k*.072,1.19,1.46,.014,.249,.136,{t:METAL});
    b.cyl('#70502f',k*.083,1.19,1.46,.057,.057,.018,{rz:1.571,n:16,t:METAL});
    b.cyl('#e5bb69',k*.094,1.19,1.46,.044,.044,.012,{rz:1.571,n:16,t:METAL});
    b.cyl('#0d1019',k*.101,1.19,1.46,.014,.014,.004,{rz:1.571,n:12});
    b.box('#0d1019',k*.102,1.167,1.46,.004,.04,.014);
    for(const z of [-1,1])for(const y of [-1,1])b.sph('#ffe29b',k*.081,1.19+y*.098,1.46+z*.044,.008,{n:6,t:METAL})
  }
  const m=b.mesh();return m.geometry})();
/* kapı, x yönünde k tarafına bakar; T: {ev,evcati,duz,hava} */
function evKoy(L,x,z,w,d,h,T,q={}){
  const s=L.s,g=L.g,k=q.yon||(x<0?1:-1),t=.24,c='#'+new THREE.Color(q.renk||T.ev).offsetHSL(rand(-.012,.012),0,rand(-.05,.04)).getHexString();x=Math.round(x*2)/2;z=Math.round(z-.5)+.5;
  const x0=x-w/2,x1=x+w/2,z0=z-d/2,z1=z+d/2,X=x+k*(w/2-t/2),Y=x-k*(w/2-t/2),G2=EVK.gen,H=EVK.yuk;
  L.box(c,x0,x1,z0,z0+t,0,h);L.box(c,x0,x1,z1-t,z1,0,h);L.box(c,Y-t/2,Y+t/2,z0+.01,z1-.01,0,h);L.box(c,X-t/2,X+t/2,z0+t,z-G2,0,h);L.box(c,X-t/2,X+t/2,z+G2,z1-t,0,h);L.box(c,X-t/2,X+t/2,z-G2,z+G2,H,h).nav=false;
  L.box('#6b543c',x0+.02,x1-.02,z0+.02,z1-.02,h-.14,h+.02).nav=false;
  const ta='#5b4a3a';for(const a of[z0-.03,z1+.03])s.box(ta,x,.2,a,w+.12,.4,.08);s.box(ta,x-k*(w/2+.03),.2,z,.08,.4,d);for(const a of[1,-1]){const u=d/2-G2;s.box(ta,x+k*(w/2+.03),.2,z+a*(G2+u/2),.08,.4,u);s.box('#4a2c16',x+k*(w/2+.01),H/2,z+a*(G2+.07),.34,H,.16)}s.box('#4a2c16',x+k*(w/2+.01),H+.08,z,.34,.16,G2*2+.32);
  for(const side of [-1,1])for(let i=0;i<4;i++)s.box(i%2?'#226274':'#decca1',X+k*.16,H+.16,z+side*(.13+i*.25),.04,.18,.18,{rx:.785});
  if(T.duz){s.box(T.evcati,x,h+.12,z,w+.25,.24,d+.25);for(const a of[1,-1]){s.box(c,x,h+.42,z+a*d/2,w+.2,.45,.18);s.box(c,x+a*w/2,h+.42,z,.18,.45,d+.2)}if(Math.random()<.4)s.dome(c,x,h+.2,z,Math.min(w,d)*.3)}
  else{const q=w<d;s.gable(T.evcati,x,h,z,(q?w:d)+1,(q?w:d)*.55,(q?d:w)+.8,q?0:Math.PI/2);if(T.hava==='kar')s.gable('#eef4f6',x,h+.13,z,(q?w:d)*.8,(q?w:d)*.44+.12,(q?d:w)+.85,q?0:Math.PI/2);s.box('#7a6a5c',x+w*.25,h+(q?w:d)*.45,z+d*.15,.5,1.4,.5)}
  if(!T.duz&&T.ev!=='#8a6238')for(const a of[1,-1]){s.box('#5a3d26',x,h*.55,z+a*(d/2+.03),w,.14,.06);for(const i of[-.5,0,.5])s.box('#5a3d26',x+i*(w-.15),h/2,z+a*(d/2+.03),.14,h,.06)}
  for(const a of[1,-1])for(const i of[-.33,.33]){const y=Math.max(h*.58,H-.1),l=Math.random()<.55;s.box('#22303f',x+a*(w/2+.04),y,z+i*d,.05,.75,.6);if(l)g.box('#ffc66b',x+a*(w/2+.06),y,z+i*d,.05,.75,.6);s.box('#5a3d26',x+a*(w/2+.07),y-.45,z+i*d,.12,.1,.8)}
  for(const a of[-1,1]){
    s.box('#5d402c',x,h-.13,z+a*(d/2+.09),w+.6,.22,.24,{t:13});
    s.box('#60432c',x+a*(w/2+.08),h-.12,z,.22,.23,d+.6,{t:13});
    for(const u of [-.26,.26]){
      const X=x+u*w,Z=z+a*(d/2+.071),Y=h*.728;
      s.box('#293944',X,Y,Z,1.01,1.22,.055);
      for(const t of [-1,1])s.box('#563923',X+t*.595,Y,Z,.16,1.33,.105,{t:13});
      for(const t of [-1,0,1])s.box('#af8d62',X+t*.34,Y,Z,.047,1.21,.12);
      s.box('#765337',X,Y-.68,Z,1.56,.13,.22);
      s.box('#bf9971',X,Y,Z,1.04,.054,.12)
    }
    for(const u of[-.33,.33])s.box('#bd9868',x+a*(w/2+.097),Math.max(h*.58,H-.1),z+u*d,.04,.75,.045)
  }
  // içerisi: yalnız yakındayken çizilir
  const q_=L.icb;  const bx=x-k*(w/2-t-.6),sx=x-k*(w/2-t-.45),sz=z1-t-.85,rz=z1-t-.18,rx=x+k*(w*.12),mz=z0+t+.6,mx=x+k*(w/2-1.5),kr=pick(['#a3231a','#1d3f98','#157f86','#7a3f8a','#8a6238']);
  q_.box('#8d7552',x,.03,z,w-t*2,.06,d-t*2);q_.box(kr,x-k*.3,.075,z+.2,2.6,.03,1.9);q_.box('#e8bd55',x-k*.3,.082,z+.2,2.2,.03,1.5);q_.box(kr,x-k*.3,.09,z+.2,2,.03,1.3,{t:11});
  q_.box('#5a3820',bx,.22,z0+t+1.1,1.15,.44,2.1);q_.box('#d8cbb0',bx,.5,z0+t+1.1,1.05,.14,2);q_.box(kr,bx,.58,z0+t+1.45,1.1,.06,1.3);q_.box(ak,bx,.6,z0+t+.35,.75,.12,.38);
  q_.box('#6b4423',sx,.32,sz,.7,.6,1.1);q_.box('#8a5a2e',sx,.66,sz,.76,.12,1.16);q_.box('#e8bd55',sx+k*.38,.45,sz,.03,.16,.16);
  q_.box('#5a3018',rx,1.25,rz,1.9,.07,.3);q_.box('#5a3018',rx,1.75,rz,1.9,.07,.3);for(let i=0;i<5;i++)q_.cyl(['#cfd8dc','#a8551b','#e8bd55','#1d5fa8','#5a7a40'][i],rx-.75+i*.37,1.4+(i%2)*.5,rz,.07,.09,.22,{n:7});
  prop.masa(q_,mx,mz,1.2,.75);q_.cyl(ak,mx,.95,mz,.035,.035,.2,{n:6});g.cone('#ffe08a',mx,1.12,mz,.035,.13,{n:5});
  L.lamp(x,z,Math.min(w,d)*.44,.045);L.solid(bx,z0+t+1.1,1.15,2.1,.55);L.solid(sx,sz,.7,1.1,.7);L.solid(mx,mz,1.2,.75,.85);
  const col=L.box(0,X-.12,X+.12,z-G2,z+G2,0,H,false),e={i:L.evler.length,x,z,w,d,k,X,kx:X+k*1.05,ix:X-k*1.05,kz:z,col,acik:0,a:0,san:[sx+k*.8,sz],raf:[rx,rz-.75],yatak:[bx,z0+t+2.05],r:Math.random(),r2:Math.random(),...q};col.nav=false;L.evler.push(e);return e}
const evIc=(e,p)=>Math.abs(p.x-e.x)<e.w/2-.05&&Math.abs(p.z-e.z)<e.d/2-.05&&p.y<2.6;
function evAc(L,e,ac_=1){if(e.acik===ac_)return;e.acik=ac_;if(L.olay&&Math.hypot(e.X-P.p.x,e.z-P.p.z)<3)L.olay('ka',e.i,ac_);e.col.off=!!ac_;sfxYer('ac',e.X,e.z,24);sfxYer('kumas',e.X,e.z,16);L.evOyna=1}
const EVLI=[{coat:'#8a4a2a',hat:'takke',hatC:ak,belt:altin},{coat:'#2f6f9a',coat2:altin,hat:'takke',hatC:'#c5301e',belt:'#5a3d22'},{coat:'#5a7a40',hat:'yemeni',hatC:ak,etek:.36,belt:altin,kad:1},{coat:'#7a3f8a',hat:'yemeni',hatC:'#e8c9d0',etek:.38,belt:altin,kad:1},{coat:'#e9dcc0',coat2:'#c9b894',hat:'takke',hatC:'#8a6238',belt:'#8a6238'}];
/* bölüm bittiğinde bir kez: kapılar, ev sahipleri, soygun */
function evBitir(L,odul){
  const E=L.evler;if(!E.length){L.evDyn=()=>{};return}
  const m=new THREE.InstancedMesh(kapiGeo,MAT,E.length),M4=new THREE.Matrix4(),q=new THREE.Quaternion(),u=new THREE.Euler(),v=new THREE.Vector3(),bir=new THREE.Vector3(1,1,1);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;L.scene.add(m);
  const koy=e=>{m.setMatrixAt(e.i,M4.compose(v.set(e.X,0,e.z-EVK.gen),q.setFromEuler(u.set(0,-e.k*e.a*1.75,0)),bir));m.instanceMatrix.needsUpdate=true};E.forEach(koy);
  const sil=k=>{const i=L.ppl.indexOf(k);if(i>=0)L.ppl.splice(i,1);L.scene.remove(k.h.root)};
  L.evSil=sil;let t=0;
  L.upd.push(dt=>{
    if(L.evOyna){L.evOyna=0;for(const e of E)if(e.a!==e.acik){e.a=e.acik>e.a?Math.min(e.acik,e.a+dt*2.6):Math.max(e.acik,e.a-dt*2.6);koy(e);if(e.a!==e.acik)L.evOyna=1}}
    if(!L.evde||!evIc(L.evde,P.p)){L.evde=null;for(const e of E)if(Math.abs(e.x-P.p.x)<6&&Math.abs(e.z-P.p.z)<6&&evIc(e,P.p)){L.evde=e;break}}
    if((t-=dt)>0)return;t=.3;for(const e of E)if(!e.acik)for(const g of L.ppl)if(!g.dead&&!g.duz&&Math.abs(g.p.x-e.X)<1.3&&Math.abs(g.p.z-e.z)<1.1){evAc(L,e,1);break}const gece=L.tip==='gorev'||L.gece;
    for(const e of E){if(e.benim)continue;const d=Math.hypot(e.x-P.p.x,e.z-P.p.z);
      if(!e.kim&&d<19&&!e.bosluk&&(gece?e.r<.72:e.r<.3)){const o=EVLI[(e.r*997|0)%EVLI.length],uyur=gece&&e.r2<.78;const k=e.kim=new Kisi(L,{role:'halk',kor:1,ev:e,duz:1,hiz:.9,out:o,yuz:{...randLook(),...(o.kad?{sakal:'yok',boy:.94,sac:'uzun'}:{})},...(uyur?{yat:1,uyku:1e9,dogal:1,y:.6,yol:[[...e.yatak,0]]}:{yol:[[e.x-e.k*.4,e.z-.7],[e.x-e.k*.2,e.z+1],[e.x+e.k*.8,e.z+.3]],wait:7})});if(uyur)k.yaw=0}
      else if(e.kim&&!e.kim.dead&&!e.kim.sik&&d>32){sil(e.kim);e.kim=null}
      if(e.kim?.dead)e.bosluk=1}});
  const al=(e,ne)=>{const n=odul(e,ne);addAkce(n);sfx('para');let ek='';const r=Math.random();if(ne==='san'&&r<.34){const id=pick(r<.05?['zehir1','sis','golge']:['can','cevher','cevher','nane','papatya','kantaron','kekik']);if(ekle(id))ek=` ve ${ITEM[id].ad.toLocaleLowerCase('tr')}`}addXp(4);UI.toast(`${n} akçe${ek} aldın`);UI.hud()};
  L.evDyn=add=>{if(P.ride||P.climb||P.hidden||P.eylem)return;
    for(const e of E){const dx=P.p.x-e.X,dz=P.p.z-e.z;if(Math.abs(dx)>e.w+1||Math.abs(dz)>e.d)continue;const ic=evIc(e,P.p),kd=Math.hypot(dx,dz);
      if(!e.acik&&kd<1.9&&Math.abs(dz)<1.5){if(ic||e.benim)add(e.X,e.z,'Kapıyı aç',()=>evAc(L,e,1),.1);else if(!P.carry)add(e.X,e.z,S.maymuncuk?'Maymuncukla aç':'Maymuncuk gerekli',()=>kilidiAc(L,e),.1)}
      else if(e.acik&&kd<1.9&&Math.abs(dx)>.55)add(e.X,e.z,'Kapıyı kapat',()=>evAc(L,e,0),1);
      if(ic&&!e.benim&&!P.carry){if(!e.bos&&Math.hypot(P.p.x-e.san[0],P.p.z-e.san[1])<1.5)add(...e.san,'Sandığı soy',()=>{P.bak(e.san[0]-e.k,e.san[1]);P.suclu('evsoy',3);P.yap('ac',1.9,{egil:1,kes(){},an:[[.3,()=>sfx('ip')],[.6,()=>sfx('kumas')]],son:()=>{e.bos=1;al(e,'san');P.gurle(1.8)}})},0);
        if(!e.rafBos&&Math.hypot(P.p.x-e.raf[0],P.p.z-e.raf[1])<1.4)add(...e.raf,'Rafı karıştır',()=>{P.bak(e.raf[0],e.raf[1]+1);P.suclu('evsoy',2);P.yap('ac',1,{kes(){},an:[[.4,()=>sfx('tik')]],son:()=>{e.rafBos=1;al(e,'raf')}})},.1)}}}}

/* Ev kapısı, sandıktan farklı olarak ayakta açılır. */
function kilidiAc(L,e){
 if(!S.maymuncuk)return UI.toast('Demirciden 40 akçeye maymuncuk alabilirsin.',4);
 if(P.eylem||P.carry||P.ride||e.acik)return;
 P.sec('el');P.bak(e.X,e.z+.51);P.suclu('haneye',2.6);
 P.yap('may',2.2-S.bec.zipla*.08,{kilit:e,kes(){},an:[[.27,()=>sfx('tik')],[.49,()=>sfx('ip')],[.67,()=>sfx('tik')],[.82,()=>sfx('ac')]],
 son:()=>{evAc(L,e,1);P.gurle(2.6)}})
}
/* Hareketli ip uçları bir kez ayrılan parçalarla eğri boyunca uzar. */
function ipUcu(parent){
 const b=new Build;b.cyl('#d2a364',0,0,0,.007,.007,1,{n:7,t:KUMAS});
 const strand=b.mesh(),collar=new Build().sph('#99642e',0,0,0,.0073,{n:6}).mesh(),links=[];
 for(let j=0;j<14;j++){const m=strand.clone(),k=collar.clone();parent.add(m,k);links.push([m,k])}
 const up=new THREE.Vector3(0,1,0),dir=new THREE.Vector3();
 return (a,b,c,d)=>{
   const path=new THREE.CubicBezierCurve3(a,b,c,d);let p=a;
   links.forEach(([m,k],i)=>{
     const v=path.getPoint((i+1)/links.length);dir.subVectors(v,p);m.scale.y=dir.length()+.001;
     m.quaternion.setFromUnitVectors(up,dir.normalize());m.position.lerpVectors(p,v,.5);k.position.copy(v);p=v
   })
 }
}
/* Yakın çekim gerçek kapıdaki rozetin veya çuvalın merkezine bağlanır. */
function yakinCekim(L,ey){
 const f=grp(0,0,0,L.scene),el=viewModel(S.look,P.outfit(),'el',1),V=(...p)=>new THREE.Vector3(...p);
 const a=el.L,b=el.R,k=ey.kilit;
 f.add(el);
 const avuc=(m,s,x,y,z,tut,twist=0,tilt=0)=>{
   m.position.set(x,y,z);m.rotation.set(tilt,s*.38,twist);m.avuc.kapat(tut);
   const dir=V(s*.46,-.41,.74).sub(m.position).normalize();
   m.children[0].quaternion.copy(m.quaternion).invert().multiply(new THREE.Quaternion().setFromUnitVectors(kZ,dir))
 };
 const tool=grp(0,0,0,f);
 let sag,sol,dugum;
 if(k){
   f.position.set(k.X+.104*k.k,1.19,k.z+.51);f.rotation.y=k.k*Math.PI/2;
   const m=new Build;
   m.cyl('#cbd7df',0,0,.048,.0046,.0038,.135,{rx:Math.PI/2,n:9,t:METAL});
   m.cyl('#432a20',0,0,.153,.012,.014,.11,{rx:Math.PI/2,n:10,t:DERI});
   for(const z of [.099,.112,.182,.201])m.cyl('#e0af5d',0,0,z,.015,.015,.007,{rx:Math.PI/2,n:12,t:METAL});
   m.box('#dba24c',0,.013,.134,.009,.008,.024,{t:METAL});tool.add(m.mesh())
 }else{
   const [x,y,z]=ey.yer;f.position.set(x,y+.445,z);
   const ang=ey.aci+Math.PI*.5;
   f.rotation.y=ang+((P.p.x-x)*Math.sin(ang)+(P.p.z-z)*Math.cos(ang)<0?Math.PI:0);
   sag=ipUcu(tool);sol=ipUcu(tool);
   const m=new Build();
   for(let j=0;j<3;j++)m.cyl(j===1?'#dcb171':'#875327',(j-1)*.012,-.22,0,.245,.245,.014,{rz:Math.PI/2,n:24,kx:.92,kz:1.11,t:KUMAS});
   tool.add(m.mesh());const n=new Build;
   for(let j=0;j<4;j++)n.cyl(j%2?'#ae7b42':'#dfb878',0,.01,j*.009-.015,.012,.012,.055,{rz:1+j*.32,n:9,t:KUMAS});
   dugum=n.mesh();tool.add(dugum)
 }
 const camPos=V(),focus=V();
 return {ey,bitir(){L.scene.remove(f);const seen=new Set();f.traverse(o=>{if(o.geometry&&!seen.has(o.geometry)){seen.add(o.geometry);o.geometry.dispose()}})},
 oynat(t){
   const g=yum01(0,.12,t)*(1-yum01(.905,1,t)),wide=clamp(1/cam.aspect,1,1.75);
   const op=k?g:yum01(.19,.34,t)*(1-yum01(.91,1,t));
   const aim=k?V(0,-.015,.048):V(0,0,0);
   f.updateMatrixWorld(true);
   camPos.copy(k?V(.126,.105,.46*wide):V(.022,.53*wide,.386*wide)).applyMatrix4(f.matrixWorld);
   focus.copy(aim).applyMatrix4(f.matrixWorld);
   if(op>0){
     if(op<1){
       cam.position.lerp(camPos,op);const m=new THREE.Matrix4().lookAt(camPos,focus,cam.up);
       cam.quaternion.slerp(new THREE.Quaternion().setFromRotationMatrix(m),op)
     }else{cam.position.copy(camPos);cam.lookAt(focus)}
   }
   f.visible=op>.55;
   if(op>.26){P.h.root.visible=false;P.vm.visible=false}
   if(k){
     const seat=yum01(.12,.29,t)*(1-yum01(.795,.92,t)),off=1-seat;
     const turn=.88*yum01(.595,.777,t)-.33*yum01(.78,.96,t)+.18*Math.sin(t*39)*seat;
     tool.position.set(.095*off,-.085*off,.105*off);tool.rotation.set(.19+seat*.061*Math.sin(t*43),.42+off*.28+.047*Math.cos(t*40),turn,'YXZ');
     const p=V(.012,-.006,.158).applyQuaternion(tool.quaternion).add(tool.position);
     avuc(b,1,p.x,p.y,p.z,.88+.11*seat,turn-.23,.018);
     avuc(a,-1,-.134-.06*off,.035+.011*Math.cos(t*17),.083+.11*off,.19+.33*seat,.45+.1*Math.sin(t*21),-.17)
   }else{
     const get=yum01(.29,.46,t),cross=yum01(.46,.612,t)*(1-yum01(.62,.73,t)),pull=yum01(.68,.82,t),release=yum01(.855,.97,t);
     const lag=Math.sin(t*32),x=.24-.167*get-.093*cross+.19*pull,up=.033+.113*cross+.087*pull+.05*(1-get);
     const y=up+.016*lag*(1-pull),z=.025+.13*(1-get);
     tool.visible=t>.335;dugum.scale.setScalar(.01+.99*yum01(.55,.75,t));
     tool.scale.set(1,1+.13*(1-pull),1+.1*(1-pull));
     for(const s of [-1,1]){
       const dx=x*s,dy=y+s*.036*cross,dz=z+s*.058*cross;
       avuc(s<0?a:b,s,dx+s*(.014+.16*release),dy+.017+.09*release,dz+.014+.18*release,(.3+.68*get)*(1-.72*release),-s*(.42+.48*cross-.3*pull),-.54);
       const end=V(dx,dy/(1+.13*(1-pull))-.092*release,dz+.09*release);
       const loose=(1-pull)*.09+.083*release;
       (s<0?sol:sag)(V(s*.011,.008,0),V(s*.04,.014,-loose),V(dx*.57,dy*.45-loose*.55,dz+loose*.8),end)
     }
   }
 }}
}
