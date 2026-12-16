// Onglet Quiz : deviner le fromage d'après la pâte, la force, les arômes et le goût.
(()=>{
const bas=document.querySelector("#bas");if(!bas||typeof F=="undefined")return;
const CONNUS=["Camembert de Normandie","Comté","Roquefort","Reblochon","Munster","Cantal","Saint-Nectaire","Morbier","Brie de Meaux","Crottin de Chavignol","Parmigiano Reggiano","Feta","Beaufort","Époisses","Maroilles","Mozzarella di Bufala"];
const FAM={F:"Frais",FL:"Croûte fleurie",LA:"Croûte lavée",NC:"Pressée non cuite",PC:"Pressée cuite",PE:"Persillé",CH:"Chèvre affiné",FI:"Pâte filée",FO:"Fondu ou fermenté"};
const AR={l:"lacté",b:"beurre",n:"noisette",f:"fruité",h:"herbacé",a:"animal",s:"sous-bois",p:"piquant",u:"fumé",c:"caramel",v:"acidulé"};
const st=document.createElement("style");
st.textContent=`body.quiz{overflow:hidden}body.quiz #pastille,body.quiz #haut{display:none!important}
#qz{position:fixed;inset:0;z-index:18;overflow-y:auto;background:var(--bg);padding:16px 16px calc(96px + env(safe-area-inset-bottom))}#qz[hidden]{display:none}#qz>div{max-width:520px;margin:auto}
#qz h2{font:700 1.5rem Georgia,serif;margin:4px 0 10px}#qz .niv{display:flex;gap:8px;margin-bottom:12px}#qz button{font:inherit;color:inherit;cursor:pointer}
#qz .niv button{padding:8px 16px;border-radius:99px;border:1px solid var(--line);background:var(--card)}#qz .niv button[aria-pressed=true]{background:var(--acc);border-color:var(--acc);color:var(--bg)}
#qz .verre{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px 16px}#qz .verre p{margin:8px 0}#qz .verre b{display:block;font-size:.75rem;text-transform:uppercase;color:var(--acc)}
#qz .rep{display:block;width:100%;text-align:left;padding:14px 16px;margin-top:8px;border-radius:14px;border:2px solid var(--line);background:var(--card);font-weight:600}
#qz .rep.ok{border-color:#2e7d32;background:#2e7d3226}#qz .rep.ko{border-color:#c62828;background:#c6282826}
#qz .lien{border:0;background:none;color:var(--acc);text-decoration:underline;padding:8px 0}#qz .suite{display:block;width:100%;margin-top:12px;padding:14px;border:0;border-radius:99px;background:var(--acc);color:var(--bg);font-weight:700}#qz .score{color:var(--mute);font-size:.9rem}`;
document.head.append(st);
const bouton=document.createElement("button");bouton.dataset.q="1";bouton.innerHTML="<span>❓</span>Quiz";bas.insertBefore(bouton,bas.lastElementChild);
const z=document.createElement("section");z.id="qz";z.hidden=true;document.body.append(z);
const melange=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
let niveau="facile",q,bons=0,total=0,deja=[],serie=0,record=0;try{record=+localStorage.getItem("quiz-fromages")||0}catch(e){}
// l'indice ne doit pas contenir le nom
const masquer=f=>f.n.split(/[\s'’-]+/).filter(m=>m.length>3).reduce((t,m)=>t.split(new RegExp(m,"i")).join("…"),f.g);
function nouvelle(){
 const lot=niveau=="facile"?F.filter(f=>CONNUS.includes(f.n)):F;
 let reste=lot.filter(f=>!deja.includes(f.n));if(!reste.length){deja=[];reste=lot}
 const g=reste[Math.random()*reste.length|0];deja.push(g.n);
 const autres=melange(lot.filter(x=>x!==g)).sort((a,b)=>(b.fam==g.fam)-(a.fam==g.fam));
 q={g,choix:melange([g,...autres.slice(0,3)]),rep:null};dessiner()}
function dessiner(){
 const {g,choix,rep}=q;
 z.innerHTML=`<div><h2>C'est quel fromage ?</h2><div class="niv"><button data-n="facile" aria-pressed="${niveau=="facile"}">Facile : les connus</button><button data-n="tout" aria-pressed="${niveau=="tout"}">Tous</button></div>
 <p class="score">${bons} / ${total} · meilleure série : ${record}</p>
 <div class="verre"><p><b>Pâte</b>${FAM[g.fam]} · force ${g.force} sur 5</p><p><b>👃 Au nez</b>${g.ar.map(a=>AR[a]).join(", ")}</p><p><b>👄 En bouche</b>${masquer(g)}</p></div>
 ${choix.map((x,i)=>`<button class="rep${rep!==null?(x===g?" ok":i==rep?" ko":""):""}" data-r="${i}"${rep!==null?" disabled":""}>${x.n}</button>`).join("")}
 ${rep!==null?`<p aria-live="polite" style="margin-top:12px"><b>${choix[rep]===g?"Bravo !":"C'était : "+g.n+"."}</b> ${g.r}.</p><button class="lien" data-f="1">Voir sa fiche</button><button class="suite" data-s="1">Question suivante</button>`:""}
 <p class="score">Profils indicatifs : un même fromage change selon l'affinage.</p></div>`}
z.onclick=e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;e.stopPropagation();
 if(d.n){niveau=d.n;deja=[];nouvelle()}
 else if(d.r){q.rep=+d.r;total++;if(q.choix[q.rep]===q.g){bons++;serie++;if(serie>record){record=serie;try{localStorage.setItem("quiz-fromages",record)}catch(x){}}}else serie=0;dessiner();z.querySelector(".suite").scrollIntoView({block:"nearest"})}
 else if(d.s){nouvelle();z.scrollTop=0}
 else if(d.f)ATLAS.ouvrir(q.g)};
const fermer=()=>{z.hidden=true;document.body.classList.remove("quiz");bouton.removeAttribute("aria-current")};
bas.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if(b===bouton){z.hidden=false;document.body.classList.add("quiz");bas.querySelectorAll("button").forEach(x=>x.setAttribute("aria-current",x===bouton));if(!q)nouvelle()}
 else if(b.dataset.nav!="plus")fermer()});
})();
