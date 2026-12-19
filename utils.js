export const $ = (selector, root=document) => root.querySelector(selector);
export const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
  "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
}[ch]));
export const formatDate = value => {
  if (!value) return "—";
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? "—" : d.toLocaleDateString("id-ID",{day:"2-digit",month:"short",year:"numeric"});
};
export function toast(message) {
  const el=$("#toast");
  if (!el) return;
  el.textContent=message; el.classList.add("show");
  clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove("show"),3200);
}
export function empty(message, dark=false) {
  return `<div class="empty-card${dark?" dark-empty":""}">${escapeHTML(message)}</div>`;
}
export function cardImage(url, alt="") {
  return url ? `<img src="${escapeHTML(url)}" alt="${escapeHTML(alt)}" loading="lazy">`
             : `<div class="card-no-image">Sendang Explore</div>`;
}
export function setText(selector, value) {
  const el=$(selector); if(el) el.textContent=value ?? "";
}
