/* Estimation d'un onze, la même pour tous les championnats, à partir des seules feuilles de match passées (histoire.mjs).
   1. Chaque joueur reçoit une chance d'être titulaire : titularisations récentes, entrées en jeu, absences de la feuille, match européen dans la semaine (régression logistique, réglée sur les matchs de la saison).
   2. Suspendus écartés : rouge au dernier match de championnat, ou cinquième jaune (sauf France, où la règle ne se vérifie pas dans les données).
   3. Le système le plus employé récemment est rempli au mieux : chances les plus fortes, chacun à un poste qu'il connaît. */
const J1 = 864e5, UEFA = l => l.startsWith('uefa');
/* Réglés sur les 1 850 matchs de juillet 2026 au 2 janvier 2027. Ordre : celui de « v » dans traits() */
export const COEF = { b: [0.479, 0.245, -0.113, -0.319, 1.001, 2.781, 1.601, -1.931, -1.262, -0.93, -0.47, 0.295, -0.205, 0.297, -0.028, 0.164, 0.196], c: -2.366 };
export const rang = p => p === 'G' ? 0 : /^(CD|SW|LB|RB|LWB|RWB)/.test(p) ? 1 : /^DM/.test(p) ? 2 : /^(CM|LM|RM|M)/.test(p) ? 3 : /^AM/.test(p) ? 4 : 5;
const bord = p => /^(LB|LM|LF|LWB)$|-L$/.test(p) ? -1 : /^(RB|RM|RF|RCF|RWB)$|-R$/.test(p) ? 1 : 0;
/* Les matchs d'un club, du plus ancien au plus récent */
export function parClub(M) { const T = new Map(), L = Object.values(M).filter(v => v.H).sort((a, b) => a.t - b.t); for (const v of L) for (const [e, c] of [[v.h, v.H], [v.a, v.A]]) { if (!T.has(e)) T.set(e, []); T.get(e).push({ t: v.t, l: v.l, c }); } return T; }
const moy = (f, X, k) => { let a = 0, b = 0, w = 1; for (const x of X) { a += w * f(x); b += w; w *= k; } return b ? a / b : 0; };
export function traits(H, t, l) {
  const C = UEFA(l) ? H : H.filter(x => x.l === l); if (C.length < 3) return null;
  const R = [...H].reverse(), D = [...C].reverse(), rec = R.slice(0, 8), cr = D.slice(0, 8), dern = H.at(-1), L = D[0], P = new Map(), ids = new Set(H.slice(-10).flatMap(x => [...x.c.s.map(q => q[0]), ...x.c.b]));
  const eu = H.filter(x => x.l !== l && (UEFA(x.l) || UEFA(l)) && t - x.t < 4.6 * J1).at(-1), jaunes = new Map(); for (const x of C) for (const p of x.c.y) if (!x.c.r.includes(p)) jaunes.set(p, (jaunes.get(p) || 0) + 1);
  for (const p of ids) {
    const st = x => +x.c.s.some(q => q[0] === p), dans = x => +(st(x) || x.c.b.includes(p)), en = x => +x.c.e.includes(p); let a = R.findIndex(dans); if (a < 0) a = R.length;
    const av = D.filter(dans).slice(0, 6), va = moy(st, av, .75);
    const v = [st(cr[0]), st(cr[1]), st(cr[2]), moy(st, cr, .7), moy(st, D, .93), va, moy(en, cr, .7), +(a >= 1), +(a >= 2), +(a >= 4), +(dans(dern) && !st(dern)), st(dern), eu ? st(eu) : 0, +(!!eu && !st(eu) && !!dans(eu)), +(a === 0 && H.length > 1 && !dans(H.at(-2))), a >= 1 ? va : 0, a === 0 && !st(dern) ? va : 0];
    P.set(p, { v, po: [...new Set(rec.flatMap(x => x.c.s.filter(q => q[0] === p).map(q => q[1])))], sus: !UEFA(l) && (L.c.r.includes(p) || !/^fra/.test(l) && L.c.y.includes(p) && jaunes.get(p) === 5) });
  } return P;
}
/* Affectation optimale (méthode hongroise) : n places, m joueurs, n <= m */
export function affecter(A) {
  const n = A.length, m = A[0].length, u = Array(n + 1).fill(0), v = Array(m + 1).fill(0), p = Array(m + 1).fill(0), w = Array(m + 1).fill(0);
  for (let i = 1; i <= n; i++) { p[0] = i; let j0 = 0; const min = Array(m + 1).fill(1 / 0), vu = Array(m + 1).fill(false); do { vu[j0] = true; const i0 = p[j0]; let d = 1 / 0, j1 = 0; for (let j = 1; j <= m; j++) if (!vu[j]) { const c = A[i0 - 1][j - 1] - u[i0] - v[j]; if (c < min[j]) { min[j] = c; w[j] = j0; } if (min[j] < d) { d = min[j]; j1 = j; } } for (let j = 0; j <= m; j++) if (vu[j]) { u[p[j]] += d; v[j] -= d; } else min[j] -= d; j0 = j1; } while (p[j0]); do { const j1 = w[j0]; p[j0] = p[j1]; j0 = j1; } while (j0); }
  const R = Array(n); for (let j = 1; j <= m; j++) if (p[j]) R[p[j] - 1] = j - 1; return R;
}
const ecart = (q, po) => { if ((q === 'G') !== (po[0] === 'G')) return 30; return po.length ? Math.min(...po.map((r, k) => Math.abs(rang(q) - rang(r)) + (q === r ? 0 : .25) + Math.abs(bord(q) - bord(r)) * .35 + .1 * k)) : 2; };
/* H : matchs du club ; t : coup d'envoi ; l : compétition ; options : actif(id), presse (ids donnés par une source autorisée, avec son poids) */
export function estimer(H, t, l, { actif = () => true, presse = null, poids = 0, coef = COEF } = {}) {
  H = H.filter(x => x.t < t - J1 / 4); const P = traits(H, t, l); if (!P) return null;
  const C = (UEFA(l) ? H : H.filter(x => x.l === l)).slice(-6).reverse(), F = new Map(); C.forEach((x, i) => F.set(x.c.f, (F.get(x.c.f) || 0) + .75 ** i));
  const f = [...F].sort((a, b) => b[1] - a[1])[0][0], postes = C.find(x => x.c.f === f).c.s.map(q => q[1]);
  const J = [...P].filter(([id, x]) => !x.sus && actif(id)).map(([id, x]) => ({ id, po: x.po, z: coef.c + x.v.reduce((s, a, i) => s + a * coef.b[i], 0) + (presse ? presse.has(id) ? poids : -poids : 0) })); if (J.length < 11) return null;
  const R = affecter(postes.map(q => J.map(j => -j.z + .3 * ecart(q, j.po)))), pris = new Set(R), pr = z => 1 / (1 + Math.exp(-z)); if (R.some((j, i) => ecart(postes[i], J[j].po) >= 30)) return null;
  const s = R.map((j, i) => ({ id: J[j].id, p: postes[i], ch: pr(J[j].z) })), reste = J.filter((_, i) => !pris.has(i));
  /* Postes disputés : le titulaire proposé n'est pas sûr, et un concurrent du même poste n'est pas loin */
  const d = []; for (const x of [...s].sort((a, b) => a.ch - b.ch)) { if (x.ch > .68 || d.length > 2) break; const c = reste.filter(j => pr(j.z) > .28 && ecart(x.p, j.po) < 1.3).sort((a, b) => b.z - a.z)[0]; if (c) { reste.splice(reste.indexOf(c), 1); d.push([x.id, c.id]); } }
  return { f, s, d, sus: [...P].filter(([, x]) => x.sus).map(([id]) => id) };
}
