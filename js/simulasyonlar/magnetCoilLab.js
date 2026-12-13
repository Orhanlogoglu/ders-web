// Mıknatıs ve bobin: akı değişimi ve indüksiyon gerilimi (11. sınıf, İndüksiyon akımı; program içi). Yalnızca web (Swift karşılığı yok).
// Serbest mod burada; Deney modu deney/deneyler/magnetCoilLab.js ve aynı çizimi kullanır. Devrede PİL YOK: yalnızca bobin + galvanometre.
// Düzenek: çubuk mıknatıs (N ucu bobine bakar, sağda) bobinin ekseni boyunca soldan gelir. z: mıknatıs merkezinin bobin merkezine
//   göre konumu (m), z ∈ [−0,40; 0]. Tek yönlü, tek hızlı bir geçiş: bir kez çalışır, sonunda durur (ε = 0).
// Fizik (yaklaşık model): bobinden geçen akı Φ(z) = Φ₀·exp(−(z/L)²), L = 0,08 m, Φ₀ = 0,5 mWb · B₀ (B₀ = 1…5 "birim").
//   Φ mıknatısın kendi alan yönünde (sağa) pozitif alınır. ε = −N·dΦ/dt = −N·(dΦ/dz)·ż.
//   Yaklaşırken (ż > 0, z < 0 için dΦ/dz > 0) akı artar → ε < 0; uzaklaşırken ε > 0. Sahne magnetCoilInduction ile uyumlu:
//   N kutbu yaklaşırken bobinin sol ucu N (mıknatısı iter), soldan bakışta akım saat yönünün tersi, galvanometre ibresi SAĞA (ε < 0).
//   Eksi işaret Lenz: ε'nin işareti ibrenin yönünü verir (ε < 0 → sağ, ε > 0 → sol).
//   ∫ε dt = −N·ΔΦ. En büyük |ε|: dΦ/dz'nin en büyüğü z = −L/√2'de, |dΦ/dz|maks = Φ₀·√(2/e)/L → ε_maks = N·Φ₀·v·√(2/e)/L.
//   Varsayılan (N = 200, B₀ = 3 → Φ₀ = 1,5 mWb, v = 0,5 m/s): ε_maks = 200·1,5e-3·0,5·0,8578/0,08 = 1,608 V.
// Görünüş (Enerji ünitesi stili): çubuk mıknatıs, sarmal bobin, bağlantı telleri ve galvanometre gövdesi 3B laboratuvarda
//   (elektrik3d.js; serbest modda durum.lab, Deney modunda deneyin lab'ı); alan çizgileri, kutup çubukları ve rozetleri, akım
//   okları, kadran ve ibre, okuma kutusu, grafikler ve yazılar 2B. lab yoksa (WebGL yok) aynı çizim 2B.
import { yazi as yaziHam, zenginYazi, alfaRenk, nicelikTR, sayiTR, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, miknatis, sarmal, kablo, yuvarlakKutu } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

// ---- Model (saf işlevler) ----
export const L = 0.08, Z_BAS = -0.40, Z_SON = 0, YOL = Z_SON - Z_BAS;          // m
export const PHI_BIRIM = 0.5;                                                  // mWb / (B₀ birimi)
export const ONCE = 0.5, SONRA = 1.0;                                          // hareketten önce / sonra bekleme (s)
export const KATSAYI = Math.sqrt(2 / Math.E);                                  // |Φ'|maks = Φ₀·KATSAYI/L
export const VARSAYILAN = { v: 0.5, B0: 3, N: 200 };

/** Akı (mWb). */
export const aki = (z, B0) => PHI_BIRIM * B0 * Math.exp(-((z / L) ** 2));
/** dΦ/dz (mWb/m). */
export const akiTurevi = (z, B0) => aki(z, B0) * (-2 * z) / (L * L);
/** İndüksiyon gerilimi (V): ε = −N·dΦ/dz·ż; Φ mWb → ×10⁻³. */
export const gerilim = (N, B0, z, zHiz) => -N * akiTurevi(z, B0) * 1e-3 * zHiz;
/** En büyük |ε| (V) ve geçiş süresi (s). */
export const gerilimMaks = (N, B0, v) => N * PHI_BIRIM * B0 * 1e-3 * v * KATSAYI / L;
export const gecisSuresi = (v) => YOL / v;
/** Hareketin toplam süresi (s). */
export const turSuresi = (v, once = ONCE, sonra = SONRA) => once + gecisSuresi(v) + sonra;

/** Otomatik hareket: tt (s, koşunun başından) → {z, zHiz}. yon 0 yaklaşıyor, 1 uzaklaşıyor. */
export function hareket(yon, v, tt, once = ONCE) {
  const T = gecisSuresi(v), a = Math.min(Math.max(tt - once, 0), T), hareketli = tt > once && tt < once + T;
  const yol = v * a;
  return yon === 0 ? { z: Z_BAS + yol, zHiz: hareketli ? v : 0 } : { z: Z_SON - yol, zHiz: hareketli ? -v : 0 };
}
/** Koşunun tt anındaki tüm nicelikler. */
export function anlikOto(s, tt, once = ONCE) {
  const { z, zHiz } = hareket(s.yon, s.v, tt, once);
  return { z, phi: aki(z, s.B0), eps: gerilim(s.N, s.B0, z, zHiz) };
}
/** Eğri noktaları (0…tt) [[t, değer]…]. */
export function egriler(s, tt, once = ONCE, sonra = SONRA, n = 160) {
  const T = turSuresi(s.v, once, sonra), phi = [], eps = [];
  for (let k = 0; k <= n; k++) {
    const t = (T * k) / n; if (t > tt) break;
    const a = anlikOto(s, t, once); phi.push([t, a.phi]); eps.push([t, a.eps]);
  }
  return { phi, eps, tMin: 0, tMax: T, phiMax: PHI_BIRIM * s.B0, epsMax: gerilimMaks(s.N, s.B0, s.v) };
}
/** Ibre (−1…1, sağ +): ε < 0 → sağ. */
export const ibre = (eps) => -Math.tanh(eps / 1.5);

const sinir = (x, a, b, yedek) => (Number.isFinite(x) ? Math.min(Math.max(x, a), b) : yedek);
function kur(d) {
  return {
    v: sinir(d.v, 0.1, 1, VARSAYILAN.v), B0: Math.round(sinir(d.B0, 1, 5, VARSAYILAN.B0)), N: Math.round(sinir(d.N, 50, 500, VARSAYILAN.N)),
    yon: [0, 1, 2].includes(d.yon) ? d.yon : 0, z: sinir(d.z, Z_BAS, Z_SON, -0.2),
  };
}

export const ayarlar = [
  { id: "yon", ad: "Mıknatıs", tur: "secim", secenekler: ["yaklaşıyor", "uzaklaşıyor", "elle"], varsayilan: 0 },
  { id: "v", ad: "Mıknatıs hızı *v*", min: 0.1, max: 1, adim: 0.1, varsayilan: 0.5, birim: "m/s", ondalik: 1, gorunurmu: (d) => d.yon !== 2 },
  { id: "z", ad: "Mıknatıs konumu (bobin merkezinden)", min: Z_BAS, max: Z_SON, adim: 0.01, varsayilan: -0.2, birim: "cm", ondalik: 0, carpan: 100, gorunurmu: (d) => d.yon === 2 },
  { id: "B0", ad: "Mıknatıs gücü *B*₀", min: 1, max: 5, adim: 1, varsayilan: 3, birim: "birim", ondalik: 0 },
  { id: "N", ad: "Bobinin sarım sayısı *N*", min: 50, max: 500, adim: 50, varsayilan: 200, ondalik: 0 },
  { id: "tekrar", ad: "Hareketi yinele", tur: "dugme", gorunurmu: (d) => d.yon !== 2 },
];
export const zamanli = true;
export const formuller = [
  "Φ = *B*·*A*",
  "ε = −*N*·ΔΦ/Δt",
  "Akı artarken ε < 0 (ibre sağa), azalırken ε > 0 (ibre sola); akı değişmiyorsa ε = 0.",
  "Mıknatısı sürükleyebilirsiniz.",
];

// Koşunun anlık durumu: otomatik modda analitik; elle modda geçmişten hız tahmini. durum.yerel'de saklanır.
const ELLE_PENCERE = 6;
export function anlik(durum) {
  const s = kur(durum.deger), y = durum.yerel;
  if (y.surum !== durum.ayarSurumu) { // ayar değişince koşu yeniden başlar (elle modda yalnızca mod değişince)
    if (!(s.yon === 2 && y.mod === 2)) { y.turBasi = durum.t; y.gecmis = []; y.t0 = performance.now() / 1000; }
    y.surum = durum.ayarSurumu; y.mod = s.yon;
  }
  if (s.yon !== 2) {
    const tt = durum.azHareket ? ONCE + gecisSuresi(s.v) * 0.5 : Math.max(durum.t - (y.turBasi ?? 0), 0);
    const a = anlikOto(s, tt);
    return { s, ...a, tt, egri: egriler(s, tt) };
  }
  const ts = performance.now() / 1000 - (y.t0 ?? 0), g = (y.gecmis ??= []);
  const son = g[g.length - 1];
  // Gösterilen konum hedefi en çok 2 m/s hızla izler (atlamalı sürüklemede gerçekçi olmayan gerilim sıçraması olmasın)
  const dtk = Math.min(Math.max(ts - (y.tk ?? ts), 0), 0.1); y.tk = ts;
  y.zg = Math.min(Math.max((y.zg ?? s.z) + Math.min(Math.max(s.z - (y.zg ?? s.z), -2 * dtk), 2 * dtk), Z_BAS), Z_SON);
  const zk = y.zg;
  if (!son || ts - son.t > 0.02) g.push({ t: ts, z: zk });
  while (g.length > 400) g.shift();
  let hiz = 0, eski = null;
  for (let i = g.length - 1; i >= 0; i--) if (ts - g[i].t >= 0.12) { eski = g[i]; break; }
  if (eski) hiz = (zk - eski.z) / (ts - eski.t);
  const eps = gerilim(s.N, s.B0, zk, hiz), phi = aki(zk, s.B0);
  // Elle moda tahmin gecikmesi: geçmiş noktalarının ε'sini kendi komşu farkından türet
  const phiN = [], epsN = [];
  for (let i = 0; i < g.length; i++) {
    if (g[i].t < ts - ELLE_PENCERE) continue;
    let j = i; while (j > 0 && g[i].t - g[j].t < 0.12) j--;
    const h = j < i ? (g[i].z - g[j].z) / (g[i].t - g[j].t) : 0;
    phiN.push([g[i].t, aki(g[i].z, s.B0)]); epsN.push([g[i].t, gerilim(s.N, s.B0, g[i].z, h)]);
  }
  const tMin = Math.max(0, ts - ELLE_PENCERE);
  const enb = Math.max(0.5, ...epsN.map((p) => Math.abs(p[1]))) * 1.15;
  return { s, z: zk, phi, eps, tt: ts, egri: { phi: phiN, eps: epsN, tMin, tMax: tMin + ELLE_PENCERE, phiMax: PHI_BIRIM * s.B0, epsMax: enb / 1.15, olcekMaks: enb } };
}

export function okumalar(deger, _t, durum) {
  const a = anlik(durum ?? { deger, yerel: {}, ayarSurumu: 0, t: 0, azHareket: false });
  const dur = Math.abs(a.eps) < 0.005;
  return [
    { ad: "Bobinden geçen akı Φ", deger: sayiTR(a.phi, 2), birim: "mWb" },
    { ad: "Gerilim ε", deger: sayiTR(a.eps, 2), birim: "V" },
    { ad: "Galvanometre", deger: dur ? "sıfırda" : a.eps < 0 ? "sağa sapar" : "sola sapar", birim: "" },
    a.s.yon === 2 ? { ad: "Konum *z*", deger: sayiTR(a.z * 100, 0), birim: "cm" }
      : { ad: "En büyük |ε|", deger: sayiTR(gerilimMaks(a.s.N, a.s.B0, a.s.v), 2), birim: "V" },
  ];
}
export function isaretci(tur, x, y, durum) {
  if (y > 160) return;
  const z = Math.min(Math.max((x - X_MERKEZ) / PX_M, Z_BAS), Z_SON);
  if (tur === "bas" && kur(durum.deger).yon !== 2) durum.ata("yon", 2);
  durum.ata("z", Math.round(z * 100) / 100);
}
export function aciklama(deger) {
  const s = kur(deger);
  return `Çubuk mıknatıs ${s.N} sarımlı bobine ${s.yon === 0 ? "yaklaşıyor" : s.yon === 1 ? "uzaklaşıyor" : "elle hareket ettiriliyor"}; devrede pil yok, galvanometre var. Akı ve gerilim zaman grafikleri çiziliyor.`;
}

// ---- Çizim (ortak: Deney sahnesi de kullanır) ----
const MOR = etema.alan, KIRMIZI = etema.kuzey, MAVI = etema.guney, AKIM = etema.akim, INK = etema.yazi, IKINCIL = etema.ikincil;
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...s });
export const X_MERKEZ = 315, PX_M = 637.5;                // z = 0 → x = 315; 1 m → 637,5 px
const BL = 255, BR = 375, BT = 62, BB = 138, CY = 100, TUR = 5, ADIM = (BR - BL) / TUR;
const KAYMA = 0.3, ON_KAYMA = KAYMA * (BB - BT) / 2;     // 3B sarmalda ön tel ortası bu kadar sağda

function uc(ctx, x, y, dx, dy, boy = 13, renk = AKIM) {
  const n = Math.hypot(dx, dy) || 1; dx /= n; dy /= n;
  ctx.fillStyle = renk; ctx.beginPath();
  ctx.moveTo(x + dx * boy * 0.6, y + dy * boy * 0.6);
  ctx.lineTo(x - dx * boy * 0.5 - dy * boy * 0.45, y - dy * boy * 0.5 + dx * boy * 0.45);
  ctx.lineTo(x - dx * boy * 0.5 + dy * boy * 0.45, y - dy * boy * 0.5 - dx * boy * 0.45);
  ctx.closePath(); ctx.fill();
}
function bobinTelleri(ctx, on) {
  ctx.save(); ctx.lineCap = "round";
  for (let k = 0; k < TUR; k++) {
    const x0 = BL + k * ADIM, x1 = x0 + ADIM / 2, x2 = x0 + ADIM;
    if (on) { ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x1, BT); ctx.lineTo(x2, BB); ctx.stroke(); }
    else { ctx.strokeStyle = alfaRenk(INK, 0.45); ctx.lineWidth = 3.5; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.moveTo(x0, BB); ctx.lineTo(x1, BT); ctx.stroke(); ctx.setLineDash([]); }
  }
  ctx.restore();
}
/** mod: "cizgi" yalnızca alan çizgileri (3B'den önce), "harf" yalnızca N/S harfleri (3B gövdenin üstünde), yoksa tümü (2B). */
function mıknatıs(ctx, xm, mod) {
  const E = 46, H = 14;
  // alan çizgileri (N sağ uçtan çıkar, S sol uca girer)
  if (mod !== "harf") {
  ctx.save(); ctx.strokeStyle = alfaRenk(MOR, 0.8); ctx.lineWidth = 2.4;
  for (const [h, c1] of [[34, 60], [58, 100]]) for (const s of [1, -1]) {
    ctx.beginPath(); ctx.moveTo(xm + E, CY + s * 6); ctx.bezierCurveTo(xm + E + c1, CY + s * h, xm - E - c1, CY + s * h, xm - E, CY + s * 6); ctx.stroke();
    uc(ctx, xm, CY + s * (h * 0.75 + 4), -1, 0, 12, MOR);
  }
  ctx.restore();
  }
  if (mod === "cizgi") return;
  if (mod !== "harf") {
    ctx.fillStyle = MAVI; ctx.fillRect(xm - E, CY - H, E, 2 * H); ctx.fillStyle = KIRMIZI; ctx.fillRect(xm, CY - H, E, 2 * H);
    ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.strokeRect(xm - E, CY - H, 2 * E, 2 * H);
  }
  yazi(ctx, "S", xm - E / 2, CY + 1, { kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF" });
  yazi(ctx, "N", xm + E / 2, CY + 1, { kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF" });
}
function galvanometre(ctx, ib, boyutlu) {
  const bx = 235, by = 146, bw = 150, bh = 76, px = 310, py = 214;
  if (boyutlu) { yuvarlakDikdortgen(ctx, bx + 8, by + 7, bw - 16, bh - 12, 7); ctx.fillStyle = "rgba(255,255,255,0.94)"; ctx.fill(); }
  else { yuvarlakDikdortgen(ctx, bx, by, bw, bh, 10); ctx.fillStyle = "#F5F6F7"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); }
  ctx.save(); ctx.beginPath(); ctx.rect(bx + 3, by + 3, bw - 6, bh - 6); ctx.clip();
  ctx.lineWidth = 2.5; ctx.strokeStyle = alfaRenk(INK, 0.6);
  ctx.beginPath(); ctx.arc(px, py, 52, -Math.PI / 2 - 1.05, -Math.PI / 2 + 1.05); ctx.stroke();
  for (let k = -2; k <= 2; k++) {
    const t = -Math.PI / 2 + k * 0.5, Lk = k === 0 ? 12 : 7;
    ctx.beginPath(); ctx.moveTo(px + 52 * Math.cos(t), py + 52 * Math.sin(t)); ctx.lineTo(px + (52 - Lk) * Math.cos(t), py + (52 - Lk) * Math.sin(t)); ctx.stroke();
  }
  const t = -Math.PI / 2 + ib * 1.0;
  ctx.lineCap = "round"; ctx.lineWidth = 5; ctx.strokeStyle = KIRMIZI;
  ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 48 * Math.cos(t), py + 48 * Math.sin(t)); ctx.stroke();
  ctx.beginPath(); ctx.arc(px, py, 6, 0, 7); ctx.fillStyle = INK; ctx.fill();
  ctx.restore();
}

/** Küçük zaman grafiği: [x0,x1]×[y0,y1] çizim alanı; deg: [[t,v]…]; aralik [alt, üst]; sifirOrta ise eksen ortada. */
function grafik(ctx, x0, y0, w, h, baslik, birim, deg, tMin, tMax, vMin, vMax, ustDeger, renk, ustEtiket, altEtiket) {
  const gx = x0 + 52, gw = w - 60, gy = y0 + 24, gh = h - 24;
  const X = (t) => gx + ((t - tMin) / (tMax - tMin)) * gw, Y = (v) => gy + gh - ((v - vMin) / (vMax - vMin)) * gh;
  yazi(ctx, `${baslik} (${birim})`, x0 + 4, y0 + 10, { boyut: 20, kalin: true, renk, taban: "middle" });
  ctx.fillStyle = "#FFFFFF"; ctx.fillRect(gx, gy, gw, gh);
  ctx.strokeStyle = alfaRenk(IKINCIL, 0.45); ctx.lineWidth = 1; ctx.strokeRect(gx, gy, gw, gh);
  ctx.strokeStyle = alfaRenk(INK, 0.5); ctx.lineWidth = 1.5;
  if (vMin < 0) { ctx.beginPath(); ctx.moveTo(gx, Y(0)); ctx.lineTo(gx + gw, Y(0)); ctx.stroke(); }
  ctx.save(); ctx.beginPath(); ctx.rect(gx, gy, gw, gh); ctx.clip();
  ctx.strokeStyle = renk; ctx.lineWidth = 3; ctx.lineJoin = "round"; ctx.beginPath();
  deg.forEach(([t, v], i) => { const px = X(t), py = Y(v); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }); ctx.stroke();
  if (deg.length) { const [t, v] = deg[deg.length - 1]; ctx.fillStyle = renk; ctx.beginPath(); ctx.arc(X(t), Y(v), 5, 0, 7); ctx.fill(); }
  ctx.restore();
  // Eksen değerleri gerçek konumlarında: üst değer (ve eksi yarısı) ile 0
  const ust = Math.min(vMax, Math.max(ustDeger, 0)), gri = { boyut: 20, hiza: "right", taban: "middle", renk: IKINCIL };
  ctx.strokeStyle = alfaRenk(INK, 0.2); ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(gx, Y(ust)); ctx.lineTo(gx + gw, Y(ust)); if (vMin < 0) { ctx.moveTo(gx, Y(-ust)); ctx.lineTo(gx + gw, Y(-ust)); } ctx.stroke(); ctx.setLineDash([]);
  yazi(ctx, ustEtiket, gx - 4, Y(ust), gri); yazi(ctx, "0", gx - 4, Y(0), gri);
  if (vMin < 0) yazi(ctx, altEtiket, gx - 4, Y(-ust), gri);
  yazi(ctx, "t (s)", x0 + w - 4, y0 + 10, { boyut: 20, hiza: "right", taban: "middle", renk: IKINCIL });
}

/** g: { z, N, B0, phi, eps, egri, baslik, ana?, vurgu?, zGizle? } */
/** g.lab: 3B laboratuvar (yoksa 2B). */
export function cizSahne(ctx, w, h, g) {
  ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.setLineDash([]);
  const fon = ctx.createLinearGradient(0, 0, 0, h); fon.addColorStop(0, etema.ust); fon.addColorStop(1, etema.alt);
  ctx.fillStyle = fon; ctx.fillRect(0, 0, w, h);
  const xm = X_MERKEZ + g.z * PX_M, ib = ibre(g.eps), akim = Math.abs(g.eps) < 0.005 ? 0 : g.eps < 0 ? 1 : -1;
  yazi(ctx, g.baslik, 12, 22, { kalin: true, taban: "middle" });
  zenginYazi(ctx, `*N* = ${g.N} sarım`, 12, 48, { boyut: 20, renk: IKINCIL, taban: "middle" });
  if (g.lab) mıknatıs(ctx, xm, "cizgi");   // alan çizgileri 3B cisimlerin arkasında
  const boyutlu = g.lab?.ciz(ctx, l3 => {
    miknatis(l3, xm, CY, 92, 28, { derinlik: 24 });
    sarmal(l3, BL, BR, CY, (BB - BT) / 2, TUR, { tel: 2.6, renk: 0x56657a, parlak: .5, kayma: KAYMA });
    for (const x of [BL, BR]) kablo(l3, [[x, BB], [x, 150]], { r: 2 });
    yuvarlakKutu(l3, 310, 184, 150, 76, 10, 22, 0xe9edf0, { z: -6, parlak: .3 });
  });
  if (!boyutlu) bobinTelleri(ctx, false);
  if (!boyutlu) mıknatıs(ctx, xm);
  else mıknatıs(ctx, xm, "harf");
  if (!boyutlu) bobinTelleri(ctx, true);
  // bobin ucu kutupları (Lenz): akım varken sol uç yaklaşırken N, uzaklaşırken S
  if (akim !== 0) {
    const sol = akim > 0 ? "N" : "S", sag = akim > 0 ? "S" : "N";
    ctx.fillStyle = sol === "N" ? KIRMIZI : MAVI; ctx.fillRect(BL - 4, BT, 8, BB - BT);
    ctx.fillStyle = sag === "N" ? KIRMIZI : MAVI; ctx.fillRect(BR - 4, BT, 8, BB - BT);
    for (const [x, ad] of [[BL, sol], [BR, sag]]) {
      ctx.beginPath(); ctx.arc(x, 38, 15, 0, 7); ctx.fillStyle = ad === "N" ? KIRMIZI : MAVI; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
      yazi(ctx, ad, x, 39, { kalin: true, hiza: "center", taban: "middle", renk: "#FFFFFF" });
    }
    for (const k of [0, 2, 4]) uc(ctx, BL + k * ADIM + ADIM * 0.75 + (boyutlu ? ON_KAYMA : 0), CY, -akim * ADIM / 2, -akim * (BB - BT), 20);
  }
  if (!boyutlu) {
    ctx.lineWidth = 2; ctx.strokeStyle = alfaRenk(INK, 0.5); ctx.strokeRect(BL, BT, BR - BL, BB - BT);
    // bobin ucundan galvanometreye teller (pil yok)
    ctx.strokeStyle = INK; ctx.lineWidth = 4;
    for (const x of [BL, BR]) { ctx.beginPath(); ctx.moveTo(x, BB); ctx.lineTo(x, 146); ctx.stroke(); }
  }
  galvanometre(ctx, ib, boyutlu);
  // sol alt: akım yönü; sağ üst: okumalar
  const yaz = akim === 0 ? ["Akım yok", "(akı değişmiyor)"] : akim > 0 ? ["Soldan bakışta akım:", "saat yönünün tersi"] : ["Soldan bakışta akım:", "saat yönü"];
  if (akim === 0) { yazi(ctx, yaz[0], 12, 176, { boyut: 20, kalin: true, renk: IKINCIL, taban: "middle" }); yazi(ctx, yaz[1], 12, 202, { boyut: 20, renk: IKINCIL, taban: "middle" }); }
  else { yazi(ctx, yaz[0], 12, 176, { boyut: 20, renk: AKIM, kalin: true, taban: "middle" }); yazi(ctx, yaz[1], 12, 202, { boyut: 20, renk: AKIM, kalin: true, taban: "middle" }); }
  const gx = 410, gw = w - gx - 8;
  yuvarlakDikdortgen(ctx, gx, 6, gw, 94, 12); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = g.vurgu ? etema.soguk : etema.kalin; ctx.lineWidth = g.vurgu ? 3 : 1.5; ctx.stroke();
  zenginYazi(ctx, g.ana ?? `ε = ${nicelikTR(g.eps, "V", 2)}`, gx + gw / 2, 30, { boyut: 24, kalin: true, renk: MOR, hiza: "center", taban: "middle" });
  zenginYazi(ctx, g.ana2 ?? `Φ = ${nicelikTR(g.phi, "mWb", 2)}`, gx + gw / 2, 62, { boyut: 22, kalin: true, renk: INK, hiza: "center", taban: "middle" });
  yazi(ctx, g.alt ?? (Math.abs(g.eps) < 0.005 ? "ibre sıfırda" : g.eps < 0 ? "ibre sağa" : "ibre sola"), gx + gw / 2, 86, { boyut: 20, renk: IKINCIL, hiza: "center", taban: "middle" });
  // iki zaman grafiği
  const e = g.egri, Tn = (n) => sayiTR(n, 1);
  const em = e.olcekMaks ?? e.epsMax * 1.15;
  grafik(ctx, 6, 236, 306, 180, "Φ–t", "mWb", e.phi, e.tMin, e.tMax, 0, e.phiMax * 1.1, e.phiMax, MOR, sayiTR(e.phiMax, 1), "");
  grafik(ctx, 326, 236, 306, 180, "ε–t", "V", e.eps, e.tMin, e.tMax, -em, em, em, AKIM, sayiTR(em, em < 10 ? 1 : 0), "−" + sayiTR(em, em < 10 ? 1 : 0));
  ctx.restore();
}

export function ciz(ctx, w, h, durum) {
  const a = anlik(durum), s = a.s;
  cizSahne(ctx, w, h, { z: a.z, N: s.N, B0: s.B0, phi: a.phi, eps: a.eps, egri: a.egri, baslik: s.yon === 2 ? "Mıknatısı sürükleyin" : s.yon === 0 ? "Mıknatıs yaklaşıyor" : "Mıknatıs uzaklaşıyor", lab: durum.lab });
}
