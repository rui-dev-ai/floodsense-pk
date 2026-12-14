// POST /api/ask   { "question": "...", "place": "Swabi", "lat": 34.12, "lon": 72.47, "lang": "ur", "risk": {...} }
// GET  /api/ask?q=...&place=...   (same thing, handy for testing in the browser)
//
// "Ask FloodSense": Google Gemini with live Google Search grounding.
// Used for:
//  - real-time questions (news, rain alerts, NDMA/PDMA advisories, road closures, relief camps)
//  - places where our own data is thin (cities far from a big river, urban flooding in Karachi/Lahore...)
// Our own forecast result is passed in as context, so the answer builds on it instead of guessing.
//
// The key is NEVER in the code: set GEMINI_API_KEY in Vercel (Project > Settings > Environment Variables)
// or in a local .env file. Optional: GEMINI_MODEL (default gemini-flash-latest).
const { send } = require('./_lib/common');

const API = 'https://generativelanguage.googleapis.com/v1beta/models';
const LANG_NAME = { ur: 'Urdu (Urdu script)', sd: 'Sindhi', pa: 'Punjabi (Shahmukhi script)', ps: 'Pashto', en: 'English' };
const MAX_Q = 600;

// Small per-instance limit so one person can't burn the free quota.
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 2000) hits.clear();
  return list.length > 8;
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch { return {}; } }
  if (req.method !== 'POST') return {};
  const chunks = [];
  for await (const c of req) chunks.push(c);
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'); } catch { return {}; }
}

function systemPrompt(lang) {
  const today = new Date().toISOString().slice(0, 10);
  return [
    'You are FloodSense PK, a calm, practical flood-safety assistant for families in Pakistan.',
    `Today is ${today}. Use Google Search for anything current: weather alerts, PMD/NDMA/PDMA advisories, river levels, news, road closures, relief camps.`,
    'If the app gives you its own forecast for the place, treat it as the main source and explain it simply; add live information on top.',
    'If you cannot find current information, say so plainly. Never invent numbers, dates or official warnings.',
    'Keep answers short: at most 6 short lines or bullet points. Lead with what the person should do now.',
    'For emergencies always mention: Rescue 1122, NDMA helpline 1700 (where relevant), and move to higher ground.',
    `Answer in ${LANG_NAME[lang] || 'English'}.`,
  ].join('\n');
}

function contextText({ place, lat, lon, risk }) {
  const lines = [];
  if (place) lines.push(`Place: ${place}`);
  if (Number.isFinite(lat) && Number.isFinite(lon)) lines.push(`Coordinates: ${lat.toFixed(4)}, ${lon.toFixed(4)} (Pakistan)`);
  if (risk && typeof risk === 'object') {
    const r = risk;
    lines.push(`FloodSense forecast for the next 7 days: overall ${r.level || 'unknown'}`
      + (r.river ? `, nearest big river ${r.river}` : '')
      + (r.dist_to_river_m != null ? ` (${Math.round(r.dist_to_river_m / 100) / 10} km away)` : '')
      + (r.rain ? `, rain ${r.rain}` : '') + (r.flash ? `, flash flood ${r.flash}` : ''));
    if (Array.isArray(r.reasons)) lines.push('Reasons: ' + r.reasons.slice(0, 5).join('; '));
  }
  return lines.length ? `App context:\n${lines.join('\n')}\n\n` : '';
}

async function callGemini(key, model, body) {
  const r = await fetch(`${API}/${model}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(25000),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j.error?.message || `Gemini ${r.status}`), { status: r.status });
  return j;
}

module.exports = async (req, res) => {
  try {
    if (req.method === 'OPTIONS') {
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
      res.statusCode = 204; return res.end();
    }
    const key = (process.env.GEMINI_API_KEY || '').trim();
    if (!key) return send(res, 503, { error: 'AI is not set up yet. Add GEMINI_API_KEY in Vercel settings.' });

    const url = new URL(req.url, 'http://x');
    const b = { ...Object.fromEntries(url.searchParams), ...(await readBody(req)) };
    const question = String(b.question || b.q || '').trim().slice(0, MAX_Q);
    if (!question) return send(res, 400, { error: 'Ask a question, e.g. ?q=Is there flood risk in Swabi this week?' });

    const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '?').split(',')[0].trim();
    if (limited(ip)) return send(res, 429, { error: 'Too many questions. Please wait a minute.' });

    const lang = LANG_NAME[b.lang] ? b.lang : 'en';
    const ctx = contextText({ place: b.place ? String(b.place).slice(0, 120) : null,
      lat: Number(b.lat), lon: Number(b.lon), risk: b.risk });
    const model = (process.env.GEMINI_MODEL || '').trim() || 'gemini-flash-latest';
    const req1 = {
      systemInstruction: { parts: [{ text: systemPrompt(lang) }] },
      contents: [{ role: 'user', parts: [{ text: ctx + 'Question: ' + question }] }],
      tools: [{ google_search: {} }],
      generationConfig: { temperature: 0.3, maxOutputTokens: 700 },
    };

    let j, grounded = true;
    try { j = await callGemini(key, model, req1); } catch (e) {
      // Search grounding can hit its own quota: try once more without it.
      if (e.status === 400 || e.status === 403 || e.status === 429) {
        const { tools, ...noTools } = req1;
        j = await callGemini(key, model, noTools);
        grounded = false;
      } else throw e;
    }

    const cand = j.candidates && j.candidates[0];
    const answer = (cand?.content?.parts || []).map((p) => p.text || '').join('').trim();
    if (!answer) return send(res, 502, { error: 'The AI gave no answer. Try asking in a different way.' });
    const sources = (cand.groundingMetadata?.groundingChunks || [])
      .map((c) => c.web).filter(Boolean)
      .map((w) => ({ title: w.title || w.uri, url: w.uri }))
      .filter((s, i, a) => a.findIndex((x) => x.url === s.url) === i)
      .slice(0, 5);
    send(res, 200, { answer, sources, grounded, model });
  } catch (err) {
    console.error('ask failed:', err.message);
    send(res, 502, { error: 'The AI is busy right now. Try again in a minute.' });
  }
};
