// Sabit hızlı hareket (FİZ.10.1.1): yatay yolda araç; konum–zaman ve hız–zaman grafikleri hareketle birlikte çizilir.
// Birebir taşıma: FizikDers/Views/MotionSimulation.swift (allowsAcceleration: false); ortak gövde _dogrusalHareket.js.
import { HIZ_ARALIGI, hareketCiz, hareketAciklama } from "./_dogrusalHareket.js";

export const ayarlar = [
  { id: "initialVelocity", ad: "Hız *v*", min: HIZ_ARALIGI[0], max: HIZ_ARALIGI[1], adim: 1, varsayilan: 4, birim: "m/s", ondalik: 0 },
];
export const zamanli = true;
export const aciklama = (deger) => hareketAciklama(deger, false);
export const ciz = (ctx, w, h, durum) => hareketCiz(ctx, w, h, durum, false);

// Swift'te duraklı açılır (Oynat'a basılınca başlar).
export const baslangicDuraklat = true;
