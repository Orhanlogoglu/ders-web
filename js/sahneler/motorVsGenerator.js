// `motorVsGenerator` sahnesi (11. sınıf Elektrik; program dışı zenginleştirme): elektrik motoru ile jeneratör (dinamo) farkı.
// Yalnızca web (Swift karşılığı yok). Yan yana iki panel, aynı yapı: N–S kutuplar arasında dönebilen tel çerçeve (uçtan görünüş).
// Eksen ekrana dik (z, izleyiciye doğru); B = +x (N solda, S sağda, alan sola→sağa). Matematik açısı CCW; ekranda y aşağı.
// Çerçevenin A kenarı: (cx + r cosθ, cy − r sinθ); B kenarı karşıtı. A kenarındaki akım I_A (+z = noktalı ⊙, −z = çarpılı ⊗), B'de ters.
// Yön kuralları (elle doğrulandı), F = I·ℓ×B, ℓ = ±ẑ, B = x̂:
//  * ẑ×x̂ = +ŷ (yukarı), (−ẑ)×x̂ = −ŷ (aşağı).
//  * MOTOR: sağdaki kenarda (cosθ>0) akım hep +z (pilin + ucu sağ fırçaya bağlı, komütatör her yarım turda ters çevirir).
//    A sağdaysa I_A=+z → F_A yukarı; B solda, I_B=−z → F_B aşağı → moment +z (CCW). cosθ<0'da A solda, I_A=−z → F_A aşağı,
//    B sağda (+z) → F_B yukarı → yine CCW. Akım dışarıdan, dönme sonuç.
//  * JENERATÖR: çerçeve CCW döndürülür. Sağdaki kenar yukarı gider: v = +ŷ (θ=0'da), v×B = ŷ×x̂ = −ẑ → emk akımı −z.
//    Genel: I_A ∝ −cosθ (halkalarla; her yarım turda işaret değiştirir = alternatif akım). F = (−ẑ)×x̂ = −ŷ: sağ kenara
//    AŞAĞI, yani yukarı giden harekete ZIT (Lenz): moment −z (CW), döndürmeye karşı koyar.
//  * Moment: τ = 2 r cosθ·F_y(A) ⇒ motor: 2r|cosθ| > 0 (hep CCW); jeneratör: −2r cos²θ·(hız) ≤ 0 (hep dönüşe ters).
//  * Devre: akım A'ya +z girer ⇒ sağ halka/fırça → sağ tel yukarı (fırçaya doğru); sol tel aşağı. Motorda hep böyle (pil +'sı sağda).
//  * Bisiklet dinamosu: tekerlek saat yönünde, makara/mıknatıs saat yönünün tersine döner (temas noktasında yüzeyler aynı yönde).
// Görünüş (Enerji ünitesi stili): kutup mıknatısları, tel çerçeve (uçtan: iki bakır kenar ve kol), komütatör dilimleri ve fırçalar,
//   pil, kayan halkalar, ampul, türbin, devre telleri; dinamoda tekerlek, bobinler, makara ve içindeki mıknatıs, lamba; özetteki
//   simge 3B laboratuvarda (elektrik3d.js). Alan çizgileri, ⊙/⊗ akım işaretleri, akım/kuvvet/dönme okları, rüzgâr, ışık huzmesi,
//   vurgu haleleri, etiketler ve yazılar 2B. WebGL yoksa 2B.
import { yazi as yaziHam, yumusat, alfaRenk, ok as okCiz, pencere, etiket as etiketHam, yuvarlakDikdortgen, dikeyGrad, sinirla, karistir } from "../anim/cizim.js";
import { etema, R3, kablo, dikTel, halkaTel, ampul as ampul3, bobin as bobin3, donukKutu, prizma } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

export const fazlar = [
  { name: "structure", duration: 3.0 },
  { name: "motor", duration: 6.0 },
  { name: "generator", duration: 6.0 },
  { name: "compare", duration: 4.0 },
  { name: "dynamo", duration: 6.0 },
  { name: "summary", duration: 4.0 },
];
const BAS = fazlar.reduce((d, f, i) => (d.push(i ? d[i - 1] + fazlar[i - 1].duration : 0), d), []);

// ---------- Model (saf işlevler) ----------
export const OMEGA = 170;            // °/sn (motor ve jeneratör dönüş hızı)
export const TH0 = 40;               // başlangıç açısı (°)
export const SPIN_A = 1.0;           // hızlanma süresi (sn)
export const MOTOR_DONUS_BAS = 2.2;  // motorda dönmenin başladığı an (evre içi sn)
export const GEN_DONUS_BAS = 1.7;
const rad = (d) => d * Math.PI / 180;

/** Hız oranı 0…1 (doğrusal hızlanma). */
export function hizOrani(t, a = SPIN_A) { return t <= 0 ? 0 : t >= a ? 1 : t / a; }
/** Katedilen açının OMEGA ile çarpılacak zamanı: hızlanırken t²/2a, sonra t − a/2. */
export function aciKatedilen(t, a = SPIN_A) { return t <= 0 ? 0 : t < a ? t * t / (2 * a) : t - a / 2; }

/** Motor: A kenarındaki akım (+z = +1). Sağdaki kenar hep +z; komütatör boşluğunda (|cosθ|≈0) akım kesilir (yumuşak). */
export function motorKenarAkimi(th) {
  const c = Math.cos(th);
  return Math.sign(c) * yumusat(pencere(Math.abs(c), 0.08, 0.3));
}
/** Jeneratör: A kenarındaki indüksiyon akımı ∝ −cosθ (hız oranıyla çarpılır). */
export function uretecKenarAkimi(th, hizO = 1) { return -Math.cos(th) * hizO; }
/** A kenarındaki kuvvetin y bileşeni (matematik, yukarı +): F = I ℓ×B ile ẑ×x̂ = +ŷ → F_y = I_A. B kenarında −I_A. */
export function kuvvetY(ia) { return ia; }
/** Çerçeveye net moment (z, birimsiz, 2r·cosθ·F_yA): + CCW. */
export function moment(th, ia) { return 2 * Math.cos(th) * kuvvetY(ia); }
/** Çerçevenin akısı ∝ |sinθ| (düzlem B'ye paralelken 0, dik iken en büyük). */
export function aki(th) { return Math.abs(Math.sin(th)); }

/** Bisiklet dinamosu: pedal hızı (0…1) evre içi zamana göre: hızlan, hızlı, yavaşla, yavaş, dur. */
const HIZ_NOKTA = [[0, 0], [0.7, 1], [2.3, 1], [2.9, 0.35], [4.3, 0.35], [5.0, 0]];
export function pedalHizi(te) {
  if (te <= 0) return 0;
  for (let i = 1; i < HIZ_NOKTA.length; i++) if (te <= HIZ_NOKTA[i][0]) {
    const [t0, v0] = HIZ_NOKTA[i - 1], [t1, v1] = HIZ_NOKTA[i]; return v0 + (v1 - v0) * (te - t0) / (t1 - t0);
  }
  return 0;
}
/** Pedal hızının zamana göre integrali (tekerlek açısı / OMEGA_TEKER). */
export function pedalKatedilen(te) {
  let s = 0;
  for (let i = 1; i < HIZ_NOKTA.length; i++) {
    const [t0, v0] = HIZ_NOKTA[i - 1], [t1, v1] = HIZ_NOKTA[i];
    if (te <= t0) break;
    const tt = Math.min(te, t1), vt = v0 + (v1 - v0) * (tt - t0) / (t1 - t0);
    s += (v0 + vt) / 2 * (tt - t0);
  }
  return s;
}
export const OMEGA_TEKER = 80;        // °/sn (en hızlı)
export const TEKER_R = 108, MAKARA_R = 26;
export const MAKARA_ORANI = TEKER_R / MAKARA_R;   // makara tekerlekten bu kadar hızlı döner
/** Lamba parlaklığı 0…1: hızla orantılı; durunca 0. */
export function lambaParlakligi(v, makaraAci) { return v * (0.85 + 0.15 * Math.abs(Math.cos(makaraAci))); }

/** Sahne durumu. donuk (hareketi azalt): dönme açısı sabit, evre olayları tamam. */
export function durum(kare, ortam) {
  const donuk = ortam === null;
  const idx = kare.indeks;
  const T = BAS[idx] + (donuk ? fazlar[idx].duration : kare.gecen);
  const tm = T - BAS[1], tg = T - BAS[2];
  let te = T - BAS[4];
  if (donuk && idx >= 4) te = 1.5;
  const thM = donuk ? rad(TH0) : rad(TH0 + OMEGA * aciKatedilen(tm - MOTOR_DONUS_BAS));
  const sG = donuk ? 1 : hizOrani(tg - GEN_DONUS_BAS);
  const thG = donuk ? rad(TH0) : rad(TH0 + OMEGA * aciKatedilen(tg - GEN_DONUS_BAS));
  const v = pedalHizi(te);
  const tekerAci = donuk ? 0.3 : rad(OMEGA_TEKER * pedalKatedilen(te));
  return { idx, T, tm, tg, te, thM, thG, sG, v, tekerAci, makaraAci: tekerAci * MAKARA_ORANI, donuk };
}

// ---------- Geometri ve renk ----------
const KIRMIZI = etema.kuzey, MAVI = etema.guney, MOR = etema.alan, TURUNCU = etema.akim, INK = etema.yazi, BAKIR = "#B8703A", YESIL = etema.yesil;
const KUVVET = etema.kuvvet, VURGU = etema.soguk;
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...s });
const etiket = (ctx, m, x, y, s = {}) => etiketHam(ctx, m, x, y, { renk: INK, ...s });
const PX = [8, 297], PGEN = 280, CY = 102, R = 34;
const ALAN_Y = [-36, -18, 0, 18, 36];
const cxOf = (x0) => x0 + PGEN / 2;

function uc(ctx, x, y, dx, dy, boy = 13, renk = MOR) {
  const n = Math.hypot(dx, dy) || 1; dx /= n; dy /= n;
  ctx.fillStyle = renk; ctx.beginPath();
  ctx.moveTo(x + dx * boy * 0.6, y + dy * boy * 0.6);
  ctx.lineTo(x - dx * boy * 0.5 - dy * boy * 0.45, y - dy * boy * 0.5 + dx * boy * 0.45);
  ctx.lineTo(x - dx * boy * 0.5 + dy * boy * 0.45, y - dy * boy * 0.5 - dx * boy * 0.45);
  ctx.closePath(); ctx.fill();
}
function tel(ctx, pts, renk = INK, lw = 4) {
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) ctx.lineTo(p[0], p[1]);
  ctx.lineWidth = lw; ctx.strokeStyle = renk; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke();
}
function kapsa(ctx, alfa, f) { ctx.save(); ctx.globalAlpha *= sinirla(alfa); f(); ctx.restore(); }

function panelZemin(ctx, x0, baslik) {
  yuvarlakDikdortgen(ctx, x0 - 3, 3, PGEN + 6, 295, 10);
  ctx.fillStyle = alfaRenk("#FFFFFF", 0.6); ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = etema.kalin; ctx.stroke();
  yazi(ctx, baslik, cxOf(x0), 20, { kalin: true, hiza: "center", taban: "middle" });
}
function kutuplar(ctx, x0, boyutlu) {
  for (const [x, renk, ad] of [[x0, KIRMIZI, "N"], [x0 + PGEN - 38, MAVI, "S"]]) {
    if (!boyutlu) { ctx.fillStyle = renk; ctx.fillRect(x, 42, 38, 120); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.strokeRect(x, 42, 38, 120); }
    yazi(ctx, ad, x + 19, CY, { kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF" });
  }
}
/** Alan çizgileri N→S (sağa). cizim: { A:[x,y], B:[x,y] } verilirse çerçeve düzleminden geçen çizgiler vurgulanır (akı). */
function alanCizgileri(ctx, x0, kenarlar, vurguAlfa) {
  const xa = x0 + 40, xb = x0 + PGEN - 40;
  const ya = kenarlar ? Math.min(kenarlar.A[1], kenarlar.B[1]) : 0, yb = kenarlar ? Math.max(kenarlar.A[1], kenarlar.B[1]) : 0;
  for (const dy of ALAN_Y) {
    const y = CY + dy, icinde = kenarlar && y >= ya - 0.5 && y <= yb + 0.5 && vurguAlfa > 0;
    ctx.beginPath(); ctx.moveTo(xa, y); ctx.lineTo(xb, y);
    ctx.lineWidth = icinde ? 2 + 2 * vurguAlfa : 2; ctx.strokeStyle = alfaRenk(MOR, icinde ? 0.55 + 0.45 * vurguAlfa : 0.5); ctx.stroke();
    for (const f of [0.22, 0.78]) uc(ctx, xa + (xb - xa) * f, y, 1, 0, 11, alfaRenk(MOR, 0.85));
    if (icinde && Math.abs(kenarlar.A[1] - kenarlar.B[1]) > 1) {
      const t = (y - kenarlar.A[1]) / (kenarlar.B[1] - kenarlar.A[1]), x = kenarlar.A[0] + t * (kenarlar.B[0] - kenarlar.A[0]);
      ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fillStyle = MOR; ctx.fill();
    }
  }
}
function kenarKonumlari(cx, th) {
  const x = R * Math.cos(th), y = -R * Math.sin(th);
  return { A: [cx + x, CY + y], B: [cx - x, CY - y] };
}
function kenarSembolu(ctx, x, y, ia, alfa, boyutlu) {
  if (boyutlu) { ctx.beginPath(); ctx.arc(x, y, 7.5, 0, 7); ctx.fillStyle = "rgba(255,255,255,0.92)"; ctx.fill(); }   // bakır kesitin üstünde okunsun
  else { ctx.beginPath(); ctx.arc(x, y, 11, 0, 7); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); }
  const a = sinirla(Math.abs(ia) * 3) * alfa;
  if (a <= 0.02) return;
  ctx.save(); ctx.globalAlpha *= a;
  if (ia > 0) { ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fillStyle = TURUNCU; ctx.fill(); }
  else { const k = 5.5; ctx.beginPath(); ctx.moveTo(x - k, y - k); ctx.lineTo(x + k, y + k); ctx.moveTo(x - k, y + k); ctx.lineTo(x + k, y - k); ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.strokeStyle = TURUNCU; ctx.stroke(); }
  ctx.restore();
}
/** Çerçeve (uçtan): çizgi + iki kenar. ia: A kenarının akımı (+z noktalı). akimAlfa: sembol görünürlüğü; kuvvetAlfa: F okları. */
function cerceve(ctx, cx, th, ia, akimAlfa, kuvvetAlfa, boyutlu, kuvvetBoyu = 22) {
  const { A, B } = kenarKonumlari(cx, th);
  if (!boyutlu) tel(ctx, [A, B], INK, 5);
  kenarSembolu(ctx, A[0], A[1], ia, akimAlfa, boyutlu);
  kenarSembolu(ctx, B[0], B[1], -ia, akimAlfa, boyutlu);
  const L = kuvvetBoyu * Math.abs(ia) * kuvvetAlfa;
  if (L > 9) {
    // kuvvet: A'da F_y = +ia (yukarı), B'de −ia (ekranda y ters)
    for (const [P, isa] of [[A, 1], [B, -1]]) {
      const yon = -Math.sign(ia) * isa;                   // ekran y yönü: ia>0 → A yukarı (−y)
      const y0 = P[1] + yon * 13;
      okCiz(ctx, P[0], y0, P[0], y0 + yon * L, { renk: KUVVET, kalinlik: 5 });
      yazi(ctx, "F", P[0] + 16, y0 + yon * L / 2, { kalin: true, taban: "middle", renk: KUVVET });
    }
  }
}
/** Dönme oku (CCW yay) sol tarafta. */
function donmeOku(ctx, cx, renk, alfa) {
  if (alfa <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= alfa;
  const r = 56, f0 = rad(140), f1 = rad(214);
  ctx.beginPath(); ctx.arc(cx, CY, r, -f0, -f1, true); ctx.lineWidth = 5; ctx.strokeStyle = renk; ctx.lineCap = "round"; ctx.stroke();
  uc(ctx, cx + r * Math.cos(f1), CY - r * Math.sin(f1), -Math.sin(f1), -Math.cos(f1), 17, renk);
  ctx.restore();
}
function sorular(ctx, x0, alfa) {
  const cx = cxOf(x0);
  etiket(ctx, "Ne dönüyor?", cx, 215, { opaklik: alfa });
  etiket(ctx, "Ne üretiliyor?", cx, 252, { opaklik: alfa });
}

// ----- motor parçaları -----
function komutator(ctx, cx, cy, th, alfa, vurgu, boyutlu) {
  ctx.save(); ctx.globalAlpha *= alfa;
  if (vurgu > 0.02) { ctx.beginPath(); ctx.arc(cx, cy, 30, 0, 7); ctx.fillStyle = alfaRenk(TURUNCU, 0.28 * vurgu); ctx.fill(); }
  if (boyutlu) { ctx.restore(); return; }
  const g = rad(7);
  for (const [off, renk] of [[0, "#C77D3C"], [Math.PI, "#8E5A2B"]]) {
    ctx.beginPath(); ctx.arc(cx, cy, 14, -(th + off - Math.PI / 2 + g), -(th + off + Math.PI / 2 - g), true);
    ctx.lineWidth = 9; ctx.strokeStyle = renk; ctx.lineCap = "butt"; ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(cx, cy, 5, 0, 7); ctx.fillStyle = "#7D858F"; ctx.fill();
  for (const s of [-1, 1]) { ctx.fillStyle = INK; ctx.fillRect(s > 0 ? cx + 19 : cx - 31, cy - 4, 12, 8); }
  ctx.restore();
}
function pil(ctx, cx, cy, alfa, halo, boyutlu) {
  ctx.save(); ctx.globalAlpha *= alfa;
  if (halo > 0.02) { yuvarlakDikdortgen(ctx, cx - 26, cy - 22, 52, 44, 10); ctx.fillStyle = alfaRenk(VURGU, 0.22 * halo); ctx.fill(); }
  if (!boyutlu) {
    tel(ctx, [[cx + 6, cy - 12], [cx + 6, cy + 12]], INK, 4);       // uzun plaka (+)
    tel(ctx, [[cx - 8, cy - 7], [cx - 8, cy + 7]], INK, 6);         // kısa plaka (−)
  }
  yazi(ctx, "+", cx + 20, cy - 16, { kalin: true, hiza: "center", taban: "middle", renk: KIRMIZI });
  yazi(ctx, "−", cx - 22, cy - 16, { kalin: true, hiza: "center", taban: "middle", renk: MAVI });
  ctx.restore();
}
function motorDevresi(ctx, cx, akim, alfa, boyutlu) {
  // fırça uçları (cx±31, 215) → yan teller (cx±54) → pil (cx, 262)
  const sag = [[cx + 31, 215], [cx + 54, 215], [cx + 54, 262], [cx + 8, 262]], sol = [[cx - 31, 215], [cx - 54, 215], [cx - 54, 262], [cx - 10, 262]];
  if (!boyutlu) kapsa(ctx, alfa, () => { tel(ctx, sag, "#7D858F", 3); tel(ctx, sol, "#7D858F", 3); });
  if (akim > 0.02) kapsa(ctx, akim, () => { uc(ctx, cx + 54, 240, 0, -1, 16, TURUNCU); uc(ctx, cx - 54, 240, 0, 1, 16, TURUNCU); });
}
function enerjiKutulari(ctx, cx, ust, alt, renkUst, renkAlt, a) {
  if (a <= 0.01) return;
  etiket(ctx, ust, cx, 318, { renk: renkUst, opaklik: a });
  etiket(ctx, alt, cx, 366, { renk: renkAlt, opaklik: a });
  kapsa(ctx, yumusat(a), () => okCiz(ctx, cx, 335, cx, 351, { renk: INK, kalinlik: 3, hale: false }));
}

// ----- jeneratör parçaları -----
function halkalar(ctx, cx, cy, th, alfa, boyutlu) {
  ctx.save(); ctx.globalAlpha *= alfa;
  for (const s of [-1, 1]) {
    const x = cx + s * 24;
    if (!boyutlu) { ctx.beginPath(); ctx.arc(x, cy, 10, 0, 7); ctx.lineWidth = 6; ctx.strokeStyle = "#C77D3C"; ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(x + 4 * Math.cos(th), cy - 4 * Math.sin(th)); ctx.lineTo(x + 10 * Math.cos(th), cy - 10 * Math.sin(th));
    ctx.lineWidth = 3; ctx.strokeStyle = "#FFFFFF"; ctx.stroke();
    if (!boyutlu) { ctx.fillStyle = INK; ctx.fillRect(x - 5, cy + 13, 10, 8); }
  }
  if (!boyutlu) tel(ctx, [[cx + 17, cy], [cx + 34, cy]], "#9AA2AB", 4);  // mil: türbine
  ctx.restore();
}
function ampul(ctx, cx, cy, parlak, alfa, halo, boyutlu) {
  ctx.save(); ctx.globalAlpha *= alfa;
  if (halo > 0.02) { ctx.beginPath(); ctx.arc(cx, cy, 30, 0, 7); ctx.fillStyle = alfaRenk(YESIL, 0.2 * halo); ctx.fill(); }
  if (parlak > 0.02) {
    const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, 34); g.addColorStop(0, `rgba(255,214,70,${0.85 * parlak})`); g.addColorStop(1, "rgba(255,214,70,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 34, 0, 7); ctx.fill();
  }
  if (boyutlu) { ctx.restore(); return; }
  ctx.beginPath(); ctx.arc(cx, cy, 14, 0, 7); ctx.fillStyle = `rgba(255,${Math.round(250 - 30 * parlak)},${Math.round(235 - 150 * parlak)},1)`; ctx.fill();
  ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  tel(ctx, [[cx - 6, cy + 6], [cx - 3, cy - 3], [cx + 3, cy - 3], [cx + 6, cy + 6]], parlak > 0.1 ? "#E07B00" : "#7D858F", 2.5);
  ctx.restore();
}
function ureticiDevresi(ctx, cx, akimIa, alfa, boyutlu) {
  // halka fırçaları (cx±24, 236) → ampul (cx, 262)
  kapsa(ctx, alfa, () => {
    if (!boyutlu) { tel(ctx, [[cx + 24, 234], [cx + 24, 262], [cx + 14, 262]], "#7D858F", 3); tel(ctx, [[cx - 24, 234], [cx - 24, 262], [cx - 14, 262]], "#7D858F", 3); }
    const a = sinirla(Math.abs(akimIa) * 3);
    if (a > 0.05) kapsa(ctx, a, () => {
      const s = akimIa > 0 ? -1 : 1;                       // ia>0: sağ tel yukarı (ekranda −y)
      uc(ctx, cx + 24, 248, 0, s, 14, TURUNCU); uc(ctx, cx - 24, 248, 0, -s, 14, TURUNCU);
    });
  });
}
function turbin(ctx, cx, cy, th, alfa, halo, boyutlu) {
  ctx.save(); ctx.globalAlpha *= alfa; ctx.translate(cx, cy);
  if (halo > 0.02) { ctx.beginPath(); ctx.arc(0, 0, 30, 0, 7); ctx.fillStyle = alfaRenk(VURGU, 0.2 * halo); ctx.fill(); }
  if (boyutlu) { ctx.restore(); return; }
  ctx.rotate(-th);
  for (let k = 0; k < 3; k++) {
    ctx.save(); ctx.rotate(k * 2 * Math.PI / 3);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(12, -9, 25, -2); ctx.quadraticCurveTo(12, 3, 0, 0); ctx.closePath();
    ctx.fillStyle = "#E3E6E9"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#7D858F"; ctx.stroke(); ctx.restore();
  }
  ctx.beginPath(); ctx.arc(0, 0, 5, 0, 7); ctx.fillStyle = INK; ctx.fill();
  ctx.restore();
}
function ruzgar(ctx, x, alfa) {
  for (const y of [196, 230]) kapsa(ctx, alfa, () => okCiz(ctx, x + 28, y, x, y, { renk: VURGU, kalinlik: 4, hale: false }));
}

// ---------- Paneller ----------
const motorDegerleri = (d) => ({ soruA: 1 - pencere(d.tm, 0, 0.5), devre: pencere(d.tm, 0.3, 0.9), akim: pencere(d.tm, 0.9, 1.4), kuv: pencere(d.tm, 1.3, 1.9) });
const jenDegerleri = (d) => ({ soruA: 1 - pencere(d.tg, 0, 0.5), devre: pencere(d.tg, 0.3, 0.9), tur: pencere(d.tg, 0.9, 1.5),
  parlak: d.sG > 0 ? d.sG * (0.3 + 0.7 * Math.abs(Math.cos(d.thG))) : 0 });
function motorPaneli(ctx, x0, d, alfa, boyutlu, arka) {
  const cx = cxOf(x0), tm = d.tm;
  ctx.save(); ctx.globalAlpha *= alfa;
  const { soruA, devre, akim, kuv } = motorDegerleri(d);
  if (arka !== false) {              // 3B'den önce: zemin ve alan çizgileri
    panelZemin(ctx, x0, "ELEKTRİK MOTORU");
    alanCizgileri(ctx, x0, null, 0);
    if (arka) { ctx.restore(); return; }
  }
  const ia = motorKenarAkimi(d.thM);
  kutuplar(ctx, x0, boyutlu);
  cerceve(ctx, cx, d.thM, ia, akim, kuv, boyutlu);
  donmeOku(ctx, cx, YESIL, yumusat(pencere(tm, 2.2, 2.8)));
  // komütatör ve pil
  const gecis = d.donuk ? 0 : sinirla(1 - Math.abs(Math.cos(d.thM)) / 0.3) * yumusat(pencere(tm, 2.2, 2.8));
  motorDevresi(ctx, cx, akim * devre, devre, boyutlu);
  komutator(ctx, cx, 215, d.thM, devre, gecis, boyutlu);
  pil(ctx, cx, 262, devre, d.idx === 3 ? 1 : 0, boyutlu);
  etiket(ctx, "tel çerçeve", cx, 186, { opaklik: soruA });
  etiket(ctx, "komütatör", cx, 186, { opaklik: devre * (1 - soruA) });
  etiket(ctx, "pil", cx + 90, 262, { opaklik: devre, boyut: 20 });
  sorular(ctx, x0, soruA);
  // enerji kutuları (b); karşılaştırmada satırlara geçer
  enerjiKutulari(ctx, cx, "elektrik enerjisi", "hareket enerjisi", VURGU, YESIL, pencere(tm, 3.8, 4.3) * (d.idx >= 3 ? 1 - pencere(d.T - BAS[3], 0, 0.5) : 1));
  ctx.restore();
}
function jeneratorPaneli(ctx, x0, d, alfa, boyutlu, arka) {
  const cx = cxOf(x0), tg = d.tg;
  ctx.save(); ctx.globalAlpha *= alfa;
  const { soruA, devre, tur, parlak } = jenDegerleri(d);
  const akiA = pencere(tg, GEN_DONUS_BAS, GEN_DONUS_BAS + 0.6), karsi = pencere(tg, 3.6, 4.1);
  const ia = uretecKenarAkimi(d.thG, d.sG);
  const kenar = kenarKonumlari(cx, d.thG);
  const tx = x0 + 218;
  if (arka !== false) {              // 3B'den önce: zemin, alan çizgileri, vurgu haleleri, lamba ışığı
    panelZemin(ctx, x0, "JENERATÖR");
    alanCizgileri(ctx, x0, akiA > 0 ? kenar : null, akiA);
    if (arka) {
      ampul(ctx, cx, 262, parlak * devre, devre, d.idx === 3 ? 1 : 0, true);
      turbin(ctx, tx, 213, d.thG, tur, d.idx === 3 ? 1 : 0, true);
      ctx.restore(); return;
    }
  }
  kutuplar(ctx, x0, boyutlu);
  cerceve(ctx, cx, d.thG, ia, devre, karsi, boyutlu);
  donmeOku(ctx, cx, VURGU, yumusat(pencere(tg, 1.0, 1.6)));
  ureticiDevresi(ctx, cx, ia, devre, boyutlu);
  halkalar(ctx, cx, 213, d.thG, devre, boyutlu);
  if (!boyutlu) ampul(ctx, cx, 262, parlak * devre, devre, d.idx === 3 ? 1 : 0);
  // türbin (dışarıdan döndürme)
  ruzgar(ctx, x0 + 244, tur);
  if (!boyutlu) {
    turbin(ctx, tx, 213, d.thG, tur, d.idx === 3 ? 1 : 0);
    kapsa(ctx, tur, () => tel(ctx, [[cx + 34, 213], [tx - 6, 213]], "#9AA2AB", 4));
  }
  etiket(ctx, "tel çerçeve", cx, 186, { opaklik: soruA });
  etiket(ctx, "akı değişir", cx, 186, { opaklik: pencere(tg, 2.3, 2.8) * (1 - soruA) });
  etiket(ctx, "rüzgâr", tx + 18, 252, { opaklik: tur });
  etiket(ctx, "pil yok", cx - 84, 240, { opaklik: devre, renk: KIRMIZI });
  etiket(ctx, "dönmeye karşı koyar", cx, 285, { opaklik: karsi, renk: KUVVET });
  sorular(ctx, x0, soruA);
  enerjiKutulari(ctx, cx, "hareket enerjisi", "elektrik enerjisi", VURGU, YESIL, pencere(tg, 4.4, 4.9) * (d.idx >= 3 ? 1 - pencere(d.T - BAS[3], 0, 0.5) : 1));
  ctx.restore();
}
function karsilastirmaSatirlari(ctx, a) {
  if (a <= 0.01) return;
  const satir = (y, ad, girdi, sonuc, p) => {
    kapsa(ctx, p, () => {
      yazi(ctx, ad, 10, y, { kalin: true, taban: "middle", renk: INK });
      etiket(ctx, girdi, 242, y, { renk: VURGU });
      okCiz(ctx, 342, y, 384, y, { renk: INK, kalinlik: 4, hale: false });
      etiket(ctx, sonuc, 478, y, { renk: YESIL });
    });
  };
  satir(326, "Motor", "elektrik (verilir)", "hareket (sonuç)", a);
  satir(366, "Jeneratör", "hareket (verilir)", "elektrik (sonuç)", a);
}

// ---------- Dinamo ----------
function tekerlek(ctx, cx, cy, aci) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(aci);
  ctx.beginPath(); ctx.arc(0, 0, TEKER_R - 4, 0, 7); ctx.lineWidth = 9; ctx.strokeStyle = "#15181C"; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, TEKER_R - 14, 0, 7); ctx.lineWidth = 3; ctx.strokeStyle = "#9AA2AB"; ctx.stroke();
  ctx.lineWidth = 1.5; ctx.strokeStyle = "#B5BBC2";
  for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; ctx.beginPath(); ctx.moveTo(9 * Math.cos(a), 9 * Math.sin(a)); ctx.lineTo((TEKER_R - 15) * Math.cos(a), (TEKER_R - 15) * Math.sin(a)); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(0, 0, 9, 0, 7); ctx.fillStyle = "#7D858F"; ctx.fill();
  ctx.beginPath(); ctx.arc(TEKER_R - 14, 0, 5, 0, 7); ctx.fillStyle = KIRMIZI; ctx.fill();    // dönmeyi gösteren işaret
  ctx.restore();
}
function bobin(ctx, x, y, w, h, alfa) {
  yuvarlakDikdortgen(ctx, x, y, w, h, 5); ctx.fillStyle = dikeyGrad(ctx, y, y + h, "#D9955A", BAKIR); ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = "#7A4A22"; ctx.stroke();
  ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(90,50,20,0.55)";
  for (let k = 1; k < 5; k++) { ctx.beginPath(); ctx.moveTo(x + k * w / 5, y + 3); ctx.lineTo(x + k * w / 5, y + h - 3); ctx.stroke(); }
}
const DINAMO = { wcx: 150, wcy: 255, rx: 150, ry: 255 - TEKER_R - MAKARA_R, lx: 400, ly: 160 };
const dinamoParlak = (d) => Math.sqrt(lambaParlakligi(d.v, d.makaraAci));   // görsel algı: yavaşta da seçilir
function dinamoSahnesi(ctx, d, alfa, boyutlu, arka) {
  if (alfa <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= alfa;
  const { wcx, wcy, rx, ry, lx, ly } = DINAMO;
  const parlak = dinamoParlak(d);
  if (arka !== false) {
    // yer
    ctx.beginPath(); ctx.moveTo(20, wcy + TEKER_R + 1); ctx.lineTo(280, wcy + TEKER_R + 1); ctx.lineWidth = 3; ctx.strokeStyle = etema.kalin; ctx.stroke();
    // lamba ışık huzmesi (3B lambanın arkasında)
    if (parlak > 0.02) {
      ctx.beginPath(); ctx.moveTo(lx + 22, ly - 12); ctx.lineTo(582, ly - 70 - 30 * parlak); ctx.lineTo(582, ly + 70 + 30 * parlak); ctx.lineTo(lx + 22, ly + 12); ctx.closePath();
      const g = ctx.createLinearGradient(lx, 0, 582, 0); g.addColorStop(0, `rgba(255,214,70,${0.5 * parlak})`); g.addColorStop(1, "rgba(255,214,70,0)");
      ctx.fillStyle = g; ctx.fill();
    }
    if (arka) { ctx.restore(); return; }
  }
  if (!boyutlu) {
    tekerlek(ctx, wcx, wcy, d.tekerAci);
    // bobinler ve makara
    bobin(ctx, 84, 102, 28, 40, 1); bobin(ctx, 188, 102, 28, 40, 1);
    tel(ctx, [[112, 122], [124, 122]], "#7D858F", 5); tel(ctx, [[176, 122], [188, 122]], "#7D858F", 5);
    ctx.beginPath(); ctx.arc(rx, ry, MAKARA_R, 0, 7); ctx.fillStyle = dikeyGrad(ctx, ry - MAKARA_R, ry + MAKARA_R, "#E3E6E9", "#9AA2AB"); ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = "#5B6470"; ctx.stroke();
    ctx.save(); ctx.translate(rx, ry); ctx.rotate(-d.makaraAci);
    ctx.fillStyle = KIRMIZI; ctx.fillRect(0, -8, 21, 16); ctx.fillStyle = MAVI; ctx.fillRect(-21, -8, 21, 16);
    ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.strokeRect(-21, -8, 42, 16);
    ctx.restore();
    // teller (A: sağ bobin → lamba, B: sol bobin → lamba)
    tel(ctx, [[202, 102], [202, 92], [388, 92], [388, 132]], "#7D858F", 3);
    tel(ctx, [[98, 102], [98, 72], [412, 72], [412, 132]], "#7D858F", 3);
  }
  // alternatif akım okları (yönü her yarım turda değişir), parlaklıkla görünür
  if (parlak > 0.05) kapsa(ctx, sinirla(parlak * 1.6), () => {
    const s = Math.cos(d.makaraAci) >= 0 ? 1 : -1;
    uc(ctx, 300, 92, s, 0, 16, TURUNCU); uc(ctx, 250, 72, -s, 0, 16, TURUNCU);
  });
  // lamba
  if (!boyutlu) {
    ctx.fillStyle = "#9AA2AB"; ctx.fillRect(lx - 30, 130, 60, 10);                  // lamba tabanı
    ctx.beginPath(); ctx.arc(lx, ly + 4, 26, 0, 7); ctx.fillStyle = `rgba(255,${Math.round(250 - 20 * parlak)},${Math.round(235 - 140 * parlak)},1)`; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  }
  // etiketler
  etiket(ctx, "dinamo", 150, 36, {});
  etiket(ctx, "bobin", 252, 118, {});
  etiket(ctx, "makara", 252, 162, {});
  etiket(ctx, "ön lamba", lx, 214, {});
  const durumYazi = d.te < 2.4 ? "hızlı pedal" : d.te < 4.7 ? "yavaş pedal" : "durdu";
  etiket(ctx, durumYazi, 440, 36, { renk: d.te < 2.4 ? YESIL : d.te < 4.7 ? etema.akimYazi : KUVVET });
  ctx.restore();
}

// ---------- Özet ----------
const OZET = { cx: 78, cy: 100 };
const ozetKenarlari = () => { const { cx, cy } = OZET, th = rad(TH0 + 30); return [[cx + 30 * Math.cos(th), cy - 30 * Math.sin(th)], [cx - 30 * Math.cos(th), cy + 30 * Math.sin(th)]]; };
function ozetSahnesi(ctx, d, alfa, boyutlu, arka) {
  if (alfa <= 0.01) return;
  const ts = d.T - BAS[5];
  ctx.save(); ctx.globalAlpha *= alfa;
  // simge: aynı düzenek
  const { cx, cy } = OZET;
  if (arka !== false) {
    for (const dy of [-26, 0, 26]) { tel(ctx, [[40, cy + dy], [116, cy + dy]], alfaRenk(MOR, 0.5), 2); uc(ctx, 78, cy + dy, 1, 0, 10, alfaRenk(MOR, 0.8)); }
    if (arka) { ctx.restore(); return; }
  }
  const [A, B] = ozetKenarlari();
  if (!boyutlu) {
    ctx.fillStyle = KIRMIZI; ctx.fillRect(14, 44, 22, 112); ctx.fillStyle = MAVI; ctx.fillRect(120, 44, 22, 112);
    ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.strokeRect(14, 44, 22, 112); ctx.strokeRect(120, 44, 22, 112);
    tel(ctx, [A, B], INK, 5);
    for (const P of [A, B]) { ctx.beginPath(); ctx.arc(P[0], P[1], 9, 0, 7); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); }
  }
  // çift yönlü ok (altında)
  okCiz(ctx, 50, 178, 106, 178, { renk: VURGU, kalinlik: 4, hale: false }); okCiz(ctx, 106, 190, 50, 190, { renk: YESIL, kalinlik: 4, hale: false });
  // iki yön
  const a1 = pencere(ts, 0.1, 0.6), a2 = pencere(ts, 0.7, 1.2), a3 = pencere(ts, 1.4, 1.9), a4 = pencere(ts, 2.1, 2.7);
  kapsa(ctx, a1, () => { yazi(ctx, "Akım verirsen → döner:", 170, 54, { kalin: true, taban: "middle", renk: VURGU }); yazi(ctx, "ELEKTRİK MOTORU", 170, 84, { kalin: true, taban: "middle", renk: YESIL }); });
  kapsa(ctx, a2, () => { yazi(ctx, "Döndürürsen → akım üretir:", 170, 132, { kalin: true, taban: "middle", renk: VURGU }); yazi(ctx, "JENERATÖR, DİNAMO", 170, 162, { kalin: true, taban: "middle", renk: YESIL }); });
  kapsa(ctx, a3, () => {
    yuvarlakDikdortgen(ctx, 10, 204, 565, 36, 10); ctx.fillStyle = alfaRenk(VURGU, 0.1); ctx.fill();
    yazi(ctx, "Aynı düzenek iki yönde çalışabilir", 292, 222, { kalin: true, hiza: "center", taban: "middle" });
  });
  kapsa(ctx, a4, () => {
    yazi(ctx, "Elektrikli araç", 10, 268, { kalin: true, taban: "middle", renk: INK });
    yazi(ctx, "hızlanırken: pil → motor → tekerlek", 10, 300, { taban: "middle", renk: INK });
    yazi(ctx, "frenlerken: tekerlek → jeneratör → pil", 10, 332, { taban: "middle", renk: INK });
    yazi(ctx, "(frenleme enerjisi pile geri döner)", 10, 364, { taban: "middle", renk: etema.ikincil });
  });
  ctx.restore();
}

// ---------- 3B cisimler ----------
const P2 = Math.PI / 2;
function kutuplar3(g, x0, a) {
  g.kutu(x0 + 19, CY, -4, 38, 120, 44, R3.kuzey, a, .3);
  g.kutu(x0 + PGEN - 19, CY, -4, 38, 120, 44, R3.guney, a, .3);
}
/** Uçtan görünen tel çerçeve: iki bakır kenar (sayfaya dik) ve aradaki kol. */
function cerceve3(g, cx, th, a, r = R, kesit = 10) {
  const { A, B } = r === R ? kenarKonumlari(cx, th) : { A: [cx + r * Math.cos(th), CY - r * Math.sin(th)], B: [cx - r * Math.cos(th), CY + r * Math.sin(th)] };
  g.boru(A[0], A[1], B[0], B[1], -14, 3, R3.bakir, a, .7);
  for (const P of [A, B]) dikTel(g, P[0], P[1], { r: kesit, z0: -34, z1: 4, a });
}
function cerceveOzet3(g, a) {
  const [A, B] = ozetKenarlari();
  g.boru(A[0], A[1], B[0], B[1], -12, 2.8, R3.bakir, a, .7);
  for (const P of [A, B]) dikTel(g, P[0], P[1], { r: 9, z0: -30, z1: 4, a });
}
const yayDilim = (g) => g.tanimla("komDilim", T => new T.TorusGeometry(1, .34, 10, 32, Math.PI - rad(14)));
function komutator3(g, cx, cy, th, a) {
  const geo = yayDilim(g), gap = rad(7);
  for (const [off, renk] of [[0, 0xc77d3c], [Math.PI, 0x9a6232]]) g.nesne(geo, cx, cy, 0, 14, 14, 14, renk, a, .75).rotation.z = th + off - P2 + gap;
  g.sil(cx, cy, -4, 5, 14, 0x8d969f, a, .8).rotation.x = P2;
  for (const s of [-1, 1]) g.kutu(cx + s * 25, cy, 0, 12, 8, 10, 0x3c4656, a, .4);
}
function pilYatay3(g, cx, cy, a) {
  const m = g.sil(cx, cy, 0, 10, 36, 0x3c4a5d, a, .45); m.rotation.z = P2;
  const b = g.sil(cx + 12, cy, 0, 10.1, 11, 0xd9a441, a, .8); b.rotation.z = P2;
  const u = g.sil(cx + 19.5, cy, 0, 3.8, 3, 0xc9cfd4, a, .9); u.rotation.z = P2;
}
const KANAT = (() => {
  const q = (p0, p1, p2, n) => Array.from({ length: n }, (_, i) => { const t = (i + 1) / n, u = 1 - t; return [u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]]; });
  return [[0, 0], ...q([0, 0], [12, -9], [25, -2], 8), ...q([25, -2], [12, 3], [0, 0], 7)];
})();
function motor3(g, x0, d, a) {
  const cx = cxOf(x0), { devre } = motorDegerleri(d), ad = a * devre;
  kutuplar3(g, x0, a);
  cerceve3(g, cx, d.thM, a);
  if (ad > 0.003) {
    komutator3(g, cx, 215, d.thM, ad);
    kablo(g, [[cx + 31, 215], [cx + 54, 215], [cx + 54, 262], [cx + 18, 262]], { r: 1.8, renk: 0x7d858f, a: ad });
    kablo(g, [[cx - 31, 215], [cx - 54, 215], [cx - 54, 262], [cx - 18, 262]], { r: 1.8, renk: 0x7d858f, a: ad });
    pilYatay3(g, cx, 262, ad);
  }
}
function jenerator3(g, x0, d, a) {
  const cx = cxOf(x0), { devre, tur, parlak } = jenDegerleri(d), ad = a * devre, at = a * tur, tx = x0 + 218;
  kutuplar3(g, x0, a);
  cerceve3(g, cx, d.thG, a);
  if (ad > 0.003) {
    for (const s of [-1, 1]) {
      halkaTel(g, cx + s * 24, 213, 10, { tel: 3, renk: 0xc77d3c, a: ad });
      g.kutu(cx + s * 24, 230, 0, 10, 8, 10, 0x3c4656, ad, .4);
      kablo(g, [[cx + s * 24, 234], [cx + s * 24, 262], [cx + s * 14, 262]], { r: 1.8, renk: 0x7d858f, a: ad });
    }
    g.boru(cx + 17, 213, cx + 34, 213, -2, 2.2, 0x9aa2ab, ad, .8);
    ampul3(g, cx, 262, { r: 14, parlak: parlak * devre, a: ad });
  }
  if (at > 0.003) {
    g.boru(cx + 34, 213, tx - 6, 213, -2, 2.2, 0x9aa2ab, at, .8);
    for (let k = 0; k < 3; k++) prizma(g, tx, 213, KANAT, 4, 0xe3e6e9, { a: at, z: 2, aci: -d.thG + k * 2 * Math.PI / 3, parlak: .5, ad: "kanatMvg" });
    g.top(tx, 213, 3, 5, R3.koyu, at, .6);
  }
}
function dinamo3(g, d, a) {
  const { wcx, wcy, rx, ry, lx, ly } = DINAMO, parlak = dinamoParlak(d);
  // tekerlek: lastik, jant, teller, göbek, dönme işareti
  halkaTel(g, wcx, wcy, TEKER_R - 4, { tel: 5, renk: 0x1d2127, a });
  halkaTel(g, wcx, wcy, TEKER_R - 14, { tel: 1.8, renk: 0x9aa2ab, a });
  for (let k = 0; k < 12; k++) {
    const b = d.tekerAci + k * Math.PI / 6;
    g.boru(wcx + 9 * Math.cos(b), wcy + 9 * Math.sin(b), wcx + (TEKER_R - 15) * Math.cos(b), wcy + (TEKER_R - 15) * Math.sin(b), 0, .8, 0xb5bbc2, a, .8);
  }
  g.sil(wcx, wcy, 0, 9, 10, 0x7d858f, a, .8).rotation.x = P2;
  g.top(wcx + (TEKER_R - 14) * Math.cos(d.tekerAci), wcy + (TEKER_R - 14) * Math.sin(d.tekerAci), 2, 5, R3.kuzey, a, .4);
  // bobinler, demir bağlantılar, makara ve mıknatıs
  for (const x of [98, 202]) bobin3(g, x, 122, { eksen: "x", n: 5, aralik: 5.6, r: 20, rz: 14, tel: 2.4, a, cekirdek: { r: 11, boy: 30 } });
  g.boru(112, 122, 124, 122, 0, 3, 0x8d969f, a, .8); g.boru(176, 122, 188, 122, 0, 3, 0x8d969f, a, .8);
  g.sil(rx, ry, -2, MAKARA_R, 18, 0xd5dade, a, .6).rotation.x = P2;
  const c = Math.cos(d.makaraAci), s = Math.sin(d.makaraAci);
  donukKutu(g, rx + c * 10.5, ry - s * 10.5, 21, 16, 10, -d.makaraAci, R3.kuzey, { a, z: 8, parlak: .3 });
  donukKutu(g, rx - c * 10.5, ry + s * 10.5, 21, 16, 10, -d.makaraAci, R3.guney, { a, z: 8, parlak: .3 });
  // teller ve lamba
  kablo(g, [[202, 102], [202, 92], [388, 92], [388, 132]], { r: 1.6, renk: 0x7d858f, a });
  kablo(g, [[98, 102], [98, 72], [412, 72], [412, 132]], { r: 1.6, renk: 0x7d858f, a });
  g.kutu(lx, 135, 0, 60, 10, 30, 0x9aa2ab, a, .6);
  ampul3(g, lx, ly + 4, { r: 26, parlak, a });
}
function ozet3(g, a) {
  g.kutu(25, 100, -4, 22, 112, 30, R3.kuzey, a, .3);
  g.kutu(131, 100, -4, 22, 112, 30, R3.guney, a, .3);
  cerceveOzet3(g, a);
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare, ortam);
  const fadeIn = (p, a, b) => yumusat(pencere(p, a, b));
  // sahne geçişleri: paneller → dinamo → özet
  const dinamoGiris = d.idx === 4 ? fadeIn(kare.gecen, 0.3, 0.9) : d.idx > 4 ? 1 : 0;
  const panelAlfa = d.idx < 4 ? 1 : d.idx === 4 ? 1 - fadeIn(kare.gecen, 0, 0.5) : 0;
  const dinamoAlfa = d.idx === 5 ? 1 - fadeIn(kare.gecen, 0, 0.5) : d.idx === 4 ? dinamoGiris : 0;
  const ozetAlfa = d.idx === 5 ? fadeIn(kare.gecen, 0.3, 0.9) : 0;
  const donukGecis = d.donuk;
  const pa = panelAlfa > 0.01 ? (donukGecis && d.idx === 4 ? 0 : panelAlfa) : 0;
  const da = donukGecis ? (d.idx === 4 ? 1 : 0) : dinamoAlfa, oa = donukGecis ? (d.idx === 5 ? 1 : 0) : ozetAlfa;
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  // 2B arka plan (paneller, alan çizgileri, ışık), sonra 3B cisimler, sonra 2B üst katman
  if (lab) {
    if (pa > 0.01) { motorPaneli(ctx, PX[0], d, pa, true, true); jeneratorPaneli(ctx, PX[1], d, pa, true, true); }
    dinamoSahnesi(ctx, d, da, true, true);
    ozetSahnesi(ctx, d, oa, true, true);
  }
  const boyutlu = lab?.ciz(ctx, g => {
    if (pa > 0.01) { motor3(g, PX[0], d, pa); jenerator3(g, PX[1], d, pa); }
    if (da > 0.01) dinamo3(g, d, da);
    if (oa > 0.01) ozet3(g, oa);
  });
  const ust = boyutlu ? false : undefined;
  if (pa > 0.01) {
    motorPaneli(ctx, PX[0], d, pa, boyutlu, ust); jeneratorPaneli(ctx, PX[1], d, pa, boyutlu, ust);
    if (d.idx >= 3) karsilastirmaSatirlari(ctx, pa * (d.idx === 3 ? fadeIn(kare.gecen, 0.2, 0.8) : 1));
  }
  dinamoSahnesi(ctx, d, da, boyutlu, ust);
  ozetSahnesi(ctx, d, oa, boyutlu, ust);
  ctx.restore();
}

export const model = { hizOrani, aciKatedilen, motorKenarAkimi, uretecKenarAkimi, kuvvetY, moment, aki, pedalHizi, pedalKatedilen, lambaParlakligi, durum };
