// `motorTurn` (11. sınıf Elektrik ve Manyetizma; web'e özel, öğretmen notu 2026-12-24): doğru akım motoru: çerçevenin dönmesi ve komütatör (eksen boyunca bakış).
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuYatay, olcuDusey, yukIsareti, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi, sayfaSimge, kutup, ucOk, ALAN, AKIM, KUVVET } from "./_manyetikKuvvet.js";
import { kutucuk, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, direnc } from "./_devre.js";
import { m, satir, bolge, akimlar, cemberNk, kapali } from "./_manyetikEk.js";
export const fazlar = [{ name: "kuvvet", duration: 7 }, { name: "yok", duration: 8 }, { name: "komutator", duration: 10 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const C = [180, 195], R = 82, k = f === "komutator", q = f === "kuvvet" ? 20 - 90 * e(0.12, 0.9) : f === "yok" ? -90 + 70 * Math.exp(-3.4 * p) * Math.cos(p * 22) : 20 - 720 * p, r = q * Math.PI / 180, v = [R * Math.cos(r), -R * Math.sin(r)], sag = Math.cos(r) >= 0;
  kutucuk(ctx, 22, 130, 46, 130, TC.kuvvet, 0.35); kutucuk(ctx, 292, 130, 46, 130, TC.hiz, 0.35); yazi(ctx, "N", 45, 195, { hiza: "center", ag: 800, boyut: 24 }); yazi(ctx, "S", 315, 195, { hiza: "center", ag: 800, boyut: 24 }); for (const y of [118, 156, 234, 272]) ok(ctx, 76, y, 284, y, alfaRenk(ALAN, 0.35), 1.8); kalem(ctx, cemberNk(...C, R), alfaRenk(TC.cizgi, 0.25), 1.4, { kesik: [6, 6] }); kalem(ctx, [[C[0] - v[0], C[1] - v[1]], [C[0] + v[0], C[1] + v[1]]], TC.cizgi, 5);
  for (const s of [0, 1]) { const o = r + s * Math.PI; kalem(ctx, Array.from({ length: 13 }, (_, i) => { const a = o - 1.35 + 2.7 * i / 12; return [C[0] + 21 * Math.cos(a), C[1] - 21 * Math.sin(a)]; }), s ? TC.konum : TC.ivme, 6); } if (k) { kutucuk(ctx, C[0] + 25, C[1] - 7, 13, 14, TC.cizgi, 0.6); kutucuk(ctx, C[0] - 38, C[1] - 7, 13, 14, TC.cizgi, 0.6); }
  [["K", 1], ["L", -1]].forEach(([ad, s]) => { const x = C[0] + s * v[0], y = C[1] + s * v[1], ic = k ? (s > 0) === sag : s > 0, F = ic ? 50 : -50; ok(ctx, x, y, x, y + F, KUVVET, 4.4); sayfaSimge(ctx, x, y, ic ? -1 : 1, { r: 14, renk: AKIM, dolgu: true }); yazi(ctx, ad, x - s * v[0] * 0.3 - s * v[1] * 0.2, y - s * v[1] * 0.3 + s * v[0] * 0.2, { hiza: "center", ag: 800 }); });
  if (k) { satir(ctx, p, [["Komütatör akımı her", 0, 0], ["yarım turda çevirir:", 0, 0], ["sağdaki kenarda hep ⊗", AKIM, 1], ["Hep aynı yönde döner.", TC.konum, 2]], 358, 66); const A = grafik(ctx, { x: 385, y: 232, w: 160, h: 90 }, { x: [0, 720], y: [0, 1], xs: [180, 360, 540, 720], ys: [], yAd: "tork", xAd: "açı (°)", renk: KUVVET }); A.egri((t) => Math.abs(Math.cos((20 - t) * Math.PI / 180)), 0, 720 * p, KUVVET, 3); return; }
  satir(ctx, p, f === "kuvvet" ? [["Karşılıklı kenarlarda", 0, 0], ["akımlar zıt yönlü:", AKIM, 0], ["K ⊗: kuvvet aşağı", KUVVET, 1], ["L ⊙: kuvvet yukarı", KUVVET, 2], ["Kuvvet çifti çerçeveyi", TC.konum, 4], ["döndürür.", TC.konum, 4]] : [["Akım hep aynı yönde", AKIM, 0], ["kalsaydı:", AKIM, 0], ["çerçeve dik konumu", 0, 2], ["geçince tork ters döner.", KUVVET, 2], ["Sallanır ve durur.", TC.konum, 4]], 358);
}
