// Interface resserrée : Atlas, Déguster, Mes goûts. Rien n'est supprimé : retirer ce fichier rend l'ancienne barre.
(()=>{
const $=s=>document.querySelector(s),vin=typeof G!="undefined";if(!$("#bas"))return;
const T=[
 ["atlas","🗺️","Atlas",[["carte","Carte"],["liste",vin?"Cépages":"Fromages"],["lexique","📖 Lexique"]].concat(vin?[]:[["saison","🗓️ De saison"]])],
 ["deguster",vin?"🍷":"👃","Déguster",[["fiche","✏️ Ma fiche"],["trouver","Trouver"],["quiz","❓ Quiz"],["historique","Historique"]]],
 ["gouts","❤️","Mes goûts",[["profil","Mon profil"],["goutes",vin?"Cépages goûtés":"Fromages goûtés"]].concat(vin?[["stats","📊 Statistiques"]]:[])]];
document.head.insertAdjacentHTML("beforeend",`<style>
#bas{display:none!important}
#nav3,#sous{position:fixed;left:0;right:0;max-width:520px;margin:auto;display:flex;z-index:20;background:var(--card)}
#nav3{bottom:0;border-top:1px solid var(--line);padding:6px 6px calc(6px + env(safe-area-inset-bottom))}
#nav3 button{flex:1;border:0;background:none;color:var(--mute);font:600 .78rem system-ui,sans-serif;padding:4px 0;border-radius:12px}#nav3 span{display:block;font-size:1.35rem;line-height:1.3}#nav3 [aria-current=true]{color:var(--acc);background:var(--bg)}
#sous{bottom:calc(62px + env(safe-area-inset-bottom));gap:6px;padding:8px;border-top:1px solid var(--line);overflow-x:auto;scrollbar-width:none}
#sous button{flex:1 0 auto;min-height:40px;padding:0 9px;border-radius:99px;border:1px solid var(--line);background:var(--bg);color:inherit;font:600 .85rem system-ui,sans-serif}
#sous [aria-pressed=true]{background:var(--acc);border-color:var(--acc);color:var(--bg)}
body{padding-bottom:calc(140px + env(safe-area-inset-bottom))!important}
#fd,#qz{padding-bottom:calc(160px + env(safe-area-inset-bottom))!important}
#pastille{bottom:calc(132px + env(safe-area-inset-bottom))!important}#haut{bottom:calc(132px + env(safe-area-inset-bottom))!important}
#fd .ch:has([data-onglet]){display:none}
#d [data-p=cave],#d [data-p=envie],#d [data-p=comparer]{display:none}
</style>`);
const nav=document.createElement("nav");nav.id="nav3";nav.innerHTML=T.map(([k,i,t])=>`<button type="button" data-g="${k}"><span>${i}</span>${t}</button>`).join("");
const sous=document.createElement("div");sous.id="sous";document.body.append(sous,nav);
const clic=s=>$(s)?.click(),visible=s=>{const e=$(s);return!!e&&e.getClientRects().length>0};
function ici(){
 if(visible("#fd")){const o=$("#fd [data-onglet][aria-pressed=true]")?.dataset.onglet;return o=="s"?["gouts","stats"]:o=="p"?["gouts","profil"]:o=="c"?["gouts","goutes"]:o=="d"?["deguster","historique"]:["deguster","fiche"]}
 if(visible("#qz"))return["deguster","quiz"];
 if(visible("#degu"))return["deguster","trouver"];
 return["atlas",document.body.classList.contains("vue-liste")?"liste":"carte"]}
const carnet=o=>{clic('#bas [data-q=f]');clic('#fd [data-a=liste]');clic(`#fd [data-onglet=${o}]`)};
function aller(k){
 if(k=="carte"||k=="liste")clic(`#bas [data-nav=${k}]`);
 else if(k=="quiz")clic('#bas [data-q="1"]');
 else if(k=="trouver")clic('#bas [data-nav=degu]');
 else if(k=="fiche"){carnet("d");clic('#fd [data-a=nouvelle]')}else if(k=="historique")carnet("d");else if(k=="profil")carnet("p");else if(k=="goutes")carnet("c");else if(k=="stats")carnet("s");
 else if(k=="lexique"||k=="saison")clic(`#plusbarre [data-o=${k}]`);
 dessiner()}
let dernier="";
function dessiner(){const[g,v]=ici(),sig=g+v;nav.querySelectorAll("button").forEach(b=>b.setAttribute("aria-current",b.dataset.g==g));if(sig==dernier)return;dernier=sig;
 sous.innerHTML=T.find(t=>t[0]==g)[3].map(([k,t])=>`<button type="button" data-k="${k}" aria-pressed="${k==v}">${t}</button>`).join("")}
sous.onclick=e=>{const b=e.target.closest("[data-k]");if(b&&!(b.dataset.k==ici()[1]))aller(b.dataset.k)};
nav.onclick=e=>{const b=e.target.closest("[data-g]");if(!b)return;const g=b.dataset.g;aller(g=="atlas"?"carte":g=="deguster"?"historique":"profil")};
let n=0;new MutationObserver(()=>{if(!n)n=requestAnimationFrame(()=>{n=0;dessiner()})}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["class","style","hidden","aria-pressed"]});
dessiner();
})();
