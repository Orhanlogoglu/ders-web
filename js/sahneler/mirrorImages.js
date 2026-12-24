// `mirrorImages`: çukur ve tümsek aynada görüntü (11. sınıf Optik; web'e özel, 2026-12-24). f = 10 cm; tümsekte −10 cm.
import { goruntuAdimlari } from "./_ozelIsinSahnesi.js";
export const { fazlar, ciz } = goruntuAdimlari({ tur: "ayna", x: 430, y: 175, s: 11, f: 10, H: 128 }, 46, [
  { faz: "uzak", d0: 34, baslik: "Cisim M'nin dışında", yazi: "Görüntü F ile M arasında: gerçek, ters, küçük." },
  { faz: "merkezde", d0: 34, d1: 20, baslik: "Cisim M'de", yazi: "Görüntü de M'de: gerçek, ters, aynı boyda." },
  { faz: "arada", d0: 20, d1: 14, baslik: "Cisim F ile M arasında", yazi: "Görüntü M'nin dışında: gerçek, ters, büyük." },
  { faz: "odakta", d0: 14, d1: 10, baslik: "Cisim F'de", yazi: "Yansıyan ışınlar paraleldir: görüntü oluşmaz." },
  { faz: "yakin", d0: 10, d1: 5, baslik: "Cisim F ile T arasında", yazi: "Görüntü aynanın arkasında: sanal, düz, büyük." },
  { faz: "tumsek", d0: 20, f: -10, x: 330, baslik: "Tümsek ayna", yazi: "Görüntü hep arkada, F ile T arasında: sanal, düz, küçük." }]);
