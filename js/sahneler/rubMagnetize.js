// `rubMagnetize` sahnesi (11. sınıf Elektrik, Manyetik Alan): çelik iğnenin mıknatısla sürtülerek mıknatıslanması. Yalnızca web (Swift yok).
// Fizik (niteliksel): demirin/çeliğin içindeki küçük mıknatıs bölgeleri (domenler) başta gelişigüzel dizilidir, iğnenin toplam alanı yoktur.
//   Bir mıknatısın AYNI kutbu iğne boyunca hep aynı yönde sürtülür, geri dönerken iğneden uzaklaştırılır (havadan). Her sürtmede bölgeler biraz
//   daha aynı yöne döner. Kutup N, soldan sağa sürtülürse: iğnenin başladığı uç N, bittiği uç S olur (bölgelerin N uçları sola bakar).
//   Pusula: iğnenin N ucu pusulanın N ucunu iter, S ucu çeker; iki uçta da pusulanın N ucu sola bakar.
// Görünüş: mavi teknik çizim + tebeşir (anim/teknikCizim.js, sahneler/_manyetik.js; 2026-12-23); cisimler 2B. Model, evreler ve sayılar değişmedi.
import { yumusat, sinirla } from "../anim/cizim.js";
import { TC, zemin, acilisOrani, kalem, saydam, alfaRenk, tebesirCiz, akici, evre, kart, pano, kutu } from "../anim/teknikCizim.js";
import { N_RENK, S_RENK, ibre, harf, kutup, pusula, satir } from "./_manyetik.js";

export const fazlar = [
  { name: "needle", duration: 2.4 },
  { name: "rub", duration: 6 },
  { name: "magnet", duration: 2.6 },
  { name: "compass", duration: 3 },
];

// ---------- Model (saf işlevler) ----------
const PI = Math.PI;
export const X0 = 95, X1 = 490, YI = 215;       // iğnenin uçları ve yüksekliği
export const SUR_SAYISI = 3, SUR_SURESI = 2;    // sürtme sayısı ve her sürtmenin süresi (s)
export const SEVIYE = [0, 0.5, 0.8, 1];          // k sürtmeden sonra hizalı bölge oranı
const SUTUN = 9, SATIR = 2;
export const sutunX = (j) => X0 + 10 + (j * (X1 - X0 - 20)) / (SUTUN - 1);

/** Bölge j,i için gelişigüzel başlangıç açısı (rad, deterministik). */
export function baslangicAcisi(j, i) {
  const s = Math.sin(j * 12.9898 + i * 78.233 + 1.7) * 43758.5453;
  return (s - Math.floor(s)) * 2 * PI;
}
/** Sürtme zamanı t (s, 0…6) için mıknatısın konumu: { x, yUst (0 = iğneye temas, 1 = tamamen havada), sur (0…2), u }. */
export function miknatisKonumu(t) {
  const k = Math.min(SUR_SAYISI - 1, Math.floor(t / SUR_SURESI)), v = sinirla((t - k * SUR_SURESI) / SUR_SURESI);
  if (v < 0.7) { const u = v / 0.7; return { x: X0 + (X1 - X0) * yumusat(u), temas: 1, sur: k, u, ilerliyor: true }; }
  const u = (v - 0.7) / 0.3;
  return { x: X1 - (X1 - X0) * yumusat(u), temas: 0, sur: k, u, ilerliyor: false, havada: Math.sin(PI * u) };
}
/** Sütun j'deki bölgenin hizalanma düzeyi (0 = gelişigüzel, 1 = tam hizalı), sürtme zamanı t (s, 0…6) için. */
export function hizalanma(j, t) {
  if (t <= 0) return SEVIYE[0];
  const k = Math.min(SUR_SAYISI - 1, Math.floor(Math.min(t, SUR_SAYISI * SUR_SURESI - 1e-9) / SUR_SURESI));
  if (t >= SUR_SAYISI * SUR_SURESI) return SEVIYE[SUR_SAYISI];
  const m = miknatisKonumu(t);
  const onceki = SEVIYE[k], sonraki = SEVIYE[k + 1];
  if (!m.ilerliyor) return sonraki;                       // sürtme bitti, geri dönüş (havada)
  return onceki + (sonraki - onceki) * yumusat((m.x - sutunX(j)) / 40 + 0.5);
}
/** Gösterilen bölge açısı: başlangıç açısından sola (π) doğru, hizalanma düzeyiyle. */
export function bolgeAcisi(j, i, h) {
  let d = baslangicAcisi(j, i) - PI; d = ((d + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI;
  return PI + d * (1 - h);
}
/** Sahne durumu: sürtme zamanı t (s), ortalama hizalanma ve iğnenin kutup oranı (0…1). */
export function durum(kare) {
  const t = kare.ilerleme("rub") * 6;
  const hs = Array.from({ length: SUTUN }, (_, j) => hizalanma(j, t));
  const ort = hs.reduce((a, b) => a + b, 0) / SUTUN;
  return { t, hs, ort, kutup: yumusat(kare.ilerleme("magnet")), pusula: yumusat(kare.ilerleme("compass")), miknatis: kare.basladi("rub") && kare.ilerleme("rub") < 1 };
}

// ---------- Çizim ----------
const MX = 28, MH = 36, MY_TEMAS = YI - 6 - MH;     // mıknatıs genişliği, yarı yükseklik, N kutbunun merkez y'si (temasta)

export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  const rubBasladi = kare.basladi("rub");
  const m = miknatisKonumu(Math.min(d.t, SUR_SAYISI * SUR_SURESI - 1e-6));
  const havada = m.temas ? 0 : (m.havada ?? 0);
  const my = m.temas ? MY_TEMAS : MY_TEMAS - 62 * havada;
  const cik = akici(kare.ilerleme("magnet"));       // mıknatıs iğneden uzaklaşır (yukarı)
  const mx = rubBasladi ? m.x : X0, myy = (rubBasladi ? my : MY_TEMAS - 62) - 150 * cik;      // sürtmeden önce iğnenin sol ucunda havada bekler
  const miknatisGorunur = cik < 0.98;
  const acilis = acilisOrani(kare);
  ctx.save();
  zemin(ctx, w, h, acilis);

  // çelik iğne: hizalanma arttıkça uçlar kutup rengine döner
  const orta = (X0 + X1) / 2;
  kutu(ctx, X0, YI - 6, X1 - X0, 12, { r: 3, dolgu: alfaRenk(TC.soluk, 0.35) });
  saydam(ctx, d.ort, () => { kutup(ctx, X0, YI - 6, orta - X0, 12, N_RENK, 0.75); kutup(ctx, orta, YI - 6, X1 - orta, 12, S_RENK, 0.75); });

  // mıknatıs ve sürtme yazıları yukarı çıkarken söner (kutup harfleri ve başlıkla üst üste binmesin)
  if (miknatisGorunur) saydam(ctx, 1 - evre(cik, 0, 0.5), () => {
    // geri dönüş yolu: havadan (kesikli yay)
    if (d.miknatis && !m.ilerliyor) kalem(ctx, Array.from({ length: 31 }, (_, i) => { const u = i / 30; return [X0 + (X1 - X0) * yumusat(u), MY_TEMAS - 62 * Math.sin(PI * u)]; }), alfaRenk(TC.cizgi, 0.4), 1.4, { kesik: [5, 6] });
    kutup(ctx, mx - MX / 2, myy, MX, MH, N_RENK); kutup(ctx, mx - MX / 2, myy - MH, MX, MH, S_RENK);
    harf(ctx, "N", mx, myy + MH / 2 + 1); harf(ctx, "S", mx, myy - MH / 2 + 1);
    if (d.miknatis) kart(ctx, m.ilerliyor ? "sürtme yönü →" : "geri dönüş: havadan", 12, 30, { renk: m.ilerliyor ? TC.cizgi : TC.soluk });
    if (rubBasladi) kart(ctx, `${Math.min(SUR_SAYISI, m.sur + 1)}. sürtme`, 12, 56);
  });

  satir(ctx, "çelik iğne", X0, YI + 26, { ag: 700, capa: "leading" });
  if (d.kutup > 0.05) saydam(ctx, evre(d.kutup, 0.45, 1), () => {
    harf(ctx, "N", X0 - 4, YI - 28, 26); harf(ctx, "S", X1 + 4, YI - 28, 26);
    kart(ctx, "iğne artık mıknatıs", w / 2 + 10, 40, { ag: 800 });
  });
  if (kare.basladi("compass")) {
    const p = d.pusula, a = Math.min(1, p * 3), pAci = -PI / 2 - (PI / 2) * p;          // pusula N ucu: yukarıdan sola (−π/2 → −π)
    for (const x of [545, 40]) pusula(ctx, x, YI - 4, pAci, { r: 20, a });
    kart(ctx, "pusulanın N ucu: iğnenin S ucuna çekilir,", w / 2, 82, { a, w });
    kart(ctx, "N ucundan itilir", w / 2, 108, { a, w });
  }

  // Büyütülmüş görünüş: bölgeler
  const iy = 266, ih = 115;
  kalem(ctx, [[X0, YI + 6], [14, iy - 10]], alfaRenk(TC.cizgi, 0.45), 1.2, { kesik: [4, 5] });
  kalem(ctx, [[X1, YI + 6], [w - 14, iy - 10]], alfaRenk(TC.cizgi, 0.45), 1.2, { kesik: [4, 5] });
  pano(ctx, 14, iy - 10, w - 28, ih + 18, 10);
  satir(ctx, "Büyütülmüş görünüş: bölgeler", 26, iy + 9, { ag: 700, capa: "leading" });
  for (let i = 0; i < SATIR; i++) for (let j = 0; j < SUTUN; j++) {
    ibre(ctx, sutunX(j), iy + 48 + i * 42, bolgeAcisi(j, i, d.hs[j]), { boy: 40, gen: 9 });
  }
  // açıklama: sıcak N, soğuk S
  ctx.fillStyle = N_RENK; ctx.fillRect(w - 122, iy + 2, 14, 14); ctx.fillStyle = S_RENK; ctx.fillRect(w - 70, iy + 2, 14, 14);
  satir(ctx, "N", w - 102, iy + 10, { ag: 700, capa: "leading" });
  satir(ctx, "S", w - 50, iy + 10, { ag: 700, capa: "leading" });
  ctx.restore();
}
