export const net = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ø/gi, 'o').replace(/ł/gi, 'l').replace(/ß/g, 'ss').toLowerCase().replace(/['’`]/g, '').replace(/[^a-z]+/g, ' ').trim();
export const texte = h => h.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<(br|\/p|\/div|\/h\d|\/li)[^>]*>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&nbsp;/g, ' ').replace(/&(rsquo|lsquo|apos);/g, "'").replace(/&amp;/g, '&').replace(/&([aeiouncAEIOUNC])(grave|acute|circ|uml|tilde|cedil|caron);/g, '$1').replace(/&[a-z]+;/gi, ' ');
const proche = (a, b) => { if (Math.abs(a.length - b.length) > 1 || Math.min(a.length, b.length) < 6) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; const x = a.slice(i), y = b.slice(i); return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1); };
/* Retrouve un joueur de la presse dans l'effectif [{ id, nn, no, mat }]. Homonymes : l'initiale, le numéro, puis celui qui joue le plus */
export function trouver(nom, E, no) {
  const q = net(nom).split(' '), ini = q.length > 1 && q[0].length === 1 ? q[0] : '', w = q.filter(x => x.length > 1), col = w.join(''); if (!w.length) return;
  const C = E.map(j => { const t = net(j.nn).split(' '), tc = t.join(''); return [j, w.every(x => t.includes(x)) ? 3 : tc.endsWith(col) && col.length > 4 ? 2 : t.at(-1) === w.at(-1) || proche(t.at(-1), w.at(-1)) ? 1 : 0, !ini || t[0][0] === ini]; }).filter(c => c[1] && c[2]), n = j => +(no && String(j.no) === String(no));
  return C.sort((a, b) => b[1] - a[1] || n(b[0]) - n(a[0]) || b[0].mat - a[0].mat)[0]?.[0];
}
