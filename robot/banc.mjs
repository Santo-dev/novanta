import fs from 'fs'; import { LIGUES, EUROPE, moisDe, calendrier, completerHistoire } from './histoire.mjs';
const S = {}, M = moisDe(new Date('2026-07-15'), new Date()); let C = []; for (const l of [...LIGUES, ...EUROPE]) try { C.push(...await calendrier(l, M)); } catch (e) { console.log(l, e.message); }
console.log(C.length, await completerHistoire(S, C)); fs.writeFileSync(process.argv[2], JSON.stringify(S));
