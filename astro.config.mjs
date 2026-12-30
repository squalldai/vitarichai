import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'https://vitarichai.com';

/**
 * Cloudflare Pages serves directory pages at `/path/` and answers `/path` with a 308 redirect.
 * Align internal links, canonical and og:url to the trailing-slash form at build time so every
 * click and every canonical points at the final URL, without editing each template by hand.
 */
function trailingSlashNormalize() {
  const rewriteHref = (html) =>
    html.replace(/href="(\/[^"#?]*)([?#][^"]*)?"/g, (match, p, rest = '') => {
      if (p === '/' || p.endsWith('/') || p.startsWith('/_astro/')) return match;
      const last = p.split('/').pop() || '';
      if (last.includes('.')) return match;
      return `href="${p}/${rest}"`;
    });

  const rewriteAbsolute = (html) =>
    html.replace(
      /(href|content)="(https:\/\/vitarichai\.com)(\/[^"#?]*)?([?#][^"]*)?"/g,
      (match, attr, origin, p = '', rest = '') => {
        if (!p || p === '/' || p.endsWith('/')) return match;
        const last = p.split('/').pop() || '';
        if (last.includes('.')) return match;
        return `${attr}="${origin}${p}/${rest}"`;
      }
    );

  const walk = function* (dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) yield* walk(full);
      else if (entry.name.endsWith('.html')) yield full;
    }
  };

  return {
    name: 'vitarichai:trailing-slash',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const root = path.resolve(fileURLToPath(dir));
        let changed = 0;
        for (const file of walk(root)) {
          const before = fs.readFileSync(file, 'utf8');
          const after = rewriteAbsolute(rewriteHref(before));
          if (after !== before) {
            fs.writeFileSync(file, after);
            changed++;
          }
        }
        logger.info(`normalized trailing slashes in ${changed} HTML files`);
      },
    },
  };
}

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      changefreq: 'monthly',
      priority: 0.7,
      lastmod: new Date(),
    }),
    trailingSlashNormalize(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
