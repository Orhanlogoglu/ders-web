// `lightningStages` sahnesi (9. sınıf Fizik Bilimi: "Bir yıldırımda neler oluyor?"; program içi, hesap yok).
// Yalnızca web. Altı evre: yük ayrımı, boşalma, ısınma/genişleme, plazma, ışık, ses. Her evrede o olayın alt dalı etiketlenir.
// Fizik: ışık (≈3·10⁸ m/s) gözlemciye neredeyse anında ulaşır, ses (≈340 m/s) çok daha yavaş → önce şimşek, sonra gürültü
// (ışığın gecikmesi ihmal; sayılar sahnede yok). İşaret: eksi yük mavi, artı yük kırmızı. Bulut/zemin/gözlemci 3B laboratuvarda
// (enerji3d.js), yükler, yıldırım, halkalar, oklar, yazılar 2B üst katmanda. Her şey evre ilerlemesinin saf işlevidir (deterministik);
// `ortam === null` iken parçacık titreşimi yok.
import { yazi, yaziGenisligi, yumusat, sinirla, pencere, karistir, yuvarlakDikdortgen, alfaRenk, ok as okCiz } from "../anim/cizim.js";
import { tema } from "../anim/enerjiTema.js";
export { ekSahneKur } from "../anim/enerji3d.js";

export const fazlar = [
  { name: "charge", duration: 3.5 },
  { name: "strike", duration: 2.0 },
  { name: "heat", duration: 2.5 },
  { name: "plasma", duration: 3.0 },
  { name: "light", duration: 3.0 },
  { name: "sound", duration: 5.0 },
];

const CX = 190, BULUT_Y = 115, YER_Y = 300, GOZ_X = 522;
const MAVI = "#386C98", KIRMIZI = "#C0504A", INK = tema.yazi, IKINCIL = tema.ikincil;
const BILGI = [
  { baslik: "Bulutta yük ayrımı", dal: "Elektromanyetizma", renk: "#C0802A" },
  { baslik: "Yük boşalır", dal: "Elektromanyetizma", renk: "#C0802A" },
  { baslik: "Kanal ısınır, hava genişler", dal: "Termodinamik", renk: "#AC5042" },
  { baslik: "Hava plazma olur", dal: "Yüksek enerji ve plazma", renk: "#B0457A" },
  { baslik: "Atomlar ışık yayar", dal: "Atom fiziği ve optik", renk: "#2E8FA0" },
  { baslik: "Gök gürültüsü", dal: "Mekanik (dalgalar)", renk: "#386C98" },
];
const hex = (c) => "#" + c.toString(16).padStart(6, "0");

// Sabit zikzak (kanalın x sapması, dy 0…1 oranı)
const ZIK = [[0, 0], [-9, 0.14], [11, 0.3], [-12, 0.46], [10, 0.62], [-8, 0.78], [5, 0.92], [0, 1]];
const YOL_UST = BULUT_Y + 40;

/** Yıldırım kanalı noktaları (saf): ilerleme q (0…1) kadar bulutta başlayıp yere iner. */
export function kanal(q) {
  const n = ZIK.length - 1, t = sinirla(q) * n, i = Math.min(Math.floor(t), n - 1), f = t - i, nok = [];
  for (let k = 0; k <= i; k++) nok.push([CX + ZIK[k][0], karistir(YOL_UST, YER_Y, ZIK[k][1])]);
  if (q < 1) nok.push([CX + karistir(ZIK[i][0], ZIK[i + 1][0], f), karistir(YOL_UST, YER_Y, karistir(ZIK[i][1], ZIK[i + 1][1], f))]);
  else nok.push([CX + ZIK[n][0], YER_Y]);
  return nok;
}
/** Ses cephesinin yarıçapı (px): gözlemciye (CX'ten GOZ_X'e uzaklık) ancak evrenin sonuna doğru ulaşır; ışık ise aynı evrede çoktan görülmüştür. */
export function sesYaricapi(p) { const D = GOZ_X - CX - 14; return D * pencere(p, 0.05, 0.9) + 40 * pencere(p, 0.9, 1); }
/** Ses gözlemciye ulaştı mı (saf). */
export const sesUlasti = (p) => sesYaricapi(p) >= GOZ_X - CX - 14;

function kutu(o, x, y, w, h, c, a = 1, d = 14) { o.push({ t: "k", x, y, w, h, c, a, d }); }
function top(o, x, y, r, c, a = 1) { o.push({ t: "t", x, y, r, c, a }); }

function cisimler(ctx, o, lab) {
  const boyutlu = lab?.ciz(ctx, g => { for (const q of o) { if (q.t === "k") g.kutu(q.x, q.y, 0, q.w, q.h, q.d, q.c, q.a, .3); else g.top(q.x, q.y, 0, q.r, q.c, q.a, .3); } });
  if (boyutlu) return;
  for (const q of o) {
    ctx.save(); ctx.globalAlpha = q.a; ctx.fillStyle = hex(q.c); ctx.strokeStyle = "rgba(40,50,60,0.45)"; ctx.lineWidth = 1.2;
    if (q.t === "k") { yuvarlakDikdortgen(ctx, q.x - q.w / 2, q.y - q.h / 2, q.w, q.h, 2); ctx.fill(); ctx.stroke(); }
    else { ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); }
    ctx.restore();
  }
}

function halka(ctx, x, y, r, renk, a, kalin) { ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.strokeStyle = alfaRenk(renk, a); ctx.lineWidth = kalin; ctx.stroke(); }

function parcacik(ctx, x, y, r, renk, a) { ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fillStyle = alfaRenk(renk, a); ctx.fill(); ctx.strokeStyle = "rgba(40,50,60,0.5)"; ctx.lineWidth = 1; ctx.stroke(); }

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const idx = kare.indeks, P = (ad) => kare.ilerleme(ad);
  const pS = P("charge"), pK = P("strike"), pH = P("heat"), pP = P("plasma"), pL = P("light"), pD = P("sound");
  const tt = ortam === null ? null : ortam;
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, tema.ust); bg.addColorStop(1, tema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

  const gok=ctx.createLinearGradient(0,61,0,YER_Y);
  gok.addColorStop(0,"#c9d6e9"); gok.addColorStop(1,"#879cb9");
  ctx.fillStyle=gok;ctx.fillRect(0,62,w,YER_Y-62);
  ctx.save();ctx.beginPath();ctx.rect(0,62,w,YER_Y-62);ctx.clip();
  for (const [dx,dy,r] of [[337,82,103],[399,86,82],[64,87,89]]) {
    ctx.beginPath();ctx.ellipse(dx,YER_Y+dy-53,r,88,0,0,Math.PI*2);
    ctx.fillStyle="#769a98";ctx.fill();
  }
  ctx.restore();
  // 3B: bulut, zemin, gözlemci
  const o = [];
  for (const [dx, dy, r] of [[-70, 8, 30], [-30, -8, 38], [20, -4, 40], [64, 8, 32], [0, 12, 38]]) top(o, CX + dx, BULUT_Y + dy, r, 0xdce3ee, 1);
  for(let i=0;i<8;i++) top(o,CX-90+i*25,BULUT_Y+22+6*Math.sin(i*2),19+i%3*3,0xa2b4d0,1);
  kutu(o, w / 2, YER_Y + 20, w - 6, 40, 0xC4B596, 1, 40);
  kutu(o, GOZ_X, YER_Y - 14, 14, 26, 0x4A4458, 1, 10); top(o, GOZ_X, YER_Y - 34, 8, 0xD9B594, 1);
  cisimler(ctx, o, lab);

  // gökyüzü aydınlanması (ışık evresi: flaş, sonra hafif aydınlık)
  const flas = pencere(pL, 0, 0.08) * (1 - pencere(pL, 0.08, 0.6));
  const kalan = idx >= 4 ? 0.1 * (1 - pencere(pD, 0, 0.3)) * (idx === 5 ? 1 : 1) : 0;
  const aydin = Math.max(0.55 * flas, kalan * (pL > 0.6 || idx === 5 ? 1 : 0));
  if (aydin > 0) { ctx.fillStyle = `rgba(255,255,225,${aydin})`; ctx.fillRect(0, 0, w, YER_Y); }

  // sıcak hava halesi (ısınma evresinde büyür, sonra kalır)
  const hp = idx === 2 ? yumusat(pH) : idx > 2 ? 1 : 0;
  if (hp > 0) {
    const rr = 12 + 38 * hp, pl = idx >= 3 ? 1 : 0;
    const g = ctx.createLinearGradient(CX - rr, 0, CX + rr, 0);
    const c = pl ? "176,69,122" : "230,110,40";
    g.addColorStop(0, `rgba(${c},0)`); g.addColorStop(0.5, `rgba(${c},${(idx === 2 ? 0.5 : 0.28) * (idx === 5 ? 1 - 0.6 * pencere(pD, 0, 0.3) : 1)})`); g.addColorStop(1, `rgba(${c},0)`);
    ctx.fillStyle = g; ctx.fillRect(CX - rr, YOL_UST, 2 * rr, YER_Y - YOL_UST);
    if (idx === 2) for (const yy of [190, 250]) { const L = 12 + 34 * hp; okCiz(ctx, CX - 14, yy, CX - 14 - L, yy, { renk: "#C0502A", kalinlik: 4 }); okCiz(ctx, CX + 14, yy, CX + 14 + L, yy, { renk: "#C0502A", kalinlik: 4 }); }
  }

  // yükler: bulutta ayrım, yerde karşıt yük
  const ayr = yumusat(pencere(pS, 0.4, 0.8)), gor = yumusat(pencere(pS, 0, 0.25)), yerYuk = yumusat(pencere(pS, 0.6, 1));
  const bosal = idx === 1 ? pK : idx > 1 ? 1 : 0;
  const bulutA = gor * (1 - 0.65 * pencere(bosal, 0.4, 1)), yerA = yerYuk * (1 - 0.65 * pencere(bosal, 0.5, 1));
  for (let k = 0; k < 6; k++) {
    const x = 112 + k * 28;
    const yp = karistir((k % 2 ? 138 : 98), 98, ayr), ym = karistir((k % 2 ? 98 : 138), 138, ayr);
    yazi(ctx, "+", x + 14, yp + 8, { boyut: 22, kalin: true, renk: alfaRenk(KIRMIZI, bulutA), hiza: "center" });
    yazi(ctx, "−", x, ym + 8, { boyut: 22, kalin: true, renk: alfaRenk(MAVI, bulutA), hiza: "center" });
  }
  for (let j = 0; j < 5; j++) yazi(ctx, "+", 96 + j * 36, YER_Y + 26, { boyut: 22, kalin: true, renk: alfaRenk(KIRMIZI, yerA), hiza: "center" });

  // yıldırım kanalı
  if (idx >= 1) {
    const q = idx === 1 ? yumusat(pencere(pK, 0, 0.8)) : 1, nok = kanal(q);
    const par = idx === 5 ? 0.9 - 0.6 * pencere(pD, 0, 0.3) : idx === 4 ? 1 : 0.9;
    ctx.save();ctx.shadowBlur=14;ctx.shadowColor="#fff2aa";
    for(let j=1;j<nok.length-1;j++) {
      const [x,y]=nok[j], d=j%2?-1:1;
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+27*d,y+13);ctx.lineTo(x+23*d,y+22);ctx.lineTo(x+48*d,y+33);
      ctx.strokeStyle=alfaRenk("#fff5ce",par);ctx.lineWidth=2;ctx.stroke();
    }
    ctx.restore();
    for (const [lw, c] of [[14, `rgba(255,240,140,${0.35 * par})`], [4.5, `rgba(255,255,255,${par})`]]) {
      ctx.beginPath(); nok.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.lineJoin = "round"; ctx.stroke();
    }
    // kanal boyunca inen eksi yükler (yalnızca boşalma evresi)
    if (idx === 1) for (let k = 0; k < 3; k++) {
      const s = pencere(pK, 0.1 + k * 0.12, 0.9 + k * 0.03);
      if (s > 0 && s < 1) yazi(ctx, "−", CX + 22, YOL_UST + (YER_Y - YOL_UST) * s + 6, { boyut: 22, kalin: true, renk: alfaRenk(MAVI, 1 - 0.4 * s), hiza: "center" });
    }
  }

  // büyütme kutusu: plazma (iyon + elektron) ve atom ışığı
  const IX = 462, IY = 150, IR = 58;
  if (idx === 3 || idx === 4) {
    const a = idx === 3 ? yumusat(pencere(pP, 0, 0.15)) : 1;
    ctx.save(); ctx.globalAlpha = a;
    ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.moveTo(CX + 16, 220); ctx.lineTo(IX - IR + 4, IY + 18); ctx.strokeStyle = IKINCIL; ctx.lineWidth = 2; ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.arc(IX, IY, IR, 0, 2 * Math.PI); ctx.fillStyle = "rgba(255,255,255,0.75)"; ctx.fill(); ctx.strokeStyle = BILGI[idx].renk; ctx.lineWidth = 3; ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.arc(IX, IY, IR - 2, 0, 2 * Math.PI); ctx.clip();
    if (idx === 3) {
      const sal = tt === null ? 0 : tt;
      for (let i = 0; i < 7; i++) {   // artı iyonlar (kırmızı, ağır, yerinde titrer)
        const gx = IX - 34 + (i % 3) * 34 + (i > 2 ? 12 : 0), gy = IY - 30 + Math.floor(i / 3) * 30;
        parcacik(ctx, gx + 3 * Math.sin(sal * 5 + i * 2), gy + 3 * Math.cos(sal * 4 + i), 9, KIRMIZI, 1);
      }
      for (let i = 0; i < 9; i++) {   // serbest elektronlar (mavi, küçük, hızlı gezer)
        const ex = IX + 40 * Math.sin(i * 2.3 + 1 + 0.7 * sal * (1 + i % 3)), ey = IY + 40 * Math.cos(i * 1.7 + 2 + 0.6 * sal * (1 + (i + 1) % 3));
        parcacik(ctx, tt === null ? IX - 40 + (i % 3) * 40 + 12 : ex, tt === null ? IY - 42 + Math.floor(i / 3) * 42 + 6 : ey, 5, MAVI, 1);
      }
    } else {
      // atom: çekirdek (+), elektron üst yörüngeden alt yörüngeye iner, ışık (foton) yayar
      const gec = yumusat(pencere(pL, 0.2, 0.5)), yr = karistir(40, 24, gec);
      ctx.strokeStyle = "rgba(100,110,120,0.5)"; ctx.lineWidth = 1.5; for (const r of [24, 40]) { ctx.beginPath(); ctx.arc(IX, IY, r, 0, 2 * Math.PI); ctx.stroke(); }
      parcacik(ctx, IX, IY, 9, KIRMIZI, 1);
      const ang = tt === null ? -0.6 : -0.6 + tt * 1.5;
      parcacik(ctx, IX + yr * Math.cos(ang), IY + yr * Math.sin(ang), 6, MAVI, 1);
      const f = pencere(pL, 0.45, 0.9);
      if (f > 0) { const sx = IX + 8, sy = IY - 8, ux = 0.7, uy = -0.7; ctx.beginPath(); for (let i = 0; i <= 28; i++) { const s = i * 3.2 * f * 1.0, off = 5 * Math.sin(i * 1.3); ctx.lineTo(sx + ux * s - uy * off, sy + uy * s + ux * off); } ctx.strokeStyle = "#E8B020"; ctx.lineWidth = 3; ctx.stroke(); }
    }
    ctx.restore(); ctx.restore();
    if (idx === 3) {
      yazi(ctx, "iyon (+)", IX, IY + IR + 24, { boyut: 20, kalin: true, renk: KIRMIZI, hiza: "center" });
      yazi(ctx, "elektron (−)", IX, IY + IR + 46, { boyut: 20, kalin: true, renk: MAVI, hiza: "center" });
    } else yazi(ctx, "atom ışık yayar", IX, IY + IR + 24, { boyut: 20, kalin: true, renk: IKINCIL, hiza: "center" });
  }

  // ışık yayılışı gözlemciye (anında) ve ses halkaları (yavaş)
  if (idx === 4) {
    const s = pencere(pL, 0.04, 0.12);
    if (s > 0) { ctx.beginPath(); ctx.moveTo(CX + 8, 240); ctx.lineTo(karistir(CX + 8, GOZ_X - 8, s), karistir(240, YER_Y - 40, s)); ctx.strokeStyle = alfaRenk("#E8B020", 0.9 - 0.7 * pencere(pL, 0.5, 0.9)); ctx.lineWidth = 4; ctx.stroke(); }
  }
  if (idx === 5) {
    const r = sesYaricapi(pD);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 74, w, YER_Y - 74); ctx.clip();
    for (const [dr, a] of [[0, 1], [24, 0.65], [48, 0.4]]) { if (r - dr > 4) { ctx.beginPath(); ctx.arc(CX, YER_Y, r - dr, Math.PI, 2 * Math.PI); ctx.strokeStyle = alfaRenk(MAVI, a); ctx.lineWidth = 4; ctx.stroke(); } }
    ctx.restore();
  }

  // gözlemci etiketi
  yazi(ctx, "Gözlemci", GOZ_X - 8, YER_Y + 28, { boyut: 20, kalin: true, renk: INK, hiza: "center" });
  const gorur = idx === 4 && pL > 0.1 || idx === 5 && !sesUlasti(pD), duyar = idx === 5 && sesUlasti(pD);
  if (gorur || duyar) { ctx.save(); ctx.fillStyle = "rgba(240,246,248,0.92)"; yuvarlakDikdortgen(ctx, GOZ_X - 36, YER_Y - 72, 72, 28, 8); ctx.fill(); ctx.restore(); }
  if (gorur) yazi(ctx, "Görür!", GOZ_X, YER_Y - 52, { boyut: 20, kalin: true, renk: "#B07A10", hiza: "center" });
  if (duyar) { yazi(ctx, "Duyar!", GOZ_X, YER_Y - 52, { boyut: 20, kalin: true, renk: MAVI, hiza: "center" });
    for (const k of [12, 20]) { ctx.beginPath(); ctx.arc(GOZ_X + 10, YER_Y - 34, k, -0.9, 0.9); ctx.strokeStyle = MAVI; ctx.lineWidth = 2.5; ctx.stroke(); } }

  // başlık ve alt dal etiketi
  const B = BILGI[idx];
  yazi(ctx, B.baslik, w / 2, 28, { boyut: 24, kalin: true, renk: INK, hiza: "center" });
  const tw = yaziGenisligi(ctx, B.dal, 20, true) + 24;
  yuvarlakDikdortgen(ctx, (w - tw) / 2, 38, tw, 28, 14); ctx.fillStyle = alfaRenk(B.renk, 0.16); ctx.fill(); ctx.strokeStyle = B.renk; ctx.lineWidth = 2; ctx.stroke();
  yazi(ctx, B.dal, w / 2, 59, { boyut: 20, kalin: true, renk: B.renk, hiza: "center" });

  // alt şerit: önce ışık, sonra ses
  const c1 = idx >= 4, c2 = idx === 5 && sesUlasti(pD);
  if (idx >= 4) {
    for (const [x, ad, ac, renk] of [[w / 2 - 92, "Işık önce", c1, "#B07A10"], [w / 2 + 92, "Ses sonra", c2, MAVI]]) {
      const cw = 150; ctx.save(); if (!ac) ctx.setLineDash([5, 4]);
      yuvarlakDikdortgen(ctx, x - cw / 2, 354, cw, 32, 16); ctx.fillStyle = ac ? alfaRenk(renk, 0.18) : "rgba(120,140,140,0.06)"; ctx.fill(); ctx.strokeStyle = ac ? renk : "rgba(120,140,140,0.5)"; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      yazi(ctx, ad, x, 376, { boyut: 20, kalin: true, renk: ac ? renk : IKINCIL, hiza: "center" });
    }
    okCiz(ctx, w / 2 - 12, 370, w / 2 + 12, 370, { renk: IKINCIL, kalinlik: 3 });
  }
  ctx.restore();
}
