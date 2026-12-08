/* Service worker för Snöprognos.
   Syftet är att appen ska starta och visa senaste prognosen även när det inte
   finns täckning ute vid spåret. Väderdata cachas inte här — den hanteras av
   appens egen kopia i localStorage. */

const VERSION = "snoprognos-v30";
// barmark.json är med: efter varje ny version töms cachen, och utan filen
// här stod Snödjup tom ute vid spåret tills någon öppnat fliken med nät.
// normal.json av samma skäl: utan den saknas "ett vanligt år" utan nät.
const SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./barmark.json",
  "./normal.json",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png"
];

// Biblioteken laddas från CDN. Utan dem ritas ingen graf och ingen karta,
// och utan Chart.js startar appen inte alls. Förut sparades de först när de
// hämtades genom en service worker som redan styrde sidan — alltså inte vid
// första besöket — och försvann vid varje ny version. Nu hämtas de vid
// installationen. Samma adresser som i index.html; unit.mjs jämför dem.
const CDN = ["cdn.jsdelivr.net"];
const LIBS = [
  "https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.js",
  "https://cdn.jsdelivr.net/npm/chartjs-adapter-date-fns@3.0.0/dist/chartjs-adapter-date-fns.bundle.min.js",
  "https://cdn.jsdelivr.net/npm/hammerjs@2.0.8/hammer.min.js",
  "https://cdn.jsdelivr.net/npm/chartjs-plugin-zoom@2.0.1/dist/chartjs-plugin-zoom.min.js",
  "https://cdn.jsdelivr.net/npm/chartjs-plugin-annotation@3.0.1/dist/chartjs-plugin-annotation.min.js",
  "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css",
  "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js"
];

// Dessa ska alltid gå mot nätet: färsk data är hela poängen, och OSM:s
// användarvillkor tillåter inte att man cachar kartrutor i bulk.
// open-meteo.com med underdomäner: prognosen (api.), ensemblen (ensemble-api.)
// och säsongsprognosen (seasonal-api.). "api.open-meteo.com" täckte inte de två
// senare, eftersom "ensemble-api" inte är en underdomän till "api".
const ALWAYS_NETWORK = ["open-meteo.com", "nominatim.openstreetmap.org",
                        "tile.openstreetmap.org", "arcgisonline.com"];

// Värdnamnet självt eller en underdomän. Med bara endsWith räknades också
// "evilunpkg.com" som "unpkg.com".
const hostIn = (host, list) => list.some(h => host === h || host.endsWith("." + h));

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(VERSION)
      // allSettled: ett bibliotek som inte går att hämta just nu får inte
      // stoppa installationen. Det sparas nästa gång sidan hämtar det.
      .then(c => Promise.allSettled([...SHELL, ...LIBS].map(u => c.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (hostIn(url.hostname, ALWAYS_NETWORK)) return;

  // Sidnavigering: nät först, men fall tillbaka på den sparade sidan offline.
  // GitHub Pages låter webbläsaren återanvända sidan i tio minuter utan att
  // fråga. "no-cache" frågar ändå varje gång — ett kort svar om inget ändrats.
  if (req.mode === "navigate") {
    // Bara själva startsidan får bli den sparade. Förut sparades varje sida
    // som öppnades under appens adress som index.html: den som öppnade
    // barmark.json i webbläsaren för att kontrollera en uppladdning fick
    // den filen som app nästa gång telefonen saknade nät.
    const isStart = /\/(index\.html)?$/.test(url.pathname);
    e.respondWith(
      fetch(req, { cache: "no-cache" })
        .then(res => {
          // Bara ett giltigt svar får bli appens sparade startsida. Utan den
          // kontrollen cachades en 404-sida som index.html och låg kvar.
          if (res && res.ok && isStart) {
            const copy = res.clone();
            caches.open(VERSION).then(c => c.put("./index.html", copy));
          }
          return res;
        })
        .catch(() => caches.match("./index.html", { ignoreSearch: true }))
    );
    return;
  }

  // Bibliotek och egna filer: cache först, uppdatera i bakgrunden.
  if (url.origin === self.location.origin || hostIn(url.hostname, CDN)) {
    e.respondWith(
      caches.match(req).then(hit => {
        const net = fetch(req).then(res => {
          // Biblioteken hämtas med crossorigin, så svaret går att läsa och
          // ett fel syns. Förut var svaren ogenomskinliga, och då sparades
          // också en felsida från CDN:et och visades i stället för
          // biblioteket nästa gång.
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(VERSION).then(c => c.put(req, copy));
          }
          return res;
        }).catch(() => hit);
        return hit || net;
      })
    );
  }
});
