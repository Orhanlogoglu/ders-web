// `gasBrakeMotion` sahnesi (10. sınıf, Bir Boyutta Sabit İvmeli Hareket, slayt "Örnek: hızlanma ve fren"):
// asfalt yolda gaz/fren yapan otomobil, canlı ibreli hız göstergesi, eş zamanlı v–t ve a–t grafikleri.
// Swift: FizikKit/.../Animations/GasBrakeMotion.swift (model) + FizikDers/.../Views/Animations/GasBrakeMotionView.swift (çizim).
import { RENK, sinirla } from "../anim/cizim.js";
import {
  C, metin, kalin, orta, nicelik, sayi, dik, harita, katman, yumusat, labZemini, kagitKarti, asfaltYol, otomobil, otomobilTepesi,
  vektor, eksenler, eksenOku, cizgi, dolgu, daire, ustSatir,
} from "./_hareket.js";

// ---------- Model (GasBrakeMotion.swift) ----------
const V_BASLANGIC = 10, V_ZIRVE = 22, HIZLANMA_SURESI = 4, FREN_SURESI = 5, TOPLAM_ZAMAN = HIZLANMA_SURESI + FREN_SURESI;
const HIZLANMA = 3, FREN = -4;

function sinirZaman(t) { return Number.isFinite(t) ? Math.min(Math.max(t, 0), TOPLAM_ZAMAN) : 0; }
function hiz(zaman) {
  const t = sinirZaman(zaman);
  return t <= HIZLANMA_SURESI ? V_BASLANGIC + HIZLANMA * t : V_ZIRVE + FREN * (t - HIZLANMA_SURESI);
}
function konum(zaman) {
  const t = sinirZaman(zaman);
  if (t <= HIZLANMA_SURESI) return V_BASLANGIC * t + 0.5 * HIZLANMA * t * t;
  const x4 = V_BASLANGIC * HIZLANMA_SURESI + 0.5 * HIZLANMA * HIZLANMA_SURESI * HIZLANMA_SURESI; // 64 m
  const dt = t - HIZLANMA_SURESI;
  return x4 + V_ZIRVE * dt + 0.5 * FREN * dt * dt;
}
const TOPLAM_YOL = konum(TOPLAM_ZAMAN); // 124 m

/** GasBrakeMotion.state(frame) */
function durum(kare) {
  const kurulum = kare.ilerleme("setup"), acc = kare.ilerleme("accelerate"), brk = kare.ilerleme("brake"), cmp = kare.ilerleme("compare");
  const t = brk > 0 ? HIZLANMA_SURESI + FREN_SURESI * brk : HIZLANMA_SURESI * acc;
  const a = brk > 0 ? FREN : acc > 0 ? HIZLANMA : 0;
  return { kurulum, zaman: t, konum: konum(t), hiz: hiz(t), ivme: a, frende: brk > 0, karsilastirma: cmp };
}

// ---------- Çizim (GasBrakeMotionView.swift) ----------
export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  labZemini(ctx, w, h);
  const kurulum = yumusat(d.kurulum), padX = 18;

  const durumMetni = d.frende ? `Fren: a = −4${" "}m/s²` : d.zaman > 0.05 ? `Gaz: a = +3${" "}m/s²` : `v₀ = 10${" "}m/s`;
  const durumRenk = d.frende ? C.kuvvet : d.zaman > 0.05 ? C.dogru : C.mürekkep;
  ustSatir(ctx, w, durumMetni, durumRenk, "t = " + nicelik(d.zaman, "s", 1), padX);

  katman(ctx, kurulum, () => {
    // Üst şerit: sol asfalt yol + otomobil, sağ canlı ibreli hız göstergesi.
    const ustSeritAlt = Math.max(154, h * 0.42);
    const yolSol = padX, kadranGen = Math.min(158, w * 0.28), yolSag = w - padX - kadranGen - 12, yolUstY = ustSeritAlt - 22;
    const buyuk = [0, 0.25, 0.5, 0.75, 1].map((f) => yolSol + 34 + f * Math.max(yolSag - yolSol - 68, 20));
    asfaltYol(ctx, { soldan: yolSol, sagdan: yolSag, yolUstY, yolYuk: 13, buyukCentik: buyuk, manzara: true });

    const oran = sinirla(d.konum / TOPLAM_YOL, 0, 1);
    const arabaX = yolSol + 36 + oran * Math.max(yolSag - yolSol - 72, 20), arabaUz = 64;
    otomobil(ctx, { merkezX: arabaX, yolUstY, uzunluk: arabaUz, bakis: 1, govde: C.konum, fren: d.frende });

    // Hız oku (mavi, sağa) ve ivme oku (turuncu).
    const arabaTepe = otomobilTepesi(yolUstY, arabaUz);
    const vY = Math.max(62, arabaTepe - 10), aY = Math.max(40, vY - 22);
    const vUz = Math.max(16, d.hiz * 2.0), vSonX = Math.min(yolSag - 4, arabaX + vUz);
    if (vSonX - arabaX >= 8) vektor(ctx, [arabaX, vY], [vSonX, vY], C.hiz, 3);
    if (Math.abs(d.ivme) > 0.1) {
      const yon = d.ivme > 0 ? 1 : -1, aUz = d.frende ? 42 : 34;
      const aSonX = Math.min(Math.max(arabaX + yon * aUz, yolSol + 4), yolSag - 4);
      if (Math.abs(aSonX - arabaX) >= 8) vektor(ctx, [arabaX, aY], [aSonX, aY], C.ivme, 2.8);
    }

    hizGostergesi(ctx, dik(yolSag + 12, 38, kadranGen, ustSeritAlt - 44), d);

    // Alt iki kart: v–t ve a–t.
    const kartUst = ustSeritAlt + 8, kartYuk = Math.max(h - kartUst - 10, 148), bosluk = 12;
    const kartGen = Math.max((w - 2 * padX - bosluk) * 0.5, 120);
    vtKarti(ctx, dik(padX, kartUst, kartGen, kartYuk), d);
    atKarti(ctx, dik(padX + kartGen + bosluk, kartUst, kartGen, kartYuk), d);
  });
}

function hizGostergesi(ctx, kart, d) {
  kagitKarti(ctx, kart, 12);
  const mx = kart.midX, my = kart.maxY - 36;
  const yaricap = Math.min(kart.w * 0.38, Math.max(24, my - kart.minY - 12));
  // Arka yay: soldan üstten sağa (yarım daire).
  ctx.save();
  ctx.lineCap = "round"; ctx.lineWidth = 8;
  ctx.strokeStyle = "rgba(125,133,143,0.45)"; // palette.railEdge %45
  ctx.beginPath(); ctx.arc(mx, my, yaricap, Math.PI, 0, false); ctx.stroke();

  const oran = sinirla(d.hiz / 25, 0, 1);
  const bitisDerece = 180 - 180 * oran; // matematik açısı: 180° = sol, 0° = sağ
  const ibreRenk = d.frende ? C.kuvvet : C.hiz;
  // Etkin yay: soldan ibre açısına kadar üst yarım daire üzerinde.
  // (Swift `addArc(180°…bitisDerece, clockwise: false)` ekran açılarıyla çizer; amaç ibreyle aynı yaydır.)
  if (oran > 0) {
    ctx.strokeStyle = ibreRenk;
    ctx.beginPath(); ctx.arc(mx, my, yaricap, Math.PI, Math.PI + Math.PI * oran, false); ctx.stroke();
  }
  const rad = (bitisDerece * Math.PI) / 180, uc = Math.max(10, yaricap - 6);
  cizgi(ctx, [[mx, my], [mx + Math.cos(rad) * uc, my - Math.sin(rad) * uc]], C.mürekkep, 3, { uc: "round" });
  ctx.restore();
  daire(ctx, mx, my, 5, C.mürekkep);
  metin(ctx, nicelik(d.hiz, "m/s", 0), kart.midX, kart.maxY - 6, "bottom", ibreRenk, kalin);
}

function vtKarti(ctx, kart, d) {
  kagitKarti(ctx, kart, 12);
  const plot = dik(kart.minX + 46, kart.minY + 30, Math.max(kart.w - 60, 20), Math.max(kart.h - 56, 20));
  const harf = harita(plot, [0, 9.6], [0, 25]);
  const p = harf.nokta;

  if (d.zaman > 0.05) {
    const t1 = Math.min(d.zaman, HIZLANMA_SURESI);
    dolgu(ctx, [p(0, 0), p(0, V_BASLANGIC), p(t1, hiz(t1)), p(t1, 0)], "rgba(0,102,230,0.16)");
    if (d.zaman > HIZLANMA_SURESI) {
      const t2 = d.zaman;
      dolgu(ctx, [p(4, 0), p(4, V_ZIRVE), p(t2, hiz(t2)), p(t2, 0)], "rgba(204,31,58,0.15)");
    }
  }
  eksenOku(ctx, [plot.minX, plot.maxY], [plot.maxX, plot.maxY], C.mürekkep, 2);
  eksenOku(ctx, [plot.minX, plot.maxY], [plot.minX, plot.minY], C.mürekkep, 2);

  metin(ctx, "*v* (m/s)", plot.minX + 6, plot.minY - 4, "bottomLeading", C.hiz, kalin);
  for (const vv of [10, 22]) metin(ctx, sayi(vv, 0), plot.minX - 6, harf.ekranY(vv), "trailing", C.ikincil, orta);
  for (const tv of [4, 9]) metin(ctx, sayi(tv, 0), harf.ekranX(tv), plot.maxY + 4, "top", C.ikincil, orta);

  if (d.zaman > 0.05) {
    const t1 = Math.min(d.zaman, 4);
    cizgi(ctx, [p(0, 10), p(t1, hiz(t1))], C.hiz, 3.2, { uc: "round" });
    if (d.zaman > 4) cizgi(ctx, [p(4, 22), p(d.zaman, d.hiz)], C.kuvvet, 3.2, { uc: "round" });
    const [ux, uy] = p(d.zaman, d.hiz);
    daire(ctx, ux, uy, 4.5, d.frende ? C.kuvvet : C.hiz);
  }
  if (d.karsilastirma > 0.1) {
    katman(ctx, yumusat(d.karsilastirma), () => metin(ctx, `124${" "}m`, plot.maxX, plot.minY - 4, "bottomTrailing", C.hiz, kalin));
  }
}

function atKarti(ctx, kart, d) {
  kagitKarti(ctx, kart, 12);
  const plot = dik(kart.minX + 46, kart.minY + 30, Math.max(kart.w - 60, 20), Math.max(kart.h - 48, 20));
  const harf = harita(plot, [0, 9.6], [-5.5, 5.5]);
  const p = harf.nokta, sifirY = harf.ekranY(0);

  eksenOku(ctx, [plot.minX, sifirY], [plot.maxX, sifirY], C.mürekkep, 2);
  eksenOku(ctx, [plot.minX, plot.maxY], [plot.minX, plot.minY], C.mürekkep, 2);
  metin(ctx, "*a* (m/s²)", plot.minX + 6, plot.minY - 4, "bottomLeading", C.ivme, kalin);

  for (const av of [3, -4]) metin(ctx, av > 0 ? "+3" : "−4", plot.minX - 6, harf.ekranY(av), "trailing", C.ikincil, orta);
  for (const tv of [4, 9]) metin(ctx, sayi(tv, 0), harf.ekranX(tv) + (tv === 4 ? 5 : 0), sifirY + 4, tv === 4 ? "topLeading" : "top", C.ikincil, orta);

  if (d.zaman > 0.05) {
    const t1 = Math.min(d.zaman, 4);
    cizgi(ctx, [p(0, 3), p(t1, 3)], C.dogru, 3.5, { uc: "round" });
    if (d.zaman > 4) {
      cizgi(ctx, [p(4, 3), p(4, -4)], C.ikincil, 1.5, { kesik: [4, 4] });
      cizgi(ctx, [p(4, -4), p(d.zaman, -4)], C.kuvvet, 3.5, { uc: "round" });
      const [ux, uy] = p(d.zaman, -4); daire(ctx, ux, uy, 4.5, C.kuvvet);
    } else {
      const [ux, uy] = p(t1, 3); daire(ctx, ux, uy, 4.5, C.dogru);
    }
  }
}

// Sınama için (konsol): model sayıları GasBrakeMotionTests ile karşılaştırılır.
export const model = { hiz, konum, TOPLAM_YOL, durum };
