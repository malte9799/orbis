# 📚 Datenquellen & Links

Alle Daten, Dienste und Medien, die Orbis nutzt – nach Themen sortiert, mit Link, Verwendungszweck und
(soweit bekannt) Lizenz. Zurück zur [Startseite](../README.md).

**Legende:** 🟢 frei, ohne Anmeldung · 🔑 optional mit kostenlosem Schlüssel · 🌐 über den
[Daten-Proxy](../README.md#-deployment) (CORS/Drosselung) · 📦 als Snapshot im R2-Bucket (Pipeline: Orbismap/data) ·
🚫 nur nicht-kommerzielle Nutzung

> Die Rohdaten stammen von den jeweiligen Anbietern. Für Warnungen gelten immer die amtlichen Stellen.
> Die Lizenzangaben sind eine Orientierung, keine Rechtsberatung – maßgeblich sind die Bedingungen der Anbieter.

## Inhalt

1. [Wetter & Vorhersage](#1-wetter--vorhersage)
2. [Radar & Satellit](#2-radar--satellit)
3. [Warnungen & Katastrophen](#3-warnungen--katastrophen)
4. [Erde & Umwelt](#4-erde--umwelt)
5. [Meer & Gewässer](#5-meer--gewässer)
6. [Luftraum & Raumfahrt (Erde)](#6-luftraum--raumfahrt-erde)
7. [Verkehr & Verkehrsnetze](#7-verkehr--verkehrsnetze)
8. [Kameras & Radio](#8-kameras--radio)
9. [Infrastruktur](#9-infrastruktur)
10. [Politik & Wahlen](#10-politik--wahlen)
11. [Basiskarten, Gelände & Geokodierung](#11-basiskarten-gelände--geokodierung)
12. [Weltall: Daten, Karten & Texturen](#12-weltall-daten-karten--texturen)
13. [3D-Modelle](#13-3d-modelle)
14. [Software & Bibliotheken](#14-software--bibliotheken)
15. [Optionale Schlüssel](#15-optionale-schlüssel)
16. [Zeugen-Karte (Dokumentation)](#16-zeugen-karte-dokumentation)

---

## 1. Wetter & Vorhersage

| Anbieter | Verwendung in Orbis | Zugang |
|---|---|---|
| [Deutscher Wetterdienst – ICON global](https://opendata.dwd.de/weather/nwp/icon/grib/) | **Wetterkarten** (Wind, Böen, Temperatur, gefühlt, Feuchte, Taupunkt, Niederschlag, Bewölkung, Luftdruck, Schnee, CAPE) und Vorhersage-Seitenkarte: Modell-Rohdaten (GRIB2, 13 km, 72 h), per [GitHub-Action](../.github/workflows/wetter.yml) in 0,125°-Kacheln gewandelt und über einen Cloudflare-Worker ausgeliefert; Format: [WETTERDATEN-FORMAT.md](WETTERDATEN-FORMAT.md), Plan: [PLAN-GRIB-WETTERKARTEN.md](PLAN-GRIB-WETTERKARTEN.md) | 🟢 📦 CC BY 4.0 (Quellenangabe „Deutscher Wetterdienst, ICON, verändert“) |
| [Mapzen Terrain Tiles](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) (AWS Open Data) | Geländehöhen (Terrarium, Zoom 5) für die Höhenkorrektur der Temperatur und des Taupunkts in den Wetterkarten | 🟢 Quellenangaben siehe Link |
| [Open-Meteo](https://open-meteo.com) – [Forecast](https://open-meteo.com/en/docs) | Aktuelles Wetter, 48-h-Diagramm, 14-Tage-Vorhersage, Wind, UV, Sonnenzeiten; globales Modellraster für die Kartenebenen nur noch als **Rückfall**, wenn die ICON-Daten fehlen oder älter als 30 h sind (`?wx=0` erzwingt ihn) | 🟢 CC BY 4.0, 🚫 nicht-kommerziell, 10 000 Aufrufe/Tag |
| [Open-Meteo Air Quality](https://open-meteo.com/en/docs/air-quality-api) | Luftqualität & Pollen (Copernicus CAMS) | 🟢 Pflichtsatz „Generated using Copernicus Atmosphere Monitoring Service information“ |
| [Copernicus Atmosphere Monitoring Service](https://atmosphere.copernicus.eu) | Datengrundlage für Luftqualität & Pollen | 🟢 |
| [Open-Meteo Geocoding](https://open-meteo.com/en/docs/geocoding-api) | Ortssuche | 🟢 |
| [Photon](https://photon.komoot.io) (komoot, OpenStreetMap) | Suche nach Adressen, Straßen und Sehenswürdigkeiten, ergänzend zur Ortssuche | 🟢 ODbL, Fair Use |
| [BigDataCloud](https://www.bigdatacloud.com/free-api/free-reverse-geocode-to-city-api) | Ortsname zum **eigenen** Standort (Reverse-Geocoding) – laut Fair-Use-Regel nur für den Gerätestandort erlaubt | 🟢 |
| [Nominatim](https://nominatim.org) (OpenStreetMap) | Ortsname zu einem Kartenklick | 🟢 ODbL, max. 1 Anfrage/s |
| [Bright Sky](https://brightsky.dev) (Deutscher Wetterdienst) | Amtliche Unwetterwarnungen Deutschland | 🟢 |
| [Deutscher Wetterdienst (DWD)](https://www.dwd.de) | Warnungen, Datengrundlage von Bright Sky | 🟢 DWD-Nutzungsbedingungen |
| [NWS – api.weather.gov](https://www.weather.gov/documentation/services-web-api) | Unwetterwarnungen USA, Tornado-/Unwetterwarnungen auf der Karte | 🟢 gemeinfrei |
| [NOAA Storm Prediction Center](https://www.spc.noaa.gov/climo/reports/) | Tornado-Meldungen USA | 🟢 gemeinfrei |
| [OpenWeatherMap](https://openweathermap.org) | Zusätzliche hochauflösende Wetterkarten | 🔑 |
| [ECCC MSC GeoMet – OGC API](https://api.weather.gc.ca) (`aqhi-observations-realtime`) | Luftqualität Kanada: Air Quality Health Index von ~120 Messstationen, stündlich | 🟢 Open Government Licence – Canada |

## 2. Radar & Satellit

| Anbieter | Verwendung in Orbis | Zugang |
|---|---|---|
| [RainViewer](https://www.rainviewer.com/api.html) | Regenradar weltweit (letzte 2 h) – seit 2026 auf Zoom 7 beschränkt; eigener RainViewer-kompatibler Server möglich, z. B. [LibreWXR](https://github.com/JoshuaKimsey/LibreWXR) | 🟢 🚫 |
| [DWD Radar](https://maps.dwd.de) | Radar Deutschland (5 min, 1 km) | 🟢 |
| [Iowa Environmental Mesonet](https://mesonet.agron.iastate.edu) (NOAA NEXRAD) | Regenradar-Mosaik USA | 🟢 |
| [Environment Canada – GeoMet](https://eccc-msc.github.io/open-data/msc-geomet/readme_en/) | Regenradar und Schneeradar Kanada (1 km) | 🟢 Open Government Licence |
| [Finnish Meteorological Institute](https://en.ilmatieteenlaitos.fi/open-data) | Regenradar Finnland (1 km, 5 min) und 24-h-Regensumme | 🟢 CC BY 4.0 |
| [NOAA MRMS (opengeo.ncep.noaa.gov)](https://www.nssl.noaa.gov/projects/mrms/) | Regenradar Alaska, Hawaii, Puerto Rico, Guam | 🟢 |
| [Japan Meteorological Agency](https://www.jma.go.jp/bosai/nowc/) | Niederschlagsradar Japan (5 min) und Nowcast (+60 min) | 🟢 |
| [DWD WMS](https://maps.dwd.de) | Radar-Nowcast Deutschland (WN-Produkt, 2 h) | 🟢 CC BY 4.0 |
| [DWD Open Data – RV-Komposit](https://opendata.dwd.de/weather/radar/composite/rv/) | Rohraster 1 km, 5 min, Analyse + 120 min Nowcast (HDF5); geprüfte Quellen siehe [RADAR-QUELLEN.md](RADAR-QUELLEN.md) | 🟢 CC BY 4.0 |
| [EUMETSAT View](https://view.eumetsat.int) | Satellitenbild Infrarot (Wolken) und Konvektions-RGB (Gewitter) – WMS; **expliziter `TIME`-Parameter nötig**, sonst rendert der Server je Tile einen anderen Scan und die Zoomstufen passen nicht zusammen (IR-Komposit: 3-stündlich, ~2 h Verarbeitungslatenz; Konvektions-RGB: 15 min, ~20 min) | 🟢 |
| [NOAA nowCOAST](https://nowcoast.noaa.gov) – Satellit (`goes_longwave_imagery`) | Wolken Amerika: GOES-19/18-Infrarot, alle 5 min, ~2 km | 🟢 gemeinfrei |
| [NOAA nowCOAST](https://nowcoast.noaa.gov) – Blitze (`ldn_lightning_strike_density`) | Blitzdichte der letzten 15 min, ~8 km, Amerika und Pazifik (aus Vaisala NLDN/GLD360, als NOAA-Produkt weitergebbar) | 🟢 |
| [NASA GPM IMERG](https://gpm.nasa.gov/data/imerg) (über GIBS) | Niederschlag aus Satellitendaten | 🟢 |
| [NASA GIBS](https://earthdata.nasa.gov/eosdis/science-system-description/eosdis-components/gibs) | Tagesbild (VIIRS), Nachtlichter (Black Marble), Vegetation (NDVI), Bodentemperatur, Schneedecke, Aerosole, Chlorophyll, Meerestemperatur (GHRSST MUR), Meereis (AMSR2) | 🟢 |

## 3. Warnungen & Katastrophen

| Anbieter | Verwendung in Orbis | Zugang |
|---|---|---|
| [NINA / BBK](https://warnung.bund.de) | Bevölkerungswarnungen (MoWaS, KATWARN, BIWAPP, Hochwasser, Polizei) | 🟢 |
| [NASA EONET](https://eonet.gsfc.nasa.gov) | Naturereignisse: Waldbrände, Stürme, Vulkane, Fluten, Dürren, Eis | 🟢 |
| [NASA FIRMS](https://firms.modaps.eosdis.nasa.gov) | Feuer-Hotspots (Raster bzw. anklickbare Punkte) | 🔑 `FIRMS_MAP_KEY`, 📦 |
| [GDACS](https://www.gdacs.org) | Weltweite Katastrophenwarnungen (Zyklone, Fluten …) | 🟢 |
| [NOAA NHC / CPHC](https://www.nhc.noaa.gov) ([Tropical Weather Summary MapServer](https://mapservices.weather.noaa.gov/tropical/rest/services/tropical/NHC_tropical_weather_summary/MapServer)) | Hurrikane im Atlantik und Nordpazifik: Prognosepunkte, -pfad und Unsicherheitskegel des letzten Berichts, bisheriger Zugweg | 🟢 gemeinfrei |
| [USGS Earthquake Hazards](https://earthquake.usgs.gov/earthquakes/feed/) | Erdbeben weltweit ab M 2,5 | 🟢 gemeinfrei |
| [EMSC / SeismicPortal](https://www.seismicportal.eu) · [EMSC](https://www.emsc-csem.org) | Erdbeben Europa ab M 1,5 | 🟢 |
| [NOAA Tsunami Warning Centers](https://www.tsunami.gov) | Tsunami-Meldungen (7 Tage) | 🟢 📦 |
| [NIFC WFIGS](https://data-nifc.opendata.arcgis.com) | Waldbrand-Flächen USA | 🟢 |
| [Smithsonian Global Volcanism Program](https://volcano.si.edu) | Alle ~1.300 Vulkane mit letztem Ausbruch | 🟢 📦 |
| [Blitzortung.org](https://www.blitzortung.org) | Blitze live, letzte 15 min weltweit (inoffizieller WebSocket) | ⚠️ nur privat/Unterhaltung, nicht für Warnungen; Rohdaten nur mit Erlaubnis des Betreibers – Erlaubnis ausstehend |
| [BfS ODL-Messnetz](https://odlinfo.bfs.de) | Radioaktivität (Ortsdosisleistung) Deutschland | 🟢 DL-DE 2.0 |
| [STUK](https://www.stuk.fi/en) via [FMI Open Data](https://en.ilmatieteenlaitos.fi/open-data) (WFS `stuk::observations::external-radiation::latest::multipointcoverage`) | Radioaktivität (Ortsdosisleistung, 10-Min-Mittel) Finnland, ~250 Stationen | 🟢 [CC BY 4.0](https://en.ilmatieteenlaitos.fi/open-data-licence), Namensnennung „Säteilyturvakeskus STUK / Ilmatieteen laitos (FMI)“, 📦 |
| [Health Canada Fixed Point Surveillance Network](https://maps-cartes.services.geo.ca/server_serveur/rest/services/HC/fpsn_en/MapServer) (Geo.ca) | Radioaktivität (Ortsdosisleistung) Kanada, ~80 Stationen; Messwerte älter als 48 h werden verworfen | 🟢 [Open Government Licence – Canada](https://open.canada.ca/en/open-government-licence-canada), Namensnennung „Health Canada“, 📦 |
| [Strålsäkerhetsmyndigheten (SSM) Gammastationer](https://karttjanst.ssm.se/gammastationer) | Radioaktivität (externe Gammastrahlung, Stundenmittel) Schweden, 28 Stationen; Stationsregister (Koordinaten) über [Miljödatasamverkan/Naturvårdsverket](https://stationsregister.miljodatasamverkan.se/) (CC0) | 🟢 öffentliche Behördendaten, Namensnennung „Strålsäkerhetsmyndigheten (SSM)“, 📦 |
| [NUSC Radiation Monitoring Center](https://www.nusc.gov.tw/) / [data.gov.tw](https://data.gov.tw/dataset/119233) | Radioaktivität (Umgebungsstrahlung, Echtzeit) Taiwan, 63 Stationen (µSv/h, alle 5 min) | 🟢 [Open Government Data License, version 1.0 (OGDL-Taiwan-1.0)](https://data.gov.tw/license), Namensnennung „NUSC Radiation Monitoring Center (Taiwan)“, 📦 |
| [Safecast](https://safecast.org) · [Karte](https://map.safecast.org) | Radioaktivität weltweit | 🟢 CC0, 📦 |

### Radioaktivität – weltweit recherchierte Quellen (Lizenz/Status)

Recherche-Notiz (Stand: 2026-05): Kandidaten für zusätzliche Ortsdosisleistungs-/Ambient-Gamma-Netze. **Status:** `integriert` = in Orbis eingebunden; `Kandidat (Schritt 1)` = dokumentierter Maschinenzugriff, Lizenz/Nutzungsregeln zu beachten; `prüfen` = Feed/Lizenz/Schema oder Nutzungsrechte noch nicht bestätigt; `nicht einbindbar` = rechtlich/vertraglich ungeeignet für die direkte Einbindung.

| Land/Quelle | Messnetz / Daten | Zugriff (recherchiert) | Lizenz / Nutzungsbedingungen | Status / Hinweise |
|---|---|---|---|---|
| 🇩🇪 [BfS ODL](https://odlinfo.bfs.de) | Ortsdosisleistung Deutschland (~1.700 Sonden, stündlich) | WFS `opendata:odlinfo_odl_1h_latest` (GeoJSON) | **DL-DE 2.0** | integriert |
| 🇫🇮 [STUK](https://www.stuk.fi/en) / [FMI Open Data](https://en.ilmatieteenlaitos.fi/open-data) | Externe Strahlung Finnland (~250, 10-Min-Mittel) | WFS stored query `stuk::observations::external-radiation::latest::multipointcoverage` | **CC BY 4.0**; Namensnennung „Säteilyturvakeskus STUK / Ilmatieteen laitos (FMI)“ | integriert |
| 🇨🇦 [Health Canada FPSN](https://maps-cartes.services.geo.ca/server_serveur/rest/services/HC/fpsn_en/MapServer) | Fixed Point Surveillance Network Kanada (~80) | ArcGIS MapServer Layer 1 (GeoJSON), Werte in nSv/h → µSv/h | **Open Government Licence – Canada (OGL-Canada)**; Namensnennung „Health Canada“ | integriert |
| 🌍 [Safecast](https://safecast.org) / [tt.safecast.org](https://tt.safecast.org/devices) | Echtzeitsensoren weltweit (Community) | JSON `/devices` (CPM → µSv/h mit Röhrenfaktor; veraltete/ungültige Werte filtern) | **CC0** | integriert |
| 🇯🇵 NRA [EnvRadDB / RAMDAS](https://www.envraddb.go.jp/en/) | Monitoring Posts / Umgebungsstrahlung Japan (kontinuierlich; `sampletypecds=22` = Monitoring Post) | [API](https://www.envraddb.go.jp/en/special/database/api/), [Guide (EN PDF)](https://www.envraddb.go.jp/common/pdf/api_en.pdf), `GET /ext/db/en/csv` (u. a. `sampletypecds`, `surveycds`); CSV-Spalten/Einheiten/Zeitstempel je Abfrage bestätigen | **Keine explizite CC-Lizenz genannt.** Pflicht-Nachweis: „Information provided by the Environmental Radiation Database“ (oder kombinierte Form); PDF-Nutzungsrichtlinien beachten. **Raten-/Volumenlimits** (Missbrauch kann Zugang sperren); Spezifikation kann sich ohne Vorankündigung ändern. **Weiterverbreitung/Snapshot-Bedingungen vor Einbindung prüfen.** | Kandidat (Schritt 1) |
| 🇪🇸 CSN [REA / REVIRA](https://rea.csn.es/) | Red de Estaciones Automáticas, Echtzeit-Gamma-Dosisleistung (nSv/h), ~185 Stationen; Austausch u. a. mit EURDEP/IRMIS | Karten-UI (`rea.csn.es`); **kein öffentlicher JSON/CSV-Bulk-Endpoint bestätigt** | **Explizite offene Lizenz auf der Karte nicht gefunden**; Wiederverwendung/PSI/Open-Data-Bedingungen und Quellenangabe bei CSN/Spanien prüfen | prüfen |
| 🇸🇪 [SSM Gammastationer](https://karttjanst.ssm.se/gammastationer) | Gammastrahlungsmessnetz Schweden (28 Stationen, Stundenwerte µSv/h) | `GET /data/getHistoryForStation?locationId=&start=&end=` (Unix-ms, JSON `values:[ [ts_ms, µSv/h], ... ]`); Stationskoordinaten aus dem [Stationsregister](https://stationsregister.miljodatasamverkan.se/) (datahost Strålningsmätningar SSM, **CC0**) | **Öffentliche Behördendaten (SSM)**; Namensnennung „Strålsäkerhetsmyndigheten (SSM)“. Nutzungsbedingungen der Karttjänst-API bei produktivem Einsatz beachten | integriert |
| 🇵🇱 PAA [PMS / monitoring.paa.gov.pl](https://monitoring.paa.gov.pl/maps-portal/) | Permanent Monitoring System, Gamma-Dosisleistung (auch historisch) | Kartenportal (separater Anwendungs-/Datendienst) | gov.pl: „All content published on this website is covered by a **Creative Commons Attribution 3.0 PL** license, unless stated otherwise.“ **Gilt diese CC BY 3.0 PL auch für die PMS-Messdaten/des Portals? Quellenangabe und Feed-Rechte separat prüfen.** | prüfen |
| 🇨🇿 SÚJB/SÚRO [MonRaS SVZ](https://sujb.gov.cz/aplikace/monras/tabulky/svz) | Sieť včasného zistenia, PFDE nSv/h (10-min/Stunde); NMP/Schnittstellen für Lieferanten | Tabellenseite; **keine bestätigte öffentliche Bulk-API/offene Lizenz** | **SÚJB/CZ-PSI/Open-Data-Bedingungen und Nutzungsrechte prüfen** | prüfen |
| 🇰🇷 KINS [IERNet](https://iernet.kins.re.kr/) | Integrated Environmental Radiation Monitoring Network, nahezu Echtzeit-Ambient-Gamma (245 Standorte laut KINS) | Webportal; **keine öffentliche Maschinen-API/Nutzungsbedingungen bestätigt**. `data.go.kr` enthält jährliche Erhebungs-DB (nicht Echtzeit-Dosisleistung) – Datensatzlizenz ggf. separat prüfen | **Wiederverwendung/API-Rechte unbestätigt** | prüfen |
| 🇹🇼 NUSC [Umgebungsstrahlung Echtzeit](https://data.gov.tw/dataset/119233) | 63 Monitoring-Stationen (RMC), Echtzeit-Umgebungsstrahlung (µSv/h, alle 5 min) | CSV `https://www.nusc.gov.tw/open/gammamonitor_u.csv` (UTF-8, Station, Wert µSv/h, Zeit, WGS84-Koordinaten) | **Open Government Data License, version 1.0 (OGDL-Taiwan-1.0)**; Namensnennung „NUSC Radiation Monitoring Center (Taiwan)“ | integriert |
| 🇦🇹 [Strahlenfrühwarnsystem](https://www.strahlenschutz.gv.at/) / BMK | Aktuelle Sondenwerte Österreich | `https://mb.strahlenschutz.gv.at/api/current` → `{time,data:[{nummer,name,koordinatenX,koordinatenY,messwert}]}` (**messwert in nSv/h**, **keine WGS84-Koordinaten**) | INSPIRE-Metadaten nennen BMK-Urheberrecht und Einschränkungen für kommerzielle/Marketing-Nutzung in diesem Kontext; **Wiederverwendung prüfen; Koordinaten-Mapping nötig** | prüfen |
| 🇨🇭 NAZ/NEOC [NADAM](https://www.naz.ch/aktuell/messwerte) | Nationales Netz Schweiz (Tages-/Aktualwerte) | Nuxt-Webseite; **kein offener Feed gefunden**, nicht auf opendata.swiss | **Open-Data/Reuse-Bedingungen unbestätigt** | prüfen |
| 🇫🇷 ASNR [Téléray / RNM](https://teleray.asnr.fr/) | Réseau national de mesures (Ambient-Dosisleistung) | `teleray.asnr.fr`, `mesure-radioactivite.fr`; **Endpoint + Lizenz nicht bestätigt** | **Lizenz/Nutzungsrechte prüfen** | prüfen |
| 🇮🇪 EPA Ireland | Ambient-Gammanetz (23 Stationen, mapmon/EURDEP) | `https://data.epa.ie/radmon/api/v1/measurements` liefert **ERIC Labor-/Probendaten, nicht Ambient-Dosisleistung** | **Ambient-Feed + Lizenz separat finden/prüfen** | prüfen |
| 🇸🇮 URSJV [Early Warning Network](https://www.gov.si/en/topics/early-warning-network) | 72 Stationen, H*(10), 30-min; Austausch u. a. EURDEP | **Kein öffentlicher API-Endpoint/Lizenz bestätigt** (GOV.SI-API-Suche ohne passendes Datenset) | **Open-Data/Reuse-Bedingungen prüfen** | prüfen |
| 🇧🇪 FANC/AFCN [TELERAD](https://fanc.fgov.be/nl/informatiedocumenten/telerad) | 254 Stationen, kontinuierliche Dosisleistung; EURDEP | **Kein öffentlicher Roh-API-Endpoint/Lizenz bestätigt** | **Nutzungsrechte prüfen** | prüfen |
| 🇱🇺 DRP / [santesecu.public.lu](https://santesecu.public.lu/fr/espace-professionnel/mesures-radioprotection/service-urgence.html) | Nationales automatisches Netz, SIG-GR-Stundenmittel; EURDEP | **Kein offener API-Endpoint/Lizenz bestätigt** | **Nutzungsrechte prüfen** | prüfen |
| 🇪🇺 EC JRC [EURDEP / REMon](https://remon.jrc.ec.europa.eu/About/Rad-Data-Exchange) | Europäischer Datenaustausch Radiologisches Monitoring | [REMap](https://remap.jrc.ec.europa.eu/) (Discovery/Visualisierung) | **NICHT VALIDIERTE Daten; keine Alarmierung.** „All data that is exchanged via EURDEP are subject to copyright of the original data provider and cannot be used for other purposes, including scientific research, without their prior written agreement.“ | **nicht einbindbar** (ohne schriftliche Zustimmung der Datenlieferanten) |

## 4. Erde & Umwelt

| Anbieter | Verwendung in Orbis | Zugang |
|---|---|---|
| [Macrostrat](https://macrostrat.org) | Geologie (beim Zoomen immer genauer) | 🟢 |
| [Bird (2003) PB2002](https://doi.org/10.1029/2001GC000252) | Tektonische Plattengrenzen | 🟢 |
| [Wikidata](https://www.wikidata.org) / [Query Service](https://query.wikidata.org) | Rohstoffvorkommen weltweit (grob) | 🟢 CC0 |
| [USGS MRDS](https://mrdata.usgs.gov/mrds/) | Rohstoffvorkommen (regional) | 🟢 gemeinfrei |
| [BGR KOR250](https://services.bgr.de) | Rohstoffvorkommen Deutschland | 🟢 |
| [OpenStreetMap](https://www.openstreetmap.org) | Einzelne Bergwerke/Bohrlöcher, Pipelines, Windräder u. v. m. | 🟢 ODbL |
| [ESA WorldCover](https://esa-worldcover.org) (via [Terrascope](https://services.terrascope.be)) | Landbedeckung 10 m | 🟢 CC BY 4.0 |
| [NOAA SWPC](https://www.swpc.noaa.gov) · [Dienste](https://services.swpc.noaa.gov) | Polarlicht-Vorhersage (OVATION), Kp-Index, Sonnenwind, Bz, GOES-Röntgenklasse | 🟢 gemeinfrei |

## 5. Meer & Gewässer

| Anbieter | Verwendung in Orbis | Zugang |
|---|---|---|
| [Open-Meteo Marine](https://open-meteo.com/en/docs/marine-weather-api) | Seegang (Wellenhöhe, Dünung), Meeresströmung | 🟢 CC BY 4.0, 🚫 |
| [GloFAS via Open-Meteo Flood](https://open-meteo.com/en/docs/flood-api) | Flussabfluss mit 7-Tage-Trend | 🟢 CC BY 4.0, 🚫 |
| [PEGELONLINE (WSV)](https://www.pegelonline.wsv.de) | Pegelstände & Hochwasser an Bundeswasserstraßen | 🟢 |
| [NOAA NDBC](https://www.ndbc.noaa.gov) | Messbojen: Wellen, Wind, Luftdruck, Wassertemperatur | 🟢 🌐 |
| [NOAA CO-OPS Tides & Currents](https://tidesandcurrents.noaa.gov) | Gezeitenpegel USA mit Hoch-/Niedrigwasser | 🟢 🌐 |
| [GEBCO](https://www.gebco.net) | Meerestiefe weltweit | 🟢 – nicht zur Navigation |
| [EMODnet Bathymetry](https://emodnet.ec.europa.eu) | Meerestiefe Europa (detaillierter) | 🟢 CC BY 4.0 |
| [Global Shipping Lanes](https://github.com/newzealandpaul/Shipping-Lanes) | Schiffsrouten | 🟢 CC BY 4.0 |

### Meeresplastik

| Anbieter | Verwendung in Orbis | Zugang |
|---|---|---|
| Lebreton et al. 2018, Sci. Rep. ([DOI](https://doi.org/10.1038/s41598-018-22939-w)) · [Daten](https://doi.org/10.6084/m9.figshare.5873142) | GPGP-Dichtebild, abgeleitete Isolinien (1/10/100 kg/km², 10 kg = Patch-Grenze), historische Netzfänge 1972–2015 (Zeitregler), Kennzahlen | 🟢 CC BY 4.0 |
| Lebreton et al. 2024, Environ. Res. Lett. ([DOI](https://doi.org/10.1088/1748-9326/ad78ed)) · [Daten](https://doi.org/10.6084/m9.figshare.25674120) | Netzfänge und Messreihe 2015–2022 | 🟢 CC BY 4.0 |
| Lebreton et al. 2022, Sci. Rep. ([DOI](https://doi.org/10.1038/s41598-022-16529-0)) · [Daten](https://doi.org/10.6084/m9.figshare.20202131) | Herkunftsländer der Objekte (Bögen), Alter | 🟢 CC BY 4.0 |
| Meijer et al. 2021, Sci. Adv. ([DOI](https://doi.org/10.1126/sciadv.aaz5803)) · [Daten](https://doi.org/10.6084/m9.figshare.14515590) | Plastikeintrag an Flussmündungen (Ebenen „Plastikflüsse“ und Startpunkte der Partikel im „Treibgut-Modell“, gewichtet nach t/Jahr) | 🟢 CC BY 4.0 |
| Eriksen et al. 2014, PLOS ONE ([DOI](https://doi.org/10.1371/journal.pone.0111913)) · [Daten](https://doi.org/10.6084/m9.figshare.14390873) | globale Plastikdichte (Ebene „Plastik im Meer“) und Startverteilung des Live-Modus im „Treibgut-Modell“ (`scripts/treibgut-seed-build.py` -> `data/plastik/treibgut-seed.json`: Summe der vier Größenklassen über dem Hintergrund, mal Zellfläche, auf 1°-Zellen, 80 KB); außerdem Isolinien der übrigen Müllstrudel (`public/data/plastik/gyre-contours.geojson`, Zählraster geglättet, Stufen 10.000 / 30.000 / 100.000 Teile/km², eigene Ableitung) | 🟢 CC BY 4.0 |
| [NOAA NCEI Marine Microplastics Database](https://www.ncei.noaa.gov/products/microplastics) · Nyadjro et al. (2018), *The NOAA NCEI Global Marine Microplastics Data Collection (1972-present)*, NOAA NCEI ([Archiv](https://www.ncei.noaa.gov/archive/accession/NCEI-Marine-Microplastics), [Paper](https://doi.org/10.1038/s41597-023-02632-y)) | Netzfänge weltweit (Neuston-, Manta-, AVANI-Netz an der Oberfläche, 2006–2024, ~4.000 nach Abzug von Duplikaten) in `data/plastik/tows-global.geojson` (`scripts/tows-build.py`, offizieller ArcGIS-Dienst „Ocean Surface Microplastics (PS)“). Einheit nur **Teile/m³ Netzwasser**, daher eigene Farbskala, nicht mit Teile/km² oder Masse vergleichbar. Je Fang die Originalstudie mit DOI im Klick-Panel | 🟢 CC0 1.0 (Archiv-Metadaten). **SEA Law et al. 2010/2014 (8.665 Netzfänge) bewusst weggelassen**: im NCEI als CC0, im Original-Repositorium (IEDA, [DOI](https://doi.org/10.1594/IEDA/100014)) aber CC BY-NC-SA 3.0, Klärung offen (`HOLD_REFS` im Skript) |
| Cózar et al. 2015, PLOS ONE ([DOI](https://doi.org/10.1371/journal.pone.0121762)) · [Daten](https://doi.org/10.1594/PANGAEA.842054) | 39 Netzfänge Mittelmeer 2013 (g/km², ohne Windkorrektur) | 🟢 CC BY 3.0 (PANGAEA) |
| Pedrotti et al. 2016, PLOS ONE ([DOI](https://doi.org/10.1371/journal.pone.0161581)) · [Daten](https://doi.org/10.1594/PANGAEA.863844) | 33 Manta-Fänge nordwestliches Mittelmeer 2013 (Teile/km²) | 🟢 CC BY 3.0 (PANGAEA) |
| Leistenschneider 2023 (PANGAEA) · [Daten](https://doi.org/10.1594/PANGAEA.941076) · Leistenschneider et al. 2021, ES&T ([DOI](https://doi.org/10.1021/acs.est.1c05207)) | 34 Manta-Fänge Weddellmeer/Südpolarmeer 2018/19 (Teile/km²) | 🟢 CC BY 4.0 (PANGAEA) |
| Isobe et al. 2021, Microplastics and Nanoplastics ([DOI](https://doi.org/10.1186/s43591-021-00013-z)) | **nicht verwendet**: Artikel CC BY 4.0, Daten (`Level012.csv`) nur als Springer-Supplement, der Server liefert eine Bot-Abfrage; Download nur von Hand möglich | 🟡 offen, Daten nicht abrufbar |
| Cózar et al. 2014, PNAS ([DOI](https://doi.org/10.1073/pnas.1314705111)) | **nicht verwendet**: kein offenes Daten-Repositorium gefunden | 🔴 |
| Kennzahlen aus Studien (nur zitiert): [Law 2010](https://doi.org/10.1126/science.1192321), Eriksen 2013 ([Südpazifik](https://doi.org/10.1016/j.marpolbul.2012.12.021), [Große Seen](https://doi.org/10.1016/j.marpolbul.2013.10.007)), [Connan 2021](https://doi.org/10.1016/j.marpolbul.2021.112559), [Ryan 2014](https://doi.org/10.1016/j.marpolbul.2013.12.010), [Peeken 2018](https://doi.org/10.1038/s41467-018-03825-5), [Cózar 2015](https://doi.org/10.1371/journal.pone.0121762) | Vergleichswerte der Müllstrudel (Marker) | Nur Zahlen mit Quellenangabe, keine Daten übernommen |
| [NOAA Global Drifter Program (AOML)](https://www.aoml.noaa.gov/phod/gdp/) · [ERDDAP `drifter_6hour_qc`](https://erddap.aoml.noaa.gov/gdp/erddap/tabledap/drifter_6hour_qc.html) · Lumpkin & Centurioni 2019 ([DOI](https://doi.org/10.25921/7ntx-z961)) | Ebene „Treibbojen (NOAA)“: ~3.000 echte Bahnen 1979–2025 (Auszug, alle 5 Tage, `scripts/drifters-build.py`, Assets unter `data/drifters/`) | 🟢 CC BY 4.0 laut Metadaten des Datensatzes (nicht gemeinfrei: Quelle nennen) |
| NOAA Global Drifter Program (AOML) & Univ. Miami · [Klimatologie `drifter_annualmeans`](https://erddap.aoml.noaa.gov/gdp/erddap/griddap/drifter_annualmeans.html) · Laurindo, Mariano & Lumpkin 2017 ([DOI](https://doi.org/10.1016/j.dsr.2017.04.009)) | Ebene „Treibgut-Modell“: mittleres Oberflächenströmungsfeld (0,5°, `scripts/currents-build.py`, Assets unter `data/currents/`) | 🟢 CC BY 4.0 laut Metadaten (nicht gemeinfrei: Quelle nennen) |
| [Our World in Data „Global plastics production“](https://ourworldindata.org/grapher/global-plastics-production) · Geyer, Jambeck & Law 2017, Sci. Adv. ([DOI](https://doi.org/10.1126/sciadv.1700782)) | Jährliche Plastikproduktion weltweit 1950–2019 (CSV-Abruf einmalig in `scripts/gpgp-model.py`, Rohdatei nur in `.cache/`), Gewicht des Eintrags je Jahr im experimentellen Modell-Umriss des GPGP **und** im Modus „Historisch ab 1950“ des Treibgut-Modells: Reihe in Mt/Jahr als kleines Asset `public/data/plastik/production.json` (`scripts/production-build.py`, 1950–2025, ab 2020 linear fortgeschrieben) | 🟢 CC BY (Quelle nennen). Geyer endet 2015, die OWID-Werte ab 2016 sind +5 %/Jahr fortgeschrieben, ab 2023 linear von uns |
| [NASA SVS 4174](https://svs.gsfc.nasa.gov/4174) | Link im GPGP-Steckbrief (Strömungsmodell-Video) | 🟢 gemeinfrei |
| [NOAA Tsunami-Treibgut](https://repository.library.noaa.gov/view/noaa/17534) | Link im Herkunfts-Panel | 🟢 gemeinfrei |

Die Studiendaten werden einmalig mit `scripts/plastik-build.py` aufbereitet (Assets unter `data/plastik/`, kein Abruf zur Laufzeit). Die Treibbojen-Bahnen entstehen einmalig mit `scripts/drifters-build.py` (Assets unter `data/drifters/`); das Strömungsfeld mit `scripts/currents-build.py` (`data/currents/`); der modellierte GPGP-Umriss pro Jahr (experimentell, keine Messung) mit `scripts/gpgp-model.py` (`data/plastik/gpgp-model-*`).
Bandbreiten sind methodische Unsicherheit der Modelle, keine Messfehler. Fotos von The Ocean Cleanup u. a. sind bewusst nicht enthalten
(keine freie Lizenz).

## 6. Luftraum & Raumfahrt (Erde)

| Anbieter | Verwendung in Orbis | Zugang |
|---|---|---|
| [adsb.lol](https://adsb.lol) | Flugzeuge live (ab Zoom 5), 1. Wahl; Militärflugzeuge weltweit (`/v2/mil`, auch in der Weltübersicht, Filter „Nur Militär“); GPS-Störungen aus der gemeldeten Navigationsgenauigkeit (NIC/NACp, `gpsOkBefore`) – Zellen-Methode nach [gpsjam.org](https://gpsjam.org), Schwellen nach God's Eye View | 🟢 ODbL, 🌐 |
| [adsb.fi](https://adsb.fi) · [OpenData](https://opendata.adsb.fi) | Flugzeuge live, Rückfall | 🟢 🌐 |
| [OpenSky Network](https://opensky-network.org) | Flugzeuge (Weltübersicht alle 2 min, im Browser gecacht; zuvor herangezoomte Flugzeuge zeigen ihre neuere Position), Flughafen-Abflüge/-Ankünfte vom Vortag | 🟢 🌐 |
| [adsbdb](https://www.adsbdb.com) | Route (Start-/Zielflughafen) des gewählten Flugzeugs nach Callsign: gestrichelte Prognoselinie und Seitenleiste; Typ/Modell/Kennzeichen als Fallback, falls readsbs eigene Datenbank sie nicht kennt; Community-Daten, kein Flugplan | 🟢 🌐 |
| [OpenStreetMap](https://www.openstreetmap.org/copyright) (Overpass) | Flughafen 3D (ab Zoom 11): Start- und Landebahnen, Rollwege, Vorfelder, Gates, Befeuerung (Gebäude liefert die Grundkarte) (`aeroway=*`); große Flughäfen liegen vorab erzeugt in `public/data/airports/` (`scripts/airports.ts`), alle anderen kommen live von Overpass; die Flugzeuge dazu kommen von den ADS-B-Quellen oben | 🟢 ODbL, 🌐, 📦 |
| [SondeHub](https://sondehub.org) | Wetterballons (Radiosonden): Position, Höhe, Steigrate, Frequenz, Bodenempfänger; als 3D-Ballonmodell im Flugverkehr (Klick → Detailpanel) und als 2D-Symbole | 🟢 |
| [The Space Devs – Launch Library 2](https://thespacedevs.com) | Raketenstarts mit Countdown & Livestream-Link | 🟢 |
| [CelesTrak](https://celestrak.org) + [satellite.js](https://github.com/shashwatak/satellite-js) (SGP4) | Satelliten (ISS, Wetter-, GPS-, Galileo-Satelliten, Starlink), Bodenspur | 🟢 |

## 7. Verkehr & Verkehrsnetze

| Anbieter | Verwendung in Orbis | Zugang |
|---|---|---|
| [Fintraffic Digitraffic](https://www.digitraffic.fi) ([Meri](https://meri.digitraffic.fi), [Rata](https://rata.digitraffic.fi)) | Schiffe live (AIS, Ostsee), Züge Finnland, Straßenwetter-Kameras | 🟢 CC BY 4.0 |
| [aisstream.io](https://aisstream.io) | Schiffe live weltweit | 🔑 |
| [NGA World Port Index](https://msi.nga.mil/Publications/WPI) (Pub. 150) | Häfen: ~3.800 Häfen mit Größe, Tiefen, Schiffsgrenzen und Umschlag; Werk der US-Regierung (NGA), kein Urheberrecht beansprucht; vorab erzeugt in `public/data/ports.json` (`scripts/ports.mjs`) | 🟢 gemeinfrei, 📦 |
| [Upply Seaports Locations Data](https://opendata.upply.com/seaports) (UN/LOCODE) | Häfen: ~12.000 weitere Seehäfen mit Koordinaten, die der World Port Index nicht führt | 🟢 CC BY 4.0, 📦 |
| [Transitous (MOTIS)](https://transitous.org) | Züge Deutschland & Europa; Busse, Trams, U-Bahnen (ab Stadtzoom) | 🟢 |
| [DB API Marketplace – Timetables](https://developers.deutschebahn.com) (CC BY 4.0, Schlüssel im eigenen Worker) | Fahrplan: Echtzeit-Verspätungen, Gleise und Ausfälle der Bahn, nachträglich zu den Transitous-Verbindungen | 🟡 |
| [Amtraker](https://amtraker.com) | Züge USA (Amtrak) | 🟢 |
| [Entur](https://developer.entur.org) | Nahverkehr & Bahn Norwegen | 🟢 NLOD |
| [MBTA](https://api-v3.mbta.com) | Boston | 🟢 |
| [SEPTA](https://www3.septa.org) | Philadelphia | 🟢 |
| [Metro Transit](https://svc.metrotransit.org) (GTFS-RT) | Minneapolis–St Paul, Busse und Stadtbahn | 🟢 |
| [CapMetro](https://data.texas.gov/d/eiei-9rpf) (GTFS-RT, data.texas.gov) | Austin, Busse und MetroRail | 🟢 |
| [TTC via umoiq](https://retro.umoiq.com) | Toronto | 🟢 |
| [HSL](https://realtime.hsl.fi) (GTFS-RT) | Helsinki, Busse/Trams/Metro (vorerst ohne Unterscheidung) | 🟢 🌐 |
| [OVapi](https://gtfs.ovapi.nl) (GTFS-RT) | Niederlande landesweit, Busse | 🟢 🌐, drosselt hart |
| [TransLink SEQ](https://gtfsrt.api.translink.com.au) (GTFS-RT) | Brisbane/South East Queensland, Busse | 🟢 CC BY 4.0, 🌐 |
| [data.gov.my – GTFS-Realtime](https://api.data.gov.my) | Malaysia | 🟢 |
| [Transport Victoria](https://opendata.transport.vic.gov.au) | Melbourne/Victoria | 🔑 |
| [CTA Train Tracker](https://www.transitchicago.com/developers/) | Chicago „L“ | 🔑 |
| [Trafiklab](https://www.trafiklab.se) | Schweden | 🔑 |
| [Autobahn GmbH – Verkehrslage](https://verkehr.autobahn.de) | Staus, Sperrungen, Baustellen, Autobahn-Webcams | 🟢 |
| [OpenStreetMap (Overpass)](https://wiki.openstreetmap.org/wiki/DE:Tag:highway%3Dspeed_camera) (`highway=speed_camera`, `type=enforcement`) | Blitzer & Rotlicht: ortsfeste Messstellen, Strecken-Abschnitte und Ampelkameras im Kartenausschnitt (ab Zoom 9) – Lageplan aus der Community, keine Fahrwarnung (in DE Nutzung während der Fahrt verboten, § 23 StVO) | 🟢 ODbL, 🌐 |
| [MapAtlas Camera Index](https://mapatlas.eu/camera-index) | Alternative Blitzer-Übersicht (Treiber-Meldungen, 106 Länder, CC BY 4.0) – Vorauswahl für eine spätere Zoom-Übersicht | 🟢 CC BY 4.0 |
| [OpenFreeMap](https://openfreemap.org) / OSM | Straßennetz mit Straßennummern | 🟢 ODbL |
| [OpenRailwayMap](https://www.openrailwaymap.org) | Bahnnetz, Streckengeschwindigkeit, Elektrifizierung | 🟢 |
| [OpenStreetMap Overpass](https://overpass-api.de) (+ [private.coffee](https://overpass.private.coffee)) | Bus-, Tram-, U-Bahn- und Fährlinien mit Haltestellen (ab Zoom 11) | 🟢 🌐 |
| Leihrad-Betreiber über [GBFS](https://gbfs.org) (Liste in `src/api/bikesystems.ts`, übernommen aus God's Eye View) | Leihräder: Stationen mit freien Rädern und Plätzen, live, 61 Systeme mit ~17.000 Stationen – Lyft (Citi Bike, Divvy, Capital Bikeshare, Bay Wheels), Bluebikes, BIKETOWN, BCycle (18 US-Städte), PBSC (u. a. Bike Share Toronto, Bike Itaú/Tembici in Brasilien, Santiago, Bogotá, Bicing, BiciMAD, spanische Städte), Urban Sharing (Oslo, Bergen, Trondheim), Entur (Stavanger, Skien), JCDecaux (Lillestrøm, Valencia, Sevilla), nextbike (AMBici), Social Bicycles (Buffalo) | 🟢 Betreiber-Feeds, Nutzung mit Nennung; Einzelheiten je Betreiber (z. B. AMBici CC0, JCDecaux Licence Ouverte, Lyft-Datenlizenz) |
| [TomTom Traffic Flow](https://developer.tomtom.com/traffic-api/documentation/traffic-flow/raster-flow-tiles) (Vektorkacheln, Schlüssel unter `src/settings/keys/tomtom.ts`) | Ebene „Verkehr: Fahrzeuge & Lage“: Straßen grün/gelb/rot nach Verkehrslage, simulierte Fahrzeuge fahren entsprechend langsamer und dichter. Ohne Key fahren Fahrzeuge auf dem OpenFreeMap-Straßennetz mit Normaltempo | 🔑 BYOK (Free-Tarif), Nennung „Verkehrslage © TomTom“; Kacheln nur im Browser, nicht weiterverbreitet |
| [Waymarked Trails](https://waymarkedtrails.org) ([Rad](https://cycling.waymarkedtrails.org), [Wandern](https://hiking.waymarkedtrails.org)) | Radnetz, Wandernetz | 🟢 |

## 8. Kameras & Radio

| Anbieter | Verwendung in Orbis | Zugang |
|---|---|---|
| [Fintraffic Wettercams](https://weathercam.digitraffic.fi) | Webcams Finnland | 🟢 CC BY 4.0 |
| [Vegagerðin](https://www.vegagerdin.is/vegagerdin/gagnasafn/vefthjonustur/vefmyndavelar) | Straßen-/Wetterkameras Island (~500 Aufnahmen) | 🟢 NLOD |
| [NZTA / trafficnz.info](https://www.nzta.govt.nz/traffic-and-travel-information/use-our-data) | Verkehrskameras Neuseeland (REST v4) | 🟢 |
| [TfNSW Live Traffic](https://opendata.transport.nsw.gov.au) | Verkehrskameras New South Wales | 🟢 CC BY 4.0 |
| [DriveBC](https://www.drivebc.ca) | Winter- und Verkehrskameras British Columbia | 🟢 Open Government Licence – BC |
| [City of Calgary](https://data.calgary.ca/stories/s/traffic-cameras/6hwp-pnmi) | Verkehrskameras Calgary | 🟢 |
| [Windy Webcams](https://api.windy.com/webcams) | Weltweite Webcams | 🔑 |
| [TfL](https://api.tfl.gov.uk) | London (inkl. Videoclips) | 🟢 |
| [NYC DOT](https://webcams.nyctmc.org) | New York | 🟢 |
| [City of Austin](https://data.austintexas.gov/d/b4k4-adkb) | Austin, ~820 Verkehrskameras | 🟢 |
| [WSDOT](https://data.wsdot.wa.gov) | Washington State, ~1.700 Autobahnkameras (mit Blickrichtung) | 🟢 |
| [King County Road Services](https://kingcounty.gov/roads) | Straßenkameras King County (WA) | 🟢 |
| [DDOT / DC GIS](https://maps2.dcgis.dc.gov) | Washington D.C. | 🟢 |
| [Caltrans](https://cwwp2.dot.ca.gov) | Kalifornien – rund 2.200 Kameras mit Livestream (HLS) im Popup | 🟢 |

> **Blickrichtung und 3D-Tafel:** Caltrans, DriveBC, Live Traffic NSW und DelDOT nennen eine Richtung (Feld oder „NB/SB“ im Namen) – meist die Fahrtrichtung der Straße, also eine Näherung. Daraus zeichnet Orbis einen Sichtkegel (56°, 210 m – typische Werte wie bei God's Eye View, keine Messung) und für die gewählte Kamera eine 3D-Bildtafel mit Live-Video. Kameras ohne Richtungsangabe bekommen keinen Kegel.
| [DelDOT](https://deldot.gov) ([Kameraliste](https://tmc.deldot.gov/json/videocamera.json)) | Delaware – rund 360 Kameras, alle als Livestream (HLS) | 🟢 |
| [Statens vegvesen](https://www.vegvesen.no) ([OGC-Kameraliste](https://ogckart-sn1.atlas.vegvesen.no/ogc/features/v1/collections/datex_3_1:CctvSimple)) | Norwegen – rund 860 Straßenkameras, davon ~140 als Livestream (HLS) | 🟢 NLOD |
| [ALERTCalifornia](https://cameras.alertcalifornia.org) (UC San Diego) | Waldbrandkameras Kalifornien | 🟢 |
| 511 ([Ontario](https://511on.ca/developers/doc), [Alberta](https://511.alberta.ca/developers/doc)) | Kameras Kanada | 🟢 🔑 kostenlos – My511-Konto anlegen, Key auf der Developers-Seite anfordern (10 Aufrufe/min) |
| [Hong Kong Transport Department](https://data.gov.hk) | Kameras Hongkong | 🟢 |
| [LTA / data.gov.sg](https://api.data.gov.sg) | Kameras Singapur | 🟢 |
| [DGT – Punto de Acceso Nacional](https://nap.dgt.es/en/dataset/camaras-dgt-localizaciones-datex2-v3-6) | Spanien (außer Baskenland/Katalonien) – rund 1.970 Straßenkameras (DATEX2 v3.6, Standbilder) | 🟢 CC BY, 📦 |
| [Servei Català de Trànsit](https://www.gencat.cat/transit/opendata/cameres.xml) | Katalonien – rund 160 Straßenkameras (WFS/GML, Standbilder) | 🟢 📦 |
| [Trafikverket Open API](https://api.trafikinfo.trafikverket.se/) | Straßenkameras Schweden (Objekttyp `Camera`) | 🔑 `TRAFIKVERKET_KEY`, 📦 |
| [Maryland CHART](https://opendata.maryland.gov/d/hua3-qc8n) | Maryland – rund 450 Straßenkameras (Standort + Link zur Live-Videoseite, kein Standbild) | 🟢 📦 |
| [Illinois DOT / Travel Midwest](https://services2.arcgis.com/aIrBD8yn1TDTEXoz/arcgis/rest/services/TrafficCamerasTM_Public/FeatureServer) | Illinois – rund 3.750 Kameras (ArcGIS, Standbilder) | 🟢 📦 |
| [Iowa DOT](https://data.iowadot.gov/datasets/IowaDOT::traffic-cameras-3/about) | Iowa – rund 1.270 Kameras, ~700 davon als Livestream (HLS) | 🟢 CC BY 4.0, 📦 |
| [MoDOT](https://www.arcgis.com/home/item.html?id=38774183927d423488f9e2e707a6eca5) | Missouri – rund 830 Kameras, alle als Livestream (HLS) | 🟢 📦 |
| [Oregon TripCheck (ArcGIS)](https://services.arcgis.com/uUvqNMGPm7axC2dD/arcgis/rest/services/TripCheck_Cameras/FeatureServer) | Oregon – rund 1.200 Kameras (Bildserver beim Test nicht erreichbar, URLs ungeprüft) | 🟢 📦 |
| [MiDrive](https://services2.arcgis.com/67lKNkQ2TO1I3lhR/arcgis/rest/services/MiDrive%20Cameras/FeatureServer) | Michigan – rund 600 Kameras mit Blickrichtung | 🟢 📦 |
| [GDOT](https://hub.arcgis.com/datasets/GEMA-SOC::gdot-live-traffic-cameras) · [KYTC](https://services2.arcgis.com/CcI36Pduqd0OR4W9/arcgis/rest/services/trafficCamerasCur_Prd/FeatureServer) | Georgia (~3.200) und Kentucky (~250): Standbilder nur über http – Karte zeigt Position und Link | 🟢 📦 |
| [Baton Rouge Open Data](https://data.brla.gov/Transportation-and-Infrastructure/Traffic-Camera/6z6u-ts44) | Baton Rouge (LA) – 118 Kameras, Link zur 511-Seite | 🟢 📦 |
| [Newfoundland & Labrador](https://services8.arcgis.com/aCyQID5qQcyrJMm2/arcgis/rest/services/TI_HighwayCamera/FeatureServer) · [Saskatchewan](https://hotline.gov.sk.ca) · [Yukon 511](https://511yukon.ca) | Straßenkameras Kanada (NL 48 mit Bild; SK 55 und YT 21 nur Position + Link) | 🟢 📦 |
| [Donegal County Council / TII](https://services2.arcgis.com/WRtfelnPg3R7bCEW/arcgis/rest/services/TrafficCameras/FeatureServer) | Irland (Donegal) – 123 Wetter-/Straßenkameras | 🟢 📦 |
| 511-Portale auf der IBI-Plattform: [UDOT](https://prod-ut.ibi511.com/developers/doc) (Utah), [AZ511](https://az511.com/developers/doc), [Idaho 511](https://511.idaho.gov/developers/doc), [NVRoads](https://nvroads.com/developers/doc), [Alaska 511](https://511.alaska.gov/developers/doc), [Georgia 511](https://511ga.org/developers/doc), [Louisiana 511](https://511la.org/developers/doc), [511PA](https://511pa.com/developers/doc) | Verkehrskameras je Bundesstaat (`/api/v2/get/cameras`, 10 Aufrufe/min) – Endpunkt je Portal bestätigt, Antwortformat wie 511 Ontario/Alberta; ohne Key nicht abrufbar | 🔑 kostenlos je Portal: `UTAH_511_API_KEY`, `ARIZONA_511_API_KEY`, `IDAHO_511_API_KEY`, `NEVADA_511_API_KEY`, `ALASKA_511_API_KEY`, `GEORGIA_511_API_KEY`, `LOUISIANA_511_API_KEY`, `PENNSYLVANIA_511_API_KEY`, 📦 |
| [OHGO Public API](https://publicapi.ohgo.com) | Ohio – Kameras mit mehreren Ansichten (Feldnamen laut Doku, ungetestet) | 🔑 kostenlos, `OHGO_API_KEY`, 📦 |
| [QLDTraffic](https://qldtraffic.qld.gov.au/more/Developers-and-Data/) | Queensland – Webcams (GeoJSON, Pfad `/v1/webcams`, Felder ungetestet) | 🔑 `QLDTRAFFIC_KEY`, 📦 |
| [NPS API](https://www.nps.gov/subjects/developer/) | Webcams US-Nationalparks | 🔑 `NPS_API_KEY`, 📦 |
| [DeFlock](https://deflock.org) · [deflock-data](https://github.com/flockhopper3/deflock-data) · [Tiles](https://tiles.dontgetflocked.com) | Kennzeichen-Kameras (ALPR) mit Blickrichtung | 🟢 OSM-basiert |
| [OpenStreetMap](https://wiki.openstreetmap.org/wiki/Tag:man_made%3Dsurveillance) (Geofabrik-Extrakte) | Überwachungskameras (`man_made=surveillance`, ohne ALPR/Webcams), aus monatlichen [Geofabrik](https://download.geofabrik.de)-Auszügen (`collectors/osm-tiles.mjs` in Orbismap/data, Bucket orbis-osm): Dichte-Heatmap und Einzelkameras in 0,5°-Kacheln ab Zoom 11, kein Live-Overpass; derselbe Lauf liefert als Knoten-Kacheln auch Blitzer/Rotlicht (`highway=speed_camera`, `type=enforcement`), ALPR, OSM-Webcams, Windräder (`generator:source=wind`) sowie Schächte/Stollen/Bohrlöcher/Bergwerks-Punkte (`blitzer-*`, `alpr-*`, `webcam-*`, `wind-*`, `resource-*`); Wege und Flächen nicht enthalten, Overpass bleibt Fallback bzw. liefert diese | 🟢 ODbL, 📦 |
| [Radio Browser](https://www.radio-browser.info) | Über 50.000 Radiosender, eingebauter Player | 🟢 📦 |

## 9. Infrastruktur

| Anbieter | Verwendung in Orbis | Zugang |
|---|---|---|
| [OpenStreetMap](https://www.openstreetmap.org/copyright) (Overpass) | Unterseekabel (Telekommunikation) – weniger vollständig als kommerzielle Karten; frühere Quelle TeleGeography siehe [Archiv](archiv/telegeography-seekabel.md) | 🟢 ODbL, 📦 |
| [PeeringDB](https://www.peeringdb.com) | Internetknoten (IXPs); Rechenzentren (~5.300 Standorte mit Betreiber und Zahl der angeschlossenen Netze) | 🟢 |
| [OpenStreetMap](https://www.openstreetmap.org/copyright) (Overpass, `telecom`/`building=data_center`) | Rechenzentren, die PeeringDB nicht führt (~3.200 nach Abgleich); wöchentlicher Auszug (`collectors/fetch-data.ts` (Orbismap/data)) | 🟢 ODbL, 📦 |
| [WRI Global Power Plant Database](https://datasets.wri.org/dataset/globalpowerplantdatabase) | Wind-, Solar-, Kern-, Kohle-, Gas-, Wasserkraftwerke | 🟢 CC BY 4.0 |
| OpenStreetMap (Overpass) | Einzelne Windräder, Öl-/Gaspipelines | 🟢 ODbL |

## 10. Politik & Wahlen

| Anbieter | Verwendung in Orbis | Zugang |
|---|---|---|
| [GERDA – German Election Database](https://german-elections.com) (Heddesheimer, Hilbig, Sichart & Wiedemann 2025, [GitHub](https://github.com/awiedem/german_election_data)) | Bundestagswahlen der Ebene „Wahlen“ (`federal_cty_unharm.csv`, Kreisdaten → auf die 16 Bundesländer aggregiert), ab 1990 | 🟢 CC BY 4.0 (nur die aufbereiteten Bundesdaten), 📦 |
| [Regionaldatenbank Deutschland](https://www.regionalstatistik.de) (© Statistische Ämter des Bundes und der Länder), über die GERDA-Datei `ltw_wkr_unharm.csv` | Landtagswahlen der Ebene „Wahlen“ (Wahlkreisdaten → auf Länder aggregiert), ab 1990. Die GERDA-Lizenz (CC BY 4.0) gilt ausdrücklich nicht für die Landtagswahl-Daten; maßgeblich ist die Lizenz der Quelle (Impressum der Regionaldatenbank: Datenlizenz Deutschland – Namensnennung – 2.0, Quellenvermerk „© Statistische Ämter des Bundes und der Länder“, Änderung gekennzeichnet). Restrisiko: GERDA vergibt für ihre Aufbereitung der Landesdaten keine eigene Lizenz | 🟢 dl-de/by-2-0, 📦 |
| [BKG Verwaltungsgebiete 1:2 500 000 (VG2500)](https://gdz.bkg.bund.de/index.php/default/verwaltungsgebiete-1-2-500-000-stand-31-12-vg2500-12-31.html) (WFS `sgx.geodatenzentrum.de/wfs_vg2500`, Ebene `vg2500_lan`) | Bundesländer-Umrisse der Ebene „Wahlen“ (nur Landflächen `GF=9`, vereinfacht). Ersetzt deutschlandGeoJSON (Lizenz unklar) | 🟢 dl-de/by-2-0, © GeoBasis-DE / BKG, 📦 |

Gebaut vom orbis-data-Sammler (Task `wahlen`, Gruppe `manual`, Ausgabe `wahlen/de.json` + `wahlen/de-geo.json`); die eingecheckten Kopien in `public/data/wahlen/` (`scripts/wahlen-data.mjs`, Logik in `scripts/wahlen-build.mjs`, identisch mit `collectors/wahlen.mjs` in orbis-data) dienen lokal und als Fallback. Historische Wahlergebnisse ändern sich nicht mehr nachträglich; der Task läuft nur bei Bedarf.

## 11. Basiskarten, Gelände & Geokodierung

| Anbieter | Verwendung in Orbis | Zugang |
|---|---|---|
| [OpenFreeMap](https://openfreemap.org) / [OpenStreetMap](https://www.openstreetmap.org/copyright) | Vektorkarte (Dunkel/Hell), Ortsnamen auf Deutsch, Grenzen | 🟢 ODbL |
| [Esri World Imagery](https://server.arcgisonline.com) | Satellitenbild | ⚠️ Esri-Nutzungsbedingungen, eigentlich ArcGIS-Token nötig; Attribution „Powered by Esri“ |
| [Esri World Imagery Clarity](https://clarity.maptiles.arcgis.com) | Satellit Clarity (schärfer/aktueller als Esri-Standard) | ⚠️ wie Esri World Imagery, Attribution „Powered by Esri“ |
| [Mapbox Satellite](https://www.mapbox.com/maps/satellite) | Satellitenbild, nur mit eigenem Token (Einstellungen) | 🔑 kostenloses Kontingent, Mapbox-Bedingungen |
| [MapTiler Satellite](https://www.maptiler.com/maps/) | Satellitenbild, nur mit eigenem Key (Einstellungen) | 🔑 Free-Plan nicht-kommerziell |
| [EOX Sentinel-2 cloudless](https://s2maps.eu) | Wolkenloses Satellitenbild (Copernicus Sentinel-2) | 🟢 CC BY-NC-SA 4.0, 🚫 |
| [OpenTopoMap](https://opentopomap.org) | Topografie | 🟢 CC BY-SA |
| [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) | Höhenmodell für die 3D-Geländeanpassung (USGS 3DEP, SRTM, GMTED, ETOPO1) – wird nicht als sichtbare Ebene angezeigt | 🟢 |
| [MapLibre GL JS](https://maplibre.org) | Kartendarstellung (2D & Globus) | 🟢 BSD-3 |
| [Valhalla / OSRM (FOSSGIS)](https://routing.openstreetmap.de) | Routenplanung & Navigation (Auto, Rad, Fuß), Standard ohne Schlüssel: Valhalla, OSRM zeigt vorab die schnelle Route und ist Fallback | 🟢 OSM-Daten (ODbL), faire Nutzung – kein Dauerbetrieb im Produktivdienst |
| [Google Routes](https://developers.google.com/maps/documentation/routes) | Routenplanung mit Live-Verkehr, nur mit eigenem Key | 🔑 Google-Bedingungen, Abrechnung nötig (Gratis-Kontingent) |
| [Mapbox Directions](https://docs.mapbox.com/api/navigation/directions/) · [TomTom Routing](https://developer.tomtom.com/routing-api/documentation/routing/calculate-route) | Routenplanung mit Verkehrslage, mit dem vorhandenen Mapbox-/TomTom-Key | 🔑 kostenloses Kontingent |
| [OpenRouteService](https://openrouteservice.org) · [GraphHopper](https://www.graphhopper.com) | Routenplanung (Rad/Fuß/Auto), nur mit eigenem Key | 🔑 kostenloses Kontingent |

## 12. Weltall: Daten, Karten & Texturen

### Bahnen & Positionen

| Quelle | Verwendung | Zugang |
|---|---|---|
| [JPL – Approximate Positions of the Planets (Standish)](https://ssd.jpl.nasa.gov/planets/approx_pos.html) | Planetenpositionen (±wenige Bogenminuten, 1800–2050) | 🟢 |
| Astronomical Almanac | Mondposition (Näherung) | – |
| [JPL Small-Body Database](https://ssd.jpl.nasa.gov/tools/sbdb_lookup.html) | Bahnelemente der Asteroiden (Eros, Bennu, Itokawa, Kleopatra …) | 🟢 |
| [JPL Horizons](https://ssd.jpl.nasa.gov/horizons/) / [SPICE](https://naif.jpl.nasa.gov/naif/) | Grundlage für die vereinfachten Raumsonden-Bahnen (`scripts/spacecraft-trajectories.mjs`) | 🟢 |
| [ESA SPICE-Daten](https://spiftp.esac.esa.int/data/SPICE/) | JUICE, BepiColombo (Modelle & Bahn) | © ESA |
| [CelesTrak](https://celestrak.org) | Erdsatelliten (TLE) | 🟢 |

### Sterne (Ansicht `#/sterne`)

| Quelle | Verwendung | Lizenz |
|---|---|---|
| [NASA SVS „Deep Star Maps 2020"](http://svs.gsfc.nasa.gov/4851) | Basis-Himmel: position/Helligkeit/Farbe von 1,7 Mrd. Sternen (Hipparcos-2, Tycho-2, Gaia DR2), plattkartiert J2000; 4k-Textur (`textures/starmap_2020_4k.jpg`) | gemeinfrei (NASA/GSFC SVS, Ernie Wright) |
| [CDS HiPS „DSS2 color"](https://alasky.cds.unistra.fr/DSS/DSSColor) | Detailtiefe beim Hineinzoomen (bis 0,229″/px): progressive JPEG-Kacheln aus dem HEALPix-Raster nach dem [IVOA-HiPS-Standard](https://ivoa.net/documents/HiPS/) | HiPS-Paket: [ODbL-1.0](https://opendatacommons.org/licenses/odbl/) (CNRS/Unistra); zugrunde liegende Platten: **© AAO, © UK SERC/PPARC/AATB, © Caltech/Palomar, © AURA** ([STScI-Copyright](https://archive.stsci.edu/dss/copyright.html)) – nicht-kommerzielle Nutzung mit Quellenangabe frei; **kommerziell nur mit Lizenz** (Ersatz: 2MASS/AllWISE, US-Regierung, gemeinfrei) |
| [CDS HiPS „SDSS9 color"](https://alasky.cds.unistra.fr/SDSS/DR9/color) | Alternative Himmelskarte (g/r/i-Komposit, nur überdeckter Himmelsteil), Auswahl in `#/sterne` | HiPS-Paket: CDS; Daten: [Sloan Digital Sky Survey DR9](https://www.sdss.org/dr9/) – frei nutzbar mit Quellenangabe |
| [CDS HiPS „PanSTARRS DR1 color"](https://alasky.cds.unistra.fr/Pan-STARRS/DR1/color-i-r-g) | Alternative Himmelskarte (i/r/g-Komposit, Deklination > ca. −30°) | HiPS-Paket: CDS; Daten: © PS1 Science Consortium ([PS1-Datenpolitik](https://panstarrs.stsci.edu/)) – frei nutzbar mit Quellenangabe |
| [CDS HiPS „DESI Legacy Surveys DR10 color“](https://alasky.cds.unistra.fr/DESI-legacy-surveys/DR10/CDS_P_DESI-Legacy-Surveys_DR10_color) | Himmelskarte (g/r/i/z), ca. 2/3 des Himmels; Auswahl in `#/sterne`; HiPS-Paket: CDS | Daten: [DESI Legacy Imaging Surveys](https://www.legacysurvey.org/acknowledgment/) – frei nutzbar mit Quellenangabe |
| [CDS HiPS „DECaPS DR1 color“](https://alasky.cds.unistra.fr/DECaPS/DR1/color) | Himmelskarte, südliche Milchstraßenebene; Auswahl in `#/sterne`; HiPS-Paket: CDS | Daten: DECam Plane Survey (NOIRLab/CTIO) – frei nutzbar mit Quellenangabe |
| [CDS HiPS „SkyMapper DR4 color“](https://alasky.cds.unistra.fr/Skymapper/DR4/CDS_P_Skymapper_DR4_color) | Himmelskarte (i/r/g), Südhimmel; Auswahl in `#/sterne`; HiPS-Paket: CDS | Daten: © Australian National University, [SkyMapper DR4](https://skymapper.anu.edu.au/) (CC BY 4.0) |
| [CDS HiPS „2MASS color“](https://alasky.cds.unistra.fr/2MASS/Color) | Infrarotkarte J/H/K, ganzer Himmel; Auswahl in `#/sterne`; HiPS-Paket: CDS | Daten: Univ. of Massachusetts & IPAC/Caltech, NASA/NSF – frei nutzbar mit Quellenangabe |
| [CDS HiPS „AllWISE color“](https://alasky.cds.unistra.fr/AllWISE/RGB-W4-W2-W1) | Infrarotkarte W1/W2/W4, ganzer Himmel; Auswahl in `#/sterne`; HiPS-Paket: CDS | Daten: NASA/JPL-Caltech/UCLA, IPAC – frei nutzbar mit Quellenangabe |
| [CDS HiPS „unWISE color“](https://alasky.cds.unistra.fr/unWISE/color-W2-W1W2-W1) | Infrarotkarte W1/W2 (NEOWISE-Neuberechnung), ganzer Himmel; Auswahl in `#/sterne`; HiPS-Paket: CDS | Daten: IPAC/NASA, D. Lang – frei nutzbar mit Quellenangabe |
| [CDS HiPS „GALEX GR6/7 color“](https://alasky.cds.unistra.fr/GALEX/GALEXGR6_7_color) | Ultraviolettkarte, ca. 79 % des Himmels; Auswahl in `#/sterne`; HiPS-Paket: CDS | Daten: NASA/STScI (MAST) – frei nutzbar mit Quellenangabe |
| [HEALPix](http://healpix.sourceforge.net) (chealpix.c) | Referenz für die Kachelaufteilung (nested) | GPL-2+ |

### Texturen

| Quelle | Verwendung | Lizenz |
|---|---|---|
| [Solar System Scope](https://www.solarsystemscope.com/textures/) | Sonne, Planeten, Sternenhimmel | CC BY 4.0 |
| [USGS Astrogeology Science Center](https://astrogeology.usgs.gov/) | Monde, Pluto, Ceres, Vesta (Voyager, Galileo, Cassini, New Horizons, Dawn) | gemeinfrei |
| [NASA CGI Moon Kit (SVS 4720)](https://svs.gsfc.nasa.gov/4720) | Mond 4k/8k: LRO-Farbmosaik + LOLA-Höhenmodell (beim Deploy geladen) | gemeinfrei |

### Planeten-, Mond- & Kleinkörper-Karten (`#/planet?body=…`)

| Quelle | Verwendung |
|---|---|
| [NASA Trek-Portale](https://trek.nasa.gov) (Mars, Moon, Mercury, Venus, Titan, Enceladus, Io, Europa, Ganymede, Callisto, Phobos, Vesta, Ceres, Ryugu …) | Basiskarten aller Körper: Merkur (MESSENGER MDIS), Venus (Magellan), Mond (LRO-WAC), Mars (Viking, MOLA/HRSC, CTX, HiRISE), Titan, Phobos (Viking/MExLab), Io, Europa, Ganymede, Callisto (Galileo/Voyager), Mimas, Enceladus, Tethys, Dione, Rhea, Iapetus (Cassini/Voyager), Vesta & Ceres (Dawn), Ryugu (Hayabusa2) |
| [Cassini ISS DEM 375 m](https://trek.nasa.gov/enceladus/) | 3D-Relief der Enceladus-Karte (gestrecktes Graustufenbild, Meter angenähert) |
| Globale Höhenmodelle aus Trek (Magellan-Topographie, IoDEM, Phobos-DTM MExLab/HRSC, Vesta-DLR-DTM) | 3D-Relief der Venus-, Io-, Phobos- und Vesta-Karten; Listen per `scripts/trek-products.mjs` |

### Mond (Karte & Landestellen)

| Quelle | Verwendung |
|---|---|
| [NASA Moon Trek](https://trek.nasa.gov/moon/) | LRO-WAC-Mosaik (≈ 100 m/px), LROC-NAC-Mosaike der Landestellen, Kaguya, Geologie, Mineralien, LOLA-Relief; Produktliste per `scripts/moon-products.mjs` |
| [LRO / LROC](https://lroc.sese.asu.edu) | Kamerabilder des Mondes |
| [LOLA-Höhenmodell](https://trek.nasa.gov/moon/) (LRO_LOLA_DEM_Global_128ppd_v04) | 3D-Relief der Mondkarte im Globus (als gestrecktes Graustufenbild, Meter angenähert) |
| Regionale Höhenmodelle (Apollo-PanCam, LRO-NAC-DEM, polare LOLA-DEMs) | 3D-Relief der Landestellen beim Hineinzoomen; Liste per `scripts/moon-products.mjs` |
| Chang’e-2-Mosaik, Kaguya (JAXA), LOLA | feinere Mosaike im Modus „Automatisch“ |
| ~70 benannte Formationen | `src/space/moon-features.ts` (IAU-Nomenklatur) |

### Mars (Karte, Landestellen, Rover)

| Quelle | Verwendung |
|---|---|
| [NASA Mars Trek](https://trek.nasa.gov/mars/) | Farbmosaik, MOLA-Höhe, THEMIS-Infrarot, HRSC-Farbmosaike (ESA/DLR/FU Berlin, CC BY-SA 3.0 IGO), HiRISE-Regionalmosaike (bis 25 cm/px), Geologie, Täler, Mineralien; Produktliste per `scripts/mars-products.mjs` |
| Regionale Höhenmodelle (HRSC-, CTX- und HiRISE-DEMs) | 3D-Relief beim Hineinzoomen (z. B. Gale, Columbia Hills, Victoria); Liste per `scripts/mars-products.mjs` |
| [CTX Global Mosaic](https://astro.arcgis.com/arcgis/rest/services/OnMars/CTX/MapServer) (NASA/JPL/MSSS/Caltech Murray Lab via Esri) | 5-m-Basiskarte |
| [NASA MMGIS](https://mars.nasa.gov/maps/) | Fahrspuren von Perseverance & Curiosity, 72 Ingenuity-Flüge (`collectors/mars-traverse.mjs` in Orbismap/data, Rückfall `public/data/mars-traverse.json`) |
| [Landestellen-Steckbriefe](https://mars.nasa.gov/mars2020/) | Viking, Pathfinder, Spirit, Opportunity, Phoenix, Curiosity, InSight, Perseverance, Zhurong |

### Raumsonden & Wikipedia

| Quelle | Verwendung |
|---|---|
| [NASA Missionsseiten](https://science.nasa.gov/missions/) · [ESA](https://www.esa.int) | Steckbriefe der Raumsonden (Voyager 1/2, New Horizons, Pioneer 10/11, Parker, JWST, SOHO, Juno, Europa Clipper, JUICE, BepiColombo …) |
| [Wikipedia (de)](https://de.wikipedia.org) | Weiterführende Suche im Steckbrief |

## 13. 3D-Modelle

| Quelle | Verwendung | Lizenz |
|---|---|---|
| [NASA 3D Resources](https://github.com/nasa/NASA-3D-Resources) | JWST, Hubble, ISS (≈ 96 MB, beim Deploy geladen), Voyager, Pioneer, Parker, Juno, Perseverance/Curiosity, LRO, Asteroiden (Eros, Bennu, Itokawa, Kleopatra …) | frei verwendbar |
| ESA (Cosmographia-Modelle aus den [SPICE-Daten](https://spiftp.esac.esa.int/data/SPICE/)) | JUICE, BepiColombo | © ESA – Lizenz für Weitergabe ungeklärt |
| Prozedural (`src/space/surface-models.ts`) | Lander, Flaggen, Fahrzeuge an Mond- und Mars-Landestellen | eigener Code |
| [Draco](https://google.github.io/draco/) | Kompression der GLB-Modelle (`public/draco`) | Apache-2.0 (Lizenztext in `public/draco/LICENSE`) |

## 14. Software & Bibliotheken

| Projekt | Zweck |
|---|---|
| [Vite](https://vite.dev) · [TypeScript](https://www.typescriptlang.org) | Build & Sprache |
| [MapLibre GL JS 6](https://maplibre.org) | 2D-Karte & Globus |
| [three.js](https://threejs.org) | 3D-Sonnensystem |
| [satellite.js](https://github.com/shashwatak/satellite-js) | SGP4-Bahnberechnung |
| [hls.js](https://github.com/video-dev/hls.js) | Live-Videos der Webcams (HLS); auch als Textur der 3D-Kameratafel |
| [GitHub Pages](https://pages.github.com) · [GitHub Actions](https://github.com/features/actions) | Hosting & Deploy |
| [Cloudflare Workers](https://workers.cloudflare.com) | optionaler Daten-Proxy |

## 15. Optionale Schlüssel

Alle kostenlos; werden nur im `localStorage` des Browsers gespeichert (außer den Action-Secrets).

| Schlüssel | Wofür | Anmeldung |
|---|---|---|
| Google Routes · OpenRouteService · GraphHopper | Routenplanung (die Dienste ohne Schlüssel laufen immer als Fallback) | siehe Tabelle Basiskarten |
| OpenWeatherMap | zusätzliche Wetterkarten | [openweathermap.org/api](https://openweathermap.org/api) |
| NASA FIRMS `MAP_KEY` | anklickbare Feuer-Hotspots | [firms.modaps.eosdis.nasa.gov/api](https://firms.modaps.eosdis.nasa.gov/api/map_key/) |
| aisstream.io | Schiffe weltweit | [aisstream.io](https://aisstream.io) |
| Windy Webcams | weltweite Webcams | [api.windy.com](https://api.windy.com/webcams) |
| NPS API | Nationalpark-Webcams | [nps.gov/developer](https://www.nps.gov/subjects/developer/get-started.htm) |
| Transport Victoria · CTA · Trafiklab | Fahrzeuge Melbourne · Chicago · Schweden | siehe Tabelle Verkehr |

## 16. Zeugen-Karte (Dokumentation)

Quellen der Standardkarte „Zeitzeugen". Inhalte beziehen sich auf Kriegsdokumentation und
politische Ereignisse – mit Inhalts-Warnung beim ersten Öffnen.

| Anbieter | Verwendung in Orbis | Zugang |
|---|---|---|
| [Archive Genocide](https://archivegenocide.com/) 🟢🌐📦 | `warfootage` – Videopositionen (exakte Pins, approximierte Clips als Heatmap), Backend-JSON `/geolocation/data` | Web |
| [whofundedgenocide.com](https://whofundedgenocide.com/) (FEC-Bulkdaten) 🟢📦 | `moneyflow` – PAC-Geldflüsse pro Kongresswahlbezirk; Skript `scripts/moneyflow.mjs` → `public/data` | Web |
| [demonstrations.org](https://demonstrations.org/) (Demos Berlin e.V.) 🟢📦 | `demos` – angemeldete Versammlungen D/AT/CH der kommenden Tage; API-Spiegel der amtlichen Versammlungslisten (GeoJSON, Routen als LineString); Task `demos` in `collectors/fetch-data.ts` (Orbismap/data) alle 15 min → R2-Bucket (Orbismap/data) | [API](https://api.demonstrations.org/v1/docs) · **CC BY-SA 4.0** |
| [Crowd Counting Consortium](https://dataverse.harvard.edu/dataverse/crowdcountingconsortium) (Harvard/UConn) 🟢📦 | `usprotests` – US-Protestevents mit Geocodierung, Datum, Größe, Themen; Task `ccc-us` wöchentlich → R2-Bucket (Orbismap/data) | [DOI 10.7910/DVN/RI9JFU](https://doi.org/10.7910/DVN/RI9JFU) · **CC0 1.0** |
| [Bellingcat – Civilian Harm in Ukraine](https://ukraine.bellingcat.com/) 🟢📦 | `ukraineharm` – verortete Vorfälle ziviler Schäden seit 24.02.2022 (Beleg-Links zu Originalposts, keine Medien); Task `ukraine-harm` täglich → R2-Bucket (Orbismap/data) | Rohdaten der TimeMap (JSON), **Lizenz nicht angegeben** – Attribution und Link |
| [Kiel Ukraine Support Tracker](https://www.ifw-kiel.de/topics/war-against-ukraine/ukraine-support-tracker/) (Institut für Weltwirtschaft) 🟢📦 | `ukrainesupport` – zugewiesene Hilfe je Geberland (Mrd. €, finanziell/humanitär/militärisch), Blatt „Country Summary (€)“ der XLSX; Task `ukraine-support` wöchentlich | XLSX-Download, **Lizenz nicht angegeben** – Attribution und Link |
| [Tech for Palestine](https://data.techforpalestine.org/) 🟢 | `gazazahlen` – Tageszahlen Gaza/Westjordanland (Gesundheitsministerium, UN-OCHA), Infrastruktur-Schäden, Namensliste (Zusammenfassung); direkt aus dem Browser (CORS `*`) | **Public Domain** |
| [IPC – Integrated Food Security Phase Classification](https://www.ipcinfo.org/) via HDX 🟢📦 | `gazahunger` – Ernährungslage je Governorate (Phasen 1–5, Verlauf); Task `ipc-gaza` täglich | **CC0** |
| [IDMC – Internal Displacement Updates](https://www.internal-displacement.org/) via HDX 🟢📦 | `gazavertreibung` – Vertreibungsereignisse Gaza/Westjordanland; Task `gaza-hdx` | **CC BY-IGO** |
| [Healthsites.io / OpenStreetMap](https://healthsites.io/) via HDX 🟢📦 | `gazagesundheit` – kartierte Gesundheitseinrichtungen (Umrisse als Punkt); Task `gaza-hdx` | **ODbL** |
| [Insecurity Insight](https://insecurityinsight.org/) via HDX 🟢📦 | `ukrainelage` – Vorfälle mit Explosivwaffen je Oblast (Koordinaten im Datensatz gelöscht, nur Region); Task `ukraine-oblast` | **CC BY-SA** |
| [Ukrainian Air Raid Sirens Dataset](https://github.com/Vadimkin/ukrainian-air-raid-sirens-dataset) (Vadimkin) 🟢📦 | `ukrainelage` – Alarmstunden je Oblast und Monat (nur Oblast-Zeilen); Task `ukraine-oblast` | **MIT** |
| [WHO Surveillance System for Attacks on Health Care](https://extranet.who.int/ssa/Index.aspx) via HDX 🟢📦 | `ukrainezahlen` – Angriffe aufs Gesundheitswesen je Monat (ohne Ort); Task `ukraine-oblast` | **CC BY** |

**Lizenzen der neuen Quellen:** demonstrations.org **CC BY-SA 4.0** (Attribution wie im
[Layer](../src/globe/layers/defs/demos.ts) verlinkt, enthaltene Weitergabe unter gleichen
Bedingungen); Crowd Counting Consortium **CC0 1.0** (frei nutzbar, Zitation willkommen). Beide
ohne Anmeldung; der 15-min- bzw. wöchentliche Abruf läuft im GitHub Action, der Browser
kontaktiert die Anbieter nie direkt.
