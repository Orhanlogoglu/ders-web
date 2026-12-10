// Kuvvet–konum grafiğinde iş (FİZ.10.2.x): noktalar yukarı-aşağı sürüklenir; grafiğe dokunulan yere kadar eğrinin altındaki alan (iş)
// boyanır ve hesaplanır. Eksenin altındaki alan negatif iştir.
// Birebir taşıma: FizikKit/Physics/WorkCurve.swift (model) ve FizikDers/Views/Simulations.swift (WorkSimulation, WorkCanvas). Yalnızca açık tema.
// Web'e uyarlama: sürüklenen durum (nokta kuvvetleri, imleç) okumalar() ve düğmeler görsün diye gizli ayar alanlarında
// (gorunurmu: false) tutulur; "Azalan/Sabit/Yön değiştiren" düğmeleri tek bir seçim denetimidir (nokta sürüklenince seçim kalkar,
// Swift'te de ön ayarla eşleşmeyince vurgu kalkar). Ayar adı olarak sahnede çizilen yönerge metni tuvalin üstündedir.
import { RENK, alfaRenk, yazi, ok, sayiTR } from "../anim/cizim.js";

const KONUMLAR = [0, 5, 10, 15, 20];
const KUVVET_ARALIGI = [-200, 400], KUVVET_ADIMI = 25;
const ONAYARLAR = [[300, 300, 300, 200, 100], [300, 300, 300, 300, 300], [300, 200, 100, 0, -100]];
const imlecVarsayilan = 20;

const gizli = () => false;
export const ayarlar = [
  { id: "preset", ad: "Grafik", tur: "secim", secenekler: ["Azalan", "Sabit", "Yön değiştiren"], varsayilan: 0 },
  // Gizli durum alanları
  { id: "cursor", ad: "", min: 0, max: 20, adim: 0.5, varsayilan: imlecVarsayilan, gorunurmu: gizli },
  { id: "cursorPreset", ad: "", min: -1, max: 2, adim: 1, varsayilan: 0, gorunurmu: gizli },
  ...ONAYARLAR[0].map((f, i) => ({ id: `f${i}`, ad: "", min: KUVVET_ARALIGI[0], max: KUVVET_ARALIGI[1], adim: KUVVET_ADIMI, varsayilan: f, gorunurmu: gizli })),
];
export const zamanli = false;
export const formuller = ["0 m ile *x* arasındaki alan"];
export const aciklama = (deger) => `Kuvvet–konum grafiği; toplam iş ${sayiTR(durumAl(deger).toplamIs, 0)} J`;

const sinir = (x, a, b) => Math.min(Math.max(x, a), b);
const oturt = (f) => {
  const k = sinir(f, KUVVET_ARALIGI[0], KUVVET_ARALIGI[1]);
  return sinir(Math.round(k / KUVVET_ADIMI) * KUVVET_ADIMI, KUVVET_ARALIGI[0], KUVVET_ARALIGI[1]);
};

/** Ayar alanlarından etkin kuvvetler ve imleç. */
function durumAl(deger) {
  const on = deger.preset;
  const kuvvetler = on >= 0 && on < ONAYARLAR.length ? ONAYARLAR[on].slice() : KONUMLAR.map((_, i) => oturt(deger[`f${i}`] ?? 0));
  const imlec = deger.cursorPreset === on ? sinir(deger.cursor, 0, 20) : imlecVarsayilan;
  const nokta = kuvvetler.map((f, i) => ({ x: KONUMLAR[i], y: f }));
  const kuvvetAt = (x) => {
    if (x <= nokta[0].x) return nokta[0].y;
    if (x >= nokta[nokta.length - 1].x) return nokta[nokta.length - 1].y;
    for (let i = 0; i < nokta.length - 1; i++) {
      const a = nokta[i], b = nokta[i + 1];
      if (a.x <= x && x <= b.x) return b.x === a.x ? b.y : a.y + (b.y - a.y) * (x - a.x) / (b.x - a.x);
    }
    return nokta[nokta.length - 1].y;
  };
  const isUst = (x) => {
    let top = 0;
    for (let i = 0; i < nokta.length - 1; i++) {
      const a = nokta[i], b = nokta[i + 1];
      if (x <= a.x) break;
      const son = Math.min(x, b.x);
      const fSon = b.x === a.x ? b.y : a.y + (b.y - a.y) * (son - a.x) / (b.x - a.x);
      top += (a.y + fSon) / 2 * (son - a.x);
    }
    return top;
  };
  /** İşaret değiştirdikleri yerlerde bölünmüş, baştan x'e kadar boyanacak parçalar. */
  const bolgeler = (x) => {
    const kesik = [];
    for (let i = 0; i < nokta.length; i++) {
      const p = nokta[i];
      if (p.x <= x) kesik.push(p);
      else { if (i > 0 && kesik[kesik.length - 1].x < x) kesik.push({ x, y: kuvvetAt(x) }); break; }
    }
    if (kesik.length < 2) return [];
    const bol = [kesik[0]];
    for (let i = 0; i < kesik.length - 1; i++) {
      const a = kesik[i], b = kesik[i + 1];
      if ((a.y > 0 && b.y < 0) || (a.y < 0 && b.y > 0)) { const t = a.y / (a.y - b.y); bol.push({ x: a.x + (b.x - a.x) * t, y: 0 }); }
      bol.push(b);
    }
    const sonuc = [];
    let guncel = [bol[0]], isaret = bol[0].y === 0 ? null : bol[0].y > 0;
    for (const p of bol.slice(1)) {
      guncel.push(p);
      if (p.y === 0) { if (guncel.length > 1 && isaret !== null) sonuc.push({ pozitif: isaret, noktalar: guncel }); guncel = [p]; isaret = null; }
      else if (isaret === null) isaret = p.y > 0;
    }
    if (guncel.length > 1 && isaret !== null) sonuc.push({ pozitif: isaret, noktalar: guncel });
    return sonuc;
  };
  return { kuvvetler, nokta, imlec, kuvvetAt, isUst, bolgeler, toplamIs: isUst(20) };
}

export function okumalar(deger) {
  const d = durumAl(deger);
  return [
    { ad: "*x*", deger: sayiTR(d.imlec, 1), birim: "m" },
    { ad: "*F*", deger: sayiTR(d.kuvvetAt(d.imlec), 0), birim: "N" },
    { ad: "*W*", deger: sayiTR(d.isUst(d.imlec), 0), birim: "J" },
    { ad: "Toplam *W*", deger: sayiTR(d.toplamIs, 0), birim: "J" },
  ];
}

// ---- Yerleşim: PlotMapping (x 0…22, kuvvet −250…450) ----
const DIK = { x: 84, y: 58, w: 526, h: 300 };
const XA = [0, 22], YA = [-250, 450];
const sx = (x) => DIK.x + DIK.w * (x - XA[0]) / (XA[1] - XA[0]);
const sy = (y) => DIK.y + DIK.h - DIK.h * (y - YA[0]) / (YA[1] - YA[0]);
const dx = (px) => XA[0] + (px - DIK.x) / DIK.w * (XA[1] - XA[0]);
const dy = (py) => YA[0] + (DIK.y + DIK.h - py) / DIK.h * (YA[1] - YA[0]);

export function isaretci(tur, x, y, durum) {
  const d = durumAl(durum.deger), yerel = durum.yerel;
  if (tur === "birak") { yerel.hedef = null; return; }
  if (tur === "bas") {
    let en = -1, enMesafe = Infinity;
    d.nokta.forEach((p, i) => { const m = Math.hypot(sx(p.x) - x, sy(p.y) - y); if (m < enMesafe) { enMesafe = m; en = i; } });
    yerel.hedef = enMesafe < 34 ? en : "imlec";
    if (yerel.hedef !== "imlec") {
      // Ön ayardan çıkış: etkin kuvvetler ve imleç gizli alanlara yazılır.
      d.kuvvetler.forEach((f, i) => durum.ata(`f${i}`, f));
      durum.ata("cursor", d.imlec); durum.ata("cursorPreset", -1); durum.ata("preset", -1);
    }
  }
  if (yerel.hedef == null) return;
  if (yerel.hedef === "imlec") {
    durum.ata("cursor", sinir(Math.round(dx(x) * 2) / 2, 0, 20));
    durum.ata("cursorPreset", durum.deger.preset);
  } else {
    durum.ata(`f${yerel.hedef}`, oturt(dy(y)));
  }
}

export function ciz(ctx, w, h, durum) {
  const d = durumAl(durum.deger), aktif = typeof durum.yerel.hedef === "number" ? durum.yerel.hedef : null;
  const yaziRenk = RENK.yazi, ikincil = RENK.ikincil, izgara = RENK.izgara, vurgu = RENK.vurgu, negatif = RENK.uyari;

  yazi(ctx, "Noktaları sürükleyin; alanı görmek için grafiğe dokunun.", 8, 16, { boyut: 20, renk: ikincil, taban: "middle" });

  // Kılavuz çizgileri ve bölme yazıları
  ctx.save(); ctx.setLineDash([6, 6]); ctx.strokeStyle = izgara; ctx.lineWidth = 1; ctx.beginPath();
  for (let x = 5; x <= 20; x += 5) { ctx.moveTo(sx(x), DIK.y); ctx.lineTo(sx(x), DIK.y + DIK.h); }
  for (let f = -200; f <= 400; f += 100) if (f !== 0) { ctx.moveTo(DIK.x, sy(f)); ctx.lineTo(DIK.x + DIK.w, sy(f)); }
  ctx.stroke(); ctx.restore();
  for (let x = 0; x <= 20; x += 5) {
    yazi(ctx, sayiTR(x, 2), sx(x) + (x === 0 ? 12 : 0), sy(0) + 8, { boyut: 20, renk: ikincil, hiza: x === 0 ? "left" : "center", taban: "top" });
  }
  for (let f = -200; f <= 400; f += 100) if (f !== 0) yazi(ctx, sayiTR(f, 2), DIK.x - 24, sy(f), { boyut: 20, renk: ikincil, hiza: "right", taban: "middle" });

  // Alan: işaretine göre renkli
  for (const b of d.bolgeler(d.imlec)) {
    const ilk = b.noktalar[0], son = b.noktalar[b.noktalar.length - 1];
    ctx.beginPath(); ctx.moveTo(sx(ilk.x), sy(0));
    for (const p of b.noktalar) ctx.lineTo(sx(p.x), sy(p.y));
    ctx.lineTo(sx(son.x), sy(0)); ctx.closePath();
    ctx.fillStyle = alfaRenk(b.pozitif ? vurgu : negatif, 0.25); ctx.fill();
  }

  // Eksenler ve adları
  ok(ctx, DIK.x, sy(0), DIK.x + DIK.w, sy(0), { renk: yaziRenk, kalinlik: 2.5, hale: false });
  ok(ctx, sx(0), DIK.y + DIK.h, sx(0), DIK.y, { renk: yaziRenk, kalinlik: 2.5, hale: false });
  yazi(ctx, "Kuvvet (N)", sx(0) + 12, DIK.y - 6, { boyut: 20, renk: yaziRenk, taban: "bottom", kalin: true });
  yazi(ctx, "Konum (m)", DIK.x + DIK.w, DIK.y + DIK.h + 26, { boyut: 20, renk: yaziRenk, hiza: "right", taban: "top", kalin: true });

  // İmleç ve tutamaç
  const cx = sx(d.imlec);
  ctx.save(); ctx.setLineDash([8, 6]); ctx.strokeStyle = alfaRenk(yaziRenk, 0.7); ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cx, DIK.y + DIK.h); ctx.lineTo(cx, DIK.y); ctx.stroke(); ctx.restore();
  ctx.fillStyle = yaziRenk; ctx.beginPath();
  ctx.moveTo(cx, DIK.y + DIK.h - 2); ctx.lineTo(cx - 12, DIK.y + DIK.h + 18); ctx.lineTo(cx + 12, DIK.y + DIK.h + 18); ctx.closePath(); ctx.fill();

  // Eğri ve noktalar
  ctx.strokeStyle = vurgu; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath();
  d.nokta.forEach((p, i) => (i === 0 ? ctx.moveTo(sx(p.x), sy(p.y)) : ctx.lineTo(sx(p.x), sy(p.y))));
  ctx.stroke();
  d.nokta.forEach((p, i) => {
    const r = aktif === i ? 14 : 11;
    ctx.beginPath(); ctx.arc(sx(p.x), sy(p.y), r, 0, Math.PI * 2);
    ctx.fillStyle = aktif === i ? vurgu : RENK.yuzey; ctx.fill();
    ctx.strokeStyle = vurgu; ctx.lineWidth = 3.5; ctx.stroke();
  });
}
