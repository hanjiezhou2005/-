const prefix='mayuan-offline-', version=prefix+'276415ad61249d7d'
const files=['./','index.html','share/','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png']
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(files.map(f=>new Request(f,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
 await clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 url.search=''
 if(event.request.method==='GET'&&files.some(f=>new URL(f,self.location).href===url.href)){
  event.respondWith(caches.open(version).then(async cache=>await cache.match(url.href)||fetch(event.request)))
 }
})
