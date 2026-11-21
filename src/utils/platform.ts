// Which build is running.
//
// `npm run build:android` builds the game for the Android app (Capacitor, see capacitor.config.ts).
// That app has no game server, so the AI features (which call /api/... on server.ts) are switched
// off: AI prose toggles, free-typed chat and the AI-woven "Encounter" are hidden, and every scene
// uses its written (prebaked) text, which the game already ships for all of them.
//
// Outside Vite (engine tests, scripts) import.meta.env is undefined: that counts as the full game.

/** True in the Android app build (`vite build --mode android`). */
export const IS_APP_BUILD: boolean = import.meta.env?.MODE === "android";

/** True when the game server's AI features (/api/companion/*, /api/encounter/*) can be used. */
export const AI_AVAILABLE: boolean = !IS_APP_BUILD;
