import type { IHomebridgePluginUi } from '@homebridge/plugin-ui-utils/dist/ui.interface';
import type React from 'react';

import type { Shared_MfaDevice } from '../shared.d.ts';

/**
 * Pages - Setup - Setup.
 *
 * @since 1.0.0
 */
export type Pages_Setup_Setup_Props_Homebridge = IHomebridgePluginUi | undefined;

export type Pages_Setup_Setup_Props = {
  homebridge: Pages_Setup_Setup_Props_Homebridge;
};

export type Pages_Setup_Setup_Returns = React.JSX.Element;

export type Pages_Setup_Setup_CurrentPageState = [Pages_Setup_Setup_CurrentPage, Pages_Setup_Setup_SetCurrentPage];

export type Pages_Setup_Setup_CurrentPage = number;

export type Pages_Setup_Setup_SetCurrentPage = React.Dispatch<React.SetStateAction<Pages_Setup_Setup_CurrentPage>>;

export type Pages_Setup_Setup_AvailableMethodsState = [Pages_Setup_Setup_AvailableMethods, Pages_Setup_Setup_SetAvailableMethods];

export type Pages_Setup_Setup_AvailableMethods = Shared_MfaDevice[];

export type Pages_Setup_Setup_SetAvailableMethods = React.Dispatch<React.SetStateAction<Pages_Setup_Setup_AvailableMethods>>;

export type Pages_Setup_Setup_SelectedMethodState = [Pages_Setup_Setup_SelectedMethod, Pages_Setup_Setup_SetSelectedMethod];

export type Pages_Setup_Setup_SelectedMethod = string;

export type Pages_Setup_Setup_SetSelectedMethod = React.Dispatch<React.SetStateAction<Pages_Setup_Setup_SelectedMethod>>;

export type Pages_Setup_Setup_UpdateSensorsState = [Pages_Setup_Setup_UpdateSensors, Pages_Setup_Setup_SetUpdateSensors];

export type Pages_Setup_Setup_UpdateSensors = boolean;

export type Pages_Setup_Setup_SetUpdateSensors = React.Dispatch<React.SetStateAction<Pages_Setup_Setup_UpdateSensors>>;
