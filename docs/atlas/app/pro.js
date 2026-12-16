// Outils avancés des atlas : cave, plateau, accords, comparaison, soirée à l'aveugle, passeport, révision.
(()=>{
const vin=typeof G!="undefined",L=vin?G:F,A=window.ATLAS,$=s=>document.querySelector(s);if(!A||!$("#d"))return;
const nom=x=>x.n,trouve=n=>{const t=String(n||"").trim().toLowerCase();return L.find(x=>x.n.toLowerCase()==t)};
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const plat=s=>String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
const lire=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},ecrire=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const PFX=vin?"atlas-pro-":"fromages-pro-",melange=l=>{l=[...l];for(let i=l.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[l[i],l[j]]=[l[j],l[i]]}return l};
const quoi=vin?"cépage":"fromage",An=new Date().getFullYear(),Mois=new Date().getMonth()+1;
const FAMS={F:"Frais",FL:"Croûte fleurie",LA:"Croûte lavée",NC:"Pressée non cuite",PC:"Pressée cuite",PE:"Persillé",CH:"Chèvre affiné",FI:"Pâte filée",FO:"Fondu ou fermenté"},LAITS={V:"vache",C:"chèvre",B:"brebis",U:"bufflonne",M:"mélange"};
const couleur=g=>/rouge/.test(String(g.vins))?"rouge":"blanc";

document.head.insertAdjacentHTML("beforeend",`<style>#pro{width:100vw;max-width:520px;height:92vh;max-height:92vh;margin:auto auto 0;border:0;border-radius:20px 20px 0 0;background:var(--bg);color:var(--ink);padding:14px 16px 40px;overflow-y:auto}#pro::backdrop{background:#0009}
#pro h2{font:700 1.35rem Georgia,serif;margin:6px 52px 12px 0}#pro .x{position:sticky;top:0;float:right;width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:inherit;font-size:1.5rem;z-index:2}
#pro input,#pro select,#pro textarea{width:100%;box-sizing:border-box;font:inherit;font-size:16px;color:inherit;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:11px;margin:4px 0 8px}
#pro label{display:block;font-size:.8rem;font-weight:700;color:var(--mute);margin-top:6px}
.pb{display:block;width:100%;min-height:46px;text-align:left;margin-bottom:8px;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:inherit;font:inherit;cursor:pointer}.pb.or{background:var(--acc);border-color:var(--acc);color:var(--bg);font-weight:700;text-align:center}
.pc{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 12px;margin-bottom:10px}.pc p{margin:5px 0}.pc small,#pro small{color:var(--mute)}
.pbar{height:8px;border-radius:9px;background:var(--line);overflow:hidden}.pbar i{display:block;height:100%;background:var(--acc)}
#pro table{width:100%;border-collapse:collapse;table-layout:fixed}#pro td{border-top:1px solid var(--line);padding:8px 4px;vertical-align:top;font-size:.9rem;overflow-wrap:anywhere}#pro td.t{color:var(--mute);font-size:.75rem;width:24%}
#menu .outils{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}#menu .outils button{padding:16px 8px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:inherit;font:inherit}</style>`);
const P=document.createElement("dialog");P.id="pro";document.body.append(P);
let vue="",etat={};
const liste=`<datalist id="pro-noms">${L.map(x=>`<option value="${esc(x.n)}">`).join("")}</datalist>`;
const champ=(id,lib,v="",extra="")=>`<label for="pro-${id}">${lib}</label><input id="pro-${id}" value="${esc(v)}" ${extra}>`;
const val=id=>(P.querySelector("#pro-"+id)||{}).value?.trim()||"";
const fiche=(x,why)=>`<button class="pb" data-voir="${esc(x.n)}"><b>${esc(x.n)}</b> ›${why?`<br><small>${esc(why)}</small>`:""}</button>`;
const montre=(t,h)=>{P.innerHTML=`<button class="x" data-a="fermer" aria-label="Fermer">×</button><h2>${t}</h2>${h}${liste}`;if(!P.open)P.showModal()};

// ---------- garde, service, accords (vin) ----------
const garde=n=>{const e=window.EVOLUTION&&EVOLUTION[n],m=e&&e[0].match(/(\d+) à (\d+) ans/);return m?[+m[1],+m[2]]:null};
const fenetre=b=>{const g=garde(b.c);if(!g||!b.a)return["Pas de repère de garde",2];const age=An-b.a;if(age>g[1])return["⚠️ À boire sans tarder",0];if(age>=g[0])return["✅ Dans sa fenêtre",1];return g[0]<=2?["✅ À boire quand vous voulez",1]:[`⏳ Peut attendre (vers ${+b.a+g[0]})`,3]};
function service(g){const p=typeof PROFILS!="undefined"&&PROFILS[g.n],r=couleur(g)=="rouge";let t,v,c="Pas besoin de carafe.";
 if(r){t=!p||!p.c||p.c==2?"15 à 17 °C":p.c==1?"13 à 15 °C":"16 à 18 °C";v=p&&p.c==3?"grand verre ballon":"verre à vin rouge, assez large";if(p&&p.t==3)c="Carafez-le une heure avant quand il est jeune."}
 else{t=p&&p.c==3?"10 à 13 °C":"8 à 11 °C";v="verre tulipe, plus resserré";c="Pas de carafe en général. Liquoreux : servez plus frais (6 à 10 °C)."}
 return`<p><b>${t}</b> · ${v}</p><p>${c}</p>`}
const conserve={F:"Au frais, dans sa boîte, à consommer sous quelques jours.",FL:"Dans son emballage d'origine, au bas du réfrigérateur. Coupez en parts, comme un gâteau.",LA:"Dans son papier, en boîte à part (odeur). Coupez en parts depuis le centre.",NC:"Dans du papier à fromage ou un torchon, plusieurs semaines. Coupez en tranches avec de la croûte pour chacun.",PC:"Bien emballé, côté coupe protégé. Coupez en lamelles fines.",PE:"Emballé dans de l'aluminium, à l'abri de l'air. Coupez en éventail depuis le centre.",CH:"Dans un papier qui respire, jamais sous film. Coupez en rondelles ou en parts.",FI:"Dans son liquide s'il y en a, à manger vite.",FO:"Bien fermé au réfrigérateur."};

// ---------- ajouts dans les fiches ----------
const d=$("#d");
function ajoute(){const h=d.querySelector("h2"),f=d.querySelector(".close");if(!h||!f||d.querySelector(".profiche"))return;const x=trouve(h.textContent);if(!x)return;
 const z=document.createElement("div");z.className="profiche";const veut=lire(PFX+"envies",[]).includes(x.n);
 let t=`<p style="display:flex;gap:6px;flex-wrap:wrap">${"speechSynthesis"in window?`<button type="button" class="chip" data-p="dire">🔊 Prononcer</button>`:""}<button type="button" class="chip" data-p="envie" aria-pressed="${veut}">${veut?"✓ Dans ma liste":"+ À goûter"}</button>${vin?`<button type="button" class="chip" data-p="cave">+ Ma cave</button>`:""}<button type="button" class="chip" data-p="comparer">⚖️ Comparer</button></p>`;
 if(vin){t+=`<h3>SERVICE</h3>${service(x)}`}
 else if(conserve[x.fam])t+=`<h3>CONSERVER ET COUPER</h3><p>${conserve[x.fam]}</p><p><small>Sortez-le environ 30 minutes avant de servir.</small></p>`;
 z.innerHTML=t;f.before(z);
 z.onclick=e=>{const b=e.target.closest("[data-p]");if(!b)return;e.stopPropagation();const k=b.dataset.p;
  if(k=="dire"){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(x.n.split(" (")[0]);u.lang="fr-FR";u.rate=.85;speechSynthesis.speak(u)}
  if(k=="envie"){let l=lire(PFX+"envies",[]);const on=!l.includes(x.n);l=on?[...l,x.n]:l.filter(n=>n!=x.n);ecrire(PFX+"envies",l);b.textContent=on?"✓ Dans ma liste":"+ À goûter";b.setAttribute("aria-pressed",on)}
  if(k=="cave"){d.close();ouvre("cave",{c:x.n})}
  if(k=="comparer"){d.close();ouvre("comparer",{a:x.n})}}}
new MutationObserver(ajoute).observe(d,{childList:true,subtree:true});

// ---------- outils ----------
const V={};
V.cave=()=>{const l=lire(PFX+"cave",[]),tri=[...l].sort((a,b)=>fenetre(a)[1]-fenetre(b)[1]),n=l.reduce((s,b)=>s+b.q,0),px=l.reduce((s,b)=>s+b.q*(b.p||0),0);
 montre("🍾 Ma cave",`<p>${n} bouteille${n>1?"s":""}${px?` · environ ${Math.round(px)} €`:""}</p>${tri.map(b=>`<div class="pc"><p><b>${esc(b.n||b.c)}</b> ${b.a||""} × ${b.q}</p><p><small>${esc(b.c)}</small></p><p>${fenetre(b)[0]}</p><p><button class="chip" data-a="bu" data-id="${b.id}">J'en ouvre une</button> <button class="chip" data-a="oter" data-id="${b.id}">Retirer</button></p></div>`).join("")}
 <div class="pc"><p><b>Ajouter une bouteille</b></p>${champ("n","Nom (domaine, cuvée)")}${champ("c","Cépage principal",etat.c,'list="pro-noms"')}${champ("a","Millésime","",'type="number" inputmode="numeric"')}${champ("q","Nombre",1,'type="number" inputmode="numeric"')}${champ("p","Prix par bouteille (€)","",'type="number" inputmode="decimal"')}<button class="pb or" data-a="ajbouteille">Ajouter à ma cave</button></div>${l.length?`<button class="pb" data-a="partcave">Copier ma cave (sauvegarde en texte)</button>`:""}<div id="pro-io"></div><p><small>Les fenêtres de dégustation sont des repères par cépage : le producteur et le millésime comptent beaucoup. La cave reste sur ce téléphone.</small></p>`)};
V.cuisine=()=>{const rows=[];Object.entries(window.ACCORDS||{}).forEach(([c,l])=>l.forEach(([p,w])=>rows.push({c,p,w})));
 montre("🍽️ Je cuisine…",`${champ("s","Votre plat ou un ingrédient",etat.s,'placeholder="agneau, huîtres, fromage…"')}<div id="pro-r"></div>`);
 const maj=()=>{const mots=plat(val("s")).split(/\s+/).filter(m=>m.length>2).map(m=>m.replace(/s$/,""));etat.s=val("s");
  const r=mots.length?rows.map(o=>[o,mots.filter(m=>plat(o.p).includes(m)).length]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,15):[];
  P.querySelector("#pro-r").innerHTML=!mots.length?`<p><small>Essayez : ${["canard","poisson","agneau","chèvre","chocolat"].map(m=>`<button class="chip" data-a="essai" data-m="${m}">${m}</button>`).join(" ")}</small></p>`:r.length?r.map(([o])=>`<button class="pb" data-voir="${esc(o.c)}"><b>${esc(o.c)}</b> · ${esc(o.p)}<br><small>${esc(o.w)}</small></button>`).join(""):`<p>Pas d'accord enregistré pour ce mot. Essayez un ingrédient principal.</p>`};
 P.querySelector("#pro-s").oninput=maj;maj()};
V.monvin=()=>{montre("🍷 J'ai un vin…",`${champ("s","Vin, région ou couleur",etat.s,'placeholder="Savoie, Sancerre, rouge…"')}<div id="pro-r"></div>`);
 const maj=()=>{const t=plat(val("s"));etat.s=val("s");const r=t.length>2?L.filter(f=>f.acc&&plat(f.acc).includes(t)).slice(0,20):[];
  P.querySelector("#pro-r").innerHTML=t.length<3?"<p><small>Tapez au moins trois lettres.</small></p>":r.length?r.map(f=>fiche(f,f.acc)).join(""):"<p>Aucun fromage ne cite ce vin dans sa fiche.</p>"};
 P.querySelector("#pro-s").oninput=maj;maj()};
V.plateau=()=>{const n=+etat.n||4,g=+etat.g||50;
 let h=`<label for="pro-nb">Combien de personnes ?</label><input id="pro-nb" type="number" inputmode="numeric" min="1" max="40" value="${n}"><label for="pro-g">À quel moment ?</label><select id="pro-g"><option value="50"${g==50?" selected":""}>Après un repas (50 g par personne)</option><option value="150"${g==150?" selected":""}>Comme repas (150 g par personne)</option></select><button class="pb or" data-a="composer">${etat.choix?"Proposer un autre plateau":"Composer mon plateau"}</button>`;
 if(etat.choix){const total=n*g,k=etat.choix.length;h+=`<p><b>${k} fromages, environ ${total} g en tout</b> (≈ ${Math.round(total/k/10)*10} g de chaque)</p><p><small>À goûter dans cet ordre, du plus doux au plus fort :</small></p>${etat.choix.map((f,i)=>fiche(f,`${i+1}. ${FAMS[f.fam]} · lait de ${LAITS[f.lait]}${f.acc?" · "+f.acc:""}`)).join("")}<p><small>Saison et accords d'après les fiches de l'atlas.</small></p>`}
 montre("🧀 Composer un plateau",h)};
function composer(){const s=Mois<3||Mois==12?"hiver":Mois<6?"printemps":Mois<9?"ete":"automne";
 const saison=f=>{const t=plat(f.sai||"");return t.includes("toute")||t.includes(s)};
 let base=L.filter(f=>!f.m&&f.lab&&saison(f));if(base.length<12)base=L.filter(f=>!f.m&&f.lab);
 const n=+etat.n||4,k=n<=3?3:n<=8?5:6,choix=[];
 for(const fam of melange(["NC","PC","FL","LA","CH","PE"])){if(choix.length==k)break;const c=melange(base.filter(f=>f.fam==fam));const x=c.find(f=>!choix.some(y=>y.lait==f.lait))||c[0];if(x)choix.push(x)}
 etat.choix=choix.sort((a,b)=>a.force-b.force)}
const lignes=x=>vin?(()=>{const p=typeof PROFILS!="undefined"&&PROFILS[x.n],g=garde(x.n);return[["Vins",[].concat(x.vins).join(", ")],["Arômes",p?p.a.join(", "):"—"],["Tanins",p&&(p.t||!p.partiel)?["aucun","légers","moyens","marqués"][p.t]:"—"],["Acidité",p?["—","faible","moyenne","vive"][p.ac]:"—"],["Corps",p?["—","léger","moyen","ample"][p.c]:"—"],["Garde",g?g.join(" à ")+" ans":"—"],["Régions",x.reg.map(r=>R[r][0]).join(", ")||"—"]]})():[["Région",x.r],["Lait",LAITS[x.lait]],["Pâte",FAMS[x.fam]],["Force",x.force+" / 5"],["Goût",x.g],["Saison",x.sai],["Vin",x.acc||"—"]];
V.comparer=()=>{const a=trouve(etat.a),b=trouve(etat.b);
 montre("⚖️ Comparer",`${champ("a","Premier "+quoi,etat.a,'list="pro-noms"')}${champ("b","Second "+quoi,etat.b,'list="pro-noms"')}<div id="pro-r">${a&&b?`<table><tr><td class="t"></td><td><b>${esc(a.n)}</b></td><td><b>${esc(b.n)}</b></td></tr>${lignes(a).map(([t,v],i)=>`<tr><td class="t">${t}</td><td>${esc(v)}</td><td>${esc(lignes(b)[i][1])}</td></tr>`).join("")}</table>`:`<p><small>Choisissez deux ${quoi}s dans les listes proposées.</small></p>`}</div>`);
 ["a","b"].forEach(k=>P.querySelector("#pro-"+k).onchange=()=>{etat[k]=val(k);V.comparer()})};
V.aveugle=()=>{const s=etat.s||(etat.s={ph:"joueurs",j:[],i:0,rep:[],manche:1});let h="";
 if(s.ph=="joueurs")h=`<p>Une personne sert à l'aveugle, les autres devinent en se passant le téléphone.</p>${champ("j","Prénoms des joueurs, séparés par des virgules")}<button class="pb or" data-a="jstart">Commencer</button>`;
 else if(s.ph=="secret")h=`<p><b>Manche ${s.manche}</b> — à la personne qui sert, sans montrer l'écran.</p>${champ("sec","Ce que vous servez","",'list="pro-noms"')}<button class="pb or" data-a="jsecret">Cacher et passer le téléphone</button>`;
 else if(s.ph=="devine")h=`<p><b>Au tour de ${esc(s.j[s.i].n)}</b></p>${champ("dev","Votre proposition","",'list="pro-noms"')}<button class="pb or" data-a="jdevine">Valider</button>`;
 else h=`<p>C'était <b>${esc(s.x.n)}</b>.</p>${s.rep.map(r=>`<p>${esc(r.n)} : ${esc(r.d)} — <b>+${r.pts}</b></p>`).join("")}<div class="pc"><p><b>Classement</b></p>${[...s.j].sort((a,b)=>b.s-a.s).map((p,i)=>`<p>${i+1}. ${esc(p.n)} : ${p.s} point${p.s>1?"s":""}</p>`).join("")}</div>${fiche(s.x,"Voir la fiche")}<button class="pb or" data-a="jsuite">Manche suivante</button>`;
 if(s.ph!="joueurs")h+=`<button class="pb" data-a="jfin">Terminer la partie</button><p><small>${vin?"3 points pour le bon cépage, 1 pour la bonne couleur.":"3 points pour le bon fromage, 1 pour la bonne famille."}</small></p>`;
 montre("🕶️ Soirée à l'aveugle",h)};
const goutes=()=>{const c=A.carnet();return L.filter(x=>c[x.n]?.g||(A.degustations&&A.degustations(x.n).length))};
V.passeport=()=>{const l=goutes(),n=l.length,paliers=[[1,"Première gorgée","Première bouchée"],[5,"Curieux","Curieux"],[15,"Amateur","Amateur"],[30,"Connaisseur","Connaisseur"],[60,"Expert","Expert"],[100,"Grand maître","Grand maître"]],fait=paliers.filter(p=>n>=p[0]),pro=paliers.find(p=>n<p[0]);
 const groupes=vin?Object.keys(R).map(k=>[R[k][0],L.filter(x=>x.reg.includes(k))]):Object.entries(FAMS).map(([k,t])=>[t,L.filter(x=>x.fam==k)]);
 montre("🛂 Mon passeport",`<div class="pc"><p><b>${n} ${quoi}${n>1?"s":""} goûté${n>1?"s":""}</b></p><p>${fait.length?"🏅 "+fait.map(p=>p[vin?1:2]).join(" · "):"Aucun badge pour l'instant."}</p>${pro?`<p><small>Encore ${pro[0]-n} pour « ${pro[vin?1:2]} »</small></p>`:""}</div>${groupes.filter(g=>g[1].length).map(([t,m])=>{const k=m.filter(x=>l.includes(x)).length;return`<div class="pc"><p>${t} <small>${k} / ${m.length}</small></p><div class="pbar"><i style="width:${100*k/m.length}%"></i></div></div>`}).join("")}<p><small>Comptent : les ${quoi}s cochés « goûté » et ceux de vos fiches.</small></p>`)};
V.envies=()=>{const l=lire(PFX+"envies",[]).map(trouve).filter(Boolean);
 montre(vin?"📝 À goûter":"🛒 À goûter / à acheter",l.length?`${l.map(x=>`${fiche(x,vin?x.reg.map(r=>R[r][0]).join(", "):x.r)}<p style="margin:-4px 0 10px"><button class="chip" data-a="plusenvie" data-n="${esc(x.n)}">Retirer</button></p>`).join("")}<button class="pb or" data-a="partenvies">Copier la liste</button><div id="pro-io"></div>`:`<p>Liste vide. Ouvrez une fiche et touchez « + À goûter ».</p>`)};
const base=()=>L.filter(x=>vin?typeof PROFILS!="undefined"&&PROFILS[x.n]&&!PROFILS[x.n].partiel:x.lab&&!x.m);
V.revision=()=>{const bo=lire(PFX+"revision",{}),b=base();
 if(!etat.x){const poids=x=>[8,4,2,1][Math.min(3,bo[x.n]||0)],tot=b.reduce((s,x)=>s+poids(x),0);let r=Math.random()*tot,x=b.find(y=>(r-=poids(y))<0)||b[0];if(x.n==etat.avant)x=b[(b.indexOf(x)+1)%b.length];etat.x=x;etat.vu=false}
 const x=etat.x,p=vin&&PROFILS[x.n],su=b.filter(y=>(bo[y.n]||0)>=2).length;
 montre("🧠 Révision",`<p><small>${su} / ${b.length} bien connus. Ce que vous ratez revient plus souvent.</small></p><div class="pc">${vin?`<p>Vin ${couleur(x)}</p><p><b>Arômes :</b> ${p.a.join(", ")}</p><p><b>Régions :</b> ${x.reg.map(r=>R[r][0]).join(", ")||"—"}</p>`:`<p><b>${esc(x.g)}</b></p><p>${esc(x.r)} · lait de ${LAITS[x.lait]} · ${FAMS[x.fam]}</p>`}</div>${etat.vu?`<p style="font-size:1.3rem"><b>${esc(x.n)}</b></p><button class="pb or" data-a="su">Je savais</button><button class="pb" data-a="rate">À revoir</button>`:`<button class="pb or" data-a="reveler">Voir la réponse</button>`}`)};
function ouvre(v,e){vue=v;etat=e||{};V[v]();P.scrollTop=0}
function copie(t){const io=P.querySelector("#pro-io"),manuel=()=>{io.innerHTML=`<textarea rows="6" readonly>${esc(t)}</textarea><small>Copiez ce texte.</small>`};
 navigator.clipboard?navigator.clipboard.writeText(t).then(()=>io.innerHTML="<p>Copié ✓</p>",manuel):manuel()}
P.addEventListener("click",e=>{e.stopPropagation();if(e.target===P)return P.close();const b=e.target.closest("button");if(!b)return;const D=b.dataset,a=D.a;
 if(D.voir){const x=trouve(D.voir);if(x){P.close();A.ouvrir(x);d.scrollTop=0}return}
 const cave=()=>lire(PFX+"cave",[]),s=etat.s;
 if(a=="fermer")return P.close();
 if(a=="essai"){etat.s=D.m;return V.cuisine()}
 if(a=="ajbouteille"){const c=trouve(val("c"))?.n||val("c"),n=val("n");if(!c&&!n){P.querySelector("#pro-n").focus();return}ecrire(PFX+"cave",[...cave(),{id:Date.now(),n,c,a:+val("a")||0,q:Math.max(1,+val("q")||1),p:+val("p")||0}]);etat={};return V.cave()}
 if(a=="bu"){const l=cave(),x=l.find(y=>y.id==D.id);x.q--;ecrire(PFX+"cave",l.filter(y=>y.q>0));V.cave();if(trouve(x.c)&&A.noter){P.querySelector("h2").insertAdjacentHTML("afterend",`<button class="pb or" data-a="noter" data-n="${esc(x.c)}">Bonne dégustation ! Remplir une fiche ›</button>`)}return}
 if(a=="noter"){P.close();return A.noter(D.n)}
 if(a=="oter"){if(!D.sur){D.sur=1;b.textContent="Confirmer le retrait";return}ecrire(PFX+"cave",cave().filter(y=>y.id!=D.id));return V.cave()}
 if(a=="partcave")return copie("Ma cave\n"+cave().map(x=>`${x.q} × ${x.n||x.c} ${x.a||""} (${x.c})`).join("\n"));
 if(a=="composer"){etat.n=val("nb");etat.g=val("g");composer();return V.plateau()}
 if(a=="plusenvie"){ecrire(PFX+"envies",lire(PFX+"envies",[]).filter(n=>n!=D.n));return V.envies()}
 if(a=="partenvies")return copie("À goûter\n"+lire(PFX+"envies",[]).map(n=>"- "+n).join("\n"));
 if(a=="jstart"){const j=val("j").split(",").map(n=>n.trim()).filter(Boolean);if(!j.length)return P.querySelector("#pro-j").focus();s.j=j.map(n=>({n,s:0}));s.ph="secret";return V.aveugle()}
 if(a=="jsecret"){s.x=trouve(val("sec"));if(!s.x){P.querySelector("#pro-sec").value="";P.querySelector("#pro-sec").placeholder="Choisissez un nom dans la liste";return}s.i=0;s.rep=[];s.ph="devine";return V.aveugle()}
 if(a=="jdevine"){const g=trouve(val("dev"));if(!g){P.querySelector("#pro-dev").value="";P.querySelector("#pro-dev").placeholder="Choisissez un nom dans la liste";return}const pts=g===s.x?3:(vin?couleur(g)==couleur(s.x):g.fam==s.x.fam)?1:0;s.j[s.i].s+=pts;s.rep.push({n:s.j[s.i].n,d:g.n,pts});s.i++;if(s.i>=s.j.length)s.ph="resultat";return V.aveugle()}
 if(a=="jsuite"){s.manche++;s.ph="secret";return V.aveugle()}
 if(a=="jfin"){etat={};return V.aveugle()}
 if(a=="reveler"){etat.vu=true;return V.revision()}
 if(a=="su"||a=="rate"){const bo=lire(PFX+"revision",{}),n=etat.x.n;bo[n]=a=="su"?(bo[n]||0)+1:0;ecrire(PFX+"revision",bo);etat={avant:n};return V.revision()}
});
const menu=$("#menu");if(menu){const o=document.createElement("div");o.className="outils";
 const T=vin?[["cave","🍾 Ma cave"],["cuisine","🍽️ Je cuisine…"],["aveugle","🕶️ À l'aveugle"],["comparer","⚖️ Comparer"],["passeport","🛂 Passeport"],["envies","📝 À goûter"],["revision","🧠 Révision"]]:[["plateau","🧀 Plateau"],["monvin","🍷 J'ai un vin"],["aveugle","🕶️ À l'aveugle"],["comparer","⚖️ Comparer"],["passeport","🛂 Passeport"],["envies","🛒 À goûter"],["revision","🧠 Révision"]];
 o.innerHTML=T.map(([k,t])=>`<button type="button" data-o2="${k}">${t}</button>`).join("");menu.append(o);
 o.onclick=e=>{const b=e.target.closest("[data-o2]");if(b){e.stopPropagation();menu.close();ouvre(b.dataset.o2)}}}
})();
