// İlerleme ve son konum: tarayıcıda (localStorage) tutulur, sunucuya gitmez.
const ANAHTAR = "ders-durum-v1";
const oku = () => {
  try { return JSON.parse(localStorage.getItem(ANAHTAR)) ?? {}; } catch { return {}; }
};
const yaz = (d) => { try { localStorage.setItem(ANAHTAR, JSON.stringify(d)); } catch { /* özel pencere */ } };

export const sonDers = () => oku().sonDers ?? null;
export const sonDersYaz = (id) => yaz({ ...oku(), sonDers: id });
export const konuIlerleme = (id) => oku().konular?.[id] ?? 0;
export function konuIlerlemeYaz(id, slayt) {
  const d = oku();
  yaz({ ...d, konular: { ...d.konular, [id]: Math.max(d.konular?.[id] ?? 0, slayt) } });
}

/** Soru bankası: soru başına son sonuç (true/false) tarayıcıda tutulur; "Çözmediklerim" ve "Yanlışlarım" süzgeci bunu kullanır. */
export const soruSonucu = (id) => oku().sorular?.[id];
export function soruSonucuYaz(id, dogru) {
  const d = oku();
  yaz({ ...d, sorular: { ...d.sorular, [id]: !!dogru } });
}
export function soruSonuclariniSil() { const d = oku(); delete d.sorular; yaz(d); }
