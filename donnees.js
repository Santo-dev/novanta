/* Données de Novanta : aperçu embarqué, puis ESPN en direct quand la page est hébergée. Reprend la logique de la première version. */
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const API = 'https://site.api.espn.com/apis/site/v2/sports/soccer/';
const LIGUES = [
  { k: 'ita.1', n: 'Serie A', src: ['ita.1'], img: 'l-ita1.png' },
  { k: 'bel.1', n: 'Jupiler Pro League', src: ['bel.1'], img: 'l-bel1.png' },
  { k: 'ita.2', n: 'Serie B', src: ['ita.2'], img: 'l-ita2.png' },
  { k: 'eng.1', n: 'Premier League', src: ['eng.1'] },
  { k: 'esp.1', n: 'Liga', src: ['esp.1'] },
  { k: 'ger.1', n: 'Bundesliga', src: ['ger.1'] },
  { k: 'fra.1', n: 'Ligue 1', src: ['fra.1'] },
  { k: 'por.1', n: 'Liga Portugal', src: ['por.1'] },
  { k: 'ned.1', n: 'Eredivisie', src: ['ned.1'] },
  { k: 'fra.2', n: 'Ligue 2', src: ['fra.2'] },
  { k: 'ita.cup', n: 'Coupe d’Italie', src: ['ita.coppa_italia', 'ita.super_cup'] },
  { k: 'bel.cup', n: 'Coupe de Belgique', src: ['bel.cup'] },
  { k: 'coupes', n: 'Europe', src: ['uefa.champions', 'uefa.europa', 'uefa.europa.conf'] }
];
/* Les trois premiers sont chargés dès l'ouverture ; les autres championnats (europe.js) quand on les ouvre, ou s'ils ont un club favori */
const FAVS = LIGUES.slice(0, 3), CHAMPS = LIGUES.filter(l => TEAMS[l.k]);
const COMPET = { ...Object.fromEntries(CHAMPS.map(l => [l.k, l.n])), 'ita.1': 'Serie A', 'ita.2': 'Serie B', 'bel.1': 'Jupiler Pro League', 'uefa.champions': 'Champions League', 'uefa.europa': 'Europa League', 'uefa.europa.conf': 'Conference League', 'ita.coppa_italia': 'Coupe d’Italie', 'bel.cup': 'Coupe de Belgique', 'ita.super_cup': 'Supercoppa' };
const NOMS = Object.assign({ 131556: 'À désigner' }, ...Object.values(TEAMS), ...Object.entries(PETITS_CLUBS).map(([id, [n]]) => ({ [9e7 + +id]: n })));
/* ---------- dates locales ---------- */
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const jour = s => new Date(s + 'T12:00:00');
const plus = (s, n) => { const d = jour(s); d.setDate(d.getDate() + n); return iso(d); };
const fmt = (d, o) => new Intl.DateTimeFormat('fr-BE', o).format(d);
const heure = m => fmt(new Date(m.date), { hour: '2-digit', minute: '2-digit' });
const maj1 = s => s[0].toUpperCase() + s.slice(1);

/* ---------- préférences ---------- */
const prefs = { 'ita.1': 103, 'bel.1': 131235, 'ita.2': 2923, europe: false, theme: 'auto' };
try { Object.assign(prefs, JSON.parse(localStorage.getItem('novanta') || '{}')); } catch {}
const garder = () => { try { localStorage.setItem('novanta', JSON.stringify(prefs)); } catch {} };
/* Ordre des compétitions, choisi dans les réglages. Par défaut, un ordre neutre pour tout le monde : coupes d'Europe, premières divisions selon le classement UEFA des pays 2026-27, deuxièmes divisions, coupes nationales */
const ORDRE = ['coupes', 'eng.1', 'ita.1', 'esp.1', 'ger.1', 'fra.1', 'por.1', 'ned.1', 'bel.1', 'ita.2', 'fra.2', 'ita.cup', 'bel.cup'];
const rangees = (L = LIGUES) => { const o = Array.isArray(prefs.ordre) ? prefs.ordre : ORDRE, r = k => { const i = o.indexOf(k); return i < 0 ? 99 + ORDRE.indexOf(k) : i; }; return [...L].sort((a, b) => r(a.k) - r(b.k)); };
/* Équipes favorites : autant qu'on veut, de n'importe quel championnat. Les anciens réglages (une par championnat de départ) sont repris */
if (!Array.isArray(prefs.favs) || !prefs.favs.length) prefs.favs = [prefs['ita.1'], prefs['bel.1'], prefs['ita.2']];
const favIds = () => prefs.favs, fav = id => prefs.favs.includes(id), FAVS_MAX = 12;

/* ---------- données ---------- */
const cache = new Map();          // jour → { ligue ESPN → [matchs] }
const jours = {};                 // ligue → Set de jours de match
for (const [l, t] of Object.entries(CAL)) jours[l] = new Set(t.split(';').flatMap(b => { const mois = b.slice(0, 8); return b.slice(8).split(',').map(j => mois + j); }));
const parId = new Map();
let direct = false;

function lireInstantane() {
  let m;
  for (const l of SNAP.trim().split('\n')) {
    const c = l.split('|');
    if (c[0] === 'E') {
      const st = s => s ? s.split(',').map(Number) : null;
      m = { id: c[1], lg: c[2], date: c[3], etat: c[4], stade: c[5], h: { id: +c[6], s: +c[7] }, a: { id: +c[8], s: +c[9] }, st: st(c[10]) && [st(c[10]), st(c[11])], ev: [], fige: true };
      const j = iso(new Date(m.date));
      if (!cache.has(j)) cache.set(j, {});
      (cache.get(j)[m.lg] ??= []).push(m); parId.set(m.id, m);
    } else m.ev.push({ t: c[0], mn: c[1], eq: +c[2], j: c[3], x: c[4] });
  }
}
function depuisESPN(e, lg) {
  const c = e.competitions[0], H = c.competitors.find(x => x.homeAway === 'home'), A = c.competitors.find(x => x.homeAway === 'away');
  const cote = x => ({ id: +x.team.id, n: x.team.shortDisplayName || x.team.displayName, s: +(x.score?.displayValue ?? x.score ?? 0), tab: x.shootoutScore, g: x.winner });
  const stat = x => { const g = n => +(x.statistics?.find(s => s.name === n)?.displayValue ?? NaN); return ['possessionPct', 'totalShots', 'shotsOnTarget', 'wonCorners', 'foulsCommitted'].map(g); };
  const s1 = stat(H), s2 = stat(A), T = c.status?.type || e.status?.type || {};
  const m = { id: e.id, lg, date: e.date, etat: T.state, brut: T.name, hor: c.status?.displayClock, stade: c.venue?.fullName, h: cote(H), a: cote(A), st: s1.some(isNaN) || s2.some(isNaN) ? null : [s1, s2], ev: [] };
  for (const d of c.details || []) {
    if (d.shootout) continue;
    const t = d.ownGoal ? 'O' : d.penaltyKick && d.scoringPlay ? 'P' : d.scoringPlay ? 'G' : d.redCard ? 'R' : d.yellowCard ? 'Y' : null;
    if (t) m.ev.push({ t, mn: d.clock?.displayValue || '', eq: +d.team?.id, j: d.athletesInvolved?.[0]?.shortName || '' });
  }
  const vieux = parId.get(m.id); if (vieux?.tous) for (const k of ['tous', 'actions', 'carte', 'gens', 'serie']) m[k] = vieux[k];
  if (vieux?.comp) m.comp = vieux.comp; if (vieux?.plus && vieux.etat === 'post') { m.ev = vieux.ev; m.plus = true; m.lu = vieux.lu; }
  parId.set(m.id, m);
  return m;
}
async function json(u) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 9000);
  try { const r = await fetch(u, { signal: c.signal }); if (!r.ok) throw r.status; return await r.json(); } finally { clearTimeout(t); }
}
async function charger(j, force) {
  if (cache.get(j)?.direct && !force) return;
  /* Rafraîchissement : seulement les compétitions qui jouent ce jour-là, et toutes les dix minutes l'ensemble */
  const vu = cache.get(j), leger = vu?.direct && !vu.partiel && Date.now() - vu.plein < 6e5;
  const src = LIGUES.flatMap(l => l.src).filter(l => l !== 'bel.cup' && !(leger && !vu[l]?.length)); if (!src.length) return; const res = await Promise.allSettled(src.map(l => json(API + l + '/scoreboard?limit=100&dates=' + j.replaceAll('-', ''))));
  if (res.every(r => r.status === 'rejected')) throw new Error('hors ligne');
  const o = leger ? { ...vu } : { direct: true, plein: Date.now() };
  res.forEach((r, i) => {
    if (r.status === 'rejected') { o[src[i]] = cache.get(j)?.[src[i]] || []; o.partiel = true; return; }
    const cal = r.value.leagues?.[0]?.calendar;
    if (cal?.length && typeof cal[0] === 'string') jours[src[i]] = new Set(cal.map(x => x.slice(0, 10)));
    o[src[i]] = (r.value.events || []).filter(e => iso(new Date(e.date)) === j).map(e => depuisESPN(e, src[i]));
  });
  o['bel.cup'] = cache.get(j)?.['bel.cup'] || [];
  cache.set(j, o);
}
/* Range un match reçu hors de sa journée (mois entier, coupe de Belgique) à la place de l'ancien */
function ranger(m) {
  const j = iso(new Date(m.date)); for (const o of cache.values()) if (o[m.lg]) o[m.lg] = o[m.lg].filter(x => x.id !== m.id);
  if (!cache.has(j)) cache.set(j, {}); (cache.get(j)[m.lg] ??= []).push(m); (jours[m.lg] ??= new Set()).add(j);
}
/* Tout un mois d'une compétition en un appel. Un match déjà terminé garde son détail embarqué */
const moisLus = new Map();
async function chargerMois(l, mois) {
  const c = l + mois; if (Date.now() - (moisLus.get(c) || 0) < 6e5) return; moisLus.set(c, Date.now());
  try { for (const e of (await json(API + l + '/scoreboard?limit=200&dates=' + mois)).events || []) {
      const v = parId.get(String(e.id)), m = depuisESPN(e, l); if (v?.etat !== 'post' || v.court && !v.ev.length) { ranger(m); continue; }
      v.brut = m.brut; for (const c of ['h', 'a']) { v[c].tab = m[c].tab; v[c].g = m[c].g; } parId.set(v.id, v);
    } } catch { moisLus.delete(c); }
}
const mois = n => { const d = jour(vrai()); d.setDate(1); d.setMonth(d.getMonth() + n); return iso(d).slice(0, 7).replace('-', ''); };
/* Au démarrage : résultats récents de tous les clubs, puis coupe d'Italie jusqu'à la finale */
const rattraper = () => Promise.all([...['ita.1', 'bel.1', 'ita.2'].flatMap(l => (jour(vrai()).getDate() < 9 ? [-1, 0] : [0]).map(n => [l, n])), ...[-1, 0, 1, 2, 3, 4, 5].map(n => ['ita.coppa_italia', n])].map(([l, n]) => chargerMois(l, mois(n))));
/* ---------- coupe de Belgique : TheSportsDB, peu d'appels permis par minute ---------- */
const SDB = 'https://www.thesportsdb.com/api/v1/json/123/';
function depuisSDB(e) {
  if (+e.idLeague !== 5831) return;
  const s = e.strStatus || '', v = parId.get('b' + e.idEvent), etat = /^(FT|AET|PEN|AWD|WO)$/.test(s) ? 'post' : /^(PST|CANC|ABD)$/.test(s) ? 'post' : /^(1H|HT|2H|ET|BT|P|LIVE|INT|SUSP)$/.test(s) ? 'in' : 'pre';
  /* Avant le match, ses heures sont souvent provisoires : celles relevées priment */
  if (v?.etat === 'post' || v && etat === 'pre') return;
  const cote = (id, n, b, x) => { const i = CLUBS_BE[id] || 9e7 + +id; if (!NOMS[i]) { NOMS[i] = n; if (b) LOGOS[i] = b + '/small'; } return { id: i, s: +(x ?? 0) }; };
  const m = { id: 'b' + e.idEvent, lg: 'bel.cup', date: v?.date || e.strTimestamp + 'Z', etat, stade: e.strVenue || v?.stade, h: cote(e.idHomeTeam, e.strHomeTeam, e.strHomeTeamBadge, e.intHomeScore), a: cote(e.idAwayTeam, e.strAwayTeam, e.strAwayTeamBadge, e.intAwayScore), st: null, ev: [],
    flou: !v && etat === 'pre', sans: etat === 'in' && e.intHomeScore == null, hor: /^\d+$/.test(e.strProgress || '') ? e.strProgress + "'" : '',
    brut: s === 'HT' ? 'STATUS_HALFTIME' : s === 'PEN' ? 'STATUS_FINAL_PEN' : s === 'AET' ? 'STATUS_FINAL_AET' : s === 'PST' ? 'STATUS_POSTPONED' : /CANC|ABD/.test(s) ? 'STATUS_CANCELED' : '' };
  parId.set(m.id, m); ranger(m);
}
const lusBE = new Map();
async function lireSDB(u, delai) { if (Date.now() - (lusBE.get(u) || 0) < delai) return; lusBE.set(u, Date.now()); try { for (const e of (await json(SDB + u)).events || []) depuisSDB(e); } catch {} }
async function chargerBelge() {
  const M = [...cache.values()].flatMap(o => o['bel.cup'] || []), av = M.filter(m => m.etat !== 'post' && new Date(m.date) < Date.now());
  for (const m of av) await lireSDB('lookupevent.php?id=' + m.id.slice(1), 55e3);
  if (vrai() > '2027-02-04') for (const j of DEMIS_BE) if (j >= vrai() && !M.some(m => iso(new Date(m.date)) === j)) await lireSDB('eventsday.php?l=5831&d=' + j, 36e5);
  if (vrai() > '2027-04-22') await lireSDB('eventsnextleague.php?id=5831', 36e5);
}
/* Remplacements, passeurs et penalties manqués : fiche détaillée du match */
async function completer(m) {
  if (m.lg === 'bel.cup') return;
  if (direct && (m.court || m.fige)) m = depuisESPN(await json(API + m.lg + '/scoreboard/' + m.id), m.lg);
  if (!direct || (m.plus && m.lu) || (m.etat === 'pre' && new Date(m.date) - Date.now() > 2 * 36e5)) return;
  const fi = await json(API + m.lg + '/summary?event=' + m.id), k = fi.keyEvents || [];
  enrichir(m, fi); m.lu = m.etat === 'post'; composESPN(m, fi.rosters); if (m.etat === 'pre') return;
  const court = p => { const a = p?.athlete; if (!a) return ''; if (a.shortName) return a.shortName; const w = (a.displayName || '').split(' '); return w.length > 1 ? w[0][0] + '. ' + w.slice(1).join(' ') : w[0]; };
  const ev = m.ev.filter(e => !'SM'.includes(e.t)).map(e => ({ ...e }));
  for (const e of k) {
    const t = (e.type?.type || '').toLowerCase(), mn = e.clock?.displayValue || '', p = e.participants || [];
    if (t.includes('substitution')) ev.push({ t: 'S', mn, eq: +e.team?.id, j: court(p[0]), x: court(p[1]) });
    else if (t.includes('penalty') && !t.includes('saved') && !e.scoringPlay && !e.shootout) ev.push({ t: 'M', mn, eq: +e.team?.id, j: court(p[0]) });
    else if (e.scoringPlay && p[1]) { const g = ev.find(x => x.t === 'G' && x.mn === mn && !x.x); if (g) g.x = court(p[1]); }
  }
  for (const e of k) if (e.scoringPlay && !e.shootout && e.fieldPositionX) {
    const t = e.text || '', g = ev.find(x => 'GPO'.includes(x.t) && x.mn === e.clock?.displayValue);
    if (g && !g.buteur) g.tir = [e.fieldPositionX, e.fieldPositionY, e.fieldPosition2Y, (/header/.test(t) ? 'T' : /left footed/.test(t) ? 'G' : 'D') + (/top|high/.test(t) ? 'h' : /bottom/.test(t) ? 'b' : 'm') + (/following a corner/.test(t) ? 'k' : '')];
  }
  m.ev = ev.sort((a, b) => rang(a) - rang(b)); m.plus = true;
}
/* L'action d'un but, passe après passe : le relevé complet d'ESPN (Serie A, coupes d'Europe et grands championnats ; ailleurs il est vide).
   Environ 1 500 gestes par match, lus par pages de 100 : on vise la page de la minute du but. e.jeu = [{ x, y, x2, y2, id, no, nom, g }], vide si ESPN n'a rien. */
const RELEVE = 'https://sports.core.api.espn.com/v2/sports/soccer/leagues/', suites = new Map();
const cleBut = (m, e) => m.id + '|' + e.mn + '|' + e.eq + '|' + e.j;
/* ESPN publie avec quelques minutes de retard puis corrige : la première version est relue, puis gardée six heures après le coup d'envoi */
const definitif = m => Date.now() - new Date(m.date) > 6 * 36e5;
/* Montage façon résumé vidéo (choix de Santo, 2 janvier 2027) : une passe, la passe décisive, le but. L'action complète reste dans suites. Si le passeur officiel est plus loin (remise ou rebond après lui), on part de lui. loin : l'action venait de sa moitié de terrain */
function montage(L, passeur) {
  let i = Math.max(0, L.length - 2); if (passeur && L.length > 2 && !L.slice(i).some(q => q.nom && memes(q.nom, passeur))) { const k = L.findLastIndex(q => q.nom && memes(q.nom, passeur)); if (k >= 0) i = k; }
  return i ? L.slice(i).map((q, k) => k ? q : { ...q, loin: L[0].x < 50 }) : L;
}
const poserSuite = (e, s) => { if (s.tir) e.tir = s.tir; if (s.buteur) e.buteur = s.buteur; return e.jeu = montage(s.L, e.x); };
function suiteDuBut(m, e, relire) {
  const k = cleBut(m, e); if (m.lg === 'bel.cup') return Promise.resolve(e.jeu = []); const v = suites.get(k);
  if (v?.s && !e.jeu) poserSuite(e, v.s);   // en direct, les buts sont recréés à chaque mise à jour : on leur rend leur action
  if (e.jeu && !relire) return Promise.resolve(e.jeu); if (v?.p) return v.p;
  const o = v || {}; suites.set(k, o);
  return o.p = lireSuite(m, e).then(s => { if (!s.L.length && (o.s?.L.length || !definitif(m) && !s.tir)) return e.jeu || null; o.s = s; return poserSuite(e, s); }).catch(() => e.jeu || null).finally(() => { o.p = null; });
}
async function lireSuite(m, e) {
  const rien = { L: [] };
  const page = p => json(`${RELEVE}${m.lg}/events/${m.id}/competitions/${m.id}/plays?limit=100&page=${p}`), eqp = x => +(x.team?.$ref?.match(/teams\/(\d+)/)?.[1] || 0);
  const mt = minute(e.mn), per = mt < 46 ? 1 : mt < 91 ? 2 : mt < 106 ? 3 : 4, but = per * 1e3 + mt, cle = x => (x.period?.number || 1) * 1e3 + minute(x.clock?.displayValue || 0);
  let p = Math.max(1, Math.round((mt + (per > 1 ? 4 : 0)) / 98 * 15 + .4)), bas = 1, hauts = 99, A = null, i = -1;
  for (let n = 0; n < 7 && bas <= hauts; n++) {
    const r = await page(p), T = r.items || []; hauts = Math.min(hauts, r.pageCount || 1); if (!T.length) { if (!r.count || p <= hauts) return rien; p = hauts; continue; }
    i = T.findIndex(x => x.scoringPlay && !x.shootout && x.clock?.displayValue === e.mn && (e.t === 'O' ? x.ownGoal : eqp(x) === e.eq)); if (i >= 0) { A = i < 25 && p > 1 ? [...(await page(p - 1)).items, ...T] : T; i = A.indexOf(T[i]); break; }
    if (but <= cle(T[0])) hauts = p - 1; else if (but >= cle(T[T.length - 1])) bas = p + 1; else return rien; p = Math.min(hauts, Math.max(bas, p + (hauts < p ? -1 : 1)));
  }
  if (!A) return rien; const g = A[i], nomDe = x => { const n = ((x.text || '').match(/([^.!(]+) \(/)?.[1] || '').trim(); return n.split(' ').slice(1).join(' ') || n; }, quel = x => x.participants?.[0]?.athlete?.$ref?.match(/athletes\/(\d+)/)?.[1] || 'j' + x.id;
  if (g.fieldPositionX == null) return rien; const pied = g.contactType?.text || g.text || '';
  const tir = [g.fieldPositionX, g.fieldPositionY, g.goalPositionY ?? g.fieldPosition2Y ?? 50, (/head/i.test(pied) ? 'T' : /left/i.test(pied) ? 'G' : 'D') + (e.tir?.[3].slice(1) || 'm'), g.goalPositionZ == null ? null : g.goalPositionZ / 38 * 2.44];
  const buteur = { id: quel(g), no: g.participants?.[0]?.jersey || '', nom: (e.j || '').replace(/^\S\.\s/, '') }; if (e.t === 'P') return { L: [], tir, buteur };
  /* On remonte tant que l'équipe garde le ballon. Un duel ou une parade n'interrompt pas l'action ; une passe adverse, une faute ou un arrêt de jeu, si. */
  /* Contre son camp : si le dernier ballon vient d'un coéquipier du malheureux (passe en retrait), c'est son équipe qu'on suit (camp). xy : tout est ramené au sens de l'attaque */
  const csc = e.t === 'O', xy = x => { const f = eqp(x) !== e.eq, v = n => n == null ? n : f ? 100 - n : n; return { x: v(x.fieldPositionX), y: v(x.fieldPositionY), x2: v(x.fieldPosition2X), y2: v(x.fieldPosition2Y) }; }; let cote = e.eq;
  const L = [], sorte = x => x.type?.type || ''; let long = 0, suivant = [g.fieldPositionX, g.fieldPositionY], apres = g, touches = [], suivantId = quel(g), pas = [], duels = [], arret = null;
  /* Entre une passe et le geste suivant, on n'invente pas de course : si un adversaire a touché le ballon, ou si personne ne peut courir si vite, c'est le ballon qui a voyagé (libre), par le point de contact s'il est connu (via). */
  /* Les horaires sont arrondis à la seconde : on garde le plus long des deux chronos, avec une seconde de marge. Une course reste possible jusqu'à 8,5 m/s, et part du point de contact si un adversaire a touché le ballon. */
  const enLAir = tir[3][0] === 'T' || /volley/.test(sorte(g)), melee = A.slice(Math.max(0, i - 9), i).some(x => eqp(x) === e.eq && /cross|corner/.test(sorte(x)) && x.fieldPositionX > 99 && (x.fieldPositionY < 2 || x.fieldPositionY > 98)), ecart = (a, b) => Math.max(heureDe(a) - heureDe(b), (a.clock?.value || 0) - (b.clock?.value || 0), 0);
  const metres = (a, b, c, f) => Math.hypot((a - c) * 1.05, (b - f) * .68), heureDe = x => x.wallclock ? Date.parse(x.wallclock) / 1e3 : x.clock?.value || 0;
  for (let k = i - 1; k >= 0 && L.length < 4; k--) {
    const x = A[k], s = sorte(x); if (csc && !L.length && eqp(x) !== cote && /^(pass|back-pass|header)$/.test(s) && x.fieldPosition2X != null && quel(x) !== quel(g)) cote = eqp(x);
    const nous = eqp(x) === cote, c = xy(x); if (x.period?.number !== g.period?.number || (g.clock?.value - x.clock?.value) > 28 || /foul|goal|kickoff|^out$|offside|half|corner-awarded/.test(s)) break;
    if (!nous) { if (/pass|cross|throw|kick/.test(s) && !/block/.test(s) || /clear|interception/.test(s) && L.some(q => q.g !== 'relais')) break; if (csc && quel(x) === quel(g) && heureDe(g) - heureDe(x) <= 1.5) continue;   // le même contact, noté deux fois
      if (x.fieldPositionX != null) { const a = { x: c.x, y: c.y, adv: true, id: quel(x), no: x.participants?.[0]?.jersey || '', nom: nomDe(x), s: ecart(apres, x) };
        if (/ball-touch|block|interception|clear|save|^tackle/.test(s)) touches.unshift(a); if (s === 'save') arret = a;
        if (/tackle|aerial|ball-touch|block|interception|clear/.test(s) && !duels.some(q => q.id === a.id)) duels.unshift(a); }   // la vraie place d'un défenseur
      continue; }
    /* Dribble : ESPN en donne le lieu, la course du porteur passe par là */
    if (s === 'take-on' && x.fieldPositionX != null) { if (quel(x) === suivantId && metres(c.x, c.y, ...suivant) > .8) pas.unshift({ x: c.x, y: c.y }); continue; }
    /* Touche courte d'un coéquipier (remise, rebond, passe contrée) : ESPN n'en donne que le lieu, elle va donc au geste suivant */
    if (/ball-touch|blocked-pass/.test(s) && x.fieldPositionX != null && quel(x) !== suivantId) {
      const d = metres(c.x, c.y, ...suivant), adv = touches.find(t => t.adv), libre = d > 2.5 && !!adv;
      if (d > .5) { if (L.length && long + d / 16 > 8.5) break; long += d / 16; L.unshift({ x: c.x, y: c.y, x2: suivant[0], y2: suivant[1], id: quel(x), no: x.participants?.[0]?.jersey || '', nom: nomDe(x), g: 'relais', camp: cote !== e.eq, libre, via: libre ? adv : null, duels, pas, dt: ecart(apres, x) }); touches = []; duels = []; pas = []; apres = x; suivant = [c.x, c.y]; suivantId = quel(x); continue; }
    }
    const tir = /shot|attempt-|post|woodwork/.test(s); if (x.fieldPosition2X == null || !/pass|cross|throw|corner|free-kick|goal-kick/.test(s) && !tir || /block/.test(s) && !tir) { if (x.fieldPositionX != null && /ball-touch|aerial/.test(s)) touches.unshift({ x: c.x, y: c.y }); continue; }
    /* Passe décisive : ESPN la fait souvent finir au lieu du tir. S'il y a eu un dribble entre les deux, elle arrive au dribble */
    if (!tir && pas.length && metres(c.x2, c.y2, ...suivant) < .6) { c.x2 = pas[0].x; c.y2 = pas[0].y; }
    const dt = ecart(apres, x), vol = metres(c.x, c.y, c.x2, c.y2) / 19, trou = metres(c.x2, c.y2, ...suivant), adv = touches.find(t => t.adv), der = !L.length, d2 = adv ? metres(adv.x, adv.y, ...suivant) : 0;
    const course = !(der && (enLAir || tir && melee)) && (adv ? adv.s >= 2 && d2 > 4 && d2 / (adv.s + .5) < 8 : trou / Math.max(.5, dt - vol + 1) <= 8.5), libre = trou > 2.5 && (!!adv || !course), via = libre ? adv || touches[0] || null : null;
    const l = libre ? metres(c.x, c.y, ...suivant) / 16 : vol + Math.max(trou / 8.5, Math.min(3.2, dt - vol - .3)); if (L.length && long + l > 11) break; long += l;
    L.unshift({ x: c.x, y: c.y, x2: c.x2, y2: c.y2, id: quel(x), no: x.participants?.[0]?.jersey || '', nom: nomDe(x), g: tir ? 'tir' : /throw/.test(s) ? 'touche' : /corner/.test(s) || /cross/.test(s) && c.x > 99 && (c.y < 2 || c.y > 98) ? 'corner' : /free-kick|goal-kick/.test(s) ? 'coup' : /cross/.test(s) ? 'centre' : '', camp: cote !== e.eq, libre, via, course: libre && course, dt, duels: duels.filter(q => q.id !== via?.id), pas, arret: /on-target/.test(s) ? arret : null, tete: tir && /header/.test(x.text || '') });
    touches = []; duels = []; pas = []; arret = null; apres = x; suivant = [c.x, c.y]; suivantId = quel(x);
    if (L[0].g === 'corner') break;
    if (/throw|corner|free-kick|goal-kick/.test(s)) break;
  }
  /* Contre son camp : ESPN ne dit pas avec quoi. Après une tête, le ballon est en l'air */
  if (csc && !/head|foot/i.test(pied) && L[L.length - 1]?.tete) tir[3] = 'T' + tir[3].slice(1);
  return { L, tir, buteur };
}
const rang = e => e.t === 'S' && e.mn === "45'" ? 45.6 : minute(e.mn);
const minute = s => { const [a, b] = String(s).replaceAll("'", '').split('+'); return +a + (+b || 0) / 100; };
const vrai = () => iso(new Date());
let sel = vrai(), filtre = 'tout', dernierMaj = null;
const nom = c => NOMS[c.id] || (/^TBD/.test(c.n || '') ? 'À désigner' : c.n) || '?';
const nuit = () => document.documentElement.dataset.mode === 'nuit';
const fichier = id => (nuit() && LOGOS['n' + id]) || LOGOS[id] || `https://a.espncdn.com/i/teamlogos/soccer/500${nuit() ? '-dark' : ''}/${+id}.png`;
const img = c => `<img class="lg" src="${fichier(c.id)}" data-id="${+c.id}" data-n="${esc(nom(c).slice(0, 2).toUpperCase())}" alt="">`;
const changerLogos = () => document.querySelectorAll('img[data-id]').forEach(i => { i.src = fichier(i.dataset.id); }) || document.querySelectorAll('img[data-lc]').forEach(i => { i.src = LOGOS_COMP[i.dataset.lc][+nuit()]; });
const logoComp = k => LOGOS_COMP[k] ? `<img class="lc" src="${LOGOS_COMP[k][+nuit()]}" data-lc="${k}" alt="">` : '';
addEventListener('error', e => {
  if (e.target.dataset?.lc) return e.target.remove();
  const i = e.target; if (i.tagName !== 'IMG' || !i.dataset.id) return;
  const base = `https://a.espncdn.com/i/teamlogos/soccer/500/${i.dataset.id}.png`;
  if (i.src !== base) i.src = base;
  else { const s = document.createElement('span'); s.className = 'lg ini'; s.textContent = i.dataset.n; i.replaceWith(s); }
}, true);

const buts = m => m.ev.filter(e => 'GPO'.includes(e.t));
const statut = m => m.etat === 'pre' ? '' : m.etat === 'in' ? (m.brut === 'STATUS_HALFTIME' ? 'Mi-temps' : esc(m.hor || 'En cours')) : m.brut && /POSTPONED/.test(m.brut) ? 'Reporté' : m.brut && /CANCEL|ABANDON/.test(m.brut) ? 'Annulé' : m.brut && /PEN/.test(m.brut) ? (m.h.tab != null ? `t.a.b. ${m.h.tab}-${m.a.tab}` : 'Tirs au but') : m.brut && /AET|EXTRA/.test(m.brut) ? 'Après prol.' : 'Terminé';
const score = m => m.etat === 'pre' ? (m.flou ? '?' : heure(m).replace(':', ' h ')) : m.sans ? '–' : `${m.h.s}<i>–</i>${m.a.s}`;
const scoreCourt = m => m.sans ? '–' : `${m.h.s}-${m.a.s}`;
/* ---------- mes équipes ---------- */
const parcours = new Map();       // id d'équipe → [matchs passés et à venir]
function lireParcours() {
  for (const l of (PARCOURS.trim() + '\n' + COUPE_BE.trim()).split('\n')) {
    const c = l.split('|');
    let m = parId.get(c[0]);
    if (!m) { m = { id: c[0], lg: c[1], date: c[2], etat: c[3], stade: c[4], h: { id: +c[5], s: +c[6], n: c[10] }, a: { id: +c[7], s: +c[8], n: c[11] }, st: null, ev: [], fige: true, court: true, flou: c[9]?.[0] === 'H', brut: { P: 'STATUS_FINAL_PEN', A: 'STATUS_FINAL_AET' }[c[9]?.[0]] || '' };
      if (c[9]?.[0] === 'P') { [m.h.tab, m.a.tab] = c[9].slice(1).split('-').map(Number); m.h.g = m.h.tab > m.a.tab; m.a.g = !m.h.g; }
      parId.set(m.id, m); const j = iso(new Date(m.date)); if (!cache.has(j)) cache.set(j, {}); (cache.get(j)[m.lg] ??= []).push(m); (jours[m.lg] ??= new Set()).add(j); }
    for (const e of [m.h.id, m.a.id]) (parcours.get(e) || parcours.set(e, []).get(e)).push(m);
  }
}
/* ---------- classements ---------- */
const tables = {};                // ligue → [{ rg, id, n, j, v, nu, d, bp, bc, pts, z }]
function lireClassements() {
  for (const [l, t] of Object.entries(CLASSEMENTS)) tables[l] = Object.assign(t.split('\n').map((x, i) => { const c = x.split('|'); const [id, j, v, nu, d, bp, bc, pts] = c.map(Number); return { rg: i + 1, id, j, v, nu, d, bp, bc, pts, z: c[8] }; }), { quand: 0 });
}
async function chargerClassement(l) {
  if (!direct || Date.now() - (tables[l]?.quand || 0) < 3e5) return;
  const g = (await json('https://site.api.espn.com/apis/v2/sports/soccer/' + l + '/standings')).children?.[0]?.standings?.entries || [];
  if (!g.length) return;
  tables[l] = Object.assign(g.map(e => { const s = n => +(e.stats?.find(x => x.name === n)?.value ?? 0); return { rg: s('rank'), id: +e.team.id, n: e.team.shortDisplayName || e.team.displayName, j: s('gamesPlayed'), v: s('wins'), nu: s('ties'), d: s('losses'), bp: s('pointsFor'), bc: s('pointsAgainst'), pts: s('points'), z: e.note?.description || '' }; }).sort((a, b) => a.rg - b.rg), { quand: Date.now() });
}
const ligueDe = id => CHAMPS.find(l => TEAMS[l.k][id])?.k;
const place = id => tables[ligueDe(id)]?.find(x => x.id === id);
const rangDe = id => { const p = place(id); return p ? (p.rg === 1 ? '1er' : p.rg + 'e') : ''; };
/* Zones : libellé français et couleur */
const ZONES = [[/^championship playoffs/i, 'Play-offs champion', '#2f6bff'], [/^european playoffs/i, 'Play-offs Europe', '#7b74e8'], [/^relegation playoff/i, 'Play-out', '#d8783a'], [/^promotion playoff/i, 'Play-offs de promotion', '#7b74e8'], [/^promotion/i, 'Montée', '#0c9b6c'], [/^relegat/i, 'Relégation', '#d2405a'], [/^champions league qual/i, 'Qualif. Champions League', '#7aa2ff'], [/^champions league/i, 'Champions League', '#2f6bff'], [/^europa league qual/i, 'Qualif. Europa League', '#5fc4a0'], [/^europa league/i, 'Europa League', '#0c9b6c'], [/^conference league qual/i, 'Qualif. Conference League', '#7b74e8'], [/^conference/i, 'Conference League', '#7b74e8'], [/round of 16/i, 'Huitièmes', '#2f6bff'], [/unseeded/i, 'Barrages, non tête de série', '#7b74e8'], [/seeded/i, 'Barrages, tête de série', '#0c9b6c'], [/eliminated/i, 'Éliminé', '#d2405a']];
const zone = d => ZONES.find(z => z[0].test(d || ''));
/* Championnat sans favori : classement et matchs du mois passé, de ce mois et du suivant, à l'ouverture */
const suivis = new Map();         // ligue → [heure, chargé]
async function suivre(l) {
  if (!direct || !CHAMPS.some(x => x.k === l) || Date.now() - (suivis.get(l)?.[0] || 0) < 3e5) return false;
  suivis.set(l, [Date.now(), suivis.get(l)?.[1]]);
  await Promise.allSettled([chargerClassement(l), ...[-1, 0, 1].map(n => chargerMois(l, mois(n)))]); suivis.get(l)[1] = true; return true;
}
/* ---------- compositions ---------- */
function lireCompos() {
  let e;
  for (const l of COMPOS.trim().split('\n')) {
    const c = l.split('|');
    if (c[0] === 'C') { const m = parId.get(c[1]); e = { f: c[3], j: [] }; (m.comp ??= {})[m.h.id === +c[2] ? 'h' : 'a'] = e; }
    else e.j.push({ no: c[0], n: c[1], p: c[2], tit: c[2] !== 'SUB' });
  }
}
function composESPN(m, rosters) {
  const r = {};
  for (const t of rosters || []) if (t.roster?.length) r[t.homeAway === 'home' ? 'h' : 'a'] = { f: t.formation || '', c: t.team?.color, c2: t.team?.alternateColor, j: t.roster.map(x => ({ no: x.jersey || '', n: x.athlete?.shortName || x.athlete?.displayName || '', p: x.position?.abbreviation || '', tit: !!x.starter })) };
  if (r.h?.j.some(x => x.tit) && r.a?.j.some(x => x.tit)) m.comp = r;
}
const cle = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z .'-]/g, '');
const memes = (a, b) => { if (!a || !b) return false; a = cle(a); b = cle(b); if (a === b) return true; const x = a.split(/[ .]+/), y = b.split(/[ .]+/); return x.at(-1) === y.at(-1) && (x.length < 2 || y.length < 2 || x[0][0] === y[0][0]); };
const RANG = p => p === 'G' ? 0 : /^(CD|SW)/.test(p) ? 1 : /^(LB|RB|LWB|RWB)/.test(p) ? 1.2 : /^DM/.test(p) ? 2 : /^(CM|LM|RM)/.test(p) ? 3 : /^AM/.test(p) ? 4 : /^(CF|LF|RF|LW|RW|ST)/.test(p) ? 5 : 5.5;
const COTE = p => /^L/.test(p) ? -2 : /^R/.test(p) ? 2 : /-L$/.test(p) ? -1 : /-R$/.test(p) ? 1 : 0;
/* Range les onze titulaires en lignes, du gardien à l'attaque */
function lignesDe(e) {
  const o = e.j.filter(x => x.tit).sort((a, b) => RANG(a.p) - RANG(b.p)), n = (e.f.match(/\d+/g) || []).map(Number), L = [];
  if (n.reduce((a, b) => a + b, 0) === o.length - 1 && o.length === 11) { let i = 1; L.push(o.slice(0, 1)); for (const k of n) { L.push(o.slice(i, i + k)); i += k; } }
  else for (const x of o) { const r = Math.floor(RANG(x.p)); if (L.at(-1)?.r === r) L.at(-1).push(x); else { const t = [x]; t.r = r; L.push(t); } }
  return L.map(l => [...l].sort((a, b) => COTE(a.p) - COTE(b.p)));
}
const rvb = h => [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));
const loin = (a, b) => Math.hypot(...rvb(a).map((x, i) => x - rvb(b)[i])), clair = h => rvb(h)[0] * .3 + rvb(h)[1] * .59 + rvb(h)[2] * .11 > 150;
function tenue(id, e) { if (MAILLOTS[id]) return MAILLOTS[id].split(','); const c = /^[0-9a-f]{6}$/i.test(e?.c || '') ? e.c : '5b6b95'; return [c, 'ffffff', 'u', clair(c) ? '16161a' : 'ffffff']; }
function lireDetails() {
  let m;
  for (const l of DETAILS.trim().split('\n')) {
    const c = l.split('|');
    if (c[0] === 'D') { m = parId.get(c[1]); m.st = [c[2], c[3]].map(x => x.split(',').map(Number)); m.ev = []; }
    else m.ev.push({ t: c[0], mn: c[1], eq: +c[2], j: c[3], x: c[4] });
  }
}
/* Tous les matchs connus d'une équipe : son parcours, complété par les journées déjà chargées */
function matchsEquipe(id) {
  const r = new Map((parcours.get(id) || []).map(m => [m.id, parId.get(m.id) || m]));
  for (const o of cache.values()) for (const [k, l] of Object.entries(o)) if (k.includes('.')) for (const m of l) if (m.h.id === id || m.a.id === id) r.set(m.id, parId.get(m.id) || m);
  return [...r.values()].sort((a, b) => a.date.localeCompare(b.date));
}
const fini = m => m.etat === 'post' || (m.etat === 'pre' && Date.now() - new Date(m.date) > 3 * 36e5);
const passes = id => matchsEquipe(id).filter(m => m.etat === 'post').reverse();
const avenir = id => matchsEquipe(id).filter(m => !fini(m));
const ecart = m => Math.round((jour(iso(new Date(m.date))) - jour(vrai())) / 864e5);
const jmoins = m => m.etat === 'in' ? 'Direct' : ecart(m) === 0 ? 'Auj.' : 'J-' + ecart(m);
const ilya = m => { const n = -ecart(m); return n <= 0 ? 'aujourd’hui' : n === 1 ? 'hier' : n < 14 ? `il y a ${n} jours` : `il y a ${Math.round(n / 7)} semaines`; };
const hh = m => m.flou ? 'heure à confirmer' : heure(m).replace(':', ' h ');
const adv = (m, id) => m.h.id === id ? m.a : m.h;
const dcourt = m => fmt(new Date(m.date), { day: 'numeric', month: 'short' });
const dlong = m => maj1(fmt(new Date(m.date), { weekday: 'long', day: 'numeric', month: 'long' }));
function resultat(m, id) {
  const [p, c] = m.h.id === id ? [m.h, m.a] : [m.a, m.h];
  return p.s > c.s || p.g ? 'V' : p.s < c.s || c.g ? 'D' : 'N';
}
/* Favoris rangés par date du prochain match, le plus proche d'abord */
const favsTries = () => favIds().map(id => [id, avenir(id)[0]?.date || '9']).sort((a, b) => a[1].localeCompare(b[1])).map(([id]) => id);
const COURT = { 131235: 'RAAL', 119: 'Verona', 90154891: 'Rochefort' };
/* Couleur du club, sauf si elle est trop blanche ou trop noire pour teinter un fond */
const teinte = id => { const [a, b] = tenue(id), ok = h => { const l = rvb(h)[0] * .3 + rvb(h)[1] * .59 + rvb(h)[2] * .11; const [r, v, bl] = rvb(h); return l > 40 && l < 238 && !(r > 170 && v > 140 && bl < 130); }; return ok(a) ? a : ok(b) ? b : '4f7fd6'; };
function matchsDe(l) {
  const o = cache.get(sel) || {}; let r = l.src.flatMap(s => o[s] || []);
  if (l.k === 'coupes' && !prefs.europe && filtre !== 'coupes') r = r.filter(m => favIds().some(i => i === m.h.id || i === m.a.id));
  const f = favIds(), p = m => (f.includes(m.h.id) || f.includes(m.a.id) ? 0 : 1);
  return r.sort((a, b) => (b.etat === 'in') - (a.etat === 'in') || p(a) - p(b) || a.date.localeCompare(b.date));
}
const aMatch = j => LIGUES.some(l => (filtre === 'tout' || filtre === l.k) && l.src.some(s => jours[s]?.has(j)));
/* ---------- coupes nationales, tour par tour ---------- */
/* Fin de chaque tour (calendrier ESPN et Pro League 2026-27) */
const TOURS = { 'ita.coppa_italia': [['2026-08-10', 'Tour préliminaire'], ['2026-08-18', 'Premier tour'], ['2026-10-31', 'Deuxième tour'], ['2027-01-31', 'Huitièmes de finale'], ['2027-02-12', 'Quarts de finale'], ['2027-04-23', 'Demi-finales'], ['9', 'Finale']], 'bel.cup': [['2026-10-10', 'Tours préliminaires'], ['2026-10-31', 'Seizièmes de finale'], ['2026-12-31', 'Huitièmes de finale'], ['2027-02-12', 'Quarts de finale'], ['2027-04-30', 'Demi-finales'], ['9', 'Finale']] };
const tour = m => TOURS[m.lg]?.find(t => m.date.slice(0, 10) <= t[0])?.[1] || COMPET[m.lg];
const estCoupe = k => k === 'ita.cup' || k === 'bel.cup';
/* Les tours en cours ou à venir d'abord, puis les tours joués, du plus récent au plus ancien */
function toursDe(k) {
  const src = LIGUES.find(l => l.k === k).src, T = new Map();
  for (const m of new Map([...cache.values()].flatMap(o => src.flatMap(s => o[s] || [])).map(m => [m.id, parId.get(m.id) || m])).values()) (T.get(tour(m)) || T.set(tour(m), []).get(tour(m))).push(m);
  const R = [...T].map(([n, M]) => { const t = M.map(m => m.date).sort(); return { n, lg: M[0].lg, M: M.sort((a, b) => (b.etat === 'in') - (a.etat === 'in') || fini(a) - fini(b) || (fini(a) ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date))), d: t[0], ouvert: M.some(m => !fini(m)) }; });
  return R.sort((a, b) => b.ouvert - a.ouvert || (a.ouvert ? a.d.localeCompare(b.d) : b.d.localeCompare(a.d)));
}
const enDirect = () => [...new Map([vrai(), plus(vrai(), -1)].flatMap(j => Object.entries(cache.get(j) || {}).filter(([k]) => k.includes('.')).flatMap(([, l]) => l)).filter(m => m.etat === 'in').map(m => [m.id, m])).values()];
/* En direct : matchs passés et à venir de chaque favori */
async function completerFavs(L = favIds()) {
  await Promise.allSettled(L.map(async id => {
    const u = API + 'all/teams/' + id + '/schedule', r = await Promise.allSettled([json(u), json(u + '?fixture=true')]);
    const ev = r.filter(x => x.status === 'fulfilled').flatMap(x => x.value.events || []);
    if (!ev.length) return;
    parcours.set(id, ev.filter(e => COMPET[e.league?.slug]).map(e => {
      const v = parId.get(String(e.id)); if (v && !v.court && !v.fige) return v;
      const m = depuisESPN(e, e.league.slug); m.court = true; m.flou = e.timeValid === false; return m;
    }));
    const d = passes(id)[0]; if (d?.court) await charger(iso(new Date(d.date))).catch(() => {});
  }));
}
function lireTirs() {
  for (const l of TIRS.trim().split('\n')) {
    const [id, t] = l.split('|'), m = parId.get(id); if (!m) continue;
    for (const x of t.split(';')) { const [mn, eq, a, b, c, g] = x.split(','), e = m.ev.find(e => 'GPO'.includes(e.t) && e.mn === mn && e.eq === +eq); if (e) e.tir = [+a, +b, +c, g]; }
  }
}
lireInstantane(); lireParcours(); lireDetails(); lireCompos(); lireClassements(); lireTirs();

/* ---------- onze probables : liste tenue par le robot (robot/onze.mjs), même calcul dans tous les championnats ---------- */
let onze = {}, fiab = {}, ditOnze = '', surOnze = () => {};
async function chargerOnze() {
  if (document.hidden) return; try { const r = await fetch('https://raw.githubusercontent.com/Santo-dev/novanta/onze/onze.json'); if (!r.ok) return; const d = await r.json(); if (d.maj === ditOnze) return; ditOnze = d.maj; onze = d.m || {}; fiab = d.fiab || {}; surOnze(); } catch { }
}
chargerOnze(); setInterval(chargerOnze, 6e5); document.addEventListener('visibilitychange', () => { if (!document.hidden) chargerOnze(); });
const probable = m => m.etat === 'pre' && !(m.comp?.h && m.comp?.a) ? onze[m.id] : null;
/* La feuille de match : la vraie si elle est connue, sinon le onze probable */
const feuille = m => { const o = probable(m), c = x => ({ f: x.f, j: x.j.map(([no, n, p, id]) => ({ no, n, p, id, tit: true })) }); return o ? { h: c(o.h), a: c(o.a) } : m.comp; };

/* ---------- résumés vidéo : liste tenue par le robot (robot/videos.mjs), relue toutes les 10 minutes ---------- */
let videos = {}, surVideos = () => {};
async function chargerVideos() {
  if (document.hidden) return; try { const r = await fetch('https://raw.githubusercontent.com/Santo-dev/novanta/videos/videos.json'); if (!r.ok) return; const v = (await r.json()).v || {}; if (Object.keys(v).length === Object.keys(videos).length && Object.keys(v).every(k => videos[k]?.[0] === v[k][0])) return; videos = v; surVideos(); } catch { }
}
chargerVideos(); setInterval(chargerVideos, 6e5); document.addEventListener('visibilitychange', () => { if (!document.hidden) chargerVideos(); });
