import {createRoot} from 'react-dom/client';
import {MotionConfig} from 'motion/react';
// The Sovereign's name variables are installed before any module copies story text (playerName.ts).
import './data/nameVariables';
import App from './App.tsx';
import {installArtSeenCapture, setGalleryUniverse} from './game/artSeen';
import {installPageScrollLock} from './utils/pageScrollLock';
import {installDetailsMotion} from './utils/foldMotion';
import {installOffscreenPause} from './utils/offscreenPause';
import {galleryUniverse} from './data/loreArchive';

// The gallery records each picture the first time it is shown (src/game/artSeen.ts).
setGalleryUniverse(galleryUniverse());
installArtSeenCapture();
installPageScrollLock();
installDetailsMotion();
// Fonts ship with the game (no Google Fonts request), so it looks the same offline and in the Android app.
import '@fontsource/spectral/400.css';
import '@fontsource/spectral/500.css';
import '@fontsource/spectral/600.css';
import '@fontsource/spectral/700.css';
import '@fontsource/spectral/800.css';
import '@fontsource/spectral/400-italic.css';
import '@fontsource/spectral/500-italic.css';
import '@fontsource/yuji-syuku/400.css';
import '@fontsource/ma-shan-zheng/400.css';
// Button labels: a calligraphic serif, crisp but pen-written (see .btn-ghost / .btn-lacquer).
import '@fontsource/cormorant-garamond/latin-700.css';
import './index.css';
// Dark theme (Settings > Theme): token flips + generated remaps of hard-coded colours.
import './theme-dark.css';
import './theme-dark.generated.css';
// Sleek interface (Settings > Interface, a test): flat cards and a sans for the interface, under data-ui="sleek".
import '@fontsource-variable/inter/wght.css';
import './sleek.css';
import {IS_APP_BUILD} from './utils/platform';
import {applyTextScale} from './utils/textScale';
import {applyTheme, watchSystemTheme} from './utils/theme';
import {applyUiStyle} from './utils/uiStyle';
import {installSleekFolds} from './utils/sleekFolds';
import {startIdleMotion} from './utils/idleMotion';

// The player's reading size (Settings > Text size) applies before the first paint.
applyTextScale();
applyTheme();
applyUiStyle();
installSleekFolds();
watchSystemTheme();

// Every motion/react animation becomes instant when the player prefers reduced motion.
// Quiet mode: the looping effects rest after a while without a touch (utils/idleMotion.ts).
startIdleMotion();

createRoot(document.getElementById('root')!).render(
  <MotionConfig reducedMotion="user">
    <App />
  </MotionConfig>
);

// PWA: offline shell + one-time download of game art. Production only - in dev
// (incl. the AI Studio preview on the Vite dev server) a service worker would
// serve stale code.
// The Android app has every file on the device already, so it skips the service worker.
if (import.meta.env.PROD && !IS_APP_BUILD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', {scope: '/'}).catch((err) => {
      console.warn('Service worker registration failed:', err);
    });
  });
}

// A soft tick on every tap, and the vibration switch (src/utils/haptics.ts).
void import('./utils/haptics').then((m) => m.installTapHaptics());

// Android app: back button closes dialogs instead of quitting (src/utils/nativeApp.ts).
if (IS_APP_BUILD) {
  void import('./utils/nativeApp').then((m) => m.installNativeApp());
}

// Loops in cards and scenes out of view pause (phone heat).
installOffscreenPause();
