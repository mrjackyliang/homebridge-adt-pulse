import type { IHomebridgePluginUi } from '@homebridge/plugin-ui-utils/dist/ui.interface';
import type React from 'react';

import type { Shared_CurrentView } from '../shared.d.ts';

/**
 * Pages - Settings Plugin - Settings Plugin.
 *
 * @since 1.0.0
 */
export type Pages_SettingsPlugin_SettingsPlugin_Props_Homebridge = IHomebridgePluginUi | undefined;

export type Pages_SettingsPlugin_SettingsPlugin_Props_SetView = React.Dispatch<React.SetStateAction<Shared_CurrentView>>;

export type Pages_SettingsPlugin_SettingsPlugin_Props = {
  homebridge: Pages_SettingsPlugin_SettingsPlugin_Props_Homebridge;
  setView: Pages_SettingsPlugin_SettingsPlugin_Props_SetView;
};

export type Pages_SettingsPlugin_SettingsPlugin_Returns = React.JSX.Element;

export type Pages_SettingsPlugin_SettingsPlugin_Information_Name = string;

export type Pages_SettingsPlugin_SettingsPlugin_Information_Version = string;

export type Pages_SettingsPlugin_SettingsPlugin_Information_Verified = boolean;

export type Pages_SettingsPlugin_SettingsPlugin_Information_InstanceName = string;

export type Pages_SettingsPlugin_SettingsPlugin_Information_InstanceId = string;

export type Pages_SettingsPlugin_SettingsPlugin_Information_HomebridgeVersion = string;

export type Pages_SettingsPlugin_SettingsPlugin_Information_NodeVersion = string;

export type Pages_SettingsPlugin_SettingsPlugin_Information_Platform = string;

export type Pages_SettingsPlugin_SettingsPlugin_Information_RunningOn = string;

export type Pages_SettingsPlugin_SettingsPlugin_Information = {
  name: Pages_SettingsPlugin_SettingsPlugin_Information_Name;
  version: Pages_SettingsPlugin_SettingsPlugin_Information_Version;
  verified: Pages_SettingsPlugin_SettingsPlugin_Information_Verified;
  instanceName: Pages_SettingsPlugin_SettingsPlugin_Information_InstanceName;
  instanceId: Pages_SettingsPlugin_SettingsPlugin_Information_InstanceId;
  homebridgeVersion: Pages_SettingsPlugin_SettingsPlugin_Information_HomebridgeVersion;
  nodeVersion: Pages_SettingsPlugin_SettingsPlugin_Information_NodeVersion;
  platform: Pages_SettingsPlugin_SettingsPlugin_Information_Platform;
  runningOn: Pages_SettingsPlugin_SettingsPlugin_Information_RunningOn;
};

export type Pages_SettingsPlugin_SettingsPlugin_InformationState = [Pages_SettingsPlugin_SettingsPlugin_Information, Pages_SettingsPlugin_SettingsPlugin_SetInformation];

export type Pages_SettingsPlugin_SettingsPlugin_SetInformation = React.Dispatch<React.SetStateAction<Pages_SettingsPlugin_SettingsPlugin_Information>>;

export type Pages_SettingsPlugin_SettingsPlugin_RunningNames = Record<string, string>;

export type Pages_SettingsPlugin_SettingsPlugin_Running = string[];
