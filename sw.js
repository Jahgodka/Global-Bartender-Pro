// --- Pliki aplikacji ---
const CACHE_NAME = "gbp-v0.4.1";
const APP_SHELL = [
    "./",
    "./index.html",
    "./style.css",
    "./app.js",
    "./levels.js",
    "./dialogs.js",
    "./scoring.js",
    "./cloud.js",
    "./characters.js",
    "./art.js",
    "./scenes.js",
    "./fx.js",
    "./audio.js",
    "./manifest.webmanifest",
    "./fonts/baloo-2-latin-wght-normal.woff2",
    "./fonts/baloo-2-latin-ext-wght-normal.woff2",
    "./fonts/nunito-latin-wght-normal.woff2",
    "./fonts/nunito-latin-ext-wght-normal.woff2",
    "./icons/icon-192.png",
    "./icons/icon-512.png",
    "./icons/icon-maskable-512.png",
    "./icons/apple-touch-icon.png"
];

// --- Cykl życia ---
self.addEventListener("install", event => {
    event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL.map(url => new Request(url, { cache: "reload" })))));
    self.skipWaiting();
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});

// --- Sieć, potem cache ---
self.addEventListener("fetch", event => {
    const req = event.request;
    if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;

    event.respondWith(
        fetch(req, { cache: "no-cache" })
            .then(res => {
                if (res.ok) {
                    const copy = res.clone();
                    caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
                }
                return res;
            })
            .catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || (req.mode === "navigate" ? caches.match("./index.html") : Response.error())))
    );
});
