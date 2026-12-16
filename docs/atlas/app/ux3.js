// Repère sur les cartes de l'atlas : déjà goûté, favori.
(()=>{
const list=document.querySelector("#list");if(!list||!window.ATLAS||!ATLAS.goutes)return;
const st=document.createElement("style");
st.textContent=`#list .g{position:relative}.deja{position:absolute;top:6px;right:6px;background:var(--acc);color:var(--bg);border-radius:99px;padding:2px 9px;font-size:.75rem;font-weight:700;box-shadow:0 1px 4px #0006}`;
document.head.append(st);
let attente;const marquer=()=>{clearTimeout(attente);attente=setTimeout(()=>{const g=ATLAS.goutes(),c=ATLAS.carnet();
 list.querySelectorAll(".g").forEach(b=>{const n=b.querySelector("b")?.textContent,t=[c[n]?.f?"♥":"",g.has(n)?"✓ goûté":""].filter(Boolean).join(" ");let m=b.querySelector(".deja");
  if(!t)return m?.remove();if(!m){m=document.createElement("span");m.className="deja";b.append(m)}if(m.textContent!=t)m.textContent=t})},80)};
new MutationObserver(marquer).observe(list,{childList:true});
new MutationObserver(marquer).observe(document.body,{subtree:true,attributes:true,attributeFilter:["open","hidden"]});
marquer();
})();
