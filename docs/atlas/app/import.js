// Import des vins notés ailleurs (export Vivino ou CellarTracker). Tout se passe sur le téléphone.
(()=>{
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const plat=s=>String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
// appellations à cépage unique (sûr) : [mots, couleur ou "", cépage]
const SUR=[["chablis|meursault|puligny|chassagne montrachet|pouilly fuisse|saint veran|macon villages|petit chablis|corton charlemagne","Blanc","Chardonnay"],
["sancerre|menetou salon|pouilly fume|quincy|reuilly","Blanc","Sauvignon Blanc"],["sancerre|menetou salon|reuilly","Rouge","Pinot Noir"],
["beaujolais|morgon|fleurie|brouilly|moulin a vent|julienas|chiroubles|chenas|regnie|saint amour","Rouge","Gamay"],
["vouvray|savennieres|montlouis|quarts de chaume|bonnezeaux","","Chenin"],["chinon|bourgueil|saumur champigny|saint nicolas de bourgueil","Rouge","Cabernet Franc"],
["gevrey chambertin|nuits saint georges|pommard|volnay|chambolle musigny|vosne romanee|mercurey|givry|santenay|savigny les beaune","Rouge","Pinot Noir"],
["cornas","Rouge","Syrah"],["condrieu","Blanc","Viognier"],["barolo|barbaresco","Rouge","Nebbiolo"],["muscadet","Blanc","Melon de Bourgogne"],
["bourgogne|burgundy","Rouge","Pinot Noir"],["bourgogne|burgundy","Blanc","Chardonnay"]];
// appellations d'assemblage ou à part : proposé, à confirmer
const DOUTE=[["medoc|pauillac|margaux|saint julien|saint estephe|haut medoc","Rouge",["Cabernet Sauvignon","Merlot"]],["saint emilion|pomerol|fronsac|bordeaux","Rouge",["Merlot","Cabernet Franc"]],
["pessac leognan|graves","Rouge",["Cabernet Sauvignon","Merlot"]],["bordeaux|pessac leognan|graves|entre deux mers","Blanc",["Sauvignon Blanc","Sémillon"]],["sauternes|barsac|monbazillac","",["Sémillon","Sauvignon Blanc"]],
["cotes du rhone|chateauneuf du pape|gigondas|vacqueyras","Rouge",["Grenache noir","Syrah"]],["crozes hermitage|saint joseph|hermitage|cote rotie","Rouge",["Syrah"]],["cahors","Rouge",["Côt (Malbec)"]],["madiran","Rouge",["Tannat"]],
["rioja|ribera del duero","Rouge",["Tempranillo"]],["chianti|brunello di montalcino","Rouge",["Sangiovese"]],["alsace|champagne","",[]]];
const a=(mots,t)=>new RegExp("\\b("+mots+")\\b").test(t);
function lire(texte){const prem=texte.slice(0,texte.indexOf("\n")+1||texte.length),sep=["\t",";",","].sort((x,y)=>prem.split(y).length-prem.split(x).length)[0];
 const L=[];let l=[],c="",q=false;for(let i=0;i<texte.length;i++){const ch=texte[i];
  if(q){if(ch=='"'){if(texte[i+1]=='"'){c+='"';i++}else q=false}else c+=ch}else if(ch=='"'&&c=="")q=true;else if(ch==sep){l.push(c);c=""}else if(ch=="\n"){l.push(c.replace(/\r$/,""));L.push(l);l=[];c=""}else c+=ch}
 if(c||l.length){l.push(c.replace(/\r$/,""));L.push(l)}
 const t=(L.shift()||[]).map(plat);return L.filter(r=>r.some(Boolean)).map(r=>Object.fromEntries(t.map((k,i)=>[k,(r[i]||"").trim()])))}
const col=(o,...n)=>{for(const k of n)if(o[k])return o[k];return""};
function couleur(t){t=plat(t);return /\brose\b/.test(t)&&!/gris/.test(t)?"Rosé":/\b(red|rouge)\b/.test(t)?"Rouge":/\b(white|blanc)\b/.test(t)?"Blanc":""}
function date(s,us){let m=/(\d{4})-(\d\d)-(\d\d)/.exec(s);if(m)return m[0];m=/^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(s);if(!m)return"";let[,j,mo,an]=m;if(us)[j,mo]=[mo,j];if(+mo>12)[j,mo]=[mo,j];return an+"-"+mo.padStart(2,"0")+"-"+j.padStart(2,"0")}
function note(o){const nb=s=>parseFloat(String(s).replace(",","."));
 const v=nb(col(o,"your rating"));if(v>0&&v<=5)return Math.round(v*4);
 const c=nb(col(o,"myscore","my score","my rating","score"));if(c>=50&&c<=100)return Math.round((c-50)*.4);return null}
const id=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return 2e12+(h>>>0)};
const connu=n=>ATLAS.cepage(n)?.n;
function deduire(o,coul){
 const v=col(o,"varietal","mastervarietal","grape","cepage");
 if(v&&!/blend|assemblage|unknown/i.test(v)){const g=connu(v);if(g)return{sur:[g]}}
 const nom=plat([col(o,"wine name","wine"),col(o,"regional wine style")].join(" "));
 const dans=[["chardonnay","Chardonnay"],["sauvignon blanc","Sauvignon Blanc"],["cabernet sauvignon","Cabernet Sauvignon"],["cabernet franc","Cabernet Franc"],["merlot","Merlot"],["pinot noir","Pinot Noir"],["pinot gris|pinot grigio","Pinot Gris"],["pinot blanc","Pinot Blanc"],["syrah|shiraz","Syrah"],["gamay","Gamay"],["grenache|garnacha","Grenache noir"],["malbec","Côt (Malbec)"],["riesling","Riesling"],["gewurztraminer","Gewurztraminer"],["viognier","Viognier"],["chenin","Chenin"],["tempranillo","Tempranillo"],["sangiovese","Sangiovese"],["nebbiolo","Nebbiolo"],["tannat","Tannat"],["barbera","Barbera"],["primitivo|zinfandel","Primitivo"]].filter(([m])=>a(m,nom)).map(x=>connu(x[1])).filter(Boolean);
 if(dans.length)return{sur:dans};
 const lieu=plat([col(o,"appellation"),col(o,"region"),col(o,"regional wine style"),col(o,"wine name","wine")].join(" "));
 for(const[m,c,g]of SUR)if((!c||c==coul)&&a(m,lieu)&&connu(g))return{sur:[connu(g)]};
 for(const[m,c,l]of DOUTE)if((!c||c==coul)&&a(m,lieu))return{doute:l.map(connu).filter(Boolean)};
 return{}}
function vins(lignes){const vus=new Set(),r=[];let sansNote=0;
 lignes.forEach(o=>{const nomVin=col(o,"wine name","wine"),maison=col(o,"winery","producer");if(!nomVin)return;const n=note(o);if(n==null){sansNote++;return}
  const coul=couleur(col(o,"wine type","color","type"))||couleur(col(o,"regional wine style")),mil=col(o,"vintage").replace(/^(0|1001)$/,""),quand=date(col(o,"scan date","tastingdate","tasting date","date"),!!col(o,"tastingdate","tasting date"));
  const k=id([maison,nomVin,mil,quand,n].map(plat).join("|"));if(vus.has(k))return;vus.add(k);
  r.push({fiche:{id:k,date:quand||new Date().toISOString().slice(0,10),aromes:[],fam:[],couleur:coul||null,note:n,rNom:[maison&&!plat(nomVin).includes(plat(maison))?maison:"",nomVin].filter(Boolean).join(" "),rRegion:col(o,"appellation","region"),rMillesime:mil,com:col(o,"your review","personal note","tastingnote","tasting note","note")},...deduire(o,coul)})});
 return{r,sansNote}}
// Vivino livre un ZIP : on l'ouvre directement
async function dezip(buf){const v=new DataView(buf),u=new Uint8Array(buf);let e=buf.byteLength-22;while(e>=0&&v.getUint32(e,true)!=0x06054b50)e--;if(e<0)throw 0;
 let p=v.getUint32(e+16,true);const F=[];for(let i=0;i<v.getUint16(e+10,true);i++){const n=v.getUint16(p+28,true),nom=new TextDecoder().decode(u.subarray(p+46,p+46+n)),lh=v.getUint32(p+42,true);
  F.push({nom,m:v.getUint16(p+10,true),taille:v.getUint32(p+20,true),d:lh+30+v.getUint16(lh+26,true)+v.getUint16(lh+28,true)});p+=46+n+v.getUint16(p+30,true)+v.getUint16(p+32,true)}
 const f=F.find(x=>/full_wine_list\.csv$/i.test(x.nom))||F.find(x=>/cellar\.csv$/i.test(x.nom))||F.find(x=>/\.csv$/i.test(x.nom));if(!f)throw 0;let d=u.subarray(f.d,f.d+f.taille);
 if(f.m==8)d=new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());return d}
async function texte(file){let d=new Uint8Array(await file.arrayBuffer());if(d[0]==80&&d[1]==75)d=await dezip(d.buffer);
 try{return new TextDecoder("utf-8",{fatal:true}).decode(d)}catch(e){return new TextDecoder("windows-1252").decode(d)}}
function ouvrir(){document.querySelector("#iv")?.remove();
 const z=document.createElement("div");z.id="iv";z.setAttribute("role","dialog");z.setAttribute("aria-modal","true");z.setAttribute("aria-label","Importer mes vins");
 z.style.cssText="position:fixed;inset:0;z-index:40;overflow-y:auto;background:var(--bg);padding:20px 16px calc(24px + env(safe-area-inset-bottom))";
 const b="display:block;width:100%;min-height:46px;margin-top:10px;border-radius:99px;border:1px solid var(--line);font:600 .95rem system-ui,sans-serif;cursor:pointer;background:none;color:inherit;text-align:center;";
 const cadre=h=>{z.innerHTML=`<div style="max-width:520px;margin:auto">${h}<button type="button" data-x="1" style="${b}">Fermer</button></div>`;z.scrollTop=0};
 const debut=err=>cadre(`<h2>Importer mes vins</h2>${err?`<p role="alert"><b>${err}</b></p>`:""}<p>Ajoutez vos vins notés ailleurs : l'atlas en déduit ce que vous aimez.</p><p><b>Vivino</b> : sur le site vivino.com, Réglages, puis export de vos données. Vous recevez un fichier ZIP ou CSV.<br><b>CellarTracker</b> : sur le site, bouton Export, format CSV.</p><label style="${b}background:var(--acc);color:var(--bg);line-height:46px">Choisir le fichier<input type="file" accept=".csv,.zip,.txt,.tsv,text/csv,application/zip" hidden></label><p><small>Le fichier est lu sur votre téléphone, rien n'est envoyé. L'import ajoute des fiches et n'efface rien.</small></p>${(()=>{const d=ATLAS.dernierImport&&ATLAS.dernierImport();return d?`<button type="button" data-annule="1" style="${b}">Annuler le dernier import (${d.n} fiche${d.n>1?"s":""})</button>`:""})()}`);
 let V=[];
 function apercu(sansNote){const ok=V.filter(x=>x.sur),dt=V.filter(x=>x.doute?.length),rien=V.length-ok.length-dt.length;
  cadre(`<h2>${V.length} vin${V.length>1?"s":""} noté${V.length>1?"s":""} trouvé${V.length>1?"s":""}</h2><p>✅ ${ok.length} avec cépage reconnu<br>❓ ${dt.length} à confirmer<br>➖ ${rien} sans cépage (gardés dans le carnet)${sansNote?`<br><small>${sansNote} ligne${sansNote>1?"s":""} sans votre note, ignorée${sansNote>1?"s":""}.</small>`:""}</p>${dt.length?`<h3>À confirmer</h3><p><small>Vins d'assemblage ou variables : cochez les cépages présents. L'étiquette le dit parfois.</small></p>${dt.map(x=>`<fieldset style="border:1px solid var(--line);border-radius:12px;margin:0 0 8px"><legend style="padding:0 6px">${esc(x.fiche.rNom)} ${esc(x.fiche.rMillesime)}</legend>${x.doute.map(g=>`<label style="display:flex;gap:10px;align-items:center;min-height:44px"><input type="checkbox" data-v="${x.fiche.id}" value="${esc(g)}" style="width:22px;height:22px">${esc(g=="Niellucciu"?"Niellucciu (le sangiovese)":g)}</label>`).join("")}</fieldset>`).join("")}`:""}${(()=>{const a=ATLAS.apercuFiches(V.map(x=>x.fiche));return`<p><b>🆕 ${a.n} nouvelle${a.n>1?"s":""} fiche${a.n>1?"s":""}</b><br>♻️ ${a.deja} déjà dans votre carnet, ignorée${a.deja>1?"s":""}<br><small>Aucune fiche existante n'est modifiée ni effacée.</small></p>`})()}<p><small>Vos notes sont converties sur 20, de façon approximative.</small></p><button type="button" data-ok="1" style="${b}background:var(--acc);color:var(--bg)">Importer</button>`)}
 z.onchange=async e=>{const f=e.target.files?.[0];if(!f)return;try{const{r,sansNote}=vins(lire(await texte(f)));if(!r.length)return debut(sansNote?"Aucun vin avec votre note dans ce fichier.":"Ce fichier n'est pas un export reconnu.");V=r;apercu(sansNote)}catch(x){debut("Impossible de lire ce fichier.")}};
 z.onclick=e=>{const t=e.target.closest("button");if(!t)return;if(t.dataset.x){z.remove();return}
  if(t.dataset.annule){if(!t.dataset.sur){t.dataset.sur=1;t.textContent="Touchez encore pour annuler l'import";return}const n=ATLAS.annulerImport();cadre(`<h2>Import annulé</h2><p>${n} fiche${n>1?"s":""} retirée${n>1?"s":""}. Vos autres fiches n'ont pas bougé.</p>`);return}
  if(t.dataset.ok){const l=V.map(x=>{const c=x.sur||[...z.querySelectorAll(`input[data-v="${x.fiche.id}"]:checked`)].map(i=>i.value),g=c.length&&G.find(y=>y.n==c[0]);const f={...x.fiche,rCepage:c.join(", ")};if(!f.couleur&&g)f.couleur=/rouge/.test(String(g.vins))?"Rouge":"Blanc";return f});
   const n=ATLAS.ajouterFiches(l);cadre(`<h2>${n} fiche${n>1?"s":""} ajoutée${n>1?"s":""}</h2><p>${l.length-n?`${l.length-n} déjà présente${l.length-n>1?"s":""}. `:""}Voyez l'onglet « Mes goûts ».</p>${n?`<button type="button" data-annule="1" style="${b}">Annuler cet import</button>`:""}`)}};
 debut();document.body.append(z)}
document.addEventListener("click",e=>{if(e.target.closest("[data-vins]"))ouvrir()});
})();
