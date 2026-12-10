// Tema değerleri: FizikKit/Sources/FizikTheme/Theme.swift (yalnızca açık tema). CSS değişkenleri app.css'tedir;
// Canvas çizimleri (logolar) ve alan renkleri JS'ten okur, iki yerde aynı değerler tutulur.
export const PALET = {
  zemin: "#F7F5F0", yuzey: "#FFFFFF", kenar: "#DCD7CB", metin: "#151B26", metin2: "#4A5464",
  vurgu: "#0066E6", vurguUstu: "#FFFFFF", uyari: "#A65A00", dogru: "#1B7A3A", kuvvet: "#CC1F3A", genel: "#676B71",
};

// curriculum.json "field" kimliği → renk (Theme.Palette.field).
export const ALAN_RENKLERI = {
  "hareket-kuvvet": "#3A2BB0", enerji: "#906A00", isi: "#A23615", "elektrik-manyetizma": "#AB34C0",
  dalgalar: "#077C79", optik: "#5C7A00", "modern-fizik": "#C40660", genel: "#676B71",
  sayilar: "#2E3192", "cebir-fonksiyon": "#006D6A", geometri: "#8C1D9C", "istatistik-olasilik": "#6D7300",
  analiz: "#9E2A0E", algoritma: "#525860",
};
// Theme.fieldSymbol: alanın SF Symbols simgesi (simgeler/simgeler.js'teki karşılığı çizilir).
export const ALAN_SIMGELERI = {
  "hareket-kuvvet": "scalemass", enerji: "sun.max", isi: "thermometer.medium", "elektrik-manyetizma": "bolt",
  dalgalar: "waveform", optik: "eyeglasses", "modern-fizik": "atom", genel: "ruler", sayilar: "number",
  "cebir-fonksiyon": "function", geometri: "triangle", "istatistik-olasilik": "chart.bar.xaxis", analiz: "sum",
  algoritma: "flowchart",
};
export const alanRengi = (alan) => ALAN_RENKLERI[alan] ?? ALAN_RENKLERI.genel;
export const alanSimgesi = (alan) => ALAN_SIMGELERI[alan] ?? ALAN_SIMGELERI.genel;

// SubjectStyle.swift: dersin rengi (fizik hareket-kuvvet, matematik dalgalar, kimya ısı, biyoloji optik).
export const DERS_RENKLERI = { fizik: "#3A2BB0", matematik: "#077C79", kimya: "#A23615", biyoloji: "#5C7A00" };
export const DERS_SIMGELERI = { fizik: "atom", matematik: "function", kimya: "flask", biyoloji: "leaf" };
