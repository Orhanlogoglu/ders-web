// Çanak pist, kızak ve fotokapı için 3B laboratuvar parçaları (energyConservation serbest modu ve Deney modu ortak kullanır).
// Koordinatlar slaytın mantıksal pikseli; `g` laboratuvar API'si (lab.ciz içinde). Yalnızca ekleme; başka dosyaları etkilemez.
import { prizma, R3, etema } from "./elektrik3d.js";

export const PIST_RENK = 0xb9cbc4, PIST_ALT_RENK = 0x8fa6a0;

/** Zemin: etema.ust → etema.alt geçişi (diğer laboratuvar sahneleriyle aynı). */
export function arkaPlan(ctx, w, h) {
  const fon = ctx.createLinearGradient(0, 0, 0, h); fon.addColorStop(0, etema.ust); fon.addColorStop(1, etema.alt);
  ctx.fillStyle = fon; ctx.fillRect(0, 0, w, h);
}

/** Çanak pist gövdesi: profil (x → ekran y) z yönünde `d` kalınlığında katı blok; altında zemin plakası. */
export function pistGovde(g, L, sx, sy, yuk, yAlt, { d = 70 } = {}) {
  const N = 60, nokta = [];
  for (let i = 0; i <= N; i++) { const x = -L + 2 * L * i / N; nokta.push([sx(x), sy(yuk(x))]); }
  nokta.push([sx(L), sy(yAlt)], [sx(-L), sy(yAlt)]);
  const ad = `pist|${Math.round(sx(-L))}|${Math.round(sx(L))}|${Math.round(sy(0))}|${Math.round(sy(yuk(L)))}|${Math.round(sy(yAlt))}`;
  prizma(g, 0, 0, nokta, d, PIST_RENK, { ad, parlak: .3, pah: .02 });
}

/** Kızak: pistin teğetine göre döndürülmüş gövde ve kızak ayağı. (tx, ty) pistle değme noktası; aci ekrandaki teğet açısı (saat yönü +). */
export function kizak3(g, tx, ty, aci, gen, yuk, renk, a = 1) {
  const c = yuk / 2 + 4, mx = tx + Math.sin(aci) * c, my = ty - Math.cos(aci) * c;
  const govde = g.kutu(mx, my, 0, gen, yuk, Math.max(gen * .8, 14), renk, a, .5);
  govde.rotation.z = -aci;
  const ayc = 2, ay = g.kutu(tx + Math.sin(aci) * ayc, ty - Math.cos(aci) * ayc, 0, gen + 14, 4, Math.max(gen * .8, 14) + 4, R3.celik, a, .8);
  ay.rotation.z = -aci;
}

/** Fotokapı kemeri: iki dikme ve üst kol (dikmeler pistin üstünde biter). */
export function kapi3(g, xSol, xSag, yPist, yTepe, aktif) {
  const z = 0, r = 3.2;
  g.boru(xSol, yPist, xSol, yTepe, z, r, R3.kablo, 1, .4);
  g.boru(xSag, yPist, xSag, yTepe, z, r, R3.kablo, 1, .4);
  g.kutu((xSol + xSag) / 2, yTepe, z, xSag - xSol + 2 * r, 9, 14, aktif ? 0x2f6db5 : R3.koyu, 1, .5);
}
