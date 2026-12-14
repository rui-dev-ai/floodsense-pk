# FloodSense PK

**Flood warnings for your house, not your district.** سیلاب سے خبردار

FloodSense PK tells one family whether **their own house** is at risk of flooding in the next 7 days, why, and **where to go**: on a simple map, in a voice note in their own language, with live AI answers for anything the map can't cover.

> v2 of **Khabardar** (1st place, CYE 2026 Innovation Sprint). See [What's new in v2](#whats-new-in-v2).

**Live app:** https://floodsense-pk.vercel.app  ·  **Download the app:** https://floodsense-pk.vercel.app/download  ·  **2022 demo:** add `?demo=1`

**Built by:** Syed Ruidar Ali Shah · Muhammad Anus Manan Raja

## What it does
1. **Search or move the pin, tap "Safe here?"**: anywhere in Pakistan you get Safe / Watch / Warning / Danger for the next 7 days, from three checks:
   - **River**: live GloFAS forecast at the nearest of 235 river points, against that river's own history
   - **Rain**: heavy-rain days ahead (PMD bands), with a "% sure" from 50 forecast runs
   - **Hills**: flash-flood risk where heavy rain meets steep ground
2. **Nearest safe place (new)**: on Warning or Danger the app finds the closest school, hospital, mosque or assembly point that is **at least 3 m higher**, draws the **walking route**, and gives distance, time and one-tap directions.
3. **Ask FloodSense AI (new)**: Gemini + live Google Search for current PMD/NDMA/PDMA alerts, news, road closures and relief camps, using our own forecast as context. Answers in Urdu, Sindhi, Punjabi, Pashto or English. Where our river model doesn't reach (e.g. urban flooding in Karachi or Lahore) the app suggests asking the AI.
4. **City and village search (new)**: 40+ cities built in (Islamabad, Rawalpindi, Lahore, Karachi, Multan, Peshawar, Swabi, Mardan, Swat, Abbottabad, D.I. Khan, Hyderabad, Sukkur, Quetta, Gilgit, Muzaffarabad...) plus any village via OpenStreetMap.
5. **Your house**: in Nowshera/Charsadda (KP) and Dadu (Sindh), all 44,000 buildings have their own level.
6. **Hear it**: the warning as a voice note in Urdu, Sindhi, Punjabi, Pashto or English.
7. **Install it (new)**: installable app (PWA) with offline voice notes, plus an Android APK on the `/download` page with a QR code.
8. **Air** tab (smog forecast) and the guided **2022 flood replay** demo.

## What's new in v2
| | v1 (Khabardar) | v2 (FloodSense PK) |
|---|---|---|
| Where to go | Not covered | Nearest higher safe building + walking route |
| Live info | Forecast only | Gemini AI with Google Search, in 5 languages |
| Finding a place | Drag the map | Search 40+ cities or any village |
| On the phone | Website | Installable app + Android APK + download page |
| Brand | Khabardar / Sailaab | FloodSense PK |

## Does it work? (our checks against 2022)
| Check | Result |
|---|---|
| Dadu, Johi flood channel | Crossed our Warning line on 17 Aug 2022, 10 days before its record peak on 27 Aug |
| Kabul River at Nowshera vs Federal Flood Commission gauges | Timing right (peak 28 Aug real, 30 Aug model), size too small (the model saw about a fifth of the real flow) |
| Blind house test, 44,000 houses | Houses we flag from height and distance alone really flooded 76% (Nowshera) and 62% (Dadu) of the time, against 46% and 39% for the rest |

Honest limits: the global river model covers big rivers only, free height data is rough (so we rank houses rather than promise depths), the 50/30/20 weights were checked on 2022 only, and AI answers can be wrong (we show their sources).

## Run locally
```bash
cp .env.example .env          # add your GEMINI_API_KEY (never commit .env)
cd web && npm install && npm run dev   # website on http://localhost:5173
node api/_dev-server.js                # API on :3001 (in a second terminal; set GEMINI_API_KEY in that shell)
# or, all together:  npx vercel dev   (from the repo root)
```

## Deploy
See [DEPLOY.md](DEPLOY.md): GitHub repo, Vercel (with `GEMINI_API_KEY`), Android APK and the download page.

## How it works
```
GloFAS river forecast (Open-Meteo Flood API, free)  ─┐
Google Open Buildings (house footprints)            ─┼─► risk engine (/api) ─► map (web/) ─► voice alert
2022 flood extent (UNOSAT) + terrain elevation      ─┘
```

## Repo layout
| Folder | Owner | What's in it |
|---|---|---|
| `web/` | Part A | The website: Vite + React + MapLibre map, all UI/UX, the guided demo |
| `data/` | Part B | Python scripts that build the buildings + 2022 flood data files |
| `api/` | Part C | Vercel serverless functions: forecast, house + spot risk, safe place, AI |
| `voice/`, `pitch/` | Part D | Voice notes, alert text in 4 languages, deck, demo video |
| `shared/` | everyone | `CONTRACT.md` (data shapes everyone agrees on) + mock data |
| `docs/` | everyone | The plan and one brief per part |

Start with [docs/PLAN.md](docs/PLAN.md), then read your own part in `docs/parts/`.

## APIs, data and libraries used
(Every team member adds to this list when they add something.)

| Name | Used for | License / cost |
|---|---|---|
| [Open-Meteo Flood API](https://open-meteo.com/en/docs/flood-api) (GloFAS v4) | 7-day river discharge forecast + river history for the danger thresholds (data starts 1997) | Free, no key, CC BY 4.0 |
| [Open-Meteo Elevation API](https://open-meteo.com/en/docs/elevation-api) (Copernicus DEM 90 m) | Ground height for "tap anywhere" risk | Free, no key, CC BY 4.0 |
| [Google Open Buildings v3](https://sites.research.google/open-buildings/) | House footprints | CC BY 4.0 |
| [UNOSAT 2022 Pakistan flood extents](https://data.humdata.org/dataset/satellite-detected-water-extents-between-01-and-29-august-2022-over-pakistan) (HDX, event FL20220808PAK, VIIRS 1 Jul-31 Aug 2022) | 2022 flooded area, `flooded_2022` on each house | Free, CC BY-SA |
| [Copernicus DEM GLO-30](https://registry.opendata.aws/copernicus-dem/) (on AWS) | House ground height + height above the river (`data/`) | Free, no key, Copernicus licence (attribution) |
| [OpenStreetMap](https://www.openstreetmap.org/) via [Overpass API](https://overpass-api.de/) | River lines in the showcase districts + national rivers (Kabul, Swat, Gilgit...) | Free, ODbL |
| [Federal Flood Commission daily flood reports](https://ffc.gov.pk/) (Aug-Sep 2022) | Proof: real 2022 Kabul flows at Nowshera vs GloFAS | Public |
| [Copernicus EWDS](https://ewds.climate.copernicus.eu/) (GloFAS forecast archive) | Proof: forecasts issued in Aug 2022 (script ready, needs a free account) | Free account, CC BY 4.0 |
| geopandas, shapely, pyproj, rasterio, pandas, numpy, scipy, requests, s2sphere | Python data pipeline (`data/`) | BSD / MIT / Apache-2.0 |
| [MapLibre GL JS](https://maplibre.org/) | The map | BSD-3 |
| [OpenFreeMap](https://openfreemap.org/) (OpenStreetMap data) | Map tiles + fonts for our own Khabardar map style | Free, no key, ODbL (OSM) |
| [Open-Meteo Weather + Ensemble API](https://open-meteo.com/en/docs/ensemble-api) (ECMWF) | 7-day rain forecast, soil wetness, and the 50 forecast runs behind the rain "% sure" | Free, no key, CC BY 4.0 |
| [Open-Meteo Historical Forecast API](https://open-meteo.com/en/docs/historical-forecast-api) | Rain on the 2022 demo day | Free, no key, CC BY 4.0 |
| [Open-Meteo Air Quality API](https://open-meteo.com/en/docs/air-quality-api) (Copernicus CAMS) | Smog (PM2.5) forecast for the Air mode | Free, no key, CC BY 4.0 |
| [Natural Earth](https://www.naturalearthdata.com/) | Pakistan outline + major river lines, place names for the national points | Public domain |
| [Google Fonts](https://fonts.google.com/) (Inter, Inter Tight, Noto Nastaliq Urdu, Noto Naskh Arabic) | Type, incl. Urdu and Sindhi | OFL |
| React, Vite | Website | MIT |
| [edge-tts](https://github.com/rany2/edge-tts) | Urdu + English voice notes (fallback when no human recording) | Free, LGPL-3.0 |
| [FFmpeg](https://ffmpeg.org/) | Cleans up phone recordings of the voice notes into mp3 | Free, LGPL/GPL |
| [Meta MMS-TTS Punjabi](https://huggingface.co/facebook/mms-tts-pan) via [Hugging Face Transformers](https://github.com/huggingface/transformers) + [PyTorch](https://pytorch.org/) | Punjabi voice notes (no Microsoft Punjabi voice exists). Runs offline, no key | Free; model CC-BY-NC 4.0, libraries Apache-2.0 / BSD |
| [Remotion](https://www.remotion.dev/) + [Playwright](https://playwright.dev/) | The demo video: Playwright records the real site, Remotion edits it with captions (`pitch/video/`) | Free (Remotion free licence for individuals), Playwright Apache-2.0 |
| [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) | Voiceover of the local-voice cut of the demo video, made on our own computer (`pitch/video/scripts/vo_local.py`) | Free, Apache-2.0 |
| [faster-whisper](https://github.com/SYSTRAN/faster-whisper) (Whisper small.en) | Word-timed captions and the .srt for the demo video, made on our own computer (`pitch/video/scripts/captions_local.py`) | Free, MIT |
| [NASA Earth Observatory: Lake Manchar is Overflowing](https://science.nasa.gov/earth/earth-observatory/lake-manchar-is-overflowing-150306/) | Real Landsat images of Lake Manchar on 25 Jun and 5 Sep 2022, in the demo video | Public domain (NASA), credited on screen |
| [Sentinel-2 cloudless 2020 by EOX](https://s2maps.eu) | Satellite imagery under the 3D Dadu flyover in the demo video | Free, CC BY-NC-SA 4.0, credited on screen |
| [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) | 3D terrain for the Dadu flyover in the demo video | Free, open data (attribution) |
| Google Chrome (headless) | Exports the pitch deck slides to PDF (`pitch/deck/export.mjs`) | Free |
| [Google Gemini API](https://ai.google.dev/) with Google Search grounding | "Ask FloodSense": live alerts/news and answers where local data is thin (`api/ask.js`) | Free tier (key in env var, never in the repo) |
| [Overpass API](https://overpass-api.de/) (OpenStreetMap) | Nearest safe place: schools, hospitals, mosques, assembly points (`api/safeplace.js`) | Free, no key, ODbL |
| [FOSSGIS OSRM foot routing](https://routing.openstreetmap.de/) | Walking route to the safe place | Free, no key, ODbL |
| [Nominatim](https://nominatim.org/) (OpenStreetMap) | Search any village or town in Pakistan | Free, no key, ODbL |
| [qrcode](https://github.com/soldair/node-qrcode) | QR code on the download page | MIT |
| Vercel | Hosting + API | Free tier |

## Credits
**FloodSense PK v2 was built by Syed Ruidar Ali Shah and Muhammad Anus Manan Raja.**

FloodSense PK v2 builds on **Khabardar** by Team Puchkebataya (Ibrahim, Hasib, Zarrar, Abdullah), 1st place at the Capital Youth Expo 2026 Innovation Sprint. The v1 core logic was written Nov 25-28, 2026; the v2 features above were added in December 2026.
