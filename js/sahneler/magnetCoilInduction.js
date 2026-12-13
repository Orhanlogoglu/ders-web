// `magnetCoilInduction` sahnesi (11. sınıf Elektrik, İndüksiyon; program dışı): çubuk mıknatıs ve bobin, galvanometre (pil yok).
// Yalnızca web (Swift karşılığı yok). Bobin yandan görünür (eksen yatay); mıknatıs soldan gelir. Soldan bakışta (küçük panel)
// akım yönü ve bobinin kendi alanı gösterilir.
// Yön kuralları (elle doğrulandı):
//  * Sarım: ön teller "\" (soldan sağa ilerlerken yukarıdan aşağı), arka teller "/" (kesik). Akım bobinde soldan sağa
//    (ileri) akarsa ön teller AŞAĞI gider → alan sağa, N sağ uç. Sağdan sola akarsa ön teller YUKARI → N sol uç.
//  * Soldan bakan gözlemci (+x yönüne bakar): alan gözlemciye doğru (N sol uç) ⇒ akım saat yönünün tersi (ön teller yukarı).
//  * Sol uç N olan durum: mıknatısın N'si yaklaşırken (artan akı, sağa doğru) ya da S'si uzaklaşırken. Dış devrede akım
//    sol uçtan çıkıp galvanometreden sağa geçer: ibre SAĞA sapar (bu bir tanım; öbür durumlar buna göre ters).
// Görünüş (Enerji ünitesi stili): çubuk mıknatıs (çevirmede düşey eksen çevresinde döner), sarmal bobin, bağlantı telleri,
//   galvanometre gövdesi ve soldan bakıştaki sarım 3B laboratuvarda (elektrik3d.js); alan çizgileri, akım/hız/kuvvet okları,
//   kutup çubukları ve rozetleri, galvanometre kadranı ve ibresi, yazılar 2B. WebGL yoksa 2B.
import { yazi as yaziHam, yumusat, alfaRenk, ok as okCiz, pencere, yuvarlakDikdortgen, sinirla } from "../anim/cizim.js";
import { etema, R3, miknatis, sarmal, kablo, halkaTel, yuvarlakKutu } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

export const fazlar = [
  { name: "still", duration: 2.8 },
  { name: "approach", duration: 4.4 },
  { name: "inside", duration: 2.8 },
  { name: "retreat", duration: 3.6 },
  { name: "fast", duration: 2.4 },
  { name: "flip", duration: 5.4 },
];

// ---------- Model (saf işlevler) ----------
export const X_UZAK = 130, X_YAKIN = 300, X_IC = 340, X_GERI = 230;   // mıknatıs merkezi (px)
const BOBIN_ORTA = 360, SIGMA = 110;
const EPS = 0.12;                                                       // hızın sıfırdan sabite çıkış payı
/** Bobinden geçen akı (birimsiz, 0…1): bobin ortasına uzaklığa göre Gauss; kutup işareti: N bobine bakıyorsa +1 (alan sağa). */
export function aki(x, kutup = 1) { const d = x - BOBIN_ORTA; return kutup * Math.exp(-((d / SIGMA) ** 2)); }
/** dAkı/dx (1/px), kutup işaretiyle. */
export function akiTurevi(x, kutup = 1) { const d = x - BOBIN_ORTA; return kutup * (-2 * d / (SIGMA * SIGMA)) * Math.exp(-((d / SIGMA) ** 2)); }

/** Hızın yumuşakça başlayıp sabit kaldığı konum profili: q ∈ [0,1] → [0,1]. */
function sabitHiz(q) { q = sinirla(q); return (q < EPS ? q * q / (2 * EPS) : q - EPS / 2) / (1 - EPS / 2); }
/** Hızın sabitten yumuşakça sıfıra indiği profil. */
function yavasla(q) { q = sinirla(q); return 1 - (1 - q) * (1 - q); }

/** Evre ilerlemesi u (0…1) için mıknatıs: konum, kutup (+1 N sağda, −1 S sağda; kc sürekli değer), yatay daralma (çevirme), görünürlük. */
export function mıknatıs(faz, u) {
  const yol = (x0, x1, a, f) => x0 + (x1 - x0) * f((u - a) / (1 - a));
  const sabit = (x, kc = 1) => ({ x, kutup: 1, kc, sx: 1, alfa: 1 });
  switch (faz) {
    case "still": return sabit(X_UZAK);
    case "approach": return sabit(yol(X_UZAK, X_YAKIN, 0, sabitHiz));
    case "inside": return sabit(X_YAKIN + (X_IC - X_YAKIN) * yavasla(u / 0.7));
    case "retreat": return sabit(yol(X_IC, X_GERI, 0, sabitHiz));
    case "fast": return { ...sabit(yol(X_UZAK, X_YAKIN, 0.12, (q) => (u < 0.12 ? 0 : sabitHiz(q)))), alfa: sinirla(u / 0.1) };
    case "flip": {
      const don = yumusat(pencere(u, 0.1, 0.3)), kc = Math.cos(Math.PI * don);
      const x = u < 0.32 ? X_UZAK : yol(X_UZAK, X_YAKIN, 0.32, sabitHiz);
      return { x, kutup: kc >= 0 ? 1 : -1, kc: don >= 1 ? -1 : kc, sx: Math.max(0.07, Math.abs(kc)), alfa: sinirla(u / 0.08) };
    }
    default: return sabit(X_UZAK);
  }
}
/** Mıknatısın hızı (px/sn). */
export function hiz(faz, u, sure) {
  const e = 0.004, a = Math.max(0, u - e), b = Math.min(1, u + e);
  return (mıknatıs(faz, b).x - mıknatıs(faz, a).x) / ((b - a) * sure);
}
/** Akı değişim hızı (birim/sn): dΦ/dt = Φ'(x)·v (çevirme sırasındaki küçük döndürme terimi yok sayılır). */
export function akiHizi(faz, u, sure) { const m = mıknatıs(faz, u); return akiTurevi(m.x, m.kc) * hiz(faz, u, sure); }
export const IBRE_OLCEK = 1.4;
/** İbre sapması (−1…1, sağ +): akı değişim hızıyla orantılı. */
export function ibre(faz, u, sure) { return sinirla(IBRE_OLCEK * akiHizi(faz, u, sure), -1, 1); }
/** Lenz: bobinin mıknatısa bakan (sol) ucunun kutbu. Sağ yöndeki akı artıyorsa sol uç N (mıknatısı iter); azalıyorsa S (çeker). */
export function solUcKutbu(akiHiziDegeri) { return akiHiziDegeri > 0 ? "N" : "S"; }
/** Akım, soldan bakışta: +1 saat yönünün tersi (sol uç N), −1 saat yönünde (sol uç S). */
export function akimYonu(akiHiziDegeri) { return akiHiziDegeri > 0 ? 1 : -1; }
/** Mıknatısa etki eden kuvvetin yönü (+1 sağa): harekete zıt. */
export function kuvvetYonu(vx) { return -Math.sign(vx); }

export function durum(kare) {
  const f = kare.fazlar[kare.indeks], u = kare.oynayanIlerleme, ad = f.name;
  const m = mıknatıs(ad, u), hz = akiHizi(ad, u, f.duration), ib = ibre(ad, u, f.duration), v = hiz(ad, u, f.duration);
  return { ad, m, hz, ibre: ib, v, aktif: Math.abs(ib) > 0.04 };
}

// ---------- Çizim ----------
const MOR = etema.alan, INK = etema.yazi, AKIM = etema.yesil, KIRMIZI = etema.kuzey, MAVI = etema.guney;
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...s });
const BL = 290, BR = 430, BT = 128, BB = 212, CY = 170;      // bobin kutusu; eksen y=170
const TUR = 5, ADIM = (BR - BL) / TUR;

function uc(ctx, x, y, dx, dy, boy = 13, renk = MOR) {
  const n = Math.hypot(dx, dy) || 1; dx /= n; dy /= n;
  ctx.fillStyle = renk; ctx.beginPath();
  ctx.moveTo(x + dx * boy * 0.6, y + dy * boy * 0.6);
  ctx.lineTo(x - dx * boy * 0.5 - dy * boy * 0.45, y - dy * boy * 0.5 + dx * boy * 0.45);
  ctx.lineTo(x - dx * boy * 0.5 + dy * boy * 0.45, y - dy * boy * 0.5 - dx * boy * 0.45);
  ctx.closePath(); ctx.fill();
}
function rozet(ctx, x, y, ad, alfa) {
  ctx.save(); ctx.globalAlpha *= alfa;
  ctx.beginPath(); ctx.arc(x, y, 17, 0, 7); ctx.fillStyle = ad === "N" ? KIRMIZI : MAVI; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  yazi(ctx, ad, x, y + 1, { kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF" });
  ctx.restore();
}

/** Mıknatısın alan çizgileri (yerel çerçeve, N sağda): N yüzünden çıkıp S yüzüne girer. */
function mıknatısAlanı(ctx, xm, kutup, sx, alfa) {
  ctx.save(); ctx.globalAlpha = alfa * 0.8; ctx.strokeStyle = MOR; ctx.lineWidth = 2.4; ctx.lineJoin = "round";
  ctx.translate(xm, CY); ctx.scale(kutup * sx, 1);
  const E = 50;
  for (const [h, c1, e] of [[46, 74, 7], [90, 130, 12]]) {
    for (const s of [1, -1]) {
      ctx.beginPath(); ctx.moveTo(E, s * e);
      ctx.bezierCurveTo(E + c1, s * h, -E - c1, s * h, -E, s * e); ctx.stroke();
      // ok: tepe noktasında sola (N→S dışarıda)
      const t = 0.5, y = s * (e * (1 - t) ** 3 + 3 * h * (1 - t) ** 2 * t + 3 * h * (1 - t) * t * t + e * t ** 3);
      uc(ctx, 0, y, -1, 0, 13);
    }
  }
  // eksen çizgileri
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(E + 4, 0); ctx.lineTo(E + 170, 0); ctx.stroke(); uc(ctx, E + 90, 0, 1, 0, 14);
  ctx.beginPath(); ctx.moveTo(-E - 170, 0); ctx.lineTo(-E - 4, 0); ctx.stroke(); uc(ctx, -E - 90, 0, 1, 0, 14);
  ctx.restore();
}

function mıknatısGovde(ctx, xm, kutup, sx, alfa, boyutlu) {
  ctx.save(); ctx.globalAlpha = alfa; ctx.translate(xm, CY); ctx.scale(sx, 1);
  const E = 50, H = 15;
  const sag = kutup > 0 ? KIRMIZI : MAVI, sol = kutup > 0 ? MAVI : KIRMIZI;
  if (!boyutlu) {
    ctx.fillStyle = sol; ctx.fillRect(-E, -H, E, 2 * H); ctx.fillStyle = sag; ctx.fillRect(0, -H, E, 2 * H);
    ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.strokeRect(-E, -H, 2 * E, 2 * H);
  }
  yazi(ctx, kutup > 0 ? "S" : "N", -E / 2, 1, { kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF" });
  yazi(ctx, kutup > 0 ? "N" : "S", E / 2, 1, { kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF" });
  ctx.restore();
}

/** Bobin telleri: arka (kesik) ve ön. Soldan sağa ilerleyen sarım: arka "/" altta→üstte, ön "\" üstte→altta. */
function bobinTelleri(ctx, on) {
  ctx.save(); ctx.lineCap = "round";
  for (let k = 0; k < TUR; k++) {
    const x0 = BL + k * ADIM, x1 = x0 + ADIM / 2, x2 = x0 + ADIM;
    if (on) { ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x1, BT); ctx.lineTo(x2, BB); ctx.stroke(); }
    else { ctx.strokeStyle = alfaRenk(INK, 0.45); ctx.lineWidth = 3.5; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.moveTo(x0, BB); ctx.lineTo(x1, BT); ctx.stroke(); ctx.setLineDash([]); }
  }
  ctx.restore();
}

function galvanometre(ctx, ib, boyutlu) {
  const bx = 280, by = 262, bw = 160, bh = 110, px = 360, py = 355;
  if (boyutlu) { yuvarlakDikdortgen(ctx, bx + 10, by + 10, bw - 20, bh - 16, 8); ctx.fillStyle = "rgba(255,255,255,0.92)"; ctx.fill(); }
  else { yuvarlakDikdortgen(ctx, bx, by, bw, bh, 12); ctx.fillStyle = "#F5F6F7"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); }
  ctx.save(); ctx.beginPath(); ctx.rect(bx + 3, by + 3, bw - 6, bh - 6); ctx.clip();
  ctx.lineWidth = 2.5; ctx.strokeStyle = alfaRenk(INK, 0.6);
  ctx.beginPath(); ctx.arc(px, py, 64, -Math.PI / 2 - 1.05, -Math.PI / 2 + 1.05); ctx.stroke();
  for (let k = -2; k <= 2; k++) {
    const t = -Math.PI / 2 + k * 0.5, L = k === 0 ? 14 : 8;
    ctx.beginPath(); ctx.moveTo(px + 64 * Math.cos(t), py + 64 * Math.sin(t)); ctx.lineTo(px + (64 - L) * Math.cos(t), py + (64 - L) * Math.sin(t)); ctx.stroke();
  }
  const t = -Math.PI / 2 + ib * 1.0;
  ctx.lineCap = "round"; ctx.lineWidth = 5; ctx.strokeStyle = KIRMIZI;
  ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 60 * Math.cos(t), py + 60 * Math.sin(t)); ctx.stroke();
  ctx.beginPath(); ctx.arc(px, py, 6, 0, 7); ctx.fillStyle = INK; ctx.fill();
  ctx.restore();
}

const KAYMA = 0.3, ON_KAYMA = KAYMA * (BB - BT) / 2;   // 3B sarmalda ön tel ortası bu kadar sağda
const PANEL = [452, 44, 124, 138], GOZ = [514, 136], GOZ_R = 36;
function panelZemin(ctx) {
  yuvarlakDikdortgen(ctx, PANEL[0], PANEL[1], PANEL[2], PANEL[3], 10); ctx.fillStyle = "rgba(251,250,244,0.95)"; ctx.fill();
  ctx.lineWidth = 1; ctx.strokeStyle = alfaRenk("#7F95AA", 0.8); ctx.stroke();
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare), m = d.m;
  const ib = d.ibre, ak = d.hz, dur = d.aktif;
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  yazi(ctx, "Mıknatıs ve bobin", 16, 26, { kalin: true, taban: "middle" });
  const akiYazi = dur ? (ak > 0 ? "akı artıyor" : "akı azalıyor") : "akı sabit";
  yazi(ctx, akiYazi, w - 16, 26, { kalin: true, hiza: "right", taban: "middle", renk: dur ? (ak > 0 ? MOR : etema.akimYazi) : etema.ikincil });

  // mıknatısın alan çizgileri (bobinden geçen çizgiler)
  mıknatısAlanı(ctx, m.x, m.kutup, m.sx, 0.85 * m.alfa);
  if (lab) panelZemin(ctx);       // soldan bakış zemini 3B sarımın altında

  // 3B: mıknatıs (çevirme: düşey eksen çevresinde dönüş), sarmal bobin, bağlantı telleri, galvanometre gövdesi, soldan bakış sarımı
  const boyutlu = lab?.ciz(ctx, g => {
    miknatis(g, m.x, CY, 100, 30, { a: m.alfa, aci: Math.acos(sinirla(m.kc, -1, 1)), derinlik: 26 });
    sarmal(g, BL, BR, CY, (BB - BT) / 2, TUR, { tel: 2.6, renk: 0x56657a, parlak: .5, kayma: KAYMA });
    for (const x of [BL, BR]) kablo(g, [[x, BB], [x, 266]], { r: 2 });
    yuvarlakKutu(g, 360, 317, 160, 110, 12, 24, 0xe9edf0, { z: -6, parlak: .3 });
    halkaTel(g, GOZ[0], GOZ[1], GOZ_R, { tel: 3, renk: 0x56657a });
  });

  // bobin: arka teller → mıknatıs → ön teller
  if (!boyutlu) bobinTelleri(ctx, false);
  mıknatısGovde(ctx, m.x, m.kutup, m.sx, m.alfa, boyutlu);
  if (!boyutlu) bobinTelleri(ctx, true);

  // bobin uç çubukları (kutup rengi) ve kutup rozetleri
  const sol = solUcKutbu(ak), sag = sol === "N" ? "S" : "N";
  if (dur) {
    ctx.fillStyle = sol === "N" ? KIRMIZI : MAVI; ctx.fillRect(BL - 4, BT, 8, BB - BT);
    ctx.fillStyle = sag === "N" ? KIRMIZI : MAVI; ctx.fillRect(BR - 4, BT, 8, BB - BT);
  }
  if (!boyutlu) {
    ctx.lineWidth = 2; ctx.strokeStyle = alfaRenk(INK, 0.5); ctx.strokeRect(BL, BT, BR - BL, BB - BT);
    // bağlantı telleri: sol uç alttan aşağı, sağ uç alttan aşağı, galvanometreye
    ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.lineCap = "round";
    for (const x of [BL, BR]) { ctx.beginPath(); ctx.moveTo(x, BB); ctx.lineTo(x, 262); ctx.stroke(); }
    ctx.restore();
  }
  galvanometre(ctx, ib, boyutlu);
  yazi(ctx, "galvanometre", 272, 312, { hiza: "right", taban: "middle" });

  // akım okları: ön teller (yukarı/aşağı) ve bağlantı telleri
  if (dur) {
    const yon = akimYonu(ak);   // +1: sol uç N, ön teller YUKARI; −1: ön teller AŞAĞI
    for (const k of [0, 2, 4]) {
      const xm = BL + k * ADIM + ADIM * 0.75 + (boyutlu ? ON_KAYMA : 0), ym = (BT + BB) / 2;
      // ön tel "\" (x1,BT)→(x2,BB): eğim (ADIM/2, BB−BT)
      uc(ctx, xm, ym, -yon * ADIM / 2, -yon * (BB - BT), 22, AKIM);
    }
    // dış devre: yon>0 ise sol telden aşağı, sağ telden yukarı (galvanometreden sağa)
    uc(ctx, BL, 240, 0, yon, 15, AKIM); uc(ctx, BR, 240, 0, -yon, 15, AKIM);
    // kutup rozetleri (bobin ucu)
    rozet(ctx, BL - 26, 236, sol, 1); rozet(ctx, BR + 26, 236, sag, 1);
  }

  // hız ve kuvvet okları (mıknatıs üstünde)
  if (Math.abs(d.v) > 4) {
    const L = Math.min(60, 16 + Math.abs(d.v) * 0.28), sy = Math.sign(d.v), fy = kuvvetYonu(d.v), FL = 20 + 40 * Math.abs(ib);
    okCiz(ctx, m.x, 100, m.x + sy * L, 100, { renk: etema.hiz, kalinlik: 5 });
    okCiz(ctx, m.x, 100, m.x + fy * FL, 100, { renk: etema.kuvvet, kalinlik: 7 });
    yazi(ctx, "v", m.x + sy * (L + 12), 74, { kalin: true, hiza: "center", taban: "middle", renk: etema.hiz });
    yazi(ctx, "F", m.x + fy * (FL + 14), 74, { kalin: true, hiza: "center", taban: "middle", renk: etema.kuvvet });
  }

  // soldan bakış: bobinin ucu ve akım yönü
  {
    const cx = 514, cy = 130, r = 36;
    if (!boyutlu) panelZemin(ctx);
    yazi(ctx, "soldan bakış", cx, 62, { hiza: "center", taban: "middle", kalin: true });
    if (!boyutlu) { ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.beginPath(); ctx.arc(cx, cy + 6, r, 0, 7); ctx.stroke(); }
    if (dur) {
      const yon = akimYonu(ak);   // +1 saat yönünün tersi
      ctx.strokeStyle = AKIM; ctx.lineWidth = 5; ctx.beginPath();
      // ekranda saat yönünün tersi = tuval açısı azalır; saat yönü = artar
      const t0 = yon > 0 ? 0.6 : -3.74, t1 = yon > 0 ? -2.6 : -0.54;
      ctx.arc(cx, cy + 6, r, t0, t1, yon > 0); ctx.stroke();
      uc(ctx, cx + r * Math.cos(t1), cy + 6 + r * Math.sin(t1), yon > 0 ? Math.sin(t1) : -Math.sin(t1), yon > 0 ? -Math.cos(t1) : Math.cos(t1), 18, AKIM);
      // bobinin kendi alanı: sol uç N ise gözlemciye doğru (⊙), değilse (⊗)
      ctx.beginPath(); ctx.arc(cx, cy + 6, 11, 0, 7); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 2.6; ctx.strokeStyle = MOR; ctx.stroke();
      ctx.fillStyle = MOR; ctx.strokeStyle = MOR; ctx.lineCap = "round";
      if (yon > 0) { ctx.beginPath(); ctx.arc(cx, cy + 6, 3.6, 0, 7); ctx.fill(); }
      else { ctx.beginPath(); ctx.moveTo(cx - 5, cy + 1); ctx.lineTo(cx + 5, cy + 11); ctx.moveTo(cx - 5, cy + 11); ctx.lineTo(cx + 5, cy + 1); ctx.stroke(); }
    }
  }
  ctx.restore();
}

export const model = { aki, mıknatıs, akiHizi, ibre, hiz, solUcKutbu, akimYonu, kuvvetYonu, durum };
