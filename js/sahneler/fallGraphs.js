// `fallGraphs` sahnesi (11. sınıf, Serbest Düşme): düşen top + hız–zaman, konum–zaman, ivme–zaman grafikleri.
// Teknik çizim (blueprint) stilinin pilotu (öğretmen isteği, 2026-12-23): etkin grafik her zaman büyük, son adımda
// üç grafik eşit büyüklükte ve düşüşle eş zamanlı akar.
import { sayiTR, nicelikTR } from "../anim/cizim.js";
import { TC, tebesirCiz, zemin, kalem, ok, top, etiket, olcuDusey, yaz, saydam, evre, akici, karistir, alfaRenk, olc } from "../anim/teknikCizim.js";

// ---------- Fizik ----------
export const G = 10, SURE = 3, ARALIK = 0.5;
export const hiz = (t) => G * t;
export const dusulen = (t) => 0.5 * G * t * t;
const YOL = dusulen(SURE), SON_HIZ = hiz(SURE);
const ANLAR = Array.from({ length: SURE / ARALIK + 1 }, (_, i) => i * ARALIK);

const GRAFIK = {
  v: { ad: "*v* (m/s)", f: hiz, ust: SON_HIZ, adim: 10, renk: TC.hiz },
  y: { ad: "*y* (m)", f: dusulen, ust: YOL, adim: 15, renk: TC.konum },
  a: { ad: "*a* (m/s²)", f: () => G, ust: 15, adim: 5, enSon: G, renk: TC.ivme },
};

// ---------- Yerleşim (585×395) ----------
const KUTU = {
  tam: { x: 200, y: 12, w: 373, h: 371 },
  ustSol: { x: 200, y: 12, w: 183, h: 128 }, ustSag: { x: 390, y: 12, w: 183, h: 128 }, altGenis: { x: 200, y: 148, w: 373, h: 235 },
  k1: { x: 200, y: 12, w: 183, h: 182 }, k2: { x: 390, y: 12, w: 183, h: 182 },
  k3: { x: 200, y: 201, w: 183, h: 182 }, k4: { x: 390, y: 201, w: 183, h: 182 },
};
const ara = (a, b, t) => ({ x: karistir(a.x, b.x, t), y: karistir(a.y, b.y, t), w: karistir(a.w, b.w, t), h: karistir(a.h, b.h, t) });
const TOP_X = 92, UST_Y = 52, ALT_Y = 354, metreY = (m) => UST_Y + (ALT_Y - UST_Y) * m / YOL;
const HIZ_OLCEK = 1.5; // px / (m/s)

function kartZemini(ctx, k) {
  ctx.fillStyle = alfaRenk(TC.kart, 0.72); ctx.fillRect(k.x, k.y, k.w, k.h);
  ctx.beginPath(); ctx.rect(k.x, k.y, k.w, k.h); tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.45), 1);
}

/** Tek grafik. cizim: eğrinin çizildiği son an; simdi: izleyen nokta (yoksa null); eksen: eksenlerin çizilme oranı. */
function grafik(ctx, tur, k, { cizim = 0, simdi = null, eksen = 1, ek = null }) {
  const o = GRAFIK[tur], genis = k.w > 280, uzun = k.h > 160;
  kartZemini(ctx, k);
  const x0 = k.x + 44, x1 = k.x + k.w - (genis ? 24 : 18), y1 = k.y + 40, y0 = k.y + k.h - 32;
  const px = (t) => x0 + (x1 - x0) * t / SURE, py = (v) => y0 + (y1 - y0) * v / o.ust;
  const tikler = [];
  for (let v = o.adim; v <= (o.enSon ?? o.ust) + 1e-9; v += o.adim) tikler.push(v);
  for (const v of tikler) kalem(ctx, [[x0, py(v)], [x1, py(v)]], alfaRenk(TC.cizgi, 0.2), 1, { oran: eksen });
  for (let t = 1; t <= SURE; t++) kalem(ctx, [[px(t), y0], [px(t), y1]], alfaRenk(TC.cizgi, 0.2), 1, { oran: eksen });
  ek?.alt?.(px, py, y0);
  if (eksen > 0.02) {
    ok(ctx, x0, y0, x0, karistir(y0, y1 - 12, eksen), TC.cizgi, 2);
    ok(ctx, x0, y0, karistir(x0, x1 + 13, eksen), y0, TC.cizgi, 2);
  }
  saydam(ctx, evre(eksen, 0.6, 1), () => {
    yaz(ctx, o.ad, x0 + 10, k.y + 15, { ag: 700, renk: o.renk });
    const seyrek = (y0 - y1) / tikler.length < 23;
    for (const v of tikler) if (!seyrek || v === tikler.at(-1)) yaz(ctx, sayiTR(v, 0), x0 - 7, py(v), { renk: TC.cizgi, capa: "trailing" });
    yaz(ctx, "0", x0 - 7, y0, { renk: TC.cizgi, capa: "trailing" });
    for (let t = 1; t <= SURE; t++) if (genis || t < SURE) yaz(ctx, sayiTR(t, 0), px(t), y0 + 17, { renk: TC.soluk, capa: "center" });
    yaz(ctx, genis ? "*t* (s)" : "*t*", x1 + (genis ? 16 : 10), genis ? y0 - 16 : y0 + 17, { ag: 700, renk: TC.cizgi, capa: genis ? "trailing" : "center" });
  });
  if (cizim > 0) {
    const n = tur === "y" ? Math.max(2, Math.ceil(cizim * 24)) : 1, nk = [];
    for (let i = 0; i <= n; i++) { const t = cizim * i / n; nk.push([px(t), py(o.f(t))]); }
    kalem(ctx, nk, o.renk, uzun ? 3.6 : 3);
    for (const t of ANLAR) if (t <= cizim + 1e-9) {
      const b = akici((cizim - t) / 0.12 + (t === 0 || cizim >= SURE ? 1 : 0));
      ctx.beginPath(); ctx.arc(px(t), py(o.f(t)), (genis ? 5 : 3.6) * b, 0, 7); ctx.fillStyle = TC.alt; ctx.fill();
      tebesirCiz(ctx, o.renk, 2);
    }
  }
  ek?.ust?.(px, py, y0);
  if (simdi != null) {
    kalem(ctx, [[px(simdi), y0], [px(simdi), py(o.f(simdi))]], alfaRenk(TC.cizgi, 0.8), 1.3, { kesik: [4, 4] });
    ctx.beginPath(); ctx.arc(px(simdi), py(o.f(simdi)), 6.5, 0, 7); ctx.fillStyle = TC.cisim; ctx.fill();
  }
}

/** Sol sütun: ölçekli düşüş çizimi. an: topun zamanı; izler: görüntülerin göründüğü son an. */
function dusus(ctx, { an, izler, acilis, yolOku, ivmeOku, hizGoster }) {
  const cx = 58;
  kalem(ctx, [[cx, UST_Y], [cx, ALT_Y]], TC.cizgi, 1.8, { oran: evre(acilis, 0.1, 0.7) });
  for (let m = 0; m <= YOL; m += 5) {
    const ana = m % 15 === 0;
    kalem(ctx, [[cx - (ana ? 9 : 5), metreY(m)], [cx, metreY(m)]], TC.cizgi, ana ? 1.8 : 1.1, { oran: evre(acilis, 0.1 + 0.5 * m / YOL, 0.4 + 0.5 * m / YOL) });
  }
  saydam(ctx, evre(acilis, 0.6, 1), () => {
    yaz(ctx, "*y* (m)", 14, 24, { ag: 700, renk: TC.konum });
    for (let m = 0; m <= YOL; m += 15) yaz(ctx, sayiTR(m, 0), cx - 13, metreY(m), { renk: TC.cizgi, capa: "trailing" });
    kalem(ctx, [[TOP_X, UST_Y - 14], [TOP_X, ALT_Y + 14]], alfaRenk(TC.cizgi, 0.45), 1, { kesik: [12, 4, 2, 4] });
    // Zemin: taranmış teknik resim çizgisi
    const yer = ALT_Y + 12;
    kalem(ctx, [[cx, yer], [186, yer]], TC.cizgi, 1.8);
    for (let x = cx + 6; x < 186; x += 10) kalem(ctx, [[x, yer], [x - 7, yer + 8]], alfaRenk(TC.cizgi, 0.6), 1);
  });
  for (const t of ANLAR) if (t <= izler + 1e-9 && Math.abs(t - an) > 0.04) {
    saydam(ctx, 0.75, () => {
      top(ctx, TOP_X, metreY(dusulen(t)), 7.5, 0);
      if (hizGoster && t > 0) ok(ctx, TOP_X + 18, metreY(dusulen(t)) - hiz(t) * HIZ_OLCEK, TOP_X + 18, metreY(dusulen(t)), TC.hiz, 2);
    });
  }
  const y = metreY(dusulen(an));
  saydam(ctx, evre(acilis, 0.5, 0.9), () => top(ctx, TOP_X, y, 9, 1));
  if (hizGoster && an > 0) ok(ctx, TOP_X + 18, y - hiz(an) * HIZ_OLCEK, TOP_X + 18, y, TC.hiz, 3.2);
  saydam(ctx, evre(ivmeOku, 0, 1), () => {
    const oy = Math.min(Math.max(y, UST_Y + 20), ALT_Y - 14);
    ok(ctx, 138, oy - 20, 138, oy + 22, TC.ivme, 3.4); yaz(ctx, "*g*", 150, oy, { ag: 700, renk: TC.ivme });
  });
  if (yolOku > 0) {
    olcuDusey(ctx, 144, UST_Y, ALT_Y, TC.konum, yolOku);
    saydam(ctx, evre(yolOku, 0.5, 1), () => etiket(ctx, nicelikTR(YOL, "m", 0), 156, (UST_Y + ALT_Y) / 2, TC.konum));
  }
}

/** Ardışık 1 s'lerde alınan yollar (5, 15, 25 m). n: o ana kadar geçen süre. */
function yollar(ctx, n, a) {
  saydam(ctx, a, () => {
    for (let t = 0; t < SURE; t++) {
      const g = evre(n, t + 0.75, t + 1.1); if (!(g > 0)) continue;
      const y0 = metreY(dusulen(t)), y1 = metreY(dusulen(t + 1));
      olcuDusey(ctx, 134, y0, y1, TC.konum, g, 5);
      saydam(ctx, g, () => yaz(ctx, nicelikTR(dusulen(t + 1) - dusulen(t), "m", 0), 142, (y0 + y1) / 2, { ag: 700, renk: TC.konum }));
    }
  });
}

function formuller(ctx, k, satirlar) {
  kartZemini(ctx, k);
  const adim = k.h / (satirlar.length + 0.4);
  satirlar.forEach(([metin, renk, a], i) => saydam(ctx, a, () =>
    yaz(ctx, metin, k.x + k.w / 2, k.y + adim * (i + 0.7), { ag: 700, renk, capa: "center" })));
}

export function ciz(ctx, w, h, kare, baslangic, ortam) {
  const sn = (ad) => (!kare.basladi(ad) ? 0 : kare.faz === ad ? kare.gecen : 1e6);
  const kurulum = Math.min(sn("setup") / 1.4, 1), acilis = kare.basladi("drop") ? 1 : kurulum;
  const birak = sn("drop"), egimS = sn("slope"), alanS = sn("area"), konumS = sn("position"), ivmeS = sn("acceleration");
  const p = evre(konumS, 0, 1), q = evre(ivmeS, 0, 1);

  // Topun zamanı: her düşüş gerçek zamanlı; konum ve ivme adımında yeniden bırakılır, son adımda akış döner.
  let an = Math.min(birak, SURE), akan = kare.faz === "drop" && birak < SURE;
  const konumAn = Math.min(Math.max(konumS - 1.2, 0), SURE), ivmeAn = Math.min(Math.max(ivmeS - 1, 0), SURE);
  if (kare.faz === "position") { an = p < 0.5 ? SURE : konumAn; akan = konumS > 1.2 && konumS < 1.2 + SURE; }
  if (kare.basladi("acceleration")) {
    an = q < 0.5 ? SURE : ivmeAn; akan = ivmeS > 1 && ivmeS < 1 + SURE;
    if (ortam != null && ivmeS >= 2 + SURE) { // yinelenen eş zamanlı akış: 3 s düşüş + 1,5 s bekleme
      const u = (ivmeS - 2 - SURE) % (SURE + 1.5); an = Math.min(u, SURE); akan = u < SURE;
    }
  }
  const simdi = akan ? an : null;

  zemin(ctx, w, h, acilis);
  dusus(ctx, {
    an, izler: birak > 0 ? Math.min(birak, SURE) : -1, acilis, hizGoster: kare.basladi("drop"),
    yolOku: Math.min(Math.max((alanS - 2.6) / 0.9, 0), 1) * (1 - evre(konumS, 0, 0.6)), ivmeOku: ivmeS > 0 ? Math.min(ivmeS / 0.8, 1) : 0,
  });

  if (konumS > 0) yollar(ctx, konumAn, 1 - evre(ivmeS, 0, 0.5));

  const vKutu = kare.basladi("acceleration") ? ara(KUTU.ustSol, KUTU.k1, q) : ara(KUTU.tam, KUTU.ustSol, p);
  if (kare.basladi("position")) {
    formuller(ctx, ara(KUTU.ustSag, KUTU.k4, q), [
      ["*v* = *g*·*t*", TC.hiz, evre(konumS, 0.7, 1.2)],
      ["*y* = ½·*g*·*t*²", TC.konum, evre(konumS, 1.2, 2)],
      ...(ivmeS > 0 ? [["*a* = *g*", TC.ivme, evre(ivmeS, 1, 1.6)]] : []),
    ]);
    saydam(ctx, evre(konumS, 0.5, 1.1), () => grafik(ctx, "y", ara(KUTU.altGenis, KUTU.k2, q), {
      cizim: kare.basladi("acceleration") ? SURE : konumAn, simdi, eksen: evre(konumS, 0.4, 1.2),
    }));
  }
  if (ivmeS > 0) saydam(ctx, evre(ivmeS, 0.5, 1), () => grafik(ctx, "a", KUTU.k3, { cizim: ivmeAn, simdi, eksen: evre(ivmeS, 0.4, 1) }));

  const detay = 1 - evre(konumS, 0, 0.4), alanT = Math.min(Math.max(alanS - 0.2, 0), 2.2) / 2.2 * SURE;
  grafik(ctx, "v", vKutu, {
    cizim: Math.min(birak, SURE), simdi, eksen: evre(acilis, 0.2, 1),
    ek: {
      alt(px, py, y0) {
        if (!(alanT > 0)) return;
        ctx.save(); ctx.beginPath(); ctx.moveTo(px(0), y0); ctx.lineTo(px(alanT), py(hiz(alanT))); ctx.lineTo(px(alanT), y0); ctx.closePath();
        ctx.fillStyle = alfaRenk(TC.konum, 0.16); ctx.fill(); ctx.clip();
        ctx.beginPath(); // tarama çizgileri
        const yuk = y0 - py(SON_HIZ);
        for (let x = px(0) - yuk; x < px(SURE); x += 11) { ctx.moveTo(x, y0); ctx.lineTo(x + yuk, y0 - yuk); }
        tebesirCiz(ctx, alfaRenk(TC.konum, 0.42), 1); ctx.restore();
      },
      ust(px, py, y0) {
        saydam(ctx, detay, () => {
          kalem(ctx, [[px(1), py(10)], [px(2), py(10)], [px(2), py(20)]], TC.ivme, 2.6, { oran: evre(egimS, 0, 1.2) });
          saydam(ctx, evre(egimS, 1, 1.5), () => {
            etiket(ctx, nicelikTR(1, "s", 0), px(1.5), py(10) + 16, TC.ivme);
            etiket(ctx, nicelikTR(10, "m/s", 0), px(2) + 12, py(15), TC.ivme, "leading");
          });
          saydam(ctx, evre(egimS, 1.7, 2.4), () => {
            yaz(ctx, "eğim = *g*", px(0) + 14, py(28), { ag: 700, renk: TC.ivme });
            yaz(ctx, "= " + nicelikTR(G, "m/s²", 0), px(0) + 14, py(28) + 25, { ag: 700, renk: TC.ivme });
          });
        });
        const dar = p > 0.5;
        saydam(ctx, evre(alanS, 2, 2.6) * Math.abs(1 - 2 * p), () => etiket(ctx, nicelikTR(YOL, "m", 0), px(dar ? 2.2 : 2.3), y0 - (dar ? 15 : 45), TC.konum));
      },
    },
  });
}
