// Onglet « Ma fiche » des fromages : je déguste, je prédis, je découvre l'étiquette, et je suis mes dégustations. Les fiches restent sur ce téléphone.
(()=>{
const bas=document.querySelector("#bas");if(!bas||typeof F=="undefined"||typeof ATLAS=="undefined")return;
const CLE="fromages-fiches",BR="fromages-fiche-brouillon";
const lire=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
let memoireOk=true;const ecrire=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){memoireOk=false}};
let fiches=lire(CLE,[]),f=lire(BR,null),vue="liste",voir=null;
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const plat=s=>String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/œ/g,"oe").replace(/æ/g,"ae").replace(/[^a-z0-9]+/g," ").trim();
const fromage=t=>{const k=plat(t);return k?F.find(x=>plat(x.n)==k)||F.find(x=>((typeof AUTRES_NOMS!="undefined"&&AUTRES_NOMS[x.n])||[]).some(a=>plat(a)==k)):null};
const LAITS={V:"Vache",C:"Chèvre",B:"Brebis",U:"Bufflonne",M:"Mélange"};
const FAMS={F:"Frais",FL:"Croûte fleurie",LA:"Croûte lavée",NC:"Pressée non cuite",PC:"Pressée cuite",PE:"Persillé",CH:"Chèvre affiné",FI:"Pâte filée",FO:"Fondu ou fermenté"};
const EXEMPLES={"Lacté":"lait tiède, yaourt, crème","Beurre":"beurre frais ou fondu","Noisette":"noisette, noix grillée","Fruité":"pomme, ananas mûr","Herbacé":"foin, herbe coupée","Animal":"étable, cuir","Sous-bois":"champignon, cave humide","Fumé":"feu de bois, jambon fumé","Caramel":"caramel au lait","Acidulé":"citron, fromage blanc"};
const AROMES={"Lacté":"l","Beurre":"b","Noisette":"n","Fruité":"f","Herbacé":"h","Animal":"a","Sous-bois":"s","Fumé":"u","Caramel":"c","Acidulé":"v"};
const FORCES=["Très doux","Doux","Moyen","Corsé","Très fort"];
const PASTILLE={"Blanc":"#fbfaf4","Ivoire":"#f3ead0","Jaune paille":"#ead68a","Jaune soutenu":"#e3b53c","Orangé":"#d9822b","Rouge brique":"#a4492a","Brun":"#7a5230","Gris":"#a9a79c","Cendré":"#4a4a46","Blanc pur":"#fffefa"};
let guess=lire("atlas-fiche-guess",false);
const st=document.createElement("style");
st.textContent=`#bas{grid-template-columns:repeat(6,1fr)!important}body.fd{overflow:hidden}body.fd #pastille,body.fd #haut{display:none!important}
#fd{position:fixed;inset:0;z-index:18;overflow-y:auto;background:var(--bg);padding:16px 16px calc(100px + env(safe-area-inset-bottom))}#fd[hidden]{display:none}#fd>div{max-width:520px;margin:auto}
#fd h2{font:700 1.5rem Georgia,serif;margin:4px 0 8px}#fd h3{font:700 1.15rem Georgia,serif;margin:22px 0 6px;border-top:3px solid var(--line);padding-top:12px}
#fd button{font:inherit;color:inherit;cursor:pointer}#fd .l{display:block;font-size:.75rem;font-weight:700;text-transform:uppercase;color:var(--mute);margin:12px 0 4px}
#fd .ch{display:flex;flex-wrap:wrap;gap:6px}#fd .ch button{padding:9px 13px;border-radius:99px;border:1px solid var(--line);background:var(--card)}#fd .ch button[aria-pressed=true],#fd .gros{background:var(--acc);border-color:var(--acc);color:var(--bg)}
#fd input,#fd textarea{width:100%;font:inherit;font-size:16px;color:inherit;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:11px}#fd input[type=range]{padding:0;border:0;accent-color:var(--acc)}
#fd .gros{display:block;width:100%;padding:14px;border-radius:99px;border:0;font-weight:700;margin:14px 0 0}#fd .lien{border:0;background:none;color:var(--acc);text-decoration:underline;padding:10px 0;margin-right:14px}
#fd .item{display:block;width:100%;text-align:left;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px;margin-bottom:8px}#fd small{color:var(--mute)}#fd .item[hidden]{display:none}
#fd .carte{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 16px;margin-bottom:10px}#fd .carte p{margin:6px 0}#fd .ch button i{display:inline-block;width:16px;height:16px;border-radius:50%;margin-right:6px;vertical-align:-3px;border:1px solid #0003}
#fd-guess{position:sticky;top:-16px;z-index:2;background:var(--bg);margin:8px -16px 0;padding:6px 16px;border-bottom:1px solid var(--line)}#fd-guess nav{display:flex;gap:4px}#fd-guess nav button{flex:1;padding:9px 2px;border-radius:10px;border:1px solid var(--line);background:var(--card);font-size:.85rem}#fd-guess>button{width:100%;border:0;background:none;color:var(--acc);font-weight:700;padding:8px 0 2px}#fd h3{scroll-margin-top:96px}#fd .ph{display:block;width:100%;max-height:240px;object-fit:cover;border-radius:14px;margin:10px 0}#fd .vg{float:right;width:56px;height:56px;object-fit:cover;border-radius:10px;margin-left:8px}#fd .pj{display:block;text-align:center;padding:12px;margin-top:12px;border:1px dashed var(--line);border-radius:14px;background:var(--card);cursor:pointer}#fd .nt{display:flex;gap:10px;align-items:center}#fd .nt input{flex:1}#fd .nt button{width:44px;height:44px;flex:none;border-radius:50%;border:1px solid var(--line);background:var(--card);font-size:1.3rem}#fd-guess div{display:flex;flex-wrap:wrap;gap:4px 14px;padding-bottom:8px}#fd-guess small{flex-basis:100%}#fd .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center;margin-top:12px}#fd .stats div{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:8px}#fd .stats b{display:block;font-size:1.4rem}`;
document.head.append(st);
const bouton=document.createElement("button");bouton.dataset.q="f";bouton.innerHTML="<span>📒</span>Carnet";bas.insertBefore(bouton,bas.querySelector("[data-q]")||bas.lastElementChild);
const z=document.createElement("section");z.id="fd";z.hidden=true;document.body.append(z);
const jour=d=>{const t=new Date(d+"T12:00");return isNaN(t)?esc(d):t.toLocaleDateString("fr-FR",{day:"numeric",month:"short",year:"numeric"})};
const vide=x=>Object.entries(x).every(([k,v])=>k=="id"||k=="date"||v==null||v===""||Array.isArray(v)&&!v.length);
let message="";
const sur=(b,t)=>{if(b.dataset.sur)return true;const avant=b.textContent;b.dataset.sur=1;b.textContent=t;setTimeout(()=>{delete b.dataset.sur;b.textContent=avant},4000);return false};
const neuve=()=>({id:Date.now(),date:new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10),aromes:[]});
const chips=(k,opts,multi)=>`<div class="ch">${opts.map(o=>{const on=multi?(f[k]||[]).includes(o):f[k]==o;return`<button type="button" data-fk="${k}" data-v="${esc(o)}"${multi?' data-m="1"':""} aria-pressed="${on}">${(k=="croute_c"||k=="pate_c")&&PASTILLE[o]?`<i style="background:${PASTILLE[o]}"></i>`:""}${esc(o)}</button>`}).join("")}</div>`;
const champ=(k,l,type="text",extra="")=>`<label class="l" for="fd-${k}">${l}</label><input id="fd-${k}" data-c="${k}" type="${type}" value="${esc((vue=="reponse"?voir:f)[k])}" ${extra}>`;
const zone=(k,l,ph)=>`<label class="l" for="fd-${k}">${l}</label><textarea id="fd-${k}" data-c="${k}" rows="3" placeholder="${ph}">${esc(f[k])}</textarea>`;
const L=(t,h)=>`<span class="l">${t}</span>${h}`;
const C=(k,t,opts)=>L(t,chips(k,opts));
const liste_noms=()=>`<datalist id="fd-noms">${F.map(x=>`<option value="${esc(x.n)}">`).join("")}</datalist>`;
const fabricant=()=>champ("rMarque","Producteur ou fromagerie (si vous le savez)","text",'list="fd-fab"')+`<datalist id="fd-fab">${[...new Set([...fiches.map(x=>x.rMarque).filter(Boolean),...Object.values(PRODUCTEURS).flat().map(p=>p[0])])].map(n=>`<option value="${esc(n)}">`).join("")}</datalist>`;
const listesCtx=()=>["occasion","achat"].map(k=>`<datalist id="fd-${k=="occasion"?"occ":"ach"}">${[...new Set(fiches.map(x=>x[k]).filter(Boolean))].slice(0,30).map(n=>`<option value="${esc(n)}">`).join("")}</datalist>`).join("");
function formulaire(){
 if(express)return`<button class="lien" data-a="liste">‹ Mes dégustations</button><h2>Je suis en train de goûter</h2>${modes()}
 ${champ("rNom","Fromage (si vous le connaissez)","text",'list="fd-noms"')}${liste_noms()}${fabricant()}${photo(f)}${note(f)}${zone("com","Commentaire","En deux mots…")}${C("racheter","Je le rachèterais",["Oui","Peut-être","Non"])}
 <button class="gros" data-a="finir">Terminer et voir la réponse</button>`;
 return`<button class="lien" data-a="liste">‹ Mes dégustations</button><h2>Je suis en train de goûter</h2><small>Tout est facultatif. La fiche se garde au fur et à mesure.</small>${f.rNom?`<p class="carte">Fromage connu : <b>${esc(f.rNom)}</b></p>`:""}
 ${modes()}<div id="fd-guess">${blocGuess()}</div>
 ${champ("date","Date","date")}${champ("lieu","Où, avec qui")}${champ("occasion","Occasion (anniversaire, repas…)","text",'list="fd-occ" autocomplete="off"')}${champ("achat","Acheté où","text",'list="fd-ach" autocomplete="off"')}${champ("offert","Offert par","text",'autocomplete="off"')}${listesCtx()}${fabricant()}${photo(f)}
 <h3 id="s-vue">👁 La vue</h3>${C("croute","Type de croûte",["Sans croûte","Fleurie (duvet blanc)","Lavée","Naturelle","Cire ou enrobage"])}${f.croute=="Sans croûte"?"":C("croute_c","Couleur de la croûte",["Blanc","Ivoire","Jaune paille","Orangé","Rouge brique","Brun","Gris","Cendré"])}${C("pate_c","Couleur de la pâte",["Blanc pur","Ivoire","Jaune paille","Jaune soutenu","Orangé"])}${C("trous","Ouvertures",["Pâte lisse","Petites ouvertures","Grands trous"])}${C("veines","Veines bleues ou vertes",["Aucune","Quelques-unes","Nombreuses"])}${C("cristaux","Cristaux",["Aucun","Quelques-uns","Nombreux"])}
 <h3 id="s-toucher">✋ Le toucher</h3>${C("texture","Texture de la pâte",["Fraîche","Coulante","Crémeuse","Souple","Élastique","Friable","Ferme","Dure"])}
 <h3 id="s-nez">👃 L'odeur</h3>${C("intNez","Intensité",["Discrète","Légère","Nette","Forte","Très forte"])}${L("Arômes",chips("aromes",Object.keys(AROMES),true))}<details style="margin:8px 0"><summary style="min-height:44px;line-height:44px;cursor:pointer">❓ Aide : à quoi ça ressemble ?</summary><p><small>${Object.entries(EXEMPLES).map(([n,e])=>`<b>${n}</b> : ${e}`).join("<br>")}</small></p></details>${zone("nez","Mes mots","Ce que je sens…")}
 <h3 id="s-bouche">👄 Le goût</h3>${C("force","Force",FORCES)}${C("sel","Sel",["Peu salé","Équilibré","Très salé"])}${C("acidite","Acidité",["Faible","Moyenne","Vive"])}${C("amer","Amertume",["Aucune","Légère","Marquée"])}${C("piquant","Piquant",["Aucun","Léger","Marqué"])}${C("enbouche","En bouche",["Fondant","Crémeux","Granuleux","Collant","Sec"])}${C("longueur","Longueur",["Courte","Moyenne","Longue"])}${zone("bouche","Mes mots","Ce que je goûte…")}
 <h3 id="s-note">💬 Commentaires et note</h3>${zone("com","Commentaires","Ce que j'en pense, avec quoi je le mangerais…")}
 ${note(f)}
 ${C("racheter","Je le rachèterais",["Oui","Peut-être","Non"])}
 <h3>🔮 Mes prévisions</h3>${champ("pNom","Fromage","text",'list="fd-noms"')}${C("pLait","Lait",Object.values(LAITS))}${champ("pRegion","Région ou pays")}${champ("pPrix","Prix au kilo (€)","number",'inputmode="decimal"')}${liste_noms()}
 <button class="gros" data-a="finir">Terminer et voir la réponse</button>`}
function blocGuess(){const p=guess?pistes(f):[];
 return`<nav aria-label="Sections"><button type="button" data-saut="vue">Vue</button><button type="button" data-saut="toucher">Toucher</button><button type="button" data-saut="nez">Nez</button><button type="button" data-saut="bouche">Bouche</button><button type="button" data-saut="note">Note</button></nav><button type="button" data-a="guess" aria-expanded="${guess}">${guess?"Masquer":"🔮 Voir"} ce que l'appli devine</button>${guess?`<div aria-live="polite">${p.length?p.map((r,i)=>`<span>${i+1}. <b>${esc(r.x.n)}</b></span>`).join("")+"<small>D'après ce que vous voyez, touchez, sentez et goûtez.</small>":"<small>Choisissez la croûte, la texture ou des arômes.</small>"}</div>`:""}`}
// Points par famille de pâte selon ce qui est observé
const IND={croute:{"Fleurie (duvet blanc)":{FL:6,CH:2},"Lavée":{LA:6},"Naturelle":{NC:3,CH:3,PC:2,PE:1},"Sans croûte":{F:3,FI:3,FO:2,PE:1},"Cire ou enrobage":{NC:4}},
 texture:{"Fraîche":{F:5,FI:2},"Coulante":{FL:3,LA:3},"Crémeuse":{FL:2,F:2,LA:1,PE:1},"Souple":{NC:3,LA:2,FL:1},"Élastique":{FI:5,NC:1},"Friable":{CH:2,PE:2,F:1},"Ferme":{PC:3,NC:2,CH:1},"Dure":{PC:4,CH:1}},
 trous:{"Petites ouvertures":{NC:2,PC:1,PE:1},"Grands trous":{PC:6,NC:2}},cristaux:{"Quelques-uns":{PC:3,NC:1},"Nombreux":{PC:5}},
 veines:{"Aucune":{PE:-8},"Quelques-unes":{PE:8},"Nombreuses":{PE:10}}};
function pistes(x){const ar=(x.aromes||[]).map(a=>AROMES[a]).filter(Boolean);if(x.piquant=="Marqué")ar.push("p");if(x.acidite=="Vive"&&!ar.includes("v"))ar.push("v");
 const pts={};let vu=ar.length>0||!!x.force;for(const k in IND){const v=IND[k][x[k]];if(v){vu=true;for(const c in v)pts[c]=(pts[c]||0)+v[c]}}
 if(!vu)return[];const force=FORCES.indexOf(x.force)+1;
 return F.map(y=>{let s=(pts[y.fam]||0)+y.ar.filter(a=>ar.includes(a)).length*2;if(force)s-=Math.abs(y.force-force);if(x.pate_c=="Blanc pur"&&(y.lait=="C"||y.lait=="B"||y.lait=="U"))s+=2;return{x:y,s}})
  .filter(r=>r.s>0).sort((a,b)=>b.s-a.s||!!a.x.m-!!b.x.m).slice(0,3)}
function verdict(x){const l=[],vrai=fromage(x.rNom);
 if(x.rNom&&x.pNom){const ok=vrai?fromage(x.pNom)===vrai:plat(x.pNom)==plat(x.rNom);l.push(ok?"✅ Fromage trouvé":"❌ Fromage : vous aviez dit "+esc(x.pNom)+", c'était "+esc(x.rNom))}
 if(vrai){if(x.pLait)l.push(x.pLait==LAITS[vrai.lait]?"✅ Lait trouvé":"❌ Lait : "+LAITS[vrai.lait].toLowerCase());
  if(x.pRegion){const a=plat(x.pRegion),r=plat(vrai.r),c=plat(vrai.c);l.push(a==r||a==c||a.length>2&&r.includes(a)?"✅ Origine trouvée":"❌ Origine : "+esc(vrai.r))}
  if(pistes(x).length)l.push(pistes(x).some(p=>p.x===vrai)?"L'application l'avait dans ses pistes.":"L'application ne l'avait pas trouvé non plus.")}
 else if(x.rNom)l.push("Ce nom n'est pas dans l'atlas : lait et origine non vérifiés.");
 if(x.rPrix&&x.pPrix){const d=Math.round((x.pPrix-x.rPrix)*100)/100;l.push(d?`Prix : estimé ${Math.abs(d)} € ${d>0?"trop haut":"trop bas"}`:"✅ Prix exact")}
 return l}
const nomDe=x=>fromage(x.rNom)?.n||x.rNom||(x.pNom?"Sûrement "+x.pNom:"Fromage mystère");
const cle=x=>{const v=fromage(x.rNom);return v?v.n:plat(x.rNom)};
const tri=l=>[...l].sort((a,b)=>String(b.date).localeCompare(a.date)||b.id-a.id);
function accord(x){const l=[...new Set(nomsDe(x).flatMap(n=>{const o=ATLAS.items.find(y=>ATLAS.nom(y)==n);return o?ATLAS.accords(o):[]}))];return l.length?`<div class="carte"><p><b>Vins conseillés (cépages)</b></p><p>${l.slice(0,8).map(esc).join(", ")}</p></div>`:""}
function reponse(){const x=voir,p=pistes(x),v=verdict(x),vrai=fromage(x.rNom);
 const ligne=(t,a)=>{const s=a.filter(Boolean).join(" · ");return s?`<p><b>${t}</b> ${esc(s)}</p>`:""};
 const q=(t,a)=>a?t+" "+a.toLowerCase():"";
 const autres=x.rNom?tri(fiches.filter(y=>y.id!=x.id&&y.rNom&&cle(y)==cle(x))):[];
 return`<button class="lien" data-a="liste">‹ Mes dégustations</button><h2>La réponse</h2>
 <div class="carte"><p><b>Les pistes de l'appli</b></p>${p.length?p.map((r,i)=>`<p>${i+1}. <b>${esc(r.x.n)}</b><br><small>${esc(FAMS[r.x.fam]+" · "+r.x.r)}</small></p>`).join("")+"<small>Des pistes, pas une certitude.</small>":'<p><small>Ajoutez la croûte, la texture ou des arômes pour obtenir des pistes.</small></p>'}</div>
 <div class="carte"><p><b>J'ai vu l'étiquette</b></p>${photo(x)}${champ("rNom","Nom du fromage","text",'list="fd-noms"')}${champ("rMarque","Producteur ou fromagerie","text",'list="fd-marques"')+`<datalist id="fd-marques">${[...new Set(Object.values(PRODUCTEURS).flat().map(p=>p[0]))].map(n=>`<option value="${esc(n)}">`).join("")}</datalist>`+""}${champ("rAffinage","Affinage (ex. 12 mois)")}${champ("rPrix","Prix réel au kilo (€)","number",'inputmode="decimal"')}${liste_noms()}<button class="gros" data-a="comparer">Comparer avec mes prévisions</button>${v.length?`<div aria-live="polite">${v.map(s=>`<p>${s}</p>`).join("")}</div>`:""}${vrai?'<button class="lien" data-a="atlas">Voir sa fiche dans l\'atlas</button>':""}</div>
 ${autres.length?`<div class="carte"><p><b>Déjà goûté</b></p>${autres.map(y=>`<p>${jour(y.date)}${y.note!=null?" · "+y.note+"/20":""}${y.rAffinage?" · "+esc(y.rAffinage):""}</p>`).join("")}</div>`:""}
 ${accord(x)}<div class="carte" id="fd-resume"><p><b>Ma fiche du ${jour(x.date)}</b>${x.note!=null?" · "+x.note+" / 20":""}</p>${ligne("Lieu",[x.lieu])}${ligne("Contexte",[x.occasion,x.achat&&"acheté : "+x.achat,x.offert&&"offert par "+x.offert])}${ligne("Vue",[x.croute,q("croûte",x.croute_c),q("pâte",x.pate_c),x.trous,q("veines :",x.veines),q("cristaux :",x.cristaux)])}${ligne("Toucher",[x.texture])}${ligne("Odeur",[x.intNez,...(x.aromes||[]),x.nez])}${ligne("Goût",[x.force,x.sel,q("acidité",x.acidite),q("amertume",x.amer),q("piquant",x.piquant),x.enbouche,q("longueur",x.longueur),x.bouche])}${ligne("Commentaires",[x.com])}${ligne("Rachat",[x.racheter])}${ligne("Étiquette",[x.rMarque,x.rAffinage])}${ligne("Prévision",[x.pNom,x.pLait,x.pRegion,x.pPrix&&x.pPrix+" €/kg"])}</div>
 <button class="gros" data-a="regouter">Goûter à nouveau</button><button class="lien" data-a="partager">Partager</button><button class="lien" data-a="modifier">Modifier</button><button class="lien" data-a="supprimer">Supprimer</button><div id="fd-io"></div>`}
function suivi(){if(!fiches.length)return"";
 const notes=fiches.filter(x=>x.note!=null),trouves=fiches.filter(x=>x.pNom&&x.rNom),bons=trouves.filter(x=>verdict(x)[0]=="✅ Fromage trouvé").length;
 
 const top=[...notes].sort((a,b)=>b.note-a.note).slice(0,3),re=[...new Set(fiches.filter(x=>x.racheter=="Oui").map(nomDe))];
 return`<div class="stats"><div><b>${fiches.length}</b><small>fiche${fiches.length>1?"s":""}</small></div><div><b>${notes.length?(notes.reduce((s,x)=>s+x.note,0)/notes.length).toFixed(1).replace(".",","):"–"}</b><small>note moyenne</small></div><div><b>${trouves.length?bons+"/"+trouves.length:"–"}</b><small>devinés</small></div></div>
 <div class="carte" style="margin-top:10px"><p><b>Mon suivi</b></p>${top.length?`<p><b>Mes préférés</b> ${top.map(x=>esc(nomDe(x))+" ("+x.note+")").join(" · ")}</p>`:""}${re.length?`<p><b>À racheter</b> ${re.map(esc).join(" · ")}</p>`:""}</div>`}
const nomsDe=x=>{const v=fromage(x.rNom);return v?[v.n]:[]};
ATLAS.donneesGout=()=>({fiches,carnet:ATLAS.carnet(),nomsDe});
let onglet="d",filtre="g";
const index=()=>{const m={};[...fiches].sort((a,b)=>String(b.date).localeCompare(a.date)||b.id-a.id).forEach(x=>nomsDe(x).forEach(n=>(m[n]=m[n]||[]).push(x)));return m};
function collection(){const c=ATLAS.carnet(),m=index();
 const L=ATLAS.items.map((o,i)=>{const n=ATLAS.nom(o),d=m[n]||[];return{o,i,n,v:c[n]||{},d,best:Math.max(-1,...d.filter(x=>x.note!=null).map(x=>x.note))}});
 const gout=L.filter(x=>x.v.g||x.d.length),vus=(filtre=="f"?L.filter(x=>x.v.f):gout).sort((a,b)=>b.best-a.best||a.n.localeCompare(b.n,"fr"));
 const compte=(t,lire)=>{const k={};gout.forEach(x=>{const y=lire(x.o);k[y]=(k[y]||0)+1});const l=Object.entries(k).sort((a,b)=>b[1]-a[1]);return l.length?`<p><b>${t}</b> ${l.map(([a,n])=>esc(a)+" "+n).join(" · ")}</p>`:""};
 const rep=gout.length?`<div class="carte">${compte("Laits",o=>LAITS[o.lait])}${compte("Pâtes",o=>FAMS[o.fam])}</div>`:"";
 return`<p><b>${gout.length}</b> fromage${gout.length>1?"s":""} goûté${gout.length>1?"s":""} sur ${L.length}</p><progress max="${L.length}" value="${gout.length}" style="width:100%;accent-color:var(--acc)"></progress>${rep}
 <div class="ch" style="margin:10px 0">${[["g","Goûtés"],["f","Favoris"]].map(([v,t])=>`<button type="button" data-filtre="${v}" aria-pressed="${filtre==v}">${t}</button>`).join("")}</div>
 ${vus.map(x=>`<button class="item" data-item="${x.i}"><b>${x.v.f?"♥ ":""}${esc(x.n)}</b><br><small>${x.d.length?x.d.length+" dégustation"+(x.d.length>1?"s":"")+(x.best>=0?" · meilleure note "+x.best+"/20":""):x.v.g?"Coché dans l'atlas":"Pas encore goûté"}</small></button>`).join("")||"<small>Rien pour l'instant. Terminez une fiche, ou cochez « Goûté » dans l'atlas.</small>"}`}
const entete=()=>`<h2>${onglet=="d"?"Mes dégustations":"Mes goûts"}</h2><div class="ch">${[["d","Mes dégustations"],["c","Fromages goûtés"],["p","Mon profil"],["s","Statistiques"]].map(([v,t])=>`<button type="button" data-onglet="${v}" aria-pressed="${onglet==v}">${t}</button>`).join("")}</div>`;
function liste(){
 if(onglet=="c")return entete()+collection();
 if(onglet=="s")return entete()+(window.statsFromages?statsFromages(fiches,nomsDe):"");
 if(onglet=="p")return entete()+(window.profilGout?profilGout(fiches,ATLAS.carnet(),nomsDe):"");
 const note=message;
 return`${entete()}${note?`<p class="carte" role="status">${note}</p>`:""}<button class="gros" data-a="nouvelle">${f?"Reprendre ma fiche en cours":"+ Je suis en train de goûter"}</button><button type="button" class="lien" data-qm="1" style="display:block;margin:12px 0">🔮 Ce fromage va-t-il me plaire ?</button>${f?'<button class="lien" data-a="jeter">Abandonner la fiche en cours</button>':""}
 ${suivi()} ${fiches.length>=3&&Date.now()-lire("fiche-copie",0)>12096e5?'<p class="carte">💾 Pensez à sauvegarder vos fiches : « Copier une sauvegarde », en bas.</p>':""}
 ${fiches.length>=3?`<input type="search" data-cherche="1" placeholder="Chercher dans mes fiches" aria-label="Chercher dans mes fiches" style="margin-top:12px"><div class="ch" style="margin-top:8px">${[["date","Récentes"],["note","Mieux notées"]].map(([v,t])=>`<button type="button" data-ordre="${v}" aria-pressed="${ordre==v}">${t}</button>`).join("")}</div>`:""}
 <div style="margin-top:14px">${fiches.length?(ordre=="note"?tri(fiches).sort((a,b)=>(b.note??-1)-(a.note??-1)):tri(fiches)).map(x=>`<button class="item" data-id="${x.id}" data-txt="${esc(plat([x.rNom,x.rCepage,x.pNom,x.pCepage,x.lieu,x.occasion,x.achat,x.offert,x.com,x.rMarque,x.date].join(" ")))}">${x.photo?`<img class="vg" src="${esc(x.photo)}" alt="">`:""}<b>${esc(nomDe(x))}</b><br><small>${jour(x.date)}${x.lieu?" · "+esc(x.lieu):""}${x.note!=null?" · "+x.note+"/20":""}</small></button>`).join(""):"<small>Aucune fiche pour l'instant.</small>"}</div>
 <p><small>Les fiches restent dans ce navigateur, sur ce téléphone. Elles disparaissent si vous effacez ses données : faites une copie de temps en temps.</small></p>
 <button class="lien" data-a="copier">Copier une sauvegarde</button><button class="lien" data-a="restaurer">Restaurer</button><div id="fd-io"></div>`}
function dessiner(){z.innerHTML=`<div>${memoireOk?"":'<p class="carte">⚠️ Ce navigateur ne garde pas les données : les fiches seront perdues en fermant la page.</p>'}${vue=="form"?formulaire():vue=="reponse"?reponse():liste()}</div>`}
let express=lire("fiche-express",true),ordre="date";
const photo=x=>`${x.photo?`<img class="ph" src="${esc(x.photo)}" alt="Ma photo">`:""}<label class="pj">📷 ${x.photo?"Changer la photo":"Ajouter une photo"}<input type="file" accept="image/*" data-photo="1" hidden></label>${x.photo?'<button type="button" class="lien" data-a="otephoto">Retirer la photo</button>':""}`;
const note=x=>`<label class="l" for="fd-note">Note globale : <b id="fd-nv">${x.note!=null?x.note+" / 20":"pas encore"}</b></label><div class="nt"><button type="button" data-note="-1" aria-label="Un point de moins">−</button><input id="fd-note" data-c="note" type="range" min="0" max="20" step="1" value="${x.note??10}"><button type="button" data-note="1" aria-label="Un point de plus">+</button></div>`;
const modes=()=>`<div class="ch" style="margin:10px 0">${[[true,"⚡ Express"],[false,"Complète"]].map(([v,t])=>`<button type="button" data-express="${v?1:0}" aria-pressed="${express==v}">${t}</button>`).join("")}</div>`;
const garder=()=>{if(vue=="form")ecrire(BR,vide(f)?null:f);else if(vue=="reponse")ecrire(CLE,fiches)};
z.addEventListener("input",e=>{const k=e.target.dataset.c;if(!k)return;const x=vue=="reponse"?voir:f;x[k]=k=="note"?+e.target.value:e.target.value;if(k=="note")z.querySelector("#fd-nv").textContent=x.note+" / 20";garder()});
z.onclick=e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;message="";
 if(d.fk){if(d.m){const s=new Set(f[d.fk]||[]);s.has(d.v)?s.delete(d.v):s.add(d.v);f[d.fk]=[...s]}else f[d.fk]=f[d.fk]==d.v?null:d.v;
  if(f.croute=="Sans croûte")f.croute_c=null;
  garder();const y=z.scrollTop;dessiner();z.scrollTop=y;return}
 if(d.a=="atlas")return ATLAS.ouvrir(fromage(voir.rNom));
 if(d.express){express=d.express=="1";ecrire("fiche-express",express);dessiner();z.scrollTop=0;return}
 if(d.note){const x=vue=="reponse"?voir:f;x.note=Math.max(0,Math.min(20,(x.note??10)+ +d.note));z.querySelector("#fd-note").value=x.note;z.querySelector("#fd-nv").textContent=x.note+" / 20";garder();return}
 if(d.ordre){ordre=d.ordre;dessiner();return}
 if(d.a=="otephoto"){const x=vue=="reponse"?voir:f;delete x.photo;garder();const y=z.scrollTop;dessiner();z.scrollTop=y;return}
 if(d.a=="partager"){const t=(voir.rNom||voir.rCepage||"Dégustation")+"\n"+z.querySelector("#fd-resume").innerText,io=z.querySelector("#fd-io"),manuel=()=>{io.innerHTML=`<textarea rows="6" readonly>${esc(t)}</textarea><small>Copiez ce texte pour l'envoyer.</small>`;io.firstChild.select()},copie=()=>navigator.clipboard?navigator.clipboard.writeText(t).then(()=>io.innerHTML="<small>Copié. Collez-le dans un message.</small>",manuel):manuel();
  navigator.share?navigator.share({text:t}).catch(e=>{if(e.name!="AbortError")copie()}):copie();return}
 if(d.a=="regouter"){if(f&&!vide(f)){message="Une fiche est déjà en cours. Terminez-la ou abandonnez-la d'abord.";vue="liste";onglet="d"}else{f=neuve();for(const c of["rNom","rCepage","rMarque"])if(voir[c])f[c]=voir[c];vue="form";ecrire(BR,f)}dessiner();z.scrollTop=0;return}
 if(d.saut){z.querySelector("#s-"+d.saut).scrollIntoView({block:"start"});return}
 if(d.a=="guess"){guess=!guess;ecrire("atlas-fiche-guess",guess);z.querySelector("#fd-guess").innerHTML=blocGuess();return}
 if(d.onglet){onglet=d.onglet;dessiner();z.scrollTop=0;return}
 if(d.filtre){filtre=d.filtre;dessiner();return}
 if(d.item){const o=ATLAS.items[+d.item];return ATLAS.ouvrir(o)}
 if(d.id){voir=fiches.find(x=>x.id==d.id);vue="reponse"}
 else if(d.a=="nouvelle"){f=f||neuve();vue="form";garder()}
 else if(d.a=="liste"){vue="liste";if(f&&vide(f))f=null}
 else if(d.a=="jeter"){if(!sur(b,"Touchez encore pour abandonner"))return;f=null;ecrire(BR,null)}
 else if(d.a=="finir"){if(vide(f)){b.textContent="Fiche vide : remplissez au moins un champ";setTimeout(()=>b.textContent="Terminer et voir la réponse",3000);return}const i=fiches.findIndex(x=>x.id==f.id);i<0?fiches.push(f):fiches[i]=f;voir=f;f=null;ecrire(CLE,fiches);ecrire(BR,null);vue="reponse"}
 else if(d.a=="comparer"){const y=z.scrollTop;dessiner();z.scrollTop=y;return}
 else if(d.a=="modifier"){f={...voir};vue="form";garder()}
 else if(d.a=="supprimer"){if(!sur(b,"Touchez encore pour supprimer"))return;fiches=fiches.filter(x=>x.id!=voir.id);ecrire(CLE,fiches);vue="liste"}
 else if(d.a=="copier"){const t=JSON.stringify({fiches,carnet:ATLAS.carnet()}),io=z.querySelector("#fd-io"),manuel=()=>{io.innerHTML=`<textarea rows="4" readonly>${esc(t)}</textarea><small>Copiez ce texte et gardez-le dans vos notes.</small>`;io.firstChild.select()};
  navigator.clipboard?navigator.clipboard.writeText(t).then(()=>{ecrire("fiche-copie",Date.now());io.innerHTML="<small>Copié. Collez-le dans vos notes.</small>"},manuel):manuel();return}
 else if(d.a=="restaurer"){z.querySelector("#fd-io").innerHTML='<textarea rows="4" placeholder="Collez ici la sauvegarde"></textarea><button class="gros" data-a="importer">Ajouter à mon carnet</button>';return}
 else if(d.a=="importer"){const io=z.querySelector("#fd-io");try{const j=JSON.parse(io.querySelector("textarea").value),l=Array.isArray(j)?j:j.fiches;if(!Array.isArray(l))throw 0;ATLAS.importer(j.carnet);
   for(const x of l)if(x&&Number.isFinite(x.id)&&!fiches.some(y=>y.id==x.id)){if(x.note!=null)x.note=+x.note||0;x.aromes=[].concat(x.aromes||[]).map(String);if(!String(x.photo||"").startsWith("data:image/jpeg;base64,"))delete x.photo;fiches.push(x)}ecrire(CLE,fiches)}catch(x){io.insertAdjacentHTML("beforeend","<p>Ce texte n'est pas une sauvegarde valide.</p>");return}}
 else return;
 dessiner();z.scrollTop=0};
z.addEventListener("input",e=>{if(!e.target.dataset.cherche)return;const t=plat(e.target.value);z.querySelectorAll(".item[data-txt]").forEach(i=>i.hidden=!i.dataset.txt.includes(t))});
z.addEventListener("click",e=>{if(e.target.id!="fd-note")return;const x=vue=="reponse"?voir:f;x.note=+e.target.value;z.querySelector("#fd-nv").textContent=x.note+" / 20";garder()});
z.addEventListener("change",e=>{if(!e.target.dataset.photo||!e.target.files[0])return;const x=vue=="reponse"?voir:f,r=new FileReader();
 const refus=t=>{const p=e.target.closest("label");p.insertAdjacentHTML("afterend",`<p role="alert">${t}</p>`)};
 r.onload=()=>{const i=new Image();i.onerror=()=>refus("Cette image n'est pas lisible.");i.onload=()=>{const k=Math.min(1,640/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=i.width*k;c.height=i.height*k;c.getContext("2d").drawImage(i,0,0,c.width,c.height);const u=c.toDataURL("image/jpeg",.7);
   if(JSON.stringify(fiches).length+u.length>35e5)return refus("La mémoire des photos est pleine. Retirez-en une ancienne.");x.photo=u;garder();const y=z.scrollTop;dessiner();z.scrollTop=y};i.src=r.result};r.readAsDataURL(e.target.files[0])});
ATLAS.goutes=()=>{const s=new Set(Object.keys(index()));for(const[n,v]of Object.entries(ATLAS.carnet()))if(v.g)s.add(n);return s};
const fermer=()=>{message="";z.hidden=true;document.body.classList.remove("fd");bouton.removeAttribute("aria-current")};
const afficher=()=>{z.hidden=false;document.body.classList.add("fd");bas.querySelectorAll("button").forEach(x=>x.setAttribute("aria-current",x===bouton));dessiner();z.scrollTop=0};
ATLAS.degustations=n=>index()[n]||[];
ATLAS.ouvrirFiche=id=>{voir=fiches.find(x=>x.id==id);if(!voir)return;vue="reponse";afficher()};
ATLAS.noter=n=>{if(f&&!vide(f)&&f.rNom!==n){vue="liste";onglet="d";message="Une fiche est déjà en cours. Terminez-la ou abandonnez-la avant d'en noter une pour "+esc(n)+".";return afficher()}
 if(!f||vide(f)){f=neuve();f.rNom=n}vue="form";ecrire(BR,f);afficher()};
ATLAS.reculer=()=>{if(vue!="liste"){vue="liste";if(f&&vide(f))f=null;dessiner();z.scrollTop=0}else{fermer();dispatchEvent(new Event("scroll"))}};
new MutationObserver(()=>{if(!z.hidden&&vue=="liste"&&!document.querySelector("#d").open)dessiner()}).observe(document.querySelector("#d"),{attributes:true,attributeFilter:["open"]});
bas.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if(b===bouton){z.hidden=false;document.body.classList.add("fd");bas.querySelectorAll("button").forEach(x=>x.setAttribute("aria-current",x===bouton));dessiner()}
 else if(b.dataset.nav!="plus")fermer()});
})();
