import { sahneler } from "./fizikFotograflari.js";
const adlar={
  "mantolama":"İskele ve ısı yalıtım levhalarıyla apartman cephesi",
  "termal-kamera":"Temsili termal görünüm. Önde mavi yalıtımlı bina, arkada sarı yalıtımsız bina.",
  "cay-buhari":"İnce belli bardakta sıcak çay",
  "kumsal":"Güneş altında kum ve deniz",
  "termometre":"24 °C gösteren sıvılı cam termometre",
  "soba":"Yanan soba üzerinde ısınan tencere",
  "gunes-isitici":"Çatıda cam tüpler ve üstlerinde silindir biçimli su deposu",
  "buzlu-su":"Su içinde yüzen buz küpleri",
  "buzul":"Denize ulaşan buzul ve yüzen buz parçaları"
};

export function fotografBaglan(im,dosya) {
  if(!im || !dosya?.endsWith(".jpg")) return;
  const fizik=sahneler[dosya];
  const ad=dosya.slice(fizik?"g9-fizik-bilimi-".length:"g9-enerji-".length,-4);
  if(!fizik && (!dosya.startsWith("g9-enerji-") || !Object.hasOwn(adlar,ad))) return;
  let kapali=false,model;
  const kap=im.parentElement;
  const alan=document.createElement("div");
  alan.className="foto-model";
  const tuval=document.createElement("canvas");
  tuval.setAttribute("role","img");
  tuval.setAttribute("aria-label",fizik?.[1] ?? adlar[ad]);
  tuval.title="Bakış açısını değiştirmek için sürükleyin. Başlangıca dönmek için çift tıklayın.";
  alan.append(tuval);
  if(fizik) {
    const bilgi=document.createElement("p");
    bilgi.className="fb-temsil";
    bilgi.textContent="Temsili model · "+fizik[1];
    alan.append(bilgi);
  }
  if(ad==="termal-kamera") {
    alan.classList.add("termal");
    const olcek=document.createElement("div");
    olcek.className="termal-olcek";
    olcek.innerHTML="<span>Temsili görünüm</span>3 °C <i></i> 9 °C";
    alan.append(olcek);
  }
  const dugme=document.createElement("button");
  dugme.type="button";
  dugme.className="foto-gecis";
  function goster(ucBoyut) {
    alan.hidden=!ucBoyut;
    kap.classList.toggle("model-acik",ucBoyut);
    dugme.textContent=ucBoyut?"Özgün fotoğrafı göster":fizik?"3B modeli incele":"3B modele dön";
    if(ucBoyut) model.ciz();
  }
  dugme.onclick=()=>goster(alan.hidden);
  function kaldir() {
    kapali=true;
    kap.classList.remove("model-acik");
    alan.remove();
    dugme.remove();
    model?.temizle();
  }
  import("./enerjiFotograflari.js").then(({kur})=>{
    if(kapali || !im.isConnected) return;
    model=kur(tuval,ad,fizik?.[0]);
    if(!model) return;
    tuval.addEventListener("webglcontextlost",()=>{if(!kapali) kaldir();});
    im.before(alan);
    kap.append(dugme);
    goster(!fizik);
  }).catch(e=>{kaldir(); console.warn("Özgün fotoğraf gösteriliyor.",e);});
  return {temizle:kaldir};
}
