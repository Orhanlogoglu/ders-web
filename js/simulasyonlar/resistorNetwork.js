// Dirençlerin bağlanması (FİZ.10.3.4): üç direnç seri, paralel ya da birleşik bağlı; her direncin akımı ve potansiyel farkı
// yanında yazılır. "R₃ kısa devre" anahtarı direncin uçlarını telle birleştirir; paralel bağlamada bu, üretecin kısa
// devresidir (uyarı gösterilir). Birebir taşıma: FizikKit/Physics/Circuits.swift (ResistorNetwork) ve
// FizikDers/Views/CircuitSimulations.swift (ResistorNetworkSimulation, NetworkCanvas).
import { sayiTR, nicelikTR } from "../anim/cizim.js";
import { SemaKalemi, RENKLER, BOY } from "./_devre.js";

const BAGLANTI = ["Seri", "Paralel", "Birleşik"];
const SERI = 0, PARALEL = 1, BIRLESIK = 2;
const sinir = (x, a, b, yedek) => (Number.isFinite(x) ? Math.min(Math.max(x, a), b) : yedek);

export const ayarlar = [
  { id: "connection", ad: "Bağlantı", tur: "secim", secenekler: BAGLANTI, varsayilan: 0 },
  { id: "short3", ad: "R₃ kısa devre", tur: "anahtar", varsayilan: false },
  { id: "voltage", ad: "*V*", min: 1, max: 24, adim: 1, varsayilan: 12, birim: "V", ondalik: 0 },
  { id: "r1", ad: "*R*₁", min: 1, max: 12, adim: 1, varsayilan: 2, birim: "Ω", ondalik: 0 },
  { id: "r2", ad: "*R*₂", min: 1, max: 12, adim: 1, varsayilan: 4, birim: "Ω", ondalik: 0 },
  { id: "r3", ad: "*R*₃", min: 1, max: 12, adim: 1, varsayilan: 6, birim: "Ω", ondalik: 0 },
];
export const zamanli = false;

/** ResistorNetwork: eşdeğer direnç, ana akım, direnç akımları ve gerilimleri (üreteç kısa devreyse null). */
function ag(deger) {
  const bag = Math.min(Math.max(Math.round(deger.connection ?? 0), 0), 2);
  const kisa = !!deger.short3;
  const v = sinir(deger.voltage, 1, 24, 12);
  const r = [deger.r1, deger.r2, deger.r3].map((x) => sinir(x, 1, 12, 4));
  const [r1, r2, r3] = r;
  let es = null;
  if (bag === SERI) es = kisa ? r1 + r2 : r1 + r2 + r3;
  else if (bag === PARALEL) es = kisa ? null : 1 / (1 / r1 + 1 / r2 + 1 / r3);
  else es = kisa ? r1 : r1 + r2 * r3 / (r2 + r3);
  const ana = es == null ? null : v / es;
  let akimlar = null;
  if (ana != null) {
    if (bag === SERI) akimlar = [ana, ana, kisa ? 0 : ana];
    else if (bag === PARALEL) akimlar = [v / r1, v / r2, v / r3];
    else if (kisa) akimlar = [ana, 0, 0];
    else { const gv = ana * r2 * r3 / (r2 + r3); akimlar = [ana, gv / r2, gv / r3]; }
  }
  const gerilimler = akimlar && akimlar.map((a, i) => a * r[i]);
  return { bag, kisa, v, r, es, ana, akimlar, gerilimler };
}

export function okumalar(deger) {
  const n = ag(deger);
  if (n.es != null && n.ana != null) {
    return [
      { ad: "*R*ₑₛ", deger: sayiTR(n.es, 2), birim: "Ω" },
      { ad: "*I*ₐₙₐ", deger: sayiTR(n.ana, 2), birim: "A" },
    ];
  }
  return [{ ad: "Üreteç kısa devre: çok büyük akım geçer, teller ısınır.", deger: "", birim: "" }];
}

export function aciklama(deger) {
  const n = ag(deger);
  return `Üç direnç, ${BAGLANTI[n.bag].toLowerCase()} bağlı; ` + (n.es != null ? `eşdeğer direnç ${nicelikTR(n.es, "ohm", 2)}` : "üreteç kısa devre");
}

export function ciz(ctx, w, h, durum) {
  const n = ag(durum.deger);
  const kalem = new SemaKalemi(ctx);
  const { accent, warning } = RENKLER;
  const P = (x, y) => ({ x, y });
  const kucuk = { boyut: BOY.minimum };

  const sol = 104, ust = 40;
  const sag = Math.max(w - 50, sol + 300), alt = Math.max(h - 40, ust + 180);
  const genislik = sag - sol;
  const adlar = ["*R*₁", "*R*₂", "*R*₃"];

  const bilgi = (i) => {
    const r = nicelikTR(n.r[i], "Ω", 0);
    if (!n.akimlar) return `${adlar[i]} = ${r}`;
    return `${adlar[i]} = ${r}\n*I* = ${nicelikTR(n.akimlar[i], "A", 2)}\n*V* = ${nicelikTR(n.gerilimler[i], "V", 1)}`;
  };
  const kisaTel = (a, b, dx, dy) => {
    if (!n.kisa) return;
    kalem.tel([a, P(a.x + dx, a.y + dy), P(b.x + dx, b.y + dy), b], { renk: warning });
    kalem.nokta(a); kalem.nokta(b);
  };
  const kisaUc = () => [P(sag, ust + (alt - ust) * 0.2), P(sag, alt - (alt - ust) * 0.2)];
  const ortaY = (ust + alt) / 2;

  kalem.pil(P(sol, alt), P(sol, ust));
  kalem.yazi(nicelikTR(n.v, "V", 0), P(sol - 30, ortaY), { hiza: "sag", ...kucuk });

  if (n.bag === SERI) {
    const x1 = sol + genislik * 0.12, x2 = sol + genislik * 0.40, x3 = sol + genislik * 0.62;
    kalem.tel([P(sol, ust), P(x1, ust)]);
    kalem.direnc(P(x1, ust), P(x2, ust));
    kalem.direnc(P(x2, ust), P(x3, ust));
    kalem.tel([P(x3, ust), P(sag, ust)]);
    kalem.direnc(P(sag, ust), P(sag, alt));
    kalem.tel([P(sag, alt), P(sol, alt)]);
    kisaTel(...kisaUc(), 30, 0);
    kalem.yazi(bilgi(0), P((x1 + x2) / 2, ust + 24), { dikey: "ust", ...kucuk });
    kalem.yazi(bilgi(1), P((x2 + x3) / 2, ust + 24), { dikey: "ust", ...kucuk });
    kalem.yazi(bilgi(2), P(sag - 24, ortaY), { hiza: "sag", ...kucuk });
  } else if (n.bag === PARALEL) {
    const xs = [sol + genislik * 0.36, sol + genislik * 0.68, sag];
    kalem.tel([P(sol, ust), P(sag, ust)]);
    kalem.tel([P(sol, alt), P(sag, alt)]);
    xs.forEach((x, i) => {
      kalem.direnc(P(x, ust), P(x, alt));
      if (i < 2) { kalem.nokta(P(x, ust)); kalem.nokta(P(x, alt)); }
      kalem.yazi(bilgi(i), P(x - 24, ortaY), { hiza: "sag", ...kucuk });
    });
    kisaTel(...kisaUc(), 30, 0);
  } else {
    const x1 = sol + genislik * 0.15, x2 = sol + genislik * 0.45, xa = sol + genislik * 0.62;
    kalem.tel([P(sol, ust), P(x1, ust)]);
    kalem.direnc(P(x1, ust), P(x2, ust));
    kalem.tel([P(x2, ust), P(sag, ust)]);
    kalem.tel([P(sol, alt), P(sag, alt)]);
    kalem.direnc(P(xa, ust), P(xa, alt));
    kalem.direnc(P(sag, ust), P(sag, alt));
    kalem.nokta(P(xa, ust)); kalem.nokta(P(xa, alt));
    kisaTel(...kisaUc(), 30, 0);
    kalem.yazi(bilgi(0), P((x1 + x2) / 2, ust + 24), { dikey: "ust", ...kucuk });
    kalem.yazi(bilgi(1), P(xa - 24, ortaY + 30), { hiza: "sag", ...kucuk });
    kalem.yazi(bilgi(2), P(sag - 24, ortaY + 30), { hiza: "sag", ...kucuk });
  }

  if (n.ana != null && n.ana > 0) {
    kalem.akimOku(P(sol + 40, ust - 16), 1, 0, accent);
    kalem.yazi("*I*ₐₙₐ", P(sol + 66, ust - 16), { hiza: "sol", renk: accent, ...kucuk });
  }
}
