import {$,escapeHTML,empty,cardImage} from "./utils.js";
export function renderTourism(rows=[]){
 const list=$("#tourismList"); if(!list)return;
 const search=$("#tourismSearch"), cat=$("#tourismCategory");
 const draw=()=>{
  const q=(search?.value||"").toLowerCase(), c=cat?.value||"";
  const data=rows.filter(r=>(!c||r.category===c)&&[r.name,r.description,r.address,r.category].join(" ").toLowerCase().includes(q));
  list.innerHTML=data.length?data.map(r=>`<article class="directory-card">${cardImage(r.image_url,r.name)}<div class="directory-body"><span class="tag">${escapeHTML(r.category)}</span><h3>${escapeHTML(r.name)}</h3><p>${escapeHTML(r.description||"Informasi tempat dan potensi Desa Sendang.")}</p>${r.address?`<small>⌖ ${escapeHTML(r.address)}</small>`:""}${r.maps_url?`<p><a class="under-link" href="${escapeHTML(r.maps_url)}" target="_blank" rel="noopener">Lihat lokasi ↗</a></p>`:""}</div></article>`).join(""):empty("Belum ada data yang sesuai pencarian.");
 };
 search?.addEventListener("input",draw);cat?.addEventListener("change",draw);draw();
}
