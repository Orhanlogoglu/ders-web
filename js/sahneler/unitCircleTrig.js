// `unitCircleTrig` sahnesi (10–11. sınıf, Birim Çember ve Trigonometri): solda birim çember, sağda canlı sin θ dalgası.
// Swift: FizikKit/.../Animations/UnitCircleTrig.swift (model) + Views/Animations/UnitCircleTrigView.swift (çizim).
// Swift'ten ayrımlar: (1) çember eksenleri ve 1 / −1 etiketleri, dalga eksenlerinde 90°…360° ve 1 / −1 tik etiketleri;
// (2) dalga ekseni oku 400°'ye uzatıldı, böylece 360°'deki kırmızı nokta ok ucuna binmez (Mac bulguları, madde 3).
import { R, zemin, baslik, standartKart, harita, eksenOku, daire, cizgi, saydam, tikler, izgaraEtiket } from "./_matematik.js";
import { sayiTR, yazi } from "../anim/cizim.js";

// ---------- Model (UnitCircleTrig.swift) ----------
const koordinat = (derece) => { const r = derece * Math.PI / 180; return { cos: Math.cos(r), sin: Math.sin(r) }; };

function durum(kare) {
  const kurulum = kare.ilerleme("setup"), q1 = kare.ilerleme("firstQuadrant"), tam = kare.ilerleme("fullCircle");
  const derece = tam > 0 ? 90 + 270 * tam : 90 * q1;
  const k = koordinat(derece);
  return { kurulum, derece, cos: k.cos, sin: k.sin };
}

// ---------- Çizim (UnitCircleTrigView.swift) ----------
export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  zemin(ctx, w, h);
  baslik(ctx, `θ = ${sayiTR(d.derece, 0)}°  ·  cos = ${sayiTR(d.cos, 2)}  ·  sin = ${sayiTR(d.sin, 2)}`);
  const c = standartKart(ctx, w, h);

  saydam(ctx, d.kurulum, () => {
    const yaricap = Math.min(c.h * 0.36, c.w * 0.19);
    const cx = c.x + yaricap + 36, cy = c.y + c.h / 2;
    // Çember eksenleri (ince) ve 1 / −1 etiketleri
    const ince = "rgba(91,100,112,0.5)";
    cizgi(ctx, [[cx - yaricap - 8, cy], [cx + yaricap + 8, cy]], ince, 1, { uc: "butt" });
    cizgi(ctx, [[cx, cy - yaricap - 8], [cx, cy + yaricap + 8]], ince, 1, { uc: "butt" });
    const e = { boyut: 20, renk: R.ikincil, hiza: "center", taban: "middle" };
    yazi(ctx, "1", cx + yaricap + 18, cy - 14, e); yazi(ctx, "−1", cx - yaricap - 20, cy - 14, e);
    yazi(ctx, "1", cx + 16, cy - yaricap - 16, e); yazi(ctx, "−1", cx + 20, cy + yaricap + 16, e);

    ctx.beginPath(); ctx.arc(cx, cy, yaricap, 0, Math.PI * 2);
    ctx.strokeStyle = R.mürekkep; ctx.lineWidth = 2.5; ctx.stroke();

    const px = cx + yaricap * d.cos, py = cy - yaricap * d.sin;
    cizgi(ctx, [[cx, cy], [px, cy]], R.hiz, 4);
    cizgi(ctx, [[px, cy], [px, py]], R.yanlis, 4);
    cizgi(ctx, [[cx, cy], [px, py]], R.mürekkep, 2.5, { uc: "butt" });
    daire(ctx, px, py, 6, R.yanlis);

    // Dalga
    const solX = cx + yaricap + 50; // Swift: 36; çember "1" etiketi dalganın "1" etiketine karışmasın diye 50
    const plot = { x: solX, y: cy - yaricap, w: Math.max(c.x + c.w - solX - 24, 60), h: 2 * yaricap };
    const m = harita(plot, 0, 400, -1.1, 1.1);
    izgaraEtiket(ctx, m, tikler([90, 180, 270, 360], (v) => v + "°"), tikler([1, -1], (v) => (v < 0 ? "−1" : "1")));
    eksenOku(ctx, m.p(0, 0), m.p(400, 0));

    if (d.derece > 1) {
      const adim = Math.max(2, Math.floor(d.derece / 3)), nk = [];
      for (let i = 0; i <= adim; i++) { const g = d.derece * i / adim; nk.push(m.p(g, koordinat(g).sin)); }
      cizgi(ctx, nk, R.yanlis, 3.5);
      daire(ctx, ...m.p(d.derece, d.sin), 5.5, R.yanlis);
    }
  });
}

export const model = { koordinat, durum };
