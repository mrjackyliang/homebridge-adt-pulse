import type { IHomebridgePluginUi } from '@homebridge/plugin-ui-utils/dist/ui.interface';
import type React from 'react';

import type { Shared_CurrentView } from '../shared.d.ts';

/**
 * Pages - Settings Classic - Settings Classic.
 *
 * @since 1.0.0
 */
export type Pages_SettingsClassic_SettingsClassic_Props_Homebridge = IHomebridgePluginUi | undefined;

export type Pages_SettingsClassic_SettingsClassic_Props_SetView = React.Dispatch<React.SetStateAction<Shared_CurrentView>>;

export type Pages_SettingsClassic_SettingsClassic_Props = {
  homebridge: Pages_SettingsClassic_SettingsClassic_Props_Homebridge;
  setView: Pages_SettingsClassic_SettingsClassic_Props_SetView;
};

export type Pages_SettingsClassic_SettingsClassic_Returns = React.JSX.Element | null;

export type Pages_SettingsClassic_SettingsClassic_ReadyState = [Pages_SettingsClassic_SettingsClassic_Ready, Pages_SettingsClassic_SettingsClassic_SetReady];

export type Pages_SettingsClassic_SettingsClassic_Ready = boolean;

export type Pages_SettingsClassic_SettingsClassic_SetReady = React.Dispatch<React.SetStateAction<Pages_SettingsClassic_SettingsClassic_Ready>>;
