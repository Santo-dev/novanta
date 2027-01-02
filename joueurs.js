/* Joueurs, stats de match détaillées et questions sur un club. Tout vient d'ESPN ; ce que l'app calcule elle-même est signalé à l'écran. */
const SAISON = (d => d.getMonth() >= 6 ? d.getFullYear() : d.getFullYear() - 1)(new Date());
const COEUR = l => `https://sports.core.api.espn.com/v2/sports/soccer/leagues/${l}/seasons/${SAISON}/types/1/`;
const POSTES = { G: 'Gardien', D: 'Défenseur', M: 'Milieu', F: 'Attaquant' };
/* clé → [au classement, à la pièce, rang (« 3e buteur »)] */
const MESURES = { but: ['Buts', 'buts', 'buteur'], pas: ['Passes déc.', 'passes déc.', 'passeur'], cad: ['Tirs cadrés', 'tirs cadrés', 'pour les tirs cadrés'], tir: ['Tirs', 'tirs', 'pour les tirs'], sub: ['Fautes subies', 'fautes subies', 'pour les fautes subies'], arr: ['Arrêts', 'arrêts', 'pour les arrêts'], jau: ['Jaunes', 'cartons jaunes', 'pour les jaunes'] };
const ESPN_J = { appearances: 'mat', subIns: 'ent', totalGoals: 'but', goalAssists: 'pas', totalShots: 'tir', shotsOnTarget: 'cad', foulsCommitted: 'fau', foulsSuffered: 'sub', offsides: 'hj', yellowCards: 'jau', redCards: 'rou', saves: 'arr', goalsConceded: 'enc', ownGoals: 'csc' };

/* ---------- effectifs : un appel par club, gardés six heures sur l'appareil ---------- */
const joueurs = new Map(), clubsLus = new Map(), enCours = new Map();
const aplatir = L => Object.fromEntries(L.filter(s => ESPN_J[s.name]).map(s => [ESPN_J[s.name], +s.value || 0]));
const ranger1 = j => { joueurs.set(j.id, j); return j; };
try { const g = JSON.parse(localStorage.getItem('novanta-joueurs') || '{}'); for (const [eq, [t, L]] of Object.entries(g)) if (Date.now() - t < 216e5) { clubsLus.set(+eq, t); L.forEach(ranger1); } } catch {}
let tGarde = 0;
const garderJoueurs = () => { clearTimeout(tGarde); tGarde = setTimeout(() => { const o = {}; for (const [eq, t] of clubsLus) o[eq] = [t, [...joueurs.values()].filter(j => j.eq === eq)]; try { localStorage.setItem('novanta-joueurs', JSON.stringify(o)); } catch {} }, 1500); };
function effectif(eq, lg = ligueDe(eq)) {
  if (Date.now() - (clubsLus.get(eq) || 0) < 216e5) return Promise.resolve();
  if (enCours.has(eq)) return enCours.get(eq);
  const p = json(API + lg + '/teams/' + eq + '/roster').then(r => {
    for (const a of r.athletes || []) ranger1({ id: +a.id, eq, lg, n: a.shortName || a.displayName, nn: a.displayName, nom: a.lastName || a.displayName, no: a.jersey || '', p: a.position?.abbreviation || '', age: a.age, t: a.height ? Math.round(a.height * 2.54) : 0, dr: a.flag?.href || '', s: aplatir((a.statistics?.splits?.categories || []).flatMap(c => c.stats)) });
    clubsLus.set(eq, Date.now()); garderJoueurs();
  }).finally(() => enCours.delete(eq));
  enCours.set(eq, p); return p;
}
const clubsDe = l => l === 'favoris' ? favIds() : Object.keys(TEAMS[l]).map(Number);
const complet = l => clubsDe(l).every(e => clubsLus.has(e));
/* Cinq clubs à la fois ; pas() est appelé au fil de l'eau */
async function chargerLigue(l, pas) {
  const L = clubsDe(l).filter(e => !clubsLus.has(e)); let rates = 0;
  await Promise.all(Array.from({ length: 5 }, async () => { for (let e; (e = L.shift());) { try { await effectif(e); } catch { rates++; } pas?.(); } }));
  return rates;
}
const joueursDe = l => { const E = new Set(clubsDe(l)); return [...joueurs.values()].filter(j => E.has(j.eq)); };
const classerJ = (L, k) => L.filter(j => j.s[k] > 0).sort((a, b) => b.s[k] - a.s[k] || a.s.mat - b.s.mat || a.nn.localeCompare(b.nn));
const rangJ = (j, k) => j.s[k] > 0 && complet(j.lg) ? 1 + joueursDe(j.lg).filter(x => x.s[k] > j.s[k]).length : 0;
/* Part des joueurs du même poste qui font moins bien, par match joué */
function niveau(j, k) {
  const L = joueursDe(j.lg), max = Math.max(...L.map(x => x.s.mat || 0)), P = L.filter(x => x.p === j.p && x.s.mat >= max / 3), v = j.s[k] / (j.s.mat || 1); if (!P.length || !(j.s.mat >= max / 3)) return null;
  return Math.round(P.filter(x => x.s[k] / x.s.mat < v).length / P.length * 100);
}
/* Détail de la saison d'un joueur : minutes, passes, tacles, duels… (plus riche en Serie A) */
const details = new Map();
async function detailJ(j) {
  if (details.has(j.id)) return details.get(j.id);
  const r = await json(COEUR(j.lg) + 'athletes/' + j.id + '/statistics'), o = {}; for (const c of r.splits?.categories || []) for (const s of c.stats) o[s.name] = +s.value || 0;
  const d = { min: o.minutes, tit: o.starts, pr: o.accuratePasses, pt: o.totalPasses, tac: o.effectiveTackles, tat: o.totalTackles, int: o.interceptions, deg: o.totalClearance, dg: o.duelsWon, dt: o.duels, tou: o.touches, sur: o.touchesInOppBox, occ: o.bigChanceCreated, rat: o.bigChanceMissed, cle: o.shotAssists, por: o.progressiveCarries, rec: o.recoveries, cs: o.cleanSheet };
  details.set(j.id, d); return d;
}
const journaux = new Map();
async function journalJ(j) {
  if (journaux.has(j.id)) return journaux.get(j.id);
  const g = await json(`https://site.web.api.espn.com/apis/common/v3/sports/soccer/${j.lg}/athletes/${j.id}/gamelog`), L = [], N = (g.names || []).map(n => ESPN_J[n]);
  for (const e of (g.seasonTypes || []).flatMap(t => t.categories || []).flatMap(c => c.events || [])) { const m = g.events?.[e.eventId]; if (m) L.push({ id: String(e.eventId), d: m.gameDate, o: +m.opponent?.id, on: m.opponent?.displayName, dom: +m.homeTeamId === +m.team?.id, h: m.homeTeamScore, a: m.awayTeamScore, r: { W: 'V', L: 'D' }[m.gameResult] || 'N', s: Object.fromEntries(e.stats.map((v, i) => [N[i], +v || 0])) }); }
  L.sort((a, b) => new Date(b.d) - new Date(a.d)); journaux.set(j.id, L); return L;
}

/* ---------- match : actions, stats d'équipe et joueurs, tirés de la fiche ESPN ---------- */
const TYPES = { goal: 'but', 'penalty---scored': 'but', 'shot-on-target': 'cadre', 'shot-off-target': 'rate', 'shot-blocked': 'contre', 'shot-hit-woodwork': 'poteau', 'penalty---saved': 'cadre', 'penalty---missed': 'rate', 'corner-awarded': 'corner' };
const GENRE = { but: 'But', cadre: 'Tir cadré', rate: 'Tir non cadré', contre: 'Tir contré', poteau: 'Poteau' };
function enrichir(m, fi) {
  const T = fi.boxscore?.teams || [], st = id => { const t = T.find(x => +x.team?.id === id); return t && Object.fromEntries((t.statistics || []).map(s => [s.name, parseFloat(s.displayValue)])); }, h = st(m.h.id), a = st(m.a.id);
  if (h?.totalShots >= 0 && a?.totalShots >= 0) m.tous = [h, a];
  const noms = new Map([m.h, m.a].map(c => [T.find(x => +x.team?.id === c.id)?.team?.displayName, c.id])), A = [];
  for (const c of fi.commentary || []) {
    const p = c.play, t = p?.type?.type || '', g = TYPES[t] || (/^goal|penalty-.*scored/.test(t) ? 'but' : ''); if (!g || p.shootout || p.period?.number > 4) continue;
    A.push({ g, mn: p.clock?.displayValue || '', eq: noms.get(p.team?.displayName), j: p.participants?.[0]?.athlete?.displayName || '', x: p.fieldPositionX, y: p.fieldPositionY, tete: /header/.test(p.text || '') });
  }
  m.actions = A.filter(x => x.eq); m.carte = m.actions.some(x => x.g !== 'but' && x.g !== 'corner' && x.x);
  m.gens = (fi.rosters || []).flatMap(t => (t.roster || []).filter(p => p.starter || p.subbedIn).map(p => ({ id: +p.athlete?.id, eq: +t.team?.id, n: p.athlete?.shortName || p.athlete?.displayName, no: p.jersey, s: aplatir(p.stats || []) })));
  const s = lireSerie(m, fi); if (s) m.serie = s;
}
/* Derniers duels entre les deux clubs, du plus récent au plus ancien */
function lireSerie(m, fi) {
  const s = fi.seasonseries?.[0]; if (!s) return null;
  return (s.events || []).filter(e => String(e.id) !== m.id && e.status === 'post').map(e => { const D = e.competitors.find(c => c.homeAway === 'home'), X = e.competitors.find(c => c.homeAway === 'away'); return { d: e.date, h: +D.team.id, a: +X.team.id, hs: +D.score, as: +X.score }; }).sort((a, b) => b.d.localeCompare(a.d));
}
const note = s => 4 * (s.but || 0) + 3 * (s.pas || 0) + (s.cad || 0) + .4 * (s.tir || 0) + .8 * (s.arr || 0) + .25 * (s.sub || 0) - 3 * (s.csc || 0) - (s.jau || 0) - 4 * (s.rou || 0);
const faits = (s, max = 3) => [['but', 'but', 'buts'], ['pas', 'passe déc.', 'passes déc.'], ['arr', 'arrêt', 'arrêts'], ['cad', 'tir cadré', 'tirs cadrés'], ['tir', 'tir', 'tirs'], ['sub', 'faute subie', 'fautes subies']].filter(([k]) => s[k] > 0 && !(k === 'tir' && s.cad === s.tir)).slice(0, max).map(([k, u, p]) => `${s[k]} ${s[k] > 1 ? p : u}`).join(', ');
const enVue = m => (m.gens || []).filter(p => note(p.s) > 1.5).sort((a, b) => note(b.s) - note(a.s)).slice(0, 5);

/* Le match en bref : des phrases tirées des chiffres, jamais inventées */
function enBref(m, court) {
  if (m.etat === 'pre') return []; const F = [], G = [...buts(m)].sort((a, b) => rang(a) - rang(b)), H = court(m.h), A = court(m.a), [h, a] = m.tous || [], fin = m.etat === 'post';
  if (fin && G.length && G.length === m.h.s + m.a.s) {
    let x = 0, y = 0, pire = 0, mieux = 0; for (const g of G) { g.eq === m.h.id ? x++ : y++; pire = Math.min(pire, x - y); mieux = Math.max(mieux, x - y); } const d = x - y, l = G.at(-1), av = d - (l.eq === m.h.id ? 1 : -1);
    if (rang(l) >= 80 && Math.sign(av) !== Math.sign(d)) F.push([l.mn, `${l.j || 'Le dernier but'} ${d ? 'fait basculer' : 'arrache'} le match`]);
    if (d >= 0 && pire < 0 || d <= 0 && mieux > 0) { const e = d > 0 || !d && pire < 0 && -pire >= mieux ? H : A, r = e === H ? -pire : mieux; if (r) F.push([s1(r, 'but'), d ? `de retard, et ${e} l’emporte quand même` : `de retard, remonté par ${e}`]); }
  }
  if (h && a) {
    const T = [[H, h, m.h.s], [A, a, m.a.s]], ef = T.filter(t => t[1].totalShots >= 12 && t[2] === 0)[0] || T.filter(t => t[2] >= 2 && t[1].totalShots / t[2] <= 5).sort((p, q) => p[1].totalShots / p[2] - q[1].totalShots / q[2])[0];
    if (ef) F.push([ef[1].totalShots, `tirs pour ${ef[0]}, ${ef[2] ? ef[2] + ' buts' : 'aucun but'}`]);
    const po = h.possessionPct >= a.possessionPct ? [H, h.possessionPct, m.h.s - m.a.s] : [A, a.possessionPct, m.a.s - m.h.s]; if (po[1] >= 57) F.push([Math.round(po[1]) + ' %', `du ballon pour ${po[0]}${fin && po[2] <= 0 ? ', sans gagner' : ''}`]);
    const pp = T.map(t => [t[0], t[1].accuratePasses / t[1].totalPasses * 100]).filter(t => t[1] > 0).sort((p, q) => q[1] - p[1])[0]; if (pp?.[1] >= 80 && Math.abs(h.accuratePasses / h.totalPasses - a.accuratePasses / a.totalPasses) >= .04) F.push([Math.round(pp[1]) + ' %', `de passes réussies pour ${pp[0]}`]);
  }
  const gk = (m.gens || []).filter(p => p.s.arr >= 4).sort((p, q) => q.s.arr - p.s.arr)[0]; if (gk) F.push([gk.s.arr, `arrêts de ${gk.n}`]);
  if (m.serie?.length) { let v = 0, n = 0, p = 0; for (const s of m.serie) { const d = (s.hs - s.as) * (s.h === m.h.id ? 1 : -1); d > 0 ? v++ : d < 0 ? p++ : n++; } F.push([`${v}-${n}-${p}`, `victoires, nuls, défaites de ${H} lors des ${m.serie.length} derniers duels`]); }
  return F.slice(0, 6);
}
/* Tirs sur le terrain : domicile attaque vers la droite, extérieur vers la gauche */
const metres = t => Math.round(Math.hypot((100 - t.x) * 1.05, (t.y - 50) * .68));
const placeTir = (m, t) => { const d = t.eq === m.h.id; return [d ? t.x * 1.05 : 105 - t.x * 1.05, d ? 68 - t.y * .68 : t.y * .68]; };
const tirsDe = m => m.actions.filter(t => GENRE[t.g] && t.x);
const direTir = t => `<b>${esc(t.mn)} ${esc(t.j)}</b> ${GENRE[t.g].toLowerCase()}${t.tete ? ' de la tête' : ''}, à ${metres(t)} m du but`;
function carteTirs(m) {
  const L = tirsDe(m), k = L.findLastIndex(t => t.g === 'but'), v = k < 0 ? L.length - 1 : k;
  return `<h3 class="s">Tous les tirs</h3><svg class="tirs" viewBox="-1 -1 107 70" role="img" aria-label="Carte des ${L.length} tirs"><g class="lig"><rect width="105" height="68" rx="1.500"/><path d="M52.500 0V68M0 13.840H16.500V54.160H0M105 13.840H88.500V54.160H105M0 24.840H5.500V43.160H0M105 24.840H99.500V43.160H105"/><circle cx="52.500" cy="34" r="9.150"/></g>${L.map((t, i) => { const [x, y] = placeTir(m, t); return `<circle class="${t.g}${i === v ? ' on' : ''}" data-i="${i}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${t.g === 'but' ? 2.3 : 1.6}" style="--k:var(--c${t.eq === m.h.id ? 1 : 2})"/>`; }).join('')}</svg><p class="dit" aria-live="polite">${direTir(L[v])}</p><p class="leg tl2"><span><i class="but"></i>But</span><span><i class="cadre"></i>Cadré</span><span><i class="rate"></i>Non cadré, contré ou poteau</span></p>`;
}
/* Qui domine : tirs et corners par tranche de cinq minutes */
const POIDS = { but: 4, cadre: 3, poteau: 3, rate: 1.8, contre: 1.3, corner: .8 };
function pression(m, court) {
  const N = 18, P = [Array(N).fill(0), Array(N).fill(0)]; for (const x of m.actions) { const b = parseInt(x.mn), i = Math.min(b <= 45 ? 8 : 17, Math.floor(Math.max(0, b - 1) / 5)); P[x.eq === m.h.id ? 0 : 1][i] += POIDS[x.g] || 0; }
  const max = Math.max(5, ...P.flat()), G = buts(m).map(e => { const b = parseInt(e.mn); return [e.eq === m.h.id, Math.min(b <= 45 ? 45 : 90, b) / 90 * 100]; });
  return `<h3 class="s">Qui domine ?</h3><div class="dom"><b>${esc(court(m.h))}</b><b>${esc(court(m.a))}</b><div>${P[0].map((v, i) => `<i><u style="height:${v / max * 100}%"></u><u style="height:${P[1][i] / max * 100}%"></u></i>`).join('')}${G.map(([d, x]) => `<svg class="bal ${d ? 'h' : 'b'}" style="left:${x}%" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path class="pl" d="m12 7.800 4 2.900-1.500 4.700h-5L8 10.700z"/></svg>`).join('')}</div><small>0'</small><small>45'</small><small>90'</small></div><p class="note">Calculé par l’app d’après les tirs et les corners.</p>`;
}
const STATS = [['Attaque', [['Possession', 'possessionPct', '%'], ['Tirs', 'totalShots'], ['Tirs cadrés', 'shotsOnTarget'], ['Tirs contrés', 'blockedShots'], ['Corners', 'wonCorners'], ['Hors-jeu', 'offsides']]], ['Jeu', [['Passes réussies', 'accuratePasses', 0, 'totalPasses'], ['Centres réussis', 'accurateCrosses', 0, 'totalCrosses'], ['Longs ballons réussis', 'accurateLongBalls', 0, 'totalLongBalls']]], ['Défense', [['Tacles réussis', 'effectiveTackles', 0, 'totalTackles'], ['Interceptions', 'interceptions'], ['Dégagements', 'totalClearance'], ['Arrêts', 'saves'], ['Fautes', 'foulsCommitted'], ['Cartons jaunes', 'yellowCards'], ['Cartons rouges', 'redCards']]]];
/* Barres face à face : [libellé, gauche, droite, texte gauche, texte droite] */
const barres = L => L.map(([n, a, b, ta, tb]) => `<div><span>${ta ?? a}</span><span>${n}</span><span>${tb ?? b}</span><p><i style="width:${a / (a + b || 1) * 100}%"></i><i style="width:${b / (a + b || 1) * 100}%"></i></p></div>`).join('');
function statsMatch(m) {
  const [h, a] = m.tous, pc = (x, k, t) => `${x[k]} <small>${Math.round(x[k] / (x[t] || 1) * 100)} %</small>`;
  return STATS.map(([g, L]) => { const R = L.filter(([, k, , t]) => h[k] >= 0 && a[k] >= 0 && (t ? h[t] > 0 && a[t] > 0 : k === 'redCards' ? h[k] + a[k] : 1)).map(([n, k, u, t]) => { const x = u ? Math.round(h[k]) : h[k]; return u ? [n, x, 100 - x, x + ' %', 100 - x + ' %'] : [n, h[k], a[k], t && pc(h, k, t), t && pc(a, k, t)]; }); return R.length ? `<h3 class="s">${g}</h3><div class="st">${barres(R)}</div>` : ''; }).join('');
}

/* ---------- questions sur un club : calculées sur tous les matchs de championnat de la saison ---------- */
const QUESTIONS = { quand: 'Quand marque-t-il ?', qui: 'Qui fait la différence ?', premier: 'Et s’il marque en premier ?', maison: 'Plus fort à domicile ?', chance: 'Efficace ou chanceux ?' };
/* Championnats où ESPN donne les xG (vérifié le 29 décembre 2026 ; Portugal et Pays-Bas : toujours zéro) */
const AVEC_XG = ['ita.1', 'eng.1', 'esp.1', 'ger.1', 'fra.1'];
const questionsDe = id => Object.entries(QUESTIONS).filter(([k]) => k !== 'chance' || AVEC_XG.includes(ligueDe(id)));
async function chargerSaison(l) { const M = []; for (let d = new Date(SAISON, 7, 1); d <= new Date(); d.setMonth(d.getMonth() + 1)) M.push(iso(d).slice(0, 7).replace('-', '')); await Promise.all(M.map(x => chargerMois(l, x))); }
const saisonDe = id => passes(id).filter(m => m.lg === ligueDe(id) && !/POSTPONED|CANCEL|ABANDON/.test(m.brut || ''));
const xg = new Map();
async function chargerXg(id) { if (xg.has(id)) return; const r = await json(COEUR(ligueDe(id)) + 'teams/' + id + '/statistics'), o = {}; for (const c of r.splits?.categories || []) for (const s of c.stats) o[s.name] = +s.value || 0; xg.set(id, o); }
const s1 = (n, u, p = u + 's') => `${n} ${n > 1 ? p : u}`, vg = (x, n = 2) => x.toFixed(n).replace('.', ','), pts = x => vg(x) + (x >= 2 ? ' points' : ' point');
/* → { t: la réponse, h: le graphique, n: la note } */
function repondre(id, q, nomC) {
  const M = saisonDe(id), moi = m => m.h.id === id ? [m.h.s, m.a.s] : [m.a.s, m.h.s], bilan = L => { const o = { V: 0, N: 0, D: 0 }; L.forEach(m => { const [p, c] = moi(m); o[p > c ? 'V' : p < c ? 'D' : 'N']++; }); return o; };
  const base = `Championnat, ${s1(M.length, 'match joué', 'matchs joués')}.`, pile = (t, o) => { const n = o.V + o.N + o.D || 1; return `<div class="vnd"><b>${t}</b><p>${['V', 'N', 'D'].map(k => o[k] ? `<i class="${k}" style="flex:${o[k]}">${o[k]}</i>` : '').join('')}</p><small>${o.V + o.N + o.D ? pts((o.V * 3 + o.N) / n) + ' par match' : 'Jamais arrivé'}</small></div>`; };
  if (!M.length) return { t: 'Pas encore de match connu cette saison.', h: '', n: '' };
  if (q === 'quand') {
    const T = ['1-15', '16-30', '31-45+', '46-60', '61-75', '76-90+'], P = Array(6).fill(0), C = Array(6).fill(0); for (const m of M) for (const e of buts(m)) { const b = parseInt(e.mn); (e.eq === id ? P : C)[b > 90 ? 5 : Math.floor((Math.max(1, b) - 1) / 15)]++; }
    const n = P.reduce((a, b) => a + b, 0), top = Math.max(...P), E = P.flatMap((v, k) => v === top ? [k] : []), i = E[0], max = Math.max(1, ...P, ...C); if (!n) return { t: `${nomC} n’a pas encore marqué.`, h: '', n: base };
    const Q = ['dans le premier quart d’heure', 'entre la 16e et la 30e', 'juste avant la pause', 'au retour des vestiaires', 'entre la 61e et la 75e', 'dans le dernier quart d’heure'];
    return { t: E.length > 2 ? `Un peu tout le temps : aucun moment ne se détache sur ${s1(n, 'but')}.` : `Surtout ${E.map(k => Q[k]).join(' et ')} : ${s1(top, 'but')}${E.length > 1 ? ' à chaque fois' : ''} sur ${n}.`, h: `<div class="qt">${T.map((t, k) => `<div class="${E.length < 3 && E.includes(k) ? 'top' : ''}"><p><i style="height:${P[k] / max * 100}%"><b>${P[k]}</b></i><i class="c" style="height:${C[k] / max * 100}%"><b>${C[k]}</b></i></p><small>${t}</small></div>`).join('')}</div><p class="leg"><span><i style="--z:var(--bleu)"></i>Marqués</span><span><i style="--z:var(--doux)"></i>Encaissés</span></p>`, n: base };
  }
  if (q === 'maison') {
    const D = bilan(M.filter(m => m.h.id === id)), X = bilan(M.filter(m => m.a.id === id)), p = o => (o.V * 3 + o.N) / (o.V + o.N + o.D || 1), d = p(D) - p(X);
    return { t: Math.abs(d) < .25 ? `Non, ${nomC} fait à peu près pareil partout.` : d > 0 ? `Oui, ${pts(p(D))} par match à domicile contre ${vg(p(X))} à l’extérieur.` : `Non, c’est l’inverse : ${pts(p(X))} par match à l’extérieur contre ${vg(p(D))} à domicile.`, h: pile('À domicile', D) + pile('À l’extérieur', X), n: base };
  }
  if (q === 'premier') {
    const A = [], B = []; for (const m of M) { const g = [...buts(m)].sort((a, b) => rang(a) - rang(b))[0]; if (g) (g.eq === id ? A : B).push(m); } const a = bilan(A), b = bilan(B);
    return { t: A.length ? `Il gagne ${a.V} fois sur ${A.length}. ${B.length ? b.V ? `Mené, il a renversé ${s1(b.V, 'match')} sur ${B.length}.` : 'Mené, il n’a encore jamais gagné.' : ''}` : `${nomC} n’a pas encore ouvert le score.`, h: pile('Il marque en premier', a) + pile('L’adversaire marque en premier', b), n: base };
  }
  if (q === 'chance') {
    const o = xg.get(id); if (!o?.avgExpectedGoals) return { t: 'ESPN ne donne pas encore cette stat.', h: '', n: '' }; const d = o.avgGoals - o.avgExpectedGoals, e = o.avgGoalsConceded - o.avgExpectedGoalsConceded, R = (t, r, x) => `<div><span>${vg(r)}</span><span>${t}</span><span>${vg(x)}</span><p><i style="width:${r / (r + x || 1) * 100}%"></i><i style="width:${x / (r + x || 1) * 100}%"></i></p></div>`;
    return { t: d > .15 ? `Très efficace : ${nomC} marque plus que ses occasions ne le laissent prévoir.` : d < -.15 ? `Il gâche : ${nomC} marque moins que ses occasions ne le laissent prévoir.` : `Ni l’un ni l’autre : ${nomC} marque ce que ses occasions valent.`, h: `<div class="st" style="--c1:var(--bleu);--c2:var(--doux)"><div class="ent"><span>Réel</span><span></span><span>Attendu</span></div>${R('Buts marqués par match', o.avgGoals, o.avgExpectedGoals)}${R('Buts encaissés par match', o.avgGoalsConceded, o.avgExpectedGoalsConceded)}</div>`, n: `« Attendu » : buts qu’une équipe moyenne marquerait avec les mêmes occasions (xG, ESPN).${Math.abs(e) > .15 ? ` En défense, il encaisse ${e < 0 ? 'moins' : 'plus'} que prévu.` : ''}` };
  }
  const L = [...joueurs.values()].filter(j => j.eq === id && j.s.but + j.s.pas > 0).sort((a, b) => b.s.but + b.s.pas - a.s.but - a.s.pas || b.s.but - a.s.but).slice(0, 6); if (!L.length) return { t: 'Les joueurs se chargent.', h: '', n: '' };
  const g = M.reduce((s, m) => s + moi(m)[0], 0), k = L[0];
  return { t: `${k.nn} : impliqué dans ${s1(k.s.but + k.s.pas, 'but')}${g >= k.s.but + k.s.pas ? ` sur ${g}` : ''}.`, L, n: 'Buts et passes décisives en championnat.' };
}

/* ---------- avant-match : ce qu'on sait avant le coup d'envoi. Un bloc sans données complètes disparaît ---------- */
const avants = new Map();         // match → { quand, pret, serie, cinq }
async function chargerAvant(m) {
  if (!direct || m.etat !== 'pre') return; const o = avants.get(m.id) || {}; avants.set(m.id, o);
  if (o.p) return o.p; if (o.pret && Date.now() - o.quand < 6e5) return;
  const C = [m.h.id, m.a.id].filter(ligueDe);
  return o.p = Promise.allSettled([
    m.lg !== 'bel.cup' && json(API + m.lg + '/summary?event=' + m.id).then(fi => {
      o.serie = lireSerie(m, fi) || [];
      o.cinq = Object.fromEntries((fi.lastFiveGames || []).map(t => [+t.team?.id, (t.events || []).map(e => ({ d: e.gameDate, r: { W: 'V', L: 'D' }[e.gameResult] || 'N' })).sort((a, b) => a.d.localeCompare(b.d)).map(e => e.r)]));
    }),
    ...[...new Set(C.map(ligueDe))].flatMap(l => [chargerClassement(l), chargerSaison(l)]), ...C.map(id => effectif(id)), ...C.filter(id => AVEC_XG.includes(ligueDe(id))).map(chargerXg)
  ]).then(() => { o.quand = Date.now(); o.pret = true; }).finally(() => { o.p = null; });
}
/* Matchs de championnat du club, seulement si on les a tous : sinon une série ou un bilan serait faux */
const saisonComplete = id => { const M = saisonDe(id), p = place(id); return p && p.j > 0 && M.length === p.j ? M : []; };
function avantMatch(m, court, ligne, couleurs, K) {
  const o = avants.get(m.id) || {}, D = [[m.h, 0], [m.a, 1]], R = (M, id) => M.map(x => resultat(x, id)), B = [];
  for (const [c] of D) {
    const M = saisonComplete(c.id), r = R(M, c.id), n = f => { const i = r.findIndex(x => !f(x)); return i < 0 ? r.length : i; }, v = n(x => x === 'V'), inv = n(x => x !== 'D'), sans = n(x => x !== 'V');
    if (v >= 3) B.push([v, `victoires de suite pour ${court(c)} en championnat`]); else if (inv >= 4) B.push([inv, `matchs de championnat sans défaite pour ${court(c)}`]); else if (sans >= 4) B.push([sans, `matchs de championnat sans victoire pour ${court(c)}`]);
    const z = M.filter(x => (x.h.id === c.id ? x.a.s : x.h.s) === 0).length; if (M.length > 5 && z / M.length >= .4) B.push([z, `matchs sans encaisser sur ${M.length} pour ${court(c)}`]);
  }
  const S = o.serie || []; if (S.length > 1) { const r = S.map(s => (s.hs - s.as) * (s.h === m.h.id ? 1 : -1)), g = f => r.filter(f).length; B.push([`${g(x => x > 0)}-${g(x => !x)}-${g(x => x < 0)}`, `victoires, nuls, défaites de ${court(m.h)} lors des ${S.length} derniers duels`]); }
  const F = D.map(([c]) => o.cinq?.[c.id]?.length ? o.cinq[c.id].slice(-5) : R(passes(c.id).slice(0, 5), c.id).reverse()), P = D.map(([c]) => place(c.id)), X = D.map(([c]) => xg.get(c.id)), L = [];
  if (P[0]?.j && P[1]?.j) {
    const [h, a] = P, par = (n, k) => { const x = h[k] / h.j, y = a[k] / a.j; L.push([n, x, y, vg(x, 1), vg(y, 1)]); };
    if (ligueDe(m.h.id) === ligueDe(m.a.id)) L.push(['Points', h.pts, a.pts]); par('Buts marqués par match', 'bp'); par('Buts encaissés par match', 'bc');
    if (X[0]?.avgExpectedGoals > 0 && X[1]?.avgExpectedGoals > 0) L.push(['Buts attendus par match (xG)', X[0].avgExpectedGoals, X[1].avgExpectedGoals, vg(X[0].avgExpectedGoals, 1), vg(X[1].avgExpectedGoals, 1)]);
  }
  const lieux = D.map(([c, i]) => { const M = saisonComplete(c.id).filter(x => (i ? x.a : x.h).id === c.id), q = { V: 0, N: 0, D: 0 }; R(M, c.id).forEach(r => q[r]++); return M.length ? `<div class="vnd"><b>${esc(court(c))} ${i ? 'à l’extérieur' : 'à domicile'}</b><p>${['V', 'N', 'D'].map(k => q[k] ? `<i class="${k}" style="flex:${q[k]}">${q[k]}</i>` : '').join('')}</p><small>${pts((q.V * 3 + q.N) / M.length)} par match</small></div>` : ''; });
  const J = D.map(([c, i]) => [...joueurs.values()].filter(j => j.eq === c.id && j.s.but + j.s.pas > 0).sort((a, b) => b.s.but + b.s.pas - a.s.but - a.s.pas || b.s.but - a.s.but).slice(0, 3).map(j => ligne({ ...j, coul: couleurs[i] }, '', `${faits({ but: j.s.but, pas: j.s.pas })} en ${s1(j.s.mat, 'match')}${absent(m, i, j) ? `<b class="hors">${absent(m, i, j)}</b>` : ''}`)).join(''));
  const pas = { V: 'Victoire', N: 'Nul', D: 'Défaite' }, O = probable(m);
  const h = (B.length ? `<div class="brefs">${B.map(([v, t]) => `<p><b>${v}</b><span>${esc(t)}</span></p>`).join('')}</div>` : '') +
    blocOnze(m, court, K) + (F[0].length && F[1].length ? `<h3 class="s">Leur forme</h3><div class="fm">${D.map(([c, i]) => `<div><b>${esc(court(c))}</b><span class="forme">${F[i].map(r => `<i class="r ${r}" title="${pas[r]}">${r}</i>`).join('')}</span></div>`).join('')}</div><p class="note">Cinq derniers matchs, le plus récent à droite.</p>` : '') +
    (L.length ? `<h3 class="s">En championnat</h3><div class="st">${barres(L)}</div>` : '') + (lieux[0] && lieux[1] ? lieux.join('') : '') +
    (J[0] && J[1] ? `<h3 class="s">Les plus décisifs</h3><ul class="lj">${J.join('')}</ul><p class="note">Buts et passes décisives en championnat.${O?.q === 'presse' ? '' : ' L’app ne sait pas qui est blessé.'}</p>` : '') +
    (S.length ? `<h3 class="s">Derniers duels</h3><ul class="dl">${S.slice(0, 5).map(s => { const c = id => id === m.h.id ? m.h : m.a, w = s.hs - s.as; return `<li><time>${fmt(new Date(s.d), { day: 'numeric', month: 'short', year: 'numeric' })}</time><span class="${w < 0 ? 'p' : ''}">${esc(court(c(s.h)))}</span><strong>${s.hs}-${s.as}</strong><span class="${w > 0 ? 'p' : ''}">${esc(court(c(s.a)))}</span></li>`; }).join('')}</ul>` : '');
  return h + (direct && !o.pret ? '<p class="note" role="status">Les stats d’avant-match se chargent…</p>' : '');
}
/* ---------- onze probable ---------- */
const sansIni = n => n.replace(/^\S\.\s/, '');
/* Un joueur décisif annoncé absent : suspendu d'après les cartons, ou laissé de côté par le onze probable quand une source de presse y participe */
const absent = (m, i, j) => { const o = probable(m), c = o?.[i ? 'a' : 'h']; if (!c) return ''; return c.sus?.includes(j.id) ? 'Sans doute suspendu' : o.q === 'presse' && !c.j.some(x => x[3] === j.id) && !c.d.some(d => d[3] === j.id) ? 'Pas dans le onze probable' : ''; };
const surOnzeDit = o => fiab[o.lg] ? `${String(fiab[o.lg]).replace('.', ',')} bons titulaires sur 11 en moyenne` : '';
/* Le terrain vu d'en haut, comme en 3D : domicile en bas, extérieur en haut. Anneau en pointillé : poste disputé, avec l'autre nom dessous */
function blocOnze(m, court, K) {
  const o = probable(m); if (!o) return ''; const F = feuille(m);
  const camp = (k, c, t) => { const L = lignesDe(F[k]).map(l => k === 'a' ? [...l].reverse() : l), D = new Map(o[k].d.map(d => [d[2], d[1]])); if (k === 'h') L.reverse();
    return `<div class="cp" style="--m:#${t[0]};--n:#${clair(t[0]) ? '16161a' : 'ffffff'}">${L.map(l => `<p>${l.map(x => `<span class="${D.has(x.id) ? 'di' : ''}"><i>${esc(x.no || '')}</i><b>${esc(sansIni(x.n))}</b>${D.has(x.id) ? `<small>ou ${esc(sansIni(D.get(x.id)))}</small>` : ''}</span>`).join('')}</p>`).join('')}</div>`; };
  const nom = (k, c) => `<div class="eq">${img(c)}<b>${esc(court(c))}</b><small>${esc(F[k].f)}</small></div>`;
  return `<h3 class="s">Onze probable</h3><button class="ter" data-compo aria-label="Voir le onze probable en 3D">${nom('a', m.a)}<div class="pel">${camp('a', m.a, K[1])}${camp('h', m.h, K[0])}</div>${nom('h', m.h)}</button><p class="note">Estimation de l’app${o.src.length ? `, avec ${o.src.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join(' et ')}` : ''}. ${surOnzeDit(o)}${surOnzeDit(o) ? '. ' : ''}Le vrai onze la remplace dès qu’il est connu.</p>`;
}
