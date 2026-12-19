import {$,escapeHTML,formatDate,toast} from "../utils.js";
const META={
 profiles:{title:"Profil Desa",fields:[["village_name","Nama desa","text"],["history","Sejarah singkat","textarea"],["geography","Deskripsi / geografis","textarea"],["vision","Visi","textarea"],["mission","Misi","textarea"],["office_address","Alamat kantor","text"],["contact_email","Email kontak","email"],["contact_whatsapp","WhatsApp kontak","text"]]},
 categories:{title:"Kategori",fields:[["name","Nama kategori","text"],["scope","Untuk bagian","select",["tourism","umkm","articles","programs","gallery"]]]},
 tourism:{title:"Wisata & Potensi",fields:[["name","Nama tempat / potensi","text"],["category","Kategori","text"],["description","Deskripsi","textarea"],["address","Alamat","text"],["maps_url","Tautan Google Maps","url"],["latitude","Latitude (opsional, terverifikasi)","number"],["longitude","Longitude (opsional, terverifikasi)","number"],["image_url","URL foto","url"]]},
 umkm:{title:"UMKM",fields:[["business_name","Nama usaha","text"],["category","Kategori","text"],["product_name","Produk","text"],["description","Deskripsi","textarea"],["address","Alamat","text"],["whatsapp","WhatsApp","text"],["latitude","Latitude (opsional)","number"],["longitude","Longitude (opsional)","number"],["image_url","URL foto","url"]]},
 articles:{title:"Berita & Artikel",fields:[["title","Judul","text"],["category","Kategori","text"],["excerpt","Ringkasan","textarea"],["body","Isi artikel","textarea"],["image_url","URL foto","url"],["published_at","Tanggal terbit","date"]]},
 programs:{title:"Program KKN",fields:[["title","Nama program","text"],["description","Deskripsi","textarea"],["activity_date","Tanggal kegiatan","date"],["image_url","URL foto","url"]]},
 gallery:{title:"Galeri",fields:[["caption","Keterangan foto","text"],["image_url","URL foto (unggah ke Supabase Storage)","url"]]}
};
let current="tourism",editing=null,sb;
export function initContentManager(client){
 sb=client;
 $("#adminTabs").addEventListener("click",e=>{
  const b=e.target.closest("button[data-table]");if(!b)return;
  current=b.dataset.table;$("#adminTabs").querySelectorAll("button").forEach(x=>x.classList.toggle("active",x===b));refresh();
 });
 $("#addBtn").onclick=()=>openEditor();
 $("#closeModal").onclick=$("#cancelModal").onclick=closeEditor;
 $("#editorModal").addEventListener("click",e=>{if(e.target.id==="editorModal")closeEditor();});
 $("#contentForm").addEventListener("submit",save);
 refresh();
}
async function refresh(){
 const meta=META[current];$("#tableTitle").textContent=meta.title;
 const {data,error}=await sb.from(current).select("*").order("updated_at",{ascending:false});
 const body=$("#contentRows");
 if(error){body.innerHTML=`<tr><td colspan="4">${escapeHTML(error.message)}</td></tr>`;return;}
 body.innerHTML=(data||[]).length?(data||[]).map(r=>{
  const name=r.name||r.business_name||r.title||r.village_name||r.caption||"Tanpa judul";
  return `<tr><td><strong>${escapeHTML(name)}</strong></td><td><span class="status ${r.status==="published"?"published":""}">${escapeHTML(r.status||"—")}</span></td><td>${formatDate(r.updated_at||r.created_at)}</td><td class="actions"><button data-edit="${r.id}">Edit</button><button data-toggle="${r.id}">${r.status==="published"?"Jadikan draf":"Terbitkan"}</button><button class="danger" data-delete="${r.id}">Hapus</button></td></tr>`;
 }).join(""):`<tr><td colspan="4">Belum ada data. Klik “Tambah konten”.</td></tr>`;
 body.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>edit(b.dataset.edit));
 body.querySelectorAll("[data-toggle]").forEach(b=>b.onclick=()=>toggle(b.dataset.toggle));
 body.querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>remove(b.dataset.delete));
}
function fieldHTML([key,label,type,options]){
 const wide=type==="textarea"?"span-2":"";
 let control=type==="textarea"?`<textarea id="f_${key}" rows="4"></textarea>`:
 type==="select"?`<select id="f_${key}">${options.map(o=>`<option value="${o}">${o}</option>`).join("")}</select>`:
 `<input id="f_${key}" type="${type}" ${type==="number"?'step="any"':""}>`;
 return `<label class="${wide}">${escapeHTML(label)}${control}</label>`;
}
function openEditor(row=null){
 editing=row;const meta=META[current];$("#formTitle").textContent=row?"Edit "+meta.title:"Tambah "+meta.title;
 $("#dynamicFields").innerHTML=meta.fields.map(fieldHTML).join("")+`<label>Status<select id="f_status"><option value="draft">Draf</option><option value="published">Terbitkan</option></select></label>`;
 meta.fields.forEach(([key,,type])=>{const el=$("#f_"+key);if(el&&row&&row[key]!=null)el.value=row[key];});
 if(row)$("#f_status").value=row.status||"draft";
 $("#saveMessage").textContent="";$("#editorModal").classList.remove("hidden");
}
async function edit(id){
 const {data,error}=await sb.from(current).select("*").eq("id",id).single();
 if(error){toast(error.message);return;}openEditor(data);
}
function closeEditor(){$("#editorModal").classList.add("hidden");editing=null;}
async function save(e){
 e.preventDefault();const payload={};
 META[current].fields.forEach(([key,,type])=>{
  const el=$("#f_"+key);if(!el)return;
  let value=el.value.trim();
  if(type==="number")value=value===""?null:Number(value);
  if(value!==""||type==="number")payload[key]=value;
 });
 if(current==="articles"&&!payload.published_at)payload.published_at=new Date().toISOString();
 payload.status=$("#f_status").value;
 const query=editing?sb.from(current).update(payload).eq("id",editing.id):sb.from(current).insert(payload);
 const {error}=await query;
 if(error){$("#saveMessage").textContent=error.message;return;}
 closeEditor();toast("Konten berhasil disimpan.");refresh();
}
async function toggle(id){
 const {data,error:readErr}=await sb.from(current).select("status").eq("id",id).single();
 if(readErr){toast(readErr.message);return;}
 const {error}=await sb.from(current).update({status:data.status==="published"?"draft":"published"}).eq("id",id);
 if(error)toast(error.message);else{toast("Status konten diperbarui.");refresh();}
}
async function remove(id){
 if(!confirm("Hapus konten ini secara permanen?"))return;
 const {error}=await sb.from(current).delete().eq("id",id);
 if(error)toast(error.message);else{toast("Konten dihapus.");refresh();}
}
