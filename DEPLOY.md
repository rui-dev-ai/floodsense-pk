# Deploy FloodSense PK (about 20 minutes)

Everything is free. You need: a GitHub account, a Vercel account (sign in with GitHub), Git and Node.js 20+.

## 1. Get a Gemini API key (2 min)
1. Open https://aistudio.google.com/apikey and click **Create API key**.
2. Copy it somewhere safe. **Never put it in the code, a commit, or a chat.**

## 2. Put the code on GitHub (5 min)
1. On GitHub click **New repository**, name it `floodsense-pk`, and leave it empty (no README).
2. In a terminal, inside the `updated project` folder:
```bash
git init
git add .
git commit -m "FloodSense PK v2"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-NAME/floodsense-pk.git
git push -u origin main
```
(`.gitignore` already keeps out `node_modules`, `dist` and `.env`.)

## 3. Deploy on Vercel (5 min)
1. Go to https://vercel.com/new and **Import** the `floodsense-pk` repo.
2. Leave every build setting as it is (`vercel.json` already sets them).
3. Open **Environment Variables** and add:
   - `GEMINI_API_KEY` = your key from step 1
   - (optional) `GEMINI_MODEL` = `gemini-flash-latest` (change it if Google renames models)
4. Click **Deploy**. After about 1 minute you get a link like `https://floodsense-pk.vercel.app`.
5. To pick a nicer name: Project, then **Settings**, then **Domains**, then edit it to `floodsense-pk.vercel.app` (if it's free).

Check that it works:
- `https://YOUR-LINK/` loads the map. Search "Swabi" and tap **Safe here?**
- `https://YOUR-LINK/api/ask?q=flood alerts in Karachi this week` returns an answer
- `https://YOUR-LINK/api/safeplace?lat=34.015&lon=71.975` returns a place
- `https://YOUR-LINK/download` shows the download page with a QR code

## 4. Make the Android APK (10 min, no Android Studio)
1. Open https://www.pwabuilder.com and paste your Vercel link. Click **Start**.
2. It checks the manifest and service worker (both are already included). Click **Package for stores**, then **Android**, then **Generate**.
3. Download the zip. Inside are the `.apk` (for direct install) and a `signing.keystore` + `signing-key-info.txt`. **Keep the keystore and password safe and private.** You need them to publish updates. Don't commit them.
4. Rename the APK to `FloodSense-PK.apk`.

## 5. Publish the APK and link it from the download page
1. On GitHub, open the repo, then **Releases**, then **Draft a new release**. Use tag `v2.0.0` and title `FloodSense PK v2.0`, attach `FloodSense-PK.apk`, and publish.
2. In Vercel, add the environment variable
   `VITE_APK_URL` = `https://github.com/YOUR-GITHUB-NAME/floodsense-pk/releases/latest/download/FloodSense-PK.apk`
3. **Redeploy** (Deployments, then ⋯, then Redeploy). The **Download APK** button now works, and the QR code on `/download` opens the page on any phone.

## 6. Before the pitch
- Update the live link at the top of `README.md` and push.
- Open the app once on the demo phone and **install** it (so voice notes are cached offline).
- Backup: `?demo=1` runs the 2022 replay even if today's forecast is calm.
- Emergency numbers shown in the app: Rescue 1122, NDMA 1700.

## Troubleshooting
| Problem | Fix |
|---|---|
| "AI is not set up yet" | `GEMINI_API_KEY` is missing in Vercel. Add it and redeploy. |
| AI says busy / 429 | The free quota per minute was used up. Wait a minute. Search grounding has its own daily limit; the app then answers without live search. |
| AI error about the model | Set `GEMINI_MODEL` to a current Flash model name from https://ai.google.dev/gemini-api/docs/models and redeploy. |
| Safe place "map service is busy" | The free OpenStreetMap server is overloaded. Try again; it falls back to a second server automatically. |
| Changes don't show on the phone | Close and reopen the app (the service worker updates in the background). |
