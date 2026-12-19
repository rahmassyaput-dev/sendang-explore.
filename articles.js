import {$,escapeHTML,empty,cardImage,formatDate} from "./utils.js";
export function renderArticles(rows=[]){
 const list=$("#articleList");if(!list)return;
 const search=$("#articleSearch"),cat=$("#articleCategory");
 const draw=()=>{
  const q=(search?.value||"").toLowerCase(),c=cat?.value||"";
  const data=rows.filter(r=>(!c||r.category===c)&&[r.title,r.excerpt,r.body,r.category].join(" ").toLowerCase().includes(q));
  list.innerHTML=data.length?data.map(r=>`<article class="story-card"><div class="story-img">${r.image_url?`<img src="${escapeHTML(r.image_url)}" alt="${escapeHTML(r.title)}" style="width:100%;height:100%;object-fit:cover" loading="lazy">`:""}</div><div class="story-meta"><span>${escapeHTML(r.category)}</span><span>${formatDate(r.published_at||r.created_at)}</span></div><h3>${escapeHTML(r.title)}</h3><p>${escapeHTML(r.excerpt||"")}</p>${r.body?`<details class="article-more"><summary>Baca selengkapnya</summary><p>${escapeHTML(r.body)}</p></details>`:""}</article>`).join(""):empty("Belum ada artikel yang sesuai pencarian.");
 };
 search?.addEventListener("input",draw);cat?.addEventListener("change",draw);draw();
}
