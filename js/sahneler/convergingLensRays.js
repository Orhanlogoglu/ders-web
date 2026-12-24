// `convergingLensRays`: yakınsak mercekte özel ışınlar (11. sınıf Optik; web'e özel, 2026-12-24).
import { ozelIsinlar } from "./_ozelIsinSahnesi.js";
export const { fazlar, ciz } = ozelIsinlar({ tur: "mercek", x: 292, y: 185, s: 11, f: 11, H: 125 }, [
  { faz: "paralel", ye: 62, gelen: "paralel", yazi: "Eksene paralel gelen ışın öbür yandaki F'den geçer." },
  { faz: "odak", ye: -62, gelen: "odak", yazi: "F'den geçerek gelen ışın eksene paralel çıkar." },
  { faz: "merkez", ye: 0, gelen: "tepe", yazi: "Merceğin ortasından (O) geçen ışın sapmaz." }]);
