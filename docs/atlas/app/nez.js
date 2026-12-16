// Onglet Quiz : deviner le cépage d'après la couleur, le nez et la bouche.
(()=>{
const bas=document.querySelector("#bas");if(!bas||typeof PROFILS=="undefined")return;
const FACILES=["Merlot","Cabernet Sauvignon","Pinot Noir","Syrah","Gamay","Grenache noir","Chardonnay","Sauvignon Blanc","Riesling","Chenin","Viognier","Muscat à petits grains"];
const st=document.createElement("style");
st.textContent=`#bas{grid-template-columns:repeat(5,1fr)!important}body.quiz{overflow:hidden}body.quiz #pastille,body.quiz #haut{display:none!important}
#qz{position:fixed;inset:0;z-index:18;overflow-y:auto;background:var(--bg);padding:16px 16px calc(96px + env(safe-area-inset-bottom))}#qz[hidden]{display:none}#qz>div{max-width:520px;margin:auto}
#qz h2{font:700 1.5rem Georgia,serif;margin:4px 0 10px}#qz .niv{display:flex;gap:8px;margin-bottom:12px}#qz button{font:inherit;color:inherit;cursor:pointer}
#qz .niv button{padding:8px 16px;border-radius:99px;border:1px solid var(--line);background:var(--card)}#qz .niv button[aria-pressed=true]{background:var(--acc);border-color:var(--acc);color:var(--bg)}
#qz .verre{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px 16px}#qz .verre p{margin:8px 0}#qz .verre b{display:block;font-size:.75rem;text-transform:uppercase;color:var(--acc)}
#qz .rep{display:block;width:100%;text-align:left;padding:14px 16px;margin-top:8px;border-radius:14px;border:2px solid var(--line);background:var(--card);font-weight:600}
#qz .rep.ok{border-color:#2e7d32;background:#2e7d3226}#qz .rep.ko{border-color:#c62828;background:#c6282826}#qz .rep:disabled{cursor:default}
#qz .lien{border:0;background:none;color:var(--acc);text-decoration:underline;padding:8px 0}#qz .suite{display:block;width:100%;margin-top:12px;padding:14px;border:0;border-radius:99px;background:var(--acc);color:var(--bg);font-weight:700}
#qz .score{color:var(--mute);font-size:.9rem}`;
document.head.append(st);
const bouton=document.createElement("button");bouton.dataset.q="1";bouton.innerHTML="<span>❓</span>Quiz";bas.insertBefore(bouton,bas.lastElementChild);
const z=document.createElement("section");z.id="qz";z.hidden=true;document.body.append(z);
const hasard=a=>a[Math.random()*a.length|0],melange=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
let niveau="facile",q,bons=0,total=0,deja=[],record=0;try{record=+localStorage.getItem("quiz-nez-cepages")||0}catch(e){}
const couleur=g=>FACILES.includes(g.n)&&["Chardonnay","Sauvignon Blanc","Riesling","Chenin","Viognier","Muscat à petits grains"].includes(g.n)?"blanc":g.vins.includes("blanc")&&!g.vins.includes("rouge")?"blanc":"rouge";
function nouvelle(){
 const tous=G.filter(g=>PROFILS[g.n]&&!PROFILS[g.n].partiel),lot=niveau=="facile"?tous.filter(g=>FACILES.includes(g.n)):tous;
 let reste=lot.filter(g=>!deja.includes(g.n));if(!reste.length){deja=[];reste=lot}
 const g=hasard(reste),p=PROFILS[g.n],c=couleur(g);deja.push(g.n);
 // une mauvaise réponse ne doit pas avoir tous les arômes annoncés
 const autres=melange(tous.filter(x=>x!==g&&couleur(x)==c&&!p.a.every(a=>PROFILS[x.n].a.includes(a))));
 const proches=autres.filter(x=>lot.includes(x));
 q={g,p,c,choix:melange([g,...(proches.length>=3?proches:autres).slice(0,3)]),rep:null};dessiner()}
function dessiner(){
 const {g,p,c,choix,rep}=q,bouche=[p.t?"tanins "+NT[p.t]:"","acidité "+NA[p.ac],"corps "+NC[p.c]].filter(Boolean).join(", ");
 z.innerHTML=`<div><h2>C'est quel cépage ?</h2><div class="niv"><button data-n="facile" aria-pressed="${niveau=="facile"}">Facile : 12 connus</button><button data-n="tout" aria-pressed="${niveau=="tout"}">Tous</button></div>
 <p class="score">${bons} / ${total} · meilleure série : ${record}</p>
 <div class="verre"><p><b>Couleur</b>Vin ${c}</p><p><b>👃 Au nez</b>${p.a.join(", ")}</p><p><b>👄 En bouche</b>${bouche}</p></div>
 ${choix.map((x,i)=>`<button class="rep${rep!==null?(x===g?" ok":i==rep?" ko":""):""}" data-r="${i}"${rep!==null?" disabled":""}>${x.n}</button>`).join("")}
 ${rep!==null?`<p aria-live="polite" style="margin-top:12px"><b>${choix[rep]===g?"Bravo !":"C'était le "+g.n+"."}</b> ${p.or}.</p><button class="lien" data-f="1">Voir la fiche ${g.n}</button><button class="suite" data-s="1">Question suivante →</button>`:""}
 <p class="score">Profils indicatifs : un même cépage change selon le lieu et le vigneron.</p></div>`}
let serie=0;
z.onclick=e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.n){niveau=d.n;deja=[];nouvelle()}
 else if(d.r){q.rep=+d.r;total++;if(q.choix[q.rep]===q.g){bons++;serie++;if(serie>record){record=serie;try{localStorage.setItem("quiz-nez-cepages",record)}catch(e){}}}else serie=0;dessiner();z.querySelector(".suite").scrollIntoView({block:"nearest"})}
 else if(d.s){nouvelle();z.scrollTop=0}
 else if(d.f)document.querySelector("#list").onclick({target:{closest:()=>({dataset:{g:G.indexOf(q.g)}})}})};
const fermer=()=>{z.hidden=true;document.body.classList.remove("quiz");bouton.removeAttribute("aria-current")};
bas.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if(b===bouton){z.hidden=false;document.body.classList.add("quiz");bas.querySelectorAll("button").forEach(x=>x.setAttribute("aria-current",x===bouton));if(!q)nouvelle()}
 else if(b.dataset.nav!="plus")fermer()});
})();
