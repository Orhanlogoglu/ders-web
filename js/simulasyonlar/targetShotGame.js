// "Topu hedefe ulaştır" oyunu (11. sınıf, İki Boyutta Sabit İvmeli Hareket; web'e özel, 2026-12-23).
// Hız okunun ucu sürüklenir, önce hesap yapılır, sonra GÖNDER'e basılır; iz kalır, hedef kaçarsa sapma söylenir. Teknik çizim stili.
import { TC, tebesirCiz, zemin, kalem, ok, top, etiket, yaz, ustYaz, saydam, alfaRenk, olc, sinirla, akici, ipucuYeri } from "../anim/teknikCizim.js";

export const G = 10, NS = "\u202f";
const HAZIR = { 0: [0, 1], 30: [0.5, Math.sqrt(3) / 2], 37: [0.6, 0.8], 45: [Math.SQRT1_2, Math.SQRT1_2], 53: [0.8, 0.6], 60: [Math.sqrt(3) / 2, 0.5], 90: [1, 0] };
export const sc = (a) => HAZIR[a] ?? [Math.sin(a * Math.PI / 180), Math.cos(a * Math.PI / 180)];
const say = (v, b = 1) => String(+v.toFixed(b) || 0).replace(".", ",").replace("-", "−");
const nb = (v, birim, b = 1) => say(v, b) + NS + birim;

// ---------- Fizik (çizimden bağımsız) ----------
export const konum = (v, aci, h, t) => { const [s, c] = sc(aci); return { x: v * c * t, y: h + v * s * t - G * t * t / 2 }; };
export const ucus = (v, aci, h) => { const vy = v * sc(aci)[0]; return (vy + Math.sqrt(vy * vy + 2 * G * h)) / G; };
/** Atışın sonucu: { t: bitiş anı, tur: "hedef"|"duvar"|"yer", x, y }. */
export function sonuc(b, v, aci) {
  const T = ucus(v, aci, b.h), c = sc(aci)[1];
  if (b.duvar && c > 0) {
    const t = b.duvar.x / (v * c);
    if (t < T && konum(v, aci, b.h, t).y < b.duvar.y) return { t, tur: "duvar", ...konum(v, aci, b.h, t) };
  }
  if (b.dusen) { // hedef atışla aynı anda serbest bırakılır: en yakın geçiş anı
    let en = { d: Infinity };
    const Th = Math.sqrt(2 * b.hedef.y / G), son = Math.min(T, Th);
    for (let i = 0; i <= 2000; i++) { const t = son * i / 2000, p = konum(v, aci, b.h, t), d = Math.hypot(p.x - b.hedef.x, p.y - (b.hedef.y - G * t * t / 2)); if (d < en.d) en = { d, t, ...p }; }
    if (en.d <= 1) return { t: en.t, tur: "hedef", x: en.x, y: en.y };
    return { t: T, tur: "yer", x: konum(v, aci, b.h, T).x, y: 0, yakin: en.d };
  }
  const x = konum(v, aci, b.h, T).x;
  return { t: T, tur: Math.abs(x - b.hedef.x) <= 0.8 ? "hedef" : "yer", x, y: 0 };
}

// ---------- Bölümler ----------
const BOLUMLER = [
  { ad: "Uçurum", h: 20, hedef: { x: 30, y: 0 }, v: 8, aci: 0, kilit: "aci", gorev: "Yatay atış: hangi hızla atmalısın?",
    ipucu: ["Düşüş süresi yalnız yüksekliğe bağlı:", `20 = ½·10·*t*²  →  *t* = 2${NS}s`, "Yatayda: *v* = *x* / *t*"], cozum: `*t* = 2${NS}s,  *v* = 30 / 2 = 15${NS}m/s`, kart: [318, 66] },
  { ad: "İki yol", h: 0, hedef: { x: 38.4, y: 0 }, v: 20, aci: 20, kilit: "v", ikili: true, gorev: `Hız 20${NS}m/s. İki farklı açı bul!`,
    ipucu: ["Uçuş süresi: *t* = 2·*v*ᵧ / *g*", "Menzil: *x* = *v*ₓ·*t*", "37° ve tümlerini dene"], cozum: "37° + 53° = 90°: tümler açılar, aynı menzil", kart: [318, 66] },
  { ad: "Duvar", h: 0, hedef: { x: 38.4, y: 0 }, duvar: { x: 19.2, y: 10 }, v: 20, aci: 20, kilit: "v", gorev: `Hız 20${NS}m/s. Duvarı aşıp hedefe ulaş.`,
    ipucu: ["Hedefe iki açı götürür: 37° ve 53°", "En büyük yükseklik: *h* = *v*ᵧ² / 2*g*", `Duvar 10${NS}m: hangisi aşar?`], cozum: `53°:  *h* = 16² / 20 = 12,8${NS}m > 10${NS}m`, kart: [318, 66] },
  { ad: "Düşen hedef", h: 0, hedef: { x: 24, y: 18 }, dusen: true, v: 20, aci: 20, gorev: "Topu gönderince hedef düşmeye başlar!",
    ipucu: ["İkisi de aynı *g* ile düşer:", "sapma ikisinde de ½·*g*·*t*²", "Topu doğrudan hedefe yönelt"], cozum: "tan *θ* = 18 / 24 → *θ* = 37°: doğrudan hedefe", kart: [318, 200] },
  { ad: "Rastgele", rastgele: true, gorev: "Hızı ve açıyı sen seç." },
];
const ACILAR = [0, 37, 45, 53];
export function rastgeleBolum(rnd = Math.random) {
  for (let i = 0; i < 500; i++) {
    const h = [0, 5, 10, 15][Math.floor(rnd() * 4)], aci = ACILAR[Math.floor(rnd() * 4)], v = 10 + Math.floor(rnd() * 11);
    if (h === 0 && aci === 0) continue;
    const T = ucus(v, aci, h), x = konum(v, aci, h, T).x;
    if (x < 14 || x > 41) continue;
    const yuvar = Math.round(x * 10) / 10;
    return { ad: "Rastgele", rastgele: true, h, hedef: { x: yuvar, y: 0 }, v: 10, aci: 20, gorev: "Hızı ve açıyı sen seç: birden çok yol var.",
      ipucu: [`Açıyı seç (ör. ${aci}°)`, `Düşeyde: 0 = ${h ? h + " + " : ""}*v*ᵧ·*t* − 5·*t*²`, `Yatayda: ${say(yuvar)} = *v*ₓ·*t*`], cozum: `Bir çözüm: ${nb(v, "m/s")}, ${aci}°,  *t* = ${nb(T, "s", 2)}`, kart: [318, 66] };
  }
}

export const ayarlar = [
  { id: "bolum", ad: "Bölüm", tur: "secim", secenekler: BOLUMLER.map((b, i) => `${i + 1} ${b.ad}`), varsayilan: 0 },
  { id: "ipucu", ad: "İpucu", tur: "dugme" },
  { id: "yeni", ad: "Yeni hedef", tur: "dugme", gorunurmu: (d) => d.bolum === 4 },
];
export const formuller = ["*v*ₓ = *v*·cos *θ*,  *v*ᵧ = *v*·sin *θ*", "*x* = *v*ₓ·*t*", "*y* = *h* + *v*ᵧ·*t* − ½·*g*·*t*²"];
export const aciklama = (d) => `Topu hedefe ulaştır oyunu, ${BOLUMLER[d.bolum]?.ad ?? ""} bölümü: hız okunun ucunu sürükleyin, sonra Gönder düğmesine basın.`;

// ---------- Durum ----------
const V_MIN = 3, V_MAX = 25, X0 = 58, Y0 = 342, PX = 13.2, VPX = 5.2;
export const ex = (x) => X0 + PX * x, ey = (y) => Y0 - PX * y;
const sonraki = (durum) => { if (durum.deger.bolum === 4) durum.ata("yeni", (durum.deger.yeni ?? 0) + 1); else if (durum.deger.bolum < 4) durum.ata("bolum", durum.deger.bolum + 1); };
const DUGME = { x: 520, y: 14, w: 106, h: 42 };

function hazirla(durum) {
  const y = durum.yerel, d = durum.deger, anahtar = `${d.bolum}/${d.yeni ?? 0}`;
  if (y.anahtar === anahtar) return y;
  const b = BOLUMLER[d.bolum].rastgele ? rastgeleBolum() : BOLUMLER[d.bolum];
  Object.assign(y, { anahtar, b, v: b.v, aci: b.aci, izler: [], atis: null, sayi: 0, yildiz: 0, bulunan: [], ipucuBas: d.ipucu ?? 0, mesaj: b.gorev, renk: TC.cizgi, bitti: false, dogdu: performance.now() });
  return y;
}
const gecen = (y) => (performance.now() - y.atis.t0) / 1000;

function gonder(durum, y) {
  if (y.atis || y.bitti) return;
  const s = sonuc(y.b, y.v, y.aci);
  y.sayi++; y.atis = { v: y.v, aci: y.aci, s, t0: performance.now() - (durum.azHareket ? 1e6 : 0) };
  y.mesaj = ""; y.renk = TC.cizgi;
}
function bitir(durum, y) {
  const { v, aci, s } = y.atis, b = y.b;
  y.izler.push({ v, aci, s }); if (y.izler.length > 5) y.izler.shift();
  y.atis = null;
  if (s.tur === "hedef") {
    y.ulasti = performance.now(); y.varis = { x: s.x, y: s.y };
    if (b.ikili && !y.bulunan.some((a) => (a < 45) === (aci < 45))) y.bulunan.push(aci);
    if (b.ikili && y.bulunan.length < 2) { y.mesaj = `Ulaştı, ${aci}°! Aynı hedefe bir de başka açıyla ulaş.`; y.renk = TC.konum; }
    else { const fazla = y.sayi - (b.ikili ? 2 : 1); y.yildiz = fazla <= 0 ? 3 : fazla <= 2 ? 2 : 1; y.bitti = true; y.mesaj = b.cozum; y.renk = TC.konum; }
  } else {
    y.renk = TC.ivme;
    const fark = s.x - b.hedef.x;
    y.mesaj = s.tur === "duvar" ? `Duvara çarptı: orada yükseklik ${nb(s.y, "m")}.` : b.dusen ? `Hedefe değmedi: en yakın geçiş ${nb(s.yakin, "m")}.`
      : `${nb(Math.abs(fark), "m")} ${fark < 0 ? "kısa" : "uzun"} düştü. Hesabını düzelt!`;
  }
  durum.ata("son", y.sayi); // okumaları yenile
}

export function isaretci(tur, px, py, durum) {
  const y = hazirla(durum), b = y.b;
  if (tur === "bas") {
    if (px > DUGME.x - 8 && py < DUGME.y + DUGME.h + 8) {
      if (y.bitti) sonraki(durum);
      else gonder(durum, y);
      return;
    }
    y.tutuyor = !y.atis && !y.bitti && Math.hypot(px - ex(0), py - ey(b.h)) < 200;
  }
  if (!y.tutuyor) return;
  if (tur === "birak") { y.tutuyor = false; return; }
  const dx = px - ex(0), dy = ey(b.h) - py;
  if (b.kilit !== "v") y.v = Math.min(Math.max(Math.round((b.kilit === "aci" ? dx : Math.hypot(dx, dy)) / VPX), V_MIN), V_MAX);
  if (b.kilit !== "aci") y.aci = Math.round(Math.min(Math.max(Math.atan2(dy, dx) * 180 / Math.PI, b.h > 0 ? -45 : 5), 85));
}

export function okumalar(d, t, durum) {
  const y = durum?.yerel; if (!y?.b) return [];
  const [s, c] = sc(y.aci);
  return [{ ad: "Hız *v*", deger: say(y.v), birim: "m/s" }, { ad: "Açı *θ*", deger: say(y.aci, 0), birim: "°" },
    { ad: "*v*ₓ", deger: say(y.v * c, 2), birim: "m/s" }, { ad: "*v*ᵧ", deger: say(y.v * s, 2), birim: "m/s" }, { ad: "Atış sayısı", deger: String(y.sayi), birim: "" }];
}

// ---------- Çizim ----------
function yildiz(ctx, x, y, r, dolu) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; ctx.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); }
  ctx.closePath(); if (dolu) { ctx.fillStyle = TC.konum; ctx.fill(); }
  ctx.lineJoin = "round"; tebesirCiz(ctx, dolu ? TC.konum : TC.soluk, 1.5);
}
function yolCiz(ctx, b, v, aci, t1, renk, kal, kesik) {
  const nk = []; for (let i = 0; i <= 60; i++) { const p = konum(v, aci, b.h, t1 * i / 60); nk.push([ex(p.x), ey(p.y)]); }
  kalem(ctx, nk, renk, kal, { kesik });
}
export function taraliBlok(ctx, x, y, w, h) {
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.fillStyle = alfaRenk(TC.kart, 0.85); ctx.fill(); ctx.clip(); ctx.beginPath();
  for (let i = -h; i < w; i += 11) { ctx.moveTo(x + i, y + h); ctx.lineTo(x + i + h, y); }
  tebesirCiz(ctx, alfaRenk(TC.cizgi, 0.3), 1); ctx.restore();
  ctx.beginPath(); ctx.rect(x, y, w, h); tebesirCiz(ctx, TC.cizgi, 1.8);
}

export function ciz(ctx, w, h, durum) {
  const y = hazirla(durum), b = y.b, simdi = performance.now(), az = durum.azHareket;
  if (y.atis && gecen(y) >= y.atis.s.t) bitir(durum, y);
  const at = y.atis ? gecen(y) : null;
  zemin(ctx, w, h, az ? 1 : akici((simdi - y.dogdu) / 900));
  // Zemin çizgisi ve ölçek
  kalem(ctx, [[12, Y0], [w - 12, Y0]], TC.cizgi, 2);
  for (let x = 0; x <= 40; x += 5) { kalem(ctx, [[ex(x), Y0], [ex(x), Y0 + (x % 10 ? 5 : 9)]], TC.cizgi, 1.4); if (x % 10 === 0 && Math.abs(x - b.hedef.x) > 4.5) yaz(ctx, x === 40 ? `40${NS}m` : String(x), ex(x), Y0 + 21, { renk: TC.soluk, capa: "center" }); }
  if (b.h > 0) { taraliBlok(ctx, 14, ey(b.h) + 10, ex(0) - 14, Y0 - ey(b.h) - 10); etiket(ctx, `${b.h}${NS}m`, ex(0) + 12, (ey(b.h) + Y0) / 2 + 20, TC.konum, "leading"); }
  if (b.duvar) { taraliBlok(ctx, ex(b.duvar.x) - 6, ey(b.duvar.y), 12, b.duvar.y * PX); etiket(ctx, `10${NS}m`, ex(b.duvar.x) + 14, ey(b.duvar.y / 2), TC.konum, "leading"); }
  // Hedef
  let hy = b.hedef.y;
  if (b.dusen) {
    const tt = y.atis ? at : y.bitti ? y.izler.at(-1).s.t : 0; hy = Math.max(b.hedef.y - G * tt * tt / 2, 0);
    kalem(ctx, [[ex(0), ey(0)], [ex(b.hedef.x), ey(b.hedef.y)]], alfaRenk(TC.cizgi, y.atis || y.bitti ? 0.35 : 0), 1.2, { kesik: [8, 6] });
    if (!y.atis) { etiket(ctx, `${b.hedef.y}${NS}m`, ex(b.hedef.x) + 26, ey(9), TC.konum, "leading"); kalem(ctx, [[ex(b.hedef.x), ey(0)], [ex(b.hedef.x), ey(hy)]], alfaRenk(TC.konum, 0.5), 1.2, { kesik: [5, 5] }); }
  }
  const nefes = az ? 0 : 1.5 * Math.sin(simdi / 350), tx = ex(b.hedef.x), ty = ey(hy);
  for (const r of [13 + nefes, 7]) { ctx.beginPath(); ctx.arc(tx, ty, r, 0, 7); tebesirCiz(ctx, TC.konum, 2.4); }
  ctx.beginPath(); ctx.arc(tx, ty, 2.5, 0, 7); ctx.fillStyle = TC.konum; ctx.fill();
  etiket(ctx, nb(b.hedef.x, "m"), tx, Y0 + 21, TC.konum);
  // Eski atışların izleri
  y.izler.forEach((z, i) => { const son = i === y.izler.length - 1; yolCiz(ctx, b, z.v, z.aci, z.s.t, alfaRenk(z.s.tur === "hedef" ? TC.konum : TC.cizgi, son ? 0.8 : 0.3), son ? 2.2 : 1.4, [7, 6]); });
  // Atıcı, hız oku ve bileşenler
  const ox = ex(0), oy = ey(b.h), [s, c] = sc(y.aci), ux = ox + y.v * c * VPX, uy = oy - y.v * s * VPX;
  if (!y.atis) {
    if (b.kilit !== "aci") {
      kalem(ctx, [[ox, oy], [ux, oy]], alfaRenk(TC.hiz, 0.65), 2, { kesik: [6, 5] }); kalem(ctx, [[ux, oy], [ux, uy]], alfaRenk(TC.hiz, 0.65), 2, { kesik: [6, 5] });
      ctx.beginPath(); ctx.arc(ox, oy, 30, Math.min(0, -y.aci * Math.PI / 180), Math.max(0, -y.aci * Math.PI / 180)); tebesirCiz(ctx, TC.cizgi, 1.5);
    }
    ok(ctx, ox, oy, ux, uy, TC.hiz, 4);
    if (!y.bitti) { ipucuYeri(ctx, ux, uy); ctx.beginPath(); ctx.arc(ux, uy, 12 + (y.tutuyor ? 3 : nefes), 0, 7); ctx.fillStyle = alfaRenk(TC.hiz, 0.22); ctx.fill(); tebesirCiz(ctx, TC.hiz, 1.6); }
    etiket(ctx, b.kilit === "aci" ? nb(y.v, "m/s") : `${nb(y.v, "m/s")}, ${say(y.aci, 0)}°`, ux + 20, uy - 16, TC.hiz, "leading");
    top(ctx, ox, oy, 8.5, 1);
  } else {
    const t = Math.min(at, y.atis.s.t), p = konum(y.atis.v, y.atis.aci, b.h, t), [ss, cc] = sc(y.atis.aci), X = ex(p.x), Y = ey(p.y);
    yolCiz(ctx, b, y.atis.v, y.atis.aci, t, TC.cizgi, 2.4);
    ok(ctx, X, Y, X + y.atis.v * cc * 3, Y, TC.hiz, 2.4); ok(ctx, X, Y, X, Y - (y.atis.v * ss - G * t) * 3, TC.hiz, 2.4);
    top(ctx, X, Y, 8.5, 1); etiket(ctx, `*t* = ${nb(t, "s")}`, 24, 72, TC.cizgi, "leading");
  }
  // Hedefe ulaşma halkaları
  if (y.ulasti && !az) { const u = (simdi - y.ulasti) / 900; if (u < 1) for (const k of [0, 0.25, 0.5]) { const q = sinirla(u * 1.5 - k); if (q > 0 && q < 1) { ctx.beginPath(); ctx.arc(ex(y.varis.x), ey(y.varis.y), 70 * q, 0, 7); tebesirCiz(ctx, alfaRenk(TC.konum, 1 - q), 3); } } }
  // İpucu kartı: her basışta bir satır daha
  const satir = Math.min((durum.deger.ipucu ?? 0) - y.ipucuBas, b.ipucu.length);
  if (satir > 0 && !y.bitti && !y.atis) {
    const [kx, ky] = b.kart, gen = Math.max(...b.ipucu.map((m) => olc(ctx, m, 600))) + 24, x = Math.min(kx, w - 14 - gen);
    ctx.fillStyle = alfaRenk(TC.kart, 0.93); ctx.fillRect(x, ky, gen, satir * 27 + 12); ctx.beginPath(); ctx.rect(x, ky, gen, satir * 27 + 12); tebesirCiz(ctx, alfaRenk(TC.konum, 0.7), 1.3);
    for (let i = 0; i < satir; i++) yaz(ctx, b.ipucu[i], x + 12, ky + 20 + i * 27, { ag: 600, renk: i ? TC.cizgi : TC.konum });
  }
  // Üst satır: yıldızlar ve düğme
  for (let i = 0; i < 3; i++) yildiz(ctx, 32 + i * 32, 33, 13, i < y.yildiz);
  if (y.bitti) ustYaz(ctx, "Hedefe ulaştı!", 130, 33, { ag: 700, boyut: 24, renk: TC.konum, kart: { iyi: true, cozum: y.mesaj, yildiz: y.yildiz, dugme: durum.deger.bolum < 4 ? "Devam et" : "Yeni hedef", bas: () => sonraki(durum) } });
  else if (ctx.canvas?.dataset?.zeminsiz && y.sayi && !y.atis && y.mesaj) ustYaz(ctx, y.renk === TC.konum ? "Güzel, bir açı daha!" : "Bu kez olmadı", 130, 33, { kart: { iyi: y.renk === TC.konum, cozum: y.mesaj, yildiz: 0, dugme: "Tekrar dene", bas: () => { y.mesaj = ""; } } });
  const metin = y.bitti ? (durum.deger.bolum === 4 ? "YENİ" : "SONRAKİ") : "GÖNDER";
  saydam(ctx, y.atis ? 0.4 : 1, () => {
    ctx.beginPath(); ctx.roundRect(DUGME.x, DUGME.y, DUGME.w, DUGME.h, 8); ctx.fillStyle = y.bitti ? TC.konum : TC.ivme; ctx.fill();
    yaz(ctx, metin, DUGME.x + DUGME.w / 2, DUGME.y + DUGME.h / 2 + 1, { ag: 700, renk: TC.alt, capa: "center" });
  });
  if (y.mesaj && !ctx.canvas?.dataset?.kartAcik) yaz(ctx, y.mesaj, w / 2, 395, { ag: 700, renk: y.renk, capa: "center" });
}
