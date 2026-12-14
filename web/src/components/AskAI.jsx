import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';

const SUGGEST = {
  en: ['Any flood or heavy rain alerts here this week?', 'What should my family pack before a flood?', 'Latest NDMA / PDMA advisory for this area?'],
  ur: ['کیا اس ہفتے یہاں سیلاب یا تیز بارش کا الرٹ ہے؟', 'سیلاب سے پہلے گھر والوں کو کیا تیار رکھنا چاہیے؟', 'اس علاقے کے لیے NDMA / PDMA کی تازہ ہدایات؟'],
};

// "Ask FloodSense": live answers from Gemini + Google Search, using the app's own result as context.
export default function AskAI({ open, onClose, context, lang, autoAsk }) {
  const [msgs, setMsgs] = useState([]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);
  const rtl = lang !== 'en';
  const sugg = SUGGEST[lang === 'en' ? 'en' : 'ur'];

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, busy]);

  const ask = async (q) => {
    const question = (q ?? text).trim();
    if (!question || busy) return;
    setText('');
    setMsgs((m) => [...m, { me: true, text: question }]);
    setBusy(true);
    try {
      const r = await fetch('/api/ask', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, lang, ...context }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || 'AI error');
      setMsgs((m) => [...m, { text: j.answer, sources: j.sources }]);
    } catch (e) {
      setMsgs((m) => [...m, { text: e.message, err: true }]);
    } finally { setBusy(false); }
  };

  // Opened from "no local data here": ask straight away.
  useEffect(() => { if (open && autoAsk) ask(autoAsk); }, [open, autoAsk]); // eslint-disable-line

  if (!open) return null;
  return (
    <div className="ask" role="dialog" aria-label="Ask FloodSense AI">
      <div className="ask-head">
        <span className="ask-badge"><Icon name="sparkle" size={18} /></span>
        <div><b>Ask FloodSense</b><small>{context?.place ? `About ${context.place}` : 'Live answers with Google Search'}</small></div>
        <button className="icon-btn" onClick={onClose} aria-label="Close"><Icon name="x" size={18} /></button>
      </div>
      <div className="ask-body">
        {!msgs.length && (
          <div className="ask-empty">
            <p>Ask about floods, rain alerts, safe routes or what to do. Answers use today's news and official alerts.</p>
            {sugg.map((s) => <button key={s} className={rtl ? 'font-ur' : ''} dir={rtl ? 'rtl' : 'ltr'} onClick={() => ask(s)}>{s}</button>)}
          </div>
        )}
        {msgs.map((m, i) => (
          <div key={i} className={`ask-msg ${m.me ? 'me' : ''} ${m.err ? 'err' : ''}`} dir="auto">
            <div className="ask-text">{m.text}</div>
            {m.sources?.length > 0 && (
              <div className="ask-src">
                {m.sources.map((s) => <a key={s.url} href={s.url} target="_blank" rel="noreferrer">{s.title}</a>)}
              </div>
            )}
          </div>
        ))}
        {busy && <div className="ask-msg"><span className="spinner xs" /> Checking live sources...</div>}
        <div ref={endRef} />
      </div>
      <form className="ask-input" onSubmit={(e) => { e.preventDefault(); ask(); }}>
        <input value={text} onChange={(e) => setText(e.target.value)} dir="auto" placeholder="Type your question (Urdu or English)" maxLength={600} />
        <button type="submit" disabled={busy || !text.trim()} aria-label="Send"><Icon name="send" size={18} /></button>
      </form>
      <p className="ask-foot">AI can make mistakes. In an emergency call Rescue 1122.</p>
    </div>
  );
}
