// `tipToTail` (9. sınıf Vektörler: uç uca ekleme; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
export const fazlar = [{ name: "tasi", duration: 8 }, { name: "bileske", duration: 7 }, { name: "sira", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const K = { x: 96, y: 312, b: 36 }, Kv = [5, 1], Lv = [-1, 2], Rv = [4, 3]; kafes(ctx, K, -2, 6, -1, 6); if (f === "sira") { vek(ctx, K, [0, 0], Lv, TC.ivme, "L", { q: e(0, 0.2) }); vek(ctx, K, Lv, Kv, TC.hiz, "K", { q: e(0.2, 0.4) }); } else { const s = f === "tasi" ? e(0.4, 0.8) : 1; vek(ctx, K, [0, 0], Kv, TC.hiz, "K", { yan: -1 }); vek(ctx, K, [5 * s, s], Lv, TC.ivme, "L", { yan: s < 0.5 ? 1 : -1 }); } if (f !== "tasi") vek(ctx, K, [0, 0], Rv, TC.konum, "R", { q: f === "sira" ? e(0.45, 0.65) : e(0, 0.35), kal: 6, yan: f === "sira" ? -1 : 1 }); satir(ctx, e, { tasi: [["L'yi yönünü ve boyunu", 0, 0], ["değiştirmeden taşı.", 0, 0], ["Başlangıcı K'nın", TC.ivme, 3], ["ucuna gelsin.", TC.ivme, 3]], bileske: [["İlk başlangıçtan son", TC.konum, 0], ["uca çiz: bileşke R", TC.konum, 0], ["4 kare sağa,", 0, 3.4], ["3 kare yukarı", 0, 3.4]], sira: [["Önce L, sonra K:", 0, 0], ["bileşke yine aynı.", TC.konum, 3.6], ["K + L = L + K", TC.konum, 3.6]] }[f], 370, 110);
}
