// Tahta kalemi (iPad: DrawingLayer): slaytın ya da sorunun üstüne çizim. Mouse, dokunma ve kalem
// (Pointer Events) aynı çalışır. Slayt ya da soru değişince çizim silinir; kalem açık kalır.
// Araçlar: beş renk (iPad'deki kalem renkleri), silgi (çizgiyi siler), geri al, hepsini sil.
import { simge } from "./simgeler/simgeler.js";

const MUREKKEP = [
  { ad: "Siyah kalem", renk: "--yazi" },
  { ad: "Mavi kalem", renk: "--vurgu" },
  { ad: "Kırmızı kalem", renk: "--kuvvet" },
  { ad: "Turuncu kalem", renk: "--uyari" },
  { ad: "Yeşil kalem", renk: "--dogru" },
];
const SILGI = 16;       // px: silginin yarıçapı
const KALINLIK = 4;     // px

let acik = false;       // kalem düğmesi slaytlar arasında açık kalır
let arac = 1;           // 0..4 renk, -1 silgi (mavi kalem varsayılan)

/** `kok` = `.sunum`; `sahne` = `.sahne`; düğme `[data-islem="kalem"]`. */
export function kalemKur(kok) {
  const dugme = kok.querySelector('[data-islem="kalem"]');
  const sahne = kok.querySelector(".sahne");
  if (!dugme || !sahne) return;
  kok.style.position = "relative";

  const kat = document.createElement("div");
  kat.className = "kalem-kat";
  kat.hidden = true;
  kat.innerHTML = `<canvas class="kalem-tuval" aria-label="Tahtaya çizim"></canvas>
    <div class="kalem-bar" role="toolbar" aria-label="Kalem araçları">
      ${MUREKKEP.map((m, i) => `<button class="kalem-renk" data-arac="${i}" style="--k:var(${m.renk})" aria-label="${m.ad}"></button>`).join("")}
      <button class="kalem-arac" data-arac="-1" aria-label="Silgi">${simge("eraser")}</button>
      <button class="kalem-arac" data-islem="geri" aria-label="Geri al">${simge("arrow.uturn.backward")}</button>
      <button class="kalem-arac" data-islem="sil" aria-label="Hepsini sil">${simge("trash")}</button>
    </div>`;
  kok.appendChild(kat);
  const tuval = kat.querySelector("canvas"), bar = kat.querySelector(".kalem-bar");
  const ctx = tuval.getContext("2d");

  let cizgiler = [];     // her çizgi: { renk, nokta: [{x, y, w}] } (CSS pikseli)
  let gecmis = [];       // geri al için önceki durumlar
  let simdiki = null;    // çizilmekte olan çizgi
  let silgiIz = false;   // silgi basılı mı

  const renkOku = (v) => getComputedStyle(kok).getPropertyValue(v).trim() || "#0066E6";

  function yerles() {
    const k = kok.getBoundingClientRect(), s = sahne.getBoundingClientRect();
    Object.assign(kat.style, { left: `${s.left - k.left}px`, top: `${s.top - k.top}px`, width: `${s.width}px`, height: `${s.height}px` });
    const oran = window.devicePixelRatio || 1;
    tuval.width = Math.max(1, Math.round(s.width * oran)); tuval.height = Math.max(1, Math.round(s.height * oran));
    tuval.style.width = `${s.width}px`; tuval.style.height = `${s.height}px`;
    ciz();
  }

  function ciz() {
    const oran = window.devicePixelRatio || 1;
    ctx.setTransform(oran, 0, 0, oran, 0, 0);
    ctx.clearRect(0, 0, tuval.width, tuval.height);
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    for (const c of simdiki ? [...cizgiler, simdiki] : cizgiler) {
      const n = c.nokta;
      ctx.strokeStyle = c.renk;
      if (n.length === 1) { ctx.fillStyle = c.renk; ctx.beginPath(); ctx.arc(n[0].x, n[0].y, n[0].w / 2, 0, 7); ctx.fill(); continue; }
      for (let i = 1; i < n.length; i++) {
        const a = n[i - 1], b = n[i], o = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        ctx.lineWidth = (a.w + b.w) / 2;
        ctx.beginPath();
        if (i === 1) ctx.moveTo(a.x, a.y); else ctx.moveTo((n[i - 2].x + a.x) / 2, (n[i - 2].y + a.y) / 2);
        ctx.quadraticCurveTo(a.x, a.y, o.x, o.y);
        ctx.stroke();
      }
      const son = n[n.length - 1], onceki = n[n.length - 2];
      ctx.lineWidth = son.w; ctx.beginPath();
      ctx.moveTo((onceki.x + son.x) / 2, (onceki.y + son.y) / 2); ctx.lineTo(son.x, son.y); ctx.stroke();
    }
  }

  const yer = (e) => { const r = tuval.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const kalinlik = (e) => (e.pointerType === "pen" && e.pressure > 0 ? KALINLIK * (0.6 + e.pressure * 1.2) : KALINLIK);
  const kaydet = () => { gecmis.push(cizgiler.map((c) => c)); if (gecmis.length > 100) gecmis.shift(); };

  function sil(p) {
    const kalan = cizgiler.filter((c) => !c.nokta.some((n) => Math.hypot(n.x - p.x, n.y - p.y) < SILGI + n.w / 2));
    if (kalan.length === cizgiler.length) return;
    if (!silgiIz) { kaydet(); silgiIz = true; }
    cizgiler = kalan; ciz();
  }

  tuval.addEventListener("pointerdown", (e) => {
    if (e.button > 0) return;                       // yalnız ana tuş / dokunma / kalem
    tuval.setPointerCapture(e.pointerId); e.preventDefault();
    const p = yer(e);
    if (arac < 0) { silgiIz = false; sil(p); return; }
    simdiki = { renk: renkOku(MUREKKEP[arac].renk), nokta: [{ ...p, w: kalinlik(e) }] };
    ciz();
  });
  tuval.addEventListener("pointermove", (e) => {
    const olaylar = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const o of olaylar.length ? olaylar : [e]) {
      const p = yer(o);
      if (arac < 0) { if (e.buttons) sil(p); }
      else if (simdiki) simdiki.nokta.push({ ...p, w: kalinlik(o) });
    }
    if (simdiki) ciz();
  });
  const bitir = () => {
    if (simdiki) { kaydet(); cizgiler = [...cizgiler, simdiki]; simdiki = null; ciz(); }
    silgiIz = false; guncelleAraclar();
  };
  tuval.addEventListener("pointerup", bitir);
  tuval.addEventListener("pointercancel", bitir);
  tuval.addEventListener("contextmenu", (e) => e.preventDefault());

  function guncelleAraclar() {
    bar.querySelectorAll("[data-arac]").forEach((b) => b.classList.toggle("secili", +b.dataset.arac === arac));
    bar.querySelector('[data-islem="geri"]').disabled = gecmis.length === 0;
    bar.querySelector('[data-islem="sil"]').disabled = cizgiler.length === 0;
  }
  bar.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.arac !== undefined) arac = +b.dataset.arac;
    else if (b.dataset.islem === "geri" && gecmis.length) cizgiler = gecmis.pop();
    else if (b.dataset.islem === "sil" && cizgiler.length) { kaydet(); cizgiler = []; }
    ciz(); guncelleAraclar();
  });

  function ayarla(a) {
    acik = a;
    kat.hidden = !a;
    dugme.setAttribute("aria-pressed", String(a));
    dugme.classList.toggle("secili", a);
    if (a) yerles();
  }
  dugme.addEventListener("click", () => ayarla(!acik));
  new ResizeObserver(() => { if (acik) yerles(); }).observe(sahne);
  window.addEventListener("resize", () => { if (acik) yerles(); });
  ayarla(acik); guncelleAraclar();
}
