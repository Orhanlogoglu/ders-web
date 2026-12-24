// `birdOnWire` (10. sınıf Elektrik Akımının Tehlikeleri: teldeki kuş ve adım gerilimi; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, direnc, olcer, yukler } from "./_devre.js";
import { m, satir, toprak, makine, yildirim } from "./_guvenlik.js";
export const fazlar = [{ name: "kus", duration: 7 }, { name: "yer", duration: 7 }, { name: "adim", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const T = "34 500 V";
  if (f === "adim") {
    toprak(ctx, 20, 350, 250); kalem(ctx, [[50, 60], [50, 250]], TC.soluk, 5); kalem(ctx, [[50, 70], [84, 130], [92, 200], [100, 250]], TC.cizgi, 3); yildirim(ctx, 100, 236, 1.2); for (let i = 1; i < 5; i++) saydam(ctx, 0.9 - 0.17 * i, () => kalem(ctx, Array.from({ length: 21 }, (_, j) => { const a = Math.PI * j / 20; return [100 + 46 * i * Math.cos(a), 252 + 17 * i * Math.sin(a)]; }).filter((q) => q[0] > 22), TC.kuvvet, 2.4));
    insan(ctx, 210, 250, { s: 1.5, adim: 0.25, renk: TC.kuvvet }); insan(ctx, 300, 250, { s: 1.5, adim: 0.02, renk: TC.konum }); m(ctx, e(0.3, 0.42), "büyük adım", 204, 140, TC.kuvvet, "center", 16); m(ctx, e(0.6, 0.72), "bitişik ayak", 306, 140, TC.konum, "center", 16);
    satir(ctx, e, [["Kopan tel yere değdi:", TC.kuvvet, 0], ["yerin potansiyeli", 0, 1], ["telden uzaklaştıkça", 0, 1], ["azalır.", 0, 1], ["Büyük adımda iki ayak", TC.kuvvet, 3], ["arasında gerilim olur.", TC.kuvvet, 3], ["Ayaklar bitişik, küçük", TC.konum, 5], ["adımlarla uzaklaşılır.", TC.konum, 5]]); return; }
  const Y = f === "yer"; for (const y of Y ? [90] : [130, 230]) { kalem(ctx, [[20, y], [345, y]], TC.cizgi, 4); yukler(ctx, [[20, y], [345, y]], 0.8 * p, 9, TC.ivme, 3.8); }
  if (!Y) { yazi(ctx, T, 30, 104, { renk: DR.volt, ag: 700 }); const kx = 190, ky = 130; dolu(ctx, Array.from({ length: 24 }, (_, i) => { const a = i * Math.PI / 12; return [kx + 25 * Math.cos(a), ky - 26 + 13 * Math.sin(a)]; }), TC.konum, 0.45); cember(ctx, kx + 25, ky - 42, 9, TC.konum, 2.6); kalem(ctx, [[kx + 34, ky - 43], [kx + 43, ky - 40], [kx + 34, ky - 38]], TC.konum, 2.2); kalem(ctx, [[kx - 23, ky - 26], [kx - 48, ky - 34], [kx - 44, ky - 22], [kx - 23, ky - 22]], TC.konum, 2.4); for (const q of [-7, 9]) kalem(ctx, [[kx + q, ky - 14], [kx + q, ky]], TC.konum, 2.6); m(ctx, e(0.62, 0.75), "öteki tele değerse", 190, 178, TC.kuvvet, "center", 16); m(ctx, e(0.62, 0.75), "akım kuştan geçer!", 190, 200, TC.kuvvet, "center", 16); satir(ctx, e, [["Kuşun iki ayağı da", 0, 0], ["aynı telde:", 0, 0], ["potansiyelleri", DR.volt, 1], ["neredeyse eşit.", DR.volt, 1], ["Gerilim yoksa", DR.akim, 3], ["akım da geçmez.", DR.akim, 3]]); return; }
  yazi(ctx, T, 30, 64, { renk: DR.volt, ag: 700 }); toprak(ctx, 30, 340, 320); insan(ctx, 200, 318, { s: 2, el: [226, 170], renk: TC.kuvvet }); kalem(ctx, [[222, 184], [262, 92]], TC.cizgi, 4); yukler(ctx, [[262, 92], [226, 170], [200, 226], [200, 270], [212, 296], [224, 318]], 2 * p, 14, TC.ivme, 4.2); m(ctx, e(0.1, 0.22), "metal çubuk", 232, 130, TC.cizgi, "right", 16); satir(ctx, e, [["Yerdeki kişi:", 0, 0], ["bir ucu telde,", DR.volt, 1], ["bir ucu yerde (0 V).", DR.volt, 1], ["Gerilim çok büyük:", TC.kuvvet, 3], ["akım vücuttan geçer.", TC.kuvvet, 3], ["Hatlara değmeden bile", TC.konum, 5], ["atlama olur: uzak dur!", TC.konum, 5]]);
}
