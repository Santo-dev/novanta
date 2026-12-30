/* node robot/test.mjs : titres réels relevés sur les chaînes, à reconnaître ou à refuser */
import { note, mots, lireFlux } from './videos.mjs';
const M = (lg, h, a, x, y) => ({ lg, date: 0, h: mots({ displayName: h }), a: mots({ displayName: a }), s: [x, y] }), V = (titre, texte = '') => ({ titre, texte, date: 4 * 36e5 });
const T = [
  [1, 'Comeback Kings Do It Again | BOLOGNA-INTER | HIGHLIGHTS | Serie A 2026/27', M('ita.1', 'Bologna', 'Internazionale', 1, 3)],
  [1, 'Mantova-Ascoli 2-2 | SUPER HIGHLIGHTS | Serie BKT', M('ita.2', 'Mantova', 'Ascoli', 2, 2)],
  [0, 'Mantova-Ascoli 2-2 | SUPER HIGHLIGHTS | Serie BKT', M('ita.2', 'Mantova', 'Ascoli', 1, 0)],
  [1, 'Samenvatting | Club Brugge - STVV - 2026-2027', M('bel.1', 'Club Brugge', 'Sint-Truidense', 5, 1)],
  [1, 'Résumé | Club Bruges - Saint-Trond VV - 2026-2027', M('bel.1', 'Club Brugge', 'Sint-Truidense', 5, 1)],
  [1, 'Résumé | RAAL La Louvière - KRC Genk | 2026-2027', M('bel.1', 'RAAL La Louvière', 'Racing Genk', 1, 0)],
  [1, 'LEVANTE UD 3 - 3 DEPORTIVO ALAVÉS | RESUMEN LALIGA EA SPORTS', M('esp.1', 'Levante', 'Alavés', 3, 3)],
  [1, 'Red Card Turns Game Around! | HOFFENHEIM - HAMBURGER SV | Highlights | Matchday 5 – Bundesliga', M('ger.1', 'TSG Hoffenheim', 'Hamburg SV', 3, 2)],
  [1, 'Two Goals In TWO MINUTES | HAMBURGER SV - SCHALKE 04 | Highlights | Matchday 13 – Bundesliga 2026/27', M('ger.1', 'Hamburg SV', 'Schalke 04', 2, 2)],
  [1, "PARIS FC - STADE RENNAIS (4-3) | 7e journée - Ligue 1 McDonald's 26/27", M('fra.1', 'Paris FC', 'Stade Rennais', 4, 3)],
  [0, "PARIS FC - STADE RENNAIS (4-3) | 7e journée - Ligue 1 McDonald's 26/27", M('fra.1', 'Paris FC', 'Lyon', 4, 3)],
  [1, "RC STRASBOURG ALSACE - AJ AUXERRE (5-1) | 9e journée - Ligue 1 McDonald's 26/27", M('fra.1', 'Strasbourg', 'AJ Auxerre', 5, 1)],
  [1, "BIJOU d'Houdayer, Laval BARRAGISTE avec 3 points contre Boulogne | 11ème journée - Ligue 2 BKT 26/27", M('fra.2', 'Laval', 'Boulogne-sur-Mer', 1, 0)],
  [1, 'Resumo: Estoril 1-3 Moreirense (Liga 26/27 #9)', M('por.1', 'Estoril', 'Moreirense', 1, 3)],
  [0, 'Behind The Scenes Of Milan-Como | Inside The Match | Serie A 2026/27', M('ita.1', 'AC Milan', 'Como', 1, 1)],
  [0, 'EVERY GOAL & ASSIST By Adrien Rabiot This Season | Serie A 2026/27', M('ita.1', 'AC Milan', 'Como', 1, 1)]
];
let ko = 0; for (const [ok, t, m] of T) { const n = note(V(t), m); if (!!n !== !!ok) { ko++; console.log('ERREUR', n, t, m.h, m.a); } } console.log(T.length - ko, 'sur', T.length);
const f = lireFlux('<feed><entry><yt:videoId>abc</yt:videoId><title>A &amp; B</title><link href="https://www.youtube.com/shorts/abc"/><published>2026-12-30T12:00:20+00:00</published><media:description>x</media:description></entry></feed>'); if (f[0].id !== 'abc' || !f[0].court || f[0].titre !== 'A & B') { ko++; console.log('ERREUR flux'); } process.exitCode = ko ? 1 : 0;
