import type React from 'react';
import type { Control, UseFormGetValues, UseFormSetValue } from 'react-hook-form';
import type { z } from 'zod';

import type { platformConfig } from '../../../../../packages/homebridge-adt-pulse/src/lib/schema';
import type { Shared_PluginSettingOptions } from '../shared.d.ts';

/**
 * Pages - Settings General - Settings General.
 *
 * @since 1.0.0
 */
export type Pages_SettingsGeneral_SettingsGeneral_Props_Control = Control<z.input<typeof platformConfig>>;

export type Pages_SettingsGeneral_SettingsGeneral_Props_GetValues = UseFormGetValues<z.input<typeof platformConfig>>;

export type Pages_SettingsGeneral_SettingsGeneral_Props_SetValue = UseFormSetValue<z.input<typeof platformConfig>>;

export type Pages_SettingsGeneral_SettingsGeneral_Props = {
  control: Pages_SettingsGeneral_SettingsGeneral_Props_Control;
  getValues: Pages_SettingsGeneral_SettingsGeneral_Props_GetValues;
  setValue: Pages_SettingsGeneral_SettingsGeneral_Props_SetValue;
};

export type Pages_SettingsGeneral_SettingsGeneral_Returns = React.JSX.Element;

export type Pages_SettingsGeneral_SettingsGeneral_HasDeprecatedIgnoreSensorProblem = boolean;

export type Pages_SettingsGeneral_SettingsGeneral_OptionsCheckbox_Id = string;

export type Pages_SettingsGeneral_SettingsGeneral_OptionsCheckbox_Label = string;

export type Pages_SettingsGeneral_SettingsGeneral_OptionsCheckbox_Value = Shared_PluginSettingOptions;

export type Pages_SettingsGeneral_SettingsGeneral_OptionsCheckbox = {
  id: Pages_SettingsGeneral_SettingsGeneral_OptionsCheckbox_Id;
  label: Pages_SettingsGeneral_SettingsGeneral_OptionsCheckbox_Label;
  value: Pages_SettingsGeneral_SettingsGeneral_OptionsCheckbox_Value;
};

export type Pages_SettingsGeneral_SettingsGeneral_OptionsCheckboxes = Pages_SettingsGeneral_SettingsGeneral_OptionsCheckbox[];

export type Pages_SettingsGeneral_SettingsGeneral_HandleOptionsChange = (checked: Pages_SettingsGeneral_SettingsGeneral_HandleOptionsChange_Checked, value: Pages_SettingsGeneral_SettingsGeneral_HandleOptionsChange_Value) => Pages_SettingsGeneral_SettingsGeneral_HandleOptionsChange_Returns;

/**
 * Pages - Settings General - Settings General - Handle Options Change.
 *
 * @since 1.0.0
 */
export type Pages_SettingsGeneral_SettingsGeneral_HandleOptionsChange_Checked = boolean;

export type Pages_SettingsGeneral_SettingsGeneral_HandleOptionsChange_Value = Shared_PluginSettingOptions;

export type Pages_SettingsGeneral_SettingsGeneral_HandleOptionsChange_Returns = void;

export type Pages_SettingsGeneral_SettingsGeneral_HandleOptionsChange_PreviousValues = Shared_PluginSettingOptions[];

export type Pages_SettingsGeneral_SettingsGeneral_HandleOptionsChange_UpdatedValues = Shared_PluginSettingOptions[];
