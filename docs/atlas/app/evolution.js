// Jeune / vieux : repères généraux (dépendent du terroir, de l'élevage et du millésime).
// Cépage|garde|nez jeune|bouche jeune|nez vieux|bouche vieux
(()=>{const T=`Merlot|5 à 15 ans, plus pour les grands|prune, cerise noire, violette|ronde, juteuse, tanins souples|pruneau, truffe, tabac, sous-bois|veloutée, fondue
Cabernet Sauvignon|10 à 30 ans|cassis, poivron, menthe, cèdre|ferme, tanins serrés, fraîche|boîte à cigare, cuir, graphite|tanins fondus, longue
Cabernet Franc|5 à 15 ans|framboise, violette, poivron|vive, croquante|sous-bois, tabac blond, fruit cuit|soyeuse, fine
Pinot Noir|5 à 20 ans|cerise, fraise, framboise, rose|fraîche, tanins fins|champignon, humus, gibier, rose fanée|soyeuse, presque fondante
Gamay|1 à 5 ans (10 pour les crus)|fraise, banane parfois, pivoine|légère, gouleyante|cerise à l'eau-de-vie, sous-bois|plus ronde, proche d'un pinot
Syrah|5 à 20 ans|mûre, violette, poivre noir, olive|dense, épicée, tanins présents|cuir, lard fumé, truffe|ample, fondue
Grenache noir|3 à 15 ans|fraise, cerise mûre, garrigue|chaude, ronde, généreuse|figue, pruneau, cacao, épices douces|douce, liquoreuse en impression
Carignan|3 à 10 ans|mûre, prune, maquis|rustique, acide, tannique|cuir, épices, fruit séché|plus souple
Mourvèdre|8 à 20 ans|mûre, violette, herbes|serrée, austère|cuir, gibier, truffe, réglisse|puissante, fondue
Cinsault|1 à 4 ans|fraise, rose, pêche|légère, souple|fruit confit, épices (rare)|plus fine, fragile
Tibouren|1 à 3 ans|garrigue, fleurs, agrumes|fraîche, fine|épices, fruit sec (rare)|plus douce, le fruit s'efface
Tannat|8 à 20 ans|fruits noirs, violette, réglisse|très tannique, puissante|cuir, pruneau, tabac|tanins enfin assouplis
Côt (Malbec)|5 à 20 ans|prune, mûre, violette|dense, juteuse, tannique|tabac, cuir, truffe|fondue, profonde
Négrette|2 à 6 ans|violette, réglisse, fruits rouges|souple, parfumée|épices, fruit cuit|douce, moins aromatique
Fer Servadou|3 à 10 ans|cassis, framboise, poivre|fraîche, un peu ferme|sous-bois, épices|arrondie
Duras|3 à 8 ans|fruits rouges, poivre|structurée, épicée|cuir, fruit à l'eau-de-vie|plus souple
Petit Verdot|8 à 20 ans|mûre, violette, épices|très concentrée, tannique|cuir, tabac, réglisse|veloutée, dense
Carmenère|3 à 12 ans|poivron, mûre, paprika|souple, ronde|cacao, café, sous-bois|moelleuse
Mondeuse|5 à 15 ans|mûre, poivre, violette|vive, un peu ferme|cuir, truffe, épices|soyeuse
Poulsard|2 à 8 ans|groseille, rose, fraise|très légère, fraîche|sous-bois, épices, fumé|délicate, patinée
Trousseau|3 à 10 ans|fruits rouges, poivre|charpentée, fraîche|gibier, sous-bois, pruneau|fondue
Pinot Meunier|1 à 5 ans (surtout en bulles)|pomme, fruits rouges, fleurs|ronde, fruitée|brioche, miel, champignon|crémeuse
Grolleau|1 à 3 ans|fraise, bonbon, fleurs|légère, vive|peu de garde, le fruit s'éteint|plate
Pineau d'Aunis|2 à 8 ans|poivre, framboise|légère, poivrée|épices, rose séchée, sous-bois|fine
Niellucciu|4 à 12 ans|cerise, maquis, violette|fraîche, tanins présents|cuir, épices, gibier|fondue
Sciaccarellu|3 à 8 ans|fraise, poivre, maquis|fine, épicée|sous-bois, fruit cuit|soyeuse
Aligoté|1 à 5 ans|citron, pomme verte, fleurs blanches|très vive|noisette, miel léger|plus ronde
Melon de Bourgogne|1 à 5 ans (10 sur lie)|citron, iode, pomme|sèche, légère, saline|amande, miel, pierre à fusil|plus grasse
Chardonnay|3 à 20 ans|pomme, citron, fleurs, beurre si boisé|tendue ou ronde selon le climat|noisette, miel, champignon, truffe blanche|ample, onctueuse
Sauvignon Blanc|1 à 5 ans|buis, pamplemousse, fruit de la passion|vive, tranchante|asperge, coing, cire|plus douce et ronde
Chenin|5 à 40 ans|pomme, coing, fleurs|très acide|miel, cire, safran, fruit sec|riche, toujours fraîche
Sémillon|5 à 40 ans (liquoreux)|citron, cire, pêche|ronde, discrète|miel, abricot confit, noisette grillée|onctueuse, profonde
Riesling|3 à 30 ans|citron, pêche, fleurs|droite, très acide|pétrole, miel, cire|patinée, toujours vive
Viognier|1 à 5 ans|abricot, violette, pêche|grasse, peu acide|miel, épices, abricot sec|lourde, le parfum baisse
Clairette|1 à 5 ans|fenouil, pomme, fleurs|ronde, douce|noix, miel (oxydatif)|ample
Bourboulenc|1 à 5 ans|agrumes, fleurs|vive, légère|fumé, miel|plus ronde
Piquepoul|1 à 3 ans|citron, iode|vive, saline|amande, cire (rare)|plus plate
Muscat à petits grains|1 à 3 ans en sec, 30 en muté|raisin frais, rose, litchi|aromatique, fraîche|orange confite, raisin sec, caramel|liquoreuse, longue
Vermentino (Rolle)|1 à 5 ans|poire, agrumes, fleurs|fraîche, légère amertume|amande, miel, fenouil|plus grasse
Ugni Blanc|1 à 3 ans|citron, pomme, neutre|très acide, légère|se distille : en cognac vanille, rancio|sans objet en vin
Colombard|1 à 2 ans|fruit de la passion, pamplemousse|vive, fruitée|le parfum disparaît vite|plate
Gros Manseng|2 à 8 ans|ananas, agrumes, pêche|vive, parfois douce|miel, fruit confit|ronde
Petit Manseng|5 à 25 ans|mangue, ananas, cannelle|très sucrée et très acide|miel, truffe, fruit confit|onctueuse, équilibrée
Mauzac|1 à 6 ans|pomme, poire|fraîche, souvent pétillante|pomme cuite, noix|ronde
Muscadelle|1 à 3 ans (plus en liquoreux)|fleurs, raisin, musc|souple|miel, fruit sec|douce
Sylvaner|1 à 4 ans|herbe coupée, citron|légère, sèche|amande, miel léger (grands terroirs)|plus ample
Pinot Blanc|1 à 5 ans|pomme, pêche, fleurs|souple, fraîche|noisette, miel|ronde
Pinot Gris|3 à 20 ans|poire, pêche, fumé|grasse, ronde|sous-bois, miel, champignon|opulente
Gewurztraminer|3 à 15 ans|litchi, rose, épices|puissante, peu acide|gingembre, miel, fruit confit|douce, épicée
Savagnin|5 à 50 ans (vin jaune)|pomme verte, citron|très vive|noix, curry, morille|sèche, intense, interminable
Jacquère|1 à 3 ans|pomme, fleurs, pierre|très légère, vive|amande, miel (rare)|un peu plus ronde
Altesse|3 à 12 ans|bergamote, amande, fleurs|fraîche, fine|miel, noisette, coing|riche
Marsanne|3 à 15 ans|fleurs, melon, cire|ample, peu acide|noisette, miel, fruit sec|grasse, profonde
Roussanne|3 à 15 ans|tisane, abricot, aubépine|fine, ronde|miel, noisette, cire|complexe, onctueuse
Grenache Blanc|1 à 5 ans|poire, fenouil, agrumes|grasse, chaude|noix, miel|large, oxydative
Chasselas|1 à 5 ans (plus en Suisse)|pomme, fleurs, minéral|légère, douce|miel, noisette|arrondie`;
const D={};T.split("\n").forEach(l=>{const a=l.split("|");D[a[0]]=a.slice(1)});window.EVOLUTION=D;
const d=document.querySelector("#d");if(!d)return;
let vieux=false;
function ajoute(){const h=d.querySelector("h2");if(!h)return;const a=D[h.textContent.trim()];if(!a)return;
const nez=d.querySelector(".nez"),g=[...d.querySelectorAll("h3")].find(x=>x.textContent.includes("GOÛT (en bouche)"));
// masqués (et non supprimés) pour que ux.js ne les recrée pas
const cache=e=>{if(e&&e.style.display!="none")e.style.display="none"};cache(nez);cache(g);cache(g&&g.nextElementSibling);
let s=d.querySelector(".evolution");
if(!s){const str=g&&g.nextElementSibling&&g.nextElementSibling.querySelector("span");
s=document.createElement("div");s.className="evolution";
s.innerHTML=`<h3>👃 NEZ ET BOUCHE</h3><div style="display:flex;gap:8px;margin-bottom:10px">${[["🌱 Vin jeune",0],["🍂 Vin vieux",1]].map(([t,v])=>`<button type="button" data-age="${v}" style="flex:1;min-height:44px;border-radius:12px;border:2px solid currentColor;background:none;color:inherit;font:inherit;font-weight:600;cursor:pointer">${t}</button>`).join("")}</div><div class="age"></div>${str?`<p style="opacity:.65">${str.textContent}</p>`:""}<p style="opacity:.65">Garde habituelle : ${a[0]}.</p>`;
const montre=()=>{s.querySelector(".age").innerHTML=`<p><b>Au nez</b> : ${a[vieux?3:1]}</p><p><b>En bouche</b> : ${a[vieux?4:2]}</p>`;s.querySelectorAll("[data-age]").forEach(b=>{const on=+b.dataset.age==+vieux;b.setAttribute("aria-pressed",on);b.style.opacity=on?1:.45})};
s.onclick=e=>{const b=e.target.closest("[data-age]");if(b){e.stopPropagation();vieux=b.dataset.age=="1";montre()}};montre();
const t=nez||d.querySelector(".accords-mets")||[...d.querySelectorAll("h3")].find(x=>x.textContent.trim().startsWith("PARTICULARITÉ"));t?t.before(s):d.querySelector(".close")?.before(s)}}
new MutationObserver(ajoute).observe(d,{childList:true,subtree:true})})();
