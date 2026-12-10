// Devre simülasyonları (ohmsLaw, resistorNetwork, cellConnection) için ortak çizim araçları.
// Birebir taşıma: FizikDers/Views/CircuitSimulations.swift içindeki SchematicPen ve LoopPath.
// Alt çizgi ile başlayan dosya simülasyon değildir (kimlik olarak yüklenmez).
import { RENK, ok, alfaRenk } from "../anim/cizim.js";

export const YAZI = "system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif";
export const RENKLER = { ink: RENK.yazi, soft: RENK.ikincil, accent: RENK.vurgu, warning: RENK.uyari, glow: RENK.enerji, grid: RENK.izgara };

/** Swift Theme.FontSize: secondary 24, minimum 20. */
export const BOY = { secondary: 24, minimum: 20 };

/** SwiftUI Text(RichText.attributed(...)) karşılığı: *eğik* parçalar, "\n" ile çok satır (sola hizalı satırlar).
 *  hiza: "sol" (anchor leading) | "orta" | "sag" (trailing); dikey: "ust" | "orta" | "alt". (x, y) = anchor noktası. */
export function etiketYaz(ctx, metin, x, y, { boyut = BOY.secondary, kalin = false, renk = RENKLER.ink, hiza = "orta", dikey = "orta" } = {}) {
  const satirlar = String(metin).split("\n");
  const yukseklik = boyut * 1.2;
  const font = (i) => `${i ? "italic " : ""}${kalin ? "600 " : ""}${boyut}px ${YAZI}`;
  const olcu = satirlar.map((s) => s.split(/(\*[^*]+\*)/).filter(Boolean).map((p) => {
    const i = p.startsWith("*") && p.endsWith("*") && p.length > 2;
    const t = i ? p.slice(1, -1) : p;
    ctx.font = font(i);
    return { t, i, g: ctx.measureText(t).width };
  }));
  const genislik = Math.max(...olcu.map((s) => s.reduce((a, p) => a + p.g, 0)));
  const toplamY = yukseklik * satirlar.length;
  const x0 = hiza === "sol" ? x : hiza === "sag" ? x - genislik : x - genislik / 2;
  const y0 = dikey === "ust" ? y : dikey === "alt" ? y - toplamY : y - toplamY / 2;
  ctx.save();
  ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillStyle = renk;
  olcu.forEach((s, k) => {
    let px = x0;
    for (const p of s) { ctx.font = font(p.i); ctx.fillText(p.t, px, y0 + yukseklik * (k + 0.5)); px += p.g; }
  });
  ctx.restore();
  return { genislik, yukseklik: toplamY };
}

const yon = (a, b) => {
  const dx = b.x - a.x, dy = b.y - a.y, toplam = Math.max(Math.hypot(dx, dy), 1);
  return [dx / toplam, dy / toplam, toplam];
};

/** Devre şeması kalemi: tel, zikzak direnç, pil, ölçü aleti, lamba. Noktalar {x, y}. */
export class SemaKalemi {
  constructor(ctx) { this.ctx = ctx; this.ink = RENKLER.ink; this.soft = RENKLER.soft; this.kalinlik = 3; }

  cizgi(renk, kalinlik, kesik) {
    const c = this.ctx;
    c.strokeStyle = renk; c.lineWidth = kalinlik; c.lineCap = "round"; c.lineJoin = "round"; c.setLineDash(kesik ?? []);
  }

  tel(noktalar, { renk = null, kesik = false } = {}) {
    const c = this.ctx;
    c.save(); this.cizgi(renk ?? this.ink, this.kalinlik, kesik ? [10, 8] : null);
    c.beginPath(); noktalar.forEach((p, i) => (i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y))); c.stroke(); c.restore();
  }

  /** a'dan b'ye zikzak direnç; gövdenin dışı teldir. */
  direnc(a, b, { govde = 76, renk = null } = {}) {
    const c = this.ctx;
    const [ux, uy, toplam] = yon(a, b);
    const nx = -uy, ny = ux;
    const uzunluk = Math.min(govde, toplam * 0.8), bas = (toplam - uzunluk) / 2;
    c.save(); this.cizgi(renk ?? this.ink, this.kalinlik);
    c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(a.x + ux * bas, a.y + uy * bas);
    const adim = 12;
    for (let k = 1; k < adim; k++) {
      const t = bas + uzunluk * k / adim, yan = k % 2 === 1 ? 11 : -11;
      c.lineTo(a.x + ux * t + nx * yan, a.y + uy * t + ny * yan);
    }
    c.lineTo(a.x + ux * (bas + uzunluk), a.y + uy * (bas + uzunluk)); c.lineTo(b.x, b.y);
    c.stroke(); c.restore();
  }

  /** Pil: uzun ince çizgi + kutup, kısa kalın çizgi − kutup. artiB: + ucu b'ye bakar. */
  pil(a, b, { artiB = true, renk = null } = {}) {
    const c = this.ctx;
    const [ux, uy] = yon(a, b);
    const nx = -uy, ny = ux;
    const orta = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, bosluk = 8;
    const yakinA = { x: orta.x - ux * bosluk, y: orta.y - uy * bosluk };
    const yakinB = { x: orta.x + ux * bosluk, y: orta.y + uy * bosluk };
    this.tel([a, yakinA]); this.tel([yakinB, b]);
    const arti = artiB ? yakinB : yakinA, eksi = artiB ? yakinA : yakinB;
    const r = renk ?? this.ink;
    c.save(); c.lineCap = "round"; c.strokeStyle = r; c.setLineDash([]);
    c.lineWidth = 3; c.beginPath(); c.moveTo(arti.x + nx * 24, arti.y + ny * 24); c.lineTo(arti.x - nx * 24, arti.y - ny * 24); c.stroke();
    c.lineWidth = 8; c.beginPath(); c.moveTo(eksi.x + nx * 12, eksi.y + ny * 12); c.lineTo(eksi.x - nx * 12, eksi.y - ny * 12); c.stroke();
    c.restore();
    const uzak = artiB ? 1 : -1;
    etiketYaz(c, "+", arti.x + ux * 14 * uzak + nx * 30, arti.y + uy * 14 * uzak + ny * 30, { kalin: true, renk: r });
  }

  /** Ölçü aleti (A ya da V): a ile b arasındaki telin ortasında daire. */
  olcer(harf, a, b, yaricap = 25) {
    const c = this.ctx;
    const [ux, uy] = yon(a, b);
    const orta = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    this.tel([a, { x: orta.x - ux * yaricap, y: orta.y - uy * yaricap }]);
    this.tel([{ x: orta.x + ux * yaricap, y: orta.y + uy * yaricap }, b]);
    c.save(); c.setLineDash([]); c.strokeStyle = this.ink; c.lineWidth = 3;
    c.beginPath(); c.arc(orta.x, orta.y, yaricap, 0, Math.PI * 2); c.stroke(); c.restore();
    etiketYaz(c, harf, orta.x, orta.y, { kalin: true });
  }

  /** Lamba: daire içinde çarpı; parlama 0…1. */
  lamba(a, b, parlama, parlamaRenk, yaricap = 28) {
    const c = this.ctx;
    const [ux, uy] = yon(a, b);
    const orta = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    if (parlama > 0.01) {
      const r = yaricap * (1.4 + 1.6 * parlama);
      const g = c.createRadialGradient(orta.x, orta.y, yaricap * 0.5, orta.x, orta.y, r);
      g.addColorStop(0, alfaRenk(parlamaRenk, 0.85 * parlama)); g.addColorStop(1, alfaRenk(parlamaRenk, 0));
      c.fillStyle = g; c.beginPath(); c.arc(orta.x, orta.y, r, 0, Math.PI * 2); c.fill();
    }
    this.tel([a, { x: orta.x - ux * yaricap, y: orta.y - uy * yaricap }]);
    this.tel([{ x: orta.x + ux * yaricap, y: orta.y + uy * yaricap }, b]);
    c.save(); c.setLineDash([]); c.strokeStyle = this.ink; c.lineWidth = 3;
    c.beginPath(); c.arc(orta.x, orta.y, yaricap, 0, Math.PI * 2); c.stroke();
    const d = yaricap * 0.7;
    c.lineWidth = 2.5; c.beginPath();
    c.moveTo(orta.x - d, orta.y - d); c.lineTo(orta.x + d, orta.y + d);
    c.moveTo(orta.x - d, orta.y + d); c.lineTo(orta.x + d, orta.y - d);
    c.stroke(); c.restore();
  }

  nokta(p, yaricap = 5) {
    const c = this.ctx;
    c.save(); c.fillStyle = this.ink; c.beginPath(); c.arc(p.x, p.y, yaricap, 0, Math.PI * 2); c.fill(); c.restore();
  }

  /** Akım oku (geleneksel yön): p noktasında, (dx, dy) yönünde. */
  akimOku(p, dx, dy, renk) {
    const uz = 34;
    ok(this.ctx, p.x - dx * uz / 2, p.y - dy * uz / 2, p.x + dx * uz / 2, p.y + dy * uz / 2, { renk, kalinlik: 4, hale: false });
  }

  yazi(metin, p, { hiza = "orta", dikey = "orta", boyut = BOY.secondary, kalin = false, renk = null } = {}) {
    return etiketYaz(this.ctx, metin, p.x, p.y, { boyut, kalin, renk: renk ?? this.ink, hiza, dikey });
  }
}

/** Kapalı bir çizgi üzerinde, yay uzunluğuna göre nokta bulur (sürüklenen elektronlar için). */
export class DonguYolu {
  constructor(noktalar) {
    this.noktalar = noktalar;
    this.uzunluklar = noktalar.map((a, i) => { const b = noktalar[(i + 1) % noktalar.length]; return Math.hypot(b.x - a.x, b.y - a.y); });
    this.toplam = Math.max(this.uzunluklar.reduce((s, v) => s + v, 0), 1);
  }
  /** 0 ≤ kesir < 1: ilk noktadan başlayıp çizgi boyunca ilerler. */
  nokta(kesir) {
    let f = kesir % 1; if (f < 0) f += 1;
    let kalan = f * this.toplam;
    const n = this.noktalar.length;
    for (let i = 0; i < n; i++) {
      if (kalan <= this.uzunluklar[i] || i === n - 1) {
        const a = this.noktalar[i], b = this.noktalar[(i + 1) % n];
        const t = this.uzunluklar[i] > 0 ? Math.min(kalan / this.uzunluklar[i], 1) : 0;
        return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
      }
      kalan -= this.uzunluklar[i];
    }
    return this.noktalar[0];
  }
}
