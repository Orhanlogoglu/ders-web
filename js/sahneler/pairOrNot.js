// `pairOrNot` sahnesi (11. sınıf, Newton'ın Hareket Yasaları; web'e özel, 2026-12-23): hangi kuvvetler etki–tepki çiftidir, hangileri değildir.
import { TC, ok, kalem, saydam, evre, alfaRenk, kutu, disk, tebesirCiz } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
export const fazlar = [{ name: "kural", duration: 5 }, { name: "kitap", duration: 6 }, { name: "lamba", duration: 6 }, { name: "carpisma", duration: 5 }, { name: "liste", duration: 7 }];
const K1 = TC.kuvvet, K2 = TC.konum, EVET = "#8FE3A8", HAYIR = TC.kuvvet;
function tik(ctx, x, y, evet) { if (evet) kalem(ctx, [[x - 9, y], [x - 3, y + 8], [x + 10, y - 9]], EVET, 4); else { kalem(ctx, [[x - 8, y - 8], [x + 8, y + 8]], HAYIR, 4); kalem(ctx, [[x - 8, y + 8], [x + 8, y - 8]], HAYIR, 4); } }
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, a = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const y = (g, s, X, Y, r = TC.cizgi, hiza) => saydam(ctx, g, () => yazi(ctx, s, X, Y, { renk: r, ag: 700, hiza }));
  if (f === "kural") {
    disk(ctx, 190, 110, 34, alfaRenk(K1, 0.3)); disk(ctx, 395, 110, 34, alfaRenk(K2, 0.3)); for (const [x, m, r] of [[190, "A", K1], [395, "B", K2]]) { ctx.beginPath(); ctx.arc(x, 110, 34, 0, 7); tebesirCiz(ctx, r, 2.6); yazi(ctx, m, x, 111, { hiza: "center", taban: "middle", ag: 800, boyut: 26 }); }
    ok(ctx, 228, 98, 356, 98, K1, 4); ok(ctx, 356, 124, 228, 124, K2, 4); [["Kuvvetler iki farklı cisme etki eder", 0.15], ["“A, B'yi iter” ise “B, A'yı iter”", 0.38], ["Aynı tür kuvvettir ve aynı anda oluşur", 0.61]].forEach(([m, q], i) => saydam(ctx, a(q, q + 0.15), () => { tik(ctx, 92, 212 + 48 * i, true); yazi(ctx, m, 118, 219 + 48 * i, { ag: 700 }); }));
  } else if (f === "kitap") {
    kutu(ctx, 80, 172, 120, 34, { dolgu: alfaRenk(TC.hiz, 0.3) }); yazi(ctx, "kitap", 112, 189, { hiza: "center", taban: "middle", boyut: 18 }); kutu(ctx, 36, 206, 208, 12); kalem(ctx, [[54, 218], [54, 316]], TC.cizgi, 3); kalem(ctx, [[226, 218], [226, 316]], TC.cizgi, 3);
    const e = a(0.05, 0.2); if (e > 0.03) { ok(ctx, 150, 189, 150, 189 + 88 * e, K1, 5); ok(ctx, 180, 189, 180, 189 - 88 * e, K2, 5); } saydam(ctx, e, () => { etik(ctx, "*m*·*g*", 122, 262, { renk: K1 }); etik(ctx, "*N*", 204, 112, { renk: K2 }); });
    saydam(ctx, a(0.3, 0.42), () => { tik(ctx, 296, 104, false); yazi(ctx, "Etki–tepki çifti değil", 318, 111, { ag: 800, renk: HAYIR }); }); y(a(0.42, 0.55), "İkisi de kitaba etki eder.", 286, 152); y(a(0.42, 0.55), "Birbirini dengeler.", 286, 182); y(a(0.65, 0.78), "*m*·*g*'nin tepkisi:", 286, 234, K1); y(a(0.65, 0.78), "kitap Dünya'yı çeker", 286, 262, K1); y(a(0.78, 0.9), "*N*'nin tepkisi:", 286, 306, K2); y(a(0.78, 0.9), "kitap masayı iter", 286, 334, K2);
  } else if (f === "lamba") {
    kalem(ctx, [[60, 56], [220, 56]], TC.cizgi, 4); kalem(ctx, [[140, 56], [140, 176]], TC.cizgi, 2.4); kalem(ctx, [[140, 176], [98, 222], [182, 222], [140, 176]], TC.cisim, 3); disk(ctx, 140, 228, 12, alfaRenk(TC.konum, 0.8)); const e = a(0.05, 0.2); if (e > 0.03) { ok(ctx, 140, 206, 140, 206 + 92 * e, K1, 5); ok(ctx, 140, 176, 140, 176 - 92 * e, K2, 5); } saydam(ctx, e, () => { etik(ctx, "*m*·*g*", 108, 280, { renk: K1 }); etik(ctx, "*T*", 164, 118, { renk: K2 }); });
    saydam(ctx, a(0.3, 0.42), () => { tik(ctx, 276, 104, false); yazi(ctx, "*T* ile *m*·*g* çift değil", 298, 111, { ag: 800, renk: HAYIR }); }); y(a(0.42, 0.55), "İkisi de lambaya etki eder.", 266, 152); saydam(ctx, a(0.62, 0.75), () => { tik(ctx, 276, 218, true); yazi(ctx, "*T*'nin tepkisi:", 298, 225, { ag: 800, renk: EVET }); yazi(ctx, "lamba ipi aşağı çeker.", 266, 262, { ag: 700 }); });
  } else if (f === "carpisma") {
    const g = 70 * (1 - a(0, 0.28)), t = a(0.3, 0.45), k = a(0.55, 0.75); kalem(ctx, [[30, 238], [555, 238]], TC.cizgi, 3); const teker = (x) => { disk(ctx, x, 226, 12, TC.alt); ctx.beginPath(); ctx.arc(x, 226, 12, 0, 7); tebesirCiz(ctx, TC.cizgi, 2.6); };
    kutu(ctx, 60 - g, 116, 160, 104); kutu(ctx, 226 - g, 152, 58, 68); teker(96 - g); teker(188 - g); teker(256 - g); yazi(ctx, "kamyon", 140 - g, 174, { hiza: "center", ag: 700 }); const X = 288 + g + 20 * k; kalem(ctx, [[X, 220], [X, 190], [X + 30, 184], [X + 52, 160], [X + 106, 160], [X + 124, 186], [X + 146, 190], [X + 146, 220], [X, 220]], TC.cisim, 3); teker(X + 32); teker(X + 116); yazi(ctx, "otomobil", X + 76, 208, { hiza: "center", boyut: 18, ag: 700 });
    if (t > 0.03) { ok(ctx, 284, 98, 284 - 100 * t, 98, K2, 5); ok(ctx, 296, 98, 296 + 100 * t, 98, K1, 5); } saydam(ctx, t, () => { etik(ctx, "*F*", 172, 98, { renk: K2 }); etik(ctx, "*F*", 410, 98, { renk: K1 }); }); y(a(0.45, 0.55), "Etki–tepki çifti: kuvvetler eşit", w / 2, 292, EVET, "center"); y(a(0.72, 0.85), "Otomobilin kütlesi küçük, ivmesi büyük olur", w / 2, 330, TC.ivme, "center");
  } else {
    [["Dünya, Ay'ı çeker  –  Ay, Dünya'yı çeker", true], ["Masa kitabı iter  –  kitap masayı iter", true], ["Kitabın ağırlığı  –  masanın normal kuvveti", false], ["İpin gerilmesi  –  asılı lambanın ağırlığı", false], ["Lastik yolu iter  –  yol lastiği iter", true], ["Motorun itmesi  –  hava direnci (otomobil)", false]].forEach(([m, e], i) => { const Y = 82 + 48 * i; saydam(ctx, a(0.04 + 0.14 * i, 0.12 + 0.14 * i), () => yazi(ctx, m, 78, Y + 7, { ag: 700 })); saydam(ctx, a(0.12 + 0.14 * i, 0.18 + 0.14 * i), () => tik(ctx, 48, Y, e)); });
  }
  yazi(ctx, { kural: "Çift olmanın üç koşulu", kitap: "Ağırlık ve normal kuvvet", lamba: "Asılı lamba", carpisma: "Çarpışma", liste: "Hangileri etki–tepki çifti?" }[f], 16, 30, { ag: 800 });
}
