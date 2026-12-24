// Özel ışınlar ve görüntü oluşumu sahnelerinin ortak kurucusu: ayna ve mercek aynı düzenle anlatılır (2026-12-24).
import { TC, saydam, evre, karistir, kalem } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
import { isin, cisimOku } from "./_optik.js";
import { eleman, ozelIsin, goruntuOku, goruntu } from "./_goruntu.js";
const SINIR = [16, 569, 40, 325];
export const altYazi = (ctx, g, m, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, 292, 366, { hiza: "center", ag: 700, renk }));
/** Özel ışınlar: her evrede bir ışın. isinlar: [{ faz, ye (px, eksenin üstü), gelen: "paralel"|"odak"|"merkez"|"tepe", yazi }] */
export function ozelIsinlar(D, isinlar) {
  return {
    fazlar: isinlar.map((q) => ({ name: q.faz, duration: 5 })),
    ciz(ctx, w, h, kare, b, ortam) {
      const no = isinlar.findIndex((q) => q.faz === kare.faz), p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, h, kare, ortam); eleman(ctx, D, 16, 569);
      isinlar.forEach((q, i) => { if (i > no) return; const { x, y, s, f } = D, yon = D.tur === "ayna" ? -1 : 1, tut = q.gelen === "tepe", Ye = tut ? 0 : q.ye, S = 190, eg = q.gelen === "paralel" ? 0 : q.gelen === "odak" ? Ye / (f * s) : q.gelen === "merkez" ? Ye / (2 * f * s) : -0.42, ck = eg - Ye / (f * s), E = [x, y - Ye], g = i < no ? 1 : e(0.05, 0.55);
        const L0 = Math.min(x - 20, 330), L1 = D.tur === "ayna" ? Math.min(x - 20, 230) : Math.min(560 - x, 230), kes = (L, m) => (m ? Math.min(L, 130 / Math.abs(m) - (Math.sign(m) * Ye) / Math.abs(m)) : L), Lg = q.gelen === "odak" || q.gelen === "merkez" || tut ? Math.min(L0, Math.abs(130 / (eg || 1e-9)) + (Ye / (eg || 1e-9))) : L0;
        saydam(ctx, i < no ? 0.3 : 1, () => { isin(ctx, [[x - Lg, y - (Ye - eg * Lg)], E, [x + yon * kes(L1, ck), y - (Ye + ck * kes(L1, ck))]], g, { renk: [TC.konum, TC.ivme, TC.hiz, TC.kuvvet][i] });
          if (i === no) { const u = e(0.55, 0.75), X = (d) => x + d * s; if (q.uzGiden != null) kalem(ctx, [E, [X(q.uzGiden), y]], TC.cizgi, 1.6, { kesik: [6, 6], oran: u }); if (q.uzGelen != null) kalem(ctx, [E, [X(q.uzGelen), y]], TC.cizgi, 1.6, { kesik: [6, 6], oran: u }); } }); });
      altYazi(ctx, e(0.55, 0.75), isinlar[no].yazi);
    },
  };
}
/** Görüntü oluşumu: adımlar: [{ faz, d0, d1 (cisim uzaklığı cm; d1 → hareket sonu), yazi, ikinci }] */
export function goruntuAdimlari(D, h, adimlar) {
  return {
    fazlar: adimlar.map((q) => ({ name: q.faz, duration: q.sure ?? 6 })),
    ciz(ctx, w, hh, kare, b, ortam) {
      const no = adimlar.findIndex((q) => q.faz === kare.faz), q = adimlar[no], p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y); arka(ctx, w, hh, kare, ortam); const D2 = q.f ? { ...D, f: q.f, x: q.x ?? D.x } : D; eleman(ctx, D2, 16, 569);
      const d = karistir(q.d0, q.d1 ?? q.d0, e(0, 0.25)), G = goruntu(D2.f, d), sanal = G.di < 0, g = no === 0 || q.f ? e(0.15, 0.6) : 1, u = sanal || !isFinite(G.di) ? (no === 0 || q.f ? e(0.55, 0.75) : e(0.25, 0.45)) : 0;
      cisimOku(ctx, D2.x - d * D2.s, D2.y, D2.y - h, TC.cizgi); ozelIsin(ctx, D2, d, h, "paralel", g, u, TC.konum, SINIR); ozelIsin(ctx, D2, d, h, "tepe", g, u, TC.ivme, SINIR);
      if (isFinite(G.di) && Math.abs(G.di * D2.s) < 420) goruntuOku(ctx, D2, d, h, no === 0 || q.f ? e(0.65, 0.8) : 1);
      yazi(ctx, q.baslik, 20, 24, { ag: 800, renk: TC.konum }); altYazi(ctx, e(0.6, 0.8), q.yazi, sanal ? TC.hiz : TC.cizgi);
    },
  };
}
