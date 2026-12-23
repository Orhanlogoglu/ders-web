// "Gerilimi ayarla" oyunu (11. sınıf, Transformatörler; web'e özel, 2026-12-23): ikincil sarım sayısı, iletim hattında kayıp için gereken gerilim.
// İdeal transformatör: V₂/V₁ = N₂/N₁, V₁·I₁ = V₂·I₂. Hat: I = P/V, kayıp = I²·R. (P kW, V kV → I amper)
import { TC, kalem, ok, etiket, alfaRenk, kutu, disk } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";
import { AKIM, ALAN, otur } from "./manyetikOrtak.js";

// ---------- Fizik ----------
export const ikincil = (s, N2) => s.V1 * N2 / s.N1;
export const gerekenSarim = (s) => s.N1 * s.V2 / s.V1;
export const hatAkimi = (P, V) => P / V;
export const kayip = (P, V, R) => hatAkimi(P, V) ** 2 * R / 1000; // kW
export const gerekenGerilim = (s) => s.P / Math.sqrt(s.k * 1000 / s.R);

const Y0 = 128, SX = 372, NPX = 0.36; // ikincil bacak: 0 sarım Y0'da
function sarim(ctx, x, y0, y1, n, renk) { for (let i = 0; i < n; i++) { const y = y0 + (y1 - y0) * (i + 0.5) / n; kalem(ctx, Array.from({ length: 11 }, (_, k) => [x - 24 + 48 * k / 10, y + 5 * Math.sin(Math.PI * k / 10) - 2]), renk, 3); } }
function direk(ctx, x, y) { kalem(ctx, [[x - 14, y + 92], [x, y], [x + 14, y + 92]], TC.cizgi, 2.2); kalem(ctx, [[x - 20, y + 16], [x + 20, y + 16]], TC.cizgi, 2.2); kalem(ctx, [[x - 9, y + 58], [x + 6, y + 36], [x - 6, y + 36], [x + 9, y + 58]], alfaRenk(TC.cizgi, 0.7), 1.3); }

export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Gerilimi ayarla", formuller: ["*V*₂ / *V*₁ = *N*₂ / *N*₁", "*V*₁·*I*₁ = *V*₂·*I*₂ (kayıp yoksa)", "Hatta kayıp: *I*²·*R*,  *I* = *P* / *V*"],
  bolumler: [
    { ad: "Sarım sayısı", sayilar: [{ V1: 12, N1: 200, V2: 24 }, { V1: 20, N1: 400, V2: 5 }, { V1: 24, N1: 300, V2: 40 }, { V1: 220, N1: 440, V2: 55 }, { V1: 240, N1: 600, V2: 12 }],
      gorev: (s) => `Lamba ${nb(s.V2, "V")} ile çalışır: ikincil sarımı ucundan çek.`, dugme: "BAĞLA", basari: "Lamba normal yandı!", kart: [24, 292, 260],
      ipucu: (s) => [s.V2 > s.V1 ? "Yükseltici: *N*₂ > *N*₁" : "Alçaltıcı: *N*₂ < *N*₁", "*N*₂ = *N*₁·*V*₂ / *V*₁", `*N*₂ = ${s.N1}·${s.V2} / ${s.V1}`], cozum: (s) => `*N*₂ = ${s.N1}·${s.V2} / ${s.V1} = ${say(gerekenSarim(s))} sarım`,
      ilk: (s) => (gerekenSarim(s) > 250 ? 100 : 450), surukle: (y, px, py) => adimla((py - Y0) / NPX, 10, 10, 600), sure: (y) => otur(y, gerekenSarim(y.s), 1.8, 10.1), iyi: (y) => Math.abs(y.q - gerekenSarim(y.s)) <= 10.1,
      fark: (y) => { const V = ikincil(y.s, y.q); return `${nb(V, "V", 1)}: ${V > y.s.V2 ? "lambaya fazla geldi" : "lamba sönük kaldı"}`; },
      sahne(ctx, w, y, u, o) {
        const s = y.s, V = ikincil(s, y.q), p = o.hazir ? 0 : Math.min(u / 1, 1), par = Math.min(V / s.V2, 1.3) ** 2 * p, y1 = Y0 + NPX * y.q, yp = Y0 + NPX * s.N1, sx = 208;
        kutu(ctx, sx - 18, 92, SX - sx + 36, 268, { r: 3 }); ctx.save(); ctx.beginPath(); ctx.rect(sx + 18, 118, SX - sx - 36, 216); ctx.fillStyle = TC.alt; ctx.fill(); ctx.restore(); kalem(ctx, [[sx + 18, 118], [SX - 18, 118], [SX - 18, 334], [sx + 18, 334], [sx + 18, 118]], TC.cizgi, 2);
        sarim(ctx, sx, Y0, yp, Math.max(Math.round(s.N1 / 40), 2), AKIM); sarim(ctx, SX, Y0, Math.max(y1, Y0 + 8), Math.max(Math.round(y.q / 40), 1), ALAN);
        const tel = (n) => kalem(ctx, n, TC.cizgi, 2.2); tel([[sx - 24, Y0 + 4], [92, Y0 + 4], [92, 196]]); tel([[sx - 24, yp - 4], [sx - 50, yp - 4], [sx - 50, 262], [92, 262], [92, 236]]); tel([[SX + 24, Y0 + 4], [532, Y0 + 4], [532, 190]]); tel([[SX + 24, y1 - 2], [SX + 52, y1 - 2], [SX + 52, 372], [532, 372], [532, 246]]);
        kalem(ctx, Array.from({ length: 25 }, (_, i) => [92 + 20 * Math.cos(i * Math.PI / 12), 216 + 20 * Math.sin(i * Math.PI / 12)]), TC.cizgi, 2); kalem(ctx, Array.from({ length: 21 }, (_, i) => [80 + 1.2 * i, 216 - 8 * Math.sin(i * Math.PI / 10)]), AKIM, 2.4); etiket(ctx, `*V*₁ = ${nb(s.V1, "V")}`, 24, 166, AKIM, "leading"); etiket(ctx, `*N*₁ = ${s.N1}`, 24, 78, AKIM, "leading");
        if (par > 0.02) for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, r = 36 + 14 * Math.min(par, 1.5); kalem(ctx, [[532 + 34 * Math.cos(a), 218 + 34 * Math.sin(a)], [532 + r * Math.cos(a), 218 + r * Math.sin(a)]], alfaRenk(TC.konum, Math.min(0.25 + 0.7 * par, 1)), 2.4); }
        disk(ctx, 532, 218, 27, TC.alt); ctx.beginPath(); ctx.arc(532, 218, 27, 0, 7); ctx.fillStyle = alfaRenk(TC.konum, Math.min(0.85 * par, 0.9)); ctx.fill(); kalem(ctx, Array.from({ length: 25 }, (_, i) => [532 + 27 * Math.cos(i * Math.PI / 12), 218 + 27 * Math.sin(i * Math.PI / 12)]), TC.cizgi, 2.2); kalem(ctx, [[518, 230], [524, 210], [532, 226], [540, 210], [546, 230]], par > 0.5 ? TC.alt : TC.cizgi, 2);
        if (o.hazir) tutamak(ctx, SX, y1, 4 + o.nefes, ALAN); etiket(ctx, `*N*₂ = ${say(y.q)}`, SX - 34, Math.min(Math.max(y1, 140), 320), ALAN, "trailing"); etiket(ctx, `lamba ${nb(s.V2, "V")}`, 532, 276, TC.cizgi); if (p > 0) etiket(ctx, `*V*₂ = ${nb(V * p, "V", 1)}`, 622, 150, ALAN, "trailing");
        return [532, 218];
      },
      okuma: (y, b) => [{ ad: "*N*₂ / *N*₁", deger: say(y.q / y.s.N1), birim: "" }, { ad: "İkincil sarım *N*₂", deger: say(y.q), birim: "" }, { ad: "Gerilim *V*₂", deger: b ? say(ikincil(y.s, y.q), 1) : "?", birim: "V" }] },
    { ad: "Hat kaybı", sayilar: [{ P: 100, R: 5, k: 2 }, { P: 200, R: 10, k: 4 }, { P: 400, R: 4, k: 10 }, { P: 300, R: 10, k: 9 }, { P: 120, R: 5, k: 2 }],
      gorev: (s) => `Hatta yalnız ${nb(s.k, "kW")} kaybolsun: gerilim okunu çek.`, dugme: "GÖNDER", basari: "Kayıp istenen kadar!", kart: [330, 66, 296],
      ipucu: (s) => [`*I*² = ${s.k * 1000} / ${s.R} = ${s.k * 1000 / s.R}`, `*I* = ${nb(Math.sqrt(s.k * 1000 / s.R), "A")}`, `*V* = *P* / *I* = ${s.P}${"\u202f"}kW / ${say(Math.sqrt(s.k * 1000 / s.R))}${"\u202f"}A`], cozum: (s) => { const I = Math.sqrt(s.k * 1000 / s.R); return `*I* = √(${s.k * 1000} / ${s.R}) = ${nb(I, "A")},  *V* = ${s.P} / ${say(I)} = ${nb(gerekenGerilim(s), "kV")}`; },
      ilk: (s) => (gerekenGerilim(s) > 7 ? 4 : 11), surukle: (y, px, py) => adimla((330 - py) / 18, 0.5, 2, 13), sure: (y) => otur(y, gerekenGerilim(y.s), 2.4, 0.26), iyi: (y) => Math.abs(y.q - gerekenGerilim(y.s)) <= 0.26,
      fark: (y) => `Kayıp ${nb(kayip(y.s.P, y.q, y.s.R), "kW", 1)}: gerilim ${y.q > gerekenGerilim(y.s) ? "büyük" : "küçük"}`,
      sahne(ctx, w, y, u, o) {
        const s = y.s, I = hatAkimi(s.P, y.q), K = kayip(s.P, y.q, s.R), p = o.hazir ? 0 : Math.min(u / 1.2, 1), X = 118;
        kutu(ctx, 22, 262, 62, 68, { r: 3 }); kalem(ctx, [[36, 262], [36, 236], [48, 236], [48, 262]], TC.cizgi, 2); etiket(ctx, "santral", 53, 352, TC.cizgi); kutu(ctx, 566, 284, 50, 46, { r: 2 }); kalem(ctx, [[558, 286], [591, 256], [624, 286]], TC.cizgi, 2.4); etiket(ctx, "şehir", 591, 352, TC.cizgi);
        kalem(ctx, [[14, 332], [626, 332]], alfaRenk(TC.cizgi, 0.6), 1.8); [230, 360, 490].forEach((x) => direk(ctx, x, 240)); const tel = [[84, 290], [140, 270], [230, 256], [295, 266], [360, 256], [425, 266], [490, 256], [566, 296]]; kalem(ctx, tel, TC.cisim, 2.6);
        if (p > 0) { const n = Math.min(Math.max(Math.round(K / s.k * 3), 1), 12); for (let i = 0; i < n; i++) { const x = 200 + 320 * (i + 0.5) / n, d = (u * 22 + i * 7) % 24; kalem(ctx, Array.from({ length: 9 }, (_, q) => [x + 4 * Math.sin(q * 1.3 + u * 4), 236 - d - q * 3.4]), alfaRenk(TC.kuvvet, 0.85), 2.2); } }
        const uc = 330 - 18 * y.q; ok(ctx, X, 330, X, uc, ALAN, 5); if (o.hazir) tutamak(ctx, X, uc, o.nefes, ALAN); etiket(ctx, `*V* = ${nb(y.q, "kV", 1)}`, X + 20, uc, ALAN, "leading");
        etiket(ctx, `gönderilen güç ${nb(s.P, "kW")}`, 622, p > 0 ? 82 : 178, TC.cizgi, "trailing"); etiket(ctx, `hattın direnci ${nb(s.R, "Ω")}`, 622, p > 0 ? 112 : 208, TC.cizgi, "trailing"); if (p > 0) { etiket(ctx, `*I* = ${nb(I * p, "A", 1)}`, 622, 146, AKIM, "trailing"); etiket(ctx, `kayıp ${nb(K * p, "kW", 1)}`, 622, 176, TC.kuvvet, "trailing"); }
        return [591, 290];
      },
      okuma: (y, b) => [{ ad: "İletim gerilimi", deger: say(y.q, 1), birim: "kV" }, { ad: "Hattaki akım", deger: b ? say(hatAkimi(y.s.P, y.q), 1) : "?", birim: "A" }, { ad: "Kayıp güç", deger: b ? say(kayip(y.s.P, y.q, y.s.R), 1) : "?", birim: "kW" }] },
  ],
});
