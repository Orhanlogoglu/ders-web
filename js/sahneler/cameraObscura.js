// `cameraObscura` sahnesi (9. sınıf Fizik Bilimi: "Deney: İbnülheysem'in karanlık odası"; program içi, hesap yok).
// Yalnızca web (Swift karşılığı yok). Yandan kesit: solda aydınlık pencere (ya da el feneri), ortada iğne delikli kutu,
// sağda yağlı kâğıt perde. Kutu, pencere, fener ve perde 3B laboratuvarda (enerji3d.js); ışınlar, etiketler ve
// "perdeye bakış" kutusu 2B üst katmanda. WebGL yoksa aynı sahne 2B çizilir. Model: ışık doğrular boyunca gider,
// delikten geçen ışın perdeye karşı noktaya düşer (saf işlevler aşağıda); her şey evre ilerlemesinin saf işlevidir.
import { yazi, yumusat, sinirla, pencere, karistir, yuvarlakDikdortgen, alfaRenk, ok as okCiz } from "../anim/cizim.js";
import { tema } from "../anim/enerjiTema.js";
export { ekSahneKur } from "../anim/enerji3d.js";

export const fazlar = [
  { name: "setup", duration: 3.0 },
  { name: "rays", duration: 4.0 },
  { name: "inverted", duration: 3.5 },
  { name: "variable", duration: 5.0 },
  { name: "aperture", duration: 5.0 },
];

// Düzen (px): cisim x=70, delik x=230 (yükseklik 215), perde x=410.
const X_CISIM = 70, X_DELIK = 230, X_PERDE = 410, Y_ORTA = 215, DUVAR = 8;
const KUTU_UST = 135, KUTU_ALT = 295;
const PENCERE_UST = 160, PENCERE_ALT = 270; // pencere: üst ve alt nokta
const S_KUCUK = 2; // küçük (iğne) deliğin yarı açıklığı
const INK = tema.yazi, IKINCIL = tema.ikincil;
const hex = (c) => "#" + c.toString(16).padStart(6, "0");
const KIRMIZI = "#C0504A", MAVI = "#386C98", SARI = "#E0A020";

/** Doğrusal ışık: (X_CISIM, yo) noktasından çıkıp (X_DELIK, yd) noktasından geçen ışının x konumundaki yüksekliği (saf). */
export function isinY(yo, yd, x) { return yo + (yd - yo) * (x - X_CISIM) / (X_DELIK - X_CISIM); }
/** Cismin yo yüksekliğindeki noktasının, delik ortasından geçen ışınla perdede düştüğü yükseklik (saf).
 *  Örn. yo=160 (üst) → 276,9 (aşağı); yo=270 (alt) → 153,1 (yukarı): görüntü ters. */
export const perdeY = (yo) => isinY(yo, Y_ORTA, X_PERDE);
/** Delik yarı açıklığı s iken perdedeki bulanıklık yarı genişliği (saf); küçük delikte 0. */
export const bulaniklik = (s) => Math.max(0, s - S_KUCUK) * (X_PERDE - X_CISIM) / (X_DELIK - X_CISIM);

/** Evre ilerlemeleri ve türetilen nicelikler (saf). */
export function durum(kare) {
  const v = kare.ilerleme("variable"), ap = kare.ilerleme("aperture");
  const s = S_KUCUK + 16 * yumusat(pencere(ap, 0.15, 0.45)) - 16 * yumusat(pencere(ap, 0.55, 0.9));
  const pen = ap > 0 ? yumusat(pencere(ap, 0, 0.12)) : 1 - yumusat(pencere(v, 0, 0.12));
  const fen = ap > 0 ? 1 - yumusat(pencere(ap, 0, 0.12)) : yumusat(pencere(v, 0, 0.12)) * (v > 0 ? 1 : 0);
  const yf = Y_ORTA - 55 * yumusat(pencere(v, 0.25, 0.75));
  return {
    set: kare.ilerleme("setup"), r: kare.ilerleme("rays"), inv: kare.ilerleme("inverted"), v, ap,
    s, pen, fen, yf, bulan: bulaniklik(s), spotY: perdeY(yf), idx: kare.indeks,
  };
}

function kutu(o, x, y, w, h, c, a = 1, d = 40) { o.ops.push({ x, y, w, h, c, a, d }); }

function cisimler(ctx, o, lab) {
  const boyutlu = lab?.ciz(ctx, g => {
    for (const q of o.ops) g.kutu(q.x,q.y,0,q.w,q.h,q.d,q.c,q.a,.3);
    const a=o.ops[0].a;
    for(const x of [X_DELIK+15,X_PERDE-15]) {
      g.kutu(x,KUTU_ALT+8,0,24,16,54,0x795745,a);
      for(const y of [KUTU_UST+4,KUTU_ALT-4]) g.top(x,y,31,3,g.celik,a,.7);
    }
  });
  if (boyutlu) return;
  for (const q of o.ops) {
    ctx.save(); ctx.globalAlpha = q.a;
    yuvarlakDikdortgen(ctx, q.x - q.w / 2, q.y - q.h / 2, q.w, q.h, 2); ctx.fillStyle = hex(q.c); ctx.fill();
    ctx.strokeStyle = "rgba(40,50,60,0.45)"; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
  }
}

function cizgi(ctx, x0, y0, x1, y1, renk, kal = 3) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.strokeStyle = renk; ctx.lineWidth = kal; ctx.lineCap = "round"; ctx.stroke(); }

/** Ters görüntü: üstte yeşil zemin, altta gök (pencerenin baş aşağı hâli); b kadar bulanık, x0…x0+gen. */
function gorunt(ctx, x0, gen, b, a, gunesli) {
  const N = b > 0.5 ? 13 : 1, y0 = PENCERE_UST - (perdeY(PENCERE_ALT) - 153) , ust = perdeY(PENCERE_ALT), alt = perdeY(PENCERE_UST);
  void y0;
  ctx.save(); ctx.beginPath(); ctx.rect(x0, KUTU_UST + 8, gen, KUTU_ALT - KUTU_UST - 16); ctx.clip();
  for (let i = 0; i < N; i++) {
    const off = N === 1 ? 0 : -b + 2 * b * i / (N - 1);
    ctx.globalAlpha = a / (i + 1);
    ctx.fillStyle = "#6FAF6A"; ctx.fillRect(x0, ust + off, gen, Y_ORTA - ust);
    ctx.fillStyle = "#8EC9E8"; ctx.fillRect(x0, Y_ORTA + off, gen, alt - Y_ORTA);
    if (gunesli) { ctx.fillStyle = "#F2B93B"; ctx.beginPath(); ctx.arc(x0 + gen - 16, Y_ORTA + 40 + off, 9, 0, 2 * Math.PI); ctx.fill(); }
  }
  ctx.restore();
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare), o = { ops: [] };
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, tema.ust); bg.addColorStop(1, tema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

  // ---- 3B parçalar ----
  const ka = yumusat(pencere(d.set, 0, 0.5)), ahsap = 0x8D6E4A, ic = (KUTU_ALT - KUTU_UST);
  const gap = d.s;
  kutu(o, (X_DELIK + X_PERDE) / 2 + 2, KUTU_UST + 4, X_PERDE - X_DELIK + 12, 8, ahsap, ka, 60); // üst duvar
  kutu(o, (X_DELIK + X_PERDE) / 2 + 2, KUTU_ALT - 4, X_PERDE - X_DELIK + 12, 8, ahsap, ka, 60); // alt duvar
  const uh = Y_ORTA - gap - KUTU_UST, ah = KUTU_ALT - (Y_ORTA + gap);
  kutu(o, X_DELIK, KUTU_UST + uh / 2, DUVAR, uh, ahsap, ka, 60); // ön duvar, delik üstü
  kutu(o, X_DELIK, Y_ORTA + gap + ah / 2, DUVAR, ah, ahsap, ka, 60); // ön duvar, delik altı
  kutu(o, X_PERDE, Y_ORTA, 6, ic, 0xF4ECD0, ka, 60); // yağlı kâğıt perde
  void ic;
  const pa = Math.max(d.pen, 0) * yumusat(pencere(d.set, 0.3, 0.8));
  kutu(o, X_CISIM, Y_ORTA, 20, 124, 0xB89A6A, pa, 24); // pencere çerçevesi
  kutu(o, X_CISIM, 187.5, 14, 55, 0x8EC9E8, pa, 28);   // gök
  kutu(o, X_CISIM, 242.5, 14, 55, 0x6FAF6A, pa, 28);   // zemin
  if (d.fen > 0.01) { // el feneri: gövde + başlık, burnu x=70'te
    kutu(o, 42, d.yf, 44, 16, 0x6B7C8C, d.fen, 24);
    kutu(o, 66, d.yf, 12, 24, 0xE08A3A, d.fen, 28);
  }
  cisimler(ctx, o, lab);

  // ---- 2B üst katman ----
  ctx.save(); ctx.globalAlpha = ka * 0.9;
  ctx.fillStyle = "rgba(38,48,66,0.55)"; ctx.fillRect(X_DELIK + DUVAR / 2, KUTU_UST + 8, X_PERDE - X_DELIK - DUVAR / 2 - 3, KUTU_ALT - KUTU_UST - 16);
  ctx.restore();

  const oku = d.idx >= 1 ? 1 : 0;
  const A = [X_CISIM, PENCERE_UST, KIRMIZI], B = [X_CISIM, PENCERE_ALT, MAVI];
  if (d.pen > 0.01 && oku) {
    ctx.save(); ctx.globalAlpha = d.pen;
    const u = yumusat(pencere(d.r, 0.08, 0.85));
    const x1 = karistir(X_CISIM + 6, X_PERDE, u);
    if (d.ap === 0) {
      for (const [, yo, c] of [A, B]) {
        if (d.r > 0) { ctx.beginPath(); ctx.moveTo(X_CISIM + 6, isinY(yo, Y_ORTA, X_CISIM + 6)); ctx.lineTo(x1, isinY(yo, Y_ORTA, x1)); ctx.strokeStyle = c; ctx.lineWidth = 3.5; ctx.lineCap = "round"; ctx.stroke(); }
      }
      if (d.r > 0.5) { ctx.beginPath(); ctx.arc(X_DELIK, Y_ORTA, 7, 0, 2 * Math.PI); ctx.strokeStyle = SARI; ctx.lineWidth = 3; ctx.stroke(); }
    } else { // delik büyüyünce her nokta bir ışık demeti gönderir
      for (const [, yo, c] of [A, B]) {
        const e1 = isinY(yo, Y_ORTA - d.s, X_PERDE), e2 = isinY(yo, Y_ORTA + d.s, X_PERDE);
        ctx.beginPath(); ctx.moveTo(X_CISIM + 6, yo); ctx.lineTo(X_DELIK, Y_ORTA - d.s); ctx.lineTo(X_PERDE, e1); ctx.lineTo(X_PERDE, e2); ctx.lineTo(X_DELIK, Y_ORTA + d.s); ctx.closePath();
        ctx.fillStyle = alfaRenk(c, 0.22); ctx.fill();
        cizgi(ctx, X_CISIM + 6, yo, X_PERDE, perdeY(yo), c, 2.5);
      }
    }
    ctx.restore();
  }
  // perdede ters görüntü (kesitte renkli çizgi; sağda perdeye bakış kutusu)
  const ia = yumusat(pencere(d.inv, 0, 0.5)) * (d.ap > 0 || d.v === 0 ? 1 : 1 - yumusat(pencere(d.v, 0, 0.12)));
  const kutuA = d.idx >= 2 ? 1 : 0;
  if (kutuA) {
    const ka2 = d.idx === 2 ? yumusat(pencere(d.inv, 0, 0.3)) : 1;
    ctx.save(); ctx.globalAlpha = ka2;
    yuvarlakDikdortgen(ctx, 468, KUTU_UST + 8, 94, KUTU_ALT - KUTU_UST - 16, 6); ctx.fillStyle = "#F4ECD0"; ctx.fill(); ctx.strokeStyle = "#B8A678"; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.restore();
    yazi(ctx, "Perdede", 515, KUTU_UST - 4, { boyut: 20, kalin: true, renk: INK, hiza: "center" });
    const ia2 = d.idx === 2 ? ia : (d.ap > 0 ? d.pen : ia);
    if (ia2 > 0.01) { gorunt(ctx, 478, 74, d.bulan, ia2, true); gorunt(ctx, X_PERDE - 3, 6, d.bulan, ia2, false); }
    const sa = d.fen;
    if (sa > 0.01 && d.ap === 0) {
      for (const [x, r] of [[X_PERDE, 8], [515, 14]]) {
        const g = ctx.createRadialGradient(x, d.spotY, 1, x, d.spotY, r * 1.6);
        g.addColorStop(0, `rgba(255,240,150,${sa})`); g.addColorStop(0.5, `rgba(255,214,70,${0.8 * sa})`); g.addColorStop(1, "rgba(255,214,70,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, d.spotY, r * 1.6, 0, 2 * Math.PI); ctx.fill();
      }
    }
  }
  // el feneri ışını ve ilk konumun izi
  if (d.fen > 0.01 && d.ap === 0) {
    ctx.save(); ctx.globalAlpha = d.fen;
    cizgi(ctx, X_CISIM + 4, d.yf, X_PERDE, d.spotY, SARI, 4);
    if (d.v > 0.3) { ctx.beginPath(); ctx.arc(515, Y_ORTA, 14, 0, 2 * Math.PI); ctx.setLineDash([4, 4]); ctx.strokeStyle = "rgba(80,100,120,0.6)"; ctx.lineWidth = 2; ctx.stroke(); ctx.setLineDash([]); }
    ctx.restore();
    if (d.v > 0.05) {
      const ya = yumusat(pencere(d.v, 0.2, 0.4));
      ctx.save(); ctx.globalAlpha = ya;
      okCiz(ctx, 24, 342, 24, 306, { renk: MAVI, kalinlik: 4 });
      okCiz(ctx, 440, 306, 440, 342, { renk: KIRMIZI, kalinlik: 4 });
      ctx.restore();
    }
  }

  // ---- etiketler ----
  const ea = yumusat(pencere(d.set, 0.4, 0.9));
  if (ea > 0.01) {
    ctx.save(); ctx.globalAlpha = ea;
    yazi(ctx, "İğne deliği", X_DELIK, KUTU_UST - 12, { boyut: 20, kalin: true, renk: INK, hiza: "center" });
    yazi(ctx, "Yağlı kâğıt perde", X_PERDE - 10, KUTU_UST - 34, { boyut: 20, kalin: true, renk: INK, hiza: "center" });
    if (d.idx <= 1) { ctx.setLineDash([4, 4]); cizgi(ctx, X_DELIK, KUTU_UST - 6, X_DELIK, Y_ORTA - 10, "rgba(80,100,120,0.55)", 2); ctx.setLineDash([]); }
    ctx.restore();
    ctx.save(); ctx.globalAlpha = ea * d.pen;
    yazi(ctx, "Pencere", X_CISIM, KUTU_UST - 4, { boyut: 20, kalin: true, renk: INK, hiza: "center" });
    ctx.restore();
    if (d.fen > 0.01) { ctx.save(); ctx.globalAlpha = d.fen; yazi(ctx, "El feneri", 56, d.yf - 26 < 150 ? 142 : d.yf - 26 + 0, { boyut: 20, kalin: true, renk: INK, hiza: "center" }); ctx.restore(); }
  }
  if (d.idx >= 1 && d.pen > 0.01) {
    const a = d.pen * yumusat(pencere(d.r, 0, 0.2));
    ctx.save(); ctx.globalAlpha = a; ctx.textAlign = "left";
    yazi(ctx, "Üst", 12, PENCERE_UST + 6, { boyut: 20, kalin: true, renk: KIRMIZI, hiza: "left" });
    yazi(ctx, "Alt", 12, PENCERE_ALT + 6, { boyut: 20, kalin: true, renk: MAVI, hiza: "left" });
    ctx.restore();
    if (d.idx >= 2) {
      ctx.save(); ctx.globalAlpha = a * (d.idx === 2 ? yumusat(pencere(d.inv, 0.2, 0.6)) : 1);
      yazi(ctx, "Üst", X_PERDE + 8, perdeY(PENCERE_UST) + 28, { boyut: 20, kalin: true, renk: KIRMIZI, hiza: "left" });
      yazi(ctx, "Alt", X_PERDE + 8, perdeY(PENCERE_ALT) - 12, { boyut: 20, kalin: true, renk: MAVI, hiza: "left" });
      ctx.restore();
    }
  }

  // ---- başlık ve altyazı ----
  yazi(ctx, "İbnülheysem'in karanlık odası", w / 2, 34, { boyut: 24, kalin: true, renk: INK, hiza: "center" });
  const alt = [
    "Kutu, iğne deliği ve yağlı kâğıt perde",
    "Işık doğrular boyunca gider; ışınlar delikte çaprazlanır",
    "Perdede ters (baş aşağı) görüntü oluşur",
    "Fener yukarı çıkar, leke perdede aşağı iner",
    d.ap < 0.5 ? "Delik büyür: görüntü bulanıklaşır" : "Delik küçülür: görüntü netleşir",
  ][Math.min(d.idx, 4)];
  yazi(ctx, alt, w / 2, 372, { boyut: 20, kalin: true, renk: IKINCIL, hiza: "center" });
  ctx.restore();
}
