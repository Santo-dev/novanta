/* Coupe de Belgique 2026-27. ESPN ne la propose pas : les matchs sont relevés ici (sources croisées le 27 décembre 2026 : RBFA, Pro League, TheSportsDB),
   puis TheSportsDB donne l'évolution le jour même et les affiches des tours suivants.
   Même format que PARCOURS : id | ligue | date UTC | état | stade | domicile | score | extérieur | score | mention
   Mention : P = tirs au but, A = après prolongation. L'id après « b » est celui de TheSportsDB (« x » : inconnu, match terminé).
   Clubs absents d'ESPN : 90 000 000 + leur numéro TheSportsDB. */
window.COUPE_BE = `
bx1|bel.cup|2026-10-16T18:30Z|post||90154878|1|3610|2|
bx2|bel.cup|2026-10-16T18:30Z|post||606|2|90147430|0|
bx3|bel.cup|2026-10-16T18:30Z|post||13450|3|90154887|0|
bx4|bel.cup|2026-10-16T19:00Z|post||559|2|90133863|0|
bx5|bel.cup|2026-10-17T15:30Z|post||90154695|0|17544|1|
bx6|bel.cup|2026-10-17T15:30Z|post||90154882|0|3616|1|
bx7|bel.cup|2026-10-17T15:30Z|post||5579|1|90147429|0|
bx8|bel.cup|2026-10-17T18:45Z|post||570|1|90133785|0|
bx9|bel.cup|2026-10-17T18:45Z|post|Easi Arena|131235|4|90143872|0|
bx10|bel.cup|2026-10-17T18:45Z|post||90138140|0|938|2|
bx11|bel.cup|2026-10-17T18:45Z|post||4691|3|90140081|0|
bx12|bel.cup|2026-10-18T11:30Z|post||7879|5|90133825|1|
bx13|bel.cup|2026-10-18T11:30Z|post|Stade Parc des Roches|90154891|3|3611|3|P4-3
bx14|bel.cup|2026-10-18T11:30Z|post||5807|3|90154871|0|
bx15|bel.cup|2026-10-18T16:00Z|post||90138142|2|441|1|
bx16|bel.cup|2026-10-18T16:30Z|post||936|4|22269|1|
b2619312|bel.cup|2026-12-04T19:30Z|post|Jan Breydel Stadium|570|1|13450|2|
b2619316|bel.cup|2026-12-04T20:00Z|post|Joseph Marien Stadium|5807|3|606|2|
b2619313|bel.cup|2026-12-05T16:30Z|post|Elindus Arena|4691|3|3610|0|
b2619314|bel.cup|2026-12-05T16:30Z|post|Stade du Pays de Charleroi|3616|2|936|1|
b2619311|bel.cup|2026-12-05T19:45Z|post|Olympisch Stadion|90138142|0|938|4|
b2619317|bel.cup|2026-12-05T19:45Z|post|Easi Arena|131235|2|559|1|A
b2619318|bel.cup|2026-12-06T12:30Z|post|Stade Parc des Roches|90154891|1|7879|0|
b2619315|bel.cup|2026-12-06T17:30Z|post|Bosuilstadion|17544|1|5579|2|
b2646600|bel.cup|2027-02-02T20:00Z|pre|Stade du Pays de Charleroi|3616|0|938|0|
b2646598|bel.cup|2027-02-03T19:30Z|pre|King Power at Den Dreef Stadion|5579|0|13450|0|
b2646601|bel.cup|2027-02-03T20:00Z|pre|Easi Arena|131235|0|90154891|0|
b2646599|bel.cup|2027-02-04T20:00Z|pre|Elindus Arena|4691|0|5807|0|
`;
/* TheSportsDB → ESPN */
window.CLUBS_BE = { 133789: 570, 133941: 13450, 138141: 5807, 133790: 606, 133779: 938, 133786: 4691, 133782: 3610, 133826: 3616, 135461: 936, 134245: 17544, 133775: 5579, 133787: 7879, 148488: 131235, 133778: 559 };
/* Demi-finales, dates de la Pro League : cherchées une fois les quarts joués */
window.DEMIS_BE = ['2027-03-02', '2027-03-03', '2027-03-04', '2027-04-20', '2027-04-21', '2027-04-22'];
window.PETITS_CLUBS = {
  154891: ['Union Rochefortoise', '5n2eq51770998145'], 138142: ['Beerschot', '2dahay1595605631'], 154878: ['Sporting Hasselt', 'i6vq9h1770997414'], 147430: ['Patro Eisden', 'rfwwc11687871596'],
  154887: ['Habay-la-Neuve', 'p1bna61771820897'], 133863: ['Dender', 'r4ihc61654884430'], 154695: ['Heist', '9adpf71770838514'], 154882: ['Mons', 'fwbyzv1770954395'], 147429: ['Francs Borains', '22btbw1687871590'],
  133785: ['Lokeren', 'ucnjho1782107350'], 143872: ['RFC Liège', 'o4tofi1687871593'], 138140: ['Virton', 'xd1nz81579614352'], 140081: ['Seraing', '1okggx1595605041'], 133825: ['Eupen', 'tyvrty1464539199'], 154871: ['Nijlen', 'agvink1771039943']
};
for (const [id, [, b]] of Object.entries(PETITS_CLUBS)) LOGOS[9e7 + +id] = `https://r2.thesportsdb.com/images/media/team/badge/${b}.png/small`;
/* Logos des compétitions : [jour, nuit] */
{ const e = (n, d) => [`https://a.espncdn.com/i/leaguelogos/soccer/500/${n}.png`, `https://a.espncdn.com/i/leaguelogos/soccer/500${d ? '-dark' : ''}/${n}.png`], b = 'https://r2.thesportsdb.com/images/media/league/badge/sa6dym1771044920.png/small';
  window.LOGOS_COMP = { 'ita.1': e(12, 1), 'bel.1': e(6, 1), 'ita.2': e(99), 'ita.cup': e(2192), 'ita.coppa_italia': e(2192), 'bel.cup': [b, b], coupes: e(2, 1), 'uefa.champions': e(2, 1), 'uefa.europa': e(2310, 1), 'uefa.europa.conf': e(20296, 1) }; }
