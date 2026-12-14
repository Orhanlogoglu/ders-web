// `scientistsTimeline` sahnesi (9. sınıf Fizik Bilimi: "Fizik Bilimine Yön Verenler"; program içi, hesap yok).
// Yalnızca web (Swift karşılığı yok). Yatay zaman ekseni (900–2000), sonra beş bilim insanı sırayla: her evrede kişinin
// dönemi eksende büyür, üstte sade bir sembol (göz ve ışık, terazi, teleskop, prizma, eğrilen ışık) ve ad, yıl, katkı satırı
// belirir; biten kişiler şeritte adıyla kalır, geçerli olan vurgulanır. Sabit görselin (zaman şeridi) içeriği korunur:
// İbnülheysem: Optik Kitabı; Hazini: Hikmet Terazisi; Galileo: teleskop, eğik düzlem; Newton: Principia (1687);
// Einstein: görelilik (1905, 1915). Araçlar 3B, her şey evre ilerlemesinin saf işlevidir; deterministik.
import { yazi, yumusat, sinirla, pencere, karistir, alfaRenk } from "../anim/cizim.js";
export { ekSahneKur } from "../anim/enerji3d.js";
import { prizma as prizma3B } from "../anim/elektrik3d.js";
import { tema } from "../anim/enerjiTema.js";

export const fazlar = [
  { name: "axis", duration: 3.5 },
  { name: "ibnAlhaytham", duration: 3.0 },
  { name: "alKhazini", duration: 3.0 },
  { name: "galileo", duration: 3.0 },
  { name: "newton", duration: 3.0 },
  { name: "einstein", duration: 3.0 },
];

// yil0/yil1: eksende gösterilen dönem. İbnülheysem 965–1040, Hazini 12. yy, Galileo 1564–1642, Newton 17.–18. yy
// (Principia 1687 işaretli), Einstein 1879–1955. Yalnızca Hazini ve Newton aralığı yüzyıl sınırıdır.
export const KISILER = [
  { ad: "İbnülheysem", yil: "yaklaşık 965–1040", katki: "Optik Kitabı", y0: 965, y1: 1040, renk: "#386C98", ust: true },
  { ad: "Hazini", yil: "12. yüzyıl", katki: "Hikmet Terazisi", y0: 1100, y1: 1200, renk: "#C0802A", ust: false },
  { ad: "Galileo", yil: "1564–1642", katki: "Teleskop, eğik düzlem", y0: 1564, y1: 1642, renk: "#287568", ust: true },
  { ad: "Newton", yil: "17.–18. yüzyıl", katki: "Principia (1687)", y0: 1600, y1: 1800, renk: "#66538E", ust: false, isaret: 1687 },
  { ad: "Einstein", yil: "1879–1955", katki: "Görelilik (1905, 1915)", y0: 1879, y1: 1955, renk: "#C0504A", ust: true },
];

const W = 585, X0 = 40, X1 = 545, AY = 268, Y_MIN = 900, Y_MAX = 2000;
const INK = tema.yazi, IKINCIL = tema.ikincil;
/** Yıl → x (saf). Örn. 1000 → 86,4; 2000 → 545. */
export const xYil = (y) => X0 + (y - Y_MIN) / (Y_MAX - Y_MIN) * (X1 - X0);

/** Evre durumu (saf): idx 0 = eksen girişi, 1…5 = kişi; p = evre ilerlemesi. */
export function durum(kare) {
  const idx = kare.indeks, p = sinirla(kare.ilerleme(fazlar[idx].name));
  return { idx, p, kisi: idx - 1 };
}

function cizgi(ctx, x0, y0, x1, y1, renk, kal = 3) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.strokeStyle = renk; ctx.lineWidth = kal; ctx.lineCap = "round"; ctx.stroke(); }

// ---------- Semboller (merkez cx,cy; yaklaşık 90×70 alan) ----------
function gozSembol(ctx, cx, cy, p, c) {
  const u = yumusat(pencere(p, 0.1, 0.6));
  ctx.lineWidth = 3; ctx.strokeStyle = c;
  ctx.beginPath(); ctx.moveTo(cx - 6, cy); ctx.quadraticCurveTo(cx + 22, cy - 26, cx + 50, cy); ctx.quadraticCurveTo(cx + 22, cy + 26, cx - 6, cy); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx + 22, cy, 9, 0, 2 * Math.PI); ctx.fillStyle = c; ctx.fill();
  for (const dy of [-18, 0, 18]) { const x = karistir(cx - 56, cx - 10, u); cizgi(ctx, cx - 56, cy + dy * 0.6, x, cy + dy * 0.6 + (x - cx + 56) / 46 * (-dy * 0.6 + dy * 0.2), "#E0A020", 3); }
}
function terazi(ctx, cx, cy, p, c) {
  const a = 0.14 * Math.sin(p * 2 * Math.PI) * (1 - pencere(p, 0.7, 1)), L = 42, s = Math.sin(a), k = Math.cos(a);
  ctx.strokeStyle = c; ctx.lineWidth = 4; ctx.lineCap = "round";
  cizgi(ctx, cx, cy - 22, cx, cy + 32, c, 4); cizgi(ctx, cx - 22, cy + 34, cx + 22, cy + 34, c, 4);
  cizgi(ctx, cx - L * k, cy - 22 - L * s, cx + L * k, cy - 22 + L * s, c, 4);
  for (const sg of [-1, 1]) {
    const x = cx + sg * L * k, y = cy - 22 + sg * L * s;
    cizgi(ctx, x, y, x - 14, y + 26, c, 2); cizgi(ctx, x, y, x + 14, y + 26, c, 2);
    ctx.beginPath(); ctx.arc(x, y + 26, 14, 0, Math.PI); ctx.fillStyle = alfaRenk(c, 0.35); ctx.fill(); ctx.stroke();
  }
}
function teleskop(ctx, cx, cy, p, c) {
  const u = yumusat(pencere(p, 0.1, 0.7)), ang = -0.5 - 0.2 * u, ux = Math.cos(ang), uy = Math.sin(ang);
  cizgi(ctx, cx - 10, cy + 6, cx - 28, cy + 36, c, 3); cizgi(ctx, cx - 10, cy + 6, cx + 8, cy + 36, c, 3); cizgi(ctx, cx - 10, cy + 6, cx - 10, cy + 36, c, 3);
  const bx = cx - 10 - 40 * ux, by = cy + 6 - 40 * uy, ex = cx - 10 + 48 * ux, ey = cy + 6 + 48 * uy, nx = -uy, ny = ux;
  ctx.beginPath(); ctx.moveTo(bx + nx * 5, by + ny * 5); ctx.lineTo(ex + nx * 10, ey + ny * 10); ctx.lineTo(ex - nx * 10, ey - ny * 10); ctx.lineTo(bx - nx * 5, by - ny * 5); ctx.closePath();
  ctx.fillStyle = alfaRenk(c, 0.3); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 3; ctx.stroke();
  const yp = yumusat(pencere(p, 0.4, 0.8)); // gözlenen yıldız
  ctx.save(); ctx.globalAlpha = yp; ctx.fillStyle = "#E0A020"; ctx.beginPath(); ctx.arc(cx + 62, cy - 30, 5, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
}
function prizma(ctx, cx, cy, p, c) {
  const g = yumusat(pencere(p, 0.05, 0.4)), ç = yumusat(pencere(p, 0.35, 0.8));
  ctx.beginPath(); ctx.moveTo(cx, cy - 30); ctx.lineTo(cx - 28, cy + 24); ctx.lineTo(cx + 28, cy + 24); ctx.closePath();
  ctx.fillStyle = alfaRenk(c, 0.18); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 3; ctx.lineJoin = "round"; ctx.stroke();
  cizgi(ctx, cx - 70, cy + 12, karistir(cx - 70, cx - 12, g), karistir(cy + 12, cy - 2, g), "#7C8A92", 4);
  ["#E03030", "#F08A20", "#F0D020", "#40B050", "#3090E0", "#4A40C8", "#8A40B8"].forEach((r, i) => cizgi(ctx, cx + 12, cy - 2 + 2, cx + 12 + 60 * ç, cy + 2 + (i - 3) * 6 * ç + 8 * ç, r, 3));
}
function ozEvren(ctx, cx, cy, p, c) { // kütle çevresinde eğrilen ızgara ve bükülen ışık
  const u = yumusat(pencere(p, 0.1, 0.7));
  for (let j = -2; j <= 2; j++) { // yatay ızgara çizgileri kütleye doğru çöker
    ctx.beginPath();
    for (let x = -52; x <= 52; x += 4) { const y = j * 14 + u * 16 * Math.exp(-(x * x) / 500) * (1 - Math.abs(j) * 0.18) * Math.sign(j || 1) * -1 + (j === 0 ? u * 6 : 0); x === -52 ? ctx.moveTo(cx + x, cy + y) : ctx.lineTo(cx + x, cy + y); }
    ctx.strokeStyle = alfaRenk(c, 0.5); ctx.lineWidth = 2; ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(cx, cy + 4 * u, 8, 0, 2 * Math.PI); ctx.fillStyle = "#E0A020"; ctx.fill();
  const t = pencere(p, 0.3, 1); ctx.beginPath();
  for (let x = -52; x <= -52 + 104 * t; x += 3) { const y = -30 + 16 * Math.exp(-(x * x) / 700) * u; x === -52 ? ctx.moveTo(cx + x, cy + y) : ctx.lineTo(cx + x, cy + y); }
  ctx.strokeStyle = "#E0A020"; ctx.lineWidth = 3; ctx.stroke();
}
const SEMBOL = [gozSembol, terazi, teleskop, prizma, ozEvren];

// ---------- Çizim ----------
function eksen(ctx, p) {
  const u = yumusat(pencere(p, 0, 0.5));
  cizgi(ctx, X0 - 20, AY, karistir(X0 - 20, X1 + 22, u), AY, INK, 4);
  if (u > 0.95) { ctx.beginPath(); ctx.moveTo(X1 + 30, AY); ctx.lineTo(X1 + 16, AY - 7); ctx.lineTo(X1 + 16, AY + 7); ctx.closePath(); ctx.fillStyle = INK; ctx.fill(); }
  for (let y = 1000; y <= 2000; y += 200) {
    const a = yumusat(pencere(p, 0.15 + (y - 1000) / 1000 * 0.35, 0.5 + (y - 1000) / 1000 * 0.35));
    if (a <= 0) continue;
    ctx.save(); ctx.globalAlpha = a; cizgi(ctx, xYil(y), AY - 8, xYil(y), AY + 8, INK, 3);
    yazi(ctx, String(y), xYil(y), AY + 32, { boyut: 20, renk: IKINCIL, hiza: "center" }); ctx.restore();
  }
}

function kisiSerit(ctx, i, a, vurgu, tp) {
  const k = KISILER[i], xa = xYil(k.y0), xb = xYil(k.y1), xm = (xa + xb) / 2, ya = k.ust ? AY - 38 : AY + 78;
  const g = yumusat(tp), sol = vurgu ? 1 : 0.5;
  ctx.save(); ctx.globalAlpha = a * (vurgu ? 1 : 0.7);
  cizgi(ctx, xa, AY, karistir(xa, xb, g), AY, k.renk, vurgu ? 12 : 9);
  const xe = Math.min(Math.max(xm, 60), W - 55);  // etiketin x'i; sınırda dikme etikete doğru eğilir
  cizgi(ctx, k.isaret ? xYil(k.isaret) : xm, AY + (k.ust ? -8 : 8), xe, k.ust ? AY - 26 : AY + 52, k.renk, 2.5);
  ctx.beginPath(); ctx.arc(k.isaret ? xYil(k.isaret) : xm, AY, vurgu ? 9 : 7, 0, 2 * Math.PI); ctx.fillStyle = k.renk; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = "#FFFFFF"; ctx.stroke();
  yazi(ctx, k.ad, xe, ya, { boyut: 20, kalin: true, renk: k.renk, hiza: "center" });
  ctx.restore(); void sol;
}

function arac(g,i) {
  const altin=0xd6a254;
  if(i===0) {
    g.nesne("top",107,100,0,38,27,25,0xfff8df);
    g.nesne("top",78,100,16,12,21,14,0x6cb3af);
    g.top(72,100,25,9,g.koyu);
    for(const d of [-1,0,1]) g.boru(40,100+d*27,66,100+d*7,0,2,altin);
  } else if(i===1) {
    g.sil(95,141,0,22,8,g.koyu);
    g.sil(95,105,0,4,67,altin);
    g.boru(53,78,137,78,0,3,g.koyu);
    g.top(95,78,6,6,altin);
    for(const x of [54,136]) {
      for(const d of [-1,1]) g.boru(x,78,x+d*16,115,0,1,altin);
      g.nesne("kase",x,117,0,18,10,18,altin,1,.7);
    }
  } else if(i===2) {
    for(const u of [65,95,125]) g.boru(95,99,u,144,0,3,g.koyu);
    g.boru(54,115,132,73,0,11,altin,1,.65);
    g.boru(123,78,137,70,0,15,g.koyu);
    g.boru(137,70,140,68,0,12,0x94d4dd,1,.75);
  } else if(i===3) {
    prizma3B(g,95,100,[[0,-44],[-32,30],[32,30]],30,0x94cce2,{a:.8});
    g.boru(42,100,79,100,14,2,g.koyu);
    g.boru(79,100,115,104,14,2,0xffffff);
    [0xf98665,0xfaca6a,0x75c3b6,0x9376c7].forEach((c,j)=>g.boru(115,104,147,100+8*j,14,2,c));
  } else {
    g.top(95,105,0,24,0x708bb1,1,.55);
    for(const d of [-1,1]) for(let j=0;j<12;j++) {
      const y=u=>105+d*(26+u*u*.006);
      const x=j*9-54;
      g.boru(95+x,y(x),104+x,y(x+9),0,1.8,altin);
    }
  }
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare);
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, tema.ust); bg.addColorStop(1, tema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

  eksen(ctx, d.idx === 0 ? d.p : 1);
  for (let i = 0; i < 5; i++) {
    if (i > d.kisi) break;
    kisiSerit(ctx, i, 1, i === d.kisi, i === d.kisi ? d.p / 0.45 : 1);
  }

  if (d.kisi < 0) {
    const a = yumusat(pencere(d.p, 0.3, 0.6));
    ctx.save(); ctx.globalAlpha = a;
    yazi(ctx, "Zaman şeridi", w / 2, 60, { boyut: 26, kalin: true, renk: INK, hiza: "center" });
    yazi(ctx, "Yüzyıllar boyunca farklı kültürlerde", w / 2, 108, { boyut: 20, renk: IKINCIL, hiza: "center" });
    yazi(ctx, "yaşamış bilim insanları", w / 2, 134, { boyut: 20, renk: IKINCIL, hiza: "center" });
    ctx.restore();
  } else {
    const k = KISILER[d.kisi], a = yumusat(pencere(d.p, 0, 0.15));
    ctx.save(); ctx.globalAlpha = a;
    ctx.beginPath(); ctx.arc(95, 100, 66, 0, 2 * Math.PI); ctx.fillStyle = alfaRenk(k.renk, 0.1); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = alfaRenk(k.renk, 0.6); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.arc(95, 100, 64, 0, 2 * Math.PI); ctx.clip();
    if (!lab?.ciz(ctx,g=>arac(g,d.kisi))) SEMBOL[d.kisi](ctx,95,100,d.p,k.renk);
    ctx.restore();
    yazi(ctx, k.ad, 185, 72, { boyut: 28, kalin: true, renk: k.renk, hiza: "left" });
    yazi(ctx, k.yil, 185, 106, { boyut: 22, kalin: true, renk: INK, hiza: "left" });
    yazi(ctx, k.katki, 185, 140, { boyut: 22, renk: INK, hiza: "left" });
    ctx.restore();
  }
  ctx.restore();
}
