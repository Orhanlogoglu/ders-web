// Dengeli düzen: çizimin altı da kullanılır. Simülasyonda oynatma, animasyonda adım düğmeleri çizimin altına,
// ölçülen değerler iki sütunun altında tam genişlikte bir şeride taşınır; sağda formüller ve ayarlar (ya da adım metinleri) kalır. Stil: css/duzen.css.
// Pilot (2026-12-23): yalnızca 11. sınıf Kuvvet ve Hareket ünitesi.
const PILOT = "g11-kuvvet-ve-hareket-";
export function dengeliDuzen(kok, konuId) {
  if (!kok || !konuId?.startsWith(PILOT)) return;
  for (const [kapSinifi, sahneSinifi, altlar] of [[".sim", ".sim-sahne", [".sim-zaman"]], [".anim", ".anim-sahne", [".anim-denetim"]]]) {
    const kap = kok.querySelector(kapSinifi), sahne = kap?.querySelector(sahneSinifi);
    if (!sahne) continue;
    const sol = document.createElement("div"); sol.className = "duzen-sol";
    sahne.replaceWith(sol); sol.append(sahne, ...altlar.map((a) => kap.querySelector(a)).filter(Boolean));
    const okuma = kap.querySelector(".sim-okumalar"); if (okuma) kap.append(okuma);
    kap.classList.add("dengeli");
  }
}
