// Deney sahnelerinin ortak çizim yardımcıları (cizim.js'e ek; yalnızca deney sahnelerinde kullanılır).
import { RENK, yazi, yaziGenisligi, yuvarlakDikdortgen, alfaRenk } from "../anim/cizim.js";

/** Metni en çok `genislik` px olacak satırlara böler (kelime kelime; yazi() ile aynı yazı tipi). */
export function satirlaraBol(ctx, metin, genislik, boyut = 20, kalin = false) {
  const satirlar = [];
  let simdiki = "";
  for (const kelime of String(metin).split(" ")) {
    const aday = simdiki ? `${simdiki} ${kelime}` : kelime;
    if (simdiki && yaziGenisligi(ctx, aday, boyut, kalin) > genislik) { satirlar.push(simdiki); simdiki = kelime; } else simdiki = aday;
  }
  if (simdiki) satirlar.push(simdiki);
  return satirlar;
}

/** Çok satırlı yazı; bitiş y'sini döndürür. (x, y) ilk satırın üst-sol köşesi. */
export function paragrafYaz(ctx, metin, x, y, genislik, { boyut = 20, renk = RENK.ikincil, kalin = false, satirAraligi = 1.25, hiza = "left" } = {}) {
  const adim = Math.round(boyut * satirAraligi);
  for (const s of satirlaraBol(ctx, metin, genislik, boyut, kalin)) {
    yazi(ctx, s, hiza === "center" ? x + genislik / 2 : x, y, { boyut, kalin, renk, hiza, taban: "top" });
    y += adim;
  }
  return y;
}

/** Yüzey renginde, ince kenarlı kutu; vurgu verilirse kalın, renkli kenar (Swift SimplePendulumInstrumentBox). */
export function kutu(ctx, x, y, w, h, vurgu = null) {
  yuvarlakDikdortgen(ctx, x, y, w, h, 12);
  ctx.fillStyle = RENK.yuzey; ctx.fill();
  ctx.strokeStyle = vurgu ?? RENK.cizgi; ctx.lineWidth = vurgu ? 3 : 1.5; ctx.stroke();
}

/** Genişliğe sığana kadar yazı boyunu küçültür (Swift shrinkable); en küçük `enAz` px (≥ 20). */
export function sigdir(ctx, metin, genislik, boyut, kalin = false, enAz = 20) {
  while (boyut > enAz && yaziGenisligi(ctx, metin.replace(/\*/g, ""), boyut, kalin) > genislik) boyut -= 1;
  return boyut;
}

export { alfaRenk };
