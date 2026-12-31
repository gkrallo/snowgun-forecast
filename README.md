# ❄️ Snöprognos — snowgun-forecast

Beslutsstöd för snöproduktion i längdskidspår. Appen visar våttemperatur, vind
och färdiga körfönster, och räknar ut hur kanonerna behöver riktas för att snön
ska landa i spåret.

### 🔗 [Öppna appen](https://gkrallo.github.io/snowgun-forecast/)

Allt ligger i en enda `index.html`. Ingen bygg, ingen server, inga beroenden
utöver Chart.js och Leaflet från CDN.

## Vad appen svarar på

**Långsiktigt — går det att köra, och när?**
Körfönstren högst upp listar sammanhängande perioder de närmaste tio dygnen där
våttemperatur, vind och sidodrift håller sig inom gränserna. Gula fönster är
marginella, gröna är trygga.

**Längre fram — hur offensiva ska vi vara?**
Rutan *Kyla framåt* längst ner på sidan räknar kalla timmar (våttemperatur under
startgränsen, vinden oräknad) i tre perioder: närmaste tre dygnen ur appens
prognos, dygn 4–10 och 11–15 ur ECMWF:s 51 varianter av prognosen. Varje kort
visar det mest troliga antalet timmar, spannet för åtta av tio varianter och
chansen till minst tolv kalla timmar i sträck. De visar också *ett vanligt
år*: hur många kalla timmar samma dagar har haft under de senaste trettio
vintrarna, och om prognosen ger mer eller mindre kyla än så. Under korten
står veckorna därefter ur ECMWF:s månadsprognos, bara som riktning: kallare,
nära eller varmare än normalt. Där står också hur många kalla timmar en
vanlig sådan vecka ger. Grafen går att visa femton dygn fram, med två blå band
som visar hur varianterna sprider sig.

**I stunden — måste vi stoppa i natt?**
Fliken *Timmar* visar kvartsvis upplösning de närmaste sex timmarna och
timvis därefter, med färgmarkering per rad. Där syns när våttemperaturen kryper
över gränsen mot morgonen och när vinden vänder.

**Var landar snön, och var ska aggregaten stå?**
Fliken *Vind & sikte* delar upp vinden i en komposant längs spåret (harmlös) och
en tvärs spåret (problemet). Utifrån kastbanans höjd räknas driften ut, och
appen säger hur många grader kanonen behöver vridas mot vinden.

**Hur mycket snö ligger det?**
Flikarna *Snödjup* och *Uppdrag* hör till snödjupsmätningen, som är under
uppbyggnad. Marken mäts in innan snön kommer, med en GNSS-puck på en
fyrhjuling och efterberäkning mot Lantmäteriets referensstation
(`docs/barmarksmatning.md`). Snödjupet blir sedan snöytan minus marken. Än så
länge finns bara barmarken; *Uppdrag* visar vad som återstår att köra. Marken är
Sparbanksspårets, så flikarna syns bara när platsen ligger inom 15 km därifrån.

Läs in en GPX-fil från en runda i spåret så används spårets verkliga geometri i
stället för en enda riktning. Kartan färgar varje sträcka efter om snön landar
innanför spårbredden, fläktar och lansar placeras ut med ett tryck, och varje
aggregat får sitt eget riktningsråd utifrån hur spåret ligger just där.
Tidsreglaget spolar fram i prognosen så det går att se vilka sträckor som blir
omöjliga när vinden vrider under natten.

## För en annan klubb

Prognosen, grafen, körfönstren och *Kyla framåt* fungerar var som helst.
Appen börjar vid Sparbanksspåret i Lidköping, så byt plats först. Därefter
finns två vägar.

**Väg A: använd appen som den är**

Ingen installation och inget konto. Öppna
[appen](https://gkrallo.github.io/snowgun-forecast/) och gör så här:

1. **Plats.** Tryck på 📍, sök upp anläggningen, dra nålen rätt och spara med
   ett namn.
2. **Spår.** Åk en runda med klockan, exportera GPX och läs in filen under
   *Vind & sikte*. Utan spår räknas tvärvinden mot en enda riktning, som ställs
   in under ⚙️.
3. **Brunnar.** Sätt ut dem på kartan, klistra in koordinater eller mät in dem
   med telefonen. Hoppa över det om ni inte har fasta uttag.
4. **Aggregat.** Under ⚙️: antal fläktar och lansar, fallhöjd, kastlängd,
   slanglängd och spårets bredd. Förvalen är Lidköpings: sex fläktar, två
   lansar, åtta meter slang och åtta meter gata.
5. **Gränser.** Startgränser, vindgränser och vattentemperatur under ⚙️.
6. **Kalibrering.** Har ni en egen våttemperaturgivare, jämför med den några
   nätter. Se *Kalibrering* längre ner.

Allt sparas i den telefon där det ställs in. Dela skickar bara länken till
appen, inte inställningarna, så var och en behöver göra stegen själv.

*Ett vanligt år* visas bara inom 25 km från Sparbanksspåret, eftersom
vinterstatistiken är räknad för den platsen.

**Väg B: en egen kopia**

Då får alla i klubben er plats, ert spår och era förval direkt. Det kräver att
någon är van vid GitHub och kan ändra i en textfil. Gör en egen kopia (*fork*)
av repot, byt det som står i tabellen och slå på GitHub Pages för `main`.
Rättningar som görs här följer inte med av sig själva.

| Var | Vad som byts |
| --- | --- |
| `index.html`: `place` | Förvald plats: latitud, longitud och namn. |
| `index.html`: `DEFAULTS` | Antal aggregat, höjder, slang, spårbredd och gränser. |
| `index.html`: `BUILTIN_TRACK` | Ert spår: `key`, `name`, `length`, `centre` och `pts`. |
| `index.html`: `BUILTIN_WELLS` | Era brunnar. Har ni inga: `[]`. |
| `index.html`: `firstVisit` | Raden vid första besöket, som nämner Lidköping. |
| `index.html`: övriga texter | Sök på "Sparbanksspår", "Lidköping" och "brunn 7". Infotexterna och några knappar nämner dem. |
| `index.html`: `<title>`, `og:image`, `og:url` | Sidans namn och adresserna som visas när länken delas. |
| `preview.png` | Länkbilden, 1200 × 630 punkter. |
| `manifest.json` | Appens namn på hemskärmen. |
| `normal.mjs`: `LAT`, `LON` | Er plats. Kör sedan `node normal.mjs`, som gör en ny `normal.json`. |
| `barmark.json`, `BARE_ORIGIN` | Sparbanksspårets inmätta mark och rutnätets nollpunkt. Mäter ni inte marken: skriv `const show = false;` i `showBareTabs`, så visas flikarna *Snödjup* och *Uppdrag* aldrig. |
| `unit.mjs` | Testerna kontrollerar Sparbanksspårets spår, brunnar och förval. De som gäller anläggningen behöver era värden. |

Höj sedan `VERSION` i `sw.js` och `APP_VERSION` i `index.html` vid varje ändring
ni lägger ut.

## Inställningar

Under ⚙️ ställs anläggningens egna värden in. De sparas i webbläsaren.

| Inställning | Vad den gör |
| --- | --- |
| Spårets riktning | Grader, 0 = norr. Används när ingen GPX-fil är inläst. |
| Antal fläktar och lansar | Hur många aggregat som kan placeras ut på kartan. |
| Fläkt: fallhöjd och kastlängd | Hur högt fanan toppar och hur långt den når. |
| Lans: huvudets höjd och räckvidd | Lanshuvudets höjd över mark — där faller snön rakt ned. |
| Spårets bredd | Driver snön längre än halva bredden varnar appen. |
| Vattentemperatur | Varmare vatten ger kallare startgräns och lägre kapacitet. |
| Snökvalitet 1–10 | 1 = torr puder, 10 = blöt bassnö. Höjer kravet på kylan. |
| Start- och vindgränser | Justera fritt mot er egen erfarenhet. |
| Formel för våttemperatur | Psykrometrisk (rekommenderad) eller Stull 2011. |

## Brunnar och aggregat

För Sparbanksspåret ligger anläggningens tjugo brunnar inbakade i appen som
`BUILTIN_WELLS`, med brunn 7 markerad som styrsystemets väderstation. De laddas
som förval så länge ingen redigerat dem; så fort någon ändrar något sparas
listan lokalt och tar över.

Spårgatan är satt till åtta meter: hela ytan som ska bära snö, pistad som två
spår, skejtbädd och två spår. Brunn 20 är markerad som reserv och föreslås
aldrig som inkoppling.

Slanglängden är satt till åtta meter trots att slangen är tio. Brunnarna är
djupa och slangen går inte att böja tvärt vid kanten.

Anläggningen har fasta brunnar med vatten och el, och aggregaten kopplas in med
slang. Brunnarna sätts ut på kartan, klistras in som koordinater eller mäts in
på plats med telefonens GPS, och kan numreras om automatiskt från söder till
norr.

Inmätningen samlar positioner under en vald mättid och viktar dem med 1/r² på
rapporterad noggrannhet. Första fixet slängs eftersom det ofta är cachat,
upprepade positioner räknas en gång, och fix som avviker mer än 2,5 gånger
medianavståndet från klungan sorteras bort. Resultatet redovisas med spridning
mellan fixen, vilket är ett ärligare kvalitetsmått än telefonens egen
noggrannhetssiffra. Skärmen hålls vaken under mätningen via Wake Lock där det
stöds. Varje utplacerat aggregat får en
streckad linje till närmaste brunn, röd när slangen inte räcker.

Plymen ritas i två lager: heldragen för vindstilla och streckad för den vind som
råder vid vald tidpunkt. Handtaget i plymens mitt vrider kanonen och ändrar
kastlängden, vilket sparas per aggregat. Utan egen inställning riktas fläktar
mot spåret och lansar längs det.

Brunnar och aggregat sparas per spår i webbläsaren.

## Inbyggt spår

Sparbanksspåret i Lidköping följer med appen: medelvarvet ur fem varv med en
klocka, drygt tvåhundra punkter. Bara geometrin är inbakad, inga tidsstämplar.

Spåret laddas automatiskt när den valda platsen ligger inom 15 km från det.
Längre bort döljs det — en karta över Lidköping ovanpå Arvikas väderprognos
vore bara vilseledande — men det går att visa som exempel med en knapp. Läser
man in en egen GPX-fil tar den över.

Varje spår har sin egen kanonuppställning i webbläsarens lagring, nycklad på
spårets mittpunkt och längd. Man kan alltså växla mellan anläggningar utan att
placera om aggregaten.

## Egen spårfil

GPX från Samsung Health, Strava, Garmin, Polar och de flesta andra klockor och
appar fungerar direkt. Flera varv är inget problem: appen letar upp den punkt
längre fram på rundan som ligger tillbaka på samma ställe och klipper där.

Varvet väljs på kriteriet att det ska förklara hela loggen: kandidaterna
prövas från kortast till längst tills en täcker 95 % av punkterna, och bland
varv av ungefär den längden tas det med minst söm. Utan täckningstestet fastnar
sökningen på en delslinga, eftersom en runda ofta passerar startpunkten mitt
i varvet. Är slingan sluten fogas den ihop så att det inte blir ett hål.

Loggen förenklas sedan med Douglas–Peucker vid 3 meters tolerans, hörnen
rundas av med två varv Chaikin, och resultatet förenklas igen vid 0,8 m för
att plocka bort punkter på raksträckorna. En runda på 2,3 km med en punkt i
sekunden går från 2 449 punkter till drygt hundra, med segment på omkring
femton meter, och tar 2,6 kB i webbläsarens lagring.

Avrundningen flyttar linjen någon meter i skarpa svängar och kortar banan med
knappt två procent. Ett riktigt spår svänger mjukt, så kurvorna blir både
snyggare och mer representativa för vindmodellens bäringar än en polygon med
skarpa knän.

Inlästa spår och utplacerade aggregat sparas lokalt i webbläsaren, inte i repot.
Det inbyggda spåret ligger däremot i `index.html` och följer med alla besökare.

## Kalibrering

Har anläggningen egna våttemperaturgivare väger de tyngre än en prognospunkt
tio meter över öppen mark. Under ⚙️ skrivs avläsningen in, appen räknar ut
skillnaden mot modellen och lägger den som en fast korrigering på alla
våttemperaturer. Korrigeringen visas i statusraden så att den inte blir osynlig.

Använd referensgivaren, inte en kanon i drift: ett aggregat i sin egen plym
mäter sin egen fukt och visar flera grader för varmt.

## Beräkningar

**Våttemperatur** löses numeriskt ur den psykrometriska jämvikten med
mättnadsångtryck enligt Buck (1996) och verkligt lufttryck från prognosen.
Modellen ligger inom ett par tiondels grad från tabellvärden.

Stulls approximation (2011) finns kvar som alternativ under ⚙️. Den är snabb
men räknar 0,2–0,5 grader för kallt vid hög luftfuktighet, alltså precis i de
lägen som är intressanta här.

| Luft / RF | Facit | Psykrometrisk | Stull |
| --- | --- | --- | --- |
| 0 °C / 90 % | −0,6 | −0,56 | −0,93 |
| 0 °C / 30 % | −4,3 | −4,08 | −4,29 |
| +2 °C / 90 % | +1,5 | +1,39 | +1,04 |
| +2 °C / 30 % | −2,8 | −2,50 | −2,78 |

**Startgräns** utgår från −2,5 °C våttemperatur, tillverkarnas normalvärde för
fläktaggregat, och skjuts nedåt av varmt vatten. Målkvaliteten lägger på
ytterligare 0,4 °C per steg neråt på kvalitetsskalan.

**Kapacitet** växer med marginalen under startgränsen enligt en mättande kurva
som når drygt 90 % fem grader under gränsen.

**Sidodrift** beräknas som tvärvindens hastighet gånger tiden snön hänger i
luften, där hangtiden är fallhöjden delat med 1,2 m/s. Fläkt och lans räknas var
för sig: fläktkanonen skjuter iväg fanan med egen luftström så tyngdpunkten
landar långt före svansen (faktor 0,6), medan lansen släpper snön från huvudets
höjd och låter gravitationen sköta resten (faktor 0,9). Med ett inläst spår
räknas detta per segment; hero och tabell visar medianen över de utplacerade
aggregaten.

Lansar ställs i svängar eller vid sidan av spåret så att plymen faller i
spårets längdriktning. Därför bedöms varje utplacerat aggregat mot hela den
sammanhängande sträcka det faktiskt når, inte mot närmaste segment: i en sväng
pekar den sträckan åt flera håll samtidigt och det är den värsta riktningen
som sätter gränsen. Avståndet till spåret mäts vinkelrätt mot sträckan, och
täckningen klipps mot räckvidden genom att punkta spåret var fjärde meter.
Står ett aggregat längre ut än sin räckvidd säger appen till.

Fallhöjden är den parameter driften ska kalibreras med. Stämmer inte den
beräknade driften med vad ni ser i spåret, justera höjden tills den gör det.

För en lans är fallhöjden exakt huvudets höjd över marken: profilens längd
gånger cosinus för lutningen från lodrätt. Mät profilen en gång så är den
siffran klar. För en fläktkanon finns ingen motsvarande specifikation — fanans
topp beror på rörvinkeln, och det vita molnet ovanför är till största delen
isdimma som aldrig landar.

## Kartlager

Flygbild från Esri som förval, vägkarta från OpenStreetMap som alternativ,
omkopplare nere till vänster på kartan. Flygbild är bättre i skogsmark där
vägkartan är nästan tom.

OpenStreetMaps kartrutor kommer från frivilligdrivna servrar vars policy ber
appar med tung användning att gå någon annanstans, och kontrollen har skärpts.
Lagret finns kvar som alternativ med `referrerPolicy: "strict-origin-when-cross-origin"`
satt, eftersom ett strippat Referer-huvud är den vanligaste orsaken till att
OSM nekar förfrågan.

Kartrutor cachas inte av service workern, varken Esris eller OSM:s.

## Väderdata

[Open-Meteo](https://open-meteo.com/), fri icke-kommersiell användning,
licens CC BY 4.0. Ensemblen och månadsprognosen bygger på data från
[ECMWF](https://www.ecmwf.int/). Ett vanligt år innehåller bearbetad
information från Copernicus Climate Change Service (ERA5).

| Anrop | Vad | När |
| --- | --- | --- |
| `api.open-meteo.com/v1/forecast` | Kvartsvärden i tre dygn och timvärden 16 dygn fram (i regel femton), `models=best_match`. För Norden MET Nordic de första 2,5 dygnen, sedan ECMWF:s huvudprognos. Två anrop som slås ihop. | Vid start, var femtonde minut och när appen kommer fram med en prognos äldre än tio minuter. |
| `ensemble-api.open-meteo.com/v1/ensemble` | ECMWF:s ensemble, `ecmwf_ifs025`: 51 varianter i 15 dygn. Kostar 16 anrop av gratiskvoten. | Efter prognosen, högst var tredje timme. |
| `seasonal-api.open-meteo.com/v1/seasonal` | Veckomedlets avvikelse från det normala, `weekly=temperature_2m_anomaly`, sex veckor. | Efter prognosen, högst var tolfte timme. |

Hämtade fält i prognosen: `temperature_2m`, `relative_humidity_2m`,
`wind_speed_10m`, `wind_gusts_10m`, `wind_direction_10m`, `surface_pressure`.
Ensemblen: `temperature_2m`, `relative_humidity_2m`, `surface_pressure`.

Våttemperaturen räknas av appen själv, för varje variant också, med samma
formel och kalibrering. Open-Meteos färdiga `wet_bulb_temperature_2m` används
inte: den ligger nära Stull och går förbi kalibreringen.

**Ett vanligt år** hämtas inte från Open-Meteo i telefonen. `normal.mjs`
hämtar 30 vintrar ur ERA5 (`archive-api.open-meteo.com`, `models=era5`) en
gång och sparar dem som `normal.json`, ungefär 50 kB. Kör om den i maj när en
vinter är klar och flytta `FIRST`/`LAST` ett år:

```
node normal.mjs
```

Ensemblen och månadsprognosen hämtas efter beskedet och för sig. Misslyckas
de visas bara mindre under *Kyla framåt*; beskedet och körfönstren påverkas
aldrig.

Tidsstämplar hämtas som `timeformat=unixtime`. Standardformatet ISO 8601 utan
tidszonsangivelse tolkas av webbläsaren som lokal tid trots att Open-Meteo
menar UTC, vilket förskjuter hela prognosen en till två timmar.

## Installera som app

Appen har ett webbmanifest och en service worker, så den går att lägga på
hemskärmen och startar då utan adressfält, i eget fönster och med egen ikon.
Senast hämtade prognosen finns kvar utan täckning, vilket är poängen ute vid
spåret, liksom senaste ensemblen och månadsprognosen. Kartrutor och färsk
väderdata kräver nät.

Service workern sparar appens egna filer och biblioteken från CDN redan när
den installeras. Biblioteken har låst version och en kontrollsumma
(`integrity`) i `index.html`; ändras en fil hos CDN:et körs den inte. Väderdata,
platssökning och kartrutor går alltid mot nätet — det första för att färsk data
är hela poängen, det sista för att OpenStreetMaps villkor inte tillåter att
kartrutor cachas i bulk.

Manifestet heter `manifest.json` och inte `manifest.webmanifest`. Spec:en
rekommenderar det senare, men filändelsen kräver att servern känner till
MIME-typen `application/manifest+json`, och det gör inte alla statiska
webbhotell. `.json` serveras rätt överallt och accepteras av alla webbläsare.

**Vid uppdatering:** höj `VERSION` i `sw.js` och `APP_VERSION` i `index.html`,
alltid båda. Annars kan besökare som redan installerat appen ligga kvar på
gammal kod. `unit.mjs` fäller den som bara höjer den ena.

## Filer

| Fil | Roll |
| --- | --- |
| `index.html` | Hela appen. Ingen bygg, inga lokala beroenden. |
| `manifest.json` | Namn, ikoner och fristående läge. |
| `sw.js` | Offline-cache. |
| `barmark.json` | Den inmätta marken under snön, ruta för ruta. |
| `normal.json` | Kalla timmar per dygn under trettio vintrar, för *ett vanligt år*. |
| `normal.mjs` | Räknar fram `normal.json` ur ERA5. Körs för hand en gång om året. |
| `docs/` | Fältinstruktionen för barmarksmätningen och inställningarna för efterberäkningen. |
| `icon-192.png`, `icon-512.png` | Appikoner. |
| `icon-maskable-512.png` | Ikon med marginal för Androids runda masker. |
| `apple-touch-icon.png` | Ikon för iOS hemskärm. |
| `unit.mjs` | Tester av beräkningarna. Följer inte med till besökarna. |
| `LICENSE` | Licensen, MIT. |

Sökvägarna är relativa, så det fungerar både i repotets underkatalog på GitHub
Pages och på en egen domän.

## Kör lokalt

Ladda ner `index.html` och öppna den i valfri webbläsare. Inget mer behövs —
service workern hoppas över när sidan öppnas direkt från disk.

Vill du prova offlineläget och installationen, starta en enkel server i
mappen, till exempel `python -m http.server 8000`, och öppna
`http://localhost:8000`. Webbläsaren räknar localhost som säkert, så där
startar service workern precis som på GitHub Pages.

## Tester

`node unit.mjs` kontrollerar beräkningarna: våttemperatur, startgränser,
sidodrift, körfönster, varvdetektering, täckning, brunnar, lagring,
ensemblen, månadsprognosen, ett vanligt år och service worker. Den laddar hela appen i en låtsasbrowser (jsdom) med påhittat
väder. Chart.js, Leaflet och `fetch` byts mot attrapper, så inga riktiga
nätanrop görs. Kör den före varje utgåva.

jsdom installeras en gång, utan att någon paketfil skapas:
`npm install --no-save --no-package-lock jsdom`.

## Licens

Öppen källkod under [MIT-licensen](LICENSE), © 2026 Kristian Pettersson, en del
av hobbyprojektet KPs Appar. Använd, ändra och dela den fritt, så länge
upphovsraden och licenstexten följer med. Den lämnas utan garanti.

Det gäller appens egen kod. Det som hämtas utifrån har egna villkor:

- **Väderdata** från [Open-Meteo](https://open-meteo.com/en/terms): gratis för
  icke-kommersiell användning, under 10 000 anrop om dygnet, och källan ska
  anges (CC BY 4.0). En sida med annonser eller abonnemang räknas som
  kommersiell.
- **Ensemblen och månadsprognosen** bygger på data från ECMWF och **ett vanligt
  år** (`normal.json`) på ERA5 från Copernicus. Källorna ska stå kvar i appen.
- **Flygbilden** kommer från Esri och **vägkartan och platssökningen** från
  [OpenStreetMap](https://operations.osmfoundation.org/policies/). Båda har egna
  användarvillkor, och källan ska synas på kartan.
- **Biblioteken** (Chart.js, Leaflet med flera) har sina egna licenser.
