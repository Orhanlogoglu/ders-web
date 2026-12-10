// `sameVTDifferentStart` sahnesi (10. sınıf, Sabit İvmeli Hareket): aynı v–t grafiği, üç farklı başlangıç konumu (x₀ = 0, +10, −8 m).
// Swift: FizikKit/.../Animations/SameVTDifferentStart.swift (model) + FizikDers/.../Views/Animations/SameVTDifferentStartView.swift (çizim).
import {
  C, metin, kalin, orta, nicelik, sayi, dik, harita, katman, yumusat, labZemini, kagitKarti, kosucu, golgeliTop,
  eksenOku, cizgi, dolgu, daire, alfaRenk,
} from "./_hareket.js";

// ---------- Model (SameVTDifferentStart.swift) ----------
const IVME = 1, TOPLAM_ZAMAN = 4, BASLANGIC = [0, 10, -8];
const sinirZaman = (t) => Math.min(Math.max(Number.isFinite(t) ? t : 0, 0), TOPLAM_ZAMAN);
const yerDegistirme = (z) => 0.5 * IVME * sinirZaman(z) ** 2;
const hiz = (z) => IVME * sinirZaman(z);

function durum(kare) {
  const kurulum = kare.ilerleme("setup"), hareket = kare.ilerleme("move");
  const t = TOPLAM_ZAMAN * hareket, dx = yerDegistirme(t);
  return { kurulum, zaman: t, hiz: hiz(t), yerDegistirme: dx, konumlar: BASLANGIC.map((x) => x + dx) };
}

// ---------- Çizim (SameVTDifferentStartView.swift) ----------
const ADLAR = ["Bisiklet", "Koşucu", "Kaykay"];
export function ciz(ctx, w, h, kare) {
  const d = durum(kare), renkler = [C.hiz, C.dogru, C.ivme];
  labZemini(ctx, w, h);
  const kurulum = yumusat(d.kurulum), padX = 18;

  metin(ctx, "Tek v–t, üç farklı x₀", padX, 8, "topLeading", C.mürekkep, kalin);
  metin(ctx, "Hepsi Δx = +" + nicelik(d.yerDegistirme, "m", 1), w - padX, 8, "topTrailing", renkler[0], kalin);

  katman(ctx, kurulum, () => {
    // Üst: 3 paralel şerit (−10..+20 m).
    const seritSol = padX + 94, seritSag = w - padX - 18, seritGen = Math.max(seritSag - seritSol, 20);
    const lx = (m) => seritSol + ((m + 10) / 30) * seritGen;
    const seritY = [66, 102, 138];
    cizgi(ctx, [[lx(0), 44], [lx(0), 146]], "rgba(125,133,143,0.55)", 1.5, { kesik: [4, 4] });

    for (let i = 0; i < 3; i++) {
      const y = seritY[i], x0 = BASLANGIC[i], renk = renkler[i];
      katman(ctx, 0.5, () => { ctx.fillStyle = C.railBottom; ctx.beginPath(); ctx.roundRect(seritSol, y, seritGen, 6, 3); ctx.fill(); });
      metin(ctx, ADLAR[i], seritSol - 10, y - 8, "trailing", renk, orta);
      const p0 = lx(x0), p1 = lx(d.konumlar[i]);
      if (p1 > p0 + 1) katman(ctx, 0.65, () => { ctx.fillStyle = renk; ctx.beginPath(); ctx.roundRect(p0, y, p1 - p0, 6, 3); ctx.fill(); });
      katman(ctx, 0.6, () => { ctx.beginPath(); ctx.ellipse(p0, y + 3, 4.5, 4.5, 0, 0, Math.PI * 2); ctx.strokeStyle = renk; ctx.lineWidth = 1.6; ctx.stroke(); });
      if (i === 1) kosucu(ctx, { ayakX: p1, zeminY: y, boy: 28, bakis: 1, adimFazi: d.yerDegistirme * 1.4, forma: renk });
      else golgeliTop(ctx, p1, y - 7, 8, renk);
    }
    for (const m of [-8, 0, 10, 18]) metin(ctx, sayi(m, 0), lx(m), seritY[2] + 9, "top", C.ikincil, orta);

    // Alt iki kart: sol ortak v–t, sağ üçlü x–t.
    const kartUst = seritY[2] + 36, kartYuk = Math.max(h - kartUst - 10, 150), bosluk = 12;
    const solGen = Math.max((w - 2 * padX - bosluk) * 0.44, 120), sagGen = Math.max(w - 2 * padX - bosluk - solGen, 120);
    ortakVT(ctx, dik(padX, kartUst, solGen, kartYuk), d, renkler[0]);
    ucluXT(ctx, dik(padX + solGen + bosluk, kartUst, sagGen, kartYuk), d, renkler);
  });
}

function ortakVT(ctx, kart, d, renk) {
  kagitKarti(ctx, kart, 12);
  const plot = dik(kart.minX + 44, kart.minY + 30, Math.max(kart.w - 58, 20), Math.max(kart.h - 56, 20));
  const harf = harita(plot, [0, 4.5], [0, 4.8]), p = harf.nokta;
  if (d.zaman > 0.05) dolgu(ctx, [p(0, 0), p(d.zaman, d.hiz), p(d.zaman, 0)], alfaRenk(renk, 0.20));
  eksenOku(ctx, [plot.minX, plot.maxY], [plot.maxX, plot.maxY], C.mürekkep, 2);
  eksenOku(ctx, [plot.minX, plot.maxY], [plot.minX, plot.minY], C.mürekkep, 2);
  metin(ctx, "*v* (m/s)", plot.minX + 6, plot.minY - 4, "bottomLeading", renk, kalin);
  metin(ctx, "4", plot.minX - 6, harf.ekranY(4), "trailing", C.ikincil, orta);
  metin(ctx, `4${" "}s`, harf.ekranX(4), plot.maxY + 4, "top", C.ikincil, orta);
  if (d.zaman > 0.05) {
    cizgi(ctx, [p(0, 0), p(d.zaman, d.hiz)], renk, 3.2, { uc: "round" });
    const [ux, uy] = p(d.zaman, d.hiz); daire(ctx, ux, uy, 4.5, renk);
  }
  if (d.zaman > 2.5) { const [ux, uy] = p(3.0, 1.15); metin(ctx, `+8${" "}m`, ux, uy, "center", renk, kalin); }
}

function ucluXT(ctx, kart, d, renkler) {
  kagitKarti(ctx, kart, 12);
  const plot = dik(kart.minX + 46, kart.minY + 30, Math.max(kart.w - 60, 20), Math.max(kart.h - 56, 20));
  const harf = harita(plot, [0, 4.5], [-10, 22]), p = harf.nokta, sifirY = harf.ekranY(0);
  eksenOku(ctx, [plot.minX, sifirY], [plot.maxX, sifirY], C.mürekkep, 2);
  eksenOku(ctx, [plot.minX, plot.maxY], [plot.minX, plot.minY], C.mürekkep, 2);
  metin(ctx, "*x* (m)", plot.minX + 6, plot.minY - 4, "bottomLeading", C.mürekkep, kalin);
  for (const xv of [-8, 10]) metin(ctx, sayi(xv, 0), plot.minX - 6, harf.ekranY(xv), "trailing", C.ikincil, orta);
  metin(ctx, `4${" "}s`, harf.ekranX(4), plot.maxY + 4, "top", C.ikincil, orta);
  if (d.zaman > 0.05) {
    for (let i = 0; i < 3; i++) {
      const nk = [], adim = 28;
      for (let s = 0; s <= adim; s++) { const t = (d.zaman * s) / adim; nk.push(p(t, BASLANGIC[i] + yerDegistirme(t))); }
      cizgi(ctx, nk, renkler[i], 3.0, { uc: "round" });
      const [ux, uy] = p(d.zaman, d.konumlar[i]); daire(ctx, ux, uy, 4.5, renkler[i]);
    }
  }
}

export const model = { hiz, yerDegistirme, durum };
