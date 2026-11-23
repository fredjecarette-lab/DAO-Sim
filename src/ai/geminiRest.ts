// Talks to the Gemini API directly over REST.
// In the Android app the request goes through Capacitor's native HTTP (the phone's own network
// stack): the WebView's fetch dropped Gemini's answer calls ("Failed to fetch") even though small
// requests like the model list got through. On the web it's a plain fetch. No SDK in the app.

const BASE = "https://generativelanguage.googleapis.com/v1beta";

export interface GeminiHttpResult {
  status: number;
  data: any; // eslint-disable-line @typescript-eslint/no-explicit-any
}

const isNativeApp = async () => {
  try {
    const { Capacitor } = await import("@capacitor/core");
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
};

/** One Gemini API call. Throws on network failure or an error status (Gemini's message included). */
export async function geminiCall(
  key: string,
  method: "GET" | "POST",
  path: string,
  body: unknown,
  timeoutMs: number
): Promise<any> { // eslint-disable-line @typescript-eslint/no-explicit-any
  const url = `${BASE}${path}`;
  const headers = { "Content-Type": "application/json", "x-goog-api-key": key };
  let res: GeminiHttpResult;
  if (await isNativeApp()) {
    const { CapacitorHttp } = await import("@capacitor/core");
    const r = await CapacitorHttp.request({
      url,
      method,
      headers,
      data: body,
      connectTimeout: 15_000,
      readTimeout: timeoutMs,
      responseType: "json",
    });
    res = { status: r.status, data: typeof r.data === "string" ? safeJson(r.data) : r.data };
  } else {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const r = await fetch(url, { method, headers, body: body === undefined ? undefined : JSON.stringify(body), signal: ctrl.signal });
      res = { status: r.status, data: await r.json().catch(() => ({})) };
    } catch (err) {
      if (ctrl.signal.aborted) throw new Error("timeout: Gemini took too long to answer");
      throw err;
    } finally {
      clearTimeout(timer);
    }
  }
  if (res.status >= 400) {
    const e = res.data?.error ?? {};
    const reason = Array.isArray(e.details) ? e.details.map((d: { reason?: string }) => d.reason).filter(Boolean).join(" ") : "";
    throw new Error(`${res.status} ${e.status ?? ""} ${reason} ${e.message ?? "Gemini error"}`.replace(/\s+/g, " ").trim());
  }
  return res.data;
}

function safeJson(s: string) {
  try {
    return JSON.parse(s);
  } catch {
    return { text: s };
  }
}

/** The handlers' request shape (the SDK's, as used on the server). */
export interface GenRequest {
  model: string;
  contents: unknown;
  config?: Record<string, unknown>;
}

/** Turns an SDK-style request into the REST body for :generateContent. */
export function toRestBody(req: GenRequest, thinking: boolean) {
  const cfg = { ...(req.config ?? {}) } as Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
  const contents =
    typeof req.contents === "string" ? [{ role: "user", parts: [{ text: req.contents }] }] : (req.contents as unknown[]);
  const systemInstruction =
    typeof cfg.systemInstruction === "string" ? { parts: [{ text: cfg.systemInstruction }] } : cfg.systemInstruction;
  const generationConfig: Record<string, unknown> = {};
  for (const k of ["temperature", "topP", "topK", "maxOutputTokens", "responseMimeType", "responseSchema", "candidateCount"]) {
    if (cfg[k] !== undefined) generationConfig[k] = cfg[k];
  }
  if (thinking) generationConfig.thinkingConfig = { thinkingLevel: "LOW" };
  return {
    contents,
    ...(systemInstruction ? { systemInstruction } : {}),
    ...(cfg.safetySettings ? { safetySettings: cfg.safetySettings } : {}),
    generationConfig,
  };
}

/** The reply text from a REST response (thought parts left out), like the SDK's response.text. */
export function replyText(data: any): { text: string; promptFeedback?: { blockReason?: string } } { // eslint-disable-line @typescript-eslint/no-explicit-any
  const parts: { text?: string; thought?: boolean }[] = data?.candidates?.[0]?.content?.parts ?? [];
  return {
    text: parts.filter((p) => !p.thought && typeof p.text === "string").map((p) => p.text).join(""),
    promptFeedback: data?.promptFeedback,
  };
}
