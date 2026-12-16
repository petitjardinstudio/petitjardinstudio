// Fabricants et affineurs connus, liste partielle (noms vérifiés sur le web ou ajoutés à la main, à compléter).
// [nom affiché, autres noms cherchables…]
const PRODUCTEURS={
"Abondance":[["Fruitière de La Chapelle-d'Abondance"],["GAEC Le Plein Air"],["Ferme de l'Auboury","Auboury"],["GAEC Ferme de la Lanche","La Lanche"],["GAEC du Mont Chauffé"],["GAEC Le Plâne"]],
"Charolais":[["GAEC Rizet","Rizet et fils"],["Ferme des Aubépins","Basdevant"],["Chèvrerie des Vifs"],["GAEC des Filletières","Chèvrerie des Filletières"],["GAEC des Bien Vivants"],["Chaize"]],
"Rigotte de Condrieu":[["Fromagerie des 4 Fermes","Quatre Fermes"]],
"Brousse du Rove":[["Gouiran"],["La Cabro Estelado","Prioré"]],
"Bleu des Causses":[["GAEC de la Mésange","Bouquet"],["Société fromagère de Rodez"]],
"Bleu de Gex":[["Fromagerie de l'Abbaye","Abbaye de Chézery","Chézery"],["Coopérative du Haut-Jura","Les Moussières"],["Rietmann"],["Vagne"]],
"Bleu du Vercors-Sassenage":[["Vercors Lait"],["Les Champs Derrière"]],
"Mâconnais":[["Chevenet"]],
"Chevrotin":[["GAEC les Cabrettes","Les Cabrettes"]],
"Rocamadour":[["L'Étoile du Quercy","Verdier"],["Les Fermiers de Rocamadour"]],
"Picodon":[["Peytot"],["Cavet"]],
"Pélardon":[["Mas de la Courme","GAEC Le Mas de la Courme"]],
"Cantal":[["Charrade","Marcel Charrade"],["Wälchli","Walchli"]],
"Salers":[["Charrade","Marcel Charrade"]],
"Fourme de Montbrison":[["Fromagère de Saint-Bonnet"],["Hautes Chaumes","Mons","Tarit"],["Ferme Plagne","Plagne"]],
"Brocciu":[["Ottavi"],["Fromagère Corse","Société Fromagère Corse"]],
"Pouligny-Saint-Pierre":[["Fromagerie d'Anjouin","Anjouin"],["Eurial"]],
"Chabichou du Poitou":[["Fromagerie des Gors","Des Gors"]],
"Brie de Melun":[["Rouzaire"]],
"Roquefort":[["Société","Roquefort Société","Société des Caves"],["Papillon"],["Gabriel Coulet","Coulet"],["Le Vieux Berger","Vieux Berger","Combes","Maison Combes"],["Carles"],["Vernières","Vernières Frères"],["Fromageries Occitanes","La Pastourelle"]],
"Comté":[["Marcel Petite","Fort Saint-Antoine"],["Juraflore","Arnaud"],["Rivoire-Jacquemin"],["Vagne"],["Monts et Terroirs"]],
"Mont d'Or":[["Juraflore","Arnaud"],["Badoz"],["Napiot"],["Les Monts de Joux"],["Michelin","Fromagerie Michelin"],["Sancey-Richard"],["Coopérative des Jarrons"],["Coopérative de Doubs"],["Le Toit du Doubs","Les Fourgs"],["Ferme Mamet"]],
"Morbier":[["Perrin Vermot"],["Monts et Terroirs"],["Les Monts de Joux"],["Ermitage"],["Fruitière du Mont Rivel"]],
"Camembert de Normandie":[["Gillot"],["Graindorge"],["Réaux"],["Domaine de Saint-Loup"],["Ferme Durand","Durand"],["Val de Sienne"],["Fromagère de Jort","Jort"]],
"Livarot":[["Graindorge"],["Fromagerie de la Houssaye","La Houssaye"],["Lanquetot"]],
"Pont-l'Évêque":[["Graindorge"],["Fromagerie de la Houssaye","La Houssaye"],["Lanquetot"]],
"Neufchâtel":[["Graindorge"]],
"Coulommiers":[["Président"],["Cœur de Lion"],["Le Rustique"]],
"Époisses":[["Berthaut"],["Gaugry"],["Germain"],["Lincet"],["Ferme des Marronniers"]],
"Chaource":[["Lincet"],["Gaugry"],["Fromagerie de Mussy","Mussy"],["Fromagerie de Vaudes","Vaudes"],["GAEC des Tourelles"],["GAEC Leclere"],["Pouillot"],["Ozérée"]],
"Langres":[["Germain"]],
"Soumaintrain":[["Gaugry"],["Berthaut"],["Leroux","Pascal Leroux"]],
"Brillat-Savarin":[["Lincet"]],
"Maroilles":[["Fauquet","Fromagers de Thiérache"],["Leduc","Maison Leduc"],["Lesire et Roger","Lesire"]],
"Brie de Meaux":[["Dongé"],["Rouzaire"]],
"Munster":[["Haxaire"]],
"Reblochon":[["Pochat & Fils","Pochat"],["Verdanet"],["Paccard","Joseph Paccard"]],
"Beaufort":[["Coopérative du Beaufortain","Coopérative laitière du Beaufortain"],["Pochat & Fils","Pochat"]],
"Tome des Bauges":[["Val d'Aillon"],["Coopérative de Lescheraines"],["Coopérative de La Compôte"],["Coopérative de Gruffy"],["Coopérative de Trévignin"]],
"Saint-Nectaire":[["Dischamp"],["Fromageries Occitanes"]],
"Fourme d'Ambert":[["Fromagère du Livradois","Société Fromagère du Livradois","Livradois"],["Laqueuille"],["Fromagère de Saint-Bonnet"]],
"Bleu d'Auvergne":[["Fromagère du Livradois","Société Fromagère du Livradois","Livradois"],["Laqueuille"]],
"Laguiole":[["Jeune Montagne"]],
"Ossau-Iraty":[["Agour"],["Onetik"],["Istara"]],
"Sainte-Maure de Touraine":[["Jacquin"]],
"Selles-sur-Cher":[["Fromagerie Moreau","Moreau"],["Fromagerie d'Anjouin","Anjouin"],["Jacquin"]],
"Valençay":[["La Cloche d'Or","Cloche d'Or"]],
"Crottin de Chavignol":[["Dubois-Boulay"],["Fromagerie Couet","Couet"]],
"Banon":[["Fromagerie de Banon"]]
};
const marques=f=>(PRODUCTEURS[f.n]||[]).flat();
// Raccourcis sous la barre de recherche
document.addEventListener('DOMContentLoaded',()=>{
 const q=document.querySelector('#q');if(!q)return;
 const noms=[...new Set(Object.values(PRODUCTEURS).flat().map(p=>p[0]))];
 const tete=['Société','Papillon','Le Vieux Berger','Gabriel Coulet','Marcel Petite','Juraflore','Berthaut','Graindorge'];
 noms.sort((a,b)=>((tete.indexOf(a)+1)||99)-((tete.indexOf(b)+1)||99)||a.localeCompare(b,'fr'));
 const titre=document.createElement('div');titre.className='etiq';titre.textContent='Fabricants';
 const r=document.createElement('div');r.className='row';r.id='ffab';r.style.cssText='flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none';
 r.innerHTML=noms.map(n=>`<button class="chip" data-fab="${n}" aria-pressed="false" style="flex:none">${n}</button>`).join('');
 q.after(titre,r);
 const maj=()=>r.querySelectorAll('[data-fab]').forEach(b=>b.setAttribute('aria-pressed',q.value==b.dataset.fab));
 r.addEventListener('click',e=>{const b=e.target.closest('[data-fab]');if(!b)return;e.stopPropagation();q.value=q.value==b.dataset.fab?'':b.dataset.fab;q.dispatchEvent(new Event('input',{bubbles:true}));maj()});
 q.addEventListener('input',maj);
});
