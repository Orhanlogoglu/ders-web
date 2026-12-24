// "Akıyı değiştir" oyunu (11. sınıf, İndüksiyon Akımı; web'e özel, 2026-12-23): eğik yüzeyden geçen akı, Lenz yasasıyla akım yönü, gerilim için gereken süre.
// Φ = B·A·cos θ (θ: normal ile alan arası açı); ε = N·|ΔΦ|/Δt. Halkada akım yönü: ön taraftaki tel parçasında yukarı (+1), aşağı (−1).
import { TC, kalem, ok, etiket, alfaRenk, olcuYatay } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";
import { AKIM, ALAN, alanDokusu, otur, miknatis, galvanometre, eksenler } from "./manyetikOrtak.js";

// ---------- Fizik ----------
export const aki = (B, A, aci) => B * A * Math.cos(aci * Math.PI / 180);
export const gerekenAci = (s) => Math.round(Math.acos(s.F / (s.B * s.A)) * 180 / Math.PI);
/** Mıknatıs soldan bakar. kutup: +1 N, −1 S halkaya dönük; hareket: +1 yaklaşır, −1 uzaklaşır, 0 durur. Ön telde akım: +1 yukarı. */
export const akimYonu = (s) => s.kutup * s.hareket || 0;
export const sure = (s) => s.N * Math.abs(s.f2 - s.f1) / s.e;

const YON = { 1: "yukarı", "-1": "aşağı", 0: "yok" }, CX = 330, CY = 226, HX = 440;
const HAREKET = { 1: "yaklaşıyor", "-1": "uzaklaşıyor", 0: "duruyor" };
// Grafik (öğretmen notu 2026-12-24): alana giren çerçevede akımın büyüklüğü, sınırdaki kesit × hız ile orantılıdır.
const GR = [["sabit", () => 0.7], ["düzgün artar", (t) => 0.1 + 0.85 * t], ["artar, azalır", (t) => 1.8 * Math.sqrt(Math.max(t - t * t, 0))], ["düzgün azalır", (t) => 0.95 - 0.85 * t]], KRT = [[424, 122], [556, 122], [424, 262], [556, 262]];
const SEK = { ucgen: ["Üçgen, sivri ucu önde", 1, "Kesit düzgün büyür"], cember: ["Çember", 2, "Kesit büyür, sonra küçülür"], kare: ["Kare", 0, "Kesit de hız da sabit"], ters: ["Üçgen, tabanı önde", 3, "Kesit düzgün küçülür"], ivmeli: ["Hızlanan kare", 1, "Kesit sabit, hız düzgün artar"] };
export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Akıyı değiştir", formuller: ["*Φ* = *B*·*A*·cos *θ*", "*ε* = *N*·Δ*Φ* / Δ*t*"],
  bolumler: [
    { ad: "Akı", sayilar: [{ B: 0.5, A: 0.4, F: 0.1 }, { B: 0.5, A: 0.4, F: 0.16 }, { B: 0.4, A: 0.5, F: 0.12 }, { B: 0.2, A: 0.5, F: 0 }, { B: 0.8, A: 0.5, F: 0.2 }],
      gorev: (s) => `Yüzeyden ${nb(s.F, "Wb")} akı geçsin: yüzeyi ucundan döndür.`, dugme: "ÖLÇ", basari: "Doğru açı!", kart: [24, 292, 250],
      ipucu: (s) => [`En çok: *B*·*A* = ${nb(s.B * s.A, "Wb")}`, `cos *θ* = ${say(s.F)} / ${say(s.B * s.A)}`, `cos *θ* = ${say(s.F / (s.B * s.A))}`], cozum: (s) => `cos *θ* = ${say(s.F)} / (${say(s.B)}·${say(s.A)}) = ${say(s.F / (s.B * s.A))}  →  *θ* = ${gerekenAci(s)}°`,
      ilk: () => 15, surukle: (y, px, py) => adimla(Math.atan2(CX - px, CY - py) * 180 / Math.PI, 1, 0, 90), sure: (y) => otur(y, gerekenAci(y.s), 1.6, 3.1), iyi: (y) => Math.abs(y.q - gerekenAci(y.s)) <= 3.1,
      fark: (y) => `Akı ${nb(aki(y.s.B, y.s.A, y.q), "Wb")} oldu`,
      sahne(ctx, w, y, u, o) {
        const s = y.s, a = y.q * Math.PI / 180, L = 118, ux = -Math.sin(a), uy = -Math.cos(a), p = Math.min(u / 1.2, 1), F = aki(s.B, s.A, y.q);
        for (let Y = 94; Y < 370; Y += 24) { const gecer = Math.abs(Y - CY) < L * Math.cos(a); ok(ctx, 110, Y, 560, Y, alfaRenk(ALAN, gecer ? 0.95 : 0.25), gecer ? 2.4 : 1.4); }
        kalem(ctx, [[CX - ux * L, CY - uy * L], [CX + ux * L, CY + uy * L]], TC.cisim, 9); const nx = Math.cos(a), ny = -Math.sin(a);
        kalem(ctx, [[CX, CY], [CX + 130, CY]], alfaRenk(TC.cizgi, 0.7), 1.3, { kesik: [5, 5] }); ok(ctx, CX, CY, CX + 100 * nx, CY + 100 * ny, TC.cizgi, 3); etiket(ctx, "normal", CX + 100 * nx + 14, CY + 100 * ny - 16, TC.cizgi, "leading");
        if (y.q > 5) kalem(ctx, Array.from({ length: 13 }, (_, i) => [CX + 54 * Math.cos(a * i / 12), CY - 54 * Math.sin(a * i / 12)]), TC.ivme, 2); etiket(ctx, `*θ* = ${say(y.q)}°`, CX + 128, CY + 22, TC.ivme); if (o.hazir) tutamak(ctx, CX + ux * L, CY + uy * L, o.nefes, TC.ivme);
        [[`*B* = ${nb(s.B, "T")},  *A* = ${nb(s.A, "m²")}`, TC.cizgi], [`istenen ${nb(s.F, "Wb")}`, ALAN], ...(o.hazir ? [] : [[`*Φ* = ${nb(F * p, "Wb")}`, ALAN]])].forEach(([m, c], i) => etiket(ctx, m, i === 0 ? 24 : i === 1 ? 24 : 622, i === 0 ? 74 : i === 1 ? 104 : 80, c, i === 2 ? "trailing" : "leading"));
        return [CX, CY];
      },
      okuma: (y, b) => [{ ad: "En büyük akı *B*·*A*", deger: say(y.s.B * y.s.A), birim: "Wb" }, { ad: "Açı *θ*", deger: say(y.q), birim: "°" }, { ad: "Akı *Φ*", deger: b ? say(aki(y.s.B, y.s.A, y.q)) : "?", birim: "Wb" }] },
    { ad: "Akım yönü", sayilar: [{ kutup: 1, hareket: 1 }, { kutup: 1, hareket: -1 }, { kutup: -1, hareket: 1 }, { kutup: 1, hareket: 0 }, { kutup: -1, hareket: -1 }],
      gorev: "Önde akım nereye? Oku çek; akım yoksa ortada bırak.", dugme: "BAŞLAT", basari: "Lenz yasasına uygun!", kart: [24, 282, 290],
      ipucu: (s) => [s.hareket ? `Akı ${s.hareket > 0 ? "artıyor" : "azalıyor"}` : "Akı değişiyor mu?", s.hareket ? `Halka mıknatısı ${s.hareket > 0 ? "iter" : "çeker"}` : "Değişmezse akım yok", s.hareket ? `Halkanın sol yüzü ${akimYonu(s) > 0 ? "N" : "S"} olur` : "Ok ortada kalmalı"],
      cozum: (s) => (s.hareket ? `Akı ${s.hareket > 0 ? "artar" : "azalır"}; halkanın sol yüzü ${akimYonu(s) > 0 ? "N" : "S"} olur: önde akım ${YON[akimYonu(s)]}` : "Mıknatıs duruyor: akı değişmez, akım oluşmaz"),
      ilk: (s) => (akimYonu(s) === 0 ? 1 : 0), surukle: (y, px, py) => adimla((CY - py) / 46, 1, -1, 1), sure: () => 2.6, iyi: (y) => y.q === akimYonu(y.s), fark: (y) => (akimYonu(y.s) === 0 ? "Akım oluşmadı" : `Akım ${YON[akimYonu(y.s)]} doğru oluştu`),
      sahne(ctx, w, y, u, o) {
        const s = y.s, k = o.hazir ? 0 : Math.min(u / 2.4, 1), kay = 110 * (k * k * (3 - 2 * k)), x = s.hareket > 0 ? 60 + kay : s.hareket < 0 ? 170 - kay : 120, hiz = o.hazir || o.bitti ? 0 : Math.sin(Math.PI * k), rx = 34, ry = 92, g = akimYonu(s), sag = x + 150;
        // sahanın alan çizgileri: kutuptan halkaya (N) ya da halkadan kutba (S)
        for (const q of [-44, -15, 15, 44]) { const n = [[sag, CY + q * 0.5], [(sag + HX) / 2, CY + q * 0.95], [HX + 70, CY + q * 1.5]]; if (s.kutup < 0) n.reverse(); kalem(ctx, n, alfaRenk(ALAN, 0.6), 1.8); ok(ctx, ...n[0], ...n[1], alfaRenk(ALAN, 0.6), 1.8); }
        const yay = (a, b) => Array.from({ length: 25 }, (_, i) => { const t = a + (b - a) * i / 24; return [HX + rx * Math.cos(t), CY - ry * Math.sin(t)]; });
        kalem(ctx, yay(Math.PI / 2, Math.PI * 1.5), alfaRenk(TC.cisim, 0.5), 4, { kesik: [8, 6] }); kalem(ctx, yay(-Math.PI / 2, Math.PI / 2), TC.cisim, 7); miknatis(ctx, x, CY - 27, 150, 54, s.kutup > 0);
        if (s.hareket) ok(ctx, x + 75 - 34 * s.hareket, CY - 50, x + 75 + 34 * s.hareket, CY - 50, TC.cizgi, 3.4); etiket(ctx, `mıknatıs ${HAREKET[s.hareket]}`, 24, 82, TC.cizgi, "leading");
        const X = HX + rx, uc = CY - 46 * y.q; if (o.hazir) { if (y.q) ok(ctx, X, CY, X, uc, AKIM, 5); tutamak(ctx, X, uc, o.nefes, AKIM); etiket(ctx, y.q ? `akım ${YON[y.q]}` : "akım yok", X + 24, uc, AKIM, "leading"); }
        else { if (y.q) { kalem(ctx, [[X + 40, CY + 30 * y.q], [X + 40, CY - 30 * y.q]], alfaRenk(TC.cizgi, 0.5), 2, { kesik: [5, 5] }); etiket(ctx, "tahmin", X + 50, CY, TC.cizgi, "leading"); } if (g && (hiz > 0.1 || o.bitti)) ok(ctx, X, CY + 46 * g, X, CY - 46 * g, AKIM, 5.5); }
        kalem(ctx, [[HX, CY + ry], [HX, 362], [530, 362]], alfaRenk(TC.cizgi, 0.7), 2); galvanometre(ctx, 560, 368, 40, g * (o.bitti ? 0 : hiz)); etiket(ctx, "ön taraf", X + 12, CY - 78, TC.cizgi, "leading");
        if (o.bitti && g) etiket(ctx, `halkanın sol yüzü: ${g > 0 ? "N" : "S"}`, HX, CY - 116, g > 0 ? TC.kuvvet : TC.hiz);
        return [HX, CY];
      },
      okuma: (y, b) => [{ ad: "Halkaya bakan kutup", deger: y.s.kutup > 0 ? "N" : "S", birim: "" }, { ad: "Akı", deger: b ? (y.s.hareket > 0 ? "artıyor" : y.s.hareket < 0 ? "azalıyor" : "değişmiyor") : "?", birim: "" }, { ad: "Öndeki akım", deger: b ? YON[akimYonu(y.s)] : "?", birim: "" }] },
    { ad: "Gerilim", sayilar: [{ N: 100, f1: 0.02, f2: 0.08, e: 12 }, { N: 200, f1: 0, f2: 0.04, e: 10 }, { N: 100, f1: 0.08, f2: 0.02, e: 10 }, { N: 100, f1: 0, f2: 0.08, e: 20 }, { N: 50, f1: 0.08, f2: 0, e: 20 }],
      gorev: (s) => `Bobinde ${nb(s.e, "V")} oluşsun: grafiğin ucunu çekip süreyi ayarla.`, dugme: "BAŞLAT", basari: "Tam istenen gerilim!", kart: [420, 66, 206],
      ipucu: (s) => [`Δ*Φ* = ${nb(Math.abs(s.f2 - s.f1), "Wb")}`, "Δ*t* = *N*·Δ*Φ* / *ε*", `Δ*t* = ${s.N}·${say(Math.abs(s.f2 - s.f1))} / ${s.e}`], cozum: (s) => `Δ*t* = ${s.N}·${say(Math.abs(s.f2 - s.f1))} / ${s.e} = ${nb(sure(s), "s")}`,
      ilk: () => 1, surukle: (y, px) => adimla((px - 90) / 300, 0.02, 0.1, 1), sure: (y) => otur(y, sure(y.s), 2, 0.021), iyi: (y) => Math.abs(y.q - sure(y.s)) <= 0.021, fark: (y) => `${nb(y.s.N * Math.abs(y.s.f2 - y.s.f1) / y.q, "V", 1)} oluştu: ${y.q > sure(y.s) ? "yavaş" : "hızlı"} değişti`,
      sahne(ctx, w, y, u, o) {
        const s = y.s, e = eksenler(ctx, { x0: 90, x1: 390, y0: 344, y1: 110, tm: 1, vm: 0.1, tad: "*t* (s)", vad: "*Φ* (Wb)", renk: ALAN }), k = o.hazir ? 0 : Math.min(u / 1.8, 1), V = s.N * Math.abs(s.f2 - s.f1) / y.q;
        for (const v of [0.02, 0.04, 0.06, 0.08]) { kalem(ctx, [[90, e.py(v)], [390, e.py(v)]], alfaRenk(TC.cizgi, 0.18), 1); etiket(ctx, say(v), 82, e.py(v), TC.cizgi, "trailing"); } for (const t of [0.2, 0.4, 0.6, 0.8, 1]) etiket(ctx, say(t), e.px(t), 364, TC.cizgi);
        kalem(ctx, [[e.px(0), e.py(s.f1)], [e.px(y.q), e.py(s.f2)]], ALAN, o.hazir ? 3 : 1.6, o.hazir ? {} : { kesik: [6, 6] }); if (k > 0) kalem(ctx, [[e.px(0), e.py(s.f1)], [e.px(y.q * k), e.py(s.f1 + (s.f2 - s.f1) * k)]], ALAN, 4.5);
        kalem(ctx, [[e.px(y.q), e.py(s.f2)], [e.px(y.q), 344]], alfaRenk(TC.cizgi, 0.5), 1.3, { kesik: [4, 5] }); if (o.hazir) tutamak(ctx, e.px(y.q), e.py(s.f2), o.nefes, ALAN); etiket(ctx, `Δ*t* = ${nb(y.q, "s")}`, e.px(y.q) + (s.f2 > s.f1 && y.q > 0.6 ? -20 : 20), e.py(s.f2) - 24, ALAN, s.f2 > s.f1 && y.q > 0.6 ? "trailing" : "leading");
        galvanometre(ctx, 530, 300, 62, o.hazir ? 0 : o.bitti ? V / s.e * 0.55 : V / s.e * 0.55); etiket(ctx, `*N* = ${s.N}`, 530, 326, AKIM); etiket(ctx, o.hazir ? `istenen ${nb(s.e, "V")}` : `*ε* = ${nb(V, "V", 1)}`, 530, 212, AKIM);
        return [530, 270];
      },
      okuma: (y, b) => [{ ad: "Akı değişimi Δ*Φ*", deger: say(Math.abs(y.s.f2 - y.s.f1)), birim: "Wb" }, { ad: "Süre Δ*t*", deger: say(y.q), birim: "s" }, { ad: "Gerilim *ε*", deger: b ? say(y.s.N * Math.abs(y.s.f2 - y.s.f1) / y.q, 1) : "?", birim: "V" }] },
    { ad: "Ek: grafik", sayilar: ["ucgen", "cember", "kare", "ters", "ivmeli"].map((k) => ({ k })), gorev: "Çerçeve alana girerken akım nasıl değişir? Grafiği seç.", dugme: "GİR", basari: "Grafik doğru!", kart: [40, 312, 330],
      ipucu: (s) => ["Akım: sınırdaki kesit × hız", s.k === "ivmeli" ? "Burada hız sabit değil" : "Hız sabit: kesite bak"], cozum: (s) => `${SEK[s.k][2]}: akım ${GR[SEK[s.k][1]][0]}`,
      ilk: (s) => (SEK[s.k][1] + 2) % 4, surukle: (y, px, py) => KRT.reduce((e, c, i) => (Math.hypot(c[0] - px, c[1] - py) < Math.hypot(KRT[e][0] - px, KRT[e][1] - py) ? i : e), 0), sure: () => 2.4, iyi: (y) => y.q === SEK[y.s.k][1], fark: (y) => `Akım ${GR[SEK[y.s.k][1]][0]}`,
      sahne(ctx, w, y, u, o) {
        const s = y.s.k, k = o.hazir ? 0 : Math.min(u / 2.2, 1), q = s === "ivmeli" ? k * k : k, D = 100, S = 190, x = S + D * q, H = 58; ctx.save(); alanDokusu(ctx, S, 90, 346, 300, -1, 40, 0.5); ctx.restore(); kalem(ctx, [[S, 90], [346, 90], [346, 300], [S, 300], [S, 90]], alfaRenk(ALAN, 0.6), 1.4, { kesik: [7, 6] });
        const P = s === "ucgen" ? [[x, 195], [x - D, 195 - H], [x - D, 195 + H]] : s === "ters" ? [[x, 195 - H], [x, 195 + H], [x - D, 195]] : s === "cember" ? Array.from({ length: 40 }, (_, i) => [x - D / 2 + D / 2 * Math.cos(i * Math.PI / 20), 195 + D / 2 * Math.sin(i * Math.PI / 20)]) : [[x - D, 145], [x, 145], [x, 245], [x - D, 245]]; kalem(ctx, [...P, P[0]], TC.cisim, 4.4); ok(ctx, x, 195, x + (s === "ivmeli" ? 20 + 34 * k : 38), 195, TC.hiz, 4); etiket(ctx, `${SEK[s][0]}: ${s === "ivmeli" ? "ivme" : "hız"} sabit`, 40, 74, TC.cizgi, "leading");
        KRT.forEach(([a, c], i) => { const sec = i === y.q, r = sec ? TC.ivme : TC.soluk, F = GR[i][1], X = (t) => a - 44 + 88 * t, Y = (v) => c + 36 - 74 * v; kalem(ctx, [[a - 60, c - 58], [a + 60, c - 58], [a + 60, c + 66], [a - 60, c + 66], [a - 60, c - 58]], r, sec ? 3 : 1.4); ok(ctx, X(0), Y(0), X(1) + 10, Y(0), TC.cizgi, 1.6); ok(ctx, X(0), Y(0), X(0), Y(1) - 8, TC.cizgi, 1.6); kalem(ctx, Array.from({ length: 33 }, (_, j) => [X(j / 32), Y(F(j / 32))]), sec ? TC.ivme : AKIM, 3); etiket(ctx, GR[i][0], a, c + 52, r); }); if (o.hazir) tutamak(ctx, KRT[y.q][0] + 48, KRT[y.q][1] - 46, o.nefes, TC.ivme); if (!o.hazir && k > 0.02) { const [a, c] = KRT[SEK[s][1]], F = GR[SEK[s][1]][1]; ctx.beginPath(); ctx.arc(a - 44 + 88 * k, c + 36 - 74 * F(k), 6, 0, 7); ctx.fillStyle = TC.konum; ctx.fill(); }
        return KRT[SEK[s][1]];
      },
      okuma: (y, b) => [{ ad: "Akı", deger: b ? "artıyor" : "?", birim: "" }, { ad: "Seçim", deger: GR[y.q][0], birim: "" }, { ad: "Akım", deger: b ? GR[SEK[y.s.k][1]][0] : "?", birim: "" }] },
  ],
});
