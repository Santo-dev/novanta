/* Lecture du tableau « Probabile formazione » d'un match sur TuttoMercatoWeb (reprise permise en citant la source : tuttomercatoweb.com/copyright).
   Rend [{ f, j: [[numéro, nom], …] }, …] : domicile, puis extérieur. Rien d'autre n'est repris de l'article. */
import { texte } from './texte.mjs';
export function lireTableau(h) {
  const i = h.search(/PROBABILE\s+FORMAZIONE/); if (i < 0) return null;
  const T = texte(h.slice(Math.max(0, i - 600)).replace(/<[^>]+>/g, '\n$&\n')).split('\n').map(s => s.trim()).filter(Boolean), F = T.flatMap((s, k) => /^\(?\d(-\d){2,4}\)?$/.test(s) ? [[k, s.replace(/[()]/g, '')]] : []).slice(0, 2); if (F.length < 2) return null;
  const S = T.slice(F[1][0] + 1), N = /^\d{1,2}$/, d = S.findIndex((s, k) => N.test(s) && S[k + 1] && !N.test(S[k + 1]) && N.test(S[k + 2] || '')); if (d < 0) return null;
  const h1 = [], a1 = []; for (let k = 0; k < 11; k++) { const n = S[d + 2 * k], j = S[d + 2 * k + 1]; if (!N.test(n) || N.test(j || '1')) return null; h1.push([n, j]); } for (let k = 0; k < 11; k++) { const j = S[d + 22 + 2 * k], n = S[d + 23 + 2 * k]; if (!N.test(n || '') || N.test(j)) return null; a1.push([n, j]); }
  return [{ f: F[0][1], j: h1 }, { f: F[1][1], j: a1 }];
}
