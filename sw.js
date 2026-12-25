// Lưu game vào máy để chơi offline. Có mạng thì luôn lấy bản mới nhất, mất mạng thì dùng bản đã lưu.
const C='vfootball';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(r,{ignoreSearch:true});
const net=fetch(r).then(async res=>{if(res.ok&&res.status===200)await c.put(r,res.clone());return res});
if(!old)return net.catch(async()=>(r.mode==='navigate'&&(await c.match('./index.html')||await c.match('./')))||Response.error());
// mạng yếu quá 5 giây thì mở bản đã lưu
return Promise.race([net.then(res=>res.ok?res:old),new Promise(ok=>setTimeout(ok,5000,old))]).catch(()=>old)})())});
