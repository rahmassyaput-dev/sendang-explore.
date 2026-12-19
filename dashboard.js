import {$} from "../utils.js";
const tables=["profiles","categories","tourism","umkm","articles","programs","gallery"];
export async function initDashboard(sb){
 const {data:{user}}=await sb.auth.getUser();
 const {data:allowed,error}=await sb.rpc("is_sendang_admin");
 if(error||!allowed){await sb.auth.signOut();$("#loginMessage").textContent="Akun ini belum memiliki hak akses admin.";return;}
 $("#loginPanel").classList.add("hidden");$("#dashboard").classList.remove("hidden");
 $("#adminEmail").textContent=user?.email||"Admin";
 const stats=$("#dashboardStats");
 const counts=await Promise.all(tables.map(t=>sb.from(t).select("id",{count:"exact",head:true})));
 stats.innerHTML=tables.map((t,i)=>`<div><strong>${counts[i].count??0}</strong><span>${({profiles:"Profil",categories:"Kategori",tourism:"Wisata",umkm:"UMKM",articles:"Artikel",programs:"Program",gallery:"Galeri"})[t]}</span></div>`).join("");
}
