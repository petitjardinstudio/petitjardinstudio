// Zoom des cartes, filtres en menus.
(()=>{
document.head.insertAdjacentHTML("beforeend",`<style>.zoomb{position:relative;height:0;z-index:4}.zoomb div{position:absolute;top:8px;left:8px;display:flex;gap:6px}.zoomb button{width:42px;height:42px;border-radius:12px;border:1px solid #fff6;background:#000a;color:#fff;font:600 1.3rem system-ui;cursor:pointer}#couches{flex-wrap:wrap}#ffam,#flait,#ffab,.etiq-cache{display:none!important}#map:not([data-detail]) .pts{display:none}body:has(#map:not([data-detail])) #couche,body:has(#map:not([data-detail])) #legend span:not(:last-child){display:none}#menus{display:flex;flex-wrap:wrap;gap:10px;margin:10px 0}#menus label{flex:1 1 40%;min-width:0;font:700 .75rem system-ui,sans-serif;text-transform:uppercase}#menus select{display:block;width:100%;min-height:46px;margin-top:4px;padding:0 10px;border-radius:12px;border:1px solid currentColor;background:transparent;color:inherit;font:600 1rem system-ui,sans-serif}#menus option{background:Canvas;color:CanvasText}</style>`);
// --- zoom ---
const CARTES="svg#map,#monde svg";
const etat=s=>{const cur=s.getAttribute("viewBox");if(!s._z||s._z.dernier!==cur){const[x,y,w,h]=cur.split(/[ ,]+/).map(Number);s._z={b:{x,y,w,h},x,y,k:1,dernier:cur}}return s._z};
function echelle(s,k){const f=Math.pow(k,-.65),u=new Set();s.querySelectorAll("circle").forEach(c=>{if(+c.getAttribute("r")<=8&&!c.closest("defs"))u.add(c)});s.querySelectorAll("text").forEach(t=>{const g=t.parentNode;u.add(g.tagName=="g"&&g.querySelector(":scope>rect")?g:t)});
 u.forEach(e=>{if(e._t0===undefined)e._t0=e.getAttribute("transform")||"";if(f>.999){e.setAttribute("transform",e._t0);return}const t=e.getAttribute("transform");e.setAttribute("transform",e._t0);const r=e.getBBox(),cx=r.x+r.width/2,cy=r.y+r.height/2;e.setAttribute("transform",`${e._t0} translate(${cx} ${cy}) scale(${f}) translate(${-cx} ${-cy})`)})}
function poser(s,k,x,y){const z=etat(s),b=z.b,avant=z.k;z.k=Math.min(8,Math.max(1,k));const w=b.w/z.k,h=b.h/z.k;z.x=Math.min(b.x+b.w-w,Math.max(b.x,x));z.y=Math.min(b.y+b.h-h,Math.max(b.y,y));z.dernier=`${z.x} ${z.y} ${w} ${h}`;s.setAttribute("viewBox",z.dernier);s.style.touchAction=z.k>1?"none":"pan-y";if(s.id=="map")s.toggleAttribute("data-detail",!!s.dataset.fixe||z.k>=1.6);if(avant!==z.k)echelle(s,z.k)}
// zoome en gardant fixe le point d'écran (cx, cy)
function zoomer(s,k,cx,cy){const z=etat(s),r=s.getBoundingClientRect(),w=z.b.w/z.k,h=z.b.h/z.k,px=(cx-r.left)/r.width,py=(cy-r.top)/r.height,n=Math.min(8,Math.max(1,k));poser(s,n,z.x+px*w-px*z.b.w/n,z.y+py*h-py*z.b.h/n)}
function equiper(){document.querySelectorAll(CARTES).forEach(s=>{if(!s._barre||!s._barre.isConnected){const d=document.createElement("div");d.className="zoomb";d.innerHTML='<div><button type="button" aria-label="Zoomer" data-zm="1.7">+</button><button type="button" aria-label="Dézoomer" data-zm="0.59">−</button><button type="button" aria-label="Vue d\'ensemble" data-zm="0">⤢</button></div>';d.onclick=e=>{const b=e.target.closest("[data-zm]");if(!b)return;e.stopPropagation();const m=+b.dataset.zm,r=s.getBoundingClientRect(),ret=s.id=="map"&&document.querySelector("#retour");
  // région ouverte : « − » sans zoom restant, ou « ⤢ », reviennent à la carte entière
  if(ret&&!ret.hidden&&(m===0||m<1&&etat(s).k<=1.01)){poser(s,1,etat(s).b.x,etat(s).b.y);ret.click();return}
  m?zoomer(s,etat(s).k*m,r.left+r.width/2,r.top+r.height/2):poser(s,1,etat(s).b.x,etat(s).b.y)};s.before(d);s._barre=d;s.style.touchAction="pan-y"}
 const v=s.getClientRects().length?"":"none";if(s._barre.style.display!==v)s._barre.style.display=v})}
const doigts=new Map();let carte=null,depart=0,glisse=false;
document.addEventListener("pointerdown",e=>{const s=e.target.closest&&e.target.closest(CARTES);if(!s)return;if(e.isPrimary){doigts.clear();glisse=false}carte=s;doigts.set(e.pointerId,[e.clientX,e.clientY]);depart=e.clientX+e.clientY},true);
document.addEventListener("pointermove",e=>{const a=doigts.get(e.pointerId);if(!a||!carte)return;const n=[e.clientX,e.clientY];
 if(doigts.size==2){const o=[...doigts].find(([i])=>i!==e.pointerId)[1],d0=Math.hypot(a[0]-o[0],a[1]-o[1]),d1=Math.hypot(n[0]-o[0],n[1]-o[1]);if(d0>0)zoomer(carte,etat(carte).k*d1/d0,(n[0]+o[0])/2,(n[1]+o[1])/2);glisse=true}
 else{const z=etat(carte);if(z.k>1&&(glisse||Math.abs(n[0]+n[1]-depart)>8)){glisse=true;const r=carte.getBoundingClientRect();poser(carte,z.k,z.x-(n[0]-a[0])*z.b.w/z.k/r.width,z.y-(n[1]-a[1])*z.b.h/z.k/r.height)}else return}
 doigts.set(e.pointerId,n)},true);
["pointerup","pointercancel"].forEach(t=>document.addEventListener(t,e=>doigts.delete(e.pointerId),true));
// un glissement ne doit pas ouvrir une région
window.addEventListener("click",e=>{if(glisse&&e.target.closest&&e.target.closest(CARTES)){e.stopPropagation();e.preventDefault()}glisse=false},true);
// --- filtres de la liste des fromages ---
const RANGS=[["ffam","Pâte","Toutes","fam"],["flait","Lait","Tous","lait"],["ffab","Fabricant","Tous","fab"]];
function menus(){const premier=document.querySelector("#ffab")||document.querySelector("#ffam");if(!premier)return;
 let m=document.querySelector("#menus");if(!m){m=document.createElement("div");m.id="menus";const q=document.querySelector("#q");q.after(m);
  m.onchange=e=>{const id=e.target.dataset.r,cle=RANGS.find(r=>r[0]==id)[3],chips=[...document.querySelectorAll(`#${id} [data-${cle}]`)],on=chips.find(c=>c.getAttribute("aria-pressed")=="true"),v=e.target.value,c=v?chips.find(c=>c.dataset[cle]===v):on;if(c&&(v?c!==on:true))c.click()}}
 RANGS.forEach(([id,nom,tous,cle])=>{const row=document.getElementById(id);if(!row)return;const et=row.previousElementSibling;if(et&&et.classList.contains("etiq"))et.classList.add("etiq-cache");
  let sel=m.querySelector(`[data-r="${id}"]`);if(!sel){const l=document.createElement("label");l.textContent=nom;sel=document.createElement("select");sel.dataset.r=id;l.append(sel);if(id=="ffab")l.style.flexBasis="100%";m.append(l)}
  const chips=[...row.querySelectorAll(`[data-${cle}]`)];let liste=chips.map(c=>[c.dataset[cle],c.textContent.trim()]);if(cle=="fab")liste.sort((a,b)=>a[1].localeCompare(b[1],"fr"));
  const sig=JSON.stringify(liste);if(sel._sig!==sig){sel._sig=sig;sel.innerHTML="";sel.add(new Option(tous,""));liste.forEach(([v,t])=>sel.add(new Option(t,v)))}
  const on=chips.find(c=>c.getAttribute("aria-pressed")=="true"),v=on?on.dataset[cle]:"";if(sel.value!==v)sel.value=v})}
let attente=0;const maj=()=>{if(attente)return;attente=requestAnimationFrame(()=>{attente=0;equiper();menus()})};
new MutationObserver(maj).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["style","hidden","aria-pressed","open"]});maj()})();

// Quiz photo rangé dans l'onglet Quiz ; « Avec photo » séparé des couleurs.
(()=>{
document.head.insertAdjacentHTML("beforeend",`<style>#menu #plusbarre [data-o=quiz]{display:none}#outils #colors{flex-wrap:wrap!important}#colors::after{content:"";order:1;flex-basis:100%}#colors [data-ux]{order:2}#qz .qphoto{display:block;width:100%;min-height:44px;margin:10px 0;border-radius:12px;border:1px solid var(--line);background:var(--card);color:inherit;font:inherit;cursor:pointer}</style>`);
const poser=()=>{const n=document.querySelector("#qz .niv");if(!n||document.querySelector("#qz .qphoto"))return;const b=document.createElement("button");b.type="button";b.className="qphoto";b.textContent="📷 Autre quiz : reconnaître une photo";b.onclick=e=>{e.stopPropagation();document.querySelector("#plusbarre [data-o=quiz]").click()};n.after(b)};
new MutationObserver(poser).observe(document.body,{childList:true,subtree:true});poser();
})();
