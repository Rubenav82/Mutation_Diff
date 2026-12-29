/**
 * The Content Security Policy the build writes into `index.html` as a `<meta>`,
 * so it travels inside the zip whoever serves it. It is what makes the privacy
 * policy (T-077) hold rather than merely be stated: no code in the page — a
 * compromised dependency included — can send a report, with its class names
 * and internal paths, anywhere.
 *
 * Only in the build: the dev server needs a websocket for HMR. And a `<meta>`
 * cannot carry `frame-ancestors`, which only works as a header.
 */
const DIRECTIVES: Record<string, string> = {
  'default-src': "'self'",
  'script-src': "'self'",
  // The exported report (and so the print iframe, T-080, which inherits this
  // policy) is styled with an inline `<style>`.
  'style-src': "'self' 'unsafe-inline'",
  'img-src': "'self' data:",
  'font-src': "'self'",
  // Not even to the app's own origin: there is nothing it needs to fetch.
  'connect-src': "'none'",
  // Only blobs: a worker loaded from a URL follows its own response headers and
  // never sees this `<meta>`, while one from a blob inherits it (T-113's
  // parsing worker, see `parseInWorker.ts`).
  'worker-src': 'blob:',
  'form-action': "'none'",
  'object-src': "'none'",
  'base-uri': "'none'",
};

export const CONTENT_SECURITY_POLICY = Object.entries(DIRECTIVES)
  .map(([directive, sources]) => `${directive} ${sources}`)
  .join('; ');
