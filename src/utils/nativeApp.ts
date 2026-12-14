// Android app glue (Capacitor). Only loaded in the app build (see platform.ts and main.tsx).
//
// Android's back button: closes the open dialog (sheets, the conversation, the lightbox all close on
// Escape), else leaves the page you're on inside a tab (its BackLink, utils/pageBack.ts), and at a tab's top
// level sends the app to the background instead of quitting it, so a stray press never ends the session. The game saves when it is hidden (App.tsx, visibilitychange).
import { App } from "@capacitor/app";
import { pageBack } from "./pageBack";

export function installNativeApp(): void {
  void App.addListener("backButton", () => {
    if (document.querySelector('[role="dialog"], [aria-modal="true"]')) {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      return;
    }
    if (pageBack()) return;
    void App.minimizeApp();
  });
}
