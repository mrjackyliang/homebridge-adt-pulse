import { describe, expect, it } from 'vitest';

import config from '../../docusaurus.config.js';

import type {
  Tests_ClientRedirects_CreateRedirects_CreateRedirects,
  Tests_ClientRedirects_CreateRedirects_MapsThePrivacyPageToTheOldWebsitePrivacyPage_Redirects,
  Tests_ClientRedirects_CreateRedirects_PluginEntry,
  Tests_ClientRedirects_CreateRedirects_PluginOptions,
  Tests_ClientRedirects_CreateRedirects_ReturnsNoRedirectForOtherPages_Redirects,
} from '../types/tests/client-redirects.test.d.ts';

/**
 * Tests - Client Redirects - Create Redirects.
 *
 * Verifies the client redirects plugin keeps the old "website-privacy" address
 * working for the unified "privacy" page, and leaves every other page alone.
 *
 * @since 0.0.0
 */
describe('createRedirects', () => {
  const pluginEntry: Tests_ClientRedirects_CreateRedirects_PluginEntry = (config['plugins'] ?? [])[0];
  const pluginOptions: Tests_ClientRedirects_CreateRedirects_PluginOptions = (Array.isArray(pluginEntry) === true && pluginEntry[0] === '@docusaurus/plugin-client-redirects') ? pluginEntry[1] : undefined;
  const createRedirects: Tests_ClientRedirects_CreateRedirects_CreateRedirects = Reflect.get(Object(pluginOptions), 'createRedirects');

  it('maps the privacy page to the old website-privacy page', () => {
    const redirects: Tests_ClientRedirects_CreateRedirects_MapsThePrivacyPageToTheOldWebsitePrivacyPage_Redirects = createRedirects('/privacy/');

    expect(redirects).toBe('/website-privacy/');

    return;
  });

  it('returns no redirect for other pages', () => {
    const redirects: Tests_ClientRedirects_CreateRedirects_ReturnsNoRedirectForOtherPages_Redirects = createRedirects('/terms/');

    expect(redirects).toBeUndefined();

    return;
  });

  return;
});
