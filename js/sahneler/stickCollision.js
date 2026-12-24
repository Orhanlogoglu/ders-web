// `stickCollision` (12. sınıf Kuvvet ve Hareket, Maarif: esnek olmayan çarpışma; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, insan } from "./_enerjiMavi.js";
import { grafik, ond, bayrak, kosucu, araba } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, YER, GUNES, YESIL, MOR, elips, daire, kure, teker, kivrik } from "./_gok.js";
import { arabacik, top, vOk, roket, yay } from "./_itme.js";
export const fazlar = [{ name: "carp", duration: 9 }, { name: "enerji", duration: 8 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const Y = 210, k = 0.42, u = 30; toprak(ctx, 14, 345, Y); const x = p < k ? 40 + 6 * u * p / k * 0.42 : 0, C = 40 + 6 * u * 0.42, z = Math.max(0, p - k);

  if (f === "carp") { const xa = p < k ? x : C + 2 * u * z, xb = (p < k ? C : C + 2 * u * z) + 57; arabacik(ctx, xb, Y, TC.ivme, "4 kg", 62); arabacik(ctx, xa, Y, TC.hiz, "2 kg", 50); if (p < k) { vOk(ctx, xa, Y - 58, 66, TC.hiz, "6 m/s"); m(ctx, 1, "durgun", xb, Y - 58, TC.ivme, "center", 16); } else vOk(ctx, xa + 20, Y - 58, 34, TC.konum, "2 m/s"); m(ctx, 1, "önce: 2 · 6 = 12", 36, 270, TC.hiz); m(ctx, e(0.5, 0.6), "sonra: 6 · 2 = 12 kg·m/s", 36, 302, TC.konum); satir(ctx, e, [["Kenetlenen arabalar", 0, 0], ["2 · 6 = (2 + 4) · *v*", TC.konum, 3.4], ["*v* = 2 m/s", TC.konum, 4.4], ["Momentum korundu.", YESIL, 5.6]], 362, 130); return; }
  const B = (y, q, c, s) => { m(ctx, 1, s, 46, y - 18, c); if (q > 0) kutucuk(ctx, 46, y, 7.4 * q, 26, c, 0.5, 2); }; ctx.clearRect(0, 0, 0, 0); B(104, 36, TC.hiz, "önce: ½ · 2 · 6² = 36 J"); const g = e(0.25, 0.45); saydam(ctx, g, () => { B(262, 12, TC.konum, "sonra: ½ · 6 · 2² = 12 J"); kutucuk(ctx, 46 + 7.4 * 12, 262, 7.4 * 24, 26, TC.kuvvet, 0.25, 2); yazi(ctx, "24 J ısı, ses", 46 + 7.4 * 24, 275, { hiza: "center", boyut: 16, renk: TC.kuvvet, ag: 700 }); }); satir(ctx, e, [["Kinetik enerji", TC.kuvvet, 0], ["korunmadı.", TC.kuvvet, 0], ["Bir kısmı ısıya, sese", 0, 3], ["ve şekil değişimine", 0, 3], ["dönüştü.", 0, 3]], 362, 120);
}
