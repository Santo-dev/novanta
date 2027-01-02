# Novanta 3D

App de résultats de foot de Santo, pensée d'abord pour iPhone. Équipes : AC Milan, RAAL, Palermo. Championnats : Serie A, Serie B, Jupiler Pro League et coupes, plus Premier League, Liga, Bundesliga, Ligue 1, Ligue 2, Liga Portugal et Eredivisie. Répondre en français.

## Démarrer
Page statique, sans étape de construction. `python3 -m http.server` à la racine, puis ouvrir la page.
Captures d'écran : dans `tests/`, `npm install`, puis `node captures.mjs exemple.json` (Chrome attendu dans `/usr/bin/google-chrome`). Avec `FAUX=1`, ESPN est imité (chiffres inventés, pour les tests seulement). L'adresse `#test` expose `window.novanta`.

## Fichiers
- `app.js` : écrans, navigation, défilement. `style.css` : style
- `monde.js` : moteur 3D (Three.js 0.180 chargé par jsdelivr) : maillots, stades, joueurs, buts, étiquettes du onze
- `silhouettes.js` : les joueurs en 3D. Un volume articulé (12 os) et une texture par joueur, donc un seul dessin chacun, plus ses ombres. Attitudes : `poser` (course), `frapper`, `teter`, `lancer`, `plonger`, `feter`, `devier`, `regretter`
- `kits.js`, `stades.js` : une ligne par maillot ou par stade
- `stades-europe.js` : les 130 stades des clubs d'`europe.js`, une ligne chacun (nom, forme, couleurs, éléments reconnaissables : pylônes, arcs, enveloppe lumineuse, falaise, rivière, chantier). La liste des champs est en tête du fichier, leur dessin dans `elements()` de `monde.js`. Noms et capacités relevés le 30 décembre 2026 ; formes et couleurs de sièges simplifiées, pas vérifiées une à une. `note` s'affiche sous le stade
- `donnees.js` : lecture d'ESPN. `data.js`, `matchs.js` : aperçu embarqué du 24 décembre 2026. `logos.js` : logos
- `joueurs.js` : effectifs, fiche et classements des joueurs, duel, stats et tirs d'un match, questions sur un club. Les écrans sont dans `app.js`
- `europe.js` : les sept championnats sans favori, une ligne par club (nom, classement relevé, maillot aux couleurs traditionnelles). Leurs matchs se chargent à l'ouverture (`suivre` dans `donnees.js`)
- `coupes.js` : coupe de Belgique (absente d'ESPN : relevé embarqué, puis TheSportsDB, au plus 30 appels par minute), logos des petits clubs et des compétitions
- `robot/videos.mjs` : robot lancé par GitHub toutes les 30 minutes (`.github/workflows/videos.yml`). Il lit les flux publics des chaînes YouTube officielles (sans clé) et les scores d'ESPN, et écrit `videos.json` sur la branche `videos`, relu par l'app (`chargerVideos`). Une vidéo ne vaut que pour un match. `etat`, dans `videos.json`, dit chaîne par chaîne ce qui a été lu, reconnu ou écarté : à regarder en premier si des résumés manquent. ESPN refuse les plages de dates (erreur 400) : demander un jour ou un mois. `robot/depart.json` : 33 résumés vérifiés à la main, jamais remplacés. Test : `node robot/test.mjs`
- `icone-*.png`, `manifest.webmanifest` : icône et nom « 90 » sur l'écran d'accueil

## Règles
- Fluidité avant tout. Jamais de flou au-dessus de la 3D sur téléphone. La 3D se fige pendant le défilement.
- La hauteur de la feuille ne doit jamais changer pendant le défilement : pas de cartes qui se transforment. Garder les cartes « Matchs joués / À venir » avec leurs petits logos.
- On doit pouvoir défiler depuis n'importe quelle zone et revenir facilement à l'aperçu.
- Vestiaire, deux positions de la feuille : accueil (maillots en grand, choix du championnat, club, forme, prochain et dernier match), ou feuille entièrement montée avec toutes les infos (zone du bas touchée, ou feuille tirée). Pas de vue intermédiaire : les maillots ne rétrécissent jamais. Toucher le maillot le retourne (nom et place au dos), rien d'autre.
- Glisser d'un maillot à l'autre doit rester parfaitement fluide : pendant le geste, ne changer que `.tete-club`, sans la bouger ; le reste attend (`suiteClub`).
- Écran d'accueil : Matchs, à la date du jour (choix de Santo, 2 janvier 2027). Le logo y ramène. Onglets dans cet ordre : Matchs, Vestiaire, Joueurs, Classement (`RACINES` doit suivre l'ordre d'`index.html`).
- Ouverture de l'app : `#intro` dans `index.html`, `ouvrir()` dans `app.js`. N'animer que `transform` et `opacity`. Ordre : logo, barre vide, maillots un par un, infos. Pas d'ouverture avec `#test`.
- À chaque mise en ligne, augmenter `?v=` partout (`index.html` et l'import de `monde.js` dans `app.js`) : l'app s'en sert pour se mettre à jour seule.
- Ordre des championnats : `ORDRE` et `rangees()` (`donnees.js`), choisi dans les réglages (`prefs.ordre`, absent tant que l'ordre conseillé est gardé). Toute liste de championnats à l'écran passe par `rangees()` ou `pros()`. Par défaut, un ordre neutre pensé pour les futurs utilisateurs, jamais d'après les équipes de Santo : Europe, premières divisions selon le classement UEFA des pays, deuxièmes divisions, coupes nationales.
- Maillots : une seule surface lisse (`vol` dans `monde.js`), épaules pleines comme portées, une coupe par col (rond, v, polo).
- Couleurs des deux clubs d'un match (barres, tirs, ligne du temps, « En vue », listes) : toujours par `couleursMatch` / `deuxClubs` (`app.js`), jamais `teinte` directement. Si elles sont trop proches, elles reprennent celles des maillots montrés en haut (`tenuesMatch`).
- Fiche d'un match : ligne du temps, domicile à gauche, extérieur à droite. Onze : buts, cartons, remplaçants et minute.
- Matchs, filtre « Tout » : les matchs des clubs favoris d'abord (« Mes équipes »), avant le direct et les championnats, jamais en double. Étoile bleue à facettes (`ETOILE`) à côté du nom d'un favori, dans toutes les listes de matchs.
- Barre des dates : un groupe `.mo` par mois, avec le mois et l'année en position collante (CSS seul, rien à calculer pendant le défilement).
- Équipes favorites : `prefs.favs`, de 1 à 12 clubs de n'importe quel championnat (`basculer`, `mesEquipes` dans `app.js`). On les choisit dans les réglages ou avec l'étoile sous le nom du club, dans Vestiaire. Par défaut : Milan, RAAL, Palermo.
- Règle de Santo (2 janvier 2027) : tout construire comme si l'app allait être publiée. Une source dont les conditions ne permettent pas la reprise dans une app publiée n'est pas ajoutée, même pour un essai. Point encore ouvert : ESPN, qui fournit presque toutes les données, n'a plus d'API publique depuis 2014 ; à remplacer par un fournisseur sous contrat avant publication.
- Onze probables : une seule méthode pour les dix championnats et les trois coupes d'Europe. `robot/histoire.mjs` garde les feuilles de match de la saison (`histoire.json`), `robot/estimation.mjs` donne à chaque joueur une chance d'être titulaire puis remplit le système habituel, `robot/onze.mjs` publie `onze.json` (branche `onze`, toutes les deux heures, matchs des cinq prochains jours, seulement le prochain de chaque club). Coefficients réglés sur 1 850 matchs ; mesure sur des matchs non vus : `MESURE`, 8,8 titulaires sur 11 en championnat, 7 à 8 en Europe. Pas de onze tant qu'un club a moins de trois matchs dans la saison. Cinquième jaune = suspendu, sauf en France.
- Une source par championnat peut s'ajouter au calcul (`lirePresse`, `POIDS`). Aujourd'hui : TuttoMercatoWeb en Serie A, reprise permise avec la source. Ne lire que le texte de la page de la journée, pas le tableau des pages de match (service protégé par une clé). Écartés : Pazzi di Fanta (usage non commercial), Sports Mole, la DH, Premier League et Fantasy. `bilan` compte `app`, `presse` et `mixte` par championnat : si `mixte` ne fait pas mieux que `app`, retirer la presse. Test : `node robot/test-onze.mjs`.
- Affichage sur la page (`blocOnze`) : un terrain dessiné, domicile en bas comme en 3D ; anneau en pointillé et « ou … » pour un poste disputé. Le toucher ouvre la 3D.
- Avant-match (`chargerAvant`, `avantMatch` dans `joueurs.js`) : forme, championnat, domicile ou extérieur, plus décisifs, derniers duels. Séries et bilans seulement si tous les matchs de championnat du club sont chargés (`saisonComplete`) ; sinon le bloc disparaît. Absents : « Sans doute suspendu » d'après les cartons partout, « Pas dans le onze probable » seulement quand une source de presse participe (`absent`). Les blessés ne sont pas connus.
- Match en cours : le score et la minute se voient partout sans toucher (étiquette du maillot, tuile du club, listes, section « En direct » de Matchs), en vert.
- Coupes d'Italie et de Belgique : leur filtre dans Matchs montre tous les tours, sans choisir de jour. Les dates des tours (`TOURS`, `DEMIS_BE`) sont à refaire chaque saison.
- Ce que l'app calcule elle-même (« Qui domine ? », « En vue ») est signalé à l'écran. ESPN ne donne tirs situés, duels, ballons touchés qu'en Serie A, coupe d'Italie et Europe, et les xG aussi en Premier League, Liga, Bundesliga et Ligue 1 (tirs situés à vérifier dans ces quatre-là) : ailleurs, le bloc disparaît, il n'est jamais rempli de zéros.
- Joueurs : effectifs gardés six heures sur l'appareil. Le maillot est montré de dos. Les maillots de joueurs hors écran rendent leur mémoire (`montrerMaillots`).
- Style : police Gantari, gris clairs et bleu, dégradés légers, angles arrondis, pas d'ombres, pas de jaune sauf le carton jaune. Mode jour et mode nuit.
- Maillots inspirés des modèles 2026-27 (couleurs traditionnelles seulement pour les clubs d'`europe.js`), sans sponsor ni marque.
- Buts en 3D : `suiteDuBut` (`donnees.js`) lit le relevé complet d'ESPN (`…/competitions/{id}/plays`, environ 1 500 gestes) et garde jusqu'à quatre ballons avant le tir, avec départ, arrivée, nom et numéro. `rejouer` (`monde.js`) suit ces positions. Entre deux gestes, ne jamais combler un trou par une course : si un adversaire a touché le ballon ou si la course est trop rapide pour être vraie, c'est le ballon qui voyage (`libre`, `via`). Les touches courtes d'un coéquipier (`ball-touch`, `blocked-pass` : remise, rebond, passe contrée) comptent comme un ballon (`g: 'relais'`) : ESPN n'en donne que le lieu, elles vont donc au geste suivant. Mesuré le 29 décembre 2026 : ESPN publie ces gestes par paquets, avec quelques minutes de retard, puis les corrige ; l'action est relue toutes les 30 s et n'est définitive (`definitif`) que six heures après le coup d'envoi. D'ici là, une pastille « Avant-première » (`pastilleBut`) le dit au-dessus du but. But contre son camp (`csc`) : le buteur porte le maillot de son équipe, pas celui de l'équipe qui marque. Il revient vers son but et touche le ballon sans le vouloir (`devier`, ou `teter`), puis se prend la tête et tombe à genoux (`regretter`) ; ni fête ni confettis. Si le gardien est en cause, c'est lui qui est montré. Vide en Pro League et Serie B : la passe est alors illustrée dans l'axe, sans côté, et `sourceBut` le dit. Peau, cheveux et chaussures sont tirés au hasard d'après le nom, jamais présentés comme réels.
- Action provisoire (moins de six heures après le coup d'envoi) : `rejouer` reçoit `sobre`. On ne montre que ce qui est connu : ballon, passeurs, buteur, vrais adversaires en duel. Ni défenseurs au hasard, ni plongeon. Penalty et mode sobre : gardien sur sa ligne, en silhouette transparente (`voiler`).
- Ensuite, défenseurs illustrés d'après des moyennes mesurées sur 84 vrais buts : 8 sur corner, 4 en contre, 5 sinon ; le gardien s'avance et reste battu sans plonger.
- Courses balle au pied : les horaires d'ESPN sont arrondis à la seconde, `lireSuite` garde donc une seconde de marge avant de refuser une course (`course`). Dribbles dans `pas`, temps réel dans `dt`, vraie place des adversaires dans `duels`, lieu d'un arrêt avant rebond dans `arret`.
- Vraie vidéo : dès qu'un résumé est trouvé, son bouton passe devant « Rejouer » et « Les buts ». Sinon, un lien vers une recherche YouTube (Premier League, Eredivisie, coupes : pas de chaîne suivie). On ouvre le résumé au début : la seconde du but n'est pas connue.
- Ne jamais inventer une donnée. Si ESPN ne donne pas la position d'un tir, l'écran dit que l'action est illustrée.
- iPhone, écran d'accueil : barre d'état en `default`. Avec `black-translucent`, iOS laisse en bas une bande où rien ne se dessine. Le style est lu à l'ajout de l'icône.

## À faire
1. Vérifier le direct de la coupe de Belgique pendant les quarts (2 au 4 février 2027) : l'offre gratuite de TheSportsDB donne peut-être le score avec retard.
2. Tester la fluidité sur un vrai iPhone.
3. Taille des noms des remplaçants sur le terrain.
4. Vrais modèles 2026-27 pour les clubs d'`europe.js`, à commencer par les plus connus.
5. Vérifier les buts 3D (version 21) sur des buts jamais utilisés pour le réglage.
6. Détailler d'autres stades que San Siro, Easi Arena et Renzo Barbera, à partir de photos.
7. À l'été 2027, revoir les stades en travaux (`note` dans `stades-europe.js`) : Villa Park, Camp Nou, Elversberg, et le retour du Betis.
