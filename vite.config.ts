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

export default defineConfig(() => {
  return {
    // The app's version (set by the APK build, .github/workflows/android.yml), shown in Settings so
    // it's easy to check which build is installed.
    define: {
      __APP_VERSION__: JSON.stringify(process.env.APP_VERSION_NAME ?? 'dev'),
    },
    plugins: [
      react(),
      tailwindcss(),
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
