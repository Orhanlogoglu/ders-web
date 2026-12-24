// `branchesTwo` (9. sınıf Fizik Biliminin Alt Dalları: katı hâl, atom, nükleer, yüksek enerji ve plazma; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim, RENKLER } from "./_bilim.js";
export const fazlar = [{ name: "kati", duration: 7 }, { name: "atom", duration: 8 }, { name: "nukleer", duration: 7 }, { name: "yuksek", duration: 8 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const D = {
    kati: ["kristal", [["Katı hâl fiziği", TC.konum, 0], ["Katıların yapısı ve", 0, 1.4], ["yarı iletkenler", 0, 1.4], ["Çip, LED, mıknatıs", TC.hiz, 3.6]]],
    atom: ["atom", [["Atom fiziği", TC.konum, 0], ["Elektron düzey", 0, 1.4], ["değiştirince atom", 0, 1.4], ["ışık yayar.", 0, 1.4], ["Lazer, atom saati", TC.hiz, 4]]],
    nukleer: ["cekirdek", [["Nükleer fizik", TC.konum, 0], ["Çekirdeğin yapısı", 0, 1.4], ["ve tepkimeleri", 0, 1.4], ["Nükleer santral,", TC.hiz, 3.6], ["Güneş'in enerjisi", TC.hiz, 3.6]]],
    yuksek: ["carpisma", [["Yüksek enerji ve", TC.konum, 0], ["plazma fiziği", TC.konum, 0], ["Temel parçacıklar,", 0, 1.6], ["iyonlaşmış gaz", 0, 1.6], ["Hızlandırıcı, yıldırım", TC.hiz, 4]]],
  }[f]; saydam(ctx, e(0, 0.08), () => resim(ctx, D[0], 185, 190, kare.oynayanIlerleme * 7, 2.3)); satir(ctx, e, D[1], 362, 96);
}
