import QRCode from 'qrcode';
import './download.css';

// ⬇️ After you upload the APK to a GitHub Release, put its link here (or set VITE_APK_URL in Vercel).
// "releases/latest/download/<file>" always points to the newest release.
const APK_URL = import.meta.env.VITE_APK_URL
  || 'https://github.com/YOUR-GITHUB-NAME/floodsense-pk/releases/latest/download/FloodSense-PK.apk';

const apk = document.getElementById('apk');
apk.href = APK_URL;
if (APK_URL.includes('YOUR-GITHUB-NAME')) {
  apk.addEventListener('click', (e) => { e.preventDefault(); alertBox('The APK link is not set yet. Use "Install from browser" for now.'); });
}

QRCode.toCanvas(document.getElementById('qr'), location.origin + '/download', { width: 220, margin: 1, color: { dark: '#0B0F1A', light: '#FFFFFF' } });

let deferred = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; });
document.getElementById('install').addEventListener('click', async () => {
  if (deferred) { deferred.prompt(); await deferred.userChoice.catch(() => {}); deferred = null; return; }
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  alertBox(ios ? 'On iPhone: tap Share, then "Add to Home Screen".' : 'Open the web app in Chrome, tap the ⋮ menu, then "Install app".');
});

function alertBox(msg) {
  let el = document.querySelector('.dl-toast');
  if (!el) { el = document.createElement('div'); el.className = 'dl-toast'; document.body.appendChild(el); }
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 4500);
}

if ('serviceWorker' in navigator && import.meta.env.PROD) navigator.serviceWorker.register('/sw.js').catch(() => {});
