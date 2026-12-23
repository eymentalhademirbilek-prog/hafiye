/* Seni gören muhafız kırmızı olur: gövdesi duvarın ardından da seçilir, ekran dışındaysa kenarda kırmızı ok yönünü gösterir */
const GOREN={
  M:new THREE.MeshBasicMaterial({color:'#ff2414',transparent:true,opacity:.6,depthTest:false,depthWrite:false,fog:false}),SURE:4,ok:[],
  boya(k,v){
    if(!v&&!k.kzl)return;
    if(!k.kzl){k.kzl=[];const m=[];k.h.root.traverse(o=>{if(o.isMesh&&o.material===MAT)m.push(o)});for(const o of m){const r=new THREE.Mesh(o.geometry,this.M);r.renderOrder=6;r.castShadow=r.receiveShadow=false;o.add(r);k.kzl.push(r)}}
    if(k.kzV!==v){k.kzV=v;for(const r of k.kzl)r.visible=v}},
  /* yalnız gizlilik olan yerlerde: görev ve arandığın şehir */
  gorur(L,k){return !k.dead&&!k.gizli&&!(k.uyku>0)&&!k.tutsak&&k.role!=='halk'&&k.role!=='uzak'&&G.t-(k.gorduT??-99)<this.SURE},
  adim(L){
    const ac=L.tip!=='arena'&&!L.kusat&&!L.bitti,l=[];
    for(const k of L.ppl){if(ac&&!k.ayna&&k.see>0&&(k.sus>.12||k.state==='saldir'))k.gorduT=G.t;
      const v=ac&&this.gorur(L,k);this.boya(k,v);if(v){k.sp.visible=true;k.sp.material=sembol('!');const d=Math.hypot(k.p.x-P.p.x,k.p.z-P.p.z);k.sp.scale.setScalar(.85*clamp(d/11,1,6));k.sp.position.y=2.45+k.sp.scale.x*.2;l.push([d,k])}
      else if(k.spB)k.sp.scale.setScalar(.6),k.sp.position.y=2.35;k.spB=v}
    l.sort((a,b)=>a[0]-b[0]);this.kenar(L,l)},
  kenar(L,l){
    const kap=$('goren');let n=0;const W=innerWidth,H=innerHeight;
    if(!L.yer)for(const[,k]of l){if(n>=8)break;const v=_v.set(k.p.x,k.p.y+1.3,k.p.z).project(cam);if(v.z<1&&Math.abs(v.x)<.97&&Math.abs(v.y)<.95)continue;
      /* kameranın baktığı yöne göre açı: üst ön, alt arka */
      const e=cam.matrixWorldInverse.elements,x=k.p.x,y=k.p.y+1.3,z=k.p.z,cx=e[0]*x+e[4]*y+e[8]*z+e[12],cz=e[2]*x+e[6]*y+e[10]*z+e[14],a=Math.atan2(cx,-cz);
      let q=this.ok[n];if(!q){q=this.ok[n]=document.createElement('i');kap.append(q)}n++;q.hidden=false;
      q.style.transform=`translate(-50%,-50%) translate(${W/2+Math.sin(a)*W*.36|0}px,${H/2-Math.cos(a)*H*.3|0}px) rotate(${a.toFixed(2)}rad)`}
    for(let i=n;i<this.ok.length;i++)this.ok[i].hidden=true}};
