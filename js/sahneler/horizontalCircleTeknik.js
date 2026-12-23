// `horizontalCircleTeknik` sahnesi: `horizontalCircle`ın mavi teknik çizim (hafif tebeşir) görünümü; 11. sınıf Düzgün Çembersel Hareket.
// Model, evreler ve metinler horizontalCircle.js'ten alınır (12. sınıf eski görünümde kalır). Buradaki çizim yardımcılarını
// öteki *Teknik çember sahneleri de kullanır.
import { alfaRenk, pencere, yumusat, yuvarlakDikdortgen } from "../anim/cizim.js";
import { TC, zemin, kalem, ok as tcOk, tebesir, tebesirCiz, yorunge, acilisOrani } from "../anim/teknikCizim.js";
import { fazlar, OMEGA, YAR, MERKEZ, konum, hizYonu, merkezYonu, kopmaAni, kopmaDurumu, DUZ_SURE, V_PX } from "./horizontalCircle.js";
export { fazlar, konum, hizYonu, merkezYonu };

export const RENKLER = {
  agirlik: "#FFE27A", gerilme: TC.kuvvet, normal: "#9CF0B8", surtunme: TC.surtunme, hiz: TC.hiz, merkezci: TC.ivme,
  ink: TC.cizgi, ikincil: TC.soluk,
};
const SURE = Object.fromEntries(fazlar.map((f) => [f.name, f.duration]));

// ---------- Ortak çizim yardımcıları ----------
const FONT = (boyut, kalin, italik) => `${italik ? "italic " : ""}${kalin ? "bold " : ""}${boyut}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
export const arkaZemin = (ctx, kare) => zemin(ctx, 585, 395, acilisOrani(kare));
/** Geçerli yolu tebeşirle doldurur. */
export function dolgu(ctx, renk) { ctx.fillStyle = tebesir(ctx, renk, "yazi"); ctx.fill(); }
/** İki nokta arası tebeşir çizgisi. */
export function cizgi(ctx, x0, y0, x1, y1, renk = TC.cizgi, kal = 2, { alfa = 1, kesik = null } = {}) {
  if (!(alfa > 0)) return;
  ctx.save(); ctx.globalAlpha *= Math.min(alfa, 1); kalem(ctx, [[x0, y0], [x1, y1]], renk, kal, { kesik }); ctx.restore();
}
const parcala = (metin) => String(metin).split(/(\*[^*]+\*)/).filter(Boolean)
  .map((p) => (p.startsWith("*") && p.endsWith("*") && p.length > 2 ? { s: p.slice(1, -1), i: true } : { s: p, i: false }));
/** Parçaları ölçer (her parçaya `g` yazar), toplam genişliği döndürür. */
function olcParca(ctx, parcalar, kalin, italik) {
  let g = 0;
  for (const p of parcalar) { ctx.font = FONT(20, kalin, italik || p.i); p.g = ctx.measureText(p.s).width; g += p.g; }
  return g;
}
/** Zemin renginde haleli tebeşir yazısı (okların üstünde okunur); *eğik* parça destekli. */
export function etk(ctx, metin, x, y, { renk = RENKLER.ink, hiza = "center", italik = false, kalin = true, alfa = 1 } = {}) {
  if (!(alfa > 0)) return;
  ctx.save(); ctx.globalAlpha *= Math.min(alfa, 1); ctx.textAlign = "left"; ctx.textBaseline = "middle";
  const parcalar = parcala(metin), g = olcParca(ctx, parcalar, kalin, italik);
  let cx = hiza === "center" ? x - g / 2 : hiza === "right" ? x - g : x;
  ctx.lineJoin = "round"; ctx.lineWidth = 6; ctx.strokeStyle = alfaRenk(TC.alt, 0.85);
  for (const p of parcalar) { ctx.font = FONT(20, kalin, italik || p.i); ctx.strokeText(p.s, cx, y); ctx.fillStyle = tebesir(ctx, renk, "yazi"); ctx.fillText(p.s, cx, y); cx += p.g; }
  ctx.restore();
}
/** Başlık satırı: koyu pano üstünde, *eğik* destekli. */
export function satir(ctx, metin, x, y, { renk = RENKLER.ink, kalin = true, alfa = 1, hiza = "left" } = {}) {
  if (!(alfa > 0)) return;
  ctx.save(); ctx.globalAlpha *= Math.min(alfa, 1);
  const parcalar = parcala(metin), g = olcParca(ctx, parcalar, kalin, false);
  const x0 = hiza === "center" ? x - g / 2 : hiza === "right" ? x - g : x;
  yuvarlakDikdortgen(ctx, x0 - 7, y - 15, g + 14, 30, 7); ctx.fillStyle = alfaRenk(TC.kart, 0.92); ctx.fill();
  let cx = x0; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = tebesir(ctx, renk, "yazi");
  for (const p of parcalar) { ctx.font = FONT(20, kalin, p.i); ctx.fillText(p.s, cx, y); cx += p.g; }
  ctx.restore();
  return g;
}
/** (x,y)'den d yönünde uz uzunluğunda tebeşir oku; ucu döndürür. */
export function okE(ctx, x, y, d, uz, renk, kalinlik = 5, alfa = 1) {
  if (!(uz > 0) || !(alfa > 0)) return { x, y };
  const n = Math.hypot(d.x, d.y) || 1, ux = d.x / n, uy = d.y / n, ex = x + ux * uz, ey = y + uy * uz;
  ctx.save(); ctx.globalAlpha *= Math.min(alfa, 1); tcOk(ctx, x, y, ex, ey, renk, kalinlik * 0.64); ctx.restore();
  return { x: ex, y: ey, d: { x: ux, y: uy } };
}
export function okEtiketi(ctx, metin, ucNokta, renk, { italik = true, ek = 0, alfa = 1 } = {}) {
  if (!ucNokta.d) return;
  ctx.save(); ctx.font = FONT(20, true, italik); const w = ctx.measureText(metin).width; ctx.restore();
  etk(ctx, metin, ucNokta.x + ucNokta.d.x * (w / 2 + 8 + ek), ucNokta.y + ucNokta.d.y * (14 + ek), { renk, italik, alfa });
}
export function okYanEtiketi(ctx, metin, x, y, d, uz, yan, mesafe, renk, { italik = true, alfa = 1, konum = 0.5 } = {}) {
  etk(ctx, metin, x + d.x * uz * konum + yan.x * mesafe, y + d.y * uz * konum + yan.y * mesafe, { renk, italik, alfa });
}
/** Teknik top. */
export function kure(ctx, x, y, r, alfa = 1) { // içi koyu: üstünden çıkan oklar okunur
  if (!(alfa > 0)) return;
  ctx.save(); ctx.globalAlpha *= Math.min(alfa, 1);
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = TC.alt; ctx.fill(); dolgu(ctx, alfaRenk(TC.cizgi, 0.3)); tebesirCiz(ctx, TC.cizgi, 2);
  ctx.restore();
}
/** ⊗ (sayfa içine) ya da ⊙ (sayfa dışına) simgesi. */
export function sayfaSimgesi(ctx, x, y, r, ice, renk) {
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = TC.alt; ctx.fill(); tebesirCiz(ctx, renk, 2.2);
  if (ice) { const k = r * 0.55; ctx.beginPath(); ctx.moveTo(x - k, y - k); ctx.lineTo(x + k, y + k); ctx.moveTo(x - k, y + k); ctx.lineTo(x + k, y - k); ctx.lineCap = "round"; tebesirCiz(ctx, renk, 2.2); }
  else { ctx.beginPath(); ctx.arc(x, y, r * 0.3, 0, 7); dolgu(ctx, renk); }
  ctx.restore();
}
/** Pim: iç içe iki çember. */
export function pimUst(ctx, x, y, r = 8) {
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = TC.alt; ctx.fill(); tebesirCiz(ctx, TC.cizgi, 1.8);
  ctx.beginPath(); ctx.arc(x, y, r * 0.35, 0, 7); dolgu(ctx, TC.cizgi); ctx.restore();
}
/** Gergin ip. */
export const ipCiz = (ctx, a, b, alfa = 1) => cizgi(ctx, a.x, a.y, b.x, b.y, TC.cizgi, 2, { alfa });
/** Çember yayı noktaları (matematik açısı; ekranda saat yönünün tersi). */
export function yay(c, R, a0, a1) {
  const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) * R / 6));
  return Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [c.x + R * Math.cos(a), c.y - R * Math.sin(a)]; });
}
/** Silik yörünge: tam çember ince kesikli; a0→a1 geçilen yay biraz daha belirgin. */
export function cemberYolu(ctx, c, R, a0 = null, a1 = null, alfa = 1) {
  ctx.save(); ctx.globalAlpha *= alfa;
  yorunge(ctx, yay(c, R, 0, 2 * Math.PI), a0 == null || Math.abs(a1 - a0) < 0.02 ? null : yay(c, R, a0, a0 + Math.min(a1 - a0, 2 * Math.PI)));
  ctx.restore();
}

// ---------- Çizim ----------
const TOP_R = 13;
const HIZ_UZ = 58, GER_UZ = 58;

function ustBolum(ctx, kare) {
  const p = kare.ilerleme("topview"), th = OMEGA * SURE.topview * p;
  const c = MERKEZ, b = konum(th), hy = hizYonu(th), my = merkezYonu(th);
  cemberYolu(ctx, c, YAR, 0, th);
  const hayalet = yumusat(pencere(p, 0.35, 0.7));
  if (hayalet > 0) for (let k = 0; k < 4; k++) { const a = Math.PI / 4 + k * Math.PI / 2, q = konum(a); okE(ctx, q.x, q.y, hizYonu(a), HIZ_UZ, RENKLER.hiz, 4, 0.4 * hayalet); }
  ipCiz(ctx, c, b); pimUst(ctx, c.x, c.y);
  kure(ctx, b.x, b.y, TOP_R);
  okE(ctx, b.x, b.y, my, GER_UZ, RENKLER.gerilme, 5, yumusat(pencere(p, 0.08, 0.3)));
  const v = okE(ctx, b.x, b.y, hy, HIZ_UZ, RENKLER.hiz, 5, yumusat(pencere(p, 0, 0.2)));
  okEtiketi(ctx, "v", v, RENKLER.hiz, { alfa: yumusat(pencere(p, 0.1, 0.3)) });
  okYanEtiketi(ctx, "Fᵢₚ", b.x, b.y, my, GER_UZ, { x: -hy.x, y: -hy.y }, 22, RENKLER.gerilme, { alfa: yumusat(pencere(p, 0.2, 0.4)), konum: 0.6 });
  satir(ctx, "ip merkeze çeker: *F*ᵢₚ = *F*ₘ", 20, 30, { alfa: yumusat(pencere(p, 0.2, 0.4)), renk: RENKLER.gerilme });
  satir(ctx, "*v* büyüklükçe sabit, yönü değişir", 20, 62, { alfa: yumusat(pencere(p, 0.45, 0.7)), renk: RENKLER.hiz });
}

/** Yatay masa: yüzey çizgisi ve altında tarama. */
export function masaYan(ctx, x0, x1, y, derin = 16) {
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y, x1 - x0, derin); ctx.clip(); ctx.beginPath();
  for (let x = x0 - derin; x < x1; x += 11) { ctx.moveTo(x, y + derin); ctx.lineTo(x + derin, y); }
  tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.35), 1); ctx.restore();
  cizgi(ctx, x0, y, x1, y, TC.cizgi, 2.2); cizgi(ctx, x0, y + derin, x1, y + derin, alfaRenk(TC.cizgi, 0.5), 1.2);
}
/** Teknik dikdörtgen (dikme, ayak, levha). */
export function levha(ctx, x, y, w, h, { r = 2, renk = TC.cizgi, ic = 0.14, kal = 1.8 } = {}) {
  ctx.save(); yuvarlakDikdortgen(ctx, x, y, w, h, r); ctx.fillStyle = TC.alt; ctx.fill(); ctx.fillStyle = alfaRenk(renk.startsWith("#") ? renk : TC.cizgi, ic); ctx.fill();
  tebesirCiz(ctx, renk, kal); ctx.restore();
}

function yanBolum(ctx, kare) {
  const p = kare.ilerleme("sideview"), a = yumusat(pencere(p, 0, 0.18));
  const yz = 268, px = 120, bx = 380, by = yz - 22;
  ctx.save(); ctx.globalAlpha = a;
  masaYan(ctx, 14, 571, yz, 20);
  levha(ctx, px - 4, by - 8, 8, yz - by + 8);
  ctx.restore();
  ipCiz(ctx, { x: px, y: by }, { x: bx, y: by }, a);
  kure(ctx, bx, by, 22, a);
  const k = yumusat(pencere(p, 0.15, 0.4)), n = yumusat(pencere(p, 0.4, 0.6)), v = yumusat(pencere(p, 0.6, 0.8));
  const ag = okE(ctx, bx, by, { x: 0, y: 1 }, 56, RENKLER.agirlik, 5, k);
  okEtiketi(ctx, "m·g", ag, RENKLER.agirlik, { alfa: k });
  const nn = okE(ctx, bx, by, { x: 0, y: -1 }, 56, RENKLER.normal, 5, n);
  okEtiketi(ctx, "N", nn, RENKLER.normal, { alfa: n });
  const ge = okE(ctx, bx - 22, by, { x: -1, y: 0 }, 96, RENKLER.gerilme, 5, yumusat(pencere(p, 0.55, 0.78)));
  okEtiketi(ctx, "Fᵢₚ", { ...ge, d: { x: 0, y: -1 } }, RENKLER.gerilme, { alfa: yumusat(pencere(p, 0.55, 0.78)), ek: 6 });
  if (v > 0) { saydam(ctx, v, () => sayfaSimgesi(ctx, bx + 80, by, 14, true, RENKLER.hiz)); etk(ctx, "v", bx + 112, by, { renk: RENKLER.hiz, italik: true, alfa: v }); }
  satir(ctx, "düşeyde: *N* = *m*·*g*", 20, 30, { alfa: n, renk: RENKLER.normal });
  satir(ctx, "yatayda: *F*ᵢₚ = *F*ₘ = *m*·*v*² / *r*", 20, 62, { alfa: yumusat(pencere(p, 0.75, 0.95)), renk: RENKLER.gerilme });
  etk(ctx, "(sayfaya içe)", bx + 100, by - 34, { renk: RENKLER.ikincil, kalin: false, alfa: v });
}

function kopmaBolum(ctx, kare) {
  const t = kare.ilerleme("snap") * SURE.snap, d = kopmaDurumu(t), c = MERKEZ, tk = kopmaAni();
  const th0 = OMEGA * SURE.topview;
  cemberYolu(ctx, c, YAR, th0, d.theta);
  const ge = 1 - yumusat(pencere(t, tk, tk + 0.3));
  if (!d.kopuk) ipCiz(ctx, c, d);
  else {
    const orta = { x: c.x + (d.kx - c.x) * 0.55, y: c.y + (d.ky - c.y) * 0.55 };
    ipCiz(ctx, c, orta);
    const f = yumusat(pencere(t, tk, tk + 0.35));
    cizgi(ctx, orta.x - 9, orta.y - 9, orta.x + 9, orta.y + 9, RENKLER.gerilme, 3, { alfa: f });
    cizgi(ctx, orta.x + 9, orta.y - 9, orta.x - 9, orta.y + 9, RENKLER.gerilme, 3, { alfa: f });
    // teğet yol: gidilecek kesikli, geçilen belirgin
    yorunge(ctx, [[d.kx, d.ky], [d.kx + d.yon.x * V_PX * DUZ_SURE, d.ky + d.yon.y * V_PX * DUZ_SURE]], [[d.kx, d.ky], [d.x, d.y]], TC.hiz);
  }
  pimUst(ctx, c.x, c.y);
  kure(ctx, d.x, d.y, TOP_R);
  const th = d.theta, my = merkezYonu(th);
  okE(ctx, d.x, d.y, my, GER_UZ, RENKLER.gerilme, 5, d.kopuk ? ge : 1);
  const vv = okE(ctx, d.x, d.y, d.yon, HIZ_UZ, RENKLER.hiz, 5, 1);
  okEtiketi(ctx, "v", vv, RENKLER.hiz);
  if (!d.kopuk || ge > 0.05) okYanEtiketi(ctx, "Fᵢₚ", d.x, d.y, my, GER_UZ, { x: -d.yon.x, y: -d.yon.y }, 22, RENKLER.gerilme, { alfa: d.kopuk ? ge : 1, konum: 0.6 });
  const ko = yumusat(pencere(t, tk + 0.2, tk + 0.7));
  satir(ctx, "ip kopar: *F*ᵢₚ = 0, *F*ₘ = 0", 20, 30, { alfa: ko, renk: RENKLER.gerilme });
  satir(ctx, "cisim *v* yönünde (teğet) düz gider", 20, 62, { alfa: yumusat(pencere(t, tk + 0.8, tk + 1.4)), renk: RENKLER.hiz });
  satir(ctx, "ip gergin: çemberde döner", 20, 30, { alfa: 1 - ko, renk: RENKLER.ikincil });
}

function oranBolum(ctx, kare) {
  const p = kare.ilerleme("ratios");
  const U = 17, VU = 30;
  const paneller = [
    { cx: 97, R: 70, vk: 1, fk: 1, etiket: "temel", sonuc: "*F*ₘ", a: pencere(p, 0, 0.22), vEt: "v" },
    { cx: 292, R: 70, vk: 2, fk: 4, etiket: "*v* iki katı", sonuc: "*F*ₘ × 4", a: pencere(p, 0.28, 0.52), vEt: "2v" },
    { cx: 487, R: 35, vk: 1, fk: 2, etiket: "*r* yarısı", sonuc: "*F*ₘ × 2", a: pencere(p, 0.58, 0.82), vEt: "v" },
  ];
  const cy = 215;
  for (const q of paneller) {
    const a = yumusat(q.a); if (!(a > 0)) continue;
    cemberYolu(ctx, { x: q.cx, y: cy }, q.R, null, null, a);
    const bx = q.cx + q.R, by = cy;
    ipCiz(ctx, { x: q.cx, y: cy }, { x: bx, y: by }, a); saydam(ctx, a, () => pimUst(ctx, q.cx, cy, 6));
    const gu = U * q.fk * a, hu = VU * q.vk * a;
    kure(ctx, bx, by, 9, a);
    const v = okE(ctx, bx, by, { x: 0, y: -1 }, hu, RENKLER.hiz, 4, 1);
    okE(ctx, bx, by, { x: -1, y: 0 }, gu, RENKLER.gerilme, 4, 1);
    if (v.d) etk(ctx, q.vEt, bx + 8, v.y - 4, { renk: RENKLER.hiz, italik: true, alfa: a, hiza: "left" });
    satir(ctx, q.etiket, q.cx, 98, { hiza: "center", alfa: a, renk: RENKLER.ink });
    satir(ctx, q.sonuc, q.cx, 310, { hiza: "center", alfa: a, renk: RENKLER.gerilme });
  }
  satir(ctx, "*F*ₘ = *m*·*v*² / *r*  (kütle aynı)", 292, 358, { hiza: "center", alfa: yumusat(pencere(p, 0.86, 1)) });
}

function omegaBolum(ctx, kare) {
  const p = kare.ilerleme("omega"), th = OMEGA * SURE.omega * p + 0.3, c = MERKEZ, b = konum(th);
  const hy = hizYonu(th), my = merkezYonu(th);
  cemberYolu(ctx, c, YAR, 0.3, th);
  ipCiz(ctx, c, b);
  kalem(ctx, yay(c, 24, 0, th % (2 * Math.PI)), TC.konum, 2);
  const dk = 18;
  kalem(ctx, [[b.x + my.x * dk, b.y + my.y * dk], [b.x + my.x * dk + hy.x * dk, b.y + my.y * dk + hy.y * dk], [b.x + hy.x * dk, b.y + hy.y * dk]], TC.cizgi, 1.6);
  pimUst(ctx, c.x, c.y);
  kure(ctx, b.x, b.y, TOP_R);
  okE(ctx, b.x, b.y, my, GER_UZ, RENKLER.gerilme, 5);
  const v = okE(ctx, b.x, b.y, hy, HIZ_UZ, RENKLER.hiz, 5);
  okEtiketi(ctx, "v", v, RENKLER.hiz); okYanEtiketi(ctx, "Fᵢₚ", b.x, b.y, my, GER_UZ, { x: -hy.x, y: -hy.y }, 22, RENKLER.gerilme, { konum: 0.6 });
  etk(ctx, "r", c.x + (b.x - c.x) * 0.36 + hy.x * 18, c.y + (b.y - c.y) * 0.36 + hy.y * 18, { renk: TC.konum, italik: true });
  etk(ctx, "ω", c.x - (b.x - c.x) / YAR * 42, c.y - (b.y - c.y) / YAR * 42, { renk: TC.konum, italik: true, alfa: yumusat(pencere(p, 0.05, 0.2)) });
  satir(ctx, "*ω* sabit:  *v* = *ω*·*r*  (*v* ⟂ *r*)", 20, 30, { alfa: yumusat(pencere(p, 0.1, 0.35)) });
  satir(ctx, "*T* = 2π / *ω*     *F*ₘ = *m*·*ω*²·*r*", 20, 62, { alfa: yumusat(pencere(p, 0.4, 0.65)), renk: RENKLER.gerilme });
}

export function saydam(ctx, a, cizici) { if (a > 0.003) { ctx.save(); ctx.globalAlpha *= Math.min(a, 1); cizici(); ctx.restore(); } }

export function ciz(ctx, w, h, kare) {
  ctx.save();
  arkaZemin(ctx, kare);
  switch (kare.faz) {
    case "topview": ustBolum(ctx, kare); break;
    case "sideview": yanBolum(ctx, kare); break;
    case "snap": kopmaBolum(ctx, kare); break;
    case "ratios": oranBolum(ctx, kare); break;
    case "omega": omegaBolum(ctx, kare); break;
    default: break;
  }
  ctx.restore();
}
