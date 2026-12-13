// `earthMagnetPoles` sahnesi (11. sınıf Elektrik, Manyetik Alan): coğrafi kutup ve manyetik kutup.
// Yalnızca web (Swift karşılığı yok). Dünya'nın kesiti (daire), düşey dönme ekseni, içinde ~11° eğik çubuk mıknatıs ve
// dışarıda dipol alan çizgileri. Dünya'nın coğrafi kuzeye yakın ucu mıknatısın S kutbudur: alan çizgileri güneyden çıkar,
// kuzeyde girer (ekvatorda alan kuzeye bakar). Ölçekler şematik; kayma (drift) görünür olsun diye abartılıdır.
// Görünüş (Enerji ünitesi stili): Dünya küresi (yarı saydam, dönen meridyenler, enlemler), içindeki çubuk mıknatıs ve
//   pusulalar (sapma kutusundaki pusula dahil) 3B laboratuvarda (elektrik3d.js); alan çizgileri, eksen, kutup noktaları, açı
//   yayları ve etiketler 2B. Alan çizgileri küreden önce (arkada), geri kalanlar sonra çizilir. WebGL yoksa 2B.
import { yazi as yaziHam, yumusat, alfaRenk, ok as okCiz, pencere, etiket as etiketHam, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, R3, halkaTel, donukKutu, pusula as pusula3 } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

export const fazlar = [
  { name: "axis", duration: 3.6 },
  { name: "magnet", duration: 4.2 },
  { name: "lines", duration: 4.6 },
  { name: "compass", duration: 4.4 },
  { name: "declination", duration: 4.4 },
  { name: "drift", duration: 4.6 },
];

// ---------- Model (saf işlevler; ekran koordinatı: x sağ, y aşağı) ----------
export const EGIM_DERECE = 11;       // mıknatıs ekseninin dönme ekseninden eğikliği
export const KAYMA_DERECE = 28;      // "drift" sonunda eğiklik (abartılı)
const rad = (d) => d * Math.PI / 180;

/** Mıknatıs ekseni birim vektörü, S ucuna (coğrafi kuzeye yakın uç) doğru. */
export function eksenYonu(egimRad) { return [Math.sin(egimRad), -Math.cos(egimRad)]; }
/** Dipol momenti m: mıknatısın S'sinden N'sine, yani −a. */
export function momentYonu(egimRad) { const a = eksenYonu(egimRad); return [-a[0], -a[1]]; }
/** Dipol alanı yönü (birim): B ∝ 3(m·r̂)r̂ − m, r̂ merkezden konuma birim vektör. */
export function alanYonu(rx, ry, egimRad) {
  const m = momentYonu(egimRad), k = 3 * (m[0] * rx + m[1] * ry);
  const bx = k * rx - m[0], by = k * ry - m[1], n = Math.hypot(bx, by);
  return [bx / n, by / n];
}
/** Dipol çizgisinin φ'deki noktası (merkezden, eksen çerçevesi a, p): r = L sin²φ; taraf = ±1. */
export function cizgiNoktasi(L, phi, taraf, egimRad) {
  const a = eksenYonu(egimRad), p = [Math.cos(egimRad), Math.sin(egimRad)];
  const r = L * Math.sin(phi) ** 2;
  return [r * (Math.cos(phi) * a[0] + taraf * Math.sin(phi) * p[0]), r * (Math.cos(phi) * a[1] + taraf * Math.sin(phi) * p[1])];
}
/** Pusula iğnesi ile coğrafi kuzey (yukarı) arasındaki açı (haritadan bakış, saat yönünde pozitif), derece: sahnede sabit gösterilen değer. */
export const SAPMA_DERECE = 20;

export function durum(kare) {
  const kay = yumusat(kare.ilerleme("drift"));
  const egim = rad(EGIM_DERECE + (KAYMA_DERECE - EGIM_DERECE) * kay);
  return { egim, kay };
}

// ---------- Çizim ----------
const MOR = etema.alan, INK = etema.yazi, KIRMIZI = etema.kuzey, MAVI = etema.guney, YESIL = etema.yesil, IKINCIL = etema.ikincil;
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...s });
const etiket = (ctx, m, x, y, s = {}) => etiketHam(ctx, m, x, y, { renk: INK, ...s });
const CX = 292, CY = 214, R = 76;
const LLER = [1.6, 2.3, 3.1];

function uc(ctx, x, y, dx, dy, boy = 13, renk = MOR) {
  const n = Math.hypot(dx, dy) || 1; dx /= n; dy /= n;
  ctx.fillStyle = renk; ctx.beginPath();
  ctx.moveTo(x + dx * boy * 0.6, y + dy * boy * 0.6);
  ctx.lineTo(x - dx * boy * 0.5 - dy * boy * 0.45, y - dy * boy * 0.5 + dx * boy * 0.45);
  ctx.lineTo(x - dx * boy * 0.5 + dy * boy * 0.45, y - dy * boy * 0.5 - dx * boy * 0.45);
  ctx.closePath(); ctx.fill();
}

function noktaDolgu(ctx, x, y, r, renk) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = renk; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
}

function alanCizgileri(ctx, egim, alfa) {
  if (alfa < 0.01) return;
  ctx.save(); ctx.globalAlpha = alfa; ctx.strokeStyle = MOR; ctx.lineWidth = 3; ctx.lineJoin = "round";
  for (const k of LLER) {
    const L = k * R, phi0 = Math.asin(Math.sqrt(R / L)) + 0.02;
    for (const taraf of [1, -1]) {
      ctx.beginPath();
      const N = 60;
      for (let i = 0; i <= N; i++) {
        const phi = Math.PI - phi0 - (Math.PI - 2 * phi0) * i / N;   // φ azalır: güneyden kuzeye (yukarı) doğru
        const [x, y] = cizgiNoktasi(L, phi, taraf, egim);
        i === 0 ? ctx.moveTo(CX + x, CY + y) : ctx.lineTo(CX + x, CY + y);
      }
      ctx.stroke();
      for (const phi of [Math.PI / 2, 1.0, Math.PI - 1.0]) {
        const [x, y] = cizgiNoktasi(L, phi, taraf, egim), [x2, y2] = cizgiNoktasi(L, phi - 0.02, taraf, egim);
        uc(ctx, CX + x, CY + y, x2 - x, y2 - y, 14);
      }
    }
  }
  ctx.restore();
}

function dunya(ctx, donus) {
  ctx.beginPath(); ctx.arc(CX, CY, R, 0, 7);
  const g = ctx.createRadialGradient(CX - 20, CY - 24, 8, CX, CY, R);
  g.addColorStop(0, "#EAF3FA"); g.addColorStop(1, "#BFD6E8");
  ctx.fillStyle = g; ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(CX, CY, R, 0, 7); ctx.clip();
  ctx.strokeStyle = alfaRenk("#4C7396", 0.55); ctx.lineWidth = 1.6;
  for (let k = 0; k < 3; k++) {
    const rx = R * Math.abs(Math.cos(donus + k * Math.PI / 3));
    ctx.beginPath(); ctx.ellipse(CX, CY, Math.max(rx, 0.5), R, 0, 0, 7); ctx.stroke();
  }
  for (const dy of [0, -38, 38]) { const h = Math.sqrt(R * R - dy * dy); ctx.beginPath(); ctx.moveTo(CX - h, CY + dy); ctx.lineTo(CX + h, CY + dy); ctx.stroke(); }
  ctx.restore();
  ctx.beginPath(); ctx.arc(CX, CY, R, 0, 7); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
}

function pusula(ctx, rx, ry, egim, alfa) {
  const px = CX + rx * (R + 40), py = CY + ry * (R + 40);
  const [bx, by] = alanYonu(rx, ry, egim);
  ctx.save(); ctx.globalAlpha = alfa;
  ctx.beginPath(); ctx.arc(px, py, 25, 0, 7); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.lineCap = "round"; ctx.lineWidth = 7;
  ctx.strokeStyle = "#8A929C"; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - bx * 19, py - by * 19); ctx.stroke();
  ctx.strokeStyle = KIRMIZI; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + bx * 19, py + by * 19); ctx.stroke();
  ctx.restore();
}

/** 3B Dünya: yarı saydam küre, dönen meridyenler ve enlemler (2B `dunya` ile aynı izdüşüm). */
function dunya3(g, donus) {
  g.top(CX, CY, 0, R, 0xaecbe4, 0.36, 0.6);
  for (let k = 0; k < 3; k++) {
    const m = halkaTel(g, CX, CY, R, { tel: 1, renk: 0x4c7396, a: 0.6 });
    if (m) { m.rotation.y = donus + k * Math.PI / 3; m.renderOrder = 5; }
  }
  for (const dy of [0, -38, 38]) {
    const m = halkaTel(g, CX, CY + dy, Math.sqrt(R * R - dy * dy), { tel: 1, renk: 0x4c7396, a: 0.6 });
    if (m) { m.rotation.x = Math.PI / 2; m.renderOrder = 5; }
  }
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare), egim = d.egim;
  const ax = yumusat(kare.ilerleme("axis")), mg = yumusat(kare.ilerleme("magnet")), ln = yumusat(kare.ilerleme("lines"));
  const cp = yumusat(kare.ilerleme("compass")), dc = yumusat(kare.ilerleme("declination")), kay = d.kay;
  const donus = ortam == null ? 0.4 : 0.35 * ortam;
  const a = eksenYonu(egim), p = [Math.cos(egim), Math.sin(egim)];
  const solukLn = 1 - 0.7 * dc * (1 - kay);          // sapma evresinde çizgiler soluklaşır; drift'te geri gelir
  const yar = R * 0.62, gen = 14;
  const r1 = [-Math.sin(rad(55)), -Math.cos(rad(55))], r2 = [Math.cos(rad(22)), Math.sin(rad(22))];
  const dg = dc * (1 - yumusat(pencere(kare.ilerleme("drift"), 0, 0.25)));
  const bx = 500, by = 134, br = 50, dl = rad(SAPMA_DERECE) * dc;
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

  yazi(ctx, "Dünya (kesit)", 16, 26, { kalin: true, taban: "middle" });

  // alan çizgileri
  alanCizgileri(ctx, egim, ln * solukLn);

  // sapma kutusunun zemini (3B pusula üstünde dursun diye 3B'den önce)
  const panel = () => {
    ctx.save(); ctx.globalAlpha = dg;
    yuvarlakDikdortgen(ctx, 418, 34, 160, 196, 10); ctx.fillStyle = "rgba(251,250,244,0.97)"; ctx.fill();
    ctx.lineWidth = 1; ctx.strokeStyle = alfaRenk("#7F95AA", 0.8); ctx.stroke();
    ctx.restore();
  };
  const panelOnce = !!lab && dg > 0.01;
  if (panelOnce) panel();

  // 3B: Dünya, mıknatıs (S ucu coğrafi kuzeye yakın), pusulalar
  const boyutlu = lab?.ciz(ctx, g => {
    dunya3(g, donus);
    if (mg > 0.01) {
      donukKutu(g, CX + a[0] * yar / 2, CY + a[1] * yar / 2, 2 * gen, yar, 2 * gen, egim, R3.guney, { a: mg, parlak: .3 });
      donukKutu(g, CX - a[0] * yar / 2, CY - a[1] * yar / 2, 2 * gen, yar, 2 * gen, egim, R3.kuzey, { a: mg, parlak: .3 });
    }
    if (cp > 0.01) for (const [rx, ry] of [r1, r2]) {
      const [ex, ey] = alanYonu(rx, ry, egim);
      pusula3(g, CX + rx * (R + 40), CY + ry * (R + 40), Math.atan2(ey, ex), { a: cp * (1 - dc), r: 25 });
    }
    if (dg > 0.01) pusula3(g, bx, by, dl - Math.PI / 2, { a: dg, r: 50, yukseklik: 8 });
  });

  if (!boyutlu) {
    // Dünya
    dunya(ctx, donus);
  }
  // çubuk mıknatıs (Dünya'nın içinde): S ucu coğrafi kuzeye yakın (3B'de yalnızca harfler)
  if (mg > 0.01) {
    ctx.save(); ctx.globalAlpha = mg;
    ctx.translate(CX, CY); ctx.rotate(egim);          // yerel −y = a yönü
    if (!boyutlu) {
      ctx.fillStyle = MAVI; ctx.fillRect(-gen, -yar, 2 * gen, yar);       // üst yarı: S
      ctx.fillStyle = KIRMIZI; ctx.fillRect(-gen, 0, 2 * gen, yar);       // alt yarı: N
      ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.strokeRect(-gen, -yar, 2 * gen, 2 * yar);
    }
    yazi(ctx, "S", 0, -yar / 2, { kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF" });
    yazi(ctx, "N", 0, yar / 2, { kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF" });
    ctx.restore();
  }

  // dönme ekseni (düşey) ve coğrafi kutuplar
  if (ax > 0.01) {
    ctx.save(); ctx.globalAlpha = ax; ctx.strokeStyle = INK; ctx.lineWidth = 2.6; ctx.setLineDash([9, 6]);
    ctx.beginPath(); ctx.moveTo(CX, CY - R - 62); ctx.lineTo(CX, CY + R + 62); ctx.stroke(); ctx.setLineDash([]);
    // dönme oku (üstte)
    ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(CX, CY - R - 40, 24, 8, 0, Math.PI * 1.1, Math.PI * 2.05); ctx.stroke();
    uc(ctx, CX + 24 * Math.cos(Math.PI * 2.05), CY - R - 40 + 8 * Math.sin(Math.PI * 2.05), 0.3, 1, 12, INK);
    noktaDolgu(ctx, CX, CY - R, 6, "#FFFFFF"); noktaDolgu(ctx, CX, CY + R, 6, "#FFFFFF");
    ctx.restore();
    etiket(ctx, "Coğrafi K", CX - 62, CY - R - 62, { opaklik: ax });
    etiket(ctx, "Coğrafi G", CX + 62, CY + R + 62, { opaklik: ax });
    etiket(ctx, "dönme ekseni", CX + 82, CY - R - 40, { opaklik: ax * (1 - mg), renk: IKINCIL });
  }

  // manyetik kutuplar + eğiklik yayı
  const pK = [CX + a[0] * R, CY + a[1] * R], pG = [CX - a[0] * R, CY - a[1] * R];
  if (mg > 0.01) {
    ctx.save(); ctx.globalAlpha = mg;
    noktaDolgu(ctx, pK[0], pK[1], 7, MAVI); noktaDolgu(ctx, pG[0], pG[1], 7, KIRMIZI);
    // eğiklik yayı (dönme ekseni ile mıknatıs ekseni arasında)
    const ry = R + 44;
    ctx.lineWidth = 3; ctx.strokeStyle = YESIL;
    ctx.beginPath(); ctx.arc(CX, CY, ry, -Math.PI / 2, -Math.PI / 2 + egim * mg); ctx.stroke();
    ctx.setLineDash([5, 5]); ctx.lineWidth = 2; ctx.strokeStyle = alfaRenk(MAVI, 0.8);
    ctx.beginPath(); ctx.moveTo(CX, CY); ctx.lineTo(CX + a[0] * (R + 62), CY + a[1] * (R + 62)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(CX, CY); ctx.lineTo(CX - a[0] * (R + 62), CY - a[1] * (R + 62)); ctx.stroke();
    ctx.restore();
    if (kay < 0.01) etiket(ctx, "≈11°", CX + 62, CY - R - 62, { opaklik: mg, renk: YESIL });
    const gk = 1 - yumusat(pencere(kare.ilerleme("drift"), 0, 0.2));
    etiket(ctx, "Manyetik K", pK[0] + 74, pK[1] - 4, { opaklik: mg * gk * (1 - dc) });
    etiket(ctx, "Manyetik G", pG[0] - 74, pG[1] + 4, { opaklik: mg * gk * (1 - dc) });
  }

  // alan çizgileri: kutuplarda yüzeye dik (eksen çizgisi) ve dik açı işareti
  if (ln > 0.01) {
    ctx.save(); ctx.globalAlpha = ln * solukLn; ctx.strokeStyle = MOR; ctx.lineWidth = 3.4;
    // üstte: eksen boyunca içeri, altta: dışarı; ikisi de −a yönünde
    const u0 = [pK[0] + a[0] * 62, pK[1] + a[1] * 62], u1 = [pK[0] + a[0] * 4, pK[1] + a[1] * 4];
    ctx.beginPath(); ctx.moveTo(u0[0], u0[1]); ctx.lineTo(u1[0], u1[1]); ctx.stroke();
    uc(ctx, (u0[0] + u1[0]) / 2, (u0[1] + u1[1]) / 2, -a[0], -a[1], 15);
    const l0 = [pG[0] - a[0] * 4, pG[1] - a[1] * 4], l1 = [pG[0] - a[0] * 62, pG[1] - a[1] * 62];
    ctx.beginPath(); ctx.moveTo(l0[0], l0[1]); ctx.lineTo(l1[0], l1[1]); ctx.stroke();
    uc(ctx, (l0[0] + l1[0]) / 2, (l0[1] + l1[1]) / 2, -a[0], -a[1], 15);
    // dik açı işaretleri
    ctx.lineWidth = 2; ctx.strokeStyle = INK;
    for (const [pt, s] of [[pK, 1], [pG, -1]]) {
      const o = [pt[0] + s * a[0] * 12, pt[1] + s * a[1] * 12], q = [pt[0] + s * p[0] * 12, pt[1] + s * p[1] * 12];
      ctx.beginPath(); ctx.moveTo(o[0], o[1]); ctx.lineTo(o[0] + s * p[0] * 12, o[1] + s * p[1] * 12); ctx.lineTo(q[0], q[1]); ctx.stroke();
    }
    ctx.restore();
  }

  // pusulalar
  if (cp > 0.01) {
    if (!boyutlu) { pusula(ctx, r1[0], r1[1], egim, cp * (1 - dc)); pusula(ctx, r2[0], r2[1], egim, cp * (1 - dc)); }
    etiket(ctx, "pusula", CX + r2[0] * (R + 40) + 4, CY + r2[1] * (R + 40) + 44, { opaklik: cp * (1 - dc), renk: IKINCIL });
  }

  // sapma açısı: haritadan (yukarıdan) bakış
  if (dg > 0.01) {
    if (!panelOnce) panel();
    ctx.save(); ctx.globalAlpha = dg;
    if (!boyutlu) { ctx.beginPath(); ctx.arc(bx, by, br, 0, 7); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke(); }
    ctx.setLineDash([7, 5]); ctx.lineWidth = 2.6; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(bx, by - (boyutlu ? 12 : 0)); ctx.lineTo(bx, by - br - 10); ctx.stroke(); ctx.setLineDash([]);
    const nx = Math.sin(dl), ny = -Math.cos(dl);
    if (!boyutlu) {
      ctx.lineCap = "round"; ctx.lineWidth = 8;
      ctx.strokeStyle = "#8A929C"; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx - nx * 38, by - ny * 38); ctx.stroke();
      ctx.strokeStyle = KIRMIZI; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + nx * 42, by + ny * 42); ctx.stroke();
    }
    ctx.lineWidth = 4; ctx.strokeStyle = YESIL; ctx.beginPath(); ctx.arc(bx, by, 34, -Math.PI / 2, -Math.PI / 2 + dl); ctx.stroke();
    ctx.restore();
    etiket(ctx, "Coğrafi K", bx, 58, { opaklik: dg });
    etiket(ctx, "sapma açısı", bx, 208, { opaklik: dg, renk: YESIL });
  }

  // manyetik kutup kayması: eski konum (halka) → yeni konum, coğrafi kutup sabit
  if (kay > 0.001 || kare.basladi("drift")) {
    const g = yumusat(pencere(kare.ilerleme("drift"), 0, 0.2));
    const e0 = rad(EGIM_DERECE), eski = [CX + Math.sin(e0) * R, CY - Math.cos(e0) * R];
    ctx.save(); ctx.globalAlpha = g;
    ctx.beginPath(); ctx.arc(eski[0], eski[1], 8, 0, 7); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.setLineDash([4, 3]); ctx.lineWidth = 2.5; ctx.strokeStyle = MAVI; ctx.stroke(); ctx.setLineDash([]);
    const R2 = R + 20, e1 = egim, bas = [CX + Math.sin(e0) * R2, CY - Math.cos(e0) * R2];
    const son = [CX + Math.sin(e1) * R2, CY - Math.cos(e1) * R2];
    okCiz(ctx, bas[0], bas[1], son[0], son[1], { renk: YESIL, kalinlik: 4 });
    ctx.restore();
    etiket(ctx, "eski", eski[0] - 46, eski[1] + 22, { opaklik: g });
    etiket(ctx, "yeni", son[0] + 50, son[1] - 14, { opaklik: g });
  }
  ctx.restore();
}

export const model = { eksenYonu, momentYonu, alanYonu, cizgiNoktasi, durum };
