// `ledAlternating` sahnesi (11. sınıf Elektrik, İndüksiyon akımı; program içi): LED ile alternatif akım. Yalnızca web (Swift karşılığı yok).
// Düzenek: bobinin iki ucuna ters paralel iki LED (A: anot sol uçta, B: anot sağ uçta); çubuk mıknatıs bobinin soluna yaklaşır/uzaklaşır ya da döner.
// Yön kuralları (magnetCoilInduction ile aynı, elle doğrulandı):
//  * Sağa doğru (bobin eksenine paralel) alan; N ucu bobine bakan mıknatıs YAKLAŞIRKEN akı artar → Lenz: bobinin sol ucu N (iter) → akım bobinin içinde sağdan sola,
//    SOL uçtan dış devreye çıkar (sol uç "+"). Dış devrede sol uç → LED-A (anot solda) → sağ uç: LED-A iletir, LED-B tıkalıdır → A yanar.
//  * UZAKLAŞIRKEN akı azalır → bobinin sol ucu S (çeker) → akım sağ uçtan çıkar → LED-B (anot sağda) iletir → B yanar.
//  * Dönen mıknatıs: N ucu ekranda θ açısında (matematik açısı, saat yönünün tersine dönüyor); bobin eksenindeki akı Φ ∝ cosθ (θ = 0: N bobine bakıyor).
//    dΦ/dt = −ω·sinθ; dΦ/dt > 0 (akı artıyor → A yanar) ⇔ sinθ < 0 (N ucu eksenin altından bobine yaklaşıyor).
//    "A-yönlü emk" e = −(ω/ω₀)·sinθ·(N/N₀); e > 0 → A, e < 0 → B. θ ∈ (π, 2π) (N altta, bobine yaklaşıyor): A; θ ∈ (0, π): B.
//  * ε ∝ N·ω (sarım sayısı ve dönme hızı iki katına çıkınca tepe emk 2 katı). LED eşik gerilimi: parlaklık b = sınır((|e| − 0,15)/2): |e| = 1 → 0,43; |e| = 2 → 0,93.
//  * Tek LED: yalnız e > 0 yarım dalgasında iletir (LED bir diyottur: tek yönlü).
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, 2026-12-23); derinlik 2B perspektif çizgileriyle.
import { alfaRenk, sinirla, pencere, yumusat, karistir } from "../anim/cizim.js";
import { TC, saydam, pano, kart, tebesir, tebesirCiz } from "../anim/teknikCizim.js";
import { arka, yazi, tel } from "./_manyetikKuvvet.js";
import { hat, nokta, donenMiknatis, GERILIM } from "./_induksiyon.js";

export const fazlar = [
  { name: "approach", duration: 4.0 },
  { name: "retreat", duration: 4.0 },
  { name: "rotate", duration: 5.5 },
  { name: "fast", duration: 4.5 },
  { name: "turns", duration: 4.5 },
  { name: "single", duration: 5.0 },
];

// ---------- Model (saf işlevler) ----------
export const W0 = (2 * Math.PI) / 2.4;       // temel dönme hızı (rad/s)
export const ESIK = 0.15;
/** Dönen mıknatısta A-yönlü emk (birimsiz): e = −(ω/ω₀)·sinθ·(N/N₀). */
export const emkDonen = (theta, w = W0, Nf = 1) => -(w / W0) * Math.sin(theta) * Nf;
/** LED parlaklığı 0…1: eşik üstü orantılı. */
export const parlaklik = (e) => sinirla((Math.abs(e) - ESIK) / 2);
/** Hangi LED iletir: e > eşik → "A", e < −eşik → "B", yoksa null. Tek LED (ledB yok) ise B hiç yanmaz. */
export function hangiLed(e, ledB = true) { return e > ESIK ? "A" : e < -ESIK && ledB ? "B" : null; }
/** Akı: Φ = cosθ (N bobine bakınca en büyük). */
export const akiDonen = (theta) => Math.cos(theta);

// ---------- Geometri ve renk ----------
const KIRMIZI = TC.kuvvet, YESIL = GERILIM, MAVI = TC.hiz, AKIM = TC.ivme;
const CY = 100;                       // mıknatıs ve bobin ekseni
const BOB_X0 = 322, BOB_X1 = 458, BOB_Y0 = 66, BOB_Y1 = 134;
const RAIL_L = 300, RAIL_R = 482, YA = 215, YB = 290, MX = 390;
const MIKX_DONEN = 190;

/** Evre ilerlemesine göre durum: mıknatıs konumu/açı, emk, sarım sayısı, LED-B var mı. */
export function durum(kare, ortam) {
  const idx = kare.indeks, te = kare.gecen, u = kare.oynayanIlerleme;
  const nesne = { idx, x: 60, theta: Math.PI, e: 0, Nf: 1, w: W0, ledB: true, donuyor: false, te, bGor: 1 };
  const sabitHiz = (a, b, f) => karistir(a, b, f);
  if (idx === 0) {
    const f = sinirla((te - 0.2) / 3.2);
    nesne.x = sabitHiz(70, 250, yumusat(f)); nesne.e = te > 0.4 && te < 3.6 ? 1.3 : 0; nesne.e *= ortam === null && kare.oynayanIlerleme >= 1 ? 0 : 1;
    // hareket bitince (u = 1) hız sıfır: LED söner
    if (u >= 0.999) nesne.e = 0;
  } else if (idx === 1) {
    const f = sinirla((te - 0.2) / 3.2);
    nesne.x = sabitHiz(250, 70, yumusat(f)); nesne.e = te > 0.4 && te < 3.6 ? -1.3 : 0;
    if (u >= 0.999) nesne.e = 0;
  } else {
    nesne.x = MIKX_DONEN; nesne.donuyor = true;
    const w = idx === 3 ? 2 * W0 : W0;
    nesne.w = w; nesne.Nf = idx >= 4 ? 2 : 1;
    if (idx === 4) nesne.Nf = karistir(1, 2, yumusat(pencere(te, 0.2, 1.4)));
    nesne.theta = Math.PI + w * (ortam === null && idx !== 2 ? Math.min(te, fazlar[idx].duration) : te);
    nesne.e = emkDonen(nesne.theta, w, nesne.Nf);
    if (idx === 5) { nesne.ledB = false; nesne.bGor = 1 - pencere(te, 0, 0.8); }
  }
  return nesne;
}

// ---------- Çizim ----------
function bobin(ctx, N) {
  const n = Math.round(N), ry = (BOB_Y1 - BOB_Y0) / 2;
  const yar = (x, a0, a1) => { ctx.beginPath(); ctx.ellipse(x, CY, 10, ry, 0, a0, a1); tebesirCiz(ctx, TC.soluk, 1.4); };
  hat(ctx, [[BOB_X0, BOB_Y0], [BOB_X1, BOB_Y0]], TC.soluk, 1.4); hat(ctx, [[BOB_X0, BOB_Y1], [BOB_X1, BOB_Y1]], TC.soluk, 1.4);
  yar(BOB_X0, Math.PI / 2, 1.5 * Math.PI); yar(BOB_X1, -Math.PI / 2, Math.PI / 2);
  for (let i = 0; i < n; i++) {
    const x = BOB_X0 + 6 + ((BOB_X1 - BOB_X0 - 24) * (n === 1 ? 0 : i)) / Math.max(1, n - 1);
    hat(ctx, [[x, BOB_Y1 - 4], [x + 6, BOB_Y0 + 4]], alfaRenk(TC.cizgi, 0.35), 1.6, [4, 4]);
    hat(ctx, [[x + 6, BOB_Y0 + 4], [x + 12, BOB_Y1 - 4]], TC.cizgi, n > 8 ? 2 : 2.8);
  }
}
/** LED simgesi: üçgen (anot → katot yönünde sivri) + çubuk; yon +1: sağa, −1: sola. */
function led(ctx, cx, cy, yon, renk, parlak) {
  const s = 18;
  if (parlak > 0.02) {
    const r = 26 + 40 * parlak, gr = ctx.createRadialGradient(cx, cy, 4, cx, cy, r);
    gr.addColorStop(0, alfaRenk(renk, 0.75 * parlak)); gr.addColorStop(1, alfaRenk(renk, 0));
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
  }
  ctx.beginPath(); ctx.moveTo(cx - yon * s, cy - s); ctx.lineTo(cx - yon * s, cy + s); ctx.lineTo(cx + yon * s, cy); ctx.closePath();
  ctx.fillStyle = TC.alt; ctx.fill(); ctx.fillStyle = alfaRenk(renk, 0.15 + 0.85 * parlak); ctx.fill(); tebesirCiz(ctx, TC.cizgi, 2.4);
  hat(ctx, [[cx + yon * s, cy - s], [cx + yon * s, cy + s]], TC.cizgi, 3);
  if (parlak > 0.1) for (const dx of [-8, 8]) { const x0 = cx + dx, y0 = cy - s - 6, uz = 8 + 12 * parlak; hat(ctx, [[x0, y0], [x0 + 4, y0 - uz]], renk, 2.6); }
}
/** Kapalı devre boyunca eşit aralıklı akım noktaları. */
function noktalar(ctx, yol, n, hiz, ortam, r) {
  const boylar = yol.slice(1).map((p, i) => Math.hypot(p[0] - yol[i][0], p[1] - yol[i][1])), L = boylar.reduce((t, x) => t + x, 0);
  const ofs = ortam === null ? 0 : ortam * hiz;
  for (let k = 0; k < n; k++) {
    let s = (((ofs + (k * L) / n) % L) + L) % L, i = 0;
    while (i < boylar.length - 1 && s > boylar[i]) { s -= boylar[i]; i++; }
    const f = s / boylar[i];
    nokta(ctx, yol[i][0] + (yol[i + 1][0] - yol[i][0]) * f, yol[i][1] + (yol[i + 1][1] - yol[i][1]) * f, r, AKIM);
  }
}
/** Alt solda akım grafiği: A-yönlü emk e(t); üstte A yanar, altta B yanar. */
function grafik(ctx, d, alfa) {
  saydam(ctx, alfa, () => {
    const x0 = 10, y0 = 190, w = 280, h = 196, ay = y0 + h / 2 + 2;
    pano(ctx, x0, y0, w, h, 10);
    hat(ctx, [[x0 + 8, ay], [x0 + w - 8, ay]], TC.soluk, 1.4);
    yazi(ctx, "A yanar", x0 + 12, y0 + 20, { ag: 700, renk: KIRMIZI });
    yazi(ctx, "B yanar", x0 + 12, y0 + h - 18, { ag: 700, renk: d.ledB ? YESIL : TC.soluk });
    const T = 3.0, gx0 = x0 + 14, gw = w - 28, olc = 28;
    const f = (u) => {
      const e = emkDonen(Math.PI + d.w * u, d.w, d.Nf);
      return { e: d.ledB ? e : Math.max(e, 0), ham: e };
    };
    const yol = (anahtar) => Array.from({ length: 91 }, (_, i) => [gx0 + (gw * i) / 90, ay - olc * f(d.te - T + (T * i) / 90)[anahtar]]);
    ctx.save(); ctx.beginPath(); ctx.rect(x0 + 6, y0 + 36, w - 12, h - 72); ctx.clip();
    if (!d.ledB) hat(ctx, yol("ham"), TC.soluk, 1.6, [5, 5]);
    hat(ctx, yol("e"), AKIM, 3);
    ctx.restore();
    const nowE = f(d.te).e;
    nokta(ctx, gx0 + gw, ay - olc * nowE, 6, nowE >= 0 ? KIRMIZI : YESIL);
  });
}

export function ciz(ctx, w, h, kare, baslangic, ortam) {
  const d = durum(kare, ortam), idx = d.idx;
  ctx.save();
  arka(ctx, w, h, kare, ortam);

  const donuyor = d.donuyor;
  const bA = d.e > 0 ? parlaklik(d.e) : 0;
  const bB = d.ledB && d.e < 0 ? parlaklik(d.e) : 0;
  const N = idx === 4 ? d.Nf * 6 : idx > 4 ? 12 : 6;
  const mx = donuyor ? MIKX_DONEN : d.x, aci = donuyor ? d.theta : 0;

  // mıknatıs (dönerken uçların yolu kesikli)
  if (donuyor) hat(ctx, Array.from({ length: 49 }, (_, i) => [mx + 52 * Math.cos(i * Math.PI / 24), CY + 52 * Math.sin(i * Math.PI / 24)]), alfaRenk(TC.cizgi, 0.3), 1.2, [4, 5]);
  donenMiknatis(ctx, mx, CY, aci, 92, 30);

  // bobin (+ sol uç kutbu)
  bobin(ctx, N);
  if (d.e !== 0 && Math.abs(d.e) > ESIK) {
    const sol = d.e > 0 ? "N" : "S";
    kart(ctx, `bobinin sol ucu ${sol}`, 400, 40, { renk: sol === "N" ? KIRMIZI : MAVI });
  }

  // devre: teller
  tel(ctx, [[BOB_X0, 128], [RAIL_L, 128], [RAIL_L, YA]], 7); tel(ctx, [[BOB_X1, 128], [RAIL_R, 128], [RAIL_R, YA]], 7);
  tel(ctx, [[RAIL_L, YA], [RAIL_R, YA]], 7);
  // LED-B dalı (tek LED evresinde kaybolur); iki dal yalnız raylarla bobine bağlı, aralarında başka bağlantı yok
  const gB = d.ledB ? 1 : d.bGor;
  saydam(ctx, gB, () => tel(ctx, [[RAIL_L, YA], [RAIL_L, YB], [RAIL_R, YB], [RAIL_R, YA]], 7));
  for (const [x, y] of [[RAIL_L, YA], [RAIL_R, YA], [RAIL_L, YB], [RAIL_R, YB]]) { if (y === YB && !d.ledB && d.bGor < 0.05) continue; nokta(ctx, x, y, 5); }

  // akım noktaları (LED'lerin altında)
  if (bA > 0.02) noktalar(ctx, [[BOB_X0, 128], [RAIL_L, 128], [RAIL_L, YA], [RAIL_R, YA], [RAIL_R, 128], [BOB_X1, 128]], Math.round(3 + 6 * bA), 70, ortam, 4.5);
  if (bB > 0.02) noktalar(ctx, [[BOB_X1, 128], [RAIL_R, 128], [RAIL_R, YB], [RAIL_L, YB], [RAIL_L, 128], [BOB_X0, 128]], Math.round(3 + 6 * bB), 70, ortam, 4.5);

  // LED'ler
  led(ctx, MX, YA, 1, KIRMIZI, bA);
  saydam(ctx, gB, () => led(ctx, MX, YB, -1, YESIL, bB));
  yazi(ctx, "LED-A", RAIL_R + 12, YA, { ag: 700, renk: KIRMIZI });
  saydam(ctx, gB, () => yazi(ctx, "LED-B", RAIL_R + 12, YB, { ag: 700, renk: YESIL }));

  // sol alt: dönen mıknatıs evrelerinde grafik
  if (donuyor) grafik(ctx, d, idx === 2 && ortam !== null ? yumusat(pencere(kare.gecen, 0, 0.5)) : 1);

  // etiketler
  const u = kare.oynayanIlerleme, gec = ortam === null ? 1 : pencere(u, 0.15, 0.4) * (1 - pencere(u, 0.92, 1));
  if (idx === 0) kart(ctx, "akı artıyor → LED-A", 150, 190, { a: gec, renk: KIRMIZI });
  if (idx === 1) kart(ctx, "akı azalıyor → LED-B", 150, 190, { a: gec, renk: YESIL });
  if (idx === 2) kart(ctx, "sırayla yanıp söner", 150, 166, { a: pencere(u, 0.1, 0.3), renk: AKIM });
  if (idx === 3) kart(ctx, "hızlı: daha sık, daha parlak", 150, 166, { a: pencere(u, 0.1, 0.3), renk: AKIM });
  if (idx === 4) kart(ctx, "daha çok sarım: daha parlak", 150, 166, { a: pencere(u, 0.1, 0.3), renk: AKIM });
  if (idx === 5) kart(ctx, "LED tek yönlü iletir", 150, 166, { a: pencere(u, 0.2, 0.45), renk: KIRMIZI });
  ctx.restore();
}
