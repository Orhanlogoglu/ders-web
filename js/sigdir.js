// Tek ekran: slayt ve soru ekranı kaydırma gerektirmemeli. İçerik sahneye sığmıyorsa sahnenin ölçü
// birimi (--u, bkz. css/app.css) küçülür; bütün boyutlar (yazı, boşluk, çizim) birlikte ölçeklenir.
// Telefon gibi küçük ekranda (--u0 zaten taban değerde) küçültme yapılmaz, kaydırma kalır.
const ALT = 0.55, TABAN_PX = 0.6;

export function sigdir(sahne) {
  const kok = sahne.querySelector(".slayt");
  if (!kok) return;
  const u0 = Math.min(Math.max(Math.min(innerWidth / 1180, innerHeight / 820), TABAN_PX), 1.5);
  const alt = Math.min(1, Math.max(ALT, TABAN_PX / u0));
  const tasiyor = () => sahne.scrollHeight - sahne.clientHeight > 1;
  // Yalnızca metinli slaytta (görsel, tuval, şekil yok) genişlik ölçekle daralmaz: satırlar uzun kalır, yükseklik azalır.
  const metinli = !kok.querySelector("img, canvas, svg:not(.sg):not(.ok-sg)");
  sahne.toggleAttribute("data-genis", metinli);
  let son = 1, bekle = 0, calisiyor = false;

  function uygula(s) { sahne.style.setProperty("--olcek", s.toFixed(3)); }
  function yerles() {
    calisiyor = true;
    uygula(1);
    if (tasiyor() && alt < 1) {
      let lo = alt, hi = 1;          // en büyük sığan ölçek
      uygula(lo);
      if (!tasiyor()) {
        for (let i = 0; i < 8; i++) { const m = (lo + hi) / 2; uygula(m); if (tasiyor()) hi = m; else lo = m; }
        uygula(lo);
        // Doğrulama: ölçek değişince satır kırılması tekdüze olmayabilir; sığana kadar biraz daha küçült.
        for (let g = 0; g < 14 && tasiyor() && lo > alt; g++) { lo = Math.max(alt, lo - 0.02); uygula(lo); }
      }
    }
    son = +sahne.style.getPropertyValue("--olcek") || 1;
    calisiyor = false;
  }
  const ertele = () => { clearTimeout(bekle); bekle = setTimeout(yerles, 120); };

  yerles();
  document.fonts?.ready.then(ertele);
  kok.querySelectorAll("img").forEach((m) => { if (!m.complete) m.addEventListener("load", ertele, { once: true }); });
  // İçerik sonradan değişince (Serbest | Deney, grafik, adım açma) yeniden sığdır.
  new ResizeObserver(() => { if (!calisiyor) ertele(); }).observe(kok);
  window.addEventListener("resize", ertele);
}
