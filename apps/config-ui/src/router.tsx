import React, { useEffect, useState } from 'react';

import ScreenToggle from './components/screen-toggle';
import Settings from './pages/settings';
import SettingsClassic from './pages/settings-classic';
import Setup from './pages/setup';

import type {
  Router_Router_Configs,
  Router_Router_Props,
  Router_Router_Props_Homebridge,
  Router_Router_Returns,
  Router_Router_SetView,
  Router_Router_View,
  Router_Router_ViewState,
} from './types/router.d.ts';

/**
 * Router - Router.
 *
 * Decides which top-level screen the plugin UI should render by checking
 * whether a plugin configuration already exists, then routes the user to
 * either the first-time setup flow or the settings screens.
 *
 * @constructor
 *
 * @returns {Router_Router_Returns}
 *
 * @since 1.0.0
 */
function Router(props: Router_Router_Props): Router_Router_Returns {
  const homebridge: Router_Router_Props_Homebridge = props['homebridge'];

  const viewState: Router_Router_ViewState = useState<Router_Router_View>();
  const view: Router_Router_View = viewState[0];
  const setView: Router_Router_SetView = viewState[1];

  useEffect(() => {
    (async () => {
      if (homebridge === undefined) {
        return;
      }

      const configs: Router_Router_Configs = await homebridge.getPluginConfig();

      // If plugin is not configured, show the setup screen.
      if (configs.length === 0) {
        setView('setup');
      } else {
        setView('settings');
      }

      return;
    })();

    return;
  }, [
    homebridge,
    setView,
  ]);

  return (
    <ScreenToggle homebridge={homebridge} view={view} setView={setView}>
      {(view === 'settings') ? (
        <Settings homebridge={homebridge} setView={setView} />
      ) : null}
      {(view === 'settings-classic') ? (
        <SettingsClassic homebridge={homebridge} setView={setView} />
      ) : null}
      {(view === 'setup') ? (
        <Setup homebridge={homebridge} />
      ) : null}
    </ScreenToggle>
  );
}

export default Router;
