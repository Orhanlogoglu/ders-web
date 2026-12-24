// `chargesForces` (9. sınıf Doğadaki Temel Kuvvetler: elektromanyetik kuvvet; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "itme", duration: 7 }, { name: "cekme", duration: 7 }, { name: "temas", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f === "temas") { const y = 236 - 46 * (1 - e(0, 0.3)); for (let i = 0; i < 7; i++) { disk(ctx, 70 + 40 * i, 268, 15, TC.ivme); cember(ctx, 70 + 40 * i, 268, 22, TC.hiz, 1.8); } for (let i = 0; i < 4; i++) { disk(ctx, 130 + 40 * i, y - 14, 13, TC.konum); cember(ctx, 130 + 40 * i, y - 14, 20, TC.hiz, 1.8); if (p > 0.3) ok(ctx, 130 + 40 * i, y - 30, 130 + 40 * i, y - 76, TC.kuvvet, 3.4); } m(ctx, 1, "kitabın atomları", 190, 120, TC.konum, "center", 16); m(ctx, 1, "masanın atomları", 190, 312, TC.ivme, "center", 16); } else { const C = f === "cekme", d = C ? 100 - 52 * e(0.2, 0.9) : 48 + 60 * e(0.2, 0.9); [[-1, "+"], [1, C ? "−" : "+"]].forEach(([s, t]) => { const x = 185 + s * d, r = t === "+" ? TC.kuvvet : TC.hiz; disk(ctx, x, 195, 24, r); m(ctx, 1, t, x, 196, "#0B3566", "center", 28); const y = s * (C ? -1 : 1); ok(ctx, x + y * 28, 195, x + y * (C ? 28 + 0.5 * Math.max(d - 30, 10) : 66), 195, TC.konum, 5); }); } satir(ctx, e, { itme: [["Aynı cins yükler", 0, 0], ["birbirini iter.", TC.konum, 1.6], ["Taranan saç telleri", TC.hiz, 4], ["bu yüzden açılır.", TC.hiz, 4]], cekme: [["Zıt cins yükler", 0, 0], ["birbirini çeker.", TC.konum, 1.6], ["Elektronu çekirdeğe", TC.hiz, 4], ["bağlayan budur.", TC.hiz, 4]], temas: [["Dokunma da elektro-", 0, 0], ["manyetik kökenlidir:", 0, 0], ["atomların elektronları", TC.hiz, 2.6], ["birbirini iter, masa", TC.hiz, 2.6], ["kitabı taşır.", TC.hiz, 2.6], ["Sürtünme de öyle.", TC.konum, 5]] }[f], 366, 110);
}
