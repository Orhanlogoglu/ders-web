// Elektrik oyunlarının ortak yardımcıları (10. sınıf; web'e özel, 2026-12-24).
import { TC, kalem, etiket } from "../anim/teknikCizim.js";
import { tutamak } from "./oyunCati.js";
export const g = (u, o, T) => (o.hazir ? 0 : o.bitti ? 1 : Math.min(u / T, 1));
export const enYakin = (L, x, y) => L.reduce((e, c, i) => (Math.hypot(c[0] - x, c[1] - y) < Math.hypot(L[e][0] - x, L[e][1] - y) ? i : e), 0);
export const kaydir = (ctx, y0, o, x, son, t, renk) => { kalem(ctx, [[60, y0], [60 + son, y0]], TC.soluk, 1.8); if (x > 61) kalem(ctx, [[60, y0], [x, y0]], renk, 4); etiket(ctx, t, 60, y0 - 34, renk, "leading"); if (o.hazir) tutamak(ctx, x, y0, o.nefes, renk); };
