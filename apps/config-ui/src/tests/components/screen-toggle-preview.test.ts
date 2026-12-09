// @vitest-environment jsdom

import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import {
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import ScreenToggle from '../../components/screen-toggle';

import type {
  Tests_Components_ScreenTogglePreview_ScreenToggle_LeavesThePageAloneWhenThePreviewMountIsMissing_Host,
  Tests_Components_ScreenTogglePreview_ScreenToggle_LeavesThePageAloneWhenThePreviewMountIsMissing_Root,
  Tests_Components_ScreenTogglePreview_ScreenToggle_LeavesThePageAloneWhenThePreviewMountIsMissing_Shadow,
  Tests_Components_ScreenTogglePreview_ScreenToggle_SwitchesThePreviewThemeAndScreenFromTheToolbar_DarkButton,
  Tests_Components_ScreenTogglePreview_ScreenToggle_SwitchesThePreviewThemeAndScreenFromTheToolbar_Host,
  Tests_Components_ScreenTogglePreview_ScreenToggle_SwitchesThePreviewThemeAndScreenFromTheToolbar_LightButton,
  Tests_Components_ScreenTogglePreview_ScreenToggle_SwitchesThePreviewThemeAndScreenFromTheToolbar_Mount,
  Tests_Components_ScreenTogglePreview_ScreenToggle_SwitchesThePreviewThemeAndScreenFromTheToolbar_Navbar,
  Tests_Components_ScreenTogglePreview_ScreenToggle_SwitchesThePreviewThemeAndScreenFromTheToolbar_Root,
  Tests_Components_ScreenTogglePreview_ScreenToggle_SwitchesThePreviewThemeAndScreenFromTheToolbar_SettingsButton,
  Tests_Components_ScreenTogglePreview_ScreenToggle_SwitchesThePreviewThemeAndScreenFromTheToolbar_SetupButton,
  Tests_Components_ScreenTogglePreview_ScreenToggle_SwitchesThePreviewThemeAndScreenFromTheToolbar_SetView,
  Tests_Components_ScreenTogglePreview_ScreenToggle_SwitchesThePreviewThemeAndScreenFromTheToolbar_Shadow,
} from '../../types/tests/components/screen-toggle-preview.test.d.ts';

describe('ScreenToggle', () => {
  it('switches the preview theme and screen from the toolbar', async () => {
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);

    const host: Tests_Components_ScreenTogglePreview_ScreenToggle_SwitchesThePreviewThemeAndScreenFromTheToolbar_Host = document.createElement('div');

    host.id = 'root';

    document.body.append(host);

    const shadow: Tests_Components_ScreenTogglePreview_ScreenToggle_SwitchesThePreviewThemeAndScreenFromTheToolbar_Shadow = host.attachShadow({ mode: 'open' });
    const mount: Tests_Components_ScreenTogglePreview_ScreenToggle_SwitchesThePreviewThemeAndScreenFromTheToolbar_Mount = document.createElement('div');

    mount.className = 'adt-pulse-app';

    shadow.append(mount);

    const setView: Tests_Components_ScreenTogglePreview_ScreenToggle_SwitchesThePreviewThemeAndScreenFromTheToolbar_SetView = vi.fn();
    const root: Tests_Components_ScreenTogglePreview_ScreenToggle_SwitchesThePreviewThemeAndScreenFromTheToolbar_Root = createRoot(mount);

    await act(async () => {
      root.render(React.createElement(ScreenToggle, {
        children: 'Preview content',
        homebridge: undefined,
        setView,
        view: 'settings',
      }));

      return;
    });

    const navbar: Tests_Components_ScreenTogglePreview_ScreenToggle_SwitchesThePreviewThemeAndScreenFromTheToolbar_Navbar = mount.querySelector('nav');
    const lightButton: Tests_Components_ScreenTogglePreview_ScreenToggle_SwitchesThePreviewThemeAndScreenFromTheToolbar_LightButton = mount.querySelector<HTMLButtonElement>('[aria-label="Preview theme"] button:first-child');
    const darkButton: Tests_Components_ScreenTogglePreview_ScreenToggle_SwitchesThePreviewThemeAndScreenFromTheToolbar_DarkButton = mount.querySelector<HTMLButtonElement>('[aria-label="Preview theme"] button:last-child');
    const settingsButton: Tests_Components_ScreenTogglePreview_ScreenToggle_SwitchesThePreviewThemeAndScreenFromTheToolbar_SettingsButton = mount.querySelector<HTMLButtonElement>('[aria-label="Preview screen"] button:first-child');
    const setupButton: Tests_Components_ScreenTogglePreview_ScreenToggle_SwitchesThePreviewThemeAndScreenFromTheToolbar_SetupButton = mount.querySelector<HTMLButtonElement>('[aria-label="Preview screen"] button:last-child');

    if (
      navbar === null
      || lightButton === null
      || darkButton === null
      || settingsButton === null
      || setupButton === null
    ) {
      throw new Error('The preview toolbar did not render.');
    }

    expect(mount.getAttribute('data-bs-theme')).toBe('light');

    expect(navbar.className).toBe('navbar bg-light navbar-light');

    expect(settingsButton.className).toBe('btn btn-primary');

    expect(setupButton.className).toBe('btn btn-outline-secondary');

    await act(async () => {
      darkButton.click();

      return;
    });

    expect(mount.getAttribute('data-bs-theme')).toBe('dark');

    expect(navbar.className).toBe('navbar bg-secondary navbar-dark');

    expect(darkButton.className).toBe('btn btn-primary');

    expect(lightButton.className).toBe('btn btn-outline-secondary');

    await act(async () => {
      lightButton.click();

      return;
    });

    expect(mount.getAttribute('data-bs-theme')).toBe('light');

    await act(async () => {
      setupButton.click();

      settingsButton.click();

      return;
    });

    expect(setView.mock.calls).toEqual([
      ['setup'],
      ['settings'],
    ]);

    await act(async () => {
      root.unmount();

      return;
    });

    host.remove();

    vi.unstubAllGlobals();

    return;
  });

  it('leaves the page alone when the preview mount is missing', async () => {
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);

    const host: Tests_Components_ScreenTogglePreview_ScreenToggle_LeavesThePageAloneWhenThePreviewMountIsMissing_Host = document.createElement('div');

    host.id = 'root';

    document.body.append(host);

    const shadow: Tests_Components_ScreenTogglePreview_ScreenToggle_LeavesThePageAloneWhenThePreviewMountIsMissing_Shadow = host.attachShadow({ mode: 'open' });
    const root: Tests_Components_ScreenTogglePreview_ScreenToggle_LeavesThePageAloneWhenThePreviewMountIsMissing_Root = createRoot(shadow);

    await act(async () => {
      root.render(React.createElement(ScreenToggle, {
        children: 'Preview content',
        homebridge: undefined,
        setView: vi.fn(),
        view: 'setup',
      }));

      return;
    });

    expect(shadow.querySelector('[data-bs-theme]')).toBeNull();

    expect(shadow.textContent).toContain('Preview content');

    await act(async () => {
      root.unmount();

      return;
    });

    host.remove();

    vi.unstubAllGlobals();

    return;
  });

  return;
});
