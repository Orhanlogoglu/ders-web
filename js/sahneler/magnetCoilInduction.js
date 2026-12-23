// `magnetCoilInduction` sahnesi (11. sınıf Elektrik, İndüksiyon; program dışı): çubuk mıknatıs ve bobin, galvanometre (pil yok).
// Yalnızca web (Swift karşılığı yok). Bobin yandan görünür (eksen yatay); mıknatıs soldan gelir. Soldan bakışta (küçük panel)
// akım yönü ve bobinin kendi alanı gösterilir.
// Yön kuralları (elle doğrulandı):
//  * Sarım: ön teller "\" (soldan sağa ilerlerken yukarıdan aşağı), arka teller "/" (kesik). Akım bobinde soldan sağa
//    (ileri) akarsa ön teller AŞAĞI gider → alan sağa, N sağ uç. Sağdan sola akarsa ön teller YUKARI → N sol uç.
//  * Soldan bakan gözlemci (+x yönüne bakar): alan gözlemciye doğru (N sol uç) ⇒ akım saat yönünün tersi (ön teller yukarı).
//  * Sol uç N olan durum: mıknatısın N'si yaklaşırken (artan akı, sağa doğru) ya da S'si uzaklaşırken. Dış devrede akım
//    sol uçtan çıkıp galvanometreden sağa geçer: ibre SAĞA sapar (bu bir tanım; öbür durumlar buna göre ters).
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, 2026-12-23); derinlik 2B perspektif çizgileriyle.
import { yumusat, alfaRenk, pencere, sinirla } from "../anim/cizim.js";
import { TC, ok as okCiz, saydam, pano } from "../anim/teknikCizim.js";
import { arka, yazi, etik, yay, daire, sayfaSimge, kutup, tel } from "./_manyetikKuvvet.js";
import { uc, hat, nokta } from "./_induksiyon.js";
import { cubukMiknatis } from "./_manyetik.js";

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
const BL = 290, BR = 430, BT = 128, BB = 212, CY = 170;      // bobin kutusu; eksen y=170
const TUR = 5, ADIM = (BR - BL) / TUR;

/** Mıknatısın alan çizgileri (yerel çerçeve, N sağda): N yüzünden çıkıp S yüzüne girer. */
function mıknatısAlanı(ctx, xm, kutupIsareti, sx, alfa) {
  saydam(ctx, alfa * 0.9, () => {
    ctx.translate(xm, CY); ctx.scale(kutupIsareti * sx, 1);
    const E = 50;
    for (const [h, c1, e] of [[46, 74, 7], [90, 130, 12]]) for (const s of [1, -1]) {
      const nk = [];
      for (let i = 0; i <= 32; i++) {
        const t = i / 32, u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
        nk.push([a * E + b * (E + c1) + c * (-E - c1) - d * E, s * (a * e + b * h + c * h + d * e)]);
      }
      hat(ctx, nk, TC.konum, 1.8);
      uc(ctx, 0, nk[16][1], -1, 0, 13);       // tepe noktasında sola (N→S dışarıda)
    }
    hat(ctx, [[E + 4, 0], [E + 170, 0]], TC.konum, 2.2); uc(ctx, E + 90, 0, 1, 0, 14);
    hat(ctx, [[-E - 170, 0], [-E - 4, 0]], TC.konum, 2.2); uc(ctx, -E - 90, 0, 1, 0, 14);
  });
}
/** Bobin telleri: arka (kesik) ve ön. Soldan sağa ilerleyen sarım: arka "/" altta→üstte, ön "\" üstte→altta. */
function bobinTelleri(ctx, on) {
  for (let k = 0; k < TUR; k++) {
    const x0 = BL + k * ADIM, x1 = x0 + ADIM / 2, x2 = x0 + ADIM;
    if (on) hat(ctx, [[x1, BT], [x2, BB]], alfaRenk(TC.cizgi, 0.78), 4.2);
    else hat(ctx, [[x0, BB], [x1, BT]], alfaRenk(TC.cizgi, 0.45), 2.4, [6, 5]);
  }
}
function galvanometre(ctx, ib) {
  const bx = 280, by = 262, bw = 160, bh = 110, px = 360, py = 355;
  pano(ctx, bx, by, bw, bh, 12);
  yay(ctx, px, py, 64, 64, -Math.PI / 2 - 1.05, -Math.PI / 2 + 1.05, TC.cizgi, 2);
  for (let k = -2; k <= 2; k++) {
    const t = -Math.PI / 2 + k * 0.5, L = k === 0 ? 14 : 8;
    hat(ctx, [[px + 64 * Math.cos(t), py + 64 * Math.sin(t)], [px + (64 - L) * Math.cos(t), py + (64 - L) * Math.sin(t)]], TC.cizgi, 2);
  }
  const t = -Math.PI / 2 + ib * 1.0;
  okCiz(ctx, px, py, px + 60 * Math.cos(t), py + 60 * Math.sin(t), TC.ivme, 3.4);
  nokta(ctx, px, py, 6);
}

export function ciz(ctx, w, h, kare, baslangic, ortam) {
  const d = durum(kare), m = d.m;
  const ib = d.ibre, ak = d.hz, dur = d.aktif;
  ctx.save();
  arka(ctx, w, h, kare, ortam);
  yazi(ctx, "Mıknatıs ve bobin", 16, 28, { ag: 800 });
  const akiYazi = dur ? (ak * m.kutup > 0 ? "akı artıyor" : "akı azalıyor") : "akı sabit";
  yazi(ctx, akiYazi, w - 16, 28, { ag: 700, hiza: "right", renk: dur ? TC.konum : TC.soluk });

  mıknatısAlanı(ctx, m.x, m.kutup, m.sx, 0.85 * m.alfa);
  // bobin gövdesi: uç halkaları (perspektif)
  for (const x of [BL, BR]) {
    yay(ctx, x, CY, 9, (BB - BT) / 2, Math.PI / 2, 1.5 * Math.PI, alfaRenk(TC.cizgi, 0.45), 1.4, [4, 4]);
    yay(ctx, x, CY, 9, (BB - BT) / 2, -Math.PI / 2, Math.PI / 2, alfaRenk(TC.cizgi, 0.6), 1.4);
  }
  // bobin: arka teller → mıknatıs → ön teller
  bobinTelleri(ctx, false);
  cubukMiknatis(ctx, m.x, CY, 100, 30, { isaret: m.kutup, a: m.alfa, olcek: m.sx });
  bobinTelleri(ctx, true);

  // bobin uç çubukları (kutup rengi)
  const sol = solUcKutbu(ak), sag = sol === "N" ? "S" : "N";
  if (dur) {
    hat(ctx, [[BL, BT], [BL, BB]], sol === "N" ? TC.kuvvet : TC.hiz, 6);
    hat(ctx, [[BR, BT], [BR, BB]], sag === "N" ? TC.kuvvet : TC.hiz, 6);
  }
  for (const x of [BL, BR]) tel(ctx, [[x, BB], [x, 262]], 7);
  galvanometre(ctx, ib);
  yazi(ctx, "galvanometre", 272, 312, { hiza: "right" });

  // akım okları: ön teller (yukarı/aşağı) ve bağlantı telleri
  if (dur) {
    const yon = akimYonu(ak);   // +1: sol uç N, ön teller YUKARI; −1: ön teller AŞAĞI
    for (const k of [0, 2, 4]) uc(ctx, BL + k * ADIM + ADIM * 0.75, (BT + BB) / 2, -yon * ADIM / 2, -yon * (BB - BT), 22, TC.ivme);
    // dış devre: yon>0 ise sol telden aşağı, sağ telden yukarı (galvanometreden sağa)
    uc(ctx, BL, 240, 0, yon, 17, TC.ivme); uc(ctx, BR, 240, 0, -yon, 17, TC.ivme);
    yazi(ctx, "*I*", BL - 17, 240, { hiza: "center", ag: 800, renk: TC.ivme });
    kutup(ctx, BL - 50, 236, sol, { r: 17 }); kutup(ctx, BR + 30, 236, sag, { r: 17 });
  }

  // hız ve kuvvet okları (mıknatıs üstünde)
  if (Math.abs(d.v) > 4) {
    const L = Math.min(60, 16 + Math.abs(d.v) * 0.28), sy = Math.sign(d.v), fy = kuvvetYonu(d.v), FL = 20 + 40 * Math.abs(ib);
    okCiz(ctx, m.x, 100, m.x + sy * L, 100, TC.cizgi, 3.4);
    okCiz(ctx, m.x, 100, m.x + fy * FL, 100, TC.kuvvet, 5);
    etik(ctx, "*v*", m.x + sy * (L + 14), 76);
    etik(ctx, "*F*", m.x + fy * (FL + 14), 76, { renk: TC.kuvvet });
  }

  // soldan bakış: bobinin ucu ve akım yönü
  {
    const cx = 514, cy = 130, r = 36;
    pano(ctx, 446, 44, 134, 138, 10);
    yazi(ctx, "soldan bakış", cx - 1, 64, { hiza: "center", ag: 700 });
    daire(ctx, cx, cy + 6, r, { kal: 4 });
    if (dur) {
      const yon = akimYonu(ak);   // +1 saat yönünün tersi
      // ekranda saat yönünün tersi = tuval açısı azalır; saat yönü = artar
      const t0 = yon > 0 ? 0.6 : -3.74, t1 = yon > 0 ? -2.6 : -0.54;
      ctx.beginPath(); ctx.arc(cx, cy + 6, r, t0, t1, yon > 0); ctx.lineWidth = 5; ctx.strokeStyle = TC.ivme; ctx.stroke();
      uc(ctx, cx + r * Math.cos(t1), cy + 6 + r * Math.sin(t1), yon > 0 ? Math.sin(t1) : -Math.sin(t1), yon > 0 ? -Math.cos(t1) : Math.cos(t1), 18, TC.ivme);
      // bobinin kendi alanı: sol uç N ise gözlemciye doğru (⊙), değilse (⊗)
      sayfaSimge(ctx, cx, cy + 6, yon, { r: 12 });
    }
  }
  ctx.restore();
}

export const model = { aki, mıknatıs, akiHizi, ibre, hiz, solUcKutbu, akimYonu, kuvvetYonu, durum };
