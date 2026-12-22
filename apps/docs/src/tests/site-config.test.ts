import { describe, expect, it } from 'vitest';

import config from '../../docusaurus.config.js';

/**
 * Tests - Site Config - Cookie Gate.
 *
 * Verifies the Nova preset configures the CookieGate banner alongside
 * consent-gated analytics trackers.
 *
 * @since 0.20.0
 */
describe('CookieGate', () => {
  it('configures CookieGate and preserves analytics trackers', () => {
    expect(config['presets']).toEqual([[
      '@cbnventures/docusaurus-preset-nova',
      expect.objectContaining({
        cookieGate: {
          endpoint: 'https://crumbs.liang.casa',
          bannerId: 'mrjackyliang-github-io',
          privacyPolicy: {
            path: 'src/pages/website-privacy.mdx',
            title: 'Website Privacy Addendum',
            lastUpdated: '2026-12-22',
          },
        },
        analytics: {
          googleAnalytics: {
            measurementId: 'G-4P0KHCMPS3',
          },
          clarity: {
            projectId: 'zjw8yxuvyg',
          },
        },
      }),
    ]]);

    return;
  });

  return;
});
