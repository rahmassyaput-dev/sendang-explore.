import {requireSupabase} from "../supabase.js";
import {initAuth} from "./auth.js";
import {initDashboard} from "./dashboard.js";
import {initContentManager} from "./content-manager.js";
try{
 const sb=requireSupabase();
 initAuth(sb,()=>{initDashboard(sb);initContentManager(sb);});
}catch(err){
 const msg=document.querySelector("#loginMessage");
 if(msg)msg.textContent=err.message;
}
