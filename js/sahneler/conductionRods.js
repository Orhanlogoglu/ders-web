import { tema } from "../anim/enerjiTema.js";
export { ekSahneKur } from "../anim/enerji3d.js";
import { metal, alevCiz } from "../anim/isi.js";
// `conductionRods` sahnesi (9. sınıf Enerji, "Isı İletim Hızı"): alevle ısıtılan blok, bakır/alüminyum/demir/cam çubuk,
// mumla yapışık raptiyeler, sayaçlar. Swift: FizikKit/.../Animations/ConductionRods.swift (model) +
// FizikDers/.../Views/Animations/ConductionRodsView.swift (çizim).
import { yumusat as easeInOut, sinirla, RENK, nicelikTR, sayiTR } from "../anim/cizim.js";

// ---------- Model (ConductionRods.swift) ----------
const pencere = (p, bas, son) => son > bas ? sinirla((p - bas) / (son - bas)) : (p >= son ? 1 : 0);
const CUBUKLAR = ["copper", "aluminum", "iron", "glass"];
const KATSAYI = [95, 57, 19, 0.24];
const DUSME_S = [8, 14, 40, null];
const DUSME_SURESI = [0.50, 0.43, 0.35, 0];
const RAPTIYE_YERI = [0.80, 0.86, 0.92, 0.975];
const ISI_AD = ["bakır", "alüminyum", "demir", "cam"];
const HIZLANMA = 4, TOPLAM_S = 48, ON_ERISIM = 1.4, ON_GENISLIK = 0.5, MUM_BAS = 0.3, MUM_SON = 0.8, TANECIK_SAYISI = 12, TANECIK_MENZIL = 0.35;
const onZamani = (i) => DUSME_S[i] ?? 300;

const isinma = (i, u, t) => pencere(ON_ERISIM * sinirla(t, 0, TOPLAM_S) / onZamani(i) - u, 0, ON_GENISLIK);
const mumErimesi = (i, t) => pencere(isinma(i, 1, t), MUM_BAS, MUM_SON);

const TANECIKLER = Array.from({ length: TANECIK_SAYISI }, (_, k) => ({
  yer: (k + 0.5) / TANECIK_SAYISI,
  fx: 2.3 + 0.37 * ((k * 5) % 4), fy: 2.9 + 0.31 * ((k * 3) % 4),
  px: ((k * 7) % 12) / 12, py: ((k * 5 + 3) % 12) / 12,
}));

function zaman(kare) {
  let t = 0;
  kare.fazlar.forEach((f, i) => { if (i < kare.indeks) t += f.duration; });
  if (kare.fazlar[kare.indeks]) t += kare.oynayanIlerleme * kare.fazlar[kare.indeks].duration;
  return t;
}
const sureOf = (kare, ad) => kare.fazlar.find((f) => f.name === ad)?.duration ?? 0;

/** ConductionRods.seconds(of:): sayaç saniyesi. */
function saniye(kare) {
  const s = (ad) => sureOf(kare, ad) * kare.ilerleme(ad);
  return Math.min(HIZLANMA * (s("heat") + s("drop") + s("iron")), TOPLAM_S);
}

function durum(kare, ortam) {
  const time = zaman(kare), saat = ortam ?? time, t = saniye(kare);
  const setup = kare.ilerleme("setup"), result = kare.ilerleme("result");
  const cubuk = (i) => {
    const dusme = DUSME_S[i], sayac = Math.min(t, dusme ?? TOPLAM_S), durdu = dusme != null ? t >= dusme : false;
    let dusus = 0;
    if (dusme != null && t > dusme && DUSME_SURESI[i] > 0) { const u = (t - dusme) / HIZLANMA / DUSME_SURESI[i]; dusus = Math.min(u * u, 1); }
    const parcaciklar = TANECIKLER.map((p) => {
      const theta = isinma(i, p.yer, t), genlik = 0.12 + 0.88 * theta;
      return { yer: p.yer, dx: TANECIK_MENZIL * genlik * Math.sin(2 * Math.PI * (p.fx * saat + p.px)),
        dy: 0.5 * genlik * Math.sin(2 * Math.PI * (p.fy * saat + p.py)), isi: theta };
    });
    return {
      i, buyume: pencere(setup, 0.1 + 0.08 * i, 0.45 + 0.08 * i), ad: pencere(setup, 0.35, 0.65),
      raptiye: pencere(setup, 0.55 + 0.05 * i, 0.8 + 0.05 * i), sayac, durdu, mum: mumErimesi(i, t), dusus,
      kalmaNotu: i === 3 ? pencere(result, 0, 0.5) : 0,
      sira: pencere(result, 0.12 * i, 0.12 * i + 0.4), kNotu: pencere(result, 0.12 * i + 0.1, 0.12 * i + 0.5), parcaciklar,
    };
  };
  const alev = pencere(setup, 0.7, 1);
  return {
    time, saniye: t, blok: pencere(setup, 0, 0.3), tepsi: pencere(setup, 0.4, 0.7), alev,
    titresim: [0, 1, 2].map((k) => 1 + 0.15 * Math.sin(2 * Math.PI * saat * (1.7 + 0.45 * k) + 2.1 * k)),
    blokParilti: alev * (0.35 + 0.65 * pencere(t, 0, 8)),
    hizNotu: pencere(kare.ilerleme("heat"), 0, 0.3) * (1 - pencere(result, 0, 0.3)),
    birimNotu: pencere(result, 0.3, 0.7), cubuklar: [0, 1, 2, 3].map(cubuk),
  };
}

// ---------- Çizim (ConductionRodsView.swift) ----------
const MUREKKEP = tema.yazi, IKINCIL = tema.ikincil;
const BLOK_SOL = 10, BLOK_GEN = 58, KALINLIK = 14, SUTUN = 190, RAPTIYE_INIS = 24, TANECIK_R = 2.4, SATIR_Y = 24;
const SOGUK = ["#B87333", "#C4C9CF", "#4A4F57", "#D8EAF3"], SICAK = ["#F0471E", "#F2573B", "#B5311D", "#F4806C"];

const rgbParca = (hex) => { const n = parseInt(hex.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, (n >> 0) & 255]; };
function karisim(a, b, t) {
  t = sinirla(t); const x = rgbParca(a), y = rgbParca(b);
  return `rgb(${x.map((v, k) => Math.round(v + (y[k] - v) * t)).join(",")})`;
}
const rgbaHex = (hex, a) => { const [r, g, b] = rgbParca(hex); return `rgba(${r},${g},${b},${a})`; };
const dikdortgenYol = (x, y, w, h, r) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };

function katman(ctx, a, cizici) { ctx.save(); ctx.globalAlpha *= a; try { cizici(); } finally { ctx.restore(); } }
function yumusakGolge(ctx, cx, cy, w, h, opaklik) {
  ctx.save(); ctx.filter = `blur(${Math.max(h * 0.7, 1.5)}px)`; ctx.fillStyle = `rgba(0,0,0,${opaklik})`;
  ctx.beginPath(); ctx.ellipse(cx, cy, w / 2, h / 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}
function metin(ctx, s, x, y, hiza, renk, kalin = true) {
  ctx.font = `${kalin ? "bold" : "500"} 20px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
  ctx.textAlign = hiza; ctx.textBaseline = "middle"; ctx.fillStyle = renk; ctx.fillText(s, x, y);
}

function yerlesim(w, h) {
  const satir = Math.round(0.157 * h), ilk = Math.round(0.105 * h), x0 = BLOK_SOL + BLOK_GEN, x1 = w - SUTUN;
  return {
    w, h, satir, ilk, x0, x1, uz: x1 - x0, blokUst: ilk - 22, blokAlt: ilk + 3 * satir + 30,
    tepsiUst: ilk + KALINLIK / 2 + RAPTIYE_INIS + 3.85 * satir, notUst: h - 4 - 2 * SATIR_Y,
    cubukY: (i) => ilk + i * satir, raptiyeX: (i) => x0 + RAPTIYE_YERI[i] * (x1 - x0),
    raptiyeUcu: (i) => ilk + i * satir + KALINLIK / 2 + RAPTIYE_INIS,
  };
}

function tepsiCiz(ctx, L, d) {
  const a = easeInOut(d.tepsi);
  if (!(a > 0.003)) return;
  const sol = L.x0 + 0.72 * L.uz, w = L.x1 + 18 - sol, y = L.tepsiUst;
  yumusakGolge(ctx, sol + w / 2, y + 9 + 3, w, 8, 0.25 * a);
  katman(ctx, a, () => {
    const s = dikdortgenYol(sol, y, w, 9, 3);
    ctx.fillStyle = "#B5BCC4"; ctx.fill(s); ctx.strokeStyle = "#6D757F"; ctx.lineWidth = 1.8; ctx.stroke(s);
  });
}

function blokVeAlev(ctx, L, d) {
  const a = easeInOut(d.blok);
  if (!(a > 0.003)) return;
  const bx = BLOK_SOL, bw = BLOK_GEN, ust = L.blokUst, alt = L.blokAlt, ortaX = bx + bw / 2;
  katman(ctx, a, () => {
    // Tripod
    ctx.beginPath(); ctx.moveTo(bx + 7, alt); ctx.lineTo(bx - 8, alt + 46); ctx.moveTo(bx + bw - 7, alt); ctx.lineTo(bx + bw + 8, alt + 46);
    ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 3.5; ctx.lineCap = "round"; ctx.stroke();
    // Alev
    const alev = easeInOut(d.alev);
    if (alev > 0.003) katman(ctx, alev, () => {
      const tabanY = alt + 42, gx = ortaX, gy = tabanY - 40 + 30;
      ctx.save(); ctx.translate(gx, gy); ctx.scale(1, 60 / 88);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 44);
      g.addColorStop(0, "rgba(255,138,58,0.45)"); g.addColorStop(1, "rgba(255,138,58,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      const taban = [26, 34, 26];
      for (let k = 0; k < 3; k++) {
        const cx = ortaX + (k - 1) * 13, yuk = taban[k] * d.titresim[k] * alev;
        alevCiz(ctx, cx, tabanY, yuk, 30 * (d.titresim[k] - 1));
      }
      metin(ctx, "alev", bx + bw + 20, tabanY - 12, "left", "#A3381A");
    });
    // Blok: soğukken koyu gri, ısındıkça kızarır.
    const parilti = sinirla(d.blokParilti);
    const govde = karisim("#5B6068", "#D37967", 0.75 * parilti);
    const acik = karisim("#5B6068", "#D37967", 0.75 * parilti);
    const [r0, g0, b0] = acik.match(/\d+/g).map(Number);
    const hafif = `rgb(${Math.round(r0 + (255 - r0) * 0.12)},${Math.round(g0 + (255 - g0) * 0.12)},${Math.round(b0 + (255 - b0) * 0.12)})`;
    const gr = ctx.createLinearGradient(bx, ust, bx + bw, alt);
    gr.addColorStop(0, hafif); gr.addColorStop(1, govde);
    const sekil = dikdortgenYol(bx, ust, bw, alt - ust, 8);
    ctx.fillStyle = gr; ctx.fill(sekil); ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 2.4; ctx.stroke(sekil);
  });
}

function cubukCiz(ctx, L, d, c) {
  const buyume = c.buyume;
  if (!(buyume > 0.003)) return;
  const y = L.cubukY(c.i), sol = L.x0 - 2, sag = L.x0 + L.uz * buyume;
  const sekil = dikdortgenYol(sol, y - KALINLIK / 2, Math.max(sag - sol, 1), KALINLIK, 3);
  const gr = ctx.createLinearGradient(L.x0, y, L.x1, y);
  for (let k = 0; k <= 24; k++) { const u = k / 24; gr.addColorStop(u, karisim(SOGUK[c.i], SICAK[c.i], isinma(c.i, u, d.saniye))); }
  ctx.fillStyle = gr; ctx.fill(sekil); ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 1.8; ctx.stroke(sekil);
  metal(ctx, sekil, y - KALINLIK / 2, y + KALINLIK / 2);
  if (!(buyume >= 1)) return;
  const aralik = L.uz / TANECIK_SAYISI, dikey = KALINLIK / 2 - TANECIK_R - 1;
  for (const p of c.parcaciklar) {
    const cx = L.x0 + p.yer * L.uz + p.dx * aralik, cy = y + p.dy * 2 * dikey;
    ctx.beginPath(); ctx.arc(cx, cy, TANECIK_R, 0, Math.PI * 2);
    ctx.fillStyle = karisim("#FFFFFF", "#FFD04A", p.isi); ctx.fill();
    ctx.strokeStyle = rgbaHex(MUREKKEP, 0.75); ctx.lineWidth = 1; ctx.stroke();
  }
}

function raptiyeCiz(ctx, L, c) {
  const a = easeInOut(c.raptiye);
  if (!(a > 0.003)) return;
  katman(ctx, a, () => {
    const x = L.raptiyeX(c.i), altKenar = L.cubukY(c.i) + KALINLIK / 2;
    const erime = c.mum, mw = 17 * (1 - 0.55 * erime), mh = 10 * (1 - 0.45 * erime);
    ctx.beginPath(); ctx.ellipse(x, altKenar - 2 + mh / 2, mw / 2, mh / 2, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#F4E6BF"; ctx.fill(); ctx.strokeStyle = "#7C7466"; ctx.lineWidth = 1.6; ctx.stroke();
    const yol = (L.tepsiUst - L.raptiyeUcu(c.i)) * c.dusus;
    const bas = [x, altKenar + 5 + yol], uc = [x, L.raptiyeUcu(c.i) + yol];
    ctx.beginPath(); ctx.moveTo(...bas); ctx.lineTo(...uc);
    ctx.strokeStyle = "#12161C"; ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.stroke();
    ctx.beginPath(); ctx.arc(bas[0], bas[1], 4.6, 0, Math.PI * 2); ctx.fillStyle = "#12161C"; ctx.fill();
    if (c.dusus > 0) { ctx.beginPath(); ctx.arc(bas[0], bas[1], 4.6, 0, Math.PI * 2); ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.lineWidth = 1; ctx.stroke(); }
  });
}

function etiketCiz(ctx, L, c) {
  const a = easeInOut(c.ad);
  if (!(a > 0.003)) return;
  const y = L.cubukY(c.i), lx = L.x1 + 10, sag = L.w - 8, sayacY = y + SATIR_Y, kal = easeInOut(c.kalmaNotu);
  katman(ctx, a, () => {
    metin(ctx, ISI_AD[c.i], lx, y, "left", MUREKKEP);
    katman(ctx, 1 - kal, () => metin(ctx, nicelikTR(Math.trunc(c.sayac + 1e-9), "s", 0), lx, sayacY, "left", c.durdu ? MUREKKEP : IKINCIL));
    if (kal > 0.003) katman(ctx, kal, () => metin(ctx, "düşmedi", lx, sayacY, "left", MUREKKEP));
    const sira = easeInOut(c.sira);
    if (sira > 0.003) katman(ctx, sira, () => {
      ctx.beginPath(); ctx.arc(sag - 10, y, 13, 0, Math.PI * 2); ctx.fillStyle = MUREKKEP; ctx.fill();
      metin(ctx, String(c.i + 1), sag - 10, y, "center", "#FFFFFF");
    });
    const k = easeInOut(c.kNotu);
    if (k > 0.003) katman(ctx, k, () => metin(ctx, "k = " + sayiTR(KATSAYI[c.i], 2), sag, sayacY, "right", MUREKKEP));
  });
}

export function ciz(ctx, w, h, kare, baslangic, ortam, alan, lab) {
  const d = durum(kare, ortam), L = yerlesim(w, h);
  ctx.save();
  const g = ctx.createLinearGradient(w / 2, 0, w / 2, h);
  g.addColorStop(0, tema.ust); g.addColorStop(1, tema.alt);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  tepsiCiz(ctx, L, d);
  blokVeAlev(ctx, L, d);
  if (!lab?.ciz(ctx, g => {
    const renk = karisim("#5B6068","#D37967",.75*d.blokParilti);
    g.kutu(BLOK_SOL+BLOK_GEN/2,(L.blokUst+L.blokAlt)/2,0,BLOK_GEN,L.blokAlt-L.blokUst,32,renk,easeInOut(d.blok),.5);
    for (const c of d.cubuklar) {
      const y = L.cubukY(c.i);
      if (c.buyume <= .003) continue;
      const n = 24;
      for (let i=0; i<n; i++) {
        const u = i*c.buyume/n, x = L.x0+L.uz*u;
        const sicak = isinma(c.i,u,d.saniye);
        g.boru(x,y,x+L.uz*c.buyume/n+.2,y,0,KALINLIK/2,karisim(SOGUK[c.i],SICAK[c.i],sicak),1,.6);
      }
      const x = L.raptiyeX(c.i), kenar = y + KALINLIK/2;
      const a = easeInOut(c.raptiye);
      const yol = (L.tepsiUst-L.raptiyeUcu(c.i))*c.dusus;
      const mum = g.top(x,kenar+2,0,1,0xf5e8bd,a);
      mum.scale.set(8.5*(1-.55*c.mum),5*(1-.45*c.mum),5);
      g.boru(x,kenar+5+yol,x,L.raptiyeUcu(c.i)+yol,2,1.35,g.koyu,a);
      g.top(x,kenar+5+yol,2,5,g.koyu,a,.64);
      if (c.buyume < 1) continue;
      for (const p of c.parcaciklar) {
        const x = L.x0 + L.uz*(p.yer+p.dx/TANECIK_SAYISI);
        g.top(x,y+p.dy*(KALINLIK-2*TANECIK_R-2),8,TANECIK_R,karisim("#FFFFFF","#FFD04A",p.isi));
      }
    }
  })) {
    d.cubuklar.forEach((c) => cubukCiz(ctx, L, d, c));
    d.cubuklar.forEach((c) => raptiyeCiz(ctx, L, c));
  }
  d.cubuklar.forEach((c) => etiketCiz(ctx, L, c));
  metin(ctx, "Örnek veri (gerçek ölçüm değildir).", 8, L.notUst + SATIR_Y / 2, "left", IKINCIL, false);
  const hiz = easeInOut(d.hizNotu);
  if (hiz > 0.003) katman(ctx, hiz, () => metin(ctx, `Zaman ×${HIZLANMA} hızlı.`, 8, L.notUst + SATIR_Y * 1.5, "left", IKINCIL, false));
  const birim = easeInOut(d.birimNotu);
  if (birim > 0.003) katman(ctx, birim, () => metin(ctx, "k: ısı iletim katsayısı, cal/(s·m·°C).", 8, L.notUst + SATIR_Y * 1.5, "left", IKINCIL, false));
  ctx.restore();
}

// Sınama için (konsol): ConductionRodsTests değerleri.
export const model = { isinma, mumErimesi, saniye, durum };
