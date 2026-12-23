// `conicalPendulumTeknik` sahnesi: `conicalPendulum`ın mavi teknik çizim (hafif tebeşir) görünümü; 11. sınıf Düzgün Çembersel Hareket.
// Konik sarkaç. Model, evreler ve metinler conicalPendulum.js'ten alınır (12. sınıf eski görünümde kalır).
import { alfaRenk, pencere, yumusat, kesikli } from "../anim/cizim.js";
import { TC, tebesirCiz, kalem, yorunge, pano, taraliBlok } from "../anim/teknikCizim.js";
import { RENKLER, etk, satir, okE, okEtiketi, kure, sayfaSimgesi, hizYonu, merkezYonu, arkaZemin, dolgu, cizgi, levha, masaYan, saydam } from "./horizontalCircleTeknik.js";
import { fazlar, yaricap, gerilme, ORAN, yanKonum } from "./conicalPendulum.js";
export { fazlar };

const SURE = Object.fromEntries(fazlar.map((f) => [f.name, f.duration]));

// ---------- Çizim ----------
const O = { x: 255, y: 108 }, L = 185, MG = 64;
const KUTU = { x: 445, y: 255, w: 125, h: 125 }, IC = { x: 507, y: 305 };       // üstten görünüş kutusu ve çember merkezi
const TMAX = (55 * Math.PI) / 180;
const nokta = (a, d, u) => ({ x: a.x + d.x * u, y: a.y + d.y * u });
const asagi = { x: 0, y: 1 }, yukari = { x: 0, y: -1 }, sola = { x: -1, y: 0 };

function tavan(ctx, o = O, alfa = 1) {
  ctx.save(); ctx.globalAlpha = alfa; taraliBlok(ctx, o.x - 70, o.y - 12, 140, 12);
  ctx.beginPath(); ctx.arc(o.x, o.y, 5, 0, 7); dolgu(ctx, TC.cizgi); ctx.restore();
}
function eksen(ctx, Ey, alfa = 1) { cizgi(ctx, O.x, O.y, O.x, Ey + 50, TC.cizgi, 1.4, { kesik: [6, 6], alfa: 0.5 * alfa }); }
function elipsNk(cx, cy, r, a0, a1) {
  const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) * r / 6));
  return Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [cx + r * Math.cos(a), cy - ORAN * r * Math.sin(a)]; });
}
/** Silik yörünge elipsi; psi verilirse geçilen yay (en çok bir tur) biraz daha belirgin. */
function elips(ctx, Ey, r, alfa = 1, psi = null, cx = O.x) {
  ctx.save(); ctx.globalAlpha = alfa;
  yorunge(ctx, elipsNk(cx, Ey, r, 0, 2 * Math.PI), psi > 0.05 ? elipsNk(cx, Ey, r, Math.max(0, psi - 2 * Math.PI), psi) : null);
  ctx.restore();
}
function ip(ctx, a, b, alfa = 1) { cizgi(ctx, a.x, a.y, b.x, b.y, TC.cizgi, 2, { alfa }); }

/** Üstten görünüş kutusu: çember yarıçapı (px) Ri, cisimler (ψ listesi), merkezcil okları. */
function ustKutu(ctx, Ri, cisimler, { alfa = 1, mor = 0, hiz = 1 } = {}) {
  ctx.save(); ctx.globalAlpha = alfa;
  pano(ctx, KUTU.x, KUTU.y, KUTU.w, KUTU.h, 10);
  ctx.save(); ctx.beginPath(); ctx.arc(IC.x, IC.y, Ri, 0, 7); ctx.setLineDash([6, 6]); tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.55), 1.4); ctx.restore();
  ctx.beginPath(); ctx.arc(IC.x, IC.y, 4, 0, 7); dolgu(ctx, TC.cizgi);
  for (const c of cisimler) {
    const b = { x: IC.x + Ri * Math.cos(c.psi), y: IC.y - Ri * Math.sin(c.psi) };
    kure(ctx, b.x, b.y, c.rr ?? 9);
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
    ctx.save(); ctx.globalAlpha = 0.7 * b; kesikli(ctx, [6, 6], () => { ctx.beginPath(); ctx.moveTo(tip.x, tip.y); ctx.lineTo(B.x, tip.y); ctx.moveTo(tip.x, tip.y); ctx.lineTo(tip.x, B.y); tebesirCiz(ctx, RENKLER.gerilme, 2.5); }); ctx.restore();
    okE(ctx, B.x + 7, B.y, yukari, MG, RENKLER.gerilme, 4, 0.75 * b);
    okE(ctx, B.x, B.y, sola, MG * Math.tan(teta), RENKLER.merkezci, 6, b);
    etk(ctx, "Fᵢₚ·cosθ", B.x + 14, B.y - 56, { hiza: "left", renk: RENKLER.gerilme, alfa: b });
    etk(ctx, "Fᵢₚ·sinθ", tip.x - 6, B.y + 26, { hiza: "right", renk: RENKLER.merkezci, alfa: yumusat(pencere(b, 0.4, 1)) });
  }
}
function rCizgisi(ctx, teta, alfa, mor) {
  if (!(alfa > 0)) return;
  const B = yanKonum(O, L, teta, 0);
  ctx.save(); ctx.globalAlpha = alfa * 0.6; kesikli(ctx, [8, 6], () => { ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.lineTo(O.x, B.y); tebesirCiz(ctx, mor ? RENKLER.merkezci : RENKLER.ink, 2.5); }); ctx.restore();
  etk(ctx, "r", O.x + 16, B.y - 14, { renk: RENKLER.ink, italik: true, alfa });
}
function aciIsareti(ctx, teta, alfa, etiketli = true) {
  if (!(alfa > 0)) return;
  ctx.save(); ctx.globalAlpha = alfa; const B = yanKonum(O, L, teta, 0);
  kesikli(ctx, [6, 6], () => { ctx.beginPath(); ctx.moveTo(O.x, O.y); ctx.lineTo(O.x, O.y + 100); tebesirCiz(ctx, RENKLER.ink, 2); });
  ctx.beginPath(); ctx.arc(O.x, O.y, 60, Math.PI / 2 - teta, Math.PI / 2); tebesirCiz(ctx, RENKLER.ink, 3); ctx.restore();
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
  tavan(ctx); eksen(ctx, B.Ey); elips(ctx, B.Ey, B.r, 1, psi);
  ip(ctx, O, B);
  kure(ctx, B.x, B.y, 14);
  aciIsareti(ctx, T0, yumusat(pencere(p, 0.35, 0.55)));
  ustKutu(ctx, RI(B.r), [{ psi }], { alfa: yumusat(pencere(p, 0.15, 0.35)) });
  etk(ctx, "L", Math.min(O.x, O.x + (B.x - O.x) * 0.66) - 18, O.y + (B.y - O.y) * 0.66, { renk: RENKLER.ink, italik: true, alfa: yumusat(pencere(p, 0.55, 0.75)) });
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
  ctx.save(); ctx.globalAlpha = 0.4; ip(ctx, O, B0); kure(ctx, B0.x, B0.y, 14); ctx.restore();
  eksen(ctx, B.Ey); elips(ctx, B.Ey, B.r); ip(ctx, O, B); kure(ctx, B.x, B.y, 14);
  // yükseklik h = L·cosθ
  cizgi(ctx, O.x - 26, O.y, O.x - 26, B.Ey, TC.konum, 2);
  for (const y of [O.y, B.Ey]) cizgi(ctx, O.x - 34, y, O.x - 18, y, TC.konum, 2);
  etk(ctx, "h", O.x - 44, (O.y + B.Ey) / 2, { renk: TC.konum, italik: true });
  hizIsareti(ctx, B, 1);
  const FT = MG / Math.cos(teta), yon = { x: -Math.sin(teta), y: -Math.cos(teta) };
  const ag = okE(ctx, B.x, B.y, asagi, MG, RENKLER.agirlik, 5); okEtiketi(ctx, "m·g", ag, RENKLER.agirlik, { ek: -2 });
  const g = okE(ctx, B.x, B.y, yon, FT, RENKLER.gerilme, 5); okEtiketi(ctx, "Fᵢₚ", g, RENKLER.gerilme, { ek: -2 });
  okE(ctx, B.x, B.y, sola, MG * Math.tan(teta), RENKLER.merkezci, 6);
  ustKutu(ctx, RI(B.r), [{ psi: 0 }], { mor: 1 });
  ctx.beginPath(); ctx.arc(O.x, O.y, 60, Math.PI / 2 - teta, Math.PI / 2); tebesirCiz(ctx, RENKLER.ink, 3);
  etk(ctx, "θ", O.x + 96 * Math.sin(teta / 2), O.y + 96 * Math.cos(teta / 2), { renk: RENKLER.ink, italik: true });
  satir(ctx, "*ω* artar: *θ* büyür, cisim yükselir", 20, 30, { alfa: yumusat(pencere(p, 0.05, 0.25)), renk: RENKLER.ink });
  satir(ctx, "*ω*² = *g* / (*L*·cos *θ*),  tan *θ* = *v*² / (*g*·*r*)", 20, 62, { alfa: yumusat(pencere(p, 0.5, 0.75)), renk: RENKLER.merkezci });
}
function kutleBolum(ctx, kare) {
  const p = kare.ilerleme("mass"), t = p * SURE.mass, teta = (40 * Math.PI) / 180, w = 1.4;
  const kut = [{ psi: w * t, rr: 12, ad: "m" }, { psi: w * t + Math.PI, rr: 17, ad: "2m" }];
  const E = yanKonum(O, L, teta, 0);
  tavan(ctx); eksen(ctx, E.Ey); elips(ctx, E.Ey, E.r, 1, w * t + Math.PI);
  const sirali = kut.map((c) => ({ ...c, B: yanKonum(O, L, teta, c.psi) })).sort((a, b) => a.B.derin - b.B.derin);   // arkadaki (derin > 0) önce
  for (const c of sirali.reverse()) { ip(ctx, O, c.B); kure(ctx, c.B.x, c.B.y, c.rr + 3); etk(ctx, c.ad, c.B.x + (c.ad === "m" ? 0 : 0), c.B.y - c.rr - 18, { renk: RENKLER.ink, italik: true }); }
  aciIsareti(ctx, teta, 1, false);
  ustKutu(ctx, RI(E.r), kut.map((c) => ({ psi: c.psi, rr: c.rr - 3 })), { mor: 0 });
  satir(ctx, "aynı *θ*, aynı *L*: aynı *T*", 20, 30, { alfa: yumusat(pencere(p, 0.05, 0.25)), renk: RENKLER.ink });
  satir(ctx, "*T* = 2π·√(*L*·cos *θ* / *g*)  (*m* yok)", 20, 62, { alfa: yumusat(pencere(p, 0.45, 0.7)), renk: RENKLER.merkezci });
}
function karsilastirBolum(ctx, kare) {
  const p = kare.ilerleme("compare"), a1 = yumusat(pencere(p, 0, 0.2)), a2 = yumusat(pencere(p, 0.4, 0.6));
  cizgi(ctx, 292, 80, 292, 380, alfaRenk(TC.cizgi, 0.45), 1.4);
  // sol: yatay masa
  ctx.save(); ctx.globalAlpha = a1;
  masaYan(ctx, 14, 284, 215, 14);
  levha(ctx, 56, 190, 10, 25);
  ctx.restore();
  const bx = 220, by = 201;
  ip(ctx, { x: 61, y: by }, { x: bx, y: by }, a1); kure(ctx, bx, by, 14, a1);
  etk(ctx, "yatay masa", 150, 96, { renk: RENKLER.ink, alfa: a1 });
  const f1 = yumusat(pencere(p, 0.1, 0.35));
  const ag1 = okE(ctx, bx, by, asagi, 44, RENKLER.agirlik, 4, f1); okEtiketi(ctx, "m·g", ag1, RENKLER.agirlik, { alfa: f1, ek: -2 });
  const n1 = okE(ctx, bx, by, yukari, 44, RENKLER.normal, 4, f1); okEtiketi(ctx, "N", n1, RENKLER.normal, { alfa: f1 });
  const t1 = okE(ctx, bx - 14, by, sola, 80, RENKLER.gerilme, 5, f1); etk(ctx, "Fᵢₚ", bx - 54, by - 24, { renk: RENKLER.gerilme, italik: true, alfa: f1 });
  satir(ctx, "*F*ᵢₚ yatay, merkeze", 150, 300, { hiza: "center", alfa: f1, renk: RENKLER.gerilme });
  satir(ctx, "*F*ᵢₚ = *F*ₘ", 150, 340, { hiza: "center", alfa: yumusat(pencere(p, 0.3, 0.5)), renk: RENKLER.merkezci });
  // sağ: konik sarkaç
  const o = { x: 435, y: 118 }, Lk = 120, tk = (35 * Math.PI) / 180, B = yanKonum(o, Lk, tk, 0);
  saydam(ctx, a2, () => taraliBlok(ctx, o.x - 50, o.y - 12, 100, 12));
  cizgi(ctx, o.x, o.y, o.x, B.Ey + 30, TC.cizgi, 1.4, { kesik: [6, 6], alfa: 0.5 * a2 }); elips(ctx, B.Ey, B.r, a2, null, o.x);
  ip(ctx, o, B, a2); kure(ctx, B.x, B.y, 14, a2);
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
  arkaZemin(ctx, kare);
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
