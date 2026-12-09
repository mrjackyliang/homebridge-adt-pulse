import type { IHomebridgePluginUi, PluginConfig } from '@homebridge/plugin-ui-utils/dist/ui.interface';
import type React from 'react';
import type { UseFormReturn } from 'react-hook-form';
import type { z } from 'zod';

import type { platformConfig } from '../../../../../packages/homebridge-adt-pulse/src/lib/schema';
import type { Shared_CurrentView } from '../shared.d.ts';

/**
 * Pages - Settings - Settings.
 *
 * @since 1.0.0
 */
export type Pages_Settings_Settings_Props_Homebridge = IHomebridgePluginUi | undefined;

export type Pages_Settings_Settings_Props_SetView = React.Dispatch<React.SetStateAction<Shared_CurrentView>>;

export type Pages_Settings_Settings_Props = {
  homebridge: Pages_Settings_Settings_Props_Homebridge;
  setView: Pages_Settings_Settings_Props_SetView;
};

export type Pages_Settings_Settings_Returns = React.JSX.Element | null;

export type Pages_Settings_Settings_Form = UseFormReturn<z.input<typeof platformConfig>, unknown, z.output<typeof platformConfig>>;

export type Pages_Settings_Settings_Control = Pages_Settings_Settings_Form['control'];

export type Pages_Settings_Settings_GetValues = Pages_Settings_Settings_Form['getValues'];

export type Pages_Settings_Settings_Reset = Pages_Settings_Settings_Form['reset'];

export type Pages_Settings_Settings_SetValue = Pages_Settings_Settings_Form['setValue'];

export type Pages_Settings_Settings_Watch = Pages_Settings_Settings_Form['watch'];

export type Pages_Settings_Settings_ReadyState = [Pages_Settings_Settings_Ready, Pages_Settings_Settings_SetReady];

export type Pages_Settings_Settings_Ready = boolean;

export type Pages_Settings_Settings_SetReady = React.Dispatch<React.SetStateAction<Pages_Settings_Settings_Ready>>;

export type Pages_Settings_Settings_TabState = [Pages_Settings_Settings_Tab, Pages_Settings_Settings_SetTab];

export type Pages_Settings_Settings_Tab = 'general' | 'login' | 'fingerprint' | 'sensors' | 'plugin';

export type Pages_Settings_Settings_SetTab = React.Dispatch<React.SetStateAction<Pages_Settings_Settings_Tab>>;

export type Pages_Settings_Settings_FormChanges = z.input<typeof platformConfig>;

export type Pages_Settings_Settings_Configs = PluginConfig[];

export type Pages_Settings_Settings_Config = PluginConfig;

export type Pages_Settings_Settings_ParsedChanges = ReturnType<typeof platformConfig.safeParse>;
