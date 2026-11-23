// How the game reaches Gemini for its AI touches (story-chat rewording, pavilion gatherings, the
// AI-woven Seek Fate encounter):
// - with the player's own Gemini key (Settings › Free talk), straight from this device, running
//   the same prompts as the server (src/ai/handlers.ts); this is what makes them work in the app;
// - otherwise through the web dev server's /api routes (its own key).
// aiFetch keeps fetch's shape so the call sites stay as they were.

import { AI_AVAILABLE } from "../utils/platform";
import { freeTalkKey } from "./freeTalk";
import { generateQuick, withModel } from "./models";

/** True when the AI touches can run here: a key on this device, or the web dev server. */
export const aiReady = (): boolean => Boolean(freeTalkKey()) || AI_AVAILABLE;

const ROUTES = ["/api/companion/chat", "/api/companion/gathering", "/api/encounter/generate"] as const;
type Route = (typeof ROUTES)[number];

const json = (data: unknown, status: number) =>
  new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json" } });

export async function aiFetch(path: Route, init: RequestInit & { body: string }): Promise<Response> {
  const key = freeTalkKey();
  if (!key) return fetch(path, init);
  try {
    const [handlers, { GoogleGenAI }] = await Promise.all([import("./handlers"), import("@google/genai")]);
    const handler = {
      "/api/companion/chat": handlers.companionChat,
      "/api/companion/gathering": handlers.companionGathering,
      "/api/encounter/generate": handlers.encounterGenerate,
    }[path];
    const genai = new GoogleGenAI({ apiKey: key });
    // The player's model replaces the server's (found from the key's own model list if it's gone).
    const client = {
      models: {
        generateContent: (req: { model?: string }) =>
          withModel(key, (model) => generateQuick(genai as never, { ...(req as { contents: unknown; config?: Record<string, unknown> }), model })),
      },
    };
    try {
      return json(await handler(JSON.parse(init.body), client), 200);
    } catch (err) {
      const status = err instanceof handlers.AiHttpError ? err.status : 500;
      return json({ error: err instanceof Error ? err.message : "Gemini didn't answer." }, status);
    }
  } catch (err) {
    return json({ error: err instanceof Error ? err.message : "Couldn't reach Gemini." }, 503);
  }
}
