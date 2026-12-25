import { kac, satirIci } from "./richtext.js";
import { simge } from "./simgeler/simgeler.js";

// Çizgi grafiği (SVG). Eksen sayıları üst üste binmesin diye aralık, sığan en çok ~7 değere göre seçilir.
// Ölçüler GraphView.swift'e göre: viewBox ≈ 980 birim (iPad'de kart ≈ 980 pt); yazı 28, eğri 5, eksen 2,5, kılavuz 1 (kesik 6-6).
// Dar ekranda viewBox küçülür ve yazılar oranla (en çok %62'ye kadar) küçülür.
const RENKLER = ["#0066E6", "#A65A00", "#1B7A3A", "#CC1F3A", "#3A2BB0"]; // vurgu, uyarı, doğru, kuvvet, hareket-kuvvet

function guzelAdim(aralik, hedef) {
  const ham = aralik / hedef;
  const us = 10 ** Math.floor(Math.log10(ham));
  for (const k of [1, 2, 2.5, 5, 10]) if (k * us >= ham) return k * us;
  return 10 * us;
}

function eksenDegerleri(en, buyuk, adim, hedef) {
  const aralik = buyuk - en || 1;
  const a = !adim || aralik / adim > hedef ? guzelAdim(aralik, hedef) : adim;
  const ilk = Math.ceil(en / a - 1e-9) * a;
  const liste = [];
  for (let v = ilk; v <= buyuk + a * 1e-6; v += a) liste.push(Math.round(v * 1e6) / 1e6);
  return liste;
}

const sayi = (v) => String(+v.toFixed(4)).replace(".", ",");

export function grafikHtml(g) {
  const W = Math.max(300, Math.min(980, (window.innerWidth || 980) - 80));
  const o = Math.max(0.62, W / 980);
  const G = { w: W, h: Math.round(W >= 700 ? W * 0.42 : W * 0.78), sol: 62 * o, sag: 30 * o, ust: 62 * o, alt: 98 * o };
  const yazi = 28 * o;
  const noktalar = g.series.flatMap((s) => s.points);
  const xs = noktalar.map((p) => p[0]), ys = noktalar.map((p) => p[1]);
  let x0 = Math.min(0, ...xs), x1 = Math.max(...xs);
  let y0 = Math.min(0, ...ys), y1 = Math.max(...ys);
  if (x1 === x0) x1 = x0 + 1;
  if (y1 === y0) y1 = y0 + 1;
  const xd = eksenDegerleri(x0, x1, g.xStep, W >= 700 ? 10 : 6), yd = eksenDegerleri(y0, y1, g.yStep, W >= 700 ? 7 : 6);
  G.sol = Math.max(G.sol, Math.max(...yd.map((v) => sayi(v).length)) * yazi * 0.62 + 14 * o); // uzun sayılar kesilmesin
  x1 = Math.max(x1, xd.at(-1)); y1 = Math.max(y1, yd.at(-1));
  const gx = (v) => G.sol + ((v - x0) / (x1 - x0)) * (G.w - G.sol - G.sag);
  const gy = (v) => G.h - G.alt - ((v - y0) / (y1 - y0)) * (G.h - G.alt - G.ust);
  const f = (v) => +v.toFixed(2);

  const dikey = xd.map((v) => `<line class="izgara" x1="${f(gx(v))}" x2="${f(gx(v))}" y1="${f(G.ust)}" y2="${f(G.h - G.alt)}"/>`).join("");
  const yatay = yd.map((v) => `<line class="izgara" x1="${f(G.sol)}" x2="${f(G.w - G.sag)}" y1="${f(gy(v))}" y2="${f(gy(v))}"/>`).join("");
  const xEt = xd.map((v) => `<text class="et" x="${f(gx(v))}" y="${f(G.h - G.alt + yazi * 1.25)}" text-anchor="middle">${sayi(v)}</text>`).join("");
  const yEt = yd.map((v) => `<text class="et" x="${f(G.sol - 8 * o)}" y="${f(gy(v) + yazi * 0.35)}" text-anchor="end">${sayi(v)}</text>`).join("");

  const seriler = g.series.map((s, i) => {
    const renk = RENKLER[i % RENKLER.length];
    const yol = s.points.map((p, j) => `${j ? "L" : "M"}${f(gx(p[0]))},${f(gy(p[1]))}`).join(" ");
    const alan = g.shadeArea
      ? `<path d="${yol} L${f(gx(s.points.at(-1)[0]))},${f(gy(0))} L${f(gx(s.points[0][0]))},${f(gy(0))} Z" fill="${renk}" opacity=".2"/>` : "";
    return `${alan}<path d="${yol}" fill="none" stroke="${renk}" stroke-width="${f(5 * o)}" stroke-linejoin="round" stroke-linecap="round"/>`;
  }).join("");

  // Eksenler: gövde + dolu üçgen uç (ArrowGeometry: uç uzunluğu 4,5, yarı genişliği 2,6 × kalınlık).
  const kal = 2.5 * o, uzun = 4.5 * kal, yarim = 2.6 * kal;
  const xEksen = G.h - G.alt, yEksen = G.sol, xSon = G.w - 2, ySon = G.ust - 6 * o;
  const eksenler = `<g class="eksen" stroke-width="${f(kal)}"><line x1="${f(yEksen)}" y1="${f(xEksen + kal / 2)}" x2="${f(yEksen)}" y2="${f(ySon + uzun)}"/><line x1="${f(yEksen - kal / 2)}" y1="${f(xEksen)}" x2="${f(xSon - uzun)}" y2="${f(xEksen)}"/></g>
    <path class="uc" d="M${f(yEksen)},${f(ySon)} L${f(yEksen - yarim)},${f(ySon + uzun)} L${f(yEksen + yarim)},${f(ySon + uzun)}z M${f(xSon)},${f(xEksen)} L${f(xSon - uzun)},${f(xEksen - yarim)} L${f(xSon - uzun)},${f(xEksen + yarim)}z"/>`;

  const lejant = g.series.length > 1
    ? `<div class="lejant">${g.series.map((s, i) => `<span><i style="background:${RENKLER[i % RENKLER.length]}"></i>${satirIci(s.name)}</span>`).join("")}</div>` : "";

  return `<figure class="grafik">
    <svg viewBox="0 0 ${G.w} ${G.h}" style="font-size:${f(yazi)}px" role="img" aria-label="${kac(g.yLabel)} – ${kac(g.xLabel)} grafiği">
      ${dikey}${yatay}${eksenler}${xEt}${yEt}${seriler}
      <text class="baslik" x="${f(16 * o)}" y="${f(yazi * 1.05)}" text-anchor="start">${kac(g.yLabel)}</text>
      <text class="baslik" x="${f(G.w - G.sag)}" y="${f(G.h - 8 * o)}" text-anchor="end">${kac(g.xLabel)}</text>
    </svg>${lejant}
    ${g.note ? `<figcaption>${simge("info.circle")}<span>${satirIci(g.note)}</span></figcaption>` : ""}
  </figure>`;
}
