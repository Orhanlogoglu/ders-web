// `lensTypes` (11. sınıf Optik; web'e özel, 2026-12-24): yakınsak ve ıraksak mercek, O ve F, suda odak uzaklığı artar (n = 1,5 cam: f suda yaklaşık 3,9 kat).
import { TC, saydam, evre, kalem, karistir, alfaRenk, olcuYatay } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { isin } from "./_optik.js";
import { eleman } from "./_goruntu.js";
import { altYazi } from "./_ozelIsinSahnesi.js";
export const fazlar = [{ name: "yakinsak", duration: 6 }, { name: "iraksak", duration: 6 }, { name: "elemanlar", duration: 5 }, { name: "su", duration: 7 }];
/** Camdan ince merceğin odak uzaklığının havadakine oranı. */
export const odakOrani = (nOrtam, n = 1.5) => (n - 1) / (n / nOrtam - 1);
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const X = f === "su" ? 230 : 292, Y = 185, son = 560, fp = f === "iraksak" ? -150 : f === "su" ? 72 * karistir(1, odakOrani(1.333), e(0.35, 0.75)) : 150;
  if (f === "su") { const g = e(0.2, 0.35); saydam(ctx, g * 0.22, () => { ctx.fillStyle = TC.hiz; ctx.fillRect(6, 45, 573, 280); }); }
  eleman(ctx, { tur: "mercek", x: X, y: Y, s: 1, f: fp, H: 115 }, 16, 569, false);
  if (f !== "elemanlar") for (const o of [-80, -40, 0, 40, 80]) { const L = son - X, k = -o / fp; let u = L; if (k) u = Math.min(L, o * k > 0 ? (128 - Math.abs(o)) / Math.abs(k) : (Math.abs(o) + 60) / Math.abs(k)); isin(ctx, [[24, Y + o], [X, Y + o], [X + u, Y + o + k * u]], f === "su" ? 1 : e(0, 0.55)); if (fp < 0) kalem(ctx, [[X, Y + o], [X + fp, Y]], TC.cizgi, 1.5, { kesik: [6, 6], oran: e(0.5, 0.75) }); }
  const n = (x, m, g = 1, renk = TC.konum) => saydam(ctx, g, () => { ctx.beginPath(); ctx.arc(x, Y, 4.5, 0, 7); ctx.fillStyle = renk; ctx.fill(); etik(ctx, m, x, Y + 24, { renk }); });
  if (f === "yakinsak") { n(X + fp, "F", e(0.5, 0.65)); altYazi(ctx, e(0.55, 0.7), "Ortası kalın mercek paralel ışınları F'de toplar."); }
  if (f === "iraksak") { n(X + fp, "F", e(0.7, 0.8)); altYazi(ctx, e(0.7, 0.85), "Kenarları kalın mercek dağıtır: uzantılar F'de toplanır."); }
  if (f === "elemanlar") { n(X, "O", e(0, 0.15)); n(X - 150, "F", e(0.2, 0.35)); n(X + 150, "F", e(0.2, 0.35)); saydam(ctx, e(0.45, 0.6), () => { olcuYatay(ctx, 275, X, X + 150, TC.ivme); etik(ctx, "*f*", X + 75, 275, { renk: TC.ivme }); olcuYatay(ctx, 275, X - 150, X, TC.ivme); etik(ctx, "*f*", X - 75, 275, { renk: TC.ivme }); }); etik(ctx, "asal eksen", 78, Y - 18, { renk: TC.soluk }); altYazi(ctx, e(0.6, 0.75), "O: optik merkez. İki yanda birer odak vardır."); }
  if (f === "su") { n(X + fp, "F"); etik(ctx, p < 0.28 ? "hava" : "su", 60, 66, { renk: TC.hiz }); altYazi(ctx, e(0.75, 0.88), "Suda ışık daha az kırılır: odak uzaklığı artar."); }
}
export const model = { odakOrani };
