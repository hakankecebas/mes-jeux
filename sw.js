const C='mes-jeux-v41';
const FILES=['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'undercover.html', 'insider.html', 'loup-garou.html', 'sablier.html', 'mots.js', 'gribouille.html', 'ballons.html', 'pareil.html', 'memory.html', 'sudoku.html', 'taupe.html', 'takuzu.html', 'crayon.html', 'planck.min.js', 'filou.html', 'tete-chercheuse.html', 'lumen/tokens.css', 'lumen/bundle.css', 'lumen/shell.css', 'lumen/lumen.js', 'lumen/fonts/Roboto.ttf'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
