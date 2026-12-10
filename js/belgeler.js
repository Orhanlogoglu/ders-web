// MEB öğretim programı belgeleri (iPad: CurriculumDocumentView). Her ders için Maarif programı (9–12, 2026) ve 12. sınıfın 2018 programı.
// PDF'ler içerik klasöründeki mufredat/ altındadır (FizikDers/Content/mufredat, yayında icerik/mufredat).
import { ICERIK } from "./content.js";
import { kac } from "./richtext.js";
import { simge } from "./simgeler/simgeler.js";

const D = (id, kisa, baslik, dosya, boyutMB) => ({ id, kisa, baslik, dosya, boyutMB });
export const BELGELER = {
  matematik: [
    D("maarif", "Maarif programı (9–12)", "Türkiye Yüzyılı Maarif Modeli Ortaöğretim Matematik Dersi Öğretim Programı (Hazırlık, 9–12), 2026", "matematik-9-12-maarif-2026.pdf", 5.3),
    D("onceki", "12. sınıf (2018)", "Ortaöğretim Matematik Dersi Öğretim Programı, 2018 (12. sınıf)", "ortaogretim-matematik-2018.pdf", 1.1),
  ],
  fizik: [
    D("maarif", "Maarif programı (9–12)", "Türkiye Yüzyılı Maarif Modeli Ortaöğretim Fizik Dersi Öğretim Programı (9–12), 2026", "fizik-9-12-maarif-2026.pdf", 3.1),
    D("onceki", "12. sınıf (2018)", "Ortaöğretim Fizik Dersi Öğretim Programı, 2018 (12. sınıf, Anadolu lisesi)", "ortaogretim-fizik-2018.pdf", 1.8),
    D("onceki-fen", "12. sınıf (2018, fen lisesi)", "Fen Lisesi Fizik Dersi Öğretim Programı, 2018 (12. sınıf)", "fen-lisesi-fizik-2018.pdf", 4.6),
  ],
  kimya: [
    D("maarif", "Maarif programı (9–12)", "Türkiye Yüzyılı Maarif Modeli Ortaöğretim Kimya Dersi Öğretim Programı (9–12), 2026", "kimya-9-12-maarif-2026.pdf", 3.1),
    D("onceki", "12. sınıf (2018)", "Ortaöğretim Kimya Dersi Öğretim Programı, 2018 (12. sınıf)", "ortaogretim-kimya-2018.pdf", 2.1),
  ],
  biyoloji: [
    D("maarif", "Maarif programı (9–12)", "Türkiye Yüzyılı Maarif Modeli Ortaöğretim Biyoloji Dersi Öğretim Programı (9–12), 2026", "biyoloji-9-12-maarif-2026.pdf", 3.9),
    D("onceki", "12. sınıf (2018)", "Ortaöğretim Biyoloji Dersi Öğretim Programı, 2018 (12. sınıf)", "ortaogretim-biyoloji-2018.pdf", 2.4),
  ],
};
const adres = (dosya) => new URL(`mufredat/${encodeURIComponent(dosya)}`, ICERIK).href;
const mb = (n) => `${String(n).replace(".", ",")} MB`;

/** Belge sayfasının gövdesi: ders seçimi (kapsüller), belge seçimi, önizleme ve Aç/İndir düğmeleri. */
export function belgeHtml(dersler, dersId, belgeId) {
  const liste = BELGELER[dersId] ?? BELGELER.fizik;
  const b = liste.find((x) => x.id === belgeId) ?? liste[0];
  const dersKapsulleri = dersler.map((d) => `<a class="kapsul secim ${d.id === dersId ? "secili" : ""}" href="#/belgeler/${d.id}" style="--alan:${d.renk}">${kac(d.ad)}</a>`).join("");
  const belgeKapsulleri = liste.length > 1 ? `<div class="kapsullar">${liste.map((x) => `<a class="kapsul secim ${x.id === b.id ? "secili" : ""}" href="#/belgeler/${dersId}/${x.id}">${kac(x.kisa)}</a>`).join("")}</div>` : "";
  const url = adres(b.dosya);
  return `<div class="belge-suzgec"><div class="kapsullar">${dersKapsulleri}</div>${belgeKapsulleri}</div>
    <p class="belge-baslik">${kac(b.baslik)}</p>
    <div class="belge-dugmeler">
      <a class="dugme" href="${url}" target="_blank" rel="noopener">${simge("doc.richtext")}<span>Belgeyi aç</span></a>
      <a class="dugme ikincil" href="${url}" download="${kac(b.dosya)}"><span>İndir / yazdır · ${mb(b.boyutMB)}</span></a></div>
    <iframe class="belge-onizleme" src="${url}#view=FitH" title="${kac(b.baslik)}"></iframe>
    <p class="belge-kaynak">Kaynak: MEB Talim ve Terbiye Kurulu Başkanlığı, mufredat.meb.gov.tr</p>`;
}
