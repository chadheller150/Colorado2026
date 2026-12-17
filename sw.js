// Offline support for Colorado 2026. Caches the app and whatever the page loads so it works with no signal.
var CACHE = "colorado2026-v1";
var TILE_CACHE = "colorado2026-tiles-v1";
var PRECACHE = [
  "./", "./index.html", "./offline.html", "./style.css", "./data.js", "./road.js", "./app.js",
  "./manifest.webmanifest", "./icon.svg"
];
var CDN_PRECACHE = [
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js",
  "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
];
var MAX_TILES = 500;

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(PRECACHE.map(function (u) { return c.add(u).catch(function () {}); }).concat(
      CDN_PRECACHE.map(function (u) { return c.add(new Request(u, { mode: "no-cors" })).catch(function () {}); })));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE && k !== TILE_CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function trim(cache, max) {
  return cache.keys().then(function (keys) {
    if (keys.length <= max) return;
    return Promise.all(keys.slice(0, keys.length - max).map(function (k) { return cache.delete(k); }));
  });
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.hostname.indexOf("open-meteo.com") > -1) return; // weather: always live (the page keeps its own last-known copy)

  // Map tiles: cache what you have looked at so those areas still show offline
  if (url.hostname.indexOf("tile.openstreetmap.org") > -1) {
    e.respondWith(caches.open(TILE_CACHE).then(function (c) {
      return c.match(req).then(function (hit) {
        if (hit) return hit;
        return fetch(req).then(function (res) { if (res && (res.ok || res.type === "opaque")) { c.put(req, res.clone()); trim(c, MAX_TILES); } return res; })
          .catch(function () { return new Response("", { status: 504 }); });
      });
    }));
    return;
  }

  // Everything else: serve from cache instantly, refresh it in the background
  e.respondWith(caches.open(CACHE).then(function (c) {
    var same = url.origin === location.origin;
    return c.match(req, { ignoreSearch: same, ignoreVary: true }).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && (res.ok || res.type === "opaque")) c.put(req, res.clone());
        return res;
      }).catch(function () { return hit; });
      if (hit) { e.waitUntil(net.catch(function () {})); return hit; }
      return net.then(function (res) {
        if (res) return res;
        if (req.mode === "navigate") return c.match("./index.html");
        return new Response("", { status: 504 });
      });
    });
  }));
});
