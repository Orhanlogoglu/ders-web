// Tek ekran: slayt ve soru ekranı kaydırma gerektirmemeli. İçerik sahneye sığmıyorsa sahnenin ölçü
// birimi (--u, bkz. css/app.css) küçülür; bütün boyutlar (yazı, boşluk, çizim) birlikte ölçeklenir.
// Telefon gibi küçük ekranda (--u0 zaten taban değerde) küçültme yapılmaz, kaydırma kalır.
const ALT = 0.42, TABAN_PX = 0.6, BUYUK = 1.32;

export function sigdir(sahne) {
  const kok = sahne.querySelector(".slayt");
  if (!kok) return;
  const u0 = Math.min(Math.max(Math.min(innerWidth / 1180, innerHeight / 820), TABAN_PX), 1.5);
  const alt = Math.min(1, Math.max(ALT, TABAN_PX / u0));
  const tasiyor = () => sahne.scrollHeight - sahne.clientHeight > 1;
  // Yalnızca metinli slaytta (görsel, tuval, şekil yok) genişlik ölçekle daralmaz: satırlar uzun kalır, yükseklik azalır.
  const metinli = () => kok.classList.contains("tur-bankaSorusu") || !kok.querySelector("img");
  const yazili = () => innerWidth >= 700 && !kok.classList.contains("tur-bankaSorusu") && !kok.querySelector("img, canvas, .sim, .anim, .grafik, figure, input");
  const darKart = () => [...kok.querySelectorAll(".sk, .tablo-kap")].some((e) => e.scrollWidth > e.clientWidth + 1); // sözcük kartından ya da tablo çerçevesinden taşıyor
  let son = 1, bekle = 0, calisiyor = false;

  function uygula(s) { sahne.style.setProperty("--olcek", s.toFixed(3)); }
  function yerles() {
    calisiyor = true;
    sahne.toggleAttribute("data-genis", metinli()); // tuval/görsel sonradan eklenebilir (simülasyon): her sığdırmada yeniden bak
    uygula(1);
    if (tasiyor() && alt < 1) {
      // Satır kırılması ölçekle tekdüze değişmez (kaydırıcı/okuma panelleri): ikili arama yerine 0,02'lik adımlarla aşağı iner.
      let m = 1;
      while (tasiyor() && m > alt) { m = Math.max(alt, m - 0.02); uygula(m); }
    } else if (alt < 1 && yazili()) {
      // Yalnız yazıdan oluşan slaytta altta yer kaldıysa yazı büyür (en çok BUYUK kat).
      const ust = innerHeight > innerWidth ? BUYUK * 1.2 : BUYUK; // dik tutulan tablette taban yazı daha küçük
      let m = 1;
      while (m < ust) {
        const y = Math.min(ust, m + 0.04); uygula(y);
        if (tasiyor() || kok.scrollWidth > kok.clientWidth + 1 || darKart()) { uygula(m); break; }
        m = y;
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
