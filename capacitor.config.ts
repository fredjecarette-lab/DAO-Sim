import type { CapacitorConfig } from "@capacitor/cli";

// Android app wrapper. Build it with `npm run build:android` (web build in "android" mode, see
// src/utils/platform.ts), then `npx cap sync android` and Gradle; GitHub Actions does all of it
// (.github/workflows/android.yml) and publishes the APK as a release.
const config: CapacitorConfig = {
  appId: "app.fateddao.sovereign",
  appName: "Fated Dao",
  webDir: "dist",
  backgroundColor: "#efe3c8",
  android: {
    // Parchment behind the page while it loads, matching the web app's manifest.
    backgroundColor: "#efe3c8",
  },
};

export default config;
