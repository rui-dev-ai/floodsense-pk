import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';

const fmtDist = (m) => (m >= 1000 ? `${(m / 1000).toFixed(1)} km` : `${Math.round(m / 10) * 10} m`);
const fmtTime = (s) => { const m = Math.max(1, Math.round(s / 60)); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`; };

// "Where do I go?": the nearest higher, strong public building and the walking route to it.
// Opens by itself when the answer is Warning or Danger.
export default function SafePlace({ coords, level, onRoute }) {
  const [state, setState] = useState({ status: 'idle' });
  const urgent = level === 'warning' || level === 'danger';

  const find = async () => {
    setState({ status: 'loading' });
    try {
      const r = await fetch(`/api/safeplace?lat=${coords[1].toFixed(5)}&lon=${coords[0].toFixed(5)}`);
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || 'failed');
      setState({ status: 'ok', data: j });
      if (j.found) onRoute(j);
    } catch (e) {
      setState({ status: 'error', error: e.message });
    }
  };

  useEffect(() => { setState({ status: 'idle' }); onRoute(null); if (urgent) find(); }, [coords[0], coords[1], urgent]); // eslint-disable-line

  const d = state.data;
  const gmaps = d?.found ? `https://www.google.com/maps/dir/?api=1&origin=${coords[1]},${coords[0]}&destination=${d.place.lat},${d.place.lon}&travelmode=walking` : null;

  return (
    <div className={`safeplace ${urgent ? 'urgent' : ''}`}>
      {state.status === 'idle' && (
        <button className="safe-btn" onClick={find}>
          <Icon name="walk" size={18} /><span><b>Nearest safe place</b><small>Higher ground + walking route</small></span>
        </button>
      )}
      {state.status === 'loading' && <div className="safe-wait"><span className="spinner xs" /> Finding the nearest safe place...</div>}
      {state.status === 'error' && <div className="safe-wait err">{state.error} <button onClick={find}>Retry</button></div>}
      {state.status === 'ok' && !d.found && <div className="safe-wait">{d.reason}</div>}
      {state.status === 'ok' && d.found && (
        <div className="safe-card">
          <div className="safe-title"><Icon name="safe" size={18} /> Go here if water rises</div>
          <div className="safe-name">{d.place.name}</div>
          <div className="safe-meta">
            <span>{d.place.type_label}</span>
            <span><Icon name="walk" size={14} />{fmtDist(d.route.distance_m)} · {fmtTime(d.route.duration_s)}</span>
            {d.place.gain_m != null && <span><Icon name="height" size={14} />{d.place.gain_m > 0 ? `${d.place.gain_m} m higher` : 'same height'}</span>}
          </div>
          {d.note && <p className="safe-note">{d.note}</p>}
          {d.route.straight && <p className="safe-note">Walking route not available right now: the line shows the direction.</p>}
          <div className="safe-actions">
            <a className="safe-go" href={gmaps} target="_blank" rel="noreferrer"><Icon name="route" size={16} />Open directions</a>
          </div>
          {d.alternatives?.length > 0 && (
            <div className="safe-alt">Also nearby: {d.alternatives.map((a) => `${a.name} (${fmtDist(a.dist_m)})`).join(' · ')}</div>
          )}
        </div>
      )}
    </div>
  );
}
