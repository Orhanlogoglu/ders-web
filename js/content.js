// İçerik yükleme: iPad uygulamasıyla aynı JSON dosyaları (FizikDers/Content) okunur.
// İçerik klasörü sayfadaki <meta name="icerik"> ile verilir (geliştirmede depodaki Content, yayında icerik/).
const meta = document.querySelector('meta[name="icerik"]')?.content ?? "../FizikDers/Content/";
export const ICERIK = new URL(meta, document.baseURI);

const onbellek = new Map();
async function getir(yol) {
  if (!onbellek.has(yol)) {
    onbellek.set(
      yol,
      fetch(new URL(yol, ICERIK)).then((r) => {
        if (!r.ok) throw new Error(`${yol}: ${r.status}`);
        return r.json();
      })
    );
  }
  return onbellek.get(yol);
}

export const DERSLER = [
  { id: "matematik", ad: "Matematik", onek: "m", renk: "#3b4fa8" },
  { id: "fizik", ad: "Fizik", onek: "g", renk: "#1f7fb0" },
  { id: "kimya", ad: "Kimya", onek: "k", renk: "#d9822b" },
  { id: "biyoloji", ad: "Biyoloji", onek: "b", renk: "#3f9a5b" },
];

export const ders = (id) => DERSLER.find((d) => d.id === id);
export const dersOfSinif = (sinifId) => DERSLER.find((d) => d.onek === sinifId[0]);

export const mufredat = () => getir("curriculum.json");
export const dizin = () => fetch(new URL("../dizin.json", import.meta.url)).then((r) => r.json());
export const konu = (id) => getir(`topics/${id}.json`);
export const gorsel = (ad) => new URL(`assets/${ad}`, ICERIK).href;

export async function siniflar(dersId) {
  const m = await mufredat();
  const d = ders(dersId);
  return m.grades.filter((g) => g.id[0] === d.onek);
}
