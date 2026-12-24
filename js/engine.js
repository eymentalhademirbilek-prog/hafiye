/* çizim, bölüm kurma, yol bulma, oyuncu, muhafızlar */
const G={play:false,L:null,studio:null,fp:false,t:0};
const R=new THREE.WebGLRenderer({canvas:$('game'),antialias:!(IN.touch&&window.WebGL2RenderingContext),powerPreference:'high-performance'});
R.autoClear=false;R.shadowMap.enabled=!IN.touch;R.shadowMap.type=THREE.PCFSoftShadowMap;
const cam=new THREE.PerspectiveCamera(65,1,.06,420),vmS=new THREE.Scene(),vmC=new THREE.PerspectiveCamera(55,1,.01,10);
const vmH=new THREE.HemisphereLight('#dff2ff','#4a5a6a',.95),vmD=new THREE.DirectionalLight('#fff3d6',.6);vmD.position.set(1,2,1);vmS.add(vmH,vmD);
/* kare hızına göre kendini ayarlar: yavaşlarsa çözünürlük ve ayrıntı mesafesi iner, düzelince geri çıkar */
const KAL={sade:0,az:0,pr:1,lod:1,t:0,n:0,iyi:0,gorevli(dt){this.t+=dt;this.n++;if(this.t<2)return;const f=this.n/this.t;this.t=this.n=0;let p=this.pr;if(f<33){p=Math.max(.6,p-.12);this.iyi=0}else if(f>54&&p<1&&++this.iyi>4){p=Math.min(1,p+.06);this.iyi=0}this.lod=p<.8?.6:1;if(p<=.6&&f<27&&++this.az>2)this.sade=1;if(p!==this.pr){this.pr=p;resize()}}};
function resize(){const w=innerWidth,h=innerHeight;R.setPixelRatio(Math.min(devicePixelRatio||1,IN.touch?1.25:2)*KAL.pr*(S.hafif?.8:1));R.setSize(w,h,false);for(const c of[cam,vmC]){c.aspect=w/h;c.updateProjectionMatrix()}}
addEventListener('resize',resize);

/* alevler titrer, bayraklar dalgalanır */
const alevGeo=(()=>{const b=new Build;b.cone('#ff7a24',0,.24,0,.09,.46,{n:6});b.cone('#ffb347',.02,.17,.01,.112,.32,{n:6});b.cone('#ffe9a0',0,.09,0,.125,.2,{n:6});b.sph('#ffe9a0',0,.0,0,.1,{n:6,ky:.5});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(b.c,3));return g})();
function canli(L){const A=L.g.alev,B=L.s.bay;
  if(A.length){const m=new THREE.InstancedMesh(alevGeo.clone(),GLOW,A.length),q=new THREE.Matrix4(),r=new THREE.Quaternion(),u=new THREE.Euler(),v=new THREE.Vector3(),s=new THREE.Vector3();m.frustumCulled=false;L.scene.add(m);const f=()=>{A.forEach(([x,y,z,k],i)=>{const t=G.t*9+i*2.3,h=1+Math.sin(t)*.16+Math.sin(t*2.7)*.12;m.setMatrixAt(i,q.compose(v.set(x,y,z),r.setFromEuler(u.set(Math.sin(t*.7)*.12,t*.3,Math.cos(t*.9)*.14)),s.set(k*(1.05-h*.08),k*h,k*(1.05-h*.08))))});m.instanceMatrix.needsUpdate=true};f();L.upd.push(f)}
  if(B.length){const g=bayrakGeo(B.c);for(const[x,y,z]of B){const m=new THREE.Mesh(g,MAT);m.position.set(x,y,z);L.scene.add(m)}g.dalga(0);L.upd.push(()=>g.dalga(G.t))}}
/* Duvar altlarında ve saçaklarda yumuşak temas gölgesi */
function temasKur(L){
 const m=new THREE.InstancedMesh(poolGeo,blobMat,L.col.length),q=new THREE.Matrix4();let n=0;
 for(const c of L.col){
   const w=c.x1-c.x0,d=c.z1-c.z0;
   if(c.y0>.3||c.y1<1||c.ghost||c.off||Math.max(w,d)>34||Math.min(w,d)>11)continue;
   const x=c.x0+w/2,z=c.z0+d/2;
   if(L.h(x,z)!==0)continue;
   m.setMatrixAt(n++,q.makeScale(.75*w+1.18,1,.75*d+1.18).setPosition(x,.027,z))
 }
 m.count=n;m.frustumCulled=false;L.scene.add(m);
}


function level(o){
  const scene=new THREE.Scene(),L={scene,s:new Parcali,g:new Parcali,icb:new Parcali(22),evler:[],hc:new Map,saman:[],surlar:[],uzak:new Map,col:[],ints:[],lamps:[],ppl:[],arrows:[],fx:[],marks:[],h:()=>0,upd:[],ground:'cim',...o};L.g.alev=[];L.s.bay=[];
  L.box=(c,x0,x1,z0,z1,y0,y1,vis=true,nav=true)=>{if(vis)L.s.box(c,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,x1-x0,y1-y0,z1-z0);const q={x0,x1,z0,z1,y0,y1,nav,dm:0};L.col.push(q);for(let i=Math.floor(x0/HC);i<=Math.floor(x1/HC);i++)for(let j=Math.floor(z0/HC);j<=Math.floor(z1/HC);j++){const k=hk_(i,j),a=L.hc.get(k);a?a.push(q):L.hc.set(k,[q])}return q};
  L.solid=(x,z,w,d,h,y=0)=>L.box(0,x-w/2,x+w/2,z-d/2,z+d/2,y,y+h,false);
  L.lamp=(x,z,r=6,y=0)=>{L.lamps.push({x,z,r,y})};
  L.label=(t,x,y,z,s=1,q={})=>{const m=label(t,{s,...q});m.position.set(x,y,z);scene.add(m);return m};
  L.int=(x,z,r,ad,fn,q={})=>{const i={x,z,r,ad,fn,y:0,...q};L.ints.push(i);return i};
  L.sky=(a,b)=>{
    L.skyA=new THREE.Color(a);L.skyB=new THREE.Color(b);if(!L.skyM){L.skyM=IS.gok(L);scene.add(L.skyM);IS.zerre(L)}
    if(L.fog)scene.fog=new THREE.Fog(b,L.fog[0],L.fog[1])};
  L.light=(hs,hg,hi,dc,di,pos)=>{if(!L.hemi){L.hemi=new THREE.HemisphereLight(hs,hg,hi);L.sun=new THREE.DirectionalLight(dc,di);L.sun.castShadow=R.shadowMap.enabled;const q=L.sun.shadow;q.mapSize.set(2048,2048);Object.assign(q.camera,{left:-38,right:38,top:38,bottom:-38,near:1,far:160});q.bias=-.0006;q.normalBias=.04;scene.add(L.hemi,L.sun,L.sun.target);let k=0;const sic=new THREE.Color('#b39a78');L.upd.push(dt=>{const h=P.icerde&&!L.yer?1:0;if(k===h&&!L.isikYeni)return;L.isikYeni=0;k=Math.abs(h-k)<.01?h:lerp(k,h,Math.min(1,dt*3));L.hemi.groundColor.copy(L.hemiB.g).lerp(sic,k*.85);L.hemi.intensity=L.hemiB.i*(1+.24*k)})}
    L.hemi.color.set(hs);L.hemi.groundColor.set(hg);L.hemi.intensity=hi;L.hemiB={g:L.hemi.groundColor.clone(),i:hi};L.isikYeni=1;L.sun.color.set(dc);L.sun.intensity=di;L.sunP=new THREE.Vector3(...pos);
  };
  L.stars=()=>{const p=[];for(let i=0;i<420;i++){const a=Math.random()*6.28,e=rand(.08,1.4);p.push(Math.cos(a)*Math.cos(e)*280,Math.sin(e)*280,Math.sin(a)*Math.cos(e)*280)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));L.starM=new THREE.Points(g,(m=>{m.onBeforeCompile=s=>{s.uniforms.uZ=IS.u.uZ;s.vertexShader='uniform float uZ;\n'+s.vertexShader.replace('gl_PointSize = size;','float r_=fract(sin(dot(position.xz,vec2(12.98,78.23)))*4375.5);gl_PointSize=size*(.8+1.5*r_*r_*r_*r_)*(.85+.3*sin(uZ*(1.+r_*3.)+r_*50.));');s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','diffuseColor.a*=smoothstep(.5,.12,length(gl_PointCoord-.5));')};return m})(new THREE.PointsMaterial({color:'#e6f4ff',size:2.1*Math.min(devicePixelRatio||1,2),sizeAttenuation:false,fog:false,transparent:true})));
    /* ayı gökyüzü çizer, burada yalnız parlaklığı tutulur */const m=new THREE.Object3D();m.material={opacity:1};L.moonM=m;L.starM.renderOrder=-8;scene.add(L.starM,m)};
  L.groundMesh=(x0,x1,z0,z1,cell,fn)=>{const nx=Math.round((x1-x0)/cell),nz=Math.round((z1-z0)/cell),g=new THREE.PlaneGeometry(x1-x0,z1-z0,nx,nz).rotateX(-Math.PI/2);g.translate((x0+x1)/2,0,(z0+z1)/2);const p=g.attributes.position,c=[],q=new THREE.Color();for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,L.h(x,z)+(L.gy?L.gy(x,z):0));q.set(fn(x,z)).offsetHSL(0,0,(Math.sin(x*1.7+z*.9)*Math.cos(z*1.3-x*.6)+Math.random()-.5)*.018);c.push(q.r,q.g,q.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();g.setAttribute('tur',new THREE.Float32BufferAttribute(new Float32Array(p.count).fill(L.city?7:L.tip==='arena'?9:8),1));const m=new THREE.Mesh(g,MAT);m.receiveShadow=true;scene.add(m)};
  L.weather=t=>{const n=IN.touch?350:900,p=[];for(let i=0;i<n;i++)p.push(rand(-22,22),rand(0,16),rand(-22,22));const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));const W=new THREE.Points(g,new THREE.PointsMaterial({color:t==='kar'?'#ffffff':'#9fc4d2',size:t==='kar'?.09:.06,transparent:true,opacity:.75}));W.frustumCulled=false;scene.add(W);
    L.upd.push(dt=>{W.position.copy(cam.position).setY(0);const a=g.attributes.position;for(let i=0;i<n;i++){let y=a.getY(i)-dt*(t==='kar'?1.7:17);if(y<0)y+=16;a.setY(i,y);if(t==='kar')a.setX(i,a.getX(i)+Math.sin(y+i)*dt*.4)}a.needsUpdate=true;W.visible=!P.icerde})};
  /* b: yol bulma alanı, sn: oyuncunun gidebildiği bütün alan */
  L.finish=(x0,x1,z0,z1,sn)=>{const pg=L.g.parcalar(GLOW),pi=L.icb.parcalar(MAT);for(const m of pg)m.isik=1;for(const m of pi)m.icMi=1;L.parca=[...L.s.parcalar(MAT),...pg,...pi];for(const m of L.parca){m.geometry.computeBoundingSphere();scene.add(m)}canli(L);temasKur(L);if(L.lamps.length){const m=L.lampM=new THREE.InstancedMesh(poolGeo,poolMat,L.lamps.length),q=new THREE.Matrix4();L.lamps.forEach((a,i)=>m.setMatrixAt(i,q.makeScale(a.r,a.r,a.r).setPosition(a.x,a.y+L.h(a.x,a.z)+.06,a.z)));m.frustumCulled=false;scene.add(m)}{let t=0;const far=(L.fog?L.fog[1]:260)+8;L.upd.push(dt=>{if((t-=dt)>0)return;t=.35;const c=cam.position;for(const m of L.parca){const b=m.geometry.boundingSphere;m.visible=b.center.distanceTo(c)-b.radius<(m.icMi?30:far)&&!(m.isik&&L.sonuk)}})}L.b={x0,x1,z0,z1};L.sinir=sn||L.b;L.nx=Math.ceil(x1-x0);L.nz=Math.ceil(z1-z0);L.renav()};
  L.renav=()=>{const{x0,z0}=L.b,n=L.nx*L.nz,B=L.blk=new Uint8Array(n),r=.42;L.fc=new Map;for(const c of L.col){if(c.off||c.nav===false||c.y0>1.4||c.y1<.5)continue;for(let i=Math.max(0,Math.ceil(c.x0-r-x0-.5));i<=Math.min(L.nx-1,Math.floor(c.x1+r-x0-.5));i++)for(let j=Math.max(0,Math.ceil(c.z0-r-z0-.5));j<=Math.min(L.nz-1,Math.floor(c.z1+r-z0-.5));j++)B[i+j*L.nx]=1}};
  L.field=(x,z)=>{let i=clamp(Math.floor(x-L.b.x0),0,L.nx-1),j=clamp(Math.floor(z-L.b.z0),0,L.nz-1),k=i+j*L.nx;if(L.blk[k]){o:for(let r=1;r<5;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){const I=i+a,J=j+b;if(I>=0&&J>=0&&I<L.nx&&J<L.nz&&!L.blk[I+J*L.nx]){k=I+J*L.nx;break o}}}
    let f=L.fc.get(k);if(f)return f;const n=L.nx*L.nz;f=new Uint16Array(n).fill(65535);const q=new Int32Array(n);let a=0,b=0;q[b++]=k;f[k]=0;while(a<b){const c=q[a++],d=f[c]+1,x=c%L.nx;if(x>0&&!L.blk[c-1]&&f[c-1]>d){f[c-1]=d;q[b++]=c-1}if(x<L.nx-1&&!L.blk[c+1]&&f[c+1]>d){f[c+1]=d;q[b++]=c+1}if(c>=L.nx&&!L.blk[c-L.nx]&&f[c-L.nx]>d){f[c-L.nx]=d;q[b++]=c-L.nx}if(c<n-L.nx&&!L.blk[c+L.nx]&&f[c+L.nx]>d){f[c+L.nx]=d;q[b++]=c+L.nx}}
    if(L.fc.size>220)L.fc.delete(L.fc.keys().next().value);L.fc.set(k,f);return f};
  L.step=(f,x,z,out)=>{const i=clamp(Math.floor(x-L.b.x0),1,L.nx-2),j=clamp(Math.floor(z-L.b.z0),1,L.nz-2),k=i+j*L.nx;let m=f[k],bi=0,bj=0;if(L.blk[k])m=65535;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){if(!a&&!b)continue;const q=k+a+b*L.nx;if(L.blk[q]||f[q]>=m)continue;if(a&&b&&(L.blk[k+a]||L.blk[k+b*L.nx]))continue;m=f[q];bi=a;bj=b}
    if(!bi&&!bj)return false;out.x=L.b.x0+i+bi+.5-x;out.z=L.b.z0+j+bj+.5-z;return true};
  return L}
/* çarpışma: engeller 8 metrelik karelerde aranır */
const HC=8,hk_=(i,j)=>(i+512)*1024+j+512;let damga=0;
const yakinCol=(L,x0,x1,z0,z1,fn)=>{const id=++damga;for(let i=Math.floor(x0/HC);i<=Math.floor(x1/HC);i++)for(let j=Math.floor(z0/HC);j<=Math.floor(z1/HC);j++){const a=L.hc.get(hk_(i,j));if(a)for(const c of a)if(c.dm!==id){c.dm=id;if(!c.off)fn(c)}}};
const segCol=(L,ax,az,bx,bz,fn)=>{const id=++damga,i0=Math.floor(Math.min(ax,bx)/HC),i1=Math.floor(Math.max(ax,bx)/HC);for(let i=i0;i<=i1;i++){let u=az,v=bz;if(i0!==i1){const t0=clamp((i*HC-ax)/(bx-ax),0,1),t1=clamp(((i+1)*HC-ax)/(bx-ax),0,1);u=az+(bz-az)*t0;v=az+(bz-az)*t1}for(let j=Math.floor(Math.min(u,v)/HC);j<=Math.floor(Math.max(u,v)/HC);j++){const a=L.hc.get(hk_(i,j));if(a)for(const c of a)if(c.dm!==id){c.dm=id;if(!c.off&&!c.ghost&&fn(c))return true}}}return false};
const seg=(ax,ay,az,bx,by,bz,c)=>{let t0=0,t1=1;for(const[a,b,l,h]of[[ax,bx,c.x0,c.x1],[ay,by,c.y0,c.y1],[az,bz,c.z0,c.z1]]){const d=b-a;if(Math.abs(d)<1e-6){if(a<l||a>h)return 2;continue}let u=(l-a)/d,v=(h-a)/d;if(u>v)[u,v]=[v,u];if(u>t0)t0=u;if(v<t1)t1=v;if(t0>t1)return 2}return t0};
const ray=(L,ax,ay,az,bx,by,bz)=>{let m=2;segCol(L,ax,az,bx,bz,c=>{const t=seg(ax,ay,az,bx,by,bz,c);if(t<m)m=t});return m};
const LOS=(L,ax,ay,az,bx,by,bz)=>!segCol(L,ax,az,bx,bz,c=>seg(ax,ay,az,bx,by,bz,c)<=1);
function push(L,p,r,H=1.6,step=.45){yakinCol(L,p.x-r-.5,p.x+r+.5,p.z-r-.5,p.z+r+.5,c=>{if(p.y+H<c.y0||p.y+step>c.y1)return;const x=clamp(p.x,c.x0,c.x1),z=clamp(p.z,c.z0,c.z1),dx=p.x-x,dz=p.z-z,d=dx*dx+dz*dz;if(d>=r*r)return;if(d>1e-8){const q=Math.sqrt(d);p.x+=dx/q*(r-q);p.z+=dz/q*(r-q)}else{const a=p.x-c.x0,b=c.x1-p.x,e=p.z-c.z0,f=c.z1-p.z,m=Math.min(a,b,e,f);if(m===a)p.x=c.x0-r;else if(m===b)p.x=c.x1+r;else if(m===e)p.z=c.z0-r;else p.z=c.z1+r}});
  const b=L.sinir;p.x=clamp(p.x,b.x0+1,b.x1-1);p.z=clamp(p.z,b.z0+1,b.z1-1)}
const floorY=(L,p,step=.5)=>{let y=L.h(p.x,p.z);yakinCol(L,p.x-.2,p.x+.2,p.z-.2,p.z+.2,c=>{if(!c.ghost&&c.y1<=p.y+step&&c.y1>y&&p.x>c.x0-.15&&p.x<c.x1+.15&&p.z>c.z0-.15&&p.z<c.z1+.15)y=c.y1});return y};

/* ---- oyuncu ---- */
const P={p:new THREE.Vector3(),vy:0,yaw:0,pitch:0,hp:100,st:100,w:'el',atk:0,draw:0,ride:null,climb:null,hidden:null,kilik:null,carry:0,buffs:{},buyuT:0,shake:0,stepT:0,
  outfit(){if(this.kap)return hamamOut(S.look);if(this.kilik)return this.kilik;const z=S.gear.zirh;if(KIYAFET[S.giyim])return{...KIYAFET[S.giyim].out,...(z===2?{pul:'#9fb0b9'}:{}),...(z>=3?{zirh:'#aab5bb',zirh2:'#5a3420'}:z===1?{zirh:'#7a4a24',zirh2:'#4a2c16'}:{})};if(S.giyim==='casus')return{...CASUS,...(z>=2?{pul:'#46536a'}:{}),...(z>=3?{zirh:'#39455c',zirh2:'#5a3420'}:{})};const o={coat:S.kaftan,coat2:altin,nokta:'#f6f9fb',pants:'#24304f',boots:kahve,belt:'#c5301e',hat:'sarik',hatC:ak,hatC2:'#dfe9ec',pece:'#8e2115',pelerin:G.L?.tip==='gorev'?'#0d1f57':0};if(z===1)Object.assign(o,{zirh:'#7a4a24',zirh2:'#4a2c16'});if(z===2)o.pul='#9fb0b9';if(z===3)Object.assign(o,{zirh:'#aab5bb'});if(z===4)Object.assign(o,{zirh:'#cfd8dc',pul:'#b9c4ca',hat:'migfer',hatC:'#cfd8dc',hatC2:'#c5301e',kolluk:'#aab5bb'});return o},
  build(){if(this.h)this.h.root.parent?.remove(this.h.root);this.h=human(S.look,{...this.outfit(),oyuncu:true});this.h.root.add(this.bl=blob());G.L.scene.add(this.h.root);this.sec(this.w,true)},
  sec(w,force){if(G.L?.halay?.biz&&!force)return;if(this.it&&!force)return;if(this.kap&&!force)return UI.toast('Suda silah çekilmez');if(this.taht)return;if(!force&&!silahVar(w)&&w!=='kement'&&(w==='nacak'||w==='cekic'))return;if(w==='kement'&&!S.kement)return UI.toast('İpek kementi dericiden alabilirsin');if(this.w===w&&!force)return;if(this.carry&&!force&&w!=='el'){if(!this.yuk)return UI.toast(this.odun?'Sırtında odun var, önce bırak':'Elinde fıçı var');G.L.yukBirak()}if(this.eylem&&!force)return;if(!force&&this.w!=='kurek')this.sonW=this.w;this.w=w;if(this.h){this.h.tip=w;this.h.oyuncu=true}this.draw=0;this.atk=0;const t=S.gear[w]||1;if(this.h){this.h.setW(null);this.h.setL(null);if(w==='yay')this.h.setL((m=>(m.rotation.x=Math.PI/2,m.rotation.z=0,m))(weapon(w,t)));else if(w!=='el')this.h.setW(weapon(w,t))}
    if(this.vm){vmS.remove(this.vm);this.vm.traverse(o=>{if(o.geometry&&o.material===MAT)o.geometry.dispose()})}this.vm=viewModel(S.look||DEFLOOK,this.outfit(),w,t);vmS.add(this.vm);this.vmIn=1;UI.hud();if(!force)sfx('tik')},
  reset(x,z,yaw=0,y=0){this.p.set(x,y,z);this.yaw=this.byaw=yaw;this.ce=null;this.ct=1;this.top=y;this.bounce=this.bounceV=this.shake=this.kg=0;this.vx=this.vz=0;this.pitch=-.13;this.vy=0;this.hp=maxHp();this.st=maxSt();this.ride=this.climb=this.hidden=this.kilik=this.it=this.kap=this.taht=null;this.odun=0;if((this.w==='nacak'||this.w==='cekic')&&!silahVar(this.w))this.w='el';UI.yerCiz();this.carry=0;this.yuk=this.eylem=null;this.ses=this.inis=0;this.sucT=0;this.buffs={};this.dead=false;this.olu=0;this.atk=0;IN.crouch=IN.run=false;this.zemin=true;this.sp=0;this.build()},
  fwd(v){const c=Math.cos(this.pitch);return v.set(Math.sin(this.yaw)*c,Math.sin(this.pitch),Math.cos(this.yaw)*c)},
  eyeY(){return this.p.y+(this.ride?2.45:this.kap?this.kap.t<1?1.62:1.18:IN.crouch||this.egik()?1.05:1.62)*(S.look?.boy||1)},
  egik(){return IN.crouch||!!this.eylem&&['sar','ac'].includes(this.eylem.ad)},
  /* süreli hareketler: sar, sirtla, firlat, kanca, giy, bicak, bogma, ac */
  yap(ad,sure,o={}){if(this.eylem||this.climb||this.ride||this.dead)return false;this.eylem={ad,sure,t:0,...o};this.draw=this.atk=0;if(!o.egil)IN.crouch=false;return true},
  /* suç işlerken: s saniye boyunca gören tanık olur */
  suclu(t,s=3){this.sucAd=t;this.sucT=s},
  bak(x,z){this.yaw=Math.atan2(x-this.p.x,z-this.p.z)},
  /* çıkardığın ses: R metre içindeki muhafız duyar */
  gurle(R){if(S.giyim==='casus'&&!this.kilik)R*=.72;if(S.carik)R*=.75;this.ses=Math.max(this.ses||0,Math.min(1,R/13));G.L.duy?.(this.p.x,this.p.z,R)},
  giy(){if(this.kap)return UI.toast('Önce kaplıcadan çık');const on=S.giyim==='casus';if(this.kilik)return UI.toast('Önce kılığını çıkarman gerek');if(this.ride)return UI.toast('Önce attan in');if(this.carry)return UI.toast('Elin dolu');if(on&&S.inv.length>=S.bag)return UI.toast('Çantanda yer yok');
    this.yap('giy',1.5,{an:[[.05,()=>sfx('kumas')],[.5,()=>{if(on){S.giyim='';ekle('casus')}else{if(!cikar('casus'))return;S.giyim='casus'}save();const w=this.w;this.build();this.sec(w,true);if(G.studio===null)portre();sfx('kumas')}]],son:()=>UI.toast(on?'Kaftanını giydin':'Casus kıyafetini giydin. Gölgede daha zor görünürsün',4)})},
  gorunur(){return !(G.L?.yer||this.hidden||this.dead||this.buffs.perde>0)},
  hurt(d,from){if(this.dead||G.L.bitti||G.L.yer||G.L.ort?.koru>0)return;if(this.it)d*=.45;if(this.eylem?.kes){const e=this.eylem;this.eylem=null;e.kes()}if(!this.eylem?.talim&&IN.block&&this.st>8&&!this.ride&&(this.w==='kilic'||this.w==='hancer')&&from&&Math.abs(angDiff(Math.atan2(from.x-this.p.x,from.z-this.p.z),this.yaw))<1.2){this.st-=14;d*=.15;sfx('celik')}else sfx('vur');if(giyer('yeniceri'))d*=.88;d*=1-GEAR.zirh[S.gear.zirh].d-S.kal.zirh*.02;this.hp-=d;this.shake=.25;UI.flash();if(this.hidden)this.cik();if(this.hp<=0){this.hp=0;this.dead=true;if(this.it)kocBirak();if(this.taht)KALE.kalk();if(this.odun)ODUN.indir();if(this.ride)this.in();G.L.onDeath?.()}},
  buyu(){const b=S.buyuSec;if(!b)return UI.toast('Büyüyü önce büyücüden öğren');if(this.buyuT>0)return UI.toast(`Büyü ${Math.ceil(this.buyuT)} saniye sonra hazır`);const k=S.bec.buyu,L=G.L;
    if(b==='perde'){this.buffs.perde=6+k*1.2;UI.toast('Görünmezsin')}
    else if(b==='uyku'){const t=L.ppl.filter(g=>!g.dead&&!g.uyku&&g.role!=='ruler'&&this.aimAt(g,14+k,.93)).sort((a,c)=>a.dist-c.dist)[0];if(!t)return UI.toast('Bir muhafıza bak');if(t.ayna)ORT.al(t);t.uyku=18+k*4;t.state='patrol';t.sus=0;puff(t.p,'#9b8be0')}
    else{const f=this.fwd(new THREE.Vector3()),q=this.p.clone().addScaledVector(f.setY(0).normalize(),Math.max(4,18*ray(L,this.p.x,1.3,this.p.z,this.p.x+f.x*18,1.3,this.p.z+f.z*18)-1));if(!isFinite(q.x))return;const m=q.distanceTo(this.p)>19?this.p.clone().addScaledVector(f,18):q;L.gurultu?.(m.x,m.z,22+k*2);puff(m,'#58c4c0')}
    this.buyuT=42-k*2;sfx('iksir')},
  aimAt(g,d,c){const f=this.fwd(_v),dx=g.p.x-this.p.x,dz=g.p.z-this.p.z,l=Math.hypot(dx,dz);return l<d&&(dx*f.x+dz*f.z)/(l*Math.hypot(f.x,f.z)+1e-6)>c&&LOS(G.L,this.p.x,this.p.y+1.4,this.p.z,g.p.x,g.p.y+1.3,g.p.z)},
  icIksir(){if(this.hp>=maxHp()-2)return UI.toast('Canın zaten dolu');if(!cikar('can'))return UI.toast('Can iksirin yok');this.hp=Math.min(maxHp(),this.hp+60);sfx('iksir');UI.hud()},
  sisAt(){if(!cikar('sis'))return UI.toast('Sis şişen yok');sfx('cam');const L=G.L;(L.sis??=[]).push({x:this.p.x,z:this.p.z,t:8});L.olay?.('si',this.p.x,this.p.z);for(let i=0;i<14;i++)puff({x:this.p.x+rand(-3,3),y:rand(0,1.5),z:this.p.z+rand(-3,3)},'#dfe9ec',8,2.6);UI.hud()},
  bin(h){this.eylem=null;this.h.binme=.62;this.ride=h;this.p.copy(h.pos);this.yaw=this.byaw=h.yaw;IN.crouch=false;this.sec('el');sfx('nal')},
  in(){const h=this.ride;if(!h)return;this.h.inme=.52;this.ride=null;h.pos.copy(this.p);h.yaw=this.byaw??this.yaw;this.p.x+=Math.cos(h.yaw)*1.2;this.p.z-=Math.sin(h.yaw)*1.2;push(G.L,this.p,.35)},
  cik(){this.hidden=null},
  update(dt){
    const L=G.L;TALIM.neutral(this.h);if(L.izle)return;if(L.halay?.biz)return L.halay.oyuncu(dt);
    this.buyuT=Math.max(0,this.buyuT-dt);if(this.sucT>0)this.sucT-=dt;for(const k in this.buffs)if((this.buffs[k]-=dt)<=0)delete this.buffs[k];
    const q=(.0009+S.sens*.00003);this.yaw-=IN.lx*q;this.pitch=clamp(this.pitch-IN.ly*q*(S.ters?-1:1),-1.35,1.25);IN.lx=IN.ly=0;
    if(this.dead){this.olu=Math.min(1,this.olu+dt*1.6);anim(this.h,{dead:this.olu,y:this.p.y},dt);return}
    let mx=IN.mx+(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0),my=IN.my+(K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0);const l=Math.hypot(mx,my);if(l>1){mx/=l;my/=l}
    if(this.kap)return KAP.adim(dt,l);if(this.taht)return KALE.tahtAdim(dt,l);
    if(!L.savas&&this.hp<maxHp()&&giyer('dervis'))this.hp=Math.min(maxHp(),this.hp+dt*1.4);
    if(this.climb){const c=this.climb;c.t+=dt/(c.sure||2.4);this.p.lerpVectors(c.a,c.b,Math.min(1,c.t));if(c.t>=1){this.climb=null;this.p.add(c.son||_v.set(0,0,0));this.vy=0}anim(this.h,{climb:1,y:this.p.y},dt);this.h.root.position.x=this.p.x;this.h.root.position.z=this.p.z;this.h.root.rotation.y=c.yaw;this.h.root.visible=!G.fp;this.sp=0;return}
    if(this.eylem?.kilit?.acik){this.eylem=null;UI.toast('Kapı açıldı.')}
    if(this.eylem){const e=this.eylem,b=e.t;
      if(e.kilit){IN.crouch=false;this.vx=this.vz=0;this.bak(e.kilit.X,e.kilit.z+.51)}
      e.t=Math.min(1,b+dt/e.sure);e.upd?.(e.t,dt);for(const[q,f]of e.an||[])if(b<q&&e.t>=q)f();if(e.t>=1&&this.eylem===e){this.eylem=null;e.son?.()}mx=my=0;IN.jump=IN.atkHit=IN.atk=false}
    if(this.hidden){if(l>.3||IN.jump)this.cik();mx=my=0}
    if(L.yer)return yerAdim(this,dt,mx,my);if(this.it)return kocSur(this,dt,mx,my);
    let run=!this.eylem?.talim&&(K.ShiftLeft||K.ShiftRight||IN.run)&&l>.3&&!IN.crouch,v;
    if(this.ride){v=(run&&this.st>1?GEAR.at[this.ride.tier].d:5)*(giyer('akinci')?1.12:1)}else{run=run&&this.st>1&&!this.carry&&my>-.2;v=IN.crouch?2.3:run?6.4:3.7;if(this.carry)v=IN.crouch?1.7:2.7;if(this.draw>0||IN.block)v*=.6}
    if(this.buffs.hiz)v*=1.35;
    if(run){this.st=Math.max(0,this.st-dt*(this.ride?giyer('akinci')?2.2:4.4:12));if(this.st<=0)IN.run=false}else if(!this.eylem?.talim)this.st=Math.min(maxSt(),this.st+dt*(IN.block?3:16));
    const s=Math.sin(this.yaw),c=Math.cos(this.yaw),tx=(s*my-c*mx)*v,tz=(c*my+s*mx)*v,a=1-Math.exp(-dt*(this.ride?3:11));
    this.vx=lerp(this.vx||0,tx,a);this.vz=lerp(this.vz||0,tz,a);const sp=this.sp=Math.hypot(this.vx,this.vz),n=Math.max(1,Math.ceil(sp*dt/.3));
    for(let i=0;i<n;i++){this.p.x+=this.vx*dt/n;this.p.z+=this.vz*dt/n;push(L,this.p,this.ride?.75:.35,this.ride?3:1.6)}
    if(IN.jump&&this.zemin&&!this.hidden){if(IN.crouch)IN.crouch=false;else if(this.st>10){this.vy=(this.ride?5.6:4.9)+S.bec.zipla*.3;this.st-=10;this.zemin=false}}IN.jump=false;
    const y0=this.p.y,fy=floorY(L,this.p);
    if(this.zemin&&fy>=y0-.45){this.p.y=lerp(y0,fy,Math.min(1,dt*16));if(Math.abs(fy-this.p.y)<.01)this.p.y=fy;this.top=this.p.y}
    else{if(this.zemin){this.zemin=false;this.vy=0;this.top=y0}this.vy-=13*dt;this.p.y+=this.vy*dt;this.top=Math.max(this.top??y0,this.p.y);if(this.p.y<=fy&&this.vy<=0){const d=this.top-fy;this.p.y=fy;this.zemin=true;this.inis=Math.min(1,d*.45);this.bounceV=-Math.min(1.4,Math.sqrt(Math.max(d,0))*.85);if(d>.7&&!this.ride){sfx('adim',1.4);this.gurle(3.5+d*2)}if(d>3.4){sfx('dusus');this.hurt((d-3)*9*(1-S.bec.zipla*.06))}}}
    if(sp>.6&&this.zemin){this.stepT-=dt*sp;if(this.stepT<=0){if(!this.icerde&&sp>2&&(!IN.touch||this.ride))puff({x:this.p.x,y:this.p.y-.94,z:this.p.z},'#bea27e',.46,this.ride?.27:.14);this.stepT=this.ride?2.6:1.9;sfx(this.ride?'nal':'adim',IN.crouch?.22:run?1.4:.8);this.gurle((this.ride?(run?19:11):IN.crouch?1.1:run?11.5:5)*(this.icerde?1.12:1))}}
    this.ses=Math.max(0,(this.ses||0)-dt*.75);this.inis=Math.max(0,(this.inis||0)-dt*4);
    // saldırı
    if(this.atk>0){const b=this.atk;this.atk+=dt*(this.w==='el'?3:2.5);if(b<.4&&this.atk>=.4)this.vurus();if(this.atk>=1)this.atk=0}
    if(this.yuk&&IN.atkHit)G.L.yukBirak?.();
    if(!this.hidden&&!this.carry&&!this.eylem){
      if(this.w==='yay'){if(IN.atk&&S.oklar>0){this.draw=Math.min(1,this.draw+dt*(giyer('avci')?1.8:1.35))}else if(this.draw>0){if(this.draw>.35){this.okAt(this.draw)}this.draw=0}else if(IN.atkHit&&S.oklar<=0)UI.toast('Okun kalmadı')}
      else if(IN.atkHit&&!this.atk&&!IN.block&&this.st>6){if(this.w==='kement')UI.toast('Kementi arkadan yaklaşınca kullan');else{if(this.w==='kilic')this.h.kesim=((this.h.kesim??-1)+1)%4;
        if(this.w==='el')this.h.sol=!this.h.sol;
        this.atk=.01;this.st-=this.w==='kilic'?9:6;sfx('savur')}}
    }else if(IN.atkHit&&this.carry&&!this.yuk)UI.toast(this.odun?'Sırtında odun var':'Elinde fıçı var');
    IN.atkHit=false;
    // gövde
    const H=this.h.root,mvYaw=sp>.4?Math.atan2(this.vx,this.vz):this.yaw,want=this.ride?(sp>.6?mvYaw:this.byaw??this.yaw):(this.draw>0||this.atk>0||IN.block||G.fp||this.eylem)?this.yaw:sp>.4?mvYaw:(this.byaw??this.yaw);
    this.byaw=(this.byaw??this.yaw)+angDiff(want,this.byaw??this.yaw)*Math.min(1,dt*(this.ride?5:11));
    H.position.x=this.p.x;H.position.z=this.p.z;H.rotation.y=this.byaw;
    if(this.ride){const h=this.ride;h.pos.copy(this.p);h.yaw=this.byaw;h.sync(sp,dt);anim(this.h,{ride:1,speed:sp,atk:this.atk,aim:this.draw,y:this.p.y+.62},dt)}
    else anim(this.h,{it:this.it,itg:this.it?.sal,speed:sp,crouch:IN.crouch,atk:this.atk,block:IN.block&&this.w!=='el',aim:this.draw,weapon:this.w!=='el',combat:G.L.savas,carry:this.carry&&!this.yuk,omuz:!!this.yuk,hava:!this.zemin&&Math.abs(this.vy)>1.2,in:this.inis,yon:sp>.4&&Math.cos(angDiff(mvYaw,this.byaw))<-.2?-1:1,ey:this.eylem,uzun:0,y:this.p.y},dt);
    const move=this.eylem?.talim;
    if(this.lastMotion!==move?.type){
      this.lastMotion=move?.type;
      for(const key of ['takla','tekme'])$(key).classList.toggle('on',key===this.lastMotion)
    }
    if(move){H.rotation.y=this.byaw=move.dir;TALIM.pose(this.h,move.type,this.eylem.t)}
    H.visible=!this.hidden&&(!G.fp||!!move);this.bl.position.y=.04-(this.ride?.62:0);
    this.icerde=!!L.evde||!!L.ic&&(L.ic(this.p)||!!L.kapali?.(this.p));
  },
  hasar(){const w=GEAR[this.w]?.[S.gear[this.w]]?.d||9;return(w+(S.kal[this.w]||0)*3)*(1+S.bec.guc*.05+(this.w==='el'?0:S.bec.kilic*.07))*(this.w==='kilic'&&giyer('yeniceri')?1.1:1)},
  vurus(){const f=this.fwd(new THREE.Vector3());let hit=0;for(const g of G.L.ppl){if(g.dead)continue;const dx=g.p.x-this.p.x,dz=g.p.z-this.p.z,d=Math.hypot(dx,dz);if(d>(this.w==='kilic'?2.6:2)+(this.ride?.8:0)+(g.hn?.6:0)||Math.abs(g.p.y-this.p.y)>1.6||(dx*f.x+dz*f.z)/(d*Math.hypot(f.x,f.z)+.001)<.45)continue;
      const arka=this.w==='hancer'&&g.habersiz()&&Math.abs(angDiff(Math.atan2(dx,dz),g.yaw))<1.3;g.darbe={x:dx/(d||1),z:dz/(d||1),g:(VGUC[this.w]||2)*(this.ride?1.7:1),kesY:clamp(1.24+P.pitch*1.35,.38,1.77),h:g.p.y+1.25,t:G.t};g.hit(arka?999:this.hasar(),this.w);hit=1;break}
    if(!hit&&G.L.aletVur)hit=G.L.aletVur(this.w,f)||0;
    if(hit){sfx('vur');if(this.w==='kilic')this.shake=Math.max(this.shake,.083)}this.gurle(hit?11:4)},
  okAt(q){S.oklar--;save();const f=this.fwd(new THREE.Vector3()),o=new THREE.Vector3(this.p.x,this.eyeY()-.08,this.p.z);let hedef=cam.position.clone().addScaledVector(f,60);const t=ray(G.L,cam.position.x,cam.position.y,cam.position.z,hedef.x,hedef.y,hedef.z);if(t<1&&t>.06)hedef=cam.position.clone().addScaledVector(f,60*t);o.addScaledVector(f,.5);const v=hedef.sub(o).normalize().multiplyScalar(26+q*30);v.y+=.9;ok(o,v,true,GEAR.yay[S.gear.yay].d*(.45+q*.55)*(1+S.bec.ok*.1)*(giyer('avci')?1.2:1));sfx('ok');UI.hud()}
};
const okGeo=new Build().cyl('#d8b27a',0,0,0,.012,.012,.8,{rx:Math.PI/2,n:5}).cone('#cfd8dc',0,0,.43,.03,.1,{rx:Math.PI/2,n:4}).box('#e2432f',0,0,-.34,.09,.01,.14).box('#e2432f',0,0,-.34,.01,.09,.14).mesh();
const topGeo=new Build().sph('#ffe9b8',0,0,0,.05,{n:6}).mesh(GLOW);
function ok(p,v,ben,d,kursun){const m=(kursun?topGeo:okGeo).clone();if(kursun)puff({x:p.x,y:p.y-1,z:p.z},'#ccc4ae',.88,.42);
  else{const v=new Build;v.cyl('#ded4ba',0,0,-.6,.004,.001,.56,{rx:1.57,n:4});m.add(v.mesh())}m.position.copy(p);G.L.scene.add(m);G.L.arrows.push({m,v,ben,d,t:0,g:kursun?0:9})}
function arrowsUpd(L,dt){for(let i=L.arrows.length;i--;){const a=L.arrows[i];a.t+=dt;if(a.dur){if(a.m.children.length)a.m.children[0].visible=false;if(a.t>12){L.scene.remove(a.m);L.arrows.splice(i,1)}continue}
    const p=a.m.position,n=_v.copy(p).addScaledVector(a.v,dt);a.v.y-=a.g*dt;a.m.lookAt(n);let t=ray(L,p.x,p.y,p.z,n.x,n.y,n.z),vur=null;
    if(n.y<L.h(n.x,n.z))t=Math.min(t,1);
    if(a.ben){for(const g of L.ppl){if(g.dead)continue;const T=segPt(p,n,g.p.x,g.p.z),y=p.y+(n.y-p.y)*T.t-g.p.y;if(T.d<(g.hn?.5:.36)&&y>0&&y<(g.hn?2.75:1.95)&&T.t<t){vur=g;a.bas=y>(g.hn?2.2:1.42);t=T.t}}}
    else{if(L.dost)for(const g of L.dost){if(g.dead)continue;const T=segPt(p,n,g.p.x,g.p.z),y=p.y+(n.y-p.y)*T.t-g.p.y;if(T.d<.4&&y>0&&y<1.9&&T.t<t){g.darbe={tur:a.g?'yay':'tufek',x:a.v.x/34,z:a.v.z/34,g:2.4,h:g.p.y+y,t:G.t};askerVur(g,a.d);a.bit=1;break}}if(a.bit){L.scene.remove(a.m);L.arrows.splice(i,1);continue}}
    if(!a.ben&&!a.gos&&(P.gorunur()||a.t<.3)){const T=segPt(p,n,P.p.x,P.p.z),y=p.y+(n.y-p.y)*T.t-P.p.y;if(T.d<.4&&y>0&&y<(P.ride?2.9:IN.crouch?1.25:1.85)&&T.t<t){P.hurt(a.d,{x:p.x,z:p.z});L.scene.remove(a.m);L.arrows.splice(i,1);continue}}
    if(vur){const l=Math.hypot(a.v.x,a.v.z)||1;vur.darbe={tur:a.g?'yay':'tufek',x:a.v.x/l,z:a.v.z/l,g:a.g?2.4:3.6,h:p.y+(n.y-p.y)*Math.min(1,t),t:G.t};vur.hit(a.bas?999:a.d*(vur.habersiz()?1.6:1),'yay');sfx('vur');L.scene.remove(a.m);L.arrows.splice(i,1);continue}
    if(t<=1){p.addScaledVector(a.v,dt*t*.9);a.dur=1;a.t=0;if(a.ben)L.gurultu?.(p.x,p.z,5);continue}
    p.copy(n);if(a.t>5){L.scene.remove(a.m);L.arrows.splice(i,1)}}}
const segPt=(a,b,x,z)=>{const dx=b.x-a.x,dz=b.z-a.z,t=clamp(((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz+1e-9),0,1);return{t,d:Math.hypot(a.x+dx*t-x,a.z+dz*t-z)}};
/* Sis, nal tozu ve duman için yeniden kullanılan yumuşak parçacıklar. */
const dumanTex=(()=>{
  const c=document.createElement('canvas');c.width=c.height=96;const ctx=c.getContext('2d'),im=ctx.createImageData(96,96),a=dokuAlan.image.data;
  for(let y=0;y<96;y++)for(let x=0;x<96;x++){
    const r=Math.hypot(x-48,y-48)/48,n=a[(x*2+y*512)*4]/255;
    im.data.set([255,255,255,255*Math.max(0,1-r*r)**2*(.53+.54*n)],(x+y*96)*4)
  }ctx.putImageData(im,0,0);return new THREE.CanvasTexture(c)
})();
function puff(p,c,life=1.2,r=.5){
 const L=G.L,pool=L.pufHavuz||=[],limit=IN.touch||S.hafif?40:92;
 let f=pool.pop()||(L.fx.length>=limit?L.fx.shift():null);
 if(!f){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:dumanTex,transparent:true,depthWrite:false}));L.scene.add(m);f={m}}
 f.m.visible=true;f.m.material.color.set(c);f.m.material.rotation=G.t*5+L.fx.length;
 f.m.position.set(p.x,(p.y||0)+1,p.z);f.m.scale.setScalar(.16*r);
 Object.assign(f,{t:0,life,r,dx:.21*Math.cos(L.fx.length*5),dz:.19*Math.sin(L.fx.length*2.4)});L.fx.push(f)
}
function fxUpd(L,dt){
 for(let i=L.fx.length;i--;){
  const f=L.fx[i],m=f.m;f.t+=dt;const a=f.t/f.life;
  m.scale.setScalar(f.r*(.89+2.26*Math.sqrt(a)));
  m.position.x+=dt*(f.dx+.16*a);m.position.z+=dt*f.dz;m.position.y+=dt*(.16+.14*f.r);
  m.material.opacity=.65*Math.max(0,1-a)**1.35;m.material.rotation+=dt*f.dx;
  if(a>=1){m.visible=false;L.fx.splice(i,1);L.pufHavuz.push(f)}
 }
}

function atKoy(L,tier,x,z,yaw,bizim=true){const g=horse(tier,bizim?'#c5301e':'#16317f');g.root.add(blob(1.3));L.scene.add(g.root);const o={g,tier,pos:new THREE.Vector3(x,L.h(x,z),z),yaw,sync(sp,dt){g.root.position.copy(this.pos);g.root.rotation.y=this.yaw;g.anim(sp,dt)}};o.sync(0,0);if(bizim){L.at=o;L.upd.push(dt=>{if(P.ride!==o)o.sync(0,dt)})}return o}

/* ---- muhafız ve halk ---- */
const SEMBOL={};const sembol=t=>SEMBOL[t]??=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.font='700 58px "Alegreya Sans",sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=8;x.strokeStyle='#0d1f57';x.fillStyle=t==='!'?'#ff5a44':t==='z'?'#b9aef0':'#ffe08a';x.strokeText(t,32,34);x.fillText(t,32,34);return new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),depthTest:false,fog:false})})();
const coneGeo=(()=>{const g=new THREE.BufferGeometry(),p=[],n=16,a=1.05;for(let i=0;i<n;i++){const u=-a+2*a*i/n,v=-a+2*a*(i+1)/n;p.push(0,0,0,Math.sin(u),0,Math.cos(u),Math.sin(v),0,Math.cos(v))}g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));return g})();
const coneM=c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.13,side:THREE.DoubleSide,depthWrite:false,fog:false}),CM=[coneM('#ffe08a'),coneM('#ff9a3c'),coneM('#ff3d2a')];CM[2].opacity=.2;
/* Sahneye ait sınırlı parça ve leke havuzu. İskelet düğümleri daima korunur. */
function izSil(L){
 for(const k of [...L.ppl,...(L.dost||[])]){
   if(k.h.kopuk)k.h.kopuk.visible=true;
   if(k.tekM&&k.h.kopuk){ragDur(k);for(const m of k.h.kesit||[])m.visible=false;ragBit(k)}
   for(const m of k.h.kesit||[])m.visible=false;
 }
 for(const q of L.izler||[])if(q.kan)q.t=0;
 izAdim(L,0)
}
const havuzGeo=()=>geo('havuz',()=>{const g=new THREE.CylinderGeometry(1,1,1,22),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);if(Math.hypot(x,z)<.1)continue;const a=Math.atan2(z,x),k=.84+.12*Math.sin(a*3+1)+.08*Math.sin(a*5);p.setX(i,x*k);p.setZ(i,z*k)}return g});
function izAl(L,parent,p,kan,life,m=null,color=0x741218){
 const A=L.izler||=[],limit=IN.touch?44:104;
 let q=A.find(x=>!x.active);
 if(!q&&A.length>=limit){q=A.reduce((a,b)=>(a.lay?1000:0)+a.t<(b.lay?1000:0)+b.t?a:b);q.g.parent?.remove(q.g)}
 if(!q){
   q={g:grp(),dot:new THREE.Mesh(geo('iz',()=>new THREE.IcosahedronGeometry(1,0)),new THREE.MeshBasicMaterial())};A.push(q)
 }
 if(!m&&kan&&life===23&&A.length>limit*.78){
   const old=A.find(v=>v.active&&v.kan&&v.t>1&&!v.grow&&v.g.children[0]===v.dot);
   if(old)old.t=.78
 }
 const g=q.g;g.clear();g.position.copy(p);g.rotation.set(0,0,0);g.scale.setScalar(1);parent.add(g);
 q.dot.geometry=geo('iz',()=>new THREE.IcosahedronGeometry(1,0));q.dot.material.color.setHex(color);g.add(m||q.dot);
 Object.assign(q,{birth:G.t,kan,life,t:life,active:true,v:null,grow:0,lay:false,body:null,sz:new THREE.Vector3(1,1,1)});
 return q
}
function izAdim(L,dt){
 for(const q of L.izler||[]){
   if(!q.active)continue;
   const g=q.g,p=g.position;q.t-=dt;
   if(q.t<=0){g.parent?.remove(g);g.clear();q.active=false;continue}
   if(q.v){const v=q.v;v.y-=dt*10;p.addScaledVector(v,dt);g.rotateX(dt*(q.lay?q.spin:5));g.rotateZ(dt*v.x);
     if(q.lay){
       const x=p.x,z=p.z;push(L,p,.11,.16,.1);
       if(Math.abs(x-p.x)>.001)v.x*=-.32;
       if(Math.abs(z-p.z)>.001)v.z*=-.32;
       q.floor=floorY(L,p,.12)+.105;
       q.spin*=Math.exp(-dt*1.15)
     }
     if(p.y<q.floor){p.y=q.floor;v.y*=-.32;v.x*=.63;v.z*=.63;if(v.y<.48){q.v=null;if(q.lay){g.rotation.set(Math.PI*.5,g.rotation.y,0);const box=new THREE.Box3().setFromObject(g);if(isFinite(box.min.y))p.y+=q.floor-.095-box.min.y}if(q.drop)q.sz.set(.045,.005,.07)}}}
   const age=q.life-q.t;if(q.body?.rag&&age<1.45)p.set(q.body.p.x,q.body.p.y+.016,q.body.p.z);if(age>1.45)q.body=null;
   g.scale.copy(q.sz).multiplyScalar(Math.min(1,q.t/Math.min(2,q.life*.25))*(q.grow?.08+.92*yumus(clamp(age/3,0,1)):1))
 }
}
function darbeIz(k,yol,son){
 const L=k.L,h=k.h,B=h.P,D=k.darbe?.t===G.t?k.darbe:{},tur=D.tur||yol;
 if(!['kilic','mec','balta','hancer','yay','mizrak','tufek','asker','kazma','el','barut','bicak'].includes(tur))return;
 const x=D.x??Math.sin(P.yaw),z=D.z??Math.cos(P.yaw),y=D.kesY??(D.h!=null?D.h-k.p.y:1.32);
 const side=x*Math.cos(k.yaw)-z*Math.sin(k.yaw),i=side>0?0:1,front=x*Math.sin(k.yaw)+z*Math.cos(k.yaw)>0?-1:1;
 const id=y>1.48?'bas':y<.86?'bac':Math.abs(side)<.48?'gogus':y>1.23?'omuz'+i:'kol'+i;
 const part=h.plaka[id],hp=son?0:k.hp/k.hpMax,point=k.p.clone();point.y+=y+(k.hn?.6:0);
 const fly=(obj,red)=>{
   const p=obj.getWorldPosition(new THREE.Vector3()),clone=obj.clone();
   obj.matrixWorld.decompose(clone.position,clone.quaternion,clone.scale);clone.position.set(0,0,0);
   clone.traverse(o=>{if(o.name==='elde')o.visible=false});
   const q=izAl(L,L.scene,p,red,17,clone);q.v=new THREE.Vector3(x*2,1.65,z*2);q.lay=true;q.spin=4+Math.min(5,D.g||2);q.floor=k.p.y+.105;q.drop=false;obj.visible=false
 };
 if(son&&S.kan&&L.mod!=='idman'&&k.role!=='halk'&&['kilic','mec','balta','hancer','bicak'].includes(tur)&&y>=.86&&y<=1.48&&id==='gogus'){
   const sleeve=h.plaka['omuz'+i];if(sleeve?.m.visible)fly(sleeve.m,false)
 }
 if(part&&part.m.visible){
   const m=part.m,u=hp<=.55?3:hp<.78?2:1;
   if(u>part.evre){
     const b=new Build;for(let j=0;j<u*2;j++)b.box(j%2?'#282425':'#d1c2a5',Math.sin(j)*.018,part.y+j*.009,front*part.rad,.007,.053,.008,{rz:j%2?.67:-.37});
     m.add(b.mesh());m.scale.z=1-u*.025;part.evre=u;
     if(u===3)fly(m,false)
   }
   for(let j=0;j<(IN.touch?3:7);j++){
     const q=izAl(L,L.scene,point,false,.36,null,part.soft?0xb49770:0xffc75d);
     q.sz.set(.009,.047,.009);q.g.scale.copy(q.sz);q.v=new THREE.Vector3(rand(-2,2),rand(.5,2.6),rand(-2,2));q.floor=k.p.y;q.drop=false
   }
   if(u<3)return
 }
 if(L.mod==='idman')return;
 h.yara=true;
 const target=id==='bas'?B.head:id==='bac'?B.th[i]:id.startsWith('kol')?B.fa[i]:id.startsWith('omuz')?B.ua[i]:B.torso;
 const local=new THREE.Vector3(0,id==='bas'?.17:id==='gogus'?.3:-.11,front*(id==='gogus'?.14:id==='bas'?.12:.065));
 if(tur==='yay'||tur==='mizrak'){
   const b=new Build;b.cyl('#865731',0,0,front*.23,.009,.01,.54,{rx:1.57});b.box('#d6c197',0,0,front*.46,.008,.046,.088);
   const m=b.mesh();m.position.copy(local);target.add(m)
 }
 if(!h.yirtik){const thread=new Build;for(let j=0;j<4;j++)thread.box(j%2?'#d0b192':'#352722',j*.012,.018*Math.sin(j),0,.008,.055,.007,{rz:-.5});
   const m=thread.mesh();m.position.copy(local);target.add(m);h.yirtik=m}
 if(!S.kan)return;
 const mark=(parent,p,w,d,l)=>{const q=izAl(L,parent,p,true,23);q.sz.set(w,d,l);q.g.scale.copy(q.sz);return q};
 mark(target,local,.076,.023,.023).g.rotation.z=.55;
 const attacker=D.sahip||P;
 if(!['yay','tufek','barut','el'].includes(tur))for(const m of [attacker.h?.P.hand[0].children[0],attacker===P?P.vm?.W:null])if(m)mark(m,new THREE.Vector3(0,0,.27),.022,.023,.087);
 for(let j=0;j<(IN.touch?3:7);j++){
   const q=mark(L.scene,point,.017,.029,.017);q.v=new THREE.Vector3(x*2+rand(-1,1),rand(0,2),z*2+rand(-1,1));q.floor=k.p.y+.012;q.drop=true
 }
 const ray=new THREE.Ray(point,new THREE.Vector3(x,0,z).normalize()),v=new THREE.Vector3();
 for(const c of L.col){if(c.off||point.y>c.y1||point.y<c.y0)continue;
   if(ray.intersectBox(new THREE.Box3(new THREE.Vector3(c.x0,c.y0,c.z0),new THREE.Vector3(c.x1,c.y1,c.z1)),v)&&point.distanceTo(v)<2.1){
     v.addScaledVector(ray.direction,-.012);const edge=Math.min(Math.abs(v.x-c.x0),Math.abs(v.x-c.x1))<.02;
     mark(L.scene,v,edge?.012:.13,.09,edge?.13:.012);break
   }
 }
 if(!son)return;
 const pool=mark(L.scene,k.p.clone().add(new THREE.Vector3(x*.3,.03,z*.3)),.78,.016,.62);pool.grow=1;pool.dot.geometry=havuzGeo();pool.dot.material.color.setHex(0x5c0d13);pool.g.rotation.y=rand(0,6.3);pool.g.scale.multiplyScalar(.08);pool.body=k;
 const chance={balta:.91,mec:.63,kilic:.48,hancer:.07,bicak:.07}[tur]||0;
 if(k.role==='halk'||Math.random()>=chance)return;
 const limb=y>1.48?B.head:y<.86?B.th[i]:B.ua[i],r=limb===B.head?.066:limb===B.th[i]?.084:.072;
 const cap=new Build().sph('#68151b',0,0,0,1,{n:9}).mesh();
 cap.scale.set(r,.036,r);limb.add(cap);const base=cap.clone();base.position.copy(limb.position);limb.parent.add(base);
 h.kesit=[base,cap];h.kopuk=limb;fly(limb,true)
}
class Kisi{
  constructor(L,o){Object.assign(this,{L,role:'er',yol:[[0,0]],wait:3,hpMax:55,hiz:1.5,kos:4.6,dmg:11,gorus:17,y:0,yaw:0,sus:0,state:'patrol',i:0,wt:0,see:0,tk:Math.random()*.12,atkT:0,cd:rand(.5,1.5),dist:99},o);
    this.h=human(o.yuz||randLook(),{...o.out,parcali:this.role!=="halk"});this.hp=this.hpMax;this.p=new THREE.Vector3(this.yol[0][0],this.y,this.yol[0][1]);if(this.yol[0][2]!==undefined)this.yaw=this.yol[0][2];this.h.root.add(blob());L.scene.add(this.h.root);
    this.menzilli=['tufek','yay'].includes(o.out.silah);this.sapla=o.out.silah==='mizrak';this.menz={mizrak:3.3,balta:2.9,mec:2.7,kilic:2.45}[o.out.silah]||2.1;this.sp=new THREE.Sprite(sembol('?'));this.sp.scale.setScalar(.6);this.sp.position.y=2.35;this.sp.visible=false;this.h.root.add(this.sp);
    if(o.koni){this.cone=new THREE.Mesh(coneGeo,CM[0]);this.cone.position.y=.09;this.cone.renderOrder=2;this.h.root.add(this.cone)}
    this.uzun=['mizrak','tufek','balta'].includes(o.out.silah);this.jt=rand(3,12);if(L.tip==='gorev'||L.tip==='sehir'){const q=JSON.stringify(o.out);if(!L.uzak.has(q)){const s=human(o.yuz||{sakal:pick(['biyik','kisa']),ten:pick(SKIN)},{...o.out,parcali:this.role!=='halk',sade:1});anim(s,{y:0,uzun:this.uzun},.5);const m=tekParca(s);s.root.traverse(q=>q.geometry?.dispose());L.uzak.set(q,m)}const m=this.um=L.uzak.get(q).clone();m.castShadow=false;m.visible=false;this.h.root.add(m)}
    L.ppl.push(this);this.pose()}
  pose(){const r=this.h.root;r.position.x=this.p.x;r.position.z=this.p.z;r.rotation.y=this.yaw}
  habersiz(){return !this.dead&&(this.uyku>0||this.state==='patrol'||this.state==='bak')&&this.sus<.95}
  arkada(){return this.uyku>0||Math.abs(angDiff(Math.atan2(this.p.x-P.p.x,this.p.z-P.p.z),this.yaw))<1.35}
  /* q: 0 zar zor duydu, 1 dibinde */
  duy(x,z,q){if(this.dead||this.role==='halk'&&!this.ev||this.sik||this.state==='saldir'||this.tutsak)return;if(this.ayna&&!ORT.duyar(this))return;if(this.uyku>0){if(this.dogal&&q>.45)this.uyan();return}if(!(this.kulT>0))sfxYer('him',this.p.x,this.p.z,20);this.kulA=Math.atan2(x-this.p.x,z-this.p.z);this.kulT=2.2;if(this.role==='halk')return;this.sus=Math.max(this.sus,Math.min(.8,this.sus+.08+.3*q));if(this.sus>.34&&!this.sabit&&!this.kapici&&this.role!=='ruler')this.incele(x,z)}
  uyan(){if(this.ayna&&!ORT.uy)ORT.al(this);this.uyku=0;this.dogal=0;this.yat=0;if(this.ev){this.p.x+=this.ev.k*1.05;this.sp.visible=false;sfxYer('him',this.p.x,this.p.z,18)}this.p.y=this.y=0;this.sus=.4}
  hit(d,yol){if(this.dead)return;if(this.ayna)ORT.al(this);if(this.blok&&!(this.atkT>0)&&d<999&&yol!=='yay'&&Math.random()<this.blok){d*=.12;sfxYer('celik',this.p.x,this.p.z,40);this.cd=Math.min(this.cd,.25)}if(d>=999&&this.role==='kumandan'&&!this.habersiz())d=this.hpMax*.5;this.hp-=d;if(this.hp>0)darbeIz(this,yol,false);if(!(this.elit&&this.atkT>0)&&!(G.t-(this.sonS??-9)<(this.metin||1.4))){this.sersem=.3;this.sonS=G.t}puffs(this.p);if(this.hp<=0)this.ol(yol);else{this.uyku=0;this.L.onHit?.(this,yol)}}
  ol(yol){if(this.dead)return;darbeIz(this,yol,true);this.dead=true;this.dT=0;this.uyku=0;this.tutsak=0;if(this.yat){this.yat=0;this.h.yon=1}this.sp.visible=false;if(this.cone)this.cone.visible=false;this.L.onKill?.(this,yol);ragBas(this,yol)}
  git(x,z,v,dt){const dx=x-this.p.x,dz=z-this.p.z,d=Math.hypot(dx,dz);if(d<.35){this.v=0;return true}
    let D={x:dx,z:dz};if(!this.duz){this.nt=(this.nt||0)-dt;if(d>1.3&&!(d<9&&this.dogru)){const f=this.L.field(x,z);if(!this.L.step(f,this.p.x,this.p.z,D))D={x:dx,z:dz}}if(this.nt<=0){this.nt=.3;this.dogru=LOS(this.L,this.p.x-.0,.6,this.p.z,x,.6,z)&&LOS(this.L,this.p.x+dz/d*.4,.6,this.p.z-dx/d*.4,x+dz/d*.4,.6,z-dx/d*.4)&&LOS(this.L,this.p.x-dz/d*.4,.6,this.p.z+dx/d*.4,x-dz/d*.4,.6,z+dx/d*.4)}}
    const l=Math.hypot(D.x,D.z)||1;if(this.arazi)this.p.y=this.y=this.L.h(this.p.x,this.p.z);this.don(Math.atan2(D.x,D.z),dt*7);this.v=v;this.p.x+=D.x/l*v*dt;this.p.z+=D.z/l*v*dt;if(!this.duz&&v>2)push(this.L,this.p,.3,1.6,.5);return false}
  don(a,k){this.yaw+=angDiff(a,this.yaw)*Math.min(1,k)}
  gor(){ // oyuncuyu görüyor mu, ne kadar?
    const L=this.L,dx=P.p.x-this.p.x,dz=P.p.z-this.p.z,dy=P.p.y-this.p.y,d=this.dist=Math.hypot(dx,dz);if(L.city&&!S.suc.length||this.role==='halk'||!P.gorunur()||d>this.gorus*1.5)return 0;const eg=P.egik();
    if(L.sis)for(const s of L.sis)if(Math.hypot(s.x-this.p.x,s.z-this.p.z)<6||Math.hypot(s.x-P.p.x,s.z-P.p.z)<4.5)return 0;
    const kiz=this.state==='saldir'||L.alarm;let r=this.gorus*(kiz?1.25:1);if(eg&&!P.ride)r*=.7;if(S.giyim==='casus'&&!P.kilik)r*=.86;if(P.yuk)r*=1.1;if(L.gunduz)r*=1.3;const isik=P.isik=L.lamps.some(q=>Math.hypot(q.x-P.p.x,q.z-P.p.z)<q.r*.75&&Math.abs(q.y-P.p.y)<4);if(!isik&&!L.gunduz)r*=.82;
    if(d>r)return 0;if(Math.abs(angDiff(Math.atan2(dx,dz),this.yaw))>(kiz?1.45:1.07)&&d>1.1)return 0;
    const ey=this.p.y+1.65,ty=P.p.y+(P.ride?2:eg?.85:1.4);if(!LOS(L,this.p.x,ey,this.p.z,P.p.x,ty,P.p.z))return 0;
    let k=1/(.55+d*.24);if(eg)k*=.6;if(S.giyim==='casus'&&!P.kilik)k*=.72;if(isik)k*=1.35;if(P.sp>5)k*=1.35;if(P.buffs.golge)k*=.4;if(P.kilik&&!kiz)k*=this.role==='kumandan'?.8:(L.yasak?.(this)?.16:.09);if(Math.abs(dy)>3)k*=.55;return k*(L.goz||1)}
  update(dt){
    const L=this.L;if(this.dead){if(this.yerS)this.yerS.visible=this.h.root.visible;if(this.rag)return ragAdim(this,dt);if(this.dT<1){this.dT=Math.min(1,this.dT+dt*1.9);this.yakin(1);anim(this.h,{dead:this.dT,y:this.p.y},dt)}return}
    if(this.tki)TALIM.recoil(this,dt);if(this.gizli){this.h.root.visible=false;return}
    if(this.ozel){this.ozel(dt);this.pose();return}
    if(this.ayna)ORT.ayna(this,dt);
    if(this.role==='halk'&&L.tip==='sehir'){const u=Math.hypot(this.p.x-cam.position.x,this.p.z-cam.position.z);this.h.root.visible=!this.gizli&&u<(IN.touch?75:115);if(u>55){this.brk=(this.brk||0)+dt;if(this.brk<.14)return;dt=Math.min(.2,this.brk);this.brk=0}}
    if(this.tutsak){this.v=0;this.yakin(1);if(this.cone)this.cone.visible=false;anim(this.h,{bogul:1,y:this.p.y},dt);this.pose();return}
    if(this.sersem>0){this.sersem-=dt;this.v=0;this.son(dt);return}
    if(this.uyku>0){this.uyku-=dt;this.v=0;this.sp.material=sembol('z');this.sp.visible=!this.ev||L.evde===this.ev;if(this.cone)this.cone.visible=false;this.yakin();anim(this.h,this.yat?{yat:1,y:this.p.y}:{sit:1,uyur:1,y:this.p.y},dt);this.pose();return}
    if(this.ayna){this.son(dt);return}
    if((this.tk-=dt)<=0){this.tk=.12;this.see=this.kor?0:this.gor();if(!this.sik&&!this.gormez&&(this.role==='halk'||L.city&&this.role==='ases'&&!S.suc.length)){const s=yasadisi(L);if(s&&this.tanir()){if(this.role==='ases')L.yakaladi(s);else this.tanikOl(s)}}if(this.see&&(this.state==='saldir'||L.alarm)){L.sonX=P.p.x;L.sonZ=P.p.z;L.gorT=0}
      if(!this.see&&this.state==='patrol'&&this.role!=='halk'&&this.role!=='ases'&&L.tip==='gorev')for(const b of L.ppl)if(b.dead&&!b.sakli&&!b.bulundu&&b!==this&&b!==P.yuk&&Math.hypot(b.p.x-this.p.x,b.p.z-this.p.z)<(b.cuval?8:14)&&Math.abs(angDiff(Math.atan2(b.p.x-this.p.x,b.p.z-this.p.z),this.yaw))<.95&&LOS(L,this.p.x,this.p.y+1.6,this.p.z,b.p.x,b.p.y+.5,b.p.z)){b.bulundu=1;L.sonX=b.p.x;L.sonZ=b.p.z;L.fark(this,b.cuval?'Çuval bulundu':'Ceset bulundu')}}
    if(this.halSira&&!this.sik&&!(this.kac>0)&&L.halay?.kisi(this,dt))return;
    this.beyin(dt);this.son(dt)}
  incele(x,z){if(this.state==='saldir'||this.uyku>0||this.role==='ruler'||this.ayna&&!ORT.duyar(this))return;this.state='bak';this.bx=x;this.bz=z;this.bt=4.5}
  /* uzaktaki kişiyi tek parça çiz */
  yakin(zorla){if(!this.um)return true;const c=cam.position,d=Math.hypot(this.p.x-c.x,this.p.z-c.z),u=!zorla&&d>(this.L.tip==='sehir'?(IN.touch?13:28):IN.touch?15:34)*KAL.lod*(S.hafif?.7:1);if(u!==this.um.visible){this.um.visible=u;this.h.body.visible=!u}return!u}
  son(dt){const L=this.L,a=this.state==='saldir',v=this.v||0;
    if(this.yakin()){let bas=0;if(!a){if(this.sus>.15&&this.dist<40)bas=clamp(angDiff(Math.atan2(P.p.x-this.p.x,P.p.z-this.p.z),this.yaw),-1.1,1.1);else if(this.kulT>0)bas=clamp(angDiff(this.kulA,this.yaw),-1,1);else if(v<.1)bas=Math.sin(G.t*.7+this.jt)*.55;else bas=Math.sin(G.t*.5+this.jt)*.3}
      if(this.jest){this.jest.t+=dt/2.6;if(this.jest.t>=1||a||v>.1)this.jest=null}else if(v<.1&&!a&&!this.konus&&!this.otur&&(this.jt-=dt)<0){this.jt=rand(5,14);this.jest={ad:pick(['esne','kasin','ufuk','gerin']),t:0}}
      anim(this.h,{arena:L.tip==="arena"&&a,speed:v,atk:this.atkT,sapla:this.sapla,boru:this.boruT>0,y:this.p.y,weapon:!!this.out.silah,combat:a,suphe:this.sus>.15,korku:!!this.sik||this.kac>0,uzun:this.uzun,aim:a&&this.menzilli&&this.cd<.6?1:0,sit:this.otur,kneel:this.diz,crouch:this.cok,omuz:!!this.cm,vuruldu:this.sersem,bas,jest:this.jest,konus:this.konus&&!a&&v<.1&&this.sus<.15&&Math.sin(G.t*.45+(this.konus>1?3.1:0))>0},dt)}
    else this.h.root.position.y=this.p.y+Math.abs(Math.sin(G.t*(v>3?9:5)))*Math.min(.05,v*.02);this.pose();
    if(v>.3&&L.tip==='gorev'&&(this.adT=(this.adT||0)-dt*v)<=0){this.adT=v>3?1.7:1.15;sfxYer('adim',this.p.x,this.p.z,IN.crouch?19:14,v>3?1.6:1.1)}
    const q=this.sus>.12||a;this.sp.visible=q&&this.role!=='halk';if(q)this.sp.material=sembol(a?'!':'?');if(this.sik){this.sp.visible=true;this.sp.material=sembol('!')}if(this.cone){const g=S.cone&&!a&&this.dist<48&&!L.gunduz;this.cone.visible=g;if(g){this.cone.scale.setScalar(this.gorus*(P.egik()?.7:1)*(S.giyim==='casus'&&!P.kilik?.86:1)*.82);this.cone.material=CM[this.sus>.6?2:this.sus>.15?1:0]}}}
  devriye(dt){const t=this.yol[this.i];if(this.wt>0){this.wt-=dt;this.v=0;if(t[2]!==undefined)this.don(t[2]+Math.sin(G.t*.5+this.h.ph)*.55,dt*2);else this.don(this.yaw+Math.sin(G.t*.8)*.5,dt);if(this.wt<=0)this.i=(this.i+1)%this.yol.length;return}if(this.git(t[0],t[1],this.hiz,dt))this.wt=this.yol.length>1?rand(1.5,this.wait):5}
  /* suç işleyen oyuncuyu görüyor mu */
  tanir(){const L=this.L,dx=P.p.x-this.p.x,dz=P.p.z-this.p.z,d=Math.hypot(dx,dz);if(!P.gorunur()||d>15*(P.egik()?.7:1)*(L.gunduz?1:.75)*(S.giyim==='casus'?.85:1))return false;if(d>1.6&&Math.abs(angDiff(Math.atan2(dx,dz),this.yaw))>1.15)return false;return LOS(L,this.p.x,this.p.y+1.6,this.p.z,P.p.x,P.p.y+(P.egik()?.85:1.4),P.p.z)}
  tanikOl(s){if(this.dead||this.sik)return;if(this.uyku>0)this.uyan();const e=this.ev;this.sik={s,t:0,x:P.p.x,z:P.p.z,yol:e?[[e.ix,e.kz],[e.kx,e.kz]]:[]};if(e&&!e.acik)evAc(this.L,e,1);sfxYer('ciglik',this.p.x,this.p.z,45);this.L.tanik?.(this);if(!(G.t-(this.L.tnT??-9)<4)){this.L.tnT=G.t;UI.toast('Biri seni gördü, muhafıza koşuyor',3.5)}}
  /* tanık en yakın muhafıza koşar */
  ihbar(dt){const L=this.L,q=this.sik;q.t+=dt;if(q.yol.length){const[x,z]=q.yol[0];this.kapaliYol=1;const d=Math.hypot(x-this.p.x,z-this.p.z);if(d<.4||q.t>6)q.yol.shift();else{this.don(Math.atan2(x-this.p.x,z-this.p.z),dt*9);this.v=3.6;this.p.x+=(x-this.p.x)/d*3.6*dt;this.p.z+=(z-this.p.z)/d*3.6*dt}return}
    if((q.a=(q.a||0)-dt)<=0){q.a=.8;let b=null,m=1e9;for(const g of L.ppl){if(g.dead||g.uyku>0||g.sabit||g.hn||g.role==='halk'||g.role==='ruler')continue;const d=Math.hypot(g.p.x-this.p.x,g.p.z-this.p.z);if(d<m){m=d;b=g}}q.g=b;q.d=m}
    if(q.g&&!q.g.dead&&(q.d<4||q.d<13&&LOS(L,this.p.x,1.6,this.p.z,q.g.p.x,1.6,q.g.p.z))||q.t>26){this.sik=null;this.kac=7;this.kx=this.p.x+rand(-14,14);this.kz=this.p.z+rand(-14,14);L.sikayet?.(this,q.g,q.s,q.x,q.z);return}
    if(q.g)this.git(q.g.p.x,q.g.p.z,4.3,dt);else{this.v=0}}
  beyin(dt){
    const L=this.L;
    if(this.boruT>0){this.boruT-=dt;this.v=0;if(this.boruT<=0)this.h.setL(null);return}
    if(this.role==='halk'){if(this.sik)return this.ihbar(dt);if(this.kulT>0){this.kulT-=dt;this.v=0;this.don(this.kulA,dt*3.5);return}if(this.kac>0){this.kac-=dt;if(this.git(this.kx,this.kz,4.4,dt))this.kac=0}else if(this.evine){if(this.git(this.evine[0],this.evine[1],this.hiz*1.25,dt)){this.evine=0;this.gizli=1}}else this.devriye(dt);return}
    if(L.dost?.length&&dostaBak(this,dt))return;
    if(this.state!=='saldir'){
      if(this.see)this.sus=Math.min(1,this.sus+this.see*dt);else this.sus=Math.max(0,this.sus-dt*.16);
      if(this.sus>.35&&this.see&&this.state==='patrol'){this.v=0;this.don(Math.atan2(P.p.x-this.p.x,P.p.z-this.p.z),dt*4);if(!this.dedi){this.dedi=1;sfx('supe')}}
      else if(this.state==='bak'){if(this.git(this.bx,this.bz,2.2,dt)||(this.bt-=dt)<0&&this.dist>0){this.v=0;this.bk=(this.bk||0)+dt;this.yaw+=Math.sin(G.t*2)*dt*1.4;if(this.bk>3.5){this.bk=0;this.state='patrol'}}}
      else if(this.kulT>0&&!this.takip){this.kulT-=dt;this.v=0;this.don(this.kulA,dt*3.5)}
      else{this.kulT=0;this.dedi=0;this.takip?this.takip(dt):this.devriye(dt)}
      if(this.sus>=1)L.fark(this);return}
    // saldırı
    /* kapı kapalıysa sur içindeki muhafız kapının ardında bekler */
    if(L.kapi&&!L.kapi.acik&&!L.gedik&&!this.sabit&&this.role!=='ruler'){const dp=L.disari(P.p),dk=L.disari(this.p);if(dp!==dk){this.atkT=0;const x=clamp(this.p.x*.35+((this.h.ph*7)%5-2.5),-7,7),z=dk?KZ+6.5:KZ-7-(this.h.ph*3)%4;if(Math.hypot(x-this.p.x,z-this.p.z)<1.6||this.git(x,z,this.kos,dt)){this.v=0;this.don(dk?Math.PI:0,dt*4)}return}}
    if(this.role==='ruler'){this.git(L.siginak[0],L.siginak[1],3.6,dt);return}
    const d=Math.hypot(P.p.x-this.p.x,P.p.z-this.p.z),dy=Math.abs(P.p.y-this.p.y);this.cd-=dt;
    /* vuruş: önce hamleyle üstüne atılır, silahın boyu yeterse değer */
    if(this.atkT>0){const b=this.atkT,A=Math.atan2(P.p.x-this.p.x,P.p.z-this.p.z);this.atkT+=dt*1.9;if(b<.42&&!P.hidden){this.don(A,dt*9);if(!this.sabit&&dy<1.6&&d>1.5){const v=Math.max(this.kos*1.3,P.sp*1.08+.6),m=Math.min(v*dt,d-1.4);this.p.x+=Math.sin(this.yaw)*m;this.p.z+=Math.cos(this.yaw)*m;push(L,this.p,.3,1.6,.5);this.v=v}else this.v=0}else this.v=0;
      if(b<.42&&this.atkT>=.42&&d<this.menz+.3&&dy<1.6&&!P.hidden&&Math.abs(angDiff(A,this.yaw))<.75&&!(P.eylem?.talim?.type==='takla'&&P.eylem.t>.33&&P.eylem.t<.71&&dy<.26&&!this.sapla&&!this.uzun)){P.hurt(this.dmg*rand(.85,1.15),this.p)}if(this.atkT>=1)this.atkT=0;return}
    if(this.see){this.don(Math.atan2(P.p.x-this.p.x,P.p.z-this.p.z),dt*8);
      if(L.city&&d<1.8){L.tutukla();return}
      if(this.menzilli&&d>4){this.v=0;if(this.cd<=0&&(L.atisT||0)<=G.t){L.atisT=G.t+.5;this.cd=rand(2.4,3.8);this.atis=(this.atis||0)+1;const o=new THREE.Vector3(this.p.x,this.p.y+1.45,this.p.z),s=.02+d*.0035+(P.sp>4?.035:0);const v=new THREE.Vector3(P.p.x-o.x,P.p.y+1.1-o.y,P.p.z-o.z).normalize();v.x+=rand(-s,s);v.y+=rand(-s,s)*.6;v.z+=rand(-s,s);ok(o.addScaledVector(v,.7),v.multiplyScalar(34),false,this.dmg*1.15,this.out.silah==='tufek');sfx(this.out.silah==='tufek'?'vur':'ok');if(this.out.silah==='tufek')puff({x:o.x,y:o.y-1,z:o.z},'#dfe3e4',.8,.35)}else if(d>14)this.git(P.p.x,P.p.z,this.kos*.7,dt);return}
      const kac_=P.sp>4.2;if(d>(kac_?this.menz+.1:this.menz*.85)||dy>1.6||this.cd>0&&d>1.8){this.dep=(this.dep||0)-dt;if(kac_&&d<9&&this.dep<-1.8)this.dep=2.6;if(!this.sabit)this.git(P.p.x,P.p.z,this.dep>0?Math.max(7.6,this.kos*1.2):this.kos*(d>6?1.1:1),dt);else this.v=0}else{this.v=0;if(this.cd<=0&&L.ppl.reduce((n,g)=>n+(g.atkT>0?1:0),0)<(L.M&&BOLUM.indexOf(L.M)<4?2:3)){this.atkT=.01;this.cd=rand(.8,1.5);sfx('savur')}}}
    else if(!this.sabit){if(this.git(L.sonX??P.p.x,L.sonZ??P.p.z,this.kos*.8,dt)){this.yaw+=dt*1.6}}else this.v=0}
}
/* şu an yaptığın şey suç mu */
const yasadisi=L=>P.sucT>0?P.sucAd:L.evde&&!L.evde.benim?'haneye':P.yuk?'cinayet':'';
const puffs=p=>{for(let i=0;i<2;i++)puff({x:p.x+rand(-.2,.2),y:(p.y||0)+.2+rand(0,.3),z:p.z+rand(-.2,.2)},'#c9b28a',.5,.28)};
const ayir=(L,dt)=>{const a=L.ppl;for(let i=0;i<a.length;i++){const g=a[i];if(g.dead||g.duz||g.state!=='saldir')continue;for(let j=0;j<a.length;j++){const h=a[j];if(h===g||h.dead)continue;const x=g.p.x-h.p.x,z=g.p.z-h.p.z,d=Math.hypot(x,z);if(d<.9&&d>.01){g.p.x+=x/d*dt*2;g.p.z+=z/d*dt*2}}}};

/* ---- kamera ---- */
const cF=new THREE.Vector3();
G.kamera=()=>{G.fp=!G.fp;UI.toast(G.fp?'Birinci şahıs':'Üçüncü şahıs');P.byaw=P.yaw};
/* süreli harekette kamera yana kayar ki eller görünsün */
const KAY={kaz:[.95,-.2],direk:[.9,-.1],sar:[1.15,-.42],ac:[1,-.35],bicak:[.8,-.12],bogma:[.8,-.12],firlat:[.75,-.12],sirtla:[.9,-.25],giy:[2.7,-.06]};
/* birinci şahıs: ön kolu omza çevir ki kesik ucu görünmesin */
const kQ=new THREE.Quaternion(),kV=new THREE.Vector3(),kZ=new THREE.Vector3(0,.247,.969);
function kolYon(a,s){const m=a?.children[0];if(!m)return;if(!s){m.quaternion.identity();return}kV.set(s*.34,-.62,.22).sub(a.position).normalize();m.quaternion.copy(a.quaternion).invert().multiply(kQ.setFromUnitVectors(kZ,kV))}
/* iki el aynı sapta: sol el sağın u kadar önünde */
function sapTut(v,u){const r=v.R,l=v.L;l.position.copy(v.W.position).add(kV.set(0,0,u).applyQuaternion(v.W.quaternion)).applyQuaternion(r.quaternion).add(r.position);l.rotation.set(0,0,0);kolYon(r,1);kolYon(l,-1)}
function camUpd(dt){const L=G.L;
  if(L.halay?.biz){if(L.izK)L.izK.mesh.visible=false;return L.halay.kamera(dt)}
  if(L.yakinPlan&&L.yakinPlan.ey!==P.eylem){L.yakinPlan.bitir();L.yakinPlan=null}
if(L.kam)return L.kam(dt);P.fwd(cF);const ky=!G.fp&&P.eylem&&KAY[P.eylem.ad];P.kg=lerp(P.kg||0,ky?1:0,Math.min(1,dt*4.5));if(ky)P.kh=ky;if(!G.fp&&P.kg>.004&&P.kh){const a=P.yaw+P.kh[0]*P.kg,q=lerp(P.pitch,P.kh[1],P.kg),c=Math.cos(q);cF.set(Math.sin(a)*c,Math.sin(q),Math.cos(a)*c)}const e=P.eyeY();P.ce=lerp(P.ce??e,e,Math.min(1,dt*(Math.abs((P.ce??e)-e)>2?99:14)));P.bounceV=((P.bounceV||0)-(P.bounce||0)*107*dt)*Math.exp(-dt*10);
  P.bounce=(P.bounce||0)+P.bounceV*dt;
  let x=P.p.x,y=P.ce+P.bounce*(S.sakin?.15:1),z=P.p.z;P.shake=Math.max(0,P.shake-dt);const sh=P.shake*.25*(S.sakin?.15:1);
  if(G.fp&&!P.dead&&!P.eylem?.talim){const b=P.zemin&&!P.hidden&&!S.sakin?Math.min(1,P.sp/6)*.045:0;G.bob=(G.bob||0)+P.sp*dt*(P.ride?.9:1.7);y+=Math.sin(G.bob*2)*b;x+=Math.sin(P.yaw)*.1;z+=Math.cos(P.yaw)*.1;cam.position.set(x+rand(-sh,sh),y,z+rand(-sh,sh))}
  else if(L.yer){const d=1.35,s=Math.sin(P.yaw),c=Math.cos(P.yaw);cam.position.set(P.p.x-s*d-.5*c,YD+1.62+sh*.15,P.p.z-c*d+.5*s);cF.set(s+.3*c,-.2+P.pitch*.34,c-.3*s).normalize()}
  else{const D=P.ride?5.6:P.draw>0?2.1:P.eylem?3.1:IN.crouch?3.1:3.6,o=P.ride?0:.48,rx=-Math.cos(P.yaw)*o*(1-(P.kg||0)),rz=Math.sin(P.yaw)*o*(1-(P.kg||0)),py=y+.12;const s=ray(L,x,py,z,x+rx,py,z+rz);const k=Math.min(1,s)*.9;x+=rx*k;z+=rz*k;let bx=x-cF.x*D,by=py-cF.y*D+.15,bz=z-cF.z*D;let t=Math.min(1,ray(L,x,py,z,bx,by,bz)-.06/1);t=Math.max(.08,t*.95);P.ct=t<(P.ct??1)?t:lerp(P.ct??1,t,Math.min(1,dt*5));t=P.ct;cam.position.set(lerp(x,bx,t)+rand(-sh,sh),Math.max(lerp(py,by,t),L.h(lerp(x,bx,t),lerp(z,bz,t))+.25),lerp(z,bz,t))}
  cam.lookAt(_v.copy(cam.position).add(cF));const f=(innerHeight>innerWidth?74:64)+S.fov*.28-(P.draw||0)*14+(P.ride&&P.sp>8?7:0);if(Math.abs(cam.fov-f)>.1){cam.fov=lerp(cam.fov,f,Math.min(1,dt*7));cam.updateProjectionMatrix()}
  // birinci şahıs eli
  const v=P.vm;if(v){const r0=v.R;v.visible=G.fp&&!P.hidden&&!P.dead&&!P.eylem?.talim;P.vmIn=Math.max(0,(P.vmIn||0)-dt*3.5);const b=P.sp*(S.sakin?.001:.004),A=P.atk;v.rotation.z=Math.sin(G.t*2)*.011+P.vmIn*.24;
    v.scale.x=clamp(vmC.aspect/.96,.62,1);
    v.rotation.y=lerp(v.rotation.y,clamp(angDiff(P.byaw,P.yaw),-.18,.18)*.27,1-Math.exp(-dt*9));v.position.set(Math.sin(G.bob||0)*b*.6,-Math.abs(Math.cos(G.bob||0))*b-P.vmIn*.13-Math.sin(G.t*2.6)*.005-(IN.run&&P.sp>5?.02:0),0);
    kolYon(r0,null);kolYon(v.L,null);if(v.L0){v.L.position.copy(v.L0);v.L.rotation.set(0,0,0)}const r=v.R;r.position.y=P.w==='yay'?-.2:-.165;r.rotation.set(0,0,0);r.position.z=P.w==='yay'?-.27+P.draw*.13:-.4;if(P.w!=='yay')r.position.x=.2;if(A>0){const q=A<.35?A/.35:1-(A-.35)/.65;if(P.w==='hancer'||P.w==='el'){r.position.z=-.4-(A<.35?-q*.08:q*.22);r.position.x=.2-(A<.35?0:q*.13);r.rotation.y=A<.35?0:q*.35}else{r.rotation.set(A<.35?q*.5:.5-(1-q)*1.5,A<.35?-q*.5:-.5+(1-q)*1.7,0);r.position.x=.2-(A<.35?0:(1-q)*.22)}}
    if(IN.block&&P.w!=='el'&&P.w!=='yay'){r.rotation.set(.1,.3,1.05);r.position.x=.13}if(v.ok)v.ok.position.z=-.5+P.draw*.13,v.ok.visible=S.oklar>0;if(P.carry&&!P.yuk){v.rotation.x=.25}else v.rotation.x=0;
    const e=P.eylem,l=v.L;if(e){const t=e.t,q=G.t*5.2,s=Math.sin(q),c=Math.cos(q);
      if(e.ad==='sar'||e.ad==='ac'){r.position.set(.13+c*.07,-.15+s*.05,-.56-s*.08);r.rotation.set(.3+s*.15,.3+c*.12,.25*c);if(l){l.position.set(-.13+c*.07,-.15-s*.05,-.56+s*.08);l.rotation.set(.3-s*.15,-.3+c*.12,.25*c)}}
      else if(e.ad==='kaz'){const {g,v:j,pry}=isPoz(e);r.position.set(.16+g*.05,-.27+.2*g+.05*pry,-.5+.08*g);r.rotation.set(-.62+1.5*g+j-.25*pry,.34-.2*g,.1*pry);sapTut(v,.3)}
      else if(e.ad==='kurek'){const {lift:g,turn:q,knee:j}=isPoz(e);r.position.set(.17-.06*q,-.3+.16*g-.04*j,-.46-.1*j);r.rotation.set(-.78+.72*g,.34+.95*q,.15*q);sapTut(v,.34)}
      else if(e.ad==='direk'){const {hoist:g,tap:j}=isPoz(e),s=Math.sin(t*12.57)*(1-g);r.position.set(.16,-.16+.27*g+.12*s-.09*j,-.53);r.rotation.x=.35-j*.86;l.position.set(-.16,-.16+.27*g-.12*s,-.55);kolYon(r,1);kolYon(l,-1)}
      else if(e.ad==='kanca'){if(t<.52)r.position.set(.24+Math.cos(G.t*13)*.05,.0+Math.sin(G.t*13)*.05,-.4);else{const g=Math.min(1,(t-.52)*6);r.position.set(.16,.02-g*.1,-.42-g*.2);r.rotation.x=-.5*g}if(l){l.position.set(-.13,-.13,-.42);l.rotation.x=.2}}
      else if(e.ad==='sirtla'||e.ad==='firlat'){const g=e.ad==='sirtla'?t:t<.45?1:1-(t-.45)*1.8;r.position.set(.16,-.2+g*.16,-.4-(e.ad==='firlat'&&t>.45?.16:0));if(l){l.position.set(-.16,-.2+g*.16,-.4-(e.ad==='firlat'&&t>.45?.16:0))}}
      else if(e.ad==='giy'){const g=Math.sin(t*Math.PI);r.position.set(.15,-.17+g*.17,-.36+g*.08);r.rotation.z=.4*g;if(l){l.position.set(-.15,-.17+g*.17,-.36+g*.08);l.rotation.z=-.4*g}}
      else if(e.ad==='bicak'){const g=t<.5?-t*.2:Math.max(0,1-(t-.5)*2)*.3;r.position.set(.2-Math.max(0,g)*.5,-.1,-.36-g);r.rotation.y=.35}
      else if(e.ad==='bogma'){r.position.set(.09,-.07+s*.008,-.5);if(l)l.position.set(-.09,-.07-s*.008,-.5)}}
    else if(P.it){const w=P.it.sal,g=w>0?(w<.55?-yumus(w/.55)*.12:.1*(1-(w-.55)/.45)):0,q=Math.sin(G.t*6)*.008*P.sp;r.position.set(.17,-.2+q,-.5-g);r.rotation.set(.5,.15,.2);if(l){l.position.set(-.17,-.2-q,-.5-g);l.rotation.set(.5,-.15,-.2)}}
    else if(P.yuk){r.position.set(.2,-.06,-.5);r.rotation.set(.35,.1,.15);if(l)l.position.y-=.08}
    elAleti(e?.ad==='kurek'?e:null,v.W||r);elAleti(e?.ad==='direk'?e:null,r);{const m=r.children.find(o=>o.name==='isAleti');if(m)m.rotation.y=Math.PI}
    if(e?.sancak){const wave=Math.sin(G.t*10);l.position.set(-.09,.015+.14*wave,-.54);r.position.set(.09,.015-.14*wave,-.54)}
    if(P.climb||G.t<P.coverUntil){const q=P.climb?.19*Math.sin(G.t*7):0;for(const arm of [l,r]){arm.position.set(arm===r?.14:-.14,.12+(arm===r?q:-q),-.42);arm.rotation.z=arm===r?.85:-.85}}
    if(!P.climb&&!P.it&&!e&&!P.carry&&!P.hidden&&G.t>=(P.coverUntil||0))elHareket(v,A,dt);
    v.W.visible=!(P.climb||G.t<P.coverUntil);
    if(e?.ad==='ac')P.pitch=lerp(P.pitch,-.85,Math.min(1,dt*6));}
  kilicYansima(L);
  if(P.eylem?.kilit||P.eylem?.bag){
    if(!L.yakinPlan)L.yakinPlan=yakinCekim(L,P.eylem);
    L.yakinPlan.oynat(P.eylem.t)
  }
}

/* İnce hareket izi yalnız savuruşta çizilir, gerçek kılıç ucunu izler. */
function kilicYansima(L){
 const aktif=P.w==='kilic'&&P.atk>.205&&P.atk<.78&&!S.hafif&&!IN.block&&!P.eylem&&!P.dead;
 const parent=G.fp?P.vm:P.h.root;
 if(!aktif){
   if(L.izK){L.izK.mesh.visible=false;L.izK.t=-1}return
 }
 const m=G.fp?P.vm.W:P.h.P.hand[0].children[0];if(!m)return;
 if(!L.izK){
   const geo=new THREE.BufferGeometry(),buf=new THREE.Float32BufferAttribute(new Float32Array(12*3),3);
   geo.setAttribute('position',buf);
   const index=[],colors=[];
   for(let i=0;i<6;i++){
     if(i<5){const j=i*2;index.push(j,j+1,j+2,j+2,j+1,j+3)}
     colors.push(.012,.01,.01,.6*(1-i/5),.81*(1-i/5),1-i/5)
   }
   geo.setIndex(index);geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
   const mesh=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({side:THREE.DoubleSide,transparent:true,opacity:.31,blending:THREE.AdditiveBlending,vertexColors:true,depthWrite:false}));
   mesh.frustumCulled=false;mesh.name='kilicIzi';L.izK={mesh,buf,t:-1}
 }
 const q=L.izK;
 if(q.mesh.parent!==parent){parent.add(q.mesh);q.t=-1}
 const p=parent.worldToLocal(m.localToWorld(new THREE.Vector3(0,.035,.34)));
 const u=parent.worldToLocal(m.localToWorld(new THREE.Vector3(0,.223,.87)));
 const d=q.buf.array;
 d.copyWithin(6,0,d.length-6);
 p.toArray(d,0);u.toArray(d,3);
 if(q.t<0||P.atk<q.t)for(let i=1;i<6;i++)d.copyWithin(6*i,0,6);
 q.t=P.atk;q.buf.needsUpdate=true;q.mesh.visible=true
}
