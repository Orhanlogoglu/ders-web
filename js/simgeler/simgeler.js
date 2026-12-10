// SF Symbols web'de yok: aynı anlamı taşıyan, kalın çizgili basit SVG simgeler (24×24, stroke = currentColor).
// Kullanım: simge("atom") → <svg class="sg">…</svg>. Adlar SF Symbols adlarıdır (Theme.fieldSymbol, UnitSymbols).
const L = (d) => `<path d="${d}"/>`;
const C = (x, y, r, ek = "") => `<circle cx="${x}" cy="${y}" r="${r}" ${ek}/>`;
const T = (x, y, s, boyut = 15, ek = "") => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${boyut}" font-weight="700" stroke="none" ${ek.includes("fill=") ? "" : 'fill="currentColor"'} ${ek}>${s}</text>`;
const DOLU = (ic) => ({ dolu: true, ic });
const sembolSayi = (n) => T(12, 18, n, 16);

const ICERIK = {
  // Fizik alanları
  scalemass: L("M8 8h8l4 12H4z") + C(12, 5, 2.2),
  "sun.max": C(12, 12, 4) + L("M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"),
  "thermometer.medium": L("M9 13.5V5a3 3 0 0 1 6 0v8.5a5 5 0 1 1-6 0z") + L("M12 9v8.5") + C(12, 17.5, 1.2, 'fill="currentColor"') + L("M18 5h3M18 8.5h2M18 12h3"),
  bolt: L("M13.5 2.5L5 13.5h6l-1 8 8.5-11.5h-6z"),
  waveform: L("M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4"),
  eyeglasses: C(6.5, 14, 3.5) + C(17.5, 14, 3.5) + L("M10 13.5c1-1 3-1 4 0M3 14L4.5 7M21 14l-1.5-7"),
  atom: `<ellipse cx="12" cy="12" rx="9.5" ry="3.8"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)"/>` + C(12, 12, 1.6, 'fill="currentColor"'),
  ruler: `<g transform="rotate(-45 12 12)"><rect x="1.5" y="8" width="21" height="8" rx="1.5"/><path d="M6 8v3.5M10 8v3.5M14 8v3.5M18 8v3.5"/></g>`,
  // Matematik ve ortak
  number: L("M9 3L7 21M17 3l-2 18M4 9h17M3 15h17"),
  function: T(12, 17, "ƒ(x)", 11.5, 'font-style="italic" font-family="Georgia,serif"'),
  triangle: L("M12 3.5L21.5 20h-19z"),
  "chart.bar.xaxis": L("M3.5 20.5h17M6.5 17v-5M12 17V6M17.5 17v-8"),
  sum: L("M18 4H6.5l6.5 8-6.5 8H18"),
  flowchart: `<rect x="8.5" y="2.5" width="7" height="5" rx="1.2"/><rect x="2.5" y="16.5" width="7" height="5" rx="1.2"/><rect x="14.5" y="16.5" width="7" height="5" rx="1.2"/>` + L("M12 7.5v4.5M6 16.5V12h12v4.5"),
  "chart.line.uptrend.xyaxis": L("M3.5 3.5v17h17") + L("M7 15l4-4 3 3 5.5-6.5") + L("M15.5 7.5H19.5V11.5"),
  "square.on.square": `<rect x="3" y="7" width="13" height="13" rx="2.5"/>` + L("M8 7V5.5A2.5 2.5 0 0 1 10.5 3H18.5A2.5 2.5 0 0 1 21 5.5V13.5A2.5 2.5 0 0 1 18.5 16H16"),
  "die.face.5": `<rect x="3" y="3" width="18" height="18" rx="4"/>` + [[8, 8], [16, 8], [12, 12], [8, 16], [16, 16]].map(([x, y]) => C(x, y, 1.3, 'fill="currentColor" stroke="none"')).join(""),
  angle: L("M4 20h16M4 20L16 5") + L("M11 20a7 7 0 0 0-2.6-5.4"),
  "x.squareroot": L("M3 13l3 3.5L10 5h4") + T(17, 19, "x", 11, 'font-style="italic" font-family="Georgia,serif"') + L("M13 14.5"),
  "chart.xyaxis.line": L("M3.5 3.5v17h17") + L("M7 17c2-1 3-6 6-7s4-3 6.5-4.5"),
  "list.number": L("M10 6h11M10 12h11M10 18h11") + T(4.5, 8, "1", 7) + T(4.5, 14, "2", 7) + T(4.5, 20, "3", 7),
  "arrow.triangle.2.circlepath": L("M20 11a8 8 0 0 0-14.3-4M4 13a8 8 0 0 0 14.3 4") + L("M5.5 3v4.5H10M18.5 21v-4.5H14"),
  "circle.dashed": C(12, 12, 8.5, 'stroke-dasharray="3.2 3.2"'),
  link: L("M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"),
  "testtube.2": L("M5 3v13.5a3.5 3.5 0 0 0 7 0V3M4 3h9M5 11h7") + L("M16.5 7.5v9a3 3 0 0 0 5.2 2M15.5 3.5h5"),
  drop: L("M12 3C9 7.5 5.5 11 5.5 15a6.5 6.5 0 0 0 13 0C18.5 11 15 7.5 12 3z"),
  wind: L("M3 9h11a3 3 0 1 0-3-3M3 14h15a3 3 0 1 1-3 3M3 19h7"),
  "arrow.left.arrow.right": L("M3 8h17M16 4l4 4-4 4M21 16H4M8 12l-4 4 4 4"),
  "bolt.circle": C(12, 12, 9.5) + L("M13 6.5L8.5 13h3.3l-.8 4.5L15.5 11h-3.3z"),
  hexagon: L("M12 2.5l8.5 5v9l-8.5 5-8.5-5v-9z"),
  "circle.hexagongrid": C(12, 12, 9.5) + L("M12 7l3.5 2v4L12 15l-3.5-2V9z"),
  leaf: L("M5 20C5 10 10 4 20 4c0 10-5 16-13 16") + L("M4 21c3-6 6-9 11-12"),
  "arrow.triangle.branch": C(6, 5, 2) + C(6, 19, 2) + C(18, 8, 2) + L("M6 7v10M18 10c0 4-4 4-10 7"),
  "globe.europe.africa": C(12, 12, 9.5) + L("M2.5 12h19M12 2.5c-3 3-3 16 0 19M12 2.5c3 3 3 16 0 19"),
  heart: L("M12 20.5S3.5 15 3.5 9A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8.5 2c0 6-8.5 11.5-8.5 11.5z"),
  "leaf.arrow.triangle.circlepath": L("M9 15c0-4 2-6.5 6-6.5 0 4-2 6.5-6 6.5zM8 16.5l3-3") + L("M20 12a8 8 0 0 0-14.3-4.5M4 12a8 8 0 0 0 14.3 4.5") + L("M5.5 3v4.5H10M18.5 21v-4.5H14"),
  "square.stack.3d.up": L("M12 3l8.5 4.5L12 12 3.5 7.5z M3.5 12L12 16.5l8.5-4.5M3.5 16.5L12 21l8.5-4.5"),
  flame: L("M12 21.5c-4 0-6.5-2.8-6.5-6.2 0-3 2-4.8 3.2-6.8.8 1.4 1.3 2 2 2.3 0-3.5 1-6.5 3.5-8.3.2 3.2 3 5 4.3 8.5 1.2 3.2-.5 10.5-6.5 10.5z"),
  flask: L("M9.5 3h5M10 3v6.5L4.5 19a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9.5V3") + L("M7.5 15h9"),
  // Arayüz
  "doc.richtext": `<path d="M6.5 3h7.2L18 7.3V20a1 1 0 01-1 1H6.5a1 1 0 01-1-1V4a1 1 0 011-1z"/><path d="M13.5 3v4.5H18"/><path d="M8.5 12.5h7M8.5 15.5h7M8.5 18h4"/>`,
  "chevron.left": `<path d="M15 4.5L7.5 12l7.5 7.5" stroke-width="2.6"/>`,
  "chevron.down": `<path d="M4.5 9L12 16.5 19.5 9" stroke-width="2.6"/>`,
  xmark: `<path d="M5 5l14 14M19 5L5 19" stroke-width="2.6"/>`,
  "questionmark.circle": C(12, 12, 9.5) + T(12, 17, "?", 14),
  "questionmark.circle.fill": DOLU(C(12, 12, 10.5, 'fill="currentColor" stroke="none"') + T(12, 17, "?", 14.5, 'fill="#fff"')),
  "lightbulb.fill": DOLU(L("M12 2.5a6.5 6.5 0 0 0-3.8 11.8c.7.6 1 1.3 1 2.2h5.6c0-.9.3-1.6 1-2.2A6.5 6.5 0 0 0 12 2.5z") + L("M9.5 19h5M10.5 21.5h3")),
  "exclamationmark.triangle": L("M12 3.5L22 20.5H2z") + L("M12 10v5") + C(12, 17.8, .6, 'fill="currentColor"'),
  "arrow.uturn.backward": L("M4 9h10a6 6 0 0 1 0 12H8") + L("M8 5L4 9l4 4"),
  "plus.circle.fill": DOLU(C(12, 12, 10.5, 'fill="currentColor" stroke="none"') + `<path d="M12 7v10M7 12h10" stroke="#fff" stroke-width="2.4"/>`),
  sparkles: L("M10 3l1.8 5.2L17 10l-5.2 1.8L10 17l-1.8-5.2L3 10l5.2-1.8zM18 14l.9 2.1L21 17l-2.1.9L18 20l-.9-2.1L15 17l2.1-.9z"),
  "info.circle": C(12, 12, 9.5) + L("M12 11v6") + C(12, 7.6, .8, 'fill="currentColor" stroke="none"'),
  "hand.raised.fill": DOLU(L("M8 12V6.5a1.5 1.5 0 0 1 3 0V11M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v8c0 4-2 7-6 7-3 0-4.5-2-6-5l-1.5-3a1.5 1.5 0 0 1 2.6-1.5L8 14")),
  "bubble.left.and.text.bubble.right.fill": DOLU(L("M3 4h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H9l-4 3.5V13H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM18 10h2.5a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H19v2.5L16 18h-3.5") + L("M6 8h7M6 10.5h4")),
  "tablecells.fill": DOLU(`<rect x="3" y="4" width="18" height="16" rx="2.5"/>` + L("M3 10h18M3 15h18M9.5 4v16M15.5 4v16")),
  "checkmark.circle.fill": DOLU(C(12, 12, 10.5, 'fill="currentColor" stroke="none"') + `<path d="M7 12.5l3.2 3.2L17 8.8" stroke="#fff" stroke-width="2.6"/>`),
  "xmark.circle.fill": DOLU(C(12, 12, 10.5, 'fill="currentColor" stroke="none"') + `<path d="M8.2 8.2l7.6 7.6M15.8 8.2l-7.6 7.6" stroke="#fff" stroke-width="2.6"/>`),
  "checkmark.seal.fill": DOLU(L("M12 2l2.4 1.9 3-.3 1.2 2.8 2.7 1.3-.5 3 1.2 2.7-2.1 2.2-.4 3-3 .4L12 22l-2.4-1.9-3 .3-1.2-2.8-2.7-1.3.5-3L1.9 10.6l2.1-2.2.4-3 3-.4z") + `<path d="M8 12.2l2.8 2.8L16 9.6" stroke="#fff" stroke-width="2.4" fill="none"/>`),
  "hand.tap": L("M9 11V5.5a1.8 1.8 0 0 1 3.6 0V12l3.1.7a2.5 2.5 0 0 1 1.9 2.8L17 20h-7l-4-6.5a1.6 1.6 0 0 1 2.7-1.7L9 14"),
  hourglass: L("M6.5 3h11M6.5 21h11M7.5 3c0 5 4.5 6 4.5 9s-4.5 4-4.5 9M16.5 3c0 5-4.5 6-4.5 9s4.5 4 4.5 9"),
  photo: `<rect x="3" y="4.5" width="18" height="15" rx="2.5"/>` + L("M3 16l5-5 4 4 3-3 6 5") + C(15.5, 9, 1.4),
  pencil: L("M16 4l4 4L8 20H4v-4z"),
  "scribble.variable": L("M3 17c3-9 5-9 6-3s3 6 6-2 4-6 6-3"),
  eraser: L("M9 20h11M5.5 15.5l9-9a2 2 0 0 1 2.8 0l2.2 2.2a2 2 0 0 1 0 2.8L12 20H8z"),
  "trash": L("M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13"),
};

/** SF Symbols adına karşılık gelen SVG işaretlemesi; bilinmeyen ad için nokta. */
export function simge(ad, sinif = "") {
  const k = ICERIK[ad] ?? C(12, 12, 3, 'fill="currentColor"');
  const dolu = typeof k === "object";
  const ic = dolu ? k.ic : k;
  return `<svg class="sg ${sinif}" viewBox="0 0 24 24" aria-hidden="true" ${dolu ? 'fill="currentColor"' : 'fill="none"'} stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ic}</svg>`;
}

/** Ok (ArrowGeometry): gövde + dolu üçgen uç; sağa ya da sola. Gezinme ve özet kartlarında. */
export function ok(yon = "sag", kalinlik = 4) {
  const g = kalinlik, uc = 4.5 * g, yarim = 2.6 * g, w = 40, y = 20;
  const x0 = g, x1 = w - g / 2, taban = x1 - uc;
  const yol = `<path d="M${x0} ${y}H${taban}" stroke="currentColor" stroke-width="${g}" stroke-linecap="round" fill="none"/><path d="M${x1} ${y}L${taban} ${y - yarim}V${y + yarim}z" fill="currentColor"/>`;
  return `<svg class="ok-sg" viewBox="0 0 ${w} 40" aria-hidden="true" ${yon === "sol" ? 'style="transform:scaleX(-1)"' : ""}>${yol}</svg>`;
}
