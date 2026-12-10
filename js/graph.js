import { kac, satirIci } from "./richtext.js";

// Çizgi grafiği (SVG). Eksen sayıları üst üste binmesin diye aralık, sığan en çok ~7 değere göre seçilir.
const G = { w: 640, h: 360, sol: 64, sag: 24, ust: 20, alt: 56 };
const RENKLER = ["#1f7fb0", "#d9822b", "#3f9a5b", "#8a4fb0", "#c0392b"];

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
  const noktalar = g.series.flatMap((s) => s.points);
  const xs = noktalar.map((p) => p[0]), ys = noktalar.map((p) => p[1]);
  let x0 = Math.min(0, ...xs), x1 = Math.max(...xs);
  let y0 = Math.min(0, ...ys), y1 = Math.max(...ys);
  if (x1 === x0) x1 = x0 + 1;
  if (y1 === y0) y1 = y0 + 1;
  const xd = eksenDegerleri(x0, x1, g.xStep, 8), yd = eksenDegerleri(y0, y1, g.yStep, 7);
  x1 = Math.max(x1, xd.at(-1)); y1 = Math.max(y1, yd.at(-1));
  const gx = (v) => G.sol + ((v - x0) / (x1 - x0)) * (G.w - G.sol - G.sag);
  const gy = (v) => G.h - G.alt - ((v - y0) / (y1 - y0)) * (G.h - G.alt - G.ust);

  const izgara = yd.map((v) => `<line class="izgara" x1="${G.sol}" x2="${G.w - G.sag}" y1="${gy(v)}" y2="${gy(v)}"/>`).join("");
  const xEt = xd.map((v) => `<text class="et" x="${gx(v)}" y="${G.h - G.alt + 20}" text-anchor="middle">${sayi(v)}</text>`).join("");
  const yEt = yd.map((v) => `<text class="et" x="${G.sol - 8}" y="${gy(v) + 4}" text-anchor="end">${sayi(v)}</text>`).join("");

  const seriler = g.series.map((s, i) => {
    const renk = RENKLER[i % RENKLER.length];
    const yol = s.points.map((p, j) => `${j ? "L" : "M"}${gx(p[0])},${gy(p[1])}`).join(" ");
    const alan = g.shadeArea
      ? `<path d="${yol} L${gx(s.points.at(-1)[0])},${gy(0)} L${gx(s.points[0][0])},${gy(0)} Z" fill="${renk}" opacity=".15"/>` : "";
    const nok = s.points.map((p) => `<circle cx="${gx(p[0])}" cy="${gy(p[1])}" r="4.5" fill="${renk}"/>`).join("");
    return `${alan}<path d="${yol}" fill="none" stroke="${renk}" stroke-width="3" stroke-linejoin="round"/>${nok}`;
  }).join("");

  const lejant = g.series.length > 1
    ? `<div class="lejant">${g.series.map((s, i) => `<span><i style="background:${RENKLER[i % RENKLER.length]}"></i>${satirIci(s.name)}</span>`).join("")}</div>` : "";

  return `<figure class="grafik">
    <svg viewBox="0 0 ${G.w} ${G.h}" role="img" aria-label="${kac(g.yLabel)} – ${kac(g.xLabel)} grafiği">
      ${izgara}
      <line class="eksen" x1="${G.sol}" x2="${G.sol}" y1="${G.ust}" y2="${G.h - G.alt}"/>
      <line class="eksen" x1="${G.sol}" x2="${G.w - G.sag}" y1="${G.h - G.alt}" y2="${G.h - G.alt}"/>
      ${xEt}${yEt}${seriler}
      <text class="baslik" x="${(G.sol + G.w - G.sag) / 2}" y="${G.h - 10}" text-anchor="middle">${kac(g.xLabel)}</text>
      <text class="baslik" transform="translate(16 ${(G.ust + G.h - G.alt) / 2}) rotate(-90)" text-anchor="middle">${kac(g.yLabel)}</text>
    </svg>${lejant}
    ${g.note ? `<figcaption>${satirIci(g.note)}</figcaption>` : ""}
  </figure>`;
}
