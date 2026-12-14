// Simülasyon slaytı: tuval + kaydırıcılar + okumalar. Sahne modülü web/js/simulasyonlar/<kimlik>.js:
//   export const ayarlar = [ {id, ad, min, max, adim, varsayilan, birim?, ondalik?}              // kaydırıcı
//                          , {id, ad, tur:"secim", secenekler:["A","B"], varsayilan:0}          // düğmeli seçim
//                          , {id, ad, tur:"anahtar", varsayilan:true} ]                         // açma/kapama
//   export const baslangicDuraklat = true;  // isteğe bağlı: simülasyon duraklı açılır (Oynat'a basılınca başlar)
//   export const zamanli = true;            // oynat/duraklat/sıfırla ve hız menüsü gösterilir (varsayılan: false)
//   export function ciz(ctx, w, h, durum)   // durum = { deger: {id: sayı}, t: saniye, calisiyor }
//   export function okumalar(deger, t, durum) // isteğe bağlı (durum.yerel'den sahne durumu okunabilir): [{ad, deger:"12,5", birim:"m/s"}]
//   export const formuller = ["*v* = *λ*·*f*"]  // isteğe bağlı: hatırlatma satırları
//   export function isaretci(tur, x, y, durum)  // isteğe bağlı: tur "bas"|"hareket"|"birak"; durum.ata(id, değer)
//   ayar alanları: gorunurmu(deger) → false ise denetim gizlenir; carpan (ör. 100) → kaydırıcı değeri gösterimde çarpılır (m → cm), deger yine ham kalır.
//   export function sifirla(durum)          // isteğe bağlı: Sıfırla'da çağrılır
//   export function aciklama(deger)         // isteğe bağlı: tuvalin erişilebilirlik metni (aria-label)
// durum alanları: deger, t (oynatma saati, hızla ölçekli), hiz, calisiyor, azHareket (t 0'da kalır; son durumu çizin),
//   ayarSurumu (herhangi bir ayar değişince artar; "tur"u yeniden başlatmak için izleyin), yerel ({} ; sahneye özel durum), ata(id, değer).
//   ayarlar: tür "dugme" ({id, ad, tur:"dugme"}): basılınca durum.deger[id] artar (anlık eylem; ör. "Ölçüm al").
// Slayttaki `start` nesnesi, aynı kimlikli ayarların başlangıç değeridir.
// Deney modu: modülde `export const deneyId = "<kimlik>"` varsa ya da simülasyon kimliği deney/kayit.js'te kayıtlıysa üstte "Serbest | Deney" anahtarı çıkar;
//   Deney'de serbest kontroller yerine deney kabuğu (js/deney/arayuz.js) görünür; kabuk tembel yüklenir.
import { satirIci, kac } from "../richtext.js";
import { deneyVarMi } from "../deney/kayit.js";

export const SIM_W = 640, SIM_H = 420;
const HIZLAR = [0.25, 0.5, 1, 2];
const azHareketMi = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const say = (v, ond = 2) => String(+Number(v).toFixed(ond)).replace(".", ",").replace("-", "−");

export function simulasyonHtml() {
  return `<div class="sim-kap"><div class="sim-mod" role="group" aria-label="Mod" hidden><button class="secili" data-mod="serbest" aria-pressed="true">Serbest</button><button data-mod="deney" aria-pressed="false">Deney</button></div>
    <div class="sim"><div class="sim-sahne"><canvas class="sim-tuval" width="${SIM_W}" height="${SIM_H}"></canvas></div>
    <div class="sim-yan"><div class="sim-formuller"></div><div class="sim-denetimler"></div><div class="sim-okumalar"></div><div class="sim-zaman"></div></div><div class="sim-deney" hidden></div></div></div>`;
}

export function simulasyonBaglan(kok, s) {
  const tuval = kok.querySelector(".sim-tuval"), ctx = tuval.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  tuval.width = SIM_W * dpr; tuval.height = SIM_H * dpr;
  let modul = null, deney = null, deneyde = false, ham = null, calisiyor = true, hiz = 1, t = 0, son = performance.now(), surum = 0, hata = false;
  const deger = {}, yerel = {};
  const az = azHareketMi();
  const durum = { deger, yerel, azHareket: az, get t() { return t; }, get hiz() { return hiz; }, get calisiyor() { return calisiyor; }, set calisiyor(v) { calisiyor = !!v; const b = kok.querySelector('[data-z="oynat"]'); if (b) b.textContent = calisiyor ? "Duraklat" : "Oynat"; }, // modül durum.calisiyor = false ile oynatmayı durdurabilir (Swift'te "kaydırıcı oynatmayı durdurur")
   get ayarSurumu() { return surum; }, ata: (id, v) => { deger[id] = v; surum++; yenile?.(); } };
  let yenile = null, kapali = false;

  import(`../simulasyonlar/${s.simulation}.js`).then((m) => {
    if (kapali) return;
    modul = m;
    m.ekSahneKur?.(tuval, { w: SIM_W, h: SIM_H, sabit: !!m.isaretci }).then(lab => {
      if (kapali || !kok.isConnected) lab?.temizle();
      else durum.lab = lab;
    }).catch(console.warn);
    for (const a of m.ayarlar ?? []) {
      const v = s.start?.[a.id] ?? a.varsayilan ?? a.min ?? 0;
      deger[a.id] = a.tur || typeof v !== "number" ? v : Math.min(Math.max(v, a.min), a.max); // Swift'teki gibi aralığa sıkıştır
    }
    if (m.aciklama) tuval.setAttribute("aria-label", m.aciklama(deger)); tuval.setAttribute("role", "img");
    kok.querySelector(".sim-formuller").innerHTML = (m.formuller ?? []).map((f) => `<div class="sim-formul">${satirIci(f)}</div>`).join("");
    const kap = kok.querySelector(".sim-denetimler");
    kap.innerHTML = (m.ayarlar ?? []).map(denetimHtml).join("");
    const okumaKap = kok.querySelector(".sim-okumalar");
    if (m.ilkMod) kok.querySelector('[data-mod="serbest"]').textContent=m.ilkMod(deger);
    yenile = () => {
      if (m.formulleriGoster) kok.querySelector(".sim-formuller").hidden=!m.formulleriGoster(deger);
      kap.querySelectorAll("[data-id]").forEach((e) => {
        const a = m.ayarlar.find((x) => x.id === e.dataset.id), v = deger[a.id];
        e.hidden = a.gorunurmu ? !a.gorunurmu(deger) : false;
        if (a.tur === "dugme") return;
        if (a.tur === "secim") e.querySelectorAll("button").forEach((b, i) => b.classList.toggle("secili", i === v));
        else if (a.tur === "anahtar") e.querySelector("input").checked = !!v;
        else { e.querySelector("input").value = v; e.querySelector("output").textContent = `${say(v * (a.carpan ?? 1), a.ondalik ?? 2)}${a.birim ? " " + a.birim : ""}`; }
      });
      okumaKap.innerHTML = (m.okumalar?.(deger, t, durum) ?? []).map((o) => `<div><span>${satirIci(o.ad)}</span><b>${kac(o.deger)}${o.birim ? " " + kac(o.birim) : ""}</b></div>`).join("");
    };
    kap.addEventListener("input", (e) => {
      const id = e.target.closest("[data-id]")?.dataset.id; const a = m.ayarlar.find((x) => x.id === id);
      if (a && a.tur !== "secim" && a.tur !== "dugme") { deger[id] = a.tur === "anahtar" ? e.target.checked : +e.target.value; surum++; yenile(); if (m.aciklama) tuval.setAttribute("aria-label", m.aciklama(deger)); }
    });
    kap.addEventListener("click", (e) => {
      const dugme = e.target.closest("button[data-eylem]");
      if (dugme) { const id = dugme.closest("[data-id]").dataset.id; deger[id] = (deger[id] ?? 0) + 1; surum++; yenile(); return; }
      const b = e.target.closest("button[data-v]"); if (!b) return;
      deger[b.closest("[data-id]").dataset.id] = +b.dataset.v; surum++; yenile();
    });
    if (m.zamanli) zamanKur();
    if (az && m.adimla?.(deger)) {
      const z = kok.querySelector(".sim-zaman");
      z.querySelector('[data-z="oynat"]').hidden=true;
      z.querySelector(".hizlar").hidden=true;
      const adim=document.createElement("button");
      adim.className="dugme ikincil";
      adim.textContent="0,5 s ilerlet";
      adim.onclick=()=>{ t+=.5; };
      z.prepend(adim);
    }
    if (m.baslangicDuraklat) durum.calisiyor = false; // Swift'te duraklı açılan simülasyonlar
    if (m.isaretci) isaretciKur(m);
    modKur(m.deneyId ?? s.simulation);
    yenile(); son = performance.now(); ham = requestAnimationFrame(dongu);
  }).catch((e) => {
    console.error(e);
    kok.querySelector(".sim-sahne").innerHTML = `<div class="yer-tutucu-kutu"><strong>Bu simülasyon henüz web sürümünde yok</strong><span>iPad uygulamasında görülebilir (${kac(s.simulation)}).</span></div>`;
  });

  // Serbest | Deney anahtarı (deney/kayit.js'te kayıtlı simülasyonlarda); deney kabuğu ilk açılışta tembel yüklenir.
  function modKur(deneyKimligi) {
    if (!deneyVarMi(deneyKimligi)) return;
    const mod = kok.querySelector(".sim-mod"), kap = kok.querySelector(".sim-deney"), sim = kok.querySelector(".sim");
    mod.hidden = false;
    mod.addEventListener("click", async (e) => {
      const b = e.target.closest("button[data-mod]"); if (!b) return;
      deneyde = b.dataset.mod === "deney";
      mod.querySelectorAll("button").forEach((x) => { x.classList.toggle("secili", x === b); x.setAttribute("aria-pressed", String(x === b)); });
      sim.classList.toggle("deney-modu", deneyde); kap.hidden = !deneyde;
      if (deneyde && !deney) {
        deney = {}; // yükleme sürerken ikinci tıklama tekrar yüklemesin
        try { deney = await (await import("../deney/arayuz.js")).deneyAc(kap, deneyKimligi); if (kapali) deney.temizle(); }
        catch (err) { console.error(err); deney = null; kap.innerHTML = `<div class="yer-tutucu-kutu"><strong>Deney modu yüklenemedi</strong></div>`; }
      }
      if (!deneyde) son = performance.now();
    });
  }

  function zamanKur() {
    const z = kok.querySelector(".sim-zaman");
    z.innerHTML = `<button class="dugme ikincil" data-z="oynat">Duraklat</button><button class="dugme ikincil" data-z="sifirla">Sıfırla</button>
      <span class="hizlar">${HIZLAR.map((h) => `<button class="${h === 1 ? "secili" : ""}" data-h="${h}">${h}×</button>`).join("")}</span>`;
    z.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.z === "oynat") { calisiyor = !calisiyor; b.textContent = calisiyor ? "Duraklat" : "Oynat"; }
      if (b.dataset.z === "sifirla") { t = 0; surum++; for (const k in yerel) delete yerel[k]; modul.sifirla?.(durum); }
      if (b.dataset.h) { hiz = +b.dataset.h; z.querySelectorAll(".hizlar button").forEach((x) => x.classList.toggle("secili", x === b)); }
    });
  }

  function isaretciKur(m) {
    const konum = (e) => { const r = tuval.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * SIM_W, ((e.clientY - r.top) / r.height) * SIM_H]; };
    let basili = false;
    tuval.style.touchAction = "none";
    tuval.addEventListener("pointerdown", (e) => { basili = true; tuval.setPointerCapture(e.pointerId); m.isaretci("bas", ...konum(e), durum); yenile?.(); });
    tuval.addEventListener("pointermove", (e) => { if (basili) { m.isaretci("hareket", ...konum(e), durum); yenile?.(); } });
    const birak = (e) => { if (basili) { basili = false; m.isaretci("birak", ...konum(e), durum); yenile?.(); } };
    tuval.addEventListener("pointerup", birak); tuval.addEventListener("pointercancel", birak);
  }

  function dongu(simdi) {
    if (!kok.isConnected) return temizle();
    const dt = Math.min((simdi - son) / 1000, 0.1); son = simdi;
    if (deneyde) { ham = requestAnimationFrame(dongu); return; } // Deney modunda serbest sahne durur
    if (modul.zamanli && calisiyor && !az) t += dt * hiz;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, SIM_W, SIM_H);
    if (!hata) try { modul.ciz(ctx, SIM_W, SIM_H, durum); } catch (e) { hata = true; console.error(`simülasyon ${s.simulation}:`, e); } // ilk hatadan sonra durur
    if (modul.okumalar && modul.zamanli && calisiyor) yenile?.();
    ham = requestAnimationFrame(dongu);
  }
  function temizle() {
    kapali = true;
    cancelAnimationFrame(ham);
    durum.lab?.temizle();
    deney?.temizle?.();
  }
  return { temizle };
}

function denetimHtml(a) {
  if (a.tur === "secim") return `<div class="denetim" data-id="${a.id}"><label>${satirIci(a.ad)}</label><div class="secim">${a.secenekler.map((o, i) => `<button data-v="${i}">${satirIci(o)}</button>`).join("")}</div></div>`;
  if (a.tur === "dugme") return `<div class="denetim" data-id="${a.id}"><button class="dugme ikincil" data-eylem="1">${satirIci(a.ad)}</button></div>`;
  if (a.tur === "anahtar") return `<div class="denetim anahtar" data-id="${a.id}"><label><input type="checkbox"><span>${satirIci(a.ad)}</span></label></div>`;
  return `<div class="denetim" data-id="${a.id}"><label><span>${satirIci(a.ad)}</span><output></output></label><input type="range" min="${a.min}" max="${a.max}" step="${a.adim ?? 1}"></div>`;
}
