import type { IHomebridgePluginUi, PluginConfig } from '@homebridge/plugin-ui-utils/dist/ui.interface';
import type React from 'react';

/**
 * Pages - Setup Complete - Setup Complete.
 *
 * @since 1.0.0
 */
export type Pages_SetupComplete_SetupComplete_Props_Homebridge = IHomebridgePluginUi | undefined;

export type Pages_SetupComplete_SetupComplete_Props_UpdateSensors = boolean;

export type Pages_SetupComplete_SetupComplete_Props = {
  homebridge: Pages_SetupComplete_SetupComplete_Props_Homebridge;
  updateSensors: Pages_SetupComplete_SetupComplete_Props_UpdateSensors;
};

export type Pages_SetupComplete_SetupComplete_Returns = React.JSX.Element;

export type Pages_SetupComplete_SetupComplete_OnSubmit = () => Pages_SetupComplete_SetupComplete_OnSubmit_Returns;

/**
 * Pages - Setup Complete - Setup Complete - On Submit.
 *
 * @since 1.0.0
 */
export type Pages_SetupComplete_SetupComplete_OnSubmit_Returns = Promise<void>;

export type Pages_SetupComplete_SetupComplete_OnSubmit_Configs = PluginConfig[];

export type Pages_SetupComplete_SetupComplete_OnSubmit_Config = PluginConfig;

export type Pages_SetupComplete_SetupComplete_OnSubmit_GenerateConfigResponse = Awaited<ReturnType<IHomebridgePluginUi['request']>>;
