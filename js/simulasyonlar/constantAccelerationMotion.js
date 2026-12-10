// Sabit ivmeli hareket (FİZ.10.1.3): yatay yolda araç; konum–zaman, hız–zaman ve ivme–zaman grafikleri hareketle birlikte çizilir.
// Birebir taşıma: FizikDers/Views/MotionSimulation.swift (allowsAcceleration: true); ortak gövde _dogrusalHareket.js.
import { HIZ_ARALIGI, IVME_ARALIGI, hareketCiz, hareketAciklama } from "./_dogrusalHareket.js";

export const ayarlar = [
  { id: "initialVelocity", ad: "İlk hız *v*₀", min: HIZ_ARALIGI[0], max: HIZ_ARALIGI[1], adim: 1, varsayilan: 2, birim: "m/s", ondalik: 0 },
  { id: "acceleration", ad: "İvme *a*", min: IVME_ARALIGI[0], max: IVME_ARALIGI[1], adim: 0.5, varsayilan: 1, birim: "m/s²", ondalik: 1 },
];
export const zamanli = true;
export const aciklama = (deger) => hareketAciklama(deger, true);
export const ciz = (ctx, w, h, durum) => hareketCiz(ctx, w, h, durum, true);

// Swift'te duraklı açılır (Oynat'a basılınca başlar).
export const baslangicDuraklat = true;
