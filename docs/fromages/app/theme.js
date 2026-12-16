// Habillage « Fromonde ». Retirer ce fichier rend l'ancien aspect.
(()=>{
// Le logo : une meule dont une part se détache ; la part dorée, c'est la vôtre.
window.LOGO=`<svg viewBox="0 0 48 48" role="img" aria-label="Fromonde"><rect width="48" height="48" rx="13" fill="#153d30"/><path d="M22 26V11a15 15 0 1 0 15 15z" fill="#f2ecd2"/><path d="M27 21V7a14 14 0 0 1 14 14z" fill="#e8bb4a"/><circle cx="15" cy="23" r="2.200" fill="#153d30"/><circle cx="19" cy="33" r="3" fill="#153d30"/><circle cx="29" cy="32" r="1.700" fill="#153d30"/><circle cx="33" cy="14" r="1.600" fill="#153d30"/></svg>`;
const clair="--bg:#eef2ee;--card:#fff;--ink:#14271f;--mute:#546a60;--line:#d9e2dc;--acc:#1c6b4c;--on:#fff;--land:#e3e9e4;--sea:#e0e9ec;--neutre:#f6f8f5;--d1:#f6ebc0;--d2:#eed27a;--d3:#dcae3c";
const sombre="--bg:#0d1612;--card:#17231d;--ink:#ebf3ee;--mute:#9fb4a9;--line:#2a3b32;--acc:#6fd0a4;--on:#0b1a13;--land:#1f2d26;--sea:#14202a;--neutre:#24332b;--d1:#4a4220;--d2:#6e5c22;--d3:#97792a";
document.head.insertAdjacentHTML("beforeend",`<style>
:root{${clair}}
@media(prefers-color-scheme:dark){:root{${sombre}}}
body,button,input,select,textarea,dialog{font-family:"GM Texte",system-ui,sans-serif!important}
body{font-optical-sizing:auto}
h1,h2,#fd h2,#fd h3,dialog h2,.bloc-titre,#clim h2{font-family:"GM Titre",Georgia,serif!important;letter-spacing:0}
.marque{display:flex;align-items:center;gap:12px;margin:2px 0 12px}.marque svg{width:52px;height:52px;flex:none}.marque h1{margin:0;font-size:1.9rem;line-height:1.05}.marque p{margin:2px 0 0;color:var(--mute);font-size:.9rem}
main>h1{display:none!important}
dialog h3,#fd .l,#degu h3{text-transform:none!important;font-size:.95rem!important}
#nav3{box-shadow:0 -6px 20px #14271f14;border-top:0!important}#nav3 svg{display:block;width:24px;height:24px;margin:0 auto 2px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}#nav3 span{line-height:1!important}
#sous{border-top:0!important}#sous button{border-color:transparent!important}
input[type=search],#q{box-shadow:0 2px 10px #14271f0f}
.g,.mr,.res,#fd .item,#fd .carte,#fd .tuile,.pc{border-color:transparent!important;box-shadow:0 1px 2px #14271f1a,0 6px 18px #14271f0d}
.g{border-radius:18px!important}.g img,.g .noimg{height:112px!important}
.chip{border-color:transparent;box-shadow:0 1px 3px #14271f1f}
h3{text-transform:none!important;font-size:.95rem!important}.etiq{text-transform:none!important;letter-spacing:0!important;font-size:.85rem!important}
dialog{border:0!important;border-radius:26px!important;box-shadow:0 20px 60px #0006}
dialog h2{font-size:1.9rem!important}
dialog img{border-radius:18px!important}
#monde{border:0;background:none;box-shadow:none;padding:8px 0;font-weight:600;color:var(--acc);min-height:44px}
#t-carte{display:none!important}.bloc-titre{border-top:0!important}
.zoomb button{background:var(--card)!important;color:var(--ink)!important;box-shadow:0 2px 8px #0003}
#map{background:var(--sea)!important;box-shadow:none!important;border-radius:24px!important;border:0!important}
#map .land{fill:var(--neutre)!important;stroke:var(--card)!important;stroke-width:1;stroke-opacity:1}
#map .cote .land{stroke:#7d9a8b!important;stroke-width:2.500}
#map .ombre .land{fill:#14271f33!important;stroke:none!important}
#map .land.d1{fill:var(--d1)!important}#map .land.d2{fill:var(--d2)!important}#map .land.d3{fill:var(--d3)!important}
#map .land.v{fill:var(--d2)!important}
#map .riv{stroke:#6f9fc4!important;opacity:.85}
#map g[data-r] text,#map g[data-i] text{font-family:"GM Titre",Georgia,serif}
.leg{display:flex;flex-wrap:wrap;gap:6px 14px;margin:8px 0;color:var(--ink)}.leg i{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:6px}
</style>`);
document.head.insertAdjacentHTML("beforeend",`<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(LOGO.replace("<svg","<svg xmlns='http://www.w3.org/2000/svg'"))}">`);
const h=document.querySelector("main h1");
if(h){const m=document.createElement("header");m.className="marque";m.innerHTML=`${LOGO}<div><h1>Fromonde</h1><p>L'atlas des fromages, à votre goût</p></div>`;h.before(m);
 const t=document.querySelector("#sub");if(t){t.style.display="none";const p=document.querySelector("#count");p?.insertAdjacentHTML("afterend",`<p style="color:var(--mute);font-size:.8rem;margin:0 0 8px">${t.textContent}</p>`)}}
const I={atlas:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',deguster:'<path d="M3 17 14 6l7 5v7H3zM3 12.500h0M3 17v-5l11-6M3 12h18M8 15h.01M15 15.500h.01"/>',gouts:'<path d="M12 20s-8-4.700-8-10.500A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.500C20 15.300 12 20 12 20z"/>'};
document.querySelectorAll("#nav3 button").forEach(b=>{const s=b.querySelector("span");if(s&&I[b.dataset.g])s.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${I[b.dataset.g]}</svg>`});
const carte=document.querySelector("#map");
const dans=(x,y,r)=>r.reduce((d,[x1,y1],i)=>{const[x2,y2]=r[(i||r.length)-1];return(y1>y)!=(y2>y)&&x<(x2-x1)*(y-y1)/(y2-y1)+x1?!d:d},false);
function densite(){const P=[...carte.querySelectorAll(":scope > polygon.land")];const pts=[...carte.querySelectorAll(".pts circle")].map(c=>[+c.getAttribute("cx"),+c.getAttribute("cy")]);
 const monde=document.querySelector("#monde")?.getAttribute("aria-pressed")=="true";
 if(!monde)P.forEach(p=>{const r=p.getAttribute("points").split(" ").map(a=>a.split(",").map(Number)),n=pts.filter(([x,y])=>dans(x,y,r)).length;p.classList.remove("d1","d2","d3");if(n)p.classList.add(n>40?"d3":n>20?"d2":"d1")});
 const L=document.querySelector("#legend");if(L&&!monde&&!L.querySelector(".dens"))L.insertAdjacentHTML("beforeend",'<span class="dens" style="display:block;width:100%">Fond : plus une région est dorée, plus elle compte de fromages placés (jusqu’à 20, 21 à 40, plus de 40). Positions indicatives.</span>')}
document.addEventListener("click",e=>{if(e.target.closest("#monde")){const p=document.querySelector("#pastille");if(p)setTimeout(()=>p.hidden=true,80)}});
if(carte){new MutationObserver(densite).observe(carte,{childList:true});densite()}
})();