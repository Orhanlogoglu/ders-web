// "Nereye düşecek?" oyunu (11. sınıf, İki Boyutta Sabit İvmeli Hareket; web'e özel, 2026-12-23).
// targetShotGame'in tersi: atış bellidir; öğrenci hesaplayıp sepeti düşme noktasına (iki topta halkayı buluşma noktasına) sürükler.
// Tutmazsa yol ve doğru nokta görünür, sonraki deneme yeni sayılarla kurulur. Teknik çizim stili.
import { TC, tebesirCiz, zemin, kalem, ok, top, etiket, yaz, ustYaz, saydam, alfaRenk, sinirla, akici, ipucuYeri } from "../anim/teknikCizim.js";
import { G, NS, sc, konum, ucus, ex, ey, taraliBlok } from "./targetShotGame.js";
import { oyunKur, dene, yildizlar, oyunKartlari } from "./oyunOrtak.js";

const say = (v, b = 2) => String(+v.toFixed(b) || 0).replace(".", ",").replace("-", "−");
const nb = (v, birim, b = 2) => say(v, b) + NS + birim;
export const PAY = 1; // sepetin yarı genişliği (m)

// ---------- Fizik (çizimden bağımsız) ----------
/** Topun t anındaki yeri; esnek duvarda yatay hız yön değiştirir. */
export function yer(s, t, ikinci = false) {
  if (ikinci) return { x: s.d - s.v2 * t, y: s.h - G * t * t / 2 };
  const p = konum(s.v, s.aci, s.h, t);
  return s.duvar && p.x > s.duvar ? { x: 2 * s.duvar - p.x, y: p.y } : p;
}
/** Atışın bitişi: { t, x, y }. İki topta buluşma, ötekilerde yere düşme. */
export function bitis(s) {
  if (s.d) { const t = s.d / (s.v + s.v2); return { t, ...yer(s, t) }; }
  const t = ucus(s.v, s.aci, s.h); return { t, x: yer(s, t).x, y: 0 };
}

// ---------- Bölümler ----------
const atis = (h, v, aci) => ({ h, v, aci });
export const BOLUMLER = [
  { ad: "Yatay", gorev: "Top nereye düşer? Sepeti oraya sürükle.", sayilar: [atis(20, 15, 0), atis(5, 24, 0), atis(20, 12, 0), atis(5, 17, 0), atis(20, 18, 0)],
    ipucu: () => ["Düşüş süresi yalnız yüksekliğe bağlı", "*h* = ½·*g*·*t*² ile *t*'yi bul", "Yatayda hız sabit: *x* = *v*·*t*"],
    cozum: (s, b) => `*t* = ${nb(b.t, "s")},  *x* = ${say(s.v)}·${say(b.t)} = ${nb(b.x, "m")}` },
  { ad: "Eğik", gorev: "Top yerden atılıyor. Sepeti düşeceği yere koy.", sayilar: [atis(0, 20, 37), atis(0, 15, 53), atis(0, 20, 53), atis(0, 15, 37)],
    ipucu: (s) => [`sin ${s.aci}° = ${say(sc(s.aci)[0])},  cos ${s.aci}° = ${say(sc(s.aci)[1])}`, "Uçuş süresi: *t* = 2·*v*ᵧ / *g*", "Menzil: *x* = *v*ₓ·*t*"],
    cozum: (s, b) => `*t* = 2·${say(s.v * sc(s.aci)[0])}/10 = ${nb(b.t, "s")},  *x* = ${say(s.v * sc(s.aci)[1])}·${say(b.t)} = ${nb(b.x, "m")}` },
  { ad: "Yüksekten", gorev: "Yüksekten, yukarı doğru eğik atış: nereye düşer?", sayilar: [atis(15, 12.5, 53), atis(8, 10, 37), atis(18, 15, 37), atis(12.5, 12.5, 37)],
    ipucu: (s) => [`*v*ᵧ = ${nb(s.v * sc(s.aci)[0], "m/s")} yukarı`, `0 = ${say(s.h)} + ${say(s.v * sc(s.aci)[0])}·*t* − 5·*t*²`, "*x* = *v*ₓ·*t*"],
    cozum: (s, b) => `*t* = ${nb(b.t, "s")},  *x* = ${say(s.v * sc(s.aci)[1])}·${say(b.t)} = ${nb(b.x, "m")}` },
  { ad: "İki top", gorev: "Aynı anda atılıyorlar. Halkayı buluşacakları yere sürükle.", sayilar: [[20, 30, 12, 8], [20, 40, 15, 10], [15, 36, 10, 14], [20, 24, 10, 14]].map(([h, d, v, v2]) => ({ h, d, v, v2, aci: 0 })),
    ipucu: (s) => ["Yatayda birbirlerine yaklaşırlar:", `*t* = ${s.d} / (${s.v} + ${s.v2})`, "*x* = *v*₁·*t*,  *y* = *h* − 5·*t*²"],
    cozum: (s, b) => `*t* = ${nb(b.t, "s")},  *x* = ${nb(b.x, "m")},  *y* = ${say(s.h)} − ${say(5 * b.t * b.t)} = ${nb(b.y, "m")}` },
  { ad: "Sekme (ek)", gorev: "Esnek duvar yatay hızı tersine çevirir. Top nereye düşer?", sayilar: [[20, 15, 20], [20, 16, 22], [20, 14, 18]].map(([h, v, duvar]) => ({ h, v, aci: 0, duvar })),
    ipucu: () => ["Duvar düşüş süresini değiştirmez", "Duvar olmasa: *x* = *v*·*t*", "Duvarı geçen kısmı geri katla"],
    cozum: (s, b) => `Duvarsız ${nb(s.v * b.t, "m")};  geri katla: 2·${s.duvar} − ${say(s.v * b.t)} = ${nb(b.x, "m")}` },
  { ad: "Rastgele" },
];
const sec = (l, rnd) => l[Math.floor(rnd() * l.length)];
/** Rastgele bölüm: ilk dört türden biri, düşme noktası çizime sığan sayılarla. */
export function rastgele(rnd = Math.random) {
  for (;;) {
    const i = Math.floor(rnd() * 4), v = 8 + Math.floor(rnd() * 13);
    const s = i === 0 ? atis(sec([5, 20], rnd), v, 0) : i === 1 ? atis(0, v, sec([37, 53], rnd)) : i === 2 ? { ...sec(BOLUMLER[2].sayilar, rnd) } : { h: 20, d: sec([24, 30, 36, 40], rnd), v, v2: 8 + Math.floor(rnd() * 9), aci: 0 };
    const b = bitis(s);
    if (b.x < 8 || b.x > 39.5 || (s.d && b.y < 2) || Math.abs(b.t * 100 - Math.round(b.t * 100)) > 1e-6) continue;
    return { i, s };
  }
}

export const ayarlar = [
  { id: "bolum", ad: "Bölüm", tur: "secim", secenekler: BOLUMLER.map((b, i) => `${i + 1} ${b.ad}`), varsayilan: 0 },
  { id: "ipucu", ad: "İpucu", tur: "dugme" },
];
export const formuller = ["*x* = *v*ₓ·*t*", "*y* = *h* + *v*ᵧ·*t* − ½·*g*·*t*²"];
export const aciklama = (d) => `Top nereye düşecek oyunu, ${BOLUMLER[d.bolum]?.ad ?? ""} bölümü: sepeti ya da halkayı sürükleyin, sonra Gönder düğmesine basın.`;

// ---------- Durum ----------
const Y0 = ey(0), VPX = 5.2, DUGME = { x: 510, y: 14, w: 116, h: 42 };
function kur(y) {
  const r = y.bolum === 5 ? rastgele() : { i: y.bolum, s: BOLUMLER[y.bolum].sayilar[y.sira % BOLUMLER[y.bolum].sayilar.length] };
  Object.assign(y, { tur: BOLUMLER[r.i], s: r.s, son: bitis(r.s), tahmin: r.s.d ? { x: r.s.d / 2, y: 17 } : { x: r.s.duvar ? 3 : 6, y: 0 }, atis: null, asama: "hazir", mesaj: BOLUMLER[r.i].gorev, renk: TC.cizgi });
}
function hazirla(durum) {
  const y = durum.yerel, o = oyunKur(y, String(durum.deger.bolum), durum);
  if (o.yeni) { y.bolum = durum.deger.bolum; y.sira = 0; y.dogdu = performance.now(); kur(y); }
  return y;
}
const tuttu = (y) => Math.hypot(y.tahmin.x - y.son.x, y.tahmin.y - y.son.y) <= PAY + 1e-9;
function bitir(durum, y) {
  const iyi = tuttu(y); y.asama = "bitti"; y.varis = performance.now();
  dene(y.oyun, iyi);
  const c = y.tur.cozum(y.s, y.son);
  y.mesaj = c; y.renk = iyi ? TC.konum : TC.ivme;
  durum.ata("son", (durum.deger.son ?? 0) + 1);
}
function bas(durum, y) {
  if (y.asama === "ucus") return;
  if (y.asama === "hazir") { y.asama = "ucus"; y.t0 = performance.now() - (durum.azHareket ? 1e6 : 0); y.mesaj = ""; return; }
  if (!y.oyun.bitti) { y.sira++; y.oyun.ipucuBas = durum.deger.ipucu ?? 0; kur(y); durum.ata("son", (durum.deger.son ?? 0) + 1); return; }
  if (y.bolum < 5) durum.ata("bolum", y.bolum + 1); else { y.oyun = null; durum.ata("son", (durum.deger.son ?? 0) + 1); }
}
export function isaretci(tur, px, py, durum) {
  const y = hazirla(durum);
  if (tur === "bas") {
    if (px > DUGME.x - 8 && py < DUGME.y + DUGME.h + 8) { bas(durum, y); return; }
    y.tutuyor = y.asama === "hazir";
  }
  if (!y.tutuyor) return;
  if (tur === "birak") { y.tutuyor = false; return; }
  const yari = (v) => Math.round(v * 2) / 2, m = ex(1) - ex(0);
  y.tahmin.x = Math.min(Math.max(yari((px - ex(0)) / m), 1.5), y.s.d ? y.s.d - 1 : y.s.duvar ? y.s.duvar - 1.5 : 41);
  if (y.s.d) y.tahmin.y = Math.min(Math.max(yari((Y0 - py) / m), 0.5), y.s.h);
}
export function okumalar(d, t, durum) {
  if (!durum?.yerel) return [];
  const y = hazirla(durum);
  const s = y.s, bitti = y.asama === "bitti", l = [{ ad: s.d ? "*v*₁ ve *v*₂" : "Hız *v*", deger: s.d ? `${s.v} ve ${s.v2}` : say(s.v), birim: "m/s" }];
  if (s.aci) l.push({ ad: "Açı *θ*", deger: String(s.aci), birim: "°" });
  l.push(s.d ? { ad: "Ara uzaklık", deger: String(s.d), birim: "m" } : { ad: "Yükseklik *h*", deger: say(s.h), birim: "m" });
  l.push({ ad: "Süre *t*", deger: bitti ? say(y.son.t) : "?", birim: "s" }, { ad: s.d ? "Buluşma *x*" : "Düşme *x*", deger: bitti ? say(y.son.x) : "?", birim: "m" });
  return l;
}

// ---------- Çizim ----------
function sepet(ctx, x, vurgu) {
  const X = ex(x), g = ex(PAY) - ex(0), ust = Y0 - 26;
  ctx.beginPath(); ctx.moveTo(X - g, ust); ctx.lineTo(X - g + 4, Y0 - 1); ctx.lineTo(X + g - 4, Y0 - 1); ctx.lineTo(X + g, ust); ctx.closePath();
  ctx.fillStyle = alfaRenk(TC.konum, vurgu ? 0.35 : 0.16); ctx.fill(); tebesirCiz(ctx, TC.konum, 2.4);
  for (const k of [0.33, 0.66]) kalem(ctx, [[X - g + 4 * k, ust + 26 * k], [X + g - 4 * k, ust + 26 * k]], alfaRenk(TC.konum, 0.6), 1.2);
}
function arti(ctx, x, y, renk) { for (const k of [-1, 1]) kalem(ctx, [[x - 8, y - 8 * k], [x + 8, y + 8 * k]], renk, 3); }

export function ciz(ctx, w, h, durum) {
  const y = hazirla(durum), simdi = performance.now(), az = durum.azHareket;
  let t = y.asama === "ucus" ? (simdi - y.t0) / 1000 : 0;
  if (y.asama === "ucus" && t >= y.son.t) bitir(durum, y);
  if (y.asama === "bitti") t = y.son.t;
  const s = y.s, ucuyor = y.asama === "ucus", bitti = y.asama === "bitti", iyi = bitti && tuttu(y);
  zemin(ctx, w, h, az ? 1 : akici((simdi - y.dogdu) / 900));
  kalem(ctx, [[12, Y0], [w - 12, Y0]], TC.cizgi, 2);
  // Zemin ölçeği; tahmin etiketinin altına gelen sayı yazılmaz
  const tx = y.tahmin.x;
  for (let x = 0; x <= 40; x += 5) { kalem(ctx, [[ex(x), Y0], [ex(x), Y0 + (x % 10 ? 5 : 9)]], TC.cizgi, 1.4); if (x % 10 === 0 && Math.abs(x - tx) > 4.5 && !(bitti && !iyi && Math.abs(x - y.son.x) < 4.5)) yaz(ctx, x === 40 ? `40${NS}m` : String(x), ex(x), Y0 + 21, { renk: TC.soluk, capa: "center" }); }
  // Çıkış yerleri ve duvar
  const kule = (x, gen, yaziX, capa) => { taraliBlok(ctx, x, ey(s.h) + 10, gen, Y0 - ey(s.h) - 10); etiket(ctx, nb(s.h, "m"), yaziX, (ey(s.h) + Y0) / 2 + 20, TC.konum, capa); };
  if (s.h) kule(14, ex(0) - 14, ex(0) + 12, "leading");
  if (s.d) { const x = ex(s.d); taraliBlok(ctx, x, ey(s.h) + 10, Math.min(44, w - 14 - x), Y0 - ey(s.h) - 10); }
  if (s.duvar) { taraliBlok(ctx, ex(s.duvar) + 8, ey(21.5), 12, 21.5 * (ex(1) - ex(0))); etiket(ctx, `duvar ${nb(s.duvar, "m")}`, ex(s.duvar) + 28, ey(12), TC.konum, "leading"); }
  // Yol: yalnızca topun geçtiği kısım
  if (ucuyor || bitti) for (const iki of s.d ? [false, true] : [false]) {
    const nk = Array.from({ length: 81 }, (_, i) => { const p = yer(s, t * i / 80, iki); return [ex(p.x), ey(p.y)]; });
    kalem(ctx, nk, alfaRenk(TC.cizgi, bitti ? 0.8 : 0.6), 2.2, bitti ? { kesik: [7, 6] } : {});
  }
  // Tahmin
  const nefes = az || y.asama !== "hazir" ? 0 : 1.5 * Math.sin(simdi / 350);
  if (s.d) {
    const X = ex(tx), Y = ey(y.tahmin.y);
    if (!bitti) { kalem(ctx, [[X, Y], [X, Y0]], alfaRenk(TC.konum, 0.5), 1.2, { kesik: [5, 5] }); etiket(ctx, `${nb(tx, "m")}; ${nb(y.tahmin.y, "m")}`, X, Y - 28, TC.konum); }
    ctx.beginPath(); ctx.arc(X, Y, ex(PAY) - ex(0) + nefes, 0, 7); ctx.fillStyle = alfaRenk(TC.konum, 0.16); ctx.fill(); tebesirCiz(ctx, TC.konum, 2.4);
  } else { sepet(ctx, tx, y.tutuyor || iyi); if (!bitti || iyi || Math.abs(tx - y.son.x) > 5) etiket(ctx, nb(tx, "m"), ex(tx), Y0 + 21, TC.konum); }
  if (y.asama === "hazir") { const X = ex(tx), Y = s.d ? ey(y.tahmin.y) : Y0 - 42 - nefes; ipucuYeri(ctx, X + 24, s.d ? Y : Y0 - 14); for (const k of [-1, 1]) ok(ctx, X + k * 18, Y, X + k * 40, Y, alfaRenk(TC.konum, 0.75), 2); }
  if (bitti && !iyi) { arti(ctx, ex(y.son.x), ey(y.son.y), TC.ivme); if (!s.d) etiket(ctx, nb(y.son.x, "m"), ex(y.son.x), Y0 + 21, TC.ivme); }
  // Toplar ve hız okları
  for (const iki of s.d ? [false, true] : [false]) {
    const p = yer(s, t, iki), X = ex(p.x), Y = ey(p.y), [ss, cc] = sc(s.aci);
    if (y.asama === "hazir") {
      const v = iki ? s.v2 : s.v, yon = iki ? -1 : 1, ux = X + yon * v * cc * VPX, uy = Y - v * ss * VPX;
      ok(ctx, X, Y, ux, uy, TC.hiz, 4);
      if (s.aci) { kalem(ctx, [[X, Y], [X + 62, Y]], alfaRenk(TC.cizgi, 0.6), 1.3, { kesik: [6, 5] }); ctx.beginPath(); ctx.arc(X, Y, 32, -s.aci * Math.PI / 180, 0); tebesirCiz(ctx, TC.cizgi, 1.5); }
      etiket(ctx, s.aci ? `${nb(v, "m/s")}, ${s.aci}°` : nb(v, "m/s"), s.d ? X + yon * 8 : ux + 14, s.d ? Y + 25 : uy - (s.aci ? 4 : 0), TC.hiz, iki ? "trailing" : "leading");
    } else if (ucuyor) {
      const vx = iki ? -s.v2 : s.v * cc * (s.duvar && konum(s.v, s.aci, s.h, t).x > s.duvar ? -1 : 1);
      ok(ctx, X, Y, X + vx * 3, Y, TC.hiz, 2.4); ok(ctx, X, Y, X, Y - ((iki ? 0 : s.v * ss) - G * t) * 3, TC.hiz, 2.4);
    }
    top(ctx, X, !s.d && bitti ? Y0 - 10 : Y, 8.5, 1);
  }
  if (iyi && !az) { const u = (simdi - y.varis) / 900; if (u < 1) for (const k of [0, 0.25, 0.5]) { const q = sinirla(u * 1.5 - k); if (q > 0 && q < 1) { ctx.beginPath(); ctx.arc(ex(y.son.x), ey(y.son.y), 70 * q, 0, 7); tebesirCiz(ctx, alfaRenk(TC.konum, 1 - q), 3); } } }
  // Üst satır
  yildizlar(ctx, y.oyun, 32, 33, 13);
  if (ucuyor) ustYaz(ctx, `*t* = ${nb(t, "s", 1)}`, 130, 33, { ag: 700, renk: TC.cizgi });
  if (bitti) ustYaz(ctx, iyi ? "Doğru hesap!" : s.d ? "Başka yerde buluştular" : `${nb(Math.abs(y.son.x - tx), "m")} ${y.son.x > tx ? "ileriye" : "geriye"} düştü`, 130, 33, { ag: 700, boyut: 24, renk: iyi ? TC.konum : TC.ivme, kart: { iyi, cozum: y.mesaj, yildiz: y.oyun.yildiz, dugme: !iyi ? "Tekrar dene" : y.bolum < 5 ? "Devam et" : "Yeni sayılar", bas: () => bas(durum, y) } });
  saydam(ctx, ucuyor ? 0.4 : 1, () => {
    ctx.beginPath(); ctx.roundRect(DUGME.x, DUGME.y, DUGME.w, DUGME.h, 8); ctx.fillStyle = y.oyun.bitti ? TC.konum : TC.ivme; ctx.fill();
    yaz(ctx, !bitti ? "GÖNDER" : !y.oyun.bitti ? "TEKRAR" : y.bolum < 5 ? "SONRAKİ" : "YENİ", DUGME.x + DUGME.w / 2, DUGME.y + DUGME.h / 2 + 1, { ag: 700, renk: TC.alt, capa: "center" });
  });
  if (y.asama === "hazir") oyunKartlari(ctx, y.oyun, { ipucu: y.tur.ipucu(s) }, durum, s.d ? 150 : 296, s.d ? 190 : 66, 330);
  if (y.mesaj && !ctx.canvas?.dataset?.kartAcik) yaz(ctx, y.mesaj, w / 2, 395, { ag: 700, renk: y.renk, capa: "center" });
}
