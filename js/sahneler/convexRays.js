// `convexRays`: tümsek aynada özel ışınlar (11. sınıf Optik; web'e özel, 2026-12-24).
import { ozelIsinlar } from "./_ozelIsinSahnesi.js";
export const { fazlar, ciz } = ozelIsinlar({ tur: "ayna", x: 290, y: 185, s: 11, f: -11, H: 125 }, [
  { faz: "paralel", ye: 62, gelen: "paralel", uzGiden: 11, yazi: "Eksene paralel gelen ışının uzantısı F'den geçer." },
  { faz: "odak", ye: -62, gelen: "odak", uzGelen: 11, yazi: "F'ye doğru gelen ışın eksene paralel yansır." },
  { faz: "merkez", ye: 84, gelen: "merkez", uzGelen: 22, yazi: "M'ye doğru gelen ışın kendi üstüne geri döner." },
  { faz: "tepe", ye: 0, gelen: "tepe", yazi: "T'ye gelen ışın eksenle eşit açı yaparak yansır." }]);
