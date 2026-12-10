import { kac } from "./richtext.js";

// Geri bildirim: her slaytta bir düğme. Sunucu yoktur.
// FORM doluysa mesaj arka planda Google Form'a gönderilir (kullanıcı bir şey yapıştırmaz, hesap gerekmez).
// FORM boşsa ya da gönderim ağ hatasıyla düşerse mesaj paylaşım menüsüyle (WhatsApp, e-posta…) ya da panoya kopyalanarak gider.
// Form bağlamak için: formu açın → ⋮ → "Önceden doldurulmuş bağlantı al" → üç alanı doldurup bağlantıyı alın;
// adres "…/viewform" ile biter, alan kimlikleri bağlantıdaki entry.123456 değerleridir.
export const FORM = {
  adres: "https://docs.google.com/forms/d/e/1FAIpQLSfBPDewnY7_nIprJafy7qB-GCQOFN6RfdtSYkQRjiiqQ0xO7A/viewform",
  alanlar: { slayt: "entry.967513734", tur: "entry.142008020", mesaj: "entry.1725450503" },
};

export const TURLER = ["Yanlış bilgi", "Anlaşılmıyor", "Eksik var", "Görsel/yerleşim sorunu", "Öneri", "Beğendim"];

export function metin({ ders, sinif, konu, slayt, toplam, baslik, tur, mesaj, adres }) {
  const yer = [ders, sinif].filter(Boolean).join(" · ");
  return [`${yer ? `[${yer}] ` : ""}${konu}`, slayt ? `Slayt ${slayt}/${toplam}: ${baslik}` : baslik ? `Sayfa: ${baslik}` : "", `Tür: ${tur}`, mesaj ? `Not: ${mesaj}` : "", adres].filter(Boolean).join("\n");
}

/** Form tam bağlıysa mesajı formun cevap adresine sessizce gönderir; gönderildi sayılırsa true. */
async function formaGonder(b) {
  const { adres, alanlar } = FORM;
  if (!adres || !alanlar.slayt || !alanlar.tur || !alanlar.mesaj) return false;
  const cevap = adres.replace(/\/(viewform|prefill)(\?.*)?$/, "/formResponse");
  const govde = new URLSearchParams();
  govde.set(alanlar.slayt, `${[b.ders, b.sinif].filter(Boolean).join(" · ")} · ${b.konu} — ${b.slayt ? `slayt ${b.slayt}/${b.toplam} ` : "sayfa "}(${b.baslik ?? ""}) ${b.adres}`);
  govde.set(alanlar.tur, b.tur);
  govde.set(alanlar.mesaj, b.mesaj || "(not yazılmadı)");
  try {
    // no-cors: Google yanıtı okunamaz (opak); ağ hatası yoksa gönderilmiş kabul edilir.
    await fetch(cevap, { method: "POST", mode: "no-cors", body: govde, keepalive: true });
    return true;
  } catch { return false; }
}

/** Diyalogu açar; gönderilince form ya da paylaşım/kopyalama yoluyla iletir. */
export function ac(bilgi) {
  const d = document.createElement("dialog");
  d.className = "geribildirim";
  d.innerHTML = `<form method="dialog">
    <h3>Bu slayt hakkında geri bildirim</h3>
    <p class="alt">${kac(bilgi.konu)}${bilgi.slayt ? ` · slayt ${bilgi.slayt}/${bilgi.toplam}` : ""}</p>
    <label>Tür<select name="tur">${TURLER.map((t) => `<option>${t}</option>`).join("")}</select></label>
    <label>Notunuz<textarea name="mesaj" rows="4" placeholder="Ne görüyorsunuz, ne olmalı?"></textarea></label>
    <p class="durum" role="status"></p>
    <div class="dugmeler"><button class="dugme ikincil" value="iptal">Kapat</button><button class="dugme" value="gonder">Gönder</button></div></form>`;
  document.body.append(d);
  const form = d.querySelector("form"), durum = d.querySelector(".durum");
  form.addEventListener("submit", async (e) => {
    if (e.submitter?.value !== "gonder") return; // Kapat: diyalog kendiliğinden kapanır
    e.preventDefault();
    // Çift gönderimi önle: yavaş ağda tekrar basılan Gönder aynı mesajı defalarca yollamıştı.
    const dugme = e.submitter;
    if (dugme.disabled) return;
    dugme.disabled = true; dugme.textContent = "Gönderiliyor…";
    const b = { ...bilgi, tur: form.tur.value, mesaj: form.mesaj.value.trim() };
    const tam = metin(b);
    if (await formaGonder(b)) {
      form.innerHTML = '<h3>Teşekkürler!</h3><p class="durum">Geri bildiriminiz iletildi.</p><div class="dugmeler"><button class="dugme" value="iptal">Kapat</button></div>';
      return;
    }
    try {
      if (navigator.share) { await navigator.share({ title: "Geri bildirim", text: tam }); d.close(); return; }
    } catch (err) {
      if (err?.name === "AbortError") { dugme.disabled = false; dugme.textContent = "Gönder"; return; }
    }
    // Paylaşım menüsü yoksa (bilgisayar): metin hazır gösterilir, panoya kopyalama denenir.
    form.mesaj.value = tam;
    form.mesaj.select();
    const kopya = navigator.clipboard?.writeText(tam).then(() => true, () => false) ?? Promise.resolve(false);
    const oldu = await Promise.race([kopya, new Promise((r) => setTimeout(() => r(false), 1500))]);
    dugme.disabled = false; dugme.textContent = "Gönder";
    durum.textContent = oldu
      ? "Mesaj panoya kopyalandı; mesaj uygulamanıza yapıştırıp gönderebilirsiniz."
      : "Metni kopyalayıp (Ctrl/Cmd+C) mesaj uygulamanıza yapıştırarak gönderebilirsiniz.";
  });
  d.addEventListener("close", () => d.remove());
  d.showModal();
}
