/* Trouve les résumés officiels des matchs sur YouTube. Lancé par GitHub toutes les 30 minutes (.github/workflows/videos.yml).
   Sources : le flux public de chaque chaîne (15 dernières vidéos, sans clé) et les scores d'ESPN.
   Résultat : videos.json, sur la branche « videos ». { maj, v: { idDuMatch: [vidéo, chaîne, français ?] }, etat }
   etat, pour surveiller : par chaîne, [vidéos lues, matchs terminés du mois, résumés reconnus, titres écartés], ou l'erreur.
   Une vidéo n'est gardée que si les deux clubs sont dans son titre, que la date colle et que le score, s'il est écrit, est le bon. */
import fs from 'fs';
export const CHAINES = [
  ['UCBJeMCIeLQos7wacox4hmLQ', 'Serie A', ['ita.1', 'ita.coppa_italia', 'ita.super_cup']],
  ['UCKcx1uK38H4AOkmfv4ywlrg', 'AC Milan', ['ita.1', 'ita.coppa_italia', 'uefa.champions', 'uefa.europa', 'uefa.europa.conf']],
  ['UCTR9tmCXHChytTwVravvjfw', 'Lega B', ['ita.2']],
  ['UCZYeLruZnUvYvO6QRTiy88Q', 'Pro League', ['bel.1']],
  ['UCTv-XvfzLX3i4IGWAm4sbmA', 'LALIGA', ['esp.1']],
  ['@bundesliga', 'Bundesliga', ['ger.1']],
  ['UCQsH5XtIc9hONE1BQjucM0g', 'Ligue 1', ['fra.1']],
  ['UCvahPKdJhfMHDN0PbJ3nSNg', 'Ligue 2', ['fra.2']],
  ['UCuIlu5oGIj1RzHOYmeSV5Eg', 'VSPORTS', ['por.1']]
];
const net = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/['’`]/g, ' ');
const VAGUE = new Set('fc ac as sc cf ud cd ca rc rcd sv ss ssc us usl vfb vfl tsg bsc fsv kv krc kaa ksv kvc sk rsc club clube calcio football futbol sporting real stade olympique royal racing borussia deportivo sport 1846 1909 1913 the and des del della les los las von'.split(' '));
/* Noms que les chaînes emploient et qu'ESPN n'écrit pas ainsi */
const ALIAS = { internazionale: 'inter', 'bayern munich': 'bayern munchen', cologne: 'koln', monchengladbach: 'gladbach', 'hamburg': 'hamburger hsv', 'saint-gilloise': 'union usg', 'sint-truid': 'stvv saint-trond truiden truidense', 'la louviere': 'raal', leuven: 'ohl louvain', mechelen: 'malines', antwerp: 'anvers', brugge: 'bruges', brugges: 'bruges brugge', gent: 'gand', kortrijk: 'courtrai', liege: 'standard', 'sporting cp': 'sporting', 'athletic club': 'athletic', 'real sociedad': 'sociedad', 'vitoria': 'guimaraes', 'rennes': 'rennais', lyon: 'lyonnais ol', marseille: 'om', lille: 'losc', 'saint-etienne': 'asse stephanois', 'paris saint-germain': 'psg', 'deportivo la coru': 'depor deportivo', alaves: 'alaves', 'real betis': 'betis', sudtirol: 'sudtirol' };
export const mots = c => { const t = net([c.displayName, c.shortDisplayName, c.name, c.location].filter(Boolean).join(' ')), L = t.split(/[^a-z0-9]+/).filter(w => w.length > 2 && !VAGUE.has(w)); for (const k in ALIAS) if (t.includes(k)) L.push(...ALIAS[k].split(/[\s-]+/)); return [...new Set(L)].filter(w => !['saint', 'sint'].includes(w)); };
const cite = (t, L) => L.some(w => t.includes(' ' + w + ' '));
const OUI = /highlight|resume|resumen|resumo|samenvatting|sintesi|journee|matchday|week \d/, NON = /behind|inside|press|conferen|primavera|women|femmin|femen|femin|frauen|liga f|\bu ?\d\d\b|reaction|interview|preview|every goal|all goals|top \d|best of|training|allenamento|#shorts/;
/* note : 0 si la vidéo n'est pas le résumé de ce match */
export function note(v, m) {
  const t = net(v.titre), plein = ' ' + t.replace(/[^a-z0-9]+/g, ' ') + ' ', suite = plein + net(v.texte).replace(/[^a-z0-9]+/g, ' ') + ' '; if (v.court || !OUI.test(t) || NON.test(t)) return 0;
  const d = v.date - m.date; if (d < 80 * 6e4 || d > 6 * 864e5) return 0;
  /* La Ligue 2 n'écrit pas toujours les deux clubs dans le titre : la description peut donner le second */
  const h = cite(plein, m.h), a = cite(plein, m.a);
  if (!(h && a) && !(m.lg === 'fra.2' && (h || a) && cite(suite, m.h) && cite(suite, m.a))) return 0;
  const S = [...t.replace(/20\d\d\s*[-/]\s*(20)?\d\d|\d\d\/\d\d/g, ' ').matchAll(/(?:^|[^\d])(\d{1,2})\s*[-–]\s*(\d{1,2})(?!\d)/g)].map(x => +x[1] + '-' + +x[2]);
  if (S.length && m.lg !== 'ger.1' && !S.includes(m.s.join('-')) && !S.includes([...m.s].reverse().join('-'))) return 0;
  return 1 + (h && a ? 4 : 0) + (S.length ? 1 : 0) + (/resume|journee/.test(t) ? 2 : 0) + (/highlight|samenvatting/.test(t) ? 1 : 0);
}
export const lireFlux = x => x.split('<entry>').slice(1).map(e => { const g = r => (e.match(r)?.[1] || '').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&'); return { id: g(/<yt:videoId>(.*?)</), titre: g(/<title>([\s\S]*?)<\/title>/), date: Date.parse(g(/<published>(.*?)</)), texte: g(/<media:description>([\s\S]*?)<\/media:description>/).slice(0, 600), court: /\/shorts\//.test(e) }; });
export const lireMatchs = (j, lg) => (j.events || []).filter(e => e.status?.type?.state === 'post').map(e => { const C = e.competitions[0].competitors, c = k => C.find(x => x.homeAway === k); return { id: e.id, lg, date: Date.parse(e.date), h: mots(c('home').team), a: mots(c('away').team), s: [+c('home').score, +c('away').score], n: e.name }; });

async function lancer(sortie) {
  const lire = f => { try { return JSON.parse(fs.readFileSync(f)); } catch { return {}; } }, sur = lire(new URL('./depart.json', import.meta.url)), D = { ...lire(sortie).v, ...sur }, rangs = {}, etat = {}, ancien = lire(sortie);
  /* Une vidéo ne montre qu'un match : partagée entre plusieurs, c'est un résumé de journée ou une erreur */
  const trier = () => { const n = {}; for (const k in D) n[D[k][0]] = (n[D[k][0]] || 0) + 1; for (const k in D) if (n[D[k][0]] > 1 && !sur[k]) delete D[k]; };
  trier();
  const prendre = async (u, quoi) => { for (let i = 0; i < 3; i++) { try { const r = await fetch(u, { signal: AbortSignal.timeout(2e4), headers: { 'accept-language': 'fr' } }); if (r.ok) return r[quoi](); if (i === 2) throw Error(r.status); } catch (e) { if (i === 2) throw e; } await new Promise(f => setTimeout(f, 2500 * (i + 1))); } };
  const mois = new Set([-20, 0].map(d => new Date(Date.now() + d * 864e5).toISOString().slice(0, 7).replace('-', ''))), M = {}; /* ESPN refuse les plages de dates : un jour ou un mois */ let lus = 0;
  for (const l of new Set(CHAINES.flatMap(c => c[2]))) for (const q of mois) try { (M[l] ||= []).push(...lireMatchs(await prendre(`https://site.api.espn.com/apis/site/v2/sports/soccer/${l}/scoreboard?limit=200&dates=${q}`, 'json'), l)); } catch (e) { etat[l] = 'ESPN : ' + e.message; }
  for (let [id, nom, L] of CHAINES) try {
    if (id[0] === '@') { const t = await prendre('https://www.youtube.com/' + id, 'text'), u = t.match(/channel_id=(UC[\w-]{22})/)?.[1] || t.match(/"externalId":"(UC[\w-]{22})"/)?.[1]; if (!u) throw Error('identifiant introuvable'); console.log(id, '=', u); id = u; }
    const V = [], pris = new Set(), F = 'https://www.youtube.com/feeds/videos.xml?'; let n = 0, err;
    /* UULF… : la liste des vidéos longues de la chaîne, sans les Shorts qui chassent vite les résumés du flux ordinaire */
    for (const u of ['playlist_id=UULF' + id.slice(2), 'channel_id=' + id]) try { for (const v of lireFlux(await prendre(F + u, 'text'))) if (!pris.has(v.id)) { pris.add(v.id); V.push(v); } } catch (e) { err = e; }
    if (!V.length) throw err || Error('flux vide'); lus++; const vus = new Set();
    for (const m of L.flatMap(l => M[l] || [])) for (const v of V) { if (sur[m.id]) break; const r = note(v, m); if (!r || r <= (rangs[m.id] || 0)) continue; const fr = /resume|journee/.test(net(v.titre)); if (D[m.id] && D[m.id][0] !== v.id && !rangs[m.id] && (D[m.id][2] || !fr)) continue; vus.add(v.id); rangs[m.id] = r; D[m.id] = fr ? [v.id, nom, 1] : [v.id, nom]; n++; console.log(m.n, '->', v.titre); }
    etat[nom] = [V.length, L.reduce((t, l) => t + (M[l] || []).length, 0), n, V.filter(v => !v.court && !vus.has(v.id)).slice(0, 5).map(v => new Date(v.date).toISOString().slice(5, 10) + ' ' + v.titre)];
  } catch (e) { etat[nom] = 'YouTube : ' + e.message; }
  trier(); console.log(etat);
  if (!lus) console.log('Aucune chaîne lue');
  if (JSON.stringify([D, etat]) === JSON.stringify([ancien.v, ancien.etat])) return console.log('Rien de nouveau'); fs.writeFileSync(sortie, JSON.stringify({ maj: new Date().toISOString(), v: D, etat })); console.log(Object.keys(D).length, 'résumés au total');
}
if (/videos\.mjs$/.test(process.argv[1] || '') && process.argv[2]) await lancer(process.argv[2]);
