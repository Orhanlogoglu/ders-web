// `conicalPendulum` sahnesi (12. sınıf, Düzgün Çembersel Hareket): konik sarkaç. Yalnızca web (Swift yok).
// Evreler: yandan + üstten görünüş (cisim yatay çemberde, ip koni çizer), kuvvetler (ağırlık, gerilme), gerilmenin bileşenleri,
// hız artınca θ büyür / cisim yükselir, periyot kütleden bağımsız (iki kütle), yatay masadaki ipli cisimle karşılaştırma.
// Yön ve ilişki kuralları (elle doğrulandı; ekranda x sağ, y aşağı; ψ: üstten görünüşte SYT konum açısı, θ: ipin düşeyle açısı):
//  * İp doğrultusu cisimden askıya: (−sinθ, −cosθ) (doğudaki cisim için; sola ve yukarı). Gerilmenin yatay bileşeni SOLA = eksene
//    (merkeze) doğru; düşey bileşeni yukarı.  Fᵢₚ·cosθ = m·g,  Fᵢₚ·sinθ = m·v²/r = Fₘ.
//  * Bölme: tanθ = v²/(g·r). Çember yarıçapı r = L·sinθ, v = ω·r  ⇒  ω² = g/(L·cosθ).  Yükseklik h = L·cosθ (askıdan çember düzlemine).
//  * ω artınca cosθ küçülür → θ büyür; r = L·sinθ büyür, h = L·cosθ küçülür (cisim yükselir).
//  * Periyot T = 2π/ω = 2π·√(L·cosθ/g): kütle yok. Aynı θ'da iki kütle aynı çemberde, aynı T ile döner; gerilme m ile orantılı.
//  * Perspektif: izleyici güneyde, hafif yukarıdan; üstten görünüşteki ψ için yandan ekranda x = eksen + r·cosψ, y = çember düzlemi − ry·sinψ
//    (güneye = izleyiciye yakın = ekranda aşağı). Doğudaki cisim (ψ = 0) kuzeye gider = sayfanın İÇİNE (⊗).
//  * Yatay masadaki ipli cisim: gerilme tam yatay ve merkeze; N = m·g; Fᵢₚ = Fₘ. Konikte gerilme eğik: yalnız yatay bileşeni Fₘ.
import { RENK, alfaRenk, pencere, yumusat, yuvarlakDikdortgen, kesikli } from "../anim/cizim.js";
import { RENKLER, etk, satir, okE, okEtiketi, kure, sayfaSimgesi, hizYonu, merkezYonu } from "./horizontalCircle.js";

export const fazlar = [
  { name: "views", duration: 5.5 },
  { name: "forces", duration: 4.5 },
  { name: "components", duration: 5 },
  { name: "faster", duration: 6 },
  { name: "mass", duration: 5.5 },
  { name: "compare", duration: 5 },
];
const SURE = Object.fromEntries(fazlar.map((f) => [f.name, f.duration]));

// ---------- Model (saf işlevler) ----------
/** Çember yarıçapı r = L·sinθ. */
export const yaricap = (L, teta) => L * Math.sin(teta);
/** Yükseklik h = L·cosθ (askıdan çember düzlemine). */
export const yukseklik = (L, teta) => L * Math.cos(teta);
/** ω² = g / (L·cosθ). */
export const omegaKare = (g, L, teta) => g / (L * Math.cos(teta));
/** tanθ = v² / (g·r). */
export const tanTeta = (v, g, r) => (v * v) / (g * r);
/** Gerilme: Fᵢₚ = m·g / cosθ; yatay bileşeni Fᵢₚ·sinθ = m·g·tanθ. */
export const gerilme = (m, g, teta) => (m * g) / Math.cos(teta);
export const yatayBilesen = (m, g, teta) => gerilme(m, g, teta) * Math.sin(teta);
/** Periyot T = 2π·√(L·cosθ / g). */
export const periyot = (g, L, teta) => 2 * Math.PI * Math.sqrt((L * Math.cos(teta)) / g);
/** ω verilince θ: cosθ = g / (ω²·L) (ω² ≥ g/L). */
export const tetaOmegadan = (g, L, omega) => Math.acos(g / (omega * omega * L));
/** Yandan görünüşte cismin ekran konumu (perspektif: çember eliptik, ry = ORAN·r). */
export const ORAN = 0.22;
export function yanKonum(O, L, teta, psi) {
  const r = yaricap(L, teta), Ey = O.y + yukseklik(L, teta);
  return { x: O.x + r * Math.cos(psi), y: Ey - ORAN * r * Math.sin(psi), r, Ey, derin: Math.sin(psi) };
}

// ---------- Çizim ----------
const O = { x: 255, y: 108 }, L = 185, MG = 64;
const KUTU = { x: 445, y: 255, w: 125, h: 125 }, IC = { x: 507, y: 305 };       // üstten görünüş kutusu ve çember merkezi
const TMAX = (55 * Math.PI) / 180;
const nokta = (a, d, u) => ({ x: a.x + d.x * u, y: a.y + d.y * u });
const asagi = { x: 0, y: 1 }, yukari = { x: 0, y: -1 }, sola = { x: -1, y: 0 };

function tavan(ctx, o = O, alfa = 1) {
  ctx.save(); ctx.globalAlpha = alfa; ctx.fillStyle = "#B8BEC6"; ctx.fillRect(o.x - 70, o.y - 12, 140, 12); ctx.strokeStyle = "#8D959E"; ctx.lineWidth = 1.5; ctx.strokeRect(o.x - 70, o.y - 12, 140, 12);
  ctx.beginPath(); ctx.arc(o.x, o.y, 5, 0, 7); ctx.fillStyle = RENKLER.ink; ctx.fill(); ctx.restore();
}
function eksen(ctx, Ey, alfa = 1) {
  ctx.save(); ctx.globalAlpha = 0.5 * alfa; kesikli(ctx, [6, 6], () => { ctx.beginPath(); ctx.moveTo(O.x, O.y); ctx.lineTo(O.x, Ey + 50); ctx.strokeStyle = RENKLER.ink; ctx.lineWidth = 2; ctx.stroke(); }); ctx.restore();
}
function elips(ctx, Ey, r, alfa = 1) {
  ctx.save(); ctx.globalAlpha = 0.7 * alfa; kesikli(ctx, [7, 7], () => { ctx.beginPath(); ctx.ellipse(O.x, Ey, r, ORAN * r, 0, 0, 7); ctx.strokeStyle = "#7D858F"; ctx.lineWidth = 2; ctx.stroke(); }); ctx.restore();
}
function ip(ctx, a, b, alfa = 1) { ctx.save(); ctx.globalAlpha = alfa; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.strokeStyle = RENKLER.ip; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.stroke(); ctx.restore(); }

/** Üstten görünüş kutusu: çember yarıçapı (px) Ri, cisimler (ψ listesi), merkezcil okları. */
function ustKutu(ctx, Ri, cisimler, { alfa = 1, mor = 0, hiz = 1 } = {}) {
  ctx.save(); ctx.globalAlpha = alfa;
  yuvarlakDikdortgen(ctx, KUTU.x, KUTU.y, KUTU.w, KUTU.h, 10); ctx.fillStyle = RENKLER.masa; ctx.fill(); ctx.strokeStyle = RENKLER.masaKenar; ctx.lineWidth = 2; ctx.stroke();
  kesikli(ctx, [6, 6], () => { ctx.beginPath(); ctx.arc(IC.x, IC.y, Ri, 0, 7); ctx.strokeStyle = "#7D858F"; ctx.lineWidth = 2; ctx.stroke(); });
  ctx.beginPath(); ctx.arc(IC.x, IC.y, 4, 0, 7); ctx.fillStyle = RENKLER.ink; ctx.fill();
  for (const c of cisimler) {
    const b = { x: IC.x + Ri * Math.cos(c.psi), y: IC.y - Ri * Math.sin(c.psi) };
    ctx.beginPath(); ctx.arc(b.x, b.y, c.rr ?? 9, 0, 7); ctx.fillStyle = "#4A5360"; ctx.fill();
    if (hiz > 0) okE(ctx, b.x, b.y, hizYonu(c.psi), 28, RENKLER.hiz, 4, hiz);
    if (mor > 0) okE(ctx, b.x, b.y, merkezYonu(c.psi), 26, RENKLER.merkezci, 4, mor);
  }
  ctx.restore();
  etk(ctx, "üstten", KUTU.x + KUTU.w / 2, KUTU.y + KUTU.h - 12, { renk: RENKLER.ikincil, kalin: false, alfa });
}
const RI = (r) => 42 * (r / yaricap(L, TMAX));

/** Anlık görüntü kuvvetleri (ψ = 0, doğuda): ağırlık, gerilme, istenirse bileşenler ve r çizgisi. */
function kuvvetler(ctx, teta, a) {
  const B = yanKonum(O, L, teta, 0), yon = { x: -Math.sin(teta), y: -Math.cos(teta) }, FT = MG / Math.cos(teta);
  const ag = okE(ctx, B.x, B.y, asagi, MG, RENKLER.agirlik, 5, a.ag); okEtiketi(ctx, "m·g", ag, RENKLER.agirlik, { alfa: a.ag, ek: -2 });
  const g = okE(ctx, B.x, B.y, yon, FT, RENKLER.gerilme, 5, a.t); okEtiketi(ctx, "Fᵢₚ", g, RENKLER.gerilme, { alfa: a.t, ek: -2 });
  if (a.bil > 0) {
    const b = a.bil, tip = nokta(B, yon, FT);
    ctx.save(); ctx.globalAlpha = 0.7 * b; kesikli(ctx, [6, 6], () => { ctx.beginPath(); ctx.moveTo(tip.x, tip.y); ctx.lineTo(B.x, tip.y); ctx.moveTo(tip.x, tip.y); ctx.lineTo(tip.x, B.y); ctx.strokeStyle = RENKLER.gerilme; ctx.lineWidth = 2.5; ctx.stroke(); }); ctx.restore();
    okE(ctx, B.x + 7, B.y, yukari, MG, RENKLER.gerilme, 4, 0.75 * b);
    okE(ctx, B.x, B.y, sola, MG * Math.tan(teta), RENKLER.merkezci, 6, b);
    etk(ctx, "Fᵢₚ·cosθ", B.x + 14, B.y - 56, { hiza: "left", renk: RENKLER.gerilme, alfa: b });
    etk(ctx, "Fᵢₚ·sinθ", tip.x - 6, B.y + 26, { hiza: "right", renk: RENKLER.merkezci, alfa: yumusat(pencere(b, 0.4, 1)) });
  }
}
function rCizgisi(ctx, teta, alfa, mor) {
  if (!(alfa > 0)) return;
  const B = yanKonum(O, L, teta, 0);
  ctx.save(); ctx.globalAlpha = alfa * 0.6; kesikli(ctx, [8, 6], () => { ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.lineTo(O.x, B.y); ctx.strokeStyle = mor ? RENKLER.merkezci : RENKLER.ink; ctx.lineWidth = 2.5; ctx.stroke(); }); ctx.restore();
  etk(ctx, "r", O.x + 16, B.y + 24, { renk: RENKLER.ink, italik: true, alfa });
}
function aciIsareti(ctx, teta, alfa, etiketli = true) {
  if (!(alfa > 0)) return;
  ctx.save(); ctx.globalAlpha = alfa; const B = yanKonum(O, L, teta, 0);
  kesikli(ctx, [6, 6], () => { ctx.beginPath(); ctx.moveTo(O.x, O.y); ctx.lineTo(O.x, O.y + 100); ctx.strokeStyle = RENKLER.ink; ctx.lineWidth = 2; ctx.stroke(); });
  ctx.beginPath(); ctx.arc(O.x, O.y, 60, Math.PI / 2 - teta, Math.PI / 2); ctx.strokeStyle = RENKLER.ink; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
  if (etiketli) etk(ctx, "θ", O.x + 96 * Math.sin(teta / 2), O.y + 96 * Math.cos(teta / 2), { renk: RENKLER.ink, italik: true, alfa });
  else etk(ctx, "θ", O.x - 20, O.y + 80, { renk: RENKLER.ink, italik: true, alfa });
  void B;
}
function hizIsareti(ctx, B, alfa) { sayfaSimgesi(ctx, B.x + 56, B.y - 28, 14, true, RENKLER.hiz); etk(ctx, "v", B.x + 84, B.y - 28, { renk: RENKLER.hiz, italik: true, alfa }); }

// ---------- Evreler ----------
const T0 = (35 * Math.PI) / 180;
function gorunusBolum(ctx, kare) {
  const p = kare.ilerleme("views"), t = p * SURE.views, psi = 1.4 * t;
  const B = yanKonum(O, L, T0, psi), a = yumusat(pencere(p, 0, 0.12));
  tavan(ctx); eksen(ctx, B.Ey); elips(ctx, B.Ey, B.r);
  ip(ctx, O, B);
  kure(ctx, B.x, B.y, 14);
  aciIsareti(ctx, T0, yumusat(pencere(p, 0.35, 0.55)));
  ustKutu(ctx, RI(B.r), [{ psi }], { alfa: yumusat(pencere(p, 0.15, 0.35)) });
  etk(ctx, "L", (O.x + B.x) / 2 + 16, (O.y + B.y) / 2 - 8, { renk: RENKLER.ink, italik: true, alfa: yumusat(pencere(p, 0.55, 0.75)) });
  satir(ctx, "cisim yatay çemberde döner", 20, 30, { alfa: a, renk: RENKLER.ink });
  satir(ctx, "ip koni çizer, düşeyle *θ* açısı yapar", 20, 62, { alfa: yumusat(pencere(p, 0.4, 0.65)), renk: RENKLER.ink });
}
function anlik(ctx, teta, a, { ust = 1 } = {}) {
  const B = yanKonum(O, L, teta, 0);
  tavan(ctx); eksen(ctx, B.Ey); elips(ctx, B.Ey, B.r); ip(ctx, O, B); kure(ctx, B.x, B.y, 14);
  hizIsareti(ctx, B, 1);
  ustKutu(ctx, RI(B.r), [{ psi: 0 }], { alfa: ust, mor: a.mor ?? 0 });
  return B;
}
function kuvvetBolum(ctx, kare) {
  const p = kare.ilerleme("forces");
  anlik(ctx, T0, {});
  kuvvetler(ctx, T0, { ag: yumusat(pencere(p, 0.1, 0.4)), t: yumusat(pencere(p, 0.4, 0.7)), bil: 0 });
  aciIsareti(ctx, T0, 1);
  satir(ctx, "ağırlık aşağı: *m*·*g*", 20, 30, { alfa: yumusat(pencere(p, 0.15, 0.4)), renk: RENKLER.agirlik });
  satir(ctx, "gerilme ip boyunca: *F*ᵢₚ", 20, 62, { alfa: yumusat(pencere(p, 0.45, 0.7)), renk: RENKLER.gerilme });
}
function bilesenBolum(ctx, kare) {
  const p = kare.ilerleme("components");
  anlik(ctx, T0, { mor: yumusat(pencere(p, 0.55, 0.8)) });
  kuvvetler(ctx, T0, { ag: 1, t: 1, bil: yumusat(pencere(p, 0.1, 0.6)) });
  aciIsareti(ctx, T0, 1); rCizgisi(ctx, T0, yumusat(pencere(p, 0.55, 0.75)), true);
  satir(ctx, "düşey: *F*ᵢₚ·cos *θ* = *m*·*g*", 20, 30, { alfa: yumusat(pencere(p, 0.25, 0.5)), renk: RENKLER.gerilme });
  satir(ctx, "yatay: *F*ᵢₚ·sin *θ* = *F*ₘ (merkeze)", 20, 62, { alfa: yumusat(pencere(p, 0.55, 0.8)), renk: RENKLER.merkezci });
}
function hizliBolum(ctx, kare) {
  const p = kare.ilerleme("faster"), u = yumusat(pencere(p, 0.1, 0.9)), teta = (25 * Math.PI) / 180 + ((55 - 25) * Math.PI / 180) * u;
  const B0 = yanKonum(O, L, (25 * Math.PI) / 180, 0), B = yanKonum(O, L, teta, 0);
  tavan(ctx);
  ctx.save(); ctx.globalAlpha = 0.28; ip(ctx, O, B0); kure(ctx, B0.x, B0.y, 14, "#7A8490", "#2F363E", 0.28); ctx.restore();
  eksen(ctx, B.Ey); elips(ctx, B.Ey, B.r); ip(ctx, O, B); kure(ctx, B.x, B.y, 14);
  // yükseklik h = L·cosθ
  ctx.save(); ctx.strokeStyle = RENKLER.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(O.x - 26, O.y); ctx.lineTo(O.x - 26, B.Ey); ctx.stroke();
  for (const y of [O.y, B.Ey]) { ctx.beginPath(); ctx.moveTo(O.x - 34, y); ctx.lineTo(O.x - 18, y); ctx.stroke(); } ctx.restore();
  etk(ctx, "h", O.x - 44, (O.y + B.Ey) / 2, { renk: RENKLER.ink, italik: true });
  hizIsareti(ctx, B, 1);
  const FT = MG / Math.cos(teta), yon = { x: -Math.sin(teta), y: -Math.cos(teta) };
  const ag = okE(ctx, B.x, B.y, asagi, MG, RENKLER.agirlik, 5); okEtiketi(ctx, "m·g", ag, RENKLER.agirlik, { ek: -2 });
  const g = okE(ctx, B.x, B.y, yon, FT, RENKLER.gerilme, 5); okEtiketi(ctx, "Fᵢₚ", g, RENKLER.gerilme, { ek: -2 });
  okE(ctx, B.x, B.y, sola, MG * Math.tan(teta), RENKLER.merkezci, 6);
  ustKutu(ctx, RI(B.r), [{ psi: 0 }], { mor: 1 });
  ctx.beginPath(); ctx.arc(O.x, O.y, 60, Math.PI / 2 - teta, Math.PI / 2); ctx.strokeStyle = RENKLER.ink; ctx.lineWidth = 3; ctx.stroke();
  etk(ctx, "θ", O.x + 96 * Math.sin(teta / 2), O.y + 96 * Math.cos(teta / 2), { renk: RENKLER.ink, italik: true });
  satir(ctx, "*ω* artar: *θ* büyür, cisim yükselir", 20, 30, { alfa: yumusat(pencere(p, 0.05, 0.25)), renk: RENKLER.ink });
  satir(ctx, "*ω*² = *g* / (*L*·cos *θ*),  tan *θ* = *v*² / (*g*·*r*)", 20, 62, { alfa: yumusat(pencere(p, 0.5, 0.75)), renk: RENKLER.merkezci });
}
function kutleBolum(ctx, kare) {
  const p = kare.ilerleme("mass"), t = p * SURE.mass, teta = (40 * Math.PI) / 180, w = 1.4;
  const kut = [{ psi: w * t, rr: 12, ad: "m" }, { psi: w * t + Math.PI, rr: 17, ad: "2m" }];
  const E = yanKonum(O, L, teta, 0);
  tavan(ctx); eksen(ctx, E.Ey); elips(ctx, E.Ey, E.r);
  const sirali = kut.map((c) => ({ ...c, B: yanKonum(O, L, teta, c.psi) })).sort((a, b) => a.B.derin - b.B.derin);   // arkadaki (derin > 0) önce
  for (const c of sirali.reverse()) { ip(ctx, O, c.B); kure(ctx, c.B.x, c.B.y, c.rr + 3); etk(ctx, c.ad, c.B.x + (c.ad === "m" ? 0 : 0), c.B.y - c.rr - 18, { renk: RENKLER.ink, italik: true }); }
  aciIsareti(ctx, teta, 1, false);
  ustKutu(ctx, RI(E.r), kut.map((c) => ({ psi: c.psi, rr: c.rr - 3 })), { mor: 0 });
  satir(ctx, "aynı *θ*, aynı *L*: aynı *T*", 20, 30, { alfa: yumusat(pencere(p, 0.05, 0.25)), renk: RENKLER.ink });
  satir(ctx, "*T* = 2π·√(*L*·cos *θ* / *g*)  (*m* yok)", 20, 62, { alfa: yumusat(pencere(p, 0.45, 0.7)), renk: RENKLER.merkezci });
}
function karsilastirBolum(ctx, kare) {
  const p = kare.ilerleme("compare"), a1 = yumusat(pencere(p, 0, 0.2)), a2 = yumusat(pencere(p, 0.4, 0.6));
  ctx.beginPath(); ctx.moveTo(292, 80); ctx.lineTo(292, 380); ctx.strokeStyle = RENKLER.masaKenar; ctx.lineWidth = 2; ctx.stroke();
  // sol: yatay masa
  ctx.save(); ctx.globalAlpha = a1;
  ctx.fillStyle = "#DCE0E5"; ctx.fillRect(14, 215, 270, 14); ctx.strokeStyle = "#8D959E"; ctx.lineWidth = 1.5; ctx.strokeRect(14, 215, 270, 14);
  ctx.fillStyle = RENK.celikAlt; ctx.fillRect(56, 190, 10, 25);
  ctx.restore();
  const bx = 220, by = 201;
  ip(ctx, { x: 61, y: by }, { x: bx, y: by }, a1); kure(ctx, bx, by, 14, "#7A8490", "#2F363E", a1);
  etk(ctx, "yatay masa", 150, 96, { renk: RENKLER.ink, alfa: a1 });
  const f1 = yumusat(pencere(p, 0.1, 0.35));
  const ag1 = okE(ctx, bx, by, asagi, 44, RENKLER.agirlik, 4, f1); okEtiketi(ctx, "m·g", ag1, RENKLER.agirlik, { alfa: f1, ek: -2 });
  const n1 = okE(ctx, bx, by, yukari, 44, RENKLER.normal, 4, f1); okEtiketi(ctx, "N", n1, RENKLER.normal, { alfa: f1 });
  const t1 = okE(ctx, bx - 14, by, sola, 80, RENKLER.gerilme, 5, f1); etk(ctx, "Fᵢₚ", bx - 54, by - 24, { renk: RENKLER.gerilme, italik: true, alfa: f1 });
  satir(ctx, "*F*ᵢₚ yatay, merkeze", 150, 300, { hiza: "center", alfa: f1, renk: RENKLER.gerilme });
  satir(ctx, "*F*ᵢₚ = *F*ₘ", 150, 340, { hiza: "center", alfa: yumusat(pencere(p, 0.3, 0.5)), renk: RENKLER.merkezci });
  // sağ: konik sarkaç
  const o = { x: 435, y: 118 }, Lk = 120, tk = (35 * Math.PI) / 180, B = yanKonum(o, Lk, tk, 0);
  ctx.save(); ctx.globalAlpha = a2; ctx.fillStyle = "#B8BEC6"; ctx.fillRect(o.x - 50, o.y - 12, 100, 12); ctx.strokeStyle = "#8D959E"; ctx.lineWidth = 1.5; ctx.strokeRect(o.x - 50, o.y - 12, 100, 12); ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.5 * a2; kesikli(ctx, [6, 6], () => { ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.lineTo(o.x, B.Ey + 30); ctx.strokeStyle = RENKLER.ink; ctx.lineWidth = 2; ctx.stroke(); ctx.beginPath(); ctx.ellipse(o.x, B.Ey, B.r, ORAN * B.r, 0, 0, 7); ctx.strokeStyle = "#7D858F"; ctx.stroke(); }); ctx.restore();
  ip(ctx, o, B, a2); kure(ctx, B.x, B.y, 14, "#7A8490", "#2F363E", a2);
  etk(ctx, "konik sarkaç", 435, 96, { renk: RENKLER.ink, alfa: a2 });
  const f2 = yumusat(pencere(p, 0.5, 0.75)), yon = { x: -Math.sin(tk), y: -Math.cos(tk) }, M = 44;
  const ag2 = okE(ctx, B.x, B.y, asagi, M, RENKLER.agirlik, 4, f2); okEtiketi(ctx, "m·g", ag2, RENKLER.agirlik, { alfa: f2, ek: -2 });
  const g2 = okE(ctx, B.x, B.y, yon, M / Math.cos(tk), RENKLER.gerilme, 4, f2); okEtiketi(ctx, "Fᵢₚ", g2, RENKLER.gerilme, { alfa: f2, ek: -2 });
  okE(ctx, B.x, B.y, sola, M * Math.tan(tk), RENKLER.merkezci, 5, yumusat(pencere(p, 0.65, 0.85)));
  satir(ctx, "*F*ᵢₚ eğik", 435, 300, { hiza: "center", alfa: f2, renk: RENKLER.gerilme });
  satir(ctx, "*F*ᵢₚ·sin *θ* = *F*ₘ", 435, 340, { hiza: "center", alfa: yumusat(pencere(p, 0.75, 0.95)), renk: RENKLER.merkezci });
}

export function ciz(ctx, w, h, kare) {
  ctx.save();
  switch (kare.faz) {
    case "views": gorunusBolum(ctx, kare); break;
    case "forces": kuvvetBolum(ctx, kare); break;
    case "components": bilesenBolum(ctx, kare); break;
    case "faster": hizliBolum(ctx, kare); break;
    case "mass": kutleBolum(ctx, kare); break;
    case "compare": karsilastirBolum(ctx, kare); break;
    default: break;
  }
  ctx.restore();
}
export const model = { yaricap, yukseklik, omegaKare, tanTeta, gerilme, yatayBilesen, periyot, tetaOmegadan, yanKonum };
