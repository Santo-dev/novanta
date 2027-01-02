/* Mémoire des feuilles de match de la saison : titulaires, banc, entrées en jeu, cartons. Sert à estimer les prochains onze (onze.mjs).
   Chaque match n'est demandé qu'une fois. histoire.json, sur la branche « onze » : { m: { id: { l, t, h, a, H, A } }, n: { joueur: [nom, numéro] } }
   Un côté : { f: système, s: [[joueur, poste]], b: [joueurs du banc], e: [entrés en jeu], y: [jaunes], r: [rouges] } */
export const API = 'https://site.api.espn.com/apis/site/v2/sports/soccer/';
export const LIGUES = ['ita.1', 'bel.1', 'ita.2', 'eng.1', 'esp.1', 'ger.1', 'fra.1', 'por.1', 'ned.1', 'fra.2'], EUROPE = ['uefa.champions', 'uefa.europa', 'uefa.europa.conf'];
export async function prendre(u) { for (let i = 0; i < 3; i++) { try { const r = await fetch(u, { signal: AbortSignal.timeout(2e4) }); if (r.ok) return await r.json(); if (i === 2) throw Error(r.status); } catch (e) { if (i === 2) throw e; } await new Promise(f => setTimeout(f, 1500 * (i + 1))); } }
export const moisDe = (de, a) => { const L = [], d = new Date(Date.UTC(de.getUTCFullYear(), de.getUTCMonth(), 1)); for (; d <= a; d.setUTCMonth(d.getUTCMonth() + 1)) L.push(d.toISOString().slice(0, 7).replace('-', '')); return L; };
export async function calendrier(l, mois) {
  const R = []; for (const q of mois) for (const e of (await prendre(`${API}${l}/scoreboard?limit=300&dates=${q}`)).events || []) { const c = k => +e.competitions[0].competitors.find(x => x.homeAway === k).team.id; R.push({ id: e.id, l, t: Date.parse(e.date), etat: e.status.type.state, nul: /POSTPONED|CANCEL|ABANDON/.test(e.status.type.name), h: c('home'), a: c('away') }); } return R;
}
export function lireFeuille(fi, eq, noms) {
  const t = (fi.rosters || []).find(r => +r.team?.id === eq), R = t?.roster || [], s = [], b = [], e = []; if (R.filter(p => p.starter).length !== 11) return null;
  for (const p of R) { const id = +p.athlete?.id; if (!id) continue; if (noms) noms[id] = [p.athlete.shortName || p.athlete.displayName, p.jersey || '']; if (p.starter) s.push([id, p.position?.abbreviation || '']); else { b.push(id); if (p.subbedIn) e.push(id); } }
  const K = x => [...new Set((fi.keyEvents || []).filter(v => x.test(v.type?.type || '') && +v.team?.id === eq).map(v => +v.participants?.[0]?.athlete?.id).filter(Boolean))];
  return s.length === 11 ? { f: t.formation || '', s, b, e, y: K(/^yellow-card$/), r: K(/^(red-card|yellow-red-card|second-yellow)/) } : null;
}
/* Ajoute les matchs terminés qui manquent */
export async function completerHistoire(S, cal, max = 4000) {
  S.m ||= {}; S.n ||= {}; const T = cal.filter(m => m.etat === 'post' && !m.nul && !S.m[m.id]).slice(0, max); let n = 0, rates = 0;
  await Promise.all(Array.from({ length: 6 }, async () => { for (let m; (m = T.shift());) try { const f = await prendre(`${API}${m.l}/summary?event=${m.id}`), H = lireFeuille(f, m.h, S.n), A = lireFeuille(f, m.a, S.n); if (H && A) { S.m[m.id] = { l: m.l, t: m.t, h: m.h, a: m.a, H, A }; n++; } else if (Date.now() - m.t > 2 * 864e5) S.m[m.id] = { l: m.l, t: m.t, h: m.h, a: m.a }; } catch { rates++; } }));
  return [n, rates];
}
