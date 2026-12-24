// `currentDirection` (10. sınıf Elektrik Akımı; web'e özel, 2026-12-24): elektronlar − uçtan + uca, akım + uçtan − uca.
import { TC, saydam, evre, kalem, ok, disk, sinirla, olcuYatay, yukIsareti, alfaRenk } from "../anim/teknikCizim.js";
import { arka, yazi } from "./_manyetikKuvvet.js";
import { cubuklar, kutucuk, dolu, cember } from "./_enerjiMavi.js";
import { grafik, ond } from "./_yol.js";
import { DR, hat, pil, pilBoy, lamba, direnc, anahtar, olcer, yukler, yerde, cevre, akimOku } from "./_devre.js";
const m = (ctx, g, t, x, y, renk = TC.cizgi, hiza = "left") => saydam(ctx, g, () => yazi(ctx, t, x, y, { renk, hiza, ag: 700 }));
export const fazlar = [{ name: "elektron", duration: 7 }, { name: "akim", duration: 7 }];
export function ciz(ctx, w, h, kare, b, ortam) {
  const f = kare.faz, p = kare.oynayanIlerleme, e = (x, y) => evre(p, x, y), a = f === "akim"; arka(ctx, w, h, kare, ortam);
  const X0 = 80, X1 = 330, Y0 = 90, Y1 = 290, yo = cevre(X0, Y0, X1, Y1); hat(ctx, [X0, Y0], [X0, Y1], [[100, 7]]); pil(ctx, X0, 190, { dik: true }); hat(ctx, [X0, Y0], [X1, Y0]); hat(ctx, [X1, Y0], [X1, Y1], [[100, 15]]); lamba(ctx, X1, 190, 1); hat(ctx, [X0, Y1], [X1, Y1]); for (let i = 0; i < 14; i++) yukIsareti(ctx, ...yerde(yo, i / 14 - 0.35 * p), -1, 7); ok(ctx, 245, 122, 165, 122, DR.elektron, 3); ok(ctx, 165, 258, 245, 258, DR.elektron, 3); yazi(ctx, "elektronlar", 205, 146, { hiza: "center", renk: DR.elektron, ag: 700 });
  if (a) saydam(ctx, e(0.05, 0.25), () => { ok(ctx, 150, 58, 260, 58, DR.akim, 4); ok(ctx, 260, 326, 150, 326, DR.akim, 4); yazi(ctx, "akım *I*", 205, 36, { hiza: "center", renk: DR.akim, ag: 700 }); });
  if (!a) { m(ctx, 1, "Metal telde yükü", 372, 100); m(ctx, 1, "elektronlar taşır.", 372, 128); m(ctx, e(0.35, 0.5), "Dış devrede", 372, 190, DR.elektron); m(ctx, e(0.35, 0.5), "− uçtan + uca", 372, 218, DR.elektron); m(ctx, e(0.35, 0.5), "sürüklenirler.", 372, 246, DR.elektron); } else { m(ctx, 1, "Akımın yönü:", 372, 100, DR.akim); m(ctx, 1, "+ uçtan − uca", 372, 128, DR.akim); m(ctx, e(0.35, 0.5), "Elektronlardan önce", 372, 190); m(ctx, e(0.35, 0.5), "+ yüklerin gittiği", 372, 218); m(ctx, e(0.35, 0.5), "yön seçilmiştir.", 372, 246); m(ctx, e(0.65, 0.8), "Elektronlara zıt!", 372, 300, DR.volt); }
}
