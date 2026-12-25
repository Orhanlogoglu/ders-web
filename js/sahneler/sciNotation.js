// `sciNotation` (Matematik, 9. sınıf Sayılar: bilimsel gösterim; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey, etiket } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { m, satir } from "./_guvenlik.js";
import { PI2, YESIL, MOR, daire } from "./_gok.js";
import { gen, yz, kes, us, dogru, uc, aralik, bolge } from "./_mat.js";
export const fazlar = [{ name: "buyuk", duration: 8 }, { name: "kucuk", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const B = f === "buyuk", d = B ? "149600000" : "00000001", n = d.length, dx = 36, x0 = B ? 70 : 88, k = e(0.15, 0.7), adet = B ? 8 : 7, bas = B ? n : 1, yon = B ? -1 : 1, kac = Math.min(adet, Math.floor(k * adet + 1e-6)), yer = bas + yon * k * adet;
  m(ctx, 1, B ? "Dünya – Güneş uzaklığı (km)" : "Bir virüsün çapı (m)", 292, 96, TC.soluk, "center", 20);
  for (let i = 0; i < n; i++) { const on = k > 0.99 && (B ? i > 3 : i < 7); yz(ctx, on ? 0.35 : 1, d[i], x0 + dx * i, 190, on ? TC.soluk : TC.cizgi, 38); }
  for (let j = 0; j < adet; j++) { const u = sinirla(k * adet - j); if (u <= 0) break; const s = x0 + dx * (bas + yon * j) - dx / 2, L = Array.from({ length: 13 }, (_, i) => [s + (yon * dx * i * u) / 12, 212 + 22 * Math.sin((Math.PI * i * u) / 12)]); kalem(ctx, L, TC.konum, 2.4); m(ctx, u, String(j + 1), s + (yon * dx) / 2, 248, TC.konum, "center", 15); }
  disk(ctx, x0 + dx * yer - dx / 2, 208, 5.5, TC.kuvvet);
  const a = e(0.72, 0.85); yz(ctx, a, B ? "1,496 · 10⁸ km" : "1 · 10⁻⁷ m", 292, 300, TC.konum, 34);
  m(ctx, a, B ? "Virgül 8 basamak sola: üs +8" : "Virgül 7 basamak sağa: üs −7", 292, 346, TC.cizgi, "center", 19);
}
