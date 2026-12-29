import { describe, expect, it } from 'vitest';
import { CONTENT_SECURITY_POLICY } from './contentSecurityPolicy';

describe('CONTENT_SECURITY_POLICY', () => {
  it('lets the app load only its own files and connect nowhere', () => {
    // Fijada entera a propósito: cada directiva es una promesa de la política de
    // privacidad (T-077), y aflojar una no puede pasar sin que falle algo.
    expect(CONTENT_SECURITY_POLICY).toBe(
      [
        "default-src 'self'",
        "script-src 'self'",
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'none'",
        'worker-src blob:',
        "form-action 'none'",
        "object-src 'none'",
        "base-uri 'none'",
      ].join('; '),
    );
  });
});
