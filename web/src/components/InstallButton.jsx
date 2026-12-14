import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';

// "Install app": the browser's own install prompt (Android/Chrome/Edge). On iPhone, or if the
// browser doesn't offer it, we send people to the download page with the APK and instructions.
let deferred = null;
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; window.dispatchEvent(new Event('fs:installable')); });
}

export default function InstallButton() {
  const [can, setCan] = useState(!!deferred);
  const standalone = typeof window !== 'undefined' && window.matchMedia('(display-mode: standalone)').matches;
  useEffect(() => {
    const on = () => setCan(true);
    window.addEventListener('fs:installable', on);
    return () => window.removeEventListener('fs:installable', on);
  }, []);
  if (standalone) return null;
  const click = async () => {
    if (!deferred) { window.location.href = '/download'; return; }
    deferred.prompt();
    await deferred.userChoice.catch(() => {});
    deferred = null; setCan(false);
  };
  return (
    <button className="install-btn" onClick={click}>
      <Icon name="download" size={16} /><span>{can ? 'Install app' : 'Get the app'}</span>
    </button>
  );
}
