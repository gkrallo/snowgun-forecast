# Snöprognos — projektanteckningar

Beslutsstöd för snöproduktion i längdskidspår, byggt för Lidköpings
Vintersportklubbs snögrupp. Ligger på GitHub Pages som en PWA.

## Grundregler för det här repot

- **Allt i `index.html`.** Ingen bygg, inga lokala beroenden, ingen npm.
  Chart.js och Leaflet hämtas från CDN. Behåll det så — appen ska gå att
  öppna, läsa och felsöka av en icke-programmerare om jag inte finns till
  hands.
- **Svenska i allt** som syns för användaren, och i kodkommentarer.
- **Kommentarer förklarar varför, inte vad.** Särskilt där ett värde är
  empiriskt eller där något en gång var fel.
- Skriv aldrig över `index.html` i sin helhet när en riktad ändring räcker.
  Filen är stor och innehåller fysik som tagit tid att kalibrera.

## Anläggningen

Sex fläktkanoner (Sufag Super Access, numera MND Snow) och två lansar
(MND Taurus 2.0). Alla mobila. Styrsystemet är Sufags eget med
våttemperaturgivare på kanonerna.

Lansen står på en vagn med hjul. Stången är drygt sex meter, fäst ungefär
1,5 m upp och lutad, så dysorna hamnar på ungefär 6–7 m — `lanceHeight` är
7. Huvudet har tolv dysor i två rader om sex, och alla går bara när det är
ordentligt kallt: styrsystemet kopplar in dem stegvis. Appen räknar inte
stegen utan med den mjuka kurvan i `capacity`, som når drygt 90 % ungefär
fem grader under startgränsen.

Tjugo fasta brunnar med vatten och el, inlagda som `BUILTIN_WELLS`. Nummer ett
längst i söder, ungefär sextio meters mellanrum. De sitter **i kanten på
spårgatan**, som är cirka åtta meter bred och bredare i kurvorna. Vid god
snötillgång pistas gatan som två spår, skejtbädd och två spår; åkriktningen är
motsols.

Brunn 1 och 16 står där spåret delar sig, och varvet följer bara ena grenen.
Spårlinjen i appen är skidåkarnas linje i gatan, inte gatans kant, så
brunnarna står 2–8 m från den. 17 och 18 står längst ner i stora slingan, där
gatan är 15–20 m bred, och hamnar 11–15 m från linjen.

I norra änden delar sig spåret vid brunn 16 i två vändslingor. Den lilla
vänder i övre delen av backen, strax öster om brunn 16, runt en liten trädö.
Den stora, lite svårare, går ner för backen förbi 17 och 18 och kommer upp
igen via 19. Mellan slingornas ben är det skog, inte spårgata, så luckor och
interpolering i barmark och snödjup får inte fylla över dem. Kristian ritar
sådana områden själv under fliken Uppdrag (`bareAreas`). Fyra är ritade 12
november och ligger i `barmark.json`: trädön, skogen inne i stora slingan,
södra vändslingans mitt vid brunn 1 och kilen väster om spåret mellan brunn
6 och 7. Längst ner i stora slingan är gatan 15–20 m bred, och allt mellan
linjerna där är spårgata.

Innerkurvan mellan brunn 3 och 4 kördes utan fix 11 november, med 23
satelliter och i 3,5 km/h. Framåt- och bakåtberäkningen hade var sin fix men
skilde 10–24 cm — falska fixar av reflexer från träden. Högre elevationsmask
(25°) gav "fix" där men bara från en riktning och två meter fel på andra
ställen; SNR-mask och 20° hjälpte inte. Kör om kurvan, inte inställningarna.

Brunn 20 är en reserv vid schaktytan, aldrig använd, markerad `spare: true` och
utesluten ur förslag om inkoppling.

Brunn 1–19 i `BUILTIN_WELLS` är inmätta med pucken 15 november
(Brunnsrundan i `docs/barmarksmatning.md`): en minut i hörnet mot spåret där
slangen kommer upp, efterberäknat mot LIDK. Förut var de inmätta med mobilen
och låg 1–6 m fel, flera inne bland träden — det var därifrån uppdragen
"Kanten vid brunn …" kom, och de försvann med de nya lägena. Alla står nu
0–2 m från körd spårgata.

Float räckte inte. Där fixen tappats hamnade float 1–2 m fel i sidled och
2–5 m i höjd. Brunnarna valdes därför ur åtta beräkningar (framåt och bakåt,
med fix-and-hold, continuous, 20° mask och bara GPS+Galileo) som den fix
flest var eniga om, och höjden fick inte ligga mer än någon meter över
barmarken. 1, 2, 4, 9 och 13–19 har fix åt båda hållen och stämmer på
decimetern, 7 har fix framåt och float runt samma punkt. 3, 5, 6, 8, 10, 11
och 12 har fix bara åt ena hållet och kan ligga upp till ungefär en meter
fel. Brunnslocken står 0,2–1,1 m över gatan bredvid.

Locken mättes om 20 december (`matdata/ppk-2026-12-20-brunnar`) och låg
kvar inom ±3 cm. Brunn 17, som saknas bland Snökolls lockhöjder, fick
113,90–113,92 m mot 113,93 15 november: använd 113,92 ± 0,02. Brunn 4 gav
ingen fix den dagen, fast den hade fix åt båda hållen 15 november, och
onocoy visade 13–15 cm mer än de andra locken. Mät om den innan locket
misstänks ha tjälat sig.

Nya koordinater når bara den som inte har en sparad brunnslista — övriga
trycker Återställ brunnarna. Rutnätets origo flyttar inte med brunn 7.

**Brunn 7 bär styrsystemets väderstation.** Det är den givaren som ska läsas av
vid kalibrering. Dess vindmätare är inte tillförlitlig — vinden ska alltid tas
från prognosen, aldrig från stationen.

Slangen är tio meter, ibland tjugo, men förvalet är åtta. Brunnarna är djupa
och slangen går inte att böja tvärt vid brunnskanten, så ett par meter
försvinner innan den ligger på marken.

Ändrade förval i `DEFAULTS` når bara den som inte har sparat inställningar —
`loadSettings` lägger de sparade ovanpå. Övriga får trycka Återställ under ⚙️.

Spåret är Sparbanksspåret, 2,3 km, inbakat i `index.html` som
`BUILTIN_TRACK`. Drygt hälften går i nord–sydlig led. Det är medelvarvet ur
fem varv med Kristians klocka 1 februari 2026 (`matdata/20260201_093644.gpx`),
förenklat till 0,3 m. Varven skilde 1,2 m i median sinsemellan, men klockan
låg 3 m för långt norrut mot barmarken, så varvet är flyttat dit och de korta
bitar som ändå hamnade utanför gatan intryckta. Det gamla, ett enda varv
förenklat till 3 m, genade i kurvorna och låg upp till 4 m utanför gatan.
Barmarkstesterna har kvar det gamla utbenet som en fast linje
(`SURVEY_LINE`), så att de inte ändras med spåret.

## Fysiken — rör inte utan att läsa detta

**Våttemperatur** löses numeriskt ur den psykrometriska jämvikten
(`wetBulbPsychrometric`), med Buck 1996 för mättnadsångtrycket och verkligt
lufttryck från prognosen. Stulls approximation finns kvar som alternativ men
räknar 0,2–0,5 grader för kallt vid hög luftfuktighet. Verifierat mot
tabellvärden: 0 °C/90 % ska ge ungefär −0,6.

Appen räknar mot vatten även under noll, eftersom dropparna i fanan är
flytande. ASHRAE:s definition räknar mot is under noll och ger ett par
tiondelar kallare i torr luft (0 °C/30 %: −4,25 mot appens −4,08; +2 °C/30 %:
−2,76 mot −2,50). Det ligger precis vid startgränsen, så byt inte modell utan
att jämföra mot styrsystemets givare — kalibreringen tar annars hand om det.

**Startgräns** −2,5 °C våttemperatur, justerad för vattentemperatur. Håll isär
den från målkvalitetens gräns — kör/vänta följer startgränsen, kvalitetsvalet
säger bara om man når sin målkvalitet. De var ihopslagna en gång och gjorde
appen onödigt pessimistisk. Samma sak gäller lansen: `thresholds().lance` är
startgränsen, `lanceTarget` målet. Lansen bar kvalitetspåslaget i startgränsen
långt efter att fläkten rättats.

**Sidodrift** = tvärvind × fallhöjd / 1,2 m/s × spridningsfaktor. Faktorn är
0,6 för fläkt (luftströmmen kastar fanan framåt, tyngdpunkten landar före
svansen) och 0,9 för lans (gravitationen, nästan allt faller hela vägen).
Fallhöjden är knoppen allt kalibreras med.

**Kalibrering** mot anläggningens egen våtmätare läggs på som `S.wbOffset`.
All våttemperatur ska gå genom `wetBulbAdj`, aldrig `wetBulb` direkt — utom
i modelljämförelsen och i våttemperaturkartan, som ska visa råa värden, och i
Kalibrera-knappen, som måste jämföra mätningen mot det okorrigerade värdet.

**Tvärvind** ska gå genom `crossStats`/`windContext`, aldrig
`windGeometry(…, S.trailBearing)`. Inställningens bäring gäller bara när inget
spår är inläst. Graferna räknade en gång mot den och visade noll tvärvind på
Sparbanksspåret när verkligheten var nära tre m/s. Bäringsprofilen cachas —
allt som ändrar spår, kanoner eller `S` ska anropa `invalidateWindProfile`.

## Långtidsprognosen

Byggd 30 november 2026 (version 25–29) efter ett förslag utifrån. Bedömningen,
med vad som provades mot Open-Meteo och varför delar av förslaget släpptes,
ligger i `matdata/bedomning-langtidsprognos.md` (bara på Kristians dator).
Syftet: när det är lite kyla i närtid vill snögruppen se längre fram för att
planera hur offensiva de ska vara med pistning och vattenpåfyllnad.

- **16 dygn hämtas, 10 räknas.** `FORECAST_DAYS` styr hämtningen (Open-Meteo
  ger i regel 15, där ECMWF slutar), `WINDOW_DAYS` beskedet, körfönstren och
  gränsen för den grå "osäkrare"-ytan i grafen. Körfönster efter dygn 10 visas
  inte med flit — en enda prognoskörning så långt fram lovar ingenting.
- **Grafens linje är `best_match`.** För Norden är det MET Nordic (1 km) i 2,5
  dygn och sedan exakt ECMWF:s huvudprognos (9 km). Skarven görs hos
  Open-Meteo; bygg ingen egen skarv mellan två källor.
- **Kyla framåt** (`renderOutlook`, hopfälld, sist på sidan sedan version 30 —
  under körfönstren sköt den ner grafen för den som hade den öppen): närmaste 3
  dygnen ur appens prognos, dygn 4–10 och 11–15 ur ECMWF:s ensemble
  (`ecmwf_ifs025`, 51 varianter, 15 dygn). ICON:s ensemble räcker bara 7,5
  dygn. Kortet visar median, P10–P90 och andelen varianter med minst 12 kalla
  timmar i sträck. "Kalla timmar", inte "körtimmar": vinden räknas inte där.
- **Varje variant går genom `wetBulbAdj`.** Open-Meteos färdiga
  `wet_bulb_temperature_2m` beter sig som Stull — 0,26 grader kallare än
  appens i median, upp till 0,7 — och går förbi kalibreringen. Använd den inte.
- **Ensemblen tas var tredje timme** (`ENS_STEP_H`, jämna UTC-timmar), varje
  värde står för tre timmar. ECMWF räknar var tredje, efter sex dygn var sjätte
  timme; timmarna emellan är Open-Meteos utfyllnad. Sparkopian blir ca 75 kB i
  stället för 0,7 MB.
- **Ensemblen och månadsprognosen hämtas efter beskedet**, var för sig, med
  egna brickor (`ensToken`, `weeksToken`) som `fetchToken`. Misslyckas de syns
  bara mindre under Kyla framåt — aldrig en felrad, aldrig ett påverkat
  besked. Ensemblen hämtas högst var tredje timme (`ENS_MAX_AGE`, den kostar 16
  anrop av Open-Meteos gratiskvot på 10 000 om dygnet), månadsprognosen var
  tolfte. Sparkopior per plats: `snowEnsemble`, `snowWeeks`.
- **Banden i grafen** (P25–P75 mörkt, P10–P90 ljust, från dygn 3) ritas av
  `bandPlugin`, inte som datasets. Som kurvor parade Chart.js ihop grafens
  timmar med bandets tre-timmarssteg och avläsningen kunde visa fel tid.
  Ytterbandet kom till för att linjen låg utanför mittenhälften i 71 % av
  tidpunkterna och det såg ut som ett fel; det är det inte (förklaras i
  infotexten).
- **Veckorna därefter** ur säsongs-API:t med `weekly=temperature_2m_anomaly`.
  Det dagliga `daily=temperature_2m_anomaly` finns inte — anropet ger fel.
  Bara riktning, gräns strikt mer än ±0,5 grader. Jämför aldrig modellens
  medeltemperatur med egna normaler: den är inte justerad för platsen.
  Lidköpings SMHI-station saknar dessutom data 1981–2024.
- **Ordet "körning" används inte i det som syns** om prognoser. I appen
  betyder köra att köra kanonerna; "18 av 51 körningar" lästes som
  snöproduktion. Det heter "varianter av prognosen". `unit.mjs` fäller den som
  skriver "körning" i Kyla framåt.
- **Ett vanligt år** (version 29) är antalet kalla timmar samma dagar under
  30 vintrar, 1996/97–2025/26, ur ERA5. Det står på varje kort och vid
  veckorna. `normal.json` räknas fram av `node normal.mjs` och
  hämtas inte från telefonen: en gång om året, i maj, flyttas `FIRST`/`LAST`
  en vinter fram. Filen har per vinter och UTC-dygn timmarna under nio fasta
  nivåer av **rå** våttemperatur (−5 till −1). `normalStats` läser av mellan
  nivåerna vid `th.base − S.wbOffset`. Den flyttar alltså gränsen i stället för
  att kalibrera värdena, och normalen följer startgräns, vatten och
  kalibrering som korten. Bara inom `NORMAL_KM` (25 km) från anläggningen och
  15 oktober–15 april. Annars visas ingen normal.
- **ERA5, inte ERA5-Land.** Mot SMHI:s Hällum och Såtenäs vintrarna 2017–2024
  gav ERA5 1,00 och 0,86 gånger stationernas kalla timmar. ERA5-Land gav 1,52
  och 1,59, alldeles för kallt. ECMWF:s analyser gav 1,04–1,09 men finns bara
  från 2017. `normal.mjs` har en egen kopia av våttemperaturformeln, och
  `unit.mjs` jämför den med appens.
- **Medianen och mellersta hälften, aldrig medelvärdet.** Kylan kommer i
  perioder: en vecka i början av december har noll kalla timmar de flesta år
  och över hundra några. Medelvärdet ser ut som en vanlig vecka men är det
  inte. "Mer/mindre kyla än vanligt" kräver att prognosen ligger mer än två
  timmar utanför mellersta hälften.
- **Källan ska stå i appen**: Open-Meteo (CC BY 4.0), ECMWF för ensemblen och
  Copernicus (ERA5) för normalen, i infotexten "Var siffrorna kommer ifrån".
  Licenserna kräver det.

## Snödjup och barmark

Snödjup = snöyta − barmark, ruta för ruta. Fliken **Snödjup** har än så länge
bara barmarken. Snömätningen görs i Snökoll, för inloggade (beslutat 28
november, i drift sedan 2 december): pucken sitter på pistmaskinen.

**Originalet till barmarken är Snökolls `app/barmark.json`** sedan 29
november. `barmark.json` här är fryst. Ett nytt barmarkspass räknas fram med
verktygen här (Läs in mätning, Uppdrag) men läggs in i Snökoll, annars räknar
snödjupet mot gammal mark utan att det syns. Flikarna Snödjup och Uppdrag tas
bort härifrån när Snökoll har fått samma verktyg, inte före.

Flikarna syns bara inom `BUILTIN_RANGE` från Sparbanksspåret sedan version 31
(`showBareTabs`, anropas av `resolveTrack`). En klubb i Arvika såg förut
Lidköpings mark och uppdrag. Bara platsen avgör, inte demoläget.

Fältinstruktionen ligger i `docs/barmarksmatning.md`.

Pistmaskinen (Kristian mätte 12 december): fräsen är 313 cm, banden 95 cm
vardera och 280 cm över ytterkanterna. Pucken satt ungefär mitt över höger
band till och med 22 december. Sedan 23 december sitter den 0,76 m till
vänster om maskinens mitt. Antennhöjden för varje period står i Snökolls
`docs/rtk-livematning.md`. Efterberäknade maskinpass ligger i `matdata/` (`ppk-2026-12-09-spar`,
`pos-2026-12-06`, `pos-2026-12-02`). Analysen av vändningarna, som Snökolls
förarvy bygger på, ligger i `matdata/vandningar-2026-12-12/`.

De första idéerna — `koncept_och_ux_f_r_sn_djupsm_tning.md` och en
TypeScript-modul — ligger i `matdata/ideer/`, utanför git. De låg publikt i
roten till version 23 och säger emot det som gäller nu på flera punkter:
brunn 7-locket som nollpunkt, höjder i RH2000, ett helt rutnät i ett
Firestore-dokument. Läs dem som bakgrund, inte som beslut.

- **Rutnät** på en meter med origo i brunn 7, via `bareXY`/`bareLatLon` och
  WGS84-värdena i `BARE_M`. Allt som hamnar i rutnätet ska gå genom dem.
  Origo (`BARE_ORIGIN`) är brunn 7 som den mättes med mobilen och står fast
  när brunnarna mäts om — filerna sparar bara rutornas nummer, så en flyttad
  origo flyttar all barmark i sidled.
- **Höjderna är ellipsoidhöjder mot Swepos-stationen LIDK**, med stationens
  koordinater låsta i `docs/ppk-lidk.conf`. Alla pass räknas mot samma punkt
  och hamnar i samma höjdsystem. Ändra aldrig koordinaterna mitt i en säsong.
  Höjden är inte RH2000, och den är vad pucken visar liggande på marken —
  fascentrum några centimeter upp ingår och tar ut sig mot snöytan. Förut var
  brunn 7-locket nollpunkt (format `snoprognos-barmark-1`), men det står under
  tallar och gav ingen användbar fix i provpasset 10 november.
- **LIDK:s antennmodell saknas, och det är meningen att den ska fortsätta
  saknas.** `ppk-lidk.conf` har bara antennhöjden 7,1 cm (`ant2-antdelu`),
  inte modellen för LIDK:s antenn (JNSCR_C146-22-1, fascentrum 8,9 cm på L1
  och 11,9 på L2). Alla höjder blir därför ungefär 10 cm för låga — barmark,
  snöyta och lock lika, så det tar ut sig i snödjupet. Provat 20 december:
  med modellen blev alla lock 9,7 cm högre. Lägg inte in den mitt i en
  säsong, då hamnar nya pass 10 cm över den gamla barmarken. Görs det mellan
  två säsonger måste barmarken räknas om med samma inställning.
- **onocoy visar 16–17 cm högre än LIDK-systemet.** Brunnsrundan 20
  december: samma lock samma minut gav onocoy +16 till +19,5 cm (median
  +17) mot efterberäkningen, i sidled lika inom 1–2 cm. Ungefär 10 cm är
  antennmodellen ovan, resten ligger på onocoys sida och har ingen känd
  orsak. Locken hade inte rört sig sedan 15 november (−3,5 till +1,6 cm).
  Snökoll drar av det med "Rättning i höjd" 0,16 under Admin →
  Pistmaskinen. Kvällspasset samma dag: live minus efterberäkningen −0,8 cm
  i median med rättningen, +15,2 utan. Korrektionerna kom från station 0020
  (GGA fält 14) hela kvällen. Byter onocoy station kan skillnaden ändras —
  mät ett par lock före passet.
- **GLONASS-heltalen är av** i `ppk-lidk.conf`. LIDK är en Septentrio, pucken
  en u-blox, och heltalen låstes fel för pucken på marken bredvid
  fyrhjulingen 11 november — antennhöjden blev 16 cm för låg och kontrollen
  gick inte ihop. Sätt inte tillbaka fix-and-hold. RTKLIB tappar mappen i en
  sökväg som börjar med `..`, så basens fil måste ligga i passmappen.
- **Kalibreringen läses ur loggen** i fältinstruktionens ordning: marken,
  fästet (skillnaden är antennhöjden), körning, stopp, marken igen
  (kontrollen). Allt på ett ställe med fri himmel, var som helst. Stoppet
  före kontrollen klipper bort punkterna medan pucken bärs i handen — utan
  det hamnar handhöjden i rutnätet. Ett tankstopp mitt i passet följs inte av
  marken och räknas inte som kontroll. Föraren sitter på under fästet och
  stoppet, så att fjädringen står som under körningen; tumstocken mäts innan
  och kan därför visa någon centimeter mer än antennhöjden.
- **Marken 4 minuter i början och 5 i slutet**, och pucken ligger på marken
  redan medan den startar. RTKLIB:s kombinerade lösning litar bara på fix
  som både framåt- och bakåtberäkningen har. Med två minuter 11 november hade
  marken i början bara bakåt-fix (framåt tappade den när pucken flyttades) och
  marken i slutet bara framåt-fix (bakåt börjar från noll där). Antennhöjden
  blev 98,3 cm i början och 102,5 i slutet, tumstocken 102. 15 november, med
  de längre stunderna, hade båda ändarna fix åt båda hållen — och ändå 98,8
  cm i början och 104,5 i slutet. Skillnaden är alltså verklig och åt samma
  håll båda gångerna. Appen räknar med början. Med det
  stämmer passen inbördes: i 885 rutor som båda körde skiljer de 1,4 cm i
  median, hälften inom −4 till +1,4 cm. Snöytan ska räknas på samma sätt.
- **Pucken på marken är kalibreringens svaga punkt.** 16 november gav
  kalibreringen 104,6 cm (103,6 i slutet, tumstocken 103), och passet hamnade
  5,0 cm under barmarken i de 778 rutor som fanns sedan tidigare, lika mycket
  vid alla brunnar. Fyrhjulingen stod på samma ställe som 11 november, och
  fästet visade samma höjd inom 1 cm. Pucken på marken bredvid skilde 5 cm.
  Felet kommer alltså från var och hur pucken ligger på marken (tuvor,
  grus), ±3 cm, inte från GPS:en. Passet lades mot barmarken med 99,6 cm;
  kalibreringens värde står som `calibrated` i `files`. Överlappar ett nytt
  pass barmarken, jämför och lägg det mot den. Snöytan har ingen barmark att
  läggas mot, så där går kalibreringsfelet rakt in i snödjupet. Den behöver
  en fast punkt som visar samma höjd varje gång.
- **Ingen fixlampa via BLE.** RAWX går över Bluetooth, men låsta faser,
  C/N0 och fasbrott var desamma i fix och float 11 november, också där
  träden gav falska fixar. Försök inte bygga en.
- **Mätpassguiden** (Snödjup) sparar sitt läge i `snowGuide` och räknar tid
  från klockslag, så att en omladdning eller en nedsaktad timer inte tappar
  bort var man var. `reloadForUpdate` väntar medan guiden pågår. Pucken läses
  via Bluetooth LE med Nordics UART-tjänst — det klassiska SPP, puckens
  förval, kan webbläsaren inte.
- **Bara fix** och höjdosäkerhet under fem centimeter. Float ger decimeterfel.
- **Kanterna körs, mellan dem räknas marken fram** (`bareFill`). Ytterkanten,
  innerkanten i vändslingorna och utfyllnad över åsar och dalar — inte ett
  varv per meter, som appen först räknade med. Höjden räknas rakt fram mellan
  två mätta rutor längs rader, kolumner och diagonaler, upp till
  `BARE_SPAN` 10 m; 10–20 m blir "fyll ut". Bara tvärs över linjerna, minst
  45° mot dem: inne i en kurva gick en rad annars från innerkanten och
  tillbaka, och skogen innanför blev gata. Provet på passet 11 november (en
  del dold i taget, framräknad ur resten) gav 3,5 cm i mitten och 9 cm för
  nio av tio rutor, nästan oberoende av avståndet — samma som där två varv
  korsar varandra. Områden utan spårgata ritas i appen och hoppas över.
- **Uppdrag** (`bareMissions`, fliken Uppdrag): fixlösa bitar som inget
  runtom täcker, för breda mellanrum, och kanter som inte körts inom 5 m från
  en brunn. Små bitar slås ihop eller visas bara på kartan — passet 11
  november gav annars över trettio uppdrag.
- **Lagring:** färdig barmark i `barmark.json` i roten; inläst men inte sparad
  i localStorage (`snowBareDraft`). Filen har också `nofix`, rutor som kördes
  utan fix, `areas`, områden utan spårgata, och `redo`, ändrad mark. Börja om
  behåller områdena. Mätloggar i `matdata/`, som inte följer med till git.
- **Utkastet får inte skugga filen.** Fram till version 22 gick utkastet
  alltid före `barmark.json`: en telefon som läst in ett pass eller ritat ett
  område fick aldrig nyare barmark, och utkastet skapades även när fel fil
  valdes. Nu minns utkastet vilken utgåva av filen det byggdes på (`base`,
  `bareStamp`). Har filen ändrats och utkastet inget eget pass gäller filen,
  med egna ritade områden kvar; har utkastet ett eget pass står det kvar och
  appen säger till (`bareAppNewer`). Samma pass (namn och tid) läses inte in
  två gånger.
- **Ändrad mark** (`bareRedo`, `redo`): nya pass läggs ihop med gamla som
  medelvärde, så schaktad eller fylld mark måste tas bort innan den mäts om —
  annars drar de gamla rutorna ommätningen halvvägs tillbaka. Området läggs in
  i `barmark.json` (ingen knapp i appen än), rutorna inom det tas bort, och
  `addSurvey` hoppar över mätningar från före `since` där. Uppdraget Mät om
  står kvar tills fyra femtedelar av området är mätt eller framräknat;
  hålet syns inte som något annat uppdrag, eftersom framräkningen bara går
  tvärs över linjerna. Lägg området som höljet runt det täckta, annars räknas
  skogen bredvid in och uppdraget går aldrig bort. Första: vallen tvärs över
  spåret 15–20 m norr om brunn 2, 10–15 cm hög, schaktad 15 november efter
  passet.
- **Ingen databas och ingen inloggning här**, och det ska det inte bli. Appen
  är öppen för andra klubbar. Allt som kräver inloggning görs i Snökoll.

## Kopierat till Snökoll

Snökoll (`snowgun-controlsystem`, privat repo) är klubbens egen app. Ingen kod
läser mellan repona, men delar av räkningen är kopierad dit. Ändras något av
det här ska Snökoll följa med, och tvärtom. Rättningen av `achievableQuality`
28 november (avrundning uppåt) missades där på just det viset.

| Här | Ägs av |
|---|---|
| Våttemperatur, startgränser, `capacity`, `achievableQuality`, drift och vindgränser | Snöprognos |
| `BUILTIN_WELLS` och `BUILTIN_TRACK` | Snöprognos |
| `BARE_ORIGIN`, `BARE_M` och `bareFill` | måste vara lika i båda |
| `barmark.json` | Snökoll, fryst här |

Snökoll har kvar den gamla spårlinjen. Den byts efter säsongen, eftersom
sträckornas nummer i historiken räknas från linjens första punkt.

`matdata/` och `verktyg/` används för Snökolls mätpass också. Skripten där har
fasta sökvägar hit, så flytta inte mapparna utan att gå igenom dem.

## Fallgropar som redan kostat tid

- **Tidszon.** Open-Meteo levererar UTC utan zonmarkering som standard, och
  JavaScript tolkar en sådan sträng som lokal tid. Hela prognosen hamnade en
  till två timmar fel. Lösningen är `timeformat=unixtime`. Ändra aldrig till
  ISO-format.
- **Flex-shrink.** Knappar i en flexrad krymper under sitt innehåll om man
  inte sätter `flex:0 0 auto`. Texten rann ut över knapparna.
- **Död kod efter en tidig retur.** Kartans klickhanterare registrerades
  aldrig eftersom ett `return true;` hamnade före den. Appen gick inte att
  placera kanoner med på flera dagar innan någon märkte det.
- **Varvsömmen.** Varvdetekteringen måste välja ett varv som täcker 95 % av
  hela loggen. Kortaste slutna slingan ger en delslinga; första paret inom
  tjugo meter ger ett synligt hål i spåret.
- **OpenStreetMaps kartrutor** blockeras om Referer strippas, och deras policy
  ber appar med tung användning att gå någon annanstans. Flygbild från Esri är
  förval, OSM alternativ med `referrerPolicy` satt.
- **Täckning i svängar.** Ett aggregat bedöms mot hela den sammanhängande
  sträcka det når, inte mot närmaste segment, och täckningen klipps mot
  räckvidden. Annars räknas den parallella returslingan in.
- **Demoläget är klibbigt.** `useBuiltinTrack` sätter en flagga som visar
  Sparbanksspåret var man än är. Den är bara till för demoknappen. För att ta
  bort ett inläst spår används `clearUserTrack`, annars följer Sparbanksspåret
  med till Arvika.
- **Första besöket.** `ensureDefaultFavorite` sparar förvalet redan vid
  starten, så "ingen sparad plats" går bara att läsa före den. Raden om att
  prognosen gäller Lidköping har därför en egen flagga (`snowFirstVisit`).
- **Inbyggda frågerutor.** `alert`, `confirm` och `prompt` visas inte i
  förhandsvisningen i Claude-appen, i vissa installerade appar eller i
  Messengers webbläsare — de svarar nej eller tomt direkt och knappen ser död
  ut. Rensa kanoner och fem andra knappar gjorde ingenting på det viset. Använd
  `ask()`/`tell()` (appens egen ruta) eller `armConfirm()` (tryck två gånger).
  `unit.mjs` fäller den som använder de inbyggda.
- **En klickhanterare på en Leaflet-markör som ritar om kartan** stänger
  markörens ruta direkt — Leaflet stänger rutan när markören tas bort. Därför
  gick det inte att ta bort enskilda kanoner.
- **Gamla hämtningar.** Ett långsamt svar för en plats man lämnat får inte
  skriva över den nya. `fetchData` har en bricka (`fetchToken`) och läser
  färdigt svaret innan något skrivs.
- **Dragbara brunnar.** Brunnarna gick att dra, och på en telefon räcker det
  att panorera kartan med fingret på en brunn. Brunn 1 hamnade fel utan att
  någon märkte det, och den sparade listan tog sedan över anläggningens.
  Brunnarna är låsta nu (`movingWellId`, Flytta i rutan). `wellChanges` visar
  under kartan vad som skiljer sig, och Återställ brunnarna tar bort den
  sparade listan.
- **Kartan utan prognos.** `renderPlan` slutade förut när det inte fanns
  väderdata, så utan nät vid spåret blev kartan tom. Allt som behöver `pt`
  måste klara att den är `null`.
- **Text utifrån som HTML.** Namnet i en GPX-fil skrevs ut med `innerHTML`
  och sparades i telefonen, så en specialgjord fil körde kod varje gång
  kartan ritades. Allt som inte är skrivet i koden — spårnamn, filnamn,
  söktext, `why` i `barmark.json` — går genom `esc()` innan det blir HTML.
- **Platsbyte utan nät.** Den gamla platsens prognos stod kvar under den nya
  platsens namn när hämtningen misslyckades. Alla platsbyten går genom
  `placeChanged`, som tömmer prognosen om den hör till en annan plats
  (`dataPlace`). Felraden ligger ovanför flikarna, inte inne i Graf.
- **Riktningsrådet** ("Vrid N° åt vänster") räknas mot dit kanonen pekar
  (`plumeShape`), inte mot spårets riktning. Förut var rådet detsamma hur
  kanonen än stod, och tvärtom för en kanon riktad mot listans ordning.
- **Enstaka aggregat utanför spåret.** Beskedet räknar med medianen över
  aggregaten, kartan med varje aggregat för sig. `gunsOffTrack` säger till
  när något aggregat blåser snön utanför fast medianen är bra — i beskedet
  överst och under kartan — utan att ändra timmens färg. Den ersatte en rad
  om att "tvärvinden varierar längs spåret", som bara visades vid stopp; på
  en sluten slinga varierar den alltid, så vänd inte bara på ett sådant
  villkor.
- **Varvsömmen i täckningen.** `gunCoverage` går förbi sömmen på en sluten
  slinga. Sömmen ligger 4 m från brunn 14, där en fläkt "täckte 39 m".
- **Grafens startanimation.** Huvudgrafen skapas med hela prognosen och
  flyttas direkt till vald vy utan animation, men Chart.js startanimation
  löpte vidare mot de gamla lägena. Från version 25, när prognosen blev 16
  dygn, stod kurvor, gränslinjer och den grå ytan fel på telefonen tills
  någon drog i grafen. Huvudgrafen har `animation: false` sedan version 27.
- **Grafen i ett hörn.** När appen legat i bakgrunden kastar telefonen
  ritytans innehåll och återställer den tom, med skalan tillbaka på 1. Chart.js
  sätter skalan (skärmens pixeltäthet) bara när grafen byter storlek, så nästa
  omritning hamnade i en halv eller en tredjedels storlek uppe till vänster och
  stod kvar så tills prognosen hämtades om. `fitGuardPlugin` rättar skalan före
  varje ritning, och `redrawCharts` ritar om när appen kommer fram och vid
  `contextrestored`. Felet framkallas i en webbläsare med
  `mainChart.ctx.reset(); mainChart.update('none')`. Rättat i version 30 utan
  att ha setts på telefonen först — stäm av mot Kristians bild om det kommer
  tillbaka.
- **Ingen uppdateringsknapp.** ↻ överst byttes mot Dela i version 30.
  Prognosen hämtas vid start, var femtonde minut medan appen syns, när den
  kommer fram med en prognos äldre än tio minuter (`refreshIfStale`,
  `STALE_AFTER`) och när nätet kommer tillbaka (`online`). Efter ett
  misslyckat försök (`fetchFailed`) väntar den inte på åldern, och felraden
  har Försök igen. Ingen text får be användaren trycka på en knapp som inte
  finns; `unit.mjs` fäller ↻ utanför kommentarer.
- **Aggregat ändrar mer än kartan.** Placeras, flyttas eller tas en kanon
  bort ska `gunsChanged` anropas, så att körfönster och grafer följer med.
- **En sparad brunnslista tar över för gott.** Är brunnarna desamma som
  anläggningens sparar `persistWells` därför ingen egen lista. Ersätt
  brunnarna behåller väderstationen och reserven på brunnens nummer, och
  Numrera från söder kräver två tryck. Knapparna för att lägga in brunnar
  ligger hopfällda under Redigera brunnar.
- **Service workern sparade varje sida som startsida.** Den som öppnade
  `barmark.json` i webbläsaren fick den som app nästa gång utan nät. Bara
  `/` och `index.html` sparas som startsida.
- **Pulsloggen.** `sparbanksparet-20260130.gpx`, en rå klockexport med puls
  och klockslag, låg publikt i repot utan att användas. Borttagen 28
  november; den finns kvar i historiken. Lägg aldrig råa klockloggar i
  repot — de hör hemma i `matdata/`.

## Testning

`node unit.mjs` kontrollerar siffrorna: våttemperatur, startgränser, drift,
körfönster, varvdetektering, täckning, brunnar, lagring, Kyla framåt
(ensemblen, banden, veckorna, ett vanligt år) och service worker. Den påhittade hämtningen
svarar med `weather()`, `ensembleData()` eller `weeklyData()` efter adressen;
`normalData()` gör en påhittad `normal.json` med 366 dygn, så att testerna
går året runt.
Ska gå igenom före varje commit. Tester märkta KÄNT FEL visas som
"todo" och fäller inte körningen — ta bort markeringen när felet är rättat.

jsdom installeras lokalt utan paketfiler:
`npm install --no-save --no-package-lock jsdom`. Det hamnar i `node_modules/`,
som är ignorerad.

Inga riktiga nätanrop i testerna — Chart.js, Leaflet och fetch stubbas.

## Publicering

GitHub Pages serverar direkt från `main`, gren-läge, root. Det finns inget
eget arbetsflöde och ska inte behövas. Ladda upp, så är det ute inom någon
minut.

**Höj `VERSION` i `sw.js` och `APP_VERSION` i `index.html` vid varje utgåva.**
Annars kan de som installerat appen bli kvar på gammal kod. `unit.mjs` fäller
den som bara höjer den ena. `APP_VERSION` står under Om appen, så att man kan
se vilken version telefonen kör.

**Andra klubbar** får använda och kopiera appen (`LICENSE`, MIT). Läggs något
nytt till som är låst till Sparbanksspåret ska det in i tabellen under Väg B i
`README.md`.

**Biblioteken har kontrollsumma.** Chart.js, Leaflet och de andra hämtas från
jsDelivr med låst version, hela sökvägen till filen och `integrity` i
`index.html`. Samma adresser står i `LIBS` i `sw.js`, som hämtar dem redan
vid installationen — annars saknas de första gången appen öppnas utan nät,
och utan Chart.js startar den inte. Byts en version: räkna om summan
(kommandot står i `index.html`) och ändra på båda ställena. `unit.mjs` fäller
den som ändrar bara det ena. `barmark.json` och `normal.json` ligger i
`SHELL` av samma skäl.

**En gång om året, i maj** när vintern är slut: flytta `FIRST`/`LAST` i
`normal.mjs` en vinter fram, kör `node normal.mjs` och ge ut en ny version.
Annars blir "ett vanligt år" sakta äldre.

En installerad app laddas nästan aldrig om — telefonen håller den vid liv.
Därför frågar appen efter en ny service worker när den kommer fram på
skärmen och laddar om när den nya tagit över (`reloadForUpdate`). Den första
utgåvan med det var version 10; äldre installationer måste startas om för
hand en gång.

**Länkbilden** `preview.png` (det som visas när länken delas) är en skärmbild
av appen i 1200 × 630, tagen med Chrome utan fönster i 750 × 394 och skala
1,6. Byts den ska `?v=` i `og:image` i `index.html` ändras, annars visar
Messenger och andra den bild de har sparad.

Testa lokalt med en enkel server, till exempel `python -m http.server 8000`,
och öppna `http://localhost:8000`. Service worker, geolocation och
installationsprompten kräver säker kontext, och localhost räknas som sådan —
men `file://` gör det inte.

## Användaren

Kristian i snögruppen. Inte programmerare, men tekniskt påläst och van vid
anläggningen. Förklara vad en ändring gör och varför, inte bara att den är
gjord. Han hittar fel som inte syns i koden — lyssna när han säger att något
inte stämmer med verkligheten.

## Två vägar in i samma fil är den farligaste buggen

Den 1 november skrevs en hel commit bort — kanonernas riktningsspets, de egna
frågerutorna och rättningen av att en kanons ruta stängdes direkt — eftersom en
äldre `index.html` laddades upp via GitHubs webbgränssnitt ovanpå arbete som
gjorts i Claude Code. Uppladdningen ersätter filen rakt av och varnar inte för
att den är äldre.

Projektet redigeras därför i Claude Code. Kommer en fil utifrån: `git pull`
först, läs `git log` och jämför, lägg ändringen ovanpå. Ladda aldrig upp en
fil som byggts på något annat än aktuell HEAD.
