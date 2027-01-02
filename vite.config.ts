import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

/**
 * Re-compresses oversized .jpg/.png art in the build output (same file names, so no
 * code changes needed). New AI Studio images stay light for players. Skipped quietly
 * if the optional "sharp" package isn't available.
 */
async function shrinkLargeImages(dir: string): Promise<void> {
  if (!fs.existsSync(dir)) return;
  let sharp: typeof import('sharp') | undefined;
  try {
    sharp = (await import('sharp')).default;
  } catch {
    return;
  }
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (!/\.(jpe?g|png)$/i.test(f) || fs.statSync(p).size < 300_000) continue;
    try {
      const img = sharp(p).resize({width: 1200, height: 1200, fit: 'inside', withoutEnlargement: true});
      const buf = /\.png$/i.test(f)
        ? await img.png({compressionLevel: 9, palette: true}).toBuffer()
        : await img.jpeg({quality: 82, mozjpeg: true}).toBuffer();
      if (buf.length < fs.statSync(p).size) fs.writeFileSync(p, buf);
    } catch {
      // leave the original if anything goes wrong
    }
  }
}

/** Small copies (src/utils/smallArt.ts): each WebP in images/ also as images/s/<name>, shortest side 256 px. Without
 *  sharp the originals are copied, so the small URLs always resolve. */
async function writeSmallCopies(dir: string): Promise<void> {
  if (!fs.existsSync(dir)) return;
  const out = path.join(dir, 's');
  fs.mkdirSync(out, {recursive: true});
  let sharp: typeof import('sharp') | undefined;
  try {
    sharp = (await import('sharp')).default;
  } catch {
    sharp = undefined;
  }
  for (const f of fs.readdirSync(dir)) {
    if (!/\.webp$/i.test(f)) continue;
    const src = path.join(dir, f);
    try {
      if (!sharp) throw new Error('no sharp');
      await sharp(src).resize({width: 256, height: 256, fit: 'outside', withoutEnlargement: true}).webp({quality: 88, effort: 5}).toFile(path.join(out, f));
    } catch {
      fs.copyFileSync(src, path.join(out, f));
    }
  }
}

/**
 * Smaller copies of the drop-in art, written by the build (src/data/artRegistry.ts `artFor(…, size)`). In dev the
 * original is served.
 * - `?small` (192 px): the item, gear, skill, outfit and creature pictures are painted at 1024 px, but lists draw them
 *   at 20–64 px. A phone decoded the full picture for every icon as it scrolled into view (a trace, Dec 2026: 1.7 s of
 *   image decoding in one scroll of a skill's record).
 * - `?mid` (1080 px on the long side, about a phone screen's width in device pixels): region paintings (1920 px),
 *   companion and pose figures, props, cities and domains, drawn inside a page (a scene, a banner, a tile). A phone
 *   decoded 8 MB per region painting for a 64 px banner, dropped it when it scrolled away and decoded it again on the
 *   way back: scrolling a skill's materials stuttered (Dec 2026). Full-screen paintings keep the original.
 * - `?thumb` (336 px on Android to make room for the animation layers, otherwise 432 px on the short side): the story paintings (book plates, tales, talks, bond scenes, dreams, nights,
 *   weddings…) as the Gallery's tiles show them. The Gallery decoded 175 megapixels of originals to show 29 and its
 *   first scroll dropped frames (Dec 2026); the lightbox and the books keep the originals.
 */
function smallArtCopies(android = false) {
  const SIZE: Record<string, number> = {small: 192, mid: 1080, thumb: android ? 336 : 432};
  return {
    name: 'small-art-copies',
    enforce: 'pre' as const,
    async load(this: { emitFile: (f: { type: 'asset'; name: string; source: Buffer }) => string }, id: string) {
      const m = /\?(small|mid|thumb)$/.exec(id);
      if (!id.includes('/src/art/gemini/') || !m) return undefined;
      const file = id.slice(0, -m[0].length);
      if (process.env.NODE_ENV !== 'production' && !(globalThis as {__smallBuild?: boolean}).__smallBuild) {
        // Dev server: the original, by its project path.
        return `export default ${JSON.stringify('/' + path.relative(import.meta.dirname, file).split(path.sep).join('/'))};`;
      }
      const edge = SIZE[m[1]];
      let source: Buffer;
      try {
        const sharp = (await import('sharp')).default;
        // A copy that would shrink the picture by less than a fifth (a 1024 px square's mid, a 1080×1350 painting's
        // mid) is the original again at nearly its size: use the original. The APK must stay under GitHub's 2 GiB
        // limit for a release file (app-1.0.523 failed at 2061 MiB, Dec 2026).
        const meta = await sharp(file).metadata();
        const side = m[1] === 'thumb' ? Math.min(meta.width ?? 0, meta.height ?? 0) : Math.max(meta.width ?? 0, meta.height ?? 0);
        if (side > 0 && edge / side >= 0.8) return `export { default } from ${JSON.stringify(file)};`;
        // small and mid cap the long side; thumb sets the short side (a tile is cropped to its own shape).
        source = await sharp(file).resize({width: edge, height: edge, fit: m[1] === 'thumb' ? 'outside' : 'inside', withoutEnlargement: true}).webp({quality: m[1] === 'small' ? 86 : m[1] === 'mid' ? 82 : 76, alphaQuality: 100, effort: 5}).toBuffer();
      } catch {
        source = fs.readFileSync(file);
      }
      const ref = this.emitFile({type: 'asset', name: ({small: 's-', mid: 'm-', thumb: 't-'} as Record<string, string>)[m[1]] + path.basename(file).replace(/\.(png|jpg)$/i, '.webp'), source});
      return `export default import.meta.ROLLUP_FILE_URL_${ref};`;
    },
  };
}

/**
 * A few folders of paintings arrived saved heavier than the rest of the art (the book plates, the Sovereign's wardrobe
 * and the Unwritten-night oils at about WebP q95, where everything else sits near q90). The build saves those at q90
 * too, in the bundle only: the repo keeps the pictures as painted. A picture this shrinks by less than 7% was near
 * q90 already and is left as it is. It freed 35 MiB when the sharper bond scenes and boudoir portraits came in
 * (Dec 2026): the APK must stay under GitHub's 2 GiB limit for a release file. A new batch that lands heavy
 * (`du -sb dist` after a build) adds its folder here. Every copy the build writes is packed at `effort: 5`: the same quality,
 * 3 to 4% smaller and no slower (31 Dec 2026, for the 41 undertakings). 6 takes twice as long for 2% more: the release has 30 minutes in all. The last eight joined on 30 Dec 2026 for about 7 MiB more.
 */
const HEAVY_ART = /\/src\/art\/gemini\/(books|hero|unwrittennights|concord|weddings|milestones|walkstories|boudoir|bookpages|sworn|nights)\/[^?]+\.webp$/;
/**
 * Icon art, painted at 1024 px and never drawn taller than 162 px (the picture on an item's sheet, `ArtHero`; under 570
 * device pixels on the sharpest phone): the bundle carries it at 640 px, the repo as painted (31 Dec 2026, to make room for
 * the undertakings' paintings). A category shown larger than that anywhere must leave this list.
 */
const ICON_ART = /\/src\/art\/gemini\/(items|gear|trophies|keepsakes|outfits|cubs|roadgifts|techniques|seals|spots|dao|pastimes|roots|blessings|refine|trails|encounters|tribulations)\/[^?]+\.webp$/;
const ICON_EDGE = 640;
/** The maidens at the game table stand in at most four fifths of the screen's width (SeatedFigure.tsx): 1080 px of them are carried. */
const SEATED_ART = /\/src\/art\/gemini\/tablefigures\/[^?]+\.webp$/;
const SEATED_WIDTH = 1080;
function evenArtQuality() {
  return {
    name: 'even-art-quality',
    apply: 'build' as const,
    async generateBundle(_opts: unknown, bundle: Record<string, {type: string; source?: string | Uint8Array; originalFileNames?: string[]}>) {
      let sharp: typeof import('sharp');
      try {
        sharp = (await import('sharp')).default;
      } catch {
        return;
      }
      const from = (a: {originalFileNames?: string[]}, re: RegExp) => (a.originalFileNames ?? []).some((f) => re.test('/' + f.split(path.sep).join('/')));
      const heavy = Object.values(bundle).filter((a) => a.type === 'asset' && typeof a.source !== 'string' && a.source && (from(a, HEAVY_ART) || from(a, ICON_ART) || from(a, SEATED_ART)));
      let next = 0;
      await Promise.all(
        Array.from({length: 4}, async () => {
          while (next < heavy.length) {
            const a = heavy[next++];
            try {
              const img = sharp(a.source as Uint8Array);
              if (from(a, ICON_ART)) img.resize({width: ICON_EDGE, height: ICON_EDGE, fit: 'inside', withoutEnlargement: true});
              if (from(a, SEATED_ART)) img.resize({width: SEATED_WIDTH, withoutEnlargement: true});
              const out = await img.webp({quality: 90, alphaQuality: 100, effort: 5}).toBuffer();
              if (out.length < (a.source as Uint8Array).length * 0.93) a.source = out;
            } catch {
              // keep the picture as it is
            }
          }
        }),
      );
    },
  };
}

/**
 * `virtual:game-glyphs`: every character beyond plain ASCII that the game's source uses (seal glyphs,
 * curly quotes, arrows, ♥…). The start-up screen loads the font pieces that draw them, so no window
 * shows a glyph in a stand-in font first and swaps it a moment later (the brush and heading fonts come
 * in ~200 pieces by Unicode range, each fetched only when first needed). Worked out at build time, so
 * new content is covered without upkeep.
 */
function gameGlyphs() {
  const id = 'virtual:game-glyphs';
  const scan = (dir: string, out: Set<string>) => {
    for (const e of fs.readdirSync(dir, {withFileTypes: true})) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) {
        if (e.name !== 'assets' && e.name !== 'art') scan(p, out);
      } else if (/\.(tsx?|css|json)$/.test(e.name)) {
        for (const ch of fs.readFileSync(p, 'utf8')) if (ch.codePointAt(0)! > 0x7e) out.add(ch);
      }
    }
  };
  return {
    name: 'game-glyphs',
    resolveId(source: string) {
      return source === id ? '\0' + id : undefined;
    },
    load(resolved: string) {
      if (resolved !== '\0' + id) return undefined;
      const set = new Set<string>();
      scan(path.resolve(import.meta.dirname, 'src'), set);
      return `export default ${JSON.stringify([...set].sort().join(''))};`;
    },
  };
}

export default defineConfig(({ command, mode }) => {
  (globalThis as {__smallBuild?: boolean}).__smallBuild = command === 'build';
  return {
    // The app's version (set by the APK build, .github/workflows/android.yml), shown in Settings so
    // it's easy to check which build is installed.
    define: {
      __APP_VERSION__: JSON.stringify(process.env.APP_VERSION_NAME ?? 'dev'),
    },
    // The game table's cut-out masks (src/art/cutouts, 3 KB each) stay files: inlined they would weigh on every start.
    build: {
      assetsInlineLimit: (file: string) => (file.includes('/cutouts/') ? false : undefined),
      // The undertakings and the talk at work are close to 3 MB of words: a file of their own, read beside the main one
      // (the phone parses both at once), so that the game opens as fast as before.
      rolldownOptions: {output: {codeSplitting: {groups: [{name: 'undertakings', test: /[\\/]src[\\/]data[\\/](undertakings|workTalk|visits|ties|standing)[\\/]/}]}}},
    },
    plugins: [
      react(),
      tailwindcss(),
      gameGlyphs(),
      smallArtCopies(mode === "android"),
      evenArtQuality(),
      // The @fontsource sheets list each font piece as .woff2 and then .woff; the app's WebView always takes the
      // .woff2, so the ~250 .woff files (9 MiB) are dropped from the build to keep the APK under 2 GiB.
      {
        name: 'drop-woff-fallbacks',
        apply: 'build',
        generateBundle(_opts: unknown, bundle: Record<string, unknown>) {
          for (const name of Object.keys(bundle)) if (name.endsWith('.woff')) delete bundle[name];
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        async closeBundle(error?: Error): Promise<void> {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
            await shrinkLargeImages(path.join(distAssets, 'images'));
            await writeSmallCopies(path.join(distAssets, 'images'));
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
