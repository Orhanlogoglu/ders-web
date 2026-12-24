// Slayt metni işaretlemesi: *italik*, **kalın**, <u>altı çizili</u>, _{alt simge}, ᵧ (alt simge y).
// Önce HTML kaçışı yapılır, sonra yalnızca bu işaretler açılır: içerikten gelen metin güvenli kalır.
const KACIS = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };

export function kac(metin) {
  return String(metin).replace(/[&<>"]/g, (c) => KACIS[c]);
}

/** Birimlerde "/" sonrası satır kırılmasın: harften önceki "/" ardına U+2060 (m/s, N/kg). */
function birimleriBirlestir(metin) {
  return metin.replace(/(?<!<)\/(?=\p{L})/gu, "/⁠"); // "</u>" kapanışına dokunma
}

let surtunmeSimgesi = "k";
/** 11. sınıfta sürtünme katsayısı *k*; 12. sınıf Çembersel Hareket'te aynı sahne ve oyunlar *μ* yazar (main.js seçer). */
export const simgeSec = (s) => { surtunmeSimgesi = s; };
export const simge = (t) => (surtunmeSimgesi === "k" || typeof t !== "string" ? t : t.replaceAll("*k*", `*${surtunmeSimgesi}*`));
export function satirIci(metin) {
  let s = kac(birimleriBirlestir(simge(metin)));
  s = s.replace(/&lt;u&gt;(.*?)&lt;\/u&gt;/g, "<u>$1</u>");
  s = s.replace(/_\{(.*?)\}/g, "<sub>$1</sub>");
  s = s.replace(/ᵧ/g, "<sub>y</sub>");
  s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*(.+?)\*/g, "<em>$1</em>");
  return s;
}

/** Boş satırla ayrılan bölümleri paragraf yapar. */
export function paragraflar(metin) {
  return String(metin)
    .split(/\n{2,}/)
    .map((p) => `<p>${satirIci(p).replace(/\n/g, "<br>")}</p>`)
    .join("");
}
