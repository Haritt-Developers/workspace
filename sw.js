/* Team Workspace app worker. Made by tools/add-team-sw.js on every publish: do not edit the copy on the site.
   It keeps ONLY the app itself (page frame, scripts, styles, fonts, icons). Never kept: sign-in, tokens, leads, clients, projects, messages, money, or anything from another address. */
const VER = "c6b77cebf1", CORE = ["/_next/static/chunks/1lad86kc3v2ar.css","/_next/static/chunks/2c_oka9npb3g1.css","/_next/static/chunks/16la78n3s61_5.css","/_next/static/chunks/11mwfgqsmr8ju.css","/_next/static/chunks/10i9gok_oggxy.css","/_next/static/chunks/171a6r8vb0yyy.css","/_next/static/chunks/10m9arofqqovd.css","/_next/static/chunks/3b2e2hlmp0878.js","/_next/static/chunks/12888yjdwpzuo.js","/_next/static/chunks/15mke504d9k4d.js","/_next/static/chunks/3xqkqqn90049a.js","/_next/static/chunks/turbopack-2lihmh2pdnr2x.js","/_next/static/chunks/12zzghlqdi8c5.js","/_next/static/chunks/40e3x7afy_v8f.js","/_next/static/chunks/1wj_q9_n5v4f7.js","/_next/static/chunks/3xemmg_bf9pnt.js","/_next/static/chunks/0e6l123at6-f-.js","/_next/static/chunks/1--pacpkt5zcb.js","/_next/static/chunks/2bxc24k3nxijd.js","/_next/static/chunks/1jhqu4wepgq5w.js","/_next/static/chunks/1wcj5ccbgx3bt.js","/_next/static/chunks/21rwoe3hz1zy7.js","/_next/static/chunks/1ptuf69cd0izb.js","/_next/static/chunks/200ncl118xdmu.js","/_next/static/chunks/0tpf1wkzn35kr.js","/_next/static/chunks/1lmckgvxl8m3a.js","/_next/static/chunks/3xp8wji4mfhdv.js","/_next/static/chunks/0cz1d0mv5g_q7.js","/offline.html","/manifest.webmanifest","/fonts/w/instrument-sans.woff2","/fonts/w/sora.woff2","/app/logo-128.png","/app/logo-480.webp","/hid-flame.png","/apple-touch-icon.png","/app/gate-day.webp"], REST = ["/fonts/w/inter-inr.woff2","/fonts/w/inter.woff2","/fonts/w/ibm-plex-mono-400.woff2","/ai-flame.png","/logo-3d.png","/favicon.png","/logo.png","/app/icon-192.png","/app/gate-night.webp"];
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

const HOME = PAGE, APP = "Workspace", API = "https://portal-api.harittgroup.workers.dev", ALL = p => PAGE + "#/project/" + encodeURIComponent(p);
/* ---------- notifications (tools/sw-news.js, the same in both apps) ---------- */
const clean = (v, n) => String(v == null ? "" : v).slice(0, n);
const target = url => { try { const u = new URL(url || HOME, HERE); return u.origin === HERE ? u : new URL(HOME, HERE); } catch { return new URL(HOME, HERE); } };
const badge = n => { try { const x = self.navigator, p = n > 0 ? x.setAppBadge && x.setAppBadge(n) : x.clearAppBadge && x.clearAppBadge(); if (p && p.catch) p.catch(() => null); } catch { /* this phone has no numbers on icons */ } };
const eid = d => (d && d.k ? Number(String(d.k).split(".")[0]) || 0 : 0);
/* tells the server "it was shown" or "it was opened". The key is signed for this one person and notification; nothing else is sent */
async function told(keys, e) { let n = -1; for (const k of [...new Set(keys)].filter(Boolean).slice(-6)) { try { const r = await (await fetch(API, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ action: "news_rec", k, e }) })).json(); if (r && r.ok && typeof r.n === "number") n = r.n; } catch { /* no internet: the list in the app is still right */ } } if (n >= 0) badge(n); }

self.addEventListener("push", e => e.waitUntil((async () => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch { /* shown with the plain words below */ }
  const x = d.data || {}, ios = /iPhone|iPad|iPod/.test(self.navigator.userAgent), open = (await self.clients.matchAll({ type: "window", includeUncontrolled: true })).filter(c => c.visibilityState === "visible" && c.focused);
  if (typeof d.badge === "number" && d.data) badge(d.badge);
  const show = !(open.length && !ios && d.tag !== "test"); // the app on screen already shows it. iPhone needs one every time
  open.forEach(c => c.postMessage({ type: "news", shown: show }));
  if (!show) { await told([x.k], "show"); return; }
  let title = clean(d.title, 90) || APP, body = clean(d.body, 180) || "There is something new for you.", tag = clean(d.tag, 80) || undefined, url = target(d.url).href, ks = [clean(x.k, 200)], acts = (Array.isArray(d.acts) ? d.acts : []).slice(0, 2).map(a => ({ action: clean(a.action, 20), title: clean(a.title, 24) })), image = /^https:/.test(d.image || "") ? d.image : undefined, h = clean(x.h, 160), list = [title];
  if (x.g) try { // a full screen of one project becomes a single line
    const near = (await self.registration.getNotifications()).filter(n => n.data && n.data.g === x.g && n.tag !== tag);
    if (near.length >= 3) { near.sort((a, b) => a.timestamp - b.timestamp).forEach(n => n.close()); const all = near.flatMap(n => (n.data.list || [n.title])); list = [...all, title].slice(-8); ks = [...near.flatMap(n => n.data.ks || []), ...ks].slice(-12); const n = all.length + 1; body = (x.p ? clean(x.p, 60) + ": " : "") + list.slice().reverse().slice(0, 4).join(", "); title = n + " new updates"; tag = "all:" + x.g; url = target(ALL(x.g)).href; acts = [{ action: "open", title: "View" }]; image = undefined; h = ""; }
  } catch { /* shown on its own */ }
  await self.registration.showNotification(title, { body, icon: "/app/icon-192.png", badge: "/app/badge-96.png", tag, renotify: !!tag, image, actions: acts, data: { url, ks, h, g: x.g || "", id: ks.length === 1 ? eid(x) : 0, list } });
  await told([x.k], "show");
})()));

self.addEventListener("notificationclick", e => { e.notification.close(); const d = e.notification.data || {}; e.waitUntil((async () => {
  const u = target(d.url), all = await self.clients.matchAll({ type: "window", includeUncontrolled: true }), c = all.find(x => x.focused && new URL(x.url).pathname === HOME) || all.find(x => new URL(x.url).pathname === HOME);
  const went = (async () => { if (c) { try { const f = await c.focus(); (f || c).postMessage({ type: "open", url: u.href, p: u.searchParams.get("p") || "", go: u.searchParams.get("go") || "", n: d.id || 0, h: d.h || "" }); return; } catch { /* open a new one */ } } await self.clients.openWindow(u.href); })();
  await Promise.all([went, told(d.ks || [], "open")]);
})()); });

/* read in the app, here or on another device: gone from the phone's list as well */
self.addEventListener("message", e => { const m = e.data; if (!m || m.type !== "read" || !Array.isArray(m.open)) return; e.waitUntil((async () => { const un = new Set(m.open); for (const n of await self.registration.getNotifications()) { const ids = ((n.data && n.data.ks) || []).map(k => eid({ k })).filter(Boolean); if (ids.length && !ids.some(i => un.has(i))) n.close(); } if (!un.size) badge(0); })()); });
