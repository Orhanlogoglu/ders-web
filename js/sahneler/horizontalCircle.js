// `horizontalCircle` sahnesi (12. sınıf, Düzgün Çembersel Hareket): yatay düzlemde ipe bağlı cisim (sürtünmesiz masa).
// Yalnızca web (Swift karşılığı yok). Evreler: üstten görünüş, yandan görünüş (serbest cisim diyagramı), ip kopması,
// oranlar (v ve r değişince), ω sabit ilişkisi.
// Yön kuralları (elle doğrulandı; ekranda x sağ, y aşağı; üstten görünüşte çember SYT (saat yönünün tersi) döner):
//  * konum  = (cx + R cosθ, cy − R sinθ);  hız yönü = d(konum)/dθ = (−sinθ, −cosθ) (teğet);  merkeze yön = (−cosθ, +sinθ).
//    Çarpım: (−sinθ)(−cosθ) + (−cosθ)(sinθ) = 0 → hız ⟂ yarıçap; merkeze yön = −(konum − merkez)/R.
//  * Yandan görünüş: izleyici üstten görünüşteki masanın güneyinde (aşağıda) kuzeye bakar. Cisim doğu (θ = 0) noktasında
//    ve hızı kuzeye (üstten görünüşte yukarı) → izleyiciden uzaklaşır = sayfanın İÇİNE (⊗); ip solda (merkez) → gerilme sola.
//  * Sürtünmesiz yatay masa: N = m·g (düşey denge); yatayda tek kuvvet gerilme: F_ip = Fₘ = m·v²/r.
//  * İp kopunca yatay kuvvet 0 → Newton I: cisim kopma anındaki hızla (teğet doğrultuda) düz gider.
//  * F = m·v²/r: v ×2 → ×4; r ×½ (v aynı) → ×2.   v = ω·r, T = 2π/ω, Fₘ = m·ω²·r.
import { RENK, ok as okCiz, yazi, yaziGenisligi, alfaRenk, pencere, yumusat, yuvarlakDikdortgen, kesikli } from "../anim/cizim.js";

export const fazlar = [
  { name: "topview", duration: 5 },
  { name: "sideview", duration: 5 },
  { name: "snap", duration: 5 },
  { name: "ratios", duration: 6 },
  { name: "omega", duration: 5 },
];

// Ortak renkler (ağırlık kahve, gerilme kırmızı, normal turkuaz, sürtünme macenta, hız mavi, merkezcil mor)
export const RENKLER = {
  agirlik: "#A65A00", gerilme: "#CC1F3A", normal: "#077C79", surtunme: "#C40660", hiz: "#0066E6", merkezci: "#6A35B8",
  ink: RENK.ink, ikincil: RENK.ikincilYazi, masa: "#EEF0F3", masaKenar: "#C9CED5", celik: "#9AA2AB", ip: "#5B5248",
};

// ---------- Model (saf işlevler) ----------
export const OMEGA = 1.2;                 // rad/s (ekranda gösterim)
export const YAR = 105, MERKEZ = { x: 292, y: 225 };
/** Merkezcil kuvvet büyüklüğü: m·v²/r. */
export const merkezciKuvvet = (m, v, r) => (m * v * v) / r;
/** Aynı kütlede Fₘ oranı: v kat vKat, r kat rKat → vKat²/rKat. */
export const oran = (vKat, rKat) => (vKat * vKat) / rKat;
export const konum = (t, R = YAR, c = MERKEZ) => ({ x: c.x + R * Math.cos(t), y: c.y - R * Math.sin(t) });
export const hizYonu = (t) => ({ x: -Math.sin(t), y: -Math.cos(t) });
export const merkezYonu = (t) => ({ x: -Math.cos(t), y: Math.sin(t) });
const SURE = Object.fromEntries(fazlar.map((f) => [f.name, f.duration]));
const THETA_SNAP0 = OMEGA * SURE.topview;           // "snap" evresi başında açı (üstten görünüşün sonu)
/** İp kopma anı (evre içinde saniye): ilk uygun "üst nokta" (θ = π/2 + 2πn) ≥ 0,9 s sonra. */
export function kopmaAni() {
  for (let n = 0; n < 8; n++) { const t = (Math.PI / 2 + 2 * Math.PI * n - THETA_SNAP0) / OMEGA; if (t >= 0.9) return t; }
  return 1;
}
export const DUZ_SURE = 1.5, V_PX = OMEGA * YAR;     // kopmadan sonra düz gidiş süresi (s), çizgisel sürat (px/s)
/** "snap" evresi: t evre içi saniye → { kopuk, konum, theta, hiz yönü }. */
export function kopmaDurumu(t) {
  const tk = kopmaAni();
  if (t < tk) { const th = THETA_SNAP0 + OMEGA * t; return { kopuk: false, theta: th, ...konum(th), yon: hizYonu(th) }; }
  const th = THETA_SNAP0 + OMEGA * tk, p = konum(th), y = hizYonu(th), s = V_PX * Math.min(t - tk, DUZ_SURE);
  return { kopuk: true, theta: th, x: p.x + y.x * s, y: p.y + y.y * s, yon: y, kx: p.x, ky: p.y };
}

// ---------- Ortak çizim yardımcıları (diğer üç sahne de bunları kullanır) ----------
const FONT = (boyut, kalin, italik) => `${italik ? "italic " : ""}${kalin ? "bold " : ""}${boyut}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
/** Çevresi beyaz haleli yazı (okların üstünde okunur). */
export function etk(ctx, metin, x, y, { renk = RENKLER.ink, hiza = "center", italik = false, kalin = true, boyut = 20, alfa = 1 } = {}) {
  if (!(alfa > 0)) return;
  ctx.save(); ctx.globalAlpha = alfa; ctx.font = FONT(boyut, kalin, italik); ctx.textAlign = hiza; ctx.textBaseline = "middle";
  ctx.lineJoin = "round"; ctx.lineWidth = 5; ctx.strokeStyle = "rgba(255,255,255,0.92)"; ctx.strokeText(metin, x, y);
  ctx.fillStyle = renk; ctx.fillText(metin, x, y); ctx.restore();
}
/** *eğik* parçalı yazının genişliği. */
function zGenislik(ctx, metin, kalin) {
  let t = 0;
  for (const p of String(metin).split(/(\*[^*]+\*)/).filter(Boolean)) {
    const i = p.startsWith("*") && p.endsWith("*") && p.length > 2;
    ctx.font = FONT(20, kalin, i); t += ctx.measureText(i ? p.slice(1, -1) : p).width;
  }
  return t;
}
/** Başlık satırı: yarı saydam kâğıt zemin üstünde, *eğik* destekli (sol üstten satır satır). */
export function satir(ctx, metin, x, y, { renk = RENKLER.ink, kalin = true, alfa = 1, hiza = "left" } = {}) {
  if (!(alfa > 0)) return;
  ctx.save(); ctx.globalAlpha = alfa;
  const g = zGenislik(ctx, metin, kalin), x0 = hiza === "center" ? x - g / 2 : hiza === "right" ? x - g : x;
  yuvarlakDikdortgen(ctx, x0 - 7, y - 15, g + 14, 30, 7); ctx.fillStyle = "rgba(251,250,244,0.94)"; ctx.fill();
  let cx = x0; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = renk;
  for (const p of String(metin).split(/(\*[^*]+\*)/).filter(Boolean)) {
    const i = p.startsWith("*") && p.endsWith("*") && p.length > 2, s = i ? p.slice(1, -1) : p;
    ctx.font = FONT(20, kalin, i); ctx.fillText(s, cx, y); cx += ctx.measureText(s).width;
  }
  ctx.restore();
  return g;
}
/** (x,y)'den d yönünde uz uzunluğunda haleli ok; ucu döndürür. */
export function okE(ctx, x, y, d, uz, renk, kalinlik = 5, alfa = 1) {
  if (!(uz > 0) || !(alfa > 0)) return { x, y };
  const n = Math.hypot(d.x, d.y) || 1, ux = d.x / n, uy = d.y / n, ex = x + ux * uz, ey = y + uy * uz;
  ctx.save(); ctx.globalAlpha = alfa; okCiz(ctx, x, y, ex, ey, { renk, kalinlik }); ctx.restore();
  return { x: ex, y: ey, d: { x: ux, y: uy } };
}
/** Ok ucunun ötesine etiket. */
export function okEtiketi(ctx, metin, ucNokta, renk, { italik = true, ek = 0, alfa = 1 } = {}) {
  if (!ucNokta.d) return;
  ctx.save(); ctx.font = FONT(20, true, italik); const w = ctx.measureText(metin).width; ctx.restore();
  etk(ctx, metin, ucNokta.x + ucNokta.d.x * (w / 2 + 8 + ek), ucNokta.y + ucNokta.d.y * (14 + ek), { renk, italik, alfa });
}
/** Okun ortasının yanına etiket (yan: birim yön, uzaklık px). */
export function okYanEtiketi(ctx, metin, x, y, d, uz, yan, mesafe, renk, { italik = true, alfa = 1, konum = 0.5 } = {}) {
  etk(ctx, metin, x + d.x * uz * konum + yan.x * mesafe, y + d.y * uz * konum + yan.y * mesafe, { renk, italik, alfa });
}
/** Gölgeli küre. */
export function kure(ctx, x, y, r, c1 = "#7A8490", c2 = "#2F363E", alfa = 1) {
  ctx.save(); ctx.globalAlpha = alfa;
  ctx.fillStyle = "rgba(20,24,30,0.16)"; ctx.beginPath(); ctx.ellipse(x + 2, y + r * 0.95, r * 0.95, r * 0.28, 0, 0, 7); ctx.fill();
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, 0, x - r * 0.2, y - r * 0.2, r * 1.3);
  g.addColorStop(0, c1); g.addColorStop(1, c2);
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = "#15181C"; ctx.lineWidth = 1; ctx.stroke();
  ctx.restore();
}
/** ⊗ (sayfa içine) ya da ⊙ (sayfa dışına) simgesi. */
export function sayfaSimgesi(ctx, x, y, r, ice, renk) {
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = "#FFF"; ctx.fill(); ctx.lineWidth = 2.6; ctx.strokeStyle = renk; ctx.stroke();
  ctx.fillStyle = renk;
  if (ice) { const k = r * 0.55; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - k, y - k); ctx.lineTo(x + k, y + k); ctx.moveTo(x - k, y + k); ctx.lineTo(x + k, y - k); ctx.stroke(); }
  else { ctx.beginPath(); ctx.arc(x, y, r * 0.3, 0, 7); ctx.fill(); }
  ctx.restore();
}
/** Çelik pim (üstten). */
export function pimUst(ctx, x, y, r = 8) {
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.4, 0, x, y, r * 1.3);
  g.addColorStop(0, RENK.celikUst); g.addColorStop(1, RENK.celikAlt);
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = "#5C646E"; ctx.lineWidth = 1; ctx.stroke();
}
/** Üstten görünüşte masa zemini. */
function masaUst(ctx) {
  yuvarlakDikdortgen(ctx, 12, 66, 561, 317, 10); ctx.fillStyle = RENKLER.masa; ctx.fill(); ctx.strokeStyle = RENKLER.masaKenar; ctx.lineWidth = 2; ctx.stroke();
}
const yolCemberi = (ctx, c, R, alfa = 0.8) => { kesikli(ctx, [7, 7], () => { ctx.beginPath(); ctx.arc(c.x, c.y, R, 0, 7); ctx.strokeStyle = alfaRenk("#7D858F", alfa); ctx.lineWidth = 2; ctx.stroke(); }); };
const ipCiz = (ctx, a, b, alfa = 1) => { ctx.save(); ctx.globalAlpha = alfa; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.strokeStyle = RENKLER.ip; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.stroke(); ctx.restore(); };

// ---------- Çizim ----------
const TOP_R = 13;
const HIZ_UZ = 58, GER_UZ = 58;

function ustBolum(ctx, kare) {
  const p = kare.ilerleme("topview"), th = OMEGA * SURE.topview * p;
  const c = MERKEZ, b = konum(th), hy = hizYonu(th), my = merkezYonu(th);
  masaUst(ctx); yolCemberi(ctx, c, YAR);
  // belirli açılardaki soluk hız okları: yönün değiştiği, büyüklüğün sabit kaldığı
  const hayalet = yumusat(pencere(p, 0.35, 0.7));
  if (hayalet > 0) for (let k = 0; k < 4; k++) { const a = Math.PI / 4 + k * Math.PI / 2, q = konum(a); okE(ctx, q.x, q.y, hizYonu(a), HIZ_UZ, RENKLER.hiz, 4, 0.32 * hayalet); }
  ipCiz(ctx, c, b); pimUst(ctx, c.x, c.y);
  kure(ctx, b.x, b.y, TOP_R);
  const g = okE(ctx, b.x, b.y, my, GER_UZ, RENKLER.gerilme, 5, yumusat(pencere(p, 0.08, 0.3)));
  const v = okE(ctx, b.x, b.y, hy, HIZ_UZ, RENKLER.hiz, 5, yumusat(pencere(p, 0, 0.2)));
  okEtiketi(ctx, "v", v, RENKLER.hiz, { alfa: yumusat(pencere(p, 0.1, 0.3)) });
  okYanEtiketi(ctx, "Fᵢₚ", b.x, b.y, my, GER_UZ, { x: -hy.x, y: -hy.y }, 22, RENKLER.gerilme, { alfa: yumusat(pencere(p, 0.2, 0.4)), konum: 0.6 });
  satir(ctx, "ip merkeze çeker: *F*ᵢₚ = *F*ₘ", 20, 30, { alfa: yumusat(pencere(p, 0.2, 0.4)), renk: RENKLER.gerilme });
  satir(ctx, "*v* büyüklükçe sabit, yönü değişir", 20, 62, { alfa: yumusat(pencere(p, 0.45, 0.7)), renk: RENKLER.hiz });
}

function yanBolum(ctx, kare) {
  const p = kare.ilerleme("sideview"), a = yumusat(pencere(p, 0, 0.18));
  const yz = 268, px = 120, bx = 380, by = yz - 22;                       // masa yüzü, pim, top
  ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = "#DCE0E5"; ctx.fillRect(14, yz, 557, 20); ctx.fillStyle = "#B8BEC6"; ctx.fillRect(14, yz + 20, 557, 4);
  ctx.strokeStyle = "#8D959E"; ctx.lineWidth = 1; ctx.strokeRect(14, yz, 557, 20);
  ctx.fillStyle = RENK.celikAlt; ctx.fillRect(px - 4, by - 8, 8, yz - by + 8); ctx.strokeStyle = "#5C646E"; ctx.strokeRect(px - 4, by - 8, 8, yz - by + 8);
  ctx.restore();
  ipCiz(ctx, { x: px, y: by }, { x: bx, y: by }, a);
  kure(ctx, bx, by, 22, "#7A8490", "#2F363E", a);
  const k = yumusat(pencere(p, 0.15, 0.4)), n = yumusat(pencere(p, 0.4, 0.6)), v = yumusat(pencere(p, 0.6, 0.8));
  const ag = okE(ctx, bx, by, { x: 0, y: 1 }, 56, RENKLER.agirlik, 5, k);
  okEtiketi(ctx, "m·g", ag, RENKLER.agirlik, { alfa: k });
  const nn = okE(ctx, bx, by, { x: 0, y: -1 }, 56, RENKLER.normal, 5, n);
  okEtiketi(ctx, "N", nn, RENKLER.normal, { alfa: n });
  const ge = okE(ctx, bx - 22, by, { x: -1, y: 0 }, 96, RENKLER.gerilme, 5, yumusat(pencere(p, 0.55, 0.78)));
  okEtiketi(ctx, "Fᵢₚ", { ...ge, d: { x: 0, y: -1 } }, RENKLER.gerilme, { alfa: yumusat(pencere(p, 0.55, 0.78)), ek: -4 });
  if (v > 0) { sayfaSimgesi(ctx, bx + 80, by, 14, true, RENKLER.hiz); etk(ctx, "v", bx + 112, by, { renk: RENKLER.hiz, italik: true, alfa: v }); }
  satir(ctx, "düşeyde: *N* = *m*·*g*", 20, 30, { alfa: n, renk: RENKLER.normal });
  satir(ctx, "yatayda: *F*ᵢₚ = *F*ₘ = *m*·*v*² / *r*", 20, 62, { alfa: yumusat(pencere(p, 0.75, 0.95)), renk: RENKLER.gerilme });
  // yandan görünüş için küçük bilgi: sayfa içine
  etk(ctx, "(sayfaya içe)", bx + 90, by - 34, { renk: RENKLER.ikincil, kalin: false, boyut: 20, alfa: v });
}

function kopmaBolum(ctx, kare) {
  const t = kare.ilerleme("snap") * SURE.snap, d = kopmaDurumu(t), c = MERKEZ, tk = kopmaAni();
  masaUst(ctx); yolCemberi(ctx, c, YAR, d.kopuk ? 0.5 : 0.8);
  const ge = 1 - yumusat(pencere(t, tk, tk + 0.3));
  if (!d.kopuk) ipCiz(ctx, c, d);
  else {
    // pimde kalan ip kökü ve kopma yeri (×)
    const orta = { x: c.x + (d.kx - c.x) * 0.55, y: c.y + (d.ky - c.y) * 0.55 };
    ipCiz(ctx, c, orta);
    const f = yumusat(pencere(t, tk, tk + 0.35));
    ctx.save(); ctx.globalAlpha = f; ctx.strokeStyle = RENKLER.gerilme; ctx.lineWidth = 4; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(orta.x - 9, orta.y - 9); ctx.lineTo(orta.x + 9, orta.y + 9); ctx.moveTo(orta.x + 9, orta.y - 9); ctx.lineTo(orta.x - 9, orta.y + 9); ctx.stroke(); ctx.restore();
    // izlenecek teğet doğru (kesikli)
    ctx.save(); ctx.globalAlpha = 0.55; kesikli(ctx, [3, 7], () => { ctx.beginPath(); ctx.moveTo(d.kx, d.ky); ctx.lineTo(d.kx + d.yon.x * V_PX * DUZ_SURE, d.ky + d.yon.y * V_PX * DUZ_SURE); ctx.strokeStyle = RENKLER.hiz; ctx.lineWidth = 3; ctx.stroke(); }); ctx.restore();
  }
  pimUst(ctx, c.x, c.y);
  kure(ctx, d.x, d.y, TOP_R);
  const th = d.theta, my = merkezYonu(th);
  const gg = okE(ctx, d.x, d.y, my, GER_UZ, RENKLER.gerilme, 5, d.kopuk ? ge : 1);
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
  const U = 17, VU = 30;                                  // temel Fₘ ve v ok uzunlukları (px)
  const paneller = [
    { cx: 97, R: 70, vk: 1, fk: 1, etiket: "temel", sonuc: "*F*ₘ", a: pencere(p, 0, 0.22), vEt: "v", ok: "" },
    { cx: 292, R: 70, vk: 2, fk: 4, etiket: "*v* iki katı", sonuc: "*F*ₘ × 4", a: pencere(p, 0.28, 0.52), vEt: "2v" },
    { cx: 487, R: 35, vk: 1, fk: 2, etiket: "*r* yarısı", sonuc: "*F*ₘ × 2", a: pencere(p, 0.58, 0.82), vEt: "v" },
  ];
  const cy = 215;
  masaUst(ctx);
  for (const q of paneller) {
    const a = yumusat(q.a); if (!(a > 0)) continue;
    ctx.save(); ctx.globalAlpha = a; yolCemberi(ctx, { x: q.cx, y: cy }, q.R); ctx.restore();
    const bx = q.cx + q.R, by = cy;
    ctx.save(); ctx.globalAlpha = a; ipCiz(ctx, { x: q.cx, y: cy }, { x: bx, y: by }); pimUst(ctx, q.cx, cy, 6); ctx.restore();
    const gu = U * q.fk * a, hu = VU * q.vk * a;
    kure(ctx, bx, by, 9, "#7A8490", "#2F363E", a);
    const v = okE(ctx, bx, by, { x: 0, y: -1 }, hu, RENKLER.hiz, 4, 1);
    const f = okE(ctx, bx, by, { x: -1, y: 0 }, gu, RENKLER.gerilme, 4, 1);
    if (v.d) etk(ctx, q.vEt, bx + 6, v.y - 18, { renk: RENKLER.hiz, italik: true, alfa: a, hiza: "left" });
    satir(ctx, q.etiket, q.cx, 98, { hiza: "center", alfa: a, renk: RENKLER.ink });
    satir(ctx, q.sonuc, q.cx, 310, { hiza: "center", alfa: a, renk: RENKLER.gerilme });
  }
  satir(ctx, "*F*ₘ = *m*·*v*² / *r*  (kütle aynı)", 292, 358, { hiza: "center", alfa: yumusat(pencere(p, 0.86, 1)) });
}

function omegaBolum(ctx, kare) {
  const p = kare.ilerleme("omega"), th = OMEGA * SURE.omega * p + 0.3, c = MERKEZ, b = konum(th);
  const hy = hizYonu(th), my = merkezYonu(th);
  masaUst(ctx); yolCemberi(ctx, c, YAR);
  // yarıçap çizgisi, tarama yayı ve dik açı işareti
  ctx.save(); ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(b.x, b.y); ctx.strokeStyle = RENKLER.ip; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.arc(c.x, c.y, 24, -th, 0, false); ctx.strokeStyle = alfaRenk(RENKLER.ink, 0.8); ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
  const bi = { x: b.x + my.x * 22, y: b.y + my.y * 22 }, dk = 18;               // dik açı kareciği (v ⟂ r)
  ctx.save(); ctx.beginPath(); ctx.moveTo(b.x + my.x * dk, b.y + my.y * dk); ctx.lineTo(b.x + my.x * dk + hy.x * dk, b.y + my.y * dk + hy.y * dk); ctx.lineTo(b.x + hy.x * dk, b.y + hy.y * dk);
  ctx.strokeStyle = RENKLER.ink; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  pimUst(ctx, c.x, c.y);
  kure(ctx, b.x, b.y, TOP_R);
  const g = okE(ctx, b.x, b.y, my, GER_UZ, RENKLER.gerilme, 5);
  const v = okE(ctx, b.x, b.y, hy, HIZ_UZ, RENKLER.hiz, 5);
  okEtiketi(ctx, "v", v, RENKLER.hiz); okYanEtiketi(ctx, "Fᵢₚ", b.x, b.y, my, GER_UZ, { x: -hy.x, y: -hy.y }, 22, RENKLER.gerilme, { konum: 0.6 });
  etk(ctx, "r", c.x + (b.x - c.x) * 0.36 + hy.x * 18, c.y + (b.y - c.y) * 0.36 + hy.y * 18, { renk: RENKLER.ink, italik: true });
  etk(ctx, "ω", c.x - (b.x - c.x) / YAR * 42, c.y - (b.y - c.y) / YAR * 42, { renk: RENKLER.ink, italik: true, alfa: yumusat(pencere(p, 0.05, 0.2)) });
  satir(ctx, "*ω* sabit:  *v* = *ω*·*r*  (*v* ⟂ *r*)", 20, 30, { alfa: yumusat(pencere(p, 0.1, 0.35)) });
  satir(ctx, "*T* = 2π / *ω*     *F*ₘ = *m*·*ω*²·*r*", 20, 62, { alfa: yumusat(pencere(p, 0.4, 0.65)), renk: RENKLER.gerilme });
}

export function ciz(ctx, w, h, kare) {
  ctx.save();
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

export const model = { merkezciKuvvet, oran, konum, hizYonu, merkezYonu, kopmaAni, kopmaDurumu };
