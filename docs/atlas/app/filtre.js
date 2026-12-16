// Filtres actifs rappelés au-dessus de la liste, chacun retirable.
(()=>{
const vin=!window.FILTRE,list=document.querySelector("#list"),compte=document.querySelector("#count");
if(!list)return;
document.head.insertAdjacentHTML("beforeend",`<style>#actifs{display:none;flex-wrap:wrap;align-items:center;gap:8px;margin:10px 0}body.vue-liste #actifs:not([hidden]){display:flex}#actifs button{min-height:44px;padding:0 14px;border-radius:99px;border:0;background:var(--acc);color:var(--bg);font:700 .95rem system-ui,sans-serif;cursor:pointer}#actifs button b{margin-left:10px;font-size:1.05rem}#actifs button[data-f=tout]{background:none;color:inherit;border:1px solid currentColor}</style>`);
const barre=document.createElement("div");barre.id="actifs";barre.hidden=true;(compte||list).before(barre);
const maj1=s=>s.charAt(0).toUpperCase()+s.slice(1);
function actifs(){const a=[];
 if(vin){if(reg)a.push(["reg","Région",R[reg][0]]);if(col!="tous")a.push(["col","Couleur",maj1(col)])}
 else{const{reg,monde,fam,lait}=FILTRE.etat(),cherche=document.querySelector("#q").value.trim();
  if(reg&&!cherche)a.push(["reg",monde?"Pays":"Région",reg]);
  [["fam","Pâte",fam],["lait","Lait",lait]].forEach(([k,nom,v])=>{if(!v)return;const c=document.querySelector(`[data-${k}="${v}"]`);a.push([k,nom,c?c.textContent.trim():v])})}
 return a}
let vu="";
function maj(){const a=actifs(),sig=JSON.stringify(a);if(sig===vu)return;vu=sig;barre.hidden=!a.length;
 barre.innerHTML=a.map(([k,nom,v])=>`<button type="button" data-f="${k}" aria-label="Retirer le filtre"><span>${nom} : ${v}</span><b aria-hidden="true">✕</b></button>`).join("")+(a.length>1?`<button type="button" data-f="tout">Tout afficher</button>`:"")}
barre.onclick=e=>{const b=e.target.closest("[data-f]");if(!b)return;const k=b.dataset.f,t=k=="tout";
 if(vin){if(t||k=="reg")reg=null;if(t||k=="col")col="tous";if(typeof chips=="function")chips();carte();liste()}
 else FILTRE.retire(k);
 maj()};
new MutationObserver(maj).observe(list,{childList:true});if(compte)new MutationObserver(maj).observe(compte,{childList:true,characterData:true,subtree:true});
maj()})();
