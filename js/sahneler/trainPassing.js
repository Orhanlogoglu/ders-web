// `trainPassing` sahnesi (10. sınıf, Sabit Hızlı Hareket): tünelden geçen tren; zıt ve aynı yönde birbirini geçen yük ve yolcu trenleri.
// Swift: FizikKit/.../Animations/TrainPassing.swift (model) + FizikDers/.../Views/Animations/TrainPassingView.swift (çizim).
import {
  C, metin, kalin, orta, nicelik, katman, yumusat, labZemini, yumusakGolge, vektor, cizgi, daire, alfaRenk,
} from "./_hareket.js";

// ---------- Model (TrainPassing.swift) ----------
const TUNEL = 400, YOLCU_BOY = 200, YUK_BOY = 300, YOLCU_HIZ = 30, YUK_HIZ = 20;
const TUNEL_SURESI = (TUNEL + YOLCU_BOY) / YOLCU_HIZ;                          // 20 s
const TOPLAM_BOY = YUK_BOY + YOLCU_BOY;                                        // 500 m
const ZIT_SURE = TOPLAM_BOY / (YOLCU_HIZ + YUK_HIZ);                           // 10 s
const AYNI_SURE = TOPLAM_BOY / (YOLCU_HIZ - YUK_HIZ);                          // 50 s

function durum(kare) {
  const kurulum = kare.ilerleme("tunnelSetup"), tunel = kare.ilerleme("tunnelPass"), zit = kare.ilerleme("oppositePass"), ayni = kare.ilerleme("samePass");
  if (kare.basladi("samePass")) {
    const t = AYNI_SURE * ayni;
    return { mod: "same", belirme: 1, gecis: ayni, zaman: t, yukSol: 250 + YUK_HIZ * t, yolcuSol: 50 + YOLCU_HIZ * t };
  }
  if (kare.basladi("oppositePass")) {
    const t = ZIT_SURE * zit;
    return { mod: "opposite", belirme: 1, gecis: zit, zaman: t, yukSol: 50 + YUK_HIZ * t, yolcuSol: 350 - YOLCU_HIZ * t };
  }
  const t = TUNEL_SURESI * tunel;
  return { mod: "tunnel", belirme: kurulum, gecis: tunel, zaman: t, yukSol: 250, yolcuSol: 50 + YOLCU_HIZ * t };
}

// ---------- Çizim (TrainPassingView.swift) ----------
export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  labZemini(ctx, w, h);
  const padX = 24;
  metin(ctx, "t = " + nicelik(d.zaman, "s", 1), w - padX, 14, "topTrailing", C.mürekkep, kalin);
  if (d.mod === "tunnel") tunelSahnesi(ctx, w, h, d, padX);
  else ikiTren(ctx, w, h, d, d.mod === "opposite", padX);
}

function tunelSahnesi(ctx, w, h, d, padX) {
  metin(ctx, `Tünel: 400 + 200 = 600${" "}m`, padX, 14, "topLeading", C.konum, kalin);
  katman(ctx, yumusat(d.belirme), () => {
    const rayY = h * 0.56, dunyaMax = 900, gen = Math.max(w - 2 * padX, 20);
    const mx = (m) => padX + (m / dunyaMax) * gen;
    demiryolu(ctx, padX, w - padX, rayY);

    // Tren (tünel kabuğu üstüne gelir).
    const tSol = mx(d.yolcuSol), tSag = mx(d.yolcuSol + YOLCU_BOY);
    tren(ctx, tSol, tSag, rayY, C.hiz, true);

    // Tünel (250..650 m): yarı saydam kemer.
    const tunSol = mx(250), tunSag = mx(650), tunY = rayY - 58, tunGen = tunSag - tunSol;
    ctx.save(); ctx.beginPath(); ctx.roundRect(tunSol, tunY, tunGen, 58, 8);
    ctx.fillStyle = alfaRenk(C.cartTop, 0.32); ctx.fill();
    ctx.strokeStyle = alfaRenk(C.cartBottom, 0.75); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    metin(ctx, `Tünel · 400${" "}m`, tunSol + tunGen / 2, tunY - 8, "bottom", C.mürekkep, kalin);

    // Ön ucun aldığı yol ayracı.
    const burunBas = mx(250), burunSimdi = tSag, by = rayY + 26;
    cizgi(ctx, [[burunBas, by - 6], [burunBas, by], [burunSimdi, by], [burunSimdi, by - 6]], C.konum, 2.5);
    const alinan = d.yolcuSol + YOLCU_BOY - 250;
    metin(ctx, "Ön ucun yolu: " + nicelik(Math.round(alinan), "m", 0), (burunBas + burunSimdi) / 2, by + 8, "top", C.konum, kalin);

    metin(ctx, `200${" "}m · 30${" "}m/s  →  t = 600 / 30 = 20${" "}s`, w / 2, h - 16, "bottom", C.ikincil, orta);
  });
}

function ikiTren(ctx, w, h, d, zit, padX) {
  metin(ctx, zit ? `Zıt yön: 500 / 50 = 10${" "}s` : `Aynı yön: 500 / 10 = 50${" "}s`, padX, 14, "topLeading", C.konum, kalin);
  const dunyaMax = zit ? 620 : 1820, gen = Math.max(w - 2 * padX, 20);
  const mx = (m) => padX + (m / dunyaMax) * gen;
  const ustRay = h * 0.42, altRay = h * 0.68;
  demiryolu(ctx, padX, w - padX, ustRay);
  demiryolu(ctx, padX, w - padX, altRay);

  // Üst ray: yük treni (300 m, 20 m/s, sağa).
  const fS = mx(d.yukSol), fR = mx(d.yukSol + YUK_BOY);
  tren(ctx, fS, fR, ustRay, C.ivme, true);
  vektor(ctx, [(fS + fR) / 2 - 16, ustRay - 38], [(fS + fR) / 2 + 24, ustRay - 38], C.ivme, 3);
  metin(ctx, `Yük · 300${" "}m · 20${" "}m/s`, Math.min(Math.max((fS + fR) / 2, padX + 110), w - padX - 110), ustRay - 50, "bottom", C.ivme, orta);

  // Alt ray: yolcu treni (200 m, 30 m/s).
  const pS = mx(d.yolcuSol), pR = mx(d.yolcuSol + YOLCU_BOY), sagaMi = !zit;
  tren(ctx, pS, pR, altRay, C.hiz, sagaMi);
  const pOrta = (pS + pR) / 2, yon = sagaMi ? 1 : -1;
  vektor(ctx, [pOrta - yon * 18, altRay - 38], [pOrta + yon * 28, altRay - 38], C.hiz, 3);
  metin(ctx, `Yolcu · 200${" "}m · 30${" "}m/s`, Math.min(Math.max(pOrta, padX + 115), w - padX - 115), altRay + 18, "top", C.hiz, orta);

  const kapanan = TOPLAM_BOY * d.gecis;
  metin(ctx, "Kapanan toplam boy: " + nicelik(Math.round(kapanan), "m", 0) + `${" "}/ 500${" "}m`, w / 2, h - 14, "bottom", C.mürekkep, kalin);
}

function demiryolu(ctx, soldan, sagdan, y) {
  ctx.save(); ctx.beginPath();
  for (let x = soldan; x < sagdan; x += 12) { ctx.moveTo(x, y + 2); ctx.lineTo(x, y + 8); }
  ctx.strokeStyle = alfaRenk(C.railEdge, 0.6); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  cizgi(ctx, [[soldan, y + 2], [sagdan, y + 2]], C.railBottom, 3);
}

function tren(ctx, solX, sagX, rayY, govde, sagaBakar) {
  const gen = Math.max(sagX - solX, 24), yuk = 24, y0 = rayY - yuk - 3;
  yumusakGolge(ctx, (solX + sagX) / 2, rayY + 1, gen, 4, 0.22);
  ctx.save(); ctx.beginPath(); ctx.roundRect(solX, y0, gen, yuk, 5);
  ctx.globalAlpha *= 0.88; ctx.fillStyle = govde; ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.roundRect(solX, y0, gen, yuk, 5); ctx.strokeStyle = C.kenar; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
  // Pencere şeridi.
  ctx.save(); ctx.beginPath(); ctx.roundRect(solX + 6, y0 + 5, Math.max(gen - 12, 4), 6, 2); ctx.fillStyle = "rgba(255,255,255,0.45)"; ctx.fill(); ctx.restore();
  // Lokomotif burun vurgusu.
  const burunX = sagaBakar ? sagX - 5 : solX + 1;
  ctx.save(); ctx.fillStyle = C.cartCap; ctx.fillRect(burunX, y0 + 2, 4, yuk - 4); ctx.restore();
  // Tekerlekler.
  const tekerSayisi = Math.max(2, Math.min(6, Math.trunc(gen / 26)));
  for (let k = 0; k < tekerSayisi; k++) {
    const oran = tekerSayisi === 1 ? 0.5 : k / (tekerSayisi - 1);
    daire(ctx, solX + 8 + oran * Math.max(gen - 16, 0), rayY - 2, 3.2, C.tekerlek);
  }
}

export const model = { durum, TUNEL_SURESI, ZIT_SURE, AYNI_SURE };
