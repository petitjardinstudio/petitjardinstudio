// Cépages supplémentaires (repères de connaissance générale). B blanc, N noir, R rosé/gris.
const PLUS=`Argentine|Criolla Grande~R~ancien cépage de vins simples;Pedro Giménez~B~blanc courant, distinct du Pedro Ximénez;Cereza~R~raisin rosé d'Argentine
Chili|Moscatel de Alejandría~B~muscat, aussi distillé en pisco;Carignan~N~vieilles vignes du Maule
États-Unis|Petite Sirah~N~nom américain du Durif;Norton~N~rouge de Virginie;Concord~N~raisin américain (jus, gelée);Catawba~R~hybride américain ancien;Niagara~B~blanc très fruité
Canada|Vidal~B~base des vins de glace;Baco noir~N~hybride rouge de l'Ontario
Mexique|Nebbiolo~N~cultivé en Basse-Californie
Brésil|Moscato~B~base d'effervescents;Isabella~N~hybride américain répandu
Pérou|Quebranta~N~cépage du pisco;Italia~B~muscat utilisé en pisco
Bolivie|Muscat d'Alexandrie~B~sert au vin et au singani
Italie|Barbera~N~rouge vif du Piémont;Dolcetto~N~rouge souple du Piémont;Montepulciano~N~rouge des Abruzzes;Primitivo~N~rouge des Pouilles;Nero d'Avola~N~grand rouge de Sicile;Aglianico~N~rouge tannique du Sud;Corvina~N~base du Valpolicella et de l'Amarone;Rondinella~N~assemblée avec la Corvina;Sagrantino~N~très tannique, Ombrie;Lagrein~N~rouge du Haut-Adige;Teroldego~N~rouge du Trentin;Refosco~N~rouge du Frioul;Negroamaro~N~rouge du Salento;Nerello Mascalese~N~rouge de l'Etna;Frappato~N~rouge léger de Sicile;Cannonau~N~nom sarde du Grenache;Lambrusco~N~rouge pétillant d'Émilie;Schiava~N~rouge léger du Haut-Adige;Trebbiano~B~nom italien de l'Ugni Blanc;Pinot Grigio~R~nom italien du Pinot Gris;Garganega~B~base du Soave;Verdicchio~B~blanc des Marches;Fiano~B~blanc de Campanie;Greco~B~blanc de Campanie;Falanghina~B~blanc de Campanie;Cortese~B~base du Gavi;Arneis~B~blanc du Piémont;Friulano~B~blanc du Frioul;Ribolla Gialla~B~souvent en vin orange;Grillo~B~blanc sicilien;Catarratto~B~très planté en Sicile;Carricante~B~blanc de l'Etna;Vernaccia~B~San Gimignano;Pecorino~B~blanc des Abruzzes
Espagne|Monastrell~N~nom espagnol du Mourvèdre;Mencía~N~rouge du Bierzo;Bobal~N~rouge de Valence;Graciano~N~appoint en Rioja;Callet~N~rouge de Majorque;Verdejo~B~blanc de Rueda;Godello~B~blanc de Galice;Treixadura~B~blanc du Ribeiro;Macabeo~B~base du cava;Xarel·lo~B~base du cava;Parellada~B~base du cava;Palomino~B~base du xérès;Pedro Ximénez~B~xérès très doux;Hondarrabi Zuri~B~base du txakoli;Listán Negro~N~rouge des Canaries
Portugal|Touriga Franca~N~pilier du Douro;Tinta Roriz~N~nom local du Tempranillo;Baga~N~rouge tannique de Bairrada;Castelão~N~rouge du Sud;Trincadeira~N~rouge de l'Alentejo;Arinto~B~blanc vif;Encruzado~B~blanc du Dão;Loureiro~B~Vinho Verde;Sercial~B~madère sec;Verdelho~B~madère demi-sec;Bual~B~madère demi-doux;Malvasia~B~madère doux
Allemagne|Müller-Thurgau~B~croisement précoce;Silvaner~B~blanc de Franconie;Kerner~B~croisement aromatique;Scheurebe~B~blanc aux arômes de cassis;Bacchus~B~blanc aromatique;Dornfelder~N~rouge coloré;Portugieser~N~rouge léger;Trollinger~N~rouge du Wurtemberg;Lemberger~N~rouge épicé
Autriche|Blaufränkisch~N~rouge épicé;Saint Laurent~N~rouge proche en style du Pinot;Welschriesling~B~sec ou liquoreux;Neuburger~B~blanc rond;Rotgipfler~B~blanc de la Thermenregion
Suisse|Fendant~B~nom valaisan du Chasselas;Petite Arvine~B~blanc salin du Valais;Amigne~B~spécialité de Vétroz;Humagne Rouge~N~rouge du Valais;Cornalin~N~ancien rouge du Valais;Gamaret~N~croisement suisse
Luxembourg|Rivaner~B~nom local du Müller-Thurgau;Auxerrois~B~blanc souple
Angleterre|Bacchus~B~blanc tranquille phare;Seyval Blanc~B~hybride adapté au climat frais
Slovénie|Rebula~B~vins orange;Teran~N~rouge du Karst
Croatie|Plavac Mali~N~rouge de Dalmatie;Graševina~B~nom local du Welschriesling;Pošip~B~blanc de Korčula;Malvazija Istarska~B~blanc d'Istrie
Serbie|Prokupac~N~ancien rouge des Balkans;Tamjanika~B~muscat local
Monténégro|Vranac~N~rouge coloré
Macédoine du Nord|Kratošija~N~identique au Zinfandel;Smederevka~B~blanc courant
Albanie|Kallmet~N~rouge du Nord;Shesh i Bardhë~B~blanc local
Bulgarie|Mavrud~N~rouge de Thrace;Melnik~N~rouge du Sud-Ouest;Dimiat~B~blanc ancien
Roumanie|Fetească Neagră~N~rouge phare;Fetească Albă~B~blanc ancien;Tămâioasă Românească~B~muscat local
Moldavie|Rară Neagră~N~rouge local;Fetească Regală~B~blanc courant
Ukraine|Odessa Black~N~croisement très coloré
Hongrie|Hárslevelű~B~assemblé au Furmint;Kadarka~N~rouge épicé;Olaszrizling~B~nom local du Welschriesling;Juhfark~B~blanc volcanique
Tchéquie|Pálava~B~croisement aromatique
Slovaquie|Devín~B~croisement aromatique
Grèce|Moschofilero~R~blanc aromatique du Péloponnèse;Savatiano~B~base du retsina;Roditis~R~blancs légers;Malagousia~B~blanc parfumé;Vidiano~B~blanc de Crète;Mavrodaphne~N~vin doux de Patras;Limnio~N~cité dès l'Antiquité
Chypre|Mavro~N~base de la Commandaria;Xynisteri~B~blanc principal
Turquie|Öküzgözü~N~rouge d'Anatolie orientale;Boğazkere~N~rouge très tannique;Narince~B~blanc local;Kalecik Karası~N~rouge léger
Arménie|Areni~N~rouge emblématique;Voskehat~B~blanc ancien
Géorgie|Mtsvane~B~blanc aromatique;Kisi~B~vins en qvevri
Liban|Obaideh~B~blanc ancien;Merwah~B~blanc de montagne;Cinsault~N~très présent dans la Bekaa
Israël|Argaman~N~croisement local;Marawi~B~cépage local ancien
Maroc|Cinsault~N~rouges et gris
Algérie|Carignan~N~historiquement très planté
Tunisie|Muscat d'Alexandrie~B~muscats secs et doux
Afrique du Sud|Colombard~B~très planté
Chine|Cabernet Gernischt~N~identifié comme Carmenère;Marselan~N~croisement français en plein essor;Longyan~B~Œil de dragon
Japon|Muscat Bailey A~N~croisement japonais
Inde|Bangalore Blue~N~hybride local
Australie|Mataro~N~nom local du Mourvèdre;Muscadelle~B~vins mutés de Rutherglen
Nouvelle-Zélande|Pinot Gris~R~en forte hausse`;
const GEO={"Canada":["Amériques",-80,44],"Mexique":["Amériques",-116,32],"Brésil":["Amériques",-51.5,-29],"Pérou":["Amériques",-76,-14],"Bolivie":["Amériques",-64.7,-21.5],"Suisse":["Europe",7.3,46.2],"Luxembourg":["Europe",6.2,49.6],"Angleterre":["Europe",0,51],"Slovénie":["Europe",14,46],"Croatie":["Europe",16.5,43.5],"Serbie":["Europe",21,44],"Monténégro":["Europe",19,42.3],"Macédoine du Nord":["Europe",22,41.5],"Albanie":["Europe",20,41],"Bulgarie":["Europe",25,42],"Roumanie":["Europe",26,45.5],"Moldavie":["Europe",28.8,47],"Ukraine":["Europe",31,46.5],"Tchéquie":["Europe",16.6,49],"Slovaquie":["Europe",18,48],"Chypre":["Asie",33,35],"Turquie":["Asie",33,39],"Arménie":["Asie",45,40],"Liban":["Asie",36,33.8],"Israël":["Asie",35,32],"Chine":["Asie",106,38],"Inde":["Asie",75,16],"Maroc":["Afrique",-6,34],"Algérie":["Afrique",0,35.5],"Tunisie":["Afrique",10,36.5]};
const COUL={B:"Blanc",N:"Rouge",R:"Peau rose ou grise"};
PLUS.split("\n").forEach(l=>{const i=l.indexOf("|"),nom=l.slice(0,i);let p=PAYS.find(x=>x[0]==nom);
 if(!p){const g=GEO[nom];p=[nom,g[0],g[1],g[2],[]];PAYS.push(p)}
 l.slice(i+1).split(";").forEach(c=>{const[n,k,t]=c.split("~");if(p[4].some(x=>x[0]==n))return;
  const f=G.find(g=>g.n==n||g.off==n);p[4].push([n,f?f.n:"",COUL[k]+" · "+t])})});
// Notes de goût pour des cépages français qui n'avaient que le classement
const NOTES=`Abouriou~coloré, fruits noirs, précoce
Arbane~rare blanc de Champagne, vif
Arrufiac~blanc du Saint-Mont, fin
Aubin~blanc rare de Lorraine
Aubun~rouge du Midi, souple
Auxerrois~blanc rond, peu acide
Baco blanc~hybride utilisé pour l'armagnac
Baroque~blanc du Tursan
Biancu Gentile~blanc corse aromatique
Brun argenté~rouge frais du Rhône sud
Caladoc~croisement Grenache × Côt, coloré
Calitor~rouge léger de Provence
César~rouge tannique de l'Yonne
Chasan~blanc précoce, rond
Chatus~rouge tannique d'Ardèche
Counoise~rouge frais et poivré du Rhône
Courbu~blanc du Pacherenc et du Jurançon
Durif~très coloré et tannique
Folle blanche~très vif, Gros Plant et armagnac
Genovèse~blanc corse
Gringet~blanc rare de Savoie
Jurançon noir~rouge léger du Sud-Ouest
Len de l'El~blanc de Gaillac, ample
Lledoner pelut~cousin velu du Grenache
Macabeu~blanc du Roussillon, floral
Manseng noir~rouge coloré du Béarn
Marselan~croisement Cabernet Sauvignon × Grenache
Merlot blanc~blanc rare du Bordelais
Mollard~rouge des Hautes-Alpes
Mondeuse blanche~blanc rare, parent de la Syrah
Persan~rouge savoyard de garde
Petit Courbu~blanc fin des Pyrénées
Petit Meslier~blanc rare et vif de Champagne
Prunelard~rouge du Tarn, parent du Côt
Romorantin~blanc de Cour-Cheverny, tendu
Sacy~blanc vif pour crémants
Sauvignon gris~plus rond que le Sauvignon Blanc
Terret blanc~blanc frais du Languedoc
Tressot~vieux rouge de l'Yonne
Verdesse~blanc aromatique de l'Isère`;
(()=>{const notes=Object.fromEntries(NOTES.split("\n").map(l=>l.split("~"))),d=document.querySelector("#d");
 new MutationObserver(()=>{const h=d.querySelector("h2"),f=d.querySelector(".close");if(!h||!f||d.querySelector(".note")||!notes[h.textContent])return;
  f.insertAdjacentHTML("beforebegin",`<div class="note"><h3>EN BREF</h3><p>${notes[h.textContent]}</p></div>`)}).observe(d,{childList:true})})();
