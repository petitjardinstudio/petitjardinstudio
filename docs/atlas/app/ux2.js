// Finitions communes aux deux atlas : bouton retour, fond figé, filtres coupés, recherche.
(()=>{
const $=s=>document.querySelector(s);
const st=document.createElement("style");
st.textContent=`html:has(dialog[open]){overflow:hidden}dialog,#fd,#qz{overscroll-behavior:contain}
.coupe{-webkit-mask-image:linear-gradient(90deg,#000 86%,#0002);mask-image:linear-gradient(90deg,#000 86%,#0002)}
a[href="../../"]{display:inline-block;padding:8px 0;min-height:36px}
#vide{text-align:center;color:var(--mute);padding:20px 8px}#vide button{display:block;width:100%;margin-top:10px;padding:12px;border-radius:99px;border:1px solid var(--acc);background:var(--card);color:var(--acc)}`;
document.head.append(st);
// rangées de filtres : un fondu montre qu'on peut faire défiler
const rangees="#couche,#couches,#ffam,#flait,#colors,#outils .chips,#mnav .rail";
let attente=0;const fondus=()=>{clearTimeout(attente);attente=setTimeout(()=>document.querySelectorAll(rangees).forEach(e=>e.classList.toggle("coupe",e.scrollWidth>e.clientWidth&&e.scrollWidth-e.scrollLeft-e.clientWidth>4)),60)};
document.addEventListener("scroll",fondus,true);addEventListener("resize",fondus);document.addEventListener("click",fondus);
new MutationObserver(fondus).observe($("main"),{childList:true,subtree:true});fondus();
// recherche : croix pour effacer, « Entrée » ferme le clavier
const q=$("#q");if(q){q.type="search";q.enterKeyHint="search";q.addEventListener("keydown",e=>{if(e.key=="Enter")q.blur()})}
// fromages : aucune réponse ne doit être une impasse
const list=$("#list");
if(list&&!$("#colors")){const voir=()=>{$("#vide")?.remove();if(!list.children.length)list.insertAdjacentHTML("afterend",'<div id="vide">Aucun fromage trouvé.<button type="button">Effacer la recherche et les filtres</button></div>')};
 new MutationObserver(voir).observe(list,{childList:true});
 document.addEventListener("click",e=>{if(!e.target.closest("#vide button"))return;q.value="";document.querySelectorAll("#ffam [aria-pressed=true],#flait [aria-pressed=true]").forEach(b=>$(`[data-${b.dataset.fam?"fam":"lait"}="${b.dataset.fam||b.dataset.lait}"]`).click());q.dispatchEvent(new Event("input"))})}
// le bouton « retour » du téléphone ferme ce qui est ouvert au lieu de quitter la page
const fixe=s=>{const e=$(s);return e&&!e.hidden?e:null};
const dessus=()=>{const d=$("dialog[open]");if(d)return()=>d.close();
 if(fixe("#fd"))return()=>ATLAS.reculer();
 const z=fixe("#qz");if(z)return()=>{z.hidden=true;document.body.classList.remove("quiz");dispatchEvent(new Event("scroll"))};return null};
let pose=false,ignorer=false;
const suivre=()=>{if(ignorer)return;const ouvert=!!dessus();
 if(ouvert&&!pose){try{history.pushState({calque:1},"");pose=true}catch(e){}}
 else if(!ouvert&&pose){pose=false;if(history.state?.calque){ignorer=true;history.back()}}};
addEventListener("popstate",()=>{if(ignorer){ignorer=false;return suivre()}pose=false;const f=dessus();if(f){f();setTimeout(suivre,30)}});
new MutationObserver(()=>setTimeout(suivre,0)).observe(document.body,{subtree:true,attributes:true,attributeFilter:["open","hidden"]});
})();
