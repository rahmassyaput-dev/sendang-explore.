import {$,escapeHTML,empty} from "./utils.js";
export function renderGallery(rows=[]){
 const el=$("#galleryList");if(!el)return;
 if(!rows.length){el.innerHTML=empty("Galeri foto akan tersedia setelah dokumentasi diunggah.",true);return;}
 el.innerHTML=rows.map((r,i)=>`<figure><button class="gallery-open" data-index="${i}" aria-label="Lihat foto ${escapeHTML(r.caption||"Galeri")}"><img src="${escapeHTML(r.image_url)}" alt="${escapeHTML(r.caption||"Dokumentasi Desa Sendang")}" loading="lazy"></button><figcaption>${escapeHTML(r.caption||"Desa Sendang")}</figcaption></figure>`).join("");
 let dlg=document.querySelector(".sendang-lightbox");
 if(!dlg){dlg=document.createElement("dialog");dlg.className="sendang-lightbox";dlg.innerHTML='<button class="lightbox-close" aria-label="Tutup">×</button><button class="lightbox-prev" aria-label="Sebelumnya">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="lightbox-next" aria-label="Berikutnya">›</button>';document.body.append(dlg);}
 let idx=0;const show=()=>{const r=rows[idx];dlg.querySelector("img").src=r.image_url;dlg.querySelector("img").alt=r.caption||"";dlg.querySelector("figcaption").textContent=r.caption||"";};
 el.querySelectorAll(".gallery-open").forEach(b=>b.addEventListener("click",()=>{idx=+b.dataset.index;show();dlg.showModal();}));
 dlg.querySelector(".lightbox-close").onclick=()=>dlg.close();
 dlg.querySelector(".lightbox-prev").onclick=()=>{idx=(idx-1+rows.length)%rows.length;show();};
 dlg.querySelector(".lightbox-next").onclick=()=>{idx=(idx+1)%rows.length;show();};
}
