// `fiberAttenuation` (11. sınıf Optik; web'e özel, 2026-12-24): ışık gücü 15 km'de yarıya iner (örnek lif); 45 km'de bir yükselteç.
import { TC, saydam, evre, kalem, ok, disk } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { lamba } from "./_optik.js";
import { ortamAlani, yuzey } from "./_kirilma.js";
export const fazlar = [{ name: "zayiflama", duration: 9 }, { name: "yukseltec", duration: 9 }];
export const guc = (x, ara = 1e9, H = 15) => 100 * 0.5 ** ((x - ara * Math.max(Math.ceil(x / ara) - 1, 0)) / H);
const X0 = 78, S = 5, Y0 = 325, V = 1.6;
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam); const yk = f === "yukseltec", ara = yk ? 45 : 1e9, x = 90 * Math.min(p / 0.8, 1), G = guc(x, ara);
  ortamAlani(ctx, X0, 74, 450, 22, TC.hiz, 0.24); yuzey(ctx, X0, X0 + 450, 74); yuzey(ctx, X0, X0 + 450, 96); if (yk) { ctx.fillStyle = "#12407c"; ctx.fillRect(X0 + 225 - 17, 64, 34, 42); kalem(ctx, [[X0 + 208, 64], [X0 + 242, 64], [X0 + 242, 106], [X0 + 208, 106], [X0 + 208, 64]], TC.ivme, 2.4); etik(ctx, "yükselteç", X0 + 225, 48, { renk: TC.ivme }); }
  saydam(ctx, 0.15 + 0.85 * Math.sqrt(G / 100), () => lamba(ctx, X0 + S * x, 85, 5 + 6 * G / 100)); ok(ctx, X0, Y0, X0 + 475, Y0, TC.cizgi, 2); ok(ctx, X0, Y0, X0, Y0 - 185, TC.cizgi, 2); yazi(ctx, "Kalan ışık gücü (%)", X0 + 12, Y0 - 186, { renk: TC.konum }); yazi(ctx, "km", X0 + 474, Y0 + 22);
  for (let k = 15; k <= 90; k += 15) { kalem(ctx, [[X0 + S * k, Y0 - 4], [X0 + S * k, Y0 + 4]], TC.cizgi, 1.6); yazi(ctx, String(k), X0 + S * k, Y0 + 22, { hiza: "center" }); } for (const v of [100, 50, 10]) { kalem(ctx, [[X0, Y0 - V * v], [X0 + 455, Y0 - V * v]], v === 10 ? TC.ivme : TC.soluk, 1.2, { kesik: [6, 6] }); yazi(ctx, String(v), X0 - 10, Y0 - V * v, { hiza: "right", renk: v === 10 ? TC.ivme : TC.cizgi }); }
  const N = Math.max(2, Math.ceil(x * 2)), nk = []; for (let i = 0; i <= N; i++) { const q = x * i / N; if (yk && nk.length && q > 45 && nk[nk.length - 1].q <= 45) nk.push({ q: 45, v: guc(45, 45) }, { q: 45, v: 100 }); nk.push({ q, v: guc(q, ara) }); } kalem(ctx, nk.map((n) => [X0 + S * n.q, Y0 - V * n.v]), TC.konum, 3); disk(ctx, X0 + S * x, Y0 - V * G, 6, TC.konum);
  if (!yk) { etik(ctx, "her 15 km'de yarıya iner", 400, 215, { a: e(0.3, 0.45) }); etik(ctx, "50 km'den sonra %10'un altında", 400, 270, { renk: TC.ivme, a: e(0.6, 0.75) }); } else { etik(ctx, "45 km'de %12,5 kalır", 216, 194, { renk: TC.ivme, a: e(0.38, 0.45) }); etik(ctx, "yeniden %100 olur", 448, 194, { renk: TC.ivme, a: e(0.45, 0.6) }); };
}
