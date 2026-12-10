// `riemannIntegral` sahnesi (12. sınıf, Belirli İntegral ve Riemann Toplamı): f(x) = x² altında [0, 3] sağ Riemann toplamı.
// Swift: FizikKit/.../Animations/RiemannIntegral.swift (model) + Views/Animations/RiemannIntegralView.swift (çizim).
// Swift'ten ayrım: eksen tik etiketleri (x: 1, 2, 3; y: 3, 6, 9) ve seyrek ızgara (Mac bulguları, madde 1).
import { sayiTR, alfaRenk } from "../anim/cizim.js";
import { R, zemin, baslik, standartKart, harita, eksenOku, cizgi, izgaraEtiket, tikler, saydam } from "./_matematik.js";

// ---------- Model (RiemannIntegral.swift) ----------
const ALT = 0, UST = 3, TAM_ALAN = 9;
const f = (x) => x * x;
function sagToplam(n, a = ALT, b = UST) {
  if (!(n > 0 && b > a)) return 0;
  const dx = (b - a) / n; let s = 0;
  for (let i = 1; i <= n; i++) s += f(a + i * dx) * dx;
  return s;
}
function solToplam(n, a = ALT, b = UST) {
  if (!(n > 0 && b > a)) return 0;
  const dx = (b - a) / n; let s = 0;
  for (let i = 0; i < n; i++) s += f(a + i * dx) * dx;
  return s;
}

function durum(kare) {
  const kurulum = kare.ilerleme("setup"), kaba = kare.ilerleme("coarse"), ince = kare.ilerleme("refine"), tam = kare.ilerleme("exact");
  let n;
  if (tam > 0) n = 24;
  else if (ince > 0) n = ince < 0.34 ? 6 : ince < 0.67 ? 12 : 24;
  else if (kaba > 0) n = 3;
  else n = 0;
  return { kurulum, n, toplam: n > 0 ? sagToplam(n) : 0, tamVurgu: tam };
}

// ---------- Çizim (RiemannIntegralView.swift) ----------
export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  zemin(ctx, w, h);
  baslik(ctx, d.n === 0 ? "f(x) = x²  ·  [0, 3] aralığı"
    : `n = ${d.n}  ·  Riemann toplamı = ${sayiTR(d.toplam, 2)}  (Gerçek = 9)`);
  const c = standartKart(ctx, w, h);
  const plot = { x: c.x + 42, y: c.y + 20, w: c.w - 84, h: c.h - 50 };
  const m = harita(plot, -0.2, 3.3, -0.5, 10);

  saydam(ctx, d.kurulum, () => {
    izgaraEtiket(ctx, m, tikler([1, 2, 3]), tikler([3, 6, 9]));
    eksenOku(ctx, m.p(-0.2, 0), m.p(3.3, 0));
    eksenOku(ctx, m.p(0, -0.5), m.p(0, 10));

    if (d.n > 0) {
      const dx = 3 / d.n;
      for (let i = 1; i <= d.n; i++) {
        const xR = i * dx, xL = xR - dx;
        const [tx, ty] = m.p(xL, f(xR)), [bx, by] = m.p(xR, 0);
        ctx.fillStyle = alfaRenk(R.dogru, 0.24); ctx.fillRect(tx, ty, bx - tx, by - ty);
        ctx.strokeStyle = R.dogru; ctx.lineWidth = 1.5; ctx.lineJoin = "miter"; ctx.strokeRect(tx, ty, bx - tx, by - ty);
      }
    }
    const egri = [];
    for (let i = 0; i <= 80; i++) { const x = 3.05 * i / 80; egri.push(m.p(x, f(x))); }
    cizgi(ctx, egri, R.hiz, 4);
  });
}

export const model = { f, sagToplam, solToplam, durum, TAM_ALAN };
