<div align="center">

# 🌊 FloodSense PK

### Flood warnings for *your house*, not your district.
**سیلاب سے خبردار** · House-level flood risk, a safe place to walk to, and live AI answers, in 5 Pakistani languages.

[![Live app](https://img.shields.io/badge/Live%20app-floodsense--pk.vercel.app-0E7C86?style=for-the-badge&logo=vercel&logoColor=white)](https://floodsense-pk.vercel.app)
[![Install](https://img.shields.io/badge/Install-PWA-14B8A6?style=for-the-badge&logo=pwa&logoColor=white)](https://floodsense-pk.vercel.app/download)
[![2022 replay](https://img.shields.io/badge/Try-2022%20flood%20replay-F59E0B?style=for-the-badge)](https://floodsense-pk.vercel.app/?demo=1)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![MapLibre](https://img.shields.io/badge/MapLibre%20GL-5-396CB2?logo=maplibre&logoColor=white)
![Node](https://img.shields.io/badge/API-Vercel%20Serverless%20(Node)-000000?logo=vercel&logoColor=white)
![Gemini](https://img.shields.io/badge/AI-Gemini%202.5%20Flash%20%2B%20Search-8E75B2?logo=googlegemini&logoColor=white)
![Python](https://img.shields.io/badge/Data-Python%20%7C%20GeoPandas-3776AB?logo=python&logoColor=white)
![Languages](https://img.shields.io/badge/Languages-Urdu%20%C2%B7%20Sindhi%20%C2%B7%20Punjabi%20%C2%B7%20Pashto%20%C2%B7%20English-0E7C86)
![Cost](https://img.shields.io/badge/Running%20cost-%240-22C55E)

[![License: MIT](https://img.shields.io/badge/License-MIT-F5C518)](LICENSE)
![Built with Kiro](https://img.shields.io/badge/Built%20with-Kiro-7B3FE4)
![MLH](https://img.shields.io/badge/MLH-Hackathon-265A8F?logo=majorleaguehacking&logoColor=white)

**Built by Syed Ruidar Ali Shah · Muhammad Anus Manan Raja**

</div>

---

## 📑 Contents
- [The problem](#-the-problem)
- [Our answer](#-our-answer)
- [Features](#-features)
- [What's new in v2](#-whats-new-in-v2)
- [How it works](#%EF%B8%8F-how-it-works)
- [The risk engine](#-the-risk-engine)
- [Does it work? Validation on the 2022 floods](#-does-it-work-validation-on-the-2022-floods)
- [Tech stack](#%EF%B8%8F-tech-stack)
- [Run locally](#-run-locally)
- [Deploy](#-deploy)
- [Project structure](#-project-structure)
- [Security and privacy](#-security-and-privacy)
- [Honest limits](#%EF%B8%8F-honest-limits)
- [Roadmap](#%EF%B8%8F-roadmap)
- [FAQ](#-faq)
- [Data, APIs and licences](#-data-apis-and-licences)
- [License](#-license)
- [Team and credits](#-team-and-credits)

---

## 🚨 The problem

In 2022 Pakistan had the worst floods in its history. About **33 million people** were affected, more than **1,700 people** died, and damage and losses passed **US$30 billion** (Government of Pakistan, *Post-Disaster Needs Assessment*, 2022).

Warnings did exist, but they were issued **per district or per river**. A district can be 10,000 km². A family in Nowshera or Dadu could not tell from a district bulletin:

- ❓ **Is *my* house going to flood?**
- ❓ **When, and how sure are you?**
- ❓ **Where exactly do I go, and how do I get there?**
- ❓ **Can you tell me in my own language?** Many people at risk don't read English, and some don't read at all.

## 💡 Our answer

**FloodSense PK** turns free global flood, rain and terrain data into a **personal, 7-day flood warning for one house**, then tells the family **where the nearest higher, safe building is and how to walk there**, as a map, a voice note and a chat in Urdu, Sindhi, Punjabi, Pashto or English.

> **Tap the map → "Safe here?" → Safe / Watch / Warning / Danger, the reason why, the day it peaks, and a walking route to safety.**

It runs in any phone browser, installs like an app, keeps voice notes offline, and costs **$0 to run**.

---

## ✨ Features

| | Feature | What the user gets |
|---|---|---|
| 🎯 | **"Safe here?" for any spot in Pakistan** | Search a place or move the pin. You get **Safe / Watch / Warning / Danger** for the next 7 days, the day it peaks, and the reason in plain words. |
| 🌊 | **River check** | Live GloFAS forecast at the nearest of **235 river points**, compared with *that river's own* 40-year history, not a fixed national line. |
| 🌧️ | **Rain check** | Heavy-rain days ahead on PMD bands, with a **"% sure"** taken from **50 ensemble forecast runs**. |
| ⛰️ | **Hills check** | Flash-flood risk where heavy rain meets steep ground. |
| 🏠 | **House-level risk** | In **Nowshera / Charsadda (KP)** and **Dadu (Sindh)**, every one of **44,000 buildings** has its own risk score. |
| 🧭 | **Nearest safe place** *(new)* | On Warning or Danger the app finds the closest school, hospital, mosque or assembly point that is **at least 3 m higher**, draws the **walking route**, and gives distance, time and one-tap directions. |
| 🤖 | **Ask FloodSense AI** *(new)* | Gemini with **live Google Search** for current PMD / NDMA / PDMA alerts, news, road closures and relief camps, using our forecast as context. Answers in 5 languages and **shows its sources**. |
| 🔎 | **City and village search** *(new)* | **40+ cities built in** (Islamabad, Rawalpindi, Lahore, Karachi, Multan, Peshawar, Swabi, Mardan, Swat, Abbottabad, D.I. Khan, Hyderabad, Sukkur, Quetta, Gilgit, Muzaffarabad and more), plus **any village** through OpenStreetMap. |
| 🔊 | **Voice alerts** | Every warning as a **voice note** in Urdu, Sindhi, Punjabi, Pashto or English, for people who can't read the screen. |
| 📲 | **Installable app** *(new)* | Install straight from the browser on Android or iPhone (PWA). Voice notes and the app shell work **offline**. Install page with a QR code at [`/download`](https://floodsense-pk.vercel.app/download). |
| 🌫️ | **Air mode** | 7-day smog (PM2.5) forecast for the same spot. |
| ⏪ | **2022 flood replay** | A guided replay of August 2022 that shows what FloodSense would have said, day by day. Open with [`?demo=1`](https://floodsense-pk.vercel.app/?demo=1). |

---

## 🆕 What's new in v2

FloodSense PK v2 builds on **Khabardar** (v1), which won 1st place at the Capital Youth Expo 2026 Innovation Sprint. v1 answered *"Is my house at risk?"*. v2 also answers **"Where do I go?"** and **"What is happening right now?"**

| | v1 · Khabardar | v2 · FloodSense PK |
|---|---|---|
| **Where to go** | Not covered | ✅ Nearest **higher** safe building + walking route + directions |
| **Live information** | Forecast only | ✅ Gemini AI with Google Search, in 5 languages, with sources |
| **Finding a place** | Drag the map | ✅ Search 40+ cities or any village |
| **Gaps in coverage** | No answer | ✅ AI fallback where the river model doesn't reach (e.g. urban flooding in Karachi or Lahore) |
| **On the phone** | Website | ✅ Installable PWA, offline voice notes, install page with QR code |
| **Look** | Khabardar theme | ✅ New ocean-teal design, frosted-glass panels |

---

## 🏗️ How it works

```mermaid
flowchart LR
    subgraph Sources["🌐 Free data sources"]
        G[GloFAS river forecast<br/>Open-Meteo Flood API]
        E[ECMWF 50-run ensemble<br/>rain forecast]
        D[Copernicus DEM<br/>ground height]
        B[Google Open Buildings<br/>44,000 houses]
        U[UNOSAT 2022<br/>flood extent]
        O[OpenStreetMap<br/>Overpass · OSRM · Nominatim]
        GM[Gemini 2.5 Flash<br/>+ Google Search]
    end

    subgraph Pipeline["🐍 data/ (Python, offline)"]
        P[Build house files<br/>height above river,<br/>distance, flooded 2022]
    end

    subgraph API["⚡ api/ (Vercel serverless)"]
        R["/api/risk · /api/house<br/>risk engine"]
        F["/api/forecast · /api/national"]
        S["/api/safeplace"]
        A["/api/ask"]
    end

    subgraph Web["📱 web/ (React + MapLibre PWA)"]
        M[Map + Safe here?]
        V[Voice note]
        W[Walking route]
        C[AI chat]
    end

    B --> P
    U --> P
    D --> P
    P --> R
    G --> R
    E --> R
    D --> R
    G --> F
    O --> S
    D --> S
    GM --> A
    R --> M --> V
    F --> M
    S --> W
    A --> C
```

**One tap, end to end:**
1. The app sends the spot to `/api/risk`.
2. The API finds the nearest river point, pulls its **7-day GloFAS forecast**, the **rain ensemble** and the **ground height**.
3. The **risk engine** scores every forecast day and returns the worst level, the day it peaks and a reason.
4. On **Warning** or **Danger**, the app calls `/api/safeplace`, which searches OpenStreetMap for public buildings within 5 km, keeps only those **≥ 3 m higher**, ranks them, and asks OSRM for a **walking route**.
5. The family hears the result as a **voice note** and can ask the **AI** anything the map can't answer.

---

## 🧮 The risk engine

The engine is pure maths with no network calls (`api/_lib/risk.js`), so it is fast, testable and explainable.

**1. River level, measured against the river's own history.** Each of the 235 river points has its own lines:

| Level | Discharge line | Meaning |
|---|---|---|
| 🟢 Safe | below p90 | A normal day for this river |
| 🟡 Watch | ≥ **p90** | Top 10% of days since 1984 |
| 🟠 Warning | ≥ **p99** | Top 1% of days |
| 🔴 Danger | ≥ **90% of the 2022 peak** (and at least 1.1 × p99) | Almost as high as the 2022 disaster |

**2. River severity (0 to 1).** A smooth version of the level, drawn as straight lines through: 0 → 0, p90 → 0.3, p99 → 0.6, danger → 0.9, 2022 peak → 1.

**3. House exposure (0 to 1).**

```
exposure = 0.5 × height  (0 m above river = 1, 10 m+ = 0)
         + 0.3 × distance (0 m from river = 1, 2 km+ = 0)
         + 0.2 × flooded in 2022 (yes = 1)
```

For a spot that isn't a mapped house, we use only height and distance (re-weighted 5/8 and 3/8). Anything more than **10 km** from a major river has no river exposure.

**4. Score and level.**

```
score = severity × exposure × 100      →  Safe < 25 ≤ Watch < 50 ≤ Warning < 75 ≤ Danger
```

The **rain** and **hills** checks run alongside it. The final answer is the worst of the three, with the reason in plain words.

**5. Safe-place ranking.** Candidates are schools, colleges, hospitals, clinics, mosques, police and fire stations, town halls, community centres, assembly points and shelters. They must be **at least 3 m higher** than the house, and are ranked by `0.6 × height gain + 0.4 × closeness`, with a small bonus for building types that make good shelters.

---

## ✅ Does it work? Validation on the 2022 floods

We tested the system against what really happened in 2022.

| Test | Result |
|---|---|
| ⏱️ **Early warning, Dadu (Johi flood channel)** | Crossed our **Warning** line on **17 Aug 2022**, **10 days before** its record peak on 27 Aug. |
| 📈 **Kabul River at Nowshera vs Federal Flood Commission gauges** | **Timing right**: peak 28 Aug real, 30 Aug model. **Size too small**: the global model saw about a fifth of the real flow, so we rank by each river's own history instead of trusting raw volumes. |
| 🏠 **Blind house test, 44,000 houses** | Houses we flag from height and distance alone **really flooded 76% (Nowshera) and 62% (Dadu)** of the time, against **46% and 39%** for the rest. |

---

## 🛠️ Tech stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Vite 8, MapLibre GL JS 5, OpenFreeMap tiles, PWA (manifest + service worker) |
| **Backend** | Vercel serverless functions (Node.js), in-memory caching, per-IP rate limits |
| **AI** | Google Gemini 2.5 Flash with Google Search grounding |
| **Forecasts** | Open-Meteo Flood (GloFAS v4), Ensemble (ECMWF, 50 runs), Elevation, Air Quality (CAMS) |
| **Maps and routing** | OpenStreetMap: Overpass (safe places), FOSSGIS OSRM (walking routes), Nominatim (search) |
| **Data pipeline** | Python: GeoPandas, Shapely, Rasterio, PyProj, Pandas, NumPy, SciPy |
| **Voice** | Human recordings, edge-tts (Urdu, English), Meta MMS-TTS (Punjabi), FFmpeg |
| **Hosting** | Vercel (free tier) |

---

## 💻 Run locally

**Requirements:** Node.js 20+, npm, and a free [Gemini API key](https://aistudio.google.com/apikey) (only for the AI chat).

```bash
git clone https://github.com/rui-dev-ai/floodsense-pk.git
cd floodsense-pk
cp .env.example .env                   # add your GEMINI_API_KEY (never commit .env)

# Terminal 1: the website on http://localhost:5173
cd web && npm install && npm run dev

# Terminal 2: the API on http://localhost:3001
node api/_dev-server.js

# Or run both together from the repo root:
npx vercel dev
```

| Variable | Required | Default | Purpose |
|---|---|---|---|
| `GEMINI_API_KEY` | For AI chat only | none | Gemini API key |
| `GEMINI_MODEL` | No | `gemini-flash-latest` | Gemini model (we use `gemini-2.5-flash` in production) |

Everything except the AI chat works with **no keys at all**.

## 🚀 Deploy

See **[DEPLOY.md](DEPLOY.md)** for the full steps. In short:

1. Import the repo into **Vercel** (the root `vercel.json` builds `web/` and serves `api/`).
2. Add `GEMINI_API_KEY` (and optionally `GEMINI_MODEL`) under **Settings → Environment Variables**.
3. Deploy. The app, the API and the install page at `/download` go live together.

---

## 📁 Project structure

```
floodsense-pk/
├── web/          React + MapLibre app, PWA, install page (/download)
│   ├── src/components/   Map panel, search, safe place, AI chat, replay, intro
│   └── public/           Manifest, service worker, icons, data files
├── api/          Vercel serverless functions
│   ├── risk.js · house.js     Spot and house risk
│   ├── forecast.js · national.js · replay.js
│   ├── safeplace.js           Nearest higher safe place + walking route
│   ├── ask.js                 Gemini + Google Search
│   └── _lib/risk.js           The risk engine (pure maths)
├── data/         Python pipeline that builds the house and 2022 flood files
├── voice/        Voice notes and alert text in 5 languages
├── pitch/        Pitch deck
├── shared/       CONTRACT.md (data shapes) + mock data
├── docs/         Plan and design notes
├── DEPLOY.md     Deployment guide
└── vercel.json   Build, routes and headers
```

---

## 🔒 Security and privacy

- 🔑 **No secrets in the code.** The Gemini key lives only in a Vercel environment variable. `.env` is git-ignored; only `.env.example` is committed.
- 🚦 **Abuse limits.** `/api/ask` is limited per IP (8 questions a minute) and questions are capped at 600 characters.
- 👤 **No accounts, no tracking.** No sign-up, no user database. A tapped location is used to answer that request and is not saved by us.
- 🧾 **AI is labelled as AI.** Answers show their web sources, and the app always points to **Rescue 1122** and **NDMA (1700)** for emergencies.
- 🛡️ **Graceful failure.** If a map or AI service is down, the app says so clearly instead of showing a wrong answer.

## ⚖️ Honest limits

- The global river model (GloFAS) covers **big rivers**. Small streams and **urban flooding** are not modelled, so the app points users to the AI for those areas.
- Free height data is rough (30–90 m), so we **rank** houses by risk and do not promise flood depths.
- The 50 / 30 / 20 exposure weights were checked on **2022 only**.
- AI answers can be wrong. We show their sources and never use them to set the risk level.
- **FloodSense PK supports official warnings; it does not replace them.** Always follow PMD, NDMA, PDMA and Rescue 1122.

---

## 🗺️ Roadmap

- [x] House-level risk in 3 districts (v1)
- [x] Nearest higher safe place + walking route
- [x] Live AI with Google Search, 5 languages
- [x] 40+ cities and any-village search
- [x] Installable PWA with offline voice notes
- [ ] **WhatsApp and SMS alerts** for families without smartphones
- [ ] House-level data for **more districts** (Swat, Charsadda, Jacobabad, Rajanpur…)
- [ ] **Urban flood** layer for Karachi and Lahore
- [ ] **Offline maps** for areas that lose signal during floods
- [ ] Direct feeds from **NDMA / PDMA** bulletins
- [ ] Google Play release

---

## ❓ FAQ

<details>
<summary><b>Is this an official government warning?</b></summary>

No. FloodSense PK is a community tool built on open data. It helps people understand official warnings for their own house. Always follow PMD, NDMA, PDMA and Rescue 1122.
</details>

<details>
<summary><b>Does it work outside Nowshera, Charsadda and Dadu?</b></summary>

Yes. "Safe here?" works for **any spot in Pakistan** using river, rain and hill checks. The extra **house-by-house** scores are available in those three districts for now.
</details>

<details>
<summary><b>How far ahead can it warn?</b></summary>

Each forecast looks **7 days** ahead, and it is refreshed every day. In the 2022 replay, Dadu crossed our Warning line **10 days before** its record peak.
</details>

<details>
<summary><b>What if there's no safe building nearby?</b></summary>

The app says so and suggests moving to the nearest higher ground, then calling Rescue 1122. You can also ask the AI for relief camps near you.
</details>

<details>
<summary><b>Does it need the internet?</b></summary>

A live forecast needs a connection. Once installed, the app shell and voice notes work **offline**.
</details>

<details>
<summary><b>How much does it cost to run?</b></summary>

**Nothing.** Every data source is free, hosting is on Vercel's free tier, and Gemini runs on its free tier.
</details>

<details>
<summary><b>Do I need to install anything?</b></summary>

No. Open [floodsense-pk.vercel.app](https://floodsense-pk.vercel.app) in any phone browser. To add it to your home screen, see [/download](https://floodsense-pk.vercel.app/download).
</details>

---

## 📚 Data, APIs and licences

| Name | Used for | Licence / cost |
|---|---|---|
| [Open-Meteo Flood API](https://open-meteo.com/en/docs/flood-api) (GloFAS v4) | 7-day river forecast + river history for the thresholds | Free, CC BY 4.0 |
| [Open-Meteo Ensemble API](https://open-meteo.com/en/docs/ensemble-api) (ECMWF) | Rain forecast, soil wetness, 50 runs for "% sure" | Free, CC BY 4.0 |
| [Open-Meteo Historical Forecast API](https://open-meteo.com/en/docs/historical-forecast-api) | Rain on the 2022 replay day | Free, CC BY 4.0 |
| [Open-Meteo Elevation API](https://open-meteo.com/en/docs/elevation-api) (Copernicus DEM 90 m) | Ground height for any spot and for safe places | Free, CC BY 4.0 |
| [Open-Meteo Air Quality API](https://open-meteo.com/en/docs/air-quality-api) (CAMS) | PM2.5 forecast for Air mode | Free, CC BY 4.0 |
| [Google Open Buildings v3](https://sites.research.google/open-buildings/) | House footprints | CC BY 4.0 |
| [UNOSAT 2022 Pakistan flood extents](https://data.humdata.org/dataset/satellite-detected-water-extents-between-01-and-29-august-2022-over-pakistan) | Which houses flooded in 2022 | CC BY-SA |
| [Copernicus DEM GLO-30](https://registry.opendata.aws/copernicus-dem/) | House height above the river | Copernicus licence |
| [Federal Flood Commission reports](https://ffc.gov.pk/) (Aug–Sep 2022) | Validation of real Kabul River flows | Public |
| [Copernicus EWDS](https://ewds.climate.copernicus.eu/) (GloFAS archive) | Validation of 2022 forecasts | Free account, CC BY 4.0 |
| [OpenStreetMap](https://www.openstreetmap.org/) via [Overpass](https://overpass-api.de/) | River lines and safe places | ODbL |
| [FOSSGIS OSRM](https://routing.openstreetmap.de/) | Walking routes | ODbL |
| [Nominatim](https://nominatim.org/) | Village and town search | ODbL |
| [Natural Earth](https://www.naturalearthdata.com/) | Pakistan outline, major rivers, place names | Public domain |
| [OpenFreeMap](https://openfreemap.org/) | Map tiles and fonts for the FloodSense map style | Free, ODbL |
| [Google Gemini API](https://ai.google.dev/) | Ask FloodSense AI with Google Search grounding | Free tier |
| [MapLibre GL JS](https://maplibre.org/) | The map | BSD-3 |
| React, Vite | Website | MIT |
| [qrcode](https://github.com/soldair/node-qrcode) | QR code on the install page | MIT |
| geopandas, shapely, pyproj, rasterio, pandas, numpy, scipy, s2sphere | Data pipeline | BSD / MIT / Apache-2.0 |
| [edge-tts](https://github.com/rany2/edge-tts), [FFmpeg](https://ffmpeg.org/) | Urdu / English voice notes, audio clean-up | LGPL |
| [Meta MMS-TTS Punjabi](https://huggingface.co/facebook/mms-tts-pan) | Punjabi voice notes | CC BY-NC 4.0 |
| [Google Fonts](https://fonts.google.com/) (Inter, Noto Nastaliq Urdu, Noto Naskh Arabic) | Type, including Urdu and Sindhi | OFL |
| [Vercel](https://vercel.com/) | Hosting and API | Free tier |

---

## 📄 License

FloodSense PK is released under the [MIT License](LICENSE). Data sources keep their own licences, listed in the table above.

---

## 👥 Team

**FloodSense PK v2 was built by Syed Ruidar Ali Shah and Muhammad Anus Manan Raja.**


<div align="center">

**🌊 Know before the water comes. 🌊**

*In an emergency call **Rescue 1122** · NDMA helpline **1700***

</div>
