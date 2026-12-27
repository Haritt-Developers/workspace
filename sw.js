/* Team Workspace app worker. Made by tools/add-team-sw.js on every publish: do not edit the copy on the site.
   It keeps ONLY the app itself (page frame, scripts, styles, fonts, icons). Never kept: sign-in, tokens, leads, clients, projects, messages, money, or anything from another address. */
const VER = "3272cd51a6", CORE = ["/_next/static/chunks/1lad86kc3v2ar.css","/_next/static/chunks/375ew831cmsq8.css","/_next/static/chunks/192876sa1vlzg.css","/_next/static/chunks/10i9gok_oggxy.css","/_next/static/chunks/171a6r8vb0yyy.css","/_next/static/chunks/0zwuc3g29lu3m.css","/_next/static/chunks/3b2e2hlmp0878.js","/_next/static/chunks/12888yjdwpzuo.js","/_next/static/chunks/15mke504d9k4d.js","/_next/static/chunks/3xqkqqn90049a.js","/_next/static/chunks/turbopack-2lihmh2pdnr2x.js","/_next/static/chunks/12zzghlqdi8c5.js","/_next/static/chunks/14bz50tqumpme.js","/_next/static/chunks/3zavgquz9ys1u.js","/_next/static/chunks/1wj_q9_n5v4f7.js","/_next/static/chunks/0e6l123at6-f-.js","/_next/static/chunks/01jpd_qrpd_y9.js","/_next/static/chunks/23b_ot1bmqrni.js","/_next/static/chunks/1ownthw8l_1g8.js","/_next/static/chunks/0tpf1wkzn35kr.js","/_next/static/chunks/1lmckgvxl8m3a.js","/_next/static/chunks/0o_slqnei2m00.js","/_next/static/chunks/0ms96svvjerti.js","/_next/static/chunks/08y0ukk_9sjas.js","/_next/static/chunks/32xsofyerymv7.js","/_next/static/chunks/0cz1d0mv5g_q7.js","/offline.html","/manifest.webmanifest","/fonts/w/instrument-sans.woff2","/fonts/w/sora.woff2","/app/logo-128.png","/hid-flame.png","/apple-touch-icon.png","/app/desk.webp"], REST = ["/fonts/w/inter-inr.woff2","/fonts/w/inter.woff2","/fonts/w/ibm-plex-mono-400.woff2","/ai-flame.png","/logo-3d.png","/favicon.png","/logo.png","/app/icon-192.png","/app/desk-dark.webp"];
const NAME = "tw-" + VER, HERE = self.location.origin;
const STATIC = /^\/(_next\/static|fonts|app)\/|^\/(logo|logo-3d|ai-flame|hid-flame|favicon|apple-touch-icon)\.png$/;

const PAGE = "/admin/"; // the one page that is the app. Every other address on this site always comes from the internet

const keep = async (cache, path) => { const r = await fetch(path, { cache: "no-cache", credentials: "same-origin" }); if (!r.ok || r.redirected) throw new Error(path + " " + r.status); await cache.put(path, r); };
const has = async path => (await (await caches.open(NAME)).match(path, { ignoreVary: true })) || caches.match(path, { ignoreVary: true }); // this version first: a logo keeps its file name when it changes

self.addEventListener("install", e => e.waitUntil((async () => {
  const c = await caches.open(NAME);
  // the page and its scripts must be from the same publish: the host can serve an old page for some minutes
  const r = await fetch(PAGE + "?__v=" + VER, { cache: "no-store" }), h = r.ok ? await r.clone().text() : "";
  if (!h || CORE.some(p => /\/_next\/static\/.*\.js$/.test(p) && !h.includes(p))) { await caches.delete(NAME); throw new Error("the new page is not out yet"); }
  await c.put(PAGE, new Response(h, { headers: { "Content-Type": "text/html; charset=utf-8" } }));
  await Promise.all(CORE.map(async p => { const old = /\/_next\/static\//.test(p) && await has(p); return old ? c.put(p, old) : keep(c, p); }));
})()));

self.addEventListener("activate", e => e.waitUntil((async () => {
  const mine = (await caches.keys()).filter(k => k.startsWith("tw-")), old = mine.filter(k => k !== NAME);
  await Promise.all(old.slice(0, -1).map(k => caches.delete(k))); // the last one stays for a window that is still open on it
  await self.clients.claim();
})()));

async function rest(urls) { // what the open app has loaded besides the first screen, so it also opens without internet
  const c = await caches.open(NAME), l = [...REST, ...(Array.isArray(urls) ? urls : []).filter(p => typeof p === "string" && /^\/_next\/static\/[\w.~\-/]+$/.test(p)).slice(0, 60)];
  for (const p of l) { try { if (!(await c.match(p))) { const old = await has(p); if (old) await c.put(p, old); else await keep(c, p); } } catch { /* next time */ } }
}
self.addEventListener("message", e => { const t = e.data && e.data.type; if (t === "activate") self.skipWaiting(); else if (t === "rest") e.waitUntil(rest(e.data.urls)); });

self.addEventListener("fetch", e => {
  const q = e.request; if (q.method !== "GET") return;
  const u = new URL(q.url); if (u.origin !== HERE || q.headers.has("range")) return;
  if (q.mode === "navigate") {
    if (u.pathname === PAGE && !u.searchParams.has("__v")) { e.respondWith((async () => { const c = await caches.open(NAME); return (await c.match(PAGE)) || fetch(q).catch(async () => (await caches.match("/offline.html")) || Response.error()); })()); return; }
    e.respondWith(fetch(q).catch(async () => (await caches.match("/offline.html")) || Response.error())); return;
  }
  if (STATIC.test(u.pathname)) e.respondWith((async () => {
    const hit = await has(u.pathname); if (hit) return hit;
    const r = await fetch(q); if (r.status === 404) self.registration.update().catch(() => null); // a newer version has replaced this file: get it now
    if (r.ok && r.status === 200 && r.type === "basic" && u.pathname.startsWith("/_next/static/")) { const copy = r.clone(); e.waitUntil(caches.open(NAME).then(c => c.put(u.pathname, copy)).catch(() => null)); }
    return r;
  })());
});
