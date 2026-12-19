import {$,escapeHTML} from "./utils.js";
export function renderProfile(row){
 if(!row)return;
 const lead=$("#profileLead"), desc=$("#profileDescription"), details=$("#profileDetails");
 if(lead && row.geography) lead.textContent=row.geography;
 if(desc && row.history) desc.textContent=row.history;
 if(details){
  const items=[["Visi",row.vision],["Misi",row.mission],["Alamat",row.office_address]];
  details.innerHTML=items.filter(x=>x[1]).map(([k,v])=>`<div><strong>${k}</strong><p>${escapeHTML(v)}</p></div>`).join("");
 }
 const cfg=window.SENDANG_CONFIG||{};
 const email=row.contact_email||cfg.contactEmail;
 const wa=row.contact_whatsapp||cfg.contactWhatsapp;
 const link=$("#contactLink");
 if(link){
  if(wa){const n=String(wa).replace(/\D/g,"");link.href=`https://wa.me/${n}`;link.target="_blank";link.rel="noopener";}
  else if(email) link.href=`mailto:${email}`;
 }
}
