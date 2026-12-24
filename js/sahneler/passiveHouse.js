// `passiveHouse` (9. sınıf Isı İletim Hızı: pasif ısıtma; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "kis", duration: 8 }, { name: "yaz", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Y = f === "yaz", sx = 330, sy = Y ? 56 : 150; disk(ctx, sx, sy, 20, TC.konum); kutucuk(ctx, 60, 170, 150, 140, TC.cizgi, 0.06, 4); kalem(ctx, [[50, 170], [262, 150]], TC.ivme, 7); kalem(ctx, [[210, 200], [210, 290]], TC.hiz, 7); kutucuk(ctx, 62, 296, 146, 14, TC.ivme, 0.6); kutucuk(ctx, 62, 180, 14, 116, TC.ivme, 0.6); const k = e(0.05, 0.4); if (Y) for (const d of [0, 22]) isiOk(ctx, 310 - d, 76, 310 - d - 60 * k, 76 + 78 * k + d * 0.1, TC.konum, p * 5, 4); else { for (const d of [0, 26]) isiOk(ctx, 306, 166 + d, 306 - 170 * k, 166 + d + 92 * k, TC.konum, p * 5, 4); const g = e(0.5, 0.8); if (g > 0.05) for (const y of [220, 260]) isiOk(ctx, 80, y, 80 + 40 * g, y, TC.kuvvet, p * 5, 4); } m(ctx, 1, "saçak", 252, 134, TC.ivme, "center", 15); m(ctx, 1, "güney penceresi", 220, 330, TC.hiz, "center", 15); satir(ctx, e, Y ? [["Yazın güneş yüksektir:", TC.konum, 0], ["saçak gölge yapar.", TC.ivme, 0], ["Ev serin kalır,", TC.hiz, 4], ["klima az çalışır.", TC.hiz, 4]] : [["Kışın güneş alçaktır:", TC.konum, 0], ["ışığı içeri girer.", TC.konum, 0], ["Kalın duvar ve zemin", TC.ivme, 3], ["gündüz ısınır,", TC.ivme, 3], ["gece ısı verir.", TC.kuvvet, 5]], 368, 120);
}
