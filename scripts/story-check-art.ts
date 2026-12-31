// Does a painting exist? Read from the folders, so that it works outside Vite.
import { existsSync } from "node:fs";
export const placeArtExists = (key: string): boolean => ["webp", "png"].some((x) => existsSync(new URL(`../src/art/gemini/${key}.${x}`, import.meta.url)));
