// Habillage « Grappemonde ». Retirer ce fichier rend l'ancien aspect.
(()=>{
// Le logo : une grappe dont les grains dessinent un globe ; le grain doré, c'est le vôtre.
const G_=[[14.5,19],[24,18],[33.5,19],[19,27],[29,27],[24,35.5]];
window.LOGO=`<svg viewBox="0 0 48 48" role="img" aria-label="Grappemonde"><rect width="48" height="48" rx="13" fill="#3a1840"/><path d="M24 13V7.5" stroke="#b9cf8c" stroke-width="2.4" stroke-linecap="round" fill="none"/><path d="M25 10.5c3-5 8-5.500 11-3.5-1.500 4.500-6.500 6-11 3.500z" fill="#8fae5f"/>${G_.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="4.7" fill="${i==4?"#e8bb4a":"#d9c7e3"}"/>`).join("")}<circle cx="24" cy="42.500" r="2.600" fill="#d9c7e3"/></svg>`;
const clair="--bg:#f2eff4;--card:#fff;--ink:#23122a;--mute:#6a5a70;--line:#e2dbe6;--acc:#86204a;--land:#e6dfe9;--mer:#e4e9ef;--neutre:#f7f4f8";
const sombre="--bg:#150e1a;--card:#221829;--ink:#f1ecf4;--mute:#b4a5bc;--line:#382a41;--acc:#e8819f;--land:#2b2033;--mer:#1a1f2b;--neutre:#2e2437";
document.head.insertAdjacentHTML("beforeend",`<style>
:root{${clair};--z-rouge:#9b2d55;--z-blanc:#d9b34c;--z-rose:#e58f86;--z-mixte:#8a6aa8;--z-bulles:#8fae6a}
@media(prefers-color-scheme:dark){:root{${sombre}}}
body,button,input,select,textarea,dialog{font-family:"GM Texte",system-ui,sans-serif!important}
body{font-optical-sizing:auto}
h1,h2,#fd h2,#fd h3,dialog h2,.bloc-titre,#clim h2{font-family:"GM Titre",Georgia,serif!important;letter-spacing:0}
.marque{display:flex;align-items:center;gap:12px;margin:2px 0 12px}.marque svg{width:52px;height:52px;flex:none}.marque h1{margin:0;font-size:1.9rem;line-height:1.05}.marque p{margin:2px 0 0;color:var(--mute);font-size:.9rem}
main>h1,main>.sub,#t-carte{display:none!important}
dialog h3,#fd .l,#degu h3{text-transform:none!important;font-size:.95rem!important}
#nav3{box-shadow:0 -6px 20px #2a123414;border-top:0!important}#nav3 svg{display:block;width:24px;height:24px;margin:0 auto 2px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}#nav3 span{line-height:1!important}
#sous{border-top:0!important}#sous button{border-color:transparent!important}
#bmonde{width:auto!important;border:0!important;background:none!important;padding:8px 0!important;margin:0!important;font-weight:600;min-height:44px}
input[type=search],#q{box-shadow:0 2px 10px #2a12340f}
.g,#fd .item,#fd .carte,#fd .tuile,.pc{border-color:transparent!important;box-shadow:0 1px 2px #2a12341a,0 6px 18px #2a12340d}
.g{border-radius:18px!important}
dialog{border:0!important;border-radius:26px!important;box-shadow:0 20px 60px #0006}
dialog h2{font-size:1.9rem!important}
dialog figure img{width:100%;border-radius:18px}
.zoomb button{background:var(--card)!important;color:var(--ink)!important;box-shadow:0 2px 8px #0003}
#map{background:var(--mer)!important;box-shadow:none!important;border-radius:24px!important}
#map .dep{fill:var(--neutre);stroke:var(--line);stroke-width:.5;stroke-linejoin:round}
#map .zone .dep{stroke:var(--mer);stroke-width:.8;cursor:pointer}
#map .z-rouge .dep{fill:var(--z-rouge)}#map .z-blanc .dep{fill:var(--z-blanc)}#map .z-rose .dep{fill:var(--z-rose)}#map .z-mixte .dep{fill:var(--z-mixte)}#map .z-bulles .dep{fill:var(--z-bulles)}
#map .zone.eteint{opacity:.3}
#map .eau{fill:none;stroke:#6f9fc4;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round;opacity:.8;pointer-events:none}
#map .lieu{cursor:pointer}#map .lieu rect{fill:var(--card);filter:drop-shadow(0 1px 2px #0005)}#map .lieu text{font:700 9.500px "GM Titre",Georgia,serif;fill:var(--ink)}#map .lieu.on rect{fill:var(--ink)}#map .lieu.on text{fill:var(--card)}
.leg{display:flex;flex-wrap:wrap;gap:6px 14px;margin:8px 0;color:var(--ink)}.leg i{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:6px}
</style>`);
document.head.insertAdjacentHTML("beforeend",`<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(LOGO.replace("<svg","<svg xmlns='http://www.w3.org/2000/svg'"))}">`);
const h=document.querySelector("main h1");
if(h){const m=document.createElement("header");m.className="marque";m.innerHTML=`${LOGO}<div><h1>Grappemonde</h1><p>L'atlas des cépages, à votre goût</p></div>`;h.before(m);
 const s=document.querySelector(".sub");if(s){const p=document.querySelector("#count");p?.insertAdjacentHTML("afterend",`<p style="color:var(--mute);font-size:.8rem;margin:0 0 8px">Liste officielle française du 23 juillet 2026</p>`)}}
const I={atlas:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',deguster:'<path d="M7 3h10l-.5 5a4.500 4.500 0 0 1-9 0L7 3zM12 12.500V20M8 21h8M7.300 8h9.400"/>',gouts:'<path d="M12 20s-8-4.700-8-10.500A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.500C20 15.300 12 20 12 20z"/>'};
document.querySelectorAll("#nav3 button").forEach(b=>{const s=b.querySelector("span");if(s&&I[b.dataset.g])s.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${I[b.dataset.g]}</svg>`});
})();
