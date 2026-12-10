// `ovalTrackDisplacement` sahnesi (10. sınıf, Sabit Hızlı Hareket): 400 m'lik atletizm pistinde 8 m/s ile tam tur; yol ve |Δx| grafiği.
// Swift: FizikKit/.../Animations/OvalTrackDisplacement.swift (model) + FizikDers/.../Views/Animations/OvalTrackDisplacementView.swift (çizim).
import {
  C, metin, kalin, orta, nicelik, sayi, dik, harita, sahneUzayi, katman, yumusat, labZemini, kagitKarti, kosucu,
  vektor, eksenOku, cizgi, daire, alfaRenk,
} from "./_hareket.js";

// ---------- Model (OvalTrackDisplacement.swift) ----------
const DUZ = 100, TUR = 400, SURAT = 8, DONUS_YARICAPI = 100 / Math.PI;

/** Pistte `mesafe` metre ilerlemiş sporcunun (x, y) konumu. */
function nokta(mesafe) {
  const s = Math.min(Math.max(Number.isFinite(mesafe) ? mesafe : 0, 0), TUR), r = DONUS_YARICAPI;
  if (s <= 100) return { x: s, y: 0 };
  if (s <= 200) { const th = -Math.PI / 2 + (Math.PI * (s - 100)) / 100; return { x: 100 + r * Math.cos(th), y: r + r * Math.sin(th) }; }
  if (s <= 300) return { x: 100 - (s - 200), y: 2 * r };
  const th = Math.PI / 2 + (Math.PI * (s - 300)) / 100;
  return { x: r * Math.cos(th), y: r + r * Math.sin(th) };
}
function yerDegistirmeBuyuklugu(mesafe) { const p = nokta(mesafe); return Math.hypot(p.x, p.y); }

function durum(kare) {
  const kurulum = kare.ilerleme("setup"), duz = kare.ilerleme("straight"), yarim = kare.ilerleme("halfLap"), tam = kare.ilerleme("fullLap");
  const s = tam > 0 ? 200 + 200 * tam : yarim > 0 ? 100 + 100 * yarim : 100 * duz;
  return {
    kurulum, mesafe: s, zaman: s / SURAT, konum: nokta(s), yerDegistirme: yerDegistirmeBuyuklugu(s),
    bitis: Math.min(Math.max((tam - 0.85) / 0.15, 0), 1),
  };
}

// ---------- Çizim (OvalTrackDisplacementView.swift) ----------
export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  labZemini(ctx, w, h);
  const kurulum = yumusat(d.kurulum), pad = 16;

  metin(ctx, "Yol: " + nicelik(Math.round(d.mesafe), "m", 0), pad, 10, "topLeading", C.ivme, kalin);
  metin(ctx, "|Δx|: " + nicelik(Math.round(d.yerDegistirme), "m", 0), w - pad, 10, "topTrailing", C.konum, kalin);

  const icUst = 44, icYuk = Math.max(h - icUst - 12, 160), bosluk = 12, mevcut = w - 2 * pad - bosluk;
  const sol = dik(pad, icUst, mevcut * 0.54, icYuk);
  const sag = dik(sol.maxX + bosluk, icUst, mevcut * 0.46, icYuk);
  stadyum(ctx, sol, d, kurulum);
  grafik(ctx, sag, d, kurulum);
}

function pistDongusu(ctx, ekran, ic) {
  const r = Math.max(DONUS_YARICAPI + ic, 4);
  ctx.beginPath();
  const adim = 80;
  for (let k = 0; k <= adim; k++) {
    const s = (k / adim) * TUR;
    let x, y;
    if (s <= 100) { x = s; y = -ic; }
    else if (s <= 200) { const th = -Math.PI / 2 + (Math.PI * (s - 100)) / 100; x = 100 + r * Math.cos(th); y = DONUS_YARICAPI + r * Math.sin(th); }
    else if (s <= 300) { x = 100 - (s - 200); y = 2 * DONUS_YARICAPI + ic; }
    else { const th = Math.PI / 2 + (Math.PI * (s - 300)) / 100; x = r * Math.cos(th); y = DONUS_YARICAPI + r * Math.sin(th); }
    const [px, py] = ekran(x, y);
    k === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function stadyum(ctx, r, d, kurulum) {
  katman(ctx, kurulum, () => {
    const R = DONUS_YARICAPI;
    const uzay = sahneUzayi(r.w, r.h, [-R - 18, 100 + R + 18], [-28, 2 * R + 26], 8);
    const pt = (x, y) => { const [lx, ly] = uzay.nokta(x, y); return [r.minX + lx, r.minY + ly]; };

    // Yeşil çim iç saha.
    ctx.save(); pistDongusu(ctx, pt, -6); ctx.fillStyle = "rgb(199,227,191)"; ctx.fill(); ctx.restore(); // (0.78, 0.89, 0.75)
    // Kiremit rengi pist.
    const seritGen = Math.max(14, uzay.uzunluk(11));
    ctx.save(); pistDongusu(ctx, pt, 0);
    ctx.strokeStyle = "rgba(199,97,71,0.88)"; ctx.lineWidth = seritGen; ctx.lineJoin = "round"; ctx.stroke(); // (0.78, 0.38, 0.28)
    ctx.restore();
    ctx.save(); pistDongusu(ctx, pt, 0); ctx.strokeStyle = "rgba(255,255,255,0.55)"; ctx.lineWidth = 1.2; ctx.setLineDash([6, 6]); ctx.stroke(); ctx.restore();

    // x–y referans çizgileri.
    const orijin = pt(0, 0), xSon = pt(100 + R + 10, 0), ySon = pt(0, 2 * R + 18);
    cizgi(ctx, [[r.minX + 6, orijin[1]], xSon], alfaRenk(C.mürekkep, 0.35), 1.4, { kesik: [4, 4] });
    cizgi(ctx, [[orijin[0], orijin[1] + 10], ySon], alfaRenk(C.mürekkep, 0.35), 1.4, { kesik: [4, 4] });
    metin(ctx, "*x*", xSon[0], orijin[1] - 6, "bottomTrailing", C.ikincil, orta);
    metin(ctx, "*y*", orijin[0] + 6, ySon[1], "topLeading", C.ikincil, orta);

    // Başlangıç / bitiş çizgisi.
    cizgi(ctx, [[orijin[0], orijin[1] - seritGen * 0.55], [orijin[0], orijin[1] + seritGen * 0.55]], "#FFFFFF", 3);
    metin(ctx, "O (0; 0)", orijin[0], orijin[1] + seritGen * 0.72, "top", C.mürekkep, kalin);

    // 200 m işareti.
    const p200 = nokta(200), [x200, y200] = pt(p200.x, p200.y);
    metin(ctx, `200${" "}m`, x200, y200 - seritGen * 0.68, "bottom", C.ikincil, orta);

    // Koşulan yay.
    if (d.mesafe > 0.5) {
      const nk = [], adim = Math.max(8, Math.trunc(d.mesafe / 3));
      for (let k = 0; k <= adim; k++) { const p = nokta((d.mesafe * k) / adim); nk.push(pt(p.x, p.y)); }
      cizgi(ctx, nk, C.ivme, 4.2, { uc: "round", birlesim: "round" });
    }

    // Yer değiştirme vektörü.
    const kosucuPt = pt(d.konum.x, d.konum.y);
    if (d.yerDegistirme > 2) vektor(ctx, orijin, kosucuPt, C.konum, 3.8);

    const bakis = d.mesafe > 150 && d.mesafe < 350 ? -1 : 1;
    kosucu(ctx, { ayakX: kosucuPt[0], zeminY: kosucuPt[1] + 4, boy: 30, bakis, adimFazi: d.mesafe * 0.35, forma: C.konum });

    if (d.bitis > 0.05) {
      katman(ctx, yumusat(d.bitis), () => {
        const [mx, my] = pt(50, R);
        metin(ctx, "Tam tur: Δx = 0", mx, my, "center", C.dogru, kalin);
      });
    }
  });
}

function grafik(ctx, kart, d, kurulum) {
  katman(ctx, kurulum, () => {
    kagitKarti(ctx, kart, 12);
    metin(ctx, "— Yol", kart.minX + 14, kart.minY + 10, "topLeading", C.ivme, kalin);
    metin(ctx, "— |Δx|", kart.maxX - 14, kart.minY + 10, "topTrailing", C.konum, kalin);
    const plot = dik(kart.minX + 52, kart.minY + 42, Math.max(kart.w - 118, 20), Math.max(kart.h - 74, 20));
    const harf = harita(plot, [0, 54], [0, 440]), p = harf.nokta;
    eksenOku(ctx, [plot.minX, plot.maxY], [plot.maxX, plot.maxY], C.mürekkep, 2);
    eksenOku(ctx, [plot.minX, plot.maxY], [plot.minX, plot.minY], C.mürekkep, 2);
    metin(ctx, "*t* (s)", plot.maxX + 8, plot.maxY, "leading", C.mürekkep, orta);
    for (const y of [200, 400]) metin(ctx, sayi(y, 0), plot.minX - 6, harf.ekranY(y), "trailing", C.ikincil, orta);
    for (const t of [25, 50]) metin(ctx, sayi(t, 0), harf.ekranX(t), plot.maxY + 4, "top", C.ikincil, orta);
    if (d.mesafe > 0.5) {
      cizgi(ctx, [p(0, 0), p(d.zaman, d.mesafe)], C.ivme, 3.5, { uc: "round" });
      let [ux, uy] = p(d.zaman, d.mesafe); daire(ctx, ux, uy, 5, C.ivme);
      const nk = [], adim = Math.max(8, Math.trunc(d.mesafe / 4));
      for (let k = 0; k <= adim; k++) { const s = (d.mesafe * k) / adim; nk.push(p(s / SURAT, yerDegistirmeBuyuklugu(s))); }
      cizgi(ctx, nk, C.konum, 3.5, { uc: "round" });
      [ux, uy] = p(d.zaman, d.yerDegistirme); daire(ctx, ux, uy, 5, C.konum);
    }
  });
}

export const model = { nokta, yerDegistirmeBuyuklugu, durum, DONUS_YARICAPI };
