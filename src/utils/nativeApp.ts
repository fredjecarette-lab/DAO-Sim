// Android app glue (Capacitor). Only loaded in the app build (see platform.ts and main.tsx).
//
// Android's back button: closes the open dialog (sheets, the conversation, the lightbox all close on
// Escape), and with nothing open sends the app to the background instead of quitting it, so a stray
// press never ends the session. The game saves when it is hidden (App.tsx, visibilitychange).
import { App } from "@capacitor/app";

export function installNativeApp(): void {
  void App.addListener("backButton", () => {
    if (document.querySelector('[role="dialog"], [aria-modal="true"]')) {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      return;
    }
    void App.minimizeApp();
  });
}
