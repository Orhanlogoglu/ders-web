// `averageTrip` (9. sınıf Hareket ve Hareket Türleri: ortalama sürat ve hız; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "git", duration: 9 }, { name: "hesap", duration: 9 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const H = f === "hesap", q = H ? 40 : 40 * sinirla(p / 0.85), x = q < 20 ? 5 * q : 200 - 5 * q, X = (a) => 60 + 2.5 * a; kalem(ctx, [[36, 200], [330, 200]], TC.cizgi, 3); for (const a of [0, 50, 100]) { kalem(ctx, [[X(a), 195], [X(a), 206]], TC.soluk, 2); m(ctx, 1, `${a}${a === 100 ? " m" : ""}`, X(a), 224, TC.soluk, "center", 15); } bayrak(ctx, X(100), 200, TC.ivme); kosucu(ctx, X(x), 198, { renk: TC.konum, adim: H ? null : 10 * p, yon: q < 20 ? 1 : -1 }); m(ctx, 1, `*t* = ${ond(q, 0)} s`, 60, 100, TC.kuvvet, "left", 20); m(ctx, 1, `yol: ${ond(5 * q, 0)} m`, 60, 270, TC.ivme); m(ctx, 1, `yer değiştirme: ${ond(x, 0)} m`, 60, 302, TC.hiz); satir(ctx, e, H ? [["Ortalama sürat:", TC.ivme, 0], ["200 m / 40 s", TC.ivme, 1], ["= 5 m/s", TC.ivme, 1], ["Ortalama hız:", TC.hiz, 3.6], ["0 m / 40 s = 0", TC.hiz, 4.6], ["Başladığı yerde!", TC.konum, 5.8]] : [["100 m koş,", 0, 0], ["geri dön.", 0, 0], ["Yol hep artar.", TC.ivme, 3], ["Yer değiştirme", TC.hiz, 5], ["sıfıra döner.", TC.hiz, 5]], 366, 100);
}
