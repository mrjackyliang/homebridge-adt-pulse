import _ from 'lodash';
import React, { useEffect, useState } from 'react';

import type {
  Pages_SetupSensors_SetupSensors_Config,
  Pages_SetupSensors_SetupSensors_Configs,
  Pages_SetupSensors_SetupSensors_HasExistingSensors,
  Pages_SetupSensors_SetupSensors_HasExistingSensorsState,
  Pages_SetupSensors_SetupSensors_OnSubmit,
  Pages_SetupSensors_SetupSensors_OnSubmit_Returns,
  Pages_SetupSensors_SetupSensors_OnSubmit_UpdateSensors,
  Pages_SetupSensors_SetupSensors_Props,
  Pages_SetupSensors_SetupSensors_Props_Homebridge,
  Pages_SetupSensors_SetupSensors_Props_SetCurrentPage,
  Pages_SetupSensors_SetupSensors_Props_SetUpdateSensors,
  Pages_SetupSensors_SetupSensors_Returns,
  Pages_SetupSensors_SetupSensors_SetHasExistingSensors,
} from '../types/pages/setup-sensors.d.ts';

/**
 * Pages - Setup Sensors - Setup Sensors.
 *
 * Renders the setup step that offers to download supported sensor statuses
 * into the plugin config so first time users start out with sensors filled in.
 *
 * @constructor
 *
 * @returns {Pages_SetupSensors_SetupSensors_Returns}
 *
 * @since 1.0.0
 */
function SetupSensors(props: Pages_SetupSensors_SetupSensors_Props): Pages_SetupSensors_SetupSensors_Returns {
  const homebridge: Pages_SetupSensors_SetupSensors_Props_Homebridge = props['homebridge'];
  const setCurrentPage: Pages_SetupSensors_SetupSensors_Props_SetCurrentPage = props['setCurrentPage'];
  const setUpdateSensors: Pages_SetupSensors_SetupSensors_Props_SetUpdateSensors = props['setUpdateSensors'];

  const hasExistingSensorsState: Pages_SetupSensors_SetupSensors_HasExistingSensorsState = useState<Pages_SetupSensors_SetupSensors_HasExistingSensors>(false);
  const hasExistingSensors: Pages_SetupSensors_SetupSensors_HasExistingSensors = hasExistingSensorsState[0];
  const setHasExistingSensors: Pages_SetupSensors_SetupSensors_SetHasExistingSensors = hasExistingSensorsState[1];

  /**
   * Pages - Setup Sensors - Setup Sensors - On Submit.
   *
   * Records whether the user chose to download sensor data for the parent
   * wizard, then advances to the next page even when Homebridge is unavailable.
   *
   * @param {Pages_SetupSensors_SetupSensors_OnSubmit_UpdateSensors} updateSensors - Update sensors.
   *
   * @returns {Pages_SetupSensors_SetupSensors_OnSubmit_Returns}
   *
   * @since 1.0.0
   */
  const onSubmit: Pages_SetupSensors_SetupSensors_OnSubmit = async (updateSensors: Pages_SetupSensors_SetupSensors_OnSubmit_UpdateSensors): Pages_SetupSensors_SetupSensors_OnSubmit_Returns => {
    if (homebridge === undefined) {
      setCurrentPage((previousPage) => previousPage + 1);

      return;
    }

    setUpdateSensors(updateSensors);

    // Move to the next page.
    setCurrentPage((previousPage) => previousPage + 1);

    return;
  };

  useEffect(() => {
    (async () => {
      if (homebridge === undefined) {
        return;
      }

      const configs: Pages_SetupSensors_SetupSensors_Configs = await homebridge.getPluginConfig();
      const config: Pages_SetupSensors_SetupSensors_Config = configs[0] ?? {};

      // For user experience purposes.
      if (_.get(config, ['sensors'], []).length > 0) {
        setHasExistingSensors(true);
      }

      return;
    })();

    return;
  }, [
    homebridge,
    setHasExistingSensors,
  ]);

  return (
    <>
      <section>
        <h3>Step 4 - Sensors</h3>
        <p>
          Download and configure supported sensor statuses into Homebridge effortlessly. Highly recommended for first time users. To view what sensors are supported at this time,
          {' '}
          <a href="https://github.com/mrjackyliang/homebridge-adt-pulse?tab=readme-ov-file#supported-devices" target="_blank" rel="noreferrer">view the readme</a>
          {' '}
          on GitHub.
        </p>
      </section>
      <div className="d-flex flex-wrap gap-2">
        <button type="button" className="btn btn-primary" onClick={() => onSubmit(true)}>
          {(hasExistingSensors === true) ? 'Update' : 'Download'}
          {' '}
          Sensors Data
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => onSubmit(false)}>Skip</button>
      </div>
    </>
  );
}

export default SetupSensors;
