// `newtonCradle` (12. sınıf Kuvvet ve Hareket, Maarif: eşit kütlelerin çarpışması; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, roket, yay } from "./_itme.js";
export const fazlar = [{ name: "bir", duration: 9 }, { name: "iki", duration: 9 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const n = f === "bir" ? 1 : 2, R = 19, L = 170, s = Math.cos(2.2 * t), A = 0.55; kalem(ctx, [[60, 84], [300, 84]], TC.cizgi, 5); for (let i = 0; i < 5; i++) { const x = 104 + 2 * R * i, a = i < n ? A * Math.max(0, s) : i >= 5 - n ? A * Math.min(0, s) : 0, P = [x - L * Math.sin(a), 84 + L * Math.cos(a)]; kalem(ctx, [[x, 84], P], TC.soluk, 1.8); kure(ctx, ...P, R - 1, a > 0.01 ? TC.hiz : a < -0.01 ? TC.ivme : TC.cizgi, 0.5); }
  satir(ctx, e, n === 1 ? [["Eşit kütleli, esnek", 0, 0], ["çarpışmada toplar", 0, 0], ["hızlarını değiştirir.", TC.konum, 1.5], ["Bir top gelir,", TC.hiz, 3.5], ["bir top çıkar.", TC.ivme, 3.5]] : [["İki top gelirse", TC.hiz, 0], ["iki top çıkar.", TC.ivme, 0], ["Tek top 2 kat hızla", 0, 2.5], ["çıksaydı momentum", 0, 2.5], ["korunur, enerji 2 kat", 0, 2.5], ["olurdu: olamaz.", TC.kuvvet, 5]], 366, 110);
}
