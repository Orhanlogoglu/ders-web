// `loopFieldEntryExit` sahnesi (11. sınıf Elektrik, İndüksiyon; program dışı): düzgün manyetik alana (⊗, içe) giren ve
// çıkan tel çerçeve (pil yok). Yalnızca web (Swift karşılığı yok). Çerçeve sabit hızla sağa gider.
// Yön kuralları (elle doğrulandı; ekranda x sağ, "matematik y" yukarı; B = −z, içe):
//  * Girerken içeri doğru akı artar → indüksiyon alanı ⊙ → akım saat yönünün tersi (SYT). Alandaki kenar sağ kenardır;
//    SYT'de sağ kenarda akım +y. F = I·ℓ×B = (+y)×(−z) = −x → sola, harekete zıt (çerçeveyi dışarı iter).
//  * Çıkarken akı azalır → indüksiyon alanı ⊗ → akım saat yönünde (SY). Alandaki kenar sol kenardır; SY'de sol kenarda
//    akım +y. F = (+y)×(−z) = −x → sola, harekete zıt (çerçeveyi içeri çeker).
//  * Tamamen içerideyken akı sabit: akım ve kuvvet yok.
// Görünüş (Enerji ünitesi stili): bakır tel çerçeve 3B laboratuvarda (elektrik3d.js); alan bölgesi, ⊗ işaretleri, akıyı
//   gösteren gölge, akım/kuvvet/hız okları ve yazılar 2B. WebGL yoksa 2B.
import { yazi as yaziHam, yumusat, alfaRenk, ok as okCiz, pencere } from "../anim/cizim.js";
import { etema, R3, kablo } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

export const fazlar = [
  { name: "outside", duration: 2.4 },
  { name: "entering", duration: 2.7 },
  { name: "inside", duration: 3.8 },
  { name: "leaving", duration: 2.9 },
  { name: "summary", duration: 4.4 },
];

// ---------- Model (saf işlevler) ----------
export const ALAN = { x0: 200, x1: 440, y0: 96, y1: 304 };   // düzgün alan bölgesi (px)
export const CERCEVE = 100;                                   // çerçeve kenarı (px)
// Çerçevenin sol kenarı: başlangıç, "girerken" evresinin sonu (kısmen içeride), "içeride" evresinin sonu, "çıkarken" sonu (kısmen dışarıda)
export const X_BAS = 80, X_GIR = 170, X_ICERI = 300, X_CIK = 400;
const X_ENTER = ALAN.x0, X_LEAVE = ALAN.x1 - CERCEVE;          // tam girdiği ve çıkmaya başladığı konum
export const HIZ = 34;                                        // px/sn (sabit hız)

/** Çerçevenin alan içindeki genişliği (px): akı bununla orantılıdır. */
export function icGenislik(xl) { return Math.max(0, Math.min(xl + CERCEVE, ALAN.x1) - Math.max(xl, ALAN.x0)); }
/** Akı değişim işareti (v>0 sağa): +1 artıyor (girerken), −1 azalıyor (çıkarken), 0 sabit/yok. */
export function akiDegisimi(xl, v) {
  if (!(v > 0)) return 0;
  const t = 1e-6;
  if (xl > ALAN.x0 - CERCEVE + t && xl < X_ENTER - t) return 1;
  if (xl > X_LEAVE + t && xl < ALAN.x1 - t) return -1;
  return 0;
}
/** İndüksiyon akımı: +1 saat yönünün tersi (SYT), −1 saat yönünde (SY), 0 yok. Lenz: kendi alanı artışa/azalışa karşı. B=−z. */
export function akimYonu(degisim) { return degisim > 0 ? 1 : degisim < 0 ? -1 : 0; }
/** Çerçevenin sağ kenarındaki akımın y bileşeni (matematik y yukarı): SYT'de sağ kenar yukarı (+1), SY'de aşağı (−1). */
export function sagKenarAkimi(akim) { return akim; }
/** Sol kenarda akım ters: SYT'de aşağı, SY'de yukarı. */
export function solKenarAkimi(akim) { return -akim; }
/** Kuvvet x bileşeni: F = I ℓ×B, ℓ = (0, ly, 0), B = (0, 0, −1) → F_x = −ly (birimsiz). */
export function kuvvetX(ly) { return -ly; }
/** Alandaki kenar ve kuvvet: { kenar: "sag"|"sol"|null, fx } (fx: −1 sola). */
export function kuvvet(xl, v) {
  const ak = akimYonu(akiDegisimi(xl, v));
  if (ak === 0) return { kenar: null, fx: 0, akim: 0 };
  const sagIcinde = xl + CERCEVE > ALAN.x0 && xl + CERCEVE <= ALAN.x1 && xl < ALAN.x0;       // yalnız sağ kenar alanda (girerken)
  const solIcinde = xl >= ALAN.x0 && xl < ALAN.x1 && xl + CERCEVE > ALAN.x1;                  // yalnız sol kenar alanda (çıkarken)
  const kenar = sagIcinde ? "sag" : solIcinde ? "sol" : null;
  const ly = kenar === "sag" ? sagKenarAkimi(ak) : kenar === "sol" ? solKenarAkimi(ak) : 0;
  return { kenar, fx: kuvvetX(ly), akim: ak };
}

/** Evreye göre çerçevenin sol kenarı (sabit hızla). */
export function konum(faz, u) {
  switch (faz) {
    case "outside": return X_BAS;
    case "entering": return X_BAS + (X_GIR - X_BAS) * u;
    case "inside": return X_GIR + (X_ICERI - X_GIR) * u;
    case "leaving": return X_ICERI + (X_CIK - X_ICERI) * u;
    default: return X_CIK;
  }
}
export function durum(kare) {
  const f = kare.fazlar[kare.indeks], ad = f.name, u = kare.oynayanIlerleme;
  const xl = konum(ad, u), v = ad === "outside" || ad === "summary" ? 0 : HIZ;
  const k = v > 0 ? kuvvet(xl, v) : { kenar: null, fx: 0, akim: 0 };
  return { ad, xl, v, kuvvet: k, aki: v > 0 ? akiDegisimi(xl, v) : 0 };
}

// ---------- Çizim ----------
const MOR = etema.alan, INK = etema.yazi, AKIM = etema.yesil;
const yazi = (ctx, m, x, y, s = {}) => yaziHam(ctx, m, x, y, { renk: INK, ...s });
const YC = 200, YT = YC - CERCEVE / 2, YB = YC + CERCEVE / 2;

function uc(ctx, x, y, dx, dy, boy = 13, renk = MOR) {
  const n = Math.hypot(dx, dy) || 1; dx /= n; dy /= n;
  ctx.fillStyle = renk; ctx.beginPath();
  ctx.moveTo(x + dx * boy * 0.6, y + dy * boy * 0.6);
  ctx.lineTo(x - dx * boy * 0.5 - dy * boy * 0.45, y - dy * boy * 0.5 + dx * boy * 0.45);
  ctx.lineTo(x - dx * boy * 0.5 + dy * boy * 0.45, y - dy * boy * 0.5 - dx * boy * 0.45);
  ctx.closePath(); ctx.fill();
}
function capraz(ctx, x, y, r, renk = MOR) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.lineWidth = 2.4; ctx.strokeStyle = renk; ctx.stroke();
  const k = r * 0.5; ctx.beginPath(); ctx.moveTo(x - k, y - k); ctx.lineTo(x + k, y + k); ctx.moveTo(x - k, y + k); ctx.lineTo(x + k, y - k); ctx.lineCap = "round"; ctx.stroke();
}

function alanBolgesi(ctx) {
  const { x0, x1, y0, y1 } = ALAN;
  ctx.fillStyle = alfaRenk(MOR, 0.07); ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  ctx.save(); ctx.setLineDash([8, 6]); ctx.lineWidth = 2; ctx.strokeStyle = alfaRenk(MOR, 0.7); ctx.strokeRect(x0, y0, x1 - x0, y1 - y0); ctx.restore();
  for (let x = x0 + 24; x < x1; x += 40) for (let y = y0 + 22; y < y1; y += 40) capraz(ctx, x, y, 9, alfaRenk(MOR, 0.85));
}

/** Çerçeve: akı alanı (alandaki kısım) gölgelenir, tel, akım okları (akim: +1 SYT, −1 SY, 0 yok), kuvvet oku. */
function akiGolgesi(ctx, xl, alfa) {
  const a0 = Math.max(xl, ALAN.x0), a1 = Math.min(xl + CERCEVE, ALAN.x1);
  if (a1 > a0) { ctx.save(); ctx.globalAlpha = alfa; ctx.fillStyle = alfaRenk(MOR, 0.2); ctx.fillRect(a0, YT, a1 - a0, CERCEVE); ctx.restore(); }
}
/** 3B bakır çerçeve (kare tel halka). */
function cerceve3(g, xl, alfa) {
  const xr = xl + CERCEVE;
  kablo(g, [[xl, YT], [xr, YT], [xr, YB], [xl, YB], [xl, YT]], { r: 3.4, renk: R3.bakir, parlak: .75, a: alfa });
}
function cerceve(ctx, xl, akim, k, v, alfa, boyutlu) {
  ctx.save(); ctx.globalAlpha = alfa;
  const xr = xl + CERCEVE;
  if (!boyutlu) {
    akiGolgesi(ctx, xl, 1);
    ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.lineJoin = "round"; ctx.strokeRect(xl, YT, CERCEVE, CERCEVE);
  }
  if (akim !== 0) {
    // SYT: üst kenar sola, sol kenar aşağı, alt kenar sağa, sağ kenar yukarı (ekranda); SY ters
    const s = akim;
    uc(ctx, xl + CERCEVE / 2, YT, -s, 0, 20, AKIM); uc(ctx, xl + CERCEVE / 2, YB, s, 0, 20, AKIM);
    uc(ctx, xl, YC, 0, s, 20, AKIM); uc(ctx, xr, YC, 0, -s, 20, AKIM);
  }
  if (k.kenar) {
    const ex = k.kenar === "sag" ? xr : xl, L = 56;
    okCiz(ctx, ex, YC + 28, ex + k.fx * L, YC + 28, { renk: etema.kuvvet, kalinlik: 7 });
    yazi(ctx, "F", ex + k.fx * L / 2, YC + 6, { kalin: true, hiza: "center", taban: "middle", renk: etema.kuvvet });
  }
  if (v > 0) {
    okCiz(ctx, xl + CERCEVE / 2 - 28, 330, xl + CERCEVE / 2 + 28, 330, { renk: etema.hiz, kalinlik: 5 });
    yazi(ctx, "v", xl + CERCEVE / 2 + 44, 330, { kalin: true, hiza: "center", taban: "middle", renk: etema.hiz });
  }
  ctx.restore();
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare);
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  alanBolgesi(ctx);
  // gösterge
  capraz(ctx, 316, 370, 9, MOR); yazi(ctx, "düzgün manyetik alan (içe)", 332, 370, { taban: "middle" });

  const ozet = kare.ilerleme("summary"), ozetteMi = kare.indeks === kare.fazlar.findIndex((f) => f.name === "summary");
  const g = yumusat(pencere(ozet, 0, 0.35)), xg = 130, xc = 400;
  // 3B çerçeve(ler): akı gölgesi telin altında kalsın diye önce
  const cerceveler = ozetteMi ? [[xg, g], [xc, g]] : [[d.xl, 1]];
  if (lab) for (const [x, a] of cerceveler) akiGolgesi(ctx, x, a);
  const boyutlu = lab?.ciz(ctx, l3 => { for (const [x, a] of cerceveler) cerceve3(l3, x, a); });

  if (!ozetteMi) {
    cerceve(ctx, d.xl, d.kuvvet.akim, d.kuvvet, d.v, 1, boyutlu);
    // durum yazıları (sol üst)
    const akiYazi = d.ad === "outside" ? "yok" : d.aki > 0 ? "artıyor" : d.aki < 0 ? "azalıyor" : "sabit";
    const akimYazi = d.kuvvet.akim > 0 ? "saat yönünün tersi" : d.kuvvet.akim < 0 ? "saat yönünde" : "yok";
    const kuvvYazi = d.kuvvet.fx !== 0 ? "harekete zıt" : "yok";
    yazi(ctx, `Akı: ${akiYazi}`, 16, 26, { kalin: true, taban: "middle" });
    yazi(ctx, `Akım: ${akimYazi}`, 16, 52, { kalin: true, taban: "middle", renk: d.kuvvet.akim ? AKIM : etema.ikincil });
    yazi(ctx, `Kuvvet: ${kuvvYazi}`, 16, 78, { kalin: true, taban: "middle", renk: d.kuvvet.fx ? etema.kuvvet : etema.ikincil });
  } else {
    // iki an: girerken (sağ kenar alanda) ve çıkarken (sol kenar alanda)
    cerceve(ctx, xg, 1, kuvvet(xg, 1), HIZ, g, boyutlu);
    cerceve(ctx, xc, -1, kuvvet(xc, 1), HIZ, g, boyutlu);
    ctx.save(); ctx.globalAlpha = g;
    yazi(ctx, "girerken", xg + 50, 26, { kalin: true, hiza: "center", taban: "middle" });
    yazi(ctx, "çıkarken", xc + 50, 26, { kalin: true, hiza: "center", taban: "middle" });
    yazi(ctx, "akım: saat yönünün tersi", xg + 50, 54, { kalin: true, hiza: "center", taban: "middle", renk: AKIM });
    yazi(ctx, "akım: saat yönünde", xc + 50, 54, { kalin: true, hiza: "center", taban: "middle", renk: AKIM });
    ctx.restore();
  }
  ctx.restore();
}

export const model = { icGenislik, akiDegisimi, akimYonu, kuvvet, kuvvetX, konum, durum };
