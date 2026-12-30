/* Les joueurs en 3D : un seul volume articulé par joueur (12 os), une seule texture, donc un seul dessin pour la carte graphique.
   Repère au repos : pieds en y = 0, visage vers z+, gauche du joueur en x+. Unités : mètres. */
import * as THREE from 'three';

const { PI, sin, cos, abs, min, max, sign } = Math, V3 = THREE.Vector3;
const borne = (x, a, b) => min(b, max(a, x)), mel = (a, b, t) => a + (b - a) * t, doux = t => { t = borne(t, 0, 1); return t * t * (3 - 2 * t); };
const toile = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };

/* ---------- squelette ---------- */
const BASSIN = 0, TORSE = 1, TETE = 2, CU = [3, 4], TI = [5, 6], PI_ = [7, 8], BR = [9, 10], AB = [11, 12];   // [gauche, droite]
const OS = [[-1, 0, .95, 0], [0, 0, 1.06, 0], [1, 0, 1.52, 0], [0, .1, .92, 0], [0, -.1, .92, 0], [3, .105, .5, .005], [4, -.105, .5, .005], [5, .108, .09, -.015], [6, -.108, .09, -.015], [1, .19, 1.425, 0], [1, -.19, 1.425, 0], [9, .25, 1.15, 0], [10, -.25, 1.15, 0]];
function squelette() {
  const O = OS.map(() => new THREE.Bone()); OS.forEach(([p, x, y, z], i) => { if (p < 0) { O[i].position.set(x, y, z); return; } O[i].position.set(x - OS[p][1], y - OS[p][2], z - OS[p][3]); O[p].add(O[i]); });
  return O;
}

/* ---------- volume ---------- */
/* Zones de la texture (512 px) : [x, y, largeur, hauteur] */
const Z = { devant: [0, 0, 200, 256], dos: [200, 0, 200, 256], mancheG: [400, 0, 56, 128], mancheD: [456, 0, 56, 128], bas: [400, 128, 56, 128], pied: [456, 128, 56, 64], main: [456, 192, 56, 64], short: [0, 256, 256, 128], peau: [0, 384, 128, 128], poil: [128, 384, 128, 128], tete: [256, 256, 256, 256] };
const HAUT_T = 1.505, BAS_T = .885;
function construire(coupe, gant) {
  const P = [], U = [], SI = [], SW = [], I = [];
  /* Anneaux empilés : { c:[x, y, z], a, b (demi-axes), p : os et poids, e : exposant, d : retouche } ; axe 'y' (membres) ou 'z' (chaussures) */
  const tube = (A, n, zone, { a0 = -PI, a1 = PI, axe = 'y', v } = {}) => {
    const base = P.length / 3, [zx, zy, zw, zh] = zone, m = A.length;
    A.forEach((r, j) => {
      for (let i = 0; i <= n; i++) {
        const t = a0 + (a1 - a0) * i / n, s = sin(t), c = cos(t), e = 2 / (r.e || 2), X = sign(s) * abs(s) ** e * r.a, Y = sign(c) * abs(c) ** e * r.b; let p = axe === 'y' ? [r.c[0] + X, r.c[1], r.c[2] + Y] : [r.c[0] + X, r.c[1] + Y, r.c[2]];
        if (r.d) p = r.d(p, t); P.push(...p);
        const uu = i / n, vv = v ? v(p, j / (m - 1)) : j / (m - 1); U.push((zx + 1.5 + uu * (zw - 3)) / 512, 1 - (zy + 1.5 + borne(vv, 0, 1) * (zh - 3)) / 512);
        const q = r.p; SI.push(q[0], q[2] ?? 0, 0, 0); SW.push(q[1], q[3] ?? 0, 0, 0);
      }
    });
    const k0 = new V3(), k1 = new V3(), k2 = new V3(), at = k => new V3(P[k * 3], P[k * 3 + 1], P[k * 3 + 2]); let S = 0;
    for (let j = 0; j < m - 1; j++) for (let i = 0; i < n; i++) { const k = base + j * (n + 1) + i; k0.copy(at(k)); k1.copy(at(k + 1)).sub(k0); k2.copy(at(k + n + 1)).sub(k0); S += k1.cross(k2).dot(k0.set(P[k * 3] - A[j].c[0], axe === 'y' ? 0 : P[k * 3 + 1] - A[j].c[1], axe === 'y' ? P[k * 3 + 2] - A[j].c[2] : 0)); }
    for (let j = 0; j < m - 1; j++) for (let i = 0; i < n; i++) { const k = base + j * (n + 1) + i, a = k + 1, b = k + n + 1; S > 0 ? I.push(k, a, b, a, b + 1, b) : I.push(k, b, a, a, b, b + 1); }
  };
  const an = (x, y, z, a, b, p, e, d) => ({ c: [x, y, z], a, b, p, e, d });

  /* Maillot : large, ample à la taille, épaules tombantes */
  const T = [[.885, .196, .15, -.004], [.93, .19, .143, 0], [1, .18, .131, .002], [1.08, .176, .125, .004], [1.17, .183, .128, .006], [1.26, .197, .136, .006], [1.335, .208, .137, .002], [1.385, .209, .125, -.004], [1.415, .203, .11, -.008], [1.442, .176, .094, -.01], [1.466, .128, .08, -.01], [1.482, .092, .072, -.008], [1.495, .073, .068, -.006], [1.505, .064, .062, -.004]]
    .map(([y, a, b, z]) => an(0, y, z, a, b, y < .95 ? [BASSIN, .75, TORSE, .25] : y < 1.03 ? [BASSIN, .4, TORSE, .6] : [TORSE, 1], y > 1.4 ? 2 : 2.5));
  const vT = p => (HAUT_T - p[1]) / (HAUT_T - BAS_T);
  tube(T, 12, Z.devant, { a0: -PI / 2, a1: PI / 2, v: vT }); tube(T, 12, Z.dos, { a0: PI / 2, a1: PI * 1.5, v: vT });

  /* Short */
  tube([[1, .15, .105], [.92, .168, .12], [.85, .176, .134], [.79, .12, .11]].map(([y, a, b]) => an(0, y, -.004, a, b, [BASSIN, 1], 2.4)), 16, Z.short, { v: (p, t) => t * .55 });
  for (const s of [0, 1]) {
    const S = s ? -1 : 1, x = S * .098, C = CU[s], G = TI[s], F = PI_[s], A = BR[s], B = AB[s];
    tube([[.93, .07, .09, .5], [.86, .094, .116, .75], [.78, .1, .118, 1], [.7, .104, .117, 1], [.625, .11, .121, 1]].map(([y, a, b, w]) => an(x + S * (.93 - y) * .04, y, -.002, a, b, w < 1 ? [BASSIN, 1 - w, C, w] : [C, 1], 2.2)), 12, Z.short, { v: (p, t) => .25 + t * .75 });
    /* Cuisse et genou */
    tube([[.76, .074, .084, 1], [.66, .069, .078, 1], [.58, .06, .067, .9], [.53, .054, .06, .7], [.49, .052, .058, .4], [.44, .051, .056, .12], [.41, .05, .055, 0]].map(([y, a, b, w]) => an(S * .102, y, y < .56 && y > .46 ? .006 : 0, a, b, [C, w, G, 1 - w])), 10, Z.peau);
    /* Bas : mollet marqué, cheville fine */
    tube([[.455, .054, .058, 0], [.445, .058, .062, 0], [.38, .06, .067, -.01], [.32, .058, .066, -.014], [.25, .049, .055, -.012], [.17, .04, .045, -.01], [.11, .038, .044, -.012], [.07, .036, .042, -.012]].map(([y, a, b, z]) => an(S * .106, y, z, a, b, y > .15 ? [G, 1] : [G, .4, F, .6])), 10, Z.bas);
    /* Chaussure */
    tube([[-.078, .012, .016, .05], [-.072, .032, .036, .05], [-.045, .038, .045, .05], [-.005, .038, .05, .054], [.04, .042, .042, .046], [.09, .046, .032, .036], [.135, .043, .025, .029], [.165, .03, .018, .025], [.178, .008, .008, .022]].map(([z, a, b, y]) => an(S * .108 + S * max(0, z) * .12, y, z, a, b, [F, 1], 2.4)), 10, Z.pied, { axe: 'z' });
    /* Bras : manche, puis avant-bras et main */
    const bx = y => S * mel(.19, .25, (1.425 - y) / .275), L = gant ? [[1.448, .012, .02, .4], [1.44, .034, .042, .5], [1.42, .052, .058, .65], [1.385, .06, .065, .85], [1.34, .063, .065, 1], [1.24, .055, .058, 1]] : [[1.448, .012, .02, .4], [1.44, .034, .042, .5], [1.42, .053, .059, .65], [1.385, .062, .067, .85], [1.34, .067, .069, 1], [1.265, .069, .072, 1], [1.215, .072, .076, 1]];
    if (gant) { L.push([1.18, .05, .053, .75], [1.13, .047, .05, .3], [1.04, .042, .045, 0], [.955, .036, .038, 0], [.918, .034, .037, 0]); }
    tube(L.map(([y, a, b, w]) => an(bx(y) - (S * mel(0, .022, doux((y - 1.38) / .06))), y, 0, a, b, y > 1.36 ? [TORSE, 1 - w, A, w] : [A, w, B, 1 - w])), 10, s ? Z.mancheD : Z.mancheG);
    if (!gant) tube([[1.27, .046, .05, 1], [1.2, .042, .046, .9], [1.16, .039, .043, .6], [1.12, .039, .043, .25], [1.06, .039, .042, 0], [.98, .032, .034, 0], [.92, .025, .027, 0]].map(([y, a, b, w]) => an(bx(y), y, 0, a, b, [A, w, B, 1 - w])), 8, Z.peau);
    const g = gant ? 1.5 : 1; tube([[.935, .024, .026], [.905, .024 * g, .034 * g], [.87, .022 * g, .04 * g], [.83, .019 * g, .036 * g], [.8, .017 * g, .031 * g], [.783, .012 * g, .02 * g], [.776, .003, .004]].map(([y, a, b]) => an(bx(y), y, .006, a, b, [B, 1])), 8, Z.main);
  }

  /* Cou et tête : menton, nez et arcades retouchés sur l'avant */
  tube([[1.45, .066, .064], [1.5, .056, .058], [1.55, .053, .057], [1.6, .052, .056]].map(([y, a, b], i) => an(0, y, i * .003 - .004, a, b, i < 2 ? [TORSE, .7, TETE, .3] : [TETE, 1])), 12, Z.peau);
  const PT = [[1.566, .02, .022, .044], [1.574, .042, .05, .03], [1.595, .058, .074, .018], [1.625, .069, .09, .01], [1.655, .076, .099, .005], [1.685, .08, .103, .002], [1.715, .082, .105, 0], [1.745, .082, .105, -.002], [1.775, .078, .1, -.004], [1.803, .067, .086, -.006], [1.822, .048, .062, -.006], [1.832, .022, .03, -.006], [1.834, .001, .001, -.006]];
  const visage = (p, t) => { const f = max(0, 1 - abs(t) / .36), y = p[1]; if (f) { p[2] += f * (max(0, 1 - abs(y - 1.668) / .026) * .021 + max(0, 1 - abs(y - 1.69) / .04) * .009); } const o = max(0, 1 - abs(abs(t) - .5) / .3) * max(0, 1 - abs(y - 1.702) / .022); p[2] -= o * .007; if (y < 1.63) p[2] += max(0, cos(t)) * .004; return p; };
  const vH = p => (1.834 - p[1]) / .268;
  tube(PT.map(([y, a, b, z]) => an(0, y, z, a, b, [TETE, 1], 2.15, visage)), 24, Z.tete, { v: vH });
  for (const S of [-1, 1]) tube([[1.655, .004, .007], [1.665, .01, .015], [1.69, .012, .02], [1.708, .01, .017], [1.716, .002, .004]].map(([y, a, b]) => an(S * .083, y, -.006, a, b, [TETE, 1])), 6, Z.peau);

  /* Cheveux : une coque posée sur le crâne ; devant, elle s'arrête à la naissance des cheveux */
  if (coupe !== 'ras') {
    const E = { court: [.009, .016], volume: [.013, .04], boucles: [.03, .036] }[coupe] || [.012, .02], long = coupe === 'chignon';
    const H = PT.filter(r => r[0] > 1.62).map(([y, a, b, z]) => { const h = doux((y - 1.7) / .12), e = mel(E[0], E[1], h); return an(0, y + h * E[1] * .8, z, a + e, b + e, [TETE, 1], 2.1, (p, t) => { const f = abs(t), ligne = f < .85 ? 1.772 : mel(1.772, coupe === 'boucles' ? 1.66 : 1.645, doux((f - .85) / .75)); if (y < ligne) { p[0] *= .8; p[2] = (p[2] - z) * .8 + z; } else if (coupe === 'boucles') { const q = sin(t * 9 + y * 190) * .006; p[0] += sin(t) * q; p[2] += cos(t) * q; p[1] += q * .8; } else if (coupe === 'volume' && cos(t) > .2) p[2] += h * .012; return p; }); });
    tube(H, 24, Z.poil);
    if (long) tube([[1.735, .008, .008], [1.742, .026, .024], [1.762, .034, .03], [1.785, .026, .024], [1.794, .004, .004]].map(([y, a, b]) => an(0, y, -.128, a, b, [TETE, 1])), 8, Z.poil);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(SI, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(SW, 4)); g.setIndex(I); g.computeVertexNormals();
  /* Les coutures partagent la même normale : aucune arête visible */
  const N = g.attributes.normal, M = new Map(); for (let i = 0; i < N.count; i++) { const k = [0, 1, 2].map(j => Math.round(P[i * 3 + j] * 5e3)).join(); let l = M.get(k); if (!l) M.set(k, l = []); l.push(i); }
  const n = new V3(); for (const l of M.values()) if (l.length > 1) { n.set(0, 0, 0); for (const i of l) n.x += N.getX(i), n.y += N.getY(i), n.z += N.getZ(i); n.normalize(); for (const i of l) N.setXYZ(i, n.x, n.y, n.z); }
  return g;
}
const GEO = new Map(), geo = (c, g) => { const k = c + g; if (!GEO.has(k)) GEO.set(k, construire(c, g)); return GEO.get(k); };

/* ---------- texture ---------- */
const PEAU = ['#e9c3a2', '#d3a07a', '#a8714e', '#7a4d35', '#f0d0b4', '#c48a62'], POIL = ['#2a1c14', '#15110f', '#4a3120', '#8a6238', '#1c1513', '#0f0d0d'], CHAUSSE = ['#f4f6fa', '#15171d', '#ff4f8b', '#25c7e8', '#ff7a3d', '#5b6cff'];
const COUPES = ['court', 'volume', 'court', 'ras', 'boucles', 'chignon', 'volume'];
const code = s => [...String(s)].reduce((a, c) => Math.imul(a ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
const ombrer = (c, k) => { const n = parseInt(c.slice(1), 16), f = v => borne(Math.round(v * k), 0, 255); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };
let brouillon;
function habiller(j, peindre, T) {
  const [c, g] = toile(T, T), h = code(j.cle), peau = PEAU[h % 6], poil = POIL[(h >>> 4) % 6], [a, b, m] = j.tenue, short = '#' + (m === 'u' ? a : b), bas = '#' + a, k = T / 512; g.scale(k, k);
  brouillon ??= toile(1024, 512); peindre(brouillon[0], brouillon[1], { id: j.id || 0, tenue: j.tenue, dosNom: j.nom || '', dosNum: j.no || '' });
  const S = brouillon[0]; g.drawImage(S, 0, 0, 430, 512, 0, 0, 200, 256); g.drawImage(S, 430, 0, 430, 512, 200, 0, 200, 256);
  g.drawImage(S, 868, 0, 60, 512, 400, 0, 56, 128); g.drawImage(S, 934, 0, 60, 512, 456, 0, 56, 128);
  const rect = (z, f) => { g.fillStyle = f; g.fillRect(...z); };
  /* Ombres douces peintes : flancs, plis de la taille, dessous des bras */
  for (const x of [0, 200]) { const d = g.createLinearGradient(x, 0, x + 200, 0); d.addColorStop(0, 'rgba(0,0,12,.34)'); d.addColorStop(.2, 'rgba(0,0,12,0)'); d.addColorStop(.8, 'rgba(0,0,12,0)'); d.addColorStop(1, 'rgba(0,0,12,.34)'); g.fillStyle = d; g.fillRect(x, 60, 200, 196); }
  { const d = g.createLinearGradient(0, 190, 0, 256); d.addColorStop(0, 'rgba(0,0,12,0)'); d.addColorStop(1, 'rgba(0,0,12,.26)'); g.fillStyle = d; g.fillRect(0, 190, 400, 66); }
  /* Short : liseré clair sur le côté, ourlet */
  rect(Z.short, short); { const d = g.createLinearGradient(0, 256, 0, 384); d.addColorStop(0, 'rgba(0,0,12,.3)'); d.addColorStop(.3, 'rgba(0,0,12,.05)'); d.addColorStop(1, 'rgba(0,0,12,.14)'); g.fillStyle = d; g.fillRect(...Z.short); g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(0, 376, 256, 2); g.fillStyle = '#' + (m === 'u' ? b : a); for (const x of [60, 188]) g.fillRect(x, 300, 5, 80); }
  /* Bas : revers et mollet */
  rect(Z.bas, bas); g.fillStyle = '#' + b; g.fillRect(400, 134, 56, 11); g.fillRect(400, 150, 56, 4); { const d = g.createLinearGradient(400, 0, 456, 0); d.addColorStop(0, 'rgba(0,0,12,.3)'); d.addColorStop(.5, 'rgba(255,255,255,.07)'); d.addColorStop(1, 'rgba(0,0,12,.3)'); g.fillStyle = d; g.fillRect(...Z.bas); }
  /* Chaussures : le dessous est au bord de la zone (angle ±PI), le lacet au centre */
  rect(Z.pied, CHAUSSE[(h >>> 7) % 6]); g.fillStyle = '#0d1018'; g.fillRect(456, 128, 9, 64); g.fillRect(503, 128, 9, 64); g.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 4; i++) g.fillRect(479, 146 + i * 6, 10, 2); g.fillStyle = 'rgba(10,14,30,.5)'; g.fillRect(468, 158, 6, 20); g.fillRect(494, 158, 6, 20);
  rect(Z.main, j.gardien ? '#eef3fb' : peau); if (j.gardien) { g.fillStyle = '#2f6bff'; g.fillRect(456, 204, 56, 10); g.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < 5; i++) g.fillRect(460 + i * 11, 218, 2, 38); }
  rect(Z.peau, peau); { const d = g.createLinearGradient(0, 384, 0, 512); d.addColorStop(0, 'rgba(20,0,0,.28)'); d.addColorStop(.35, 'rgba(20,0,0,0)'); d.addColorStop(1, 'rgba(20,0,0,.1)'); g.fillStyle = d; g.fillRect(...Z.peau); }
  /* Cheveux : mèches */
  rect(Z.poil, poil); for (let i = 0; i < 90; i++) { g.strokeStyle = i % 3 ? 'rgba(0,0,0,.28)' : 'rgba(255,235,210,.13)'; g.lineWidth = 1; g.beginPath(); const x = 128 + (i * 37 % 128), y = 384 + (i * 53 % 100); g.moveTo(x, y); g.lineTo(x + (i % 5) - 2, y + 26); g.stroke(); }
  /* Tête : le visage occupe le centre (x = 384), 1 px = 1,4 degré ; hauteur : 256 = sommet, 512 = menton */
  rect(Z.tete, peau); const X = 384, Y = y => 256 + (1.834 - y) / .268 * 256, oeil = 18.5, ras = (h >>> 2) % 7 === 3;
  { const d = g.createRadialGradient(X, Y(1.68), 20, X, Y(1.68), 96); d.addColorStop(0, 'rgba(255,220,190,.12)'); d.addColorStop(.6, 'rgba(60,10,0,.06)'); d.addColorStop(1, 'rgba(40,5,0,.26)'); g.fillStyle = d; g.fillRect(...Z.tete); }
  g.fillStyle = poil; g.globalAlpha = ras ? .62 : .9; g.beginPath(); g.moveTo(256, 256); g.lineTo(512, 256); g.lineTo(512, Y(1.655)); g.lineTo(448, Y(1.655)); g.lineTo(440, Y(1.72)); g.quadraticCurveTo(X + 42, Y(1.79), X, Y(1.785)); g.quadraticCurveTo(X - 42, Y(1.79), 328, Y(1.72)); g.lineTo(320, Y(1.655)); g.lineTo(256, Y(1.655)); g.fill(); g.globalAlpha = 1;
  const barbe = (h >>> 9) % 5; if (barbe < 3) { g.fillStyle = poil; g.globalAlpha = [.5, .24, .14][barbe]; g.beginPath(); g.moveTo(X - 52, Y(1.66)); g.quadraticCurveTo(X - 34, Y(1.632), X - 16, Y(1.646)); g.lineTo(X + 16, Y(1.646)); g.quadraticCurveTo(X + 34, Y(1.632), X + 52, Y(1.66)); g.lineTo(X + 60, 512); g.lineTo(X - 60, 512); g.fill(); g.globalAlpha = 1; }
  for (const s of [-1, 1]) {
    const x = X + s * oeil; g.fillStyle = 'rgba(50,12,4,.28)'; g.beginPath(); g.ellipse(x, Y(1.703), 11, 9, 0, 0, 7); g.fill();
    g.fillStyle = '#f3f1ee'; g.beginPath(); g.ellipse(x, Y(1.7), 7, 4, 0, 0, 7); g.fill(); g.fillStyle = ['#3b2416', '#2b1a10', '#4d6a78'][(h >>> 12) % 3]; g.beginPath(); g.arc(x, Y(1.7), 3.6, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(x + .6, Y(1.7) - 2.4, 1.6, 1.6);
    g.strokeStyle = poil; g.lineCap = 'round'; g.lineWidth = 3.6; g.beginPath(); g.moveTo(x - s * 9, Y(1.716)); g.quadraticCurveTo(x, Y(1.725), x + s * 10, Y(1.714)); g.stroke();
    g.fillStyle = 'rgba(50,10,0,.34)'; g.beginPath(); g.ellipse(X + s * 4.6, Y(1.655), 2.6, 1.8, 0, 0, 7); g.fill();
  }
  g.fillStyle = 'rgba(50,10,0,.12)'; g.fillRect(X + 5, Y(1.7), 4, Y(1.66) - Y(1.7)); g.fillStyle = ombrer(peau, .7); g.beginPath(); g.ellipse(X, Y(1.625), 12, 3.4, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(60,8,4,.6)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(X - 12, Y(1.625)); g.quadraticCurveTo(X, Y(1.622), X + 12, Y(1.625)); g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return [t, ras ? 'ras' : COUPES[(h >>> 14) % 7]];
}
/* Relief commun à tous : plis du maillot et du short, côtes des bas, grain du tissu */
let _relief; const relief = () => {
  if (_relief) return _relief; const [c, g] = toile(512, 512); g.fillStyle = '#808080'; g.fillRect(0, 0, 512, 512); let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647; g.lineCap = 'round';
  const pli = (x, y, dx, dy, l) => { for (const [o, f] of [[-l * .6, 'rgba(30,30,30,.16)'], [l * .5, 'rgba(235,235,235,.18)']]) for (let e = 1; e <= 3; e++) { g.strokeStyle = f; g.lineWidth = l * e / 2.2; g.beginPath(); g.moveTo(x + o, y); g.quadraticCurveTo(x + dx * .5 + o + 6, y + dy * .5, x + dx + o, y + dy); g.stroke(); } };
  for (const X of [0, 200]) { g.save(); g.beginPath(); g.rect(X, 0, 200, 256); g.clip(); for (let i = 0; i < 9; i++) pli(X + 20 + r() * 160, 130 + r() * 90, (r() - .5) * 70, 50 + r() * 50, 5 + r() * 5); for (const e of [0, 1]) for (let i = 0; i < 4; i++) pli(X + (e ? 196 : 4), 70 + i * 24, (e ? -1 : 1) * (40 + r() * 40), 14 + r() * 26, 4 + r() * 3); g.restore(); }
  g.save(); g.beginPath(); g.rect(0, 256, 256, 128); g.clip(); for (let i = 0; i < 16; i++) pli(r() * 256, 290 + r() * 30, (r() - .5) * 26, 50 + r() * 40, 4 + r() * 5); g.restore(); for (let i = 0; i < 7; i++) pli(404 + i * 16, 30 + r() * 40, (r() - .5) * 14, 40, 4);
  g.fillStyle = 'rgba(40,40,40,.3)'; for (let x = 400; x < 456; x += 4) g.fillRect(x, 128, 2, 128); g.fillRect(400, 146, 56, 2);
  g.fillStyle = 'rgba(60,60,60,.12)'; for (let y = 0; y < 384; y += 3) for (let x = y % 2 * 2; x < 400; x += 4) g.fillRect(x, y, 2, 1);
  for (let i = 0; i < 260; i++) { g.fillStyle = i % 2 ? 'rgba(90,90,90,.3)' : 'rgba(165,165,165,.3)'; g.fillRect(128 + r() * 128, 384 + r() * 110, 2, 12); }
  _relief = new THREE.CanvasTexture(c); _relief.userData.garder = true; return _relief;
};

/* ---------- lumière : liseré des projecteurs et ombres portées ---------- */
export const eclairage = { uL: { value: new THREE.Color(0xbfd6ff) }, uF: { value: .5 } };
const ombres = [new V3(-.62, 0, -.5), new V3(.8, 0, .62)].map((d, i) => {
  const m = new THREE.MeshBasicMaterial({ color: 0x031208, transparent: true, depthWrite: false, stencilWrite: true, stencilRef: i + 1, stencilFunc: THREE.NotEqualStencilFunc, stencilZPass: THREE.ReplaceStencilOp }), u = { uD: { value: d }, uO: { value: .4 } }; m.userData.garder = true; m.userData.u = u;
  m.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.vertexShader = 'uniform vec3 uD;varying float vH;\n' + s.vertexShader.replace('#include <project_vertex>', 'vec4 wp=modelMatrix*vec4(transformed,1.);vH=max(0.,wp.y);wp.xyz+=uD*vH;wp.y=.03;vec4 mvPosition=viewMatrix*wp;gl_Position=projectionMatrix*mvPosition;'); s.fragmentShader = 'uniform float uO;varying float vH;\n' + s.fragmentShader.replace('#include <opaque_fragment>', 'diffuseColor.a=uO*(1.-smoothstep(.1,uD2,vH)*.72);\n#include <opaque_fragment>'.replace('uD2', '2.6')); };
  m.customProgramCacheKey = () => 'ombre'; return m;
});
/* soleil : direction de la lumière du stade ; la nuit, deux ombres légères comme sous les projecteurs */
export function eclairer(soleil, nuit) {
  const [a, b] = ombres.map(o => o.userData.u); a.uD.value.set(-soleil.x / soleil.y, 0, -soleil.z / soleil.y).multiplyScalar(nuit ? .8 : 1); b.uD.value.set(.55, 0, .5); a.uO.value = nuit ? .3 : .46; b.uO.value = nuit ? .22 : 0; ombres[1].visible = nuit;
  eclairage.uL.value.set(nuit ? 0xb9d2ff : 0xfff1dc); eclairage.uF.value = nuit ? .62 : .3;
}

/* ---------- un joueur ---------- */
/* j : { tenue, id (club), no, nom, gardien, cle (toujours la même allure pour la même clé) } */
export function silhouette(j, peindre, T = 512) {
  const G = new THREE.Group(), O = squelette(), [map, coupe] = habiller(j, peindre, T), g = geo(coupe, !!j.gardien);
  const m = new THREE.MeshStandardMaterial({ map, bumpMap: relief(), bumpScale: 1.6, roughness: .66, envMapIntensity: .9 });
  m.onBeforeCompile = s => { Object.assign(s.uniforms, eclairage); s.fragmentShader = 'uniform vec3 uL;uniform float uF;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nfloat ri=1.-saturate(dot(normal,normalize(vViewPosition)));totalEmissiveRadiance+=uL*uF*ri*ri*ri*(.35+.65*saturate(normal.y+.35));'); };
  m.customProgramCacheKey = () => 'silhouette';
  const sk = new THREE.Skeleton(O, OS.map(([, x, y, z]) => new THREE.Matrix4().makeTranslation(-x, -y, -z))), corps = new THREE.SkinnedMesh(g, m); corps.add(O[0]); corps.bind(sk, new THREE.Matrix4()); corps.frustumCulled = false; G.add(corps);
  for (const o of ombres) { if (!o.visible) continue; const x = new THREE.SkinnedMesh(g, o); x.bind(sk, new THREE.Matrix4()); x.frustumCulled = false; x.renderOrder = 1; G.add(x); }
  const h = code(j.cle); G.userData = { O, f: h % 7, a: 0, h, corps }; G.scale.setScalar(j.gardien ? 1.05 : .97 + (h >>> 5) % 7 * .012); poser(G, 0, 0); return G;
}
/* Attitude de course à la vitesse v (m/s) : genoux, coudes, buste et bassin suivent la foulée */
export function poser(G, v, dt) {
  const u = G.userData, O = u.O; u.f += dt * (2.2 + v * 1.45); u.a += (min(1, v / 7) - u.a) * min(1, dt * 9 + (dt ? 0 : 1)); const a = u.a, f = u.f, r = (1 - a) * sin(f * .8 + u.h) * .02;
  for (const s of [0, 1]) {
    const q = f + s * PI, t = sin(q), c = cos(q);
    O[CU[s]].rotation.set(t * .92 * a - .2 * a - .04, 0, (s ? -1 : 1) * mel(.07, .015, a)); O[TI[s]].rotation.x = a * (.22 + max(0, -c) * 1.65) + .07; O[PI_[s]].rotation.x = a * (max(0, t) * .55 - .12) - .03;
    O[BR[s]].rotation.set(-t * .85 * a + .1 * a, 0, (s ? -1 : 1) * mel(.1, .16, a)); O[AB[s]].rotation.set(-1.45 * a - .22 - max(0, t) * .25 * a, 0, 0);
  }
  O[BASSIN].position.y = .95 - .035 * a + abs(cos(f)) * .05 * a - .008; O[BASSIN].rotation.set(0, -sin(f) * .12 * a, 0);
  O[TORSE].rotation.set(.2 * a + .03 + r, sin(f) * .24 * a, 0); O[TETE].rotation.set(-.14 * a - r, -sin(f) * .12 * a, 0);
}
/* Frappe : d = temps par rapport au contact ; jambe 0 gauche, 1 droite ; force 0 à 1 */
export function frapper(G, d, jambe, force = 1) {
  if (d < -.34 || d > .42) return; const O = G.userData.O, k = d < -.08 ? doux((d + .34) / .26) : d < .1 ? 1 : 1 - doux((d - .1) / .32), arme = d < -.08 ? 1 : 1 - doux((d + .08) / .12), suite = doux((d + .06) / .16), s = jambe ? -1 : 1;
  const m = (o, x, y = 0, z = 0) => { o.rotation.x = mel(o.rotation.x, x, k); o.rotation.y = mel(o.rotation.y, y, k); o.rotation.z = mel(o.rotation.z, z, k); };
  m(O[CU[jambe]], (.78 * arme - (.35 + .75 * suite) * (1 - arme)) * mel(.55, 1, force), 0, s * .12); m(O[TI[jambe]], mel(.12, 1.5, arme) * mel(.6, 1, force)); m(O[PI_[jambe]], .5);
  m(O[CU[1 - jambe]], -.12, 0, -s * .1); m(O[TI[1 - jambe]], .3); m(O[TORSE], .1 + .12 * suite, s * (arme - .5) * .7, -s * .12);
  m(O[BR[1 - jambe]], .25 - .9 * suite, 0, -s * 1.05); m(O[BR[jambe]], -.3 + .8 * suite, 0, s * .6); m(O[AB[0]], -.5); m(O[AB[1]], -.5);
}
/* Joie : bras ouverts puis poing levé */
export function feter(G, t) {
  const O = G.userData.O, k = doux(t / .4), l = .5 + .5 * sin(t * 3.2); for (const s of [0, 1]) { const S = s ? -1 : 1; O[BR[s]].rotation.set(mel(O[BR[s]].rotation.x, -.25, k), 0, S * mel(.2, 1.75 + (s ? l * .7 : 0), k)); O[AB[s]].rotation.set(mel(O[AB[s]].rotation.x, -.3 - (s ? l * .6 : 0), k), 0, 0); } O[TETE].rotation.x = -.25 * k;
}
/* Ballon dévié sans le vouloir : jambe tendue vers lui, buste en arrière, bras écartés. d = temps par rapport au contact */
export function devier(G, d, jambe) {
  if (d < -.32 || d > .5) return; const O = G.userData.O, k = d < 0 ? doux((d + .32) / .26) : 1 - doux((d - .12) / .38), s = jambe ? -1 : 1, m = (o, x, y = 0, z = 0) => { o.rotation.x = mel(o.rotation.x, x, k); o.rotation.y = mel(o.rotation.y, y, k); o.rotation.z = mel(o.rotation.z, z, k); };
  m(O[CU[jambe]], -1.02, 0, s * .22); m(O[TI[jambe]], .1); m(O[PI_[jambe]], -.35); m(O[CU[1 - jambe]], -.3, 0, -s * .12); m(O[TI[1 - jambe]], .95); m(O[PI_[1 - jambe]], -.4);
  m(O[TORSE], -.24, s * .15, s * .1); m(O[TETE], .3); for (const q of [0, 1]) { m(O[BR[q]], -.35, 0, (q ? -1 : 1) * 1.25); m(O[AB[q]], -.4); } O[BASSIN].position.y = mel(O[BASSIN].position.y, .84, k);
}
/* Déception : mains sur la tête, puis à genoux, tête basse */
export function regretter(G, t) {
  const O = G.userData.O, k = doux(t / .5), g = doux((t - 1.15) / .65), r = sin(t * 2.2) * .03;
  for (const s of [0, 1]) { const S = s ? -1 : 1; O[BR[s]].rotation.set(mel(O[BR[s]].rotation.x, mel(-2.55, -2.25, g), k), 0, mel(O[BR[s]].rotation.z, S * .5, k)); O[AB[s]].rotation.set(mel(O[AB[s]].rotation.x, -2.05, k), 0, mel(0, S * -.75, k)); O[CU[s]].rotation.set(mel(O[CU[s]].rotation.x, .02, g), 0, S * .1); O[TI[s]].rotation.x = mel(O[TI[s]].rotation.x, 1.5, g); O[PI_[s]].rotation.x = mel(O[PI_[s]].rotation.x, .9, g); }
  O[BASSIN].position.y = mel(O[BASSIN].position.y, .5, g); O[TORSE].rotation.x = mel(O[TORSE].rotation.x, mel(.12, .42, g) + r, k); O[TETE].rotation.x = mel(O[TETE].rotation.x, mel(.25, .5, g), k);
}
/* Tête : le corps s'arque puis bascule */
export function teter(G, d) { if (abs(d) > .4) return; const O = G.userData.O, k = doux(1 - abs(d) / .4), a = d < 0 ? -.3 : .35; O[TORSE].rotation.x = mel(O[TORSE].rotation.x, a, k); O[TETE].rotation.x = mel(O[TETE].rotation.x, a * .9, k); for (const s of [0, 1]) { O[BR[s]].rotation.z = mel(O[BR[s]].rotation.z, (s ? -1 : 1) * .9, k); O[TI[s]].rotation.x = mel(O[TI[s]].rotation.x, .9, k); } }
/* Gardien : c = côté du plongeon dans son repère (1 gauche, -1 droite), g = 0 à 1 */
export function plonger(G, g, c) {
  const O = G.userData.O; poser(G, 0, 0); const p = 1 - g; for (const s of [0, 1]) { const S = s ? -1 : 1; O[CU[s]].rotation.set(-.55 * p - (S === c ? .25 : -.1) * g, 0, S * mel(.24, .1, g)); O[TI[s]].rotation.x = 1 * p + (S === c ? .7 : .2) * g; O[PI_[s]].rotation.x = -.4 * p + .5 * g; O[BR[s]].rotation.set(-.7 * p - .3 * g, 0, S * mel(.55, S === c ? 2.75 : 2.5, g)); O[AB[s]].rotation.set(-.9 * p - .12, 0, 0); }
  O[BASSIN].position.y = .95 - .12 * p; O[TORSE].rotation.set(.35 * p, 0, 0); O[TETE].rotation.set(-.25 * p, 0, 0);
}
/* Touche : les deux mains au-dessus de la tête */
export function lancer(G, d) { if (d < -.5 || d > .35) return; const O = G.userData.O, k = d < 0 ? doux((d + .5) / .3) : 1 - doux(d / .35); for (const s of [0, 1]) { O[BR[s]].rotation.set(mel(O[BR[s]].rotation.x, d < -.05 ? -2.9 : -2.1, k), 0, 0); O[AB[s]].rotation.x = mel(O[AB[s]].rotation.x, d < -.05 ? -1 : -.2, k); } }
