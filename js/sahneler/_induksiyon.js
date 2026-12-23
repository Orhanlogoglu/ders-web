// İndüksiyon ve transformatör sahnelerinin ortak teknik çizim parçaları (mıknatıs, lamba, demir çekirdek, akım oku, tel).
// Yalnızca çizim; fizik içermez. Renkler: _manyetikKuvvet.js düzeni.
import { TC, tebesir, tebesirCiz, saydam, alfaRenk, kalem, pano, olc, ok as teknikOk, kart } from "../anim/teknikCizim.js";
import { kutup as kutupBlok, harf, okUcu } from "./_manyetik.js";
import { yazi } from "./_manyetikKuvvet.js";

export const GERILIM = "#8CF0A8";
export const HALKA = "#DDC0FF";

/** Ok ucu; (dx, dy) ekran yönü. */
export function uc(ctx, x, y, dx, dy, boy = 13, renk = TC.konum) { okUcu(ctx, x, y, Math.atan2(dy, dx), boy, renk); }
/** İnce tebeşir teli (nokta dizisi). */
export function hat(ctx, nk, renk = TC.cizgi, kal = 2.6, kesik = null) { kalem(ctx, nk, renk, kal, { kesik }); }
/** Saydamlıklı çizim grubu. */
export const kapsa = (ctx, a, f) => saydam(ctx, a, f);
export function nokta(ctx, x, y, r, renk = TC.cizgi) { ctx.fillStyle = tebesir(ctx, renk, "yazi"); ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }

/** Dönebilen çubuk mıknatıs; aci: N ucu yönü (matematik, saat yönünün tersi). boy: tam uzunluk. */
export function donenMiknatis(ctx, cx, cy, aci, boy, kal, { boyut = 20 } = {}) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(-aci);
  kutupBlok(ctx, -boy / 2, -kal / 2, boy / 2, kal, TC.hiz); kutupBlok(ctx, 0, -kal / 2, boy / 2, kal, TC.kuvvet);
  ctx.restore();
  const c = Math.cos(aci) * boy / 4, s = Math.sin(aci) * boy / 4;
  harf(ctx, "N", cx + c, cy - s + 1, boyut); harf(ctx, "S", cx - c, cy + s + 1, boyut);
}
/** Kutup bloğu (dikey dikdörtgen) ve harfi; hafif perspektif derinliği. */
export function kutupBlogu(ctx, x, y, w, h, ad, derin = 8) {
  const renk = ad === "N" ? TC.kuvvet : TC.hiz;
  hat(ctx, [[x, y], [x + derin, y - derin * 0.6], [x + w + derin, y - derin * 0.6], [x + w + derin, y + h - derin * 0.6], [x + w, y + h]], alfaRenk(renk, 0.6), 1.3);
  hat(ctx, [[x + w, y], [x + w + derin, y - derin * 0.6]], alfaRenk(renk, 0.6), 1.3);
  kutupBlok(ctx, x, y, w, h, renk, 0.34);
  harf(ctx, ad, x + w / 2, y + h / 2 + 1, 22);
}
/** Ampul simgesi: halka, flaman; parlak 0…1 sarı ışıma ve ışın çizgileri. */
export function lamba(ctx, x, y, r, parlak, a = 1) {
  saydam(ctx, a, () => {
    if (parlak > 0.02) {
      const g = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 2.6);
      g.addColorStop(0, alfaRenk("#FFD84A", 0.8 * parlak)); g.addColorStop(1, alfaRenk("#FFD84A", 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 2.6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = TC.alt; ctx.fill();
    ctx.fillStyle = alfaRenk("#FFD84A", 0.85 * parlak); ctx.fill(); tebesirCiz(ctx, TC.cizgi, 2.2);
    hat(ctx, [[x - r * 0.5, y + r * 0.45], [x - r * 0.22, y - r * 0.3], [x, y + r * 0.12], [x + r * 0.22, y - r * 0.3], [x + r * 0.5, y + r * 0.45]], parlak > 0.3 ? TC.alt : TC.soluk, 1.8);
    if (parlak > 0.15) for (let k = 0; k < 8; k++) {
      const c = Math.cos(k * Math.PI / 4), s = Math.sin(k * Math.PI / 4), l = r * (0.2 + 0.4 * parlak);
      hat(ctx, [[x + c * (r + 4), y + s * (r + 4)], [x + c * (r + 4 + l), y + s * (r + 4 + l)]], "#FFD84A", 2);
    }
  });
}
/** Kalın yatay akım oku (I); kalınlık k, yön dx = ±1. */
export function akimOku(ctx, cx, cy, dx, k, a, L = 34) {
  saydam(ctx, a, () => {
    const h = 11 + k * 0.5, yari = 5 + k * 0.9, x0 = cx - dx * L / 2, x1 = cx + dx * L / 2, bx = x1 - dx * h;
    const yol = () => {
      ctx.beginPath(); ctx.moveTo(x0, cy - k / 2); ctx.lineTo(bx, cy - k / 2); ctx.lineTo(bx, cy - yari); ctx.lineTo(x1, cy);
      ctx.lineTo(bx, cy + yari); ctx.lineTo(bx, cy + k / 2); ctx.lineTo(x0, cy + k / 2); ctx.closePath();
    };
    ctx.lineJoin = "round"; yol(); ctx.lineWidth = 4; ctx.strokeStyle = TC.alt; ctx.stroke();
    yol(); ctx.fillStyle = tebesir(ctx, TC.ivme, "yazi"); ctx.fill();
  });
}
/** Demir çekirdek: pencereli dikdörtgen, levha çizgileri, 2B perspektif derinlik. */
export function cekirdek(ctx, x0, y0, x1, y1, kol, yok, { derin = 12, ara = 6, a = 1 } = {}) {
  saydam(ctx, a, () => {
    const dx = derin, dy = -derin * 0.7, s = alfaRenk(TC.cizgi, 0.45);
    for (const [x, y] of [[x0, y0], [x1, y0], [x1, y1]]) hat(ctx, [[x, y], [x + dx, y + dy]], s, 1.2);
    hat(ctx, [[x0 + dx, y0 + dy], [x1 + dx, y0 + dy], [x1 + dx, y1 + dy]], s, 1.2);
    const yol = () => { ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.rect(x0 + kol, y0 + yok, x1 - x0 - 2 * kol, y1 - y0 - 2 * yok); };
    yol(); ctx.fillStyle = TC.alt; ctx.fill("evenodd"); ctx.fillStyle = alfaRenk(TC.cizgi, 0.1); ctx.fill("evenodd");
    ctx.save(); yol(); ctx.clip("evenodd"); ctx.beginPath();
    for (let u = ara; u < kol; u += ara) for (const x of [x0 + u, x1 - u]) { ctx.moveTo(x, y0 + u); ctx.lineTo(x, y1 - u); }
    for (let u = ara; u < yok; u += ara) for (const y of [y0 + u, y1 - u]) { ctx.moveTo(x0 + u, y); ctx.lineTo(x1 - u, y); }
    ctx.strokeStyle = alfaRenk(TC.cizgi, 0.3); ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
    ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); tebesirCiz(ctx, TC.cizgi, 2);
    ctx.beginPath(); ctx.rect(x0 + kol, y0 + yok, x1 - x0 - 2 * kol, y1 - y0 - 2 * yok); tebesirCiz(ctx, TC.cizgi, 2);
  });
}
/** Pil simgesi (yatay devre kolunda): uzun plaka +, kısa kalın plaka −. */
export function pilSimgesi(ctx, cx, cy, boy = 14) {
  hat(ctx, [[cx + 6, cy - boy], [cx + 6, cy + boy]], TC.cizgi, 2.6);
  hat(ctx, [[cx - 7, cy - boy * 0.55], [cx - 7, cy + boy * 0.55]], TC.cizgi, 5.5);
}
/** Ortalanmış birkaç satır yazılı küçük pano. */
export function yaziPanosu(ctx, satirlar, cx, cy, a, { renk = TC.cizgi } = {}) {
  saydam(ctx, a, () => {
    const g = Math.max(...satirlar.map((s) => olc(ctx, s, 700))) + 20, y = satirlar.length * 28 + 8;
    pano(ctx, cx - g / 2, cy - y / 2, g, y);
    satirlar.forEach((s, i) => yazi(ctx, s, cx, cy - y / 2 + 18 + i * 28, { hiza: "center", ag: 700, renk }));
  });
}
// ---- Eski sahne çağrı biçimleri (yazi/etiket/ok seçenekleri) için teknik çizim karşılıkları ----
export const yaziS = (ctx, m, x, y, { kalin = false, hiza = "left", renk = TC.cizgi, boyut = 20 } = {}) => yazi(ctx, m, x, y, { ag: kalin ? 700 : 500, hiza, renk, boyut });
export const etiketS = (ctx, m, x, y, { renk = TC.cizgi, opaklik = 1 } = {}) => kart(ctx, m, x, y, { renk, a: opaklik });
export const okS = (ctx, x0, y0, x1, y1, { renk = TC.cizgi, kalinlik = 4 } = {}) => teknikOk(ctx, x0, y0, x1, y1, renk, kalinlik * 0.75);
