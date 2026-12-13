// Three.js r170. Sol panelin birimi ortografik kamerada bir tasarım pikseli.
import * as T from "../vendor/three/three.module.min.js";
import { RoundedBoxGeometry } from "../vendor/three/RoundedBoxGeometry.js";
import { sinirla, yumusat } from "../anim/cizim.js";

import { doku, ortamDoku } from "../anim/studyo.js";

// Gazı görünen bir duman gibi çizmek yerine ayrı bir tanecik modeli göster.
function gazModeli(ctx, x, y, saat) {
  ctx.save();
  ctx.translate(x,y);
  ctx.beginPath();
  ctx.arc(0,0,58,0,Math.PI*2);
  const fon = ctx.createRadialGradient(-18,-25,0,0,0,58);
  fon.addColorStop(0,"#365978");
  fon.addColorStop(1,"#122e48");
  ctx.fillStyle = fon;
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3;
  ctx.stroke();
  const zaman = saat * 1.35;
  for (let i=0; i<11; i++) {
    // Çember içindeki kirişte sabit hızla ilerle, sınıra gelince yön değiştir.
    const uzaklik = (i-5)*7;
    const yari = Math.sqrt(47**2-uzaklik**2);
    const t = (zaman*(.24+.015*i)+i*.618)%2;
    const u = (1-2*Math.abs(t-1))*yari;
    const aci = i*2.4;
    ctx.save();
    ctx.translate(u*Math.cos(aci)-uzaklik*Math.sin(aci),u*Math.sin(aci)+uzaklik*Math.cos(aci));
    ctx.rotate(aci+zaman*(i%2 ? 1 : -1));
    for (const [a,b,r,c] of [[-4,3,2.4,"#ffffff"],[4,3,2.4,"#ffffff"],[0,0,4,"#ff7052"],[-1,-1,1.5,"#ffb79f"]]) {
      ctx.beginPath();
      ctx.arc(a,b,r,0,Math.PI*2);
      ctx.fillStyle = c;
      ctx.fill();
    }
    ctx.restore();
  }
  ctx.font = "600 17px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "#183755";
  ctx.lineWidth = 5;
  ctx.lineJoin = "round";
  ctx.strokeText("Tanecik modeli",0,78);
  ctx.fillText("Tanecik modeli",0,78);
  ctx.restore();
}

export function laboratuvar(tuval, canvas, gl) {
  const renderer = new T.WebGLRenderer({ canvas, context: gl, alpha: true });
  const scene = new T.Scene();
  const kamera = new T.OrthographicCamera(-111,111,140,-140,1,1000);
  const envMap = ortamDoku();
  const grup = new T.Group();
  scene.add(grup, new T.HemisphereLight(0xe9faff,0xcac6d5,1.8));
  const ana = new T.DirectionalLight(0xfff6ec,2.2);
  ana.position.set(-4,7,5);
  scene.add(ana);
  const guc = new T.PointLight(0xff6224,0,180,1.5);
  guc.position.set(0,1,12);
  scene.add(guc);
  renderer.setSize(444,560,false);

  const mat = (color, ekstra={}) => new T.MeshPhongMaterial({ color, specular: 0xb9d5e5, shininess: 65, ...ekstra });
  const celik = mat(0xe4eef4,{envMap,reflectivity:.62});
  const koyu = mat(0x43546a,{envMap,reflectivity:.28});
  const saydam = (color, opacity, ekstra={}) => mat(color,{transparent:true,opacity,depthWrite:false,...ekstra});
  function ekle(geo, malzeme, x, y, z, sira=0) {
    const nesne = new T.Mesh(geo,malzeme);
    nesne.position.set(x,y,z);
    nesne.renderOrder = sira;
    grup.add(nesne);
    return nesne;
  }
  const silindir = (r,h,m,y,x=0,z=0,sira=0) => ekle(new T.CylinderGeometry(r,r,h,80),m,x,y,z,sira);
  function halka(r,t,m,y,sira=0) {
    const nesne = ekle(new T.TorusGeometry(r,t,10,96),m,0,y,0,sira);
    nesne.rotation.x = Math.PI/2;
    return nesne;
  }

  // Isıtıcının ayağı, metal gövdesi, seramik plakası ve güç düğmesi.
  silindir(85,5,koyu,-26);
  silindir(91,17,celik,-16);
  halka(90,1.5,koyu,-9);
  silindir(80,8,koyu,-4);
  const parilti = halka(80,3.6,saydam(0xff6917,0),-3,1);
  const tel = new T.MeshBasicMaterial();
  halka(79,2,tel,-3);
  const dugme = silindir(7,7,koyu,-16,0,92);
  dugme.rotation.x = Math.PI/2;
  ekle(new T.BoxGeometry(1.5,5,1),celik,0,-13,96);
  ekle(new T.SphereGeometry(2.8,12,8),tel,-23,-16,88);

  // Dış cam ve iç sıvının yüzeyleri ayrı saydam katmanlarda.
  const kenar = saydam(0xc7edfa,.82,{envMap,reflectivity:.92});
  const cam = saydam(0xb3e5f8,.15,{envMap,reflectivity:.97});
  ekle(new T.CylinderGeometry(73,73,164,96,1,true),cam,0,83,0,6);
  halka(73,2.2,kenar,165,7);
  halka(71,2.8,kenar,3,7);
  silindir(71,4,saydam(0x86c0dc,.38),3,0,0,3);
  const olcek = doku(256,512,(ctx,w,h) => {
    ctx.fillStyle = "#19405b";
    for(let i=1;i<=15;i++) ctx.fillRect(22,h-i*31,i%5 ? 40 : 80,4);
  });
  const cetvel = new T.MeshBasicMaterial({map:olcek,transparent:true,depthWrite:false});
  ekle(new T.CylinderGeometry(73.4,73.4,154,64,1,true,-1.05,1.2),cetvel,0,84,0,8);

  const su = silindir(70,1,saydam(0x6dcad4,.53,{envMap,reflectivity:.12,emissive:0x12434b}),5,0,0,4);
  const yuzey = ekle(new T.CircleGeometry(70,96),saydam(0x9aeeff,.43,{envMap,reflectivity:.42,side:T.DoubleSide}),0,5,0,5);
  yuzey.rotation.x = -Math.PI/2;
  const halkaSu = halka(69.6,.85,saydam(0xe4fbff,.92),5,5);
  // Buzun içindeki hava boşlukları ve çatlaklar dokuya bir kez işlenir.
  const buzDoku = doku(256,256,(ctx,w,h) => {
    const g = ctx.createLinearGradient(0,0,w,h);
    for(const [u,c] of [[0,"#80bedf"],[.19,"#fff"],[.52,"#98cce4"],[.67,"#e6fcff"],[1,"#63abda"]]) g.addColorStop(u,c);
    ctx.fillStyle = g; ctx.fillRect(0,0,w,h);
    for(let i=0;i<62;i++) {
      const x = 128+90*Math.sin(16.37*i), y = 128+86*Math.cos(2.73*i);
      const r = 1+5*(i%7===0 ? 1 : .25);
      ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2);
      ctx.fillStyle = "#5088a96b"; ctx.fill();
      ctx.beginPath(); ctx.arc(x-r*.17,y-r*.3,r*.79,0,Math.PI*2);
      ctx.fillStyle = "#ffffffc4"; ctx.fill();
    }
    ctx.strokeStyle = "#ffffff94"; ctx.lineWidth = 3;
    ctx.stroke(new Path2D("M22 182L80 152L98 116L176 37 M80 152L129 145L146 130 M185 222L166 183L188 110"));
  });
  const buzGeo = new RoundedBoxGeometry(44,44,44,3,6);
  const buzMat = mat(0xffffff,{map:buzDoku,envMap,reflectivity:.16,shininess:95,emissive:0x164362});
  const buzlar = Array.from({length:8},(_,i) => {
    const kup = ekle(buzGeo,buzMat,i%2 ? 25 : -25,0,i%4<2 ? -22 : 22);
    kup.rotation.y = .09*Math.sin(i*4)+i*Math.PI/2;
    return kup;
  });
  // Termometre iki buz sütununun arasındaki boşluktan geçer.
  const probX = 0, probZ = 54;
  silindir(4,196,mat(0xf1f7fa),110,probX,probZ);
  const cizgiGeo = new T.BoxGeometry(2.6,.9,1);
  for (let i=1; i<=28; i++) {
    const cizgi = ekle(cizgiGeo,koyu,probX-2.1,12+i*190/28,probZ+3.2);
    if(i%4) cizgi.scale.x = .54;
  }
  const kirmizi = mat(0xce2415);
  const sutun = silindir(1.8,1,kirmizi,12,probX,probZ+3.5);
  ekle(new T.SphereGeometry(5.4,20,16),kirmizi,probX,12,probZ+3);
  const kabGeo = new T.SphereGeometry(1,16,10);
  const kabMat = saydam(0xe1fcff,.82,{envMap,reflectivity:.65});
  const kabarciklar = Array.from({length:24},()=>ekle(kabGeo,kabMat,0,0,0,5));

  // Sıcak gaz görünmez. Ağızdan çıkan ve soğuyan suyun yoğuşma sisi.
  const sisMap = doku(96,96,(ctx) => {
    const g = ctx.createRadialGradient(48,48,0,48,48,48);
    g.addColorStop(0,"#90acbe"); g.addColorStop(1,"#90acbe00");
    ctx.fillStyle = g; ctx.fillRect(0,0,96,96);
  });
  const sis = Array.from({length:16},() => {
    const p = new T.Sprite(new T.SpriteMaterial({map:sisMap,transparent:true,depthWrite:false}));
    p.renderOrder = 9; scene.add(p); return p;
  });

  function guncelle(d) {
    const t = d.saat;
    tel.color.setHex(0x354558).lerp(sicakRenk,d.parilti);
    guc.intensity = 830*d.parilti;
    parilti.material.opacity = d.parilti*.38;
    // Erime sırasında suyun altında kalan buz da hacim kaplar.
    const alt = Math.cbrt(sinirla(2*d.buzKesri-1));
    const ust = Math.cbrt(sinirla(2*d.buzKesri));
    const kesit = Math.PI*70**2;
    const hacim = 8*44**3*.917*d.siviKesri;
    let derinlik = hacim/kesit;
    for (const [taban,boy] of [[0,44*alt],[44*alt,44*ust]]) {
      const alan = 4*boy**2;
      const batan = sinirla((derinlik-taban)*kesit/(kesit-alan),0,boy*.917);
      derinlik += batan*alan/kesit;
    }
    const yuk = 5 + derinlik;
    su.visible = yuzey.visible = halkaSu.visible = d.siviKesri > .004;
    su.scale.y = yuk-5;
    su.position.y = (5+yuk)/2;
    yuzey.position.y = halkaSu.position.y = yuk;
    const titresim = d.siviKesri * d.isitici;
    yuzey.rotation.x = -Math.PI/2 + .012*titresim*Math.sin(t*3);
    halkaSu.rotation.x = yuzey.rotation.x;
    // Alt sıra önce erir. Hacim kalan buz miktarıyla orantılıdır.
    buzlar.forEach((kup,i) => {
      const boy = i<4 ? alt : ust;
      kup.visible = boy > .01;
      kup.scale.setScalar(boy);
      const taban = 5 + (i<4 ? 0 : 44*alt) + 22*boy;
      kup.position.y = Math.max(taban,yuk-18.35*boy + Math.sin(t*2+i)*boy);
      kup.rotation.z = .07*d.erimis*Math.sin(t*1.6+i);
    });
    sutun.scale.y = .1+190*(d.sicaklik+20)/140;
    sutun.position.y = 12+sutun.scale.y/2;
    kabarciklar.forEach((b,i) => {
      const k = d.kabarciklar[i%6];
      const u = (t*(.57+.04*(i%5))+i*.618)%1;
      const r = Math.min((yuk-5)/2,(2+3*u)*k.opaklik*Math.sin(Math.PI*u)**.4);
      b.visible = r > .25;
      b.scale.setScalar(r);
      b.position.set(k.x*57,5+r+(yuk-5-2*r)*u,32*Math.sin(i*2.3+u));
    });
    sis.forEach((p,i) => {
      const u = (t*.54+i*.618)%1;
      p.position.set(42*Math.sin(i*7)+u*11*Math.cos(i+t),161+65*u,12*Math.cos(i));
      p.scale.setScalar(24+u*43);
      p.material.opacity = .32*Math.sin(Math.PI*u)*d.buharYogunlugu*sinirla((120-d.sicaklik)/20);
    });
  }
  const sicakRenk = new T.Color(0xff845d);
  kamera.position.set(0,192,500);
  kamera.lookAt(0,86,0);
  // Aynı tuvalde sağdaki grafik sabit kalır. Sadece beher bölümünde sürükle.
  let aci = -.28, bas = null;
  const olaylar = new AbortController();
  const dinle = (ad, fn) => tuval.addEventListener(ad,fn,{signal:olaylar.signal});
  const oncekiDokunma = tuval.style.touchAction;
  const ipucu = "3B düzeneği döndürmek için sağa veya sola sürükleyin.";
  tuval.title = ipucu;
  tuval.style.touchAction = "pan-y";
  const iceride = e => {
    const r = tuval.getBoundingClientRect();
    return e.clientX-r.left < r.width*.38 && e.clientY-r.top < r.height*.87;
  };
  dinle("pointerdown", e => {
    if (!iceride(e) || !e.isPrimary || e.button !== 0) return;
    bas = { x:e.clientX, aci, id:e.pointerId };
    tuval.setPointerCapture(e.pointerId);
  });
  dinle("pointermove", e => {
    if (bas?.id === e.pointerId) aci = bas.aci + (e.clientX-bas.x)*9/tuval.getBoundingClientRect().width;
    tuval.style.cursor = bas ? "grabbing" : iceride(e) ? "grab" : "";
  });
  dinle("lostpointercapture", () => { bas = null; tuval.style.cursor = ""; });
  let kapali = false, onceki = null;
  function temizle() {
    if (kapali) return;
    kapali = true;
    olaylar.abort();
    tuval.style.touchAction = oncekiDokunma;
    tuval.removeAttribute("title");
    tuval.style.cursor = "";
    const kaynaklar = new Set([envMap,olcek,sisMap,buzDoku]);
    scene.traverse(o => {
      if (o.geometry && !o.isSprite) kaynaklar.add(o.geometry);
      if (o.material) kaynaklar.add(o.material);
    });
    kaynaklar.forEach(k => k.dispose());
    renderer.dispose();
    renderer.forceContextLoss();
  }
  return {
    temizle,
    ciz(ctx,L,d) {
      if (kapali || gl.isContextLost()) return false;
      try {
        if (!onceki || grup.rotation.y !== aci || onceki.isi !== d.isi ||
            (d.isi > 0 && d.sicaklik < 120 && Math.abs(onceki.saat-d.saat) >= 1/30)) {
          grup.rotation.y = aci;
          guncelle(d);
          renderer.render(scene,kamera);
          onceki = d;
        }
        ctx.save();
        ctx.globalAlpha *= yumusat(d.beher);
        ctx.save();
        ctx.translate(L.merkez,L.noteTop-19);
        ctx.scale(1,.16);
        const golge = ctx.createRadialGradient(0,0,40,0,0,111);
        golge.addColorStop(0,"#0b233e88"); golge.addColorStop(1,"#0b233e00");
        ctx.fillStyle = golge;
        ctx.fillRect(-111,-111,222,222);
        ctx.restore();
        ctx.drawImage(canvas,L.merkez-111,L.noteTop-280,222,280);
        if (d.bolum === 4) {
          ctx.globalAlpha *= yumusat((d.sicaklik-100)/5);
          gazModeli(ctx,L.merkez,L.noteTop-156,d.saat);
        }
        ctx.restore();
        return true;
      } catch (e) {
        console.warn("3B laboratuvar çizilemedi.", e);
        temizle();
        return false;
      }
    },
  };
}
