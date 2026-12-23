// `velocityComponents` sahnesi (11. sınıf, İki Boyutta Hareket; web'e özel, 2026-12-23): eğik bir hızın yatay ve düşey bileşenleri.
// vx = v₀·cos θ, vy = v₀·sin θ. Örnek 10 m/s, 37° (cos 0,8; sin 0,6).
import { TC, ok, kalem, saydam, evre, karistir, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi, etik } from "./_manyetikKuvvet.js";
export const fazlar = [{ name: "hiz", duration: 3 }, { name: "yatay", duration: 3.5 }, { name: "dusey", duration: 3.5 }, { name: "ucgen", duration: 4 }, { name: "ornek", duration: 3.5 }, { name: "aci", duration: 8 }];
export const bilesen = (v, derece) => ({ x: v * Math.cos(derece * Math.PI / 180), y: v * Math.sin(derece * Math.PI / 180) });
export const ANA = Math.acos(0.8) * 180 / Math.PI;
/** Son adımda açı: 37° → 70° → 15° → 37°. */
export function aciSu(p) { return p < 0.35 ? karistir(ANA, 70, evre(p, 0, 0.33)) : p < 0.75 ? karistir(70, 15, evre(p, 0.38, 0.72)) : karistir(15, ANA, evre(p, 0.78, 0.98)); }
const OX = 62, OY = 326, L = 280, YX = TC.hiz, YY = TC.ivme;
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, q = (ad, a, z) => (f === ad ? evre(p, a, z) : kare.basladi(ad) ? 1 : 0);
  arka(ctx, w, h, kare, ortam);
  const aci = f === "aci" ? aciSu(p) : ANA, v = bilesen(L, aci), n = q("hiz", 0.1, 0.7), X = OX + v.x, Y = OY - v.y, rad = aci * Math.PI / 180;
  kalem(ctx, [[OX - 14, OY], [366, OY]], alfaRenk(TC.cizgi, 0.6), 1.6); kalem(ctx, [[OX, OY + 14], [OX, 36]], alfaRenk(TC.cizgi, 0.6), 1.6); yazi(ctx, "yatay", 368, OY + 26, { hiza: "right", renk: TC.soluk }); yazi(ctx, "düşey", OX + 10, 46, { renk: TC.soluk });
  const x1 = q("yatay", 0.35, 0.9), y1 = q("dusey", 0.35, 0.9);
  saydam(ctx, q("yatay", 0, 0.35), () => kalem(ctx, [[X, Y], [X, OY]], alfaRenk(YX, 0.7), 1.6, { kesik: [7, 6] })); saydam(ctx, q("dusey", 0, 0.35), () => kalem(ctx, [[X, Y], [OX, Y]], alfaRenk(YY, 0.7), 1.6, { kesik: [7, 6] }));
  if (x1 > 0.02) ok(ctx, OX, OY, OX + v.x * x1, OY, YX, 5); if (y1 > 0.02) ok(ctx, OX, OY, OX, OY - v.y * y1, YY, 5);
  const uc = q("ucgen", 0, 0.4); saydam(ctx, uc * (f === "ucgen" ? 1 : 0.5), () => { ctx.beginPath(); ctx.moveTo(OX, OY); ctx.lineTo(X, OY); ctx.lineTo(X, Y); ctx.closePath(); ctx.fillStyle = alfaRenk(TC.konum, 0.16); ctx.fill(); });
  if (n > 0.02) ok(ctx, OX, OY, OX + v.x * n, OY - v.y * n, TC.cizgi, 5);
  saydam(ctx, q("hiz", 0.6, 0.9), () => { kalem(ctx, Array.from({ length: 17 }, (_, i) => [OX + 58 * Math.cos(rad * i / 16), OY - 58 * Math.sin(rad * i / 16)]), TC.konum, 2.2); etik(ctx, "*θ*", OX + 78 * Math.cos(rad / 2), OY - 78 * Math.sin(rad / 2), { renk: TC.konum }); etik(ctx, "*v*₀", OX + v.x * 0.56 - 24 * Math.sin(rad), OY - v.y * 0.56 - 24 * Math.cos(rad)); });
  saydam(ctx, x1, () => etik(ctx, "*vₓ*", OX + v.x * 0.55, OY + 24, { renk: YX })); saydam(ctx, y1, () => etik(ctx, "*v*ᵧ", OX - 28, OY - v.y * 0.55, { renk: YY }));
  const sag = (a, m, y, renk) => saydam(ctx, a, () => yazi(ctx, m, 384, y, { renk, ag: 700 }));
  sag(q("yatay", 0.7, 1), "*vₓ*: yatay bileşen", 84, YX); sag(q("dusey", 0.7, 1), "*v*ᵧ: düşey bileşen", 116, YY);
  sag(q("ucgen", 0.35, 0.6), "*vₓ* = *v*₀·cos *θ*", 168, YX); sag(q("ucgen", 0.6, 0.85), "*v*ᵧ = *v*₀·sin *θ*", 200, YY);
  const sn = (d) => d.toFixed(1).replace(".", ",").replace(",0", ""), g = bilesen(10, aci);
  sag(q("ornek", 0, 0.3), `*v*₀ = 10 m/s, *θ* = ${Math.round(aci)}°`, 256, TC.cizgi); sag(q("ornek", 0.35, 0.6), `*vₓ* = ${sn(g.x)} m/s`, 288, YX); sag(q("ornek", 0.65, 0.9), `*v*ᵧ = ${sn(g.y)} m/s`, 320, YY);
}
export const model = { bilesen, aciSu };
