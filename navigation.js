import {$} from "./utils.js";
export function initNavigation(){
 const toggle=$("#menuToggle"), links=$("#navLinks");
 if(toggle && links){
  toggle.addEventListener("click",()=>{
   const open=links.classList.toggle("open");
   toggle.setAttribute("aria-expanded",String(open));
  });
  links.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
   links.classList.remove("open"); toggle.setAttribute("aria-expanded","false");
  }));
  document.addEventListener("keydown",e=>{
   if(e.key==="Escape"){links.classList.remove("open");toggle.setAttribute("aria-expanded","false");}
  });
 }
 const sections=[...document.querySelectorAll("main section[id]")];
 if("IntersectionObserver" in window){
  const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){
    const id=entry.target.id;
    links?.querySelectorAll("a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+id));
   }
  }),{rootMargin:"-35% 0px -55% 0px"});
  sections.forEach(s=>io.observe(s));
 }
 const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add("is-visible");reveal.unobserve(e.target);}
 }),{threshold:.08});
 document.querySelectorAll(".section-heading,.intro-grid,.stats,.directory-card,.story-card").forEach(el=>reveal.observe(el));
 const year=$("#year"); if(year) year.textContent=new Date().getFullYear();
}
