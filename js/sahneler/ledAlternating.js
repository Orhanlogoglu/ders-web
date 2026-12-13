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
// Görünüş (Enerji ünitesi stili): çubuk mıknatıs, makara gövdesi ve sarmal tel, devre telleri, düğüm noktaları ve LED gövdeleri
//   (sembol biçiminde üçgen + katot çubuğu; yanınca ışır) 3B laboratuvarda (elektrik3d.js); LED parıltısı ve ışık okları, akım
//   noktaları, N/S harfleri, grafik ve yazılar 2B. WebGL yoksa 2B.
import { yazi as yaziHam, alfaRenk, etiket as etiketHam, yuvarlakDikdortgen, sinirla, pencere, yumusat, karistir } from "../anim/cizim.js";
import { etema, R3, donukKutu, sarmal, kablo, prizma } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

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
const KIRMIZI = etema.kuvvet, YESIL = "#1F8A4C", MAVI = etema.guney, AKIM = etema.akim, INK = etema.yazi;
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...s });
const etiket = (ctx, m, x, y, s = {}) => etiketHam(ctx, m, x, y, { renk: INK, ...s });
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
function cubuk(ctx, cx, cy, aci, alfa = 1, boyutlu = false) {
  ctx.save(); ctx.globalAlpha *= alfa; ctx.translate(cx, cy); ctx.rotate(-aci);       // aci: N ucu yönü (matematik, saat yönünün tersi)
  const L = 46, H = 15;
  if (!boyutlu) {
    ctx.fillStyle = KIRMIZI; ctx.fillRect(0, -H, L, 2 * H); ctx.fillStyle = MAVI; ctx.fillRect(-L, -H, L, 2 * H);
    ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.strokeRect(-L, -H, 2 * L, 2 * H);
  }
  ctx.restore();
  yazi(ctx, "N", cx + Math.cos(aci) * 24, cy - Math.sin(aci) * 24, { boyut: 20, kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF" });
  yazi(ctx, "S", cx - Math.cos(aci) * 24, cy + Math.sin(aci) * 24, { boyut: 20, kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF" });
}
function bobin(ctx, N) {
  ctx.fillStyle = "#F4F6F8"; ctx.fillRect(BOB_X0, BOB_Y0, BOB_X1 - BOB_X0, BOB_Y1 - BOB_Y0); ctx.lineWidth = 2; ctx.strokeStyle = "#9AA2AB"; ctx.strokeRect(BOB_X0, BOB_Y0, BOB_X1 - BOB_X0, BOB_Y1 - BOB_Y0);
  const n = Math.round(N);
  ctx.lineWidth = 3.5; ctx.strokeStyle = AKIM; ctx.lineCap = "round";
  for (let i = 0; i < n; i++) { const x = BOB_X0 + 6 + ((BOB_X1 - BOB_X0 - 24) * (n === 1 ? 0 : i)) / Math.max(1, n - 1); ctx.beginPath(); ctx.moveTo(x, BOB_Y0 + 4); ctx.lineTo(x + 12, BOB_Y1 - 4); ctx.stroke(); }
}
/** LED simgesi: üçgen (anot → katot yönünde sivri) + çubuk; yon +1: sağa, −1: sola. */
function led(ctx, cx, cy, yon, renk, parlak, ad, boyutlu = false) {
  const s = 18;
  if (boyutlu) { ledIsik(ctx, cx, cy, s, renk, parlak); return; }
  ctx.save();
  if (parlak > 0.02) { ctx.shadowColor = renk; ctx.shadowBlur = 8 + 40 * parlak; }
  ctx.beginPath();
  ctx.moveTo(cx - yon * s, cy - s); ctx.lineTo(cx - yon * s, cy + s); ctx.lineTo(cx + yon * s, cy); ctx.closePath();
  ctx.fillStyle = parlak > 0.02 ? karisimRenk("#F1F3F5", renk, 0.25 + 0.75 * parlak) : "#F1F3F5"; ctx.fill();
  ctx.restore();
  ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.lineJoin = "round";
  ctx.beginPath(); ctx.moveTo(cx - yon * s, cy - s); ctx.lineTo(cx - yon * s, cy + s); ctx.lineTo(cx + yon * s, cy); ctx.closePath(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx + yon * s, cy - s); ctx.lineTo(cx + yon * s, cy + s); ctx.stroke();
  ledIsik(ctx, cx, cy, s, renk, parlak);
}
/** LED'in ışık okları (2B, gövdenin üstünde). */
function ledIsik(ctx, cx, cy, s, renk, parlak) {
  if (parlak > 0.1) {                             // ışık okları
    ctx.strokeStyle = renk; ctx.lineWidth = 3; ctx.lineCap = "round";
    for (const dx of [-8, 8]) { const x0 = cx + dx, y0 = cy - s - 6, uz = 8 + 12 * parlak; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + 4, y0 - uz); ctx.stroke(); }
  }
}
function karisimRenk(a, b, t) {
  const p = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
  const A = p(a), B = p(b);
  return `rgb(${Math.round(karistir(A[0], B[0], t))},${Math.round(karistir(A[1], B[1], t))},${Math.round(karistir(A[2], B[2], t))})`;
}
function tel(ctx, pts, lw = 4, renk = INK) {
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) ctx.lineTo(p[0], p[1]);
  ctx.lineWidth = lw; ctx.strokeStyle = renk; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke();
}
function noktalar(ctx, pts, n, hiz, ortam, r) {
  const seg = []; let L = 0;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
  const ofs = ortam === null ? 0 : ortam * hiz;
  ctx.fillStyle = AKIM;
  for (let k = 0; k < n; k++) {
    let s = (((ofs + (k * L) / n) % L) + L) % L, i = 0;
    while (i < seg.length - 1 && s > seg[i]) { s -= seg[i]; i++; }
    const f = s / seg[i];
    ctx.beginPath(); ctx.arc(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f, r, 0, 7); ctx.fill();
  }
}

/** Alt solda akım grafiği: A-yönlü emk e(t); üstte A yanar (kırmızı), altta B yanar (yeşil). */
function grafik(ctx, d, ortam, alfa) {
  if (!(alfa > 0.01)) return;
  ctx.save(); ctx.globalAlpha *= alfa;
  const x0 = 10, y0 = 190, w = 280, h = 196, ay = y0 + h / 2 + 2;
  yuvarlakDikdortgen(ctx, x0, y0, w, h, 10); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = etema.kalin; ctx.stroke();
  ctx.strokeStyle = alfaRenk(etema.ikincil, 0.45); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x0 + 8, ay); ctx.lineTo(x0 + w - 8, ay); ctx.stroke();
  yazi(ctx, "A yanar", x0 + 12, y0 + 20, { boyut: 20, kalin: true, renk: KIRMIZI, taban: "middle" });
  yazi(ctx, "B yanar", x0 + 12, y0 + h - 18, { boyut: 20, kalin: true, renk: d.ledB ? YESIL : "#9AA2AB", taban: "middle" });
  const T = 3.0, gx0 = x0 + 14, gw = w - 28, olc = 28;
  const f = (u) => {
    const th = Math.PI + d.w * u;
    let e = emkDonen(th, d.w, d.Nf);
    if (!d.ledB) return { e: Math.max(e, 0), ham: e };
    return { e, ham: e };
  };
  const cizYol = (anahtar, renk, kalin, kesik) => {
    ctx.beginPath(); ctx.setLineDash(kesik ? [5, 5] : []);
    for (let i = 0; i <= 90; i++) { const uu = d.te - T + (T * i) / 90, y = ay - olc * f(uu)[anahtar], x = gx0 + (gw * i) / 90; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.lineWidth = kalin; ctx.strokeStyle = renk; ctx.stroke(); ctx.setLineDash([]);
  };
  ctx.save(); ctx.beginPath(); ctx.rect(x0 + 6, y0 + 36, w - 12, h - 72); ctx.clip();
  if (!d.ledB) cizYol("ham", "#B9BFC6", 2, true);
  cizYol("e", AKIM, 3.5, false);
  ctx.restore();
  const nowE = f(d.te).e;
  ctx.beginPath(); ctx.arc(gx0 + gw, ay - olc * nowE, 6, 0, 7); ctx.fillStyle = nowE >= 0 ? KIRMIZI : YESIL; ctx.fill();
  ctx.restore();
}

// ---------- 3B ----------
const tamRenk = (a, b, t) => [16, 8, 0].reduce((r, k) => r | (Math.round(karistir((a >> k) & 255, (b >> k) & 255, t)) << k), 0);
/** LED gövdesi: sembol biçiminde saydamımsı üçgen (anot → katot sivri) ve katot çubuğu; parlak → ışıma. */
function led3(g, cx, cy, yon, renk, parlak, a) {
  const s = 18;
  const govde = prizma(g, cx, cy, [[-yon * s, -s], [-yon * s, s], [yon * s, 0]], 14, tamRenk(0xf1f3f5, renk, 0.3 + 0.7 * parlak), { a: a * (.88 + .12 * parlak), z: 2, parlak: .9, ad: yon > 0 ? "ledSag" : "ledSol" });
  if (govde && parlak > 0.02) govde.material.emissive.set(renk).multiplyScalar(.75 * parlak);
  g.kutu(cx + yon * s, cy, 2, 4, 2 * s + 2, 16, 0x3c4656, a, .5);
}
function cisimler3(g, d, N, bA, bB, mx, aci) {
  // mıknatıs (ekran düzleminde döner)
  const c = Math.cos(aci), s = Math.sin(aci);
  donukKutu(g, mx + c * 23, CY - s * 23, 46, 30, 26, -aci, R3.kuzey, { parlak: .3 });
  donukKutu(g, mx - c * 23, CY + s * 23, 46, 30, 26, -aci, R3.guney, { parlak: .3 });
  // makara gövdesi ve sarımlar
  g.sil((BOB_X0 + BOB_X1) / 2, CY, 0, 26, BOB_X1 - BOB_X0, 0xe9edf0, 1, .3).rotation.z = Math.PI / 2;
  for (const x of [BOB_X0, BOB_X1]) g.sil(x, CY, 0, 34, 4, 0xd5dbe0, 1, .3).rotation.z = Math.PI / 2;
  const n = Math.round(N);
  sarmal(g, BOB_X0 + 8, BOB_X1 - 8, CY, 30, n, { tel: n > 8 ? 2 : 2.6, kayma: .25 });
  // devre telleri ve düğümler
  const bGor = d.ledB ? 1 : d.bGor;
  kablo(g, [[BOB_X0 + 8, 128], [RAIL_L, 128], [RAIL_L, YA], [RAIL_R, YA], [RAIL_R, 128], [BOB_X1 - 8, 128]]);
  kablo(g, [[RAIL_L, YA], [RAIL_L, YB], [RAIL_R, YB], [RAIL_R, YA]], { a: bGor });
  for (const [x, y] of [[RAIL_L, YA], [RAIL_R, YA]]) g.top(x, y, 0, 4.6, R3.koyu, 1, .5);
  for (const [x, y] of [[RAIL_L, YB], [RAIL_R, YB]]) g.top(x, y, 0, 4.6, R3.koyu, bGor, .5);
  led3(g, MX, YA, 1, 0xd83a3a, bA, 1);
  led3(g, MX, YB, -1, 0x22a659, bB, bGor);
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare, ortam), idx = d.idx;
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  ctx.setLineDash([]);

  const donuyor = d.donuyor;
  const bA = d.e > 0 ? parlaklik(d.e) : 0;
  const bB = d.ledB && d.e < 0 ? parlaklik(d.e) : 0;
  const A = bA > 0 ? 1 : 0, B = bB > 0 ? 1 : 0;
  const N = idx === 4 ? d.Nf * 6 : idx > 4 ? 12 : 6;
  const mx = donuyor ? MIKX_DONEN : d.x, aci = donuyor ? d.theta : 0;

  // 3B: LED parıltısı gövdenin arkasında
  if (lab) for (const [y, renk, b, a] of [[YA, KIRMIZI, bA, 1], [YB, YESIL, bB, d.ledB ? 1 : d.bGor]]) {
    if (!(b > 0.02)) continue;
    const r = 26 + 40 * b, gr = ctx.createRadialGradient(MX, y, 4, MX, y, r);
    gr.addColorStop(0, alfaRenk(renk, 0.55 * b * a)); gr.addColorStop(1, alfaRenk(renk, 0));
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(MX, y, r, 0, 7); ctx.fill();
  }
  const boyutlu = lab?.ciz(ctx, g => cisimler3(g, d, N, bA, bB, mx, aci));

  // mıknatıs
  cubuk(ctx, mx, CY, aci, 1, boyutlu);

  // bobin (+ sol uç kutbu)
  if (!boyutlu) bobin(ctx, N);
  if (d.e !== 0 && Math.abs(d.e) > ESIK) {
    const sol = d.e > 0 ? "N" : "S";
    etiket(ctx, `bobinin sol ucu ${sol}`, 400, 40, { renk: sol === "N" ? KIRMIZI : MAVI, sinirW: w });
  }

  // devre: teller
  if (!boyutlu) {
    tel(ctx, [[BOB_X0, 128], [RAIL_L, 128], [RAIL_L, YA]]); tel(ctx, [[BOB_X1, 128], [RAIL_R, 128], [RAIL_R, YA]]);
    tel(ctx, [[RAIL_L, YA], [RAIL_R, YA]]);
    // LED-B dalı (tek LED evresinde kaybolur); iki dal yalnız raylarla bobine bağlı, aralarında başka bağlantı yok
    ctx.save(); ctx.globalAlpha *= d.ledB ? 1 : d.bGor;
    tel(ctx, [[RAIL_L, YA], [RAIL_L, YB], [RAIL_R, YB], [RAIL_R, YA]]);
    ctx.restore();
    for (const [x, y] of [[RAIL_L, YA], [RAIL_R, YA], [RAIL_L, YB], [RAIL_R, YB]]) { if (y === YB && !d.ledB && d.bGor < 0.05) continue; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fillStyle = INK; ctx.fill(); }
  }

  // LED'ler
  led(ctx, MX, YA, 1, KIRMIZI, bA, "A", boyutlu);
  ctx.save(); ctx.globalAlpha *= d.ledB ? 1 : d.bGor; led(ctx, MX, YB, -1, YESIL, bB, "B", boyutlu); ctx.restore();
  yazi(ctx, "LED-A", RAIL_R + 12, YA, { boyut: 20, kalin: true, renk: KIRMIZI, taban: "middle" });
  ctx.save(); ctx.globalAlpha *= d.ledB ? 1 : d.bGor; yazi(ctx, "LED-B", RAIL_R + 12, YB, { boyut: 20, kalin: true, renk: YESIL, taban: "middle" }); ctx.restore();

  // akım noktaları
  if (bA > 0.02) noktalar(ctx, [[BOB_X0, 128], [RAIL_L, 128], [RAIL_L, YA], [RAIL_R, YA], [RAIL_R, 128], [BOB_X1, 128]], Math.round(3 + 6 * bA), 70, ortam, 4);
  if (bB > 0.02) noktalar(ctx, [[BOB_X1, 128], [RAIL_R, 128], [RAIL_R, YB], [RAIL_L, YB], [RAIL_L, 128], [BOB_X0, 128]], Math.round(3 + 6 * bB), 70, ortam, 4);

  // sağ alt: durum özeti (dönen mıknatıs evrelerinde grafik)
  grafik(ctx, d, ortam, donuyor ? 1 : 0);

  // etiketler
  if (idx === 0) etiket(ctx, "akı artıyor → LED-A", 150, 190, { opaklik: pencere(kare.oynayanIlerleme, 0.15, 0.4) * (1 - pencere(kare.oynayanIlerleme, 0.92, 1)), renk: KIRMIZI, sinirW: w });
  if (idx === 1) etiket(ctx, "akı azalıyor → LED-B", 150, 190, { opaklik: pencere(kare.oynayanIlerleme, 0.15, 0.4) * (1 - pencere(kare.oynayanIlerleme, 0.92, 1)), renk: YESIL, sinirW: w });
  if (idx === 2) etiket(ctx, "sırayla yanıp söner", 150, 166, { opaklik: pencere(kare.oynayanIlerleme, 0.1, 0.3), sinirW: w, renk: AKIM });
  if (idx === 3) etiket(ctx, "hızlı: daha sık, daha parlak", 150, 166, { opaklik: pencere(kare.oynayanIlerleme, 0.1, 0.3), sinirW: w, renk: AKIM });
  if (idx === 4) etiket(ctx, "daha çok sarım: daha parlak", 150, 166, { opaklik: pencere(kare.oynayanIlerleme, 0.1, 0.3), sinirW: w, renk: AKIM });
  if (idx === 5) etiket(ctx, "LED tek yönlü iletir", 150, 166, { opaklik: pencere(kare.oynayanIlerleme, 0.2, 0.45), sinirW: w, renk: KIRMIZI });
}
