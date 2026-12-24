// `rotatingRing` (11. sınıf Elektrik ve Manyetizma; web'e özel, öğretmen notu 2026-12-24): çapı çevresinde dönen halkada akım yönü.
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuYatay, olcuDusey, yukIsareti, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi, sayfaSimge, kutup, ucOk, ALAN, AKIM, KUVVET } from "./_manyetikKuvvet.js";
import { kutucuk, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, direnc } from "./_devre.js";
import { m, satir, bolge, akimlar, cemberNk, kapali } from "./_manyetikEk.js";
export const fazlar = [{ name: "ceyrek", duration: 8 }, { name: "ikinci", duration: 8 }, { name: "nelere", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const q = f === "ceyrek" ? 85 * e(0.05, 0.8) : f === "ikinci" ? 95 + 80 * e(0.05, 0.8) : 50, c = Math.cos(q * Math.PI / 180), rx = Math.max(Math.abs(c) * 96, 4), P = cemberNk(180, 200, rx, 96), s = f === "nelere" && p > 0.5 ? 1 : -1; bolge(ctx, 24, 66, 338, 344, s, { adim: 46, a: 0.45 }); kalem(ctx, [[180, 56], [180, 356]], TC.soluk, 1.8, { kesik: [9, 6] }); kalem(ctx, kapali(P), TC.cizgi, 5); kalem(ctx, Array.from({ length: 15 }, (_, i) => { const a = 0.35 + 2.4 * i / 14; return [180 + 24 * Math.cos(a), 60 - 8 * Math.sin(a)]; }), TC.hiz, 3); ucOk(ctx, 158, 58, -2.3, 12, TC.hiz); akimlar(ctx, P, f === "ceyrek" ? -1 : f === "ikinci" ? 1 : s, 4, e(0.15, 0.28));
  satir(ctx, p, f === "ceyrek" ? [["Halka dönerken içinden", 0, 0], ["geçen ⊗ akı azalır.", ALAN, 0], ["Lenz: akım akıyı", 0, 2], ["korumaya çalışır,", 0, 2], ["o da ⊗ alan kurar:", ALAN, 3], ["saat yönünde.", AKIM, 4]] : f === "ikinci" ? [["Çeyrek turdan sonra", 0, 0], ["⊗ akı yeniden artar.", ALAN, 0], ["Akım buna karşı", 0, 2], ["⊙ alan kurar:", ALAN, 2], ["bize göre saat", AKIM, 4], ["yönünün tersi.", AKIM, 4]] : [["Akım yönü şunlara", 0, 0], ["bağlıdır:", 0, 0], ["alanın yönü,", ALAN, 1], ["akının artması ya da", AKIM, 2], ["azalması.", AKIM, 2], [s > 0 ? "Alan ⊙: akım ters" : "Alan ⊗: saat yönünde", TC.konum, 3], ["Öteki yana dönse de", TC.hiz, 5], ["akı azalır: yön aynı.", TC.hiz, 5]], 358);
}
