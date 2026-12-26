import type { PluginConfig } from '@docusaurus/types';

/**
 * Tests - Client Redirects - Create Redirects.
 *
 * @since 0.0.0
 */
export type Tests_ClientRedirects_CreateRedirects_PluginEntry = PluginConfig | undefined;

export type Tests_ClientRedirects_CreateRedirects_PluginOptions = unknown;

export type Tests_ClientRedirects_CreateRedirects_CreateRedirects = (existingPath: string) => string | string[] | undefined;

/**
 * Tests - Client Redirects - Create Redirects - Maps The Privacy Page To The Old Website Privacy Page.
 *
 * @since 0.0.0
 */
export type Tests_ClientRedirects_CreateRedirects_MapsThePrivacyPageToTheOldWebsitePrivacyPage_Redirects = string | string[] | undefined;

/**
 * Tests - Client Redirects - Create Redirects - Returns No Redirect For Other Pages.
 *
 * @since 0.0.0
 */
export type Tests_ClientRedirects_CreateRedirects_ReturnsNoRedirectForOtherPages_Redirects = string | string[] | undefined;
