import {createRoot} from 'react-dom/client';
import {MotionConfig} from 'motion/react';
// The Sovereign's name variables are installed before any module copies story text (playerName.ts).
import './data/nameVariables';
import App from './App.tsx';
import {installArtSeenCapture, setGalleryUniverse} from './game/artSeen';
import {galleryUniverse} from './data/loreArchive';

// The gallery records each picture the first time it is shown (src/game/artSeen.ts).
setGalleryUniverse(galleryUniverse());
installArtSeenCapture();
import './index.css';

// Every motion/react animation becomes instant when the player prefers reduced motion.
createRoot(document.getElementById('root')!).render(
  <MotionConfig reducedMotion="user">
    <App />
  </MotionConfig>
);

// PWA: offline shell + one-time download of game art. Production only - in dev
// (incl. the AI Studio preview on the Vite dev server) a service worker would
// serve stale code.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', {scope: '/'}).catch((err) => {
      console.warn('Service worker registration failed:', err);
    });
  });
}
