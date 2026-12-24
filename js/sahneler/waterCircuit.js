// `waterCircuit` (10. sınıf Basit Elektrik Devreleri; web'e özel, 2026-12-24): su devresi ile elektrik devresi yan yana: akış, dar boru/direnç, vana/anahtar.
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuYatay, yukIsareti, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, pil, pilBoy, lamba, direnc, anahtar, olcer, yukler, yerde, cevre, akimOku } from "./_devre.js";
const m = (ctx, g, t, x, y, renk = TC.cizgi, hiza = "left") => saydam(ctx, g, () => yazi(ctx, t, x, y, { renk, hiza, ag: 700 }));
export const fazlar = [{ name: "akis", duration: 8 }, { name: "dar", duration: 8 }, { name: "kes", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const d = f === "dar" ? e(0.08, 0.3) : 0, k = f === "kes" ? 1 - e(0.15, 0.3) : 1, g = 13 - 8 * d, hiz = f === "dar" ? 0.55 * Math.min(p, 0.2) + 0.24 * Math.max(p - 0.2, 0) : f === "kes" ? 0.55 * Math.min(p, 0.22) : 0.55 * p, isik = (1 - 0.6 * d) * (k > 0.7 ? 1 : 0);
  const x0 = 50, x1 = 250, y0 = 112, y1 = 280, B = 12, dis = [[x0 - B, y0 - B], [x1 + B, y0 - B], [x1 + B, 158], [x1 + g, 172], [x1 + g, 222], [x1 + B, 236], [x1 + B, y1 + B], [x0 - B, y1 + B]], ic = [[x0 + B, y0 + B], [x1 - B, y0 + B], [x1 - B, 158], [x1 - g, 172], [x1 - g, 222], [x1 - B, 236], [x1 - B, y1 - B], [x0 + B, y1 - B]];
  dolu(ctx, dis, TC.hiz, 0.3); dolu(ctx, ic, TC.alt, 1); kalem(ctx, [...dis, dis[0]], TC.cizgi, 2.2); kalem(ctx, [...ic, ic[0]], TC.cizgi, 2.2); yukler(ctx, cevre(x0, y0, x1, y1), hiz, 16, TC.hiz, 3.6);
  dolu(ctx, Array.from({ length: 20 }, (_, i) => [x0 + 21 * Math.cos(i * Math.PI / 10), 196 + 21 * Math.sin(i * Math.PI / 10)]), TC.alt, 1); cember(ctx, x0, 196, 21, DR.volt, 2.8); kalem(ctx, [[x0 - 11, 204], [x0, 183], [x0 + 11, 204], [x0 - 11, 204]], DR.volt, 2.2); if (k < 0.98) kalem(ctx, [[150, y0 - B], [150, y0 - B + 2 * B * (1 - k)]], TC.kuvvet, 7); kalem(ctx, [[150, y0 - B], [150, y0 - 26]], TC.cizgi, 3); kalem(ctx, [[138, y0 - 26], [162, y0 - 26]], TC.cizgi, 4);
  const a0 = 350, a1 = 540; hat(ctx, [a0, y0], [a0, y1], [[84, 7]]); pil(ctx, a0, 196, { dik: true }); hat(ctx, [a0, y0], [a1, y0], [[95, 17]]); anahtar(ctx, 445, y0, k); hat(ctx, [a1, y0], [a1, y1], [[84, 15]]); lamba(ctx, a1, 196, isik); if (d > 0.02) { hat(ctx, [a0, y1], [a1, y1], [[95, 26]]); saydam(ctx, d, () => direnc(ctx, 445, y1, { ad: "ek direnç", adYer: [0, 26] })); } else hat(ctx, [a0, y1], [a1, y1]); yukler(ctx, cevre(a0, y0, a1, y1), -hiz, 14, DR.elektron, 3.4);
  const E = (t, x, y, r, z = "center") => yazi(ctx, t, x, y, { renk: r, ag: 700, hiza: z }); E("Su devresi", 150, 36, TC.cizgi); E("Elektrik devresi", 445, 36, TC.cizgi); E("vana", 150, 66, TC.cizgi); E("anahtar", 445, 72, TC.cizgi); E("pompa", 80, 222, DR.volt, "left"); E("pil", 374, 196, DR.volt, "left"); E("dar boru", 230, 170, DR.direnc, "right"); E("lamba", 516, 196, DR.volt, "right");
  E(f === "akis" ? "Pompa suyu, pil elektronları dolaştırır" : f === "dar" ? "Boru daralınca akış, direnç artınca akım azalır" : "Vana kapanınca akış, anahtar açılınca akım durur", 292, 344, f === "kes" ? TC.kuvvet : TC.cizgi); E(f === "akis" ? "Basınç farkı ↔ potansiyel fark" : f === "dar" ? "Lamba daha sönük yanar" : "Lamba söner", 292, 374, DR.volt);
}
