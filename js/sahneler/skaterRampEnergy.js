// `skaterRampEnergy` sahnesi (10. sınıf Enerji, "Mekanik Enerji"): ilk hızı olan kaykaycı rampadan iner, mekanik enerji korunur.
// Swift: FizikKit/.../Animations/SkaterRampEnergy.swift (model) + FizikDers/.../Views/Animations/SkaterRampEnergyView.swift (çizim).
import { R, yaz, katman, labZemini, kagitKarti, yumusat, alfaRenk, ydDolgu, ydCizgi, cizgi, kosucu, nicelik, yuvarla } from "./_enerji.js";

// ---------- Model (SkaterRampEnergy.swift) ----------
const KUTLE = 50, YERCEKIMI = 10, BASLANGIC_YUKSEKLIK = 3.2, BASLANGIC_HIZ = 6;
const ILK_KINETIK = 0.5 * KUTLE * BASLANGIC_HIZ * BASLANGIC_HIZ, ILK_POTANSIYEL = KUTLE * YERCEKIMI * BASLANGIC_YUKSEKLIK;
const TOPLAM_MEKANIK = ILK_KINETIK + ILK_POTANSIYEL;
function yukseklik(s) { const c = Math.min(Math.max(Number.isFinite(s) ? s : 0, 0), 1), k = 1 - c; return BASLANGIC_YUKSEKLIK * k * k; }
const potansiyel = (s) => KUTLE * YERCEKIMI * yukseklik(s);
const kinetik = (s) => Math.max(0, TOPLAM_MEKANIK - potansiyel(s));
const hiz = (s) => Math.sqrt(2 * kinetik(s) / KUTLE);
function durum(kare) {
  const desc = kare.ilerleme("descend");
  return { setup: kare.ilerleme("setup"), ilerleme: desc, h: yukseklik(desc), ep: potansiyel(desc), ek: kinetik(desc), hiz: hiz(desc), dipVurgu: kare.ilerleme("bottom") };
}

// ---------- Çizim (SkaterRampEnergyView.swift) ----------
export function ciz(ctx, w, h, kare) {
  const s = durum(kare);
  const epR = R.hiz, ekR = R.ivme, topR = R.dogru;
  labZemini(ctx, w, h);
  const setup = yumusat(s.setup), pad = 18;

  yaz(ctx, "v = " + nicelik(s.hiz, "m/s", 1), pad, 8, { renk: ekR });
  yaz(ctx, "h = " + nicelik(s.h, "m", 1), w - pad, 8, { renk: epR, bag: [1, 0] });

  const ustY = 46, altY = h - 26, bosluk = 14, sagW = Math.min(176, w * 0.32);
  const sol = { x: pad, y: ustY, w: w - 2 * pad - sagW - bosluk, h: altY - ustY };
  const sag = { x: sol.x + sol.w + bosluk, y: ustY, w: sagW, h: altY - ustY };

  const rSol = sol.x + 16, rSag = sol.x + sol.w - 18, zeminY = sol.y + sol.h - 26, rampaTepeY = sol.y + 56;
  const nokta = (t) => [rSol + t * (rSag - rSol), zeminY - (yukseklik(t) / BASLANGIC_YUKSEKLIK) * (zeminY - rampaTepeY)];

  // Rampa dolgusu: Swift'te `context` (setup saydamlığı UYGULANMAZ).
  ctx.beginPath(); ctx.moveTo(rSol, zeminY);
  for (let k = 0; k <= 32; k++) ctx.lineTo(...nokta(k / 32));
  ctx.lineTo(rSag, zeminY); ctx.closePath();
  ctx.fillStyle = "rgba(222,199,168,0.65)"; ctx.fill();

  katman(ctx, setup, () => {
    const egri = []; for (let k = 0; k <= 32; k++) egri.push(nokta(k / 32));
    cizgi(ctx, egri, R.mürekkep, 4, { uc: "round" });
    cizgi(ctx, [[sol.x, zeminY], [sol.x + sol.w, zeminY]], R.railEdge, 2.5);
    yaz(ctx, "3,2 m", rSol + 6, (rampaTepeY + zeminY) * 0.5, { renk: epR, kalin: false, bag: [0, 0.5] });

    const [kx, ky] = nokta(s.ilerleme);
    ydDolgu(ctx, kx - 14, ky - 6, 28, 5, 2.5, ekR);
    kosucu(ctx, kx, ky - 6, { boy: 38, yon: 1, adim: 0.25, forma: epR });

    if (s.dipVurgu > 0.05) {
      katman(ctx, setup * yumusat(s.dipVurgu), () => yaz(ctx, "Dipte: v = 10 m/s", sol.x + sol.w / 2, sol.y + 12, { renk: topR, bag: [0.5, 0] }));
    }

    kagitKarti(ctx, sag.x, sag.y, sag.w, sag.h, 12);
    const mx = sag.x + sag.w / 2;
    yaz(ctx, "E = 2500 J", mx, sag.y + 10, { renk: topR, bag: [0.5, 0] });

    const cubukUst = sag.y + 46, cubukAlt = sag.y + sag.h - 62, cubukH = Math.max(cubukAlt - cubukUst, 40);
    const cubukW = Math.min(68, sag.w * 0.45), cubukX = mx - cubukW * 0.5;
    const ekH = cubukH * (s.ek / TOPLAM_MEKANIK), epH = cubukH - ekH;
    if (epH > 1) { ctx.fillStyle = alfaRenk(epR, 0.85); ctx.fillRect(cubukX, cubukUst, cubukW, epH); }
    if (ekH > 1) { ctx.fillStyle = alfaRenk(ekR, 0.88); ctx.fillRect(cubukX, cubukUst + epH, cubukW, ekH); }
    ydCizgi(ctx, cubukX, cubukUst, cubukW, cubukH, 6, R.mürekkep, 2);

    yaz(ctx, "Eₚ " + nicelik(yuvarla(s.ep), "J", 0), mx, cubukAlt + 10, { renk: epR, kalin: false, bag: [0.5, 0] });
    yaz(ctx, "Eₖ " + nicelik(yuvarla(s.ek), "J", 0), mx, cubukAlt + 34, { renk: ekR, kalin: false, bag: [0.5, 0] });
  });
}

export const model = { yukseklik, potansiyel, kinetik, hiz, durum };
