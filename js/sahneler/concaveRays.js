// `concaveRays`: çukur aynada özel ışınlar (11. sınıf Optik; web'e özel, 2026-12-24).
import { ozelIsinlar } from "./_ozelIsinSahnesi.js";
export const { fazlar, ciz } = ozelIsinlar({ tur: "ayna", x: 470, y: 185, s: 11, f: 12, H: 125 }, [
  { faz: "paralel", ye: 62, gelen: "paralel", yazi: "Eksene paralel gelen ışın F'den geçer." },
  { faz: "odak", ye: -62, gelen: "odak", yazi: "F'den geçerek gelen ışın eksene paralel yansır." },
  { faz: "merkez", ye: 84, gelen: "merkez", yazi: "M'den geçen ışın kendi üstüne geri döner." },
  { faz: "tepe", ye: 0, gelen: "tepe", yazi: "T'ye gelen ışın eksenle eşit açı yaparak yansır." }]);
