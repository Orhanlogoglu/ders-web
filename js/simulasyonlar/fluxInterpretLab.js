// Akı, akı değişimi, indüksiyon gerilimi ve akım yönünü yorumlama (11. sınıf, İndüksiyon akımı; program içi, nitel + ε = −N·ΔΦ/Δt). Yalnızca web (Swift yok).
// Üç durum, aynı arayüz: (a) mıknatıs bobine girer/çıkar, (b) mıknatıs halkaya yaklaşır/uzaklaşır, (c) çerçeve alan bölgesine girer/çıkar (hız v).
// "Yorumla" kipinde işaret/yön gizlidir: öğrenci önce tahmin eder, sonra "Sonucu göster" ile ekran gösterir. Mevcut magnetCoilLab ve fluxLab'dan ayrıdır.
// Model: Φ (tek sarımdan geçen akı, mWb) ve işaretli ε = −N·ΔΦ/Δt, geriye doğru Δt = 0,2 s pencerede (ekranda ΔΦ ve Δt gösterilir; elle denetlenebilir).
//   (a,b) mıknatıs (N ya da S kutbu bobine bakar) eksen boyunca z konumunda: Φ = ±0,5·B₀·exp(−(z/L)²) mWb, L = 0,08 m (bobin) / 0,10 m (halka); + = sağa (kutbu bobine bakan
//         mıknatıs bobinin solunda). N kutbu yaklaşırken Φ > 0 artar; S kutbu yaklaşırken Φ < 0 (sola) ve büyüklüğü artar. Bobin N sarımlı, halka N = 1.
//   (c)   genişliği 0,30 m, yüksekliği 0,20 m çerçeve, 0,60 m genişliğindeki alan bölgesinden (B, ⊗ ya da ⊙) geçer: Φ = ±B·h·(bölgedeki genişlik); + = sayfaya (⊗). N = 1.
// Yön kuralı (hepsinde): referans akı yönüne doğru bakınca, akı ARTARKEN indüksiyon akımı saat yönünün TERSİNE, AZALIRKEN saat yönüne döner (Lenz). ε < 0 ⇔ ΔΦ > 0.
//   Mıknatıs durumlarında bakış mıknatıs tarafındandır (akı yönü mıknatıstan bobine doğrudur): N yaklaşırken bobinin mıknatısa bakan ucu N olur (iter).
// Sayı örneği (a, varsayılan: N = 200, B₀ = 3, v = 0,5 m/s): Φ₀ = 1,5 mWb; ε en çok 200·1,5·10⁻³·0,5·√(2/e)/0,08 = 1,61 V (magnetCoilLab ile aynı).
//   (c, B = 0,5 T, v = 0,5 m/s): girerken ΔΦ/Δt = B·h·v = 0,05 V → ε = −50 mV; içeride 0; çıkarken +50 mV.
import { yazi as yaziHam, zenginYazi, alfaRenk, nicelikTR, sayiTR, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, R3, miknatis, bobin, kablo } from "../anim/elektrik3d.js";
import { YAZI, sinir, oklu, zemin, etiket, govde, alanIzgarasi, miniGrafik, kadran, gerilimMetni } from "./induksiyonOrtak.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

// ---- Model (saf işlevler) ----
export const DT = 0.2;                                                  // ΔΦ penceresi (s)
export const L_BOBIN = 0.08, L_HALKA = 0.10, Z0 = -0.40, Z_BOBIN = 0, Z_HALKA = -0.05;
export const CER_W = 0.30, CER_H = 0.20, BOLGE = 0.60, XF0 = -0.10, XF1 = BOLGE + CER_W + 0.10;
export const ONCE = 0.6, TUT = 0.8, SONRA = 0.6;
export const VARSAYILAN = { sen: 0, kutup: 0, alanYon: 0, v: 0.5, N: 200, B0: 3, B: 0.5, yorum: 0 };
export const SENARYOLAR = ["mıknatıs–bobin", "mıknatıs–halka", "çerçeve–alan bölgesi"];

export function kur(d) {
  const sen = [0, 1, 2].includes(d.sen) ? d.sen : 0;
  const s = {
    sen, v: sinir(d.v, [0.2, 1], VARSAYILAN.v), N: sen === 0 ? Math.round(sinir(d.N, [50, 500], VARSAYILAN.N)) : 1,
    B0: Math.round(sinir(d.B0, [1, 5], VARSAYILAN.B0)), B: sinir(d.B, [0.2, 1], VARSAYILAN.B),
    sg: d.kutup === 1 ? -1 : 1, sB: d.alanYon === 1 ? -1 : 1, goster: d.yorum === 1,
  };
  s.yol = sen === 2 ? XF1 - XF0 : (sen === 0 ? Z_BOBIN : Z_HALKA) - Z0;
  s.Ta = s.yol / s.v;
  s.T = sen === 2 ? ONCE + s.Ta + SONRA : ONCE + s.Ta + TUT + s.Ta + SONRA;
  return s;
}
/** Konum (m): (a,b) mıknatıs merkezinin z'si; (c) çerçevenin ön kenarının x'i (bölge x = 0…0,60). */
export function konum(s, tt) {
  if (s.sen === 2) return XF0 + s.v * Math.min(Math.max(tt - ONCE, 0), s.Ta);
  const z1 = s.sen === 0 ? Z_BOBIN : Z_HALKA, a = Math.min(Math.max(tt - ONCE, 0), s.Ta);
  if (tt <= ONCE + s.Ta + TUT) return Z0 + s.v * a;
  const b = Math.min(Math.max(tt - ONCE - s.Ta - TUT, 0), s.Ta);
  return z1 - s.v * b;
}
export const hareketli = (s, tt) => (s.sen === 2 ? tt > ONCE && tt < ONCE + s.Ta : (tt > ONCE && tt < ONCE + s.Ta) || (tt > ONCE + s.Ta + TUT && tt < ONCE + 2 * s.Ta + TUT));
/** Çerçevenin bölgedeki genişliği (m). */
export const ortusme = (xf) => Math.max(0, Math.min(xf, BOLGE) - Math.max(xf - CER_W, 0));
/** Tek sarımdan geçen işaretli akı (mWb): (a,b) + sağa; (c) + sayfaya. */
export function aki(s, tt) {
  const p = konum(s, tt);
  if (s.sen === 2) return s.sB * s.B * CER_H * ortusme(p) * 1e3;
  const L = s.sen === 0 ? L_BOBIN : L_HALKA;
  return s.sg * 0.5 * s.B0 * Math.exp(-((p / L) ** 2));
}
/** Anlık nicelikler: Φ, ΔΦ (son DT), ε = −N·ΔΦ/Δt (V), akım yönü (+1 saat yönünün tersi, −1 saat yönü, 0 yok). */
export function anlik(s, tt) {
  const phi = aki(s, tt), dphi = phi - aki(s, Math.max(0, tt - DT));
  const kucuk = Math.abs(dphi) < 1e-4;
  const eps = kucuk ? 0 : (-s.N * dphi * 1e-3) / DT;
  return { phi, dphi: kucuk ? 0 : dphi, eps, yon: kucuk ? 0 : dphi > 0 ? 1 : -1, p: konum(s, tt) };
}
/** Koşu eğrileri (0…tt): Φ(t) ve ε(t); ölçek için tümünün genliği. */
export function egriler(s, tt, n = 140) {
  const phi = [], eps = []; let pm = 1e-9, em = 1e-12;
  for (let k = 0; k <= n; k++) {
    const t = (s.T * k) / n, a = anlik(s, t);
    pm = Math.max(pm, Math.abs(a.phi)); em = Math.max(em, Math.abs(a.eps));
    if (t <= tt) { phi.push([t, a.phi]); eps.push([t, a.eps]); }
  }
  return { phi, eps, pm, em };
}

export const ayarlar = [
  { id: "sen", ad: "Durum", tur: "secim", secenekler: ["mıknatıs–bobin", "mıknatıs–halka", "çerçeve–alan"], varsayilan: 0 },
  { id: "kutup", ad: "Yaklaşan kutup", tur: "secim", secenekler: ["N kutbu", "S kutbu"], varsayilan: 0, gorunurmu: (d) => d.sen !== 2 },
  { id: "alanYon", ad: "Alanın yönü", tur: "secim", secenekler: ["içe (⊗)", "dışa (⊙)"], varsayilan: 0, gorunurmu: (d) => d.sen === 2 },
  { id: "v", ad: "Hız *v*", min: 0.2, max: 1, adim: 0.1, varsayilan: 0.5, birim: "m/s", ondalik: 1 },
  { id: "N", ad: "Bobinin sarım sayısı *N*", min: 50, max: 500, adim: 50, varsayilan: 200, ondalik: 0, gorunurmu: (d) => d.sen === 0 },
  { id: "B0", ad: "Mıknatıs gücü *B*₀", min: 1, max: 5, adim: 1, varsayilan: 3, birim: "birim", ondalik: 0, gorunurmu: (d) => d.sen !== 2 },
  { id: "B", ad: "Manyetik alan *B*", min: 0.2, max: 1, adim: 0.1, varsayilan: 0.5, birim: "T", ondalik: 1, gorunurmu: (d) => d.sen === 2 },
  { id: "yorum", ad: "Yorumla", tur: "secim", secenekler: ["önce tahmin et", "sonucu göster"], varsayilan: 0 },
];
export const zamanli = true;
export const formuller = [
  "Φ = *B*·*A*·cos *θ*   (birim: Wb)",
  "ΔΦ = Φ_son − Φ_ilk",
  "*ε* = −*N*·ΔΦ/Δ*t*",
  "Akı artıyorsa (ΔΦ > 0): *ε* < 0; akım, akıyı azaltacak yönde döner.",
  "Akı yönüne bakınca: akı artarken akım saat yönünün tersi, azalırken saat yönü.",
];

const YON = { 1: "saat yönünün tersi", "-1": "saat yönü", 0: "akım yok" };
function durumOku(deger, t) {
  const s = kur(deger), tt = (t ?? 0) % s.T;
  return { s, tt, a: anlik(s, tt) };
}
export function okumalar(deger, t, durum) {
  const reduced = durum?.azHareket;
  const { s, a } = durumOku(deger, reduced ? 0 : t);
  const aa = reduced ? anlik(s, ONCE + 0.4 * s.Ta) : a;
  const gizli = !s.goster, soru = "?";
  return [
    { ad: "Akı Φ (bir sarımdan)", deger: sayiTR(aa.phi, 2), birim: "mWb" },
    { ad: `ΔΦ (son ${sayiTR(DT, 1)} s)`, deger: gizli ? soru : sayiTR(aa.dphi, 2), birim: gizli ? "" : "mWb" },
    { ad: "*ε* = −*N*·ΔΦ/Δ*t*", deger: gizli ? soru : gerilimMetni(aa.eps, 2).split(" ")[0], birim: gizli ? "" : gerilimMetni(aa.eps, 2).split(" ")[1] },
    { ad: "İndüksiyon akımı", deger: gizli ? soru : YON[aa.yon], birim: "" },
    { ad: "Sarım sayısı *N*", deger: String(s.N), birim: "" },
  ];
}
export function aciklama(deger) {
  const s = kur(deger);
  return `${["Mıknatıs bobine girip çıkıyor", "Mıknatıs halkaya yaklaşıp uzaklaşıyor", "Çerçeve alan bölgesine girip çıkıyor"][s.sen]}; akı, akı değişimi, gerilim ve akım yönü ${s.goster ? "gösteriliyor" : "önce tahmin edilmek üzere gizli"}. Akı ve gerilimin zaman grafikleri çiziliyor.`;
}

// ---- Çizim ----
const MOR = etema.alan, AKIM = etema.akim, INK = etema.yazi, SOLUK = etema.ikincil, YESIL = etema.gerilim;
const yazi = (ctx, m, x, y, o = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...o });
const XC = 330, YC = 118, PXM = 637.5;                                  // bobin/halka merkezi; mıknatıs 1 m = 637,5 px
const BX0 = 230, KX = 380, YREG0 = 46, YREG1 = 214, YCER = 130;         // (c) bölge başlangıcı x, 1 m = 380 px, bölge üst/alt, çerçeve orta y
const GX = 548, GY = 118;                                               // galvanometre merkezi

function miknatis2B(ctx, xm, isaret) {
  const E = 46, H = 14;
  ctx.fillStyle = isaret > 0 ? etema.guney : etema.kuzey; ctx.fillRect(xm - E, YC - H, E, 2 * H);
  ctx.fillStyle = isaret > 0 ? etema.kuzey : etema.guney; ctx.fillRect(xm, YC - H, E, 2 * H);
  ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.strokeRect(xm - E, YC - H, 2 * E, 2 * H);
}
function harfler(ctx, xm, isaret) {
  yazi(ctx, isaret > 0 ? "S" : "N", xm - 23, YC + 1, { kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF" });
  yazi(ctx, isaret > 0 ? "N" : "S", xm + 23, YC + 1, { kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF" });
}

export function cizSahne(ctx, w, h, g) {
  const s = g.s, a = g.a, boyutluSahne = s.sen !== 2, goster = s.goster;
  const eg = g.egri;
  ctx.save();
  zemin(ctx, w, h);
  etiket(ctx, SENARYOLAR[s.sen] + (s.sen === 2 ? `  (*B* ${s.sB > 0 ? "⊗" : "⊙"})` : `  (${s.sg > 0 ? "N" : "S"} kutbu bobine bakar)`), 10, 20, { boyut: YAZI });
  if (boyutluSahne) {
    const ring = s.sen === 1, xm = XC + a.p * PXM, isr = s.sg;
    const turlar = ring ? [XC] : Array.from({ length: 6 }, (_, i) => 280 + i * 20);
    const sol = ring ? XC : 280, sag = ring ? XC : 380;
    govde(ctx, g.lab, (l) => {
      kablo(l, ring ? [[XC, YC - 44], [XC, YC - 66], [GX, YC - 66], [GX, GY - 46]] : [[sag, YC], [GX - 66, YC], [GX - 66, GY - 4]], { r: 2.2, renk: R3.kablo });
      kablo(l, ring ? [[XC, YC + 44], [XC, 200], [GX, 200], [GX, GY + 46]] : [[sol, YC], [sol - 8, YC], [sol - 8, 200], [GX, 200], [GX, GY + 46]], { r: 2.2, renk: R3.kablo });
      bobin(l, XC, YC, { eksen: "x", konumlar: turlar, r: 44, tel: ring ? 4 : 3.4 });
      miknatis(l, xm, YC, 92, 28, { isaret: isr });
      l.kutu(GX, GY, 0, 124, 96, 28, R3.beyaz, 1, 0.3);
    }, () => {
      ctx.strokeStyle = "#56657A"; ctx.lineWidth = 3.5; ctx.beginPath();
      if (ring) { ctx.moveTo(XC, YC - 44); ctx.lineTo(XC, YC - 66); ctx.lineTo(GX, YC - 66); ctx.lineTo(GX, GY - 46); ctx.moveTo(XC, YC + 44); ctx.lineTo(XC, 200); ctx.lineTo(GX, 200); ctx.lineTo(GX, GY + 46); }
      else { ctx.moveTo(sag, YC); ctx.lineTo(GX - 66, YC); ctx.lineTo(GX - 66, GY - 4); ctx.moveTo(sol, YC); ctx.lineTo(sol - 8, YC); ctx.lineTo(sol - 8, 200); ctx.lineTo(GX, 200); ctx.lineTo(GX, GY + 46); }
      ctx.stroke();
      ctx.strokeStyle = alfaRenk(AKIM, 0.95); ctx.lineWidth = 3.4;
      for (const x of turlar) { ctx.beginPath(); ctx.ellipse(x, YC, ring ? 7 : 8, 44, 0, 0, 7); ctx.stroke(); }
      miknatis2B(ctx, xm, isr);
      ctx.fillStyle = "#F5F6F7"; yuvarlakDikdortgen(ctx, GX - 62, GY - 48, 124, 96, 10); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    });
    harfler(ctx, xm, isr);
    // galvanometre kadranı
    const ib = goster ? -Math.tanh(a.eps / Math.max(g.egri.em * 0.6, 1e-9)) : 0;
    kadran(ctx, GX, GY + 36, ib, { r: 44 });
    yazi(ctx, "G", GX, GY - 30, { kalin: true, hiza: "center", taban: "middle", renk: SOLUK });
    if (goster && a.yon !== 0) {
      // bobinin ön teli: akım yukarı (akı artarken, mıknatıs tarafından bakınca saat yönünün tersi) ya da aşağı
      oklu(ctx, XC, YC + 34, a.yon > 0 ? -Math.PI / 2 : Math.PI / 2, AKIM, 13);
      // bobinin kutupları: sol uç N (akı artıyorsa; mıknatısı iter)
      const solN = a.yon > 0;
      for (const [x, n] of [[XC - (ring ? 30 : 76), solN], [XC + (ring ? 30 : 76), !solN]]) {
        ctx.beginPath(); ctx.arc(x, YC + 58, 15, 0, 7); const c = n ? etema.kuzey : etema.guney;
        ctx.fillStyle = alfaRenk(c, 0.15); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 2.6; ctx.stroke();
        yazi(ctx, n ? "N" : "S", x, YC + 59, { kalin: true, hiza: "center", taban: "middle", renk: c });
      }
    }
  } else {
    // (c) çerçeve ve alan bölgesi
    const xf = BX0 + a.p * KX, xl = xf - CER_W * KX, yt = YCER - (CER_H * KX) / 2, yb = YCER + (CER_H * KX) / 2;
    yuvarlakDikdortgen(ctx, BX0, YREG0, BOLGE * KX, YREG1 - YREG0, 10); ctx.fillStyle = alfaRenk(MOR, 0.07); ctx.fill(); ctx.strokeStyle = alfaRenk(MOR, 0.4); ctx.lineWidth = 1.6; ctx.stroke();
    alanIzgarasi(ctx, BX0 + 8, YREG0 + 8, BX0 + BOLGE * KX - 8, YREG1 - 8, 6, 4, s.sB, { r: 6, alfa: 0.55 });
    govde(ctx, g.lab, (l) => { kablo(l, [[xl, yt], [xf, yt], [xf, yb], [xl, yb], [xl, yt]], { r: 3.2, renk: R3.bakir, parlak: 0.7 }); }, () => {
      ctx.strokeStyle = "#B8703A"; ctx.lineWidth = 7; ctx.lineJoin = "round"; ctx.strokeRect(xl, yt, xf - xl, yb - yt);
    });
    ctx.fillStyle = alfaRenk(AKIM, 0.06); ctx.fillRect(xl, yt, xf - xl, yb - yt);
    if (goster && a.yon !== 0) {
      const d = a.yon;                                                   // +1 saat yönünün tersi
      oklu(ctx, (xl + xf) / 2, yt, d > 0 ? Math.PI : 0, AKIM, 13); oklu(ctx, (xl + xf) / 2, yb, d > 0 ? 0 : Math.PI, AKIM, 13);
      oklu(ctx, xl, YCER, d > 0 ? Math.PI / 2 : -Math.PI / 2, AKIM, 13); oklu(ctx, xf, YCER, d > 0 ? -Math.PI / 2 : Math.PI / 2, AKIM, 13);
    }
    // hız oku
    const ux = (xl + xf) / 2, uy = yt - 26;
    ctx.strokeStyle = etema.hiz; ctx.fillStyle = etema.hiz; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ux - 28, uy); ctx.lineTo(ux + 22, uy); ctx.stroke(); oklu(ctx, ux + 30, uy, 0, etema.hiz, 11);
    etiket(ctx, "*v*", ux - 40, uy, { renk: etema.hiz, hiza: "right" });
  }
  // sayısal şerit
  const artiyor = a.dphi > 1e-9 ? "artıyor" : a.dphi < -1e-9 ? "azalıyor" : "değişmiyor";
  const g1 = `Φ = ${nicelikTR(a.phi, "mWb", 2)}`;
  const g2 = goster ? `ΔΦ = ${nicelikTR(a.dphi, "mWb", 2)}` : "ΔΦ = ?";
  const ge = gerilimMetni(a.eps, 2);
  const g3 = goster ? `*ε* = ${ge}` : "*ε* = ?";
  etiket(ctx, g1, 10, 238, { renk: MOR });
  etiket(ctx, g2, 200, 238, { renk: INK });
  etiket(ctx, g3, 410, 238, { renk: YESIL });
  const ipucu = goster ? `Akı ${artiyor} → akım: ${YON[a.yon]} (akı yönüne bakınca)` : "Tahmin edin: Φ artıyor mu? ε işareti? akım yönü?";
  etiket(ctx, ipucu, 10, 266, { renk: goster ? etema.akimYazi : SOLUK });
  // grafikler
  const tMax = s.T;
  miniGrafik(ctx, { x: 8, y: 282, w: 308, h: 132, baslik: "Φ–t", birim: "mWb", seriler: [{ nokta: eg.phi, renk: MOR }], tMax, vMax: eg.pm, imlec: g.tt, deger: a.phi });
  if (goster) miniGrafik(ctx, { x: 324, y: 282, w: 308, h: 132, baslik: "*ε*–t", birim: gerilimYazi0(eg.em), seriler: [{ nokta: eg.eps.map(([t, v]) => [t, v * olcekV(eg.em)]), renk: YESIL }], tMax, vMax: eg.em * olcekV(eg.em), imlec: g.tt, deger: a.eps * olcekV(eg.em) });
  else { yuvarlakDikdortgen(ctx, 324, 282, 308, 132, 10); ctx.fillStyle = "rgba(255,255,255,0.8)"; ctx.fill(); ctx.strokeStyle = alfaRenk("#7F95AA", 0.7); ctx.lineWidth = 1.5; ctx.stroke(); zenginYazi(ctx, "*ε*–t grafiği tahminden sonra", 478, 348, { boyut: YAZI, kalin: true, renk: SOLUK, hiza: "center", taban: "middle" }); }
  ctx.restore();
}
const olcekV = (em) => (em < 0.1 ? 1000 : 1);
const gerilimYazi0 = (em) => (em < 0.1 ? "mV" : "V");

export function ciz(ctx, w, h, durum) {
  const s = kur(durum.deger);
  const tt = durum.azHareket ? ONCE + 0.4 * s.Ta : (durum.t ?? 0) % s.T;
  const a = anlik(s, tt), egri = egriler(s, tt);
  cizSahne(ctx, w, h, { s, a, tt, egri, lab: durum.lab });
}
