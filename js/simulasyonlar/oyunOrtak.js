// Simülasyon oyunlarının ortak parçaları (görev, deneme sayısı, adım adım ipucu, kısa çözüm; teknik çizim stili).
// targetShotGame'deki oyun akışının sonraki konularda da kullanılacak hâli. Fizik içermez.
//
// Kullanım:
//   bölüm = { ad, gorev, ipucu: [..], cozum }
//   const o = oyunKur(y, anahtar, durum)      // anahtar (bölüm) değişince sıfırlanır; o.yeni === true ise düzeneği kur
//   dene(o, basarili, mesaj)                  // bir deneme bitti
//   ciz: oyunKartlari(ctx, o, bolum, durum, x, y, w)
import { TC, alfaRenk, yaz, olc, tebesirCiz } from "../anim/teknikCizim.js";

export { dugme, icinde } from "../anim/teknikCizim.js";

/** Oyun durumunu `y.oyun` içinde tutar; `anahtar` değişince yeniden başlar. */
export function oyunKur(y, anahtar, durum) {
  if (y.oyun?.anahtar === anahtar) { y.oyun.yeni = false; return y.oyun; }
  y.oyun = { anahtar, yeni: true, deneme: 0, bitti: false, mesaj: "", ipucuBas: durum.deger.ipucu ?? 0 };
  return y.oyun;
}

export function dene(o, basarili, mesaj = "") {
  if (o.bitti) return;
  o.deneme++; o.mesaj = mesaj;
  if (basarili) o.bitti = true;
}

/** Metni en çok `gen` genişliğinde satırlara böler (yazı 20 px kalır). */
export function satirlaraBol(ctx, metin, gen, ag = 600) {
  const l = [""];
  for (const s of String(metin).split(" ")) {
    const aday = l[l.length - 1] ? `${l[l.length - 1]} ${s}` : s;
    if (l[l.length - 1] && olc(ctx, aday, ag) > gen) l.push(s); else l[l.length - 1] = aday;
  }
  return l;
}

/** Çerçeveli metin kartı; her madde gerektiğinde alt satıra geçer. İlk maddenin rengi vurgulu. */
export function kart(ctx, maddeler, x, y, w, renk = TC.konum) {
  const satirlar = maddeler.flatMap((m, i) => satirlaraBol(ctx, m, w - 24).map((s) => [s, i ? TC.cizgi : renk]));
  const h = satirlar.length * 26 + 14;
  ctx.fillStyle = alfaRenk(TC.kart, 0.95); ctx.fillRect(x, y, w, h);
  ctx.beginPath(); ctx.rect(x, y, w, h); tebesirCiz(ctx, alfaRenk(renk, 0.75), 1.4);
  satirlar.forEach(([s, r], i) => yaz(ctx, s, x + 12, y + 20 + i * 26, { ag: 600, renk: r }));
  return h;
}

/** Görev bitince kısa çözüm; bitmeden "İpucu" düğmesine her basışta bir satır daha. `gizle`: hareket sürerken. */
export function oyunKartlari(ctx, o, bolum, durum, x, y, w, gizle = false) {
  if (gizle) return;
  if (o.bitti) { kart(ctx, ["Görev tamam!", bolum.cozum], x, y, w); return; }
  const adet = Math.min((durum.deger.ipucu ?? 0) - o.ipucuBas, bolum.ipucu.length);
  if (adet > 0) kart(ctx, bolum.ipucu.slice(0, adet), x, y, w);
}
