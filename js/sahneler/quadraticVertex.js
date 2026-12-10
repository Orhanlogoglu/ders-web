// `quadraticVertex` sahnesi (10. sınıf, Karesel Fonksiyon): tepe noktası ötelenir, baş katsayı işaret değiştirir.
// Swift: FizikKit/.../Animations/QuadraticVertex.swift (model) + Views/Animations/QuadraticVertexView.swift (çizim).
// Swift'ten ayrımlar: eksen tik etiketleri + seyrek ızgara, tepe noktası koordinat etiketi (Mac bulguları, madde 1).
import { yumusat, sayiTR, etiket, pencere } from "../anim/cizim.js";
import { R, PAD, zemin, baslik, standartKart, harita, eksenOku, daire, cizgi, izgaraEtiket, tikler, saydam } from "./_matematik.js";

// ---------- Model (QuadraticVertex.swift) ----------
const deger = (x, a, r, k) => { const dx = x - r; return a * dx * dx + k; };

function durum(kare) {
  const kurulum = kare.ilerleme("setup"), kayma = kare.ilerleme("shiftVertex"), cevir = kare.ilerleme("flipA");
  return { kurulum, a: 1 - 2 * cevir, r: 2 * kayma, k: -1 * kayma, kayma };
}

// ---------- Çizim (QuadraticVertexView.swift) ----------
export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  zemin(ctx, w, h);
  baslik(ctx, `a = ${sayiTR(d.a, 1)}  ·  Tepe T(${sayiTR(d.r, 1)}; ${sayiTR(d.k, 1)})`);
  const c = standartKart(ctx, w, h);
  const plot = { x: c.x + 38, y: c.y + 20, w: c.w - 76, h: c.h - 50 };
  const m = harita(plot, -3.5, 5.5, -4.5, 5.5);

  saydam(ctx, d.kurulum, () => {
    izgaraEtiket(ctx, m, tikler([-2, 2, 4]), tikler([-4, -2, 2, 4]));
    eksenOku(ctx, m.p(-3.5, 0), m.p(5.5, 0));
    eksenOku(ctx, m.p(0, -4.5), m.p(0, 5.5));

    // Referans: y = x² (kesikli)
    const ref = [];
    for (let i = 0; i <= 80; i++) { const x = -2.3 + 4.6 * i / 80, y = x * x; if (y <= 5.4) ref.push(m.p(x, y)); }
    cizgi(ctx, ref, "rgba(125,133,143,0.6)", 2, { kesik: [6, 5], uc: "butt" });

    const egri = [];
    for (let i = 0; i <= 120; i++) {
      const x = -3.4 + 8.8 * i / 120, y = deger(x, d.a, d.r, d.k);
      if (y >= -4.4 && y <= 5.4) egri.push(m.p(x, y)); // Swift: aralık dışı noktalar atlanır (tek yol)
    }
    cizgi(ctx, egri, R.hiz, 4);
    const [vx, vy] = m.p(d.r, d.k);
    daire(ctx, vx, vy, 6.5, R.yanlis);
    // Tepe etiketi: kayma bitmeye yakınken belirir; tepenin hemen altında (kollar yukarıda da aşağıda da etiketi kesmez).
    etiket(ctx, `T(${sayiTR(d.r, 1)}; ${sayiTR(d.k, 1)})`, vx, vy + 38, { renk: R.yanlis, opaklik: pencere(d.kayma, 0.7, 1), sinirW: w });
  });
}

export const model = { deger, durum };
