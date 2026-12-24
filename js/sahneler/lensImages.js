// `lensImages`: yakınsak ve ıraksak mercekte görüntü (11. sınıf Optik; web'e özel, 2026-12-24). f = 10 cm; ıraksakta −10 cm.
import { goruntuAdimlari } from "./_ozelIsinSahnesi.js";
export const { fazlar, ciz } = goruntuAdimlari({ tur: "mercek", x: 292, y: 175, s: 9, f: 10, H: 128 }, 46, [
  { faz: "uzak", d0: 28, baslik: "Cisim 2F'nin dışında", yazi: "Görüntü F ile 2F arasında: gerçek, ters, küçük." },
  { faz: "iki", d0: 28, d1: 20, baslik: "Cisim 2F'de", yazi: "Görüntü öbür yanda 2F'de: gerçek, ters, aynı boyda." },
  { faz: "arada", d0: 20, d1: 15.5, baslik: "Cisim F ile 2F arasında", yazi: "Görüntü 2F'nin dışında: gerçek, ters, büyük." },
  { faz: "odakta", d0: 15.5, d1: 10, baslik: "Cisim F'de", yazi: "Çıkan ışınlar paraleldir: görüntü oluşmaz." },
  { faz: "yakin", d0: 10, d1: 5.5, baslik: "Cisim F ile O arasında (büyüteç)", yazi: "Görüntü cisimle aynı yanda: sanal, düz, büyük." },
  { faz: "iraksak", d0: 20, f: -10, baslik: "Iraksak mercek", yazi: "Görüntü hep F ile O arasında: sanal, düz, küçük." }]);
