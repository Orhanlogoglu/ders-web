// `freeBodyPlanes` sahnesi (11. sınıf, Newton'ın Hareket Yasaları; web'e özel, 2026-12-23): aynı kutunun yatay, eğik ve
// düşey düzlemde serbest cisim diyagramı. Kuvvetler tek tek belirir; eğik düzlemde ağırlık bileşenlerine ayrılır.
import { TC, zemin, kalem, ok, etiket, yaz, saydam, alfaRenk, sinirla, akici, evre, taraliBlok, kutu } from "../anim/teknikCizim.js";

// ---------- Model: kuvvetler (birim: m·g; x sağa, y yukarı) ----------
export const TETA = 37;
const S = 0.6, C = 0.8;
/** Eğik düzlemde durgun kutu (yüzey sağa doğru yükselir). */
export const egik = () => ({ agirlik: [0, -1], normal: [-S * C, C * C], surtunme: [C * S, S * S], paralel: [-C * S, -S * S], dik: [S * C, -C * C] });
export const yatay = () => ({ agirlik: [0, -1], normal: [0, 1], cekme: [0.75, 0], surtunme: [-0.4, 0] });
export const dusey = () => ({ agirlik: [0, -1], surtunme: [0, 1], cekme: [0.75, 0], normal: [-0.75, 0] });

const SUTUN = [97, 292, 488], BIRIM = 76, MERKEZ_Y = 282;

/** Cisimden çıkan kuvvet oku; oran 0…1 uzar. Etiket ok ucunda belirir. */
function kuvvet(ctx, cx, vek, oran, metin, lx, ly, { capa = "center", renk = TC.kuvvet, kesik = false } = {}) {
  if (!(oran > 0)) return;
  const k = akici(oran), x1 = cx + vek[0] * BIRIM * k, y1 = MERKEZ_Y - vek[1] * BIRIM * k;
  if (kesik) { kalem(ctx, [[cx, MERKEZ_Y], [x1, y1]], renk, 2.4, { kesik: [6, 4] }); ok(ctx, x1 - (x1 - cx) * 0.2, y1 - (y1 - MERKEZ_Y) * 0.2, x1, y1, renk, 2.4); }
  else ok(ctx, cx, MERKEZ_Y, x1, y1, renk, 3.4);
  saydam(ctx, evre(oran, 0.55, 1), () => yaz(ctx, metin, lx, ly, { ag: 700, capa, renk }));
}
function cisim(ctx, x, y, aci = 0, w = 44, h = 34) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-aci); kutu(ctx, -w / 2, -h / 2, w, h); ctx.restore();
}

export function ciz(ctx, w, h, kare) {
  zemin(ctx, w, h);
  const sn = (ad) => (!kare.basladi(ad) ? 0 : kare.faz === ad ? kare.gecen : 1e3);
  const kur = kare.basladi("horizontal") ? 1 : Math.min(sn("setup") / 1.2, 1);
  for (const x of [195, 390]) kalem(ctx, [[x, 14], [x, h - 14]], alfaRenk(TC.cizgi, 0.35), 1.2, { kesik: [8, 6] });
  ["Yatay", "Eğik", "Düşey"].forEach((m, i) => saydam(ctx, evre(kur, 0, 0.5), () => yaz(ctx, m, SUTUN[i], 28, { ag: 700, capa: "center", renk: TC.cizgi })));

  // Üstte düzenekler
  saydam(ctx, evre(kur, 0.15, 0.9), () => {
    // yatay
    kalem(ctx, [[20, 140], [176, 140]], TC.cizgi, 2.4);
    for (let x = 28; x < 176; x += 12) kalem(ctx, [[x, 140], [x - 7, 148]], alfaRenk(TC.cizgi, 0.5), 1);
    cisim(ctx, 80, 122);
    ok(ctx, 102, 122, 160, 122, TC.cizgi, 2.6); yaz(ctx, "ip", 140, 104, { capa: "center", renk: TC.soluk });
    // eğik
    const alt = [215, 160], ust = [371, 160 - 156 * S / C];
    kalem(ctx, [alt, [ust[0], alt[1]], ust, alt], TC.cizgi, 2.4);
    const a = TETA * Math.PI / 180, ox = 292, oy = alt[1] - (ox - alt[0]) * S / C;
    cisim(ctx, ox - S * 17, oy - C * 17, a);
    ctx.beginPath(); ctx.arc(alt[0], alt[1], 30, -a, 0); ctx.strokeStyle = TC.konum; ctx.lineWidth = 1.8; ctx.stroke();
    yaz(ctx, "*θ*", alt[0] + 46, alt[1] - 13, { ag: 700, renk: TC.konum });
    // düşey
    taraliBlok(ctx, 510, 60, 22, 108);
    cisim(ctx, 488, 114);
    ok(ctx, 412, 114, 465, 114, TC.cizgi, 2.6); yaz(ctx, "el iter", 430, 92, { capa: "center", renk: TC.soluk });
  });

  // Altta serbest cisim diyagramları
  saydam(ctx, evre(kur, 0.5, 1), () => {
    yaz(ctx, "Serbest cisim diyagramı", w / 2, 188, { capa: "center", renk: TC.soluk });
    for (const x of SUTUN) cisim(ctx, x, MERKEZ_Y, x === 292 ? TETA * Math.PI / 180 : 0, 34, 26);
  });

  const hz = sn("horizontal"), Y = yatay(), o = (t, i) => sinirla((t - i * 0.85) / 0.8);
  kuvvet(ctx, 97, Y.agirlik, o(hz, 0), "*m*·*g*", 108, 352, { capa: "leading" });
  kuvvet(ctx, 97, Y.normal, o(hz, 1), "*N*", 110, 214, { capa: "leading" });
  kuvvet(ctx, 97, Y.cekme, o(hz, 2), "*F*", 154, 260);
  kuvvet(ctx, 97, Y.surtunme, o(hz, 3), "*f*", 56, 260);

  const eg = sn("incline"), E = egik(), bil = sn("components");
  kuvvet(ctx, 292, E.agirlik, o(eg, 0), "*m*·*g*", 284, 372, { capa: "trailing" });
  kuvvet(ctx, 292, E.normal, o(eg, 1), "*N*", 244, 224);
  kuvvet(ctx, 292, E.surtunme, o(eg, 2), "*f*", 346, 250);
  if (bil > 0) {
    const k = sinirla(bil / 0.8), k2 = sinirla((bil - 1) / 0.8);
    kuvvet(ctx, 292, E.paralel, k, "*m*·*g*·sin *θ*", 205, 337, { renk: TC.konum, kesik: true });
    kuvvet(ctx, 292, E.dik, k2, "*m*·*g*·cos *θ*", 300, 372, { capa: "leading", renk: TC.konum, kesik: true });
    // bileşen dikdörtgeni
    saydam(ctx, evre(bil, 1.8, 2.3), () => {
      const uc = (v) => [292 + v[0] * BIRIM, MERKEZ_Y - v[1] * BIRIM];
      for (const v of [E.paralel, E.dik]) kalem(ctx, [uc(v), uc(E.agirlik)], alfaRenk(TC.cizgi, 0.55), 1.2, { kesik: [3, 4] });
    });
  }

  const du = sn("vertical"), D = dusey();
  kuvvet(ctx, 488, D.cekme, o(du, 0), "*F*", 544, 260);
  kuvvet(ctx, 488, D.normal, o(du, 1), "*N*", 432, 260);
  kuvvet(ctx, 488, D.agirlik, o(du, 2), "*m*·*g*", 500, 352, { capa: "leading" });
  kuvvet(ctx, 488, D.surtunme, o(du, 3), "*f*", 502, 214, { capa: "leading" });
}
