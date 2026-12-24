// Görevli simülasyonların ortak çatısı (teknik çizim stili): bölüm seçimi, sürükleme, tek düğme, yıldız, ipucu, çözüm.
// Tahmin tutmazsa çözüm görünür ve sonraki deneme yeni sayılarla kurulur. Fizik içermez.
// bölüm = { ad, sayilar: [s…], gorev, ipucu(s), cozum(s), ilk(s), surukle(y,px,py) → tahmin, sure(y) → oynatma süresi (sn), iyi(y), fark(y), basari,
//           sahne(ctx, w, y, u, o), okuma(y, bitti), dugme, kart: [x, y, w] }   u: geçen oynatma süresi; o: {hazir, ucus, bitti, iyi, az, nefes}
// serbest = { ad, ayarlar, sahne(ctx, w, deger, saniye, az), okuma(deger) } (isteğe bağlı son bölüm)
import { TC, tebesirCiz, zemin, yaz, ustYaz, ipucuYeri, alfaRenk, sinirla, akici } from "../anim/teknikCizim.js";
import { oyunKur, dene, yildizlar, oyunKartlari, dugme, icinde } from "./oyunOrtak.js";

export const NS = "\u202f";
export const say = (v, b = 2) => String(+v.toFixed(b) || 0).replace(".", ",").replace("-", "−");
export const nb = (v, birim, b = 2) => say(v, b) + NS + birim;
export const adimla = (v, adim, en, cok) => Math.min(Math.max(Math.round(v / adim) * adim, en), cok);
const DUGME = { x: 510, y: 14, w: 116, h: 42 };
const cagir = (f, ...a) => (typeof f === "function" ? f(...a) : f);

export function oyunYap({ ad, bolumler, formuller, serbest }) {
  const SON = bolumler.length - 1, serbestMi = (d) => !!serbest && d.bolum > SON;
  const artir = (durum) => durum.ata("son", (durum.deger.son ?? 0) + 1);
  const kur = (y) => { const b = y.b, s = b.sayilar[y.sira % b.sayilar.length]; Object.assign(y, { s, q: b.ilk(s), veri: null, asama: "hazir", mesaj: cagir(b.gorev, s), renk: TC.cizgi }); };
  function hazirla(durum) {
    const y = durum.yerel, o = oyunKur(y, String(durum.deger.bolum), durum);
    if (o.yeni) { y.bolum = durum.deger.bolum; y.b = bolumler[y.bolum]; y.sira = 0; y.dogdu = performance.now(); if (y.b) kur(y); }
    return y;
  }
  function bas(durum, y) {
    if (y.asama === "ucus") return;
    if (y.asama === "hazir") { y.asama = "ucus"; y.t0 = performance.now() - (durum.azHareket ? 1e6 : 0); y.mesaj = ""; artir(durum); }
    else if (!y.oyun.bitti) { y.sira++; y.oyun.ipucuBas = durum.deger.ipucu ?? 0; kur(y); artir(durum); }
    else if (y.bolum < SON) durum.ata("bolum", y.bolum + 1);
    else { const sira = y.sira + 1; y.oyun = null; hazirla(durum); y.sira = sira; kur(y); artir(durum); }
  }
  return {
    ayarlar: [
      { id: "bolum", ad: "Bölüm", tur: "secim", secenekler: [...bolumler, ...(serbest ? [serbest] : [])].map((b, i) => `${i + 1} ${b.ad}`), varsayilan: 0 },
      { id: "ipucu", ad: "İpucu", tur: "dugme", gorunurmu: (d) => !serbestMi(d) },
      ...(serbest?.ayarlar ?? []).map((a) => ({ ...a, gorunurmu: serbestMi })),
    ],
    formuller,
    aciklama: (d) => (serbestMi(d) ? `${ad}: değerleri kaydırıcılarla değiştirin.` : `${ad} oyunu, ${bolumler[d.bolum]?.ad ?? ""} bölümü: çizimdeki sarı ya da mavi tutamağı sürükleyin, sonra turuncu düğmeye basın.`),
    isaretci(tur, px, py, durum) {
      if (serbestMi(durum.deger)) return;
      const y = hazirla(durum);
      if (tur === "bas") { if (icinde(DUGME, px, py, 8)) { bas(durum, y); return; } y.tutuyor = y.asama === "hazir"; }
      if (!y.tutuyor) return;
      if (tur === "birak") { y.tutuyor = false; return; }
      y.q = y.b.surukle(y, px, py, tur);
    },
    okumalar(d, t, durum) {
      if (serbestMi(d)) return serbest.okuma(d);
      if (!durum?.yerel) return [];
      const y = hazirla(durum); return y.b.okuma(y, y.asama === "bitti");
    },
    ciz(ctx, w, h, durum) {
      const y = hazirla(durum), simdi = performance.now(), az = durum.azHareket;
      zemin(ctx, w, h, az ? 1 : akici((simdi - y.dogdu) / 900));
      if (serbestMi(durum.deger)) return serbest.sahne(ctx, w, durum.deger, az ? 0 : (simdi - y.dogdu) / 1000, az);
      const b = y.b, T = y.asama === "hazir" ? 0 : b.sure(y);
      let u = y.asama === "ucus" ? (simdi - y.t0) / 1000 : 0;
      if (y.asama === "ucus" && u >= T) {
        const iyi = b.iyi(y); y.asama = "bitti"; y.vardi = simdi; dene(y.oyun, iyi); y.mesaj = b.cozum(y.s); y.renk = iyi ? TC.konum : TC.ivme; artir(durum);
      }
      const bitti = y.asama === "bitti", hazir = y.asama === "hazir", iyi = bitti && b.iyi(y); if (bitti) u = T;
      const son = b.sahne(ctx, w, y, u, { hazir, ucus: y.asama === "ucus", bitti, iyi, az, nefes: az || !hazir ? 0 : 1.5 * Math.sin(simdi / 350) });
      if (iyi && !az && son) { const q0 = (simdi - y.vardi) / 900; if (q0 < 1) for (const k of [0, 0.25, 0.5]) { const q = sinirla(q0 * 1.5 - k); if (q > 0 && q < 1) { ctx.beginPath(); ctx.arc(son[0], son[1], 60 * q, 0, 7); tebesirCiz(ctx, alfaRenk(TC.konum, 1 - q), 3); } } }
      yildizlar(ctx, y.oyun, 32, 33, 13);
      if (bitti) ustYaz(ctx, iyi ? b.basari : b.fark(y), 130, 33, { ag: 700, boyut: 24, renk: iyi ? TC.konum : TC.ivme, kart: { iyi, cozum: y.mesaj, yildiz: y.oyun.yildiz, dugme: !iyi ? "Tekrar dene" : y.bolum < SON ? "Devam et" : "Yeni sayılar", bas: () => bas(durum, y) } });
      dugme(ctx, DUGME, !bitti ? b.dugme : !y.oyun.bitti ? "TEKRAR" : y.bolum < SON ? "SONRAKİ" : "YENİ", { dolu: true, renk: y.oyun.bitti ? TC.konum : TC.ivme, soluk: y.asama === "ucus" });
      if (hazir) oyunKartlari(ctx, y.oyun, { ipucu: b.ipucu(y.s) }, durum, ...(b.kart ?? [296, 66, 330]));
      if (y.mesaj && !ctx.canvas?.dataset?.kartAcik) yaz(ctx, y.mesaj, w / 2, 400, { ag: 700, renk: y.renk, capa: "center" });
    },
  };
}

/** Sürüklenecek ok ucu / nokta. */
export function tutamak(ctx, x, y, nefes, renk) { ipucuYeri(ctx, x, y); ctx.beginPath(); ctx.arc(x, y, 13 + nefes, 0, 7); ctx.fillStyle = alfaRenk(renk, 0.22); ctx.fill(); tebesirCiz(ctx, renk, 1.6); }
