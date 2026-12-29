import ParseWorker from './parseWorker?worker&inline';
import type { ParseRequest, ParseResponse } from './reportParser';

/**
 * Parses one report in a worker of its own, so the page keeps responding while
 * it runs (seconds with a large report) and the two sides run at the same time.
 *
 * `&inline` is what keeps the CSP (T-114) in force inside the worker, which is
 * where the report is: Vite embeds the worker in the bundle and starts it from
 * a blob, and a blob worker inherits the page's policy. One loaded from its own
 * URL would only obey that file's response headers — a static server sends
 * none — so a `fetch` from it would go out. Measured in Chromium, not assumed.
 */
export function parseInWorker(request: ParseRequest): Promise<ParseResponse> {
  return new Promise((resolve, reject) => {
    const worker = new ParseWorker();
    worker.onmessage = (event: MessageEvent<ParseResponse>) => {
      worker.terminate();
      resolve(event.data);
    };
    worker.onerror = (event) => {
      worker.terminate();
      reject(new Error(`El análisis en segundo plano no pudo arrancar: ${event.message}`));
    };
    worker.postMessage(request);
  });
}
