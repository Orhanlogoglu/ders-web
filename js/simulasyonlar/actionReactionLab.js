// Etki–tepki (11. sınıf, Newton'ın Hareket Yasaları; web'e özel, 2026-12-23).
// Durum 0: aralarında yay bulunan iki araba (kütle: arabayı yukarı/aşağı sürükle). Durum 1: karşılıklı çekilen iki dinamometre.
import { TC, zemin, kalem, ok, etiket, yaz, alfaRenk, sinirla, akici, taraliBlok, kutu, dugme, icinde, tebesir, tebesirCiz } from "../anim/teknikCizim.js";
import { sayiTR } from "../anim/cizim.js";
import { oyunKur, dene, yildizlar, oyunKartlari } from "./oyunOrtak.js";

// ---------- Fizik (çizimden bağımsız) ----------
export const KUVVET = 120, TEMAS = 0.5, SON = 1.5; // N, s, s
export const ivme = (m, t) => (t >= 0 && t < TEMAS ? KUVVET / m : 0);
export const hiz = (m, t) => KUVVET / m * sinirla(t, 0, TEMAS);
export const yol = (m, t) => { const u = sinirla(t, 0, TEMAS); return KUVVET / m * u * u / 2 + KUVVET / m * TEMAS * Math.max(t - TEMAS, 0); };
/** Dinamometreler: hangi uç çekilirse çekilsin ikisi aynı değeri gösterir. */
export const gostergeler = (F) => ({ A: F, B: F });

const NS = "\u202f";
const nb = (v, b, o = 2) => sayiTR(v, o) + NS + b;

// ---------- Görevler ----------
export const BOLUMLER = [
  { mod: 0, hedef: { A: 1, B: 3 }, gorev: "Hız: A 1, B 3 m/s", ipucu: ["Aynı kuvvet, aynı süre: *v* = *F*·*t* / *m*", "*v* = 120·0,5 / *m* = 60 / *m*", "A 60 kg ise B kaç kg?"], cozum: "A 60 kg, B 20 kg: 60/60 = 1, 60/20 = 3" },
  { mod: 0, hedef: { A: 2, B: 1 }, gorev: "Hız: A 2, B 1 m/s", ipucu: ["Hızlı olanın kütlesi küçüktür", "*m* = 60 / *v*", "A 30 kg olmalı"], cozum: "A 30 kg, B 60 kg" },
  { mod: 0, hedef: { A: 0.75, B: 1.5 }, gorev: "A 0,75, B 1,5 m/s", ipucu: ["*m* = 60 / *v*", "A, B'nin 2 katı kütlede", "A 80 kg olmalı"], cozum: "A 80 kg, B 40 kg" },
  { mod: 1, hedef: { F: 14 }, gorev: "A 14 N göstersin; B kaç?", ipucu: ["Kulpu dışarı doğru sürükle", "İki dinamometre birbirini çeker", "Etki ve tepki eşit büyüklüktedir"], cozum: "A 14 N iken B de 14 N: eşit ve zıt" },
];
const SERBEST = BOLUMLER.length;
export const basarili = (b, m, F) => (b.mod === 1 ? F === b.hedef.F : Math.abs(hiz(m.A, TEMAS) - b.hedef.A) < 0.005 && Math.abs(hiz(m.B, TEMAS) - b.hedef.B) < 0.005);
const gorevi = (d) => BOLUMLER[d.bolum ?? 0];
const modu = (d) => gorevi(d)?.mod ?? d.durum ?? 0;

export const ayarlar = [
  { id: "bolum", ad: "Görev", tur: "secim", secenekler: [...BOLUMLER.map((_, i) => String(i + 1)), "Serbest"], varsayilan: 0 },
  { id: "ipucu", ad: "İpucu", tur: "dugme", gorunurmu: (d) => !!gorevi(d) },
  { id: "durum", ad: "Düzenek", tur: "secim", secenekler: ["Arabalar", "Dinamometre"], varsayilan: 0, gorunurmu: (d) => !gorevi(d) },
  { id: "yavas", ad: "4 kat yavaş", tur: "anahtar", varsayilan: false, gorunurmu: (d) => modu(d) === 0 },
];
export const formuller = ["**F**(B'den A'ya) = −**F**(A'dan B'ye)", "*a* = *F* / *m*", "İki kuvvet farklı cisimlere etkir"];
export const aciklama = () => "Etki-tepki: kim daha çok kuvvet uygular? Tahmin edin, sonra arabaları bırakın ya da dinamometreyi çekin.";

const DUGME = { x: 522, y: 368, w: 106, h: 42 };
const SEC = ["A daha büyük", "Eşit", "B daha büyük"];
const dugmeler = () => SEC.map((ad, i) => ({ ad, v: i, x: 14 + i * 166, y: 368, w: 158, h: 42 }));
const ZEMIN = 300, PX = 58;

function hazirla(durum) {
  const y = durum.yerel, mod = modu(durum.deger), bolum = durum.deger.bolum ?? 0;
  if (oyunKur(y, `${bolum}/${mod}`, durum).yeni) { y.mod = mod; y.tahmin = null; y.tut = null; y.durumu = "hazir"; y.F = 0; y.dogdu ??= performance.now(); y.m = { A: 60, B: 30 }; }
  return y;
}
const gecen = (y, d) => (performance.now() - y.t0) / 1000 * (d.yavas ? 0.25 : 1);
const genislik = (m) => 50 + m / 5;
const arabaYeri = (y, ad, t) => {
  const w = genislik(y.m[ad]), x = ad === "A" ? 320 - 22 - w - yol(y.m.A, t) * PX : 320 + 22 + yol(y.m.B, t) * PX;
  return { x, y: ZEMIN - 74, w, h: 56 };
};
const kulpX = (F, yon) => 320 + yon * (222 + 3 * F);

export function isaretci(tur, px, py, durum) {
  const y = hazirla(durum);
  if (tur === "bas") {
    y.tut = null;
    const b = gorevi(durum.deger), t = !b && dugmeler().find((r) => icinde(r, px, py, 4));
    if (t) { if (y.durumu === "hazir") { y.tahmin = t.v; durum.ata("son", t.v); } return; }
    if (y.mod === 0) {
      if (icinde(DUGME, px, py)) {
        if (b && y.oyun.bitti) durum.ata("bolum", durum.deger.bolum + 1);
        else if (y.durumu === "bitti") { y.durumu = "hazir"; y.tahmin = null; }
        else if (y.durumu === "hazir") {
          if (!b && y.tahmin == null) y.uyar = performance.now();
          else { y.durumu = "kosuyor"; y.t0 = performance.now() - (durum.azHareket ? 1e7 : 0); }
        }
        return;
      }
      if (y.durumu === "kosuyor") return;
      for (const ad of ["A", "B"]) if (icinde(arabaYeri(y, ad, 0), px, py, 14)) { y.durumu = "hazir"; y.tut = { ad, py, m: y.m[ad] }; }
      return;
    }
    if (b && y.oyun.bitti && icinde(DUGME, px, py)) { durum.ata("bolum", durum.deger.bolum + 1); return; }
    for (const yon of [-1, 1]) if (Math.hypot(px - kulpX(y.F, yon), py - 190) < 40) {
      if (!b && y.tahmin == null) y.uyar = performance.now();
      else y.tut = { yon, px, F: y.F };
    }
    return;
  }
  if (!y.tut) return;
  if (tur === "birak") {
    const b = gorevi(durum.deger);
    if (b && y.mod === 1 && y.F > 0) { dene(y.oyun, basarili(b, y.m, y.F), `A ve B: ${nb(y.F, "N", 0)}. Hedef 14 N`); durum.ata("son", y.oyun.deneme); }
    y.tut = null; return;
  }
  if (y.mod === 0) y.m[y.tut.ad] = Math.round(sinirla(y.tut.m + (y.tut.py - py) * 0.8, 20, 100) / 10) * 10;
  else y.F = Math.round(sinirla(y.tut.F + (px - y.tut.px) * y.tut.yon / 4, 0, 20));
}

export function okumalar(d, t, durum) {
  if (!durum) return [];
  const y = hazirla(durum);
  if (y.mod === 1) {
    const g = y.tahmin == null && !gorevi(d) ? null : gostergeler(y.F);
    return [{ ad: "A dinamometresi", deger: g ? String(g.A) : "?", birim: "N" }, { ad: "B dinamometresi", deger: g ? String(g.B) : "?", birim: "N" }];
  }
  const goster = y.durumu === "bitti";
  return [
    { ad: "Kuvvet (A ve B)", deger: goster ? String(KUVVET) : "?", birim: "N" },
    { ad: "İvme A / B", deger: goster ? `${sayiTR(KUVVET / y.m.A, 2)} / ${sayiTR(KUVVET / y.m.B, 2)}` : "?", birim: "m/s²" },
    { ad: "Son hız A / B", deger: goster ? `${sayiTR(hiz(y.m.A, TEMAS), 2)} / ${sayiTR(hiz(y.m.B, TEMAS), 2)}` : "?", birim: "m/s" },
  ];
}

// ---------- Çizim ----------
function yay(ctx, x0, x1, y, n = 7) {
  const nk = [[x0, y]];
  for (let i = 1; i < 2 * n; i++) nk.push([x0 + (x1 - x0) * i / (2 * n), y + (i % 2 ? -11 : 11)]);
  nk.push([x1, y]);
  kalem(ctx, nk, TC.konum, 2);
}
const kulp = (ctx, x, y, renk) => { ctx.beginPath(); ctx.arc(x, y, 14, 0, 7); ctx.fillStyle = alfaRenk(renk, 0.25); ctx.fill(); tebesirCiz(ctx, renk, 2.2); };

function arabalar(ctx, y, d, t) {
  kalem(ctx, [[14, ZEMIN], [626, ZEMIN]], TC.cizgi, 2.4);
  for (let x = 30; x < 626; x += PX) kalem(ctx, [[x, ZEMIN], [x, ZEMIN + 7]], TC.soluk, 1.2);
  yaz(ctx, `çentik aralığı 1${NS}m`, 626, ZEMIN + 22, { capa: "trailing", renk: TC.soluk });
  const A = arabaYeri(y, "A", t), B = arabaYeri(y, "B", t), temas = y.durumu !== "hazir" && t < TEMAS;
  // Yay A'ya bağlı; ayrıldıktan sonra doğal boyda kalır
  const yaySon = y.durumu === "hazir" || temas ? B.x : A.x + A.w + 44 + yol(y.m.A, TEMAS) * PX + yol(y.m.B, TEMAS) * PX;
  yay(ctx, A.x + A.w, Math.min(yaySon, B.x), ZEMIN - 46);
  for (const [ad, b] of [["A", A], ["B", B]]) {
    kutu(ctx, b.x, b.y, b.w, b.h, { renk: y.tut?.ad === ad ? TC.konum : TC.cizgi });
    for (const cx of [b.x + 13, b.x + b.w - 13]) { ctx.beginPath(); ctx.arc(cx, ZEMIN - 9, 9, 0, 7); ctx.fillStyle = TC.alt; ctx.fill(); tebesirCiz(ctx, TC.cizgi, 2); }
    yaz(ctx, ad, b.x + b.w / 2, b.y + 18, { ag: 700, capa: "center", renk: TC.cizgi });
    yaz(ctx, `${y.m[ad]}`, b.x + b.w / 2, b.y + 41, { capa: "center", renk: TC.cizgi });
  }
  yaz(ctx, "kg (arabayı ↕ sürükle)", 16, ZEMIN + 22, { renk: TC.soluk });
  const merkez = (b) => b.x + b.w / 2;
  if (temas) {
    for (const [b, yon] of [[A, -1], [B, 1]]) {
      ok(ctx, merkez(b), 196, merkez(b) + yon * 96, 196, TC.kuvvet, 3.6);
      etiket(ctx, nb(KUVVET, "N", 0), merkez(b) + yon * 60, 170, TC.kuvvet);
    }
    for (const [ad, b, yon] of [["A", A, -1], ["B", B, 1]]) ok(ctx, merkez(b), 136, merkez(b) + yon * KUVVET / y.m[ad] * 14, 136, TC.ivme, 3);
    etiket(ctx, "ivme", 320, 136, TC.ivme);
  } else if (y.durumu !== "hazir") {
    for (const [ad, b, yon] of [["A", A, -1], ["B", B, 1]]) ok(ctx, merkez(b), 196, merkez(b) + yon * hiz(y.m[ad], t) * 24, 196, TC.hiz, 3.2);
    etiket(ctx, "hız", 320, 196, TC.hiz);
  }
  if (y.durumu === "bitti") {
    // Temas anının kaydı: eşit ve zıt iki kuvvet
    ok(ctx, 314, 96, 214, 96, TC.kuvvet, 3.6); ok(ctx, 326, 96, 426, 96, TC.kuvvet, 3.6);
    etiket(ctx, `${nb(KUVVET, "N", 0)} (A'ya)`, 206, 96, TC.kuvvet, "trailing"); etiket(ctx, `${nb(KUVVET, "N", 0)} (B'ye)`, 434, 96, TC.kuvvet, "leading");
    etiket(ctx, `Temas süresince (${nb(TEMAS, "s", 1)})`, 320, 64, TC.cizgi);
  }
}

function dinamometre(ctx, x0, x1, F, deger, ad) { // x0: kanca (orta), x1: kulp
  const yon = Math.sign(x1 - x0), govde0 = x0 + yon * 40, govde1 = govde0 + yon * 118, sol = Math.min(govde0, govde1);
  kalem(ctx, [[x0, 190], [govde0 + yon * 3 * F, 190]], TC.cizgi, 2.4);
  kutu(ctx, sol, 168, 118, 44);
  for (let n = 0; n <= 20; n += 5) kalem(ctx, [[govde0 + yon * (20 + 4 * n), 168], [govde0 + yon * (20 + 4 * n), 176]], TC.soluk, 1.3);
  const ibre = govde0 + yon * (20 + 4 * F);
  kalem(ctx, [[ibre, 170], [ibre, 210]], TC.konum, 3);
  kalem(ctx, [[govde1, 190], [x1, 190]], TC.cizgi, 2.4);
  yaz(ctx, ad, sol + 59, 148, { ag: 700, capa: "center", renk: TC.cizgi });
  etiket(ctx, deger, sol + 59, 236, TC.konum);
}

export function ciz(ctx, w, h, durum) {
  const y = hazirla(durum), d = durum.deger;
  if (y.durumu === "kosuyor" && gecen(y, d) >= SON) {
    y.durumu = "bitti";
    const b = gorevi(d);
    if (b) dene(y.oyun, basarili(b, y.m, y.F), `Sonuç: A ${sayiTR(hiz(y.m.A, TEMAS), 2)}, B ${sayiTR(hiz(y.m.B, TEMAS), 2)}. Tekrar!`);
    durum.ata("son", (d.son ?? 0) + 1);
  }
  const t = y.durumu === "hazir" ? 0 : y.durumu === "bitti" ? SON : gecen(y, d);
  zemin(ctx, w, h, durum.azHareket ? 1 : akici((performance.now() - y.dogdu) / 900));
  const b = gorevi(d), o = y.oyun;
  const uyari = y.uyar && performance.now() - y.uyar < 1500 && y.tahmin == null;
  let metin = "Kim daha büyük kuvvet uygular? Tahmin et.", renk = TC.cizgi;
  if (uyari) { metin = "Önce alttan bir tahmin seç!"; renk = TC.ivme; }
  const sonucMetni = () => (y.tahmin === 1 ? "Doğru tahmin: kuvvetler eşit, yönleri zıt" : "Tahmin tutmadı: kuvvetler eşit, yönleri zıt");
  if (b) {
    metin = o.bitti ? "Hedefe ulaştın!" : o.mesaj && (y.durumu === "bitti" || y.mod === 1) ? o.mesaj : b.gorev;
    renk = o.bitti ? TC.konum : metin === o.mesaj ? TC.ivme : TC.cizgi;
  }
  let dugmeAdi = y.durumu === "bitti" ? "BAŞA AL" : "BIRAK";
  if (b && o.bitti) dugmeAdi = d.bolum < SERBEST - 1 ? "SONRAKİ" : "SERBEST";

  if (y.mod === 0) {
    arabalar(ctx, y, d, t);
    if (!b) {
      if (y.durumu === "hazir" && y.tahmin != null) metin = "Tahminin seçildi: BIRAK";
      if (y.durumu === "kosuyor") metin = "";
      if (y.durumu === "bitti") { metin = sonucMetni(); renk = y.tahmin === 1 ? TC.konum : TC.ivme; }
    }
    yaz(ctx, y.durumu === "bitti" ? "Kütlesi küçük olan daha çok ivmelenir." : "Aradaki yay sıkıştırılmış.", 320, 351, { capa: "center", renk: y.durumu === "bitti" ? TC.cizgi : TC.soluk });
    dugme(ctx, DUGME, dugmeAdi, { dolu: dugmeAdi !== "BAŞA AL", soluk: y.durumu === "kosuyor" });
  } else {
    const F = y.F, oku = y.tahmin == null && !b ? "?" : nb(F, "N", 0);
    dinamometre(ctx, 320, kulpX(F, -1), F, oku, "A");
    dinamometre(ctx, 320, kulpX(F, 1), F, oku, "B");
    ctx.beginPath(); ctx.arc(320, 190, 6, 0, 7); ctx.fillStyle = tebesir(ctx, TC.cisim, "yazi"); ctx.fill();
    for (const yon of [-1, 1]) kulp(ctx, kulpX(F, yon), 190, TC.hiz);
    if (F > 0 && (y.tahmin != null || b)) {
      ok(ctx, 314, 92, 314 - 6 * F - 14, 92, TC.kuvvet, 3.6); ok(ctx, 326, 92, 326 + 6 * F + 14, 92, TC.kuvvet, 3.6);
      etiket(ctx, "A'ya etkiyen", 130, 118, TC.kuvvet); etiket(ctx, "B'ye etkiyen", 510, 118, TC.kuvvet);
    }
    yaz(ctx, "Bir kulpu dışarı doğru sürükle", 320, 300, { capa: "center", renk: TC.soluk });
    yaz(ctx, "Öteki öğrenci ucunu sabit tutuyor.", 320, 330, { capa: "center", renk: TC.soluk });
    if (!b && y.tahmin != null) { metin = F > 0 ? sonucMetni() : "Şimdi kulpu çek ve iki değeri oku"; renk = F > 0 && y.tahmin !== 1 ? TC.ivme : F > 0 ? TC.konum : TC.cizgi; }
    if (b && o.bitti) dugme(ctx, DUGME, dugmeAdi, { dolu: true });
  }
  if (b) {
    yildizlar(ctx, o);
    yaz(ctx, metin, 108, 26, { ag: 700, renk });
    yaz(ctx, `Görev ${d.bolum + 1}${y.mod === 0 ? ": kütleleri ayarla, bırak" : ""}`, 16, 390, { ag: 700, renk: TC.soluk });
    oyunKartlari(ctx, o, b, durum, 14, 316, 494, y.durumu === "kosuyor" || !!y.tut);
  } else {
    yaz(ctx, metin, 320, 28, { ag: 700, capa: "center", renk });
    for (const r of dugmeler()) dugme(ctx, r, r.ad, { dolu: y.tahmin === r.v, renk: TC.hiz, soluk: y.durumu !== "hazir" && y.tahmin !== r.v });
  }
}
