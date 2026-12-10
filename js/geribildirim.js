import { kac } from "./richtext.js";

// Geri bildirim: her slaytta bir düğme. Sunucu yoktur; mesaj paylaşım menüsüyle (WhatsApp, e-posta, mesaj…)
// ya da panoya kopyalanarak gider. Bir Google Form bağlanırsa form açılır ve konu/slayt bilgisi önceden doldurulur.
// Form bağlamak için aşağıdaki ayarı doldurun (adres ve alan kimlikleri Google Form "Önceden doldurulmuş bağlantı"dan alınır).
export const FORM = {
  adres: "", // örn. "https://docs.google.com/forms/d/e/1FAIpQLS.../viewform"
  alanlar: { slayt: "", tur: "", mesaj: "" }, // örn. { slayt: "entry.123456", tur: "entry.234567", mesaj: "entry.345678" }
};

export const TURLER = ["Yanlış bilgi", "Anlaşılmıyor", "Eksik var", "Görsel/yerleşim sorunu", "Öneri", "Beğendim"];

export function metin({ ders, sinif, konu, slayt, toplam, baslik, tur, mesaj, adres }) {
  return [`[${ders} · ${sinif}] ${konu}`, `Slayt ${slayt}/${toplam}: ${baslik}`, `Tür: ${tur}`, mesaj ? `Not: ${mesaj}` : "", adres].filter(Boolean).join("\n");
}

function formAdresi(b, tamMetin) {
  if (!FORM.adres) return null;
  const u = new URL(FORM.adres);
  u.searchParams.set("usp", "pp_url");
  const yaz = (anahtar, deger) => FORM.alanlar[anahtar] && u.searchParams.set(FORM.alanlar[anahtar], deger);
  yaz("slayt", `${b.konu} — slayt ${b.slayt}/${b.toplam} (${b.baslik}) ${b.adres}`);
  yaz("tur", b.tur);
  yaz("mesaj", b.mesaj);
  return u.href;
}

/** Diyalogu açar; gönderilince form ya da paylaşım/kopyalama yoluyla iletir. */
export function ac(bilgi) {
  const d = document.createElement("dialog");
  d.className = "geribildirim";
  d.innerHTML = `<form method="dialog">
    <h3>Bu slayt hakkında geri bildirim</h3>
    <p class="alt">${kac(bilgi.konu)} · slayt ${bilgi.slayt}/${bilgi.toplam}</p>
    <label>Tür<select name="tur">${TURLER.map((t) => `<option>${t}</option>`).join("")}</select></label>
    <label>Notunuz<textarea name="mesaj" rows="4" placeholder="Ne görüyorsunuz, ne olmalı?"></textarea></label>
    <p class="durum" role="status"></p>
    <div class="dugmeler"><button class="dugme ikincil" value="iptal">Kapat</button><button class="dugme" value="gonder">Gönder</button></div></form>`;
  document.body.append(d);
  const form = d.querySelector("form"), durum = d.querySelector(".durum");
  form.addEventListener("submit", async (e) => {
    if (e.submitter?.value !== "gonder") return; // Kapat: diyalog kendiliğinden kapanır
    e.preventDefault();
    const b = { ...bilgi, tur: form.tur.value, mesaj: form.mesaj.value.trim() };
    const tam = metin(b);
    const adres = formAdresi(b, tam);
    if (adres) { window.open(adres, "_blank", "noopener"); d.close(); return; }
    try {
      if (navigator.share) { await navigator.share({ title: "Geri bildirim", text: tam }); d.close(); return; }
    } catch (err) {
      if (err?.name === "AbortError") return;
    }
    // Paylaşım menüsü yoksa (bilgisayar): metin hazır gösterilir, panoya kopyalama denenir.
    form.mesaj.value = tam;
    form.mesaj.select();
    const kopya = navigator.clipboard?.writeText(tam).then(() => true, () => false) ?? Promise.resolve(false);
    const oldu = await Promise.race([kopya, new Promise((r) => setTimeout(() => r(false), 1500))]);
    durum.textContent = oldu
      ? "Mesaj panoya kopyalandı; mesaj uygulamanıza yapıştırıp gönderebilirsiniz."
      : "Metni kopyalayıp (Ctrl/Cmd+C) mesaj uygulamanıza yapıştırarak gönderebilirsiniz.";
  });
  d.addEventListener("close", () => d.remove());
  d.showModal();
}
