// Mode « monde » : ouvert à la demande, la France reste la vue de départ.
const PAYS=[
// nom, continent, longitude, latitude, [cépage, nom dans l'atlas français ou "", note]
["Argentine","Amériques",-68.8,-32.9,[["Malbec","Côt (Malbec)","Le cépage emblématique du pays, surtout à Mendoza. En France : le Côt de Cahors."],["Torrontés","","Blanc très parfumé, floral, typique de Salta."],["Bonarda","","Rouge fruité très planté, distinct de la Bonarda italienne."]]],
["Chili","Amériques",-71,-34.5,[["Carmenère","Carmenère","Venu de Bordeaux, longtemps confondu avec le Merlot."],["Cabernet Sauvignon","Cabernet Sauvignon","Le grand rouge du pays, notamment dans le Maipo."],["País","","Cépage ancien apporté par les Espagnols."]]],
["États-Unis","Amériques",-122,38.5,[["Zinfandel","Primitivo","Spécialité de Californie, identique au Primitivo italien."],["Cabernet Sauvignon","Cabernet Sauvignon","Vedette de la Napa Valley."],["Chardonnay","Chardonnay","Très cultivé en Californie."]]],
["Uruguay","Amériques",-56,-34.5,[["Tannat","Tannat","Originaire du Sud-Ouest français, devenu l'emblème du pays."]]],
["Italie","Europe",11.3,43.5,[["Sangiovese","","Le cépage du Chianti ; proche du Niellucciu corse."],["Nebbiolo","Nebbiolo","Barolo et Barbaresco, dans le Piémont."],["Glera","Glera","Le raisin du Prosecco."]]],
["Espagne","Europe",-3,41.5,[["Tempranillo","Tempranillo","Base des vins de Rioja et de Ribera del Duero."],["Airén","Airen","Blanc très planté dans la Mancha."],["Albariño","Alvarinho","Blanc vif de Galice."]]],
["Portugal","Europe",-8,40,[["Touriga Nacional","Touriga nacional","Rouge phare du Douro, présent dans le porto."],["Alvarinho","Alvarinho","Blanc du Vinho Verde."]]],
["Allemagne","Europe",8,50,[["Riesling","Riesling","Le grand blanc allemand, notamment en Moselle."],["Spätburgunder","Pinot Noir","Nom allemand du Pinot Noir."]]],
["Autriche","Europe",16,48.3,[["Grüner Veltliner","","Blanc poivré, le plus planté du pays."],["Zweigelt","","Rouge fruité né en Autriche."]]],
["Hongrie","Europe",21.3,48.2,[["Furmint","Furmint","Le cépage du Tokaji."]]],
["Grèce","Europe",22.5,38,[["Assyrtiko","Assyrtiko","Blanc minéral de Santorin."],["Agiorgitiko","Agiorgitiko","Rouge de Némée."],["Xinomavro","Xinomavro","Rouge tannique de Naoussa."]]],
["Géorgie","Asie",45,41.8,[["Saperavi","Saperavi","Rouge à chair colorée, vinifié parfois en jarres (qvevri)."],["Rkatsiteli","Rkatsiteli","Blanc ancien, utilisé pour les vins orange."]]],
["Japon","Asie",138.6,35.7,[["Koshu","","Blanc léger à peau rose, typique de Yamanashi."]]],
["Afrique du Sud","Afrique",19,-33.8,[["Pinotage","Pinotage","Croisement local de Pinot Noir et de Cinsault."],["Chenin","Chenin","Appelé aussi Steen."]]],
["Australie","Océanie",139,-34.5,[["Shiraz","Syrah","Nom australien de la Syrah, célèbre en Barossa."],["Sémillon","Sémillon","Blanc de garde de la Hunter Valley."]]],
["Nouvelle-Zélande","Océanie",173.9,-41.5,[["Sauvignon Blanc","Sauvignon Blanc","La signature de Marlborough."],["Pinot Noir","Pinot Noir","Réputé en Central Otago."]]]];
(()=>{
const XY=(lon,lat)=>[(lon+180),(78-lat)];
const TERRES=[[[-165,65],[-140,70],[-95,72],[-60,55],[-75,40],[-81,25],[-97,26],[-90,15],[-80,8],[-105,20],[-125,40],[-135,58]],[[-80,8],[-50,0],[-35,-7],[-48,-28],[-68,-55],[-75,-45],[-70,-18],[-81,-5]],[[-10,36],[-9,43],[-2,48],[8,58],[20,70],[60,70],[40,48],[28,40],[15,38],[3,43]],[[-17,15],[-6,35],[10,37],[32,31],[51,11],[40,-15],[20,-35],[12,-17],[8,4],[-8,5]],[[28,40],[40,48],[60,70],[180,68],[140,50],[122,30],[105,10],[80,8],[68,24],[50,28],[35,30]],[[114,-22],[131,-12],[142,-11],[153,-28],[146,-39],[131,-32],[115,-34]],[[167,-46],[174,-41],[178,-38],[173,-35],[175,-40]],[[130,32],[141,36],[143,43],[136,36]]];
const st=document.createElement("style");
st.textContent="#bmonde{width:100%;padding:12px;border-radius:99px;border:1px solid var(--acc);background:var(--card);color:var(--acc);margin:0 0 12px}#monde svg{width:100%;display:block}#monde svg{background:radial-gradient(circle,#f4f8f9,#dbe8ee);border-radius:16px}#monde .t{fill:#e9ded3;stroke:#fff;stroke-width:.35;stroke-linejoin:round}#monde .t.v{fill:#d9a7ad;cursor:pointer}#monde .t.on{fill:#7b1e3a}@media(prefers-color-scheme:dark){#monde svg{background:#15232b}#monde .t{fill:#3a2f33;stroke:#181114}#monde .t.v{fill:#7c4a56}#monde .t.on{fill:#e0798f}}#monde .pt{cursor:pointer}#monde .pt circle{fill:var(--acc)}#monde .pt.on circle{stroke:var(--ink);stroke-width:2}#monde h3{margin:14px 0 6px;font-size:.8rem;color:var(--acc)}#monde .r{display:block;width:100%;text-align:left;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px;margin-bottom:8px}#monde .rail{display:flex;gap:6px;overflow-x:auto;padding:8px 0 0;scrollbar-width:none}#monde .rail .chip{white-space:nowrap;flex:none}#monde .conts .chip{font-size:.85rem;padding:6px 12px}#monde .nompays{font:700 1.3rem Georgia,serif;margin:12px 0 8px}#monde .nompays small{font:400 .85rem system-ui,sans-serif;color:var(--mute)}#monde .r{display:flex;gap:12px;align-items:center}#monde .r img,#monde .r .sans{width:58px;height:58px;border-radius:10px;object-fit:cover;flex:none;background:var(--land);display:grid;place-items:center;font-size:1.4rem}#monde .r small{display:block;color:var(--mute)}";
document.head.append(st);
const b=document.createElement("button");b.id="bmonde";document.querySelector(".sub").after(b);
const m=document.createElement("div");m.id="monde";b.after(m);
let actif=false,pays="Argentine";
function dessiner(){
 const ALIAS={"République populaire de Chine":"Chine","Royaume-Uni":"Angleterre"};
 const connus=new Set(PAYS.map(p=>p[0]));
 const svg=`<svg viewBox="0 0 360 140" role="img" aria-label="Carte du monde des pays viticoles">${PAYSGEO.map(([n,r])=>{n=ALIAS[n]||n;return `<polygon class="t${connus.has(n)?" v":""}${n==pays?" on":""}"${connus.has(n)?` data-p="${n}"`:""} points="${r.map(p=>XY(...p).join()).join(" ")}"/>`}).join("")}${PAYS.map(p=>{const[x,y]=XY(p[2],p[3]);return `<g class="pt${p[0]==pays?" on":""}" data-p="${p[0]}"><circle cx="${x}" cy="${y}" r="3.5"/><title>${p[0]}</title></g>`}).join("")}</svg>`;
 const p=PAYS.find(x=>x[0]==pays),cont=p[1];
 const rail=(cl,l)=>`<div class="rail ${cl}">${l}</div>`;
 const vignette=n=>{const g=n&&G.find(g=>g.n==n);const x=g&&/<img src="([^"]+)"/.exec(liensPhotos(g.n));return x?`<img src="${x[1]}" alt="" loading="lazy">`:'<span class="sans">🍇</span>'};
 m.innerHTML=svg+`<div id="choix"><label>Continent<select data-sel="cont">${[...new Set(PAYS.map(p=>p[1]))].map(c=>`<option${c==cont?" selected":""}>${c}</option>`).join("")}</select></label><label>Pays<select data-sel="pays">${PAYS.filter(x=>x[1]==cont).map(x=>`<option${x[0]==pays?" selected":""}>${x[0]}</option>`).join("")}</select></label></div>`+`<h2 class="nompays">${p[0]} <small>${p[4].length} cépages</small></h2>`+p[4].map((c,i)=>`<button class="r" data-i="${i}">${vignette(c[1])}<span><b>${c[0]}</b><small>${c[2]}</small></span></button>`).join("");}
function afficher(){
 ["#q","#colors","#map","#count","#list"].forEach(s=>document.querySelector(s).style.display=actif?"none":"");
 m.style.display=actif?"":"none";b.textContent=actif?"← Revenir à la France":"🌍 Explorer le monde";if(actif){dessiner();setTimeout(()=>document.querySelector("#t-carte")?.scrollIntoView(),0)}}
b.onclick=()=>{actif=!actif;afficher()};
document.head.insertAdjacentHTML("beforeend",`<style>#choix{display:flex;gap:10px;margin:10px 0}#choix label{flex:1;min-width:0;font:700 .75rem system-ui,sans-serif;text-transform:uppercase;opacity:.95}#choix select{display:block;width:100%;min-height:46px;margin-top:4px;padding:0 10px;border-radius:12px;border:1px solid currentColor;background:transparent;color:inherit;font:600 1rem system-ui,sans-serif}#choix option{background:Canvas;color:CanvasText}</style>`);
m.onchange=e=>{const k=e.target.dataset.sel;if(!k)return;pays=k=="cont"?PAYS.find(x=>x[1]==e.target.value)[0]:e.target.value;dessiner()};
m.onclick=e=>{const k=e.target.closest("[data-cont]");if(k){pays=PAYS.find(x=>x[1]==k.dataset.cont)[0];dessiner();return}
 const d=e.target.closest("[data-p]");if(d){pays=d.dataset.p;dessiner();return}
 const r=e.target.closest("[data-i]");if(!r)return;const c=PAYS.find(x=>x[0]==pays)[4][r.dataset.i];
 const i=G.findIndex(g=>g.n==c[1]);
 if(i>=0){document.querySelector("#list").onclick({target:{closest:()=>({dataset:{g:i}})}});
  document.querySelector("#d h2").insertAdjacentHTML("afterend",`<p style="margin:4px 0 8px"><b>${pays} :</b> ${c[2]}</p>`)}
 else{const d=document.querySelector("#d");d.innerHTML=`<h2>${c[0]}</h2><p><b>${pays} :</b> ${c[2]}</p><p style="color:var(--mute);margin-top:10px">Pas de fiche détaillée ni de photo pour ce cépage.</p><button class="close">Fermer</button>`;d.showModal()}};
afficher();
})();
