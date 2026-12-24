// `periscopePath` (11. sınıf Optik; web'e özel, 2026-12-24): 45°'lik iki paralel ayna ışını iki kez 90° saptırır.
import { TC, saydam, evre, kalem, taraliBlok, yerCizgisi } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { isin, ayna, goz, aciYay, normal, DER } from "./_optik.js";
export const fazlar = [{ name: "engel", duration: 4 }, { name: "ust", duration: 5 }, { name: "alt", duration: 5 }, { name: "sonuc", duration: 5 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), n = fazlar.findIndex((q) => q.name === f); arka(ctx, w, h, kare, ortam);
  const X = 250, A = 95, B = 285, sol = (g, m, y, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 24, y, { renk, ag: 700 }));
  yerCizgisi(ctx, 14, 571, 335); taraliBlok(ctx, 370, 150, 30, 185); kalem(ctx, [[520, 335], [520, 130]], TC.cizgi, 4); for (const [x, y, r] of [[520, 100, 30], [496, 122, 22], [544, 122, 22]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = TC.alt; ctx.fill(); kalem(ctx, Array.from({ length: 25 }, (_, i) => [x + r * Math.cos(i * Math.PI / 12), y + r * Math.sin(i * Math.PI / 12)]), TC.cizgi, 2); }
  const g0 = n ? 1 : 0; goz(ctx, 130, B, 1, 1.2);
  if (!n) { isin(ctx, [[498, 110], [402, 192]], e(0.1, 0.5)); sol(e(0.5, 0.65), "Duvar ışığı kesiyor:", 90); sol(e(0.5, 0.65), "göz ağacı göremez.", 120); }
  if (g0) {
    for (const s of [-34, 34]) kalem(ctx, [[X + s, s > 0 ? A + 32 : A - 32], [X + s, s > 0 ? B + 32 : B - 32]], TC.soluk, 2); ayna(ctx, X - 26, A + 26, X + 26, A - 26, -1); ayna(ctx, X - 26, B + 26, X + 26, B - 26, 1);
    const yol = [[490, A], [X, A], [X, B], [154, B]]; if (n === 1) isin(ctx, yol.slice(0, 3), e(0.1, 0.7)); else if (n === 2) { isin(ctx, yol.slice(0, 3)); isin(ctx, yol.slice(2), e(0.1, 0.5)); } else isin(ctx, yol);
    if (n < 3) { const y = n === 1 ? A : B, a = n === 1 ? -45 : 135; saydam(ctx, e(0.6, 0.75), () => { normal(ctx, X, y, a * DER, 0, 62); aciYay(ctx, X, y, 36, a * DER, (a + 45) * DER, TC.hiz); aciYay(ctx, X, y, 36, a * DER, (a - 45) * DER, TC.hiz); }); }
    if (n === 1) { sol(e(0.7, 0.85), "Üst ayna: *i* = 45°", 90); sol(e(0.7, 0.85), "Işın 90° döner", 120, TC.konum); } if (n === 2) { sol(e(0.7, 0.85), "Alt ayna: yine 90°", 90); sol(e(0.7, 0.85), "Işın göze gelir", 120, TC.konum); } if (n === 3) { sol(e(0.1, 0.3), "Giren ve çıkan ışın", 90); sol(e(0.1, 0.3), "birbirine paralel", 120, TC.konum); sol(e(0.5, 0.7), "Görüntü düz", 160); }
  }
}
