// `applianceEnergy` (10. sınıf İş, Enerji ve Güç; web'e özel, 2026-12-24): ütü 2000 W · 10 dk, televizyon 100 W · 120 dk.
import { TC, saydam, evre, kalem, sinirla } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
export const fazlar = [{ name: "sure", duration: 9 }, { name: "sonuc", duration: 6 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), t = f === "sure" ? 120 * sinirla(p / 0.85) : 120, u = Math.min(t, 10); arka(ctx, w, h, kare, ortam);
  const ac = t < 10; kalem(ctx, [[50, 120], [58, 88], [110, 80], [146, 120], [50, 120]], TC.ivme, 2.8); kalem(ctx, [[70, 84], [76, 64], [112, 62], [114, 80]], TC.ivme, 2.6); if (ac) for (const k of [70, 95, 120]) kalem(ctx, [[k, 128], [k + 4, 136], [k, 144]], TC.ivme, 1.8); yazi(ctx, "Ütü: 2000 W", 98, 40, { hiza: "center", renk: TC.ivme, ag: 700 }); yazi(ctx, ac ? "çalışıyor" : "10 dk, kapandı", 98, 160, { hiza: "center", boyut: 16, renk: TC.soluk });
  kutucuk(ctx, 230, 66, 92, 58, TC.hiz, 0.35); kalem(ctx, [[276, 124], [276, 136]], TC.hiz, 2.4); kalem(ctx, [[256, 137], [296, 137]], TC.hiz, 2.4); yazi(ctx, "Televizyon: 100 W", 276, 40, { hiza: "center", renk: TC.hiz, ag: 700 }); yazi(ctx, t < 120 ? "çalışıyor" : "120 dk", 276, 160, { hiza: "center", boyut: 16, renk: TC.soluk });
  const A = grafik(ctx, { x: 66, y: 212, w: 270, h: 130 }, { x: [0, 120], y: [0, 1350], xs: [10, 60, 120], ys: [600, 1200], yAd: "*W* (kJ)", xAd: "*t* (dk)" }); A.cizgi([[0, 0], [Math.max(u, 0.1), 120 * u]], TC.ivme); if (t > 10) A.cizgi([[10, 1200], [t, 1200]], TC.ivme, 1.8, { kesik: [6, 5] }); A.cizgi([[0, 0], [Math.max(t, 0.1), 6 * t]], TC.hiz); A.nokta(t, 6 * t, TC.hiz);
  const s = (g, m, y, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 362, y, { renk, ag: 700 })); s(1, `Süre: ${ond(t)} dk`, 80); s(1, `Ütü: ${ond(120 * u)} kJ`, 120, TC.ivme); s(1, `Televizyon: ${ond(6 * t)} kJ`, 150, TC.hiz); if (f === "sonuc") { s(e(0, 0.15), "2000 W · 600 s", 212, TC.ivme); s(e(0, 0.15), "= 1 200 000 J", 238, TC.ivme); s(e(0.3, 0.45), "100 W · 7200 s", 278, TC.hiz); s(e(0.3, 0.45), "= 720 000 J", 304, TC.hiz); s(e(0.6, 0.75), "Süre de önemli", 344); }
}
