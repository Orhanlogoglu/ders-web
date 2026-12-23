// `balloonThrow` sahnesi (11. sınıf, İki Boyutta Hareket; web'e özel, 2026-12-23): 10 m/s ile yükselen balondan bırakma, düşey ve yatay atış.
// 40 m'de: bırakılan paket 10 m/s yukarı ilk hızla 4 s'de; balona göre 20 m/s aşağı atılan (yere göre 10 aşağı) 2 s'de; balona göre 15 m/s yatay atılan 4 s'de, 60 m ötede yere varır.
import { TC, ok, kalem, saydam, evre, alfaRenk, yerCizgisi, yorunge, bilye, olcuDusey, olcuYatay, sinirla } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { balon, yukseklik, ucus } from "./_balon.js";
export const fazlar = [{ name: "yuksel", duration: 4 }, { name: "birak", duration: 7 }, { name: "dusey", duration: 6 }, { name: "yatay", duration: 7 }, { name: "ozet", duration: 4 }];
const U = 10, H = 40, YER = 352, PX = 3.15, Y = (m) => YER - PX * m, sn = (v, b = 1) => v.toFixed(b).replace(".", ",").replace(",0", "").replace("-", "−");
/** Balon ve paket: x0 (px), v (yere göre düşey, yukarı +), vx, t (s). */
function olay(ctx, x0, v, vx, t, { oklar = true, hizala = 0 } = {}) {
  const T = ucus(H, v), s = Math.min(t, T), yol = (q) => [x0 + PX * vx * q + hizala, Y(yukseklik(H, v, q))], n = Array.from({ length: 41 }, (_, i) => yol(T * i / 40));
  balon(ctx, x0, Y(H + U * t)); yorunge(ctx, n, Array.from({ length: 41 }, (_, i) => yol(s * i / 40))); const [x, y] = yol(s); bilye(ctx, x, y, 7);
  if (oklar && s < T) { const vy = v - 10 * s; if (Math.abs(vy) > 1) ok(ctx, x, y, x, y - 2.2 * vy, TC.ivme, 3.4); if (vx) ok(ctx, x, y, x + 2.2 * vx, y, TC.hiz, 3.4); }
  return [x, y];
}
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme; arka(ctx, w, h, kare, ortam); yerCizgisi(ctx, 14, w - 14, YER);
  const sag = (a, m, y, renk = TC.cizgi, x = 296) => saydam(ctx, a, () => yazi(ctx, m, x, y, { renk, ag: 700 }));
  if (f === "yuksel") {
    const m = 14 + 26 * p, y = Y(m); balon(ctx, 130, y); bilye(ctx, 130, y - 7, 6); ok(ctx, 176, y - 40, 176, y - 96, TC.ivme, 4); etik(ctx, "10 m/s", 192, y - 68, { renk: TC.ivme, hiza: "left" });
    sag(evre(p, 0.1, 0.3), "Balon sabit hızla yükseliyor.", 130); sag(evre(p, 0.4, 0.6), "Sepetteki paketin hızı da", 180, TC.ivme); sag(evre(p, 0.4, 0.6), "10 m/s, yukarı doğru.", 210, TC.ivme);
  } else if (f === "birak") {
    const t = 4 * sinirla((p - 0.08) / 0.8); saydam(ctx, 1, () => olcuDusey(ctx, 58, Y(H), YER, TC.konum)); etik(ctx, "40 m", 32, Y(20), { renk: TC.konum }); olay(ctx, 120, U, 0, t, { hizala: 34 });
    sag(1, "Bırakıldı: *v*₀ = 10 m/s yukarı", 96, TC.ivme); sag(1, `*t* = ${sn(t)} s`, 134); sag(1, `paket: ${sn(yukseklik(H, U, t), 0)} m,  balon: ${sn(H + U * t, 0)} m`, 166);
    sag(evre(p, 0.3, 0.4), "1 s: tepe, 45 m", 214, TC.konum); sag(evre(p, 0.88, 0.96), "4 s: yere varır", 246, TC.konum); sag(evre(p, 0.88, 0.96), "0 = 40 + 10·4 − 5·4²", 284);
  } else if (f === "dusey") {
    const t = 4 * sinirla((p - 0.3) / 0.62); olay(ctx, 76, U, 0, t, { hizala: 34 }); olay(ctx, 206, -U, 0, t, { hizala: 34 }); etik(ctx, "bırakılan", 86, YER + 24); etik(ctx, "aşağı atılan", 226, YER + 24);
    sag(evre(p, 0, 0.12), "Balona göre 20 m/s aşağı", 96); sag(evre(p, 0.12, 0.24), "yere göre: 10 m/s aşağı", 128, TC.ivme); sag(1, `*t* = ${sn(t)} s`, 176); sag(evre(p, 0.62, 0.7), "aşağı atılan: 2 s", 224, TC.konum); sag(evre(p, 0.92, 0.98), "bırakılan: 4 s", 256, TC.konum);
  } else if (f === "yatay") {
    const t = 4 * sinirla((p - 0.2) / 0.68); olay(ctx, 70, U, 15, t); saydam(ctx, evre(p, 0.88, 0.96), () => { olcuYatay(ctx, YER + 16, 70, 70 + PX * 60, TC.konum); etik(ctx, "60 m", 70 + PX * 30, YER + 28, { renk: TC.konum }); });
    sag(evre(p, 0, 0.1), "Balona göre 15 m/s yatay", 80); sag(evre(p, 0.08, 0.18), "yatay: 15 m/s (değişmez)", 112, TC.hiz); sag(evre(p, 0.08, 0.18), "düşey: 10 m/s yukarı", 144, TC.ivme); sag(1, `*t* = ${sn(t)} s`, 192); sag(evre(p, 0.88, 0.96), "süre: 4 s (bırakılanla aynı)", 236, TC.konum); sag(evre(p, 0.9, 0.98), "uzaklık: 15·4 = 60 m", 268, TC.konum);
  } else {
    [["bırakılan", U, 0, "4 s"], ["aşağı atılan", -U, 0, "2 s"], ["yatay atılan", U, 15, "4 s, 60 m"]].forEach(([ad, v, vx, s], i) => { const x = [70, 190, 330][i]; balon(ctx, x, Y(H)); const T = ucus(H, v); saydam(ctx, 1, () => yorunge(ctx, [], Array.from({ length: 41 }, (_, k) => { const q = T * evre(p, 0.05 + 0.2 * i, 0.4 + 0.2 * i) * k / 40; return [x + (vx ? 0 : 30) + PX * vx * q, Y(yukseklik(H, v, q))]; }))); etik(ctx, ad, x + (vx ? 95 : 12), YER + 24); saydam(ctx, evre(p, 0.35 + 0.2 * i, 0.5 + 0.2 * i), () => etik(ctx, s, x + (vx ? 95 : 12), Y(H + 34), { renk: TC.konum })); });
  }
  yazi(ctx, { yuksel: "Yükselen gezi balonu", birak: "Paket bırakılıyor", dusey: "Düşey atış", yatay: "Yatay atış", ozet: "Üç atış yan yana" }[f], f === "ozet" ? 16 : 296, f === "ozet" ? 30 : 42, { ag: 800 });
}
export const model = { yukseklik, ucus };
