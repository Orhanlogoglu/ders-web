// `angledMirrors` (11. sınıf Optik; web'e özel, 2026-12-24): açılı aynalarda n = 360°/α − 1; karşılıklı paralel aynalar.
import { TC, saydam, evre, kalem, bilye, karistir, olcuYatay, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { ayna, nokta, aciYay, DER } from "./_optik.js";
export const fazlar = [{ name: "doksan", duration: 6 }, { name: "altmis", duration: 6 }, { name: "kirkbes", duration: 6 }, { name: "paralel", duration: 8 }];
/** Açıortaydaki cismin görüntüleri: açıları (derece). 360/α tam sayı olmalı. */
export const goruntuler = (al) => Array.from({ length: Math.round(360 / al) - 1 }, (_, k) => al / 2 + (k + 1) * al);
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  if (f !== "paralel") {
    const [on, al] = { doksan: [120, 90], altmis: [90, 60], kirkbes: [60, 45] }[f], q = karistir(on, al, e(0, 0.25)), X = 168, Y = 205, R = 104, sag = (g, m, y, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 356, y, { renk, ag: 700 }));
    kalem(ctx, Array.from({ length: 49 }, (_, i) => nokta(X, Y, R, i * Math.PI / 24)), alfaRenk(TC.cizgi, 0.3), 1.2, { kesik: [4, 5] }); ayna(ctx, X, Y, ...nokta(X, Y, 145, 0), 1); ayna(ctx, X, Y, ...nokta(X, Y, 145, q * DER), -1); aciYay(ctx, X, Y, 44, 0, q * DER, TC.konum); etik(ctx, `${Math.round(q)}°`, ...nokta(X, Y, 68, q * DER / 2), { renk: TC.konum });
    bilye(ctx, ...nokta(X, Y, R, q * DER / 2), 12); const L = goruntuler(al); L.forEach((a, i) => { const t = 0.3 + 0.4 * i / L.length; saydam(ctx, e(t, t + 0.12), () => { const P = nokta(X, Y, R, a * DER); bilye(ctx, ...P, 11, TC.hiz, { dolu: false }); yazi(ctx, String(i + 1), ...nokta(X, Y, R + 26, a * DER), { hiza: "center", renk: TC.hiz, ag: 700, boyut: 18 }); }); });
    sag(1, "*n* = 360° / *α* − 1", 130); sag(e(0.72, 0.84), `*n* = 360° / ${al}° − 1`, 180); sag(e(0.84, 0.95), `*n* = ${L.length} görüntü`, 216, TC.hiz);
  } else {
    const A = 236, B = 326, X = 266, Y = 190; ayna(ctx, A, 110, A, 280, 1); ayna(ctx, B, 110, B, 280, -1); bilye(ctx, X, Y, 12); yazi(ctx, "1 m", (A + X) / 2, 298, { hiza: "center", boyut: 17, renk: TC.konum }); yazi(ctx, "2 m", (B + X) / 2, 298, { hiza: "center", boyut: 17, renk: TC.konum }); yazi(ctx, "A", A, 92, { hiza: "center", ag: 800 }); yazi(ctx, "B", B, 92, { hiza: "center", ag: 800 });
    [[206, 2], [386, 4], [86, 6], [446, 6], [26, 8], [566, 10]].forEach(([x, m], i) => saydam(ctx, e(0.1 + 0.1 * i, 0.2 + 0.1 * i) * (1 - 0.13 * i), () => { bilye(ctx, x, Y, 12, TC.hiz, { dolu: false }); yazi(ctx, `${m} m`, Math.min(Math.max(x, 26), 556), Y + 34, { hiza: "center", renk: TC.hiz, boyut: 18, ag: 700 }); }));
    yazi(ctx, "Karşılıklı paralel aynalar", 292, 44, { hiza: "center", ag: 800 }); saydam(ctx, e(0.75, 0.9), () => { yazi(ctx, "Görüntüler birbirini yansıtır: sayıları sonsuza gider,", 292, 330, { hiza: "center", ag: 700 }); yazi(ctx, "uzaklaştıkça soluklaşırlar.", 292, 358, { hiza: "center", ag: 700 }); });
  }
}
export const model = { goruntuler };
