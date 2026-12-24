import { chromium } from 'playwright-core'; import http from 'http'; import fs from 'fs'; import path from 'path';
const root=path.resolve(import.meta.dirname,'..'), mt={'.js':'text/javascript','.css':'text/css','.html':'text/html','.png':'image/png'};
const s=http.createServer((q,r)=>{const f=path.join(root,q.url.split(/[?#]/)[0]==='/'?'index.html':q.url.split(/[?#]/)[0]);try{const b=fs.readFileSync(f);r.setHeader('content-type',mt[path.extname(f)]||'');r.end(b)}catch{r.statusCode=404;r.end()}}).listen(8123);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']});
const steps=JSON.parse(fs.readFileSync(process.argv[2])); 
for(const S of steps){const p=await b.newPage({viewport:S.vp||{width:390,height:844},deviceScaleFactor:1,colorScheme:S.nuit?'dark':'light'});
p.on('pageerror',e=>console.log('ERR',S.n,e.stack?.slice(0,400)));p.on('console',m=>m.type()==='error'&&!/ERR_|Failed to load/.test(m.text())&&console.log('CONS',m.text().slice(0,300)));
await p.route('**/*',r=>{const u=r.request().url();if(u.includes('127.0.0.1'))return r.continue();const m=u.match(/three@0.180.0\/(.*)/);if(m)return r.fulfill({path:path.resolve(import.meta.dirname,'node_modules/three')+'/'+m[1],contentType:'text/javascript'});if(/fonts\.g/.test(u)&&fs.existsSync('/home/claude/t/font.css')){if(u.includes('css2'))return r.fulfill({path:'/home/claude/t/font.css',contentType:'text/css'});return r.fulfill({path:'/home/claude/t/fonts/'+u.split('/').pop(),contentType:'font/woff2',headers:{'access-control-allow-origin':'*'}})}return r.abort()});
await p.goto('http://127.0.0.1:8123/index.html#test');await p.waitForFunction(()=>window.novanta,{timeout:30000});await p.evaluate(()=>novanta.monde._test.stop());await p.waitForTimeout(700);
for(const a of S.a||[]){await p.evaluate(a);await p.waitForTimeout(900)}
await p.evaluate(([n,dt])=>novanta.monde._test.pas(n,dt),[S.pas||60,S.dt||1/30]);if(S.apres)await p.evaluate(S.apres);await p.waitForTimeout(100);
await p.screenshot({path:`${S.n}.png`});if(S.eval)console.log(S.n,await p.evaluate(S.eval));await p.close()}
await b.close();s.close();
