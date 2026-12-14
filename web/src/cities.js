// Cities and towns you can jump to from the search box. [lon, lat].
// Every one works with the live risk check (river + rain + hills); `note` marks
// places where the main danger is NOT a big river, so the app also suggests asking the AI.
export const CITIES = [
  // Federal + Punjab
  { name: 'Islamabad', ur: 'اسلام آباد', prov: 'ICT', c: [73.0479, 33.6844], note: 'Nullah Lai and hill torrents' },
  { name: 'Rawalpindi', ur: 'راولپنڈی', prov: 'Punjab', c: [73.0551, 33.5651], note: 'Nullah Lai urban flooding' },
  { name: 'Lahore', ur: 'لاہور', prov: 'Punjab', c: [74.3587, 31.5204], note: 'Ravi River and urban rain flooding' },
  { name: 'Multan', ur: 'ملتان', prov: 'Punjab', c: [71.5249, 30.1575] },
  { name: 'Faisalabad', ur: 'فیصل آباد', prov: 'Punjab', c: [73.135, 31.4504], note: 'Urban rain flooding' },
  { name: 'Gujranwala', ur: 'گوجرانوالہ', prov: 'Punjab', c: [74.1883, 32.1877] },
  { name: 'Sialkot', ur: 'سیالکوٹ', prov: 'Punjab', c: [74.5229, 32.4945], note: 'Chenab and Nullah Aik' },
  { name: 'Jhelum', ur: 'جہلم', prov: 'Punjab', c: [73.7257, 32.9405] },
  { name: 'Sargodha', ur: 'سرگودھا', prov: 'Punjab', c: [72.6711, 32.0836] },
  { name: 'Bahawalpur', ur: 'بہاولپور', prov: 'Punjab', c: [71.6833, 29.3956] },
  { name: 'Dera Ghazi Khan', ur: 'ڈیرہ غازی خان', prov: 'Punjab', c: [70.6455, 30.0459], note: 'Koh-e-Suleman hill torrents' },
  { name: 'Rajanpur', ur: 'راجن پور', prov: 'Punjab', c: [70.3242, 29.1044], note: 'Hill torrents (rod kohi)' },
  { name: 'Muzaffargarh', ur: 'مظفر گڑھ', prov: 'Punjab', c: [71.1931, 30.0703] },
  { name: 'Mianwali', ur: 'میانوالی', prov: 'Punjab', c: [71.5446, 32.5839] },
  // Khyber Pakhtunkhwa
  { name: 'Peshawar', ur: 'پشاور', prov: 'KP', c: [71.5249, 34.0151] },
  { name: 'Nowshera', ur: 'نوشہرہ', prov: 'KP', c: [71.975, 34.0153], houses: true },
  { name: 'Charsadda', ur: 'چارسدہ', prov: 'KP', c: [71.7314, 34.1453], houses: true },
  { name: 'Swabi', ur: 'صوابی', prov: 'KP', c: [72.4722, 34.1202] },
  { name: 'Mardan', ur: 'مردان', prov: 'KP', c: [72.0453, 34.1986] },
  { name: 'Mingora (Swat)', ur: 'مینگورہ', prov: 'KP', c: [72.3609, 34.7717], note: 'Swat River flash floods' },
  { name: 'Abbottabad', ur: 'ایبٹ آباد', prov: 'KP', c: [73.2215, 34.1688], note: 'Hill flash floods' },
  { name: 'Mansehra', ur: 'مانسہرہ', prov: 'KP', c: [73.1995, 34.3302] },
  { name: 'Kohat', ur: 'کوہاٹ', prov: 'KP', c: [71.4417, 33.5869] },
  { name: 'Bannu', ur: 'بنوں', prov: 'KP', c: [70.6046, 32.9889] },
  { name: 'Dera Ismail Khan', ur: 'ڈیرہ اسماعیل خان', prov: 'KP', c: [70.9019, 31.8314] },
  { name: 'Chitral', ur: 'چترال', prov: 'KP', c: [71.7864, 35.8518], note: 'Glacial lake floods (GLOF)' },
  { name: 'Buner', ur: 'بونیر', prov: 'KP', c: [72.4996, 34.5245], note: 'Cloudburst flash floods' },
  // Sindh
  { name: 'Karachi', ur: 'کراچی', prov: 'Sindh', c: [67.0011, 24.8607], note: 'Urban rain flooding, Lyari and Malir rivers' },
  { name: 'Hyderabad', ur: 'حیدرآباد', prov: 'Sindh', c: [68.3737, 25.396] },
  { name: 'Sukkur', ur: 'سکھر', prov: 'Sindh', c: [68.8574, 27.7052] },
  { name: 'Larkana', ur: 'لاڑکانہ', prov: 'Sindh', c: [68.2141, 27.5598] },
  { name: 'Dadu', ur: 'دادو', prov: 'Sindh', c: [67.7769, 26.7319], houses: true },
  { name: 'Jacobabad', ur: 'جیکب آباد', prov: 'Sindh', c: [68.4375, 28.2769], note: 'Rain and hill torrents from Balochistan' },
  { name: 'Mirpur Khas', ur: 'میرپور خاص', prov: 'Sindh', c: [69.0062, 25.527], note: 'Rain flooding' },
  { name: 'Thatta', ur: 'ٹھٹھہ', prov: 'Sindh', c: [67.9247, 24.7461] },
  // Balochistan
  { name: 'Quetta', ur: 'کوئٹہ', prov: 'Balochistan', c: [66.9750, 30.1798], note: 'Flash floods' },
  { name: 'Jaffarabad', ur: 'جعفر آباد', prov: 'Balochistan', c: [68.2667, 28.3], note: 'Rain and hill torrents' },
  { name: 'Lasbela (Uthal)', ur: 'لسبیلہ', prov: 'Balochistan', c: [66.6239, 25.8076], note: 'Porali River flash floods' },
  // GB + AJK
  { name: 'Gilgit', ur: 'گلگت', prov: 'GB', c: [74.3080, 35.9208] },
  { name: 'Hunza', ur: 'ہنزہ', prov: 'GB', c: [74.6587, 36.3167], note: 'Glacial lake floods (GLOF)' },
  { name: 'Skardu', ur: 'سکردو', prov: 'GB', c: [75.6333, 35.2971] },
  { name: 'Muzaffarabad', ur: 'مظفرآباد', prov: 'AJK', c: [73.4711, 34.3700] },
];

const norm = (s) => s.toLowerCase().replace(/[^a-z؀-ۿ]/g, '');

// Best matches for what the person typed (English or Urdu).
export function findCities(text, n = 6) {
  const q = norm(text);
  if (!q) return [];
  return CITIES
    .map((c) => {
      const en = norm(c.name), ur = norm(c.ur);
      const rank = en.startsWith(q) || ur.startsWith(q) ? 0 : en.includes(q) || ur.includes(q) ? 1 : 9;
      return { c, rank };
    })
    .filter((x) => x.rank < 9)
    .sort((a, b) => a.rank - b.rank || a.c.name.localeCompare(b.c.name))
    .slice(0, n)
    .map((x) => x.c);
}

// Any village or town in Pakistan, from OpenStreetMap (free, no key).
export async function searchPlaces(text) {
  const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=pk&limit=5&accept-language=en&q=${encodeURIComponent(text)}`;
  const r = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!r.ok) throw new Error('search failed');
  const list = await r.json();
  return list.map((p) => ({
    name: p.name || p.display_name.split(',')[0],
    prov: p.display_name.split(',').slice(1, 3).join(',').trim(),
    c: [Number(p.lon), Number(p.lat)],
    osm: true,
  }));
}
