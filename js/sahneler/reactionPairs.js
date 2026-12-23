// `reactionPairs` sahnesi (11. sınıf, Newton'ın Hareket Yasaları; web'e özel, 2026-12-23): etki–tepki örnekleri.
// Dünya–Ay kuvveti ≈ 2·10²⁰ N; m(Dünya)/m(Ay) ≈ 81, ivmeler ters oranda. Yükler: k·q₁·q₂/d² ikisine de aynı.
import { TC, ok, kalem, saydam, evre, alfaRenk, disk, kutu, taraliBlok, yukIsareti, tebesirCiz } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
export const fazlar = [{ name: "dunyaAy", duration: 6 }, { name: "yukler", duration: 6 }, { name: "kitap", duration: 7 }, { name: "ayak", duration: 5 }, { name: "roket", duration: 5 }];
const K1 = TC.kuvvet, K2 = TC.konum;
function gok(ctx, x, y, r, renk) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = TC.alt; ctx.fill(); ctx.fillStyle = alfaRenk(renk, 0.35); ctx.fill(); tebesirCiz(ctx, renk, 2.4); }
const kutup = (ctx, x, y, isaret, r) => yukIsareti(ctx, x, y, isaret, r);
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, a = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const alt = (g, m, y, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, w / 2, y, { hiza: "center", renk, ag: 700 }));
  if (f === "dunyaAy") {
    gok(ctx, 120, 170, 52, TC.hiz); gok(ctx, 470, 170, 17, TC.cizgi); yazi(ctx, "Dünya", 120, 172, { hiza: "center", ag: 700 }); yazi(ctx, "Ay", 470, 214, { hiza: "center", ag: 700 });
    const e = a(0.12, 0.3), t = a(0.3, 0.48); if (e > 0.03) ok(ctx, 453, 170, 453 - 96 * e, 170, K1, 5); if (t > 0.03) ok(ctx, 172, 170, 172 + 96 * t, 170, K2, 5);
    saydam(ctx, e, () => etik(ctx, "Dünya, Ay'ı çeker", 430, 122, { renk: K1 })); saydam(ctx, t, () => etik(ctx, "Ay, Dünya'yı çeker", 200, 96, { renk: K2 }));
    alt(a(0.5, 0.62), "İki kuvvet eşit: yaklaşık 2·10²⁰ N", 280); alt(a(0.68, 0.8), "Dünya'nın kütlesi 81 kat büyük, ivmesi 81 kat küçük", 316, TC.ivme); alt(a(0.68, 0.8), "Bu yüzden Ay, Dünya'nın çevresinde dolanır", 350, TC.ivme);
  } else if (f === "yukler") {
    const c = (y, x1, x2, i1, i2, r1, r2, yon, g, ad) => saydam(ctx, g, () => { kutup(ctx, x1, y, i1, r1); kutup(ctx, x2, y, i2, r2); ok(ctx, x1 + yon * r1, y, x1 + yon * (r1 + 74), y, K2, 4.4); ok(ctx, x2 - yon * r2, y, x2 - yon * (r2 + 74), y, K1, 4.4); yazi(ctx, ad[0], x1, y + r1 + 26, { hiza: "center" }); yazi(ctx, ad[1], x2, y + r2 + 26, { hiza: "center" }); });
    c(100, 170, 415, 1, -1, 20, 13, 1, a(0.05, 0.2), ["proton", "elektron"]); saydam(ctx, a(0.18, 0.3), () => etik(ctx, "çekme: eşit", 292, 62, { renk: TC.cizgi })); c(222, 230, 355, 1, 1, 24, 15, -1, a(0.4, 0.55), ["+2*q*", "+*q*"]); saydam(ctx, a(0.5, 0.62), () => etik(ctx, "itme: yine eşit", 292, 182, { renk: TC.cizgi }));
    alt(a(0.7, 0.82), "Yükler farklı olsa da birbirlerine", 322); alt(a(0.7, 0.82), "uyguladıkları kuvvetler eşit ve zıttır", 352);
  } else if (f === "kitap") {
    const KX = 170; kutu(ctx, KX - 65, 118, 130, 26, { renk: TC.cizgi, dolgu: alfaRenk(TC.hiz, 0.3) }); yazi(ctx, "kitap", KX - 28, 131, { hiza: "center", taban: "middle", boyut: 18 }); kutu(ctx, KX - 110, 144, 220, 12); kalem(ctx, [[KX - 92, 156], [KX - 92, 236]], TC.cizgi, 3); kalem(ctx, [[KX + 92, 156], [KX + 92, 236]], TC.cizgi, 3);
    ctx.beginPath(); ctx.arc(KX, 436, 200, Math.PI * 1.17, Math.PI * 1.83); ctx.fillStyle = alfaRenk(TC.hiz, 0.18); ctx.fill(); tebesirCiz(ctx, TC.hiz, 2.4); yazi(ctx, "Dünya", KX - 72, 316, { hiza: "center", ag: 700 });
    const e = a(0.08, 0.2), t = a(0.22, 0.34), n = a(0.5, 0.62), m = a(0.64, 0.76); if (e > 0.03) ok(ctx, KX + 14, 134, KX + 14, 134 + 66 * e, K1, 4.6); if (t > 0.03) ok(ctx, KX + 14, 340, KX + 14, 340 - 66 * t, K1, 4.6); if (n > 0.03) ok(ctx, KX + 44, 142, KX + 44, 142 - 66 * n, K2, 4.6); if (m > 0.03) ok(ctx, KX + 44, 150, KX + 44, 150 + 66 * m, K2, 4.6);
    const y = (g, s, Y, r) => saydam(ctx, g, () => yazi(ctx, s, 324, Y, { renk: r, ag: 700 })); y(e, "1. çift", 90, K1); y(e, "Dünya kitabı çeker,", 120, K1); y(t, "kitap Dünya'yı çeker.", 148, K1); y(n, "2. çift", 212, K2); y(n, "Masa kitabı iter,", 242, K2); y(m, "kitap masayı iter.", 270, K2);
  } else if (f === "ayak") {
    kalem(ctx, [[40, 250], [545, 250]], TC.cizgi, 3); for (let i = 0; i < 25; i++) kalem(ctx, [[48 + 20 * i, 251], [40 + 20 * i, 262]], TC.soluk, 1.2);
    kalem(ctx, [[262, 92], [246, 196], [238, 232], [240, 248], [330, 248], [334, 236], [318, 222], [290, 212], [284, 196], [306, 92]], TC.cisim, 3.4); kalem(ctx, [[246, 196], [284, 196]], TC.cisim, 2.4);
    const e = a(0.1, 0.32), t = a(0.36, 0.58); if (e > 0.03) ok(ctx, 236, 274, 236 - 120 * e, 274, K1, 5); if (t > 0.03) ok(ctx, 336, 242, 336 + 120 * t, 242, K2, 5); saydam(ctx, e, () => etik(ctx, "ayak yeri geriye iter", 180, 304, { renk: K1 })); saydam(ctx, t, () => etik(ctx, "yer ayağı ileriye iter", 440, 210, { renk: K2 })); alt(a(0.7, 0.85), "Bizi ileri götüren, yerin ayağa uyguladığı sürtünmedir", 352);
  } else {
    const y = 40 * a(0.5, 1); ctx.save(); ctx.translate(-120, -y); kalem(ctx, [[262, 216], [262, 120], [292, 72], [322, 120], [322, 216], [262, 216]], TC.cisim, 3.4); kalem(ctx, [[262, 180], [240, 222], [262, 216]], TC.cisim, 2.6); kalem(ctx, [[322, 180], [344, 222], [322, 216]], TC.cisim, 2.6); ctx.beginPath(); ctx.arc(292, 134, 12, 0, 7); tebesirCiz(ctx, TC.hiz, 2.4);
    const s = kare.gecen ?? p * 5; for (let i = 0; i < 7; i++) { const d = (i * 19 + 60 * s) % 110; disk(ctx, 292 + (i - 3) * (3 + d * 0.07), 226 + d, 3 + d * 0.05, alfaRenk(TC.ivme, 0.75 - d / 160)); } const e = a(0.1, 0.3), t = a(0.34, 0.54); if (e > 0.03) ok(ctx, 372, 236, 372, 236 + 84 * e, K1, 5); if (t > 0.03) ok(ctx, 372, 196, 372, 196 - 84 * t, K2, 5); saydam(ctx, e, () => etik(ctx, "roket gazı aşağı iter", 390, 282, { renk: K1, hiza: "left" })); saydam(ctx, t, () => etik(ctx, "gaz roketi yukarı iter", 390, 150, { renk: K2, hiza: "left" })); ctx.restore();
    alt(a(0.7, 0.85), "Havaya gerek yok: roket uzayda da böyle hızlanır", 374);
  }
  yazi(ctx, { dunyaAy: "Kütle çekimi", yukler: "Elektriksel kuvvet", kitap: "Masadaki kitap: iki ayrı çift", ayak: "Yürürken", roket: "Roket" }[f], 16, 30, { ag: 800 });
}
