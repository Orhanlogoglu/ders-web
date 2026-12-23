// `loopFieldEntryExit` sahnesi (11. sınıf Elektrik, İndüksiyon; program dışı): düzgün manyetik alana (⊗, içe) giren ve
// çıkan tel çerçeve (pil yok). Yalnızca web (Swift karşılığı yok). Çerçeve sabit hızla sağa gider.
// Yön kuralları (elle doğrulandı; ekranda x sağ, "matematik y" yukarı; B = −z, içe):
//  * Girerken içeri doğru akı artar → indüksiyon alanı ⊙ → akım saat yönünün tersi (SYT). Alandaki kenar sağ kenardır;
//    SYT'de sağ kenarda akım +y. F = I·ℓ×B = (+y)×(−z) = −x → sola, harekete zıt (çerçeveyi dışarı iter).
//  * Çıkarken akı azalır → indüksiyon alanı ⊗ → akım saat yönünde (SY). Alandaki kenar sol kenardır; SY'de sol kenarda
//    akım +y. F = (+y)×(−z) = −x → sola, harekete zıt (çerçeveyi içeri çeker).
//  * Tamamen içerideyken akı sabit: akım ve kuvvet yok.
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, 2026-12-23); derinlik 2B perspektif çizgileriyle.
import { yumusat, alfaRenk, pencere } from "../anim/cizim.js";
import { TC, ok as okCiz, saydam } from "../anim/teknikCizim.js";
import { arka, yazi, etik, sayfaSimge, tel } from "./_manyetikKuvvet.js";
import { uc, hat } from "./_induksiyon.js";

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
const YC = 200, YT = YC - CERCEVE / 2, YB = YC + CERCEVE / 2;

function alanBolgesi(ctx) {
  const { x0, x1, y0, y1 } = ALAN;
  ctx.fillStyle = alfaRenk(TC.konum, 0.07); ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  hat(ctx, [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]], alfaRenk(TC.konum, 0.8), 1.8, [8, 6]);
  for (let x = x0 + 24; x < x1; x += 40) for (let y = y0 + 22; y < y1; y += 40) sayfaSimge(ctx, x, y, -1, { r: 8, a: 0.8 });
}
/** Çerçeve: akı alanı (alandaki kısım) gölgelenir, tel, akım okları (akim: +1 SYT, −1 SY, 0 yok), kuvvet oku. */
function akiGolgesi(ctx, xl) {
  const a0 = Math.max(xl, ALAN.x0), a1 = Math.min(xl + CERCEVE, ALAN.x1);
  if (a1 > a0) { ctx.fillStyle = alfaRenk(TC.konum, 0.24); ctx.fillRect(a0, YT, a1 - a0, CERCEVE); }
}
function cerceve(ctx, xl, akim, k, v, alfa) {
  saydam(ctx, alfa, () => {
    const xr = xl + CERCEVE;
    akiGolgesi(ctx, xl);
    tel(ctx, [[xl, YT], [xr, YT], [xr, YB], [xl, YB], [xl, YT]], 8);
    if (akim !== 0) {
      // SYT: üst kenar sola, sol kenar aşağı, alt kenar sağa, sağ kenar yukarı (ekranda); SY ters
      const s = akim;
      uc(ctx, xl + CERCEVE / 2, YT, -s, 0, 22, TC.ivme); uc(ctx, xl + CERCEVE / 2, YB, s, 0, 22, TC.ivme);
      uc(ctx, xl, YC, 0, s, 22, TC.ivme); uc(ctx, xr, YC, 0, -s, 22, TC.ivme);
      etik(ctx, "*I*", xl + CERCEVE / 2, YT - 24, { renk: TC.ivme });
    }
    if (k.kenar) {
      const ex = k.kenar === "sag" ? xr : xl, L = 56;
      okCiz(ctx, ex, YC + 28, ex + k.fx * L, YC + 28, TC.kuvvet, 5);
      etik(ctx, "*F*", ex + k.fx * L / 2, YC + 6, { renk: TC.kuvvet });
    }
    if (v > 0) {
      okCiz(ctx, xl + CERCEVE / 2 - 28, 326, xl + CERCEVE / 2 + 28, 326, TC.cizgi, 3.4);
      etik(ctx, "*v*", xl + CERCEVE / 2 + 46, 326);
    }
  });
}

export function ciz(ctx, w, h, kare, baslangic, ortam) {
  const d = durum(kare);
  ctx.save();
  arka(ctx, w, h, kare, ortam);
  alanBolgesi(ctx);
  // gösterge
  sayfaSimge(ctx, 100, 370, -1, { r: 9 }); etik(ctx, "düzgün manyetik alan *B* (içe)", 116, 370, { hiza: "left" });

  const ozet = kare.ilerleme("summary"), ozetteMi = kare.indeks === kare.fazlar.findIndex((f) => f.name === "summary");
  const g = yumusat(pencere(ozet, 0, 0.35)), xg = 130, xc = 400;

  if (!ozetteMi) {
    cerceve(ctx, d.xl, d.kuvvet.akim, d.kuvvet, d.v, 1);
    // durum yazıları (sol üst)
    const akiYazi = d.ad === "outside" ? "yok" : d.aki > 0 ? "artıyor" : d.aki < 0 ? "azalıyor" : "sabit";
    const akimYazi = d.kuvvet.akim > 0 ? "saat yönünün tersi" : d.kuvvet.akim < 0 ? "saat yönünde" : "yok";
    const kuvvYazi = d.kuvvet.fx !== 0 ? "harekete zıt" : "yok";
    yazi(ctx, `Akı: ${akiYazi}`, 16, 26, { ag: 700, renk: TC.konum });
    yazi(ctx, `Akım: ${akimYazi}`, 16, 52, { ag: 700, renk: d.kuvvet.akim ? TC.ivme : TC.soluk });
    yazi(ctx, `Kuvvet: ${kuvvYazi}`, 16, 78, { ag: 700, renk: d.kuvvet.fx ? TC.kuvvet : TC.soluk });
  } else {
    // iki an: girerken (sağ kenar alanda) ve çıkarken (sol kenar alanda)
    cerceve(ctx, xg, 1, kuvvet(xg, 1), HIZ, g);
    cerceve(ctx, xc, -1, kuvvet(xc, 1), HIZ, g);
    saydam(ctx, g, () => {
      yazi(ctx, "girerken", xg + 50, 26, { ag: 800, hiza: "center" });
      yazi(ctx, "çıkarken", xc + 50, 26, { ag: 800, hiza: "center" });
      yazi(ctx, "akım: saat yönünün tersi", xg + 50, 54, { ag: 700, hiza: "center", renk: TC.ivme });
      yazi(ctx, "akım: saat yönünde", xc + 50, 54, { ag: 700, hiza: "center", renk: TC.ivme });
    });
  }
  ctx.restore();
}

export const model = { icGenislik, akiDegisimi, akimYonu, kuvvet, kuvvetX, konum, durum };
