import React, { useEffect, useState } from 'react';

import type {
  Pages_SettingsClassic_SettingsClassic_Props,
  Pages_SettingsClassic_SettingsClassic_Props_Homebridge,
  Pages_SettingsClassic_SettingsClassic_Props_SetView,
  Pages_SettingsClassic_SettingsClassic_Ready,
  Pages_SettingsClassic_SettingsClassic_ReadyState,
  Pages_SettingsClassic_SettingsClassic_Returns,
  Pages_SettingsClassic_SettingsClassic_SetReady,
} from '../types/pages/settings-classic.d.ts';

/**
 * Pages - Settings Classic - Settings Classic.
 *
 * Displays the Homebridge schema-based settings form as a fallback for users
 * who prefer the classic editing experience, and offers a button to switch
 * back to the modern settings view once the form is ready.
 *
 * @constructor
 *
 * @returns {Pages_SettingsClassic_SettingsClassic_Returns}
 *
 * @since 1.0.0
 */
function SettingsClassic(props: Pages_SettingsClassic_SettingsClassic_Props): Pages_SettingsClassic_SettingsClassic_Returns {
  const homebridge: Pages_SettingsClassic_SettingsClassic_Props_Homebridge = props['homebridge'];
  const setView: Pages_SettingsClassic_SettingsClassic_Props_SetView = props['setView'];

  const readyState: Pages_SettingsClassic_SettingsClassic_ReadyState = useState<Pages_SettingsClassic_SettingsClassic_Ready>(false);
  const ready: Pages_SettingsClassic_SettingsClassic_Ready = readyState[0];
  const setReady: Pages_SettingsClassic_SettingsClassic_SetReady = readyState[1];

  useEffect(() => {
    (async () => {
      if (homebridge === undefined) {
        return;
      }

      homebridge.showSpinner();

      // Making sure the UI does not randomly flash.
      await new Promise((resolve) => {
        setTimeout(resolve, 1000);

        return;
      });

      // In case the previous view was modern settings.
      homebridge.showSchemaForm();

      // Once the schema form shows, set the view to "ready".
      setReady(true);

      homebridge.hideSpinner();

      return;
    })();

    return;
  }, [
    homebridge,
    setReady,
  ]);

  if (ready === true) {
    return (
      <button
        type="button"
        className="btn btn-primary"
        onClick={() => setView('settings')}
      >
        Back to Modern View
      </button>
    );
  }

  return null;
}

export default SettingsClassic;
