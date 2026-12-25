// Dengeli düzen: çizimin altı da kullanılır. Simülasyonda oynatma, animasyonda adım düğmeleri çizimin altına,
// ölçülen değerler iki sütunun altında tam genişlikte bir şeride taşınır; sağda formüller ve ayarlar (ya da adım metinleri) kalır. Stil: css/duzen.css.
// 2026-12-23: 11. sınıf Kuvvet ve Hareket ile Elektrik ve Manyetizma; 2026-12-24: Optik üniteleri.
import { satirIci } from "../richtext.js";
import { zeminCiz } from "./teknikCizim.js";
const UNITELER = ["m9-sayilar-", "g12-kuvvet-ve-hareket-", "g12-enerji-", "g12-dalgalar-", "g12-dalga-mekanigi-", "g12-modern-fizigin-goruntuleme-", "g12-basit-harmonik-", "g12-modern-fizik-ozel-", "g12-modern-fizik-compton-", "g12-modern-fizigin-laser-", "g12-modern-fizigin-nanoteknoloji", "g12-modern-fizigin-yari-iletken-", "g12-modern-fizigin-super-iletkenler", "g12-modern-fizik-kuantum-", "g12-modern-fizik-fotoelektrik-", "g12-atom-fizigine-giris-", "g12-cembersel-hareket-", "g9-enerji-", "g9-akiskanlar-", "g9-kuvvet-ve-hareket-", "g9-fizik-bilimi-", "g10-dalgalar-", "g10-kuvvet-ve-hareket-", "g10-enerji-", "g10-elektrik-", "g11-kuvvet-ve-hareket-", "g11-elektrik-", "g11-optik-"];
export function dengeliDuzen(kok, konuId) {
  if (!kok) return;
  kok.closest(".sunum")?.classList.add("genis-duzen"); // bütün derslerde ekranın tamamı (2026-12-25)
  if (!UNITELER.some((u) => konuId?.startsWith(u))) return;
  kok.querySelector(".adimlar.iki")?.classList.add("ortali");
  for (const [kapSinifi, sahneSinifi, altlar] of [[".sim", ".sim-sahne", [".sim-zaman"]], [".anim", ".anim-sahne", [".anim-denetim"]]]) {
    const kap = kok.querySelector(kapSinifi), sahne = kap?.querySelector(sahneSinifi);
    if (!sahne) continue;
    const sol = document.createElement("div"); sol.className = "duzen-sol";
    sahne.replaceWith(sol); sol.append(sahne, ...altlar.map((a) => kap.querySelector(a)).filter(Boolean));
    kap.classList.add("dengeli");
    const baslik = kok.querySelector(".slayt-baslik"), yan = kap.querySelector(".sim-yan");
    // Oyun sayfası (2026-12-24): mavi zemin bütün ekrana yayılır; başlık, bölümler, değerler ve gezinme de çizimin içinde, sağ kenarda.
    if (yan && baslik?.textContent.trim().startsWith("Oyun")) {
      const not = kok.querySelector(".ek-bilgi-notu");
      if (not) { not.innerHTML = "<strong>Ek bilgi:</strong> program dışı"; not.style.fontSize = "max(13px, calc(18 * var(--u)))"; }
      yan.prepend(baslik, ...(not ? [not] : []));
      kok.closest(".sunum")?.classList.add("oyun-tam");
      kap.querySelector(".sim-tuval").dataset.zeminsiz = "1";
      const arka = document.createElement("canvas"); arka.className = "oyun-zemin"; arka.setAttribute("aria-hidden", "true"); kap.prepend(arka);
      new ResizeObserver(() => {
        const w = kap.clientWidth, h = kap.clientHeight, k = Math.min(window.devicePixelRatio || 1, 2); if (!w || !h) return;
        arka.width = w * k; arka.height = h * k; const x = arka.getContext("2d"); x.scale(k, k); zeminCiz(x, w, h, 1, 18);
        yerlestir();
      }).observe(kap);
      // Bölümler çizimin sol üstünde kaydırılan şeritte. Asıl düğmeler simulasyon.js'te kalır (gizli); şerit onlara basar.
      const tuval = kap.querySelector(".sim-tuval"), serit = document.createElement("div"), sonuc = document.createElement("div");
      serit.className = "oyun-serit"; serit.setAttribute("role", "group"); serit.setAttribute("aria-label", "Bölümler"); sahne.append(serit);
      sonuc.className = "oyun-sonuc"; sonuc.setAttribute("role", "status"); baslik.after(sonuc);
      function yerlestir() { const g = tuval.offsetWidth; Object.assign(serit.style, { left: `${tuval.offsetLeft + g * 0.012}px`, top: `${tuval.offsetTop + g * 0.006}px`, width: `${g * 0.776}px`, height: `${g * 0.066}px` }); }
      serit.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) asil()[+b.dataset.i]?.click(); });
      const asil = () => kap.querySelectorAll('.sim-denetimler [data-id^="bolum"]:not([hidden]) button');
      // Sonuç kartı: deneme bitince çizimin üstünde açılır; "Çizime bak" ile kapanır, çizimdeki düğme yine çalışır.
      const kart = document.createElement("div"); kart.className = "oyun-kart"; kart.hidden = true; kart.setAttribute("role", "dialog"); kart.setAttribute("aria-label", "Sonuç"); sahne.append(kart);
      let sonuclu = 0, kapali = false, veri = null;
      const kapat = () => { kart.hidden = true; kapali = true; };
      kart.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const v = veri; kapat(); if (b.dataset.is === "bas") v?.bas(); });
      const kartIzle = (v) => {
        if (!v) { if (!kart.hidden) kart.hidden = true; sonuclu = 0; kapali = false; return; }
        veri = v; if (!sonuclu) sonuclu = performance.now();
        if (kapali || !kart.hidden || performance.now() - sonuclu < 800) return;
        kart.classList.toggle("iyi", v.iyi);
        kart.innerHTML = `<strong>${satirIci(v.baslik)}</strong><p>${satirIci(v.cozum ?? "")}</p><div class="oyun-kart-dugmeler"><button type="button" data-is="kapat">Çizime bak</button><button type="button" class="ana" data-is="bas">${v.dugme}</button></div>`;
        kart.hidden = false; kart.querySelector(".ana").focus({ preventScroll: true });
      };
      // Kısa yardım: her bölümün başında tutamağın yanında 5 saniye "Burayı sürükle"; çizime dokununca hemen kapanır.
      const balon = document.createElement("div"); balon.className = "oyun-balon"; balon.hidden = true; balon.setAttribute("role", "status"); sahne.append(balon);
      let balonBolum = -1, balonBas = 0, balonBitti = false;
      tuval.addEventListener("pointerdown", () => { balonBitti = true; balon.hidden = true; });
      const balonIzle = (bolum) => {
        const yer = tuval.ipucuYeri; tuval.ipucuYeri = null;
        if (bolum !== balonBolum) { balonBolum = bolum; balonBas = 0; balonBitti = false; }
        if (balonBitti || !yer) { balon.hidden = true; return; }
        if (!balonBas) balonBas = performance.now();
        if (performance.now() - balonBas > 5000) { balonBitti = true; balon.hidden = true; return; }
        if (balon.textContent !== yer.metin) balon.textContent = yer.metin;
        balon.hidden = false;
        const g = tuval.offsetWidth, sol = yer.x > 0.6, pay = g * 0.036; balon.classList.toggle("sol", sol);
        balon.style.left = `${tuval.offsetLeft + g * yer.x + (sol ? -pay - balon.offsetWidth : pay)}px`; balon.style.top = `${tuval.offsetTop + tuval.offsetHeight * yer.y}px`;
      };
      let secili = -1, yazi = "";
      const izle = () => {
        if (!kap.isConnected) return;
        const L = [...asil()];
        if (L.length && serit.children.length !== L.length) { serit.innerHTML = L.map((b, i) => `<button type="button" data-i="${i}">${b.innerHTML}</button>`).join(""); secili = -1; yerlestir(); }
        const s = L.findIndex((b) => b.classList.contains("secili"));
        if (s >= 0 && s !== secili) { secili = s; [...serit.children].forEach((b, i) => { b.classList.toggle("secili", i === s); b.setAttribute("aria-pressed", String(i === s)); }); const b = serit.children[s]; serit.scrollTo({ left: b.offsetLeft - (serit.clientWidth - b.offsetWidth) / 2, behavior: "smooth" }); }
        const v = tuval.sonucKarti; tuval.sonucKarti = null; kartIzle(v); balonIzle(s);
        const u = tuval.ustYazi ?? (v && kapali ? { metin: v.baslik, renk: v.iyi ? "#FFE27A" : "#FFB067" } : null), m = u ? u.metin : ""; tuval.ustYazi = null;
        if (!kart.hidden) tuval.dataset.kartAcik = "1"; else delete tuval.dataset.kartAcik;
        if (m !== yazi) { yazi = m; sonuc.innerHTML = satirIci(m); sonuc.style.color = u?.renk ?? ""; }
        requestAnimationFrame(izle);
      };
      requestAnimationFrame(izle);
      continue;
    }
    const okuma = kap.querySelector(".sim-okumalar"); if (okuma) kap.append(okuma);
  }
}
