/* Grands championnats d'Europe, ajoutés le 29 décembre 2026. Une ligne par club, dans l'ordre du classement ESPN relevé ce jour-là
   (remplacé par le direct dès que la page joint ESPN) :
   id | nom | matchs joués | victoires | nuls | défaites | buts pour | buts contre | points | zone ESPN | maillot
   Maillot, couleurs traditionnelles du club (pas les modèles 2026-27 exacts) : fond, couleur 2, motif + nombre, manches, col, couleur du col, poignet, numéro. Vide = fond.
   Motifs de kits.js, plus c (cerceaux) et e (écharpe). */
{ const EUROPE = {
'eng.1': `
359|Arsenal|17|11|5|1|29|15|38|Champions League|d9142b,ffffff,u,ffffff,rond,ffffff,d9142b,ffffff
382|Manchester City|17|10|4|3|34|22|34|Champions League|7ab8e6,ffffff,u,,rond,ffffff,ffffff,ffffff
331|Brighton|17|10|3|4|36|11|33|Champions League|1f5fc4,ffffff,r7,,rond,ffffff,ffffff,ffffff
364|Liverpool|17|8|6|3|24|17|30|Champions League|c4122e,ffffff,u,,rond,ffffff,ffffff,ffffff
362|Aston Villa|17|7|7|3|31|23|28|Europa League|7a1f3d,9cc7ea,u,9cc7ea,rond,9cc7ea,7a1f3d,ffffff
357|Leeds|17|7|6|4|22|14|27||f8f8f8,1d428a,u,,polo,1d428a,1d428a,1d428a
337|Brentford|17|6|8|3|29|17|26||d81e2c,ffffff,r7,,rond,17181b,17181b,17181b
363|Chelsea|17|8|2|7|33|30|26||1546b8,ffffff,u,,polo,ffffff,ffffff,ffffff
306|Hull City|17|6|7|4|23|17|25||f09a24,16171a,r7,,v,16171a,16171a,ffffff
361|Newcastle|17|7|4|6|26|23|25||f8f8f8,17181b,r7,17181b,rond,17181b,ffffff,17181b
367|Tottenham|17|6|5|6|18|17|23||f8f8f8,14204a,u,,rond,14204a,14204a,14204a
349|Bournemouth|17|6|5|6|22|23|23||c8202f,16171a,r7,,rond,16171a,16171a,ffffff
393|Nottingham Forest|17|4|6|7|17|23|18||d4182c,ffffff,u,,polo,ffffff,ffffff,ffffff
368|Everton|17|4|6|7|18|25|18||1b48ad,ffffff,u,,rond,ffffff,ffffff,ffffff
366|Sunderland|17|4|5|8|16|25|17||d8202e,ffffff,r7,,rond,17181b,17181b,17181b
388|Coventry|17|5|1|11|18|37|16||86c5ea,14264f,u,,polo,14264f,14264f,14264f
360|Manchester United|17|3|5|9|23|35|14||cf1a2b,16171a,u,,v,16171a,16171a,ffffff
370|Fulham|17|2|7|8|15|27|13|Relegation|f8f8f8,16171a,u,,rond,16171a,16171a,16171a
384|Crystal Palace|17|3|4|10|23|39|13|Relegation|1d4fb3,c8202f,r5,,rond,c8202f,c8202f,ffffff
373|Ipswich|17|3|4|10|18|35|13|Relegation|2350b8,ffffff,u,,v,ffffff,ffffff,ffffff`,
'esp.1': `
83|FC Barcelone|18|17|0|1|71|18|51|Champions League|1c3f94,a0183a,r7,1c3f94,rond,a0183a,a0183a,f2c230
86|Real Madrid|18|14|1|3|47|14|43|Champions League|fbfbfb,1b2140,u,,rond,1b2140,c9a452,1b2140
1068|Atlético Madrid|18|12|2|4|39|22|38|Champions League|d0202e,ffffff,r9,,rond,1b2f6c,1b2f6c,1b2f6c
244|Betis|17|9|4|4|29|25|31|Champions League|1a8f4c,ffffff,r9,,rond,1a8f4c,ffffff,17181b
243|Séville|17|8|5|4|32|23|29|Champions League|f8f8f8,d0202e,u,,rond,d0202e,d0202e,d0202e
93|Athletic Bilbao|17|7|6|4|28|18|27|Europa League|d8202c,ffffff,r9,,rond,17181b,17181b,17181b
102|Villarreal|17|8|3|6|29|21|27|Conference League qualifying|f7dc2e,1c3f7a,u,,rond,1c3f7a,1c3f7a,1c3f7a
89|Real Sociedad|18|8|1|9|28|37|25||1f5db5,ffffff,r7,,rond,ffffff,ffffff,17181b
96|Alavés|17|6|6|5|27|24|24||1c58b5,ffffff,r7,,rond,1c58b5,ffffff,17181b
88|Espanyol|17|5|6|6|19|17|21|Europa League|1f72c4,ffffff,r9,,polo,1f72c4,ffffff,17181b
101|Rayo Vallecano|17|6|3|8|21|32|21||f8f8f8,d8202c,e,,rond,d8202c,d8202c,17181b
87|Racing Santander|17|6|3|8|25|40|21||f8f8f8,1a7a48,u,,polo,1a7a48,1a7a48,1a7a48
90|La Corogne|17|4|7|6|20|27|19||1f5db5,ffffff,r7,,rond,ffffff,ffffff,17181b
97|Osasuna|17|5|4|8|17|32|19||c01e2e,1b2547,u,,rond,1b2547,1b2547,ffffff
94|Valence|17|4|5|8|15|25|17||f8f8f8,17181b,u,,rond,17181b,17181b,17181b
2922|Getafe|17|4|4|9|9|26|16||1d4fa8,ffffff,u,,rond,ffffff,1d4fa8,ffffff
85|Celta Vigo|17|2|8|7|14|21|14||93c6ea,c8202f,u,,rond,ffffff,c8202f,ffffff
1538|Levante|17|2|7|8|22|31|13|Relegation|1c3f94,a81c34,r5,,rond,a81c34,a81c34,ffffff
3751|Elche|17|2|6|9|17|28|12|Relegation|f8f8f8,1b7a45,b,,rond,1b7a45,1b7a45,1b7a45
99|Málaga|17|0|5|12|15|43|5|Relegation|7fbde8,ffffff,r7,,rond,ffffff,ffffff,14264f`,
'ger.1': `
131|Leverkusen|14|10|1|3|36|20|31|Champions League|c8181e,17181b,u,,rond,17181b,17181b,ffffff
126|Fribourg|14|9|3|2|30|15|30|Champions League|c8181e,ffffff,u,,rond,ffffff,17181b,ffffff
124|Dortmund|14|9|3|2|23|13|30|Champions League|fbdc1a,17181b,u,,rond,17181b,17181b,17181b
132|Bayern Munich|14|8|5|1|34|13|29|Champions League|d4142a,ffffff,u,,rond,ffffff,ffffff,ffffff
11420|RB Leipzig|14|8|1|5|38|23|25|Europa League|f8f8f8,d4142a,u,,rond,d4142a,d4142a,d4142a
3841|Augsbourg|14|6|3|5|34|27|21|Europa League|f8f8f8,b83232,u,,rond,1c7a48,b83232,b83232
10388|Elversberg|14|6|2|6|27|28|20|Conference League qualifying|f8f8f8,17181b,u,,polo,17181b,17181b,17181b
125|Francfort|14|5|5|4|23|29|20||17181b,d4142a,u,,rond,d4142a,d4142a,ffffff
7911|Hoffenheim|14|6|1|7|25|25|19||1c62b5,ffffff,u,,rond,ffffff,ffffff,ffffff
137|Werder Brême|14|5|4|5|25|25|19||1d9053,ffffff,u,,rond,ffffff,ffffff,ffffff
122|Cologne|14|4|5|5|22|20|17||f8f8f8,d4142a,u,,rond,d4142a,d4142a,d4142a
2950|Mayence|14|5|2|7|27|30|17||c8202f,ffffff,u,,polo,ffffff,ffffff,ffffff
134|Stuttgart|14|5|2|7|22|25|17||f8f8f8,d4142a,b,,rond,d4142a,d4142a,17181b
127|Hambourg|14|5|2|7|14|29|17||f8f8f8,1c4ea0,u,,rond,1c4ea0,17181b,1c4ea0
3307|Paderborn|14|3|4|7|19|24|13||1c4ea0,17181b,u,,rond,17181b,17181b,ffffff
133|Schalke 04|14|3|4|7|11|22|13|Relegation playoff|1c4ea0,ffffff,u,,polo,ffffff,ffffff,ffffff
598|Union Berlin|14|1|4|9|12|37|7|Relegation|d4142a,ffffff,u,,polo,ffffff,f5cf2e,ffffff
268|Mönchengladbach|14|1|3|10|19|36|6|Relegation|f8f8f8,1c8a4a,u,,rond,17181b,1c8a4a,17181b`,
'fra.1': `
160|Paris SG|14|11|2|1|31|12|35|Champions League|14264f,d4142a,m,,rond,ffffff,d4142a,ffffff
176|Marseille|14|9|0|5|29|18|27|Champions League|f8f8f8,2faee0,u,,rond,2faee0,2faee0,2faee0
6851|Paris FC|14|7|3|4|21|13|24|Champions League|14264f,7fbde8,u,,rond,7fbde8,7fbde8,ffffff
167|Lyon|14|7|2|5|20|15|23|Champions League qualifying|f8f8f8,1c3f94,u,,rond,1c3f94,c8202f,1c3f94
174|Monaco|14|6|5|3|21|18|23|Europa League|d4142a,f8f8f8,d,,rond,ffffff,ffffff,ffffff
169|Rennes|14|7|2|5|32|30|23|Europa League|c8202f,17181b,u,17181b,rond,17181b,c8202f,ffffff
166|Lille|14|6|4|4|16|13|22|Conference League qualifying|c8202f,1b2547,u,,rond,1b2547,1b2547,ffffff
273|Lorient|14|6|4|4|14|11|22||ef7a22,17181b,u,,rond,17181b,17181b,17181b
6997|Brest|14|6|3|5|23|17|21||d4142a,ffffff,u,,rond,ffffff,ffffff,ffffff
175|Lens|14|6|2|6|25|20|20||d4142a,f5c52a,r5,,rond,17181b,17181b,17181b
2502|Nice|14|6|2|6|22|19|20||c8202f,17181b,r7,17181b,rond,17181b,c8202f,ffffff
179|Toulouse|14|4|6|4|20|20|18||5b3a91,ffffff,u,,rond,ffffff,ffffff,ffffff
2697|Le Mans|14|3|6|5|17|24|15||c8202f,f2c230,u,,rond,f2c230,f2c230,f2c230
170|Troyes|14|4|2|8|13|24|14||1f62c4,ffffff,u,,rond,ffffff,ffffff,ffffff
180|Strasbourg|14|4|1|9|21|27|13||2a7fd4,ffffff,u,,polo,ffffff,ffffff,ffffff
172|Auxerre|14|3|4|7|16|29|13|Relegation playoff|f8f8f8,1c5fb5,u,,rond,1c5fb5,1c5fb5,1c5fb5
7868|Angers|14|3|2|9|13|30|11|Relegation|17181b,f8f8f8,r7,,rond,17181b,f8f8f8,ffffff
3236|Le Havre|14|2|2|10|14|28|8|Relegation|8fc6ea,14264f,u,,rond,14264f,14264f,14264f`,
'por.1': `
437|FC Porto|15|14|1|0|38|12|43|Champions League|1c4ea0,ffffff,r5,,rond,1c4ea0,ffffff,ffffff
1929|Benfica|15|13|1|1|46|14|40|Champions League qualifying|d4142a,ffffff,u,,polo,ffffff,ffffff,ffffff
2250|Sporting CP|15|10|3|2|34|16|33|Europa League qualifying|12834a,ffffff,c7,,rond,12834a,12834a,17181b
12215|Santa Clara|16|8|5|3|25|13|29|Conference League qualifying|d4142a,ffffff,u,,rond,ffffff,ffffff,ffffff
2994|Braga|16|8|3|5|24|19|27||c8202f,ffffff,u,ffffff,rond,ffffff,c8202f,ffffff
3699|Gil Vicente|15|7|3|5|15|14|24||c8202f,1c4ea0,u,,rond,1c4ea0,1c4ea0,ffffff
15784|Arouca|15|6|5|4|17|13|23||f5cf2e,1c3f8a,u,,rond,1c3f8a,1c3f8a,1c3f8a
21607|Académico Viseu|15|6|3|6|20|22|21||17181b,ffffff,u,,rond,ffffff,ffffff,ffffff
21613|Alverca|15|5|3|7|21|21|18||c8202f,1c4ea0,u,,rond,1c4ea0,1c4ea0,ffffff
12698|Famalicão|15|4|5|6|23|25|17||f8f8f8,1c4ea0,u,,rond,1c4ea0,1c4ea0,1c4ea0
3472|Nacional|15|5|2|8|15|25|17||17181b,f8f8f8,r7,,rond,17181b,f8f8f8,ffffff
3696|Moreirense|15|4|4|7|18|27|16||1a7a48,ffffff,u,,rond,ffffff,ffffff,ffffff
5309|Vitória Guimarães|15|3|6|6|15|15|15||f8f8f8,17181b,u,,rond,17181b,17181b,17181b
21610|Estrela Amadora|16|3|6|7|22|31|15||c8202f,1a7a48,r5w,,rond,ffffff,ffffff,ffffff
3822|Rio Ave|15|3|3|9|15|32|12||1a8f4c,ffffff,r7,,rond,1a8f4c,ffffff,17181b
21581|Casa Pia|15|2|5|8|10|25|11|Relegation playoff|17181b,ffffff,u,,polo,ffffff,ffffff,ffffff
552|Marítimo|15|2|3|10|14|31|9|Relegation|1a7a48,c8202f,r7,,rond,c8202f,c8202f,ffffff
12216|Estoril|14|1|3|10|9|26|6|Relegation|f7dc2e,1c4ea0,u,,rond,1c4ea0,1c4ea0,1c4ea0`,
'ned.1': `
148|PSV|17|13|2|2|55|18|41|Champions League|d4142a,ffffff,r7,,rond,ffffff,ffffff,17181b
139|Ajax|17|10|6|1|42|17|36|Champions League|f8f8f8,d4142a,m,,rond,d4142a,f8f8f8,17181b
146|Heerenveen|17|10|4|3|34|19|34|Champions League qualifying|1c58b5,ffffff,r7,,rond,ffffff,ffffff,c8202f
152|Twente|16|10|3|3|39|17|33|Europa League qualifying|d4142a,ffffff,u,,rond,ffffff,ffffff,ffffff
140|AZ Alkmaar|17|9|3|5|34|22|30|Conference League qualifying|d4142a,ffffff,u,ffffff,rond,ffffff,d4142a,ffffff
142|Feyenoord|17|7|5|5|45|32|26||d4142a,ffffff,h,ffffff/d4142a,rond,17181b,17181b,17181b
143|Fortuna Sittard|17|6|6|5|23|25|24|Europa League|f5cf2e,1a8f4c,u,,rond,1a8f4c,1a8f4c,1a8f4c
147|NEC Nimègue|17|6|5|6|28|26|23||c8202f,17181b,u,,rond,17181b,1a7a48,ffffff
145|Groningue|17|6|5|6|40|39|23||f8f8f8,1a8f4c,m,,rond,1a8f4c,f8f8f8,17181b
3706|Go Ahead Eagles|17|5|6|6|27|37|21||d4142a,f5cf2e,r7,,rond,d4142a,f5cf2e,17181b
2566|Excelsior|16|6|2|8|23|34|20||17181b,d4142a,r5,,rond,17181b,d4142a,ffffff
3736|Cambuur|17|5|4|8|33|37|19||f5cf2e,1c4ea0,u,,rond,1c4ea0,1c4ea0,1c4ea0
153|Utrecht|17|5|4|8|28|44|19||c8202f,ffffff,u,,polo,ffffff,ffffff,ffffff
2565|PEC Zwolle|17|4|5|8|17|29|17||1c58b5,ffffff,u,ffffff,rond,ffffff,1c58b5,ffffff
151|Sparta Rotterdam|16|4|4|8|26|40|16||d4142a,ffffff,r7,,rond,17181b,17181b,17181b
3735|Telstar|17|3|5|9|23|34|14|Relegation playoffs|f8f8f8,1c4ea0,u,,rond,17181b,17181b,17181b
2726|ADO La Haye|16|2|4|10|19|35|10|Relegation|1a8f4c,f5cf2e,r5,,rond,f5cf2e,f5cf2e,17181b
156|Willem II|17|1|5|11|14|45|8|Relegation|d4142a,1c3f8a,r7w,,rond,1c3f8a,1c3f8a,ffffff`,
'fra.2': `
178|Saint-Étienne|15|10|3|2|29|14|33|Promotion|1a8f4c,ffffff,u,,polo,ffffff,ffffff,ffffff
3267|Nancy|15|9|3|3|19|10|30|Promotion|f8f8f8,c8202f,u,,rond,c8202f,c8202f,c8202f
3243|Reims|15|7|6|2|27|17|27|Promotion playoffs|c8202f,ffffff,u,ffffff,polo,ffffff,c8202f,ffffff
274|Montpellier|14|7|4|3|19|11|25|Promotion playoffs|14264f,ef7a22,u,,rond,ef7a22,ef7a22,ffffff
7732|Dunkerque|15|7|3|5|27|23|24|Promotion playoffs|1c62b5,ffffff,u,,rond,ffffff,ffffff,ffffff
177|Metz|15|6|5|4|26|22|23||7a1f33,ffffff,u,,rond,ffffff,ffffff,ffffff
11884|Red Star|15|7|2|6|19|21|23||1a7a48,ffffff,u,,polo,ffffff,ffffff,ffffff
3170|Dijon|15|6|4|5|22|20|22||c8202f,ffffff,u,,rond,ffffff,ffffff,ffffff
10678|Pau|15|6|3|6|23|22|21||f5cf2e,1b2f6c,u,,rond,1b2f6c,1b2f6c,1b2f6c
18066|Annecy|15|6|3|6|23|25|21||c8202f,ffffff,u,,rond,ffffff,ffffff,ffffff
7869|Boulogne|15|4|7|4|18|15|19||c8202f,17181b,r5,,rond,17181b,17181b,ffffff
165|Nantes|15|4|5|6|18|21|17||f7dc1e,1a8f4c,u,,rond,1a8f4c,1a8f4c,1a8f4c
171|Guingamp|15|5|2|8|19|23|17||c8202f,17181b,u,,rond,17181b,17181b,ffffff
7719|Rodez|15|5|1|9|22|28|16||a3202f,eab72f,u,,rond,eab72f,eab72f,eab72f
3266|Laval|15|3|4|8|20|30|13||ef7a22,17181b,u,,rond,17181b,17181b,17181b
272|Sochaux|14|2|6|6|10|18|12|Relegation playoffs|f5cf2e,1b3f8a,u,,rond,1b3f8a,1b3f8a,1b3f8a
3171|Clermont|15|1|9|5|14|23|12|Relegation|a3202f,1c4ea0,u,,rond,1c4ea0,1c4ea0,ffffff
6994|Grenoble|15|3|2|10|14|26|11|Relegation|1c58b5,ffffff,u,,rond,ffffff,ffffff,ffffff` };
  for (const [l, t] of Object.entries(EUROPE)) {
    TEAMS[l] = {}; const T = [];
    for (const x of t.trim().split('\n')) {
      const c = x.split('|'), id = c[0], [a, b, m, s, col, cc, p, num] = c[10].split(',');
      TEAMS[l][id] = c[1]; T.push([id, ...c.slice(2, 10)].join('|'));
      const n = +m.replace(/\D/g, '') || undefined;
      KITS[id] = { a, b, m: m[0], n, s: s.includes('/') ? s.split('/') : s || a, c: [col, cc], p, num, ...(m.endsWith('w') && { l: 'ffffff' }) };
      MAILLOTS[id] = [a, b, 'rmh'.includes(m[0]) ? m[0] : 'u', num].join(',');
    }
    CLASSEMENTS[l] = T.join('\n');
  }
  const e = n => ['500', '500-dark'].map(d => `https://a.espncdn.com/i/leaguelogos/soccer/${d}/${n}.png`);
  Object.assign(LOGOS_COMP, { 'eng.1': e(23), 'esp.1': e(15), 'ger.1': e(10), 'fra.1': e(9), 'por.1': e(14), 'ned.1': e(11), 'fra.2': e(96) }); }
