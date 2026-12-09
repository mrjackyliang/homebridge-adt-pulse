import React from 'react';

import CompleteLogo from '../assets/setup-complete-logo.png';
import { styles } from '../styles/pages/setup-complete.js';

import type {
  Pages_SetupComplete_SetupComplete_OnSubmit,
  Pages_SetupComplete_SetupComplete_OnSubmit_Config,
  Pages_SetupComplete_SetupComplete_OnSubmit_Configs,
  Pages_SetupComplete_SetupComplete_OnSubmit_GenerateConfigResponse,
  Pages_SetupComplete_SetupComplete_OnSubmit_Returns,
  Pages_SetupComplete_SetupComplete_Props,
  Pages_SetupComplete_SetupComplete_Props_Homebridge,
  Pages_SetupComplete_SetupComplete_Props_UpdateSensors,
  Pages_SetupComplete_SetupComplete_Returns,
} from '../types/pages/setup-complete.d.ts';

/**
 * Pages - Setup Complete - Setup Complete.
 *
 * Renders the final screen of the plugin setup flow so the user can persist
 * the generated configuration into Homebridge and close the settings modal.
 *
 * @constructor
 *
 * @returns {Pages_SetupComplete_SetupComplete_Returns}
 *
 * @since 1.0.0
 */
function SetupComplete(props: Pages_SetupComplete_SetupComplete_Props): Pages_SetupComplete_SetupComplete_Returns {
  const homebridge: Pages_SetupComplete_SetupComplete_Props_Homebridge = props['homebridge'];
  const updateSensors: Pages_SetupComplete_SetupComplete_Props_UpdateSensors = props['updateSensors'];

  /**
   * Pages - Setup Complete - Setup Complete - On Submit.
   *
   * Generates the finished plugin configuration, writes it back into the
   * Homebridge config, then closes the settings modal to end the setup flow.
   *
   * @returns {Pages_SetupComplete_SetupComplete_OnSubmit_Returns}
   *
   * @since 1.0.0
   */
  const onSubmit: Pages_SetupComplete_SetupComplete_OnSubmit = async (): Pages_SetupComplete_SetupComplete_OnSubmit_Returns => {
    if (homebridge === undefined) {
      return;
    }

    // Disable the user interface.
    homebridge.showSpinner();

    try {
      const configs: Pages_SetupComplete_SetupComplete_OnSubmit_Configs = await homebridge.getPluginConfig();
      const config: Pages_SetupComplete_SetupComplete_OnSubmit_Config = configs[0] ?? {};
      const generateConfigResponse: Pages_SetupComplete_SetupComplete_OnSubmit_GenerateConfigResponse = await homebridge.request('/generate-config', {
        oldConfig: config,
        updateSensors,
      });

      if (generateConfigResponse.success === false) {
        console.error('Failed to generate config:', generateConfigResponse.info);

        return;
      }

      // Update the Homebridge config.
      await homebridge.updatePluginConfig([generateConfigResponse.info.config]);

      // Save the Homebridge config.
      await homebridge.savePluginConfig();

      // Close the settings modal.
      homebridge.closeSettings();
    } catch (error) {
      console.error('Failed to complete setup:', error);
    } finally {
      homebridge.hideSpinner();
    }

    return;
  };

  return (
    <div className="text-center">
      <img src={CompleteLogo} className="mb-3" style={styles['image']} alt="Setup Complete" />
      <h2 className="fw-semibold lh-2">Setup Complete</h2>
      <p className="lead">Restart Homebridge to apply your configuration changes.</p>
      <button type="button" className="btn btn-primary" onClick={() => onSubmit()}>Save and Close</button>
    </div>
  );
}

export default SetupComplete;
