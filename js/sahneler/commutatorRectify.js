// `commutatorRectify` sahnesi (11. sınıf Elektrik; program dışı zenginleştirme): komütatör (yarım halka) alternatif akımı doğru akıma çevirir.
// Yalnızca web (Swift karşılığı yok). `motorVsGenerator` ile aynı görsel dil: uçtan görünüş, B = +x (N solda, S sağda), eksen ekrana dik (+z izleyiciye).
// Matematik açısı CCW; ekranda y aşağı. Çerçevenin A ucu yönü θ (cosθ, sinθ), B ucu karşıtı (θ+π). Halka/komütatör izleyiciye bakan uçtadır.
// Model (elle doğrulandı):
//  * Akı Φ ∝ sinθ (θ = 90° çerçeve düzlemi B'ye dik: akı en büyük). ε = −dΦ/dt ∝ −cosθ; A ucundaki akım ia = ε (+z noktalı).
//  * Kayma halkaları: sağ halka A'ya, sol halka B'ye bağlı sabit; sağ fırça − sol fırça gerilimi V = ε = −cosθ (iki yönde: alternatif akım).
//  * Komütatör: n parça; k. parçanın merkezi θ + π + 2πk/n, çerçeve ucu θ + 2πk/n'e bağlı (k=0: A, k=n/2: B...). Fırçalar sabit: sağ 0, sol π.
//    Sağ fırçanın altındaki parça: merkezi 0'a en yakın olan. V = −cos(θ + 2πk/n). n=2 için V = |ε| = |cosθ| ≥ 0.
//    Yarıklar θ+π+2π(k+½)/n; n=2'de θ ± π/2 → fırçalara (0, π) geldiği an θ = 90°, 270°: çerçeve düzlemi B'ye dik, akı en büyük, ε = 0.
//    n=4 (iki çerçeve 90° kaydırılmış): V = cos(en yakın parça merkezine uzaklık) = max(|cosθ|, |sinθ|) ∈ [0,707; 1] (basit model: büyük emk'li çerçeve devrede).
//  * Motor (+ pil ucu sağ fırçada): ia_A = sign(cosθ) (komütatörle; A solda iken −z, sağda iken +z), moment ∝ cosθ·ia = |cosθ| ≥ 0 → hep CCW.
//    Halkalarla (komütatör yok): A ucu + fırçaya bağlı → ia = −1 sabit, moment ∝ −cosθ: kararlı denge θ = 270° (çerçeve düzlemi B'ye dik), salınır.
// Görünüş (Enerji ünitesi stili): kutup mıknatısları, tel çerçeve(ler) (uç kesitleri bağlı oldukları halka/dilim renginde),
//   kayma halkaları, komütatör dilimleri, fırçalar, devre telleri, ölçer gövdesi ve pil 3B laboratuvarda (elektrik3d.js);
//   alan çizgileri, mil ekseni, ⊙/⊗ işaretleri, kuvvet ve dönme okları, ibre, grafikler, kutular ve yazılar 2B. WebGL yoksa 2B.
import { yazi as yaziHam, yumusat, alfaRenk, ok as okCiz, pencere, etiket as etiketHam, yuvarlakDikdortgen, sinirla } from "../anim/cizim.js";
import { etema, R3, kablo, dikTel, halkaTel, prizma } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

export const fazlar = [
  { name: "rings", duration: 5.0 },
  { name: "commutator", duration: 3.5 },
  { name: "switch", duration: 5.0 },
  { name: "direct", duration: 2.0 },
  { name: "smooth", duration: 5.0 },
  { name: "motor", duration: 7.8 },
];
const BAS = fazlar.reduce((d, f, i) => (d.push(i ? d[i - 1] + fazlar[i - 1].duration : 0), d), []);

// ---------- Model (saf işlevler) ----------
export const W = 150;                 // °/sn dönme hızı (iki tur = 720° = 4,8 sn)
export const TH0 = 40;                // başlangıç açısı (°)
export const TH5 = 220;               // motor evresi başlangıç açısı (°)
export const PENCERE_DERECE = 720;    // grafik penceresi: iki tur
export const MOTOR_SURE = 4.8;        // komütatörlü motor kısmının süresi (sn); sonra komütatör çıkar
const rad = (d) => d * Math.PI / 180;
const tur = 2 * Math.PI;
const sar = (a) => { a = a % tur; return a < -Math.PI ? a + tur : a >= Math.PI ? a - tur : a; };   // [−π, π)

/** Çerçeve açısı (rad): θ(t) = θ0 + W·t. */
export function cerceveAcisi(t, th0 = TH0) { return rad(th0 + W * t); }
/** Akı (işaretli, normal seçimine bağlı): Φ = sinθ. |Φ| = 1 → düzlem B'ye dik. */
export function aki(th) { return Math.sin(th); }
/** İndüksiyon gerilimi (çerçevenin kendi emk'si): ε = −dΦ/dt ∝ −cosθ. */
export function emk(th) { return -Math.cos(th); }
/** Kayma halkalarıyla dış devre gerilimi (sağ − sol fırça): V = ε. */
export function halkaCikis(th) { return emk(th); }
/** Komütatör parça sayısı n; fırça açısı b (0 sağ, π sol): fırçanın altındaki parçanın sırası. */
export function parcaSirasi(th, n = 2, b = 0) {
  const d = sar(b - th - Math.PI);
  return ((Math.round(d / (tur / n)) % n) + n) % n;
}
/** Komütatör parçalarının yarık açıları (rad). */
export function yarikAcilari(th, n = 2) {
  return Array.from({ length: n }, (_, k) => th + Math.PI + tur * (k + 0.5) / n);
}
/** En yakın yarığın fırçaya (0 ya da π) açısal uzaklığı (rad). */
export function yarikFircaUzakligi(th, n = 2) {
  let en = Infinity;
  for (const y of yarikAcilari(th, n)) for (const b of [0, Math.PI]) en = Math.min(en, Math.abs(sar(y - b)));
  return en;
}
/** Komütatörlü dış devre gerilimi (sağ fırça): V = −cos(θ + 2πk/n). n=2 → |ε|. */
export function komutatorCikis(th, n = 2) { return -Math.cos(th + tur * parcaSirasi(th, n) / n); }
/** Motor: A ucundaki akım (+z = +1). Komütatörle sağdaki uçta hep +z; yarıkta akım kesilir (yumuşak). Halkalarla −1 sabit. */
export function motorAkimi(th, komutatorlu = true) {
  if (!komutatorlu) return -1;
  const c = Math.cos(th);
  return Math.sign(c) * yumusat(pencere(Math.abs(c), 0.03, 0.2));
}
/** Motorda çerçeveye net moment (+ CCW, birimsiz): cosθ·ia. Komütatörle |cosθ| ≥ 0. */
export function moment(th, ia) { return Math.cos(th) * ia; }
/** Komütatörsüz motor: yarım turda takılma. Başlangıç 220° (durgun), denge 270°, sönümlü salınım (rad). */
export function salinimAcisi(ts) { return rad(270 - 50 * Math.exp(-0.7 * ts) * Math.cos(5 * ts)); }

/** Sahne durumu. donuk (hareketi azalt): evre sonu. */
export function durum(kare, ortam) {
  const idx = kare.indeks, sure = fazlar[idx].duration;
  const te = ortam === null ? sure : sinirla(kare.gecen, 0, sure);
  let thDeg = TH0, alfa = 0, mod = "halka", n = 2, iki = false, v = 0, motor = false, takili = false, ts = 0;
  if (idx === 0) { thDeg = TH0 + W * te; alfa = W * te; }
  else if (idx === 1) { thDeg = TH0 + W * sinirla(te - 1.0, 0, 2.4); mod = te < 0.9 ? "halka" : "komutator"; }
  else if (idx === 2) { thDeg = TH0 + W * te; alfa = W * te; mod = "komutator"; }
  else if (idx === 3) { thDeg = TH0 + W * te; alfa = PENCERE_DERECE; mod = "komutator"; }
  else if (idx === 4) { thDeg = TH0 + W * te; alfa = W * te; mod = "komutator"; n = 4; iki = true; }
  else {
    motor = true; mod = "komutator";
    if (te <= MOTOR_SURE) { thDeg = TH5 + W * te; alfa = W * te; }
    else { takili = true; ts = te - MOTOR_SURE; alfa = PENCERE_DERECE; mod = "halka"; }
  }
  const th = takili ? salinimAcisi(ts) : rad(thDeg);
  alfa = Math.min(alfa, PENCERE_DERECE);
  if (!motor) v = mod === "halka" ? halkaCikis(th) : komutatorCikis(th, n);
  const ia = motor ? motorAkimi(th, !takili) : emk(th);
  return { idx, te, th, alfaDeg: alfa, u: alfa / PENCERE_DERECE, mod, n, iki, v, ia, motor, takili, ts, donuk: ortam === null };
}

// ---------- Geometri ve renk ----------
const KIRMIZI = etema.kuzey, MAVI = etema.guney, MOR = etema.alan, TURUNCU = etema.akim, INK = etema.yazi, YESIL = etema.yesil;
const KUVVET = etema.kuvvet, VURGU = etema.soguk;
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...s });
const etiket = (ctx, m, x, y, s = {}) => etiketHam(ctx, m, x, y, { renk: INK, ...s });
const A1 = "#C77D3C", B1 = "#8E5A2B", A2 = "#2E9E8F", B2 = "#1F6F65";
const LX0 = 3, LW = 284, CX = 145, CY = 94, R = 34, KY = 215, KR = 22, WX = 44, GY = 362;
const RX0 = 295, RW = 287;
const GX0 = 330, GX1 = 572;
const ALAN_Y = [-30, -15, 0, 15, 30];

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
function kapsa(ctx, alfa, f) { if (!(alfa > 0.005)) return; ctx.save(); ctx.globalAlpha *= sinirla(alfa); f(); ctx.restore(); }
function panelZemin(ctx, x0, w, baslik) {
  yuvarlakDikdortgen(ctx, x0, 3, w, 389, 10);
  ctx.fillStyle = alfaRenk("#FFFFFF", 0.6); ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = etema.kalin; ctx.stroke();
  yazi(ctx, baslik, x0 + w / 2, 21, { kalin: true, hiza: "center", taban: "middle" });
}
function kutuplar(ctx, boyutlu) {
  for (const [x, renk, ad] of [[8, KIRMIZI, "N"], [244, MAVI, "S"]]) {
    if (!boyutlu) { ctx.fillStyle = renk; ctx.fillRect(x, 44, 36, 100); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.strokeRect(x, 44, 36, 100); }
    yazi(ctx, ad, x + 18, CY, { kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF" });
  }
}
function alanCizgileri(ctx) {
  const xa = 46, xb = 242;
  for (const dy of ALAN_Y) {
    const y = CY + dy;
    ctx.beginPath(); ctx.moveTo(xa, y); ctx.lineTo(xb, y); ctx.lineWidth = 2; ctx.strokeStyle = alfaRenk(MOR, 0.45); ctx.stroke();
    for (const f of [0.18, 0.82]) uc(ctx, xa + (xb - xa) * f, y, 1, 0, 11, alfaRenk(MOR, 0.8));
  }
}
function kenarSembolu(ctx, x, y, ia, halka, boyutlu) {
  if (boyutlu) { if (ia === null) return; ctx.beginPath(); ctx.arc(x, y, 7.5, 0, 7); ctx.fillStyle = "rgba(255,255,255,0.92)"; ctx.fill(); }
  else { ctx.beginPath(); ctx.arc(x, y, 11, 0, 7); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 3.5; ctx.strokeStyle = halka; ctx.stroke(); }
  const a = sinirla(Math.abs(ia) * 3);
  if (a <= 0.02) return;
  ctx.save(); ctx.globalAlpha *= a;
  if (ia > 0) { ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fillStyle = TURUNCU; ctx.fill(); }
  else { const k = 5; ctx.beginPath(); ctx.moveTo(x - k, y - k); ctx.lineTo(x + k, y + k); ctx.moveTo(x - k, y + k); ctx.lineTo(x + k, y - k); ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.strokeStyle = TURUNCU; ctx.stroke(); }
  ctx.restore();
}
/** Bir çerçeve: çizgi + iki uç. ia null ise sembol yok. kuvvetAlfa > 0: F okları. */
const uclar = (th) => { const x = R * Math.cos(th), y = -R * Math.sin(th); return [[CX + x, CY + y], [CX - x, CY - y]]; };
function cerceve(ctx, th, ia, rA, rB, kuvvetAlfa = 0, boyutlu = false) {
  const [A, B] = uclar(th);
  if (!boyutlu) tel(ctx, [A, B], INK, 5);
  kenarSembolu(ctx, A[0], A[1], boyutlu ? ia : ia ?? 0, rA, boyutlu);
  kenarSembolu(ctx, B[0], B[1], boyutlu && ia === null ? null : -(ia ?? 0), rB, boyutlu);
  const L = 24 * Math.abs(ia ?? 0) * kuvvetAlfa * (0.5 + 0.5 * Math.abs(Math.cos(th)));
  if (L > 9) for (const [P, s] of [[A, 1], [B, -1]]) {
    const yon = -Math.sign(ia) * s, y0 = P[1] + yon * 13;
    okCiz(ctx, P[0], y0, P[0], y0 + yon * L, { renk: KUVVET, kalinlik: 5 });
    yazi(ctx, "F", P[0] + 16, y0 + yon * L / 2, { kalin: true, taban: "middle", renk: KUVVET });
  }
}
function donmeOku(ctx, ccw, renk, alfa) {
  if (!(alfa > 0.02)) return;
  ctx.save(); ctx.globalAlpha *= alfa;
  const r = 52, f0 = rad(140), f1 = rad(214);
  ctx.beginPath(); ctx.arc(CX, CY, r, -f0, -f1, true); ctx.lineWidth = 5; ctx.strokeStyle = renk; ctx.lineCap = "round"; ctx.stroke();
  if (ccw) uc(ctx, CX + r * Math.cos(f1), CY - r * Math.sin(f1), -Math.sin(f1), -Math.cos(f1), 17, renk);
  else uc(ctx, CX + r * Math.cos(f0), CY - r * Math.sin(f0), Math.sin(f0), Math.cos(f0), 17, renk);
  ctx.restore();
}

// ----- halkalar ve komütatör -----
function halkalar(ctx, alfa, boyutlu) {
  if (boyutlu) return;
  kapsa(ctx, alfa, () => {
    for (const [s, renk] of [[1, A1], [-1, B1]]) {
      const x = CX + s * 30;
      ctx.beginPath(); ctx.arc(x, KY, 12, 0, 7); ctx.lineWidth = 7; ctx.strokeStyle = renk; ctx.stroke();
      ctx.fillStyle = INK; ctx.fillRect(x - 6, KY + 14, 12, 9);              // fırça
    }
  });
}
function komutator(ctx, th, n, alfa, vurgu, boyutlu) {
  kapsa(ctx, alfa, () => {
    if (vurgu > 0.02) for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(CX + s * (KR + 8), KY, 17, 0, 7); ctx.fillStyle = alfaRenk("#FFC400", 0.55 * vurgu); ctx.fill(); }
    if (boyutlu) return;
    const g = rad(n === 2 ? 7 : 6), yari = Math.PI / n;
    for (let k = 0; k < n; k++) {
      const c = th + Math.PI + tur * k / n;
      const renk = k === 0 ? A1 : k === 1 && n === 4 ? A2 : k === 2 && n === 4 ? B1 : k === 3 && n === 4 ? B2 : B1;
      ctx.beginPath(); ctx.arc(CX, KY, KR, -(c - yari + g), -(c + yari - g), true);
      ctx.lineWidth = 11; ctx.strokeStyle = renk; ctx.lineCap = "butt"; ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(CX, KY, 5, 0, 7); ctx.fillStyle = "#7D858F"; ctx.fill();
    for (const s of [-1, 1]) { ctx.fillStyle = INK; ctx.fillRect(s > 0 ? CX + KR + 6 : CX - KR - 18, KY - 5, 12, 10); }   // fırçalar
  });
}
function mil(ctx, alfa) { kapsa(ctx, alfa, () => { ctx.setLineDash([4, 4]); tel(ctx, [[CX, CY + 4], [CX, KY - 6]], "#9AA2AB", 3); ctx.setLineDash([]); }); }

// ----- dış devre -----
function teller(ctx, halkaA, komA, boyutlu) {
  if (boyutlu) return;
  kapsa(ctx, halkaA, () => { for (const s of [-1, 1]) tel(ctx, [[CX + s * 30, KY + 23], [CX + s * 30, KY + 30], [CX + s * WX, KY + 30], [CX + s * WX, GY]], "#7D858F", 3); });
  kapsa(ctx, komA, () => { for (const s of [-1, 1]) tel(ctx, [[CX + s * (KR + 18), KY], [CX + s * WX, KY], [CX + s * WX, GY]], "#7D858F", 3); });
}
function ibre(ctx, v, alfa, boyutlu) {
  kapsa(ctx, alfa, () => {
    if (!boyutlu) { ctx.beginPath(); ctx.arc(CX, GY, 40, Math.PI, 2 * Math.PI); ctx.closePath(); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); }
    else { ctx.beginPath(); ctx.arc(CX, GY - 1, 36, Math.PI, 2 * Math.PI); ctx.closePath(); ctx.fillStyle = "rgba(255,255,255,0.94)"; ctx.fill(); }   // kadran yüzü (3B gövdenin üstünde)
    for (const a of [-55, 0, 55]) { const r = rad(a); tel(ctx, [[CX + 33 * Math.sin(r), GY - 33 * Math.cos(r)], [CX + 39 * Math.sin(r), GY - 39 * Math.cos(r)]], "#7D858F", 2.5); }
    const r = rad(55 * sinirla(v, -1, 1));
    tel(ctx, [[CX, GY], [CX + 33 * Math.sin(r), GY - 33 * Math.cos(r)]], KIRMIZI, 4);
    ctx.beginPath(); ctx.arc(CX, GY, 5, 0, 7); ctx.fillStyle = INK; ctx.fill();
    etiket(ctx, "ibre", CX + 98, GY - 4, {});
  });
}
function pilCiz(ctx, alfa, boyutlu) {
  kapsa(ctx, alfa, () => {
    if (!boyutlu) {
      tel(ctx, [[CX + WX, GY - 12], [CX + 6, GY - 12]], "#7D858F", 3); tel(ctx, [[CX - WX, GY - 12], [CX - 8, GY - 12]], "#7D858F", 3);
      tel(ctx, [[CX + 6, GY - 28], [CX + 6, GY + 4]], INK, 4); tel(ctx, [[CX - 8, GY - 21], [CX - 8, GY - 3]], INK, 7);
    }
    yazi(ctx, "+", CX + 24, GY - 32, { kalin: true, hiza: "center", taban: "middle", renk: KIRMIZI });
    etiket(ctx, "pil", CX + 98, GY - 12, {});
  });
}
/** Dış devre akım okları. yon: +1 sağ tel aşağı (V>0), −1 sağ tel yukarı. */
function devreOklari(ctx, yon, siddet) {
  const a = sinirla(siddet);
  if (a < 0.05) return;
  kapsa(ctx, a, () => { uc(ctx, CX + WX, 296, 0, yon, 16, TURUNCU); uc(ctx, CX - WX, 296, 0, -yon, 16, TURUNCU); });
}

// ---------- Grafik ----------
const nokta = (u, g) => GX0 + (GX1 - GX0) * u;
/** Bir grafik: sıfır çizgisi y0, genlik a. seriler: {f(u), renk, lw, kesikli, alfa, upto}. imlec: {u, f, renk}. */
function grafik(ctx, y0, a, seriler, imlec, etk, alfa = 1) {
  kapsa(ctx, alfa, () => {
    ctx.beginPath(); ctx.moveTo(GX0, y0); ctx.lineTo(GX1 + 4, y0); ctx.lineWidth = 2; ctx.strokeStyle = "#9AA2AB"; ctx.stroke();
    uc(ctx, GX1 + 4, y0, 1, 0, 11, "#9AA2AB");
    ctx.beginPath(); ctx.moveTo(GX0, y0 - a - 10); ctx.lineTo(GX0, y0 + a + 10); ctx.stroke();
    for (const f of [0.25, 0.5, 0.75, 1]) { const x = nokta(f); ctx.beginPath(); ctx.moveTo(x, y0 - 4); ctx.lineTo(x, y0 + 4); ctx.stroke(); }
    yazi(ctx, "+", GX0 - 12, y0 - a * 0.6, { kalin: true, hiza: "center", taban: "middle", renk: KUVVET });
    yazi(ctx, "−", GX0 - 12, y0 + a * 0.6, { kalin: true, hiza: "center", taban: "middle", renk: VURGU });
    for (const s of seriler) {
      const upto = s.upto ?? 1; if (!(upto > 0)) continue;
      kapsa(ctx, s.alfa ?? 1, () => {
        if (s.kesikli) ctx.setLineDash([6, 5]);
        ctx.beginPath();
        const N = 240;
        for (let i = 0; i <= N; i++) { const u = Math.min(i / N, upto); const x = nokta(u), y = y0 - a * s.f(u); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); if (u >= upto) break; }
        ctx.lineWidth = s.lw ?? 4; ctx.strokeStyle = s.renk; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); ctx.setLineDash([]);
      });
    }
    if (imlec) { ctx.beginPath(); ctx.arc(nokta(imlec.u), y0 - a * imlec.f(imlec.u), 7, 0, 7); ctx.fillStyle = imlec.renk; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = "#FFFFFF"; ctx.stroke(); }
    if (etk) yazi(ctx, etk[0], etk[1], y0 - a - 22, { kalin: true, taban: "middle", renk: INK });
  });
}
function kutu(ctx, ust, alt, renk, alfa) {
  kapsa(ctx, alfa, () => {
    yuvarlakDikdortgen(ctx, RX0 + 8, 296, RW - 16, 88, 12); ctx.fillStyle = alfaRenk(renk, 0.1); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = renk; ctx.stroke();
    yazi(ctx, ust, RX0 + RW / 2, 326, { kalin: true, hiza: "center", taban: "middle", renk });
    yazi(ctx, alt, RX0 + RW / 2, 358, { hiza: "center", taban: "middle", renk: INK });
  });
}

// ---------- Ana çizim ----------
const sinus = (u) => emk(rad(TH0 + PENCERE_DERECE * u));
const komut = (u) => komutatorCikis(rad(TH0 + PENCERE_DERECE * u), 2);
const komut4 = (u) => komutatorCikis(rad(TH0 + PENCERE_DERECE * u), 4);
const mutlakCos = (u) => Math.abs(Math.cos(rad(TH0 + PENCERE_DERECE * u)));
const mutlakSin = (u) => Math.abs(Math.sin(rad(TH0 + PENCERE_DERECE * u)));
const motorAk = (u) => motorAkimi(rad(TH5 + PENCERE_DERECE * u), true);
const motorTork = (u) => { const th = rad(TH5 + PENCERE_DERECE * u); return moment(th, motorAkimi(th, true)); };
const takiliTork = (u) => moment(salinimAcisi(u * (fazlar[5].duration - MOTOR_SURE)), -1);

// ---------- 3B cisimler ----------
const P2 = Math.PI / 2, hex = (c) => parseInt(c.slice(1), 16);
const dilimGeo = (g, n) => g.tanimla(`komDilim${n}`, T => new T.TorusGeometry(1, .25, 10, 32, tur / n - 2 * rad(n === 2 ? 7 : 6)));
function cerceve3(g, th, rA, rB) {
  const [A, B] = uclar(th);
  g.boru(A[0], A[1], B[0], B[1], -14, 3, R3.bakir, 1, .7);
  dikTel(g, A[0], A[1], { r: 10, z0: -34, z1: 4, renk: hex(rA) });
  dikTel(g, B[0], B[1], { r: 10, z0: -34, z1: 4, renk: hex(rB) });
}
function cisimler3(g, d, halkaA, komA) {
  g.kutu(26, CY, -4, 36, 100, 40, R3.kuzey, 1, .3);
  g.kutu(262, CY, -4, 36, 100, 40, R3.guney, 1, .3);
  if (d.iki) { cerceve3(g, d.th, A1, B1); cerceve3(g, d.th + P2, A2, B2); }
  else cerceve3(g, d.th, A1, B1);
  // kayma halkaları ve fırçaları
  if (halkaA > 0.003) for (const [s, renk] of [[1, A1], [-1, B1]]) {
    halkaTel(g, CX + s * 30, KY, 12, { tel: 3.6, renk: hex(renk), a: halkaA });
    g.kutu(CX + s * 30, KY + 18.5, 0, 12, 9, 12, 0x3c4656, halkaA, .4);
  }
  // komütatör dilimleri, göbek, fırçalar
  if (komA > 0.003) {
    const n = d.iki ? 4 : 2, yari = Math.PI / n, gap = rad(n === 2 ? 7 : 6), geo = dilimGeo(g, n);
    for (let k = 0; k < n; k++) {
      const c = d.th + Math.PI + tur * k / n;
      const renk = k === 0 ? A1 : k === 1 && n === 4 ? A2 : k === 2 && n === 4 ? B1 : k === 3 && n === 4 ? B2 : B1;
      g.nesne(geo, CX, KY, 0, KR, KR, KR * 1.4, hex(renk), komA, .75).rotation.z = c - yari + gap;
    }
    g.sil(CX, KY, -4, 5, 14, 0x8d969f, komA, .8).rotation.x = P2;
    for (const s of [-1, 1]) g.kutu(s > 0 ? CX + KR + 12 : CX - KR - 12, KY, 0, 12, 10, 12, 0x3c4656, komA, .4);
  }
  // dış devre telleri
  const tk = { r: 1.7, renk: 0x7d858f };
  if (halkaA > 0.003) for (const s of [-1, 1]) kablo(g, [[CX + s * 30, KY + 23], [CX + s * 30, KY + 30], [CX + s * WX, KY + 30], [CX + s * WX, GY - (d.motor ? 12 : 0)]], { ...tk, a: halkaA });
  if (komA > 0.003) for (const s of [-1, 1]) kablo(g, [[CX + s * (KR + 18), KY], [CX + s * WX, KY], [CX + s * WX, GY - (d.motor ? 12 : 0)]], { ...tk, a: komA });
  if (d.motor) {
    for (const s of [-1, 1]) kablo(g, [[CX + s * WX, GY - 12], [CX + s * 18, GY - 12]], tk);
    g.sil(CX, GY - 12, 0, 10, 36, 0x3c4a5d, 1, .45).rotation.z = P2;
    g.sil(CX + 12, GY - 12, 0, 10.1, 11, 0xd9a441, 1, .8).rotation.z = P2;
    g.sil(CX + 19.5, GY - 12, 0, 3.8, 3, 0xc9cfd4, 1, .9).rotation.z = P2;
  } else {
    const yay = Array.from({ length: 25 }, (_, i) => [40 * Math.cos(Math.PI * i / 24), -40 * Math.sin(Math.PI * i / 24)]);
    prizma(g, CX, GY, yay, 10, 0x9aa5b1, { z: -3, parlak: .5, ad: "olcerYari" });
  }
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare, ortam), { idx, te } = d;
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  panelZemin(ctx, LX0, LW, d.motor ? "ELEKTRİK MOTORU" : "JENERATÖR");
  panelZemin(ctx, RX0, RW, d.motor ? "Çerçeve ve tork" : "Dış devredeki gerilim");
  alanCizgileri(ctx);

  const halkaA = idx === 0 ? 1 : idx === 1 ? 1 - pencere(te, 0.2, 0.7) : d.motor && d.takili ? pencere(d.ts, 0.1, 0.6) : 0;
  const komA = idx === 0 ? 0 : idx === 1 ? pencere(te, 0.5, 1.0) : d.motor && d.takili ? 1 - pencere(d.ts, 0, 0.5) : 1;
  const yakin = idx === 2 ? 1 - pencere(Math.abs(Math.cos(d.th)), 0, 0.22) : 0;
  mil(ctx, 1);
  const boyutlu = lab?.ciz(ctx, g => cisimler3(g, d, halkaA, komA));
  kutuplar(ctx, boyutlu);
  // çerçeve(ler)
  if (d.iki) {
    cerceve(ctx, d.th, null, A1, B1, 0, boyutlu); cerceve(ctx, d.th + Math.PI / 2, null, A2, B2, 0, boyutlu);
  } else {
    const kuv = d.motor ? 1 : 0;
    cerceve(ctx, d.th, d.ia, A1, B1, kuv, boyutlu);
    if (d.motor) {
      const tork = moment(d.th, d.ia);
      donmeOku(ctx, tork >= 0, tork >= 0 ? YESIL : etema.akimYazi, sinirla(Math.abs(tork) * 3) * pencere(te, 0.3, 0.8));
    }
  }
  halkalar(ctx, halkaA, boyutlu);
  komutator(ctx, d.th, d.iki ? 4 : 2, komA, yakin, boyutlu);
  teller(ctx, halkaA, komA, boyutlu);
  if (d.motor) { pilCiz(ctx, 1, boyutlu); devreOklari(ctx, -1, 1); }
  else { ibre(ctx, d.v, 1, boyutlu); devreOklari(ctx, Math.sign(d.v), Math.abs(d.v) * 3); }

  // etiketler
  if (idx === 0) {
    etiket(ctx, "kayma halkaları", CX, 164, {});
    etiket(ctx, "fırça", CX + 84, KY + 24, { opaklik: pencere(te, 0.2, 0.8) });
  } else if (!d.takili) {
    const n4 = d.iki;
    const ad = n4 ? "4 bölmeli komütatör" : "komütatör (yarım halka)";
    const yar = idx === 2 ? pencere(yakin, 0.35, 0.65) : 0;
    etiket(ctx, ad, CX, 164, { opaklik: (idx === 1 ? pencere(te, 0.8, 1.3) : 1) * (yar > 0.01 ? 0 : 1) * (d.motor ? pencere(te, 0, 0.4) : 1) });
    etiket(ctx, "yarık fırçada: ε = 0", CX, 164, { opaklik: yar });
    etiket(ctx, "fırça", CX + 84, KY, { opaklik: idx === 1 ? pencere(te, 1.0, 1.5) : 1 });
  } else {
    etiket(ctx, "kayma halkaları", CX, 164, { opaklik: pencere(d.ts, 0.3, 0.8) });
  }

  // grafik ve kutu
  const u = d.u;
  if (!d.motor) {
    const ghost = (f) => ({ f, renk: "#9AA2AB", lw: 3, kesikli: true, alfa: 0.8 });
    const seriler = [];
    if (idx === 0) seriler.push({ f: sinus, renk: TURUNCU, upto: u });
    else if (idx === 1) seriler.push(ghost(sinus));
    else if (idx === 2 || idx === 3) { seriler.push(ghost(sinus)); seriler.push({ f: komut, renk: TURUNCU, upto: u }); }
    else { seriler.push({ f: mutlakCos, renk: "#C9A27A", lw: 2.5, kesikli: true, upto: u }); seriler.push({ f: mutlakSin, renk: "#7FC4BB", lw: 2.5, kesikli: true, upto: u }); seriler.push({ f: komut4, renk: TURUNCU, lw: 5, upto: u }); }
    const cur = idx === 0 ? sinus : idx === 2 ? komut : idx === 3 ? komut : idx === 4 ? komut4 : null;
    const uIm = idx === 3 ? ((W * te) % PENCERE_DERECE) / PENCERE_DERECE : u;
    grafik(ctx, 150, 78, seriler, cur ? { u: uIm, f: cur, renk: TURUNCU } : null, null);
    yazi(ctx, "zaman (iki tur)", (GX0 + GX1) / 2, 252, { hiza: "center", taban: "middle", renk: etema.ikincil });
    const kutular = [
      ["alternatif akım", "yön her yarım turda değişir", VURGU],
      ["komütatör takıldı", "halka çerçeveyle döner", VURGU],
      ["yarık nötr konumda", "dış devre ters bağlanır", VURGU],
      ["doğru akım (titreşimli)", "dış devrede yön hep aynı", YESIL],
      ["iki çerçeve, dört bölme", "dalgalanma azalır", YESIL],
    ][idx];
    kutu(ctx, kutular[0], kutular[1], kutular[2], idx === 0 ? 1 : idx === 1 ? pencere(te, 1.0, 1.5) : 1);
  } else {
    const ust = d.takili ? 1 : pencere(te, 0, 0.4);
    // üstte: çerçevedeki akım, altta: tork
    const upto = d.takili ? 1 : u;
    const f1 = d.takili ? () => -1 : motorAk;
    grafik(ctx, 100, 30, [{ f: f1, renk: TURUNCU, upto }], !d.takili ? { u, f: motorAk, renk: TURUNCU } : null, ["çerçevedeki akım (A ucu)", GX0 + 4], ust);
    const f2 = d.takili ? takiliTork : motorTork;
    grafik(ctx, 200, 30, [{ f: f2, renk: KUVVET, upto: d.takili ? sinirla(d.ts / (fazlar[5].duration - MOTOR_SURE)) : u }],
      { u: d.takili ? sinirla(d.ts / (fazlar[5].duration - MOTOR_SURE)) : u, f: f2, renk: KUVVET }, [d.takili ? "tork (komütatör yok)" : "tork", GX0 + 4], ust);
    yazi(ctx, d.takili ? "zaman" : "zaman (iki tur)", (GX0 + GX1) / 2, 252, { hiza: "center", taban: "middle", renk: etema.ikincil });
    if (!d.takili) kutu(ctx, "komütatör akımı çevirir", "tork hep aynı yönde", YESIL, pencere(te, 0.5, 1.0));
    else kutu(ctx, "komütatör yok", "çerçeve takılır, salınır", KUVVET, pencere(d.ts, 0.2, 0.7));
  }
  ctx.restore();
}

export const model = { cerceveAcisi, aki, emk, halkaCikis, parcaSirasi, yarikAcilari, yarikFircaUzakligi, komutatorCikis, motorAkimi, moment, salinimAcisi, durum };
