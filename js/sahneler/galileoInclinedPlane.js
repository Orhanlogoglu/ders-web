// `galileoInclinedPlane` sahnesi (9. sınıf Fizik Bilimi: "Galileo: gözlem, deney ve ölçüm"; program içi, hesap yok).
// Yalnızca web. Evreler: teleskopla gözlem (Ay'daki dağlar, Jüpiter ve dört uydusu) → top eğik düzlemde iner →
// eşit zaman aralıklarında (1, 2, 3, 4 birim) topun yeri işaretlenir: yol zamanla hızlanarak artar, aralıklardaki yollar 1 : 3 : 5 : 7 →
// "gözlem + deney + ölçüm + matematik". Model: sabit ivmeli hareket, yol = 30·τ² px (τ: birim zaman). Teleskop, Ay, Jüpiter, eğik düzlem ve top
// 3B laboratuvarda (elektrik3d.js `prizma`, enerji3d.js); etiketler, işaretler ve kutu 2B üst katmanda. WebGL yoksa 2B yedek.
// Her şey evre ilerlemesinin saf işlevidir (deterministik); sürekli titreşim yoktur.
import { yazi, yaziGenisligi, yumusat, pencere, yuvarlakDikdortgen, alfaRenk } from "../anim/cizim.js";
import { tema } from "../anim/enerjiTema.js";
import { prizma } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/enerji3d.js";

export const fazlar = [
  { name: "scope", duration: 3.0 },
  { name: "roll", duration: 3.0 },
  { name: "measure", duration: 3.5 },
  { name: "result", duration: 3.0 },
];

// Eğik düzlem: tepe A, 480 px yatay, 170 px düşey; yüzeyde birim vektörler.
const AX = 50, AY = 185, RUN = 480, DROP = 170, ZEMIN = AY + DROP;
const LEN = Math.hypot(RUN, DROP);
const CT = RUN / LEN, ST = DROP / LEN;      // yüzey boyunca birim vektör (aşağı-sağ)
const NX = ST, NY = -CT;                    // yüzeyden dışa (yukarı) birim normal
const R_TOP = 12, K = 30;                   // top yarıçapı; yol = K·τ²
const INK = tema.yazi, IKINCIL = tema.ikincil, MAVI = tema.soguk, KIRMIZI = tema.sicak;
const hex = (c) => "#" + c.toString(16).padStart(6, "0");

/** τ birim zamanda alınan yol (px), durgun başlangıç, sabit ivme (saf): 30·τ². τ=1,2,3,4 → 30, 120, 270, 480. */
export const yol = (tau) => K * tau * tau;
/** k. eşit zaman aralığında (k = 1, 2, …) alınan yol, ilk aralığın katı olarak (saf): 1, 3, 5, 7. */
export const aralikOrani = (k) => (yol(k) - yol(k - 1)) / yol(1);
/** Yol s iken top merkezinin ekran konumu (saf): yüzeyde s kadar iner, yarıçap kadar dışarıdadır. */
export const topKonum = (s) => [AX + s * CT + R_TOP * NX, AY + s * ST + R_TOP * NY];
const yuzey = (s, d = 0) => [AX + s * CT + d * NX, AY + s * ST + d * NY];

/** Evre ilerlemelerinden top yolu ve işaret sayısı (saf). */
export function durum(kare) {
  const roll = kare.ilerleme("roll"), ms = kare.ilerleme("measure");
  const tauR = 4 * pencere(roll, 0.15, 1), tauM = 4 * pencere(ms, 0.05, 1);
  const tau = kare.indeks >= 2 ? tauM : tauR;
  return { scope: kare.ilerleme("scope"), roll, ms, res: kare.ilerleme("result"), tau, s: yol(tau), idx: kare.indeks };
}

function cisimler(ctx, o, lab) {
  const boyutlu = lab?.ciz(ctx, g => {
    if(o.rampa) {
      for(let i=0;i<4;i++) g.boru(56,AY+10+i*4,450-i*25,AY+10+i*4+(394-i*25)*DROP/RUN,29,.9,0xb88760,o.rampa*.7);
      for(const x of [67,179,291,403]) g.top(x,342,30,4,g.koyu,o.rampa,.72);
    }
    for (const q of o) {
      if (q.t === "p") prizma(g, q.x ?? 0, q.y ?? 0, q.pts, q.d, q.c, { a: q.a, ad: q.ad, parlak: q.p ?? .3 });
      else g.top(q.x, q.y, 0, q.r, q.c, q.a, q.p ?? .3);
    }
  });
  if (boyutlu) return;
  for (const q of o) {
    ctx.save(); ctx.globalAlpha = q.a; ctx.fillStyle = hex(q.c); ctx.strokeStyle = "rgba(40,50,60,0.45)"; ctx.lineWidth = 1.2;
    if (q.t === "p") { ctx.beginPath(); q.pts.forEach(([u, v], i) => (i ? ctx.lineTo((q.x ?? 0) + u, (q.y ?? 0) + v) : ctx.moveTo((q.x ?? 0) + u, (q.y ?? 0) + v))); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    else { ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); }
    ctx.restore();
  }
}

/** Başlangıç (x0,y0), bitiş (x1,y1) ve kalınlık w ile ince dörtgenin köşeleri (3B prizma için). */
function sapKose(x0, y0, x1, y1, w) {
  const l = Math.hypot(x1 - x0, y1 - y0), px = -(y1 - y0) / l * w / 2, py = (x1 - x0) / l * w / 2;
  return [[x0 + px, y0 + py], [x1 + px, y1 + py], [x1 - px, y1 - py], [x0 - px, y0 - py]];
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare), o = [];
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, tema.ust); bg.addColorStop(1, tema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

  // ---- 1) gözlem şeridi: teleskop, Ay, Jüpiter ----
  const strip = 1 - yumusat(pencere(d.roll, 0, 0.25));
  const aT = yumusat(pencere(d.scope, 0, 0.3)) * strip;
  const aA = yumusat(pencere(d.scope, 0.2, 0.5)) * strip;
  const aJ = yumusat(pencere(d.scope, 0.5, 0.8)) * strip;
  const aU = yumusat(pencere(d.scope, 0.75, 1)) * strip;
  const MX = 250, MY = 98, MR = 30, JX = 440, JY = 100, JR = 25;
  if (aT > 0.01) { // eğik tüp ve ayaklık (teleskop Ay'a doğru bakar)
    const tp = sapKose(62, 152, 146, 112, 16), cx = 104, cy = 132;
    o.push({ t: "p", x: cx, y: cy, pts: tp.map(([u, v]) => [u - cx, v - cy]), d: 16, c: 0x5E7386, a: aT, ad: "galTup" });
    const ok = sapKose(136, 117, 152, 109, 22), ox = 144, oy = 113;
    o.push({ t: "p", x: ox, y: oy, pts: ok.map(([u, v]) => [u - ox, v - oy]), d: 22, c: 0x2F3E4D, a: aT, ad: "galMerc" });
    for (const [x0, x1, ad] of [[104, 80, "galB1"], [104, 124, "galB2"]]) {
      const b = sapKose(x0, 142, x1, 176, 6), bx = (x0 + x1) / 2, by = 159;
      o.push({ t: "p", x: bx, y: by, pts: b.map(([u, v]) => [u - bx, v - by]), d: 8, c: 0x8D6E4A, a: aT, ad });
    }
  }
  if (aA > 0.01) o.push({ t: "t", x: MX, y: MY, r: MR, c: 0xCFCBC2, a: aA, p: .15 });
  if (aJ > 0.01) o.push({ t: "t", x: JX, y: JY, r: JR, c: 0xD9A877, a: aJ, p: .2 });
  const UYDU = [[-68, "#34455B"], [-45, "#34455B"], [44, "#34455B"], [70, "#34455B"]];
  if (aU > 0.01) for (const [dx] of UYDU) o.push({ t: "t", x: JX + dx, y: JY, r: 4.5, c: 0xF7F3E6, a: aU, p: .2 });

  // ---- 2) eğik düzlem ve top ----
  const ra = yumusat(pencere(d.roll, 0, 0.25));
  o.rampa=ra;
  if (ra > 0.01) {
    o.push({ t: "p", x: 0, y: 0, pts: [[AX, ZEMIN], [AX, AY], [AX + RUN, ZEMIN]], d: 56, c: 0xD1B488, a: ra, ad: "galDuzlem", p: .2 });
    const [bx, by] = topKonum(d.s);
    o.push({ t: "t", x: bx, y: by, r: R_TOP, c: 0xb47354, a: ra, p: .96 });
  }
  cisimler(ctx, o, lab);

  // ---- 2B üst katman: gözlem etiketleri ve ayrıntılar ----
  if (aA > 0.01) { // Ay: kraterler ve dağ simgeleri
    ctx.save(); ctx.globalAlpha = aA;
    for (const [dx, dy, r] of [[-10, -9, 6], [11, -4, 4.5], [-3, 11, 5]]) { ctx.beginPath(); ctx.arc(MX + dx, MY + dy, r, 0, 2 * Math.PI); ctx.fillStyle = "rgba(90,95,105,0.5)"; ctx.fill(); }
    ctx.fillStyle = "rgba(70,78,90,0.75)";
    for (const dx of [-18, 2]) { ctx.beginPath(); ctx.moveTo(MX + dx, MY + 22); ctx.lineTo(MX + dx + 7, MY + 11); ctx.lineTo(MX + dx + 14, MY + 22); ctx.closePath(); ctx.fill(); }
    ctx.restore();
    ctx.save(); ctx.globalAlpha = aT * 0.8; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.moveTo(154, 108); ctx.lineTo(MX - MR - 8, MY + 4); ctx.strokeStyle = IKINCIL; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    ctx.save(); ctx.globalAlpha = aA; yazi(ctx, "Ay'daki dağlar", MX, 160, { boyut: 20, kalin: true, renk: INK, hiza: "center" }); ctx.restore();
  }
  if (aJ > 0.01) {
    ctx.save(); ctx.globalAlpha = aJ;
    for (const dy of [-8, 7]) { ctx.beginPath(); ctx.moveTo(JX - JR * 0.93, JY + dy); ctx.lineTo(JX + JR * 0.93, JY + dy); ctx.strokeStyle = "rgba(150,100,60,0.55)"; ctx.lineWidth = 3; ctx.stroke(); }
    yazi(ctx, "Jüpiter'in dört uydusu", JX, 160, { boyut: 20, kalin: true, renk: INK, hiza: "center" });
    ctx.restore();
  }
  if (aT > 0.01) { ctx.save(); ctx.globalAlpha = aT; yazi(ctx, "Teleskop", 92, 196, { boyut: 20, kalin: true, renk: INK, hiza: "center" }); ctx.restore(); }

  // ---- eğik düzlem etiketleri ve ölçüm işaretleri ----
  if (ra > 0.01) {
    ctx.save(); ctx.globalAlpha = ra;
    yazi(ctx, "Eğik düzlem", 170, 318, { boyut: 20, kalin: true, renk: "#5B4630", hiza: "center" });
    ctx.restore();
  }
  const tauM = d.idx >= 3 ? 4 : d.idx === 2 ? d.tau : 0;
  if (tauM > 0 || d.idx >= 3) {
    const okuA = 1; // sayılar sonuç evresinde de kalır
    // yol parçaları (kalın çubuklar, ardışık renk)
    for (let k = 1; k <= 4; k++) {
      const s0 = yol(k - 1), s1 = Math.min(yol(k), Math.min(d.s, yol(4)));
      if (s1 <= s0 + 0.5) continue;
      const [x0, y0] = yuzey(s0, -5), [x1, y1] = yuzey(s1, -5);
      ctx.save(); ctx.globalAlpha = okuA; ctx.lineCap = "butt"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.strokeStyle = k % 2 ? "#C0504A" : "#8E5E9E"; ctx.stroke(); ctx.restore();
    }
    // işaretler (zaman) ve aralık yolları (oran)
    for (let k = 1; k <= 4; k++) {
      if (d.s < yol(k) - 0.01 && d.idx < 3) continue;
      const [x0, y0] = yuzey(yol(k), 0), [x1, y1] = yuzey(yol(k), 22);
      ctx.save(); ctx.globalAlpha = okuA; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.strokeStyle = MAVI; ctx.lineWidth = 3; ctx.stroke();
      yazi(ctx, String(k), x1 + 6, y1 - 2, { boyut: 22, kalin: true, renk: MAVI, hiza: "center" });
      ctx.restore();
      const sm = (yol(k - 1) + yol(k)) / 2, [lx, ly] = yuzey(sm, -30);
      ctx.save(); ctx.globalAlpha = okuA; yazi(ctx, String(2 * k - 1), lx, ly + 7, { boyut: 22, kalin: true, renk: k % 2 ? "#A03A34" : "#6E3F80", hiza: "center" }); ctx.restore();
    }
    if (d.idx === 2) { // açıklama
      const a = yumusat(pencere(d.ms, 0, 0.2));
      ctx.save(); ctx.globalAlpha = a;
      yazi(ctx, "Mavi sayı: geçen zaman (birim)", w / 2, 92, { boyut: 20, kalin: true, renk: MAVI, hiza: "center" });
      yazi(ctx, "Kırmızı-mor sayı: o aralıktaki yol", w / 2, 124, { boyut: 20, kalin: true, renk: "#8E4A4F", hiza: "center" });
      ctx.restore();
    }
  }

  // ---- sonuç kutusu ----
  if (d.idx >= 3) {
    const a = yumusat(pencere(d.res, 0, 0.5));
    const adlar = ["Gözlem", "Deney", "Ölçüm", "Matematik"], renk = [MAVI, KIRMIZI, "#287568", "#66538E"];
    const gen = adlar.map((s) => yaziGenisligi(ctx, s, 20, true) + 26), art = 26;
    const top = gen.reduce((s, v) => s + v, 0) + art * 3, x0 = (w - top) / 2;
    ctx.save(); ctx.globalAlpha = a;
    let x = x0;
    adlar.forEach((s, i) => {
      yuvarlakDikdortgen(ctx, x, 78, gen[i], 44, 10); ctx.fillStyle = alfaRenk(renk[i], 0.16); ctx.fill(); ctx.strokeStyle = renk[i]; ctx.lineWidth = 2.5; ctx.stroke();
      yazi(ctx, s, x + gen[i] / 2, 107, { boyut: 20, kalin: true, renk: renk[i], hiza: "center" });
      x += gen[i];
      if (i < 3) { yazi(ctx, "+", x + art / 2, 108, { boyut: 24, kalin: true, renk: INK, hiza: "center" }); x += art; }
    });
    ctx.restore();
  }

  // ---- başlık ve altyazı ----
  yazi(ctx, "Galileo: eğik düzlemde ölçüm", w / 2, 34, { boyut: 24, kalin: true, renk: INK, hiza: "center" });
  const alt = [
    "Teleskopla gözlem: Ay'ın dağları, Jüpiter'in uyduları",
    "Top eğik düzlemde inerken hızlanır",
    "Eşit zaman aralıklarında yollar 1 : 3 : 5 : 7",
    "Galileo'nun çalışma biçimi",
  ][Math.min(d.idx, 3)];
  yazi(ctx, alt, w / 2, 378, { boyut: 20, kalin: true, renk: IKINCIL, hiza: "center" });
  ctx.restore();
}
