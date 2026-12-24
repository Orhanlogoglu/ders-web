// "Ekibi kur" oyunu, 9. sınıf Kariyer Keşfi (web'e özel, 2026-12-24).
import { TC, kalem, ok, etiket, disk, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { oyunYap, say, nb, adimla, tutamak } from "./oyunCati.js";
import { g } from "./_devreOyun.js";
import { secBolum } from "./_secimOyun.js";
import { kutucuk, dolu, insan } from "../sahneler/_enerjiMavi.js";
import { grafik } from "../sahneler/_yol.js";
import { egri } from "../sahneler/_dalga.js";
const DER = (s) => (s.v * s.t) / 2;
export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Ekibi kur", formuller: ["Kurum → çalışma alanı → alt dal → meslek"],
  bolumler: [
    secBolum({ ad: "Kimi çağıralım?", L: ["medikal fizikçi", "jeofizik mühendisi", "optik mühendisi", "meteorolog"], gorev: "Bu iş için ekibe kimi çağırırsın?", basari: "Ekip tamam!", yanlis: "Bu iş onun alanı değil", sayilar: [{ r: "mr", m: "MR cihazının ayarı denetlenecek", d: 0, n: "İş hastanede" }, { r: "sismik", m: "Yer altında maden aranacak", d: 1, n: "Yer altını ölçümle inceler" }, { r: "mercek", m: "Kamera merceği tasarlanacak", d: 2, n: "Işıkla çalışır" }, { r: "ruzgar", m: "Yarının rüzgârı tahmin edilecek", d: 3, n: "Hava olaylarını inceler" }, { r: "atom", m: "Işın tedavisinin dozu planlanacak", d: 0, n: "İş hastanede" }] }),
    secBolum({ ad: "Hangi kurum?", L: ["TENMAK", "MTA", "TUA", "CERN"], gorev: "Bu çalışma hangi kurumun işi?", basari: "Doğru kurum!", yanlis: "Bu kurumun alanı başka", sayilar: [{ r: "carpisma", m: "Parçacıkları çarpıştırmak", d: 3, n: "Avrupa'nın parçacık merkezi" }, { r: "sismik", m: "Maden ve jeotermal kaynak aramak", d: 1, n: "Adında maden var" }, { r: "cekirdek", m: "Nükleer teknoloji araştırmak", d: 0, n: "Enerji ve nükleer araştırma" }, { r: "roket", m: "Türkiye'nin uzay işlerini planlamak", d: 2, n: "Uzay ajansı" }] }),
    { ad: "Yer altını dinle", sayilar: [{ v: 3, t: 2 }, { v: 2, t: 3 }, { v: 4, t: 1 }, { v: 3, t: 1 }, { v: 4, t: 2 }], gorev: (s) => `Ek bilgi: dalga saniyede ${nb(s.v, "km")} gider, yankı ${nb(s.t, "s")} sonra gelir. Katman nerede?`, dugme: "ÖLÇ", basari: "Katmanı buldun!", kart: [392, 50, 236], ipucu: (s) => ["Dalga iner ve çıkar", `İniş süresi: ${nb(s.t / 2, "s")}`], cozum: (s) => `${s.v} · ${s.t} / 2 = ${nb(DER(s), "km")}`,
      ilk: (s) => (DER(s) === 1.5 ? 3 : 1.5), surukle: (y, px, py) => adimla((py - 150) / 46, 0.5, 0.5, 4.5), sure: () => 2, iyi: (y) => Math.abs(y.q - DER(y.s)) < 0.1, fark: (y) => (y.q < DER(y.s) ? "Katman daha derinde" : "Katman daha yukarıda"),
      sahne(ctx, w, y, u, o) { const s = y.s, Y = 150, k = g(u, o, 2), D = Y + 46 * DER(s), Q = Y + 46 * y.q; kalem(ctx, [[60, Y], [580, Y]], TC.ivme, 4); kutucuk(ctx, 200, Y - 30, 46, 24, TC.cizgi, 0.3); etiket(ctx, "kaynak", 223, Y - 46, TC.soluk); disk(ctx, 340, Y - 8, 8, TC.hiz); etiket(ctx, "alıcı", 340, Y - 32, TC.hiz); for (let i = 1; i <= 4; i++) { kalem(ctx, [[84, Y + 46 * i], [96, Y + 46 * i]], TC.soluk, 2); etiket(ctx, `${i}`, 72, Y + 46 * i, TC.soluk); } kalem(ctx, [[90, Y], [90, 368]], TC.soluk, 2); etiket(ctx, "km", 106, 362, TC.soluk, "leading"); kalem(ctx, egri((x) => Q + 3 * Math.sin(x / 26), 120, 560, 60), TC.konum, 4); if (o.hazir) tutamak(ctx, 480, Q, o.nefes, TC.konum); etiket(ctx, nb(y.q, "km"), 510, Q + (Q > 330 ? -22 : 22), TC.konum, "leading"); if (k) { const a = Math.min(2 * k, 1), b = Math.max(2 * k - 1, 0); kalem(ctx, [[223, Y], [223 + 58 * a, Y + (D - Y) * a]], TC.kuvvet, 3); if (b) kalem(ctx, [[281, D], [281 + 58 * b, D + (Y - D) * b]], TC.kuvvet, 3); etiket(ctx, `*t* = ${nb(s.t * k, "s", 1)}`, 60, 84, TC.kuvvet, "leading"); } return [281, D]; },
      okuma: (y, b) => [{ ad: "Yankı süresi", deger: `${y.s.t}`, birim: "s" }, { ad: "Tahminin", deger: say(y.q), birim: "km" }, { ad: "Derinlik", deger: b ? say(DER(y.s)) : "?", birim: "km" }] },
  ],
});
