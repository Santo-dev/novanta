/* Instantané ESPN du 23 décembre 2026 : sert d'aperçu quand la page ne peut pas joindre l'API en direct.
   Lignes « E » : id | ligue | date UTC | état | stade | domicile | score | extérieur | score | stats dom. | stats ext.
   (stats : possession, tirs, cadrés, corners, fautes)
   Lignes suivantes : code | minute | équipe | joueur | complément
   G but, P penalty, O csc (équipe = bénéficiaire), M penalty manqué, Y jaune, R rouge, S remplacement (entrant | sortant) */
window.SNAP_DATE = '2026-12-22';
window.SNAP = `
E|401915493|uefa.europa|2026-12-10T20:00Z|post|San Siro|103|3|366|0||
E|401875016|ita.1|2026-12-18T17:30Z|post|Stadio Benito Stirpe|4057|2|112|6|48.9,21,8,5,13|51.1,17,10,4,10
Y|8'|4057|T. Bobcek
Y|10'|112|M. Zaccagni
G|29'|112|F. Dele-Bashiru
Y|37'|112|R. Floriani
G|44'|112|G. Isaksen
G|46'|112|N. Rovella
G|55'|112|N. Rovella
Y|58'|112|M. Lazzari
Y|58'|4057|G. Cittadini
G|63'|112|M. Zaccagni
G|64'|112|D. Frattesi
P|82'|4057|A. Raimondo
G|86'|4057|R. Schmid
E|401874996|ita.1|2026-12-18T19:45Z|post|Via del Mare|113|1|110|5|31.9,18,8,8,14|68.1,8,7,1,8
G|15'|110|P. Esposito
G|17'|110|N. Barella
G|43'|110|N. Barella
G|55'|113|W. Geubbels
G|64'|110|M. Thuram
G|83'|110|A. Bonny
Y|88'|110|
E|401874973|ita.1|2026-12-19T14:00Z|post|Mapei Stadium|3997|4|115|1|58,24,8,10,12|42,9,2,3,14
Y|29'|115|P. Almqvist
G|40'|115|E. Valeri
Y|51'|3997|D. Berardi
Y|54'|115|M. Keita
Y|59'|115|N. Elphege
P|68'|3997|S. Esposito
Y|72'|115|A. Bernabé
Y|76'|115|C. Ordoñez
Y|79'|3997|B. Domínguez
Y|81'|115|V. Sierro
G|89'|3997|K. Thorstvedt
O|90'+1'|3997|E. Valeri
G|90'+6'|3997|B. Domínguez
E|401875044|ita.1|2026-12-19T17:00Z|post|San Siro|103|1|2572|1|50.8,17,4,7,16|49.2,13,3,5,11
S|27'|103|F. Tomori|M. Gila
G|40'|103|C. Pulisic|F. Tomori
S|60'|2572|Y. Couto|M. Caqueret
S|60'|2572|L. Milla|M. Kempf
G|62'|2572|N. Paz
S|66'|103|A. Jashari|D. Bartesaghi
S|78'|2572|I. Smolcic|A. Diao
S|85'|103|S. Diawara|S. Pavlovic
S|85'|103|O. Hutchinson|A. Cissè
S|85'|103|F. Camarda|G. Ramos
S|86'|2572|S. Ricci|M. Perrone
S|86'|2572|Kaiki|Á. Valle
E|401874813|ita.1|2026-12-19T19:45Z|post|Olimpico|104|0|111|3|65.3,13,5,8,9|34.7,16,10,3,12
G|18'|111|R. Kolo Muani
Y|39'|104|M. Soulé
P|42'|111|N. Woltemade
Y|44'|104|M. de Roon
Y|63'|104|E. Ndicka
Y|67'|111|T. Koopmeiners
G|79'|111|F. Conceição
E|401874836|ita.1|2026-12-20T11:30Z|post|Stadio Artemio Franchi|109|1|107|3|47.5,13,7,5,13|52.5,12,7,5,13
G|12'|109|M. Pellegrino
Y|19'|109|R. Dragusin
Y|34'|107|O. El Azzouzi
Y|37'|109|Viery
Y|41'|107|N. Zortea
Y|45'|109|C. Inao Oulaï
G|51'|107|M. Darmian
R|54'|109|C. Inao Oulaï
Y|59'|107|M. Darmian
P|66'|107|R. Piccoli
Y|79'|107|J. Miranda
G|87'|107|J. Odgaard
E|401874785|ita.1|2026-12-20T14:00Z|post|Stadio Olimpico Grande Torino|239|1|2925|0|51.6,13,5,6,14|48.4,12,5,6,11
Y|11'|239|N. Patterson
Y|30'|2925|Y. Mina
P|31'|239|R. Mandragora
Y|83'|239|C. Casadei
Y|86'|239|
Y|88'|239|Z. Aboukhlal
Y|90'+1'|239|L. Perri
E|401875118|ita.1|2026-12-20T14:00Z|post|Stadio Pier Luigi Penzo|17530|1|4007|2|52.8,6,3,2,4|47.2,17,4,3,7
G|21'|17530|A. Adams
Y|27'|17530|A. Hainaut
G|28'|4007|E. Akinsanmiro
Y|35'|4007|L. Colombo
Y|45'|17530|A. Adams
G|63'|4007|G. Varela
Y|63'|4007|G. Varela
Y|63'|17530|F. Stankovic
Y|81'|17530|J. Jesus
E|401875045|ita.1|2026-12-20T17:00Z|post|Stadio Luigi Ferraris|3263|0|118|2|56.8,9,2,3,15|43.2,13,8,4,12
Y|24'|3263|
G|68'|118|O. Zarraga
G|77'|118|I. Gueye
Y|83'|118|O. Zarraga
Y|90'+4'|118|E. Ebosse
Y|90'+4'|3263|Vitinha
E|401874777|ita.1|2026-12-20T19:45Z|post|New Balance Arena|105|2|114|2|54.3,11,4,1,7|45.7,18,5,7,9
G|15'|114|R. Højlund
P|40'|105|F. Kessié
G|45'+1'|114|S. McTominay
Y|55'|105|F. Kessié
G|65'|105|N. Krstovic
E|401899484|ita.2|2026-12-18T19:30Z|post|Stadio Marcantonio Bentegodi|119|2|4050|2|58.4,21,5,7,10|41.6,13,4,4,9
G|1'|4050|T. Berti
Y|18'|119|T. Slotsager
Y|32'|119|K. Sezonienko
Y|49'|4050|T. Berti
G|51'|119|T. Suslov
G|68'|119|D. Mosquera
Y|68'|4050|F. Baschirotto
Y|75'|4050|G. Pezzella
G|77'|4050|D. Stuckler
E|401899488|ita.2|2026-12-19T14:00Z|post|Stadio Ciro Vigorito|4059|4|3956|1|39.7,18,7,2,17|60.3,25,6,6,8
G|21'|4059|F. Salvemini
G|40'|4059|D. Okereke
G|45'|3956|I. Vural
Y|45'+6'|4059|D. Okereke
Y|51'|4059|M. Maita
G|57'|4059|C. Kouan
G|74'|4059|D. Okereke
Y|88'|4059|P. Simonetti
E|401899487|ita.2|2026-12-19T14:00Z|post|Stadio dei Marmi|3988|1|4055|1|36.1,15,4,3,24|63.9,16,6,7,12
G|9'|3988|F. Abiuso
Y|26'|4055|E. Adamo
Y|26'|4055|P. Enrici
Y|33'|4055|
Y|74'|3988|N. Belloni
Y|80'|3988|F. Oliana
P|89'|4055|W. Cheddira
E|401899483|ita.2|2026-12-19T14:00Z|post|Stadio Romeo Menti, Castellammare|3975|1|3991|2|36.4,9,2,8,17|63.6,8,4,7,8
P|9'|3975|A. Di Nardo
G|51'|3991|E. Gliozzi
Y|57'|3991|B. Tomasevic
Y|72'|3975|M. Bellich
Y|88'|3975|C. Pierobon
G|90'|3991|Jonathan Silva
E|401899481|ita.2|2026-12-19T14:00Z|post|Stadio Euganeo|3952|2|3337|0|37.9,6,4,2,11|62.1,17,3,1,20
G|7'|3952|A. Capelli
P|14'|3952|L. Moro
Y|33'|3337|M. Dalla Vecchia
Y|81'|3952|K. Varas Marcillo
Y|84'|3337|R. Pagano
E|401899482|ita.2|2026-12-19T14:00Z|post|Stadio Romeo Menti, Vicenza|120|0|11139|1|29.5,8,2,5,11|70.5,19,4,7,13
Y|14'|11139|D. Veroli
G|82'|11139|R. Burnete
Y|83'|120|M. Valoti
Y|88'|120|F. Costa
Y|89'|120|T. Corazza
E|401899485|ita.2|2026-12-19T16:15Z|post|Stadio Carlo Castellani|2574|2|2734|0|44.4,12,5,4,15|55.6,13,3,8,12
G|21'|2574|S. Shpendi
Y|34'|2574|D. Bembnista
Y|53'|2734|L. Henderson
Y|58'|2734|S. Gartenmann
R|61'|2734|S. Gartenmann
Y|63'|2734|L. Mezzotero
Y|82'|2574|S. Shpendi
G|84'|2574|E. Biondini
Y|90'+2'|2574|E. Biondini
E|401899489|ita.2|2026-12-19T18:30Z|post|Stadio Cino e Lillo Del Duca|3346|0|2573|2|56.6,6,1,2,14|43.4,14,2,5,16
G|10'|2573|G. Ambrosino
G|24'|2573|D. Tonoli
Y|38'|2573|S. Santoro
Y|50'|3346|M. Curado
Y|71'|2573|A. Bianco
R|76'|3346|N. Rizzo
E|401899486|ita.2|2026-12-20T14:00Z|post|Stadio Nicola Ceravolo|3257|1|3345|1|64.4,22,5,6,13|35.6,4,2,2,13
Y|11'|3345|M. Sala
G|16'|3345|M. Gilli
Y|58'|3345|M. Gilli
G|65'|3257|R. Frosinini
Y|90'|3257|E. Dorval
Y|90'+3'|3257|F. Tchaouna
E|401899480|ita.2|2026-12-20T16:15Z|post|Stadio Renzo Barbera|2923|5|11137|0|59.5,19,11,6,10|40.5,13,3,4,14
G|15'|2923|F. Ranocchia
Y|18'|11137|N. Previtali
G|30'|2923|D. Johnsen
Y|35'|2923|D. Johnsen
Y|38'|11137|T. Annoni
P|39'|2923|J. Pohjanpalo
S|45'|11137|B. Guiu|N. Previtali
Y|52'|2923|F. Ranocchia
S|62'|2923|Hernani|A. Palumbo
S|62'|2923|C. Gomes|F. Ranocchia
Y|62'|2923|J. Segre
S|65'|2923|N. Estévez|J. Segre
Y|68'|11137|L. Parodi
S|73'|11137|M. Valori|T. Annoni
G|74'|2923|Hernani
G|76'|2923|J. Pohjanpalo
S|78'|2923|A. Gabrielloni|D. Johnsen
S|78'|2923|F. Barba|G. Magnani
S|79'|11137|F. Forte|L. Cuppone
S|79'|11137|G. Costa|A. Franzoni
S|83'|11137|I. Marconi|A. Tiritiello
E|401878914|bel.1|2026-12-18T19:45Z|post|Bosuilstadion|17544|1|5579|0|45.2,14,2,3,19|54.8,14,3,8,15
Y|18'|5579|R. Nyakossi
G|39'|17544|L. Narh
Y|43'|17544|S. Renders
Y|65'|17544|L. Narh
Y|68'|5579|J. Lawrence
R|90'|17544|L. Schelfhout
Y|90'|5579|N. Dussenne
Y|90'|17544|A. Vermeeren
E|401878915|bel.1|2026-12-19T15:00Z|post|Freethielstadion|13450|1|7879|1|62.2,16,6,3,11|37.8,4,3,1,13
Y|21'|13450|E. Kaboré
G|29'|7879|S. Michez
Y|49'|13450|C. Janssens
Y|49'|7879|D. Salifou
G|50'|13450|J. Margaritha
E|401878913|bel.1|2026-12-19T17:15Z|post|Jan Breydel|3610|3|4691|3|60.9,11,7,6,17|39.1,18,13,2,14
Y|14'|4691|Y. Cappelle
Y|21'|4691|D. Asare
G|32'|3610|A. Ouattara
G|45'|4691|M. Aké
G|48'|3610|B. Akinsola
G|54'|4691|T. Hedl
G|56'|4691|T. Hedl
Y|65'|3610|G. Magnée
G|90'+3'|3610|E. Kakou
Y|90'+6'|4691|S. Ujka
E|401878911|bel.1|2026-12-19T19:45Z|post|Soeverein Stadion|22269|3|131235|3|66.6,16,7,5,7|33.4,12,5,0,11
S|25'|22269|T. Gooijer|S. Adewoye
Y|29'|131235|N. Gillot
G|39'|22269|D. Konadu
G|45'+1'|131235|Z. Gruber
S|45'|131235|T. Lutonda|N. Gillot
G|48'|22269|L. Schoofs
S|61'|22269|T. Reyners|J. Talvitie
S|70'|131235|M. Wade|M. Courcoul
S|70'|131235|A. Tajaouart|Z. Gruber
S|70'|131235|E. Filet|L. Rousseau
Y|72'|22269|D. Konadu
S|77'|22269|R. Seuntjens|S. Appuah
G|80'|131235|E. Filet
M|85'|131235|E. Filet
G|88'|131235|E. Filet
S|90'+1'|131235|Q. Benaets|M. Ubandoma
G|90'+6'|22269|R. Seuntjens
E|401878912|bel.1|2026-12-19T19:45Z|post|Stade du Pays de Charleroi|3616|2|938|3|55.8,17,7,4,6|44.2,11,7,7,11
G|34'|938|K. Amaro
G|41'|3616|J. Romsaas
G|47'|938|B. Heynen
G|56'|938|A. Bibout
G|90'|3616|A. Bojang
E|401878910|bel.1|2026-12-20T12:30Z|post|Stade Maurice Dufrasne|559|0|441|2|52.7,11,1,4,20|47.3,9,6,3,18
Y|21'|441|M. Cvetkovic
Y|27'|441|A. Bertaccini
G|31'|441|M. Winkler
Y|35'|441|M. Winkler
Y|48'|441|G. Biancone
Y|62'|559|I. Karamoko
Y|76'|441|L. Augustinsson
G|79'|441|T. Aasgaard
Y|90'+4'|559|H. Lawrence
E|401878909|bel.1|2026-12-20T15:00Z|post|Stayen|936|5|5786|1|60.6,16,6,6,9|39.4,7,4,5,14
Y|12'|5786|B. Dejaegere
G|21'|936|S. Bazdar
P|25'|936|I. Sebaoui
Y|29'|936|N. Ishiwatari
O|52'|936|A. Drouhin
G|58'|936|N. Mbuku
G|70'|5786|L. De Smet
G|76'|936|A. Muja
E|401878908|bel.1|2026-12-20T17:30Z|post|Stade Joseph Marien|5807|2|570|2|42.9,23,8,7,10|57.1,6,2,2,11
G|4'|5807|K. Van De Perre
O|28'|570|M. Sylla
G|32'|5807|K. Rodríguez
Y|58'|570|F. Lemarechal
Y|65'|5807|G. Smith
G|73'|570|N. Tresoldi
Y|78'|570|B. Mechele
Y|82'|5807|
E|401878907|bel.1|2026-12-20T18:15Z|post|Het Kuipje|606|3|3611|2|40.5,12,8,4,14|59.5,23,10,10,10
G|13'|606|I. Sakamoto
Y|18'|606|N. Bassette
Y|28'|3611|M. Diallo
G|29'|606|N. Bassette
Y|63'|3611|Tiago Araújo
G|71'|606|S. Saito
G|87'|3611|J. Vergara Ortega
G|90'+2'|3611|J. Vergara Ortega
E|401928184|ita.super_cup|2026-12-22T20:00Z|post|San Siro|110|1|112|2|62.1,20,5,7,7|37.9,17,8,4,16
Y|27'|110|B. Pavard
G|29'|112|G. Isaksen
G|56'|112|G. Isaksen
Y|70'|112|N. Rovella
G|76'|110|D. Spence
Y|88'|110|M. Akanji
Y|88'|112|R. Floriani
E|401878906|bel.1|2026-12-26T12:30Z|pre|Jan Breydel Stadium|570|0|3616|0||
E|401878903|bel.1|2026-12-26T15:00Z|pre|Guldensporenstadion|5786|0|3610|0||
E|401899478|ita.2|2026-12-26T16:15Z|pre|Partenio|4055|0|3975|0||
E|401878902|bel.1|2026-12-26T17:15Z|pre|King Power at Den Dreef Stadion|5579|0|606|0||
E|401878899|bel.1|2026-12-26T19:45Z|pre|Easi Arena|131235|0|13450|0||
E|401878898|bel.1|2026-12-26T19:45Z|pre|Stade Maurice Dufrasne|559|0|5807|0||
E|401899473|ita.2|2026-12-27T11:30Z|pre|Stadio Alberto Braglia|2573|0|2923|0||
E|401878901|bel.1|2026-12-27T12:30Z|pre|Lotto Park|441|0|936|0||
E|401899479|ita.2|2026-12-27T14:00Z|pre|Stadio Città di Arezzo|3345|0|120|0||
E|401899477|ita.2|2026-12-27T14:00Z|pre|Stadio Nicola Ceravolo|3257|0|2574|0||
E|401899475|ita.2|2026-12-27T14:00Z|pre|Stadio Giovanni Zini|4050|0|3346|0||
E|401899474|ita.2|2026-12-27T14:00Z|pre|Stadio Danilo Martelli|3991|0|3952|0||
E|401899471|ita.2|2026-12-27T14:00Z|pre|Stadio Druso|11139|0|3988|0||
E|401899470|ita.2|2026-12-27T14:00Z|pre|Comunale Aldo Gastaldi|11137|0|4059|0||
E|401878905|bel.1|2026-12-27T15:00Z|pre|Cegeka Arena|938|0|22269|0||
E|401899476|ita.2|2026-12-27T16:15Z|pre|Stadio Dino Manuzzi|3337|0|3956|0||
E|401878904|bel.1|2026-12-27T17:30Z|pre|Ghelamco Arena|3611|0|17544|0||
E|401878900|bel.1|2026-12-27T18:15Z|pre|AFAS Stadion|7879|0|4691|0||
E|401899472|ita.2|2026-12-27T18:30Z|pre|Stadio Luigi Ferraris|2734|0|119|0||
E|401875057|ita.1|2027-01-02T11:30Z|pre|Unipol Domus|2925|0|3263|0||
E|401875014|ita.1|2027-01-02T14:00Z|pre|Stadio Artemio Franchi|109|0|112|0||
E|401875042|ita.1|2027-01-02T14:00Z|pre|Stadio Olimpico Grande Torino|239|0|17530|0||
E|401875076|ita.1|2027-01-02T17:00Z|pre|Olimpico|104|0|4057|0||
E|401874986|ita.1|2027-01-02T19:45Z|pre|U-Power Stadium|4007|0|103|0||
E|401874793|ita.1|2027-01-03T11:30Z|pre|San Siro|110|0|3997|0||
E|401874830|ita.1|2027-01-03T14:00Z|pre|Giuseppe Sinigaglia|2572|0|113|0||
E|401874770|ita.1|2027-01-03T14:00Z|pre|Stadio Friuli|118|0|105|0||
E|401875020|ita.1|2027-01-03T17:00Z|pre|Ennio Tardini|115|0|114|0||
E|401875000|ita.1|2027-01-03T19:45Z|pre|Renato Dall'Ara|107|0|111|0||
E|401875126|ita.1|2027-01-05T17:30Z|pre|Stadio Luigi Ferraris|3263|0|4007|0||
E|401875099|ita.1|2027-01-05T17:30Z|pre|Stadio Pier Luigi Penzo|17530|0|104|0||
E|401875034|ita.1|2027-01-05T19:45Z|pre|San Siro|103|0|109|0||
E|401875070|ita.1|2027-01-06T11:30Z|pre|Allianz Stadium|111|0|239|0||
E|401875087|ita.1|2027-01-06T14:00Z|pre|Stadio Benito Stirpe|4057|0|107|0||
E|401875033|ita.1|2027-01-06T14:00Z|pre|Via del Mare|113|0|115|0||
E|401874843|ita.1|2027-01-06T17:00Z|pre|New Balance Arena|105|0|2572|0||
E|401874778|ita.1|2027-01-06T19:45Z|pre|Olimpico|112|0|110|0||
E|401874999|ita.1|2027-01-07T17:30Z|pre|Mapei Stadium|3997|0|118|0||
E|401874787|ita.1|2027-01-07T19:45Z|pre|Stadio Diego Armando Maradona|114|0|2925|0||
`;
/* Clubs : id → nom affiché. Le logo est logos/<id>.png, sinon celui d'ESPN. */
window.TEAMS = {
  'ita.1': {105:'Atalanta',107:'Bologna',2925:'Cagliari',2572:'Como',109:'Fiorentina',4057:'Frosinone',3263:'Genoa',110:'Inter',111:'Juventus',112:'Lazio',113:'Lecce',103:'AC Milan',4007:'Monza',114:'Napoli',115:'Parma',104:'Roma',3997:'Sassuolo',239:'Torino',118:'Udinese',17530:'Venezia'},
  'bel.1': {441:'Anderlecht',17544:'Antwerp',13450:'SK Beveren',3610:'Cercle Brugge',3616:'Charleroi',570:'Club Brugge',938:'Genk',3611:'La Gantoise',5786:'Courtrai',5579:'OH Leuven',22269:'Lommel SK',7879:'Malines',131235:'RAAL La Louvière',936:'Saint-Trond',559:'Standard',5807:'Union SG',606:'Westerlo',4691:'Zulte Waregem'},
  'ita.2': {3345:'Arezzo',3346:'Ascoli',4055:'Avellino',4059:'Benevento',3988:'Carrarese',3257:'Catanzaro',3337:'Cesena',4050:'Cremonese',2574:'Empoli',119:'Hellas Verona',3975:'Juve Stabia',3991:'Mantova',2573:'Modena',3952:'Padova',2923:'Palermo',3956:'Pisa',2734:'Sampdoria',11139:'Südtirol',120:'Vicenza',11137:'Virtus Entella'},
  autres: {366:'Sunderland',490:'Levski Sofia',435:'Olympiacos',622:'Ferencváros'}
};
/* Jours de match connus (points dans le calendrier). En direct, remplacés par le calendrier d'ESPN. */
window.CAL = {
  'ita.1':'2026-12-04,05,06,07,11,12,13,14,18,19,20;2027-01-02,03,05,06,07,09,10,11,15,16,17,18,22,23,24,25,31',
  'ita.2':'2026-12-04,05,06,08,09,12,13,18,19,20,26,27;2027-01-09,10,15,16,17,22,23,24,29,30,31',
  'bel.1':'2026-12-11,12,13,18,19,20,26,27;2027-01-15,16,17,22,23,24,29,30,31',
  'ita.super_cup':'2026-12-22'
};
/* Parcours des trois favoris par défaut (aperçu) : id | ligue | date UTC | état | stade | domicile | score | extérieur | score | mention
   Mention : P = tirs au but, H = heure à confirmer */
/* PARCOURS est dans matchs.js */
/* Détail des matchs précédents : D | id | stats dom. | stats ext., puis les mêmes codes que SNAP */
window.DETAILS = `
D|401875028|52.4,13,8,3,8|47.6,13,7,5,6
S|21'|114|B. Badiashile|S. Beukema
S|45'|114|M. Politano|Giovane
G|46'|103|C. Pulisic
G|52'|114|S. McTominay|K. De Bruyne
S|61'|114|F. Anguissa|K. De Bruyne
S|66'|103|A. Cissè|O. Hutchinson
S|66'|103|D. Bartesaghi|F. Tomori
S|72'|114|A. Santos|N. Lang
S|72'|114|S. Lobotka|B. Gilmour
Y|73'|114|M. Olivera
S|80'|103|S. Diawara|M. Gila
S|80'|103|A. Jashari|Y. Musah
Y|90'+2'|103|L. Modric
Y|90'+4'|103|G. Ramos
D|401915493|57.7,14,8,2,7|42.3,8,4,4,10
S|9'|366|T. Hume|N. Sadiki
G|12'|103|G. Ramos|A. Jashari
G|34'|103|A. Jashari
G|38'|103|F. Camarda|O. Hutchinson
S|45'|103|S. Diawara|S. Pavlovic
S|66'|366|T. Tutierov|W. Isidor
S|66'|366|C. Rigg|J. Ahoka
S|67'|103|D. Moreira|O. Hutchinson
S|67'|103|C. Pulisic|G. Ramos
S|67'|103|L. Modric|Y. Musah
S|78'|366|T. Proctor|C. Talbi
S|78'|366|N. Mukiele|N. Angulo
S|84'|103|C. Comotto|A. Jashari
Y|87'|366|T. Proctor
D|401874995|64.7,19,4,11,9|35.3,4,0,0,11
Y|49'|115|A. Ndiaye
S|56'|103|A. Cissè|Y. Musah
S|57'|103|O. Hutchinson|D. Bartesaghi
S|58'|115|G. Fabbian|S. Lontani
S|68'|115|E. Bilal Toure|C. Ordoñez
S|68'|115|V. Sierro|H. Nicolussi Caviglia
S|68'|103|A. Jashari|A. Rabiot
Y|70'|115|G. Fabbian
S|82'|103|F. Camarda|C. Pulisic
S|82'|103|S. Pavlovic|F. Tomori
G|83'|103|A. Jashari
S|85'|115|M. Frigan|N. Elphege
S|85'|115|P. Almqvist|D. Carlos
R|90'+5'|115|G. Fabbian
D|401875019|52.3,13,3,2,9|47.7,14,4,7,11
G|8'|103|A. Rabiot
Y|12'|2925|D. Maldini
S|37'|2925|A. Deiola|R. Kofler
Y|58'|103|D. Moreira
S|58'|2925|Y. Trepy|D. Maldini
S|59'|2925|N. Grandu|A. Fadera
S|59'|103|F. Tomori|S. Diawara
S|72'|103|A. Cissè|O. Hutchinson
S|74'|2925|J. Fazzini|A. Romano
S|74'|2925|M. Nzola|Z. Pedro
Y|90'+1'|2925|N. Grandu
S|90'+1'|103|P. Estupiñán|G. Ramos
S|90'+1'|103|F. Terracciano|M. Gila
S|90'+1'|103|C. Comotto|C. Pulisic
D|401915521|40.5,18,5,6,13|59.5,12,6,1,15
O|31'|435|M. Maignan
Y|43'|103|K. De Winter
Y|43'|435|J. Silva
S|45'|103|Y. Musah|P. Estupiñán
S|45'|103|C. Pulisic|G. Ramos
G|49'|435|J. Silva|R. Freuler
S|53'|103|F. Tomori|K. De Winter
G|56'|103|O. Hutchinson
Y|58'|435|R. Freuler
Y|61'|435|P. Retsos
Y|61'|103|S. Diawara
G|63'|103|A. Cissè|O. Hutchinson
S|67'|103|F. Terracciano|S. Diawara
S|67'|435|M. Saliakas|M. Holmgren Pedersen
S|67'|435|R. Yaremchuk|A. González
G|71'|103|C. Pulisic|O. Hutchinson
S|72'|435|K. Fortounis|G. Martins
S|82'|435|P. Toufakis|P. Retsos
S|82'|435|N. Tiknizyan|B. Onyemaechi
S|85'|103|C. Comotto|A. Cissè
G|90'+5'|103|D. Moreira|C. Pulisic
D|401878922|31.6,14,5,4,7|68.4,18,4,6,15
G|18'|131235|L. Rousseau
Y|22'|17544|R. Van Helden
S|29'|17544|A. Ibrahim|D. Foulon
Y|44'|17544|M. Frey
S|45'|17544|C. Mejia Klinger|R. Van Helden
S|45'|17544|C. Scott|Á. Cortés
S|53'|131235|A. Tajaouart|Z. Gruber
Y|63'|17544|M. Fofana
G|65'|131235|Y. Okou
S|66'|17544|S. Porozo|M. Fofana
Y|70'|17544|Y. Tsunashima
S|72'|131235|E. Filet|L. Rousseau
Y|76'|17544|C. Scott
G|80'|17544|I. Salah
S|81'|17544|L. Narh|B. Deuff
Y|87'|131235|N. Gillot
P|88'|17544|M. Frey
S|88'|131235|S. Gourville|N. Gillot
S|88'|131235|M. Ndiaga Wade|I. Coulibaly
Y|90'|17544|A. Vermeeren
Y|90'+3'|131235|S. Delos
D|401878929|68.4,11,3,9,9|31.6,14,4,5,15
G|49'|131235|M. Ubandoma
S|57'|606|N. Storm|C. Congreve
Y|58'|131235|Z. Gruber
Y|62'|606|L. Mbamba-Muanda
S|65'|131235|E. Filet|L. Rousseau
G|75'|131235|M. Ubandoma
S|78'|606|E. Tsimba|I. Sakamoto
S|78'|606|F. Ferraro|L. Flö
S|78'|131235|M. Ndiaga Wade|Z. Gruber
S|78'|606|T. Van Den Keybus|C. Sandra
Y|86'|131235|Y. Okou
S|89'|606|N. Bohamdi-Kamoni|S. Saito
S|90'+4'|131235|Q. Benaets|M. Ubandoma
D|401878939|61.9,11,6,3,12|38.1,7,3,1,11
G|10'|938|B. Heynen
Y|21'|131235|W. Faye
G|22'|938|C. Ravych
Y|26'|938|J. Ndenge
G|32'|938|R. Durosinmi
S|59'|131235|T. Lutonda|N. Gillot
S|59'|131235|Z. Gruber|M. Kovács
S|60'|938|J. Erenbjerg|N. Adedeji-Sternberg
S|60'|938|Y. Medina|J. Ito
Y|65'|131235|Y. Okou
S|72'|131235|L. Rousseau|E. Filet
S|72'|131235|M. Ndiaga Wade|M. Courcoul
Y|74'|131235|M. Ubandoma
S|75'|938|J. Afriyie|K. Amaro
S|75'|938|A. De Wannemacker|B. Tahirovic
S|82'|131235|A. Tajaouart|M. Ubandoma
S|83'|938|A. Bibout|R. Durosinmi
R|90'+2'|938|M. Smets
D|401878948|62,19,1,6,8|38,12,5,2,17
G|6'|3610|S. Ngoura
Y|24'|3610|L. Le Roux
S|38'|131235|S. Amougou Nkoa|S. Gourville
Y|39'|3610|H. Van Der Bruggen
M|45'+6'|131235|M. Ubandoma
S|45'|3610|K. Kouassi|S. Ngoura
S|45'|131235|S. Delos|T. Lutonda
S|45'|131235|Z. Gruber|A. Tajaouart
S|59'|3610|L. Mondele|L. Le Roux
S|64'|131235|M. Kovács|D. Lamego
Y|66'|131235|S. Amougou Nkoa
S|72'|131235|E. Filet|M. Courcoul
M|80'|131235|L. Rousseau
S|83'|3610|L. Michel|B. Akinsola
S|87'|3610|E. Kakou|V. Martens
D|401878955|56.7,15,6,4,16|43.3,10,4,5,12
G|6'|3616|J. Romsaas
P|33'|3616|A. Scheidler
S|45'|131235|L. Rousseau|M. Courcoul
Y|46'|131235|M. Ndiaga Wade
O|47'|3616|W. Faye
S|48'|3616|A. Colassin|J. Romsaas
G|49'|3616|F. Mbemba
Y|52'|3616|A. Ousou
S|62'|3616|I. Cissé|P. Pflücke
S|62'|3616|G. Nawata|A. Scheidler
S|71'|131235|A. Tajaouart|I. Coulibaly
S|71'|131235|E. Filet|Z. Gruber
S|71'|131235|M. Boukamir|M. Ndiaga Wade
G|75'|131235|L. Rousseau
G|76'|131235|M. Ubandoma
G|84'|3616|A. Colassin
S|85'|3616|B. Dembaga|F. Mbemba
S|85'|3616|M. Kera|Y. Khalifi
Y|89'|3616|C. Keita
R|89'|3616|C. Keita
Y|89'|3616|K. Guiton
D|401912258|47.4,15,5,1,14|52.6,15,6,3,13
G|35'|107|S. Mbangula|F. Bernardeschi
Y|40'|107|R. Piccoli
Y|45'+1'|2923|P. Ceccaroni
G|62'|2923|A. Gabrielloni|C. Gomes
S|64'|107|J. Odgaard|R. Piccoli
S|64'|107|R. Orsolini|F. Bernardeschi
S|66'|2923|T. Augello|A. Bozzolan
S|66'|2923|D. Vavassori|F. Barba
S|71'|2923|F. Ranocchia|Hernani
S|76'|107|O. El Azzouzi|N. Moro
S|76'|107|N. Cambiaghi|A. Theate
Y|81'|107|N. Cambiaghi
S|81'|2923|G. Magnani|C. Gomes
S|81'|2923|J. Pohjanpalo|A. Gabrielloni
S|84'|107|A. Dovbyk|J. Odgaard
Y|90'+1'|107|M. Darmian
D|401899498|51.8,16,4,6,13|48.2,18,6,6,7
Y|33'|2923|T. Augello
S|61'|2923|T. Cassandro|P. Peda
S|61'|2923|A. Palumbo|Hernani
S|71'|2923|J. Segre|C. Gomes
S|75'|3337|M. Guidi|M. Francesconi
G|77'|2923|D. Johnsen
S|78'|3337|A. Fiori|M. Dalla Vecchia
S|78'|3337|M. Caprini|L. D'Andrea
S|84'|2923|A. Gabrielloni|J. Pohjanpalo
S|84'|2923|A. Bozzolan|D. Johnsen
Y|90'+1'|2923|A. Bozzolan
D|401899501|49.2,20,8,2,12|50.8,12,5,4,11
G|3'|2923|J. Pohjanpalo
G|14'|4050|A. Licina
Y|29'|2923|G. Magnani
Y|58'|2923|F. Ranocchia
S|62'|2923|A. Palumbo|Hernani
S|62'|2923|C. Gomes|F. Ranocchia
G|64'|2923|D. Johnsen
S|68'|4050|M. Nasti|M. De Luca
S|68'|4050|S. Lottici Tessadri|A. Licina
S|68'|4050|J. Vandeputte|A. Lickunas
S|68'|2923|M. Fortin|M. Perin
M|74'|2923|J. Pohjanpalo
Y|75'|4050|J. Vandeputte
S|77'|4050|F. Gerli|S. Pontisso
S|83'|2923|A. Gabrielloni|J. Pohjanpalo
S|83'|2923|P. Ceccaroni|D. Johnsen
G|86'|4050|T. Berti
Y|89'|4050|T. Barbieri
S|90'|4050|G. Herzuah|F. Bonazzoli
D|401899516|52.9,19,6,4,18|47.1,10,3,2,12
Y|19'|119|A. Bernede
G|26'|2923|J. Pohjanpalo
Y|28'|2923|Hernani
Y|32'|119|K. Sezonienko
Y|43'|119|A. Harroui
S|45'|119|D. Livramento|A. Harroui
S|45'|119|E. Iannoni|A. Bernede
S|61'|119|C. Ekuban|A. Sarr
G|64'|2923|J. Segre
S|70'|2923|C. Gomes|Hernani
G|71'|119|D. Mosquera
S|72'|119|S. Cerbone|K. Sezonienko
S|72'|2923|P. Peda|D. Johnsen
Y|73'|2923|G. Magnani
S|78'|2923|A. Palumbo|J. Pohjanpalo
S|78'|2923|A. Gabrielloni|D. Vavassori
S|78'|2923|F. Barba|G. Magnani
G|81'|119|D. Mosquera
S|84'|119|S. Serdar|N. Lella
Y|87'|2923|T. Cassandro
D|401899522|36.2,15,8,6,11|63.8,11,2,5,7
G|9'|2923|D. Johnsen
Y|12'|4059|L. Sernicola
G|28'|2923|J. Pohjanpalo
G|40'|2923|D. Vavassori
S|42'|4059|P. Saio|C. Dalle Mura
S|45'|4059|C. Kouan|A. Prisco
S|45'|4059|P. Beruatto|L. Sernicola
S|61'|4059|F. Salvemini|M. Tumminello
S|65'|2923|P. Ceccaroni|G. Magnani
S|66'|2923|A. Gabrielloni|J. Pohjanpalo
S|72'|2923|Hernani|C. Gomes
S|72'|2923|E. Gyasi|D. Johnsen
S|73'|4059|S. Verdi|A. Siatounis
S|88'|2923|P. Salvatore Bertolino|D. Vavassori
D|401874989|53.7,12,8,2,6|46.3,15,3,9,17
O|4'|103|G. Calvani
G|19'|103|G. Ramos|A. Rabiot
G|25'|4057|P. Masini
Y|34'|4057|G. Cittadini
Y|40'|4057|G. Calo
S|45'|103|A. Jashari|D. Bartesaghi
S|45'|4057|W. Amey|G. Cittadini
G|48'|103|A. Jashari|A. Rabiot
S|51'|103|A. Cissè|G. Ramos
Y|57'|4057|I. Monterisi
G|60'|103|A. Cissè|D. Moreira
S|62'|4057|D. Birligea|G. Kvernadze
S|62'|4057|A. Terzic|E. Tchato
Y|66'|4057|A. Oyono
G|68'|103|C. Pulisic
S|71'|103|S. Pavlovic|S. Diawara
S|71'|103|P. Estupiñán|Y. Musah
S|74'|4057|A. Zerbin|R. Schmid
S|76'|4057|A. El Azzouzi|G. Calo
S|81'|103|O. Hutchinson|C. Pulisic
Y|87'|103|A. Cissè
D|401875018|37.7,17,5,3,14|62.3,6,2,0,13
G|13'|103|A. Cissè|A. Rabiot
G|19'|103|C. Pulisic|G. Ramos
Y|28'|103|S. Diawara
Y|50'|3263|A. Marcandalli
Y|50'|103|A. Rabiot
S|61'|103|O. Hutchinson|A. Cissè
S|62'|103|F. Terracciano|S. Diawara
S|62'|3263|T. Baldanzi|J. Messias
S|62'|3263|S. El Shaarawy|A. Marcandalli
S|74'|3263|L. Colombo|Vitinha
Y|76'|103|C. Pulisic
S|79'|103|A. Jashari|C. Pulisic
S|84'|3263|D. Sow|H. Traoré
S|84'|3263|E. Meichtry|S. Wiafe
Y|87'|103|M. Gila
S|87'|103|P. Estupiñán|Y. Musah
G|88'|3263|M. Ellertsson|T. Baldanzi
Y|90'+4'|3263|K. Ehizibue
D|401875044|50.8,17,4,7,16|49.2,13,3,5,11
S|27'|103|F. Tomori|M. Gila
G|40'|103|C. Pulisic|F. Tomori
S|60'|2572|Y. Couto|M. Caqueret
S|60'|2572|L. Milla|M. Kempf
G|62'|2572|N. Paz
S|66'|103|A. Jashari|D. Bartesaghi
S|78'|2572|I. Smolcic|A. Diao
S|85'|103|S. Diawara|S. Pavlovic
S|85'|103|O. Hutchinson|A. Cissè
S|85'|103|F. Camarda|G. Ramos
S|86'|2572|S. Ricci|M. Perrone
S|86'|2572|Kaiki|Á. Valle
D|401878911|66.6,16,7,5,7|33.4,12,5,0,11
S|25'|22269|T. Gooijer|S. Adewoye
Y|29'|131235|N. Gillot
G|39'|22269|D. Konadu
G|45'+1'|131235|Z. Gruber
S|45'|131235|T. Lutonda|N. Gillot
G|48'|22269|L. Schoofs
S|61'|22269|T. Reyners|J. Talvitie
S|70'|131235|M. Ndiaga Wade|M. Courcoul
S|70'|131235|A. Tajaouart|Z. Gruber
S|70'|131235|E. Filet|L. Rousseau
Y|72'|22269|D. Konadu
S|77'|22269|R. Seuntjens|S. Appuah
G|80'|131235|E. Filet
M|85'|131235|E. Filet
G|88'|131235|E. Filet
S|90'+1'|131235|Q. Benaets|M. Ubandoma
G|90'+6'|22269|R. Seuntjens
D|401899480|59.5,19,11,6,10|40.5,13,3,4,14
G|15'|2923|F. Ranocchia
Y|18'|11137|N. Previtali
G|30'|2923|D. Johnsen
Y|35'|2923|D. Johnsen
Y|38'|11137|T. Annoni
P|39'|2923|J. Pohjanpalo
S|45'|11137|B. Guiu|N. Previtali
Y|52'|2923|F. Ranocchia
S|62'|2923|Hernani|A. Palumbo
S|62'|2923|C. Gomes|F. Ranocchia
Y|62'|2923|J. Segre
S|65'|2923|N. Estévez|J. Segre
Y|68'|11137|L. Parodi
S|73'|11137|M. Valori|T. Annoni
G|74'|2923|Hernani
G|76'|2923|J. Pohjanpalo
S|78'|2923|A. Gabrielloni|D. Johnsen
S|78'|2923|F. Barba|G. Magnani
S|79'|11137|F. Forte|L. Cuppone
S|79'|11137|G. Costa|A. Franzoni
S|83'|11137|I. Marconi|A. Tiritiello
D|401899532|37.8,12,4,4,12|62.2,10,7,3,11
G|8'|2923|D. Johnsen
G|14'|2923|J. Pohjanpalo
Y|25'|11139|M. Pellini
G|45'+1'|2923|D. Vavassori
S|45'|11139|D. Veroli|M. Pellini
G|52'|11139|F. Rispoli
S|63'|2923|C. Gomes|Hernani
S|64'|2923|G. Magnani|D. Vavassori
G|68'|2923|D. Johnsen
S|69'|11139|R. Burnete|L. Anghelè
S|69'|11139|K. Mixtur|O. Obinna
S|69'|11139|V. Lopes|S. Tronchin
S|72'|2923|A. Gabrielloni|J. Pohjanpalo
S|72'|2923|G. Strefezza|D. Johnsen
S|79'|11139|N. Pyyhtia|A. Vasic
S|83'|2923|E. Gyasi|F. Ranocchia
Y|88'|11139|V. Lopes
D|401899545|40.7,9,6,1,8|59.3,17,4,7,16
G|8'|3257|S. Giovane
Y|14'|2923|L. Mazzitelli
Y|29'|3257|M. Antonini Lui
Y|29'|2923|A. Gabrielloni
Y|33'|2923|P. Peda
G|38'|2923|D. Vavassori
S|45'|2923|G. Magnani|P. Peda
S|45'|2923|J. Segre|L. Mazzitelli
Y|53'|2923|D. Vavassori
S|63'|2923|J. Pohjanpalo|A. Gabrielloni
S|68'|3257|M. Ruggero|A. Candela
S|68'|3257|N. Koffi|P. Iemmello
G|69'|3257|E. Pecorino
S|73'|3257|G. Alesi|F. Tchaouna
S|80'|2923|E. Gyasi|T. Augello
S|81'|3257|F. Tchaouna|E. Pecorino
S|81'|3257|N. Mosti|S. Giovane
G|83'|3257|N. Mosti
Y|84'|3257|N. Mosti
Y|87'|3257|N. Koffi
D|401899559|56.9,10,3,5,7|43.1,18,5,2,12
G|19'|3346|M. Brunori Sandri
S|26'|3346|D. Bolsius|G. Acampora
S|45'|2923|F. Ranocchia|D. Vavassori
G|55'|2923|F. Ranocchia
S|61'|3346|S. Perciun|T. Milanese
S|62'|3346|G. De Pieri|A. Silipo
S|63'|2923|L. Mazzitelli|J. Segre
S|63'|2923|C. Gomes|Hernani
S|72'|2923|A. Gabrielloni|J. Pohjanpalo
Y|75'|2923|N. Estévez
S|75'|3346|M. Chakir|S. D'Uffizi
S|75'|3346|G. Gori|M. Brunori Sandri
S|77'|2923|G. Magnani|N. Estévez
D|401915534|70.1,15,2,2,9|29.9,12,8,4,13
Y|32'|103|A. Cissè
S|45'|103|C. Pulisic|A. Cissè
S|45'|103|M. Gila|S. Diawara
S|45'|103|D. Moreira|Y. Musah
Y|51'|103|K. De Winter
G|52'|622|L. Joseph|K. Zachariassen
S|63'|103|L. Modric|A. Jashari
G|66'|622|L. Joseph|K. Zachariassen
S|67'|622|Á. Madarász|M. Bero
S|67'|622|B. Yusuf|L. Joseph
S|67'|103|F. Camarda|D. Bartesaghi
R|77'|622|B. Yusuf
S|86'|622|H. Maïga|K. Zachariassen
S|86'|622|J. Levi|V. Birmancevic
S|90'+2'|622|D. Arzani|M. Corbu
Y|90'+4'|622|Á. Nagy
`;
/* Compositions : C | match | équipe | système (vide si inconnu), puis numéro | joueur | poste (11 titulaires, puis le banc) */
window.COMPOS = `
C|401875044|103|3-4-2-1
16|M. Maignan|G
5|K. De Winter|CD
31|S. Pavlovic|CD-L
34|M. Gila|CD-R
14|L. Modric|CM-L
80|Y. Musah|CM-R
33|D. Bartesaghi|LM
22|D. Moreira|RM
9|G. Ramos|F
70|A. Cissè|CF-L
11|C. Pulisic|CF-R
8|R. Loftus-Cheek|SUB
37|M. Pittarella|SUB
28|C. Comotto|SUB
73|F. Camarda|SUB
42|F. Terracciano|SUB
23|F. Tomori|SUB
45|E. Borsani|SUB
13|S. Diawara|SUB
20|O. Hutchinson|SUB
35|V. Vladimirov|SUB
40|L. Ossola|SUB
30|A. Jashari|SUB
C|401875044|2572|4-2-3-1
1|J. Butez|G
2|M. Kempf|CD-L
4|J. Ramón|CD-R
3|Á. Valle|LB
99|T. Chalobah|RB
10|N. Paz|AM
7|L. Da Cunha|LM
5|M. Perrone|RM
9|T. Douvikas|F
8|M. Caqueret|AM-L
11|A. Diao|AM-R
49|R. Cassano|SUB
15|A. Lahdo|SUB
53|W. Kambwala|SUB
28|I. Smolcic|SUB
30|M. Liberali|SUB
21|S. Ricci|SUB
13|A. Dossena|SUB
20|M. Baturina|SUB
16|Kaiki|SUB
27|Y. Couto|SUB
6|L. Milla|SUB
22|M. Vigorito|SUB
C|401878911|22269|4-2-3-1
23|M. Pieklak|G
5|D. Wouters|CD-L
3|T. Eyoma|CD-R
4|S. Adewoye|LB
2|J. Van Duiven|RB
15|L. Schoofs|AM
41|S. Nypan|LM
6|J. Pelupessy|RM
9|D. Konadu|F
11|S. Appuah|AM-L
7|J. Talvitie|AM-R
34|H. Oware|SUB
46|N. Corthouts|SUB
1|N. Ivezic|SUB
33|R. Vercauteren|SUB
44|I. Dada-Mascoll|SUB
47|T. Gooijer|SUB
73|A. Reumers|SUB
10|T. Reyners|SUB
30|R. Seuntjens|SUB
C|401878911|131235|
21|M. Peano|G
99|Y. Okou|CD
25|D. Lamego|CD-L
44|M. Boukamir|CD-R
48|I. Coulibaly|CM-L
29|M. Courcoul|CM-R
3|N. Gillot|LM
18|S. Delos|RM
90|L. Rousseau|F
11|M. Ubandoma|CF-L
30|Z. Gruber|CF-R
43|Q. Benaets|SUB
20|N. Makembo|SUB
91|T. Radelet|SUB
10|M. Wade|SUB
22|S. Gourville|SUB
5|T. Lutonda|SUB
78|A. Tajaouart|SUB
9|E. Filet|SUB
C|401899480|2923|4-2-3-1
1|M. Perin|G
32|P. Ceccaroni|CD-L
96|G. Magnani|CD-R
3|T. Augello|LB
84|T. Cassandro|RB
5|A. Palumbo|AM
10|F. Ranocchia|LM
8|J. Segre|RM
20|J. Pohjanpalo|F
17|D. Johnsen|AM-L
9|D. Vavassori|AM-R
99|A. Gabrielloni|SUB
33|A. Bozzolan|SUB
7|G. Strefezza|SUB
93|F. Barba|SUB
11|E. Gyasi|SUB
14|M. Fortin|SUB
6|C. Gomes|SUB
23|Hernani|SUB
12|M. Nespola|SUB
24|N. Estévez|SUB
C|401899480|11137|5-3-2
12|E. Torrielli|G
6|A. Tiritiello|CD
3|N. Previtali|CD-L
23|L. Parodi|CD-R
26|S. Di Mario|LB
94|F. Mezzoni|RB
5|N. Squizzato|CM
24|A. Franzoni|CM-L
18|T. Annoni|CM-R
9|Corona|CF-L
10|L. Cuppone|CF-R
15|I. Marconi|SUB
32|F. Forte|SUB
28|M. Valori|SUB
33|D'Alterio|SUB
29|Brighenti|SUB
16|Turicchia|SUB
91|Colombi|SUB
11|B. Guiu|SUB
40|G. Costa|SUB
70|Kritta|SUB
20|Matei|SUB
C|401874989|103|3-5-1-1
16|M. Maignan|G
5|K. De Winter|CD
13|S. Diawara|CD-L
34|M. Gila|CD-R
80|Y. Musah|CM-L
12|A. Rabiot|CM-R
14|L. Modric|AM
33|D. Bartesaghi|LM
22|D. Moreira|RM
9|G. Ramos|F
11|C. Pulisic|RCF
C|401874989|4057|3-4-1-2
22|L. Palmisani|G
30|I. Monterisi|CD
2|G. Cittadini|CD-L
3|G. Calvani|CD-R
73|P. Masini|CM-L
14|G. Calo|CM-R
10|R. Schmid|AM
90|E. Tchato|LM
20|A. Oyono|RM
17|G. Kvernadze|CF-L
7|F. Ghedjemis|CF-R
C|401874995|103|3-4-2-1
16|M. Maignan|G
5|K. De Winter|CD
13|S. Diawara|CD-L
23|F. Tomori|CD-R
80|Y. Musah|CM-L
14|L. Modric|CM-R
33|D. Bartesaghi|LM
22|D. Moreira|RM
9|G. Ramos|F
11|C. Pulisic|CF-L
12|A. Rabiot|CF-R
C|401874995|115|3-5-2
30|G. Daffara|G
37|M. Troilo|CD
3|A. Ndiaye|CD-L
34|D. Carlos|CD-R
16|M. Keita|CM-L
32|C. Ordoñez|CM-R
41|H. Nicolussi Caviglia|AM
14|E. Valeri|LM
15|E. Del Prato|RM
76|S. Lontani|CF-L
23|N. Elphege|CF-R
C|401875018|3263|3-4-2-1
1|J. Bijlow|G
5|L. Østigard|CD
22|J. Vásquez|CD-L
27|A. Marcandalli|CD-R
25|H. Traoré|CM-L
71|S. Wiafe|CM-R
77|M. Ellertsson|LM
3|K. Ehizibue|RM
18|M. Osmajic|F
9|Vitinha|CF-L
10|J. Messias|CF-R
C|401875018|103|3-4-2-1
16|M. Maignan|G
5|K. De Winter|CD
13|S. Diawara|CD-L
34|M. Gila|CD-R
12|A. Rabiot|CM-L
14|L. Modric|CM-R
80|Y. Musah|LM
22|D. Moreira|RM
9|G. Ramos|F
70|A. Cissè|CF-L
11|C. Pulisic|CF-R
C|401875019|2925|4-3-3
1|E. Caprile|G
15|J. Rodríguez|CD-L
22|R. Kofler|CD-R
33|A. Obert|LB
2|Zé Pedro|RB
6|H. Winks|CM
8|M. Adopo|LM
4|A. Romano|RM
70|D. Maldini|F
31|P. Mendy|LF
39|A. Fadera|RF
C|401875019|103|3-4-2-1
16|M. Maignan|G
5|K. De Winter|CD
13|S. Diawara|CD-L
34|M. Gila|CD-R
30|A. Jashari|CM-L
80|Y. Musah|CM-R
22|D. Moreira|LM
20|O. Hutchinson|RM
9|G. Ramos|F
11|C. Pulisic|CF-L
12|A. Rabiot|CF-R
C|401875028|114|3-4-2-1
32|V. Milinkovic-Savic|G
13|A. Rrahmani|CD
17|M. Olivera|CD-L
31|S. Beukema|CD-R
6|B. Gilmour|CM-L
8|S. McTominay|CM-R
70|N. Lang|LM
22|G. Di Lorenzo|RM
19|R. Højlund|F
11|K. De Bruyne|CF-L
23|Giovane|CF-R
C|401875028|103|3-4-2-1
16|M. Maignan|G
5|K. De Winter|CD
31|S. Pavlovic|CD-L
34|M. Gila|CD-R
80|Y. Musah|CM-L
14|L. Modric|CM-R
22|D. Moreira|LM
23|F. Tomori|RM
9|G. Ramos|F
11|C. Pulisic|CF-L
20|O. Hutchinson|CF-R
C|401878922|131235|3-4-3
21|M. Peano|G
99|Y. Okou|CD
25|D. Lamego|CD-L
44|M. Boukamir|CD-R
48|I. Coulibaly|CM-L
29|M. Courcoul|CM-R
3|N. Gillot|LM
18|S. Delos|RM
90|L. Rousseau|F
11|M. Ubandoma|CF-L
30|Z. Gruber|CF-R
C|401878922|17544|3-4-3
41|T. Nozawa|G
20|R. Van Helden|CD
3|Á. Cortés|CD-L
4|Y. Tsunashima|CD-R
48|A. Vermeeren|CM-L
6|B. Deuff|CM-R
5|D. Foulon|LM
17|S. Renders|RM
9|M. Frey|F
7|I. Salah|CF-L
25|M. Fofana|CF-R
C|401878929|606|4-2-3-1
99|A. Jungdal|G
4|A. Lapage|CD-L
5|S. Kimura|CD-R
23|L. Mbamba-Muanda|LB
2|L. Flö|RB
13|I. Sakamoto|AM
14|C. Sandra|LM
34|D. Haspolat|RM
9|N. Bassette|F
7|S. Saito|AM-L
20|C. Congreve|AM-R
C|401878929|131235|3-4-3
21|M. Peano|G
99|Y. Okou|CD
25|D. Lamego|CD-L
44|M. Boukamir|CD-R
48|I. Coulibaly|CM-L
29|M. Courcoul|CM-R
3|N. Gillot|LM
18|S. Delos|RM
90|L. Rousseau|F
11|M. Ubandoma|CF-L
30|Z. Gruber|CF-R
C|401878939|938|3-4-2-1
28|L. Kiaba Mounganga|G
5|C. Ravych|CD
44|J. Ndenge|CD-L
6|M. Smets|CD-R
8|B. Heynen|CM-L
4|B. Tahirovic|CM-R
32|N. Adedeji-Sternberg|LM
20|K. Amaro|RM
17|R. Durosinmi|F
38|D. Heymans|CF-L
10|J. Ito|CF-R
C|401878939|131235|5-3-2
21|M. Peano|G
99|Y. Okou|CD
25|D. Lamego|CD-L
4|W. Faye|CD-R
18|S. Delos|LB
3|N. Gillot|RB
29|M. Courcoul|CM
48|I. Coulibaly|CM-L
7|M. Kovács|CM-R
11|M. Ubandoma|CF-L
9|E. Filet|CF-R
C|401878948|131235|5-3-2
21|M. Peano|G
22|S. Gourville|CD
25|D. Lamego|CD-L
4|W. Faye|CD-R
5|T. Lutonda|LB
3|N. Gillot|RB
10|M. Wade|CM
78|A. Tajaouart|CM-L
29|M. Courcoul|CM-R
11|M. Ubandoma|CF-L
90|L. Rousseau|CF-R
C|401878948|3610|3-4-2-1
1|G. Coucke|G
24|G. Kondo|CD
33|R. Caicedo|CD-L
2|I. Diakite|CD-R
28|H. Van Der Bruggen|CM-L
18|L. Le Roux|CM-R
12|V. Konaté|LM
30|B. Akinsola|RM
9|S. Ngoura|F
15|G. Magnée|CF-L
71|V. Martens|CF-R
C|401878955|3616|4-2-3-1
30|M. Koné|G
95|C. Keita|CD-L
4|A. Ousou|CD-R
2|T. Rowe|LB
3|K. Guiton|RB
8|J. Romsaas|AM
6|A. Boukamir|LM
18|Y. Khalifi|RM
21|A. Scheidler|F
20|F. Mbemba|AM-L
14|P. Pflücke|AM-R
C|401878955|131235|5-3-2
21|M. Peano|G
22|S. Gourville|CD
25|D. Lamego|CD-L
4|W. Faye|CD-R
5|T. Lutonda|LB
3|N. Gillot|RB
10|M. Wade|CM
48|I. Coulibaly|CM-L
29|M. Courcoul|CM-R
11|M. Ubandoma|CF-L
30|Z. Gruber|CF-R
C|401899498|3337|4-3-3
1|A. Siano|G
4|J. Gelli|CD-L
6|M. Ilic|CD-R
3|A. David|LB
15|A. Ciofi|RB
10|R. Pagano|CM
27|M. Dalla Vecchia|LM
8|M. Francesconi|RM
9|C. Shpendi|F
91|A. Debenedetti|LF
16|L. D'Andrea|RF
C|401899498|2923|4-2-3-1
1|M. Perin|G
32|P. Ceccaroni|CD-L
96|G. Magnani|CD-R
3|T. Augello|LB
29|P. Peda|RB
23|Hernani|AM
10|F. Ranocchia|LM
6|C. Gomes|RM
20|J. Pohjanpalo|F
17|D. Johnsen|AM-L
9|D. Vavassori|AM-R
C|401899501|2923|4-3-3
1|M. Perin|G
29|P. Peda|CD-L
96|G. Magnani|CD-R
3|T. Augello|LB
84|T. Cassandro|RB
10|F. Ranocchia|CM
23|Hernani|LM
8|J. Segre|RM
20|J. Pohjanpalo|F
17|D. Johnsen|LF
9|D. Vavassori|RF
C|401899501|4050|4-4-2
1|A. Fulignati|G
5|S. Luperto|CD-L
6|F. Baschirotto|CD-R
3|G. Pezzella|LB
4|T. Barbieri|RB
20|S. Pontisso|CM-L
14|T. Berti|CM-R
17|A. Lickunas|LM
10|A. Licina|RM
9|M. De Luca|CF-L
90|F. Bonazzoli|CF-R
C|401899516|119|4-2-3-1
34|S. Perilli|G
28|T. Slotsager|CD-L
5|A. Edmundsson|CD-R
3|M. Frese|LB
4|G. Zappa|RB
21|A. Harroui|AM
24|A. Bernede|LM
23|N. Lella|RM
25|D. Mosquera|F
9|A. Sarr|AM-L
79|K. Sezonienko|AM-R
C|401899516|2923|4-2-3-1
1|M. Perin|G
32|P. Ceccaroni|CD-L
96|G. Magnani|CD-R
3|T. Augello|LB
84|T. Cassandro|RB
23|Hernani|AM
10|F. Ranocchia|LM
8|J. Segre|RM
20|J. Pohjanpalo|F
17|D. Johnsen|AM-L
9|D. Vavassori|AM-R
C|401899522|2923|4-2-3-1
1|M. Perin|G
29|P. Peda|CD-L
96|G. Magnani|CD-R
3|T. Augello|LB
84|T. Cassandro|RB
6|C. Gomes|AM
10|F. Ranocchia|LM
8|J. Segre|RM
20|J. Pohjanpalo|F
17|D. Johnsen|AM-L
9|D. Vavassori|AM-R
C|401899522|4059|4-1-4-1
26|G. Vannucchi|G
15|C. Dalle Mura|CD-L
14|S. Scognamillo|CD-R
4|A. Prisco|DM
17|L. Sernicola|LB
25|R. Romano|RB
8|M. Maita|CM-L
6|A. Siatounis|CM-R
29|D. Okereke|LM
10|L. Cherubini|RM
93|M. Tumminello|F
C|401899532|2923|4-3-3
1|M. Perin|G
32|P. Ceccaroni|CD-L
29|P. Peda|CD-R
3|T. Augello|LB
84|T. Cassandro|RB
10|F. Ranocchia|CM
23|Hernani|LM
8|J. Segre|RM
20|J. Pohjanpalo|F
17|D. Johnsen|LF
9|D. Vavassori|RF
C|401899532|11139|3-4-1-2
22|A. Plizzari|G
55|A. Giorgini|CD
27|G. Stabile|CD-L
19|M. Pellini|CD-R
5|S. Tronchin|CM-L
46|D. Brik|CM-R
10|F. Rispoli|AM
14|A. Vasic|LM
79|S. Molina|RM
90|O. Obinna|CF-L
17|L. Anghelè|CF-R
C|401899545|3257|3-5-2
22|M. Pigliacelli|G
4|M. Antonini Lui|CD
3|M. Imperiale|CD-L
62|R. Frosinini|CD-R
14|S. Giovane|CM-L
28|F. Tchaouna|CM-R
10|J. Petriccione|AM
93|E. Dorval|LM
27|A. Candela|RM
9|P. Iemmello|CF-L
31|E. Pecorino|CF-R
C|401899545|2923|4-2-3-1
1|M. Perin|G
32|P. Ceccaroni|CD-L
29|P. Peda|CD-R
3|T. Augello|LB
84|T. Cassandro|RB
23|Hernani|AM
10|F. Ranocchia|LM
36|L. Mazzitelli|RM
99|A. Gabrielloni|F
17|D. Johnsen|AM-L
9|D. Vavassori|AM-R
C|401899559|3346|3-5-2
1|S. Vitale|G
30|M. Curado|CD
33|N. Rizzo|CD-L
5|L. Venuti|CD-R
13|G. Acampora|CM-L
62|T. Milanese|CM-R
8|G. Corradini|AM
19|A. Guiebre|LM
7|A. Silipo|RM
15|S. D'Uffizi|CF-L
99|M. Brunori Sandri|CF-R
C|401899559|2923|4-3-3
1|M. Perin|G
32|P. Ceccaroni|CD-L
29|P. Peda|CD-R
3|T. Augello|LB
84|T. Cassandro|RB
24|N. Estévez|CM
23|Hernani|LM
8|J. Segre|RM
20|J. Pohjanpalo|F
17|D. Johnsen|LF
9|D. Vavassori|RF
C|401912258|107|3-4-2-1
1|L. Skorupski|G
16|N. Casale|CD
3|A. Theate|CD-L
14|T. Heggem|CD-R
4|T. Pobega|CM-L
6|N. Moro|CM-R
36|M. Darmian|LM
20|N. Zortea|RM
91|R. Piccoli|F
11|S. Mbangula|CF-L
10|F. Bernardeschi|CF-R
C|401912258|2923|3-4-2-1
14|M. Fortin|G
93|F. Barba|CD
32|P. Ceccaroni|CD-L
29|P. Peda|CD-R
6|C. Gomes|CM-L
8|J. Segre|CM-R
33|A. Bozzolan|LM
84|T. Cassandro|RM
99|A. Gabrielloni|F
11|E. Gyasi|CF-L
23|Hernani|CF-R
C|401915493|103|3-4-2-1
16|M. Maignan|G
5|K. De Winter|CD
31|S. Pavlovic|CD-L
42|F. Terracciano|CD-R
80|Y. Musah|CM-L
30|A. Jashari|CM-R
33|D. Bartesaghi|LM
20|O. Hutchinson|RM
73|F. Camarda|F
70|A. Cissè|CF-L
9|G. Ramos|CF-R
C|401915493|366|4-2-3-1
22|R. Roefs|G
13|L. O'Nien|CD-L
4|K. Danso|CD-R
6|D. Methalie|LB
12|T. Meunier|RB
7|C. Talbi|AM
27|N. Sadiki|LM
29|J. Ahoka|RM
18|W. Isidor|F
39|M. Fofana|AM-L
10|N. Angulo|AM-R
C|401915521|435|4-2-3-1
1|S. Ortega|G
5|L. Pirola|CD-L
4|Z. Smajlovic|CD-R
70|B. Onyemaechi|LB
45|P. Retsos|RB
20|J. Silva|AM
8|G. Sá|LM
19|R. Freuler|RM
34|A. González|F
10|G. Martins|AM-L
27|M. Holmgren Pedersen|AM-R
C|401915521|103|3-4-2-1
16|M. Maignan|G
5|K. De Winter|CD
13|S. Diawara|CD-L
34|M. Gila|CD-R
12|A. Rabiot|CM-L
30|A. Jashari|CM-R
2|P. Estupiñán|LM
22|D. Moreira|RM
9|G. Ramos|F
70|A. Cissè|CF-L
20|O. Hutchinson|CF-R
C|401915534|103|4-4-1-1
96|L. Torriani|G
13|S. Diawara|CD-L
5|K. De Winter|CD-R
33|D. Bartesaghi|LB
42|F. Terracciano|RB
80|Y. Musah|CM-L
30|A. Jashari|CM-R
70|A. Cissè|LM
20|O. Hutchinson|RM
9|G. Ramos|F
12|A. Rabiot|RCF
C|401915534|622|4-2-3-1
90|D. Dibusz|G
4|M. Gómez|CD-L
28|T. Raemaekers|CD-R
20|Cadu|LB
14|A. Osvath|RB
22|M. Bero|AM
17|M. Corbu|LM
6|Á. Nagy|RM
75|L. Joseph|F
7|V. Birmancevic|AM-L
16|K. Zachariassen|AM-R
`;
/* Maillots : couleur principale, seconde couleur, motif (r rayures, u uni, m moitiés), couleur du numéro */
window.MAILLOTS = {103:'c8102e,16161a,r,ffffff',111:'ffffff,16161a,r,16161a',110:'1450c8,12162a,r,ffffff',2572:'1f4e9e,ffffff,u,ffffff',114:'2aa5e0,ffffff,u,ffffff',115:'ffffff,16161a,u,16161a',104:'8e1f2f,f0a500,u,ffffff',112:'8fd0f2,ffffff,u,17305e',109:'5b2d90,ffffff,u,ffffff',107:'a4172c,14264f,r,ffffff',105:'1c62c4,14161c,r,ffffff',239:'8a1e2d,ffffff,u,ffffff',2925:'a5122a,14264f,m,ffffff',3263:'a5122a,14264f,m,ffffff',118:'ffffff,16161a,r,16161a',3997:'0f8a4a,16161a,r,ffffff',113:'e8c21a,c8102e,r,16161a',4007:'d5122e,ffffff,u,ffffff',17530:'16161a,e8762b,u,ffffff',4057:'f2cf1d,1a4aa0,u,1a4aa0',
131235:'0f7f52,ffffff,m,ffffff',22269:'ffffff,2d8322,u,2d8322',13450:'f2cf1d,1c3f94,u,1c3f94',441:'5a3a8e,ffffff,u,ffffff',570:'1467c8,14161c,r,ffffff',559:'d5122e,ffffff,u,ffffff',5807:'f2dd2b,1c3f94,u,1c3f94',938:'1a56b8,ffffff,u,ffffff',3611:'1a56b8,ffffff,u,ffffff',17544:'d5122e,ffffff,u,ffffff',3616:'ffffff,16161a,r,16161a',7879:'e8c21a,d5122e,r,16161a',606:'f2cf1d,1c5fb8,u,1c5fb8',5579:'ffffff,16161a,u,16161a',3610:'1f9a48,16161a,r,ffffff',936:'f2cf1d,1c4da0,u,1c4da0',5786:'d5122e,ffffff,u,ffffff',4691:'d5122e,1f8a48,u,ffffff',
2923:'f3b4cb,16161a,u,16161a',11137:'8ccdf0,ffffff,m,17305e',2573:'f2cf1d,17305e,u,17305e',3956:'1a4fa0,16161a,r,ffffff',3337:'ffffff,16161a,u,16161a',119:'1c3f94,f2cf1d,u,f2cf1d',4050:'d5122e,9aa0a8,r,ffffff',4059:'f2cf1d,d5122e,r,16161a',2734:'1f55a8,ffffff,u,ffffff',2574:'1c62b8,ffffff,u,ffffff'};
/* Classements : équipe | J | V | N | D | BP | BC | Pts | zone */
window.CLASSEMENTS = {
'ita.1': `112|16|13|3|0|40|15|42|Champions League
110|16|11|4|1|48|25|37|Champions League
103|16|10|5|1|32|16|35|Champions League
104|16|10|3|3|41|17|33|Champions League
2572|16|10|3|3|26|14|33|Europa League
111|16|8|3|5|27|17|27|Europa League
4057|16|8|3|5|37|32|27|Conference League qualifying
107|16|7|4|5|22|18|25|
105|16|6|5|5|30|29|23|
114|16|5|6|5|22|18|21|
239|16|5|4|7|22|25|19|
4007|16|6|1|9|26|31|19|
2925|16|5|2|9|11|22|17|
3263|16|5|2|9|15|27|17|
3997|16|4|3|9|22|34|15|
113|16|4|1|11|15|33|13|
109|16|3|3|10|21|34|12|
118|16|3|3|10|18|33|12|Relegated
17530|16|3|2|11|11|28|11|Relegated
115|16|3|2|11|12|30|11|Relegated`,
'bel.1': `5807|15|12|3|0|40|10|39|Championship playoffs
570|15|11|2|2|37|16|35|Championship playoffs
441|15|10|2|3|21|12|31|Championship playoffs
3611|15|9|2|4|25|15|29|Championship playoffs
3616|15|9|2|4|30|21|29|Championship playoffs
938|15|6|4|5|27|22|22|Championship playoffs
559|15|6|3|6|25|24|21|European playoffs
4691|15|5|4|6|23|27|19|European playoffs
13450|15|5|3|7|18|24|18|European playoffs
22269|15|4|6|5|20|20|18|European playoffs
606|15|5|2|8|30|37|17|European playoffs
936|15|4|5|6|34|30|17|European playoffs
5579|15|4|4|7|16|21|16|Relegation playoffs
17544|15|4|4|7|23|29|16|Relegation playoffs
3610|15|4|4|7|21|29|16|Relegation playoffs
7879|15|3|4|8|16|33|13|Relegation playoffs
131235|15|3|3|9|20|32|12|
5786|15|1|3|11|8|32|6|`,
'ita.2': `2923|18|12|5|1|43|21|41|Promotion
2573|18|12|3|3|32|12|39|Promotion
3991|18|9|6|3|30|20|33|Promotion playoffs
11139|18|7|7|4|20|19|28|Promotion playoffs
4055|18|7|6|5|28|20|27|Promotion playoffs
3346|18|6|9|3|28|22|27|Promotion playoffs
3988|18|8|3|7|21|18|27|Promotion playoffs
4059|18|7|5|6|30|22|26|Promotion playoffs
3956|18|6|6|6|26|26|24|
2734|18|7|2|9|20|27|23|
119|18|5|7|6|27|24|22|
4050|18|5|7|6|23|22|22|
3337|18|5|7|6|21|23|22|
3345|18|6|4|8|15|29|22|
3257|18|5|5|8|24|30|20|
3952|18|5|5|8|19|25|20|Relegation playoff
3975|18|6|5|7|22|26|19|Relegation playoff
11137|18|3|5|10|15|28|14|Relegation
2574|18|3|5|10|20|34|14|Relegation
120|18|2|6|10|20|36|12|Relegation`
};

/* Position réelle des tirs victorieux (ESPN, seulement Serie A, coupe d'Italie et Europe) :
   match | minute, équipe, départ en % de la longueur et de la largeur, arrivée en % de la largeur, geste
   Geste : pied D ou G, tête T, puis hauteur b, m, h, puis k corner, p profondeur, r contre */
window.TIRS = `
401874777|15',114,96.1,65.2,52.9,Gb;40',105,88.5,50,46.4,Db;45'+1',114,95.5,49.7,51.1,Tmk;65',105,88.7,45,47.6,Dbr
401874785|31',239,88.5,50,50,Gm
401874813|18',111,89.3,57.1,48.1,Db;42',111,88.5,50,46.8,Db;79',111,96.9,39.9,46.4,Dbr
401874836|12',109,93,49.4,52.2,Db;51',107,96.5,44.6,51.2,Gb;66',107,88.5,50,48.7,Dm;87',107,88.1,64.4,53.2,Ghr
401874973|40',115,85.6,59.5,53.5,Gb;68',3997,88.5,50,52.2,Db;89',3997,91.8,52.8,50,Ghk;90'+1',3997,92.9,49.4,51,m;90'+6',3997,92.2,56.6,53.9,Db
401874996|15',110,96.8,55.9,51.9,Gh;17',110,81.3,46.4,53.9,Dbp;43',110,91.9,52.2,52.9,Dh;55',113,90.5,41.7,52,Dbr;64',110,88.3,37.6,50.6,Dm;83',110,89.7,61.7,47.8,Gbr
401875016|29',112,84.9,48.4,45.9,Dbr;44',112,92.3,34.6,54.4,Gb;46',112,93,47,52.4,Dbr;55',112,70.5,51.6,54.6,Dbk;63',112,81.2,62.9,46,Db;64',112,95.9,53,52.9,Db;82',4057,88.5,50,53.3,Gb;86',4057,88.1,52.4,52.9,Dbr
401875028|46',103,89.6,56.2,53.6,Gb;52',114,87.1,40.5,52.6,Dbpr
401875044|40',103,92,46.8,47.1,Gb;62',2572,97,53.2,52.1,Gb
401875045|68',118,92.4,34,46.1,Dh;77',118,86.4,47.2,53.7,Ghr
401875118|21',17530,89.7,67.2,47.1,Db;28',4007,86.9,45.8,47.9,Dh;63',4007,85.5,47.2,48,Db
401912258|35',107,89.3,46.6,51.2,Dm;62',2923,95.7,48.8,49.9,Dm
401915493|12',103,72.6,60.7,53.9,Gh;34',103,95.7,62.3,52.9,Gh;38',103,93.3,48.1,48.7,Dm
401874989|19',103,91.1,57.3,52.6,Gb;25',4057,96.2,58.3,48.7,Gm;48',103,90.1,66.9,53.5,Gh;60',103,86.3,48.2,47.9,Db;68',103,86.9,45.7,53.3,Db
401875018|13',103,85.7,46.4,54.4,Db;19',103,92.6,42.5,46.5,Db;88',3263,73.5,57,45.5,Gb
401915534|52',622,89.3,62.3,47.2,Db;66',622,90.8,46.6,50.6,Dm
`;
