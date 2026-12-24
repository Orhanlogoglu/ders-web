// `thermosLayers` (9. sınıf Isı Aktarım Yolları: termos üç yolu da keser; web'e özel, 2026-12-24).
import { TC, saydam, evre, kalem, ok, disk, sinirla, alfaRenk, olcuYatay, olcuDusey } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { kutucuk, dolu, cember, insan } from "./_enerjiMavi.js";
import { grafik, ond, araba, kosucu, tren, yol, bayrak } from "./_yol.js";
import { m, satir, toprak } from "./_guvenlik.js";
import { PI2, egri, sinus, can, tavan, sarkac, yay, halkalar, kutle } from "./_dalga.js";
import { resim } from "./_bilim.js";
import { kafes, vek } from "./_vektor.js";
import { calNot, renkT, termo, isitici, isiOk, parca, bardak } from "./_isi.js";
export const fazlar = [{ name: "bosluk", duration: 7 }, { name: "ayna", duration: 7 }, { name: "kapak", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam);
  const c0 = [185, 200], C = (r, c, k) => kalem(ctx, [[185 - r, 110], [185 - r, 300 - (62 - r)], [185 + r, 300 - (62 - r)], [185 + r, 110]], c, k); C(70, TC.cizgi, 5); C(52, f === "ayna" ? TC.konum : TC.cizgi, f === "ayna" ? 6 : 3.4); dolu(ctx, [[137, 140], [233, 140], [233, 288], [137, 288]], renkT(85), 0.4); kutucuk(ctx, 138, 88, 94, 34, f === "kapak" ? TC.konum : TC.ivme, 0.6, 3); m(ctx, 1, "sıcak çay", c0[0], 210, TC.cizgi, "center", 17); const k = e(0.1, 0.5); if (f === "bosluk") { for (const [x, d] of [[134, -1], [236, 1]]) for (const y of [170, 230]) { isiOk(ctx, x - d * 26, y, x + d * 4, y, TC.kuvvet, p * 5, 4, 4); kalem(ctx, [[x + d * 8 - 6, y - 8], [x + d * 8 + 6, y + 8]], TC.kuvvet, 4); } m(ctx, 1, "hava yok", 268, 326, TC.hiz, "left", 16); ok(ctx, 290, 314, 248, 270, TC.hiz, 3); } else if (f === "ayna") for (const [x, d] of [[131, -1], [239, 1]]) for (const y of [180, 240]) { isiOk(ctx, x - d * 34, y, x, y - 14, TC.konum, p * 5, 3, 3); isiOk(ctx, x, y - 14, x - d * 34 * k, y - 14 - 14 * k, TC.konum, p * 5, 3, 3); } else { for (const x of [160, 185, 210]) isiOk(ctx, x, 176, x, 176 - 46 * k, TC.kuvvet, p * 5, 4); m(ctx, 1, "yalıtkan kapak", 185, 70, TC.konum, "center", 16); } satir(ctx, e, { bosluk: [["Çift duvarın arası", TC.hiz, 0], ["boş: iletim ve", TC.hiz, 0], ["konveksiyon yok.", TC.hiz, 0]], ayna: [["İç yüzey ayna gibi", TC.konum, 0], ["parlak:", TC.konum, 0], ["ışımayı geri", 0, 2], ["yansıtır.", 0, 2]], kapak: [["Kapak, ısınan havanın", TC.konum, 0], ["ve buharın kaçmasını", TC.konum, 0], ["önler.", TC.konum, 0], ["Soğuk içeceği de aynı", 0, 4], ["yolla soğuk tutar.", 0, 4]] }[f], 366, 130);
}
