export function renderMap(rows=[]){
 const el=document.getElementById("potentialMap");if(!el||!window.L)return;
 if(el.dataset.ready)return;el.dataset.ready="1";
 const valid=rows.filter(r=>Number.isFinite(Number(r.latitude))&&Number.isFinite(Number(r.longitude)));
 const center=valid.length?[Number(valid[0].latitude),Number(valid[0].longitude)]:[-8.2,111.1];
 const map=L.map(el).setView(center,valid.length?12:9);
 L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
 valid.forEach(r=>L.marker([Number(r.latitude),Number(r.longitude)]).addTo(map).bindPopup(`<strong>${String(r.name).replace(/[<>&"]/g,"")}</strong>`));
 if(valid.length>1)map.fitBounds(valid.map(r=>[Number(r.latitude),Number(r.longitude)]),{padding:[30,30]});
}
