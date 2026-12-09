import type { IHomebridgePluginUi, PluginConfig } from '@homebridge/plugin-ui-utils/dist/ui.interface';
import type React from 'react';

/**
 * Pages - Setup Sensors - Setup Sensors.
 *
 * @since 1.0.0
 */
export type Pages_SetupSensors_SetupSensors_Props_Homebridge = IHomebridgePluginUi | undefined;

export type Pages_SetupSensors_SetupSensors_Props_SetCurrentPage = React.Dispatch<React.SetStateAction<number>>;

export type Pages_SetupSensors_SetupSensors_Props_SetUpdateSensors = React.Dispatch<React.SetStateAction<boolean>>;

export type Pages_SetupSensors_SetupSensors_Props = {
  homebridge: Pages_SetupSensors_SetupSensors_Props_Homebridge;
  setCurrentPage: Pages_SetupSensors_SetupSensors_Props_SetCurrentPage;
  setUpdateSensors: Pages_SetupSensors_SetupSensors_Props_SetUpdateSensors;
};

export type Pages_SetupSensors_SetupSensors_Returns = React.JSX.Element;

export type Pages_SetupSensors_SetupSensors_HasExistingSensorsState = [Pages_SetupSensors_SetupSensors_HasExistingSensors, Pages_SetupSensors_SetupSensors_SetHasExistingSensors];

export type Pages_SetupSensors_SetupSensors_HasExistingSensors = boolean;

export type Pages_SetupSensors_SetupSensors_SetHasExistingSensors = React.Dispatch<React.SetStateAction<Pages_SetupSensors_SetupSensors_HasExistingSensors>>;

export type Pages_SetupSensors_SetupSensors_OnSubmit = (updateSensors: Pages_SetupSensors_SetupSensors_OnSubmit_UpdateSensors) => Pages_SetupSensors_SetupSensors_OnSubmit_Returns;

export type Pages_SetupSensors_SetupSensors_Configs = PluginConfig[];

export type Pages_SetupSensors_SetupSensors_Config = PluginConfig;

/**
 * Pages - Setup Sensors - Setup Sensors - On Submit.
 *
 * @since 1.0.0
 */
export type Pages_SetupSensors_SetupSensors_OnSubmit_UpdateSensors = boolean;

export type Pages_SetupSensors_SetupSensors_OnSubmit_Returns = Promise<void>;
