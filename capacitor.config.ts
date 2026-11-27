import type { CapacitorConfig } from "@capacitor/cli";

// Android app wrapper. Build it with `npm run build:android` (web build in "android" mode, see
// src/utils/platform.ts), then `npx cap sync android` and Gradle; GitHub Actions does all of it
// (.github/workflows/android.yml) and publishes the APK as a release.
const config: CapacitorConfig = {
  appId: "app.fateddao.sovereign",
  appName: "Fated Dao",
  webDir: "dist",
  // The dark lacquer of the start-up screen behind the page while it loads (a parchment colour here
  // showed as a pale strip under the splash).
  backgroundColor: "#121317",
  android: {
    backgroundColor: "#121317",
  },
  plugins: {
    // The game draws edge to edge (viewport-fit=cover). Saying so from the start stops the layout jumping
    // once Android's insets arrive (the start-up seal used to shift), and the CSS variables carry the true
    // safe areas (camera cutout, gesture bar) on every WebView version (index.css --safe-top/--safe-bottom).
    SystemBars: {
      insetsHandling: "css",
      initialViewportFitValueHint: "cover",
      // Light status-bar icons: the top bar is dark lacquer and full-screen scenes are dark art.
      style: "DARK",
    },
  },
};

export default config;
