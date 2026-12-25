// `setOps` (Matematik, 9. sınıf Sayılar: küme işlemleri; web'e özel, 2026-12-25).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey, etiket } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu } from "./_enerjiMavi.js";
import { m, satir } from "./_guvenlik.js";
import { PI2, YESIL, MOR, daire } from "./_gok.js";
import { gen, yz, kes, us, dogru, uc, aralik, bolge } from "./_mat.js";
export const fazlar = [{ name: "kesisim", duration: 6 }, { name: "birlesim", duration: 6 }, { name: "fark", duration: 6 }, { name: "tumleme", duration: 6 }];
const SURE = Object.fromEntries(fazlar.map((x) => [x.name, x.duration]));
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, t = p * SURE[f], e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const A = [135, 222, 82], B = [222, 222, 82], yA = () => ctx.arc(...A, 0, 7), yB = () => ctx.arc(...B, 0, 7), yE = () => ctx.rect(24, 98, 310, 236), k = 0.6 * e(0.1, 0.4);
  if (f === "kesisim") { ctx.save(); ctx.beginPath(); yA(); ctx.clip(); bolge(ctx, TC.konum, k, yB); ctx.restore(); }
  if (f === "birlesim") { bolge(ctx, TC.konum, k, yA); ctx.save(); ctx.beginPath(); yE(); ctx.moveTo(A[0] + A[2], A[1]); yA(); ctx.clip("evenodd"); bolge(ctx, TC.konum, k, yB); ctx.restore(); }
  if (f === "fark") { ctx.save(); ctx.beginPath(); yE(); ctx.moveTo(B[0] + B[2], B[1]); yB(); ctx.clip("evenodd"); bolge(ctx, TC.konum, k, yA); ctx.restore(); }
  if (f === "tumleme") bolge(ctx, TC.konum, k, () => { yE(); ctx.moveTo(A[0] + A[2], A[1]); yA(); }, "evenodd");
  kutucuk(ctx, 24, 98, 310, 236, TC.soluk, 0.03, 2.4); daire(ctx, ...A, TC.hiz, 3.2); daire(ctx, ...B, TC.kuvvet, 3.2); yz(ctx, 1, "*E*", 42, 116, TC.soluk, 22); yz(ctx, 1, "*A*", 84, 138, TC.hiz, 24); yz(ctx, 1, "*B*", 274, 138, TC.kuvvet, 24);
  for (const [n, x, y] of [[1, 86, 200], [2, 88, 252], [3, 178, 200], [4, 178, 250], [5, 270, 200], [6, 268, 252], [7, 48, 312], [8, 312, 312]]) yz(ctx, 1, String(n), x, y, TC.cizgi, 24);
  satir(ctx, e, { kesisim: [["Kesişim: ikisinde de", 0, 0], ["bulunan elemanlar", 0, 0], ["*A* ∩ *B* = {3, 4}", TC.konum, 3], ["“ve” diye düşün.", TC.soluk, 5]], birlesim: [["Birleşim: en az birinde", 0, 0], ["bulunan elemanlar", 0, 0], ["*A* ∪ *B* =", TC.konum, 3], ["{1, 2, 3, 4, 5, 6}", TC.konum, 3], ["“veya” diye düşün.", TC.soluk, 5]], fark: [["Fark: *A*'da olup", 0, 0], ["*B*'de olmayanlar", 0, 0], ["*A* \\ *B* = {1, 2}", TC.konum, 3], ["*B* \\ *A* = {5, 6}", TC.soluk, 5]], tumleme: [["Tümleme: evrensel küme", 0, 0], ["*E*'de olup *A*'da", 0, 0], ["olmayanlar", 0, 0], ["*A*′ = {5, 6, 7, 8}", TC.konum, 4]] }[f], 350, 135);
}
