// "Kaldırma kuvveti" sahnelerinin (buoyancyExperiment, buoyancyVolume, buoyancyOrigin, floatSinkHover, buoyancyScale)
// ortak Swift karşılıkları: SceneStyle (laboratuvar zemini, yumuşak gölge, kâğıt kartı, çelik rengi), sıvı yüzeyi, dinamometre,
// kâğıt grafiği iskeleti. Swift'teki aynı kod 5 görünümde yinelendiği için burada bir kez yazıldı.
// Not: SwiftUI `layer.opacity = x` önceki saydamlığı DEĞİŞTİRİR (çarpmaz); Canvas `globalAlpha` da öyle: `katman`.
import { RENK, dikeyGrad, yuvarlakDikdortgen, yumusat, alfaRenk } from "../anim/cizim.js";

export const R = {
  // SceneStyle.Palette (açık)
  labUst: "#F5F6F7", labAlt: "#E7E9EC", mürekkep: "#2A313B", ikincil: "#5B6470", hale: "#FFFFFF",
  celikUst: "#E3E6E9", celikAlt: "#9AA2AB", kagit: "#FBFAF4", kagitIzgara: "#9CCBD6", kagitIzgaraKoyu: "#6FB3C4",
  // Theme.Palette
  kuvvet: RENK.kuvvet, vurgu: RENK.vurgu, uyari: RENK.uyari,
  // Sıvılar
  suCizgi: "#1F3A6E", suUst: "#D3E8FB", suAlt: "#A9D0F2",
  yagCizgi: "#8A5A00", yagUst: "#F8E6A8", yagAlt: "#EBC96A",
};

/** SwiftUI 20 pt kalın "Ağ" satır yüksekliği (Text.measure). */
export const SATIR = 24;
export const DAR = " "; // TRFormat.narrowSpace
export const EKSI = "−"; // TRFormat.minus

export const yumusatma = yumusat;
export const alfa = alfaRenk;

/** Swift `window`. */
export function pencere(ilerleme, bas, son) {
  if (!(son > bas)) return ilerleme >= son ? 1 : 0;
  return Math.min(Math.max((ilerleme - bas) / (son - bas), 0), 1);
}

/** Evrelerin toplam süresine göre çerçevenin gerçek zamanı (Swift `time(of:)`). */
export function zaman(kare) {
  let t = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) t += f.duration; });
  if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  return t;
}

/** Swift `TRFormat.quantity` / `number` (sondaki sıfırlar atılır; 4 haneli sayılar gruplanmaz). */
export function sayi(deger, ondalik = 2) {
  if (!Number.isFinite(deger)) return "—";
  const olcek = 10 ** Math.max(0, Math.min(ondalik, 9));
  const olcekli = Math.round(Math.abs(deger) * olcek);
  const tam = Math.floor(olcekli / olcek), kes = olcekli % olcek;
  let s = String(tam);
  if (s.length > 4) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, DAR);
  if (ondalik > 0 && kes > 0) s += "," + String(kes).padStart(Math.max(0, Math.min(ondalik, 9)), "0").replace(/0+$/, "");
  if (deger < 0 && olcekli > 0) s = EKSI + s;
  return s;
}
export const nicelik = (deger, birim, ondalik = 2) => sayi(deger, ondalik) + DAR + birim;

const AILE = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

/** Canvas metni; (x, y) Swift `anchor`'a göre: hiza left=.leading, center, right=.trailing; dikey her zaman ortalı. */
export function yaz(ctx, metin, x, y, { renk = R.mürekkep, hiza = "left", agirlik = 700 } = {}) {
  ctx.font = `${agirlik} 20px ${AILE}`;
  ctx.textAlign = hiza; ctx.textBaseline = "middle"; ctx.fillStyle = renk;
  ctx.fillText(metin, x, y);
}
export function genislik(ctx, metin, agirlik = 700) { ctx.font = `${agirlik} 20px ${AILE}`; return ctx.measureText(metin).width; }

/** Swift `Text(a) + Text(b)`: renkli parçalar art arda, bütün (x, y) çevresinde ortalanır. */
export function parcaliYaz(ctx, parcalar, x, y, agirlik = 700) {
  const gen = parcalar.map((p) => genislik(ctx, p[0], agirlik));
  let cx = x - gen.reduce((a, b) => a + b, 0) / 2;
  parcalar.forEach((p, i) => { yaz(ctx, p[0], cx, y, { renk: p[1], agirlik }); cx += gen[i]; });
}

/** Saydamlığı AYARLAYAN katman (Swift `var layer = context; layer.opacity = a`). */
export function katman(ctx, a, cizici) {
  ctx.save(); ctx.globalAlpha = a;
  try { cizici(); } finally { ctx.restore(); }
}
/** `fade`: easeInOut ile yumuşatılmış belirme; görünmezse hiç çizilmez. */
export function sol(ctx, a, cizici) {
  const y = yumusat(a);
  if (!(y > 0.003)) return;
  katman(ctx, y, cizici);
}

export function yol(ctx, noktalar, kapali = false) {
  ctx.beginPath();
  noktalar.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  if (kapali) ctx.closePath();
}
/** Çizgi çiz (Swift stroke): varsayılan uç butt, birleşim miter. */
export function cizgi(ctx, noktalar, renk, kalinlik, { uc = "butt", birlesim = "miter", kesik = null, kayma = 0 } = {}) {
  ctx.save();
  yol(ctx, noktalar);
  ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.lineCap = uc; ctx.lineJoin = birlesim;
  if (kesik) { ctx.setLineDash(kesik); ctx.lineDashOffset = kayma; }
  ctx.stroke(); ctx.restore();
}
/** Birden çok bağımsız çizgi parçası ([[a, b], ...]) tek yolda. */
export function parcalar(ctx, parcaListesi, renk, kalinlik, uc = "butt") {
  ctx.save(); ctx.beginPath();
  for (const [a, b] of parcaListesi) { ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
  ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.lineCap = uc; ctx.stroke(); ctx.restore();
}

export function grad(ctx, x0, y0, x1, y1, c0, c1) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, c0); g.addColorStop(1, c1);
  return g;
}

/** Dolu daire (Swift fillCircle). */
export function daire(ctx, cx, cy, r, renk) {
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = renk; ctx.fill();
}
export function halka(ctx, cx, cy, r, renk, kalinlik) {
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.strokeStyle = renk; ctx.lineWidth = kalinlik; ctx.stroke();
}

/** Laboratuvar duvarı. */
export function labZemini(ctx, w, h) {
  ctx.fillStyle = dikeyGrad(ctx, 0, h, R.labUst, R.labAlt);
  ctx.fillRect(0, 0, w, h);
}

/** Cismin altındaki yumuşak gölge (Swift drawSoftShadow: bulanık elips). */
export function yumusakGolge(ctx, cx, cy, gen, yuk, opaklik = 0.22) {
  ctx.save();
  ctx.filter = `blur(${Math.max(yuk * 0.7, 1.5)}px)`;
  ctx.fillStyle = `rgba(0,0,0,${opaklik})`;
  ctx.beginPath(); ctx.ellipse(cx, cy, gen / 2, yuk / 2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

/** Kareli kâğıt kartı (Swift drawPaperCard): gölgeli, köşe 12. */
export function kagitKarti(ctx, x, y, gen, yuk, yaricap = 12) {
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.18)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 3;
  yuvarlakDikdortgen(ctx, x, y, gen, yuk, yaricap);
  ctx.fillStyle = R.kagit; ctx.fill();
  ctx.restore();
}

/** Sıvı yüzeyinin dalgası (tüm kaldırma sahnelerinde aynı). */
export const dalga = (x, evre, a = 1.1, b = 0.7) => a * Math.sin(x / 11 - evre) + b * Math.sin(x / 5 + 1.7 * evre);

export const SIVI = {
  su: { ust: R.suUst, alt: R.suAlt, cizgi: R.suCizgi },
  yag: { ust: R.yagUst, alt: R.yagAlt, cizgi: R.yagCizgi },
};

/** Dalgalı yüzeyli sıvı: [sol+1, sag-1) arası 4'er birim; `kayma(x)` tasarım birimi cinsinden yüzey sapması.
 *  `katmanlar`: [{ renkler: {ust, alt, cizgi}, alfa }]. p(x, y) → piksel. */
export function siviCiz(ctx, p, sol_, sag, yuzey, taban, kayma, katmanlar) {
  const nok = [];
  for (let x = sol_ + 1; x < sag - 1; x += 4) nok.push(p(x, yuzey + kayma(x)));
  nok.push(p(sag - 1, yuzey + kayma(sag - 1)));
  for (const k of katmanlar) {
    if (!(k.alfa > 0.003)) continue;
    katman(ctx, k.alfa, () => {
      yol(ctx, [p(sol_ + 1, taban), ...nok, p(sag - 1, taban)], true);
      const [, y0] = p(0, yuzey), [, y1] = p(0, taban);
      ctx.fillStyle = dikeyGrad(ctx, y0, y1, k.renkler.ust, k.renkler.alt); ctx.fill();
      cizgi(ctx, nok, k.renkler.cizgi, 3, { uc: "round", birlesim: "round" });
    });
  }
}

/** Dinamometre tüpü (ölçek çizgileri ve işaretçi); rect döner. L.p(x, y) → piksel, L.u ölçek. */
export function dinamometre(ctx, L, eksenX, tepe, okuma) {
  const [x0, y0] = L.p(eksenX - 11, tepe), gen = 22 * L.u, yuk = 56 * L.u;
  const dikd = { x: x0, y: y0, w: gen, h: yuk };
  yuvarlakDikdortgen(ctx, x0, y0, gen, yuk, 5 * L.u);
  ctx.fillStyle = grad(ctx, x0, y0, x0 + gen, y0 + yuk, R.celikUst, R.celikAlt); ctx.fill();
  ctx.strokeStyle = R.mürekkep; ctx.lineWidth = 2.5; ctx.stroke();
  const cent = [];
  for (let k = 0; k <= 8; k++) {
    const y = y0 + (8 + k * 5) * L.u;
    cent.push([[x0 + 3, y], [x0 + (k % 2 === 0 ? 11 : 8) * L.u, y]]);
  }
  parcalar(ctx, cent, alfa(R.mürekkep, 0.7), 1.2);
  const isaret = y0 + (8 + okuma * 5) * L.u;
  cizgi(ctx, [[x0 + gen - 2, isaret], [x0 + 12 * L.u, isaret]], R.kuvvet, 3, { uc: "round" });
  return dikd;
}

/** Kalın koyu kap duvarı (ucu yuvarlak). */
export function duvar(ctx, noktalar) { cizgi(ctx, noktalar, R.mürekkep, 5, { uc: "round", birlesim: "round" }); }

/** Grafikteki nokta: önce beyaz sonra renkli daire (Swift drawDot). */
export function nokta(ctx, cx, cy, renk, belirme) {
  const a = yumusat(belirme);
  if (!(a > 0.003)) return;
  daire(ctx, cx, cy, 8.5 * a, "#FFFFFF");
  daire(ctx, cx, cy, 6.5 * a, renk);
}

/** Künye satırı (sağa dayalı). */
export function kunye(ctx, metin, renk, sag, y, opaklik) {
  if (!(opaklik > 0.003)) return;
  katman(ctx, opaklik, () => yaz(ctx, metin, sag, y, { renk, hiza: "right" }));
}

/** Deney/hacim sahnelerinin ortak yerleşimi: sol %56 düzenek (tasarım genişliği 330), sağda kâğıt kartı, altta not. */
export function duzen(w, h, bolme, tasarimGen) {
  const u = Math.min(w / 585, h / 395);
  const notMerkez = h - 4 - SATIR / 2, notUst = h - 4 - SATIR;
  const ayir = Math.round(bolme * w);
  const originX = Math.max((ayir - tasarimGen * u) / 2, 0);
  const kart = { x: ayir, y: 6, w: w - 6 - ayir, h: notUst - 12 };
  return { w, h, u, notMerkez, notUst, originX, kart, p: (x, y) => [originX + x * u, y * u] };
}

/** Kâğıt grafiği iskeleti (Experiment ve Volume): kart, ızgara, eksenler, uç okları, "Fₖ (N)" ve x ekseni başlığı.
 *  Eksen konumları kartın içinde sabit. Döner: { axisX, sag, ust, alt, px, py }. */
export function grafikIskele(ctx, L, { hacimEn, kuvvetEn, buyukHacim, kucukHacim, kuvvetler }) {
  const k = L.kart;
  kagitKarti(ctx, k.x, k.y, k.w, k.h);
  const axisX = k.x + 62, sag = k.x + k.w - 22, ust = k.y + 50, alt = k.y + k.h - 58;
  const px = (v) => axisX + (sag - axisX) * (v / hacimEn);
  const py = (f) => alt - (alt - ust) * (f / kuvvetEn);
  const kucuk = kucukHacim.map((v) => [[px(v), ust], [px(v), alt]]);
  const buyuk = buyukHacim.map((v) => [[px(v), ust], [px(v), alt]]).concat(kuvvetler.map((f) => [[axisX, py(f)], [sag, py(f)]]));
  parcalar(ctx, kucuk, alfa(R.kagitIzgara, 0.5), 0.6);
  parcalar(ctx, buyuk, alfa(R.kagitIzgaraKoyu, 0.7), 1);
  parcalar(ctx, [[[axisX, alt], [sag + 8, alt]], [[axisX, alt], [axisX, ust - 6]]], R.mürekkep, 2.5);
  ctx.fillStyle = R.mürekkep;
  yol(ctx, [[sag + 12, alt], [sag + 3, alt - 5], [sag + 3, alt + 5]], true); ctx.fill();
  yol(ctx, [[axisX, ust - 10], [axisX - 5, ust - 1], [axisX + 5, ust - 1]], true); ctx.fill();
  yaz(ctx, "Fₖ (N)", k.x + 12, k.y + 20);
  yaz(ctx, "Batan hacim (cm³)", sag, alt + 44, { hiza: "right" });
  return { axisX, sag, ust, alt, px, py };
}

/** Çubukla tutulan 585×395 tasarım düzeni (floatSinkHover, buoyancyScale). */
export function tamDuzen(w, h) {
  const u = Math.min(w / 585, h / 395);
  const ox = (w - 585 * u) / 2, oy = Math.max(h - 395 * u, 0) / 2;
  return { w, h, u, ox, oy, notMerkez: h - 4 - SATIR / 2, p: (x, y) => [ox + x * u, oy + y * u] };
}
