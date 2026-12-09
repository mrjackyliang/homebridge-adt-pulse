import React, { useState } from 'react';

import SetupComplete from './setup-complete';
import SetupLogin from './setup-login';
import SetupRequestCode from './setup-request-code';
import SetupSensors from './setup-sensors';
import SetupValidate from './setup-validate';
import SetupWelcome from './setup-welcome';

import type {
  Pages_Setup_Setup_AvailableMethods,
  Pages_Setup_Setup_AvailableMethodsState,
  Pages_Setup_Setup_CurrentPage,
  Pages_Setup_Setup_CurrentPageState,
  Pages_Setup_Setup_Props,
  Pages_Setup_Setup_Props_Homebridge,
  Pages_Setup_Setup_Returns,
  Pages_Setup_Setup_SelectedMethod,
  Pages_Setup_Setup_SelectedMethodState,
  Pages_Setup_Setup_SetAvailableMethods,
  Pages_Setup_Setup_SetCurrentPage,
  Pages_Setup_Setup_SetSelectedMethod,
  Pages_Setup_Setup_SetUpdateSensors,
  Pages_Setup_Setup_UpdateSensors,
  Pages_Setup_Setup_UpdateSensorsState,
} from '../types/pages/setup.d.ts';

/**
 * Pages - Setup - Setup.
 *
 * Coordinates the multi-step setup wizard by tracking the active page and the
 * state shared between steps, showing only the pane that matches the current
 * stage of the onboarding flow.
 *
 * @constructor
 *
 * @returns {Pages_Setup_Setup_Returns}
 *
 * @since 1.0.0
 */
function Setup(props: Pages_Setup_Setup_Props): Pages_Setup_Setup_Returns {
  const homebridge: Pages_Setup_Setup_Props_Homebridge = props['homebridge'];

  const currentPageState: Pages_Setup_Setup_CurrentPageState = useState<Pages_Setup_Setup_CurrentPage>(0);
  const currentPage: Pages_Setup_Setup_CurrentPage = currentPageState[0];
  const setCurrentPage: Pages_Setup_Setup_SetCurrentPage = currentPageState[1];
  const availableMethodsState: Pages_Setup_Setup_AvailableMethodsState = useState<Pages_Setup_Setup_AvailableMethods>([]);
  const availableMethods: Pages_Setup_Setup_AvailableMethods = availableMethodsState[0];
  const setAvailableMethods: Pages_Setup_Setup_SetAvailableMethods = availableMethodsState[1];
  const selectedMethodState: Pages_Setup_Setup_SelectedMethodState = useState<Pages_Setup_Setup_SelectedMethod>('unknown');
  const selectedMethod: Pages_Setup_Setup_SelectedMethod = selectedMethodState[0];
  const setSelectedMethod: Pages_Setup_Setup_SetSelectedMethod = selectedMethodState[1];
  const updateSensorsState: Pages_Setup_Setup_UpdateSensorsState = useState<Pages_Setup_Setup_UpdateSensors>(false);
  const updateSensors: Pages_Setup_Setup_UpdateSensors = updateSensorsState[0];
  const setUpdateSensors: Pages_Setup_Setup_SetUpdateSensors = updateSensorsState[1];

  return (
    <div className="tab-content" id="setup-tab-content">
      <div className={((currentPage === 0) ? 'tab-pane show active' : 'tab-pane')} id="setup-welcome" role="tabpanel" aria-labelledby="setup-welcome-tab">
        <SetupWelcome
          setCurrentPage={setCurrentPage}
        />
      </div>
      <div className={((currentPage === 1) ? 'tab-pane show active' : 'tab-pane')} id="setup-login" role="tabpanel" aria-labelledby="setup-login-tab">
        <SetupLogin
          homebridge={homebridge}
          setAvailableMethods={setAvailableMethods}
          setCurrentPage={setCurrentPage}
        />
      </div>
      <div className={((currentPage === 2) ? 'tab-pane show active' : 'tab-pane')} id="setup-request-code" role="tabpanel" aria-labelledby="setup-request-code-tab">
        <SetupRequestCode
          homebridge={homebridge}
          availableMethods={availableMethods}
          setCurrentPage={setCurrentPage}
          setSelectedMethod={setSelectedMethod}
        />
      </div>
      <div className={((currentPage === 3) ? 'tab-pane show active' : 'tab-pane')} id="setup-validate" role="tabpanel" aria-labelledby="setup-validate-tab">
        <SetupValidate
          homebridge={homebridge}
          selectedMethod={selectedMethod}
          setCurrentPage={setCurrentPage}
        />
      </div>
      <div className={((currentPage === 4) ? 'tab-pane show active' : 'tab-pane')} id="setup-sensors" role="tabpanel" aria-labelledby="setup-sensors-tab">
        <SetupSensors
          homebridge={homebridge}
          setCurrentPage={setCurrentPage}
          setUpdateSensors={setUpdateSensors}
        />
      </div>
      <div className={((currentPage === 5) ? 'tab-pane show active' : 'tab-pane')} id="setup-complete" role="tabpanel" aria-labelledby="setup-complete-tab">
        <SetupComplete
          homebridge={homebridge}
          updateSensors={updateSensors}
        />
      </div>
    </div>
  );
}

export default Setup;
