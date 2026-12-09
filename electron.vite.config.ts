import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, externalizeDepsPlugin } from 'electron-vite';
import type { Plugin } from 'vite';

/**
 * Keep these two policies in sync with apps/desktop/main/csp.ts.
 * The meta tag protects packaged builds even if the response header is not
 * applied to a file:// document; the header is defence in depth.
 */
const DEV_CSP =
  "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' http://localhost:* ws://localhost:* http://127.0.0.1:* ws://127.0.0.1:*; object-src 'none'; base-uri 'self'";
const PROD_CSP =
  "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'";

function cspPlugin(): Plugin {
  return {
    name: 'mikode-csp',
    transformIndexHtml(html, context) {
      const csp = context.server ? DEV_CSP : PROD_CSP;
      const meta = `    <meta http-equiv="Content-Security-Policy" content="${csp}" />\n`;
      return html.includes('</head>')
        ? html.replace('</head>', `${meta}  </head>`)
        : `${meta}${html}`;
    },
  };
}

const sharedAlias = {
  '@mikode/shared': resolve(__dirname, 'packages/shared/src/index.ts'),
  '@mikode/agent-core': resolve(__dirname, 'packages/agent-core/src/index.ts'),
};

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()],
    resolve: { alias: sharedAlias },
    build: {
      outDir: resolve(__dirname, 'out/main'),
      rollupOptions: {
        input: resolve(__dirname, 'apps/desktop/main/index.ts'),
      },
    },
  },
  preload: {
    plugins: [externalizeDepsPlugin()],
    resolve: { alias: sharedAlias },
    build: {
      outDir: resolve(__dirname, 'out/preload'),
      rollupOptions: {
        input: resolve(__dirname, 'apps/desktop/preload/index.ts'),
      },
    },
  },
  renderer: {
    root: resolve(__dirname, 'apps/renderer'),
    base: './',
    plugins: [react(), cspPlugin()],
    resolve: { alias: sharedAlias },
    build: {
      outDir: resolve(__dirname, 'out/renderer'),
      emptyOutDir: true,
      rollupOptions: {
        input: resolve(__dirname, 'apps/renderer/index.html'),
      },
    },
  },
});
