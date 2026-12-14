// `careerMap` sahnesi (9. sınıf Fizik Bilimi: "Fizik Bilimi İle İlgili Kariyer"; program içi, hesap yok).
// Yalnızca web. Çok kanallı harita: solda kurumlar, ortada alt dallar, sağda meslekler. Her evre bir kurumdan
// başlayıp zinciri (kurum → çalışma alanı → alt dal → meslek) çizgiyle yakar; öncekiler soluk kalır. Beşinci evrede
// tüm zincirler birlikte ve ortak ilişki vurgulanır. Altıncı evre sabit görselin içeriğini korur: kariyer yol haritası
// (1 Merak, 2 Lise, 3 Üniversite, 4 Deneyim, 5 Meslek). Zincirler konudaki "Kurumdan mesleğe" slaydından alınmıştır.
import { yazi, yumusat, sinirla, pencere, karistir, alfaRenk, yuvarlakDikdortgen } from "../anim/cizim.js";
export { ekSahneKur } from "../anim/enerji3d.js";
import { tema } from "../anim/enerjiTema.js";

export const fazlar = [
  { name: "tenmak", duration: 3.5 },
  { name: "mta", duration: 3.5 },
  { name: "aselsan", duration: 3.0 },
  { name: "space", duration: 3.5 },
  { name: "overlap", duration: 4.0 },
  { name: "roadmap", duration: 4.5 },
];

export const KURUMLAR = [["TENMAK"], ["MTA"], ["ASELSAN"], ["TUA ESA", "NASA"]];
export const DALLAR = ["Nükleer fizik", "Elektromanyetizma", "Termodinamik", "Mekanik"];
export const MESLEKLER = [["Nükleer enerji", "mühendisi"], ["Fizikçi"], ["Jeofizik", "mühendisi"], ["Elektrik-elektronik", "mühendisi"], ["Uzay", "mühendisi"]];
/** Zincirler (konudaki slayt 9): kurum, çalışma alanı, alt dal indeksleri, meslek indeksleri. */
export const ZINCIRLER = [
  { alan: "nükleer teknoloji ve enerji", dal: [0], meslek: [0, 1], renk: "#C0504A" },
  { alan: "maden ve jeotermal kaynak arama", dal: [1, 2], meslek: [2], renk: "#C0802A" },
  { alan: "radar ve haberleşme", dal: [1], meslek: [3], renk: "#386C98" },
  { alan: "uydu ve roket", dal: [3, 2], meslek: [4], renk: "#287568" },
];
export const YOL = ["Merak", "Lise", "Üniversite", "Deneyim", "Meslek"];

const INK = tema.yazi, IKINCIL = tema.ikincil;
const KX = [4, 104], DX = [136, 340], MX = [392, 583];
const kuY = (i) => 76 + i * 64, dalY = (i) => 76 + i * 64, mesY = (i) => 66 + i * 52;

/** Evre durumu (saf): idx 0…3 zincir, 4 hepsi, 5 yol haritası. */
export function durum(kare) {
  const idx = kare.indeks, p = sinirla(kare.ilerleme(fazlar[idx].name));
  return { idx, p, harita: idx < 5 ? 1 : 1 - yumusat(pencere(p, 0, 0.25)), yol: idx === 5 ? yumusat(pencere(p, 0.2, 0.45)) : 0 };
}

function cizgi(ctx, x0, y0, x1, y1, renk, kal) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.strokeStyle = renk; ctx.lineWidth = kal; ctx.lineCap = "round"; ctx.stroke(); }
function bag(ctx, x0, y0, x1, y1, renk, kal, t) { // yumuşak S eğrisi; t = çizilen oran
  if (t <= 0) return;
  const xm = (x0 + x1) / 2, n = 24;
  ctx.beginPath();
  for (let i = 0; i <= n * t; i++) { const u = i / n, v = u * u * (3 - 2 * u), x = karistir(x0, x1, u), y = karistir(y0, y1, v); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.strokeStyle = renk; ctx.lineWidth = kal; ctx.lineCap = "round"; ctx.stroke(); void xm;
}
function kutu(ctx, x0, x1, yc, satirlar, renk, dolu, boy = 52) {
  yuvarlakDikdortgen(ctx, x0, yc - boy / 2, x1 - x0, boy, 10);
  ctx.fillStyle = dolu ? alfaRenk(renk, 0.2) : "#FFFFFF"; ctx.fill(); ctx.lineWidth = dolu ? 3 : 2; ctx.strokeStyle = dolu ? renk : alfaRenk(INK, 0.28); ctx.stroke();
  const L = 22, y0 = yc - (satirlar.length - 1) * L / 2 + 7;
  satirlar.forEach((s, i) => yazi(ctx, s, (x0 + x1) / 2, y0 + i * L, { boyut: 20, kalin: dolu, renk: dolu ? INK : IKINCIL, hiza: "center" }));
}

function harita(ctx, w, d) {
  const aktif = d.idx < 4 ? d.idx : -1;
  const hepsi = d.idx >= 4;
  const kimlerDolu = (zi) => hepsi || zi <= aktif;
  // başlıklar
  ["Kurum", "Alt dal", "Meslek"].forEach((s, i) => yazi(ctx, s, [(KX[0] + KX[1]) / 2, (DX[0] + DX[1]) / 2, (MX[0] + MX[1]) / 2][i], 26, { boyut: 20, kalin: true, renk: IKINCIL, hiza: "center" }));
  // bağlar: önce soluk (biten) zincirler, sonra etkin
  const bagCiz = (zi, ilerleme, alfa) => {
    const z = ZINCIRLER[zi], t1 = pencere(ilerleme, 0.05, 0.4), t2 = pencere(ilerleme, 0.4, 0.8);
    ctx.save(); ctx.globalAlpha = alfa;
    z.dal.forEach((di) => { bag(ctx, KX[1], kuY(zi), DX[0], dalY(di), z.renk, 4, t1); z.meslek.forEach((mi) => bag(ctx, DX[1], dalY(di), MX[0], mesY(mi), z.renk, 4, t2)); });
    ctx.restore();
  };
  ZINCIRLER.forEach((z, zi) => { if (hepsi) bagCiz(zi, 1, 0.9); else if (zi < aktif) bagCiz(zi, 1, 0.3); else if (zi === aktif) bagCiz(zi, d.p, 1); });
  // düğümler
  const dalDolu = new Set(), mesDolu = new Set(), dalVurgu = new Set(), mesVurgu = new Set();
  ZINCIRLER.forEach((z, zi) => { if (kimlerDolu(zi)) z.dal.forEach((a) => dalDolu.add(a)), z.meslek.forEach((a) => mesDolu.add(a)); if (zi === aktif) { z.dal.forEach((a) => dalVurgu.add(a)); z.meslek.forEach((a) => mesVurgu.add(a)); } });
  KURUMLAR.forEach((s, i) => kutu(ctx, KX[0], KX[1], kuY(i), s, ZINCIRLER[i].renk, true, 50));
  DALLAR.forEach((s, i) => kutu(ctx, DX[0], DX[1], dalY(i), [s], hepsi || dalVurgu.has(i) ? INK : "#888", dalDolu.has(i), 44));
  MESLEKLER.forEach((s, i) => kutu(ctx, MX[0], MX[1], mesY(i), s, hepsi || mesVurgu.has(i) ? INK : "#888", mesDolu.has(i), 46));
  // alt başlık: çalışma alanı ya da ortak ilişki
  const ya = yumusat(pencere(d.p, 0.05, 0.3));
  ctx.save(); ctx.globalAlpha = hepsi ? 1 : ya;
  if (hepsi) {
    yazi(ctx, "Bir meslek birçok alt daldan yararlanır;", w / 2, 356, { boyut: 20, kalin: true, renk: INK, hiza: "center" });
    yazi(ctx, "bir alt dal birçok meslekte kullanılır", w / 2, 384, { boyut: 20, kalin: true, renk: INK, hiza: "center" });
  } else if (aktif >= 0) {
    yazi(ctx, "Çalışma alanı:", w / 2, 358, { boyut: 20, renk: IKINCIL, hiza: "center" });
    yazi(ctx, ZINCIRLER[aktif].alan, w / 2, 382, { boyut: 22, kalin: true, renk: ZINCIRLER[aktif].renk, hiza: "center" });
  }
  ctx.restore();
}

// Kariyer yol haritası: dalgalı yol üzerinde beş numaralı durak (sabit görselle aynı içerik).
export const DURAK = YOL.map((_, i) => ({ x: 55 + i * 119, y: i % 2 === 0 ? 235 : 155 }));
function yolCiz(ctx, w, p, lab) {
  const t = pencere(p, 0, 0.8), n = 80, pts = [];
  for (let i = 0; i <= n; i++) { const u = i / n * 4, k = Math.floor(Math.min(u, 3.9999)), f = u - k, v = f * f * (3 - 2 * f); pts.push([karistir(DURAK[k].x, DURAK[k + 1].x, f), karistir(DURAK[k].y, DURAK[k + 1].y, v)]); }
  const kes = Math.floor(n * t);
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  for (const [kal, renk, ds] of [[26, "#9AA5B1", []], [3, "#FFFFFF", [12, 10]]]) {
    ctx.save(); ctx.setLineDash(ds); ctx.beginPath(); pts.slice(0, kes + 1).forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.strokeStyle = renk; ctx.lineWidth = kal; ctx.stroke(); ctx.restore();
  }
  const boyutlu=lab?.ciz(ctx,g=>{
    DURAK.forEach(({x,y},i)=>{
      const a=yumusat(pencere(p,i*.16,i*.16+.2));
      g.sil(x,y+16,0,23,11,0x84b4ae,a);
      g.top(x,y,0,22,0x397e7c,a,.36);
    });
  });
  DURAK.forEach((c, i) => {
    const a = yumusat(pencere(p, i / 5 * 0.8, i / 5 * 0.8 + 0.2));
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    if (!boyutlu) { ctx.beginPath(); ctx.arc(c.x, c.y, 20, 0, 2 * Math.PI); ctx.fillStyle = "#286b66"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = "#FFFFFF"; ctx.stroke(); }
    yazi(ctx, String(i + 1), c.x, c.y + 7, { boyut: 20, kalin: true, renk: "#FFFFFF", hiza: "center" });
    const ust = i % 2 === 1;
    yazi(ctx, YOL[i], c.x, ust ? c.y - 34 : c.y + 50, { boyut: 22, kalin: true, renk: "#286b66", hiza: "center" });
    ctx.restore();
  });
  const a = yumusat(pencere(p, 0.8, 1));
  ctx.save(); ctx.globalAlpha = a;
  yazi(ctx, "Meslek: araştırma kurumu, sanayi, hastane, okul", w / 2, 345, { boyut: 20, renk: INK, hiza: "center" });
  ctx.restore();
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare);
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, tema.ust); bg.addColorStop(1, tema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
  if (d.harita > 0) { ctx.save(); ctx.globalAlpha = d.harita; harita(ctx, w, d); ctx.restore(); }
  if (d.idx === 5) {
    ctx.save(); ctx.globalAlpha = d.yol > 0 ? 1 : 0;
    yazi(ctx, "Kariyer yol haritası", w / 2, 50, { boyut: 26, kalin: true, renk: INK, hiza: "center" });
    yolCiz(ctx, w, sinirla((d.p - 0.2) / 0.8),lab);
    ctx.restore();
  }
  ctx.restore();
}
