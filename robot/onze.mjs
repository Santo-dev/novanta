/* Onze probables des matchs à venir. Lancé par GitHub toutes les deux heures (.github/workflows/onze.yml).
   Presse (Serie A) : TuttoMercatoWeb, qui autorise la reprise en citant la source, et Pazzi di Fanta (flux libres hors usage commercial). Seuls les noms et le système sont repris.
   Ailleurs : estimation d'après les trois derniers onze du club en championnat (8 titulaires trouvés sur 11 en moyenne, mesuré sur 15 matchs de Milan, RAAL et Palermo).
   Résultat : onze.json, sur la branche « onze ». { maj, m: { idDuMatch: { lg, d, q: 'presse' | 'app', src: [[nom, adresse]], h, a } }, bilan, etat }
   Un côté : { f: '3-4-2-1', j: [[numéro, nom, poste, id]], d: [[nom, autre nom]] }. d : postes où les sources ne sont pas d'accord. s1, s2, e : ids donnés par chaque source et par l'estimation, pour le bilan.
   bilan : par source, [titulaires trouvés, onze comparés], une fois le vrai onze connu. */
import fs from 'fs';
import { mots } from './videos.mjs';
const API = 'https://site.api.espn.com/apis/site/v2/sports/soccer/', LIGUES = ['ita.1', 'bel.1', 'ita.2', 'eng.1', 'esp.1', 'ger.1', 'fra.1', 'por.1', 'ned.1', 'fra.2'], H = 36e5;
const TMW = 'https://www.tuttomercatoweb.com', PDF = 'https://www.pazzidifanta.com';
export const net = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ø/gi, 'o').replace(/ł/gi, 'l').replace(/ß/g, 'ss').toLowerCase().replace(/['’`]/g, '').replace(/[^a-z]+/g, ' ').trim();
export const texte = h => h.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<(br|\/p|\/div|\/h\d|\/li)[^>]*>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&nbsp;/g, ' ').replace(/&(rsquo|lsquo|apos);/g, "'").replace(/&amp;/g, '&').replace(/&([aeiouncAEIOUNC])(grave|acute|circ|uml|tilde|cedil|caron);/g, '$1').replace(/&[a-z]+;/gi, ' ');
/* « MONZA (3-4-2-1): Thiam; Kouadio, … » → { club, f, L: [[noms], …], d } */
export function lireLignes(t) {
  const R = [], re = /([A-ZÀ-Ý][A-ZÀ-Ý .'’-]{2,24}?)\s*\(\s*(\d(?:\s*-\s*\d){2,4})\s*\)\s*:?\s*(?=([^()]{60,420}))/g;
  for (const [, club, f, suite] of t.matchAll(re)) {
    const s = suite.split(/\.?\s*(?:Allenatore|All\.|Allen\.|A disp|Ballott|Indisp|Squalif|In dubbio|-{4,})/i)[0].split(/\n\s*\n/)[0].trim().replace(/[.\s]+$/, ''), d = [];
    const L = s.split(';').map(l => l.split(',').map(n => { const [a, ...b] = n.trim().split(/\s*\/\s*/); if (b[0]) d.push([a, b[0]]); return a; }).filter(Boolean));
    const n = L.slice(1).map(l => l.length); if (L.length < 4 || L.length > 6 || L[0].length !== 1 || n.reduce((a, b) => a + b, 0) !== 10 || L.flat().some(x => x.length > 28)) continue;
    /* Le système écrit découpe les lignes, quand il tombe juste : « (4-4-1-1) … ; Jashari, Ramos » */
    const k = f.match(/\d/g).map(Number), plat = L.slice(1).flat(), juste = k.length > 2 && k.reduce((a, b) => a + b, 0) === 10; let i = 0;
    R.push({ club: club.trim(), f: (juste ? k : n).join('-'), L: juste ? [L[0], ...k.map(q => plat.slice(i, i += q))] : L, d });
  }
  return R;
}
const proche = (a, b) => { if (Math.abs(a.length - b.length) > 1 || Math.min(a.length, b.length) < 6) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; const x = a.slice(i), y = b.slice(i); return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1); };
/* Retrouve un joueur de la presse dans l'effectif d'ESPN. Homonymes : l'initiale, puis celui qui joue le plus */
export function trouver(nom, E) {
  const q = net(nom).split(' '), ini = q.length > 1 && q[0].length === 1 ? q[0] : '', w = q.filter(x => x.length > 1), col = w.join(''), C = E.map(j => { const t = net(j.nn).split(' '), tc = t.join(''); return [j, w.every(x => t.includes(x)) ? 3 : tc.endsWith(col) && col.length > 4 ? 2 : t.at(-1) === w.at(-1) || proche(t.at(-1), w.at(-1)) ? 1 : 0, !ini || t[0][0] === ini]; }).filter(c => c[1] && c[2]);
  return C.sort((a, b) => b[1] - a[1] || b[0].mat - a[0].mat)[0]?.[0];
}
const POSTES = { 3: ['CD', 'CM', 'CF'], 4: ['CD', 'DM', 'AM', 'CF'], 5: ['CD', 'DM', 'CM', 'AM', 'CF'] };
/* La presse italienne écrit chaque ligne de droite à gauche ; l'app la dessine de gauche à droite */
export function cote(l, E) {
  const P = ['G', ...POSTES[l.L.length - 1]], ids = new Set(); let vus = 0;
  const j = l.L.flatMap((r, i) => [...r].reverse().map(n => { const e = trouver(n, E.filter(x => !ids.has(x.id))); if (e) { vus++; ids.add(e.id); } return e ? [e.no, e.n, P[i], e.id] : ['', n, P[i], 0]; }));
  return vus < 8 ? null : { f: l.f, j, d: l.d.map(([a, b]) => [a, b].map(n => trouver(n, E)?.n || n)) };
}
const cle = x => x[3] || net(x[1]);
/* Deux sources : on garde la première, et on signale les postes où la seconde donne un autre nom */
export function croiser(a, b) {
  const A = new Set(a.j.map(cle)), B = new Set(b.j.map(cle)), seul = a.j.filter(x => !B.has(cle(x))), autre = b.j.filter(x => !A.has(cle(x)));
  /* On associe chaque nom au concurrent du poste le plus proche */
  return { ...a, d: [...a.d, ...seul.map(x => { autre.sort((p, q) => Math.abs(RANG(p[2]) - RANG(x[2])) - Math.abs(RANG(q[2]) - RANG(x[2]))); return [x[1], autre.shift()?.[1]]; }).filter(p => p[1])], s1: [...A], s2: [...B] };
}
const RANG = p => p === 'G' ? 0 : /^(CD|SW|LB|RB|LWB|RWB)/.test(p) ? 1 : /^DM/.test(p) ? 2 : /^(CM|LM|RM)/.test(p) ? 3 : /^AM/.test(p) ? 4 : 5;
/* Onze estimé : le dernier onze garde sa forme ; les joueurs les moins réguliers laissent leur place aux plus réguliers des trois derniers matchs, au poste le plus proche */
export function estimer(R, E, exclus = []) {
  if (!R.length) return null; const n = new Map(), actif = id => (!E.length || E.some(e => e.id === id)) && !exclus.includes(id); R.forEach((r, k) => r.j.forEach(x => { const v = n.get(x[3]) || [x, 0]; v[1] += k ? 1 : 1.01; n.set(x[3], v); }));
  const C = [...n.values()].filter(v => actif(v[0][3])).sort((a, b) => b[1] - a[1]).map(v => v[0]), S = [...C.filter(x => x[2] === 'G').slice(0, 1), ...C.filter(x => x[2] !== 'G').slice(0, 10)]; if (S.length < 11) return null;
  const ids = new Set(S.map(x => x[3])), deja = new Set(R[0].j.map(x => x[3])), entrent = S.filter(x => !deja.has(x[3]));
  const j = R[0].j.map(x => { if (ids.has(x[3])) return x; entrent.sort((a, b) => Math.abs(RANG(a[2]) - RANG(x[2])) - Math.abs(RANG(b[2]) - RANG(x[2]))); const e = entrent.shift(); return e && [e[0], e[1], x[2], e[3]]; });
  return j.every(Boolean) ? { f: R[0].f, j, d: [] } : null;
}
export const lireOnze = (fi, eq) => { const t = (fi.rosters || []).find(r => +r.team?.id === eq), j = (t?.roster || []).filter(p => p.starter).map(p => [p.jersey || '', p.athlete?.shortName || p.athlete?.displayName || '', p.position?.abbreviation || '', +p.athlete?.id]); return j.length === 11 && { f: t.formation || '', j }; };

async function lancer(sortie) {
  const avant = (() => { try { return JSON.parse(fs.readFileSync(sortie)); } catch { return {}; } })(), M = {}, bilan = avant.bilan || {}, etat = {}, T = Date.now();
  const prendre = async (u, quoi = 'json') => { for (let i = 0; i < 3; i++) { try { const r = await fetch(u, { signal: AbortSignal.timeout(2e4), headers: { 'user-agent': 'Novanta/1.0 (+https://github.com/Santo-dev/novanta)', 'accept-language': 'it,fr' } }); if (r.ok) return await r[quoi](); if (i === 2 || r.status === 403 || r.status === 404) throw Error(r.status); } catch (e) { if (i === 2 || /^40[34]$/.test(e.message)) throw e; } await new Promise(f => setTimeout(f, 2e3 * (i + 1))); } };
  const mois = [...new Set([-32, 0, 5].map(d => new Date(T + d * 864e5).toISOString().slice(0, 7).replace('-', '')))], tous = {}, fiches = new Map(), effectifs = new Map();
  await Promise.all(LIGUES.map(async l => { tous[l] = []; for (const q of mois) try { for (const e of (await prendre(`${API}${l}/scoreboard?limit=200&dates=${q}`)).events || []) { const c = k => e.competitions[0].competitors.find(x => x.homeAway === k).team; tous[l].push({ id: e.id, lg: l, t: Date.parse(e.date), etat: e.status.type.state, nul: /POSTPONED|CANCEL|ABANDON/.test(e.status.type.name), h: c('home'), a: c('away') }); } } catch (e) { etat[l] = 'ESPN : ' + e.message; } tous[l].sort((a, b) => b.t - a.t); }));
  const fiche = m => { if (!fiches.has(m.id)) fiches.set(m.id, prendre(`${API}${m.lg}/summary?event=${m.id}`)); return fiches.get(m.id); };
  const effectif = (l, id) => { if (!effectifs.has(id)) effectifs.set(id, prendre(`${API}${l}/teams/${id}/roster`).then(r => (r.athletes || []).map(a => ({ id: +a.id, n: a.shortName || a.displayName, nn: a.displayName || '', no: a.jersey || '', mat: +((a.statistics?.splits?.categories || []).flatMap(c => c.stats).find(s => s.name === 'appearances')?.value || 0) }))).catch(() => [])); return effectifs.get(id); };
  const estime = async (m, id) => { const D = tous[m.lg].filter(x => x.etat === 'post' && !x.nul && (+x.h.id === id || +x.a.id === id)).slice(0, 3), F = await Promise.all(D.map(fiche)), R = F.map(f => lireOnze(f, id)).filter(Boolean);
    const rouges = (F[0]?.keyEvents || []).filter(e => /red/.test(e.type?.type || '') && +e.team?.id === id).map(e => +e.participants?.[0]?.athlete?.id); return estimer(R, await effectif(m.lg, id), rouges); };
  const pareil = (c, t) => { const s = ' ' + net(c) + ' '; return mots(t).some(w => s.includes(' ' + w + ' ')); };

  /* Le vrai onze est connu : on compte les titulaires trouvés par chaque source, puis le match sort de la liste */
  for (const [id, v] of Object.entries(avant.m || {})) { const m = tous[v.lg]?.find(x => x.id === id); if (!m || m.etat === 'pre') { if (m && T - m.t < 3 * H) M[id] = v; continue; } try { const f = await fiche(m); for (const k of ['h', 'a']) { const vrai = lireOnze(f, +m[k].id), c = v[k]; if (!vrai || !c) continue; const V = vrai.j.map(x => x[3]), noter = (s, L) => { if (!L?.length) return; const b = bilan[s] ||= [0, 0]; b[0] += L.filter(i => V.includes(i)).length; b[1]++; }; noter(v.src[0]?.[0] || 'app', c.j.map(x => x[3])); noter('Pazzi di Fanta', v.src[1] && c.s2); noter('app', v.q === 'presse' && c.e); } } catch (e) { M[id] = v; } }

  const prochains = (l, h) => tous[l].filter(m => m.etat === 'pre' && !m.nul && m.t > T - H / 6 && m.t < T + h * H);
  const A = prochains('ita.1', 120), liens = (h, base) => [...new Set([...h.matchAll(/href="([^"#?]+)"/g)].map(x => new URL(x[1], base).href))].filter(u => u.startsWith(base));
  if (A.length) {
    let L1 = [], u1 = '', P2 = [];
    try { const s = liens(await prendre(TMW + '/probabili-formazioni/', 'text'), TMW).filter(u => /\/probabili-formazioni\/probabili-formazioni-serie-a-[^/]+$/.test(u)).sort((a, b) => b.match(/\d+$/) - a.match(/\d+$/)); if (!s.length) throw Error('page de la journée introuvable'); u1 = s[0]; L1 = lireLignes(texte(await prendre(u1, 'text'))); etat.TuttoMercatoWeb = L1.length + ' onze lus'; } catch (e) { etat.TuttoMercatoWeb = 'erreur : ' + e.message; }
    try { P2 = liens(await prendre(PDF + '/', 'text'), PDF).filter(u => /\/news\/[^/]*probabil[^/]*formazion/.test(u)); } catch (e) { etat['Pazzi di Fanta'] = 'erreur : ' + e.message; }
    /* Une page parle du prochain match de chaque club, jamais du suivant */
    const premier = (m, id) => A.filter(x => +x.h.id === id || +x.a.id === id).sort((x, y) => x.t - y.t)[0] === m;
    let lus = 0; for (const m of A) { if (!premier(m, +m.h.id) || !premier(m, +m.a.id)) { delete M[m.id]; continue; }
      const E = { h: await effectif('ita.1', +m.h.id), a: await effectif('ita.1', +m.a.id) }, prendreL = L => { for (let i = 0; i < L.length - 1; i++) if (pareil(L[i].club, m.h) && pareil(L[i + 1].club, m.a)) return [cote(L[i], E.h), cote(L[i + 1], E.a)]; return []; };
      const un = prendreL(L1), u2 = P2.find(u => { const s = u.split('/').pop().replace(/-/g, ' '); return pareil(s, m.h) && pareil(s, m.a); }) || avant.m?.[m.id]?.src.find(s => s[0] === 'Pazzi di Fanta')?.[1]; let de = [];
      if (u2 && m.t < T + 60 * H) try { de = prendreL(lireLignes(texte(await prendre(u2, 'text')))); if (de[0] && de[1]) lus++; await new Promise(f => setTimeout(f, 800)); } catch { }
      const ok = L => L[0] && L[1], src = [ok(un) && ['TuttoMercatoWeb', u1], ok(de) && ['Pazzi di Fanta', u2]].filter(Boolean); if (!src.length) continue;
      const S = ok(un) && ok(de) ? [croiser(un[0], de[0]), croiser(un[1], de[1])] : ok(un) ? un : de; M[m.id] = { lg: m.lg, d: m.t, q: 'presse', src, h: S[0], a: S[1] };
      if (m.t < T + 48 * H) for (const k of ['h', 'a']) try { const e = await estime(m, +m[k].id); if (e) M[m.id][k].e = e.j.map(x => x[3]); } catch { }
    }
    etat['Pazzi di Fanta'] ||= lus + ' matchs lus'; etat.presse = A.filter(m => M[m.id]).length + ' matchs sur ' + A.length;
  }
  for (const l of LIGUES) for (const m of prochains(l, 48)) { if (M[m.id]?.q === 'presse' || M[m.id] && M[m.id].vu > T - 20 * H) continue; try { const [h, a] = await Promise.all([estime(m, +m.h.id), estime(m, +m.a.id)]); if (h && a) M[m.id] = { lg: l, d: m.t, q: 'app', vu: T, src: [], h, a }; } catch { } }
  etat.estimes = Object.values(M).filter(v => v.q === 'app').length; console.log(etat, bilan); for (const v of Object.values(M)) if (v.q === 'presse') console.log(v.h.f, v.h.j.map(x => x[1]).join(', '), '|', v.a.f, v.a.j.map(x => x[1]).join(', '), '| doutes', JSON.stringify([...v.h.d, ...v.a.d]), '| sans numéro', [...v.h.j, ...v.a.j].filter(x => !x[3]).map(x => x[1]).join(', '));
  if (Object.keys(tous).every(l => !tous[l].length)) return console.log('ESPN muet : rien ne change');
  if (JSON.stringify([M, bilan, etat]) === JSON.stringify([avant.m, avant.bilan, avant.etat])) return console.log('Rien de nouveau'); fs.writeFileSync(sortie, JSON.stringify({ maj: new Date().toISOString(), m: M, bilan, etat }));
}
if (/onze\.mjs$/.test(process.argv[1] || '') && process.argv[2]) await lancer(process.argv[2]);
