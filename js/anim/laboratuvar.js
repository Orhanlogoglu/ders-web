import { elYolu } from "./enerjiTema.js";
import { ortamDoku } from "./studyo.js";
import * as T from "../vendor/three/three.module.min.js";
import { RoundedBoxGeometry } from "../vendor/three/RoundedBoxGeometry.js";
import { sinirla } from "./cizim.js";
import { AN_W as en, AN_H as boy } from "./oynatici.js";

// Dünya koordinatları slaytın mantıksal pikseli. Kameranın eğik izdüşümü
// ön düzlemdeki (z=0) ölçü ve okların ekran konumunu değiştirmez.
export function laboratuvar(tuval, canvas, gl, { w:AN_W=en, h:AN_H=boy, sabit=false, yenile }={}) {
  const renderer = new T.WebGLRenderer({ canvas, context:gl, alpha:true });
  const oran = Math.min(2,Math.max(1.25,tuval.width/AN_W));
  renderer.setSize(Math.round(AN_W*oran),Math.round(AN_H*oran),false);
  const envMap = ortamDoku();
  const scene = new T.Scene();
  const kamera = new T.OrthographicCamera(0,AN_W,0,-AN_H,1,4000);
  kamera.position.z = 2000;
  const ana = new T.DirectionalLight(0xfff7ee,1.55);
  ana.position.set(-4,7,5);
  const kenar = new T.DirectionalLight(0xc0ebff,1.5);
  kenar.position.set(5,2,-3);
  scene.add(ana,kenar,new T.HemisphereLight(0xfffbf6,0xc1c5d5,1.92));
  const geolar = {
    kulp:new T.TorusGeometry(1,.105,8,48,Math.PI),
    kutu:new RoundedBoxGeometry(1,1,1,2,.075),
    top:new T.SphereGeometry(1,32,20),
    silindir:new T.CylinderGeometry(1,1,1,56),
    cam:new T.CylinderGeometry(1,1,1,56,1,true),
    kase:new T.CylinderGeometry(1,.54,1,56),
    halka:new T.TorusGeometry(1,.029,8,64),
  };
  // Kareler arasında geometri, malzeme ve GPU tamponlarını yeniden kullan.
  const havuz = [];
  let adet = 0, kapali = false, yatay = -.11, dikey = .16;
  function nesne(tip,x,y,z,w,h,d,renk,a=1,parlak=0) {
    let m = havuz[adet++];
    if (!m) {
      m = new T.Mesh(geolar[tip],new T.MeshPhongMaterial({shininess:52,envMap}));
      scene.add(m);
      havuz.push(m);
    }
    m.visible = a>.002 && w>0 && h>0 && d>0;
    m.geometry = geolar[tip];
    m.position.set(x,-y,z);
    m.scale.set(w,h,d);
    m.rotation.set(0,0,0,"XYZ");
    const mat = m.material;
    mat.color.set(renk);
    mat.reflectivity = parlak*.33;
    mat.specular.setScalar(.16+parlak*.7);
    mat.emissive.set(0);
    mat.opacity = a;
    // Havuzdaki malzeme saydam ↔ opak arasında geçince gölgelendirici yeniden derlenmeli (Three.js "OPAQUE"
    // tanımı alfayı 1'e sabitler); yoksa ilk karede opak derlenen cisim sonra hiç solmaz.
    if (mat.transparent !== (a<1)) { mat.transparent = a<1; mat.needsUpdate = true; }
    mat.depthWrite = !mat.transparent;
    m.renderOrder = 0;
    return m;
  }
  const kutu = (x,y,z,w,h,d,c,a,p) => nesne("kutu",x,y,z,w,h,d,c,a,p);
  const top = (x,y,z,r,c,a,p) => nesne("top",x,y,z,r,r,r,c,a,p);
  const sil = (x,y,z,r,h,c,a,p) => nesne("silindir",x,y,z,r,h,r,c,a,p);
  function boru(x,y,u,v,z,r,c,a,p) {
    const m = sil((x+u)/2,(y+v)/2,z,r,Math.hypot(u-x,v-y),c,a,p);
    m.rotation.z = Math.atan2(x-u,y-v);
    return m;
  }
  const celik = 0xb2c7ce, koyu = 0x47546a;
  function halka(x,y,r,c,a=1) {
    const m = nesne("halka",x,y,0,r,r,r,c,a,.9);
    m.rotation.x = Math.PI/2;
    m.renderOrder = 5;
    return m;
  }
  function beher(x,r,ust,alt,seviye,a=1,renk=0x70c6d0,dolu=a) {
    const cam = nesne("cam",x,(ust+alt)/2,0,r,alt-ust,r,0x8ac5de,.24*a,1);
    cam.renderOrder = 4;
    for (const f of [-.82,.74]) {
      const z = Math.sqrt(1-f*f)*r;
      const yansima = kutu(x+f*r,(ust+alt)/2,z,r*.055,alt-ust-5,.8,0xffffff,a*.55);
      yansima.renderOrder = 6;
    }
    halka(x,ust,r,0x6f99b0,a);
    halka(x,alt,r,0x698da5,a);
    for(let i=1;i<9;i++) {
      const y = ust+(alt-ust)*i/9;
      kutu(x-r*.58,y,r*.78,r*(i%2 ? .18 : .31),1.4,1,koyu,a);
    }
    sil(x,(alt+seviye)/2,0,r-2,alt-seviye,renk,dolu*.58,.35).renderOrder=2;
    halka(x,seviye,r-2,0xd4faff,dolu*.86);
  }
  function olcer(x,ust,alt,seviye,a=1,z=0,renk=0xd85948,r=4.3) {
    sil(x,(ust+alt)/2,z,r,alt-ust,0xc0d8e6,a,.55);
    top(x,ust,z,r,0xc0d8e6,a);
    sil(x,(seviye+alt)/2,z+r,r*.44,alt-seviye,renk,a);
    top(x,alt,z+r,r*1.52,renk,a,.8);
  }
  function ocak(x,r,ust,alt,guc,soguk=false,a=1) {
    const h = alt-ust;
    sil(x,alt-h*.26,0,r,h*.48,celik,a,.9);
    sil(x,ust+h*.32,0,r*.91,h*.59,koyu,a);
    const renk = soguk ? 0x159afe : 0xff8057;
    const tel = halka(x,ust+h*.27,r*.92,renk,a*(soguk ? 1 : guc));
    tel.material.emissive.set(renk).multiplyScalar(.65);
    top(x-r*.44,alt-h*.31,r*.91,2.7,guc || soguk ? renk : koyu,a);
  }
  function kabarciklar(x,r,y,alt,liste) {
    for(const b of liste) {
      const f = b.yuksel ?? b.yuk;
      top(x+b.x*r,alt-5-f*(alt-y-10),r*.31,Math.min(5,r*.07)*b.olcek,0xe5fbff,b.opaklik*.9,1);
    }
  }
  function tasinim(x,r,y,alt,t,a) {
    for (const yon of [-1,1]) for (let i=0;i<5;i++) {
      const aci = t*1.7+i*Math.PI*.4;
      const dx = yon*r*(.48-.29*Math.cos(aci));
      const dy = (alt-y)*.36*Math.sin(aci);
      const iz = top(x+dx,(y+alt)/2-dy,r*.42,1.45,0xffffff,a*.8);
      iz.renderOrder = 3;
    }
  }
  function el(x, a, sicaklik, y=0, k=1) {
    if (a < .003) return;
    if (!geolar.el) {
      const yol = new T.Shape();
      elYolu(yol,-1);
      geolar.el = new T.ExtrudeGeometry(yol,{depth:8,bevelSize:1.1,bevelThickness:3,bevelSegments:5});
    }
    const avuc = nesne("el",x,y,-5,k,k,k,0xffc6a0,a);
    avuc.material.color.lerp(mercan,sicaklik*.66);
    avuc.material.specular.setScalar(.04);
    kutu(x+523*k,y+364*k,0,60*k,104*k,33*k,0x96afc6,a);
    kutu(x+522*k,y+315*k,2,55*k,24*k,34*k,0xb6cddd,a);
  }
  const mercan = new T.Color(0xf59375);
  function gunes(x,y,r,a) {
    const disk = top(x,y,0,r*.89,0xffb452,a);
    disk.material.emissive.set(0xffa432).multiplyScalar(.76);
    disk.material.specular.setScalar(0);
  }
  // Ek geometri (ör. elektrik3d.js): ilk istekte üretilir, sonra `nesne(ad, …)` ile kullanılır; temizle() serbest bırakır.
  function tanimla(ad, uret) {
    geolar[ad] ??= uret(T);
    return ad;
  }
  const api = { el,gunes, kutu,top,sil,halka,boru,nesne,beher,olcer,ocak,kabarciklar,tasinim,celik,koyu,tanimla };
  let bas;
  const olaylar = new AbortController();
  const dinle = (ad,fn) => tuval.addEventListener(ad,fn,{signal:olaylar.signal});
  const eski = { title:tuval.title, touch:tuval.style.touchAction, cursor:tuval.style.cursor };
  if (!sabit) {
    tuval.title = "Bakış açısını değiştirmek için sürükleyin. Çift tıklayarak başlangıca dönün.";
    tuval.style.touchAction = "pan-y";
    tuval.style.cursor = "grab";
    dinle("pointerdown",e=>{
      if (!e.isPrimary || e.button!==0) return;
      bas = { x:e.clientX, y:e.clientY, yatay, dikey, id:e.pointerId };
      tuval.setPointerCapture(e.pointerId);
      tuval.style.cursor = "grabbing";
    });
    dinle("pointermove",e=>{
      if (e.pointerId!==bas?.id) return;
      const w = tuval.getBoundingClientRect().width;
      yatay = sinirla(bas.yatay+(e.clientX-bas.x)/w,-.23,.23);
      dikey = sinirla(bas.dikey+(e.clientY-bas.y)/w,.07,.24);
      yenile?.();
    });
    dinle("lostpointercapture",()=>{ bas=null; tuval.style.cursor="grab"; });
    dinle("dblclick",()=>{ yatay=-.11; dikey=.16; yenile?.(); });
  }
  function temizle() {
    if (kapali) return;
    kapali = true;
    olaylar.abort();
    tuval.style.touchAction = eski.touch;
    tuval.style.cursor = eski.cursor;
    tuval.title = eski.title;
    havuz.forEach(m=>m.material.dispose());
    Object.values(geolar).forEach(g=>g.dispose());
    envMap.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  }
  function ciz(ctx,kur) {
    if (kapali || gl.isContextLost()) return false;
    try {
      adet=0;
      kur(api);
      for(let i=adet;i<havuz.length;i++) havuz[i].visible=false;
      kamera.matrixAutoUpdate=false;
      kamera.matrix.set(1,0,-yatay,-2000*yatay, 0,1,dikey,2000*dikey, 0,0,1,2000, 0,0,0,1);
      kamera.matrixWorldNeedsUpdate=true;
      renderer.render(scene,kamera);
      ctx.drawImage(canvas,0,0,AN_W,AN_H);
      return true;
    } catch(e) {
      console.warn("3B çizim yerine 2B görünüm kullanılacak.",e);
      temizle();
      return false;
    }
  }
  return { ciz,temizle };
}
