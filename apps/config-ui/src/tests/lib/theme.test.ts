// @vitest-environment jsdom

import {
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { watch } from '../../lib/theme';

import type {
  Tests_Lib_Theme_Theme_CopiesTheHostButtonAccentOnceItsStylesheetHasLoaded_HostButton,
  Tests_Lib_Theme_Theme_CopiesTheHostButtonAccentOnceItsStylesheetHasLoaded_Mount,
  Tests_Lib_Theme_Theme_CopiesTheHostButtonAccentOnceItsStylesheetHasLoaded_Stop,
  Tests_Lib_Theme_Theme_KeepsWorkingWhenTheParentPageIsOnAnotherOrigin_Stop,
  Tests_Lib_Theme_Theme_MirrorsHomebridgeChangesWithoutKeepingStaleClasses_Stop,
  Tests_Lib_Theme_Theme_UsesParentThemeDuringLiveChanges_Stop,
} from '../../types/tests/lib/theme.test.d.ts';

describe('Theme', () => {
  it('copies the host button accent once its stylesheet has loaded', async () => {
    const hostButton: Tests_Lib_Theme_Theme_CopiesTheHostButtonAccentOnceItsStylesheetHasLoaded_HostButton = document.createElement('button');
    const mount: Tests_Lib_Theme_Theme_CopiesTheHostButtonAccentOnceItsStylesheetHasLoaded_Mount = document.createElement('div');

    hostButton.className = 'btn btn-primary';
    hostButton.setAttribute('style', '--bs-btn-bg: #123456; background-color: rgb(1, 2, 3); color: rgb(4, 5, 6);');

    document.body.append(hostButton, mount);

    document.body.className = 'config-ui-x-blue';

    const stop: Tests_Lib_Theme_Theme_CopiesTheHostButtonAccentOnceItsStylesheetHasLoaded_Stop = watch(mount);

    expect(mount.style.getPropertyValue('--adt-accent')).toBe('rgb(1, 2, 3)');

    expect(mount.style.getPropertyValue('--adt-accent-contrast')).toBe('rgb(4, 5, 6)');

    expect(hostButton.isConnected).toBe(true);

    hostButton.setAttribute('style', '--bs-btn-bg: #654321; background-color: transparent; color: inherit;');

    document.body.classList.add('config-ui-x-dark-mode-blue');

    await vi.waitFor(() => {
      expect(mount.getAttribute('data-bs-theme')).toBe('dark');

      return;
    });

    expect(mount.style.getPropertyValue('--adt-accent')).toBe('rgb(1, 2, 3)');

    stop();

    hostButton.remove();

    mount.remove();

    document.body.className = '';

    return;
  });

  it('keeps working when the parent page is on another origin', () => {
    vi.spyOn(window, 'parent', 'get').mockImplementation(() => Reflect.get(globalThis, 'unreadableParentFrame'));

    document.body.className = 'config-ui-x-dark-mode-red';

    const stop: Tests_Lib_Theme_Theme_KeepsWorkingWhenTheParentPageIsOnAnotherOrigin_Stop = watch(document.body);

    expect(document.body.getAttribute('data-bs-theme')).toBe('dark');

    stop();

    vi.restoreAllMocks();

    document.body.className = '';

    return;
  });

  it('mirrors Homebridge changes without keeping stale classes', async () => {
    document.body.className = 'config-ui-x-purple modal-content';

    const stop: Tests_Lib_Theme_Theme_MirrorsHomebridgeChangesWithoutKeepingStaleClasses_Stop = watch(document.body);

    expect(document.body.getAttribute('data-bs-theme')).toBe('light');

    document.body.classList.add('config-ui-x-dark-mode-green');

    await vi.waitFor(() => {
      expect(document.body.getAttribute('data-bs-theme')).toBe('dark');

      expect(document.body.classList.contains('config-ui-x-purple')).toBe(false);

      return;
    });

    document.body.classList.add('config-ui-x-blue');

    await vi.waitFor(() => {
      expect(document.body.getAttribute('data-bs-theme')).toBe('light');

      expect(document.body.classList.contains('config-ui-x-dark-mode-green')).toBe(false);

      return;
    });

    stop();
    document.body.className = '';

    return;
  });

  it('uses parent theme during live changes', async () => {
    vi.stubGlobal('parent', { document: document.implementation.createHTMLDocument('Homebridge') });

    document.body.className = 'config-ui-x-purple';
    window.parent.document.body.className = 'config-ui-x-dark-mode-green';

    const stop: Tests_Lib_Theme_Theme_UsesParentThemeDuringLiveChanges_Stop = watch(document.body);

    expect(document.body.getAttribute('data-bs-theme')).toBe('dark');

    expect(document.body.classList.contains('config-ui-x-purple')).toBe(true);

    window.parent.document.body.classList.replace('config-ui-x-dark-mode-green', 'config-ui-x-red');

    await vi.waitFor(() => {
      expect(document.body.getAttribute('data-bs-theme')).toBe('light');

      return;
    });

    stop();

    vi.unstubAllGlobals();

    document.body.className = '';

    return;
  });

  return;
});
