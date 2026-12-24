// "Teli kaldır" oyunu (11. sınıf, Manyetik Kuvvet; web'e özel, 2026-12-23): ağırlığı dengeleyen akım ve yönü; ek: çerçeveye etki eden moment.
// F = B·I·ℓ (tel alana dik), g = 10 m/s². Akım + sağa; alan işareti + ⊙ (okuyucuya), − ⊗ (sayfaya): Fy = −I·B·ℓ (yukarı +).
import { TC, kalem, ok, etiket, alfaRenk } from "../anim/teknikCizim.js";
import { oyunYap, tutamak, say, nb, adimla } from "./oyunCati.js";
import { AKIM, ALAN, alanDokusu, sayfaya, otur } from "./manyetikOrtak.js";

// ---------- Fizik ----------
export const dusey = (I, B, l) => -I * B * l;                                        // N, yukarı +
export const gerekenAkim = (s) => -Math.sign(s.B) * (s.m / 100) / (Math.abs(s.B) * s.l);  // m gram → ağırlık m/100 N
export const moment = (tm, aci) => tm * Math.cos(aci * Math.PI / 180);                // aci: çerçeve düzlemi ile alan arasındaki açı
export const gerekenAci = (s) => Math.round(Math.acos(s.t / s.tm) * 180 / Math.PI);

const AK = 24, CX = 300, CY = 226, L = 118;
// Döndürme etkisi (öğretmen notu 2026-12-24): alana paralel kare ya da çember çerçeve, τ = B·I·A·N (π = 3).
const yuzey = (s) => (s.r ? 3 * s.r * s.r : s.a * s.a), birTork = (s) => s.B * yuzey(s) * s.N, torkAkimi = (s) => s.t / birTork(s);
export const { ayarlar, formuller, aciklama, isaretci, okumalar, ciz } = oyunYap({
  ad: "Teli kaldır", formuller: ["*F* = *B*·*I*·ℓ", "Denge: *B*·*I*·ℓ = *m*·*g*", "*τ* = *B*·*I*·*A*·*N*"],
  bolumler: [
    { ad: "Teli kaldır", sayilar: [{ m: 20, l: 0.5, B: -0.1 }, { m: 30, l: 0.5, B: 0.2 }, { m: 10, l: 0.5, B: -0.1 }, { m: 40, l: 0.4, B: 0.2 }, { m: 60, l: 0.5, B: -0.2 }],
      gorev: "Tel havada dursun: akım okunu ucundan çek.", dugme: "BIRAK", basari: "Tel havada duruyor!", kart: [94, 72, 330],
      ipucu: (s) => ["Kuvvet yukarı: sağ el kuralı", `*m*·*g* = ${nb(s.m / 100, "N")}`, `*I* = ${say(s.m / 100)} / (${say(Math.abs(s.B))}·${say(s.l)})`],
      cozum: (s) => `*I* = ${say(s.m / 100)} / (${say(Math.abs(s.B))}·${say(s.l)}) = ${nb(Math.abs(gerekenAkim(s)), "A")},  ${gerekenAkim(s) > 0 ? "sağa" : "sola"} doğru`,
      ilk: (s) => -Math.sign(gerekenAkim(s)), surukle: (y, px) => adimla((px - CX) / AK, 0.5, -8, 8), sure: (y) => otur(y, gerekenAkim(y.s), 2.2, 0.26), iyi: (y) => Math.abs(y.q - gerekenAkim(y.s)) <= 0.26,
      fark: (y) => { const F = dusey(y.q, y.s.B, y.s.l), g = y.s.m / 100; return F < 0 ? "Kuvvet aşağı: akımın yönü ters" : F > g ? "Kuvvet büyük: tel yükseldi" : "Kuvvet küçük: tel düştü"; },
      sahne(ctx, w, y, u, o) {
        const s = y.s, g = s.m / 100, F = dusey(y.q, s.B, s.l), iyi = Math.abs(F - g) < 1e-6, Y = Math.min(Math.max(200 - (iyi ? 0 : 46 * (F / g - 1) * u * u), 92), 284);
        alanDokusu(ctx, 90, 66, 510, 296, s.B); kalem(ctx, [[90, 66], [510, 66], [510, 296], [90, 296], [90, 66]], alfaRenk(ALAN, 0.5), 1.4, { kesik: [7, 6] });
        kalem(ctx, [[130, Y], [470, Y]], TC.cisim, 7); if (y.q) { ok(ctx, CX, Y, CX + AK * y.q, Y, AKIM, 5); } if (o.hazir) tutamak(ctx, CX + AK * y.q, Y, o.nefes, AKIM);
        etiket(ctx, `*I* = ${nb(Math.abs(y.q), "A", 1)}`, CX + (y.q < 0 ? -60 : 60), Y - 26, AKIM);
        ok(ctx, 420, Y, 420, Y + 50, TC.kuvvet, 4); etiket(ctx, "*m*·*g*", 434, Y + 36, TC.kuvvet, "leading"); if (!o.hazir && Math.abs(F) > 0.01) { const q = Math.sign(F) * Math.min(50 * Math.abs(F) / g, Math.max(F > 0 ? Y - 70 : 86, 14)); ok(ctx, 180, Y, 180, Y - q, TC.kuvvet, 4); etiket(ctx, "*F*", 164, Y - q * 0.7, TC.kuvvet, "trailing"); }
        [[`*B* = ${nb(Math.abs(s.B), "T")} ${s.B > 0 ? "⊙" : "⊗"}`, ALAN], [`ℓ = ${nb(s.l, "m")}`, TC.cizgi], [`*m* = ${nb(s.m, "g")}`, TC.cizgi]].forEach(([m, c], i) => etiket(ctx, m, 622, 100 + 32 * i, c, "trailing"));
        return [CX, Y];
      },
      okuma: (y, b) => [{ ad: "Telin ağırlığı", deger: b ? say(y.s.m / 100) : "?", birim: "N" }, { ad: "Akım", deger: say(Math.abs(y.q), 1), birim: "A" }, { ad: "Manyetik kuvvet", deger: b ? say(Math.abs(dusey(y.q, y.s.B, y.s.l))) : "?", birim: "N" }] },
    { ad: "Ek: çerçeve", sayilar: [{ tm: 0.4, t: 0.2 }, { tm: 0.5, t: 0.4 }, { tm: 0.5, t: 0.3 }, { tm: 0.2, t: 0.2 }, { tm: 0.8, t: 0.4 }],
      gorev: (s) => `Moment ${nb(s.t, "N·m")} olsun: çerçeveyi ucundan döndür.`, dugme: "AKIM VER", basari: "Doğru konum!", kart: [366, 256, 260],
      ipucu: (s) => ["Moment = kuvvet × kol", "*τ* = *τ*ₑₙ·cos *θ*", `cos *θ* = ${say(s.t)} / ${say(s.tm)} = ${say(s.t / s.tm)}`], cozum: (s) => `cos *θ* = ${say(s.t / s.tm)}  →  *θ* = ${gerekenAci(s)}°`,
      ilk: () => 20, surukle: (y, px, py) => adimla(Math.atan2(CY - py, px - CX) * 180 / Math.PI, 1, 0, 90), sure: (y) => otur(y, gerekenAci(y.s), 1.8, 3.1), iyi: (y) => Math.abs(y.q - gerekenAci(y.s)) <= 3.1,
      fark: (y) => `Moment ${nb(moment(y.s.tm, y.q), "N·m")} oldu`,
      sahne(ctx, w, y, u, o) {
        // eksen boyunca bakış: iki kenar sayfaya dik (sağdaki ⊗, soldaki ⊙), alan sağa; sağ kenarda F = ⊗ × sağa = aşağı
        const s = y.s, a = y.q * Math.PI / 180, dx = L * Math.cos(a), dy = L * Math.sin(a), p = o.hazir ? 0 : Math.min(u / 1.2, 1);
        for (let i = 0; i < 6; i++) ok(ctx, 90, 96 + 52 * i, 510, 96 + 52 * i, alfaRenk(ALAN, 0.35), 1.8); etiket(ctx, "*B*", 526, 96, ALAN, "leading");
        kalem(ctx, [[CX - dx, CY + dy], [CX + dx, CY - dy]], TC.cisim, 6); kalem(ctx, [[CX, CY], [CX + 150, CY]], alfaRenk(TC.cizgi, 0.6), 1.4, { kesik: [6, 5] }); if (y.q > 4) kalem(ctx, Array.from({ length: 17 }, (_, i) => [CX + 46 * Math.cos(a * i / 16), CY - 46 * Math.sin(a * i / 16)]), ALAN, 1.8); etiket(ctx, `*θ* = ${say(y.q)}°`, CX + 88, CY + 20, ALAN);
        if (p > 0) { ok(ctx, CX + dx, CY - dy, CX + dx, CY - dy + 72 * p, TC.kuvvet, 4); ok(ctx, CX - dx, CY + dy, CX - dx, CY + dy - 72 * p, TC.kuvvet, 4); }
        if (o.hazir) tutamak(ctx, CX + dx, CY - dy, 8 + o.nefes, ALAN); sayfaya(ctx, CX + dx, CY - dy, -1, 14, AKIM); sayfaya(ctx, CX - dx, CY + dy, 1, 14, AKIM); sayfaya(ctx, CX, CY, 1, 4, TC.cizgi);
        etiket(ctx, `*τ*ₑₙ = ${nb(s.tm, "N·m")}`, 24, 82, TC.cizgi, "leading"); etiket(ctx, `istenen ${nb(s.t, "N·m")}`, 24, 112, TC.kuvvet, "leading"); if (p > 0) etiket(ctx, `*τ* = ${nb(moment(s.tm, y.q) * p, "N·m")}`, 24, 142, TC.kuvvet, "leading");
        return [CX, CY];
      },
      okuma: (y, b) => [{ ad: "En büyük moment", deger: say(y.s.tm), birim: "N·m" }, { ad: "Açı *θ*", deger: say(y.q), birim: "°" }, { ad: "Moment *τ*", deger: b ? say(moment(y.s.tm, y.q)) : "?", birim: "N·m" }] },
    { ad: "Döndür", sayilar: [{ a: 0.2, B: 0.5, N: 50, t: 2 }, { r: 0.1, B: 0.4, N: 50, t: 1.8 }, { a: 0.1, B: 0.5, N: 100, t: 2 }, { r: 0.2, B: 0.5, N: 50, t: 4.5 }, { a: 0.3, B: 0.2, N: 50, t: 2.25 }],
      gorev: (s) => `${s.r ? "Çember" : "Kare"} çerçeveye ${nb(s.t, "N·m")} tork etkisin: akımı ayarla.`, dugme: "AKIM VER", basari: "Tork tam istenen kadar!", kart: [380, 196, 248],
      ipucu: (s) => [s.r ? `*A* = 3·${say(s.r)}² = ${nb(yuzey(s), "m²")}` : `*A* = ${say(s.a)}² = ${nb(yuzey(s), "m²")}`, "*τ* = *B*·*I*·*A*·*N*", `1 A için ${nb(birTork(s), "N·m")}`], cozum: (s) => `*I* = ${say(s.t)} / (${say(s.B)}·${say(yuzey(s))}·${s.N}) = ${nb(torkAkimi(s), "A")}`,
      ilk: () => 1, surukle: (y, px) => adimla((px - 60) / 50, 0.1, 0.2, 5), sure: () => 1.8, iyi: (y) => Math.abs(y.q - torkAkimi(y.s)) <= 0.06, fark: (y) => `Tork ${nb(birTork(y.s) * y.q, "N·m")} oldu`,
      sahne(ctx, w, y, u, o) {
        // önden: alan sağa, eksen düşey; akım saat yönünün tersine: sol kenarda kuvvet ⊙, sağ kenarda ⊗
        const s = y.s, X = 210, Y = 190, R = 74, dn = o.hazir ? 1 : Math.cos(1.1 * Math.min(u / 1.8, 1)), P = s.r ? Array.from({ length: 49 }, (_, i) => [X + R * dn * Math.cos(i * Math.PI / 24), Y + R * Math.sin(i * Math.PI / 24)]) : [[X - R * dn, Y - R], [X + R * dn, Y - R], [X + R * dn, Y + R], [X - R * dn, Y + R], [X - R * dn, Y - R]];
        for (let i = 0; i < 5; i++) ok(ctx, 70, 100 + 45 * i, 356, 100 + 45 * i, alfaRenk(ALAN, 0.4), 1.8); etiket(ctx, "*B*", 368, 82, ALAN, "leading"); kalem(ctx, [[X, 84], [X, 296]], TC.soluk, 1.6, { kesik: [9, 6] }); for (const k of [6, 0]) kalem(ctx, P.map(([a, b]) => [a + k, b - k]), k ? alfaRenk(TC.cisim, 0.5) : TC.cisim, k ? 2.4 : 5); ok(ctx, X - R * dn, Y - 50, X - R * dn, Y - 24, AKIM, 4); ok(ctx, X + R * dn, Y + 50, X + R * dn, Y + 24, AKIM, 4);
        if (!o.hazir) { sayfaya(ctx, X - R * dn, Y, 1, 14, TC.kuvvet); sayfaya(ctx, X + R * dn, Y, -1, 14, TC.kuvvet); }
        [[`istenen *τ* = ${nb(s.t, "N·m")}`, TC.kuvvet], [`*B* = ${nb(s.B, "T")},  *N* = ${s.N}`, TC.cizgi], [s.r ? `yarıçap ${nb(s.r, "m")} (π = 3)` : `kenar ${nb(s.a, "m")}`, TC.cizgi], ...(o.bitti ? [[`*τ* = ${nb(birTork(s) * y.q, "N·m")}`, TC.kuvvet]] : [])].forEach(([m, c], i) => etiket(ctx, m, 622, 86 + 30 * i, c, "trailing"));
        const x = 60 + 50 * y.q; kalem(ctx, [[60, 356], [310, 356]], TC.soluk, 1.8); kalem(ctx, [[60, 356], [x, 356]], AKIM, 4); etiket(ctx, `*I* = ${nb(y.q, "A", 1)}`, 60, 326, AKIM, "leading"); if (o.hazir) tutamak(ctx, x, 356, o.nefes, AKIM);
        return [X, Y];
      },
      okuma: (y, b) => [{ ad: "Alan *A*", deger: b ? say(yuzey(y.s)) : "?", birim: "m²" }, { ad: "Akım *I*", deger: say(y.q, 1), birim: "A" }, { ad: "Tork *τ*", deger: b ? say(birTork(y.s) * y.q) : "?", birim: "N·m" }] },
  ],
});
