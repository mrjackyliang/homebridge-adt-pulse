import React, { useEffect, useState } from 'react';

import type {
  Components_ScreenToggle_ScreenToggle_Background,
  Components_ScreenToggle_ScreenToggle_Mount,
  Components_ScreenToggle_ScreenToggle_Props,
  Components_ScreenToggle_ScreenToggle_Props_Children,
  Components_ScreenToggle_ScreenToggle_Props_Homebridge,
  Components_ScreenToggle_ScreenToggle_Props_SetView,
  Components_ScreenToggle_ScreenToggle_Props_View,
  Components_ScreenToggle_ScreenToggle_Returns,
  Components_ScreenToggle_ScreenToggle_Root,
  Components_ScreenToggle_ScreenToggle_SetTheme,
  Components_ScreenToggle_ScreenToggle_Theme,
  Components_ScreenToggle_ScreenToggle_ThemeState,
} from '../types/components/screen-toggle.d.ts';

/**
 * Components - Screen Toggle - Screen Toggle.
 *
 * Wraps the plugin screens so standalone previews get a navbar for switching
 * Bootstrap themes and views, while Homebridge renders children as-is.
 *
 * @constructor
 *
 * @returns {Components_ScreenToggle_ScreenToggle_Returns}
 *
 * @since 1.0.0
 */
function ScreenToggle(props: Components_ScreenToggle_ScreenToggle_Props): Components_ScreenToggle_ScreenToggle_Returns {
  const children: Components_ScreenToggle_ScreenToggle_Props_Children = props['children'];
  const homebridge: Components_ScreenToggle_ScreenToggle_Props_Homebridge = props['homebridge'];
  const setView: Components_ScreenToggle_ScreenToggle_Props_SetView = props['setView'];
  const view: Components_ScreenToggle_ScreenToggle_Props_View = props['view'];

  const themeState: Components_ScreenToggle_ScreenToggle_ThemeState = useState<Components_ScreenToggle_ScreenToggle_Theme>('light');
  const theme: Components_ScreenToggle_ScreenToggle_Theme = themeState[0];
  const setTheme: Components_ScreenToggle_ScreenToggle_SetTheme = themeState[1];

  useEffect(() => {
    if (homebridge === undefined) {
      const root: Components_ScreenToggle_ScreenToggle_Root = document.getElementById('root');

      if (root !== null && root.shadowRoot !== null) {
        const mount: Components_ScreenToggle_ScreenToggle_Mount = root.shadowRoot.querySelector('.adt-pulse-app');

        if (mount !== null) {
          mount.setAttribute('data-bs-theme', theme);
        }
      }
    }

    return;
  }, [
    homebridge,
    theme,
  ]);

  // Standalone previews have an extra screen toggle.
  if (homebridge === undefined) {
    const background: Components_ScreenToggle_ScreenToggle_Background = (theme === 'dark') ? 'bg-secondary navbar-dark' : 'bg-light navbar-light';

    return (
      <>
        <nav className={`navbar ${background}`}>
          <div className="container-fluid d-flex flex-wrap gap-2">
            <span className="navbar-brand">ADT Pulse for Homebridge</span>
            <div className="d-flex flex-wrap gap-2">
              <div className="btn-group" role="group" aria-label="Preview theme">
                <button type="button" className={(theme === 'light') ? 'btn btn-primary' : 'btn btn-outline-secondary'} onClick={() => setTheme('light')}>Light</button>
                <button type="button" className={(theme === 'dark') ? 'btn btn-primary' : 'btn btn-outline-secondary'} onClick={() => setTheme('dark')}>Dark</button>
              </div>
              <div className="btn-group" role="group" aria-label="Preview screen">
                <button type="button" className={(view === 'settings') ? 'btn btn-primary' : 'btn btn-outline-secondary'} onClick={() => setView('settings')}>Settings</button>
                <button type="button" className={(view === 'setup') ? 'btn btn-primary' : 'btn btn-outline-secondary'} onClick={() => setView('setup')}>Setup</button>
              </div>
            </div>
          </div>
        </nav>
        <section className="p-3">
          {children}
        </section>
      </>
    );
  }

  return children;
}

export default ScreenToggle;
