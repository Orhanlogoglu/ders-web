// `batEcho` sahnesi (9. sınıf Fizik Bilimi: "Örnek: yarasalar yolu nasıl bulur?"; program içi, hesap yok).
// Yalnızca web. İki şerit: üstte yakın, altta uzak engel; aynı yarasa, aynı ses hızı. Ses halka (dalga cephesi) olarak
// yayılır, engelden yansır (yansıyan cephe, engelin ardındaki hayalî kaynaktan çıkan halkadır), yarasaya dönünce "yankı" duyulur.
// Yol iki katı olunca süre de iki katıdır (t = 2d/v; formül ekranda yok, yalnız oran). Yarasa ve duvarlar 3B laboratuvarda
// (enerji3d.js), halkalar/oklar/yazılar 2B üst katmanda. Her şey evre ilerlemesinin saf işlevidir; `ortam === null` iken kanat çırpma yok.
import { yazi, yaziGenisligi, yumusat, sinirla, pencere, yuvarlakDikdortgen, alfaRenk, ok as okCiz } from "../anim/cizim.js";
import { prizma } from "../anim/elektrik3d.js";
import { tema } from "../anim/enerjiTema.js";
export { ekSahneKur } from "../anim/enerji3d.js";

export const fazlar = [
  { name: "setup", duration: 3.0 },
  { name: "emit", duration: 2.5 },
  { name: "echo", duration: 2.5 },
  { name: "hear", duration: 5.0 },
  { name: "summary", duration: 3.5 },
];

const XB = 62;          // yarasanın x'i
const V = 160;          // ses hızı: 160 px / "birim süre" (iki şeritte AYNI); 1 birim süre = 2,5 sn
const SERIT_H = 150, X0 = 14, X1 = 571;
export const SERITLER = [
  { ust: 46, yc: 121, d: 160, ad: "Yakın engel" },
  { ust: 204, yc: 279, d: 320, ad: "Uzak engel" },
];
const INK = tema.yazi, IKINCIL = tema.ikincil, SES = tema.soguk, YANKI = tema.sicak;
const hex = (c) => "#" + c.toString(16).padStart(6, "0");

/** Dalga cephesinin yarıçapı (px) ses çıkarıldıktan tau birim süre sonra (saf): r = V·tau. */
export const dalgaYaricapi = (tau) => V * Math.max(0, tau);
/** Yankının yarasaya dönüş zamanı (birim süre) d uzaklıktaki engel için (saf): 2d/V. d=160 → 2; d=320 → 4 (oran 2:1). */
export const yankiDonusZamani = (d) => 2 * d / V;
/** Sesin engele varış zamanı (saf): d/V. */
export const varisZamani = (d) => d / V;
/** Evre ilerlemelerinden ses saati (birim süre): emit 0→1, echo 1→2, hear 2→4 (hız her evrede 1 birim / 2,5 sn). */
export function tau(kare) { return kare.ilerleme("emit") + kare.ilerleme("echo") + 2 * kare.ilerleme("hear"); }

function kutu(o, x, y, w, h, c, a = 1, d = 14) { o.push({ t: "k", x, y, w, h, c, a, d }); }
function top(o, x, y, r, c, a = 1) { o.push({ t: "t", x, y, r, c, a }); }

function cisimler(ctx, o, lab) {
  const boyutlu = lab?.ciz(ctx, g => { for (const q of o) { if (q.t === "k") g.kutu(q.x, q.y, 0, q.w, q.h, q.d, q.c, q.a, .3); else g.top(q.x, q.y, 0, q.r, q.c, q.a, .3); } });
  if (boyutlu) return;
  for (const q of o) {
    ctx.save(); ctx.globalAlpha = q.a; ctx.fillStyle = hex(q.c); ctx.strokeStyle = "rgba(40,50,60,0.45)"; ctx.lineWidth = 1.2;
    if (q.t === "k") { yuvarlakDikdortgen(ctx, q.x - q.w / 2, q.y - q.h / 2, q.w, q.h, 2); ctx.fill(); ctx.stroke(); }
    else { ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); }
    ctx.restore();
  }
}

export function yarasa3B(g,x,y,f,a) {
  const mor=0x635676;
  for(const z of [-6,6]) {
    const kanat=prizma(g,x,y,[[-5,2],[-17,-24],[-41,-29],[-34,-17],[-34,-8],[-23,-10],[-16,0]],4,mor,{z,a});
    if(kanat) kanat.rotation.x=.42+f*.56+z*.06;
  }
  g.nesne("top",x-4,y,0,15,11,10,mor,a);
  g.top(x+10,y-4,5,10,0x88789b,a);
  for(const d of [-1,1]) {
    g.nesne("top",x+10+d*6,y-13,5,4,8,3,mor,a).rotation.z=-d*.32;
    g.top(x+12+d*4,y-5,14,2,g.koyu,a);
  }
  g.top(x+17,y,12,3,0xf2ae96,a);
}

function yarasa(o, x, y, cirp, a) {
  const f = 5 * cirp;
  kutu(o, x - 14, y - 12 + f, 24, 5, 0x5B536B, a, 4);   // kanat (arka)
  kutu(o, x - 6, y - 7 + f * 0.6, 16, 10, 0x5B536B, a, 4);
  kutu(o, x - 18, y + 7, 10, 4, 0x4A4458, a, 4);          // kuyruk
  top(o, x, y, 11, 0x4A4458, a);                          // gövde
  top(o, x + 12, y - 4, 7, 0x4A4458, a);                  // baş
  kutu(o, x + 10, y - 13, 4, 7, 0x4A4458, a, 4);          // kulaklar
  kutu(o, x + 16, y - 11, 4, 7, 0x4A4458, a, 4);
}

function serit(ctx, S, tauV, idx) {
  const xw = XB + S.d, Tr = yankiDonusZamani(S.d), Tv = varisZamani(S.d);
  if (idx < 1 || tauV <= 0) return;
  ctx.save();
  ctx.beginPath(); ctx.rect(X0, S.ust, xw - 6 - X0, SERIT_H); ctx.clip();
  const r = dalgaYaricapi(tauV);
  const halka = (cx, rr, renk, a) => {
    if (rr <= 1) return;
    for (const k of [0, 13]) {
      if (rr - k <= 1) continue;
      ctx.beginPath(); ctx.arc(cx, S.yc, rr - k, 0, 2 * Math.PI);
      ctx.strokeStyle = alfaRenk(renk, a * (k ? 0.55 : 1)); ctx.lineWidth = 3.5; ctx.stroke();
    }
  };
  const sol = sinirla(1 - r / 760, 0.25, 1);
  halka(XB, r, SES, sol);                                   // giden cephe (yarasadan çıkan halka)
  if (tauV > Tv) halka(xw + S.d, r, YANKI, sol);            // yansıyan cephe: hayalî kaynak 2·xw − XB = xw + d
  ctx.restore();
  // oklar (eksen üzerinde, yayılma yönünde)
  if (tauV < Tv && r > 36) okCiz(ctx, XB + r - 30, S.yc, XB + r, S.yc, { renk: SES, kalinlik: 4 });
  if (tauV > Tv && tauV < Tr) { const xe = xw - 6 - (r - S.d); okCiz(ctx, xe + 30, S.yc, xe, S.yc, { renk: YANKI, kalinlik: 4 }); }
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const idx = kare.indeks, tv = tau(kare), set = yumusat(pencere(kare.ilerleme("setup"), 0, 0.5));
  const ozet = yumusat(pencere(kare.ilerleme("summary"), 0, 0.5));
  const cirp = ortam === null ? 0 : Math.sin(ortam * 9);
  ctx.save();
  const bg = ctx.createLinearGradient(w / 2, 0, w / 2, h); bg.addColorStop(0, tema.ust); bg.addColorStop(1, tema.alt);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

  // şerit zeminleri
  for (const S of SERITLER) {
    ctx.save(); ctx.globalAlpha = set; yuvarlakDikdortgen(ctx, X0, S.ust, X1 - X0, SERIT_H, 10);
    ctx.fillStyle = "rgba(60,75,100,0.10)"; ctx.fill(); ctx.strokeStyle = tema.kalin; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  }
  // 3B: yarasalar ve duvarlar
  const o = [];
  for (const S of SERITLER) { yarasa(o, XB, S.yc, cirp, set); kutu(o, XB + S.d, S.yc, 12, SERIT_H - 2, 0x9AA3AD, set, 40); }
  if(!lab?.ciz(ctx,g=>{
    for(const S of SERITLER) {
      yarasa3B(g,XB,S.yc,cirp,set);
      g.kutu(XB+S.d,S.yc,0,13,SERIT_H-3,34,0x887e90,set);
      for(let j=0;j<6;j++) g.kutu(XB+S.d+4,S.ust+13+j*24,10,12+j%3*3,22,18,j%2?0xa498ac:0x958fa5,set);
    }
  })) cisimler(ctx,o,null);

  // halkalar ve oklar
  for (const S of SERITLER) serit(ctx, S, tv, idx);

  // etiketler, zamanlayıcı çubuğu
  for (const S of SERITLER) {
    const Tr = yankiDonusZamani(S.d), xw = XB + S.d;
    ctx.save(); ctx.globalAlpha = set;
    yazi(ctx, S.ad, 24, S.ust + 24, { boyut: 20, kalin: true, renk: INK });
    yazi(ctx, "Yarasa", XB, S.yc + 40, { boyut: 20, kalin: true, renk: INK, hiza: "center" });
    yazi(ctx, "Engel", xw + 14, S.yc - 28, { boyut: 20, kalin: true, renk: INK });
    ctx.restore();
    if (idx >= 1) {
      const bitti = tv >= Tr, bu = 38 * Math.min(tv, Tr);
      yazi(ctx, bitti ? (S.d < 200 ? "Bekleme: kısa" : "Bekleme: uzun") : "Bekleme…", 412, S.yc + 36, { boyut: 20, kalin: true, renk: bitti ? YANKI : IKINCIL });
      ctx.fillStyle = "rgba(80,100,120,0.18)"; ctx.fillRect(412, S.yc + 44, 152, 12);
      ctx.fillStyle = bitti ? YANKI : SES; ctx.fillRect(412, S.yc + 44, bu, 12);
      // yankı duyuldu
      const g = tv - Tr;
      if (g > 0 && g < 0.9 && idx >= 2) {
        ctx.save(); ctx.globalAlpha = 1 - g / 0.9;
        for (const k of [10, 18]) { ctx.beginPath(); ctx.arc(XB + 12, S.yc - 4, k + 12, -0.9, 0.9); ctx.strokeStyle = YANKI; ctx.lineWidth = 3; ctx.stroke(); }
        yazi(ctx, "Yankı!", XB + 4, S.yc - 40, { boyut: 20, kalin: true, renk: YANKI, hiza: "center" });
        ctx.restore();
      }
    }
  }

  // başlık ve altyazı
  yazi(ctx, "Yarasa yankıyla yolunu bulur", w / 2, 30, { boyut: 24, kalin: true, renk: INK, hiza: "center" });
  const alt = ["Aynı yarasa, aynı ses: engeller farklı uzaklıkta", "Yarasa ses çıkarır; ses engele doğru yayılır",
    "Ses engele çarpıp geri döner: yankı", "Yakın engelin yankısı çabuk, uzağınki geç gelir", "Gecikme uzaklığı verir"][Math.min(idx, 4)];
  if (idx < 4) yazi(ctx, alt, w / 2, 380, { boyut: 20, kalin: true, renk: IKINCIL, hiza: "center" });

  // özet
  if (idx >= 4) {
    ctx.save(); ctx.globalAlpha = 0.8 * ozet; ctx.fillStyle = tema.ust; ctx.fillRect(X0 - 4, 40, X1 - X0 + 8, 322); ctx.restore();
    const ad = ["Ses", "Engel", "Yankı", "Gecikme", "Uzaklık"], pad = 9, bosluk = 26;
    const gen = ad.map(s => yaziGenisligi(ctx, s, 20, true) + 2 * pad);
    let x = (w - (gen.reduce((a, b) => a + b, 0) + bosluk * 4)) / 2;
    ad.forEach((s, i) => {
      const a = yumusat(pencere(kare.ilerleme("summary"), 0.05 + i * 0.12, 0.2 + i * 0.12)), ys = 130;
      ctx.save(); ctx.globalAlpha = a;
      yuvarlakDikdortgen(ctx, x, ys, gen[i], 36, 18); ctx.fillStyle = i % 2 ? "#E6EEF3" : alfaRenk(SES, 0.2); ctx.fill(); ctx.strokeStyle = SES; ctx.lineWidth = 2; ctx.stroke();
      yazi(ctx, s, x + gen[i] / 2, ys + 26, { boyut: 20, kalin: true, renk: INK, hiza: "center" });
      if (i < 4) okCiz(ctx, x + gen[i] + 3, ys + 18, x + gen[i] + bosluk - 3, ys + 18, { renk: IKINCIL, kalinlik: 3 });
      ctx.restore(); x += gen[i] + bosluk;
    });
    const a2 = yumusat(pencere(kare.ilerleme("summary"), 0.6, 0.85));
    ctx.save(); ctx.globalAlpha = a2;
    yazi(ctx, "Engel 2 kat uzakta: yankı 2 kat geç", w / 2, 212, { boyut: 20, kalin: true, renk: INK, hiza: "center" });
    const t = "Fizik + Biyoloji", tw = yaziGenisligi(ctx, t, 24, true) + 40;
    yuvarlakDikdortgen(ctx, (w - tw) / 2, 246, tw, 44, 22); ctx.fillStyle = alfaRenk(tema.yesil, 0.16); ctx.fill(); ctx.strokeStyle = tema.yesil; ctx.lineWidth = 2.5; ctx.stroke();
    yazi(ctx, t, w / 2, 277, { boyut: 24, kalin: true, renk: tema.yesil, hiza: "center" });
    yazi(ctx, "Fizik, canlının davranışını açıklar", w / 2, 330, { boyut: 20, kalin: true, renk: IKINCIL, hiza: "center" });
    ctx.restore();
  }
  ctx.restore();
}
