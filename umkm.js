import {$,escapeHTML,empty,cardImage} from "./utils.js";
export function renderUmkm(rows=[]){
 const list=$("#umkmList"); if(!list)return;
 const search=$("#umkmSearch"),cat=$("#umkmCategory");
 const draw=()=>{
  const q=(search?.value||"").toLowerCase(),c=cat?.value||"";
  const data=rows.filter(r=>(!c||r.category===c)&&[r.business_name,r.product_name,r.description,r.category].join(" ").toLowerCase().includes(q));
  list.innerHTML=data.length?data.map(r=>`<article class="directory-card">${cardImage(r.image_url,r.business_name)}<div class="directory-body"><span class="tag">${escapeHTML(r.category)}</span><h3>${escapeHTML(r.business_name)}</h3>${r.product_name?`<strong class="product-name">${escapeHTML(r.product_name)}</strong>`:""}<p>${escapeHTML(r.description||"Profil usaha warga Desa Sendang.")}</p>${r.address?`<small>⌖ ${escapeHTML(r.address)}</small>`:""}${r.whatsapp?`<p><a class="under-link" href="https://wa.me/${String(r.whatsapp).replace(/\D/g,"")}" target="_blank" rel="noopener">Hubungi pemilik ↗</a></p>`:""}</div></article>`).join(""):empty("Belum ada UMKM yang sesuai pencarian.");
 };
 search?.addEventListener("input",draw);cat?.addEventListener("change",draw);draw();
}
