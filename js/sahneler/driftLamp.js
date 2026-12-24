// `driftLamp` (10. sınıf Basit Elektrik Devreleri; web'e özel, 2026-12-24): lamba hemen yanar, elektron dakikada yaklaşık 4 mm ilerler (0,07 mm/s).
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuYatay, yukIsareti, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, pil, pilBoy, lamba, direnc, anahtar, olcer, yukler, yerde, cevre, akimOku } from "./_devre.js";
const m = (ctx, g, t, x, y, renk = TC.cizgi, hiza = "left") => saydam(ctx, g, () => yazi(ctx, t, x, y, { renk, hiza, ag: 700 }));
export const fazlar = [{ name: "acik", duration: 5 }, { name: "kapat", duration: 6 }, { name: "surukle", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const X0 = 60, X1 = 525, Y0 = 60, Y1 = 180, k = f === "acik" ? 0 : f === "kapat" ? e(0.15, 0.3) : 1, yan = f === "surukle" ? 1 : k > 0.98 ? 1 : 0; hat(ctx, [X0, Y0], [X0, Y1], [[60, 7]]); pil(ctx, X0, 120, { dik: true }); hat(ctx, [X0, Y0], [X1, Y0], [[120, 17]]); anahtar(ctx, 180, Y0, k); hat(ctx, [X1, Y0], [X1, Y1], [[60, 15]]); lamba(ctx, X1, 120, yan); hat(ctx, [X0, Y1], [X1, Y1]); const hz = f === "kapat" ? 0.03 * Math.max(p - 0.3, 0) : f === "surukle" ? 0.021 + 0.04 * p : 0; yukler(ctx, cevre(X0, Y0, X1, Y1), -hz, 40, DR.elektron, 3.4);
  if (f !== "surukle") { const T = f === "acik" ? ["Tel, serbest elektronlarla zaten doludur.", "Anahtar açık: elektronlar sürüklenmiyor."] : ["Anahtar kapanınca etki tele neredeyse anında yayılır.", "Bütün elektronlar birlikte sürüklenir, lamba yanar."]; m(ctx, 1, T[0], 292, 250, TC.cizgi, "center"); m(ctx, e(0.35, 0.5), T[1], 292, 284, f === "acik" ? TC.cizgi : DR.volt, "center"); return; }
  const t = 60 * sinirla(p / 0.85), dx = 0.07 * t, x0 = 90, K = 95; kutucuk(ctx, 50, 236, 485, 62, TC.cizgi, 0.1); for (let i = 0; i < 9; i++) for (const y of [252, 282]) yukIsareti(ctx, 76 + 54 * i, y, 1, 8, 0.6); disk(ctx, x0 + K * dx, 267, 7, DR.elektron); kalem(ctx, [[x0, 267], [x0 + K * dx, 267]], DR.elektron, 2, { kesik: [4, 4] }); for (let i = 0; i <= 4; i++) { kalem(ctx, [[x0 + K * i, 300], [x0 + K * i, 310]], TC.cizgi, 1.6); yazi(ctx, `${i}${i === 4 ? " mm" : ""}`, x0 + K * i, 324, { hiza: "center", boyut: 16, renk: TC.soluk }); } yazi(ctx, "telin içi, çok büyütülmüş", 292, 212, { hiza: "center", boyut: 16, renk: TC.soluk }); yazi(ctx, `${ond(t)} s: elektron ${ond(dx, 1)} mm ilerledi`, 292, 360, { hiza: "center", ag: 700, renk: DR.elektron });
}
