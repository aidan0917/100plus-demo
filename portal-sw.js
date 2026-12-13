self.addEventListener("install",event=>event.waitUntil(self.skipWaiting()));
self.addEventListener("activate",event=>event.waitUntil(self.clients.claim()));
self.addEventListener("fetch",event=>{
 const req=event.request;
 if(req.mode!=="navigate"||req.method!=="GET"||!req.url.startsWith(self.registration.scope))return;
 event.respondWith(fetch(req).catch(()=>new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>100PLUS Portal</title><body style="font:16px/1.6 system-ui;text-align:center;background:#f4f7fb;color:#10294d;margin:25vh auto"><h2>100PLUS Portal</h2><p>请检查网络连接<br>You’re offline. Please reconnect.</p><button style="font:inherit;color:white;background:#1654cf;border:0;border-radius:12px;padding:10px 28px" onclick="location.reload()">重试 · Retry</button>',{headers:{"Content-Type":"text/html;charset=utf-8","Cache-Control":"no-store"}})));
});
