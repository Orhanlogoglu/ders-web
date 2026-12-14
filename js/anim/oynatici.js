// Animasyon slaytı oynatıcısı (AnimationSlide.swift). Her "ileri" bir adımı (evreyi) oynatır, açıklaması yanda belirir.
// Sahne modülü: web/js/sahneler/<sahne>.js, `export function ciz(ctx, w, h, kare, baslangic, ortam, alan)`.
//   kare.ilerleme(ad)  → evre ilerlemesi: bitmişse 1, oynuyorsa 0…1, gelmediyse 0
//   kare.basladi(ad)   → evre başladı mı (oynuyor ya da bitti)
//   kare.faz           → oynayan evrenin adı;  kare.gecen → oynayan evrenin başından beri saniye (evre bitince de artar)
//   kare.fazlar        → [{name, duration}];   kare.indeks → oynayan evrenin sırası;  kare.oynayanIlerleme → oynayan evrenin 0…1'i
//   alan (7. parametre) → slaytın alan rengi "#rrggbb" (Swift Theme.Palette.field)
//   ortam              → sahnenin kendi saati (saniye) ya da null ("hareketi azalt": sürekli titreşim yok)
import { kesifKur } from "./kesif.js";
import { satirIci, kac } from "../richtext.js";

export const AN_W = 585, AN_H = 395; // sahnelerin tasarım boyutu
const fazlarOnbellek = fetch(new URL("../sahneler/_fazlar.json", import.meta.url)).then((r) => r.json());
const azHareket = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function kareYap(fazlar, indeks, gecen) {
  const sure = fazlar[indeks]?.duration ?? 0;
  const ilerleme = sure > 0 ? Math.min(1, gecen / sure) : 1;
  const ad = (n) => fazlar.findIndex((f) => f.name === n);
  return {
    fazlar, indeks, gecen, faz: fazlar[indeks]?.name, oynayanIlerleme: ilerleme,
    ilerleme(n) { const i = ad(n); return i < 0 ? 0 : i < indeks ? 1 : i === indeks ? ilerleme : 0; },
    basladi(n) { const i = ad(n); return i >= 0 && i <= indeks; },
  };
}

export function animasyonHtml(s) {
  return `<div class="anim"><div class="anim-sahne"><canvas class="anim-tuval" width="${AN_W}" height="${AN_H}"></canvas></div>
    <div class="anim-yan"><ol class="anim-adimlar">${s.beats.map((b, i) => `<li data-i="${i}">${satirIci(b.caption)}</li>`).join("")}</ol>
    <div class="anim-denetim"><button class="dugme ikincil" data-an="geri">‹ Adım</button><button class="dugme" data-an="ileri">Adım ›</button>
    <button class="dugme ikincil" data-an="tekrar" title="Bu adımı yeniden oynat">↻</button></div></div></div>`;
}

export function animasyonBaglan(kok, s, bilgi = {}) {
  const tuval = kok.querySelector(".anim-tuval"), ctx = tuval.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  tuval.width = AN_W * dpr; tuval.height = AN_H * dpr;
  const adimlar = [...kok.querySelectorAll(".anim-adimlar li")];
  let hata = false, modul = null, fazlar = null, adim = 0, t0 = performance.now(), basla = performance.now(), ham = null;
  const fizik = bilgi.konuId?.startsWith("g9-fizik-bilimi-");
  const kesif = fizik ? kesifKur(kok,s.scene) : null;
  const az = azHareket();
  let ekSahne = null, kapali = false;
  function temizle() {
    kapali = true;
    cancelAnimationFrame(ham);
    ekSahne?.temizle();
    ekSahne = null;
  }

  const goster = () => adimlar.forEach((li, i) => { li.classList.toggle("simdi", i === adim); li.classList.toggle("gecti", i < adim); });
  const git = (i) => { kesif?.kapat(); adim = Math.max(0, Math.min(s.beats.length - 1, i)); t0 = performance.now(); goster(); };

  if (fizik) adimlar.forEach((li,i)=>{
    const b=document.createElement("button");
    b.className="fb-adim";
    b.append(...li.childNodes);
    b.onclick=()=>git(i);
    li.append(b);
  });
  const ciz = (simdi) => {
    if (kapali || !kok.isConnected) return temizle(); // slayt değişti
    if (modul && fazlar && (!kesif?.aktif || kesif.kirli)) {
      const f = fazlar.findIndex((x) => x.name === s.beats[adim].phase);
      const gecen = az ? 1e9 : (simdi - t0) / 1000;
      const kare = kareYap(fazlar, Math.max(0, f), Math.min(gecen, 1e6));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, AN_W, AN_H);
      ctx.save();
      if (!hata) try { if (kesif?.aktif) kesif.ciz(ctx,ekSahne,modul); else modul.ciz(ctx, AN_W, AN_H, kare, s.start ?? {}, az ? null : (simdi - basla) / 1000, bilgi.alan, ekSahne); }
      catch (e) { hata = true; console.error(`sahne ${s.scene}:`, e); } // ilk hatadan sonra durur
      ctx.restore(); // çizim durumu (kesik çizgi, saydamlık…) sahneler arasında sızmasın
    }
    ham = requestAnimationFrame(ciz);
  };

  Promise.all([import(`../sahneler/${s.scene}.js`), fazlarOnbellek]).then(([m, fz]) => {
    if (kapali || !kok.isConnected) return;
    if (m.ekSahneKur) {
      m.ekSahneKur(tuval,kesif ? {yenile:kesif.yenile} : undefined).then((sahne) => {
        if (kapali) sahne?.temizle();
        else { ekSahne = sahne; kesif?.yenile(); }
      }).catch((e) => console.warn("2B çizim kullanılacak.", e));
    }
    modul = m; fazlar = m.fazlar ?? fz[s.scene]?.phases ?? []; // yalnız-web sahne evrelerini kendi modülünde tanımlar (`export const fazlar`)
    goster(); ham = requestAnimationFrame(ciz);
  }).catch((e) => {
    console.error(e);
    kok.querySelector(".anim-sahne").innerHTML = `<div class="yer-tutucu-kutu"><strong>Bu animasyon henüz web sürümünde yok</strong><span>iPad uygulamasında görülebilir (sahne: ${kac(s.scene)}).</span></div>`;
  });

  kok.querySelector('[data-an="ileri"]').addEventListener("click", () => git(adim + 1));
  kok.querySelector('[data-an="geri"]').addEventListener("click", () => git(adim - 1));
  kok.querySelector('[data-an="tekrar"]').addEventListener("click", () => git(adim));
  goster();
  // Konu sayfası: ileri/geri önce adımlara gider; son adımdan sonra slayt değişir.
  return {
    ileri() { if (kesif?.aktif) { kesif.kapat(); return true; } if (adim < s.beats.length - 1) { git(adim + 1); return true; } return false; },
    geri() { if (kesif?.aktif) { kesif.kapat(); return true; } if (adim > 0) { git(adim - 1); return true; } return false; },
    temizle,
  };
}
