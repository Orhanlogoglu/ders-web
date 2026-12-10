// `probabilityLawOfLarge` sahnesi (9. sınıf, Veriden Olasılığa): deneme sayısı arttıkça yazı oranı 0,5'e yaklaşır.
// Swift: FizikKit/.../Animations/ProbabilityLawOfLarge.swift (model) + Views/Animations/ProbabilityLawOfLargeView.swift (çizim).
// Swift'ten ayrım: x ekseninde deneme sayısı tik etiketleri (5/10/20/25/50 adımlı seyrek) + seyrek ızgara, y ekseninde 0.
import { sayiTR, yazi } from "../anim/cizim.js";
import { R, zemin, baslik, standartKart, harita, eksenOku, daire, cizgi, izgaraEtiket, tikler, saydam } from "./_matematik.js";

// ---------- Model (ProbabilityLawOfLarge.swift) ----------
const TEORIK = 0.5, EN_COK_DENEME = 200;
const M64 = (1n << 64n) - 1n;

/** Deterministik yarı-rastgele para atışı (1 = Yazı): Swift'teki UInt64 doğrusal eşleşik üreteç (BigInt, 64 bit sarmal). */
function sonuclar(adet) {
  if (adet <= 0) return [];
  let x = 0x5DEECE66Dn; const dizi = [];
  for (let i = 0; i < adet; i++) {
    x = (x * 6364136223846793005n + 1442695040888963407n) & M64;
    dizi.push(Number((x >> 33n) & 1n));
  }
  return dizi;
}
const TUM = sonuclar(EN_COK_DENEME); // ilk n atış = TUM.slice(0, n) (üreteç ardışık)

function birikimliSiklik(adet) {
  let yazi = 0; const f = [];
  for (let i = 0; i < adet; i++) { yazi += TUM[i]; f.push(yazi / (i + 1)); }
  return f;
}

function durum(kare) {
  const kurulum = kare.ilerleme("setup"), az = kare.ilerleme("fewTrials"), cok = kare.ilerleme("manyTrials");
  let n;
  if (cok > 0) n = 20 + Math.round((EN_COK_DENEME - 20) * cok);
  else if (az > 0) n = Math.max(1, Math.round(20 * az));
  else n = 0;
  const yaziSayisi = TUM.slice(0, n).reduce((a, b) => a + b, 0);
  return { kurulum, n, yaziSayisi, deneysel: n > 0 ? yaziSayisi / n : 0, seri: birikimliSiklik(n) };
}

// ---------- Çizim (ProbabilityLawOfLargeView.swift) ----------
/** x ekseni tik adımı: en çok ~5 etiket. */
const tikAdimi = (enCok) => [5, 10, 20, 25, 50, 100].find((s) => enCok / s <= 5) ?? 100;

export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  zemin(ctx, w, h);
  baslik(ctx, `Deneme: ${d.n}  ·  Deneysel: ${sayiTR(d.deneysel, 2)}  ·  Teorik: 0,50`);
  const c = standartKart(ctx, w, h);
  const plot = { x: c.x + 56, y: c.y + 24, w: Math.max(c.w - 80, 40), h: Math.max(c.h - 56, 40) };
  const enCokX = Math.max(20, d.n);
  const m = harita(plot, 0, enCokX, 0, 1);

  saydam(ctx, d.kurulum, () => {
    const adim = tikAdimi(enCokX), xs = [];
    for (let v = adim; v <= enCokX; v += adim) xs.push(v);
    izgaraEtiket(ctx, m, tikler(xs, String), [{ v: 0, e: "0" }, { v: 1, e: "1" }]);
    eksenOku(ctx, [plot.x, plot.y + plot.h], [plot.x + plot.w, plot.y + plot.h]);
    eksenOku(ctx, [plot.x, plot.y + plot.h], [plot.x, plot.y]);

    cizgi(ctx, [m.p(0, TEORIK), m.p(enCokX, TEORIK)], R.yanlis, 2.5, { kesik: [8, 6], uc: "butt" });
    yazi(ctx, "0,5", plot.x - 8, m.y(TEORIK), { kalin: true, renk: R.yanlis, hiza: "right", taban: "middle" });

    if (d.seri.length >= 2) {
      cizgi(ctx, d.seri.map((v, i) => m.p(i + 1, v)), R.hiz, 3.5);
      daire(ctx, ...m.p(d.seri.length, d.seri[d.seri.length - 1]), 5.5, R.hiz);
    }
  });
}

export const model = { sonuclar, birikimliSiklik, durum };
