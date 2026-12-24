// "Dört kuvvet" oyunu, 9. sınıf Doğadaki Temel Kuvvetler (web'e özel, 2026-12-24).
import { TC, kalem, ok, etiket, disk, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { oyunYap, say, nb, adimla, tutamak } from "./oyunCati.js";
import { g, kaydir } from "./_devreOyun.js";
import { secBolum } from "./_secimOyun.js";
import { kutucuk, dolu, cember, insan } from "../sahneler/_enerjiMavi.js";
import { araba, bayrak } from "../sahneler/_yol.js";
import { kafes, vek, P } from "../sahneler/_vektor.js";
export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Dört kuvvet", formuller: ["Güçlü > elektromanyetik > zayıf > kütle çekim"],
  bolumler: [
    secBolum({ ad: "Kim yapıyor?", L: ["güçlü nükleer", "elektromanyetik", "zayıf nükleer", "kütle çekim"], gorev: "Bu olayda baskın olan kuvvet hangisi?", basari: "Doğru kuvvet!", yanlis: "Bu kuvvet değil", sayilar: [{ r: "uydu", m: "Uydu Dünya çevresinde dolanır", d: 3, n: "Büyük kütle çekiyor" }, { r: "pusula", m: "Pusula iğnesi döner", d: 1, n: "Mıknatıslık hangi kuvvetin parçası?" }, { r: "cekirdek", m: "Çekirdekte protonlar dağılmaz", d: 0, n: "İtmeyi yenen kuvvet" }, { r: "birlesme", m: "Güneş'te bir proton nötrona dönüşür", d: 2, n: "Parçacığın türü değişiyor" }, { r: "atom", m: "Elektron, atomun içinde kalır", d: 1, n: "Zıt yükler çeker" }, { r: "fren", m: "Sürtünme bisikleti yavaşlatır", d: 1, n: "Atomların elektronları etkileşir" }] }),
    secBolum({ ad: "Özelliğinden tanı", L: ["güçlü nükleer", "elektromanyetik", "zayıf nükleer", "kütle çekim"], gorev: "Hangi kuvvet anlatılıyor?", basari: "Tanıdın!", yanlis: "Bu özellik onun değil", sayilar: [{ r: "elma", m: "En zayıf, yalnızca çeker", d: 3, n: "Ağırlığın kaynağı" }, { r: "yukler", m: "Hem çeker hem iter", d: 1, n: "Yüklere etki eder" }, { r: "cekirdek", m: "En güçlü, menzili çekirdek boyu", d: 0, n: "Proton ve nötronu tutar" }, { r: "donusum", m: "Parçacığın türünü değiştirir", d: 2, n: "Menzili en kısa olan" }] }),
    { ad: "Ay'da tart", sayilar: [{ W: 120 }, { W: 60 }, { W: 180 }, { W: 90 }, { W: 150 }], gorev: (s) => `Ay'da çekim altıda bir. Dünya'da ${nb(s.W, "N")} gelen çanta orada kaç N?`, dugme: "TART", basari: "Doğru tarttın!", kart: [486, 190, 144], ipucu: (s) => ["Kütle aynı, çekim az", `${s.W} / 6`], cozum: (s) => `${s.W} / 6 = ${nb(s.W / 6, "N")}`,
      ilk: () => 40, surukle: (y, px, py) => adimla((py - 130) / 3.4, 1, 5, 55), sure: () => 1.6, iyi: (y) => Math.abs(y.q - y.s.W / 6) <= 1, fark: (y) => (y.q < y.s.W / 6 ? "Biraz daha ağır" : "O kadar ağır değil"),
      sahne(ctx, w, y, u, o) { const s = y.s, k = g(u, o, 1.6), T = (x, ad, F, r, yc) => { kalem(ctx, [[x - 60, 84], [x + 60, 84]], TC.cizgi, 4); kalem(ctx, [[x, 84], [x, 98], ...Array.from({ length: 16 }, (_, i) => [x + (i % 2 ? 13 : -13), 98 + ((yc - 106) * (i + 0.5)) / 16]), [x, yc - 8], [x, yc]], TC.soluk, 2.6); kutucuk(ctx, x - 26, yc, 52, 40, TC.ivme, 0.5, 2.6); etiket(ctx, ad, x + 72, 100, r, "leading"); if (F != null) etiket(ctx, nb(F, "N", 0), x + 40, yc + 20, TC.ivme, "leading"); }; T(180, "Dünya", s.W, TC.hiz, 270); const z = 130 + 3.4 * ((s.W / 6) * k); T(440, "Ay", k ? (s.W / 6) * k : null, TC.konum, Math.max(z, 122)); const Q = 130 + 3.4 * y.q; kalem(ctx, [[350, Q], [440, Q]], TC.hiz, 2.6, { kesik: [7, 5] }); if (o.hazir) tutamak(ctx, 350, Q, o.nefes, TC.hiz); etiket(ctx, nb(y.q, "N"), 330, Q, TC.hiz, "trailing"); return [440, 130 + (3.4 * s.W) / 6]; },
      okuma: (y, b) => [{ ad: "Dünya'da", deger: `${y.s.W}`, birim: "N" }, { ad: "Tahminin", deger: `${y.q}`, birim: "N" }, { ad: "Ay'da", deger: b ? say(y.s.W / 6) : "?", birim: "N" }] },
  ],
});
