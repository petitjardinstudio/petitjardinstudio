// configuration de l'atlas des cépages
(()=>{const ACC={"Jacquère": ["Abondance", "Reblochon", "Raclette de Savoie"], "Roussanne": ["Beaufort"], "Altesse": ["Reblochon", "Chevrotin"], "Mondeuse": ["Tome des Bauges", "Persillé de Tignes"], "Gamay": ["Tomme de Savoie", "Saint-Nectaire", "Rigotte de la Croix-Rousse"], "Savagnin": ["Comté", "Mont d'Or"], "Chardonnay": ["Morbier", "Brillat-Savarin", "Époisses", "Soumaintrain", "Charolais", "Mâconnais", "Abbaye de Cîteaux"], "Gewurztraminer": ["Munster"], "Pinot Gris": ["Géromé"], "Pinot Noir": ["Brillat-Savarin", "Brie de Melun", "Abbaye de Cîteaux", "Ami du Chambertin"], "Aligoté": ["Époisses", "Bouton de culotte"], "Cabernet Franc": ["Sainte-Maure de Touraine"], "Chenin": ["Sainte-Maure de Touraine"], "Sauvignon Blanc": ["Selles-sur-Cher", "Valençay", "Pouligny-Saint-Pierre", "Crottin de Chavignol", "Chabichou du Poitou", "Cabécou du Périgord"], "Melon de Bourgogne": ["Curé nantais"], "Viognier": ["Rigotte de Condrieu"], "Vermentino (Rolle)": ["Brocciu"], "Niellucciu": ["Calenzana"], "Sciaccarellu": ["Venaco"], "Piquepoul": ["Pélardon"], "Tannat": ["Bethmale", "Ossau-Iraty", "Ardi-gasna"], "Sémillon": ["Roquefort", "Cabécou du Périgord"], "Côt (Malbec)": ["Rocamadour"], "Fer Servadou": ["Laguiole", "Bleu des Causses"]};
const img=g=>{const m=/<img src="([^"]+)" alt="Grappe de[^>]*>(?:(?!<\/figure>).)*<\/figure>/s.exec(liensPhotos(g.n));return m&&!m[0].includes("illustration")?m[1]:null};
const cache=new Map(),photo=g=>{if(!cache.has(g))cache.set(g,img(g));return cache.get(g)};
window.ATLAS={accords:x=>ACC[x.n]||[],cle:"carnet-cepages",items:G,nom:g=>g.n,groupe:g=>g.peau,photo,verbe:"cépages goûtés",bouton:"Goûté",
placer:b=>document.querySelector(".sub").after(b),
ouvrir:g=>document.querySelector("#list").onclick({target:{closest:()=>({dataset:{g:G.indexOf(g)}})}}),
lexique:[["Cépage","la variété de vigne dont vient le raisin"],["Assemblage","un vin fait de plusieurs cépages"],["Tanins","la sensation qui assèche la bouche, surtout dans les rouges"],["Acidité","ce qui fait saliver et donne de la fraîcheur"],["Corps","l'impression de poids en bouche, de léger à ample"],["Nez","les odeurs du vin dans le verre"],["Robe","la couleur et l'aspect du vin"],["Longueur","le temps que les arômes restent après avoir avalé"],["Élevage","le temps de repos avant la mise en bouteille, en cuve ou en fût"],["Effervescent","un vin à bulles"],["Moelleux","un vin nettement sucré"],["Terroir","le sol, le climat et les usages d'un lieu"],["AOP", "appellation d'origine protégée : zone, cépages et méthodes fixés par un cahier des charges"],["IGP", "indication géographique protégée : origine reconnue, règles plus souples que l'AOP"],["Vin de France", "vin sans indication géographique précise"],["Millésime", "l'année où le raisin a été récolté"],["Cuvée", "un vin précis d'un producteur, souvent issu d'une sélection"],["Domaine", "exploitation qui cultive ses vignes et fait son vin"],["Négociant", "maison qui achète raisins ou vins pour les élaborer et les vendre"],["Cru", "un terroir précis reconnu pour sa qualité ; le sens exact varie selon les régions"],["Vendanges", "la récolte du raisin"],["Vendanges tardives", "raisins cueillis très mûrs, pour un vin riche, souvent sucré"],["Fermentation", "les levures transforment le sucre du raisin en alcool"],["Fermentation malolactique", "seconde fermentation qui adoucit l'acidité"],["Macération", "le jus reste avec les peaux pour prendre couleur, arômes et tanins"],["Lies", "dépôt de levures ; un élevage sur lies apporte du gras"],["Chaptalisation", "ajout de sucre avant fermentation pour augmenter le degré d'alcool"],["Sulfites", "composés soufrés qui protègent le vin de l'oxydation et des microbes"],["Sec", "vin avec très peu ou pas de sucre"],["Liquoreux", "vin très sucré, plus riche qu'un moelleux"],["Brut", "effervescent peu sucré"],["Crémant", "effervescent d'appellation fait hors de Champagne, avec seconde fermentation en bouteille"],["Vin muté", "de l'alcool arrête la fermentation et garde du sucre (porto, Banyuls)"],["Vin orange", "vin blanc macéré avec les peaux"],["Rosé de saignée", "jus tiré d'une cuve de rouge après une courte macération"],["Vin jaune", "vin du Jura élevé des années sous un voile de levures"],["Vin nature", "vin fait avec le moins d'interventions et d'ajouts possible"],["Biodynamie", "agriculture biologique avec préparations et calendrier propres"],["Arômes primaires", "ceux du raisin : fruits, fleurs"],["Arômes secondaires", "ceux de la fermentation : banane, beurre, brioche"],["Arômes tertiaires", "ceux de l'âge : cuir, champignon, sous-bois"],["Bouquet", "l'ensemble des odeurs d'un vin, surtout évolué"],["Boisé", "marqué par le fût : vanille, grillé"],["Minéralité", "impression de pierre ou de craie ; le mot reste discuté"],["Charpenté", "vin puissant, avec des tanins bien présents"],["Rond", "souple, sans acidité ni tanins agressifs"],["Caudalie", "unité de longueur en bouche : une seconde de persistance"],["Larmes", "les traînées sur le verre, liées à l'alcool et au sucre"],["Carafer", "verser en carafe pour aérer un vin jeune"],["Décanter", "séparer un vieux vin de son dépôt en le versant doucement"],["Bouchonné", "défaut au goût de moisi ou de carton mouillé, souvent dû au bouchon"],["Oxydation", "effet de l'air : notes de pomme blette ou de noix"],["Apogée", "le moment où le vin est à son meilleur"],["Phylloxéra", "puceron qui a ravagé le vignoble au XIXe siècle"],["Porte-greffe", "pied de vigne résistant sur lequel on greffe le cépage"],["Sommelier", "spécialiste du service et du conseil des vins"],["Œnologue", "spécialiste diplômé de la fabrication du vin"]],
extra:g=>{let h="";
 const f=ACC[g.n];if(f)h+=`<h3>FROMAGES QUI VONT AVEC LES VINS DE CE CÉPAGE</h3><p>${f.join(", ")}</p><p><a style="color:var(--acc)" target="_blank" rel="noopener" href="https://claude.ai/artifact/MbSK9Gz5QmbeW1bvauQvf3">Ouvrir l'atlas des fromages</a></p>`;
 return h}};
})();
// Carnet, hasard, quiz, lexique et accords : partagé par les deux atlas.
(()=>{
const A=ATLAS,esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let carnet={};try{carnet=JSON.parse(localStorage.getItem(A.cle))||{}}catch(e){}
const garder=()=>{try{localStorage.setItem(A.cle,JSON.stringify(carnet))}catch(e){}barre()};
const fiche=document.querySelector("#d");
const st=document.createElement("style");
st.textContent=`#plusbarre{display:flex;gap:8px;overflow-x:auto;margin:0 0 12px;padding-bottom:4px;scrollbar-width:none}#plusbarre button{white-space:nowrap;flex:none}#plusbarre button,.pl{padding:10px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:inherit}
.pl[aria-pressed=true]{background:var(--acc);border-color:var(--acc);color:var(--bg)}
.carnet{border:1px solid var(--line);border-radius:14px;padding:10px;margin:14px 0}.carnet .l{display:flex;gap:6px;flex-wrap:wrap}.etoiles button{border:0;background:none;color:var(--acc);font-size:1.7rem;padding:2px 4px}
.carnet textarea,#outil textarea{width:100%;min-height:60px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:inherit;font:inherit;padding:8px}
#outil{width:min(480px,94vw);max-height:88vh;border:1px solid var(--line);border-radius:18px;background:var(--card);color:var(--ink);padding:18px}#outil::backdrop{background:#0009}
#outil h2{font:700 1.4rem Georgia,serif;margin:0 0 10px}#outil img{width:100%;height:230px;object-fit:contain;border-radius:12px;background:var(--bg)}
#outil .choix,#outil .item{display:block;width:100%;text-align:left;margin-top:8px}#outil .bon{background:#2e7d46;border-color:#2e7d46;color:#fff}#outil .faux{background:#a8323e;border-color:#a8323e;color:#fff}
#outil{width:100vw;max-width:520px;max-height:88vh;margin:auto auto 0;border-radius:22px 22px 0 0;border-bottom:0;box-sizing:border-box;padding-bottom:calc(24px + env(safe-area-inset-bottom));overflow-y:auto}#outil [data-o=fermer]{display:none}
.lex{margin:0;clear:both}.lex h3{margin:14px 0 6px;font:700 1rem Georgia,serif;color:var(--mute)}.lex [hidden]{display:none}#lexq{width:100%;box-sizing:border-box;font:inherit;font-size:16px;color:inherit;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:11px;clear:both}.lex div{background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin-bottom:8px}.lex dt{font-weight:700;color:var(--acc)}.lex dd{margin:4px 0 0;line-height:1.45}
.croix{position:sticky;top:0;z-index:3;float:right;width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:inherit;font-size:1.5rem;line-height:1;margin:-6px -8px 4px 8px;box-shadow:0 2px 8px #0004;cursor:pointer}
.lien{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}.lien .pl{padding:6px 12px;border-radius:99px;font-size:.9rem;text-decoration:none}`;
document.head.append(st);
const b=document.createElement("div");b.id="plusbarre";A.placer(b);
const o=document.createElement("dialog");o.id="outil";document.body.append(o);
const noms=()=>A.items.map(A.nom);
const trouver=n=>A.items.findIndex(x=>A.nom(x)===n);
function barre(){b.innerHTML=`<button data-o="hasard">🎲 Au hasard</button><button data-o="quiz">❓ Quiz photo</button><button data-o="lexique">📖 Lexique</button>`+(A.saison?`<button data-o="saison">🗓️ De saison</button>`:"")}
const montrer=h=>{o.innerHTML=h+`<button class="pl choix" data-o="fermer">Fermer</button>`;if(!o.open)o.showModal();o.scrollTop=0};
const ligne=(n,d)=>`<button class="pl item" data-voir="${esc(n)}"><b>${esc(n)}</b>${d?"<br><small>"+esc(d)+"</small>":""}</button>`;
let q=null;
const melange=l=>{for(let i=l.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[l[i],l[j]]=[l[j],l[i]]}return l};
function question(){if(q.k==8){montrer(`<h2>Quiz terminé</h2><p>Score : <b>${q.score} / 8</b></p><button class="pl choix" data-o="quiz">Rejouer</button>`);return}
 const x=q.liste[q.k],proches=melange(A.items.filter(y=>y!==x&&A.groupe(y)==A.groupe(x))),autres=melange(A.items.filter(y=>y!==x));
 const c=melange([x,...[...new Set([...proches,...autres])].slice(0,3)]);
 montrer(`<h2>Question ${q.k+1} / 8</h2><img src="${A.photo(x)}" alt="Photo à reconnaître">${c.map(y=>`<button class="pl choix" data-r="${y===x?1:0}">${esc(A.nom(y))}</button>`).join("")}<div id="suite"></div>`)}
const sansAccent=t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/œ/g,"oe");
function lexique(){const tri=[...A.lexique].sort((a,b)=>a[0].localeCompare(b[0],"fr"));let lettre="";
 montrer(`<h2 tabindex="-1" autofocus>Lexique</h2><input id="lexq" type="search" placeholder="Chercher parmi ${tri.length} mots" aria-label="Chercher un mot"><p id="lexvide" hidden>Aucun mot trouvé.</p><dl class="lex">${tri.map(([m,d])=>{const l=sansAccent(m)[0].toUpperCase(),t=l!=lettre?`<h3>${lettre=l}</h3>`:"";return`${t}<div data-m="${esc(sansAccent(m))}" data-d="${esc(sansAccent(d))}"><dt>${m}</dt><dd>${d.charAt(0).toUpperCase()+d.slice(1)}.</dd></div>`}).join("")}</dl>`);
 const champ=o.querySelector("#lexq"),boite=o.querySelector(".lex");
 champ.oninput=()=>{const t=sansAccent(champ.value.trim());let n=0;boite.querySelectorAll("div").forEach(x=>{const ok=x.dataset.m.includes(t)||t.length>2&&x.dataset.d.includes(t);x.hidden=!ok;n+=ok});boite.querySelectorAll("h3").forEach(h=>h.hidden=!!t);o.querySelector("#lexvide").hidden=!!n}}
function ouvrir(k){
 if(k=="fermer")return o.close();
 if(k=="hasard"){const L=A.items.filter(A.photo);return A.ouvrir(L[Math.random()*L.length|0])}
 if(k=="quiz"){q={k:0,score:0,liste:melange(A.items.filter(A.photo)).slice(0,8)};return question()}
 if(k=="lexique")return lexique();
 if(k=="saison"){const m=new Date().getMonth()+1,L=A.items.filter(x=>A.saison(x,m));return montrer(`<h2>De saison ce mois-ci</h2><p><small>${L.length} fromages dont la meilleure période comprend ce mois, hors ceux de toute l'année.</small></p>${L.map(x=>ligne(A.nom(x),x.r+" · "+x.sai)).join("")}`)}}
b.onclick=e=>{const t=e.target.closest("[data-o]");if(t)ouvrir(t.dataset.o)};
o.onclick=e=>{e.stopPropagation();if(e.target===o)return o.close();const t=e.target.closest("button");if(!t)return;const D=t.dataset;
 if(D.o)return ouvrir(D.o);
 if(D.voir){o.close();return A.ouvrir(A.items[trouver(D.voir)])}
 if(D.r!==undefined&&!o.querySelector("#suite").innerHTML){const ok=D.r=="1";if(ok)q.score++;t.classList.add(ok?"bon":"faux");o.querySelector('[data-r="1"]').classList.add("bon");
  o.querySelector("#suite").innerHTML=`<button class="pl choix" data-suivant="1" aria-pressed="true">Suivant</button>`}
 else if(D.suivant){q.k++;question()}};
// croix de fermeture toujours visible, sur les fiches et les fenêtres d'outils
const croix=d=>{const poser=()=>{if(d.firstElementChild&&!d.querySelector(".croix"))d.insertAdjacentHTML("afterbegin",'<button type="button" class="croix" aria-label="Fermer">×</button>')};
 new MutationObserver(poser).observe(d,{childList:true});d.addEventListener("click",e=>{if(e.target.closest(".croix")){e.stopPropagation();d.close()}},true)};
croix(fiche);croix(o);
// dans chaque fiche : carnet et liens
function completer(){const h=fiche.querySelector("h2"),f=fiche.querySelector(".close");if(!h||!f||fiche.querySelector(".carnet"))return;
 const n=h.textContent,x=A.items[trouver(n)];if(!x)return;
 const z=document.createElement("div");z.className="carnet";
 const dessin=()=>{const v=carnet[n]||{},d=A.degustations?A.degustations(n):[];z.innerHTML=`<div class="l"><button class="pl" data-c="g" aria-pressed="${!!(v.g||d.length)}"${d.length?" disabled":""}>✓ ${A.bouton}</button><button class="pl" data-c="f" aria-pressed="${!!v.f}">♥ Favori</button></div>${d.length?`<p style="margin-top:10px"><b>Mes dégustations (${d.length})</b></p>${d.map(y=>`<button class="pl" style="display:block;width:100%;text-align:left;margin-top:6px" data-fid="${y.id}">${esc([new Date(y.date+"T12:00").toLocaleDateString("fr-FR",{day:"numeric",month:"short",year:"numeric"}),y.note!=null?y.note+"/20":"",y.com].filter(Boolean).join(" · "))}</button>`).join("")}`:""}${A.noter?'<button class="pl" style="display:block;width:100%;margin-top:8px" data-noter="1">📝 Noter une dégustation</button>':""}${v.e||v.t?`<p style="margin-top:8px"><small>Ancienne note : ${"★".repeat(+v.e||0)} ${esc(v.t||"")}</small></p>`:""}`};
 dessin();
 z.onclick=e=>{e.stopPropagation();const t=e.target.closest("button");if(!t)return;
  if(t.dataset.noter){fiche.close();return A.noter(n)}
  if(t.dataset.fid){fiche.close();return A.ouvrirFiche(+t.dataset.fid)}
  const v=carnet[n]=carnet[n]||{};v[t.dataset.c]=v[t.dataset.c]?0:1;garder();dessin()};
 f.before(z);const extra=A.extra(x);if(extra)z.insertAdjacentHTML("beforebegin",extra)}
new MutationObserver(completer).observe(fiche,{childList:true});
fiche.addEventListener("click",e=>{const t=e.target.closest("[data-voir]");if(t){e.stopPropagation();A.ouvrir(A.items[trouver(t.dataset.voir)])}});
A.carnet=()=>carnet;
A.importer=c=>{for(const[n,v]of Object.entries(c||{}))if(trouver(n)>=0&&v&&typeof v=="object")carnet[n]={g:v.g?1:0,f:v.f?1:0,e:+v.e||0,t:String(v.t||""),...carnet[n]};garder()};
barre();
})();
