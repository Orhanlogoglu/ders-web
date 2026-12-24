// `circleForceGraph` sahnesi (11. sınıf, Düzgün Çembersel Hareket; web'e özel, 2026-12-24): merkezcil kuvvet–sürat grafiği dönen diskle birlikte çizilir.
// Üstten görünüş, 0,5 kg'lık disk ipe bağlı. F = m·v²/r. r = 0,5 m: 2 m/s'de 4 N, 4 m/s'de 16 N; r = 1 m: 4 m/s'de 8 N. Dönüş ekranda ×½ yavaş.
import { TC, ok, kalem, saydam, evre, alfaRenk, bilye, disk, yorunge } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
export const fazlar = [{ name: "yavas", duration: 4 }, { name: "hizli", duration: 4 }, { name: "egri", duration: 6 }, { name: "yaricap", duration: 6 }, { name: "acisal", duration: 6 }];
export const kuvvet = (v, r, m = 0.5) => m * v * v / r;
const CX = 146, CY = 184, PX = 112, X0 = 326, X1 = 548, Y0 = 316, Y1 = 76, YAVAS = 0.5;
const X = (v) => X0 + (X1 - X0) * v / 4, Y = (F) => Y0 - (Y0 - Y1) * F / 16, sn = (v) => v.toFixed(1).replace(".", ",").replace(",0", ""), R1 = TC.konum, R2 = TC.ivme;
function don(ctx, r, v, a, renk) {
  const x = CX + PX * r * Math.cos(a), y = CY - PX * r * Math.sin(a), F = kuvvet(v, r);
  kalem(ctx, [[CX, CY], [x, y]], TC.cizgi, 1.6); if (F > 0.6) ok(ctx, x, y, x - 3.3 * F * Math.cos(a), y + 3.3 * F * Math.sin(a), TC.kuvvet, 4); if (v > 0.3) ok(ctx, x, y, x - 13 * v * Math.sin(a), y - 13 * v * Math.cos(a), TC.hiz, 4); bilye(ctx, x, y, 9); kalem(ctx, [[x - 4, y], [x + 4, y]], renk, 3);
}
const cember = (ctx, r, renk) => yorunge(ctx, Array.from({ length: 61 }, (_, i) => [CX + PX * r * Math.cos(i * Math.PI / 30), CY + PX * r * Math.sin(i * Math.PI / 30)]), null, renk);
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, a = (x, y) => evre(p, x, y), sure = fazlar.find((x) => x.name === f)?.duration ?? 4, t = p * sure; arka(ctx, w, h, kare, ortam);
  const egri = (r, son, renk) => { if (son > 0.02) kalem(ctx, Array.from({ length: 61 }, (_, i) => { const v = son * i / 60; return [X(v), Y(kuvvet(v, r))]; }), renk, 3.4); };
  const nokta = (v, r, renk, g = 1, iz = true) => saydam(ctx, g, () => { const F = kuvvet(v, r); if (iz) { kalem(ctx, [[X(v), Y0], [X(v), Y(F)]], alfaRenk(renk, 0.6), 1.4, { kesik: [5, 5] }); kalem(ctx, [[X0, Y(F)], [X(v), Y(F)]], alfaRenk(renk, 0.6), 1.4, { kesik: [5, 5] }); } disk(ctx, X(v), Y(F), 6, renk); });
  ok(ctx, X0, Y0, X1 + 22, Y0, TC.cizgi, 2); ok(ctx, X0, Y0, X0, Y1 - 24, TC.cizgi, 2); yazi(ctx, "*v* (m/s)", X1 + 22, Y0 + 50, { hiza: "right" }); yazi(ctx, "*F*ₘ (N)", X0 + 12, Y1 - 14);
  for (const v of [1, 2, 3, 4]) { kalem(ctx, [[X(v), Y0 - 4], [X(v), Y0 + 4]], TC.cizgi, 1.4); yazi(ctx, String(v), X(v), Y0 + 25, { hiza: "center", boyut: 18, renk: TC.soluk }); } for (const F of [4, 8, 12, 16]) { kalem(ctx, [[X0 - 4, Y(F)], [X0 + 4, Y(F)]], TC.cizgi, 1.4); yazi(ctx, String(F), X0 - 9, Y(F) + 6, { hiza: "right", boyut: 18, renk: TC.soluk }); }
  const alt = (g, m, i, renk = TC.cizgi) => saydam(ctx, g, () => yazi(ctx, m, CX, 334 + 28 * i, { hiza: "center", renk, ag: 700 }));
  const ad1 = (g) => saydam(ctx, g, () => etik(ctx, "*r* = 0,5 m", X(2.9) - 10, Y(kuvvet(3, 0.5)), { renk: R1, hiza: "right" })), ad2 = (g) => saydam(ctx, g, () => etik(ctx, "*r* = 1 m", X(3.5), Y(3.2), { renk: R2 }));
  if (f === "yavas" || f === "hizli") {
    const v = f === "yavas" ? 2 : 4; cember(ctx, 0.5, R1); don(ctx, 0.5, v, YAVAS * v / 0.5 * t + 0.6, R1); if (f === "hizli") nokta(2, 0.5, R1); nokta(v, 0.5, R1, a(0.3, 0.45));
    alt(1, `*r* = 0,5 m,  *v* = ${v} m/s`, 0, TC.hiz); alt(a(0.2, 0.35), `*F*ₘ = 0,5·${v}² / 0,5 = ${v * v} N`, 1, TC.kuvvet); if (f === "hizli") saydam(ctx, a(0.6, 0.75), () => { etik(ctx, "sürat 2 kat", X(2.2), Y(13.2), { renk: TC.hiz }); etik(ctx, "kuvvet 4 kat", X(2.2), Y(11.2), { renk: TC.kuvvet }); });
  } else if (f === "egri" || f === "yaricap") {
    const r = f === "egri" ? 0.5 : 1, q = Math.min(p / 0.8, 1), v = 4 * q, T = 0.8 * sure, aci = YAVAS * 4 / r * (q < 1 ? T * q * q / 2 : T / 2 + (t - T)) + 0.6; cember(ctx, r, r === 1 ? R2 : R1); don(ctx, r, v, aci, r === 1 ? R2 : R1);
    if (r === 1) { egri(0.5, 4, R1); ad1(1); nokta(4, 0.5, R1, a(0.82, 0.92), false); } egri(r, v, r === 1 ? R2 : R1); nokta(Math.max(v, 0.01), r, r === 1 ? R2 : R1); if (r === 1) ad2(a(0.6, 0.75)); else ad1(a(0.65, 0.8));
    alt(1, `*r* = ${sn(r)} m,  *v* = ${sn(v)} m/s`, 0, TC.hiz); alt(1, `*F*ₘ = ${sn(kuvvet(v, r))} N`, 1, TC.kuvvet); if (r === 1) saydam(ctx, a(0.84, 0.95), () => etik(ctx, "kuvvet yarısı", X(2.2), Y(13.4), { renk: TC.kuvvet }));
  } else {
    const aci = YAVAS * 4 * t + 0.6; cember(ctx, 0.5, R1); cember(ctx, 1, R2); don(ctx, 1, 4, aci, R2); don(ctx, 0.5, 2, aci, R1); egri(0.5, 4, R1); egri(1, 4, R2); ad1(1); ad2(1); nokta(2, 0.5, R1, a(0.2, 0.32)); nokta(4, 1, R2, a(0.36, 0.48));
    alt(a(0.2, 0.32), "iç: 2 m/s, 4 N", 0, R1); alt(a(0.36, 0.48), "dış: 4 m/s, 8 N", 1, R2);
  }
  disk(ctx, CX, CY, 4, TC.cizgi);
  yazi(ctx, { yavas: "Dönen disk (üstten)", hizli: "Sürat iki katına çıkıyor", egri: "Sürat yavaşça artıyor", yaricap: "İp iki kat uzun", acisal: "Aynı sürede bir tur" }[f], 16, 30, { ag: 800 });
}
export const model = { kuvvet };
