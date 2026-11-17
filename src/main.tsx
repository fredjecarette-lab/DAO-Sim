import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);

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
