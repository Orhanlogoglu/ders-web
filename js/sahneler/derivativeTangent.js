// `derivativeTangent` sahnesi (12. sınıf, Türev ve Teğet Eğimi): f(x) = x² üzerinde P(1, 1) ve Q(1 + h, (1 + h)²); h → 0.
// Swift: FizikKit/.../Animations/DerivativeTangent.swift (model) + Views/Animations/DerivativeTangentView.swift (çizim).
// Swift'ten ayrımlar: eksen tik etiketleri (x: 1, 2, 3; y: 2, 4, 6, 8) + seyrek ızgara; P noktasının koordinat etiketi (P(1; 1)).
import { sayiTR, etiket } from "../anim/cizim.js";
import { R, zemin, baslik, standartKart, harita, eksenOku, daire, cizgi, izgaraEtiket, tikler, saydam } from "./_matematik.js";

// ---------- Model (DerivativeTangent.swift) ----------
const X0 = 1;
const f = (x) => x * x;
const kesenEgim = (x0, h) => (Math.abs(h) > 1e-9 ? (f(x0 + h) - f(x0)) / h : 2 * x0);

function durum(kare) {
  const kurulum = kare.ilerleme("setup"), yaklas = kare.ilerleme("approach"), teget = kare.ilerleme("tangent");
  const h = Math.max(0, 2 * (1 - yaklas));
  return { kurulum, h, egim: kesenEgim(X0, h), tegetVurgu: teget };
}

// ---------- Çizim (DerivativeTangentView.swift) ----------
export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  const tegetMi = d.h < 0.05;
  zemin(ctx, w, h);
  baslik(ctx, tegetMi ? "h → 0  ·  Teğet eğimi: f'(1) = 2,00"
    : `h = ${sayiTR(d.h, 2)}  ·  Kesen eğimi = ${sayiTR(d.egim, 2)}`, tegetMi ? R.dogru : R.yanlis);
  const c = standartKart(ctx, w, h);
  const plot = { x: c.x + 42, y: c.y + 20, w: c.w - 84, h: c.h - 50 };
  const m = harita(plot, -0.5, 3.6, -0.5, 10);

  saydam(ctx, d.kurulum, () => {
    izgaraEtiket(ctx, m, tikler([1, 2, 3]), tikler([2, 4, 6, 8]));
    eksenOku(ctx, m.p(-0.5, 0), m.p(3.6, 0));
    eksenOku(ctx, m.p(0, -0.5), m.p(0, 10));

    const egri = [];
    for (let i = 0; i <= 80; i++) { const x = 3.15 * i / 80; egri.push(m.p(x, f(x))); }
    cizgi(ctx, egri, R.hiz, 4);

    const e = d.egim, kes = (x) => Math.max(-0.4, Math.min(9.8, 1 + e * (x - 1)));
    cizgi(ctx, [m.p(0, kes(0)), m.p(3.2, kes(3.2))], tegetMi ? R.dogru : R.yanlis, 3.5);

    const [px, py] = m.p(1, 1);
    daire(ctx, px, py, 6.5, R.dogru);
    if (!tegetMi) { const qx = 1 + d.h; daire(ctx, ...m.p(qx, f(qx)), 6.5, R.yanlis); }
    // P etiketi: noktanın sol üstünde (eğri, kesen ve eksenlerden uzak)
    etiket(ctx, "P(1; 1)", px - 52, py - 34, { renk: R.dogru, sinirW: w });
  });
}

export const model = { f, kesenEgim, durum };
