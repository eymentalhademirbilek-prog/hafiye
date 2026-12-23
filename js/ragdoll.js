/* Ragdoll: ölen kişi fizikle yığılır. 16 nokta, aralarında mesafe bağları (Verlet).
   0 kalça 1 boyun 2-3 omuz 4-5 dirsek 6-7 el 8-9 bacak kökü 10-11 diz 12-13 ayak 14 baş 15 karın */
const RY=[.13,.12,.1,.1,.06,.06,.055,.055,.1,.1,.075,.075,.085,.085,.13,.04],RH=1/90,RGOV=[0,1,2,3,8,9,15];
const _rx=new THREE.Vector3(),_ry=new THREE.Vector3(),_rz=new THREE.Vector3(),_rv=new THREE.Vector3(),_rm=new THREE.Matrix4(),_rq=new THREE.Quaternion(),_ri=new THREE.Quaternion(),_ASAGI=new THREE.Vector3(0,-1,0),_YUK=new THREE.Vector3(0,1,0);
const VGUC={kilic:3.1,hancer:1.5,el:2.2,yay:2.4,asker:2.7};
function ragBas(k,yol){
  const L=k.L,h=k.h,P_=h.P;if(!S.rag||k.rag||k.ragli||!h.root.visible)return false;
  if(Math.hypot(k.p.x-cam.position.x,k.p.z-cam.position.z)>70||(L.ragN||0)>=(IN.touch?5:12))return false;
  k.yakin(1);h.root.updateMatrixWorld(true);const boy=h.body.scale.x,n=[],T=P_.torso.position.y;
  const yer=(g,x=0,y=0,z=0)=>g.localToWorld(new THREE.Vector3(x,y,z));
  n[0]=yer(P_.torso);n[1]=yer(P_.head);n[14]=yer(P_.head,0,.17,0);n[15]=yer(P_.torso,0,.23,.14);
  for(const i of[0,1]){n[2+i]=yer(P_.ua[i]);n[4+i]=yer(P_.fa[i]);n[6+i]=yer(P_.fa[i],0,-.3,0);n[8+i]=yer(P_.th[i]);n[10+i]=yer(P_.sh[i]);n[12+i]=yer(P_.sh[i],0,-.4,0)}
  /* bağ boyları dik duruştan alınır */
  const d=[];d[0]=_v3(0,T,0);d[1]=_v3(0,T+P_.head.position.y,0);d[14]=_v3(0,T+P_.head.position.y+.17,0);d[15]=_v3(0,T+.23,.14);for(const i of[0,1]){const u=P_.ua[i].position,t=P_.th[i].position;d[2+i]=_v3(u.x,T+u.y,0);d[8+i]=_v3(t.x,t.y,0)}
  const b=[],bag=(i,j,l,s=1,tur=0)=>b.push([i,j,l*boy,s,tur]);
  for(let a=0;a<RGOV.length;a++)for(let c=0;c<a;c++)bag(RGOV[a],RGOV[c],d[RGOV[a]].distanceTo(d[RGOV[c]]));
  bag(14,1,.17);for(const i of[0,1]){bag(14,2+i,d[14].distanceTo(d[2+i])*.86,1,1);bag(2+i,4+i,.28);bag(4+i,6+i,.3);bag(8+i,10+i,.42);bag(10+i,12+i,.4);bag(8+i,12+i,.34,1,1);bag(2+i,6+i,.22,1,1);bag(10+i,1,.82,1,1);bag(6+i,0,.2,1,1)}
  bag(14,0,.6,1,1);bag(10,11,.15,1,1);bag(12,13,.13,1,1);bag(12,13,1.15,.4,2);bag(10,11,.62,.6,2);
  const r=k.rag={n,b,o:n.map(q=>q.clone()),y:[],t:0,dur:0,acc:0,boy,T,ses:0};
  /* ilk hız: yürüyüşü, atının hızı ve aldığı darbe */
  let D=k.darbe&&k.darbe.t===G.t?k.darbe:null;k.darbe=null;
  if(yol==='barut'&&L.pat){const x=k.p.x-L.pat[0],z=k.p.z-L.pat[1],l=Math.hypot(x,z)||1;D={x:x/l,z:z/l,g:Math.max(3,8.5-l),y:4.2,h:k.p.y+.7}}
  else if(!D&&VGUC[yol]&&P.p.distanceTo(k.p)<3.6&&yol!=='yay'){const x=k.p.x-P.p.x,z=k.p.z-P.p.z,l=Math.hypot(x,z)||1;D={x:x/l,z:z/l,g:VGUC[yol]*.6,h:k.p.y+1.2}}
  const hv=k.hn?Math.min(9,k.sp_||0)*.8:(k.v||0)*.85,vx=Math.sin(k.yaw)*hv,vz=Math.cos(k.yaw)*hv,s=rand(-.7,.7),fx=Math.sin(k.yaw),fz=Math.cos(k.yaw);
  n.forEach((q,i)=>{let x=vx+rand(-.15,.15),y=k.hn?1:0,z=vz+rand(-.15,.15);if(D){const w=.35+Math.exp(-(((q.y-D.h)/.38)**2));x+=D.x*D.g*w;z+=D.z*D.g*w;y+=(D.y||.25)*w}const m=i%2?1:-1;if(i>1&&i<8){x+=fz*s*m;z-=fx*s*m}if(i===10||i===11){x+=fx*.9;z+=fz*.9}r.o[i].set(q.x-x*RH,q.y-y*RH,q.z-z*RH)});
  /* elindeki silah yere düşer */
  const w=P_.hand[0].children[0],tur=k.out?.silah;if(w&&tur){const yay=tur==='yay',u={mizrak:1.65,balta:1.55,tufek:.9,mec:1}[tur]||.8,A=yay?_v3(0,.5,0):_v3(0,0,-.1),B=yay?_v3(0,-.5,0):_v3(0,0,u),a=w.localToWorld(A.clone()),c=w.localToWorld(B.clone());L.scene.attach(w);const X=vx*.6+(D?D.x*1.4:0)+rand(-.6,.6),Z=vz*.6+(D?D.z*1.4:0)+rand(-.6,.6);r.s={m:w,A:A.clone().multiplyScalar(boy),n:[a,c],o:[a.clone().sub(_v3(X*RH,.8*RH,Z*RH)),c.clone().sub(_v3(X*1.5*RH,.2*RH,Z*1.5*RH))],l:a.distanceTo(c),e:c.clone().sub(a).normalize(),q:w.quaternion.clone(),y:[0,0]};k.yerS=w}
  h.setL(null);k.ragli=1;k.dT=0;h.yon=-1;L.ragN=(L.ragN||0)+1;h.body.position.set(0,0,0);P_.torso.rotation.set(0,0,0);
  r.golge=h.root.children.find(q=>q.material===blobMat);ragPoz(k);return true}
const _v3=(x,y,z)=>new THREE.Vector3(x,y,z);
/* duvarlar ve zemin: her karede nokta başına bir kez */
function ragEngel(L,q,o,ra){const x=q.x,z=q.z;push(L,q,ra,.1,.22);if(q.x!==x||q.z!==z){o.x=q.x-(q.x-o.x)*.2;o.z=q.z-(q.z-o.z)*.2}return floorY(L,q,.22)}
function ragAdim(k,dt){
  const r=k.rag,L=k.L,n=r.n,o=r.o,N=n.length;if(!k.h.root.visible)return ragDur(k);r.t+=dt;r.acc=Math.min(.06,r.acc+dt);
  for(let i=0;i<N;i++)r.y[i]=ragEngel(L,n[i],o[i],RY[i])+RY[i];
  const s=r.s;if(s)for(const i of[0,1])s.y[i]=ragEngel(L,s.n[i],s.o[i],.04)+.03;
  let hiz=0;
  while(r.acc>=RH){r.acc-=RH;hiz=0;
    const sur=r.t>.7?.982:.996;
    for(let i=0;i<N;i++){const q=n[i],p=o[i],yerde=q.y<=r.y[i]+.012,f=yerde?.8:sur;let x=(q.x-p.x)*f,y=(q.y-p.y)*sur,z=(q.z-p.z)*f;const m=Math.hypot(x,y,z);if(m>.17){x*=.17/m;y*=.17/m;z*=.17/m}hiz+=m;p.copy(q);q.x+=x;q.y+=y-12*RH*RH;q.z+=z}
    /* gövdenin önü: dizler geriye bükülmesin */
    _ry.subVectors(n[1],n[0]).normalize();_rx.subVectors(n[3],n[2]);_rz.crossVectors(_rx,_ry).normalize();
    for(let t=0;t<7;t++){
      for(const c of r.b){const a=n[c[0]],e=n[c[1]];let x=e.x-a.x,y=e.y-a.y,z=e.z-a.z;const m=Math.sqrt(x*x+y*y+z*z)||1e-5;if(c[4]===1&&m>=c[2]||c[4]===2&&m<=c[2])continue;const g=(m-c[2])/m*.5*c[3];x*=g;y*=g;z*=g;a.x+=x;a.y+=y;a.z+=z;e.x-=x;e.y-=y;e.z-=z}
      if(t%3===0)for(const i of[0,1]){const H=n[8+i],K_=n[10+i],F=n[12+i];let g=((K_.x-(H.x+F.x)/2)*_rz.x+(K_.y-(H.y+F.y)/2)*_rz.y+(K_.z-(H.z+F.z)/2)*_rz.z);if(g<.012){g=(.012-g)*.5;K_.addScaledVector(_rz,g);F.addScaledVector(_rz,-g*.5);H.addScaledVector(_rz,-g*.5)}g=(K_.x-H.x)*_rz.x+(K_.y-H.y)*_rz.y+(K_.z-H.z)*_rz.z;if(g<-.2)K_.addScaledVector(_rz,(-.2-g)*.5)}
      for(let i=0;i<N;i++)if(n[i].y<r.y[i])n[i].y=r.y[i]}
    if(s){for(const i of[0,1]){const q=s.n[i],p=s.o[i],f=q.y<=s.y[i]+.01?.8:.995,x=(q.x-p.x)*f,y=(q.y-p.y)*.995,z=(q.z-p.z)*f;p.copy(q);q.x+=x;q.y+=y-12*RH*RH;q.z+=z}for(let t=0;t<3;t++){_rv.subVectors(s.n[1],s.n[0]);const m=_rv.length()||1e-5;_rv.multiplyScalar((m-s.l)/m*.5);s.n[0].add(_rv);s.n[1].sub(_rv);for(const i of[0,1])if(s.n[i].y<s.y[i]){s.n[i].y=s.y[i];if(!s.ses){s.ses=1;sfxYer('celik',s.n[i].x,s.n[i].z,13)}}}}}
  if(!r.ses&&Math.min(n[0].y-r.y[0],n[1].y-r.y[1])<.03){r.ses=1;sfxYer('dusus',n[0].x,n[0].z,17)}
  k.dT=Math.min(1,r.t/.9);ragPoz(k);if(hiz)r.dur=hiz/N<.0011?r.dur+dt:0;if(r.dur>.35&&r.t>.9||r.t>6)ragBit(k)}
/* noktalardan iskelete */
function ragPoz(k){
  const r=k.rag,h=k.h,n=r.n,P_=h.P,R_=h.root;
  _ry.subVectors(n[1],n[0]).normalize();_rx.subVectors(n[3],n[2]).add(_rv.subVectors(n[9],n[8]));_rx.addScaledVector(_ry,-_rx.dot(_ry)).normalize();_rz.crossVectors(_rx,_ry);
  R_.quaternion.setFromRotationMatrix(_rm.makeBasis(_rx,_ry,_rz));R_.position.copy(n[0]).addScaledVector(_ry,-r.T*r.boy);
  _ri.copy(R_.quaternion).invert();
  const uz=(g1,g2,a,b,c)=>{_rv.subVectors(n[b],n[a]).normalize().applyQuaternion(_ri);g1.quaternion.setFromUnitVectors(_ASAGI,_rv);_rq.copy(g1.quaternion).invert();_rv.subVectors(n[c],n[b]).normalize().applyQuaternion(_ri).applyQuaternion(_rq);g2.quaternion.setFromUnitVectors(_ASAGI,_rv)};
  for(const i of[0,1]){uz(P_.ua[i],P_.fa[i],2+i,4+i,6+i);uz(P_.th[i],P_.sh[i],8+i,10+i,12+i)}
  _rv.subVectors(n[14],n[1]).normalize().applyQuaternion(_ri);P_.head.quaternion.setFromUnitVectors(_YUK,_rv);
  const y0=(r.y[0]??RY[0])-RY[0],g=r.golge;if(g){g.quaternion.copy(_ri);g.position.set(n[0].x-R_.position.x,y0+.04-R_.position.y,n[0].z-R_.position.z).applyQuaternion(_ri);g.visible=n[0].y-y0<1.6}
  k.p.set(n[0].x,y0,n[0].z);k.y=y0;const X=n[1].x-n[12].x-n[13].x+n[0].x,Z=n[1].z-n[12].z-n[13].z+n[0].z;if(Math.hypot(X,Z)>.1)k.yaw=Math.atan2(X,Z);
  const s=r.s;if(s){_rv.subVectors(s.n[1],s.n[0]).normalize();s.m.quaternion.setFromUnitVectors(s.e,_rv).multiply(s.q);s.m.position.copy(s.n[0]).sub(_rx.copy(s.A).applyQuaternion(s.m.quaternion))}}
/* donar; durunca bütün beden tek çizime iner */
function ragDur(k){if(k.rag){k.rag=null;k.dT=1;k.L.ragN--}if(k.tekM){k.h.root.remove(k.tekM);k.tekM.geometry.dispose();k.tekM=null;k.h.body.visible=true}}
function ragBit(k){ragDur(k);const m=k.tekM=tekParca(k.h);m.castShadow=R.shadowMap.enabled;k.h.root.add(m);k.h.body.visible=false}
