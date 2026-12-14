// Mekanik enerjinin korunumu (FİZ.10.2.4): çanak (parabol) pistte kayan kızak; çubuklar: potansiyel, kinetik, (sürtünmede) ısı ve toplam.
// Birebir taşıma: FizikKit/Physics/EnergyTrack.swift (model), FizikDers/Views/Simulations.swift (EnergyConservationSimulation,
// TrackCanvas) ve Views/SimulationControls.swift (EnergyBarsView). Yalnızca açık tema.
// Web'e uyarlama: Swift'te sağ paneldeki çubuklar ve h/v göstergeleri tuvalin sağ sütununa çizilir (okumalar() yerel durumu
// göremediği için); kızak sürüklenebilir (tutulurken durur, bırakılınca kaldığı yerden sürer); "Oynat/Duraklat" ortak düğmedir.
import { RENK, alfaRenk, yazi, zenginYazi, nicelikTR, sayiTR, yuvarlakDikdortgen, ok } from "../anim/cizim.js";
import { R3 } from "../anim/elektrik3d.js";
import { arkaPlan, pistGovde, kizak3 } from "../anim/pist3d.js";
export { ekSahneKur } from "../anim/elektrik3d.js";

export const ayarlar = [
  { id: "releaseHeight", ad: "Bırakma yüksekliği *h*₀", min: 5, max: 20, adim: 1, varsayilan: 20, birim: "m", ondalik: 0 },
  { id: "friction", ad: "Sürtünme", tur: "anahtar", varsayilan: false },
  { id: "showNumbers", ad: "Sayısal göstergeler", tur: "anahtar", varsayilan: false, gorunurmu: d => d.subBranchLabels },
  // Slayt `webSim.start: { subBranchLabels: true }` ile açar; ayarlar listesinde görünmez (varsayılan kapalı).
  { id: "subBranchLabels", ad: "Alt dal etiketleri", tur: "anahtar", varsayilan: false, gorunurmu: () => false },
];
export const zamanli = true;
export const formuller = ["m = 40 kg · g = 10 m/s²"];
export const adimla = d => d.subBranchLabels;
export const ilkMod = d => d.subBranchLabels ? "Gözlem" : "Serbest";
export const formulleriGoster = d => !d.subBranchLabels || d.showNumbers;
export const aciklama = d => !formulleriGoster(d) ? "Kızakta hareket ve sürtünmeyi gözlemle" : "Çanak biçimli pistte kızak ve enerji çubukları";

const SURTUNME_KUVVETI = 60;   // N (EnergyConservationSimulation.frictionForce)
const sinir = (x, a, b) => Math.min(Math.max(x, a), b);

// ---- Model (EnergyTrack) ----
class Pist {
  constructor(h0, surtunme) {
    this.m = 40; this.g = 10; this.H = 20; this.L = 25;
    this.h0 = sinir(h0, 0.001, this.H);
    this.f = Math.max(surtunme, 0);
    this.sifirla();
  }
  yuk(x) { const r = x / this.L; return this.H * r * r; }
  egim(x) { return 2 * this.H * x / (this.L * this.L); }
  get birakX() { return -this.L * Math.sqrt(this.h0 / this.H); }
  ilkel(x) { const c = this.H / (this.L * this.L), u = 2 * c * x; return (u * Math.sqrt(1 + u * u) + Math.asinh(u)) / (4 * c); }
  yay(a, b) { return Math.abs(this.ilkel(b) - this.ilkel(a)); }
  get yukseklik() { return this.yuk(this.x); }
  get toplam() { return this.m * this.g * this.h0; }
  get mekanik() { return Math.max(this.toplam - this.isi, 0); }
  get potansiyel() { return Math.min(this.m * this.g * this.yukseklik, this.mekanik); }
  get kinetik() { return Math.max(this.mekanik - this.potansiyel, 0); }
  get hizBuyuklugu() { return Math.sqrt(2 * this.kinetik / this.m); }
  sifirla() { this.x = this.birakX; this.v = 0; this.isi = 0; this.durdu = false; }
  get ilkDonusX() {
    const bas = this.birakX;
    const ek = (x) => this.toplam - this.f * this.yay(bas, x) - this.m * this.g * this.yuk(x);
    if (ek(this.L) >= 0) return this.L;
    let lo = 0, hi = this.L;
    if (ek(0) <= 0) { lo = bas; hi = 0; }
    for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (ek(mid) > 0) lo = mid; else hi = mid; }
    return lo;
  }
  /** İlk inişte, bırakma noktasından sağa giderken cismin `hedef` konumunda olduğu an. */
  yerlestir(hedef) {
    const bas = this.birakX, don = this.ilkDonusX, k = sinir(hedef, bas, don);
    this.x = k;
    this.isi = Math.min(this.f * this.yay(bas, k), this.toplam);
    const ek = this.toplam - this.isi - this.m * this.g * this.yuk(k);
    this.v = ek > 0 ? Math.sqrt(2 * ek / this.m) : 0;
    this.durdu = false;
  }
  adim(dt) {
    if (!(dt > 0) || this.durdu) return;
    const n = Math.max(1, Math.ceil(dt / (1 / 480))), h = dt / n;
    for (let i = 0; i < n; i++) { this.ilerle(h); if (this.durdu) return; }
  }
  ilerle(h) {
    const hp = this.egim(this.x), n = Math.sqrt(1 + hp * hp);
    const boyunca = -this.g * hp / n, sa = this.f / this.m;
    let a = boyunca;
    if (sa > 0) {
      if (Math.abs(this.v) < 1e-3) {
        if (Math.abs(boyunca) <= sa) { this.dur(); return; }
        a -= boyunca > 0 ? sa : -sa;
      } else a -= this.v > 0 ? sa : -sa;
    }
    const onceki = this.v;
    this.v += a * h;
    if (sa > 0 && onceki !== 0 && (onceki > 0) !== (this.v > 0) && Math.abs(boyunca) <= sa) { this.dur(); return; }
    const yeniX = sinir(this.x + this.v / n * h, -this.L, this.L);
    const yeniIsi = Math.min(this.isi + this.f * Math.abs(this.v) * h, this.toplam);
    const ek = this.toplam - yeniIsi - this.m * this.g * this.yuk(yeniX);
    if (ek < 0) { this.v = 0; if (sa > 0 && Math.abs(boyunca) <= sa) this.dur(); return; }
    this.x = yeniX; this.isi = yeniIsi;
    if (Math.abs(this.v) > 0.5) this.v = (this.v > 0 ? 1 : -1) * Math.sqrt(2 * ek / this.m);
  }
  dur() {
    this.v = 0; this.durdu = true;
    this.isi = Math.max(Math.min(this.toplam - this.m * this.g * this.yukseklik, this.toplam), this.isi);
  }
}

function pistAl(durum) {
  const y = durum.yerel;
  if (!y.pist || y.h0 !== durum.deger.releaseHeight || y.surtunme !== durum.deger.friction) {
    y.h0 = durum.deger.releaseHeight; y.surtunme = durum.deger.friction;
    y.pist = new Pist(durum.deger.releaseHeight, durum.deger.friction ? SURTUNME_KUVVETI : 0);
    y.sonT = durum.t; y.tutuyor = false;
  }
  return y.pist;
}

// ---- Yerleşim ----
const IZ = { x: 62, y: 12, w: 350, h: 384 };   // pist alanı (Swift: x 96, y 12, genişlik − 116, yükseklik − 24)
function esleme(p, gozlem) {
  const alan = gozlem ? {x:40,y:87,w:560,h:316} : IZ;
  const w = 2 * p.L, h = p.H + 3, olcek = Math.min(alan.w / w, alan.h / h);
  const gw = w * olcek, gh = h * olcek, ox = alan.x + alan.w / 2 - gw / 2, oy = alan.y + alan.h / 2 - gh / 2;
  return { sx: (x) => ox + gw * (x + p.L) / w, sy: (y) => oy + gh - gh * (y + 1) / h, dx: (px) => -p.L + (px - ox) / gw * w, olcek: gw / w, sol: ox };
}

export function isaretci(tur, x, y, durum) {
  const p = pistAl(durum), e = esleme(p,!formulleriGoster(durum.deger)), y_ = durum.yerel;
  if (tur === "birak") { y_.tutuyor = false; y_.sonT = durum.t; return; }
  y_.tutuyor = true;
  p.yerlestir(e.dx(x));
}

// ---- Çizim ----
function sahne(ctx, p, lab, etiketler, gozlem) {
  const e = esleme(p,gozlem), L = p.L;
  const yaziRenk = RENK.yazi, ikincil = RENK.ikincil, izgara = RENK.izgara, potansiyel = RENK.uyari, hizRenk = RENK.hiz;

  arkaPlan(ctx, 640, 420);
  // Yükseklik çizgileri ve etiketleri
  if (!gozlem) for (let h = 0; h <= p.H; h += 5) {
    ctx.save();
    ctx.setLineDash(h === 0 ? [] : [6, 6]); ctx.strokeStyle = izgara; ctx.lineWidth = h === 0 ? 2 : 1;
    ctx.beginPath(); ctx.moveTo(e.sx(-L), e.sy(h)); ctx.lineTo(e.sx(L), e.sy(h)); ctx.stroke(); ctx.restore();
    yazi(ctx, nicelikTR(h, "m", 0), e.sol - 12, e.sy(h), { boyut: 20, renk: ikincil, hiza: "right", taban: "middle", kalin: true });
  }

  // Pist ve altı: 3B blok (lab yoksa ya da 3B çizim başarısızsa 2B yedek)
  const x = p.x, temas = [e.sx(x), e.sy(p.yuk(x))], aci = -Math.atan(p.egim(x));
  const kw = 3.2 * e.olcek, kh = 1.6 * e.olcek;
  const boyutlu = lab?.ciz(ctx, (g) => {
    pistGovde(g, L, e.sx, e.sy, (u) => p.yuk(u), -1);
    kizak3(g, temas[0], temas[1], aci, kw, kh, R3.koyu);
  });
  if (!boyutlu) {
    const yol = new Path2D();
    const N = 120;
    for (let i = 0; i <= N; i++) { const u = -L + 2 * L * i / N; (i === 0 ? yol.moveTo : yol.lineTo).call(yol, e.sx(u), e.sy(p.yuk(u))); }
    const zemin = new Path2D(yol);
    zemin.lineTo(e.sx(L), e.sy(-1)); zemin.lineTo(e.sx(-L), e.sy(-1)); zemin.closePath();
    ctx.fillStyle = alfaRenk(ikincil, 0.12); ctx.fill(zemin);
    ctx.strokeStyle = yaziRenk; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke(yol);
  }

  // Bırakma yüksekliği
  ctx.save(); ctx.setLineDash([10, 8]); ctx.strokeStyle = alfaRenk(potansiyel, 0.8); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(e.sx(-L), e.sy(p.h0)); ctx.lineTo(e.sx(L), e.sy(p.h0)); ctx.stroke(); ctx.restore();
  if (!gozlem) zenginYazi(ctx, "*h*₀", e.sx(L) - 6, e.sy(p.h0) - 6, { boyut: 20, renk: potansiyel, hiza: "right", taban: "bottom", kalin: true });

  // Kızak (2B yedek): pistin teğetine göre döndürülmüş
  if (!boyutlu) {
    ctx.save(); ctx.translate(temas[0], temas[1]); ctx.rotate(aci);
    yuvarlakDikdortgen(ctx, -kw / 2, -kh - 4, kw, kh, kh * 0.3); ctx.fillStyle = yaziRenk; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-kw / 2 - 6, -2); ctx.lineTo(kw / 2, -2); ctx.quadraticCurveTo(kw / 2 + 12, -2, kw / 2 + 10, -kh * 0.6);
    ctx.strokeStyle = yaziRenk; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.stroke();
    ctx.restore();
  }

  // Yükseklik ölçüsü
  const yuk = p.yuk(x);
  if (!gozlem && yuk > 0.3) {
    ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = potansiyel; ctx.lineWidth = 2.5; ctx.lineCap = "butt";
    ctx.beginPath(); ctx.moveTo(e.sx(x), e.sy(0)); ctx.lineTo(temas[0], temas[1]); ctx.stroke(); ctx.restore();
    yazi(ctx, "h = " + nicelikTR(yuk, "m", 1), temas[0] + (x < 0 ? 16 : -16), (e.sy(0) + temas[1]) / 2,
      { boyut: 20, renk: potansiyel, hiza: x < 0 ? "left" : "right", taban: "middle", italik: true, kalin: true });
  }

  // Hız oku (teğet yönünde, boyu hızla orantılı)
  const hiz = p.hizBuyuklugu;
  if (hiz > 0.3 && p.v !== 0) {
    const yon = p.v > 0 ? 1 : -1;
    const mx = temas[0] + Math.sin(aci) * (kh / 2 + 4), my = temas[1] - Math.cos(aci) * (kh / 2 + 4);
    const uz = hiz / 20 * 150;
    ok(ctx, mx, my, mx + yon * Math.cos(aci) * uz, my + yon * Math.sin(aci) * uz, { renk: hizRenk, kalinlik: 4, hale: false });
  }

  if (gozlem) {
    const isinma = p.isi / Math.max(1,p.toplam);
    if (isinma > 0) {
      const hale = ctx.createRadialGradient(...temas,0,...temas,52);
      hale.addColorStop(0,alfaRenk("#ef7950", Math.min(.78,isinma*2)));
      hale.addColorStop(1,"transparent");
      ctx.fillStyle=hale;
      ctx.fillRect(temas[0]-52,temas[1]-52,104,104);
    }
    for(const [i,[baslik,alt]] of etiketler.entries()) {
      const cx=etiketler.length===1?320:163+i*314;
      yuvarlakDikdortgen(ctx,cx-150,12,300,81,16);
      ctx.fillStyle=i?"#ffe4cf":"#d9eeeb"; ctx.fill();
      yazi(ctx,baslik,cx,43,{boyut:25,kalin:true,renk:i?"#994633":"#276862",hiza:"center"});
      yazi(ctx,alt,cx,74,{boyut:22,renk:"#34455b",hiza:"center"});
    }
    return;
  }
  // Alt dal etiketleri (isteğe bağlı): Mekanik hep, Termodinamik yalnız sürtünme açıkken
  etiketler.forEach(([ust, alt], i) => {
    const y = 62 + i * 70;
    yuvarlakDikdortgen(ctx, e.sx(0) - 130, y - 26, 260, 58, 10); ctx.fillStyle = alfaRenk("#FFFFFF", 0.92); ctx.fill();
    ctx.strokeStyle = alfaRenk(i ? RENK.kuvvet : RENK.vurgu, 0.8); ctx.lineWidth = 2; ctx.stroke();
    yazi(ctx, ust, e.sx(0), y - 10, { boyut: 20, kalin: true, renk: i ? RENK.kuvvet : RENK.vurgu, hiza: "center", taban: "middle" });
    yazi(ctx, alt, e.sx(0), y + 14, { boyut: 20, renk: RENK.yazi, hiza: "center", taban: "middle" });
  });
}

/** EnergyBarsView: Ep, Ek, (Isı) ve bileşenlerin üst üste konduğu "Toplam" sütunu. */
function cubuklar(ctx, p, sx, sy, sw, sh) {
  const liste = [
    { ad: "*E*ₚ", deger: p.potansiyel, renk: RENK.uyari },
    { ad: "*E*ₖ", deger: p.kinetik, renk: RENK.vurgu },
  ];
  if (p.f > 0) liste.push({ ad: "Isı", deger: p.isi, renk: RENK.kuvvet });
  const toplam = liste.reduce((s, b) => s + Math.max(b.deger, 0), 0);
  const olcek = p.toplam, sutun = liste.length + 1, bosluk = 8, gen = (sw - bosluk * (sutun - 1)) / sutun;
  const cubukH = sh - 44, tavan = Math.max(cubukH - 40, 0);
  const yTaban = sy + sh - 24 - 4;          // çubukların alt kenarı (altta ad satırı kalır)
  const segment = (d) => (olcek > 0 ? Math.max(0, d / olcek) * tavan : 0);
  const sutunCiz = (i, ad, deger, parcalar) => {
    const x = sx + i * (gen + bosluk), yuksek = parcalar ? segment(toplam) : segment(deger);
    // Değer ve çubuk
    yazi(ctx, sayiTR(parcalar ? toplam : deger, 0), x + gen / 2, yTaban - yuksek - 4, { boyut: 20, kalin: false, renk: RENK.yazi, hiza: "center", taban: "bottom" });
    ctx.save();
    yuvarlakDikdortgen(ctx, x, yTaban - yuksek, gen, Math.max(yuksek, 0.001), 8); ctx.clip();
    if (parcalar) {
      let y = yTaban;
      for (const b of liste) { const hh = segment(b.deger); ctx.fillStyle = b.renk; ctx.fillRect(x, y - hh, gen, hh); y -= hh; }
    } else { ctx.fillStyle = liste.find((b) => b.ad === ad).renk; ctx.fillRect(x, yTaban - yuksek, gen, yuksek); }
    ctx.restore();
    // "Toplam" sütun genişliğinden uzun: son sütunda sağa hizalı, tuval kenarında kırpılmasın
    if (parcalar) zenginYazi(ctx, ad, x + gen, yTaban + 4 + 18, { boyut: 20, renk: RENK.yazi, hiza: "right", taban: "middle" });
    else zenginYazi(ctx, ad, x + gen / 2, yTaban + 4 + 18, { boyut: 20, renk: RENK.yazi, hiza: "center", taban: "middle" });
  };
  liste.forEach((b, i) => sutunCiz(i, b.ad, b.deger, false));
  sutunCiz(liste.length, "Toplam", toplam, true);
}

export function ciz(ctx, w, h, durum) {
  const p = pistAl(durum), y = durum.yerel;
  const dt = durum.t - y.sonT;
  if (dt > 0 && !y.tutuyor && (!durum.azHareket || adimla(durum.deger))) p.adim(dt);
  y.sonT = durum.t;

  const etiketler = [];
  if (durum.deger.subBranchLabels) {
    etiketler.push(["Mekanik", "kuvvet ve hareket"]);
    if (p.f > 0) etiketler.push(["Termodinamik", "sürtünmeyle ısınma"]);
  }
  const gozlem = !formulleriGoster(durum.deger);
  sahne(ctx, p, durum.lab, etiketler, gozlem);
  if (gozlem) return;
  const bx = 430, bw = w - bx - 4;
  cubuklar(ctx, p, bx, 8, bw, 290);
  // h ve v göstergeleri (sağ sütun altı)
  zenginYazi(ctx, "*h*", bx, 336, { boyut: 22, renk: RENK.yazi, taban: "middle" });
  const gh = zenginYazi(ctx, " = ", bx + 14, 336, { boyut: 22, renk: RENK.ikincil, taban: "middle" });
  yazi(ctx, nicelikTR(p.yukseklik, "m", 1), bx + 14 + gh, 336, { boyut: 22, renk: RENK.yazi, taban: "middle" });
  zenginYazi(ctx, "*v*", bx, 372, { boyut: 22, renk: RENK.hiz, taban: "middle" });
  const gv = zenginYazi(ctx, " = ", bx + 14, 372, { boyut: 22, renk: RENK.ikincil, taban: "middle" });
  yazi(ctx, nicelikTR(p.hizBuyuklugu, "m/s", 1), bx + 14 + gv, 372, { boyut: 22, renk: RENK.yazi, taban: "middle" });
}

// Swift'te duraklı açılır (Oynat'a basılınca başlar).
export const baslangicDuraklat = true;