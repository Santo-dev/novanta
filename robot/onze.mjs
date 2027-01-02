/* Onze probables des matchs à venir, dans tous les championnats de l'app et les coupes d'Europe. Lancé par GitHub toutes les deux heures (.github/workflows/onze.yml).
   Une seule méthode partout : le calcul d'estimation.mjs, sur les feuilles de match de la saison (histoire.mjs).
   Un championnat peut y ajouter une source, à condition qu'elle autorise la reprise dans une app publiée. Aujourd'hui : TuttoMercatoWeb en Serie A (« è ammessa la riproduzione […] purché siano chiaramente indicati la provenienza », tuttomercatoweb.com/copyright). Seuls les noms servent ; le calcul pèse les deux.
   Résultat : onze.json, sur la branche « onze ». { maj, m: { idDuMatch: { lg, d, q: 'presse' | 'app', src: [[nom, adresse]], h, a } }, fiab: { championnat: titulaires trouvés sur 11 }, bilan, etat }
   Un côté : { f: '3-4-2-1', j: [[numéro, nom, poste, id, chance]], d: [[nom, autre nom, id, autre id]], sus: [ids suspendus], e: onze du calcul seul, p: noms de la presse seule }
   bilan : par championnat, { app | presse | mixte: [titulaires trouvés, onze comparés] }, compté une fois le vrai onze connu. */
import fs from 'fs';
import { mots } from './videos.mjs';
import { net, texte, trouver } from './texte.mjs';
import { API, LIGUES, EUROPE, prendre, moisDe, calendrier, completerHistoire } from './histoire.mjs';
import { estimer, parClub } from './estimation.mjs';
const J1 = 864e5, TMW = 'https://www.tuttomercatoweb.com', POIDS = 1.5;
/* Mesuré sur la fin de saison jamais vue pendant le réglage (1 180 onze, octobre à décembre 2026) : [moyenne, onze]. Le bilan réel s'y ajoute au fil des journées */
export const MESURE = { 'ned.1': [9.24, 83], 'bel.1': [9.23, 83], 'por.1': [9.29, 86], 'fra.2': [9.1, 42], 'esp.1': [8.6, 99], 'ita.2': [8.31, 146], 'fra.1': [9.01, 68], 'eng.1': [8.79, 149], 'ita.1': [8.71, 94], 'ger.1': [8.71, 78], 'uefa.champions': [7.96, 72], 'uefa.europa': [6.99, 72], 'uefa.europa.conf': [8.1, 108] };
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
/* Texte d'une page de la presse */
const page = async u => { const r = await fetch(u, { signal: AbortSignal.timeout(2e4), headers: { 'user-agent': 'Novanta/1.0 (+https://github.com/Santo-dev/novanta)', 'accept-language': 'it' } }); if (!r.ok) throw Error(r.status); return r.text(); };
const pareil = (c, t) => { const s = ' ' + net(c) + ' '; return mots(t).some(w => s.includes(' ' + w + ' ')); };
async function lirePresse(etat) {
  try { const h = await page(TMW + '/probabili-formazioni/'), s = [...new Set([...h.matchAll(/href="([^"#?]+)"/g)].map(x => new URL(x[1], TMW).href))].filter(u => u.startsWith(TMW) && /\/probabili-formazioni\/probabili-formazioni-serie-a-[^/]+$/.test(u)).sort((a, b) => b.match(/\d+$/) - a.match(/\d+$/)); if (!s.length) throw Error('page de la journée introuvable');
    const L = lireLignes(texte(await page(s[0]))); etat.TuttoMercatoWeb = L.length + ' onze lus'; return { u: s[0], L }; } catch (e) { etat.TuttoMercatoWeb = 'erreur : ' + e.message; return { L: [] }; }
}
/* Fiabilité affichée : la mesure de départ, puis les vrais résultats */
export const fiabilite = bilan => Object.fromEntries(Object.entries(MESURE).map(([l, [m, n]]) => { const b = bilan[l]?.[bilan[l]?.mixte ? 'mixte' : 'app'] || [0, 0]; return [l, +((m * n + b[0]) / (n + b[1])).toFixed(1)]; }));

async function lancer(sortie, memoire) {
  const lire = f => { try { return JSON.parse(fs.readFileSync(f)); } catch { return {}; } }, avant = lire(sortie), S = lire(memoire), M = {}, etat = {}, T = Date.now(), an = new Date(T), saison = an.getUTCFullYear() - (an.getUTCMonth() < 6);
  const bilan = avant.fiab ? avant.bilan || {} : {}; if (S.saison !== saison) { S.saison = saison; S.m = {}; S.n = {}; }
  const debut = new Date(Object.keys(S.m).length ? T - 35 * J1 : Date.UTC(saison, 6, 1)), C = [];
  for (const l of [...LIGUES, ...EUROPE]) try { C.push(...await calendrier(l, moisDe(debut, new Date(T + 5 * J1)))); } catch (e) { etat[l] = 'ESPN : ' + e.message; }
  if (!C.length) return console.log('ESPN muet : rien ne change');
  const [lus, rates] = await completerHistoire(S, C); etat.histoire = Object.keys(S.m).length + ' matchs' + (rates ? `, ${rates} à relire` : ''); if (lus || !fs.existsSync(memoire)) fs.writeFileSync(memoire, JSON.stringify(S));
  const H = parClub(S.m), parId = new Map(C.map(m => [m.id, m]));

  /* Le vrai onze est connu : on compte les titulaires trouvés */
  for (const [id, v] of Object.entries(avant.fiab ? avant.m || {} : {})) { const m = parId.get(id), f = S.m[id]; if (m?.etat === 'in') { M[id] = v; continue; } if (!f?.H) continue;
    for (const k of ['h', 'a']) { const V = new Set(f[k.toUpperCase()].s.map(q => q[0])), b = bilan[v.lg] ||= {}, noter = (s, L) => { if (!L?.length) return; const x = b[s] ||= [0, 0]; x[0] += L.filter(i => V.has(i)).length; x[1]++; }, c = v[k]; noter('app', c.e || c.j.map(x => x[3])); if (v.q === 'presse') { noter('mixte', c.j.map(x => x[3])); noter('presse', c.p); } } }

  /* Le prochain match de chaque club, toutes compétitions connues confondues */
  const A = C.filter(m => m.etat === 'pre' && !m.nul && m.t > T - J1 / 12 && m.t < T + 5 * J1).sort((a, b) => a.t - b.t), pris = new Set(), P = A.filter(m => { const ok = !pris.has(m.h) && !pris.has(m.a); pris.add(m.h); pris.add(m.a); return ok; });
  const presse = P.some(m => m.l === 'ita.1') ? await lirePresse(etat) : { L: [] }, noms = new Map();
  if (presse.L.length) for (const e of (await prendre(`${API}ita.1/teams`)).sports[0].leagues[0].teams) noms.set(+e.team.id, e.team);
  const effectif = async (l, id) => { try { const r = await prendre(`${API}${l}/teams/${id}/roster`); return (r.athletes || []).map(a => ({ id: +a.id, nn: a.displayName || '', n: a.shortName || a.displayName, no: a.jersey || '', mat: (H.get(id) || []).filter(x => x.c.s.some(q => q[0] === +a.id)).length })); } catch { return []; } };
  const cote = (m, id, E, L) => {
    const actif = i => E.length < 16 || E.some(e => e.id === i), nom = i => { const e = E.find(x => x.id === i); return [e?.no || S.n[i]?.[1] || '', e?.n || S.n[i]?.[0] || '']; }, h = H.get(id) || [], seul = estimer(h, m.t, m.l, { actif }); if (!seul) return null;
    const p = L ? L.L.flat().map(n => trouver(n, E)?.id).filter(Boolean) : [], r = p.length > 8 ? estimer(h, m.t, m.l, { actif: i => actif(i), presse: new Set([...p, ...L.d.map(d => trouver(d[1], E)?.id).filter(Boolean)]), poids: POIDS }) || seul : seul;
    return { f: r.f, j: r.s.map(x => [...nom(x.id), x.p, x.id, +x.ch.toFixed(2)]), d: r.d.map(([a, b]) => [nom(a)[1], nom(b)[1], a, b]), sus: r.sus, ...(r === seul ? {} : { e: seul.s.map(x => x.id), p }) };
  };
  const cle = m => [m.h, m.a].map(i => H.get(i)?.at(-1)?.t || 0).join(), file = [...P]; let calcules = 0;
  await Promise.all(Array.from({ length: 4 }, async () => { for (let m; (m = file.shift());) { const v = avant.fiab && avant.m?.[m.id], k = cle(m); let L = []; if (m.l === 'ita.1') for (let i = 0; i < presse.L.length - 1; i++) if (noms.get(m.h) && noms.get(m.a) && pareil(presse.L[i].club, noms.get(m.h)) && pareil(presse.L[i + 1].club, noms.get(m.a))) L = [presse.L[i], presse.L[i + 1]];
    if (v && v.k === k && v.vu > T - 12 * 36e5 && !L.length) { M[m.id] = v; continue; }
    const [Eh, Ea] = await Promise.all([effectif(m.l, m.h), effectif(m.l, m.a)]), h = cote(m, m.h, Eh, L[0]), a = cote(m, m.a, Ea, L[1]); if (!h || !a) continue; calcules++; const q = h.p || a.p ? 'presse' : 'app'; M[m.id] = { lg: m.l, d: m.t, q, k, vu: T, src: q === 'presse' ? [['TuttoMercatoWeb', presse.u]] : [], h, a }; } }));
  const parL = {}; for (const v of Object.values(M)) parL[v.lg] = (parL[v.lg] || 0) + 1; etat.onze = parL; etat.sans = P.filter(m => !M[m.id]).length; const fiab = fiabilite(bilan);
  console.log(etat, 'calculés', calcules, 'bilan', JSON.stringify(bilan), fiab); for (const v of Object.values(M).slice(0, 40)) console.log(v.lg, v.q, '|', v.h.f, v.h.j.map(x => x[1] + ' ' + x[4]).join(', '), '|', v.a.f, v.a.j.map(x => x[1]).join(', '), '| disputés', [...v.h.d, ...v.a.d].map(d => d[0] + '/' + d[1]).join(', '));
  fs.writeFileSync(sortie, JSON.stringify({ maj: new Date().toISOString(), m: M, fiab, bilan, etat }));
}
if (/onze\.mjs$/.test(process.argv[1] || '') && process.argv[2]) await lancer(process.argv[2], process.argv[3]);
