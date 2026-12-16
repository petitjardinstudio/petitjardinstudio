// Un vin peut réunir plusieurs cépages : on les ajoute un par un. Les proportions ne sont pas demandées.
(()=>{
const coupe=v=>String(v||"").split(/[,;+\/]| et /).map(t=>t.trim()).filter(Boolean);
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
document.head.insertAdjacentHTML("beforeend",`<style>.asm .puces{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 6px}.asm .puces button{padding:8px 12px;border-radius:99px;border:0;background:var(--acc);color:var(--bg);min-height:40px}.asm .saisie{display:flex;gap:6px}.asm .saisie input{flex:1;min-width:0}.asm .saisie button{flex:none;padding:0 14px;border-radius:12px;border:1px solid var(--line);background:var(--card);min-height:44px}.asm small{display:block;color:var(--mute);margin-top:4px}</style>`);
function equiper(champ){
 champ.dataset.asm="1";const liste=coupe(champ.value);
 const boite=document.createElement("div");boite.className="asm";
 boite.innerHTML=`<div class="puces"></div><div class="saisie"><input type="text" list="fd-cep" id="${champ.id}-plus" autocomplete="off"><button type="button">+ Ajouter</button></div><small>Assemblage ? Ajoutez chaque cépage. Les proportions ne sont pas demandées.</small>`;
 champ.after(boite);champ.hidden=true;champ.style.display="none";
 document.querySelector(`label[for="${champ.id}"]`)?.setAttribute("for",champ.id+"-plus");
 const puces=boite.querySelector(".puces"),saisie=boite.querySelector("input");
 const ecrire=()=>{champ.value=[...liste,...coupe(saisie.value)].join(", ");champ.dispatchEvent(new Event("input",{bubbles:true}))};
 const dessiner=()=>{puces.innerHTML=liste.map((n,i)=>`<button type="button" data-i="${i}" aria-label="Retirer ${esc(n)}">${esc(n)} ×</button>`).join("");puces.hidden=!liste.length};
 const ajouter=()=>{for(const n of coupe(saisie.value)){const g=window.ATLAS?.cepage?.(n),nom=g?g.n:n;if(!liste.includes(nom))liste.push(nom)}saisie.value="";dessiner();ecrire()};
 saisie.addEventListener("input",e=>{e.stopPropagation();ecrire()});
 // différé : sinon la puce qui apparaît déplace le bouton sous le doigt, et le premier toucher se perd
 saisie.addEventListener("change",()=>setTimeout(()=>{if(boite.isConnected&&window.ATLAS?.cepage?.(saisie.value))ajouter()},300));
 saisie.addEventListener("keydown",e=>{if(e.key=="Enter"){e.preventDefault();ajouter()}});
 boite.querySelector(".saisie button").onclick=ajouter;
 puces.onclick=e=>{const b=e.target.closest("[data-i]");if(!b)return;liste.splice(+b.dataset.i,1);dessiner();ecrire()};
 dessiner();
}
const tout=()=>document.querySelectorAll('#fd input[data-c$="Cepage"]:not([data-asm])').forEach(equiper);
new MutationObserver(tout).observe(document.body,{childList:true,subtree:true});tout();
})();
