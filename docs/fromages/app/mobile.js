// Confort sur téléphone : barre en bas, résultats à portée, fiches qui se feuillettent.
(()=>{
const $=s=>document.querySelector(s),cep=!!$("#onglets"),mot=cep?"cépages":"fromages";
const st=document.createElement("style");
st.textContent=`html{scroll-behavior:smooth}body{padding-bottom:calc(84px + env(safe-area-inset-bottom));-webkit-tap-highlight-color:transparent}
button{touch-action:manipulation}button:active{transform:scale(.97)}
#onglets,#tabs,#versliste{display:none!important}.bloc-titre,#t-carte,#t-liste,.nompays{scroll-margin-top:8px}
#bas{position:fixed;left:0;right:0;bottom:0;z-index:20;display:grid;grid-template-columns:repeat(4,1fr);background:var(--card);border-top:1px solid var(--line);padding:6px 6px calc(6px + env(safe-area-inset-bottom));max-width:520px;margin:auto;box-shadow:0 -4px 16px #0002}
#bas button{border:0;background:none;color:var(--mute);font-size:.72rem;font-weight:600;padding:4px 0;border-radius:12px}#bas button span{display:block;font-size:1.35rem;line-height:1.3}#bas button[aria-current=true]{color:var(--acc);background:var(--bg)}
#pastille{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(80px + env(safe-area-inset-bottom));z-index:19;border:0;border-radius:99px;padding:12px 20px;background:var(--acc);color:var(--bg);font-weight:700;box-shadow:0 4px 14px #0005;white-space:nowrap}#pastille[hidden]{display:none}
#haut{bottom:calc(80px + env(safe-area-inset-bottom))!important}
#menu{width:100%;max-width:520px;margin:auto auto 0;border:0;border-radius:22px 22px 0 0;background:var(--card);color:var(--ink);padding:18px 16px calc(18px + env(safe-area-inset-bottom))}#menu::backdrop{background:#0008}
#menu #plusbarre{display:grid;grid-template-columns:1fr 1fr;overflow:visible;margin:0}#menu #plusbarre button{padding:18px 8px;white-space:normal}
#couche,#ffam,#flait,#couches,#outils .chips{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none;padding-bottom:4px}#couche>*,#ffam .chip,#flait .chip,#couches button{flex:none;white-space:nowrap}
.chip{min-height:42px}#list{gap:10px}
#clim details{margin-top:10px}#clim summary{cursor:pointer;font-weight:700;padding:8px 0}
#d .close{display:none}#d .feuilleter{position:sticky;bottom:-20px;display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:14px -4px -12px;padding:8px 4px 12px;background:var(--card);border-top:1px solid var(--line);z-index:2}
#d .feuilleter button{padding:12px 8px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:inherit;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#d .feuilleter button:disabled{opacity:.35}
@media(max-width:600px){#d{width:100vw;max-width:100vw;max-height:92vh;margin:auto 0 0;border-radius:20px 20px 0 0;border-bottom:0}}`;
const CARTE="#t-carte,#bmonde,#monde,#couches,#map,#clim,.zoomb,#mnav,#mliste,#legend,#couche,#atlas>.row:not([id])",LISTE="#t-liste,#q,#menus,#outils,#count,#tri,#list,#plus,#atlas>.etiq,#ffab,#ffam,#flait,#atlas>p.note";
st.textContent+=`body:not(.vue-liste) :is(${LISTE}),body.vue-liste :is(${CARTE}){display:none!important}`;
const vue=v=>{document.body.classList.toggle("vue-liste",v=="liste");if(v=="liste"&&$("#list").style.display=="none")$("#bmonde")?.click();scrollTo(0,0)};
document.head.append(st);
const degu=$("#degu"),onglet=t=>$(cep?`#onglets [data-t=${t}]`:`#tabs [data-t=${t}]`).click();
const enDegu=()=>cep?degu.style.display!="none":!degu.hidden;
// menu « Plus » : carnet, hasard, quiz, lexique
const menu=document.createElement("dialog");menu.id="menu";document.body.append(menu);
const outils=$("#plusbarre");if(outils){menu.append(outils);outils.addEventListener("click",e=>{if(e.target.closest("button"))menu.close()})}
menu.addEventListener("click",e=>{if(e.target===menu)menu.close()});
// barre du bas
const bas=document.createElement("nav");bas.id="bas";
bas.innerHTML=[["carte","🗺️","Carte"],["liste",cep?"🍇":"🧀",cep?"Cépages":"Fromages"],["degu",cep?"🍷":"👃","Déguster"],["plus","✨","Plus"]].map(([k,i,t])=>`<button data-nav="${k}"><span>${i}</span>${t}</button>`).join("");
document.body.append(bas);
const courant=k=>bas.querySelectorAll("button").forEach(b=>b.setAttribute("aria-current",b.dataset.nav==k));
bas.onclick=e=>{const b=e.target.closest("[data-nav]");if(!b)return;const k=b.dataset.nav;
 if(k=="plus")return menu.showModal();
 if(k=="degu"){onglet("degu");scrollTo(0,0)}else{onglet("atlas");vue(k)}
 courant(k);maj()};
// pastille « voir les résultats »
const pastille=document.createElement("button");pastille.id="pastille";pastille.hidden=true;document.body.append(pastille);
let montrer=false;
const cible=()=>enDegu()?degu.querySelector(".r[data-i],.res"):$("#list .g");
const nombre=()=>enDegu()?degu.querySelectorAll(".r[data-i],.res").length:parseInt($("#count").textContent)||0;
function maj(){const c=cible(),d=enDegu(),visible=c&&c.getBoundingClientRect().top<innerHeight-110;
 const horsMonde=d||$("#list").style.display!="none";
 const surCarte=!d&&!document.body.classList.contains("vue-liste");
 pastille.hidden=surCarte?!(c&&horsMonde&&montrer):!(d&&c&&!visible&&c.getBoundingClientRect().top>0);
 pastille.textContent=d?`↓ Voir les ${nombre()} propositions`:(+nombre()==1?"↓ Voir le résultat":`↓ Voir les ${nombre()} ${mot}`);
 if(document.body.matches(".fd,.quiz"))return;
 courant(d?"degu":document.body.classList.contains("vue-liste")?"liste":"carte")}
pastille.onclick=()=>{montrer=false;if(enDegu())cible().parentElement.scrollIntoView({block:"start"});else{vue("liste");courant("liste")}pastille.hidden=true};
$("#map").addEventListener("click",()=>{montrer=true;setTimeout(maj,60)});
["#ffam","#flait"].forEach(s=>$(s)&&$(s).addEventListener("click",()=>{montrer=true;setTimeout(maj,60)}));
new MutationObserver(()=>setTimeout(maj,0)).observe(degu,{childList:true,subtree:true,attributes:true,attributeFilter:["style","hidden"]});
addEventListener("scroll",maj,{passive:true});
// climat détaillé replié pour garder la liste proche
const clim=$("#clim");if(clim){const replier=()=>{const k=clim.querySelector(".f .k");if(!k||clim.querySelector("details"))return;const d=document.createElement("details");d.innerHTML="<summary>Voir le climat mois par mois</summary>";while(k.nextSibling)d.append(k.nextSibling);k.after(d)};new MutationObserver(replier).observe(clim,{childList:true});replier()}
// fiches : précédent / suivant, et glisser du doigt
const dlg=$("#d");let suite=[];
const relever=()=>{suite=[...document.querySelectorAll("#list .g")].map(b=>({nom:b.querySelector("b").textContent,b}))};
$("#list").addEventListener("click",relever,true);
const position=()=>{const h=dlg.querySelector("h2");return h?suite.findIndex(x=>x.nom==h.textContent):-1};
const aller=pas=>{const i=position(),x=suite[i+pas];if(i<0||!x)return;const b=$(`#list .g[data-${cep?"g":"i"}="${x.b.dataset[cep?"g":"i"]}"]`)||x.b;b.click();dlg.scrollTop=0};
function feuilleter(){const i=position();dlg.querySelector(".feuilleter")?.remove();if(i<0)return;
 const n=document.createElement("div");n.className="feuilleter";const a=suite[i-1],z=suite[i+1];
 n.innerHTML=`<button type="button" data-pas="-1"${a?"":" disabled"}>‹ ${a?a.nom:"Début"}</button><button type="button" data-pas="1"${z?"":" disabled"}>${z?z.nom:"Fin"} ›</button>`;dlg.append(n)}
let attente;new MutationObserver(()=>{clearTimeout(attente);attente=setTimeout(()=>{if(dlg.lastElementChild&&!dlg.lastElementChild.matches(".feuilleter"))feuilleter()},0)}).observe(dlg,{childList:true});
dlg.addEventListener("click",e=>{const b=e.target.closest("[data-pas]");if(b){e.stopPropagation();aller(+b.dataset.pas)}});
let x0,y0,h0;dlg.addEventListener("touchstart",e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY;h0=dlg.scrollTop},{passive:true});
dlg.addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;if(e.target.closest("textarea"))return;
 if(Math.abs(dx)>80&&Math.abs(dx)>2*Math.abs(dy))aller(dx<0?1:-1);else if(h0<=0&&dy>120&&Math.abs(dy)>2*Math.abs(dx))dlg.close()},{passive:true});
courant("carte");
})();
