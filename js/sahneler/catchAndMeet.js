// `catchAndMeet` sahnesi (10. sınıf, Sabit Hızlı Hareket): aynı yönde yetişme (Ece–Arda) ve zıt yönde karşılaşma (Zehra–Kerem); x–t grafiği.
// Swift: FizikKit/.../Animations/CatchAndMeet.swift (model) + FizikDers/.../Views/Animations/CatchAndMeetView.swift (çizim).
import {
  C, metin, kalin, orta, nicelik, sayi, dik, harita, katman, yumusat, labZemini, kagitKarti, kosucu,
  eksenOku, cizgi, daire, alfaRenk, ustSatir,
} from "./_hareket.js";

// ---------- Model (CatchAndMeet.swift) ----------
const ECE_HIZ = 6, ARDA_BASLANGIC = 40, ARDA_HIZ = 4, YETISME_ZAMANI = 20, YETISME_KONUMU = 120;
const ZEHRA_HIZ = 5, KEREM_BASLANGIC = 180, KEREM_HIZ = -4, KARSILASMA_ZAMANI = 20, KARSILASMA_KONUMU = 100;
const sinir = (t, ust) => Math.min(Math.max(t, 0), ust);
const ecePos = (t) => ECE_HIZ * sinir(t, YETISME_ZAMANI);
const ardaPos = (t) => ARDA_BASLANGIC + ARDA_HIZ * sinir(t, YETISME_ZAMANI);
const zehraPos = (t) => ZEHRA_HIZ * sinir(t, KARSILASMA_ZAMANI);
const keremPos = (t) => KEREM_BASLANGIC + KEREM_HIZ * sinir(t, KARSILASMA_ZAMANI);

function durum(kare) {
  const sameSetup = kare.ilerleme("sameSetup"), catchUp = kare.ilerleme("catchUp"), oppSetup = kare.ilerleme("oppositeSetup"), meet = kare.ilerleme("meet");
  if (kare.basladi("oppositeSetup")) {
    const t = KARSILASMA_ZAMANI * meet, x1 = zehraPos(t), x2 = keremPos(t);
    return { mod: "meet", belirme: oppSetup, zaman: t, birinci: x1, ikinci: x2, aralik: Math.abs(x2 - x1), vurgu: Math.min(Math.max((meet - 0.88) / 0.12, 0), 1) };
  }
  const t = YETISME_ZAMANI * catchUp, x1 = ecePos(t), x2 = ardaPos(t);
  return { mod: "catch", belirme: sameSetup, zaman: t, birinci: x1, ikinci: x2, aralik: Math.abs(x2 - x1), vurgu: Math.min(Math.max((catchUp - 0.88) / 0.12, 0), 1) };
}

// ---------- Çizim (CatchAndMeetView.swift) ----------
export function ciz(ctx, w, h, kare) {
  const d = durum(kare);
  labZemini(ctx, w, h);
  const alfa = yumusat(d.belirme), karsilasma = d.mod === "meet";
  const maxMetre = karsilasma ? 180 : 140, padX = 20, pistSol = padX + 22, pistSag = w - padX - 22, pistGen = Math.max(pistSag - pistSol, 20);
  const pistY = Math.max(124, h * 0.34);
  const tx = (m) => pistSol + (m / maxMetre) * pistGen;

  ustSatir(ctx, w, karsilasma ? `Zıt yön: −9${" "}m/s kapanır` : `Aynı yön: −2${" "}m/s kapanır`, C.mürekkep, "t = " + nicelik(d.zaman, "s", 0), padX);

  katman(ctx, alfa, () => {
    // Kiremit rengi koşu parkuru + metre işaretleri.
    ctx.save(); ctx.beginPath(); ctx.roundRect(padX, pistY, w - 2 * padX, 10, 4); ctx.fillStyle = "rgba(199,107,82,0.75)"; ctx.fill(); ctx.restore(); // (0.78, 0.42, 0.32)
    cizgi(ctx, [[padX + 8, pistY + 5], [w - padX - 8, pistY + 5]], "rgba(255,255,255,0.65)", 1.5, { kesik: [8, 8] });

    const isaretler = karsilasma ? [0, 60, 100, 180] : [0, 40, 80, 120];
    for (const m of isaretler) {
      const x = tx(m);
      cizgi(ctx, [[x, pistY + 10], [x, pistY + 15]], C.ikincil, 1.5);
      metin(ctx, m === isaretler[isaretler.length - 1] ? nicelik(m, "m", 0) : sayi(m, 0), x, pistY + 16, "top", C.ikincil, orta);
    }

    const x1 = tx(d.birinci), x2 = tx(d.ikinci), ad1 = karsilasma ? "Zehra" : "Ece", ad2 = karsilasma ? "Kerem" : "Arda", mesafePx = Math.abs(x2 - x1);
    kosucu(ctx, { ayakX: x1, zeminY: pistY, boy: 42, bakis: 1, adimFazi: d.birinci * 0.42, forma: C.hiz });
    kosucu(ctx, { ayakX: x2, zeminY: pistY, boy: 42, bakis: karsilasma ? -1 : 1, adimFazi: Math.abs(d.ikinci) * 0.42, forma: C.ivme });

    // Koşucu isimleri: yakınlaşınca zıt taraflara yaslanır.
    const adY = pistY - 46;
    if (mesafePx >= 72) {
      metin(ctx, ad1, Math.max(padX + 26, x1), adY, "bottom", C.hiz, kalin);
      metin(ctx, ad2, Math.min(w - padX - 26, x2), adY, "bottom", C.ivme, kalin);
    } else {
      const orta2 = (x1 + x2) * 0.5;
      metin(ctx, ad1, orta2 - 8, adY, "bottomTrailing", C.hiz, kalin);
      metin(ctx, ad2, orta2 + 8, adY, "bottomLeading", C.ivme, kalin);
    }

    // Daralan uzaklık ayracı.
    if (d.aralik > 4 && mesafePx > 120) {
      const ay = pistY - 56, lx = Math.min(x1, x2) + 26, rx = Math.max(x1, x2) - 26;
      if (rx - lx > 48) {
        cizgi(ctx, [[lx, ay + 6], [lx, ay], [rx, ay], [rx, ay + 6]], alfaRenk(C.mürekkep, 0.65), 2, { kesik: [5, 4] });
        metin(ctx, nicelik(Math.round(d.aralik), "m", 0), (lx + rx) / 2, ay - 3, "bottom", C.mürekkep, kalin);
      }
    }

    // Alt kart: x–t grafiği.
    const kartUst = pistY + 42, kart = dik(padX, kartUst, w - 2 * padX, Math.max(h - kartUst - 10, 130));
    kagitKarti(ctx, kart, 12);
    const plot = dik(kart.minX + 54, kart.minY + 28, Math.max(kart.w - 126, 20), Math.max(kart.h - 56, 20));
    const yMax = karsilasma ? 200 : 150, harf = harita(plot, [0, 22], [0, yMax]), p = harf.nokta;
    eksenOku(ctx, [plot.minX, plot.maxY], [plot.maxX, plot.maxY], C.mürekkep, 2);
    eksenOku(ctx, [plot.minX, plot.maxY], [plot.minX, plot.minY], C.mürekkep, 2);
    metin(ctx, "*x* (m)", plot.minX + 8, plot.minY - 4, "bottomLeading", C.mürekkep, kalin);
    metin(ctx, "*t* (s)", plot.maxX + 8, plot.maxY, "leading", C.mürekkep, orta);
    for (const t of [10, 20]) metin(ctx, sayi(t, 0), harf.ekranX(t), plot.maxY + 4, "top", C.ikincil, orta);
    for (const y of karsilasma ? [100, 180] : [40, 120]) metin(ctx, sayi(y, 0), plot.minX - 6, harf.ekranY(y), "trailing", C.ikincil, orta);

    const y2Baslangic = karsilasma ? KEREM_BASLANGIC : ARDA_BASLANGIC;
    if (d.zaman > 0.05) {
      cizgi(ctx, [p(0, 0), p(d.zaman, d.birinci)], C.hiz, 3.5, { uc: "round" });
      cizgi(ctx, [p(0, y2Baslangic), p(d.zaman, d.ikinci)], C.ivme, 3.5, { uc: "round" });
      if (d.aralik > 2) cizgi(ctx, [p(d.zaman, d.birinci), p(d.zaman, d.ikinci)], alfaRenk(C.mürekkep, 0.45), 2, { kesik: [4, 4] });
      let [ux, uy] = p(d.zaman, d.birinci); daire(ctx, ux, uy, 5, C.hiz);
      [ux, uy] = p(d.zaman, d.ikinci); daire(ctx, ux, uy, 5, C.ivme);
    }
    if (d.vurgu > 0.05) {
      const mx = karsilasma ? KARSILASMA_KONUMU : YETISME_KONUMU, [px, py] = p(20, mx);
      katman(ctx, yumusat(d.vurgu), () => {
        daire(ctx, px, py, 9, alfaRenk(C.dogru, 0.28));
        daire(ctx, px, py, 5.5, C.dogru);
        metin(ctx, karsilasma ? `20${" "}s · 100${" "}m` : `20${" "}s · 120${" "}m`, plot.maxX, plot.minY - 4, "bottomTrailing", C.dogru, kalin);
      });
    }
  });
}

export const model = { ecePos, ardaPos, zehraPos, keremPos, durum };
