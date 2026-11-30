// AD Ação — service worker. Guarda apenas a casca do app (HTML, CSS, JS e ícones).
// Dados e anexos nunca passam pelo cache: vêm sempre do Supabase, com login.
const VERSION='ad-acao-shell-202611301342';
const BASE=new URL('./',self.location).pathname;
const SHELL=['','app.js','style.css','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','fonts/barlow-latin-400-normal.woff2','fonts/barlow-latin-500-normal.woff2','fonts/barlow-latin-600-normal.woff2','fonts/barlow-latin-700-normal.woff2','fonts/barlow-semi-condensed-latin-600-normal.woff2','fonts/barlow-semi-condensed-latin-700-normal.woff2'].map(p=>BASE+p);
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const req=e.request,url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==self.location.origin||!SHELL.includes(url.pathname))return;
  e.respondWith(fetch(req).then(r=>{if(r.ok&&!url.search){const copy=r.clone();caches.open(VERSION).then(c=>c.put(req,copy));}return r;}).catch(()=>caches.match(req,{ignoreSearch:true})));
});
