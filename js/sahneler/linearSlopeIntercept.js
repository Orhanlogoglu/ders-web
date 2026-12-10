// `linearSlopeIntercept` sahnesi (9. sınıf, Doğrusal Fonksiyonlar): f(x) = m·x + b; y-kesimi ötelenir, eğim 1 → 2 → −1.
// Swift: FizikKit/.../Animations/LinearSlopeIntercept.swift (model) + Views/Animations/LinearSlopeInterceptView.swift (çizim).
// Swift'ten ayrımlar: eksen tik etiketleri + seyrek ızgara; "b = …" etiketi doğrunun üstüne binmesin diye y eksenine yakın,
// doğrunun bulunmadığı tarafa (eğim > 0: sol üst, eğim < 0: sol alt; eğim ≈ 0 iken sönük) alındı; x-kesimi (sıfır noktası) etiketi eklendi.
import { sayiTR, etiket, pencere } from "../anim/cizim.js";
import { R, zemin, baslik, kart, harita, eksenOku, daire, cizgi, izgaraEtiket, tikler, saydam, PAD } from "./_matematik.js";

// ---------- Model (LinearSlopeIntercept.swift) ----------
const deger = (x, m, b) => m * x + b;
const xKesim = (m, b) => (Math.abs(m) > 1e-9 ? -b / m : null);

function durum(kare) {
  const kurulum = kare.ilerleme("setup"), kayma = kare.ilerleme("shiftIntercept"), tarama = kare.ilerleme("sweepSlope");
  const b = 2 * kayma;
  let m;
  if (tarama <= 0) m = 1;
  else if (tarama < 0.45) m = 1 + tarama / 0.45;
  else m = 2 - 3 * ((tarama - 0.45) / 0.55);
  return { kurulum, m, b, xSifir: xKesim(m, b), tarama };
}

// ---------- Çizim (LinearSlopeInterceptView.swift) ----------
export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  zemin(ctx, w, h);
  baslik(ctx, `f(x) = ${sayiTR(d.m, 1)}·x + ${sayiTR(d.b, 1)}`, R.hiz);
  const c = { x: PAD, y: 44, w: w - 2 * PAD, h: h - 56 }; // Swift: bu sahnede kart yüksekliği h − 56
  kart(ctx, c.x, c.y, c.w, c.h);
  const plot = { x: c.x + 40, y: c.y + 20, w: c.w - 80, h: c.h - 52 };
  const m = harita(plot, -4.5, 4.5, -4.5, 5.5);

  saydam(ctx, d.kurulum, () => {
    izgaraEtiket(ctx, m, tikler([-4, -2, 2, 4]), tikler([-4, -2, 2, 4]));
    eksenOku(ctx, m.p(-4.5, 0), m.p(4.5, 0));
    eksenOku(ctx, m.p(0, -4.5), m.p(0, 5.5));

    cizgi(ctx, [m.p(-4, -4), m.p(4.5, 4.5)], "rgba(125,133,143,0.6)", 2, { kesik: [6, 5], uc: "butt" });

    const dogru = [];
    for (let i = 0; i <= 80; i++) {
      const x = -4.2 + 8.4 * i / 80, y = deger(x, d.m, d.b);
      if (y >= -4.4 && y <= 5.4) dogru.push(m.p(x, y));
    }
    cizgi(ctx, dogru, R.hiz, 4);

    const [yx, yy] = m.p(0, d.b);
    daire(ctx, yx, yy, 6.5, R.yanlis);
    const yon = d.m >= 0 ? -1 : 1; // −1: yukarı
    etiket(ctx, `b = ${sayiTR(d.b, 1)}`, yx - 56, yy + yon * 34, { renk: R.yanlis, opaklik: pencere(Math.abs(d.m), 0.15, 0.4), sinirW: w });

    if (d.xSifir != null && d.xSifir >= -4.2 && d.xSifir <= 4.2) {
      const [zx, zy] = m.p(d.xSifir, 0);
      daire(ctx, zx, zy, 6.5, R.dogru);
      // x-kesimi etiketi: eksenin altında, doğrunun bulunmadığı yanda (eğim > 0: sağ, eğim < 0: sol)
      const yan = d.m >= 0 ? 1 : -1;
      etiket(ctx, `(${sayiTR(d.xSifir, 1)}; 0)`, zx + yan * 52, zy + 32, { renk: R.dogru, opaklik: pencere(d.b, 0.1, 0.4), sinirW: w });
    }
  });
}

export const model = { deger, xKesim, durum };
