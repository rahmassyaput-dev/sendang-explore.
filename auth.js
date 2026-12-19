import {$} from "../utils.js";
export function initAuth(sb,onLogin){
 const form=$("#loginForm"),out=$("#logoutBtn");
 sb.auth.getSession().then(({data})=>{if(data.session)onLogin(data.session);});
 form?.addEventListener("submit",async e=>{
  e.preventDefault();const msg=$("#loginMessage");msg.textContent="Memeriksa akun…";
  const {data,error}=await sb.auth.signInWithPassword({email:$("#email").value.trim(),password:$("#password").value});
  if(error){msg.textContent=error.message;return;}
  onLogin(data.session);
 });
 out?.addEventListener("click",async()=>{await sb.auth.signOut();location.reload();});
}
