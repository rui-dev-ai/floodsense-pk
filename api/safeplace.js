// GET /api/safeplace?lat=34.02&lon=71.97
// Finds the nearest SAFE PLACE to go to in a flood, and a walking route there.
//  1. OpenStreetMap (Overpass API, free, no key): schools, hospitals, mosques, police,
//     government buildings and official assembly points within 5 km.
//  2. Open-Meteo Elevation (free, no key): how much higher each place is than the spot.
//     A safe place must be at least 3 m higher; higher and closer is better.
//  3. FOSSGIS OSRM foot routing (free, no key): the walking route and time.
//     If routing is down we still return the place with a straight-line distance.
const { send, handler } = require('./_lib/common');
const { getElevations } = require('./_lib/openmeteo');

const OVERPASS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter'];
const ROUTER = 'https://routing.openstreetmap.de/routed-foot/route/v1/foot';
const RADIUS_M = 5000;
const MIN_GAIN_M = 3;
const WALK_MPS = 1.2; // ~4.3 km/h

const TYPE_LABEL = {
  school: 'School', college: 'College', university: 'University', hospital: 'Hospital', clinic: 'Clinic',
  place_of_worship: 'Mosque', police: 'Police station', fire_station: 'Fire station', townhall: 'Government office',
  community_centre: 'Community centre', assembly_point: 'Emergency assembly point', shelter: 'Shelter',
};
// Bigger, sturdier, well-known buildings score a little better.
const TYPE_BONUS = { assembly_point: 1.3, shelter: 1.25, hospital: 1.2, school: 1.15, college: 1.15, university: 1.15,
  townhall: 1.1, police: 1.05, fire_station: 1.05, place_of_worship: 1.0, community_centre: 1.0, clinic: 0.95 };

function distM(lat1, lon1, lat2, lon2) {
  const R = 6371000, r = Math.PI / 180;
  const a = Math.sin(((lat2 - lat1) * r) / 2) ** 2
    + Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin(((lon2 - lon1) * r) / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

async function fetchJson(url, opts = {}, ms = 9000) {
  const r = await fetch(url, { ...opts, signal: AbortSignal.timeout(ms) });
  if (!r.ok) throw new Error(`${new URL(url).host} ${r.status}`);
  return r.json();
}

const cache = new Map(); // rounded spot -> answer (places don't move)

async function candidates(lat, lon) {
  const a = `(around:${RADIUS_M},${lat},${lon})`;
  const q = `[out:json][timeout:8];(
    nwr["amenity"~"^(school|college|university|hospital|clinic|place_of_worship|police|fire_station|townhall|community_centre)$"]${a};
    nwr["emergency"="assembly_point"]${a};
    nwr["amenity"="shelter"]["shelter_type"!="public_transport"]${a};
  );out center 150;`;
  let lastErr;
  for (const url of OVERPASS) {
    try {
      const j = await fetchJson(url, { method: 'POST', body: 'data=' + encodeURIComponent(q),
        headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'FloodSensePK/2.0' } });
      return (j.elements || []).map((e) => {
        const t = e.tags || {};
        const type = t.emergency === 'assembly_point' ? 'assembly_point' : t.amenity;
        const plat = e.lat ?? e.center?.lat, plon = e.lon ?? e.center?.lon;
        if (plat == null || plon == null) return null;
        return { name: t['name:en'] || t.name || TYPE_LABEL[type] || 'Safe place', name_local: t['name:ur'] || null,
          type, type_label: TYPE_LABEL[type] || 'Public building', lat: plat, lon: plon, dist_m: distM(lat, lon, plat, plon) };
      }).filter(Boolean);
    } catch (e) { lastErr = e; }
  }
  throw lastErr || new Error('Overpass failed');
}

async function walkRoute(from, to) {
  const url = `${ROUTER}/${from.lon},${from.lat};${to.lon},${to.lat}?overview=full&geometries=geojson`;
  const j = await fetchJson(url, { headers: { 'User-Agent': 'FloodSensePK/2.0' } }, 7000);
  const r = j.routes && j.routes[0];
  if (!r) throw new Error('no route');
  return { distance_m: Math.round(r.distance), duration_s: Math.round(r.distance / WALK_MPS), geometry: r.geometry, straight: false };
}

module.exports = handler(async (req, res, q) => {
  const lat = Number(q.lat), lon = Number(q.lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return send(res, 400, { error: 'Give lat and lon, e.g. /api/safeplace?lat=34.02&lon=71.97' });
  const key = `${lat.toFixed(3)},${lon.toFixed(3)}`;
  if (cache.has(key)) return send(res, 200, cache.get(key), 86400);

  let list;
  try { list = await candidates(lat, lon); } catch (e) {
    console.error('overpass failed:', e.message);
    return send(res, 502, { error: 'The map service is busy. Try again in a minute, or move to the highest strong building you can reach.' });
  }
  if (!list.length) return send(res, 200, { found: false, reason: 'No schools, hospitals or mosques mapped within 5 km. Move to the highest nearby ground or a strong pakka building.' }, 3600);

  // Keep the closest 99 (the Elevation API takes 100 points, we need one for the spot).
  list.sort((a, b) => a.dist_m - b.dist_m);
  list = list.slice(0, 99);
  let spotElev = null;
  try {
    const elev = await getElevations([[lat, lon], ...list.map((p) => [p.lat, p.lon])]);
    spotElev = elev[0];
    list.forEach((p, i) => { p.gain_m = Math.round(elev[i + 1] - spotElev); });
  } catch (e) {
    console.error('elevation failed:', e.message);
  }

  // Score: height gained (capped at 15 m) and closeness. Must gain >= 3 m if we know heights.
  const scored = list.map((p) => {
    const gain = p.gain_m ?? 0;
    const heightScore = Math.min(Math.max(gain, 0), 15) / 15;          // 0..1
    const nearScore = 1 - Math.min(p.dist_m, RADIUS_M) / RADIUS_M;     // 0..1
    const score = (0.6 * heightScore + 0.4 * nearScore) * (TYPE_BONUS[p.type] || 1);
    return { ...p, score };
  });
  const higher = spotElev === null ? scored : scored.filter((p) => p.gain_m >= MIN_GAIN_M);
  const pool = higher.length ? higher : scored; // flat land: fall back to the best building
  pool.sort((a, b) => b.score - a.score);
  const best = pool[0];

  let route;
  try { route = await walkRoute({ lat, lon }, best); } catch (e) {
    const d = Math.round(best.dist_m * 1.3); // streets are ~30% longer than a straight line
    route = { distance_m: d, duration_s: Math.round(d / WALK_MPS), straight: true,
      geometry: { type: 'LineString', coordinates: [[lon, lat], [best.lon, best.lat]] } };
  }

  const clean = (p) => ({ name: p.name, name_local: p.name_local, type: p.type, type_label: p.type_label,
    lat: p.lat, lon: p.lon, dist_m: Math.round(p.dist_m), gain_m: p.gain_m ?? null });
  const body = {
    found: true,
    higher_ground: spotElev === null ? null : higher.length > 0,
    place: clean(best),
    route,
    alternatives: pool.slice(1, 4).map(clean),
    note: higher.length || spotElev === null ? null : 'The land around here is flat. Go to the upper floor or roof of this strong building.',
    source: 'OpenStreetMap, Open-Meteo elevation, FOSSGIS OSRM',
  };
  cache.set(key, body);
  if (cache.size > 300) cache.delete(cache.keys().next().value);
  send(res, 200, body, 86400);
});
