// `divergingLensRays`: ıraksak mercekte özel ışınlar (11. sınıf Optik; web'e özel, 2026-12-24).
import { ozelIsinlar } from "./_ozelIsinSahnesi.js";
export const { fazlar, ciz } = ozelIsinlar({ tur: "mercek", x: 292, y: 185, s: 11, f: -11, H: 125 }, [
  { faz: "paralel", ye: 62, gelen: "paralel", uzGiden: -11, yazi: "Paralel gelen ışının uzantısı gelen yandaki F'den geçer." },
  { faz: "odak", ye: -62, gelen: "odak", uzGelen: 11, yazi: "Öbür yandaki F'ye doğru gelen ışın paralel çıkar." },
  { faz: "merkez", ye: 0, gelen: "tepe", yazi: "Merceğin ortasından (O) geçen ışın sapmaz." }]);
