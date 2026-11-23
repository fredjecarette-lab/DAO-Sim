// Which build is running.
//
// `npm run build:android` builds the game for the Android app (Capacitor, see capacitor.config.ts).
// That app has no game server. Its AI touches (Free talk, Varied wording, the woven Encounter) run
// with the player's own Gemini key from Settings instead (src/ai/transport.ts: aiReady, aiFetch);
// without a key they're hidden and every scene uses its written text, which the game ships for all.
//
// Outside Vite (engine tests, scripts) import.meta.env is undefined: that counts as the full game.

/** True in the Android app build (`vite build --mode android`). */
export const IS_APP_BUILD: boolean = import.meta.env?.MODE === "android";

/** True when the game server's AI features (/api/companion/*, /api/encounter/*) can be used. */
export const AI_AVAILABLE: boolean = !IS_APP_BUILD;
