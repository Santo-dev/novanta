/* Le monde 3D de Novanta : un vestiaire (maillots sur un portant), des stades et des buts rejoués.
   Tout est dessiné par le code, sans modèle à télécharger. Unités : mètres dans le stade. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { silhouette, poser, frapper, devier, regretter, feter, teter, plonger, lancer, eclairer } from './silhouettes.js?v=34';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const V3 = THREE.Vector3, { PI, sin, cos, abs, min, max, hypot, sign, round, floor } = Math;
const borne = (x, a, b) => min(b, max(a, x)), mel = (a, b, t) => a + (b - a) * t;
const doux = t => { t = borne(t, 0, 1); return t * t * (3 - 2 * t); };
const hasard = g => () => { g |= 0; g = g + 0x6D2B79F5 | 0; let t = Math.imul(g ^ g >>> 15, 1 | g); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
const toile = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const POLICE = '"Gantari",system-ui,sans-serif';

let R, W = 1, H = 1, haut = 0, bas = 0, gauche = 0, droite = 0, hautC = 0, basC = 0, grand = false, nuit = false, scene = 'vestiaire', env;
const cam = new THREE.PerspectiveCamera(30, 1, .05, 900);
const SV = new THREE.Scene(), SS = new THREE.Scene();

/* ================= MAILLOTS ================= */
/* Une géométrie par forme de col, partagée par tous les clubs, avec une texture par club */
/* Le volume est celui d'un maillot porté : buste, épaules, bras et cou fondus en une seule surface lisse (vol = 0).
   Devant, dos et manches sont cousus sur cette surface et partagent les mêmes points : ni marche ni creux entre épaule, manche et col. */
const ZF = [0, 430 / 1024], ZD = [430 / 1024, 860 / 1024], ZM = [[868 / 1024, 928 / 1024], [934 / 1024, 994 / 1024]], ZC = 1011 / 1024;   // devant, dos, manches
const fondre = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; };
const BR = [.345, -.185], BD = [.7, -.714];   // articulation de l'épaule et direction du bras
function vol(x, y, z) {
  const X = abs(x), bs = borne((-y - .2) / 1.1, 0, 1), c = z < 0 ? -1 : 1, b = borne((-y - .3) / 1.1, 0, 1);
  const w = .487 - .022 * sin(bs * PI) + .02 * max(0, -y - .8) - .05 * doux((y + .5) / .35), d = .16 + .012 * bs - .03 * doux((y + .42) / .34);
  const pli = .016 * b * sin(c * x * 17 + c * 2 + y * 2.2) + .011 * b * sin(c * x * 31 - y * 4.5 + c) + .01 * sin((X - y * .75) * 15 + c * 3) * borne(1 - abs(y + .5) * 2.4, 0, 1);
  const g = ((X / w) ** 2.45 + (abs(z) / d) ** 2.45) ** (1 / 2.45) + 1e-6;
  let f = hypot(x, z) * (1 - 1 / g) - pli * min(1, abs(z) / d) * (1 - min(1, X / .47) ** 4 * doux((y + .75) / .2)); f = -fondre(-f, -(y + .14), .14);
  let t = borne(((X - .1) * .245 + (y + .07) * -.115) / .07325, 0, 1); f = fondre(f, hypot(X - .1 - .245 * t, y + .07 + .115 * t, z * 1.04) - mel(.078, .134, t), .1);   // trapèze
  t = max(0, (X - BR[0]) * BD[0] + (y - BR[1]) * BD[1]); const px = X - BR[0] - BD[0] * t, py = y - BR[1] - BD[1] * t, a = Math.atan2(z, px + py);
  f = fondre(f, hypot(px, py, z * mel(1.04, 1.28, min(1, t / .5))) - mel(.134, .144, doux(t / .45)) - (.007 * sin(t * 26 + a * 2) + .005 * sin(a * 5 + t * 9)) * doux(t / .2), .075);   // manche
  const h = max(0, -y - .02); return fondre(f, (hypot(x / .158, z / .098) - 1) * .115 + h * h * 5, .07);   // encolure
}
const pente = (p, e = 1e-3) => new V3(vol(p.x + e, p.y, p.z) - vol(p.x - e, p.y, p.z), vol(p.x, p.y + e, p.z) - vol(p.x, p.y - e, p.z), vol(p.x, p.y, p.z + e) - vol(p.x, p.y, p.z - e)).divideScalar(2 * e);
const plaquer = p => { for (let i = 0; i < 7; i++) { const f = vol(p.x, p.y, p.z); if (abs(f) < 1e-5) break; const g = pente(p); if (abs(p.z) < 1e-9) g.z = 0; p.addScaledVector(g, -borne(f / max(.05, g.lengthSq()), -.06, .06)); } return p; };
/* Trois coupes, une par col : rond, v, polo */
function geoMaillot(col) {
  const P = [], N = [], U = [], I = [];
  const ajouter = (p, n, uv) => { P.push(p.x, p.y, p.z); N.push(n.x, n.y, n.z); U.push(...uv); };
  const tisser = (n, m, f, base = P.length / 3) => {   // f(i, j) => [point, normale, uv] ; le sens des faces suit la normale
    for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) ajouter(...f(i, j));
    const v = k => new V3(P[k * 3], P[k * 3 + 1], P[k * 3 + 2]); let s = 0;
    for (let j = 1; j < m; j++) for (let i = 0; i < n; i += 3) { const q = base + j * (n + 1) + i; s += sign(v(q + 1).sub(v(q)).cross(v(q + n + 1).sub(v(q))).dot(new V3(N[q * 3], N[q * 3 + 1], N[q * 3 + 2]))); }
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const k = base + j * (n + 1) + i, a = k + 1, b = k + n + 1; s > 0 ? I.push(k, a, b, a, b + 1, b) : I.push(k, b, a, a, b, b + 1); }
  };
  const surface = p => { plaquer(p); return [p, pente(p).normalize()]; };
  const NA = 16, NB = 22, NE = 8, NX = 40, m = NB + NA + NE, fond = col === 'v' ? -.2 : -.082;
  /* Emmanchure : a = 0 sur l'épaule, PI sous le bras */
  const emm = (a, c) => new V3(.412 + .074 * (1 - cos(a)) / 2 - .02 * sin(a) ** 2, -.32 + .242 * cos(a), a % PI ? .125 * sin(a) * c : 0);
  const bord = (j, c) => {   // du bas du maillot à l'aisselle, puis l'emmanchure, puis la couture d'épaule jusqu'au cou
    if (j <= NB) { const y = mel(-1.3, -.562, j / NB); return new V3(.486, y, 0); }
    if (j <= NB + NA) return emm(PI * (1 - (j - NB) / NA), c);
    const t = (j - NB - NA) / NE; return new V3(mel(.412, .168, t), mel(-.078, .004, t), 0);
  };
  const cou = [[], []];
  for (const c of [1, -1]) {
    const G = []; for (let j = 0; j <= m; j++) for (let i = 0; i <= NX; i++) {
    const B = bord(j, c), h = borne((j - NB) / (NA + NE), 0, 1), q = -cos(PI * i / NX), s = i % NX ? sin(PI * i / NX) : 0, bas = c > 0 ? fond : -.012;
    B.x *= i < NX / 2 ? -1 : 1; const X = plaquer(B); X.x = abs(X.x); const r = mel(abs(q) ** -.18 || 0, 1, h), pointe = c > 0 && col === 'v' ? h ** 2 : 0, f = mel(s * s, 1 - abs(q), pointe);
    const p = new V3(mel(q * (abs(q) < 1e-4 ? 0 : r), i / NX * 2 - 1, doux((j - NB + 3) / 6) * (1 - doux((j - NB - NA) / NE))) * X.x, X.y + (mel(j <= NB ? X.y : -.562, bas, h ** .9) - X.y) * f, i % NX ? X.z + c * s ** .8 * mel(.17, .1, h) * (1 - abs(X.z) * 3) : X.z);
    if (i % NX === 0) p.x = sign(q) * X.x;
    G.push(p);
    }
    /* On détend la grille avant de la plaquer, pour des mailles régulières et sans repli */
    for (let l = 0; l < 12; l++) for (let j = 1; j < m; j++) for (let i = 1; i < NX; i++) { const k = j * (NX + 1) + i; G[k].multiplyScalar(2).add(G[k - 1]).add(G[k + 1]).add(G[k - NX - 1]).add(G[k + NX + 1]).divideScalar(6); }
    tisser(NX, m, (i, j) => {
    const s = i % NX ? sin(PI * i / NX) : 0, [o, n] = surface(G[j * (NX + 1) + i]); if (j === m) cou[c > 0 ? 0 : 1].push([o.clone(), n.clone()]);
    if (j < NB) o.y -= .012 * s * (1 - j / NB) * sin(c * o.x * 9);
    return [o, n, [mel(...(c > 0 ? ZF : ZD), borne(c * o.x / 1.1 + .5, 0, 1)), borne((o.y + 1.33) / 1.36, 0, 1)]];
  });
  }
  for (const c of [-1, 1]) tisser(2 * NA, 16, (i, j) => {
    const droit = q => { q.x *= c; return q; }, a = PI * i / NA, v = j / 16, E = plaquer(droit(emm(a > PI ? 2 * PI - a : a, a > PI ? -1 : 1))), l = .47, n = cos(a) * .14;
    const p = E.lerp(droit(new V3(BR[0] + .035 + BD[0] * l + n * .714, BR[1] - .035 + BD[1] * l + n * .7, i % NA ? sin(a) * .12 : 0)), v);
    const [o, w] = surface(p);
    return [o, w, [mel(...ZM[c < 0 ? 0 : 1], .1 + .8 * abs(i / NA - 1)), 1 - v]];
  });
  /* Col : un bord-côte cousu sur l'encolure, et le rabat du polo couché sur les épaules */
  const tour = [...cou[0], ...cou[1].slice(1, -1).reverse()], nt = tour.length, au = k => tour[(k + nt) % nt], uvc = [ZC, .5];
  for (let l = 0; l < 4; l++) { const Q = tour.map((_, k) => col === 'v' && k === NX / 2 ? au(k) : [au(k)[0].clone().multiplyScalar(2).add(au(k - 1)[0]).add(au(k + 1)[0]).divideScalar(4), au(k)[1].clone().multiplyScalar(2).add(au(k - 1)[1]).add(au(k + 1)[1]).normalize()]); Q.forEach((q, k) => { tour[k] = q; }); }
  const haut = tour.map(([, n], k) => au(k + 1)[0].clone().sub(au(k - 1)[0]).cross(n).normalize()); if (haut[NX / 2].y < 0) haut.forEach(h => h.negate());
  tisser(nt, 8, (i, j) => {
    const k = i % nt, [p, n] = tour[k], h = haut[k], a = 2 * PI * j / 8;
    return [p.clone().addScaledVector(h, .011 + .021 * cos(a)).addScaledVector(n, .001 + .011 * sin(a)), h.clone().multiplyScalar(cos(a) * .5).addScaledVector(n, sin(a)).normalize(), uvc];
  });
  if (col === 'polo') {
    const pts = [], n1 = nt - 4, n2 = 6;
    for (let j = 0; j <= n2; j++) for (let i = 0; i <= n1; i++) {
      const k = (NX / 2 + 2 + i) % nt, [p, n] = tour[k], h = haut[k], dv = abs(i / n1 * 2 - 1), l = .074 + .05 * dv ** 9, o = p.clone();
      if (j < 3) o.addScaledVector(h, [.012, .036, .04][j]).addScaledVector(n, [-.004, .002, .014][j]);
      else { const s = l * (j - 2.6) / 3.4; plaquer(o.addScaledVector(h, -s)); o.addScaledVector(pente(o).normalize(), .021 - .008 * (j - 3) / 3); o.x += sign(o.x) * dv ** 9 * s * .35; }
      pts.push(o);
    }
    const A = (i, j) => pts[borne(j, 0, n2) * (n1 + 1) + borne(i, 0, n1)];
    const nor = (i, j) => A(i + 1, j).clone().sub(A(i - 1, j)).cross(A(i, j + 1).clone().sub(A(i, j - 1))).normalize(), se = sign(nor(n1 >> 1, 5).dot(au(NX / 2 + 2 + (n1 >> 1))[1]));
    tisser(n1, n2, (i, j) => [A(i, j), nor(i, j).multiplyScalar(se), uvc]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I);
  return g;
}
const GEO = {}, geo = c => GEO[c] ??= geoMaillot(c);
const logos = new Map();
const logo = src => logos.get(src) || logos.set(src, new Promise(ok => { const i = new Image(); if (!src.startsWith('data:')) i.crossOrigin = 'anonymous'; i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; })).get(src);
let trame;
function tissu() {
  if (trame) return trame;
  const [c, g] = toile(64, 64); g.fillStyle = '#808080'; g.fillRect(0, 0, 64, 64);
  for (let y = 0; y < 64; y += 4) for (let x = (y / 4 % 2) * 2; x < 64; x += 4) { g.fillStyle = '#5a5a5a'; g.fillRect(x, y, 2, 2); }
  trame = new THREE.CanvasTexture(c); trame.wrapS = trame.wrapT = THREE.RepeatWrapping; trame.repeat.set(26, 13); return trame;
}
/* Peint un maillot : devant (430 px), dos (430 px), puis les manches gauche et droite et le col */
function peindre(c, g, k, bmp) {
  const std = KITS[k.id], [ta, tb, tm, tn] = k.tenue, K = std && std.a === ta ? std : { a: ta, b: tb, m: tm === 'r' ? 'r' : 'u', n: 7, s: ta, c: ['rond', tb], p: tb, num: tn || '16161a' }, L = 430, H = 512, h = x => '#' + x, num = h(K.num), rnd = hasard(+k.id || 5);
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = h(K.a); g.fillRect(0, 0, 1024, H);
  for (const D of [0, 1]) {
    g.save(); g.translate(D * L, 0); g.beginPath(); g.rect(0, 0, L, H); g.clip(); g.fillStyle = g.strokeStyle = h(K.b);
    const bande = 400 / (K.n || 7), x0 = 15;   // le torse occupe environ 15 à 415
    if (K.m === 'r') { for (let i = 0; i < K.n; i += 2) g.fillRect(i ? x0 + i * bande : 0, 0, i && i < K.n - 1 ? bande : bande + x0, H); if (K.l) { g.fillStyle = h(K.l); for (let i = 1; i < K.n; i++) g.fillRect(x0 + i * bande - 2.5, 0, 5, H); } }
    if (K.m === 'h') g.fillRect(D ? 0 : L / 2, 0, L / 2, H);
    if (K.m === 'm') g.fillRect(L / 2 - 62, 0, 124, H);
    if (K.m === 'f') for (let i = 0; i <= K.n; i++) g.fillRect(x0 + i * 400 / K.n, 0, K.n < 15 ? 3 : 5, H);
    if (K.m === 'l') for (let i = 1; i < K.n; i++) g.fillRect(0, 90 + i * 45, L, 4);
    if (K.m === 'b' && !D) { g.fillRect(0, 170, L, 84); if (K.b2) { const d = g.createLinearGradient(0, 0, L, 0); d.addColorStop(.42, h(K.b)); d.addColorStop(.62, h(K.b2)); g.fillStyle = d; g.fillRect(0, 170, L, 84); } }
    if (K.m === 'x' && !D) { const e = K.fin ? 5 : 74, y = K.fin ? 236 : 176; if (K.fin) { for (const o of [-26, 26]) { g.fillRect(L / 2 + o - 2, 60, 4, H); g.fillRect(0, y + o - 2, L, 4); } } else { g.fillRect(L / 2 - e / 2, 0, e, H); g.fillRect(0, y, L, e); g.fillStyle = h(K.p); g.fillRect(L / 2 - e / 2 - 5, 0, 3, H); g.fillRect(L / 2 + e / 2 + 2, 0, 3, H); g.fillRect(0, y - 5, L, 3); g.fillRect(0, y + e + 2, L, 3); } }
    if (K.m === 'd' && !D) { g.beginPath(); g.moveTo(0, 520); g.lineTo(L, 215); g.lineTo(L, 520); g.fill(); }
    if (K.m === 'z') { g.lineWidth = K.n < 9 ? 400 / K.n / 2 : 5; g.lineJoin = 'miter'; g.globalAlpha = K.n < 9 ? 1 : .75; for (let i = 0; i <= K.n; i++) { g.beginPath(); for (let j = 0; j <= 14; j++) g.lineTo(x0 + i * 400 / K.n + (j % 2 ? 1 : -1) * 200 / K.n * .45, j * 40 - 20); g.stroke(); } g.globalAlpha = 1; }
    if (K.m === 'c') for (let i = 1; i < K.n * 2; i += 2) g.fillRect(0, i * H / K.n / 2, L, H / K.n / 2);
    if (K.m === 'e' && !D) { g.beginPath(); g.moveTo(0, 90); g.lineTo(0, 170); g.lineTo(L, 440); g.lineTo(L, 360); g.fill(); }
    if (K.m === 'g') { const d = g.createLinearGradient(0, 180, 0, H); d.addColorStop(0, h(K.b) + '00'); d.addColorStop(1, h(K.b)); g.fillStyle = d; g.fillRect(0, 0, L, H); }
    if (K.m === 't') for (const e of [0, 1]) { g.save(); if (e) { g.translate(L, 0); g.scale(-1, 1); } g.beginPath(); g.moveTo(0, 170); g.lineTo(32, 190); g.quadraticCurveTo(40, 380, 78, H); g.lineTo(0, H); g.fill(); g.restore(); }
    if (K.m === 'k') { const y = 150; g.fillRect(0, y, L, 74); g.fillStyle = '#c5202c'; g.fillRect(0, y + 17, L, 20); g.fillStyle = '#17181b'; g.fillRect(0, y + 37, L, 20); }
    if (K.m === 's' && !D) { g.lineCap = 'round'; for (let i = 0; i < 26; i++) { const x = rnd() * 460 - 20, y = 120 + rnd() * 390, l = 60 + rnd() * 150, w = 2 + rnd() * rnd() * 15; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l * .55, y - l * .42); g.lineTo(x + l * .42, y - l * .4 + w * 1.4); g.lineTo(x + l, y - l * .82); g.lineTo(x + l * .5, y - l * .42 + w * 2.1); g.lineTo(x + l * .6, y - l * .43 + w); g.closePath(); g.fill(); } }
    if (K.e) { g.fillStyle = h(K.e); if (K.e === 'ffffff') { for (const s of [-1, 1]) { g.save(); g.translate(L / 2 + s * 130, 45); g.rotate(s * .36); g.fillRect(-60, -3, 120, 5); g.restore(); } } else { g.beginPath(); g.moveTo(0, 0); g.lineTo(L, 0); g.lineTo(L, 96); g.quadraticCurveTo(L / 2 + 90, 60, L / 2 + 70, 0); g.lineTo(L / 2 - 70, 0); g.quadraticCurveTo(L / 2 - 90, 60, 0, 96); g.fill(); } }
    g.strokeStyle = 'rgba(0,0,0,.16)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 497); g.lineTo(L, 497); g.stroke(); g.restore();
  }
  const S = Array.isArray(K.s) ? K.s : [K.s, K.s];
  for (const i of [0, 1]) { const x = 866 + i * 66; g.fillStyle = h(S[i]); g.fillRect(x, 0, 64, H); if (K.m === 'r' && [111, 118, 113, 4059, 3975].includes(+k.id)) { g.fillStyle = h(K.b); for (const o of [8, 40]) g.fillRect(x + o, 0, 14, H); } if (K.m === 's' && +k.id === 2923) { g.fillStyle = h(K.b); for (let j = 0; j < 7; j++) g.fillRect(x + rnd() * 50, rnd() * 420, 3 + rnd() * 5, 60); } g.fillStyle = h(K.p); g.fillRect(x, 470, 64, 42); if (K.p !== S[i]) { g.fillStyle = h(S[i]); g.fillRect(x, 478, 64, 5); } }
  g.fillStyle = h(K.c[1]); g.fillRect(998, 0, 26, H);
  if (bmp) { const s = 60; g.drawImage(bmp, 268, 118, s, s * bmp.height / bmp.width); }
  g.textAlign = 'center'; g.fillStyle = num; g.lineJoin = 'round'; const plein = 'ufgtl'.includes(K.m) && !(K.m === 'f' && K.n < 15), cl = parseInt(K.num.slice(0, 2), 16) * .3 + parseInt(K.num.slice(2, 4), 16) * .59 > 95; g.strokeStyle = plein ? 'transparent' : cl ? 'rgba(12,12,16,.88)' : 'rgba(255,255,255,.95)';
  const x = L * 1.5, ecrire = (t, y, f, lw) => { g.font = f; g.lineWidth = lw; g.strokeText(t, x, y, 330); g.fillText(t, x, y, 330); };
  if (k.dosNom) ecrire(k.dosNom.toUpperCase(), 128, `800 40px ${POLICE}`, 10);
  if (k.dosNum) ecrire(k.dosNum, 318, `900 190px ${POLICE}`, 18);
}
const cleKit = k => k.id + '|' + k.dosNum + (k.joueur ? k.dosNom : '') + k.tenue[0];
const TEXT = new Map(), prets = [], envois = [];   // envois : textures à confier à la carte graphique, une par image, pour ne pas saccader quand le maillot entre à l'écran
function texture(k) {
  const cle = cleKit(k); if (TEXT.has(cle)) return TEXT.get(cle);
  const [c, g] = toile(1024, 512), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  peindre(c, g, k); prets.push(Promise.all([logo(k.logo), document.fonts?.load(`900 40px ${POLICE}`).catch(() => {})]).then(([b]) => { if (t.userData.mort) return; peindre(c, g, k, b); t.needsUpdate = true; envois.push(t); reveil(); }));
  TEXT.set(cle, t); return t;
}
const metal = new THREE.MeshStandardMaterial({ color: 0xc3cbd8, metalness: 1, roughness: .24 }), cintreM = new THREE.MeshStandardMaterial({ color: 0x20283c, roughness: .4, metalness: .2 });
const geoCrochet = new THREE.TorusGeometry(.055, .0085, 8, 26, PI * 1.35), geoTige = new THREE.CylinderGeometry(.0085, .0085, .3, 8);
const geoBras = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new V3(-.38, -.16, 0), new V3(-.17, -.06, 0), new V3(0, .03, 0), new V3(.17, -.06, 0), new V3(.38, -.16, 0)]), 30, .02, 8);
class Maillot {
  constructor(k) {
    this.k = k; this.g = new THREE.Group(); this.corps = new THREE.Group(); this.u = { uB: { value: 0 }, uT: { value: Math.random() * 9 }, uA: { value: 0 } };
    const M = new THREE.MeshPhysicalMaterial({ map: texture(k), roughness: .58, side: THREE.DoubleSide, bumpMap: tissu(), bumpScale: .5, sheen: .22, sheenRoughness: .5, sheenColor: new THREE.Color(0xffffff), envMapIntensity: .8 });
    M.onBeforeCompile = s => { Object.assign(s.uniforms, this.u); s.vertexShader = 'uniform float uB,uT,uA;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float bh=max(0.,-position.y);transformed.x+=uB*bh*bh;transformed.z+=(sin(position.x*5.+uT*2.1+bh*3.)*.014+sin(position.x*9.-uT*1.4)*.006)*bh*(1.+uA*4.);`);
      s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
      if(!gl_FrontFacing)diffuseColor.rgb*=.42;`); };   // l'intérieur du maillot reste dans l'ombre
    this.mat = M; const kc = KITS[k.id]; this.m = new THREE.Mesh(geo(kc && kc.a === k.tenue[0] ? kc.c[0] : 'rond'), M); this.m.userData.maillot = this;
    const c = new THREE.Mesh(geoCrochet, metal), t = new THREE.Mesh(geoTige, metal); c.position.y = .37; c.rotation.z = -.35 * PI; t.position.y = .17;
    this.corps.add(this.m, new THREE.Mesh(geoBras, cintreM), c, t); this.corps.position.y = -.425; this.g.add(this.corps);
    this.a = 0; this.va = 0; this.ry = 1.2; this.vy = 0; this.x = 0; this.px = 0; this.z = 0; this.y = 0; this.e = 1; this.vp = 0; this.neuf = true; this.libre = 0; this.vl = 0;
  }
  avancer(c, dt) {
    if (this.retard > 0) { this.retard -= dt; this.x = this.px = c.x + 3.2; this.z = c.z; this.y = c.y; this.e = c.e; this.ry = c.ry + 1.5; this.vy = this.va = this.vp = 0; this.neuf = false; this.elan = 0; this.g.position.x = this.x; return; }
    if (this.neuf) { this.x = this.px = c.x + 1.6; this.z = c.z; this.y = c.y; this.e = c.e; this.ry = c.ry + .8; this.neuf = false; }
    this.elan = min(1, (this.elan ?? 1) + dt * .9); const k = 1 - Math.exp(-dt * mel(3.4, 18, this.elan)), av = this.x; this.x += (c.x - this.x) * k; this.z += (c.z - this.z) * k; this.y += (c.y - this.y) * k; this.e += (c.e - this.e) * k;
    const v = (this.x - av) / max(dt, .001), acc = (v - this.vp) / max(dt, .001); this.vp = v;
    this.va += (-46 * this.a - 3.4 * this.va - borne(acc, -60, 60) * .32) * dt; this.a = borne(this.a + this.va * dt, -.6, .6);
    this.vy += (95 * (c.ry - this.ry) - 14 * this.vy) * dt; this.ry += this.vy * dt;
    if (!c.tenu) { this.libre += this.vl * dt; this.vl *= Math.exp(-dt * 1.7); if (!c.libre) { this.libre += (round(this.libre / (2 * PI)) * 2 * PI - this.libre) * k; } }
    this.g.position.set(this.x, this.y, this.z); this.g.scale.setScalar(this.e); this.g.rotation.set(0, 0, this.a); this.corps.rotation.y = this.ry + this.libre;
    this.u.uB.value = borne(-this.va * .035 + this.a * .12, -.16, .16); this.u.uT.value += dt; this.u.uA.value += (min(1, abs(this.va) + abs(this.vl) * .2) - this.u.uA.value) * k;
  }
}
const stock = new Map(); let portant = [], pos = 0, vPos = 0, cible = 0, mode = 'rail', prise = null, tenu = false;
const rails = new THREE.Group(); SV.add(rails);
for (const y of [0, -.05]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(y ? .008 : .0135, y ? .008 : .0135, 60, 14), metal); r.rotation.z = PI / 2; r.position.set(0, y - .0, y ? -.03 : 0); rails.add(r); }
const etiq = (() => {
  const [c, g] = toile(200, 300), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const G = new THREE.Group(), p = new THREE.Mesh(new THREE.PlaneGeometry(.21, .315), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: .5, side: THREE.DoubleSide }));
  const f = new THREE.Mesh(new THREE.CylinderGeometry(.002, .002, .2, 5), new THREE.MeshBasicMaterial({ color: 0x7d8bb0 })); f.position.y = -.1; p.position.y = -.34; G.add(p, f);
  let dernier = ''; G.userData.ecrire = (a, b) => { if (dernier === a + b) return; dernier = a + b; g.clearRect(0, 0, 200, 300); const d = g.createLinearGradient(0, 0, 200, 300); d.addColorStop(0, '#4f8dff'); d.addColorStop(1, '#1b4fe0'); g.fillStyle = d; g.beginPath(); g.roundRect(0, 0, 200, 300, 34); g.fill(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(100, 30, 11, 0, 7); g.fill(); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = `900 ${a.length > 4 ? 60 : 84}px ${POLICE}`; g.fillText(a, 100, 158, 180); g.font = `600 32px ${POLICE}`; g.fillText(b, 100, 222, 176); t.needsUpdate = true; };
  return G;
})(); SV.add(etiq); let etiqA = 0, etiqV = 0;

function montrerMaillots(liste, m = 'rail', i = 0) {
  mode = m; portant = liste.map(k => { const c = cleKit(k); let o = stock.get(c); if (!o) stock.set(c, o = new Maillot(k)); o.k = k; return o; });
  for (const o of stock.values()) { const la = portant.includes(o); if (la && !o.g.parent) { o.neuf = true; SV.add(o.g); } if (!la && o.g.parent) SV.remove(o.g); }
  /* Les maillots de joueurs sont nombreux : ceux qu'on ne voit plus rendent leur mémoire */
  for (const [c, o] of stock) if (o.k.joueur && !portant.includes(o)) { stock.delete(c); const t = o.mat.map; t.userData.mort = true; TEXT.delete(c); const i = envois.indexOf(t); if (i >= 0) envois.splice(i, 1); t.dispose(); o.mat.dispose(); }
  for (const o of portant) o.dos = false; pos = cible = i; vPos = 0; reveil();
}
function placer(dt) {
  const n = portant.length; if (!n) return;
  if (!prise) { vPos += (120 * (cible - pos) - 20 * vPos) * dt; pos += vPos * dt; }
  const foyer = round(borne(pos, 0, n - 1));
  portant.forEach((o, i) => {
    const d = i - pos; let c;
    if (mode === 'duel') c = { x: (i ? 1 : -1) * .56, y: 0, z: 0, e: .86, ry: (i ? -1 : 1) * .3 + (o.k.joueur ? PI : 0), libre: true, tenu: tenu && prise?.o === o };
    else {
      const p = doux(abs(d)), F = i === foyer;
      c = { x: d * .4 + sign(d) * p * .46, y: 0, z: -p * .12, e: mel(1, .86, p), ry: 1.22 * p, libre: false, tenu: false };
      if (o.k.joueur) c.ry += PI; if (!F) o.dos = false; else if (o.dos) c.ry += PI;   // retourné : on lit le nom et la place au dos
    }
    o.g.visible = abs(c.x) < 1.2 * cadreAspect() + 1.1; o.avancer(c, dt);
  });
  const f = portant[foyer], T = mode === 'rail' && f?.k.etiq; etiq.visible = !!T;
  if (T) { etiq.userData.ecrire(...T); etiqV += (-60 * etiqA - 3 * etiqV - f.va * 3) * dt; etiqA += etiqV * dt; etiq.position.set(f.x + (f.k.joueur ? .5 : .37) * f.e, f.k.joueur ? -.3 : -.2, f.z + .27); { const s = doux(cos(f.ry) * (f.k.joueur ? -2 : 2)); etiq.visible = s > .01; etiq.scale.setScalar(max(.01, s)); } etiq.rotation.set(0, .12 + etiqA * .5, -.06 + etiqA); }
  return foyer;
}
const lumV = new THREE.DirectionalLight(0xffffff, 2.1); lumV.position.set(-1.6, 1.6, 3); const lumR = new THREE.DirectionalLight(0x7aa8ff, 1.4); lumR.position.set(2.6, .4, -1.6); SV.add(lumV, lumR, new THREE.HemisphereLight(0xffffff, 0x8896b8, .4));

/* ================= STADES ================= */
let stade = null, stadeCle = '', filet = [], lumS, terrainM;
const texTerrain = (() => {
  const [c, g] = toile(1280, 832), X = x => (x + 57.5) * 1280 / 115, Y = z => (z + 37.4) * 832 / 74.8, S = 1280 / 115;
  for (let i = 0; i < 23; i++) { g.fillStyle = i % 2 ? '#1f7a3a' : '#288746'; g.fillRect(X(-57.5 + i * 5), 0, S * 5 + 1, 832); }
  const r = hasard(4); for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${r() > .5 ? '255,255,255' : '0,30,10'},.045)`; g.fillRect(r() * 1280, r() * 832, 3, 2); }
  g.strokeStyle = 'rgba(255,255,255,.92)'; g.fillStyle = g.strokeStyle; g.lineWidth = 1.9;
  const re = (x, z, w, h) => g.strokeRect(X(x), Y(z), w * S, h * S), arc = (x, z, r, a, b) => { g.beginPath(); g.arc(X(x), Y(z), r * S, a, b); g.stroke(); }, pt = (x, z) => { g.beginPath(); g.arc(X(x), Y(z), 3, 0, 7); g.fill(); };
  re(-52.5, -34, 105, 68); re(-52.5, -20.16, 16.5, 40.32); re(36, -20.16, 16.5, 40.32); re(-52.5, -9.16, 5.5, 18.32); re(47, -9.16, 5.5, 18.32);
  g.beginPath(); g.moveTo(X(0), Y(-34)); g.lineTo(X(0), Y(34)); g.stroke(); arc(0, 0, 9.15, 0, 7); pt(0, 0); pt(-41.5, 0); pt(41.5, 0); arc(-41.5, 0, 9.15, -.925, .925); arc(41.5, 0, 9.15, PI - .925, PI + .925);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
})();
/* Gradins : sièges de couleur, une partie occupée par le public */
function texFoule(siege, club, gr, plein = .62) {
  const [c, g] = toile(512, 256), r = hasard(gr), P = ['#e8c9a8', '#c99670', '#8d5f43', '#f0d8c0'], V = [club[0], club[0], club[1], '#1c2336', '#e9edf5', '#59637d', '#7a2f35', '#2f4a7a'], M = ['#e9b73a', '#d8542f', '#3a78c9', '#e9edf2', '#3f9a5c'];
  g.fillStyle = '#5d6470'; g.fillRect(0, 0, 512, 256);
  for (let y = 0; y < 14; y++) { const py = y * 18.3; g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(0, py + 15, 512, 3.3); for (let x = 0; x < 38; x++) { if (x === 18 || x === 19) { g.fillStyle = '#a9afb8'; g.fillRect(x * 13.47, py, 13.6, 15); continue; } const px = x * 13.47; g.fillStyle = siege === 'mix' ? M[floor(r() * 5)] : '#' + siege; g.beginPath(); g.roundRect(px + 1.2, py + 6, 11, 9, 2.5); g.fill(); if (r() < plein) { g.fillStyle = V[floor(r() * V.length)]; g.beginPath(); g.roundRect(px + 1.4, py + 5 + r() * 2, 10.6, 10, 3.5); g.fill(); g.fillStyle = P[floor(r() * 4)]; g.beginPath(); g.arc(px + 6.7, py + 3 + r() * 1.6, 2.9, 0, 7); g.fill(); } } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
}
/* Contour du terrain à la distance r. Chaque segment porte son côté : w tribune principale (z+), e en face, n (x+) et s derrière les buts */
function contour(r, ray, chan) {
  const X = 57 + r, Z = 38.5 + r, c = min(max(1, ray + r * (ray > 20 ? 1 : .8)), Z - 2), P = [], n = chan ? 1 : 12, D = 8;
  const seg = (x0, z0, x1, z1, o) => { for (let i = 0; i < D; i++) P.push([mel(x0, x1, i / D), mel(z0, z1, i / D), o]); }, arc = (cx, cz, a, o1, o2) => { for (let i = 0; i < n; i++) { const t = a + i / n * PI / 2; P.push([cx + c * cos(t), cz + c * sin(t), o1 + o2 + (i < n / 2 ? '1' : '2')]); } };
  seg(X, -Z + c, X, Z - c, 'n'); arc(X - c, Z - c, 0, 'n', 'w'); seg(X - c, Z, -X + c, Z, 'w'); arc(-X + c, Z - c, PI / 2, 'w', 's'); seg(-X, Z - c, -X, -Z + c, 's'); arc(-X + c, -Z + c, PI, 's', 'e'); seg(-X + c, -Z, X - c, -Z, 'e'); arc(X - c, -Z + c, PI * 1.5, 'e', 'n'); P.push([...P[0]]); return P;
}
/* Bande entre deux contours. o.cotes : côtés gardés, o.coins à 0 : pas d'angles, o.seul : un côté et les demi-angles qui le touchent */
function anneau(r0, y0, r1, y1, ray, o = {}) {
  const A = contour(r0, ray, o.chan), B = contour(r1, ray, o.chan), P = [], U = [], I = [], h = hypot(r1 - r0, y1 - y0), u = o.u || 17, v = o.v || 11; let L = 0;
  const garde = t => { if (t.length === 1) return (!o.cotes || o.cotes.includes(t)) && (!o.seul || o.seul === t); if (o.coins === 0) return false; if (o.cotes && !(o.cotes.includes(t[0]) && o.cotes.includes(t[1]))) return false; return !o.seul || o.seul === (o.chan ? t[1] : t[t[2] === '1' ? 0 : 1]); };
  for (let i = 0; i < A.length; i++) { const a = A[i], b = B[i]; if (i) L += hypot(b[0] - B[i - 1][0], b[1] - B[i - 1][1]); P.push(a[0], y0, a[1], b[0], y1, b[1]); U.push(L / u, 0, L / u, h / v); if (i && garde(A[i - 1][2])) { const k = i * 2; I.push(k - 2, k, k - 1, k - 1, k, k + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
}
function vider(o) { o.traverse(x => { x.geometry?.dispose(); for (const m of [x.material].flat()) if (m && !m.userData.garder) { m.map && !m.map.userData.garder && m.map.dispose(); m.dispose(); } }); }
texTerrain.userData.garder = true;
function construireStade(k) {
  const cle = k.id + (nuit ? 'n' : 'j'); if (cle === stadeCle) return; stadeCle = cle;
  if (stade) { SS.remove(stade); vider(stade); } stade = new THREE.Group(); SS.add(stade); filet = []; drapeaux = null;
  const club = k.tenue.slice(0, 2).map(x => '#' + x), d = STADES[k.id] || { ray: 6, recul: 1, et: [[18, 11, 'wens']], sg: [k.tenue[0], k.tenue[1], k.tenue[0], k.tenue[0]], toit: ['wens', 17, 5, 'dfe3e8'], fac: 'b9bec5', decor: 'ville' }, { ray, chan } = d, rnd = hasard(+k.id), sombre = nuit ? .5 : 1;
  const std = (c, o = {}) => { const m = new THREE.MeshStandardMaterial({ color: c, roughness: .85, side: THREE.DoubleSide, ...o }); if (!o.map) m.color.multiplyScalar(o.brut ? 1 : sombre); delete m.brut; return m; };
  let couvert = false; const add = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.userData.toit = couvert; stade.add(o); return o; }, box = (x, y, z, w, h, p, m) => add(new THREE.BoxGeometry(w, h, p), m, x, y, z), cyl = (x, z, r1, r0, h, m, n = 20, y = h / 2) => add(new THREE.CylinderGeometry(r1, r0, h, n), m, x, y, z);
  const barre = (a, b, e, m) => { const A = new V3(...a), Z = new V3(...b), o = add(new THREE.BoxGeometry(e, e, A.distanceTo(Z)), m); o.position.copy(A).lerp(Z, .5); o.lookAt(Z); return o; };
  const semer = (g, m, L) => { const o = new THREE.InstancedMesh(g, m, L.length), M = new THREE.Matrix4(), q = new THREE.Quaternion(); L.forEach((l, i) => { M.compose(_p.set(l[0], l[1], l[2]), q.setFromEuler(_e.set(0, l[4] || 0, 0)), _s2.set(l[3], l[5] || l[3], l[6] || l[3])); o.setMatrixAt(i, M); if (l[7] !== undefined) o.setColorAt(i, _c.set(l[7]).multiplyScalar(sombre)); }); o.computeBoundingSphere(); stade.add(o); return o; };
  const tex = (w, h, f, rx, ry) => { const [c, g] = toile(w, h); f(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; if (rx) t.repeat.set(rx, ry); return t; }, teint = c => '#' + new THREE.Color(c).multiplyScalar(sombre).getHexString();
  const beton = std(0xb7b9b8), blanc = std(0xeff1f4), noir = std(0x2b2f38), acier = std(0xc5ccd6, { metalness: .3, roughness: .5 });

  /* ---- pelouse, piste et sol ---- */
  terrainM = new THREE.MeshStandardMaterial({ map: texTerrain, roughness: .95, emissive: 0xffffff, emissiveMap: texTerrain, emissiveIntensity: nuit ? .22 : .05 });
  add(new THREE.PlaneGeometry(115, 74.8).rotateX(-PI / 2), terrainM); add(new THREE.CircleGeometry(800, 40).rotateX(-PI / 2), std(d.decor === 'parc' || d.decor === 'foret' || d.decor === 'pellegrino' ? 0x7c9470 : 0x9a9d9c, { roughness: 1 }), 0, -.9, 0);
  if (d.recul > 0) add(anneau(-1.2, -.03, d.recul, .02, ray > 20 ? ray : 4, { chan }), std(d.piste ? '#' + d.piste : 0x3a7d4c, { roughness: 1 }));
  const pub = new THREE.MeshBasicMaterial({ map: tex(1024, 48, g => { g.fillStyle = nuit ? '#0f1c44' : '#1d4fd8'; g.fillRect(0, 0, 1024, 48); g.fillStyle = '#fff'; g.font = `900 italic 34px ${POLICE}`; for (let i = 0; i < 4; i++) g.fillText('NOVANTA', 20 + i * 256, 36); }) }), dosPub = std(0x39435a);
  for (const [x, z, w, a] of [[0, -36.6, 104, 0], [0, 36.6, 104, PI], [55.6, 0, 66, -PI / 2], [-55.6, 0, 66, PI / 2]]) { const m = pub.clone(); m.map = pub.map.clone(); m.map.repeat.set(w / 40, 1); const o = add(new THREE.PlaneGeometry(w, .95), m, x, .48, z); o.rotation.y = a; const b = add(new THREE.PlaneGeometry(w, .95), dosPub, x * 1.001, .48, z * 1.001); b.rotation.y = a + PI; }
  for (const x of [-13, 13]) { add(new THREE.CylinderGeometry(1.5, 1.5, 9, 18, 1, false, 0, PI), std(0xdfe5ee, { transparent: true, opacity: .75 }), x, .5, 36.9 + min(1, max(0, d.recul)) * .8).rotation.z = PI / 2; }

  /* ---- gradins ---- */
  const G = { w: d.sg[0], e: d.sg[1], n: d.sg[2], s: d.sg[3] }, FM = {}, foule = c => FM[c] ??= (() => { const t = texFoule(c, club, c.length + +k.id, .42), m = new THREE.MeshStandardMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: nuit ? .26 : .1, roughness: .95, side: THREE.DoubleSide }); return m; })();
  const haut = { w: 0, e: 0, n: 0, s: 0 }, loin = { w: 0, e: 0, n: 0, s: 0 }, coins = d.coins === 0 ? 0 : 1; let r = d.recul, y = 1.1, rM = 0, yM = 0;
  add(anneau(r, 0, r, y, ray, { chan, coins }), std(club[0]));
  d.et.forEach(([p, h, cotes], i) => {
    if (!p) return; const o = { chan, cotes, coins };
    if (i) { const av = min(5, p * .3), M = d.mono || ''; for (const c of cotes) if (M.includes(c)) add(anneau(r, y, r - av, y + 2.7, ray, { ...o, seul: c }), foule(G[c])); const o2 = M ? { ...o, cotes: [...cotes].filter(c => !M.includes(c)).join('') } : o; add(anneau(r - av, y + 2.7, r, y + 2.7, ray, o2), beton); add(anneau(r, y, r, y + 2.7, ray, o2), noir); r -= av; y += 2.7; add(anneau(r, y - .9, r, y + 1, ray, o2), i === 2 ? blanc : std(d.bord ? '#' + d.bord : 0xd7dbe1)); }
    for (const c of cotes) { add(anneau(r, y, r + p, y + h, ray, { ...o, seul: c }), d.nu === i || d.chantier?.includes(c) ? beton : foule(G[c])); haut[c] = y + h; loin[c] = r + p; }
    r += p; y += h; rM = max(rM, r); yM = max(yM, y);
    add(anneau(r, y - .2, r, y + 1.1, ray, o), std(d.bord ? '#' + d.bord : 0xd2d6dc));
  });
  if (!coins) for (const c of 'wens') if (haut[c]) { const p = d.et.filter(e => e[2].includes(c)), n = p.at(-1), z = c === 'n' || c === 's', L = (z ? 38.5 : 57) + d.recul, sgn = c === 'n' || c === 'w' ? 1 : -1; for (const e of [-1, 1]) { const S = new THREE.Shape(), R0 = d.recul, R1 = loin[c]; S.moveTo(R0, 0); S.lineTo(R1, 0); S.lineTo(R1, haut[c] + 1); S.lineTo(R0, 1.1); const g = new THREE.ShapeGeometry(S), q = g.attributes.position; const cr = min(max(1, ray + R0 * .8), 36); for (let i = 0; i < q.count; i++) { const a = q.getX(i), b = q.getY(i), long = e * (L + (a - R0) * .2 - cr); if (z) q.setXYZ(i, sgn * (57 + a), b, long); else q.setXYZ(i, long, b, sgn * (38.5 + a)); } g.computeVertexNormals(); add(g, beton); } }

  /* ---- façades ---- */
  const vitres = (c, n = 3) => tex(256, 128, g => { g.fillStyle = teint('#' + c); g.fillRect(0, 0, 256, 128); g.fillStyle = 'rgba(0,0,0,.2)'; for (let i = 0; i < 4; i++) g.fillRect(i * 64, 0, 5, 128); for (let j = 0; j < n; j++) for (let i = 0; i < 4; i++) { g.fillStyle = nuit && rnd() > .45 ? '#ffe2ae' : 'rgba(25,34,54,.62)'; g.fillRect(i * 64 + 14, 14 + j * 118 / n, 40, 58 / n); } });
  if (d.modele !== 'sansiro' && d.modele !== 'easi' && !d.coque) for (const c of 'wens') if (haut[c]) add(anneau(loin[c] + .8, -1, loin[c] + 1.6, haut[c] + .8, ray, { chan, seul: c, coins, u: 26, v: haut[c] }), std(0xffffff, { map: vitres(d.fac || 'c5cad1') }));
  /* ---- toiture : dessus, sous-face et poutres ---- */
  /* onde : le toit monte au-dessus des longs côtés et redescend derrière les buts */
  const vague = (x, z) => d.onde ? d.onde * (z / 38.5) ** 2 / ((x / 57) ** 2 + (z / 38.5) ** 2 + .01) : 0, leve = g => { if (d.onde) { const q = g.attributes.position; for (let i = 0; i < q.count; i++) q.setY(i, q.getY(i) + vague(q.getX(i), q.getZ(i))); g.computeVertexNormals(); } return g; };
  const toiture = (cotes, av, dy, c, o = {}) => { for (const q of cotes) { if (!haut[q]) continue; const h = haut[q] + dy, R0 = loin[q] - av, R1 = loin[q] + 2.4, oo = { chan, seul: q, coins }; add(leve(anneau(R0, h + 1.6, R1, h, ray, oo)), std('#' + c, { roughness: .5 })); add(leve(anneau(R0, h + .9, R1, h - .8, ray, oo)), noir); add(leve(anneau(R0, h + .8, R0, h + 2.2, ray, oo)), std(o.bord || club[0])); }
    const bords = {}, C0 = contour(rM, ray, chan); for (let i = 0; i < C0.length - 1; i += (chan ? 1 : 2)) { const q = C0[i][2]; if (q.length > 1 && !coins) continue; const cq = q.length === 1 ? q : q[2] === '1' ? q[0] : q[1]; if (!cotes.includes(cq) || !haut[cq]) continue; const [A, B] = bords[cq] ??= [contour(loin[cq] - av * .9, ray, chan), contour(loin[cq] + 1.6, ray, chan)], h = haut[cq] + dy, va = vague(...A[i]), vb = vague(...B[i]); barre([A[i][0], h + .7 + va, A[i][1]], [B[i][0], h - .9 + vb, B[i][1]], .45, acier); barre([B[i][0], -1, B[i][1]], [B[i][0], h + vb, B[i][1]], .7, acier); } };
  if (d.toit) { couvert = true; toiture(...d.toit); couvert = false; }
  if (!d.modele) elements();

  /* ---- éléments qui font reconnaître un stade : une ligne de stades-europe.js les demande ---- */
  function elements() {
    const dy = d.toit?.[2] ?? 2, av = d.toit?.[1] ?? 0, col = c => std('#' + c, { roughness: .55 }), dessus = q => haut[q] + (d.toit?.[0].includes(q) ? dy : 1), bout = { w: [0, 1], e: [0, -1], n: [1, 0], s: [-1, 0] };
    /* Enveloppe : bombée, à losanges (coussins), lames ou plis, éclairée la nuit */
    if (d.coque) { const [c, motif, lueur, b = 4] = d.coque, t = tex(256, 256, g => { g.fillStyle = teint('#' + c); g.fillRect(0, 0, 256, 256); if (nuit && lueur) { g.globalAlpha = .75; g.fillStyle = '#' + lueur; g.fillRect(0, 0, 256, 256); g.globalAlpha = 1; } g.strokeStyle = 'rgba(20,28,48,.3)'; g.fillStyle = 'rgba(20,28,48,.16)'; g.lineWidth = 3;
        if (motif === 'losange') for (let i = -4; i < 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64 + 256, 256); g.moveTo(i * 64, 256); g.lineTo(i * 64 + 256, 0); g.stroke(); }
        if (motif === 'lames') for (let i = 0; i < 12; i++) g.fillRect(0, i * 21.3, 256, 9); if (motif === 'plis') for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32 + 20, 0); g.lineTo(i * 32 + 6, 256); g.lineTo(i * 32, 256); g.fill(); } }), m = std(0xffffff, { map: t, roughness: .45, ...(nuit && lueur && { emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .55 }) });
      for (const q of 'wens') if (haut[q]) { const h = dessus(q), R = loin[q] + 2, o = { chan, seul: q, coins, u: 26, v: 26 }, haute = g => { const p = g.attributes.position; for (let i = 1; i < p.count; i += 2) p.setY(i, p.getY(i) + vague(p.getX(i), p.getZ(i))); g.computeVertexNormals(); return g; }; add(anneau(R, -1, R + b, h * .5, ray, o), m); add(haute(anneau(R + b, h * .5, R + .4, h + .3, ray, o)), m); } }
    /* Voiles de béton autour du stade */
    if (d.ailettes) { const m = col(d.ailettes), A = contour(rM + 5, ray), Z = contour(rM + 1, ray), I = contour(rM - av + 2, ray); for (let i = 0; i < A.length - 1; i++) { const q = A[i][2][0], h = dessus(q) + 1.5; barre([A[i][0], -1, A[i][1]], [Z[i][0], h, Z[i][1]], 1.5, m); couvert = true; barre([Z[i][0], h, Z[i][1]], [I[i][0], h + 1.4, I[i][1]], 1.2, m); couvert = false; } }
    /* Arcs et poutres au-dessus du toit */
    couvert = true;
    if (d.arcs) { const [Q, f, c] = d.arcs, m = col(c); for (const q of Q) { const [bx, bz] = bout[q], L = (bz ? 57 : 38.5) + rM * (ray > 15 ? .62 : .4), D = (bz ? 38.5 : 57) + loin[q] - av * .75, h = dessus(q), P = u => { const l = u * L, y = h + 1 + f * (1 - u * u); return bz ? [l, y, bz * D] : [bx * D, y, l]; }; for (let i = -10; i < 10; i++) { barre(P(i / 10), P((i + 1) / 10), 1.3, m); if (i > -8 && i % 2) { const a = P(i / 10); barre(a, [a[0], h + 1, a[2]], .22, acier); } } } }
    if (d.poutres) { const [Q, f, c] = d.poutres, m = col(c); for (const q of Q) { const [bx, bz] = bout[q], L = (bz ? 57 : 38.5) + loin[q] * (coins ? .45 : .12), D = (bz ? 38.5 : 57) + loin[q] - av * .8, h = dessus(q) + 1.5, P = (u, y) => { const l = u * L, v = vague(bz ? l : 57, bz ? 60 : 0); return bz ? [l, h + y + v, bz * D] : [bx * D, h + y + v, l]; }; for (let i = -7; i < 7; i++) { barre(P(i / 7, 0), P((i + 1) / 7, 0), .7, m); barre(P(i / 7, f), P((i + 1) / 7, f), .7, m); barre(P(i / 7, i % 2 ? f : 0), P((i + 1) / 7, i % 2 ? 0 : f), .4, m); } } }
    if (d.cube) { const ec = new THREE.MeshBasicMaterial({ color: nuit ? 0x3f7bff : 0x1b2c5c }), h = yM + dy - 7; box(0, h, 0, 11, 6, 8, ec); box(0, h + 3.4, 0, 12, .8, 9, acier); for (const x of [-1, 1]) for (const z of [-1, 1]) barre([x * 5, h + 3, z * 4], [x * (57 + rM - av), yM + dy + 1, z * (38.5 + rM - av) * .8], .16, acier); }
    if (d.cables) for (let i = -8; i <= 8; i++) for (const e of [0, 1]) { const x = i * 6 + e * 1.4, W = 38.5 + loin.w - av, h = dessus('w') + 1; for (let j = -4; j < 4; j++) barre([x, h - 3 + 3 * (j / 4) ** 2, j / 4 * W], [x, h - 3 + 3 * ((j + 1) / 4) ** 2, (j + 1) / 4 * W], .14, acier); }
    couvert = false;
    /* Pylônes : aux angles, par paires, ou le long des tribunes, avec leurs haubans */
    if (d.mats) { const [ou, h, c, haub, clair] = d.mats, m = clair && nuit ? new THREE.MeshBasicMaterial({ color: +('0x' + c) }) : col(c), X = 57 + rM, Z = 38.5 + rM, P = []; for (const x of [-1, 1]) for (const z of [-1, 1]) { const f = ray > 20 ? .74 : .96; if (ou === 'coins') P.push([x * (X + 4) * f, z * (Z + 4) * f]); if (ou === 'huit') P.push([x * X * (ray > 12 ? .62 : .78), z * (Z + 4)], [x * (X + 4), z * Z * (ray > 12 ? .5 : .66)]); if (ou === 'bords') P.push([x * X * .2, z * (Z + 5)], [x * X * .6, z * (Z + 4) * (ray > 20 ? .93 : 1)]); }
      const plein = d.toit?.[0].length === 4 && yM > 14; for (const [x, z] of P) { if (clair) box(x, h / 2, z, 4, h, 4, m); else cyl(x, z, .8, 1.3, h, m, 10); if (haub) { const k = 1 - (av * .8 + 4) / hypot(x, z), t = [x * k, yM + dy + 1, z * k]; barre([x, h - 1, z], t, .4, m); for (const e of [-9, 9]) barre([x, h - 1, z], [t[0] + (abs(z) > abs(x) * .7 ? e : 0), t[1], t[2] + (abs(z) > abs(x) * .7 ? 0 : e)], .25, m); } if (!plein && !haub) for (let j = 0; j < 4; j++) for (let i = -2; i <= 2; i++) lampes.push([x + i * 1.5, h - 1 + j * 1.5, z]); } }
    if (d.tours) { const [h, l, c, ronde] = d.tours, m = std(0xffffff, { map: vitres(c, 5) }); for (const x of [-1, 1]) for (const z of [-1, 1]) { const f = ray > 20 ? .74 : 1, X = x * (57 + rM - (ray > 20 ? 0 : 1)) * f, Z = z * (38.5 + rM - (ray > 20 ? 0 : 1)) * f; ronde ? cyl(X, Z, l / 2, l / 2, h, m, 24) : box(X, h / 2 - 1, Z, l, h, l, m); } }
    /* Bout de terrain : falaise, mur d'immeubles, talus, chantier et grues */
    if (d.falaise) { const [bx] = bout[d.falaise], g = new THREE.PlaneGeometry(150, 46, 40, 12), p = g.attributes.position, z = hasard(7); for (let i = 0; i < p.count; i++) { const u = abs(p.getX(i)) / 75; p.setXYZ(i, p.getX(i) + (z() - .5) * 2, (p.getY(i) + 23) * (1 - .45 * u * u), (z() - .5) * 5 - u * u * 12 - (p.getY(i) > 0 ? 4 : 0)); } g.computeVertexNormals(); const o = add(g, std(0xb09a7c, { roughness: 1, flatShading: true })); o.position.set(bx * 76, -1, 0); o.rotation.y = -bx * PI / 2; }
    if (d.mur) { const [bx] = bout[d.mur]; box(bx * 60, 3, 0, 1, 7, 84, blanc); for (let i = -1; i <= 1; i++) box(bx * 74, 13, i * 30, 14, 27 + i * 3, 27, std(0xffffff, { map: vitres('b5684a', 6) })); }
    if (d.talus) add(anneau(rM + 3, yM * .5, rM + 34, -1, ray), std(0x5f8a4c, { roughness: 1 }));
    const grue = (x, z, h, a) => { const j = std(0xd98a2b); barre([x, 0, z], [x, h, z], 1.5, j); barre([x - cos(a) * 14, h, z - sin(a) * 14], [x + cos(a) * 44, h, z + sin(a) * 44], 1.1, j); barre([x, h + 7, z], [x + cos(a) * 30, h, z + sin(a) * 30], .3, j); barre([x, h, z], [x, h + 7, z], .8, j); box(x - cos(a) * 12, h - 2, z - sin(a) * 12, 4, 3, 4, beton); };
    if (d.chantier) for (const q of d.chantier) { const [bx, bz] = bout[q], D = loin[q] + 7, L = bz ? 50 : 32; for (let i = -4; i <= 4; i++) { const l = i / 4 * L, X = bz ? l : bx * (57 + D), Z = bz ? bz * (38.5 + D) : l; box(X, 11, Z, 1.2, 24, 1.2, acier); if (i < 4) for (const h of [8, 16, 23]) { const l2 = (i + 1) / 4 * L; barre([X, h, Z], bz ? [l2, h, Z] : [X, h, l2], .7, acier); } } grue(bz ? 30 : bx * (57 + D + 12), bz ? bz * (38.5 + D + 12) : 20, 48, 2.4); }
    if (d.grues) for (const [x, z, a] of [[1, 1, 3.6], [-1, 1, 5.4], [1, -1, 2.2], [-1, -1, .6]]) grue(x * (57 + rM * .8), z * (38.5 + rM * .8), 62, a);
    /* Rivière le long d'un côté */
    if (d.fleuve) { const [bx, bz] = bout[d.fleuve], e = add(new THREE.PlaneGeometry(1500, 80).rotateX(-PI / 2), std(0x55809c, { roughness: .2, metalness: .35 }), bx * (57 + rM + 58), -.55, bz * (38.5 + rM + 58)); if (bx) e.rotation.y = PI / 2; }
    if (d.repere === 'cottage') { const x = -(57 + d.recul + 6), z = -(38.5 + d.recul + 6); box(x, 4, z, 13, 9, 11, std(0xffffff, { map: vitres('ece5d6', 2) })); const t = add(new THREE.ConeGeometry(10, 5, 4), std(0x7c4436), x, 11, z); t.rotation.y = PI / 4; }
    if (d.repere === 'coq') { const or = std(0xc9a452, { metalness: .6, roughness: .3 }), x = -(57 + loin.s - av), h = dessus('s') + 4; add(new THREE.SphereGeometry(2.6, 18, 12), or, x, h, 0); add(new THREE.ConeGeometry(2.4, 7, 12), or, x, h + 5, 0); add(new THREE.SphereGeometry(1.3, 12, 10), or, x + .8, h + 9, 0); }
    if (d.repere === 'arcades') { const m = col('ead9b8'), x = 57 + rM + 7; for (let i = -4; i <= 4; i++) { const z = i * 10; for (const e of [-4, 4]) box(x, 9, z + e, 2.4, 20, 1.6, m); for (let j = 0; j < 8; j++) { const a = j / 8 * PI, b = (j + 1) / 8 * PI; barre([x, 19 + 4 * sin(a), z + 4 * cos(a)], [x, 19 + 4 * sin(b), z + 4 * cos(b)], 1.7, m); } } box(x, 25, 0, 3, 2.4, 92, m); }
    if (d.repere === 'chateau') { const m = std(0xffffff, { map: vitres('9c4a38', 3) }), z = 38.5 + loin.w + 9; box(0, 6, z, 44, 14, 9, m); for (const x of [-18, 18]) { box(x, 10, z, 8, 22, 10, m); add(new THREE.ConeGeometry(6.4, 9, 4), std(0x4f7f6c), x, 25.5, z).rotation.y = PI / 4; } }
  }

  /* ================= SAN SIRO ================= */
  if (d.modele === 'sansiro') {
    /* Façade : les rampes hélicoïdales empilées, qui s'évasent vers le haut */
    const rampes = std(0xffffff, { map: tex(64, 256, (g, w, h) => { g.fillStyle = teint('#5c5c58'); g.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { g.fillStyle = teint('#cfcabd'); g.fillRect(0, i * 28.4, w, 15); g.fillStyle = teint('#a39e92'); g.fillRect(0, i * 28.4 + 15, w, 3); } }) }), rf = loin.w - 4, yo = haut.w - 8; rampes.map.repeat.set(1, 1);
    add(anneau(rf - 9, -1, rf + 1, yo * .55, 15, { u: 30, v: yo * .56 }), rampes); add(anneau(rf + 1, yo * .55, rf + 5, yo, 15, { u: 30, v: yo * .46 }), rampes); add(anneau(rf + 5, yo, rf + 5, yo + 3.4, 15), std(0xd8d3c6)); add(anneau(rf - 3, yo + .5, rf + 5, yo + .5, 15), beton);
    /* Les onze tours : quatre aux angles portent la toiture, sept soutiennent le troisième anneau */
    const tour = std(0xffffff, { map: tex(128, 512, (g, w, h) => { g.fillStyle = teint('#4d4d4b'); g.fillRect(0, 0, w, h); for (let i = -1; i < 15; i++) { g.fillStyle = teint('#d3cec1'); g.beginPath(); g.moveTo(0, i * 36); g.lineTo(w, i * 36 + 36); g.lineTo(w, i * 36 + 58); g.lineTo(0, i * 36 + 22); g.fill(); } }) }), X = 57 + rf + 6, Z = 38.5 + rf + 6, HT = haut.w + 17, lisse = std(0xc9c4b8);
    for (const x of [-1, 1]) for (const z of [-1, 1]) { cyl(x * (X - 4), z * (Z - 4), 6.4, 6.4, yo + 4, tour, 32); cyl(x * (X - 4), z * (Z - 4), 4.6, 4.6, HT - yo + 4, lisse, 28, (HT + yo) / 2 + 2); }
    for (const [x, z] of [[-.42, 1], [0, 1], [.42, 1], [1, .32], [1, -.32], [-1, .32], [-1, -.32]]) cyl(x * (abs(x) === 1 ? X + 1 : X), z * (abs(z) === 1 ? Z + 1 : Z), 5.6, 5.6, yo + 1, tour, 28);
    couvert = true;
    /* Toiture : quatre grands pans clairs autour de l'ouverture, et le quadrillage de poutres rouges */
    const rouge = std(0xb8222c, { roughness: .55 }), pan = std(0xffffff, { map: tex(128, 128, g => { g.fillStyle = teint('#dcdedc'); g.fillRect(0, 0, 128, 128); g.fillStyle = teint('#aab0b4'); for (let i = 0; i < 8; i++) g.fillRect(0, i * 16, 128, 5); }), transparent: true, opacity: .94 }), yt = HT - 5, OX = 47, OZ = 31, EX = X - 3, EZ = Z - 3;
    const dalle = (x0, x1, z0, z1) => { const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-PI / 2), m = pan.clone(); m.map = pan.map.clone(); m.map.repeat.set((x1 - x0) / 22, (z1 - z0) / 14); add(g, m, (x0 + x1) / 2, yt, (z0 + z1) / 2); };
    dalle(-EX, EX, OZ, EZ); dalle(-EX, EX, -EZ, -OZ); dalle(OX, EX, -OZ, OZ); dalle(-EX, -OX, -OZ, OZ);
    const treillis = (a, b, h, l) => { const A = new V3(...a), B = new V3(...b), D = A.distanceTo(B), n = round(D / h / 1.15), u = B.clone().sub(A).normalize(), c = new V3(-u.z, 0, u.x).multiplyScalar(l / 2), pt = (t, dy, s) => { const q = A.clone().lerp(B, t).addScaledVector(c, s); q.y += dy; return q.toArray(); }; for (const s of [-1, 1]) { barre(pt(0, 0, s), pt(1, 0, s), .75, rouge); barre(pt(0, h, s), pt(1, h, s), .75, rouge); for (let i = 0; i < n; i++) barre(pt(i / n, i % 2 ? h : 0, s), pt((i + 1) / n, i % 2 ? 0 : h, s), .38, rouge); } };
    for (const s of [-1, 1]) { treillis([-X - 16, yt + 3, s * (Z - 4)], [X + 16, yt + 3, s * (Z - 4)], 6, 4); treillis([s * (X - 4), yt + 3, -Z - 16], [s * (X - 4), yt + 3, Z + 16], 6, 4); treillis([-X + 4, yt + 1, s * (OZ + 2)], [X - 4, yt + 1, s * (OZ + 2)], 4, 2.4); treillis([s * (OX + 2), yt + 1, -Z + 4], [s * (OX + 2), yt + 1, Z - 4], 4, 2.4);
      for (const e of [-1, 1]) { const f = (x, z, ax) => { const o = box(x, yt + 8, z, ax ? 17 : 4.4, 7, ax ? 4.4 : 17, rouge); o.rotation[ax ? 'z' : 'x'] = (ax ? sign(x) : -sign(z)) * .3; }; f(s * (X + 10), e * (Z - 4), 1); f(s * (X - 4), e * (Z + 10), 0); } }
    for (let i = -5; i <= 5; i++) if (abs(i * 17) > OX || true) for (const s of [-1, 1]) barre([i * 17, yt + .8, s * OZ], [i * 17, yt + .8, s * EZ], .5, rouge);
    couvert = false;
    for (let i = 0; i < 15; i++) { const a = PI * (.08 + i / 14 * .84), q = add(new THREE.CylinderGeometry(6, 6, .7, 24), blanc, cos(a) * (X + 32), 5, sin(a) * (Z + 34)); cyl(q.position.x, q.position.z, .5, .5, 5, acier, 8); }
    /* Tableau lumineux suspendu */
    const ec = new THREE.MeshBasicMaterial({ color: nuit ? 0x3f7bff : 0x1b2c5c }); couvert = true; for (const s of [-1, 1]) box(s * (OX + 13), yt - 6, 0, .8, 6, 20, ec); couvert = false;
  }
  /* ================= EASI ARENA ================= */
  if (d.modele === 'easi') {
    const vert = std(0x2f9a50), rq = loin.n, h = haut.n + 4.6, o3 = { chan: 1, cotes: 'ens' }, tole = std(0xdfe3e8, { roughness: .45 }), dessous = std(0x4a4f55);
    couvert = true; for (const c of 'ens') { const o = { chan: 1, seul: c }; add(anneau(rq - 11.5, h + 1.4, rq + 6, h - .6, ray, o), tole); add(anneau(rq - 11.5, h + .9, rq + 6, h - 1.2, ray, o), dessous); add(anneau(rq - 11.5, h + .5, rq - 11.5, h + 1.7, ray, o), vert); add(anneau(rq + 6, h - 1.9, rq + 6, h - .4, ray, o), tole); }
    couvert = false; add(anneau(rq + 1.5, 3.4, rq + 1.5, h - 1, ray, o3), std(0xe9ebec));
    /* Piliers de béton et grands panneaux colorés tout autour */
    const A = contour(rq + 5.4, ray, 1), Bc = contour(rq - 10.5, ray, 1), art = [0, 1, 2, 3].map(i => std(0xffffff, { map: tex(128, 128, g => { const q = hasard(i * 9 + 3), P = [['#22418f', '#c23a4a', '#e8edf5', '#2f7fb8'], ['#8a2f6a', '#2b3f8c', '#d9704a', '#f0f0f0'], ['#b8303a', '#1f5f8a', '#5aa7c9', '#20264a'], ['#3c3f8f', '#d04a5a', '#7fc0b0', '#1c2a50']][i]; for (let j = 0; j < 60; j++) { g.fillStyle = teint(P[j % 4]); g.globalAlpha = .85; g.beginPath(); g.ellipse(q() * 128, q() * 128, 8 + q() * 34, 5 + q() * 16, q() * 3, 0, 7); g.fill(); } }) }));
    for (let i = 0; i < A.length - 1; i++) { const t = A[i][2]; if (t === 'w' || t.includes('w')) continue; const [x, z] = A[i], [x2, z2] = A[i + 1], ang = Math.atan2(x2 - x, z2 - z), L = hypot(x2 - x, z2 - z), n = max(1, round(L / 6.5)); for (let j = 0; j < n; j++) { const u = j / n, px = mel(x, x2, u), pz = mel(z, z2, u); const p = box(px, (h - 1) / 2 - .4, pz, 1.1, h - .6, 1.9, beton); p.rotation.y = ang + PI / 2; const m = box(mel(x, x2, u + .5 / n), h - 4.1, mel(z, z2, u + .5 / n), .3, 4.4, L / n - 1.5, art[(i + j) % 4]); m.rotation.y = ang; m.position.x *= .975; m.position.z *= .965; } }
    for (let i = 0; i < A.length - 1; i++) if (!A[i][2].includes('w')) for (const u of [0, .5]) { const a = [mel(Bc[i][0], Bc[i + 1][0], u), h + .7, mel(Bc[i][1], Bc[i + 1][1], u)], b = [mel(A[i][0], A[i + 1][0], u), h - 1.3, mel(A[i][1], A[i + 1][1], u)]; couvert = true; barre(a, b, .5, acier); couvert = false; }
    /* Bâtiment principal : boîte blanche à toit noir, percée de vert */
    const zb = 38.5 + loin.w, larg = 122, bat = std(0xf6f7f8); box(0, 5.6, zb + 10, larg, 11.4, 18, bat); box(0, .1, zb + 10.1, larg + .3, 1.8, 18.3, noir); couvert = true; box(0, 11.8, zb + 4, larg + 4, .9, 32, noir); box(0, 11.35, zb - 12.1, larg + 4, 1.1, .3, vert); couvert = false; box(0, 11.5, zb + 10, larg, .5, 18, noir);
    const verre = std(0x9fb6c9, { metalness: .4, roughness: .15, emissive: nuit ? 0xffdca0 : 0, emissiveIntensity: nuit ? .55 : 0 }); box(0, 8.7, zb + .9, larg - 14, 4.2, .3, verre); for (let i = -9; i <= 9; i++) box(i * 5.8, 8.7, zb + .7, .25, 4.3, .5, vert);
    const q = hasard(11); for (let i = -11; i <= 11; i++) for (const y0 of [4.2, 8.2]) if (q() > .5) { box(i * 5 + q() * 2, y0, zb + 19.1, 2.2 + q() * 2.4, 2, .2, q() > .5 ? vert : verre); }
    for (const [t, px, x, y0, W0] of [['RAAL', 190, 16, 6.4, 15]]) { const m = new THREE.MeshBasicMaterial({ transparent: true, map: tex(512, 200, g => { g.fillStyle = '#2f9a50'; g.font = `900 ${px}px ${POLICE}`; g.textAlign = 'center'; g.fillText(t, 256, 165); }) }); const e = add(new THREE.PlaneGeometry(W0, W0 * .39), m, x, y0, zb + 19.25); }
    /* Mâts d'éclairage fins, posés sur les tribunes */
    for (const s of [-1, 1]) for (const x of [-42, -14, 14, 42]) { const z = s * (38.5 + rq + (s > 0 ? 6 : 3)); cyl(x, z, .16, .26, 15, acier, 8, h + 6); for (let j = 0; j < 3; j++) lampes.push([x, h + 9 + j * 1.9, z]); }
  }
  /* ================= RENZO BARBERA ================= */
  if (d.modele === 'barbera') {
    const bleu = std(0x66a9c6), rq = loin.n, zt = 38.5 + loin.w;
    /* Bandeau bleu ciel et charpente métallique du deuxième anneau */
    add(anneau(rq + .6, haut.n - .6, rq + 2.6, haut.n + 3, ray, { cotes: 'ens' }), bleu); add(anneau(rq - 6, 9, rq - 2, 12, ray, { cotes: 'ens' }), std(0x8a5148));
    const A = contour(rq + 2, ray), Bc = contour(rq - 12, ray), Cc = contour(rq - 3, ray); A.forEach((a, i) => { if (a[2] === 'w' || (a[2].length > 1 && a[2].includes('w') && a[2][a[2][2] === '1' ? 0 : 1] === 'w')) return; barre([Cc[i][0], -1, Cc[i][1]], [a[0], haut.n, a[1]], .7, acier); barre([a[0], haut.n - .5, a[1]], [Bc[i][0], 9, Bc[i][1]], .5, acier); });
    /* Tribune principale : plus haute, couverte d'une nappe blanche nervurée, façade à piliers bleus et panneaux roses */
    const L = 112; box(0, 9, zt + 7, L, 20, 13, std(0xffffff, { map: vitres('d9d6ce', 3) })); couvert = true; const nap = std(0xf4f6f8, { roughness: .45 }); const t1 = add(new THREE.BoxGeometry(L + 10, .9, 36), nap, 0, 22.4, zt - 4); t1.rotation.x = .1; const t2 = add(new THREE.BoxGeometry(L + 9, .3, 35.6), noir, 0, 21.8, zt - 4); t2.rotation.x = .1;
    for (let i = -7; i <= 7; i++) { couvert = true; barre([i * 8, 25, zt - 21.5], [i * 8, 21.3, zt + 14], .7, blanc); couvert = false; box(i * 8, 9.6, zt + 14.4, 1.5, 22, 2.4, bleu); if (i < 7 && i % 2) box(i * 8 + 4, 13, zt + 13.8, 6, 8.5, .4, std(0xe58fae)); }
    for (let i = -6; i <= 6; i++) barre([i * 9, 11, zt - 1], [i * 9, 21.8, zt - 1], .5, acier);
    for (const x of [-1, 1]) for (const z of [-1, 1]) { const px = x * (57 + rq * .82), pz = z * (38.5 + rq * 1.02) + (z > 0 ? 8 : 0); cyl(px, pz, .8, 1.5, 50, acier, 12); box(px, 50, pz, 9, .7, 2, acier).lookAt(0, 50, 0); for (let j = 0; j < 4; j++) for (let i = -2; i <= 2; i++) lampes.push([px + i * 1.7 * (abs(pz) / hypot(px, pz)), 47.5 + j * 1.7, pz - i * 1.7 * sign(px * pz) * (abs(px) / hypot(px, pz))]); }
  }
  /* ---- mâts et repères des autres stades ---- */
  if (!d.modele) for (const x of [-1, 1]) for (const z of [-1, 1]) { const f = ray > 20 ? .72 : .97, X = x * (57 + rM + 4) * f, Z = z * (38.5 + rM + 4) * (ray > 20 ? .82 : .97), plein = d.toit?.[0].length === 4 && yM > 14; if (plein) { for (let i = -3; i <= 3; i++) lampes.push([i * 14, haut[z > 0 ? 'w' : 'e'] + d.toit[2] + 2.8 + vague(i * 14, 60), z * (38.5 + loin[z > 0 ? 'w' : 'e'] - d.toit[1])]); continue; } if (d.mats) continue; const h = max(30, yM + 20); cyl(X, Z, .5, 1.1, h, acier, 10); for (let j = 0; j < 3; j++) for (let i = -2; i <= 2; i++) lampes.push([X + i * 1.5, h - 1 + j * 1.5, Z]); }
  if (d.pylones === 1) for (const x of [-1, 1]) for (const z of [-1, 1]) { const p = [x * 47, 0, z * (38.5 + rM + 5)], t = [x * 38, 52, z * (38.5 + rM * .55)]; barre([p[0] - 6, 0, p[2]], t, 1.3, blanc); barre([p[0] + 6, 0, p[2]], t, 1.3, blanc); for (const u of [-24, -8, 8, 24]) barre(t, [x * 38 + u, yM + 7, z * (38.5 + rM - 20)], .3, acier); }
  if (d.pylones === 2) for (const x of [-46, 46]) { box(x, 18, 38.5 + loin.w + 5, 4.5, 38, 5, std(0xc9c7c2)); for (const u of [-14, 0, 14]) barre([x, 36, 38.5 + loin.w + 4], [x + u, haut.w + 8.5, 38.5 + loin.w - 18], .4, acier); }
  if (d.repere === 'tours') for (const x of [-1, 1]) for (const z of [-1, 1]) { box(x * (57 + rM - 1), 15, z * (38.5 + rM - 1), 13, 33, 13, std(0xffffff, { map: vitres('a8412f', 4) })); }
  if (d.repere === 'maratona') { const m = std(0xffffff, { map: vitres('b0603f', 5) }); box(0, 21, -(38.5 + rM + 4), 13, 44, 11, m); box(0, 45, -(38.5 + rM + 4), 15, 4, 13, std(0xd9c4a8)); }
  if (d.repere === 'torino') box(-(57 + rM + 26), 27, -30, 7, 56, 7, std(0x9a6a52)); if (d.repere === 'franchi') { box(0, 26, -(38.5 + rM + 3), 5, 56, 3.5, std(0xddd8cb)); }
  if (d.repere === 'pise') { const g = new THREE.Group(), m = std(0xf2ede0); for (let i = 0; i < 8; i++) { const o = new THREE.Mesh(new THREE.CylinderGeometry(i === 7 ? 6 : 8, i === 7 ? 6 : 8, 6.6, 28), std(0xffffff, { map: tex(256, 64, q => { q.fillStyle = teint('#efe9da'); q.fillRect(0, 0, 256, 64); q.fillStyle = teint('#8f8773'); for (let j = 0; j < 16; j++) { q.beginPath(); q.roundRect(j * 16 + 4, 16, 9, 48, [5, 5, 0, 0]); q.fill(); } }) })); o.position.y = 3.6 + i * 7.1; const p = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, .7, 28), m); p.position.y = i * 7.1; g.add(o, p); } g.rotation.z = -.07; g.position.set(70, 0, -165); stade.add(g); }

  /* ================= PAYSAGE ================= */
  const libre = (x, z, m = 16) => hypot(max(0, abs(x) - 57 - rM * .75), max(0, abs(z) - 38.5 - rM * .75)) > rM * .25 + m, D = d.decor, A = [], T = [], B = [], loinM = rM + 26;
  const dense = { parc: 260, foret: 420, pellegrino: 330, collines: 120, ville: 90, lac: 160, alpes: 130 }[D] ?? 80; for (let i = 0; i < dense * 3 && A.length < dense; i++) { const a = rnd() * 2 * PI, q = 100 + rM + rnd() * rnd() * 230, x = cos(a) * q * 1.1, z = sin(a) * q; if (!libre(x, z, d.modele === 'easi' ? 30 : 44)) continue; const e = 3.4 + rnd() * 3.6; A.push([x, e * 1.25, z, e, rnd() * 6, e * 1.15, e, ['#4d7a42', '#5c8a4a', '#3f6b3a', '#6b9456'][floor(rnd() * 4)]]); T.push([x, e * .3, z, 1, 0, e * .9, 1]); }
  semer(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ roughness: 1, flatShading: true }), A); semer(new THREE.CylinderGeometry(.4, .55, 1, 6), std(0x6b5442), T);
  const nb = { ville: 210, collines: 110, vesuve: 230, pellegrino: 150, parc: 46, foret: 20, alpes: 100, lac: 70, mer: 80, lagune: 60, marbre: 50, terril: 90 }[D] ?? 90; for (let i = 0; i < nb * 3 && B.length < nb; i++) { const a = rnd() * 2 * PI, q = 190 + rM + rnd() * 290, x = cos(a) * q, z = sin(a) * q; if (!libre(x, z, 70) || (['lac', 'lagune', 'mer', 'vesuve'].includes(D) && z < -120)) continue; const h = D === 'ville' || D === 'pellegrino' || D === 'vesuve' ? 14 + rnd() * 26 : 8 + rnd() * 13; B.push([x, h / 2 - 1, z, 13 + rnd() * 20, rnd() * 3, h, 12 + rnd() * 14, ['#d9d2c5', '#c9b8a2', '#e3ddd2', '#b9b4ac', '#cfa58a'][floor(rnd() * 5)]]); }
  if (d.modele === 'easi') for (const [x, z, w, h] of [[-95, -165, 60, 34], [10, -190, 74, 30], [120, -150, 40, 26]]) B.push([x, h / 2, z, w, .12, h, 16, '#cbb3a6']);
  semer(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: .9, map: tex(128, 128, g => { g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 128); for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) { g.fillStyle = nuit ? (rnd() > .6 ? '#ffd98f' : '#232c46') : '#6f7a8c'; g.fillRect(8 + i * 20, 8 + j * 17, 10, 9); } }), emissive: nuit ? 0x665030 : 0, emissiveIntensity: .4 }), B);
  /* Massif : profil(u) donne la hauteur de -1 à 1 */
  const massif = (dist, larg, hMax, profil, c, ang = 0, rug = 1) => { const n = 90, mr = 12, g = new THREE.PlaneGeometry(larg, 1, n, mr), q = g.attributes.position, z = hasard(+k.id + larg), br = Array.from({ length: n + 1 }, () => Array.from({ length: mr + 1 }, () => z() - .5)); for (let i = 0; i < q.count; i++) { const cx = i % (n + 1), cy = floor(i / (n + 1)), v = 1 - cy / mr, u = cx / n * 2 - 1, p = max(0, profil(u)); q.setY(i, v * p * hMax * (1 + rug * .16 * sin(u * 27 + v * 5) * v) + br[cx][cy] * 2.2 * v * rug - 3); q.setZ(i, (1 - v) * hMax * (.35 + .3 * v) + br[cx][cy] * 7 * rug); } g.computeVertexNormals(); const o = add(g, std(c, { roughness: 1, flatShading: true })); o.position.set(-sin(ang) * dist, 0, -cos(ang) * dist); o.rotation.y = ang; return o; };
  const cloche = (c, l) => u => Math.exp(-(((u - c) / l) ** 2));
  const eau = (z, c = 0x4f86ad) => add(new THREE.PlaneGeometry(1500, 620).rotateX(-PI / 2), std(c, { roughness: .18, metalness: .35 }), 0, -.6, z - 310);
  if (D === 'pellegrino') { massif(330, 620, 175, u => max(min(.8, cloche(-.15, .36)(u) * 1.08) + .05 * sin(u * 19), min(.62, cloche(.32, .24)(u)) + .04 * sin(u * 23), cloche(-.7, .25)(u) * .35), 0x9b8f80, .12, .9); massif(300, 640, 40, u => .5 + .3 * sin(u * 7), 0x64794f, .1, .7); eau(-520); }
  if (D === 'vesuve') { eau(-250); massif(560, 900, 135, u => max(cloche(.12, .2)(u) - .05 * cloche(.12, .035)(u), cloche(-.08, .1)(u) * .72, cloche(.1, .55)(u) * .34), 0x6f7689, 0, .5); }
  if (D === 'alpes') { massif(620, 1500, 150, u => .5 + .22 * sin(u * 11) + .18 * sin(u * 23 + 1) + .1 * sin(u * 47), 0x8f9db3, 0, 1.6); massif(480, 1200, 60, u => .55 + .3 * sin(u * 6 + 2), 0x6d8468, .1); }
  if (D === 'collines') { massif(400, 1100, 72, u => .55 + .3 * sin(u * 5 + +k.id) + .12 * sin(u * 13), 0x6f8a5f, 0, .8); massif(420, 1000, 50, u => .5 + .35 * sin(u * 6 + 1), 0x7d9569, PI * .55, .8); }
  if (D === 'volcan') { massif(430, 1100, 42, u => .5 + .3 * sin(u * 6), 0x6f8a5f, 0, .8); massif(520, 520, 135, u => cloche(0, .3)(u) + .25 * cloche(-.45, .2)(u), 0x637a58, .1, .5); }
  if (D === 'lac') { eau(-105, 0x3f7391); massif(420, 900, 150, u => .55 + .35 * abs(u) + .12 * sin(u * 14), 0x55724f, 0, 1.1); massif(340, 700, 120, u => .7 + .2 * sin(u * 8), 0x4d6a49, 1.3); massif(340, 700, 120, u => .7 + .2 * sin(u * 7 + 2), 0x4d6a49, -1.3); for (let i = 0; i < 26; i++) { const b = add(new THREE.ConeGeometry(1.3, 7, 3), blanc, -120 + rnd() * 240, 3.4, -125 - rnd() * 110); b.scale.z = .3; } }
  if (D === 'mer') eau(-140, 0x3f86b8); if (D === 'lagune') { eau(-80, 0x5d8f95); const w = eau(-80, 0x5d8f95); w.rotation.y = PI / 2; w.position.set(400, -.6, 0); for (let i = 0; i < 9; i++) { const x = -160 + i * 38, h = 26 + rnd() * 22; box(x, h / 2, -290, 6, h, 6, std(0xb5684a)); add(new THREE.ConeGeometry(4.6, 9, 4), std(0x8fa89a), x, h + 4.5, -290); } }
  if (D === 'marbre') massif(420, 1000, 170, u => .5 + .28 * sin(u * 9) + .2 * sin(u * 19 + 1), 0xd9dbe0, 0, 1.5); if (D === 'terril') { massif(330, 420, 62, cloche(0, .42), 0x5d6b4f, .25, .5); massif(400, 520, 46, cloche(.2, .4), 0x55634a, -.4, .5); }

  /* ---- projecteurs ---- */
  if (lampes.length) { const o = new THREE.InstancedMesh(new THREE.BoxGeometry(1.25, 1.1, .5), new THREE.MeshBasicMaterial({ color: nuit ? 0xffffff : 0xdfe7f3 }), lampes.length), t = new THREE.Object3D(); lampes.forEach((l, i) => { t.position.set(...l); t.lookAt(0, 0, 0); t.updateMatrix(); o.setMatrixAt(i, t.matrix); }); const sousToit = !d.modele && d.toit?.[0].length === 4 && yM > 14; o.userData.toit = sousToit; stade.add(o); if (nuit) lampes.filter((_, i) => i % 5 === 2 || lampes.length < 30 && i % 3 === 1).slice(0, 14).forEach(l => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo(), color: 0xcfe0ff, transparent: true, opacity: .55, blending: THREE.AdditiveBlending, depthWrite: false })); s.position.set(...l); s.scale.setScalar(26); s.userData.toit = sousToit; stade.add(s); }); lampes.length = 0; }
  if (d.modele === 'sansiro' && nuit) for (const s of [-1, 1]) for (let i = -3; i <= 3; i++) { const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo(), color: 0xe6efff, transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false })); h.position.set(i * 14, haut.w + 11, s * 31); h.scale.setScalar(9); h.userData.toit = true; stade.add(h); }
  /* ---- drapeaux des virages ---- */
  const NF = 46, fg = new THREE.PlaneGeometry(2.1, 1.35, 6, 3).translate(1.05, .4, 0), fm = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .8, emissive: 0xffffff, emissiveIntensity: .04 }); fm.onBeforeCompile = s => { s.uniforms.uT = vent; s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat ph=instanceMatrix[3][0]+instanceMatrix[3][2];transformed.z+=sin(position.x*3.2-uT*6.+ph)*.28*position.x*.6;transformed.y+=sin(uT*2.6+ph)*.35*position.x*.4;'); }; const FL = []; for (let i = 0; i < NF && (haut.s || haut.n); i++) { const u = rnd() * .5, p = d.et[0], s = haut.s ? -1 : 1; FL.push([s * (57 + d.recul + p[0] * (.15 + u * .8)), 1.1 + p[1] * (.15 + u * .8) + 1.9, (rnd() > .5 ? 1 : -1) * (17 + rnd() * 14), 1, s < 0 ? rnd() * .8 - .4 : PI + rnd() * .8 - .4, 1, 1, rnd() > .4 ? club[0] : club[1]]); } if (FL.length) semer(fg, fm, FL);

  /* Buts */
  const but = std(0xffffff, { roughness: .35, brut: 1, emissive: 0xffffff, emissiveIntensity: .25 }), poteau = (l, x, y, z, rx) => { const m = add(new THREE.CylinderGeometry(.06, .06, l, 10), but, x, y, z); if (rx) m.rotation.x = PI / 2; };
  for (const s of [-1, 1]) { const x = s * 52.5; poteau(2.44, x, 1.22, -3.66); poteau(2.44, x, 1.22, 3.66); poteau(7.44, x, 2.44, 0, 1); const l = new THREE.LineSegments(geoFilet(s), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: nuit ? .42 : .6 })); l.position.x = x; stade.add(l); filet.push(l); }
  /* Ciel et lumière */
  SS.background = texCiel(); SS.fog = new THREE.Fog(nuit ? 0x0a1024 : 0xcfdef0, 260, 980);
  lumS ??= (() => { const a = new THREE.DirectionalLight(0xffffff, 2), h = new THREE.HemisphereLight(0xffffff, 0x3f7a52, 1); SS.add(a, h); return { d: a, h }; })();
  lumS.d.position.set(70, 100, 62); lumS.d.intensity = nuit ? 1.1 : 2.1; lumS.d.color.set(nuit ? 0xcfdcff : 0xfff3e2); lumS.h.intensity = nuit ? .75 : 1.05; eclairer(lumS.d.position, nuit);
  /* Un seul dessin par matière : le stade reste léger sur téléphone */
  const lots = new Map(); for (const o of [...stade.children]) { if (!o.isMesh || o.isInstancedMesh || o.material.transparent) continue; o.updateMatrix(); const T = o.userData.toit, M = o.material, cle = (T ? 't' : '') + (M.map || M.isMeshBasicMaterial || M.emissiveMap ? M.uuid : [M.color.getHex(), M.roughness, M.metalness, M.flatShading, M.emissive?.getHex()].join()); let l = lots.get(cle); if (!l) lots.set(cle, l = { m: T ? M.clone() : M, g: [], T }); let g = o.geometry; for (const n of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(n)) g.deleteAttribute(n); if (!g.index) { g.setIndex([...Array(g.attributes.position.count).keys()]); } if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); g.applyMatrix4(o.matrix); l.g.push(g); stade.remove(o); }
  for (const { m, g, T } of lots.values()) { const o = new THREE.Mesh(g.length > 1 ? mergeGeometries(g) : g[0], m); if (g.length > 1) g.forEach(x => x.dispose()); o.userData.toit = T; stade.add(o); }
  toitG = new THREE.Group(); for (const o of [...stade.children]) if (o.userData.toit) { toitG.add(o); o.material.userData.op = o.material.opacity; } stade.add(toitG); toitU = toitC; poserToit();
  stade.traverse(o => { o.updateMatrix(); o.matrixAutoUpdate = false; }); stade.userData = { r: rM, y: yM, ray, k, haut, loin, et: d.et, recul: d.recul, modele: d.modele };
}
/* Le toit se soulève et s'efface pour laisser voir toute la pelouse */
let toitG = null, toitU = 0, toitC = 0, toitT = 0;
function poserToit() { const e = doux(toitU); toitG.visible = toitU < 1; toitG.position.y = e * 55; toitG.updateMatrix(); for (const o of toitG.children) { const m = o.material, tr = toitU > 0 || m.userData.op < 1; if (m.transparent !== tr && !o.isSprite) { m.transparent = tr; m.needsUpdate = true; } m.opacity = m.userData.op * (1 - e); } }
const lampes = [], vent = { value: 0 }, _s2 = new V3(), _c = new THREE.Color(); let drapeaux = null;
let _halo; const halo = () => { if (_halo) return _halo; const [c, g] = toile(128, 128), d = g.createRadialGradient(64, 64, 2, 64, 64, 64); d.addColorStop(0, 'rgba(255,255,255,1)'); d.addColorStop(.18, 'rgba(255,255,255,.55)'); d.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = d; g.fillRect(0, 0, 128, 128); _halo = new THREE.CanvasTexture(c); _halo.userData.garder = true; return _halo; };
const ciels = {}; function texCiel() { const n = nuit ? 'n' : 'j'; if (ciels[n]) return ciels[n]; const [c, g] = toile(8, 512), d = g.createLinearGradient(0, 0, 0, 512); (nuit ? ['#03050f', '#0a1330', '#1b2c5c', '#0a1024'] : ['#5f9bea', '#9cc3f5', '#dfeaf8', '#c9daf0']).forEach((x, i) => d.addColorStop([0, .35, .52, 1][i], x)); g.fillStyle = d; g.fillRect(0, 0, 8, 512); const t = new THREE.CanvasTexture(c); t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace; return ciels[n] = t; }
function geoFilet(s) {
  const P = [], pt = (u, v) => { const L = 2.44 + 2.1, l = v * L, z = (u - .5) * 7.32; return l < .9 ? [l, 2.44, z] : [.9 + (l - .9) / (L - .9) * 1.2, 2.44 * (1 - (l - .9) / (L - .9)), z]; };
  for (let i = 0; i <= 30; i++) for (let j = 0; j < 18; j++) { P.push(...pt(i / 30, j / 18), ...pt(i / 30, (j + 1) / 18)); } for (let j = 0; j <= 18; j++) for (let i = 0; i < 30; i++) P.push(...pt(i / 30, j / 18), ...pt((i + 1) / 30, j / 18));
  for (const z of [-3.66, 3.66]) for (let i = 0; i <= 9; i++) { const y = 2.44 * i / 9, x = .9 + 1.2 * (1 - y / 2.44); P.push(0, y, z, x, y, z); const X = i / 9 * 2.1; P.push(X, 0, z, X, X < .9 ? 2.44 : 2.44 * (1 - (X - .9) / 1.2), z); }
  if (s < 0) for (let i = 0; i < P.length; i += 3) P[i] *= -1;
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.userData.base = P.slice(); return g;
}

/* ---------- caméra du stade ---------- */
const oeil = { p: new V3(0, 60, 120), t: new V3(), pc: new V3(), tc: new V3(), yaw: 0, pit: 0, orbite: true, ang: .6, ha: .5, d: 150, fov: 55, vit: 2.2, spot: 'drone' };
function allerA(s) {
  const { r, y, modele, et, recul, haut, loin } = stade.userData, e0 = et[0]; oeil.spot = s; oeil.orbite = s === 'drone' || s === 'compo'; oeil.vit = 2; oeil.fov = 62;
  if (s === 'drone') { oeil.d = modele === 'easi' ? 185 : 150 + r * 1.75; oeil.ha = modele === 'easi' ? .78 : .66; oeil.fov = 46; if (!modele) oeil.d += max(0, r - 34) * 2.2; if (modele === 'sansiro') { oeil.d = 330; oeil.ha = .5; } oeil.vit = 2.6; }
  if (s === 'compo') { oeil.d = 124; oeil.ha = 1.02; oeil.ang = 0; oeil.fov = 42; }
  const siege = (e, f) => [recul + e[0] * f, 1.1 + e[1] * f + 1.35], vb = 's';
  if (s === 'virage') { const [a, b] = siege(e0, .82); regard(new V3(-(57 + a), b, 7), new V3(40, 4 + haut.n * .1, -2)); }
  if (s === 'tribune') { const [a, b] = siege(e0, .86); regard(new V3(4, b, 38.5 + a), new V3(-5, 3.5 + haut.e * .12, -38)); }
  if (s === 'pelouse') regard(new V3(-9, 1.75, 5), new V3(52, 6.5, -6));
}
function regard(p, t) { oeil.orbite = false; oeil.pc.copy(p); const d = t.clone().sub(p); oeil.yaw = Math.atan2(d.x, d.z); oeil.pit = Math.asin(d.y / d.length()); }
function camStade(dt, tps) {
  if (toitG && toitU !== toitC && (toitT -= dt) <= 0) { toitU = borne(toitU + sign(toitC - toitU) * dt / 1.1, 0, 1); poserToit(); }
  const k = 1 - Math.exp(-dt * oeil.vit);
  if (action) { camAction(dt); return; }
  if (oeil.orbite) { if (!prise && oeil.spot === 'drone' && !calme) oeil.ang += dt * .07; const f = max(1, 1.02 / cadreAspect()) ** .75, d = oeil.d * f, h = cos(oeil.ha) * d; const av = oeil.spot === 'compo' ? -9.5 : 0; oeil.pc.set(av + sin(oeil.ang - PI / 2) * h, max(3, sin(oeil.ha) * d), cos(oeil.ang - PI / 2) * h); oeil.tc.set(av, av ? 0 : stade.userData.modele === 'sansiro' ? 18 : 4, 0); }
  else { const c = cos(oeil.pit); oeil.tc.set(oeil.pc.x + sin(oeil.yaw) * c * 30, oeil.pc.y + sin(oeil.pit) * 30, oeil.pc.z + cos(oeil.yaw) * c * 30); }
  oeil.p.lerp(oeil.pc, k); oeil.t.lerp(oeil.tc, 1 - Math.exp(-dt * (prise ? 16 : oeil.vit * 1.3))); cam.position.copy(oeil.p); cam.lookAt(oeil.t); fov(oeil.fov, dt);
}
function fov(f, dt) { const c = mel(cam.fov, f, 1 - Math.exp(-dt * 4)); if (abs(c - cam.fov) > .01) { cam.fov = c; cam.updateProjectionMatrix(); } }
const cadreAspect = () => max(.2, (W - gauche - droite) / max(1, H - haut - bas));

/* ================= JOUEURS ================= */
const gOmbre = new THREE.CircleGeometry(.5, 20).rotateX(-PI / 2), matO = new THREE.MeshBasicMaterial({ color: 0x03140a, transparent: true, opacity: .34, depthWrite: false }); matO.userData.garder = true;
const figur = new THREE.Group(); SS.add(figur);
/* Nom et numéro au-dessus du porteur du ballon */
function pastille(no, nom) {
  const [c, g] = toile(320, 72); g.font = `800 34px ${POLICE}`; const n = no ? g.measureText(no).width + 24 : 0, l = min(312, n + g.measureText(nom).width + 34), x = 160 - l / 2;
  g.fillStyle = 'rgba(8,18,52,.82)'; g.beginPath(); g.roundRect(x, 8, l, 54, 27); g.fill(); if (no) { g.fillStyle = '#2f6bff'; g.beginPath(); g.roundRect(x, 8, n + 8, 54, 27); g.fill(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText(no, x + n / 2 + 4, 47); }
  g.textAlign = 'left'; g.fillStyle = '#fff'; g.fillText(nom, x + n + 16, 47, l - n - 28); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true, opacity: 0 })); s.renderOrder = 20; s.center.set(.5, 0); return s;
}

/* ================= BUTS REJOUÉS ================= */
let action = null, vue = 'tele', surFin = null;
const ballon = (() => { const [c, g] = toile(256, 128); g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#18213c'; for (let y = 0; y < 4; y++) for (let x = 0; x < 6; x++) { g.beginPath(); for (let i = 0; i < 5; i++) g.lineTo(x * 43 + (y % 2) * 21 + 21 + 10 * sin(i * 1.257), y * 32 + 16 + 9 * cos(i * 1.257)); g.fill(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.Mesh(new THREE.SphereGeometry(.17, 20, 14), new THREE.MeshStandardMaterial({ map: t, roughness: .4, emissive: 0xffffff, emissiveIntensity: .15 })); })();
const omb = new THREE.Mesh(gOmbre, matO); omb.scale.setScalar(.42); const TR = 90, trG = new THREE.BufferGeometry(); trG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(TR * 6), 3)); trG.setAttribute('color', new THREE.BufferAttribute(new Float32Array(TR * 8), 4)); { const I = []; for (let i = 0; i < TR - 1; i++) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); trG.setIndex(I); }
const trait = new THREE.Mesh(trG, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, side: THREE.DoubleSide, depthWrite: false })); trait.frustumCulled = false;
const NC = 260, conf = new THREE.InstancedMesh(new THREE.PlaneGeometry(.2, .3), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), NC); conf.frustumCulled = false; const confD = []; SS.add(ballon, omb, trait, conf); const _m = new THREE.Matrix4(), _e = new THREE.Euler(), _q = new THREE.Quaternion(), _p = new V3(), _s = new V3(1, 1, 1);
/* b : { type, tir : [x %, y %, arrivée %, geste, hauteur m] ou null, jeu : dernières passes réelles [{ x, y, x2, y2, id, no, nom, g }], but : { id, no, nom }, passe, graine, clubs : [attaque, défense] }, k1 marqueurs, k2 défenseurs.
   Avec jeu, le ballon suit les positions d'ESPN, passe après passe. Chaque passe peut porter dt (secondes réelles jusqu'au geste suivant), pas (dribbles), duels (vraie place d'adversaires), arret (gardien sur un tir repoussé), course (après un contact adverse, le joueur repart balle au pied). sobre : seulement ce qui est connu, sans défenseurs inventés. Sans jeu, une passe est illustrée dans l'axe : on ne laisse pas croire qu'on connaît le côté. */
const terrain = (x, y, h = .17) => new V3(borne((x / 100 - .5) * 105, -52.3, 52.3), h, borne(-(y / 100 - .5) * 68, -33.8, 33.8));
function rejouer(b, k1, k2) {
  viderFigur(); const r = hasard(b.graine), reel = !!b.tir, pen = b.type === 'P', geste = b.tir?.[3] || (r() > .8 ? 'T' : 'D') + 'mb'[floor(r() * 2)], [c1, c2] = b.clubs || [], csc = b.type === 'O', csG = csc && !!b.but?.gardien;   // csc : le buteur joue pour l'autre équipe (k2, c2)
  let t = b.tir || (pen ? [88.5, 50, 46 + r() * 8] : [85 + r() * 10, 38 + r() * 24, 46 + r() * 8]), tete = geste[0] === 'T' && !pen;
  if (csG && !b.tir) t = [95, 47 + r() * 6, 47 + r() * 6];
  if (csc && t[0] < 50) t = [100 - t[0], 100 - t[1], ...t.slice(2)];
  const S = terrain(t[0], t[1], tete ? 1.85 : .17), E = new V3(52.5, t[4] != null ? borne(t[4], .17, 2.25) : geste.includes('h') ? 2.02 : geste.includes('b') ? .3 : 1.05, borne(-(t[2] / 100 - .5) * 68, -3.4, 3.4));
  if (pen) S.set(41.5, .17, 0); S.x = min(S.x, 50.6);
  const avant = new V3(E.x - S.x, 0, E.z - S.z).normalize(), jeu = pen ? [] : b.jeu || [], cote = S.z >= 0 ? 1 : -1, id = b.but?.id || 'buteur', solo = !csc && !jeu.length && !b.passe && !geste.includes('k') && !pen;
  /* Trajet du ballon : passes (p) et courses balle au pied */
  const L = []; let T1 = pen ? 1.5 : .5, fin = null, contre = null; const aller = (a, z, d, o = {}) => { L.push({ a: a.clone(), b: z.clone(), t0: T1, t1: T1 += d, h: 0, ...o }); };
  /* Course : elle passe par les dribbles. Montée comme un résumé : au moins 5,5 m/s, et presque pas d'attente balle au pied, même si le vrai joueur a pris plus de temps */
  const course = (z, id, q, vol = 0) => {
    const V = [fin, ...(q?.pas || []).map(p => terrain(p.x, p.y)), z], N = V.slice(1).map((p, i) => p.distanceTo(V[i])), d = N.reduce((a, b) => a + b, 0), reste = q?.dt ? q.dt - vol - .3 : 0;
    if (d > .4) { const T = borne(max(d / 8.5, min(reste, d / 5.5)), .16, 3.4); N.forEach((n, i) => { if (n > .05) aller(V[i], V[i + 1], T * n / d, { id }); }); } else T1 += borne(reste, .1, .4);
  };
  const vrais = [], voir = q => { for (const v of q.duels || []) vrais.push({ ...v, t: T1, p: terrain(v.x, v.y).setY(0) }); };
  if (jeu.length) {
    let prec = 0; jeu.forEach((q, i) => {
      const a = terrain(q.x, q.y, q.g === 'touche' ? 2.1 : .17), der = i === jeu.length - 1; if (fin) course(a.clone().setY(.17), q.id, jeu[i - 1], prec);
      let z = terrain(q.x2, q.y2); const d = z.distanceTo(S); if (der && (d < 2.5 || tete || csc)) z = S.clone();
      /* Ballon dévié ou resté en l'air : il file jusqu'au joueur suivant, personne ne le porte */
      if (q.libre) {
        const n = jeu[i + 1], but = n ? terrain(n.x, n.y) : S.clone(), haut = q.g === 'centre' || q.g === 'corner', p = q.via && terrain(q.via.x, q.via.y, haut ? 1.7 : .5);
        if (p && p.distanceTo(but) > 1.5 && p.distanceTo(a) > 1.5) { const u = a.distanceTo(p), w = p.distanceTo(but); aller(a, p, borne(u / 19, .3, 1.6), { p: q, h: haut ? max(.8, u * .08) : 0, devie: true }); if (q.via.adv) contre = { t: T1, p: p.clone().setY(0), no: q.via.no, nom: q.via.nom, id: q.via.id }; if (q.course) { fin = p.clone().setY(.17); prec = u / 19; voir(q); if (!n) course(S, id, { ...q, dt: q.via.s + .3 }); else q.dt = q.via.s + .3; return; } aller(p, but, borne(w / 16, .35, 1.7), { libre: true, h: haut ? max(.6, w * .09) : w > 12 ? 1 : .2 }); }
        else { const u = a.distanceTo(but); aller(a, but, borne(u / 18, .4, 2.1), { p: q, h: haut ? max(1.6, u * .11) : u > 24 ? u * .12 : 0 }); }
        fin = but.clone().setY(.17); prec = 9; voir(q); return;
      }
      /* Passe décisive arrivée bien avant le tir, sans lieu de contrôle connu : contrôle court illustré, dans l'axe de la passe */
      const attente = q.dt - a.distanceTo(S) / 19; if (der && !tete && !csc && q.g !== 'tir' && q.dt && z.distanceTo(S) < .3 && attente > 1.2) z.addScaledVector(a.clone().sub(S).setY(0).normalize(), min(3, attente * 1.1));
      const l = a.distanceTo(z); aller(a, z, borne(l / 19, .34, 2.1), { p: q, h: q.g === 'tir' ? .3 : q.g === 'centre' || q.g === 'corner' ? max(1.4, l * .1) : der && tete ? max(1.6, l * .11) : l > 24 ? l * .12 : 0 }); fin = z.clone().setY(.17); prec = l / 19; voir(q);
    });
    if (L[L.length - 1].b.distanceTo(S) > .3) course(S, id, jeu[jeu.length - 1], prec);
  } else if (!pen) {
    const corner = geste.includes('k'), O = corner ? new V3(52, .17, cote * 33.5) : csc ? new V3(borne(S.x + 1, 30, 48), .17, S.z + (S.z > 0 ? -1 : 1) * 19) : b.passe ? new V3(S.x - (tete ? 9 : 17), .17, S.z * .55 + (tete ? cote * 16 : 0)) : new V3(S.x - 9, .17, S.z * .8), l = O.distanceTo(S);
    aller(O, S, solo ? 1.2 : borne(l / 17, .8, 1.7), solo ? { id } : { p: { id: 'passeur', nom: '' }, h: tete || corner ? 3.2 : 0 });
  }
  const dist = S.distanceTo(E), T2 = T1 + (csc ? borne(dist / 16, .42, 1.3) : borne(dist / 24, .34, 1.05)), O = L[0]?.a || S, J = [];
  const mk = (tenue, p, o = {}, x = {}) => { const G = silhouette({ tenue, ...o }, peindre); G.position.copy(p).setY(0); figur.add(G); const j = { G, adv: tenue === k2, p0: p.clone().setY(0), p1: p.clone().setY(0), v: 0, ...x }; J.push(j); return j; };
  const seul = !csc && !tete && L.length > 1 && L[L.length - 1].id === id && L[L.length - 1].a.distanceTo(S) > 5;   // le tireur arrive balle au pied
  /* Contre son camp : le défenseur revient vers son but et tend la jambe face au ballon qui arrive ; il ne regarde pas son but. face : son orientation au contact */
  const arrive = csc ? L[L.length - 1].b.clone().sub(L[L.length - 1].a).setY(0).normalize() : null, repli = csc ? new V3(.9, 0, -.45 * (sign(arrive.z) || 1)).normalize() : null, face = csc ? repli.clone().multiplyScalar(.45).sub(arrive).setY(0).normalize() : avant, pose = csc ? tete ? .2 : .72 : .42;
  /* Joueurs de l'action : des rendez-vous [temps, lieu] tirés du trajet du ballon */
  const Q = new Map(), qui = (i, no, nom, camp) => { if (!Q.has(i)) Q.set(i, { no, nom, K: [], F: [], act: [] }); const q = Q.get(i); q.no ||= no; q.nom ||= nom; q.camp ||= camp; return q; };
  L.forEach((s, i) => {
    const d = s.b.clone().sub(s.a).setY(0).normalize(), pr = L[i + 1], n = pr ? pr.p?.id || pr.id : id, recu = () => qui(n).K.push([s.t1, s.b.clone().addScaledVector(pr ? pr.b.clone().sub(pr.a).setY(0).normalize() : face, pr ? -.42 : -pose)]);
    if (s.libre) return recu(); const q = s.p ? qui(s.p.id, s.p.no, s.p.nom, s.p.camp) : qui(s.id);
    q.K.push([s.t0, s.a.clone().addScaledVector(d, -.42)]); if (s.p) { q.F.push([s.t0, s.p.g]); q.act.push([s.t0 - .7, s.t0 + .45]); if (!s.devie) recu(); }
    else { q.K.push([s.t1, s.b.clone().addScaledVector(d, -.42)]); q.act.push([s.t0 - .2, s.t1 + .3]); }
  });
  { const q = qui(id, b.but?.no, b.but?.nom); if (contre && contre.id === id) { q.K.push([contre.t, contre.p.clone()]); contre = null; } q.K.push([T1, S.clone().addScaledVector(face, -pose)]); if (csc) q.K.push([T1 + .7, S.clone().addScaledVector(face, -pose).addScaledVector(repli, .8)]); q.act.push([T1 - .8, 99]); if (pen) q.K.unshift([.5, S.clone().addScaledVector(avant, -5)]); }
  let but; for (const [i, q] of Q) { if (csG && i === id) continue;
    q.K.sort((a, z) => a[0] - z[0]); const [t0, p0] = q.K[0], d = i === id ? repli || avant : new V3(.95, 0, sign(p0.z) * -.3), fixe = ['touche', 'corner', 'coup'].includes(q.F[0]?.[1]) && q.F[0][0] === t0;
    if (t0 > .05 && !pen) { const p = p0.clone().addScaledVector(d, -min(fixe ? 1.6 : 6, t0 * 4)); q.K.unshift([0, p]); if (t0 > 2.2) q.K.splice(1, 0, [t0 - 1.6, p.clone()]); } const [tn, pn] = q.K[q.K.length - 1]; if (i !== id) q.K.push([tn + 1.6, new V3(min(47, pn.x + 6), 0, pn.z * .9)]);
    for (const k of q.K) k[1].setY(0); const la = csc && i === id || q.camp, j = mk(la ? k2 : k1, q.K[0][1], { id: la ? c2 : c1, no: q.no, nom: q.nom, cle: q.nom || b.graine + i }, { K: q.K, F: q.F, act: q.act, buteur: i === id }); if (i === id) but = j;
    if (q.nom) { j.tag = pastille(q.no, q.nom); figur.add(j.tag); }
  }
  if (contre) { const p = contre.p, d = new V3(1.2, 0, sign(p.z) * -3), K = [[0, p.clone().add(d)], [max(.1, contre.t - .7), p.clone().add(d)], [contre.t, p], [contre.t + 1.2, p.clone().add(new V3(1.5, 0, 0))]]; mk(k2, K[0][1], { id: c2, no: contre.no, cle: contre.nom || 'contre' }, { K, F: [[contre.t, 'tacle']] }); }
  const GK = [loin3(k1[0], '8ef0d2') < 120 ? 'f08a3c' : '8ef0d2', '16161a', 'u', '16161a'], g = mk(GK, new V3(51.4, 0, borne((S.z + (O.z - S.z) * .3) * .16, -1.8, 1.8)), { gardien: true, no: csG && b.but.no || '1', cle: csG ? b.but.nom : 'gardien' + c2 }); g.gardien = true; g.p1 = new V3(51.2, 0, mel(borne(S.z * .16, -1.8, 1.8), E.z, .55)); g.pm = new V3(51.4, 0, borne(S.z * .16, -1.8, 1.8)); g.cz = sign(E.z - g.pm.z) || 1;
  /* Gardien : ESPN ne dit rien de lui. Sur penalty, et tant que l'action est provisoire (sobre), il reste sur sa ligne en silhouette transparente : on ne montre pas un plongeon qu'on ne connaît pas.
     Sinon il s'avance, réagit et reste battu : sur 84 vrais buts, il ne plongeait pas une fois sur deux et partait souvent du mauvais côté. Tir repoussé juste avant : il est là où il a fait l'arrêt. */
  if ((pen || b.sobre) && !csG) { g.fantome = true; g.plonge = false; g.p0 = new V3(52, 0, 0); g.pm = g.p0.clone(); g.p1 = g.p0.clone(); voiler(g.G); }
  else if (!csG) {
    const m = S.distanceTo(new V3(52.5, S.y, 0)), av = min(m * .45, (m < 10 ? 2.4 : m < 20 ? 4 : 3.4) + (seul ? 1.2 : 0)), but0 = new V3(52.5, 0, 0), par = jeu[jeu.length - 1]?.arret;
    g.pm = but0.clone().add(S.clone().setY(0).sub(but0).normalize().multiplyScalar(max(1, av))); g.pm.z = borne(g.pm.z, -3.2, 3.2); if (par) { const p = terrain(par.x, par.y).setY(0); g.p0 = p; g.pm.lerp(p, .7); }
    g.plonge = false; g.cz = sign(E.z - g.pm.z) || 1; g.p1 = g.pm.clone().add(new V3(0, 0, borne((E.z - g.pm.z) * .3, -.6, .6)));
  }
  if (csG) { but = g; g.pm = S.clone().addScaledVector(arrive, .3).setY(0); g.pm.x = min(g.pm.x, 51.2); g.p1 = g.pm.clone().add(new V3(.35, 0, (E.z - g.pm.z) * .25)); g.act = [[T1 - .9, 99]]; if (b.but.nom) { g.tag = pastille(b.but.no, b.but.nom); figur.add(g.tag); } }
  /* Les autres sont illustrés : ils glissent avec le jeu, sans se trouver sur le chemin du ballon */
  /* Vrais adversaires (tacle, duel aérien, ballon contré) : à leur place réelle, au bon moment */
  const pris = new Set([contre?.id, ...Q.keys()]); let ici = contre && contre.p.x > 36 && abs(contre.p.z) < 20 ? 1 : 0;
  for (const v of vrais.slice(-3)) {
    if (pris.has(v.id)) continue; pris.add(v.id); const p = v.p.clone().add(new V3(.8, 0, v.p.z > 0 ? -.5 : .5)), z = p.clone().add(new V3(2.4, 0, sign(p.z) * -1.6)); if (p.x > 36 && abs(p.z) < 20) ici++;
    mk(k2, z, { id: c2, no: v.no, nom: v.nom, cle: v.nom || v.id }, { K: [[0, z], [max(.1, v.t - .5), z], [v.t + .1, p], [v.t + 1.4, p.clone().add(new V3(1.2, 0, 0))]], F: [], act: [] });
  }
  /* Combien de défenseurs dans la surface : moyennes relevées sur 84 vrais buts (8 sur corner, 4 en contre, 5 sinon) */
  const cpa = geste.includes('k') || jeu.slice(-2).some(q => q.g === 'corner' || q.g === 'coup'), contreAtt = !cpa && jeu.length && (jeu[0].loin || jeu[0].x < 50 || jeu[jeu.length - 1].x < 55), nd = pen ? 3 : max(1, (cpa ? 8 : contreAtt ? 4 : 5) - ici), nb = b.sobre ? 0 : pen ? 5 : nd + (cpa ? 3 : 2), libre = p => { for (let n = 0; n < 6; n++) for (const s of [...L, { a: S, b: E }]) { const d = s.b.clone().sub(s.a).setY(0), l = d.lengthSq() || 1, u = borne(((p.x - s.a.x) * d.x + (p.z - s.a.z) * d.z) / l, 0, 1), dx = p.x - s.a.x - d.x * u, dz = p.z - s.a.z - d.z * u, e = hypot(dx, dz); if (e < 1.15) { const k = (1.3 - e) / (e || 1); p.x += (e ? dx : 0) * k; p.z += (e ? dz : 1) * k; } if (csc) { const dx = p.x - S.x, dz = p.z - S.z, e = hypot(dx, dz); if (e < 3.4) { p.x += (e ? dx / e : 0) * (3.5 - e); p.z += (e ? dz / e : 1) * (3.5 - e); } } } return p; };
  for (let i = 0; i < nb; i++) {
    const ami = pen ? i % 3 === 2 : i >= nd, cote2 = i % 2 ? 1 : -1, n = String(2 + floor(r() * 26));
    /* Le premier marque le tireur de près, côté but ; les autres occupent la surface */
    const p = pen ? new V3(34.5 + r() * 1.2, 0, -10 + i * 4) : libre(!i && !csc ? S.clone().setY(0).addScaledVector(avant, .5).add(new V3(-avant.z * 1.3 * cote, 0, avant.x * 1.3 * cote)) : ami ? new V3(borne(S.x - 2 - r() * 6, 18, 49), 0, borne(S.z + cote2 * (4 + r() * 8), -28, 28)) : new V3(cpa ? 42 + r() * 8 : borne(39 + r() * 10, 37.5, 49.8), 0, cpa ? -8 + r() * 16 : borne(S.z * .45 + cote2 * (2 + r() * 8), -18, 18)));
    const d = mk(ami ? k1 : k2, pen ? p : p.clone().add(new V3(borne((O.x - S.x) * .4, -16, 0) * (cpa ? .1 : 1) - (cpa ? .5 : 3) - r() * (cpa ? 1.5 : 4), 0, cpa ? (r() - .5) * 3 : borne((O.z - S.z) * .3, -9, 9) + (r() - .5) * 4)), { id: ami ? c1 : c2, no: n, cle: 'x' + b.graine + i }); d.p1 = pen ? p.clone().add(new V3(2, 0, 0)) : p;
  }
  action = { t: 0, T1, T2, S, E, O, L, J, but, solo, pen, tete, csc, face: Math.atan2(face.x, face.z), pied: geste[0] === 'G' ? 0 : 1, k1, dist, reel, fini: false, arc: tete ? .15 : dist > 22 ? .9 : .2 };
  const cc = k1.slice(0, 2).map(c => new THREE.Color('#' + c)); cc.push(new THREE.Color('#2f6bff'), new THREE.Color('#ffffff')); confD.length = 0;
  for (let i = 0; i < NC; i++) { conf.setColorAt(i, cc[i % 4]); confD.push({ x: 52 + r() * 4, y: r() * 2, z: (i % 2 ? 1 : -1) * (5 + r() * 5), vx: -3 - r() * 9, vy: 9 + r() * 9, vz: -(i % 2 ? 1 : -1) * r() * 7, r: r() * 6, w: 3 + r() * 6 }); } conf.instanceColor.needsUpdate = true;
  trait.visible = ballon.visible = omb.visible = true; oeil.vit = 9; hist.length = 0; placerCamAction(true); reveil(); return { reel, duree: T2 + 3.6 };
}
/* Silhouette transparente, sans ombre : la personne était là, sa position exacte n'est pas connue */
function voiler(G) { G.traverse(o => { if (!o.isMesh) return; if (o.material.isMeshStandardMaterial) Object.assign(o.material, { transparent: true, opacity: .32, depthWrite: false }); else o.visible = false; }); }
const loin3 = (a, b) => hypot(...[0, 2, 4].map(i => parseInt(a.slice(i, i + 2), 16) - parseInt(b.slice(i, i + 2), 16)));
function balleA(t, A, v) {
  if (t < A.T1) {
    if (A.pen) return v.copy(A.S).setY(.17); let s = A.L[0]; for (const x of A.L) if (t >= x.t0) s = x; const e = borne((t - s.t0) / (s.t1 - s.t0), 0, 1), u = s.p ? e * (1.18 - .18 * e) : e;
    v.lerpVectors(s.a, s.b, u); v.y += s.h * 4 * u * (1 - u); if (!s.p) v.y += abs(sin(e * (s.t1 - s.t0) * 9)) * .05; return v;
  }
  if (t < A.T2) { const u = (t - A.T1) / (A.T2 - A.T1); v.lerpVectors(A.S, A.E, u); v.y += A.arc * 4 * u * (1 - u); v.z += sin(u * PI) * .35 * sign(A.E.z || 1) * (A.dist > 14 ? 1 : 0); return v; }
  const u = t - A.T2; v.copy(A.E); v.x += min(1.35, u * 9); v.y = max(.17, A.E.y - 4.9 * max(0, u - .1) ** 2); return v;
}
const bp = new V3(), bq = new V3(), hist = [], _k = new V3();
function lieu(K, t, v) { if (t <= K[0][0]) return v.copy(K[0][1]); for (let i = 1; i < K.length; i++) if (t < K[i][0]) return v.lerpVectors(K[i - 1][1], K[i][1], (t - K[i - 1][0]) / max(.01, K[i][0] - K[i - 1][0])); return v.copy(K[K.length - 1][1]); }
const tourner = (a, b, k) => a + (((b - a + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI) * k;
function rythme(A) { const d = A.t - (A.T1 + A.T2) / 2; return A.t < A.T1 - .22 ? 1 : A.t < A.T2 + .12 ? .5 : 1; }
function suivreTag(j, A) { const p = j.G.position; let o = 0; for (const [a, z] of j.act) o = max(o, min(borne((A.t - a) / .2, 0, 1), borne((z - A.t) / .25, 0, 1))); j.tag.material.opacity = o; j.tag.visible = o > .01 && !(j.buteur && (vue === 'buteur' || vue === 'ballon')); const h = p.distanceTo(cam.position) * Math.tan(cam.fov * PI / 360) * (cadreAspect() < .8 ? .062 : .078); j.tag.scale.set(h * 320 / 72, h, 1); j.tag.position.set(p.x, p.y + 2.05, p.z); }
function jouerAction(dt) {
  const A = action; if (!A.pause && A.t < A.T2 + 3.8) A.t += dt * rythme(A); else if (!A.fini && !A.pause) { A.fini = true; surFin?.(); }
  const d = A.pause ? 0 : dt * rythme(A); balleA(A.t, A, bp); ballon.position.copy(bp); const v = bp.distanceTo(bq); ballon.rotation.z -= v * 3; ballon.rotation.x += v * 1.2; bq.copy(bp); omb.position.set(bp.x, .03, bp.z); omb.visible = bp.y < 7;
  const fete = A.t - A.T2; if (fete > 0 && !A.cri) { A.cri = true; clameur(); }
  for (const j of A.J) {
    const G = j.G, p = G.position, ax = p.x, az = p.z, lisse = 1 - Math.exp(-d * 10);
    if (j.gardien) { const g = doux((A.t - A.T1 - (A.csc && !j.tag ? .3 : .05)) / max(.3, A.T2 - A.T1)) * (j.plonge === false ? .28 : 1) * (j.tag ? 1 - doux((fete - .5) / .7) : 1); if (j.fantome) { G.rotation.set(0, -PI / 2, 0); continue; } p.lerpVectors(j.p0, j.pm, doux(A.t / A.T1)); if (g) p.lerpVectors(j.pm, j.p1, j.plonge === false ? g / .28 : g); plonger(G, g, -j.cz); G.rotation.set(0, -PI / 2, 0); G.rotateZ(j.cz * -g * 1.12); p.y = sin(g * PI) * .35 + g * .16; if (j.tag) { if (fete > .9) regretter(G, fete - .9); suivreTag(j, A); } continue; }
    if (j.buteur && !A.csc && fete >= .25) { p.x += (44 - p.x) * d * .9; p.z += (sign(A.S.z || 1) * 26 - p.z) * d * .55; }
    else if (j.K) p.lerp(lieu(j.K, A.t + (d ? .1 : 0), _k), A.t < .06 ? 1 : lisse);
    else p.lerpVectors(j.p0, j.p1, doux(A.t / A.T1));
    if (d) { const vx = (p.x - ax) / d, vz = (p.z - az) / d, vv = min(9.5, hypot(vx, vz)); j.v = mel(j.v, vv, .22); const rate = j.buteur && A.csc; G.rotation.y = tourner(G.rotation.y, rate && A.t > A.T1 - .4 && A.t < A.T1 + .3 ? A.face : rate && fete > .75 ? -PI / 2 : vv > .8 && !(rate && A.t > A.T1) ? Math.atan2(vx, vz) : Math.atan2(bp.x - p.x, bp.z - p.z), A.t < .1 ? 1 : .16); poser(G, j.v, d); }
    p.y = 0; if (d) { for (const [t, g] of j.F || []) g === 'touche' ? lancer(G, A.t - t) : frapper(G, A.t - t, 1, .55); if (j.buteur) { if (A.tete) { teter(G, A.t - A.T1); } else (A.csc ? devier : frapper)(G, A.t - A.T1, A.pied); if (fete > .35) (A.csc ? regretter : feter)(G, fete - .35); } }
    if (j.buteur && A.tete) p.y = doux(1 - abs(A.t - A.T1) / .4) * .32;
    if (j.tag) suivreTag(j, A);
  }
  if (!A.pause) { hist.unshift(bp.x, bp.y, bp.z); hist.length = min(hist.length, TR * 3); } if (A.t < .06) hist.length = 0;
  const P = trG.attributes.position, C = trG.attributes.color, n = hist.length / 3; for (let i = 0; i < TR; i++) { const k = min(i, max(0, n - 1)) * 3, w = .13 * (1 - i / TR); _p.set(hist[k] ?? bp.x, hist[k + 1] ?? bp.y, hist[k + 2] ?? bp.z); P.setXYZ(i * 2, _p.x, _p.y + w, _p.z); P.setXYZ(i * 2 + 1, _p.x, _p.y - w, _p.z); const o = i < n ? (1 - i / TR) * .85 : 0; for (const q of [0, 1]) C.setXYZW(i * 2 + q, .3, .62, 1, o); } P.needsUpdate = C.needsUpdate = true;
  /* Le filet encaisse le tir */
  const f = filet[1]; if (f && fete > 0 && fete < 1.6 || f?.userData.bouge) { const q = f.geometry.attributes.position, B = f.geometry.userData.base, amp = fete > 0 && fete < 1.6 ? .75 * Math.exp(-fete * 2.6) * cos(fete * 9) : 0; f.userData.bouge = amp !== 0; for (let i = 0; i < q.count; i++) { const dy = B[i * 3 + 1] - A.E.y, dz = B[i * 3 + 2] - A.E.z; q.setX(i, B[i * 3] + amp * Math.exp(-(dy * dy + dz * dz) * .7) * min(1, B[i * 3])); } q.needsUpdate = true; }
  conf.visible = fete > 0 && !calme && !A.csc; if (conf.visible) { for (let i = 0; i < NC; i++) { const c = confD[i], u = fete, a = 1 - Math.exp(-u * 1.5); _p.set(c.x + c.vx * a / 1.5, max(.05, c.y + c.vy * a / 1.5 * 1.6 - 1.7 * u * u), c.z + c.vz * a / 1.5); _m.compose(_p, _q.setFromEuler(_e.set(c.r + u * c.w, c.r, u * c.w * .7)), _s); conf.setMatrixAt(i, _m); } conf.instanceMatrix.needsUpdate = true; }
}
function placerCamAction(net) {
  const A = action, c = balleA(max(0, A.t), A, _p).clone(), f = cadreAspect() < .8 ? 1.28 : 1, fete = A.t - A.T2; let p, t;
  const triste = A.csc || vue === 'tele' ? doux((fete - .35) / (A.csc ? 1 : .8)) : 0; if (triste) c.lerp(A.but.G.position, triste);   // après le but, la caméra quitte le ballon pour le buteur : célébration, ou dépit contre son camp
  if (vue === 'tele') {   // téléphone tenu droit : cadre étroit, la caméra colle au ballon et prend de la hauteur
    const h = W / H < .8, q = doux((c.z - 6) / 22), k = doux((c.x - 5) / 40) * (h ? .2 : .6), y = h ? 21 : 14; p = new V3(mel(c.x, 50, k) - (h ? 4 : 8), y + q * 7, (h ? 37 : 34) * f + q * 9); t = new V3(mel(c.x, 51, k), .8, c.z * mel(h ? .7 : .45, h ? .95 : .72, q)); if (triste) { t.x = mel(t.x, c.x, triste); t.z = mel(t.z, c.z, triste); p.x = mel(p.x, c.x - 5, triste); } oeil.fov = (h ? 42 : 36) * (1 - (A.csc ? .45 : .4) * triste);
  }
  if (vue === 'but') { p = new V3(58.5 * 1, 4.2, A.E.z * .4 - 1.2); t = new V3(c.x, 1.1, c.z); if (fete > 0) t.lerp(A.but.G.position, min(1, fete)); oeil.fov = 58; }
  if (vue === 'buteur') { const d = new V3().subVectors(A.E, A.S).setY(0).normalize(), q = A.t < A.T1 ? A.but.G.position : A.S; p = new V3(q.x - d.x * 6.2, 2.5, q.z - d.z * 6.2); t = A.t < A.T1 - .5 ? c.clone().lerp(A.E, .4) : new V3(A.E.x, 1.5, A.E.z * .7); if (fete > .5) { t.copy(A.but.G.position).setY(1.4); p.set(t.x - 5.5, 2.3, t.z - sign(A.S.z || 1) * 6); } oeil.fov = 56; }
  if (vue === 'ballon') { const v = balleA(A.t + .12, A, new V3()).sub(c); if (v.lengthSq() < 1e-5) v.set(1, 0, 0); v.setY(v.y * .4).normalize(); if (fete > 0) v.set(.8, 0, .3 * sign(A.E.z || 1)).normalize(); p = c.clone().addScaledVector(v, -4.4).add(new V3(0, 2.5, 0)); if (A.t < A.T1 + .1) p.addScaledVector(new V3(-v.z, 0, v.x), 1.7 * (1 - doux((A.t - A.T1 + .5) / .6) * .35)); t = c.clone().addScaledVector(v, 5); t.y += .3; oeil.fov = 66; }
  oeil.pc.copy(p); oeil.tc.copy(t); if (net) poserOeil();
}
/* Cadre posé d'un coup, sans mouvement d'approche : un but court n'attend pas la caméra */
function poserOeil() { oeil.p.copy(oeil.pc); oeil.t.copy(oeil.tc); cam.fov = oeil.fov; cam.updateProjectionMatrix(); cam.position.copy(oeil.p); cam.lookAt(oeil.t); }
/* Pendant que les vraies passes se chargent : déjà sur la pelouse, devant le but où l'action va finir, jamais dehors */
function attendreBut(tir) {
  const h = W / H < .8, S = tir ? terrain(tir[0] < 50 ? 100 - tir[0] : tir[0], tir[0] < 50 ? 100 - tir[1] : tir[1]) : new V3(40, 0, 0), p = new V3(S.x - (h ? 4 : 8), h ? 21 : 14, (h ? 37 : 34) * (cadreAspect() < .8 ? 1.28 : 1)), t = new V3(S.x, .8, S.z * .6);
  oeil.fov = h ? 42 : 36; oeil.spot = 'attente'; regard(p, t); oeil.tc.copy(t); oeil.vit = 2; poserOeil(); reveil();
}
function camAction(dt) { placerCamAction(false); const k = 1 - Math.exp(-dt * (vue === 'ballon' ? 11 : 5)); oeil.p.lerp(oeil.pc, k); oeil.t.lerp(oeil.tc, 1 - Math.exp(-dt * 8)); cam.position.copy(oeil.p); cam.lookAt(oeil.t); fov(oeil.fov, dt); }
function viderFigur() { figur.traverse(o => o.skeleton?.dispose()); vider(figur); figur.clear(); }
function finAction() { action = null; viderFigur(); trait.visible = ballon.visible = omb.visible = conf.visible = false; hist.length = 0; const f = filet[1]; if (f) f.geometry.attributes.position.array.set(f.geometry.userData.base), f.geometry.attributes.position.needsUpdate = true; }

/* Compositions : liste de { x, z, nom, no, kit } */
/* Étiquette sous un joueur : cartons, numéro, ballons, nom, puis le remplaçant avec la minute */
function etiquette(j) {
  const W = 400, H = 132 + 56 * j.sub.length, [c, g] = toile(W, H), nuit = 'rgba(6,14,38,.8)', X = W / 2; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
  const carton = (x, y, h, col) => { g.fillStyle = col; g.strokeStyle = nuit; g.lineWidth = 4; g.beginPath(); g.roundRect(x, y - h / 2, h * .72, h, 4); g.stroke(); g.fill(); return h * .72; };
  const ballon = (x, y, d, csc) => { const r = d / 2, a = x + r; g.fillStyle = csc ? '#ff6b7f' : '#fff'; g.strokeStyle = nuit; g.lineWidth = 4; g.beginPath(); g.arc(a, y, r, 0, 7); g.stroke(); g.fill(); g.fillStyle = g.strokeStyle = '#0a1230'; g.beginPath(); for (let i = 0; i < 5; i++) { const t = -PI / 2 + i * PI * .4; g.lineTo(a + cos(t) * r * .42, y + sin(t) * r * .42); } g.closePath(); g.fill(); g.lineWidth = r * .13; for (let i = 0; i < 5; i++) { const t = -PI / 2 + i * PI * .4; g.beginPath(); g.moveTo(a + cos(t) * r * .42, y + sin(t) * r * .42); g.lineTo(a + cos(t) * r * .95, y + sin(t) * r * .95); g.stroke(); } return d; };
  const cartons = (f, h) => [...Array(min(1, f.y)).fill('#ffd21f'), ...Array(min(1, f.r)).fill('#ff2f4e')].map(k => [h * .72, x => y => carton(x, y, h, k)]);
  const balles = (f, d) => [...Array(f.b).fill(0), ...Array(f.o).fill(1)].map(o => [d, x => y => ballon(x, y, d, o)]);
  g.font = `900 60px ${POLICE}`; g.textAlign = 'center'; g.lineWidth = 10; g.strokeStyle = nuit; g.strokeText(j.no, X, 56); g.fillStyle = '#fff'; g.fillText(j.no, X, 56);
  const n = g.measureText(j.no).width / 2 + 14; let x = X + n; for (const [l, f] of balles(j, 42)) { f(x)(36); x += l + 5; } x = X - n; for (const [l, f] of cartons(j, 44)) { x -= l; f(x)(36); x -= 6; }
  g.font = `700 42px ${POLICE}`; const w = min(W - 8, g.measureText(j.nom).width + 34); g.fillStyle = nuit; g.beginPath(); g.roundRect(X - w / 2, 68, w, 58, 21); g.fill(); g.fillStyle = '#fff'; g.fillText(j.nom, X, 111, w - 24);
  j.sub.forEach((s, i) => {
    const y = 158 + i * 56, S = [...balles(s, 34), ...cartons(s, 34)], extra = S.reduce((t, e) => t + e[0] + 5, 0); g.font = `700 41px ${POLICE}`; const m = s.mn.replace(/'\+.*/, "'"), lm = g.measureText(m).width, ln = min(W - 78 - lm - extra, g.measureText(s.nom).width), L = 50 + lm + 9 + ln + extra + 14; let x = X - L / 2;
    g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.roundRect(x, y - 26, L, 52, 20); g.fill(); g.lineCap = 'round'; g.lineWidth = 5;
    for (const [dx, col, k] of [[19, '#0a9a5c', -1], [33, '#e0304e', 1]]) { g.strokeStyle = col; g.beginPath(); g.moveTo(x + dx, y - 11 * k); g.lineTo(x + dx, y + 11 * k); g.moveTo(x + dx - 6, y + 5 * k); g.lineTo(x + dx, y + 11 * k); g.lineTo(x + dx + 6, y + 5 * k); g.stroke(); }
    x += 47; g.textAlign = 'left'; g.fillStyle = '#2058f2'; g.fillText(m, x, y + 14); x += lm + 9; g.fillStyle = '#0b1a4a'; g.fillText(s.nom, x, y + 14, ln); x += ln + 7; for (const [l, f] of S) { f(x)(y); x += l + 5; } g.textAlign = 'center';
  });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true })), u = 13.5 / 320 * (1 + max(0, j.x + 5) / 380);
  s.scale.set(W * u, H * u, 1); s.renderOrder = 20; s.center.set(.5, 1 + 6 / H); return s;
}
function compo3D(L) {
  finAction(); L.forEach((j, i) => {
    const G = silhouette({ tenue: j.kit, id: j.id, no: j.no, nom: j.nom, gardien: j.gardien, cle: j.nom }, peindre, 256); G.scale.multiplyScalar(2.5); G.position.set(j.x, 0, j.z); G.rotation.y = -PI / 2; figur.add(G);
    const s = etiquette(j); s.position.copy(G.position); figur.add(s);
  }); reveil();
}

/* ================= SON : une foule fabriquée par le code, coupée par défaut ================= */
let son = null;
function foule(v) {
  if (v && !son) { const A = new (window.AudioContext || window.webkitAudioContext)(), n = A.sampleRate * 4, b = A.createBuffer(2, n, A.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let q = 0; for (let i = 0; i < n; i++) { q = (q + .035 * (Math.random() * 2 - 1)) / 1.035; d[i] = q * 5; } for (let i = 0; i < 4000; i++) d[i] = d[i] * i / 4000 + d[n - 4000 + i] * (1 - i / 4000); } const s = A.createBufferSource(), f = A.createBiquadFilter(), g = A.createGain(), l = A.createOscillator(), lg = A.createGain(); s.buffer = b; s.loop = true; s.loopEnd = (n - 4000) / A.sampleRate; f.type = 'bandpass'; f.frequency.value = 620; f.Q.value = .55; g.gain.value = 0; l.frequency.value = .13; lg.gain.value = 130; l.connect(lg).connect(f.frequency); s.connect(f).connect(g).connect(A.destination); s.start(); l.start(); son = { A, g, f }; }
  if (!son) return; son.on = v; if (v) son.A.resume(); son.g.gain.setTargetAtTime(v ? .5 : 0, son.A.currentTime, .5);
}
const clameur = () => { if (!son?.on) return; const t = son.A.currentTime; son.g.gain.setTargetAtTime(1.7, t, .1); son.f.frequency.setTargetAtTime(1050, t, .15); son.g.gain.setTargetAtTime(.5, t + 2.2, 1.1); son.f.frequency.setTargetAtTime(620, t + 2.2, 1.1); };

/* ================= BOUCLE ET GESTES ================= */
let gele = false, saut = false, prec = 0, tps = 0, surFoyer = null, surTouche = null, dernierFoyer = -1, repos = 0, arret = false;
const reveil = () => { repos = 0; };
function cadrer() {
  /* Le sujet se place au centre de la zone laissée libre par l'interface */
  cam.aspect = W / H; const dx = (droite - gauche) / 2, dy = (bas - haut) / 2; cam.setViewOffset(W, H, dx, dy, W, H);
}
function camVestiaire(dt) {
  const h = max(120, H - hautC - basC), a = (W - gauche - droite) / h, larg = mode === 'duel' ? 2.35 : grand ? 1.62 : 1.5, hauteur = mode === 'duel' ? 1.72 : grand ? 1.92 : 2.12, tan = Math.tan(15 * PI / 180);
  const d = max(hauteur / 2 / tan * H / h, larg / 2 / tan * H / (h * a)) + .1; oeil.dv = oeil.dv ? mel(oeil.dv, d, 1 - Math.exp(-dt * 7)) : d; if (cam.fov !== 30) { cam.fov = 30; cam.updateProjectionMatrix(); }
  cam.position.set(0, mode === 'duel' ? -.68 : -.82, oeil.dv); cam.lookAt(0, mode === 'duel' ? -.7 : -.86, 0);
}
function image(t) {
  if (!arret) requestAnimationFrame(image); if (document.hidden || gele) { prec = t; return; } if (scene === 'vestiaire' && !prise && repos > 2 && (saut = !saut)) return; pas(borne((t - prec) / 1000, 0, .05)); prec = t;
}
function pas(dt) {
  tps += dt; repos = prise || abs(vPos) > .02 || portant.some(o => o.retard > 0) ? 0 : repos + dt;
  { const k = scene === 'vestiaire' ? 1 - Math.exp(-dt * 7) : 1; haut = mel(haut, hautC, k); bas = mel(bas, basC, k); } cadrer();
  if (scene === 'vestiaire') { const n = dt > .025 ? 2 : 1; let f; for (let i = 0; i < n; i++) f = placer(dt / n); if (envois.length) R.initTexture(envois.shift()); if (f !== undefined && f !== dernierFoyer && (prise || f === round(cible))) { dernierFoyer = f; surFoyer?.(portant[f].k, f); } camVestiaire(dt); R.render(SV, cam); }
  else { vent.value += dt; if (action) jouerAction(dt); camStade(dt, tps); R.render(SS, cam); }
}
function gestes(el) {
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(); let x0, y0, t0, bouge, dep;
  const viser = e => { v2.set(e.clientX / W * 2 - 1, 1 - e.clientY / H * 2); ray.setFromCamera(v2, cam); };
  el.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; t0 = performance.now(); bouge = 0; reveil(); gele = false; dep = round(pos); vPos = 0; prise = { pos, x: x0, o: null, v: 0, t: e.timeStamp }; if (scene === 'vestiaire') { viser(e); prise.o = ray.intersectObjects(portant.map(o => o.m))[0]?.object.userData.maillot || null; tenu = mode === 'duel'; } el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => {
    if (!prise) return; const dx = e.clientX - x0, dy = e.clientY - y0; x0 = e.clientX; y0 = e.clientY; bouge += hypot(dx, dy);
    if (scene === 'vestiaire') { if (tenu) { const o = prise.o; if (o) { o.libre += dx * .011; o.vl = dx * .011 * 45; o.va += dx * .012; } } else if (mode === 'rail') { /* Le maillot reste sous le doigt ; v : vitesse en maillots par seconde */ const d = -dx / (min(W - gauche - droite, 620) * (grand ? .46 : .34)), s = max(.004, (e.timeStamp - prise.t) / 1000); prise.t = e.timeStamp; pos = borne(pos + d, -.35, portant.length - .65); prise.v = mel(prise.v, d / s, .45); } }
    else if (!action) { if (oeil.orbite) { oeil.ang -= dx * .006; oeil.ha = borne(oeil.ha + dy * .004, .12, 1.45); } else { oeil.yaw += dx * .0042; oeil.pit = borne(oeil.pit + dy * .0036, -1.2, 1.2); } }
  });
  const fin = e => {
    if (!prise) return; const p = prise; prise = null; tenu = false; const clic = bouge < 8 && performance.now() - t0 < 500;
    if (scene === 'vestiaire') {
      if (mode === 'rail') {   // un petit geste suffit pour passer au suivant, un geste vif en passe plusieurs, et l'élan continue
        const v = e.timeStamp - p.t > 90 ? 0 : p.v, d = pos - dep; cible = round(pos + borne(v * .16, -3, 3));
        if (cible === dep && !clic && (abs(v) > .7 && v * d > 0 || abs(d) > .2)) cible = dep + sign(d); cible = borne(cible, 0, portant.length - 1); vPos = borne(v, -9, 9);
      }
      if (clic && mode === 'rail') { const i = portant.indexOf(p.o); if (i >= 0) { if (i === dep) { p.o.dos = !p.o.dos; if (p.o.dos) surTouche?.('dos', p.o.k); } else cible = i; } }
      else if (clic && p.o) surTouche?.('maillot', p.o.k);
    } else if (clic && !action && stade && oeil.spot !== 'compo') { viser(e); const h = ray.intersectObjects([...stade.children, ...(toitU < .5 ? toitG.children : [])].filter(o => o.isMesh), false)[0]; if (h && h.distance < 620) { const q = h.point.clone(); if (abs(q.x) < 330 && abs(q.z) < 300) { const d = new V3(-q.x, 0, -q.z); const vise = q.y < .6 ? new V3(q.x < 0 ? 52 : -52, 5, 0) : new V3(0, 0, 0); q.y = max(q.y, 0) + 1.8; if (q.y > 2.6) q.add(d.normalize().multiplyScalar(1.2)); if (q.distanceTo(vise) < 8) vise.set(0, 5, 0); oeil.spot = 'libre'; oeil.fov = 64; oeil.vit = 2; regard(q, vise); surTouche?.('balade'); } } }
  };
  el.addEventListener('pointerup', fin); el.addEventListener('pointercancel', () => { prise = null; tenu = false; cible = borne(round(pos), 0, max(0, portant.length - 1)); });
  el.addEventListener('wheel', e => { const p = el.parentElement; if (el !== R.domElement && abs(e.deltaY) > abs(e.deltaX) && p.scrollHeight > p.clientHeight + 2) return; if (scene === 'vestiaire' && mode === 'rail') { e.preventDefault(); clearTimeout(gestes.t); pos = cible = borne(pos + (abs(e.deltaX) > abs(e.deltaY) ? e.deltaX : e.deltaY) * .0035, 0, portant.length - 1); gestes.t = setTimeout(() => { cible = round(pos); }, 120); } else if (scene === 'stade' && oeil.orbite) { e.preventDefault(); oeil.d = borne(oeil.d + e.deltaY * .15, 80, 420); } }, { passive: false });
}
function lumiere() { lumV.intensity = nuit ? 1.5 : 1.75; lumR.intensity = nuit ? 2.6 : .8; SV.environmentIntensity = nuit ? .35 : .5; metal.color.set(nuit ? 0x8fa3cc : 0xb4bdcc); cintreM.color.set(nuit ? 0x55648c : 0x20283c); }
export function creer(canvas) {
  R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, stencil: true, powerPreference: 'high-performance' }); R.setPixelRatio(min(devicePixelRatio || 1, 2)); R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1;
  const pm = new THREE.PMREMGenerator(R); env = pm.fromScene(new RoomEnvironment(), .04).texture; SV.environment = env; SS.environment = env; SS.environmentIntensity = .35; lumiere(); gestes(canvas); finAction();
  const taille = () => { W = innerWidth; H = innerHeight; R.setSize(W, H, false); reveil(); }; taille(); addEventListener('resize', taille); requestAnimationFrame(t => { prec = t; image(t); });
}
export const monde = {
  /* En vestiaire, le cadrage glisse vers ses nouvelles marges ; sec = tout de suite */
  marges(h, b, d = 0, g = false, sec = false) { if (h !== hautC || b !== basC || g !== grand) reveil(); hautC = h; basC = b; droite = d; grand = g; if (sec || !bas) { haut = h; bas = b; oeil.dv = 0; } }, maillots: montrerMaillots, etiqueter(f) { for (const o of portant) o.k.etiq = f(o.k.id); reveil(); }, aller(i) { reveil(); gele = false; cible = borne(i, 0, portant.length - 1); }, get foyer() { return round(borne(pos, 0, max(0, portant.length - 1))); }, get dos() { return !!portant[round(pos)]?.dos; },
  /* Ouverture de l'app : la barre reste vide un instant, puis les maillots glissent un à un sur la barre */
  pret() { return Promise.all(prets); }, entree() { reveil(); gele = false; portant.forEach((o, i) => { o.retard = .8 + min(i, 6) * .32; }); },
  get yBarre() { return (1 - new V3(0, 0, 0).project(cam).y) / 2 * H; },
  gel(v) { gele = v; }, gestes, son: foule, scene(s) { scene = s; gele = false; reveil(); cam.near = s === 'stade' ? .4 : .05; cam.far = s === 'stade' ? 1600 : 60; cam.updateProjectionMatrix(); dernierFoyer = -1; if (s === 'vestiaire') finAction(); }, stade(k) { construireStade(k); }, spot: allerA, entrer() { oeil.p.set(-190, 120, 260); oeil.t.set(0, 0, 0); oeil.ang = .55; }, rejouer, attendreBut, compo: compo3D, finAction, vue(v) { vue = v; if (action) oeil.vit = 9; }, pause(v) { if (action) action.pause = v; }, get temps() { return action ? borne(action.t / (action.T2 + 3.8), 0, 1) : 0; },
  mode(n) { if (n === nuit) return; nuit = n; if (R) lumiere(); if (stade) construireStade(stade.userData.k); }, set surFoyer(f) { surFoyer = f; }, set surTouche(f) { surTouche = f; }, set surFin(f) { surFin = f; },
  toit(v, attente = 0) { toitC = v ? 1 : 0; toitT = attente; }, fermerToit() { toitC = toitU = 0; if (toitG) poserToit(); }, get couvert() { return !!toitG?.children.length; }, get toitOuvert() { return toitC === 1; },
  get infos() { return R.info.render; },
  _test: { get action() { return action; }, pas: (n = 1, dt = 1 / 30) => { for (let i = 0; i < n - 1; i++) { const r = R.render; R.render = () => {}; pas(dt); R.render = r; } pas(dt); }, stop() { arret = true; }, get etat() { return { pos, cible, x: portant[round(pos)]?.x }; } }
};
