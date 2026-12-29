import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';
import { CONTENT_SECURITY_POLICY } from './src/lib/contentSecurityPolicy';

/**
 * Writes the CSP into the built `index.html` (T-114). Prepended to `<head>`
 * because a `<meta>` policy only governs what comes after it, and Vite puts the
 * entry script in the head too. Build only: HMR needs a websocket.
 */
function contentSecurityPolicy(): Plugin {
  return {
    name: 'content-security-policy',
    apply: 'build',
    transformIndexHtml: () => [
      {
        tag: 'meta',
        attrs: { 'http-equiv': 'Content-Security-Policy', content: CONTENT_SECURITY_POLICY },
        injectTo: 'head-prepend',
      },
    ],
  };
}

export default defineConfig({
  // Relative asset URLs so the same build works served from the domain root or
  // from a subpath, without knowing which at build time.
  base: './',
  plugins: [react(), tailwindcss(), contentSecurityPolicy()],
});
