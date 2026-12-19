import {$,escapeHTML,empty,formatDate} from "./utils.js";
export function renderPrograms(rows=[]){
 const el=$("#programList");if(!el)return;
 el.innerHTML=rows.length?rows.map((r,i)=>`<article><span>${String(i+1).padStart(2,"0")}</span><div><h3>${escapeHTML(r.title)}</h3><p>${escapeHTML(r.description||"")}${r.activity_date?" · "+formatDate(r.activity_date):""}</p></div><b>↗</b></article>`).join(""):empty("Belum ada program atau kegiatan yang dipublikasikan.",true);
}
