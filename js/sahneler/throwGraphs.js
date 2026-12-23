// Üç atış sayfasının ortak çizimi (11. sınıf, Serbest Düşme; web'e özel, 2026-12-23): `throwDown`, `throwUp`, `throwFromHeight`.
// Top, silik yörüngesi ve hız, konum, ivme grafikleri eş zamanlı çizilir. Aşağı yön +, konum atıldığı noktadan.
import { sayiTR, nicelikTR } from "../anim/cizim.js";
import { TC, tebesirCiz, tebesir, zemin, kalem, ok, top, etiket, olcuDusey, yaz, saydam, evre, akici, karistir, alfaRenk } from "../anim/teknikCizim.js";

// ---------- Fizik ----------
export const G = 10, ARALIK = 0.5;
/** v0: aşağı + (m/s); H: atıldığı noktanın yerden yüksekliği (m). */
export const ATIS = {
  asagi: { no: "1", v0: 10, H: 40, renk: TC.hiz },
  yukari: { no: "2", v0: -20, H: 0, renk: TC.konum },
  kule: { no: "3", v0: -10, H: 40, renk: TC.cizgi },
};
export const hiz = (a, t) => a.v0 + G * t;
export const yer = (a, t) => a.v0 * t + 0.5 * G * t * t;
/** Yere varış: H = v0·t + ½·g·t². */
export const sure = (a) => (-a.v0 + Math.sqrt(a.v0 * a.v0 + 2 * G * a.H)) / G;

// ---------- Yerleşim (585×395) ----------
const T_MAX = 4, YER_Y = 354, PX = 6.7, HIZ_PX = 1.25, BEKLE = 1.5, DONUS = 0.3;
const K1 = { x: 200, y: 12, w: 183, h: 182 }, K2 = { x: 390, y: 12, w: 183, h: 182 }, K3 = { x: 200, y: 201, w: 183, h: 182 }, K4 = { x: 390, y: 201, w: 183, h: 182 };
const TAM = { x: 200, y: 12, w: 373, h: 371 };
const ara = (a, b, t) => ({ x: karistir(a.x, b.x, t), y: karistir(a.y, b.y, t), w: karistir(a.w, b.w, t), h: karistir(a.h, b.h, t) });
const GRAFIK = {
  v: { ad: "*v* (m/s)", f: hiz, alt: -20, ust: 30, adim: 10, yazili: [-20, 0, 20], renk: TC.hiz },
  y: { ad: "*y* (m)", f: yer, alt: -20, ust: 40, adim: 20, yazili: [-20, 0, 20, 40], renk: TC.konum },
  a: { ad: "*a* (m/s²)", f: () => G, alt: 0, ust: 15, adim: 5, yazili: [0, 10], renk: TC.ivme },
};

function kart(ctx, k) {
  ctx.fillStyle = alfaRenk(TC.kart, 0.72); ctx.fillRect(k.x, k.y, k.w, k.h);
  ctx.beginPath(); ctx.rect(k.x, k.y, k.w, k.h); tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.45), 1);
}
function eksenler(ctx, k, o, hepsi) {
  kart(ctx, k);
  const x0 = k.x + 48, x1 = k.x + k.w - 20, y1 = k.y + 40, y0 = k.y + k.h - 34;
  const px = (t) => x0 + (x1 - x0) * t / T_MAX, py = (v) => y0 + (y1 - y0) * (v - o.alt) / (o.ust - o.alt);
  for (let v = o.alt; v <= o.ust + 1e-9; v += o.adim) if (v) kalem(ctx, [[x0, py(v)], [x1, py(v)]], alfaRenk(TC.cizgi, 0.2), 1);
  for (let t = 1; t <= T_MAX; t++) { kalem(ctx, [[px(t), y0], [px(t), y1]], alfaRenk(TC.cizgi, 0.2), 1); yaz(ctx, String(t), px(t), y0 + 18, { renk: TC.soluk, capa: "center" }); }
  ok(ctx, x0, y0, x0, y1 - 12, TC.cizgi, 2); ok(ctx, x0, py(0), x1 + 14, py(0), TC.cizgi, 2);
  for (let v = o.alt; v <= o.ust + 1e-9; v += o.adim) if (hepsi || o.yazili.includes(v)) yaz(ctx, sayiTR(v, 0).replace("-", "−"), x0 - 7, py(v), { renk: TC.cizgi, capa: "trailing" });
  yaz(ctx, o.ad, x0 + 10, k.y + 15, { ag: 700, renk: o.renk });
  yaz(ctx, hepsi ? "*t* (s)" : "*t*", x1 + (hepsi ? 16 : 13), py(0) - 14, { ag: 700, renk: TC.cizgi, capa: "trailing" });
  return { px, py };
}
function egri(ctx, { px, py }, a, o, son, renk, kal = 3) {
  const n = Math.max(2, Math.ceil(son * 16)), nk = [];
  for (let i = 0; i <= n; i++) nk.push([px(son * i / n), py(o.f(a, son * i / n))]);
  kalem(ctx, nk, renk, kal);
}
function grafik(ctx, tur, k, a, cizim, simdi) {
  const o = GRAFIK[tur], e = eksenler(ctx, k, o, false);
  if (cizim > 0) egri(ctx, e, a, o, cizim, o.renk);
  if (simdi != null) {
    const x = e.px(simdi), y = e.py(o.f(a, simdi));
    kalem(ctx, [[x, e.py(0)], [x, y]], alfaRenk(TC.cizgi, 0.8), 1.3, { kesik: [4, 4] });
    ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fillStyle = tebesir(ctx, TC.cisim, "yazi"); ctx.fill();
  }
}

function zeminCizgisi(ctx) {
  kalem(ctx, [[12, YER_Y + 10], [188, YER_Y + 10]], TC.cizgi, 1.8);
  for (let x = 20; x < 188; x += 10) kalem(ctx, [[x, YER_Y + 10], [x - 7, YER_Y + 18]], alfaRenk(TC.cizgi, 0.6), 1);
}
function hizOku(ctx, x, y, v, kal) { ok(ctx, x, y, x, y + v * HIZ_PX, TC.hiz, kal); }

/** Sol sütun: ölçekli çizim. Yukarı atılanda iniş yanda gösterilir. */
function hareket(ctx, a, an, izler) {
  zeminCizgisi(ctx);
  const cikis = a.v0 < 0 ? -a.v0 / G : 0, X = 92, X2 = a.v0 < 0 ? 128 : X, T = sure(a);
  const ey = (t) => YER_Y - (a.H - yer(a, t)) * PX, ex = (t) => karistir(X, X2, cikis ? akici((t - cikis + DONUS) / (2 * DONUS)) : 0); // tepede yumuşak dönüş
  if (a.H) {
    const u = YER_Y - a.H * PX + 10;
    ctx.save(); ctx.beginPath(); ctx.rect(14, u, 50, YER_Y + 10 - u); ctx.fillStyle = alfaRenk(TC.kart, 0.6); ctx.fill(); tebesirCiz(ctx, TC.cizgi, 1.8); ctx.clip();
    for (let y = u; y < YER_Y + 60; y += 13) kalem(ctx, [[14, y], [64, y - 50]], alfaRenk(TC.cizgi, 0.22), 1);
    ctx.restore(); etiket(ctx, nicelikTR(a.H, "m", 0), 39, (u + YER_Y) / 2, TC.konum);
  } else {
    const tepe = YER_Y - 20 * PX;
    saydam(ctx, evre(izler, cikis - 0.3, cikis - 0.05), () => { olcuDusey(ctx, 46, tepe, YER_Y, TC.konum); etiket(ctx, nicelikTR(20, "m", 0), 40, (tepe + YER_Y) / 2, TC.konum); });
  }
  // silik yörünge: gidilecek yol ince kesikli, topun geçtiği yol daha belirgin
  const yol = (son) => { const n = Math.max(2, Math.ceil(son * 20)); return Array.from({ length: n + 1 }, (_, i) => [ex(son * i / n), ey(son * i / n)]); };
  kalem(ctx, yol(T), alfaRenk(TC.cizgi, 0.32), 1.3, { kesik: [4, 5] });
  if (an > 0.02) kalem(ctx, yol(an), alfaRenk(TC.cizgi, 0.6), 2);
  for (let t = 0; t <= Math.min(izler, T) + 1e-9; t += ARALIK) if (Math.abs(t - an) > 0.04) saydam(ctx, 0.75, () => {
    top(ctx, ex(t), ey(t), 7, 0); hizOku(ctx, ex(t) + (t < cikis ? -16 : 17), ey(t), hiz(a, t), 2);
  });
  const x = ex(an), y = ey(an), v = hiz(a, an);
  top(ctx, x, y, 9, 1); hizOku(ctx, x + (an < cikis ? -16 : 17), y, v, 3.2);
  const oy = Math.min(y, YER_Y - 26); ok(ctx, 164, oy - 14, 164, oy + 24, TC.ivme, 3.4); yaz(ctx, "*g*", 173, oy + 2, { ag: 700, renk: TC.ivme });
  if (cikis) saydam(ctx, evre(izler, cikis - 0.15, cikis - 0.02), () => yaz(ctx, "*v* = 0", (X + X2) / 2, ey(cikis) - 21, { ag: 700, renk: TC.hiz, capa: "center" }));
}

const FORMUL = {
  asagi: ["*v* = 10 + 10·*t*", "*y* = 10·*t* + 5·*t*²"],
  yukari: ["*v* = −20 + 10·*t*", "*y* = −20·*t* + 5·*t*²"],
  kule: ["*v* = −10 + 10·*t*", "*y* = −10·*t* + 5·*t*²"],
};

// Sayfaların evreleri: [başlangıç anı, bitiş anı] arası oynar; "tekrar" evresinde bütün hareket yinelenir.
const EVRE = { throwDown: { kur: null, hareket: [0, 2], alan: "alan" }, throwUp: { kur: null, cikis: [0, 2], inis: [2, 4], simetri: "tekrar" },
  throwFromHeight: { kur: null, donus: [0, 2], dusus: [2, 4], uclu: "uclu" } };
const ATISI = { throwDown: "asagi", throwUp: "yukari", throwFromHeight: "kule" };

export const cizici = (sahne) => (ctx, w, h, kare, baslangic, ortam) => {
  const faz = kare.faz, sn = kare.gecen, ad = ATISI[sahne], a = ATIS[ad], T = sure(a), e = EVRE[sahne][faz], kurulum = faz === "kur";
  zemin(ctx, w, h, kurulum ? Math.min(sn / 1.2, 1) : 1);
  if (e === "uclu") return karsilastir(ctx, sn);
  let an = 0, cizim = 0, akan = false;
  if (Array.isArray(e)) { an = cizim = Math.min(e[0] + Math.max(sn - 0.4, 0), e[1]); akan = true; }
  else if (e) { cizim = T; an = T; if (ortam != null) { const q = Math.max(sn - 1, 0) % (T + BEKLE); an = sn < 1 ? T : Math.min(q, T); akan = sn >= 1 && q < T; } }
  saydam(ctx, kurulum ? akici((sn - 0.5) / 0.9) : 1, () => {
    hareket(ctx, a, an, cizim || -1);
    if (e === "alan") return alan(ctx, a, sn, akan ? an : null);
    grafik(ctx, "v", K1, a, cizim, akan ? an : null); grafik(ctx, "y", K2, a, cizim, akan ? an : null); grafik(ctx, "a", K3, a, cizim, akan ? an : null);
    kart(ctx, K4);
    const orta = K4.x + K4.w / 2, yazi = (l) => l.forEach(([m, renk], i) => yaz(ctx, m, orta, K4.y + 38 + i * 53, { ag: 700, renk, capa: "center" }));
    if (kurulum) yaz(ctx, "aşağı yön +", orta, K4.y + K4.h / 2, { ag: 700, renk: TC.cizgi, capa: "center" });
    else if (faz === "simetri") yazi([["çıkış 2\u202fs, iniş 2\u202fs", TC.cizgi], ["1. s: *v* = −10", TC.hiz], ["3. s: *v* = +10", TC.hiz]]);
    else yazi([[FORMUL[ad][0], TC.hiz], [FORMUL[ad][1], TC.konum], ["*a* = *g*", TC.ivme]]);
    if (faz === "simetri") { // aynı yükseklikte iki an: 1. ve 3. saniye
      const y = YER_Y - (a.H - yer(a, 1)) * PX, q = evre(sn, 0.2, 0.9), nb = 0.5 + 0.5 * Math.sin(sn * 4);
      kalem(ctx, [[92, y], [128, y]], TC.hiz, 1.8, { oran: q, kesik: [4, 3] });
      for (const x of [92, 128]) { ctx.beginPath(); ctx.arc(x, y, 11 + (ortam != null ? 1.5 * nb : 0), 0, 7 * q); tebesirCiz(ctx, TC.hiz, 2); }
    }
  });
};

/** Hız–zaman grafiği büyür: eğim ivme, altındaki alan alınan yol. */
function alan(ctx, a, sn, simdi) {
  const o = GRAFIK.v, T = sure(a), e = eksenler(ctx, ara(K1, TAM, evre(sn, 0, 0.8)), o, sn > 0.6), q = evre(sn, 1, 2.2);
  if (q > 0) {
    ctx.save(); ctx.beginPath(); ctx.moveTo(e.px(0), e.py(0)); ctx.lineTo(e.px(0), e.py(a.v0)); ctx.lineTo(e.px(T * q), e.py(hiz(a, T * q))); ctx.lineTo(e.px(T * q), e.py(0)); ctx.closePath();
    ctx.fillStyle = alfaRenk(TC.konum, 0.14); ctx.fill(); ctx.clip();
    for (let x = e.px(0) - 260; x < e.px(T); x += 11) kalem(ctx, [[x, e.py(0)], [x + 260, e.py(0) - 260]], alfaRenk(TC.konum, 0.35), 1);
    ctx.restore();
  }
  egri(ctx, e, a, o, T, o.renk, 3.6);
  saydam(ctx, evre(sn, 2, 2.6), () => { etiket(ctx, "alan = 40\u202fm", e.px(1.05), e.py(7), TC.konum); });
  kalem(ctx, [[e.px(1), e.py(20)], [e.px(2), e.py(20)], [e.px(2), e.py(30)]], TC.ivme, 2.6, { oran: evre(sn, 2.6, 3.3) });
  saydam(ctx, evre(sn, 3, 3.5), () => { etiket(ctx, "eğim = *g*", e.px(2.95), e.py(25), TC.ivme); });
  if (simdi != null) { ctx.beginPath(); ctx.arc(e.px(simdi), e.py(hiz(a, simdi)), 6.5, 0, 7); ctx.fillStyle = tebesir(ctx, TC.cisim, "yazi"); ctx.fill(); }
}

/** Son adım: üç hız–zaman doğrusu aynı eksenlerde, paralel. */
function karsilastir(ctx, sn) {
  const liste = [ATIS.asagi, ATIS.yukari, ATIS.kule];
  zeminCizgisi(ctx);
  liste.forEach((a, i) => saydam(ctx, evre(sn, 0.2 + i * 0.25, 0.8 + i * 0.25), () => {
    const x = 32 + i * 60, T = sure(a), ey = (t) => YER_Y - (a.H - yer(a, t)) * PX;
    for (let t = 0; t <= T + 1e-9; t += ARALIK) top(ctx, x + (t > -a.v0 / G && a.v0 < 0 ? 14 : 0), ey(t), 5.5, 0);
    hizOku(ctx, x - 13, ey(0), a.v0, 2.8);
    yaz(ctx, a.no, x + 4, 24, { ag: 700, boyut: 22, renk: a.renk, capa: "center" });
    ok(ctx, x + 30, 190, x + 30, 228, TC.ivme, 3.2);
  }));
  const o = GRAFIK.v, e = eksenler(ctx, ara(K1, TAM, evre(sn, 0, 0.8)), o, sn > 0.6);
  liste.forEach((a, i) => {
    const T = sure(a), son = T * evre(sn, 0.9 + i * 0.3, 2 + i * 0.3);
    if (son > 0) egri(ctx, e, a, o, son, a.renk, 3.6);
    saydam(ctx, evre(sn, 1.9 + i * 0.3, 2.3 + i * 0.3), () => {
      const t = i === 0 ? 1.55 : i === 1 ? 3.6 : 3.35; etiket(ctx, a.no, e.px(t) - 18, e.py(hiz(a, t)) - 10, a.renk);
    });
    // 1 s'de 10 m/s: aynı eğim üçgeni
    const t0 = i === 0 ? 0.4 : i === 1 ? 2.3 : 1.7;
    kalem(ctx, [[e.px(t0), e.py(hiz(a, t0))], [e.px(t0 + 1), e.py(hiz(a, t0))], [e.px(t0 + 1), e.py(hiz(a, t0 + 1))]], TC.ivme, 2.4, { oran: evre(sn, 2.8, 3.8) });
  });
  saydam(ctx, evre(sn, 3.4, 4), () => etiket(ctx, "eğim = *g* = " + nicelikTR(G, "m/s²", 0), e.px(2.45), e.py(-15), TC.ivme));
}
