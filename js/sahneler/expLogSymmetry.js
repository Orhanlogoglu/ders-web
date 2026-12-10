// `expLogSymmetry` sahnesi (11. sınıf, Üstel ve Logaritmik Fonksiyonlar): y = 2ˣ, simetri ekseni y = x, yansıma ile y = log₂ x.
// Swift: FizikKit/.../Animations/ExpLogSymmetry.swift (model) + Views/Animations/ExpLogSymmetryView.swift (çizim).
// Swift'ten ayrımlar: eksen tik etiketleri (1, 2, 4) + seyrek ızgara; (0;1), (1;2), (2;4) anahtar noktaları ve yansımaları
// çizilir (Swift'te noktalar yalnızca açıklamada geçer); koordinatlar ızgara etiketlerinden okunur (binme yok).
import { yumusat } from "../anim/cizim.js";
import { R, zemin, baslik, standartKart, harita, eksenOku, daire, cizgi, izgaraEtiket, tikler } from "./_matematik.js";

// ---------- Model (ExpLogSymmetry.swift) ----------
const us2 = (x) => Math.pow(2, x);
const yansiyanNokta = (x, y, p) => { const t = Math.min(1, Math.max(0, p)); return [x + (y - x) * t, y + (x - y) * t]; };
const durum = (kare) => ({ us: kare.ilerleme("drawExp"), ayna: kare.ilerleme("mirrorLine"), yansima: kare.ilerleme("reflectLog") });

const ANAHTAR = [[0, 1], [1, 2], [2, 4]];

// ---------- Çizim (ExpLogSymmetryView.swift) ----------
export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  zemin(ctx, w, h);
  baslik(ctx, "y = 2ˣ  ↔  y = log₂ x  (simetri ekseni: y = x)");
  const c = standartKart(ctx, w, h);
  // Swift: kenar = min(kart.w − 76, kart.h − 48); alt etiket payı için biraz daha kısa ve yukarıda
  const kenar = Math.min(c.w - 76, c.h - 48 - 8);
  const plot = { x: c.x + c.w / 2 - kenar / 2, y: c.y + c.h / 2 - kenar / 2 - 8, w: kenar, h: kenar };
  const m = harita(plot, -2, 5, -2, 5);

  izgaraEtiket(ctx, m, tikler([1, 2, 4]), tikler([1, 2, 4]));
  eksenOku(ctx, m.p(-2, 0), m.p(5, 0));
  eksenOku(ctx, m.p(0, -2), m.p(0, 5));

  const ep = yumusat(d.us);
  if (ep > 0.02) {
    const maxX = -1.8 + 4.1 * ep, nk = [];
    for (let i = 0; i <= 60; i++) { const x = -1.8 + (maxX + 1.8) * i / 60; nk.push(m.p(x, us2(x))); }
    cizgi(ctx, nk, R.hiz, 4);
    for (const [x, y] of ANAHTAR) if (x <= maxX) daire(ctx, ...m.p(x, y), 6, R.hiz);
  }

  const mp = yumusat(d.ayna);
  if (mp > 0.02) cizgi(ctx, [m.p(-1.8, -1.8), m.p(-1.8 + 6.6 * mp, -1.8 + 6.6 * mp)], R.ikincil, 2.5, { kesik: [8, 6], uc: "butt" });

  const rp = yumusat(d.yansima);
  if (rp > 0.02) {
    const nk = [];
    for (let i = 0; i <= 60; i++) { const x = -1.8 + 4.1 * i / 60; nk.push(m.p(...yansiyanNokta(x, us2(x), rp))); }
    cizgi(ctx, nk, R.dogru, 4);
    for (const [x, y] of ANAHTAR) daire(ctx, ...m.p(...yansiyanNokta(x, y, rp)), 6, R.dogru);
  }
}

export const model = { us2, yansiyanNokta, durum };
