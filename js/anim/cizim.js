// Sahne çiziminde ortak araçlar (SwiftUI Canvas karşılığı: Canvas 2B). Yalnızca açık tema.
// Koordinatlar CSS pikseli; sahneye verilen (w, h) mantıksal boyuttur ve ekrana ölçeklenir.

/** Renk sabitleri: Theme.Palette ve SceneStyle.Palette'in açık tema değerleri. */
export const RENK = {
  ink: "#2A313B", ikincilYazi: "#5B6470", hale: "#FFFFFF",
  labUst: "#F5F6F7", labAlt: "#E7E9EC",
  yazi: "#151B26", ikincil: "#4A5464", cizgi: "#DCD7CB", yuzey: "#FFFFFF", izgara: "#B9B2A3",
  vurgu: "#0066E6", hiz: "#0066E6", kuvvet: "#CC1F3A", dogru: "#1B7A3A", uyari: "#A65A00",
  siluetUst: "#3B4450", siluetAlt: "#20262D", celikUst: "#E3E6E9", celikAlt: "#9AA2AB",
  tekerlek: "#15181C", ray: "#D3D8DD", rayKenar: "#7D858F", buzUst: "#E4EDF3", buzOrta: "#F6F9FB",
  kagit: "#FBFAF4", kagitIzgara: "#9CCBD6", kagitIzgaraKoyu: "#6FB3C4", tahta: "#F4F6F8", tahtaCizgi: "#2F5F9E",
  // Alan renkleri
  hareketKuvvet: "#3A2BB0", enerji: "#906A00", isi: "#A23615", elektrik: "#AB34C0", dalgalar: "#077C79",
  optik: "#5C7A00", modern: "#C40660", genel: "#676B71",
  sayilar: "#2E3192", cebir: "#006D6A", geometri: "#8C1D9C", olasilik: "#6D7300", analiz: "#9E2A0E",
};

export const sinirla = (x, a = 0, b = 1) => Math.min(Math.max(x, a), b);
export const karistir = (a, b, t) => a + (b - a) * t;
export const yumusat = (t) => { t = sinirla(t); return t * t * (3 - 2 * t); };
export const adim = (a, b, x) => sinirla((x - a) / (b - a));

export function dikeyGrad(ctx, y0, y1, c0, c1) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, c0); g.addColorStop(1, c1);
  return g;
}

export function yuvarlakDikdortgen(ctx, x, y, w, h, r = 6) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

/** Yazı: ctx.font "bold 20px ..." biçiminde kurulur. hiza: "left" | "center" | "right"; taban: "alphabetic" | "middle" | "top". */
export function yazi(ctx, metin, x, y, { boyut = 20, kalin = false, renk = RENK.ink, hiza = "left", taban = "alphabetic", italik = false } = {}) {
  ctx.font = `${italik ? "italic " : ""}${kalin ? "bold " : ""}${boyut}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
  ctx.textAlign = hiza; ctx.textBaseline = taban; ctx.fillStyle = renk;
  ctx.fillText(metin, x, y);
}

/** Ölçü: metnin genişliği (yazi ile aynı yazı tipi). */
export function yaziGenisligi(ctx, metin, boyut = 20, kalin = false) {
  ctx.font = `${kalin ? "bold " : ""}${boyut}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
  return ctx.measureText(metin).width;
}

/** Sahne etiketi (Swift): kâğıt dolgu %94, ince kenar, yarıçap 8; sahne kenarında kalır. (x, y) kutunun merkezi.
 *  opaklik 0…1 (yumuşatılır); sinirW verilirse kutu 4 px pay bırakarak sahne içinde tutulur. */
export function etiket(ctx, metin, x, y, { boyut = 20, renk = RENK.ink, kalin = true, opaklik = 1, sinirW = null } = {}) {
  if (!(opaklik > 0)) return;
  ctx.save(); ctx.globalAlpha = yumusat(opaklik);
  const g = yaziGenisligi(ctx, metin, boyut, kalin) + 16, yy = Math.round(boyut * 1.2) + 6;
  if (sinirW != null) x = Math.min(Math.max(x, 4 + g / 2), sinirW - 4 - g / 2);
  yuvarlakDikdortgen(ctx, x - g / 2, y - yy / 2, g, yy, 8);
  ctx.fillStyle = alfaRenk(RENK.kagit, 0.94); ctx.fill();
  ctx.strokeStyle = alfaRenk("#7F95AA", 0.7); ctx.lineWidth = 1; ctx.stroke();
  yazi(ctx, metin, x, y, { boyut, kalin, renk, hiza: "center", taban: "middle" });
  ctx.restore();
}

/** Haleli ok (Swift drawVector ile aynı geometri): (x0,y0) kuyruk → (x1,y1) uç. Uzunluk ≤ 2×kalınlık ise çizilmez. */
export function ok(ctx, x0, y0, x1, y1, { renk = RENK.kuvvet, kalinlik = 4, hale = true } = {}) {
  const dx = x1 - x0, dy = y1 - y0, uz = Math.hypot(dx, dy);
  if (uz <= kalinlik * 2) return;
  const ux = dx / uz, uy = dy / uz;
  const bas = Math.min(4.5 * kalinlik, uz * 0.6), yari = 2.6 * kalinlik * bas / (4.5 * kalinlik);
  const bx = x1 - ux * bas, by = y1 - uy * bas;
  const uc = () => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(bx - uy * yari, by + ux * yari); ctx.lineTo(bx + uy * yari, by - ux * yari); ctx.closePath(); };
  const govde = (c, lw) => { ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(bx, by); ctx.stroke(); };
  if (hale) { govde(RENK.hale, kalinlik + 5); ctx.fillStyle = RENK.hale; uc(); ctx.fill(); uc(); ctx.strokeStyle = RENK.hale; ctx.lineWidth = 5; ctx.lineJoin = "round"; ctx.stroke(); }
  govde(renk, kalinlik); ctx.fillStyle = renk; uc(); ctx.fill();
}

/** Yumuşak yer gölgesi (elips). */
export function golge(ctx, x, y, yaricap, yukseklik = yaricap * 0.25, alfa = 0.18) {
  ctx.fillStyle = `rgba(20,24,30,${alfa})`;
  ctx.beginPath(); ctx.ellipse(x, y, yaricap, yukseklik, 0, 0, Math.PI * 2); ctx.fill();
}

/** Türkçe sayı biçimi: virgül, binlik için dar boşluk, sondaki sıfırlar atılır (Swift TRFormat.number). */
export function sayiTR(v, ondalik = 2) {
  const n = Number(v);
  if (!Number.isFinite(n)) return "–";
  const [tam, kes = ""] = Math.abs(n).toFixed(ondalik).split(".");
  const k = kes.replace(/0+$/, "");
  const grup = tam.length >= 5 ? tam.replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") : tam; // Swift TRFormat: 4 haneli gruplanmaz (2000), 5+ gruplanır (20 000)
  return `${n < 0 && (Number(tam) || k) ? "−" : ""}${grup}${k ? "," + k : ""}`;
}

/** Nicelik: sayı + dar boşluk + birim ("12,5 m/s"). */
export const nicelikTR = (v, birim, ondalik = 2) => `${sayiTR(v, ondalik)}\u202f${birim}`;

/** Karışık italik/normal Canvas metni: *eğik* parçalar italik. hiza "left"|"center"|"right". Genişliği döndürür. */
export function zenginYazi(ctx, metin, x, y, { boyut = 20, kalin = false, renk = RENK.ink, hiza = "left", taban = "alphabetic" } = {}) {
  const parcalar = String(metin).split(/(\*[^*]+\*)/).filter(Boolean).map((p) => p.startsWith("*") && p.endsWith("*") && p.length > 2 ? { t: p.slice(1, -1), i: true } : { t: p, i: false });
  const font = (i) => `${i ? "italic " : ""}${kalin ? "bold " : ""}${boyut}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
  let toplam = 0;
  for (const p of parcalar) { ctx.font = font(p.i); p.g = ctx.measureText(p.t).width; toplam += p.g; }
  let cx = hiza === "center" ? x - toplam / 2 : hiza === "right" ? x - toplam : x;
  ctx.textAlign = "left"; ctx.textBaseline = taban; ctx.fillStyle = renk;
  for (const p of parcalar) { ctx.font = font(p.i); ctx.fillText(p.t, cx, y); cx += p.g; }
  return toplam;
}

/** "#RRGGBB" → "rgba(r,g,b,a)". */
export function alfaRenk(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

export const easeInOut = yumusat;

/** Swift `window`: ilerleme bas…son aralığında 0…1'e eşlenir. */
export const pencere = (ilerleme, bas, son) => sinirla((ilerleme - bas) / (son - bas));

/** Kesikli çizgi: çizim işlevini kesik düzeniyle çalıştırıp düzeni sıfırlar. */
export function kesikli(ctx, desen, cizici) { ctx.save(); ctx.setLineDash(desen); try { cizici(); } finally { ctx.restore(); } }

/** SplitMix64 (Swift ile aynı dizi; BigInt, 64 bit sarmal). birim() → [0,1). */
export function splitMix64(tohum) {
  const M = (1n << 64n) - 1n;
  let durum = BigInt(tohum);
  const sonraki = () => {
    durum = (durum + 0x9E3779B97F4A7C15n) & M;
    let z = durum;
    z = ((z ^ (z >> 30n)) * 0xBF58476D1CE4E5B9n) & M;
    z = ((z ^ (z >> 27n)) * 0x94D049BB133111EBn) & M;
    return z ^ (z >> 31n);
  };
  return { birim: () => Number(sonraki() >> 11n) / 9007199254740992 };
}
