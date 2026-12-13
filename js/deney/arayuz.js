// Deney modunun ortak kabuğu (DOM). Swift karşılığı: Views/ExperimentView.swift (ExperimentPanel, ExperimentTable,
// ExperimentGraphPanel/ExperimentChart, ExperimentPromptsPanel) ve Views/ExperimentScreens.swift (ExperimentParameterControls).
// Gerçek deneydeki sıra: parametre ayarlanır, "Ölçüm al" denir, düzenek çalışır ve ölçüm tabloya yazılır;
// "Grafiği çiz" ölçümlerden grafik ve en uygun doğruyu çizer. Düzeneği deney modülünün `sahne` işlevi çizer.
//
// Deney modülü (deneyler/<kimlik>.js) sözleşmesi:
//   export const tanim            // bkz. oturum.js
//   export function olc(ayar)     // hatasız ölçümler { <olculen.id>: değer } (SI)
//   export function sure(ayar)    // canlandırma süresi (s, gerçek zaman; 0 = ölçüm anında alınır; en çok 8)
//   export function turet(degerler, ayar)      // isteğe bağlı: hatalı + yuvarlanmış ölçümlerden türetilenleri yeniden hesaplar
//   export function durum(ayar, zaman)         // isteğe bağlı (sahne için)
//   export function sahne(ctx, w, h, { ayar, zaman, okuma })   // w×h = SAHNE_W×SAHNE_H; zaman: ölçüm başından beri saniye (null: ölçüm yok);
//                                                              // okuma: son ölçümün tabloya yazılan değerleri (bitmeden ya da ayar değişince null)
import { satirIci, kac } from "../richtext.js";
import { sayiTR } from "../anim/cizim.js";
import { deneyYukle } from "./kayit.js";
import { Oturum, parametreOndalik, tabloSutunlari, eksenEtiketi, grafikBasligi, egimBirimi, ondalik, deneySorunlari } from "./oturum.js";

export const SAHNE_W = 640, SAHNE_H = 420;
const HIZLAR = [0.25, 0.5, 1, 2];
const ADIM_SAYISI = 4;           // "Hareketi azalt" açıkken bir ölçümün adım sayısı
const NS = " ";
const azHareketMi = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Sayı + birim (Swift TRFormat.quantity): derece/dakika/saniye sayıya bitişik, öbürleri dar boşlukla. */
const nicelik = (v, birim, basamak) => {
  const s = sayiTR(v, basamak);
  if (!birim) return s;
  return ["°", "′", "″"].includes(birim) ? s + birim : `${s}${NS}${birim}`;
};
/** Swift TRFormat.fractionDigits(forSignificant:of:). */
const anlamliBasamak = (anlamli, v) => (!Number.isFinite(v) || v === 0 ? 2 : Math.max(0, Math.min(6, anlamli - 1 - Math.floor(Math.log10(Math.abs(v))))));
const duzMetin = (m) => String(m).replace(/\*/g, "");

/** Deney modülünü yükleyip kabuğu `kap` içine kurar. Döner: { temizle() }. */
export async function deneyAc(kap, kimlik) {
  const modul = await deneyYukle(kimlik);
  const sorun = deneySorunlari(modul);
  if (sorun.length) console.warn(`deney ${kimlik}:`, sorun);
  return kabukKur(kap, modul);
}

function kabukKur(kap, modul) {
  const { tanim } = modul;
  const oturum = new Oturum(tanim);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let hiz = 1;                  // oynatma hızı
  let calisan = null;           // { gecen } : canlandırma sürüyorsa
  let azAdim = 0;               // "Hareketi azalt": ölçümün kaçıncı adımında olunduğu (0: ölçüm yok)
  let bitisZamani = null;       // son ölçümden sonra düzenek son durumunda kalır; ayar değişince başa döner
  let sonOkuma = null;          // son ölçümün tabloya yazılan değerleri
  let panel = "tablo";          // tablo | grafik | sorular
  let grafikNo = 0, doguGoster = true;
  let soruNo = 0, aciklamaAcik = false;
  let ham = 0, sonKare = 0, bagli = true, lab = null;

  kap.innerHTML = `
    <div class="dn-sol">
      <canvas class="dn-tuval" role="img" aria-label="${kac(tanim.baslik)}: deney düzeneği"></canvas>
      <div class="dn-ayarlar"></div>
    </div>
    <div class="dn-sag">
      <div class="dn-dugmeler">
        <div class="dn-satir"><button class="dugme" data-e="olc"></button><button class="dugme ikincil" data-e="grafik"></button></div>
        <div class="dn-satir">
          <button class="dn-cip" data-e="hata" aria-pressed="false">Ölçüm hatası</button>
          <button class="dugme ikincil kucuk" data-e="temizle">Temizle</button>
          <button class="dn-cip" data-e="sorular" aria-pressed="false">Sınıf soruları</button>
        </div>
        <div class="dn-satir dn-hiz"><span>Hız</span><span class="hizlar">${HIZLAR.map((h) => `<button class="${h === 1 ? "secili" : ""}" data-h="${h}">${sayiTR(h, 2)}×</button>`).join("")}</span></div>
      </div>
      <div class="dn-panel"></div>
    </div>`;
  const tuval = kap.querySelector(".dn-tuval"), ctx = tuval.getContext("2d");
  tuval.width = SAHNE_W * dpr; tuval.height = SAHNE_H * dpr;
  const ayarKap = kap.querySelector(".dn-ayarlar"), panelKap = kap.querySelector(".dn-panel");
  const dugme = (e) => kap.querySelector(`[data-e="${e}"]`);

  const sureHesap = () => modul.sure?.(oturum.ayar) ?? 0;
  const olcuyor = () => calisan !== null || azAdim > 0;

  // ---- Sahne ----
  function zaman() {
    if (calisan) return Math.min(Math.max(calisan.gecen, 0), sureHesap());
    if (azAdim > 0) return sureHesap() * azAdim / ADIM_SAYISI;
    return bitisZamani;
  }
  function ciz() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, SAHNE_W, SAHNE_H);
    ctx.save();
    try { modul.sahne(ctx, SAHNE_W, SAHNE_H, { lab, ayar: { ...oturum.ayar }, zaman: zaman(), okuma: olcuyor() ? null : sonOkuma }); }
    catch (e) { console.error(`deney ${tanim.id} sahnesi:`, e); }
    ctx.restore();
  }
  function dongu(simdi) {
    ham = 0;
    if (!bagli || !calisan) return;
    const dt = Math.min((simdi - sonKare) / 1000, 0.25); sonKare = simdi;
    calisan.gecen += dt * hiz;
    if (calisan.gecen >= sureHesap()) { bitir(); return; }
    ciz();
    ham = requestAnimationFrame(dongu);
  }

  // ---- Ölçüm akışı ----
  function olcumBaslat() {
    if (olcuyor()) return;
    bitisZamani = null; sonOkuma = null;
    if (panel === "sorular") panel = "tablo";
    const sure = sureHesap();
    if (!(sure > 0)) { yaz(); guncelle(); return; }
    if (azHareketMi()) { azAdim = 1; guncelle(); return; }
    calisan = { gecen: 0 };
    sonKare = performance.now();
    guncelle();
    ham = requestAnimationFrame(dongu);
  }
  function bitir() {
    calisan = null;
    bitisZamani = sureHesap();
    yaz(); guncelle();
  }
  function azAdimIlerle() {
    if (azAdim < ADIM_SAYISI) { azAdim++; guncelle(); return; }
    azAdim = 0;
    bitisZamani = sureHesap();
    yaz(); guncelle();
  }
  function yaz() { sonOkuma = oturum.kaydetModulle(modul).degerler; }
  function temizle() {
    if (ham) cancelAnimationFrame(ham);
    ham = 0; calisan = null; azAdim = 0; bitisZamani = null; sonOkuma = null;
    oturum.temizle(); panel = "tablo"; guncelle();
  }
  function ayarla(id, deger) {
    if (olcuyor()) return;
    oturum.ata(id, deger);
    bitisZamani = null; sonOkuma = null;
    ayarlariGuncelle(); dugmeleriGuncelle(); ciz();
  }

  // ---- Parametre denetimleri ----
  ayarKap.innerHTML = tanim.parametreler.map((p) => {
    const baslik = `<label><span>${satirIci(`${p.ad} ${p.simge}`)}</span><output data-c="${p.id}"></output></label>`;
    if (p.secenekler?.length) {
      return `<div class="denetim dn-denetim" data-p="${p.id}">${baslik}<div class="secim">${p.secenekler.map((o, i) => `<button data-v="${i}">${satirIci(o)}</button>`).join("")}</div></div>`;
    }
    return `<div class="denetim dn-denetim" data-p="${p.id}">${baslik}<input type="range" min="${p.aralik[0]}" max="${p.aralik[1]}" step="${p.adim}" aria-label="${kac(duzMetin(`${p.ad} ${p.simge}`))}"></div>`;
  }).join("");
  ayarKap.addEventListener("input", (e) => {
    const k = e.target.closest("[data-p]"); if (!k || e.target.type !== "range") return;
    ayarla(k.dataset.p, +e.target.value);
  });
  ayarKap.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-v]"); if (!b) return;
    ayarla(b.closest("[data-p]").dataset.p, +b.dataset.v);
  });
  function ayarlariGuncelle() {
    const mesgul = olcuyor();
    ayarKap.classList.toggle("dn-pasif", mesgul);
    for (const p of tanim.parametreler) {
      const k = ayarKap.querySelector(`[data-p="${p.id}"]`), v = oturum.ayar[p.id];
      const cikti = k.querySelector("output");
      if (p.secenekler?.length) {
        k.querySelectorAll("button").forEach((b, i) => { b.classList.toggle("secili", i === Math.round(v)); b.disabled = mesgul; });
        const not = p.secenekNotlari?.[Math.round(v)];
        cikti.textContent = not ?? "";
      } else {
        const giris = k.querySelector("input");
        giris.value = v; giris.disabled = mesgul;
        cikti.textContent = nicelik(v, p.birim, parametreOndalik(p));
      }
    }
  }

  // ---- Düğmeler ----
  function dugmeleriGuncelle() {
    const o = dugme("olc");
    o.textContent = azAdim > 0 ? (azAdim < ADIM_SAYISI ? "Sonraki adım" : "Ölçümü yaz") : "Ölçüm al";
    o.disabled = calisan !== null;
    const gDugme = dugme("grafik"), cizilebilir = panel === "grafik" || oturum.olcumler.length >= 2;
    gDugme.textContent = panel === "grafik" ? "Tablo" : "Grafiği çiz";
    gDugme.disabled = !cizilebilir;
    dugme("hata").setAttribute("aria-pressed", String(oturum.olcumHatasi));
    dugme("hata").classList.toggle("secili", oturum.olcumHatasi);
    dugme("temizle").disabled = oturum.olcumler.length === 0;
    dugme("sorular").setAttribute("aria-pressed", String(panel === "sorular"));
    dugme("sorular").classList.toggle("secili", panel === "sorular");
    dugme("sorular").hidden = !tanim.sorular?.length;
  }
  kap.querySelector(".dn-dugmeler").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.h) {
      hiz = +b.dataset.h;
      kap.querySelectorAll(".dn-hiz button").forEach((x) => x.classList.toggle("secili", x === b));
      return;
    }
    switch (b.dataset.e) {
      case "olc": if (azAdim > 0) azAdimIlerle(); else olcumBaslat(); break;
      case "grafik": panel = panel === "grafik" ? "tablo" : "grafik"; guncelle(); break;
      case "hata": oturum.olcumHatasi = !oturum.olcumHatasi; dugmeleriGuncelle(); break;
      case "temizle": temizle(); break;
      case "sorular": panel = panel === "sorular" ? "tablo" : "sorular"; guncelle(); break;
    }
  });

  // ---- Sağ panel ----
  function panelCiz() {
    if (panel === "tablo") panelKap.innerHTML = tabloHtml();
    else if (panel === "grafik") panelKap.innerHTML = grafikPanelHtml();
    else panelKap.innerHTML = soruHtml();
  }
  panelKap.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.sil) { oturum.sil(+b.dataset.sil); guncelle(); return; }
    if (b.dataset.g !== undefined) { grafikNo = +b.dataset.g; panelCiz(); return; }
    if (b.dataset.dogru) { doguGoster = !doguGoster; panelCiz(); return; }
    if (b.dataset.soru !== undefined) {
      const yeni = soruNo + +b.dataset.soru;
      if (yeni >= 0 && yeni < tanim.sorular.length) { soruNo = yeni; aciklamaAcik = false; panelCiz(); }
      return;
    }
    if (b.dataset.acikla) { aciklamaAcik = true; panelCiz(); }
  });

  function tabloHtml() {
    const satirlar = oturum.olcumler;
    if (!satirlar.length) return `<div class="dn-kart dn-bos"><p>Parametreyi ayarlayın ve “Ölçüm al”a dokunun. Her ölçüm buraya bir satır olarak yazılır.</p></div>`;
    const sutunlar = tabloSutunlari(tanim, satirlar);
    const hucre = (anahtar, s) => {
      const v = oturum.deger(s, anahtar);
      if (v === undefined) return "—";
      const p = tanim.parametreler.find((x) => x.id === anahtar);
      if (p?.secenekler?.length) return kac(p.secenekler[Math.round(v)] ?? "—");
      return sayiTR(v, ondalik(tanim, anahtar));
    };
    return `<div class="dn-kart dn-tablo-kap"><table class="dn-tablo"><thead><tr><th>#</th>${sutunlar.map((k) => `<th>${satirIci(eksenEtiketi(tanim, k))}</th>`).join("")}<th><span class="dn-gizli">Sil</span></th></tr></thead>
      <tbody>${satirlar.map((s, i) => `<tr><td class="dn-no">${i + 1}</td>${sutunlar.map((k) => `<td>${hucre(k, s)}</td>`).join("")}<td><button class="dn-sil" data-sil="${s.id}" aria-label="${i + 1}. ölçümü sil">×</button></td></tr>`).join("")}</tbody></table></div>`;
  }

  function soruHtml() {
    const n = tanim.sorular.length, i = Math.min(Math.max(soruNo, 0), n - 1), s = tanim.sorular[i];
    const adim = (ad, metin) => `<div class="dn-adim"><h4>${ad}</h4><p>${satirIci(metin)}</p></div>`;
    return `<div class="dn-sorular">
      <div class="dn-soru-ust"><button class="daire-dugme" data-soru="-1" aria-label="Önceki soru" ${i === 0 ? "disabled" : ""}>‹</button>
        <span>Soru ${i + 1} / ${n}</span><button class="daire-dugme" data-soru="1" aria-label="Sonraki soru" ${i >= n - 1 ? "disabled" : ""}>›</button></div>
      <div class="dn-kart dn-soru">${adim("Tahmin et", s.tahmin)}${adim("Dene", s.dene)}
        ${aciklamaAcik ? adim("Açıkla", s.acikla) : `<button class="dugme ikincil" data-acikla="1">Açıklamayı göster</button>`}</div></div>`;
  }

  function grafikPanelHtml() {
    const gs = tanim.grafikler, i = Math.min(Math.max(grafikNo, 0), gs.length - 1), g = gs[i];
    const nokta = oturum.noktalar(g), uyum = oturum.enUygun(g);
    const cipler = gs.length > 1 ? `<div class="dn-cipler">${gs.map((x, j) => `<button class="dn-cip${j === i ? " secili" : ""}" data-g="${j}" aria-pressed="${j === i}" aria-label="${kac(duzMetin(grafikBasligi(tanim, x)))}">${satirIci(grafikBasligi(tanim, x))}</button>`).join("")}</div>` : "";
    const genislik = Math.max(300, Math.round(panelKap.clientWidth || 440));
    const svg = grafikSvg({ genislik, nokta, uyum: doguGoster ? uyum : null, xEtiket: eksenEtiketi(tanim, g.x, g.xDonusum), yEtiket: eksenEtiketi(tanim, g.y, g.yDonusum) });
    const birim = egimBirimi(tanim, g);
    const ozet = doguGoster && uyum
      ? `<span class="dn-egim">Eğim ≈ ${nicelik(uyum.egim, birim, anlamliBasamak(3, uyum.egim))}</span><span class="dn-r2">R² ≈ ${sayiTR(uyum.r2, 4)}</span>${g.orijin ? `<span class="dn-not">başlangıçtan geçen doğru</span>` : ""}`
      : "";
    return `${cipler}<figure class="dn-kart dn-grafik">${svg}</figure>
      <div class="dn-doguSatir"><button class="dn-cip${doguGoster ? " secili" : ""}" data-dogru="1" aria-pressed="${doguGoster}">En uygun doğru</button>${ozet}</div>`;
  }

  function guncelle() {
    ayarlariGuncelle(); dugmeleriGuncelle(); panelCiz(); ciz();
  }

  // Dar ekranda panel genişliği değişince grafik yeniden çizilir.
  let yenidenBoyut = 0;
  const gozlem = new ResizeObserver(() => {
    if (panel !== "grafik") return;
    clearTimeout(yenidenBoyut); yenidenBoyut = setTimeout(panelCiz, 120);
  });
  gozlem.observe(panelKap);

  modul.ekSahneKur?.(tuval, { w: SAHNE_W, h: SAHNE_H, yenile: ciz }).then(sahne => {
    if (!bagli || !kap.isConnected) return sahne?.temizle();
    lab = sahne;
    ciz();
  }).catch(console.warn);
  guncelle();
  return {
    ciz,
    /** Modül ya da oturum dışarıdan sınansın diye (konsol): { oturum, modul }. */
    oturum, modul,
    temizle() { bagli = false; lab?.temizle(); if (ham) cancelAnimationFrame(ham); gozlem.disconnect(); },
  };
}

// ---- Grafik (SVG): noktalar + en uygun doğru; eksenler ders kitabı düzeninde (Swift GraphLayout.axis) ----

const temiz = (v) => Math.round(v * 1e9) / 1e9;

/** En küçük ve en büyük değeri kapsayan, 0'ı içeren, okunur bölmeli eksen (Swift GraphLayout.axis, 4 bölme). */
export function eksenAralik(alt, ust, istenen = 4) {
  const lo = Math.min(0, Number.isFinite(alt) ? alt : 0);
  let hi = Math.max(0, Number.isFinite(ust) ? ust : 0);
  if (hi - lo < 1e-12) hi = lo + 1;
  const ham = (hi - lo) / Math.max(1, istenen);
  const buyukluk = 10 ** Math.floor(Math.log10(ham));
  const adim = [1, 2, 2.5, 5, 10].map((k) => k * buyukluk).find((a) => a >= ham - 1e-12) ?? 10 * buyukluk;
  const ilk = Math.floor(lo / adim), son = Math.ceil(hi / adim);
  const isaretler = [];
  for (let i = ilk; i <= son + 1e-9; i++) isaretler.push(temiz(i * adim));
  return { isaretler, alan: [ilk < 0 ? temiz(ilk * adim - adim / 2) : 0, temiz(son * adim + adim / 2)] };
}

/** "*L* (m)" → <tspan> ile italik simge; gerisi düz. */
function svgMetin(m) {
  return String(m).split(/(\*[^*]+\*)/).filter(Boolean).map((p) => (p.startsWith("*") && p.endsWith("*") && p.length > 2 ? `<tspan font-style="italic">${kac(p.slice(1, -1))}</tspan>` : kac(p))).join("");
}

function grafikSvg({ genislik: W, nokta, uyum, xEtiket, yEtiket }) {
  const H = Math.round(Math.min(Math.max(W * 0.78, 280), 420));
  const sol = 66, sag = 26, ust = 52, alt = 76, yazi = 20;
  const xs = nokta.map((p) => p.x);
  const xe = eksenAralik(Math.min(0, ...xs, 0), Math.max(0, ...(xs.length ? xs : [1])));
  const uclar = uyum ? [xe.alan[0], xs.length ? Math.max(...xs) : 1].map((x) => ({ x, y: uyum.y(x) })) : [];
  const ys = [...nokta.map((p) => p.y), ...uclar.map((p) => p.y)];
  const ye = eksenAralik(ys.length ? Math.min(...ys) : 0, ys.length ? Math.max(...ys) : 1);
  const gx = (v) => sol + ((v - xe.alan[0]) / (xe.alan[1] - xe.alan[0])) * (W - sol - sag);
  const gy = (v) => H - alt - ((v - ye.alan[0]) / (ye.alan[1] - ye.alan[0])) * (H - alt - ust);
  const f = (v) => +v.toFixed(2);
  // Tik etiketleri: adım küçükse (örn. 0,0025) ondalık sayısı adıma göre artar; "0 0 0" görünmez.
  const hane = (isaret) => {
    const adim = isaret.length > 1 ? Math.abs(isaret[1] - isaret[0]) : 0;
    return adim > 0 ? Math.min(6, Math.max(2, Math.ceil(-Math.log10(adim) + 1e-9))) : 2;
  };
  const xHane = hane(xe.isaretler), yHane = hane(ye.isaretler);
  const dikey = xe.isaretler.map((v) => `<line class="dn-izgara" x1="${f(gx(v))}" x2="${f(gx(v))}" y1="${f(ust)}" y2="${f(H - alt)}"/>`).join("");
  const yatay = ye.isaretler.map((v) => `<line class="dn-izgara" x1="${f(sol)}" x2="${f(W - sag)}" y1="${f(gy(v))}" y2="${f(gy(v))}"/>`).join("");
  const xEt = xe.isaretler.map((v) => `<text class="dn-et" x="${f(gx(v))}" y="${f(H - alt + yazi * 1.3)}" text-anchor="middle">${sayiTR(v, xHane)}</text>`).join("");
  const yEt = ye.isaretler.map((v) => `<text class="dn-et" x="${f(sol - 8)}" y="${f(gy(v) + yazi * 0.35)}" text-anchor="end">${sayiTR(v, yHane)}</text>`).join("");
  // Eksenler: gövde + dolu üçgen uç (ArrowGeometry: uç uzunluğu 4,5, yarı genişliği 2,6 × kalınlık).
  const kal = 2.5, uzun = 4.5 * kal, yarim = 2.6 * kal;
  const xEksen = gy(ye.alan[0]), yEksen = gx(xe.alan[0]), xSon = W - 4, ySon = ust - 14;
  const eksenler = `<g class="dn-eksen" stroke-width="${kal}"><line x1="${f(yEksen)}" y1="${f(xEksen)}" x2="${f(yEksen)}" y2="${f(ySon + uzun)}"/><line x1="${f(yEksen)}" y1="${f(xEksen)}" x2="${f(xSon - uzun)}" y2="${f(xEksen)}"/></g>
    <path class="dn-uc" d="M${f(yEksen)},${f(ySon)} L${f(yEksen - yarim)},${f(ySon + uzun)} L${f(yEksen + yarim)},${f(ySon + uzun)}z M${f(xSon)},${f(xEksen)} L${f(xSon - uzun)},${f(xEksen - yarim)} L${f(xSon - uzun)},${f(xEksen + yarim)}z"/>`;
  const dogru = uclar.length ? `<line class="dn-dogru" x1="${f(gx(uclar[0].x))}" y1="${f(gy(uclar[0].y))}" x2="${f(gx(uclar[1].x))}" y2="${f(gy(uclar[1].y))}"/>` : "";
  const noktalar = nokta.map((p) => `<circle class="dn-nokta" cx="${f(gx(p.x))}" cy="${f(gy(p.y))}" r="7"/>`).join("");
  const ozet = `Grafik: ${duzMetin(yEtiket)}, ${duzMetin(xEtiket)}; ${nokta.length} ölçüm`;
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${kac(ozet)}" style="font-size:${yazi}px">
    ${dikey}${yatay}${dogru}${eksenler}${xEt}${yEt}${noktalar}
    <text class="dn-baslik" x="${f(sol - 50)}" y="${f(yazi * 1.15)}" text-anchor="start">${svgMetin(yEtiket)}</text>
    <text class="dn-baslik" x="${f(W - sag)}" y="${f(H - 12)}" text-anchor="end">${svgMetin(xEtiket)}</text>
  </svg>`;
}
