/* Räknar fram normal.json: hur många kalla timmar ett vanligt år har.

   Körs för hand, inte av appen:   node normal.mjs
   Lämpligen en gång om året, i maj när en ny vinter är klar. Ändra då
   FIRST och LAST så att det fortfarande är trettio vintrar, och höj
   versionen som vanligt.

   Källan är ERA5 (Copernicus/ECMWF) via Open-Meteos arkiv. Varför ERA5 och
   inte ERA5-Land eller ECMWF:s analyser: mot SMHI:s stationer Hällum och
   Såtenäs, vintrarna 2017–2024, gav ERA5 1,00 och 0,86 gånger så många kalla
   timmar som stationerna, ECMWF:s analyser 1,09 och 1,04 men bara från 2017,
   och ERA5-Land 1,52 och 1,59 — alldeles för kallt. Bedömningen ligger i
   matdata/bedomning-langtidsprognos.md.

   Filen sparar, för varje vinter och varje dygn 15 oktober–15 april (UTC),
   hur många timmar våttemperaturen låg på eller under var och en av
   LEVELS. Appen läser av mellan nivåerna, så att normalen följer
   startgränsen, vattentemperaturen och kalibreringen. Ett tecken per värde
   (0–9, a–o = 0–24 timmar) håller filen liten. */

import { writeFileSync } from "node:fs";

// Anläggningens mitt, samma som BUILTIN_TRACK.centre i index.html.
const LAT = 58.5045, LON = 13.0881;
// Hösten då vintern börjar. Trettio vintrar, den senaste hela.
const FIRST = 1996, LAST = 2025;
export const LEVELS = [-5, -4.5, -4, -3.5, -3, -2.5, -2, -1.5, -1];
const DIGITS = "0123456789abcdefghijklmno";

// Samma formler som saturationVapourPressure och wetBulbPsychrometric i
// index.html. unit.mjs jämför dem — ändras den ena ska den andra följa med.
export function svp(T) {
  return 6.1121 * Math.exp((18.678 - T / 234.5) * T / (257.14 + T));
}
export function wetBulb(T, rh, pressure_hPa) {
  const P = Number.isFinite(pressure_hPa) ? pressure_hPa : 1013.25;
  const e = Math.max(0.01, (rh / 100) * svp(T));
  const residual = Tw => svp(Tw) - 6.53e-4 * (1 + 0.000944 * Tw) * P * (T - Tw) - e;
  let lo = T - 45, hi = T;
  if (residual(lo) > 0) return lo;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (residual(mid) < 0) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}

// Ett dygns timvärden → ett tecken per nivå.
export function encodeDay(wbs) {
  return LEVELS.map(l => DIGITS[Math.min(24, wbs.filter(w => w <= l).length)]).join("");
}

async function winter(y) {
  const q = new URLSearchParams({
    latitude: String(LAT), longitude: String(LON),
    start_date: `${y}-10-15`, end_date: `${y + 1}-04-15`,
    hourly: "temperature_2m,relative_humidity_2m,surface_pressure",
    models: "era5",
    // Unixtid, som i appen: annars tolkas tiden som lokal.
    timeformat: "unixtime"
  });
  const r = await fetch(`https://archive-api.open-meteo.com/v1/archive?${q}`);
  if (!r.ok) throw new Error(`${y}: ${r.status} ${await r.text()}`);
  const h = (await r.json()).hourly;
  const start = Date.UTC(y, 9, 15), days = Math.round((Date.UTC(y + 1, 3, 16) - start) / 86400000);
  const perDay = Array.from({ length: days }, () => []);
  h.time.forEach((s, i) => {
    const d = Math.floor((s * 1000 - start) / 86400000);
    const w = wetBulb(h.temperature_2m[i], h.relative_humidity_2m[i], h.surface_pressure[i]);
    if (d >= 0 && d < days && Number.isFinite(w)) perDay[d].push(w);
  });
  // Ett dygn utan värden får inte se ut som ett varmt dygn.
  const missing = perDay.filter(p => p.length < 24).length;
  if (missing) throw new Error(`${y}: ${missing} dygn saknar timmar`);
  return perDay.map(encodeDay).join("");
}

async function main() {
  const winters = {};
  for (let y = FIRST; y <= LAST; y++) {
    winters[y] = await winter(y);
    console.log(y, winters[y].length / LEVELS.length, "dygn");
  }
  const out = {
    format: "snoprognos-normal-1",
    about: "Kalla timmar per dygn och vinter, 15 okt–15 apr (UTC). Ett tecken per nivå i levels: 0–9, a–o = 0–24 timmar med våttemperatur på eller under nivån. Räknad av normal.mjs.",
    source: "ERA5 (Copernicus/ECMWF) via Open-Meteo, CC BY 4.0",
    lat: LAT, lon: LON,
    made: new Date().toISOString().slice(0, 10),
    levels: LEVELS,
    winters
  };
  writeFileSync(new URL("./normal.json", import.meta.url), JSON.stringify(out, null, 1) + "\n");
}

if (process.argv[1] && /normal\.mjs$/.test(process.argv[1])) await main();
