// `rubMagnetize` sahnesi (11. sınıf Elektrik, Manyetik Alan): çelik iğnenin mıknatısla sürtülerek mıknatıslanması. Yalnızca web (Swift yok).
// Fizik (niteliksel): demirin/çeliğin içindeki küçük mıknatıs bölgeleri (domenler) başta gelişigüzel dizilidir, iğnenin toplam alanı yoktur.
//   Bir mıknatısın AYNI kutbu iğne boyunca hep aynı yönde sürtülür, geri dönerken iğneden uzaklaştırılır (havadan). Her sürtmede bölgeler biraz
//   daha aynı yöne döner. Kutup N, soldan sağa sürtülürse: iğnenin başladığı uç N, bittiği uç S olur (bölgelerin N uçları sola bakar).
//   Pusula: iğnenin N ucu pusulanın N ucunu iter, S ucu çeker; iki uçta da pusulanın N ucu sola bakar.
// Görünüş (Enerji ünitesi stili): iğne, mıknatıs ve pusulalar 3B laboratuvarda (elektrik3d.js); büyütülmüş bölgeler, oklar, yazılar 2B.
import { yazi, zenginYazi, yumusat, alfaRenk, sinirla, yuvarlakDikdortgen } from "../anim/cizim.js";
import { etema, pusula as pusula3, R3 } from "../anim/elektrik3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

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
const INK = etema.yazi, SOFT = etema.ikincil;
const mix = (a, b, t) => {
  const c = (s) => ((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t;
  return (Math.round(c(16)) << 16) | (Math.round(c(8)) << 8) | Math.round(c(0));
};
const hex = (n) => "#" + n.toString(16).padStart(6, "0");
const MX = 28, MH = 36, MY_TEMAS = YI - 6 - MH;     // mıknatıs genişliği, yarı yükseklik, N kutbunun merkez y'si (temasta)

function kucukMiknatis(ctx, x, y, aci, boy = 40, kal = 16) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(aci);
  ctx.fillStyle = hex(R3.kuzey); ctx.fillRect(0, -kal / 2, boy / 2, kal);
  ctx.fillStyle = hex(R3.guney); ctx.fillRect(-boy / 2, -kal / 2, boy / 2, kal);
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.strokeRect(-boy / 2, -kal / 2, boy, kal);
  ctx.restore();
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare);
  const rubBasladi = kare.basladi("rub");
  const m = miknatisKonumu(Math.min(d.t, SUR_SAYISI * SUR_SURESI - 1e-6));
  const havada = m.temas ? 0 : (m.havada ?? 0);
  const my = m.temas ? MY_TEMAS : MY_TEMAS - 62 * havada;
  const cik = yumusat(kare.ilerleme("magnet"));       // mıknatıs iğneden uzaklaşır (yukarı)
  const mx = rubBasladi ? m.x : X0, myy = (rubBasladi ? my : MY_TEMAS - 62) - 150 * cik;      // sürtmeden önce iğnenin sol ucunda havada bekler
  const miknatisGorunur = cik < 0.98;
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, etema.ust); bg.addColorStop(1, etema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

  const a = d.kutup > 0 ? d.kutup : d.ort;
  const solRenk = mix(R3.celik, R3.kuzey, d.ort), sagRenk = mix(R3.celik, R3.guney, d.ort);
  const pAci = -PI / 2 - (PI / 2) * d.pusula;          // pusula N ucu: yukarıdan sola (−π/2 → −π)
  const boyutlu = lab?.ciz(ctx, g => {
    const orta = (X0 + X1) / 2, yar = (X1 - X0) / 2;
    g.kutu(orta - yar / 2, YI, 0, yar, 12, 12, solRenk, 1, 0.6);
    g.kutu(orta + yar / 2, YI, 0, yar, 12, 12, sagRenk, 1, 0.6);
    if (miknatisGorunur) {
      g.kutu(mx, myy + MH / 2, 0, MX, MH - 1, MX, R3.kuzey, 1, 0.3);
      g.kutu(mx, myy - MH / 2, 0, MX, MH - 1, MX, R3.guney, 1, 0.3);
    }
    if (kare.basladi("compass")) { pusula3(g, 545, YI - 4, pAci, { r: 17, yukseklik: 6 }); pusula3(g, 40, YI - 4, pAci, { r: 17, yukseklik: 6 }); }
  });
  if (!boyutlu) {
    ctx.fillStyle = hex(solRenk); ctx.fillRect(X0, YI - 6, (X1 - X0) / 2, 12);
    ctx.fillStyle = hex(sagRenk); ctx.fillRect((X0 + X1) / 2, YI - 6, (X1 - X0) / 2, 12);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(X0, YI - 6, X1 - X0, 12);
    if (miknatisGorunur) {
      ctx.fillStyle = hex(R3.kuzey); ctx.fillRect(mx - MX / 2, myy, MX, MH); ctx.fillStyle = hex(R3.guney); ctx.fillRect(mx - MX / 2, myy - MH, MX, MH);
      ctx.strokeStyle = INK; ctx.strokeRect(mx - MX / 2, myy - MH, MX, 2 * MH);
    }
    if (kare.basladi("compass")) for (const x of [40, 545]) {
      ctx.beginPath(); ctx.arc(x, YI - 4, 17, 0, 2 * PI); ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
      ctx.save(); ctx.translate(x, YI - 4); ctx.rotate(pAci); ctx.fillStyle = hex(R3.kuzey); ctx.fillRect(0, -3, 14, 6); ctx.fillStyle = "#8A93A3"; ctx.fillRect(-14, -3, 14, 6); ctx.restore();
    }
  }
  void a;

  // Etiketler: iğne ve mıknatıs
  zenginYazi(ctx, "çelik iğne", X0, YI + 25, { boyut: 20, kalin: true, renk: INK, taban: "middle" });
  if (miknatisGorunur) {
    zenginYazi(ctx, "N", mx, myy + MH / 2, { boyut: 20, kalin: true, renk: "#FFFFFF", hiza: "center", taban: "middle" });
    zenginYazi(ctx, "S", mx, myy - MH / 2, { boyut: 20, kalin: true, renk: "#FFFFFF", hiza: "center", taban: "middle" });
    if (m.ilerliyor && d.miknatis) { zenginYazi(ctx, "sürtme yönü →", 12, 26, { boyut: 20, kalin: true, renk: etema.kuvvet, taban: "middle" }); }
    else if (d.miknatis) zenginYazi(ctx, "geri dönüş: havadan", 12, 26, { boyut: 20, kalin: true, renk: SOFT, taban: "middle" });
    if (rubBasladi) zenginYazi(ctx, `${Math.min(SUR_SAYISI, m.sur + (m.ilerliyor ? 1 : 1))}. sürtme`, 12, 52, { boyut: 20, kalin: true, renk: INK, taban: "middle" });
  }
  if (d.kutup > 0.05) {
    ctx.globalAlpha = d.kutup;
    zenginYazi(ctx, "N", X0 - 10, YI - 28, { boyut: 24, kalin: true, renk: etema.kuzey, hiza: "center", taban: "middle" });
    zenginYazi(ctx, "S", X1 + 10, YI - 28, { boyut: 24, kalin: true, renk: etema.guney, hiza: "center", taban: "middle" });
    zenginYazi(ctx, "iğne artık mıknatıs", w / 2 + 10, 40, { boyut: 22, kalin: true, renk: INK, hiza: "center", taban: "middle" });
    ctx.globalAlpha = 1;
  }
  if (kare.basladi("compass")) {
    const p = d.pusula; ctx.globalAlpha = Math.min(1, p * 3);
    zenginYazi(ctx, "pusulanın N ucu: iğnenin S ucuna çekilir, N ucundan itilir", w / 2, 94, { boyut: 20, kalin: true, renk: INK, hiza: "center", taban: "middle" });
    ctx.globalAlpha = 1;
  }

  // Büyütülmüş görünüş: bölgeler
  const iy = 266, ih = 120;
  yuvarlakDikdortgen(ctx, 14, iy - 10, w - 28, ih + 20, 10);
  ctx.fillStyle = "rgba(251,250,244,0.94)"; ctx.fill(); ctx.strokeStyle = alfaRenk("#7F95AA", 0.8); ctx.lineWidth = 1.5; ctx.stroke();
  ctx.strokeStyle = alfaRenk(SOFT, 0.5); ctx.lineWidth = 1.2; ctx.setLineDash([4, 5]);
  ctx.beginPath(); ctx.moveTo(X0, YI + 6); ctx.lineTo(14, iy - 10); ctx.moveTo(X1, YI + 6); ctx.lineTo(w - 14, iy - 10); ctx.stroke(); ctx.setLineDash([]);
  zenginYazi(ctx, "Büyütülmüş görünüş: bölgeler", 26, iy + 6, { boyut: 20, kalin: true, renk: INK, taban: "middle" });
  for (let i = 0; i < SATIR; i++) for (let j = 0; j < SUTUN; j++) {
    const aci = bolgeAcisi(j, i, d.hs[j]);
    kucukMiknatis(ctx, sutunX(j), iy + 50 + i * 42, aci);
  }
  // Alt yazı: kırmızı N, mavi S
  ctx.fillStyle = hex(R3.kuzey); ctx.fillRect(w - 112, iy - 4, 14, 14); ctx.fillStyle = hex(R3.guney); ctx.fillRect(w - 62, iy - 4, 14, 14);
  yazi(ctx, "N", w - 94, iy + 6, { boyut: 20, kalin: true, renk: INK, taban: "middle" });
  yazi(ctx, "S", w - 44, iy + 6, { boyut: 20, kalin: true, renk: INK, taban: "middle" });
  ctx.restore();
}
