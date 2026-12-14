import { useEffect, useRef, useState } from 'react';
import { findCities, searchPlaces, CITIES } from '../cities.js';
import Icon from './Icon.jsx';

// Search box: our city list first (instant), then any village/town in Pakistan from OpenStreetMap.
export default function Search({ onPick }) {
  const [text, setText] = useState('');
  const [open, setOpen] = useState(false);
  const [osm, setOsm] = useState([]);
  const [busy, setBusy] = useState(false);
  const boxRef = useRef(null);

  const local = text ? findCities(text) : CITIES.filter((c) => ['Islamabad', 'Karachi', 'Lahore', 'Multan', 'Swabi', 'Peshawar'].includes(c.name));

  // Ask OpenStreetMap only after typing stops, and only if our list has few matches.
  useEffect(() => {
    setOsm([]);
    if (text.trim().length < 3 || findCities(text).length >= 3) return;
    const t = setTimeout(() => {
      setBusy(true);
      searchPlaces(text.trim()).then(setOsm).catch(() => setOsm([])).finally(() => setBusy(false));
    }, 450);
    return () => clearTimeout(t);
  }, [text]);

  useEffect(() => {
    const close = (e) => { if (!boxRef.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, []);

  const pick = (p) => { setText(p.name); setOpen(false); onPick(p); };
  const results = [...local, ...osm.filter((o) => !local.some((l) => l.name === o.name))];

  return (
    <div className="search" ref={boxRef}>
      <form onSubmit={(e) => { e.preventDefault(); if (results[0]) pick(results[0]); }}>
        <Icon name="search" size={18} />
        <input
          value={text} placeholder="Search city or village, e.g. Swabi"
          onChange={(e) => { setText(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)} aria-label="Search a place in Pakistan"
        />
        {text && <button type="button" className="search-x" onClick={() => { setText(''); setOpen(true); }} aria-label="Clear"><Icon name="x" size={16} /></button>}
      </form>
      {open && (
        <div className="search-list">
          {!text && <div className="search-head">Popular cities</div>}
          {results.map((p) => (
            <button key={p.name + p.c.join()} onClick={() => pick(p)}>
              <Icon name={p.osm ? 'pinmap' : 'house'} size={16} />
              <span className="search-name">{p.name}{p.ur && <small className="font-ur"> {p.ur}</small>}</span>
              <span className="search-prov">{p.houses ? 'House level' : p.prov}</span>
            </button>
          ))}
          {busy && <div className="search-head"><span className="spinner xs" /> Searching villages...</div>}
          {text && !busy && !results.length && <div className="search-head">No place found. Try another spelling.</div>}
        </div>
      )}
    </div>
  );
}
