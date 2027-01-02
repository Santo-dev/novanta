/* Écrans et navigation. Les données viennent de donnees.js, la 3D de monde.js. */
import { creer, monde } from './monde.js?v=35';

const E = document.documentElement, B = document.body, C = $('contenu'), F = $('feuille');
const I = { video: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.500" y="5" width="19" height="14" rx="4.500"/><path d="m10.300 9.200 4.700 2.800-4.700 2.800z"/></svg>', bal: '<svg class="bal" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path class="pl" d="m12 7.800 4 2.900-1.500 4.700h-5L8 10.700z"/><path d="M12 3v4.800M16 10.700l4.600-1.600M14.500 15.400l2.800 3.900M9.500 15.400l-2.800 3.900M8 10.700 3.400 9.100"/></svg>', bas: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>', play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.500v13l10.500-6.500z"/></svg>', stade: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="9" rx="9" ry="4"/><path d="M3 9v6c0 2.200 4 4 9 4s9-1.800 9-4V9"/></svg>', compo: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="18" r="2"/><circle cx="6" cy="12" r="2"/><circle cx="18" cy="12" r="2"/><circle cx="12" cy="6" r="2"/></svg>', g: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>', d: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>', sub: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 20V5M4 9l4-4 4 4M16 4v15M12 15l4 4 4-4"/></svg>', x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>' };
const PRO = { 'ita.1': 'Serie A', 'bel.1': 'Pro League', 'ita.2': 'Serie B', ...Object.fromEntries(CHAMPS.slice(3).map(l => [l.k, l.n])) };
const pros = () => rangees(CHAMPS).map(l => [l.k, PRO[l.k]]);
const court = c => COURT[c.id] || nom(c).replace('AC Milan', 'Milan').replace('Hellas ', '');
const large = () => innerWidth >= 820;

/* ---------- maillots ---------- */
function kit(id, extra = {}, n) {
  const t = tenue(id), p = place(id), l = clair(t[0]) || !NOMS[id];
  return { id, tenue: t, dosNom: court({ id, n }), dosNum: p ? String(p.rg) : '', logo: (!l && LOGOS['n' + id]) || LOGOS[id] || fichier(id), ...extra };
}
const etiqClub = id => { const m = avenir(id)[0]; return m && (m.etat === 'in' ? [m.sans ? 'Live' : scoreCourt(m), m.brut === 'STATUS_HALFTIME' ? 'Mi-temps' : m.hor || 'En direct'] : [jmoins(m), dcourt(m)]); };
const kitClub = id => kit(id, { etiq: etiqClub(id) });
const point = '<i class="pt"></i>';
/* Deux tenues trop proches : l'extérieur passe à ses couleurs inversées */
function tenuesMatch(m) {
  const h = tenue(m.h.id, m.comp?.h); let a = tenue(m.a.id, m.comp?.a);
  if (loin(h[0], a[0]) < 125) { const c = [a[1], 'f7f7f5', '1a1c24'].sort((x, y) => (loin(y, h[0]) > 150) - (loin(x, h[0]) > 150))[0]; a = [c, a[0], 'u', loin(a[0], c) > 120 ? a[0] : clair(c) ? '16161a' : 'ffffff']; }
  return [h, a];
}
/* Couleurs des deux clubs à l'écran (barres, tirs, ligne du temps). Trop proches : celles des maillots montrés en haut. Blanc et noir sont nuancés selon le mode, pour rester lisibles */
function couleursMatch(m) {
  const t = [teinte(m.h.id), teinte(m.a.id)]; if (loin(...t) >= 125) return t.map(c => '#' + c);
  return tenuesMatch(m).map(([c]) => { const [r, v, b] = rvb(c), l = r * .3 + v * .59 + b * .11; return l > 205 ? `color-mix(in srgb,#${c} var(--pale),var(--encre))` : l < 50 ? `color-mix(in srgb,#${c} var(--sombre),#fff)` : '#' + c; });
}
const deuxClubs = m => { const [h, a] = couleursMatch(m); return `--c1:${h};--c2:${a}`; };

/* ---------- navigation ---------- */
let ici = { e: 'matchs' }, pile = [], tAide;
const RACINES = ['matchs', 'vestiaire', 'joueurs', 'classement'], AVANT = { match: 'matchs', joueur: 'joueurs', duel: 'joueurs' };
const PLEIN = ['stade', 'buts', 'compo'];
function aide(t) { const a = $('aide'); clearTimeout(tAide); a.textContent = t; a.classList.toggle('on', !!t); if (t) tAide = setTimeout(() => a.classList.remove('on'), 4200); }
/* Le haut du panneau est réglé par une zone vide ; le reste est un défilement natif */
function mesurer() {
  if (saisie) return;   // le clavier est ouvert : l'écran de recherche a ses propres mesures
  const plein = PLEIN.includes(ici.e), dispo = plein ? 0 : F.clientHeight, liste = ['vestiaire', 'matchs', 'classement', 'match', 'joueurs', 'joueur', 'duel', 'question'].includes(ici.e) && !large();
  $('panneau').style.minHeight = liste ? dispo + 'px' : ''; const lst = C.querySelector('.lst:not(.jrn)'); if (lst) lst.style.minHeight = large() ? '' : dispo - 118 + 'px';
  const nat = $('panneau').offsetHeight, part = { matchs: .68, classement: .62, match: .68, joueurs: .62, joueur: .6, duel: .62, question: .62 }[ici.e] || 1;
  const seg = C.querySelector('.parc'), y0 = C.getBoundingClientRect().top - $('poignee').offsetHeight - 1, base = e => e.getBoundingClientRect().bottom - y0, club = seg && !large();
  /* Vestiaire : seul l'essentiel dépasse en bas ; le reste apparaît en montant la feuille */
  const vu = plein ? nat : club ? base(C.querySelector('.essentiel')) + 14 : large() ? Math.min(nat, dispo) : Math.min(nat, dispo * part), sb = innerHeight - F.offsetTop - F.offsetHeight, bas = large() ? 0 : vu + sb;
  ouvert1 = club ? Math.round(Math.max(0, dispo - vu)) : 0; if (!club) ouvert = false;
  $('vide').style.height = Math.max(0, dispo - vu) + 'px'; B.classList.toggle('court', nat <= vu + 2);
  E.style.setProperty('--bas', bas + 'px'); cadre(bas + (plein ? 0 : 6));
}
/* Vestiaire : la feuille est soit en bas (maillots en grand), soit entièrement montée (ouvert). La 3D garde toujours le même cadrage */
let ouvert = false, ouvert1 = 0;
function cadre(b) { monde.marges(large() || PLEIN.includes(ici.e) ? 64 : F.offsetTop + 2, b, large() ? 446 : 0, ouvert1 > 0); }
function voile(f) { const v = $('voile'); v.classList.add('on'); setTimeout(() => { f(); setTimeout(() => v.classList.remove('on'), 90); }, 290); }
function aller(s, retour) {
  const avantPlein = PLEIN.includes(ici.e), apres = PLEIN.includes(s.e);
  if (saisie) { document.activeElement?.blur(); ecrire(false); }
  if (!retour) { if (RACINES.includes(s.e) && !s.garde) pile = []; else pile.push({ ...ici, y: F.scrollTop }); }
  ici = s; ouvert = false; B.dataset.ecran = s.e; B.classList.toggle('plein', apres); $('retour').hidden = !pile.length; $('son').hidden = !['stade', 'buts'].includes(s.e); if ($('son').hidden) monde.son(false); else if ($('son').ariaPressed === 'true') monde.son(true); $('logo').hidden = !!pile.length;
  const n = RACINES.indexOf(pile[0]?.e ?? AVANT[s.e] ?? s.e); $('onglets').style.setProperty('--n', Math.max(0, n)); document.querySelectorAll('[data-aller]').forEach((b, i) => i === n ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  $('titre').innerHTML = ''; aide(''); F.scrollTop = 0;
  if (apres || avantPlein) { B.classList.add('attente'); voile(() => { B.classList.remove('attente'); dessiner(true); }); } else dessiner(true);
  if (apres && !avantPlein) C.innerHTML = '';
}
const reculer = () => { const s = pile.pop(); if (s) aller(s, true); };
function dessiner(neuf) { const o = ouvert, y = F.scrollTop, cx = C.querySelector('.chips')?.scrollLeft, meme = C.dataset.e === ici.e; ECRANS[ici.e](neuf); C.dataset.e = ici.e;
  const ch = C.querySelector('.chips'), on = ch?.querySelector('[aria-pressed=true]'); if (ch) { if (meme && cx) ch.scrollLeft = cx; if (on && neuf) { const g = on.offsetLeft - ch.offsetLeft, l = ch.scrollLeft; if (g < l + 14 || g + on.offsetWidth > l + ch.clientWidth - 14) ch.scrollLeft = g - (ch.clientWidth - on.offsetWidth) / 2; } }
  if (!neuf && ['vestiaire', 'classement'].includes(ici.e)) monde.etiqueter(etiqClub); document.querySelector('[data-aller=matchs]').classList.toggle('live', enDirect().length > 0); mesurer(); if (o && ouvert1 && !ici.y) { ouvert = true; F.scrollTop = Math.max(ouvert1, y); } if (neuf) { F.classList.remove('neuf'); void F.offsetWidth; F.classList.add('neuf'); if (ici.y) { F.scrollTop = ici.y; ici.y = 0; situer(); } } }
/* La couleur est posée sur le décor seul : sur toute la page, elle ferait recalculer chaque élément */
let tTeinte = 0;
const teinter = (id, geant) => { const c = '#' + teinte(id); $('fond').style.setProperty('--c', c); clearTimeout(tTeinte); tTeinte = setTimeout(() => E.style.setProperty('--c', c), 500); if (geant !== undefined) { const g = $('geant'); g.textContent = geant; g.style.setProperty('--g', Math.min(46, 150 / Math.max(3, geant.length)) * (large() ? .55 : 1) + 'vw'); } };

/* ---------- vestiaire ---------- */
/* Mes équipes : celle qui joue en premier est devant (deuxième place du portant), puis les autres par date */
const clubs = l => l === 'favoris' ? (([a, b, ...r]) => b ? [b, a, ...r] : [a])(favsTries()) : (tables[l] || []).map(x => x.id);
const forme = id => passes(id).slice(0, 5).reverse().map(m => { const r = resultat(m, id); return `<i class="r ${r}" title="${{ V: 'Victoire', N: 'Nul', D: 'Défaite' }[r]}">${r}</i>`; }).join('');
const butsClub = id => passes(id).flatMap(m => buts(m).filter(e => e.eq === id).map(e => [m, e]));
/* Sous le score en direct : le dernier but */
const suiviLive = m => { const b = buts(m).at(-1); return m.sans ? 'Score en attente' : b?.j ? `${esc(b.j)} ${esc(b.mn)}` : dcourt(m); };
function panneauClub(id) {
  const p = place(id), n = avenir(id)[0], d = passes(id)[0], l = ligueDe(id);
  const chips = `<div class="chips" role="group" aria-label="Maillots affichés">${[['favoris', 'Mes équipes'], ...pros()].map(([k, t]) => `<button data-rail="${k}" aria-pressed="${ici.l === k}">${logoComp(k)}${t}</button>`).join('')}</div>`;
  /* .essentiel : ce qu'on voit en ouvrant l'app ; la suite apparaît quand la feuille monte */
  const carte = (m, t, s, e, c = '') => `<button class="tuile ${c}" data-m="${esc(m.id)}"><small>${t}</small>${img(adv(m, id))}<strong class="${s[0]}">${s[1]}</strong><b>${m.h.id === id ? 'Contre' : 'Chez'} ${esc(court(adv(m, id)))}</b><em>${e}</em></button>`;
  const tete = `<div class="club"><div><h1${court({ id }).length > 9 ? ' class="l"' : ''}>${esc(court({ id }))}</h1><p>${l ? `<button class="fv" data-fav="${id}" aria-pressed="${fav(id)}" aria-label="${fav(id) ? 'Retirer de' : 'Ajouter à'} mes équipes">${ETOILE}</button>` : ''}${p ? `${rangDe(id)} de ${PRO[l]}, ${p.pts} pts` : esc(NOMS[id] || '')}</p></div><div class="forme" aria-label="Cinq derniers résultats">${forme(id)}</div></div>` +
    `<div class="duo">${n ? n.etat === 'in' ? carte(n, point + (n.hor || n.brut === 'STATUS_HALFTIME' ? 'Direct, ' + statut(n).toLowerCase() : 'En direct'), ['vif', scoreCourt(n)], suiviLive(n), 'vive') : carte(n, 'Prochain match', ['j', jmoins(n)], `${dcourt(n)}, ${n.flou ? 'à confirmer' : hh(n)}${n.lg === l ? '' : ', ' + COMPET[n.lg]}`) : ''}${d ? carte(d, 'Dernier match', ['', `${d.h.s}-${d.a.s}`], `${{ V: 'Victoire', N: 'Nul', D: 'Défaite' }[resultat(d, id)]}, ${dcourt(d)}${d.lg === l ? '' : ', ' + COMPET[d.lg]}`) : ''}${n || d ? '' : ['Prochain match', 'Dernier match'].map(t => `<button class="tuile" disabled><small>${t}</small><span class="lg"></span><strong>…</strong><b>${direct && !suivis.get(l)?.[1] ? 'Ça charge' : 'Pas encore connu'}</b><em>&nbsp;</em></button>`).join('')}</div>`;
  const suite = () => { const nb = butsClub(id).length; return `<div class="duo"><button class="btn p" data-stade="${id}">${I.stade}Entrer au stade</button><button class="btn" data-bclub="${id}" ${nb ? '' : 'disabled'}>${I.play}${nb ? 'Ses buts en 3D' : 'Aucun but connu'}</button></div><div class="qs" role="group" aria-label="Questions sur le club"><button data-eff="${id}"><b>L’effectif</b><small>Tous ses joueurs</small></button>${questionsDe(id).map(([k, t]) => `<button data-q="${k}" data-qc="${id}"><b>${t}</b></button>`).join('')}</div>` + parcoursClub(id); };
  return { chips, tete, suite };
}
/* Parcours du club : matchs joués, puis à venir, sous l'aperçu */
function parcoursClub(id) {
  const av = ici.p === 'avenir', L = (av ? avenir(id) : passes(id)).slice(0, 12), lg = ligueDe(id);
  const rang = m => { const o = adv(m, id), v = resultat(m, id), tab = /PEN/.test(m.brut || ''); return `<li style="--c1:#${teinte(o.id)}"><button data-m="${esc(m.id)}"><time>${fmt(new Date(m.date), { weekday: 'short' }).replace('.', '')}<b>${dcourt(m)}</b></time>${img(o)}<span><b>${esc(court(o))}</b><small>${m.h.id === id ? 'Domicile' : 'Extérieur'}${m.lg === lg ? av ? ', ' + hh(m) : '' : ', ' + COMPET[m.lg]}${!av && tab ? ', tirs au but' : ''}</small></span>${m.etat === 'in' ? `<strong class="vif">${scoreCourt(m)}<small class="vif">${point}${statut(m)}</small></strong>` : av ? `<strong class="j">${jmoins(m)}</strong>` : `<strong>${m.h.s}-${m.a.s}</strong><i class="r ${v}" title="${{ V: 'Victoire', N: 'Nul', D: 'Défaite' }[v]}">${v}</i>`}</button></li>`; };
  const J = passes(id), V = avenir(id);
  const pile = (M, f) => `<span class="logos">${M.map(m => `<span class="${f(m)}">${img(adv(m, id))}</span>`).join('')}</span>`;
  let mois = ''; const lignes = L.map(m => { const t = maj1(fmt(new Date(m.date), { month: 'long' })), h = t !== mois ? `<li class="mois">${mois = t}</li>` : ''; return h + rang(m); }).join('');
  return `<div class="parc ${av ? 'av' : ''}"><div class="onglet" role="group" aria-label="Matchs du club"><i></i><button data-parc="passes" aria-pressed="${!av}"><b>Matchs joués</b>${pile(J.slice(0, 4).reverse(), m => resultat(m, id))}</button><button data-parc="avenir" aria-pressed="${av}"><b>À venir</b>${pile(V.slice(0, 4), () => '')}</button></div></div><ul class="lst">${lignes || `<li class="note">${av ? 'Aucun match programmé pour le moment.' : 'Aucun match connu pour le moment.'}</li>`}</ul><p class="note">${source()}</p>`;
}
/* Ouvre un championnat : si le classement a bougé, le portant est refait en gardant le club regardé */
async function suivreIci() {
  const l = ici.l; if (!['vestiaire', 'classement'].includes(ici.e) || l === 'favoris') return;
  const avant = clubs(l); if (!await suivre(l)) return; while (doigt) await attendre(200); if (ici.l !== l || !['vestiaire', 'classement'].includes(ici.e)) return;
  const ap = clubs(l), id = avant[ici.i], neuf = ap.join() !== avant.join(); if (neuf) { ici.i = Math.max(0, ap.indexOf(id)); ici.y = F.scrollTop; } dessiner(neuf);
}
/* ---------- matchs ---------- */
/* Étoile à facettes des clubs favoris : un dessin fixe, aussi léger qu'une icône */
const ETOILE = '<svg class="et" viewBox="0 0 24 24" role="img" aria-label="Favori"><path class="e3" d="M12 12.6L12.0 1.6 14.9 8.6Z"/><path class="e5" d="M12 12.6L14.9 8.6 22.5 9.2Z"/><path class="e1" d="M12 12.6L22.5 9.2 16.8 14.1Z"/><path class="e2" d="M12 12.6L16.8 14.1 18.5 21.5Z"/><path class="e2" d="M12 12.6L18.5 21.5 12.0 17.6Z"/><path class="e1" d="M12 12.6L12.0 17.6 5.5 21.5Z"/><path class="e5" d="M12 12.6L5.5 21.5 7.2 14.1Z"/><path class="e2" d="M12 12.6L7.2 14.1 1.5 9.2Z"/><path class="e5" d="M12 12.6L1.5 9.2 9.1 8.6Z"/><path class="e5" d="M12 12.6L9.1 8.6 12.0 1.6Z"/></svg>', nomFav = c => fav(c.id) ? `<em>${ETOILE}${esc(court(c))}</em>` : esc(court(c));
function ligneMatch(m, date) {
  const w = m.etat === 'pre' ? 0 : m.h.s - m.a.s, f = favIds().some(i => i === m.h.id || i === m.a.id), s = [m.etat === 'in' ? point + statut(m) : statut(m).replace('Terminé', ''), date === true && m.etat !== 'in' ? dcourt(m) : ''].filter(Boolean).join('<br>');
  return `<button class="mt${f ? ' f' : ''}${m.etat === 'in' ? ' dir' : ''}" style="${deuxClubs(m)}" data-m="${esc(m.id)}"><span class="${w < 0 ? 'p' : ''}">${nomFav(m.h)}</span>${img(m.h)}<span class="s${m.etat === 'pre' ? ' h' : ''}${m.etat === 'in' ? ' vif' : ''}">${score(m).replace(/<i>–<\/i>/, '-')}${s ? `<small>${s}</small>` : ''}</span>${img(m.a)}<span class="${w > 0 ? 'p' : ''}">${nomFav(m.a)}</span></button>`;
}
const joursConnus = () => [...cache].filter(([, o]) => Object.entries(o).some(([k, v]) => k.includes('.') && v.length)).map(([j]) => j).sort();
const visibles = () => rangees().filter(l => filtre === 'tout' || filtre === l.k);
let enVedette;
const vedette = () => { const M = estCoupe(filtre) ? toursDe(filtre).flatMap(t => t.M) : visibles().flatMap(matchsDe).sort((a, b) => (b.etat === 'in') - (a.etat === 'in')); return M.find(m => favIds().some(i => i === m.h.id || i === m.a.id)) || M[0]; };
const duel3D = m => { const [h, a] = tenuesMatch(m); monde.scene('vestiaire'); monde.maillots([kit(m.h.id, { tenue: h, dosNum: '' }, m.h.n), kit(m.a.id, { tenue: a, dosNum: '' }, m.a.n)], 'duel'); };
function titreJour() { const d = Math.round((jour(sel) - jour(vrai())) / 864e5), t = fmt(jour(sel), { weekday: 'long', day: 'numeric', month: 'long' }); return { 0: 'Aujourd’hui', 1: 'Demain', '-1': 'Hier' }[d] || maj1(t); }
/* ---------- fiche match ---------- */
function scoreHaut(m) { const c = x => `<button data-club="${x.id}">${esc(court(x))}${rangDe(x.id) ? `<small>${rangDe(x.id)}</small>` : ''}</button>`; return `<div class="score">${c(m.h)}<div><strong class="${m.etat === 'pre' ? 'h' : ''}">${m.etat === 'pre' ? jmoins(m) : scoreCourt(m)}</strong><small class="${m.etat === 'in' ? 'vif' : ''}">${m.etat === 'pre' ? hh(m) : m.etat === 'in' ? point + statut(m) : statut(m)}</small></div>${c(m.a)}</div>`; }
const sousBut = e => e.t === 'P' ? 'Penalty' : e.t === 'O' ? 'Contre son camp' : e.x ? 'Passe de ' + esc(e.x) : e.tir?.[3][0] === 'T' ? 'De la tête' : 'But';
/* Ligne du temps : domicile à gauche, extérieur à droite, minutes et score au milieu */
const FILTRES = [['tout', 'Tout'], ['buts', 'Buts'], ['cartons', 'Cartons'], ['subs', 'Changements']];
function frise(m) {
  const P = m.ev.filter(e => 'GPOR'.includes(e.t)); if (!P.length) return '';
  const pts = P.map(e => { const [b, x] = e.mn.replaceAll("'", '').split('+').map(Number); return [e, e.eq === m.h.id, Math.min(100, (b <= 45 ? b + Math.min(x || 0, 1.5) : b + 3 + Math.min(x || 0, 5)) / .98)]; });
  for (const c of [true, false]) { const L = pts.filter(q => q[1] === c); L.forEach((q, i) => { if (i && q[2] - L[i - 1][2] < 7) q[2] = L[i - 1][2] + 7; }); let lim = 100; for (const q of [...L].reverse()) { q[2] = Math.min(q[2], lim); lim = q[2] - 7; } }
  return `<div class="frise" aria-hidden="true"><i class="ax"></i><i class="mi"></i>${pts.map(([e, h, p]) => `<span class="${h ? 'h' : 'b'}" style="left:${p}%"><small>${esc(e.mn.split("'")[0])}'</small>${e.t === 'R' ? '<i class="k R"></i>' : I.bal}</span>`).join('')}</div>`;
}
function temps(m) {
  if (!m.ev.length) return '';
  let sh = 0, sa = 0, mt = false, n = -1; const li = [], E = [...m.ev].sort((x, y) => rang(x) - rang(y));
  for (let i = 0; i < E.length; i++) {
    const e = E[i], but = 'GPO'.includes(e.t), dom = e.eq === m.h.id;
    if (!mt && rang(e) >= 45.5) { mt = true; li.push(`<li class="mt2"><span>Mi-temps ${sh}-${sa}</span></li>`); }
    const c = dom ? 'h' : 'a', mn = `<time>${esc(e.mn)}${but ? `<b>${dom ? ++sh : sh}-${dom ? sa : ++sa}</b>` : ''}</time>`;
    if (but) { n++; li.push(`<li class="buts">${mn}<button class="e ${c} G" data-but="${n}" aria-label="Revoir le but de ${esc(e.j || 'ce match')}">${I.bal}<span><b>${esc(e.j || 'Buteur inconnu')}</b><small>${sousBut(e)}</small></span><i class="rv">${I.play}</i></button></li>`); }
    else if (e.t === 'S') { const g = [e]; while (E[i + 1]?.t === 'S' && E[i + 1].mn === e.mn && E[i + 1].eq === e.eq) g.push(E[++i]); li.push(`<li class="subs">${mn}<div class="e ${c}">${I.sub}<span>${g.map(s => `<span>${esc(s.j || 'Joueur non précisé')}${s.x ? `<small>pour ${esc(s.x)}</small>` : ''}</span>`).join('')}</span></div></li>`); }
    else li.push(`<li class="${e.t === 'M' ? 'buts' : 'cartons'}">${mn}<div class="e ${c}">${e.t === 'M' ? I.x : `<i class="k ${e.t}"></i>`}<span>${esc(e.j || 'Joueur non précisé')}${e.t === 'M' ? '<small>Penalty manqué</small>' : e.t === 'R' ? '<small>Carton rouge</small>' : ''}</span></div></li>`);
  }
  return frise(m) + `<div class="seg" role="group" aria-label="Filtrer les moments">${FILTRES.map(([k, t]) => `<button data-tl="${k}" aria-pressed="${k === 'tout'}">${t}</button>`).join('')}</div><ol class="tl" data-f="tout" style="${deuxClubs(m)}">${li.join('')}</ol>`;
}
function fiche(m) {
  const G = buts(m), noms = ['Possession', 'Tirs', 'Tirs cadrés', 'Corners', 'Fautes'];
  const bref = enBref(m, court), vue = enVue(m), cc = couleursMatch(m), dual = `<div class="bloc" style="${deuxClubs(m)}">`;
  const plus = (bref.length ? `<div class="brefs">${bref.map(([v, t]) => `<p><b>${esc(v)}</b><span>${esc(t)}</span></p>`).join('')}</div>` : '') + (m.carte ? dual + pression(m, court) + '</div>' : '');
  const apres = (m.carte ? dual + carteTirs(m) + '</div>' : '') + (vue.length ? `<h3 class="s">En vue</h3><ul class="lj">${vue.map(p => ligneJ({ id: p.id, eq: p.eq, lg: ligueDe(p.eq), nn: p.n, no: p.no, coul: cc[p.eq === m.h.id ? 0 : 1] }, '', faits(p.s))).join('')}</ul><p class="note">Choix de l’app d’après les buts, passes, tirs, arrêts et cartons.</p>` : '');
  const vid = videoMatch(m), vrai = vid && videos[m.id];
  return scoreHaut(m) + (vrai ? vid : '') + `<div class="duo t">${G.length ? `<button class="btn${vrai ? '' : ' p'}" data-but="0">${I.play}Les buts</button>` : ''}${feuille(m)?.h && feuille(m)?.a ? `<button class="btn${probable(m) ? ' p' : ''}" data-compo>${I.compo}${probable(m) ? 'Onze probable' : 'Le onze'}</button>` : ''}<button class="btn${G.length || vrai || probable(m) ? '' : ' p'}" data-stadem>${I.stade}Le stade</button></div>` + (vrai ? '' : vid) +
    (m.etat === 'pre' ? dual + avantMatch(m, court, ligneJ, cc, tenuesMatch(m)) + '</div>' : '') + plus + temps(m) + (G.length || m.etat === 'pre' ? '' : `<p class="note">${!(m.h.s + m.a.s) ? m.sans ? 'Le score arrive dès que la source le donne.' : m.etat === 'in' ? 'Pas encore de but.' : 'Pas de but dans ce match.' : m.lg === 'bel.cup' ? 'Les buteurs ne sont pas fournis pour la coupe de Belgique.' : 'Le détail des buts se charge dans la version en ligne.'}</p>`) +
    apres + (m.tous ? dual + statsMatch(m) + '</div>' : m.st ? `<h3 class="s">Statistiques</h3><div class="st" style="${deuxClubs(m)}">${noms.map((n, i) => { const a = m.st[0][i], b = m.st[1][i], u = i ? '' : ' %'; return `<div><span>${i ? a : Math.round(a)}${u}</span><span>${n}</span><span>${i ? b : 100 - Math.round(a)}${u}</span><p><i style="width:${a / (a + b || 1) * 100}%"></i><i style="width:${b / (a + b || 1) * 100}%"></i></p></div>`; }).join('')}</div>` : '') +
    `<p class="note">${COMPET[m.lg]}${TOURS[m.lg] ? ', ' + tour(m).toLowerCase() : ''}. ${dlong(m)}, ${hh(m)}${m.stade ? '. ' + esc(m.stade) : ''}</p>`;
}
/* Ce qu'un joueur a fait dans le match : buts, cartons, et qui l'a remplacé */
function faitsDe(m, eq, nom) {
  const de = e => (e.t === 'O' ? e.eq !== eq : e.eq === eq) && memes(e.j, nom), n = k => m.ev.filter(e => k.includes(e.t) && de(e)).length;
  return { b: n('GP'), o: n('O'), y: n('Y'), r: n('R') };
}
function remplacants(m, eq, nom) {
  const L = []; let qui = nom, t = -1;
  for (let k = 0; k < 2; k++) { const s = m.ev.find(e => e.t === 'S' && e.eq === eq && rang(e) > t && memes(e.x, qui)); if (!s) break; L.push({ mn: s.mn, nom: s.j.replace(/^\S\.\s/, ''), ...faitsDe(m, eq, s.j) }); qui = s.j; t = rang(s); }
  return L;
}
/* ---------- vraies vidéos : résumé officiel trouvé par le robot, sinon une recherche YouTube ---------- */
function videoMatch(m, but) {
  if (m.etat !== 'post') return ''; const v = videos[m.id], lien = (u, c, t) => `<a class="${c}" href="${u}" target="_blank" rel="noopener">${I.video}${t}</a>`;
  if (v) return `<div class="vraie">${lien('https://www.youtube.com/watch?v=' + v[0], 'btn p', but ? 'Voir la vraie vidéo' : 'Voir le résumé vidéo')}<p class="note">Résumé officiel du match${v[1] === 'YouTube' ? '' : ` (${esc(v[1])})`}, sur YouTube.</p></div>`;
  return lien('https://www.youtube.com/results?search_query=' + encodeURIComponent(`${nom(m.h)} ${nom(m.a)} résumé ${fmt(new Date(m.date), { month: 'long', year: 'numeric' })}`), 'cherche', 'Chercher le résumé sur YouTube');
}
surOnze = () => { if (ici.e === 'match') dessiner(); };
surVideos = () => { if (ici.e === 'buts' || ici.e === 'match') dessiner(); };
/* ---------- buts en 3D ---------- */
let vueBut = 'tele';
const listeButs = () => ici.club ? butsClub(ici.club) : buts(parId.get(ici.m)).map(e => [parId.get(ici.m), e]);
const graine = s => [...s].reduce((a, c) => Math.imul(a, 31) + c.charCodeAt(0) | 0, 7);
function recit(e, m) {
  if (e.t === 'O') return m ? `Contre son camp (${nom(e.eq === m.h.id ? m.a : m.h)})` : 'Contre son camp'; if (e.t === 'P') return 'Penalty';
  const t = e.tir, g = t && ({ T: 'de la tête', G: 'du gauche', D: 'du droit' }[t[3][0]] || ''), d = t && Math.round(Math.hypot((1 - t[0] / 100) * 105, (t[1] - 50) / 100 * 68));
  return [t ? maj1(`${g ? g + ', ' : ''}à ${d} m du but`) : '', e.x ? (t ? 'passe de ' : 'Passe de ') + e.x : ''].filter(Boolean).join(', ') || 'But';
}
/* Les buts d'un club : le calendrier d'ESPN arrive sans buteurs, on complète les derniers matchs sans perdre le but affiché */
async function tousSesButs(id) {
  if (!direct) return; await Promise.allSettled(passes(id).slice(0, 12).map(m => completer(m))); if (ici.e !== 'buts' || ici.club !== id) return;
  const [m, e] = vuBut || [], i = listeButs().findIndex(([n, x]) => m && n.id === m.id && x.mn === e.mn && x.j === e.j); if (i >= 0) { ici.i = i; dessiner(); }
}
let vuBut = null;
const sansReleve = ['bel.1', 'bel.cup', 'ita.2'];
/* Ce qui est vrai et ce qui est illustré, dit clairement */
const pastilleBut = (e, m) => definitif(m) || sansReleve.includes(m.lg) ? '' : `<p class="avant"><b>Avant-première</b>${e.jeu?.length || e.tir ? 'L’action peut encore évoluer' : 'Les vraies passes arrivent'}</p>`;
/* Tant que l'action est provisoire, on ne montre que ce qu'on sait : ni défenseurs ni plongeon inventés */
const sobre = m => !definitif(m);
const reste = (e, m) => sobre(m) ? 'Rien d’inventé : pas de défenseurs, et le gardien reste en silhouette.' : `Gardien, allure des joueurs et ${e.jeu.some(x => x.duels?.length) ? 'la plupart des défenseurs' : 'défenseurs'} illustrés.`;
function sourceBut(e, m) {
  const n = e.jeu?.length, L = n ? [...e.jeu.map(x => x.nom), e.buteur.nom].filter((x, i, A) => x && x !== A[i - 1]) : [];
  return (n ? `<p class="suite">${L.map(esc).join('<i></i>')}</p>` : '') + `<p class="source${e.tir ? '' : ' i'}">${n ? `${n > 1 ? `Les ${n} derniers ballons` : 'Le dernier ballon'} et le ${e.t === 'O' ? 'lieu du contact' : 'tir'} sont réels (ESPN). ${e.jeu.some(x => x.libre) ? e.jeu.some(x => x.via?.adv) ? 'Ballon dévié par un adversaire : fin du trajet reconstituée. ' : 'Une partie du trajet du ballon est reconstituée. ' : ''}${reste(e, m)}` : e.tir ? e.t === 'P' ? 'Tir réel (ESPN). Gardien en silhouette : on ne sait pas où il plonge.' : e.t === 'O' ? 'Lieu du contact réel (ESPN). Origine du ballon et joueurs illustrés.' : e.x ? 'Tir réel (ESPN). Passe illustrée : on ne connaît pas son côté.' : 'Tir réel (ESPN). Joueurs et course illustrés.' : m && !definitif(m) && !sansReleve.includes(m.lg) ? 'Action illustrée pour l’instant : ESPN publie les passes quelques minutes après.' : 'Action illustrée : ESPN ne donne ni la passe ni la position de ce tir.'}</p>`;
}
/* Pendant le match et juste après, l'action affichée est relue : la nouvelle version se voit au prochain « Rejouer » */
setInterval(async () => {
  if (ici.e !== 'buts' || document.hidden) return; const [m, e] = listeButs()[ici.i] || []; if (!m || definitif(m)) return;
  const etat = x => JSON.stringify([x.jeu, x.tir]), avant = etat(e), neuf = !e.jeu?.length; await suiteDuBut(m, e, true); if (ici.e !== 'buts' || listeButs()[ici.i]?.[1] !== e || etat(e) === avant) return;
  dessiner(); if (neuf && e.jeu?.length) lancerBut();
}, 3e4);
let demande = 0;
async function lancerBut() {
  const L = listeButs(), [m, e] = L[ici.i], n = ++demande; vuBut = [m, e];
  /* Les vraies passes d'abord : on leur laisse un instant pour arriver, puis on joue ce qu'on a */
  if (!e.jeu && suites.get(cleBut(m, e))?.s) suiteDuBut(m, e);
  if (!e.jeu) {
    monde.stade(kit(m.h.id, {}, m.h.n)); monde.scene('stade'); monde.fermerToit(); monde.finAction(); monde.attendreBut(e.tir); const p = suiteDuBut(m, e);
    await Promise.race([p, new Promise(f => setTimeout(f, 3500))]); if (n !== demande || ici.e !== 'buts') return; if (!e.jeu) p.then(() => n === demande && ici.e === 'buts' && e.jeu?.length && lancerBut());
    setTimeout(() => ici.e === 'buts' && dessiner(), 0);
  }
  for (const i of [ici.i + 1, ici.i - 1]) if (L[i]) suiteDuBut(...L[i]);
  const [h, a] = tenuesMatch(m), dom = e.eq === m.h.id;
  monde.stade(kit(m.h.id, {}, m.h.n)); monde.scene('stade'); monde.fermerToit(); monde.vue(vueBut);
  monde.rejouer({ sobre: sobre(m), type: e.t, tir: e.tir, passe: !!e.x || e.t === 'G' && !e.tir, graine: graine(m.id + e.mn + e.j), jeu: e.jeu, but: { ...(e.buteur || { id: 'buteur', no: '', nom: (e.j || '').replace(/^\S\.\s/, '') }), gardien: e.t === 'O' && !!m.comp?.[dom ? 'a' : 'h']?.j.some(x => x.p === 'G' && memes(x.n, e.j)) }, clubs: dom ? [m.h.id, m.a.id] : [m.a.id, m.h.id] }, dom ? h : a, dom ? a : h);
}
/* ---------- joueurs ---------- */
const drapeau = j => j.dr ? `<img class="dr" src="${esc(j.dr)}" alt="" loading="lazy">` : '';
const nomDos = j => (j.nom || j.nn).slice(0, 14);
const kitJ = (j, etiq) => kit(j.eq, { joueur: true, dosNom: nomDos(j), dosNum: String(j.no || ''), etiq, jid: j.id });
function ligneJ(j, v, t, r) {
  const c = `${r ? `<i class="rg">${r}</i>` : ''}${img({ id: j.eq })}<span><b>${esc(j.nn)}</b><small>${t}</small></span>${v !== '' ? `<strong>${v}</strong>` : I.d}`;
  return `<li style="--c1:${j.coul || '#' + teinte(j.eq)}">${j.lg ? `<button data-pl="${j.id}" data-eq="${j.eq}">${c}</button>` : `<div>${c}</div>`}</li>`;
}
/* Ce que montre la liste : une recherche, l'effectif d'un club ou le classement d'une mesure */
function listeJ() {
  const s = ici, q = cle(s.r || '').trim(), L = s.club ? [...joueurs.values()].filter(j => j.eq === s.club) : joueursDe(s.l);
  if (q) return L.filter(j => cle(j.nn).includes(q)).sort((a, b) => b.s.mat - a.s.mat).slice(0, 40);
  if (s.club) return L.sort((a, b) => 'GDMF'.indexOf(a.p) - 'GDMF'.indexOf(b.p) || b.s.mat - a.s.mat);
  return classerJ(L, s.k).slice(0, 40);
}
function corpsJ(L) {
  const s = ici, n = clubsDe(s.l).filter(e => clubsLus.has(e)).length, t = clubsDe(s.l).length; let pr = null, rg = 0, po = '';
  if (!L.length) return `<li class="note">${s.panne ? 'Les joueurs ne se chargent pas pour le moment. Vérifie ta connexion, puis reviens.' : (s.club ? clubsLus.has(s.club) : n === t) ? 'Aucun joueur trouvé.' : 'Les joueurs arrivent…'}</li>`;
  return L.map((j, i) => {
    const m = s1(j.s.mat || 0, 'match', 'matchs');
    if (s.club && !s.r) { const h = j.p !== po ? `<li class="mois">${(POSTES[po = j.p] || 'Autre') + 's'}</li>` : ''; return h + ligneJ(j, j.no || '', `${m}${j.s.but ? ', ' + s1(j.s.but, 'but') : ''}${j.s.pas ? ', ' + s1(j.s.pas, 'passe déc.', 'passes déc.') : ''}`); }
    if (s.r) return ligneJ(j, '', `${court({ id: j.eq })}, ${(POSTES[j.p] || '').toLowerCase()}, ${m}`);
    if (j.s[s.k] !== pr) { rg = i + 1; pr = j.s[s.k]; } return ligneJ(j, j.s[s.k], `${court({ id: j.eq })}, ${m}`, rg);
  }).join('') + (!s.club && n < t ? `<li class="note">${n} clubs sur ${t} chargés…</li>` : '');
}
const TETES = 7;
function railJ() { const L = listeJ().filter(j => !ici.club || j.s.mat).slice(0, TETES), c = L.map(j => j.id) + (ici.club ? 'c' : ici.k); if (!L.length || C.dataset.rail === c) return; C.dataset.rail = c; ici.i = 0; monde.maillots(L.map(j => kitJ(j, ici.club || ici.r ? null : [String(j.s[ici.k]), MESURES[ici.k][1]])), 'rail', 0); teinter(L[0].eq, ''); }
async function remplirJ() {
  const s = ici, maj = () => { if (ici !== s) return; const l = C.querySelector('.lj'); if (l) l.innerHTML = corpsJ(listeJ()); }, fin = () => { if (ici === s) { maj(); railJ(); } };
  try { if (s.club) await effectif(s.club); else if (await chargerLigue(s.l, maj)) s.panne = !joueursDe(s.l).length; } catch { s.panne = true; } fin();
}
const ouvrirJ = async (id, eq) => {
  if (ici.duel) return ouvrirDuel(ici.duel, id, eq);
  if (!joueurs.has(id)) { aide('Un instant…'); await effectif(eq).catch(() => {}); aide(''); } if (!joueurs.has(id)) return aide('Ce joueur n’est plus dans l’effectif du club');
  const s = { e: 'joueur', j: id }; aller(s); const j = joueurs.get(id), maj = () => ici === s && dessiner();
  await Promise.allSettled([detailJ(j).then(maj), journalJ(j).then(maj), chargerLigue(j.lg).then(maj)]); s.fini = true; maj();
};
const ouvrirDuel = async (a, b, eq) => {
  if (!joueurs.has(b)) await effectif(eq).catch(() => {}); if (!joueurs.has(b) || a === b) return; const s = { e: 'duel', a, b }; if (ici.duel) ici = pile.pop() || ici; aller(s);
  await Promise.allSettled([a, b].map(x => detailJ(joueurs.get(x)))); if (ici === s) dessiner();
};
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
/* Une coupe nationale : tous ses matchs, tour par tour, sans choisir de jour */
function coupe(neuf, chips) {
  const T = toursDe(filtre), v = vedette(); if (v) { if (neuf) duel3D(v); teinter(v.h.id, ''); }
  C.innerHTML = chips + T.map(t => `<section class="ligue"><h3>${logoComp(t.lg)}${t.n}</h3>${t.M.map(m => ligneMatch(m, true)).join('')}</section>`).join('') + `<p class="note">${filtre === 'bel.cup' ? 'Demi-finales du 2 au 4 mars et du 20 au 22 avril. Source : RBFA et TheSportsDB.' : source()}</p>`;
}
/* ---------- écrans ---------- */
const ECRANS = {
  vestiaire(neuf) {
    const L = clubs(ici.l); ici.i = Math.min(ici.i, L.length - 1); const id = L[ici.i];
    if (neuf) { monde.scene('vestiaire'); monde.maillots(L.map(kitClub), 'rail', ici.i); }
    teinter(id, court({ id })); if (neuf) suivreIci(); const P = panneauClub(id); clearTimeout(tSuite); tSuite = 0; C.innerHTML = `<div class="essentiel">${P.chips}<div class="tete-club">${P.tete}</div></div>${P.suite()}`;
  },
  matchs(neuf) {
    const chips = `<div class="chips" role="group" aria-label="Compétition">${[['tout', 'Tout'], ...rangees().map(l => [l.k, PRO[l.k] || l.n])].map(([k, t]) => `<button data-filtre="${k}" aria-pressed="${filtre === k}">${logoComp(k)}${t}</button>`).join('')}</div>`;
    if (estCoupe(filtre)) return coupe(neuf, chips);
    const v = vedette(), J = Array.from({ length: 76 }, (_, i) => plus(vrai(), i - 30)), direct1 = sel === vrai() && filtre === 'tout' ? enDirect().filter(m => LIGUES.some(l => matchsDe(l).includes(m) || !(cache.get(sel)?.[m.lg] || []).includes(m))) : [], mien = m => fav(m.h.id) || fav(m.a.id), miens = filtre === 'tout' ? [...new Set([...direct1, ...visibles().flatMap(matchsDe)].filter(mien))].sort((a, b) => (b.etat === 'in') - (a.etat === 'in') || a.date.localeCompare(b.date)) : [], live = direct1.filter(m => !miens.includes(m)), blocs = visibles().map(l => [l, matchsDe(l).filter(m => !live.includes(m) && !miens.includes(m))]).filter(b => b[1].length), con = joursConnus(), av = con.filter(j => j < sel).pop(), ap = con.find(j => j > sel);
    /* Le direct peut apporter un autre match vedette : les maillots suivent */
    const autre = neuf || enVedette !== v?.id; enVedette = v?.id;
    if (v) { if (autre) duel3D(v); teinter(v.h.id, ''); } else if (autre) { monde.scene('vestiaire'); monde.maillots(clubs('favoris').map(kitClub), 'rail', 0); teinter(clubs('favoris')[0], ''); }
    const absent = !direct && !cache.has(sel) && aMatch(sel), bt = j => j ? `<button class="btn p" data-j="${j}">${maj1(fmt(jour(j), { weekday: 'long', day: 'numeric', month: 'long' }))}</button>` : '';
    const sx = C.querySelector('.jours')?.scrollLeft;
    C.innerHTML = `${chips}<div class="jours">${[...new Set(J.map(j => j.slice(0, 7)))].map(x => `<div class="mo"><span>${maj1(fmt(jour(x + '-01'), { month: 'long', year: 'numeric' }))}</span><div>${J.filter(j => j.startsWith(x)).map(j => `<button data-j="${j}" class="${aMatch(j) ? 'm' : ''}${j === vrai() ? ' v' : ''}" aria-pressed="${j === sel}" aria-label="${fmt(jour(j), { weekday: 'long', day: 'numeric', month: 'long' })}">${fmt(jour(j), { weekday: 'short' }).replace('.', '')}<b>${jour(j).getDate()}</b><i></i></button>`).join('')}</div></div>`).join('')}</div><div class="tete"><h2>${titreJour()}</h2>${sel !== vrai() ? '<button class="lien" data-j="' + vrai() + '">Aujourd’hui</button>' : ''}</div>` +
      (miens.length ? `<section class="ligue miens"><h3>Mes équipes</h3>${miens.map(ligneMatch).join('')}</section>` : '') +
      (live.length ? `<section class="ligue live"><h3>${point}En direct</h3>${live.map(ligneMatch).join('')}</section>` : '') +
      (blocs.map(([l, r]) => { const un = l.src.length > 1 && new Set(r.map(m => m.lg)).size === 1; return `<section class="ligue"><h3>${logoComp(un ? r[0].lg : l.k)}${un ? COMPET[r[0].lg] : l.n}</h3>${r.map(ligneMatch).join('')}</section>`; }).join('') || (live.length || miens.length) && ' ' || `<div class="vide"><b>${absent ? 'Journée absente de l’aperçu' : 'Pas de match ce jour-là'}</b>${absent ? 'La version en ligne chargera toutes les dates.' : 'Tes championnats sont au repos.'}${bt(ap)}${bt(av)}</div>`) + `<p class="note">${source()}</p>`;
    const s = C.querySelector('.jours'), b = s.querySelector('[aria-pressed=true]'); s.scrollLeft = sx ?? 0;
    /* À l'arrivée, le jour montré est calé à gauche, sous son mois. Un autre jour touché ensuite se place au milieu ; aujourd'hui revient toujours à gauche */
    const arrive = sx === undefined || recaler, g = b ? b.offsetLeft - 14 : 0, cx = sel === vrai() ? g : g + 39 - s.clientWidth / 2; recaler = false; if (arrive) s.scrollLeft = g; else if (neuf) s.scrollTo({ left: cx, behavior: 'smooth' });
  },
  joueurs(neuf) {
    const s = ici; if (neuf) { monde.scene('vestiaire'); delete C.dataset.rail; }
    const cl = s.club && court({ id: s.club }); $('titre').innerHTML = s.duel ? `Choisir l’adversaire<small>Pour affronter ${esc(joueurs.get(s.duel)?.nn)}</small>` : cl ? `${esc(cl)}<small>L’effectif</small>` : '';
    C.innerHTML = (s.club ? '' : `<div class="chips" role="group" aria-label="Championnat">${[['favoris', 'Mes équipes'], ...pros()].map(([k, t]) => `<button data-jl="${k}" aria-pressed="${s.l === k}">${logoComp(k)}${t}</button>`).join('')}</div>`) +
      `<label class="cher"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.500"/><path d="m16 16 4 4"/></svg><input id="cher" type="search" placeholder="Chercher un joueur" autocomplete="off" autocorrect="off" enterkeyhint="search" value="${esc(s.r || '')}"></label>` +
      (s.club ? '' : `<div class="mes" role="group" aria-label="Classer par">${Object.entries(MESURES).map(([k, t]) => `<button data-jm="${k}" aria-pressed="${s.k === k}">${t[0]}</button>`).join('')}</div>`) + `<ul class="lj">${corpsJ(listeJ())}</ul><p class="note">Championnat, saison ${SAISON}-${String(SAISON + 1).slice(2)}. Source : ESPN.</p>`;
    { const m = C.querySelector('.mes'), b = m?.querySelector('[aria-pressed=true]'); if (b) m.scrollLeft = b.offsetLeft - m.offsetLeft - 80; }
    if (neuf) { railJ(); if (!C.dataset.rail) monde.maillots((s.club ? [s.club] : clubs('favoris')).map(kitClub), 'rail', 0); remplirJ(); }
  },
  joueur(neuf) {
    const j = joueurs.get(ici.j), s = j.s, d = details.get(j.id), G = journaux.get(j.id), gar = j.p === 'G'; if (neuf) { monde.scene('vestiaire'); monde.maillots([kitJ(j)], 'rail', 0); } teinter(j.eq, '');
    $('titre').innerHTML = `${esc(court({ id: j.eq }))}<small>${COMPET[j.lg]}</small>`;
    const T = (v, t) => `<div><b>${v}</b><small>${t}</small></div>`, plein = complet(j.lg), R = Object.entries(MESURES).filter(([k]) => k !== 'jau').map(([k, t]) => [rangJ(j, k), t[2], k]).filter(r => r[0] && r[0] <= 30).sort((a, b) => a[0] - b[0]).slice(0, 4);
    const N = (gar ? [] : ['but', 'pas', 'tir', 'cad', 'sub']).map(k => [k, plein ? niveau(j, k) : null]).filter(x => x[1] !== null);
    const D = d ? [['Titularisations', d.tit], ['Passes réussies', d.pr, d.pt && pct(d.pr, d.pt) + ' %'], ['Passes menant à un tir', d.cle], ['Grosses occasions créées', d.occ], ['Ballons touchés', d.tou], ['Dont dans la surface adverse', d.sur], ['Tacles réussis', d.tac, d.tat && `sur ${d.tat}`], ['Interceptions', d.int], ['Ballons récupérés', d.rec], ['Dégagements', d.deg], ['Duels gagnés', d.dg, d.dt && pct(d.dg, d.dt) + ' %'], ['Matchs sans encaisser', gar || j.p === 'D' ? d.cs : 0], ['Fautes commises', s.fau], ['Cartons jaunes', s.jau], ['Cartons rouges', s.rou]].filter(x => x[1] > 0) : [];
    C.innerHTML = `<div class="club"><div><h1 class="${j.nn.length > 14 ? 'l' : ''}">${esc(j.nn)}</h1><p>${drapeau(j)}${[POSTES[j.p], j.age && j.age + ' ans', j.t && vg(j.t / 100) + ' m'].filter(Boolean).join(', ')}</p></div></div>` +
      `<div class="quatre">${gar ? T(s.arr || 0, 'arrêts') + T(s.enc || 0, 'encaissés') : T(s.but || 0, s.but > 1 ? 'buts' : 'but') + T(s.pas || 0, s.pas > 1 ? 'passes déc.' : 'passe déc.')}${T(s.mat || 0, s.mat > 1 ? 'matchs' : 'match')}${T(d?.min || '–', 'minutes')}</div>` +
      `<div class="duo"><button class="btn p" data-comparer="${j.id}">Comparer</button><button class="btn" data-club="${j.eq}">Son club</button></div>` +
      (R.length ? `<h3 class="s">Ses rangs en ${PRO[j.lg]}</h3><div class="rangs">${R.map(([r, t, k]) => `<button data-jvers="${k}" data-l="${j.lg}"><b>${r === 1 ? '1er' : r + 'e'}</b><span>${t}</span></button>`).join('')}</div>` : '') +
      (N.length ? `<h3 class="s">Face aux autres ${(POSTES[j.p] || 'joueur').toLowerCase()}s</h3><div class="niv">${N.map(([k, v]) => `<div><span>${MESURES[k][0]}</span><span>${v >= 50 ? `mieux que ${v} %` : `moins bien que ${100 - v} %`}</span><p><i style="width:${Math.max(3, v)}%"></i></p></div>`).join('')}</div><p class="note">Par match joué, comparé aux joueurs du même poste qui jouent régulièrement.</p>` : '') +
      (G?.length ? `<h3 class="s">Ses derniers matchs</h3><ul class="lst jrn">${G.slice(0, 8).map(g => `<li style="--c1:#${teinte(g.o)}"><${parId.has(g.id) ? `button data-m="${g.id}"` : 'div'}><time>${fmt(new Date(g.d), { day: 'numeric', month: 'short' })}</time>${img({ id: g.o, n: g.on })}<span><b>${esc(court({ id: g.o, n: g.on }))}</b><small>${faits(g.s, 2) || 'Rien de marquant'}</small></span><strong>${g.h}-${g.a}</strong><i class="r ${g.r}">${g.r}</i></${parId.has(g.id) ? 'button' : 'div'}></li>`).join('')}</ul>` : '') +
      (D.length ? `<h3 class="s">Sa saison en détail</h3><dl class="det">${D.map(([t, v, x]) => `<div><dt>${t}</dt><dd>${v}${x ? ` <small>${x}</small>` : ''}</dd></div>`).join('')}</dl>` : '') + (!d && !ici.fini ? '<p class="note">Le détail se charge…</p>' : '') + '<p class="note">Championnat uniquement. Source : ESPN.</p>';
  },
  duel(neuf) {
    const A = joueurs.get(ici.a), B = joueurs.get(ici.b), a = details.get(A.id) || {}, b = details.get(B.id) || {};
    if (neuf) { monde.scene('vestiaire'); const k = kitJ(B); if (A.eq === B.eq || loin(tenue(A.eq)[0], tenue(B.eq)[0]) < 60) k.etiq = null; monde.maillots([kitJ(A), k], 'duel'); } teinter(A.eq, '');
    const L = [['Buts', A.s.but, B.s.but], ['Passes décisives', A.s.pas, B.s.pas], ['Matchs', A.s.mat, B.s.mat, 0], ['Minutes', a.min, b.min, 0], ['Tirs', A.s.tir, B.s.tir], ['Tirs cadrés', A.s.cad, B.s.cad], ['Fautes subies', A.s.sub, B.s.sub], ['Passes réussies', pct(a.pr, a.pt), pct(b.pr, b.pt), 1, ' %'], ['Tacles réussis', a.tac, b.tac], ['Interceptions', a.int, b.int], ['Duels gagnés', pct(a.dg, a.dt), pct(b.dg, b.dt), 1, ' %'], ['Grosses occasions créées', a.occ, b.occ], ['Arrêts', A.s.arr, B.s.arr], ['Cartons jaunes', A.s.jau, B.s.jau, -1]].map(x => [x[0], x[1] || 0, x[2] || 0, x[3] ?? 1, x[4] || '']).filter(x => x[1] + x[2] > 0 && !(x[0] === 'Duels gagnés' && !(x[1] && x[2])) && !(['Interceptions', 'Grosses occasions créées'].includes(x[0]) && A.lg !== B.lg));
    let p = 0, q = 0; for (const [, x, y, s] of L) if (s && x !== y) (x - y) * s > 0 ? p++ : q++;
    $('titre').innerHTML = `Le duel<small>${A.lg === B.lg ? COMPET[A.lg] : 'Chacun dans son championnat'}</small>`; const t = j => `<button data-pl="${j.id}" data-eq="${j.eq}">${esc(j.n)}<small>${esc(court({ id: j.eq }))}</small></button>`;
    C.innerHTML = `<div class="score">${t(A)}<div><strong>${p}-${q}</strong><small>stats gagnées</small></div>${t(B)}</div><div class="bloc duelst" style="--c1:var(--bleu);--c2:color-mix(in srgb,var(--doux) 75%,transparent)"><div class="st">${L.map(([n, x, y, s, u]) => `<div class="${s && x !== y ? (x - y) * s > 0 ? 'ga' : 'gb' : ''}"><span>${x}${u}</span><span>${n}</span><span>${y}${u}</span><p><i style="width:${x / (x + y) * 100}%"></i><i style="width:${y / (x + y) * 100}%"></i></p></div>`).join('')}</div></div><button class="btn" data-comparer="${A.id}">Changer d’adversaire</button><p class="note">Totaux de la saison en championnat. Matchs et minutes ne comptent pas dans le score. Source : ESPN.</p>`;
  },
  question(neuf) {
    const { club: id, q } = ici, c = court({ id }); if (neuf) { monde.scene('vestiaire'); monde.maillots([kit(id)], 'rail', 0); } teinter(id, ''); $('titre').innerHTML = `${esc(c)}<small>Pose ta question</small>`;
    const r = ici.pret ? repondre(id, q, c) : { t: '…', h: '', n: 'L’app relit tous les matchs de la saison.' };
    C.innerHTML = `<p class="qn">${QUESTIONS[q]}</p><h2 class="rep" aria-live="polite">${esc(r.t)}</h2>${r.L ? `<ul class="lj">${r.L.map((j, i) => ligneJ(j, j.s.but + j.s.pas, [j.s.but && s1(j.s.but, 'but'), j.s.pas && s1(j.s.pas, 'passe déc.', 'passes déc.')].filter(Boolean).join(', '), i + 1)).join('')}</ul>` : r.h}<p class="note">${r.n}</p><div class="qs v">${questionsDe(id).filter(([k]) => k !== q).map(([k, t]) => `<button data-q="${k}" data-qc="${id}"><b>${t}</b></button>`).join('')}</div>`;
  },
  match(neuf) { const m = parId.get(ici.m); if (neuf) duel3D(m); teinter(m.h.id, ''); $('titre').innerHTML = `${COMPET[m.lg]}<small>${dlong(m)}</small>`; C.innerHTML = fiche(m); },
  classement(neuf) {
    const l = ici.l, T = tables[l] || []; ici.i ??= Math.max(0, T.findIndex(x => fav(x.id))); const vu = T[ici.i]?.id;
    if (neuf) { monde.scene('vestiaire'); monde.maillots(T.map(x => kitClub(x.id)), 'rail', ici.i); }
    if (vu) teinter(vu, rangDe(vu)); if (neuf) suivreIci(); const Z = new Map();
    C.innerHTML = `<div class="chips">${pros().map(([k, n]) => `<button data-cl="${k}" aria-pressed="${k === l}">${logoComp(k)}${n}</button>`).join('')}</div><table><thead><tr><th>#</th><th>Équipe</th><th>J</th><th>+/-</th><th>Pts</th></tr></thead><tbody>${T.map((x, i) => { const z = zone(x.z), d = x.bp - x.bc; if (z) Z.set(z[1], z[2]); return `<tr class="${i === ici.i ? 'vu' : fav(x.id) ? 'moi' : ''}"><td><i class="${z ? 'z' : ''}" ${z ? `style="--z:${z[2]}"` : ''}>${x.rg}</i></td><td><button data-rang="${i}">${img(x)}${esc(nom(x))}${I.d}</button></td><td>${x.j}</td><td>${d > 0 ? '+' : ''}${d}</td><td>${x.pts}</td></tr>`; }).join('')}</tbody></table><div class="leg">${[...Z].map(([n, c]) => `<span><i style="--z:${c}"></i>${n}</span>`).join('')}</div><p class="note">${source()}</p>`;
  },
  stade(neuf) {
    const m = ici.m && parId.get(ici.m), id = m ? m.h.id : ici.club, dom = m || [...avenir(id), ...passes(id)].find(x => x.h.id === id && x.lg !== 'ita.super_cup'), n = avenir(id).find(x => x.h.id === id);
    if (neuf) { monde.stade(kit(id, {}, m?.h.n)); monde.scene('stade'); monde.fermerToit(); monde.entrer(); monde.spot(ici.spot || 'drone'); aide('Touche un endroit pour t’y rendre'); }
    $('titre').innerHTML = `${esc(dom?.stade || STADES[id]?.nom || `Stade de ${nom({ id })}`)}<small>${esc(m ? nom(m.h) : NOMS[id])}</small>`; const s = ici.spot || 'drone';
    C.innerHTML = `${monde.couvert ? `<button class="sw toit" role="switch" aria-checked="${monde.toitOuvert}" data-toit><span>Ouvrir le toit</span><i></i></button>` : ''}<div class="seg" role="group" aria-label="Point de vue">${[['drone', 'Drone'], ['virage', 'Virage'], ['tribune', 'Tribune'], ['pelouse', 'Pelouse']].map(([k, t]) => `<button data-spot="${k}" aria-pressed="${s === k}">${t}</button>`).join('')}</div>${n && !m ? `<button class="carte" data-m="${esc(n.id)}">${img(n.a)}<span><b>Prochain match ici : ${esc(court(n.a))}</b><small>${dlong(n)}, ${hh(n)}</small></span><strong class="j">${jmoins(n)}</strong></button>` : ''}<p class="note">${STADES[id]?.precis ? 'Modélisé d’après des photos et plans du vrai stade.' : STADES[id] ? 'Version simplifiée du vrai stade, à affiner.' : 'Stade générique aux couleurs du club.'}${STADES[id]?.note ? ' ' + STADES[id].note : ''}</p>`;
  },
  buts(neuf) {
    const L = listeButs(), [m, e] = L[ici.i]; if (neuf) lancerBut();
    const av = buts(m).slice(0, buts(m).indexOf(e) + 1), sh = av.filter(x => x.eq === m.h.id).length; $('titre').innerHTML = `${esc(court(m.h))} ${sh}-${av.length - sh} ${esc(court(m.a))}<small>${COMPET[m.lg]}, ${dcourt(m)}</small>`;
    C.innerHTML = `${pastilleBut(e, m)}<div class="but-h"><strong>${esc(e.mn)}</strong><div><h2>${esc(e.j || 'Buteur inconnu')}</h2><p>${esc(recit(e, m))}</p></div>${img((e.eq === m.h.id) === (e.t !== 'O') ? m.h : m.a)}</div><div class="barre"><i id="prog"></i></div><div class="seg" role="group" aria-label="Caméra">${[['tele', 'Télé'], ['but', 'But'], ['buteur', 'Buteur'], ['ballon', 'Ballon']].map(([k, t]) => `<button data-vue="${k}" aria-pressed="${vueBut === k}">${t}</button>`).join('')}</div>${videos[m.id] ? videoMatch(m, true) : ''}<div class="ctl"><button class="btn" data-pas="-1" aria-label="But précédent" ${ici.i ? '' : 'disabled'}>${I.g}</button><button class="btn${videos[m.id] && m.etat === 'post' ? '' : ' p'}" data-rejouer>${I.play}Rejouer</button><button class="btn" data-pas="1" aria-label="But suivant" ${ici.i < L.length - 1 ? '' : 'disabled'}>${I.d}</button></div>${videos[m.id] ? '' : videoMatch(m, true)}${sourceBut(e, m)}`;
  },
  compo(neuf) {
    const m = parId.get(ici.m), K = tenuesMatch(m), O = probable(m), Q = feuille(m); $('titre').innerHTML = `${esc(court(m.h))} - ${esc(court(m.a))}<small>${O ? 'Onze probable' : 'Onze de départ et changements'}</small>`;
    if (neuf) {
      const L = []; for (const [k, dom] of [['h', true], ['a', false]]) { const S = lignesDe(Q[k]); S.forEach((l, i) => l.forEach((x, c) => { const s = dom ? 1 : -1, n = l.length; L.push({ x: s * (-48.5 + i * 41 / Math.max(1, S.length - 1)), z: s * (c - (n - 1) / 2) * (n >= 4 ? 62 / n : 18), nom: x.n.replace(/^\S\.\s/, ''), no: x.no, id: m[k].id, gardien: x.p === 'G', ...faitsDe(m, m[k].id, x.n), sub: remplacants(m, m[k].id, x.n), kit: x.p === 'G' ? (dom ? ['8ef0d2', '16161a', 'u'] : ['f08a3c', '16161a', 'u']) : K[dom ? 0 : 1] }); })); }
      monde.stade(kit(m.h.id, {}, m.h.n)); monde.scene('stade'); monde.fermerToit(); monde.entrer(); monde.spot('compo'); monde.compo(L); monde.toit(true, .45);
    }
    const f = k => Q[k].f ? `En ${esc(Q[k].f)}` : 'Système non précisé'; C.innerHTML = `<div class="score"><button data-club="${m.h.id}">${esc(court(m.h))}<small>${f('h')}, en bas</small></button><span></span><button data-club="${m.a.id}">${esc(court(m.a))}<small>${f('a')}, en haut</small></button></div>` + (O ? `<p class="note c">Estimation de l’app${O.src.length ? ', avec ' + O.src.map(x => esc(x[0])).join(' et ') : ''}</p>` : '');
  }
};
const source = () => direct ? `Résultats ESPN, à jour à ${fmt(dernierMaj, { hour: '2-digit', minute: '2-digit' })}.` : 'Aperçu avec les données ESPN du 24 décembre. Le direct s’active dans la version hébergée.';

/* ---------- réglages ---------- */
function reglages() {
  $('reglages').innerHTML = `<div class="tete"><h2>Réglages</h2><button class="rond" data-fermer aria-label="Fermer">${I.x}</button></div><div class="seg" role="group" aria-label="Apparence">${[['auto', 'Automatique'], ['jour', 'Jour'], ['nuit', 'Nuit']].map(([k, n]) => `<button data-th="${k}" aria-pressed="${prefs.theme === k}">${n}</button>`).join('')}</div><button class="sw" role="switch" aria-checked="${prefs.europe}" data-eu><span>Tous les matchs européens<small>Sinon, seulement ceux de tes équipes</small></span><i></i></button>` +
    `<details class="ord"${ordOuvert ? ' open' : ''}><summary><span>Ordre des championnats<small>${ordDit()}</small></span>${I.bas}</summary><ol>${rangees().map(l => `<li data-o="${l.k}">${logoComp(l.k)}<span>${PRO[l.k] || l.n}</span><button class="pg" aria-label="Déplacer ${PRO[l.k] || l.n}, flèches haut et bas"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9h14M5 15h14"/></svg></button></li>`).join('')}</ol><button class="lien" data-ordre0 ${prefs.ordre ? '' : 'hidden'}>Revenir à l’ordre conseillé</button></details>` +
    `<div id="mes">${mesEquipes()}</div>` + '<p class="note">Les logos appartiennent aux clubs.</p>';
}
/* Équipes favorites : celles qu'on a en haut, puis tous les clubs du championnat choisi. Toucher ajoute ou retire */
let ligueFav = '';
function mesEquipes() {
  const l = ligueFav ||= ligueDe(favIds()[0]) || pros()[0][0], b = (id, n) => `<button data-e="${id}" aria-pressed="${fav(+id)}">${fav(+id) ? ETOILE : ''}${img({ id })}${esc(n)}</button>`;
  return `<h3 class="s">Mes équipes</h3><p class="note">Touche un club pour l’ajouter ou le retirer, dans tous les championnats.</p><div class="eq miennes">${favIds().map(id => b(id, court({ id }))).join('')}</div><div class="chips" role="group" aria-label="Championnat">${pros().map(([k, t]) => `<button data-lf="${k}" aria-pressed="${k === l}">${logoComp(k)}${t}</button>`).join('')}</div><div class="eq">${Object.entries(TEAMS[l]).sort((x, y) => x[1].localeCompare(y[1])).map(([id, n]) => b(id, n)).join('')}</div>`;
}
function refaireMes() { const M = $('mes'); if (!M) return; const x = M.querySelector('.chips')?.scrollLeft; M.innerHTML = mesEquipes(); M.querySelector('.chips').scrollLeft = x || 0; }
/* → vrai si le changement est fait. Il reste toujours au moins un favori */
function basculer(id) {
  const la = fav(id); if (la && favIds().length === 1) return dire('Garde au moins une équipe favorite'); if (!la && favIds().length >= FAVS_MAX) return dire(`Douze équipes favorites au maximum`);
  prefs.favs = la ? favIds().filter(x => x !== id) : [...favIds(), id]; garder();
  if (!la && direct) Promise.allSettled([completerFavs([id]), suivre(ligueDe(id))]).then(() => { if (['vestiaire', 'matchs'].includes(ici.e) && !doigt) dessiner(); });
  return true;
}
function dire(t) { const n = $('reglages').open && $('mes')?.querySelector('.note'); if (n) n.textContent = t + '.'; else aide(t); return false; }
/* Ordre des championnats : on tire la poignée. Ce sont les voisins qui changent de place, la ligne tenue reste sous le doigt */
let ordOuvert = false;
const ordDit = () => rangees().slice(0, 3).map(l => PRO[l.k] || l.n).join(', ') + '…';
function noterOrdre() {
  const o = [...$('reglages').querySelectorAll('[data-o]')].map(x => x.dataset.o); if (o.join() === ORDRE.join()) delete prefs.ordre; else prefs.ordre = o; garder();
  $('reglages').querySelector('.ord small').textContent = ordDit(); $('reglages').querySelector('[data-ordre0]').hidden = !prefs.ordre; if (RACINES.includes(ici.e)) dessiner();
}
{ const R = $('reglages'); let t = null;
  const suivre1 = () => { if (!t) return; const { li } = t, haut = () => li.getBoundingClientRect().top - t.dy;
    for (let v; (v = li.nextElementSibling) && t.y - t.prise > haut() + v.offsetHeight * .6;) li.before(v); for (let v; (v = li.previousElementSibling) && t.y - t.prise < haut() - v.offsetHeight * .6;) li.after(v);
    t.dy = t.y - t.prise - haut(); li.style.transform = `translateY(${t.dy}px)`; };
  const bord = () => { if (!t) return; const b = R.getBoundingClientRect(), v = t.y < b.top + 60 ? -7 : t.y > b.bottom - 60 ? 7 : 0; if (v) { R.scrollTop += v; suivre1(); } t.r = requestAnimationFrame(bord); };
  R.addEventListener('toggle', e => { if (e.target.matches('.ord')) ordOuvert = e.target.open; }, true);
  R.addEventListener('pointerdown', e => { const p = e.target.closest('.pg'); if (!p || t) return; const li = p.closest('li'); t = { id: e.pointerId, li, dy: 0, y: e.clientY, prise: e.clientY - li.getBoundingClientRect().top }; li.classList.add('tenu'); t.r = requestAnimationFrame(bord); });
  addEventListener('pointermove', e => { if (t?.id === e.pointerId) { t.y = e.clientY; suivre1(); } });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (t?.id !== e.pointerId) return; cancelAnimationFrame(t.r); t.li.style.transform = ''; t.li.classList.remove('tenu'); t = null; noterOrdre(); });
  R.addEventListener('keydown', e => { const p = e.target.closest?.('.pg'), li = p?.closest('li'); if (!li || !['ArrowUp', 'ArrowDown'].includes(e.key)) return; e.preventDefault(); const v = e.key === 'ArrowUp' ? li.previousElementSibling : li.nextElementSibling; if (v) { e.key === 'ArrowUp' ? li.after(v) : li.before(v); noterOrdre(); } });
}
/* ---------- actions ---------- */
async function ouvrirMatch(id) { aller({ e: 'match', m: id }); const voir = () => ici.e === 'match' && ici.m === id && dessiner(); await Promise.allSettled([completer(parId.get(id)).then(voir), chargerAvant(parId.get(id)).then(voir)]); }
async function poser1(club, q) {
  const s = { e: 'question', club, q }; if (ici.e === 'question') { ici = s; dessiner(true); } else aller(s);
  await Promise.allSettled([q === 'chance' ? chargerXg(club) : chargerSaison(ligueDe(club)), q === 'qui' && effectif(club)]); s.pret = true; if (ici === s) dessiner();
}
/* Arriver sur Matchs : toujours aujourd'hui, toutes les compétitions, la date à gauche (choix de Santo) */
let recaler = false;
function arriver() { sel = vrai(); filtre = 'tout'; recaler = true; aller({ e: 'matchs' }); }
async function choisirJour(j) { sel = j; const y = F.scrollTop; dessiner(true); F.scrollTop = Math.min(y, $('vide').offsetHeight); if (direct) try { await charger(j); if (sel === j && ici.e === 'matchs') dessiner(true); } catch {} }
document.addEventListener('click', e => {
  /* À l'accueil, toucher la zone du club, hors des boutons, monte la feuille */
  if (ouvert1 && !ouvert && F.scrollTop < 20 && e.target.closest('#panneau') && !e.target.closest('#contenu button')) return monter(true);
  const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
  if (d.aller && d.aller === ici.e && F.scrollTop > 20) ouvert1 ? monter(false) : glisser(0);
  else if (d.aller === 'matchs') arriver();
  else if (d.aller) aller(d.aller === 'vestiaire' ? { e: 'vestiaire', l: 'favoris', i: 1 } : d.aller === 'joueurs' ? { e: 'joueurs', l: 'favoris', k: 'but', i: 0 } : { e: 'classement', l: pros()[0][0] });
  else if (b.id === 'logo') arriver();
  else if (b.id === 'retour') reculer();
  else if (b.id === 'poignee') ouvert1 ? monter(F.scrollTop <= 20) : glisser(F.scrollTop > 20 ? 0 : cran());
  else if (b.id === 'mode') { prefs.theme = nuit() ? 'jour' : 'nuit'; garder(); theme(); }
  else if (b.id === 'son') { const v = b.ariaPressed !== 'true'; b.ariaPressed = v; b.ariaLabel = v ? 'Couper l’ambiance du stade' : 'Activer l’ambiance du stade'; monde.son(v); }
  else if (b.id === 'reg') { reglages(); $('reglages').showModal(); }
  else if ('fermer' in d) $('reglages').close();
  else if (d.rail) { ici = { ...ici, l: d.rail, i: d.rail === 'favoris' ? 1 : 0 }; dessiner(true); }
  else if (d.jl) { ici = { ...ici, l: d.jl, i: 0, r: '', panne: false }; dessiner(true); }
  else if (d.jm) { ici = { ...ici, k: d.jm, r: '', i: 0 }; const y = F.scrollTop; dessiner(true); F.scrollTop = y; }
  else if (d.pl) ouvrirJ(+d.pl, +d.eq);
  else if (d.eff) aller({ e: 'joueurs', garde: true, club: +d.eff, l: ligueDe(+d.eff), k: 'but', i: 0 });
  else if (d.jvers) aller({ e: 'joueurs', garde: true, l: d.l, k: d.jvers, i: 0 });
  else if (d.comparer) { const j = joueurs.get(+d.comparer); if (ici.e === 'duel') { const p = pile.pop(); if (p) ici = p; } aller({ e: 'joueurs', garde: true, duel: j.id, l: j.lg, k: j.p === 'G' ? 'arr' : 'but', i: 0 }); }
  else if (d.q) poser1(+d.qc, d.q);
  else if (d.filtre) { filtre = d.filtre; dessiner(true); if (direct && estCoupe(filtre)) (filtre === 'bel.cup' ? chargerBelge() : Promise.all([-1, 0, 1, 2, 3, 4, 5].map(n => chargerMois('ita.coppa_italia', mois(n))))).then(() => ici.e === 'matchs' && filtre === d.filtre && dessiner()); }
  else if (d.parc) { ici.p = d.parc; dessiner(); glisser(cran()); }
  else if (d.m) ouvrirMatch(d.m);
  else if (d.club) { const id = +d.club, l = ligueDe(id); if (l) aller({ e: 'vestiaire', l, i: clubs(l).indexOf(id), garde: true }); }
  else if (d.stade) aller({ e: 'stade', club: +d.stade });
  else if ('stadem' in d) aller({ e: 'stade', m: ici.m });
  else if (d.tl) { const u = C.querySelector('.tl'); u.dataset.f = d.tl; C.querySelectorAll('[data-tl]').forEach(x => x.setAttribute('aria-pressed', x === b)); }
  else if ('compo' in d) aller({ e: 'compo', m: ici.m });
  else if (d.bclub) { aller({ e: 'buts', club: +d.bclub, i: 0 }); tousSesButs(+d.bclub); }
  else if (d.but) aller({ e: 'buts', m: ici.m, i: +d.but });
  else if (d.pas) { ici.i += +d.pas; dessiner(true); }
  else if ('rejouer' in d) lancerBut();
  else if (d.vue) { vueBut = d.vue; monde.vue(vueBut); if (monde.temps >= 1) lancerBut(); dessiner(); }
  else if ('toit' in d) { const v = !monde.toitOuvert; monde.toit(v); b.setAttribute('aria-checked', v); }
  else if (d.spot) { ici.spot = d.spot; monde.spot(d.spot); dessiner(); if (d.spot !== 'drone') aide('Glisse pour regarder autour de toi'); }
  else if (d.j) choisirJour(d.j);
  else if (d.cl) { ici = { e: 'classement', l: d.cl }; dessiner(true); }
  else if (d.rang) { const i = +d.rang; if (i === ici.i) aller({ e: 'vestiaire', l: ici.l, i, garde: true }); else monde.aller(i); }
  else if (d.th) { prefs.theme = d.th; garder(); theme(); reglages(); }
  else if ('eu' in d) { prefs.europe = !prefs.europe; garder(); b.setAttribute('aria-checked', prefs.europe); if (ici.e === 'matchs') dessiner(true); }
  else if ('ordre0' in d) { delete prefs.ordre; garder(); reglages(); if (RACINES.includes(ici.e)) dessiner(); }
  else if (d.lf) { ligueFav = d.lf; refaireMes(); }
  else if (d.e) { if (basculer(+d.e)) { refaireMes(); if (RACINES.includes(ici.e)) dessiner(true); } }
  else if (d.fav) { const id = +d.fav; if (basculer(id)) { if (ici.l === 'favoris') dessiner(true); else dessiner(); aide(fav(id) ? `${court({ id })} est dans tes équipes` : `${court({ id })} n’est plus dans tes équipes`); } }
});
/* Recherche : seule la liste change, le clavier reste ouvert */
C.addEventListener('input', e => { if (e.target.id !== 'cher') return; ici.r = e.target.value; C.querySelector('.lj').innerHTML = corpsJ(listeJ()); if (saisie) F.scrollTop = 0; });
/* Recherche au clavier. Sur iPhone, le clavier recouvre la page sans la réduire, puis iOS la pousse vers le haut pour montrer le champ. On passe donc tout de suite dans un écran de recherche : champ en haut, résultats dans la place qui reste au-dessus du clavier, rien derrière. Tout se fait d'un coup, avant qu'iOS mesure la page */
const VV = window.visualViewport; let saisie = false, finS;
function caler() { if (!saisie) return; if (scrollY) scrollTo(0, 0); E.style.setProperty('--vh', Math.round(VV?.height || innerHeight) + 'px'); E.style.setProperty('--vt', Math.round(VV?.offsetTop || 0) + 'px'); }
function ecrire(v) {
  clearTimeout(finS); if (v === saisie) return; cancelAnimationFrame(glisse); glisse = 0; saisie = v; B.classList.toggle('saisie', v);
  if (v) { suiteClub(); caler(); $('panneau').style.minHeight = ''; F.scrollTop = 0; monde.gel(true); }
  else { mesurer(); if (ici.e === 'joueurs') F.scrollTop = $('vide').offsetHeight; repos(); }
}
VV?.addEventListener('resize', caler); VV?.addEventListener('scroll', caler);
C.addEventListener('focusin', e => { if (e.target.id === 'cher' && !large()) ecrire(true); });
/* Un petit délai : toucher un joueur ferme le clavier, et le toucher doit encore arriver au bon endroit */
C.addEventListener('focusout', e => { if (e.target.id === 'cher') { clearTimeout(finS); finS = setTimeout(() => ecrire(false), 180); } });
/* « Rechercher » sur le clavier : il se ferme, les résultats restent */
C.addEventListener('keydown', e => { if (e.target.id === 'cher' && e.key === 'Enter') e.target.blur(); });
/* Peu de résultats : rien à faire défiler, donc iOS déplacerait la page entière */
addEventListener('touchmove', e => { if (saisie && e.cancelable && F.scrollHeight <= F.clientHeight + 1) e.preventDefault(); }, { passive: false });
/* Carte des tirs : on touche près d'un tir, il se décrit */
C.addEventListener('click', e => {
  const s = e.target.closest?.('.tirs'); if (!s) return; const b = s.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 107 - 1, y = (e.clientY - b.top) / b.height * 70 - 1, m = parId.get(ici.m), L = tirsDe(m);
  let k = 0, d = 1e9; L.forEach((t, i) => { const [u, v] = placeTir(m, t), q = Math.hypot(u - x, v - y); if (q < d) { d = q; k = i; } }); s.querySelectorAll('.on').forEach(c => c.classList.remove('on')); s.querySelector(`[data-i="${k}"]`).classList.add('on'); C.querySelector('.dit').innerHTML = direTir(L[k]);
});
/* Pendant le glissement, on ne change que le nom et les deux cartes, sur place. Le reste, caché plus bas, attend que le maillot soit posé */
let tSuite = 0;
function suiteClub() {
  if (!tSuite) return; clearTimeout(tSuite); tSuite = 0; if (ici.e !== 'vestiaire') return;
  const e = C.querySelector('.essentiel'), id = clubs(ici.l)[ici.i]; while (e.nextSibling) e.nextSibling.remove(); e.insertAdjacentHTML('afterend', panneauClub(id).suite()); const l = C.querySelector('.lst'); if (l && !large()) l.style.minHeight = F.clientHeight - 118 + 'px';
}
let tRang = 0;
monde.surFoyer = (k, i) => {
  if (ici.i === i) return;
  if (ici.e === 'vestiaire') { ici.i = i; aide(''); teinter(k.id, court({ id: k.id })); C.querySelector('.tete-club').innerHTML = panneauClub(k.id).tete; clearTimeout(tSuite); tSuite = setTimeout(suiteClub, 480); if (ouvert || large()) suiteClub(); }
  else if (ici.e === 'joueurs') { ici.i = i; teinter(k.id, ''); C.querySelectorAll('.lj .vu').forEach(x => x.classList.remove('vu')); C.querySelector(`.lj [data-pl="${k.jid}"]`)?.classList.add('vu'); }
  else if (ici.e === 'classement') {
    const T = C.querySelectorAll('tbody tr'), l = tables[ici.l]; T[ici.i]?.classList.remove('vu'); if (fav(l[ici.i]?.id)) T[ici.i].className = 'moi'; ici.i = i; T[i].className = 'vu'; teinter(k.id, rangDe(k.id));
    /* La liste suit une fois le maillot posé : défiler fige la 3D */
    clearTimeout(tRang); tRang = setTimeout(() => { if (ici.e !== 'classement' || !T[i].isConnected || doigt) return; const f = F.getBoundingClientRect(), r = T[i].getBoundingClientRect(), bas = f.bottom - 60; if (r.bottom > bas) F.scrollBy({ top: r.bottom - bas, behavior: 'smooth' }); else if (r.top < f.top + 60) F.scrollBy({ top: r.top - f.top - 60, behavior: 'smooth' }); }, 520);
  }
};
monde.surTouche = (q, k) => { if (q === 'dos' && k.dosNum && !k.joueur) aide('Au dos : sa place au classement'); if (q === 'balade') { ici.spot = 'libre'; dessiner(); aide('Glisse pour regarder autour de toi'); } if (q === 'maillot' && ici.e === 'matchs') { const v = vedette(); if (v) ouvrirMatch(v.id); } };
setInterval(() => { const p = $('prog'); if (p) p.style.transform = `scaleX(${monde.temps})`; }, 60);
/* Deux positions de repos : l'aperçu (0) et la liste (cran). On rejoint l'une ou l'autre selon le sens du doigt */
const cran = () => { const s = C.querySelector('.parc'); return Math.min(F.scrollHeight - F.clientHeight, s ? Math.round(F.scrollTop + s.previousElementSibling.getBoundingClientRect().bottom - F.getBoundingClientRect().top + 4) : $('vide').offsetHeight); };
let glisse = 0, doigt = false, sens = 0, yAv = 0;
function glisser(y) { cancelAnimationFrame(glisse); y = Math.max(0, Math.min(y, F.scrollHeight - F.clientHeight)); const y0 = F.scrollTop, t0 = performance.now(), T = matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 300; const pas = t => { const u = Math.min(1, Math.max(0, (t - t0) / T)); F.scrollTop = y0 + (y - y0) * (1 - (1 - u) ** 3); glisse = u < 1 ? requestAnimationFrame(pas) : 0; }; glisse = requestAnimationFrame(pas); }
function poser() {
  if (doigt || glisse || large() || PLEIN.includes(ici.e)) return; const y = F.scrollTop, k = cran();
  if (ouvert1) { if (y > 3 && y < ouvert1 - 3) monter(sens >= 0); else situer(); } else if (y > 3 && y < k - 3) glisser(sens < 0 ? 0 : k);
}
function situer() { if (!ouvert1) return; ouvert = F.scrollTop > ouvert1 / 2; }
/* Monte ou descend la feuille sans défiler : elle est posée à l'arrivée et le glissement est confié à la carte graphique */
let pose = 0;
function monter(v) {
  const y = F.scrollTop; cancelAnimationFrame(glisse); glisse = 0; pose = performance.now(); F.scrollTop = yAv = v ? ouvert1 : 0; F.classList.remove('colle'); ouvert = v; if (v) suiteClub(); monde.gel(false); aide(''); clearTimeout(tDef); tDef = setTimeout(repos, 540);
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) $('panneau').animate([{ transform: `translateY(${F.scrollTop - y}px)` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.22,1,.3,1)' });
}
addEventListener('touchstart', () => { doigt = true; sens = 0; cancelAnimationFrame(glisse); glisse = 0; }, { passive: true, capture: true });
for (const n of ['touchend', 'touchcancel']) addEventListener(n, e => { if (!e.touches.length) { doigt = false; clearTimeout(tDef); tDef = setTimeout(repos, 130); } }, { passive: true, capture: true });
const repos = () => { const v = $('vide').offsetHeight; monde.gel(v > 40 && F.scrollTop > v * .85); poser(); };
/* La 3D se met en pause pendant le défilement et quand le panneau la recouvre */
let tDef; F.addEventListener('scroll', () => {
  const y = F.scrollTop; if (y > 2) suiteClub(); if (Math.abs(y - yAv) > .5) sens = Math.sign(y - yAv); if (y === yAv && performance.now() - pose < 200) return; yAv = y; F.classList.toggle('colle', y > ($('vide').offsetHeight + 10) && y >= cran() - 12); monde.gel(true); clearTimeout(tDef); tDef = setTimeout(repos, 130);
}, { passive: true });
/* Les zones hors du panneau (en-tête, onglets, marges) entraînent aussi le défilement, avec le même élan */
{ let t = null, elan = 0;
  addEventListener('touchstart', e => { cancelAnimationFrame(elan); const o = e.target; t = e.touches.length > 1 || PLEIN.includes(ici.e) || o.closest('#feuille, dialog') ? null : { x: e.touches[0].clientX, y: e.touches[0].clientY, h: e.timeStamp, v: 0, sens: 0 }; }, { passive: true });
  addEventListener('touchmove', e => { if (!t) return; const p = e.touches[0], dx = p.clientX - t.x, dy = p.clientY - t.y; if (!t.sens) { if (Math.hypot(dx, dy) < 7) return; t.sens = Math.abs(dy) > Math.abs(dx) ? 1 : -1; } if (t.sens < 0) return; if (e.cancelable) e.preventDefault(); const d = Math.max(1, e.timeStamp - t.h); F.scrollTop -= dy; t.v = t.v * .6 - dy / d * .4; t.x = p.clientX; t.y = p.clientY; t.h = e.timeStamp; }, { passive: false });
  const lacher = e => { if (t?.sens > 0 && e.timeStamp - t.h < 80) { let v = t.v, h = performance.now(); const pas = n => { const d = Math.min(40, n - h); h = n; F.scrollTop += v * d; v *= .998 ** d * .985; if (Math.abs(v) > .03) elan = requestAnimationFrame(pas); }; elan = requestAnimationFrame(pas); } t = null; };
  addEventListener('touchend', lacher, { passive: true }); addEventListener('touchcancel', () => { t = null; }, { passive: true }); }
/* Glisser de côté sur la zone du club change aussi de maillot */
{ let t = null;
  F.addEventListener('touchstart', e => { const p = e.touches[0]; t = ouvert1 && !ouvert && e.touches.length === 1 && e.target.closest('#panneau') && !e.target.closest('.chips') ? { x: p.clientX, y: p.clientY } : null; }, { passive: true });
  F.addEventListener('touchmove', e => { if (!t) return; const p = e.touches[0], dx = p.clientX - t.x, dy = p.clientY - t.y; if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) t = null; else if (Math.abs(dx) > 28) { monde.aller(monde.foyer - Math.sign(dx)); t = null; } }, { passive: true }); }
addEventListener('keydown', e => { if ($('reglages').open) return; if (e.key === 'Escape') reculer(); const p = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (p && ['vestiaire', 'classement', 'joueurs'].includes(ici.e) && e.target.id !== 'cher') monde.aller(monde.foyer + p); if (p && ici.e === 'buts') { const n = ici.i + p; if (n >= 0 && n < listeButs().length) { ici.i = n; dessiner(true); } } });
addEventListener('resize', () => { if (saisie) caler(); else mesurer(); });

/* ---------- thème : celui de l'appareil, sauf choix de l'utilisateur ---------- */
const sombre = matchMedia('(prefers-color-scheme:dark)');
function theme() {
  const h = E.dataset.theme, n = prefs.theme === 'nuit' || prefs.theme !== 'jour' && (h ? h === 'dark' : sombre.matches); if (n) E.dataset.mode = 'nuit'; else delete E.dataset.mode;
  $('mode').setAttribute('aria-label', n ? 'Passer en mode jour' : 'Passer en mode nuit'); document.querySelector('meta[name=theme-color]').content = n ? '#070b18' : '#e8ecf2'; changerLogos(); monde.mode(n);
}
sombre.addEventListener('change', theme); const oTheme = new MutationObserver(theme); oTheme.observe(E, { attributeFilter: ['data-theme'] });

/* ---------- ouverture : le logo se dessine, ses traits deviennent la barre du portant, les maillots arrivent, puis les infos ---------- */
const attendre = ms => new Promise(ok => setTimeout(ok, ms));
async function ouvrir() {
  const O = $('intro'), debut = performance.now(), fini = () => { O?.remove(); B.classList.remove('ferme', 'arrive'); };
  if (!O || location.hash === '#test' || matchMedia('(prefers-reduced-motion:reduce)').matches) return fini();
  let passer; const touche = new Promise(ok => { passer = ok; }); O.addEventListener('pointerdown', passer, { once: true });
  /* Tout se prépare derrière le logo : police, écussons, textures */
  await Promise.race([Promise.all([document.fonts?.ready, monde.pret().catch(() => {}), attendre(1150)]), attendre(2600), touche]);
  await new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
  const m = O.querySelector('.marque'), a = m.getBoundingClientRect(), b = $('logo').firstElementChild.getBoundingClientRect(), dur = { duration: 620, easing: 'cubic-bezier(.65,0,.2,1)', fill: 'forwards' };
  monde.entree(); O.classList.add('part');
  m.animate([{ transform: 'none' }, { transform: `translate(${b.left - a.left}px,${b.top - a.top}px) scale(${b.width / a.width})` }], dur);
  const f = O.querySelector('.fil'), y = monde.yBarre; f.animate([{ transform: 'scaleX(0)', opacity: 1 }, { transform: 'scaleX(1)', opacity: 1, offset: .55 }, { transform: `translateY(${y - innerHeight / 2}px) scaleX(1)`, opacity: 1, offset: .9 }, { transform: `translateY(${y - innerHeight / 2}px) scaleX(1)`, opacity: 0 }], { ...dur, duration: 760 });
  B.classList.add('arrive'); B.classList.remove('ferme');
  await attendre(780); O.remove(); await attendre(1650); fini();
}

/* ---------- mise à jour : l'iPhone garde l'ancienne page en mémoire ; si une version plus récente est en ligne, on la charge une fois ---------- */
const VERSION = new URL(import.meta.url).searchParams.get('v');
async function verifier() {
  try {
    const v = (await (await fetch(location.pathname, { cache: 'reload' })).text()).match(/app\.js\?v=(\d+)/)?.[1];
    if (+v > +VERSION && sessionStorage.getItem('maj') !== v) { sessionStorage.setItem('maj', v); location.reload(); }
  } catch {}
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) verifier(); });

/* ---------- direct ESPN : bloqué dans un artefact, actif une fois la page hébergée ---------- */
let auj = vrai();
async function actualiser() {
  /* App restée ouverte depuis la veille : on revient à aujourd'hui */
  if (auj !== vrai()) { if (sel === auj) { sel = vrai(); recaler = true; } auj = vrai(); }
  try { await charger(sel, true); if (sel !== auj) await charger(auj, true); dernierMaj = new Date(); direct = true; } catch { return; }
  await ouverte;
  await Promise.allSettled([completerFavs(), chargerBelge(), ...FAVS.map(l => chargerClassement(l.k)), ...[...new Set(favIds().map(ligueDe))].filter(l => l && !FAVS.some(f => f.k === l)).map(suivre)]); suivreIci();
  if (ici.m) { await completer(parId.get(ici.m)).catch(() => {}); await chargerAvant(parId.get(ici.m)).catch(() => {}); }
  const montrer = () => ['vestiaire', 'matchs', 'match'].includes(ici.e) && !doigt && dessiner();
  montrer(); if (!rattrape) { rattrape = true; await rattraper(); montrer(); }
}
let rattrape = false;
/* App rouverte après une demi-heure sur l'écran Matchs : c'est une nouvelle arrivée */
let partie = 0;
document.addEventListener('visibilitychange', () => { if (document.hidden) partie = Date.now(); else if (ici.e === 'matchs' && partie && Date.now() - partie > 18e5) arriver(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) monde.son(false); else if (!$('son').hidden && $('son').ariaPressed === 'true') monde.son(true); if (!document.hidden && direct && Date.now() - dernierMaj > 6e4) actualiser(); });
setInterval(() => { if (direct && !document.hidden && Object.values(cache.get(vrai()) || {}).flat().some(m => m?.etat === 'in' || m?.etat === 'pre' && new Date(m.date) < Date.now())) actualiser(); }, 3e4);

try { creer($('scene')); monde.gestes($('vide')); } catch (x) { $('fond').insertAdjacentHTML('beforeend', '<p class="panne">La 3D n’est pas disponible sur cet appareil.</p>'); }
theme(); aller({ e: 'matchs' }); const ouverte = ouvrir().catch(() => { $('intro')?.remove(); B.classList.remove('ferme', 'arrive'); }); document.fonts?.ready.then(mesurer); actualiser(); verifier();
if (location.hash === '#test') window.novanta = { monde, aller, get ici() { return ici; } };
