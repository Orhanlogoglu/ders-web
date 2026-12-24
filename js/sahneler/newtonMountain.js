// `newtonMountain` (9. sınıf Fizik Bilimine Yön Verenler: Newton'ın dağı; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim, RENKLER } from "./_bilim.js";
export const fazlar = [{ name: "duser", duration: 9 }, { name: "yorunge", duration: 10 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const X = 185, Y = 205, R = 95, r0 = 116, GM = r0, yol = (v, n) => { let x = 0, y = -r0, a = v, c = 0; const o = [[X, Y - r0]], dt = 0.5; for (let i = 0; i < n; i++) { const d = Math.hypot(x, y), k = GM / d ** 3; a -= k * x * dt; c -= k * y * dt; x += a * dt; y += c * dt; if (Math.hypot(x, y) < R) break; o.push([X + x, Y + y]); } return o; }, V = f === "yorunge"; disk(ctx, X, Y, R, alfaRenk(TC.hiz, 0.28)); cember(ctx, X, Y, R, TC.hiz, 3); dolu(ctx, [[X - 20, Y - R + 3], [X, Y - r0], [X + 20, Y - R + 3]], TC.ivme, 0.8); const L = V ? [1] : [0.45, 0.65, 0.8], n = V ? 1460 : 700; L.forEach((v, i) => { const N = yol(v, n), a = V ? 0 : 0.28 * i, q = sinirla((p - a) / (V ? 0.9 : 0.24)), k = Math.max(1, Math.floor(N.length * q)); if (q <= 0) return; kalem(ctx, N.slice(0, k + 1), V ? TC.konum : RENKLER[i + 1], 2.6, { kesik: [7, 5] }); disk(ctx, ...N[Math.min(k, N.length - 1)], 7, TC.konum); }); satir(ctx, e, V ? [["Yeterince hızlı", TC.konum, 0], ["atılırsa taş hep", TC.konum, 0], ["düşer ama yer de", 0, 2], ["altında kıvrılır:", 0, 2], ["yörüngeye girer.", TC.konum, 4], ["Ay ve uydular böyle", TC.hiz, 6], ["dolanır.", TC.hiz, 6]] : [["Newton'ın düşünce", 0, 0], ["deneyi: çok yüksek", 0, 0], ["bir dağdan yatay", 0, 0], ["atılan taş", 0, 0], ["Hız arttıkça taş daha", TC.konum, 4], ["uzağa düşer.", TC.konum, 4]], 366, 90);
}
