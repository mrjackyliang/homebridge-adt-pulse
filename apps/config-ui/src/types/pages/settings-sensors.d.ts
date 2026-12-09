import type React from 'react';
import type { Control, UseFieldArrayReturn } from 'react-hook-form';
import type { z } from 'zod';

import type { platformConfig } from '../../../../../packages/homebridge-adt-pulse/src/lib/schema';

/**
 * Pages - Settings Sensors - Settings Sensors.
 *
 * @since 1.0.0
 */
export type Pages_SettingsSensors_SettingsSensors_Props_Control = Control<z.input<typeof platformConfig>>;

export type Pages_SettingsSensors_SettingsSensors_Props = {
  control: Pages_SettingsSensors_SettingsSensors_Props_Control;
};

export type Pages_SettingsSensors_SettingsSensors_Returns = React.JSX.Element;

export type Pages_SettingsSensors_SettingsSensors_FieldArray = UseFieldArrayReturn<z.input<typeof platformConfig>, 'sensors'>;

export type Pages_SettingsSensors_SettingsSensors_Sensors = Pages_SettingsSensors_SettingsSensors_FieldArray['fields'];

export type Pages_SettingsSensors_SettingsSensors_Append = Pages_SettingsSensors_SettingsSensors_FieldArray['append'];

export type Pages_SettingsSensors_SettingsSensors_Remove = Pages_SettingsSensors_SettingsSensors_FieldArray['remove'];

export type Pages_SettingsSensors_SettingsSensors_Watch = NonNullable<z.input<typeof platformConfig>['sensors']>;

export type Pages_SettingsSensors_SettingsSensors_OpenSensorState = [Pages_SettingsSensors_SettingsSensors_OpenSensor, Pages_SettingsSensors_SettingsSensors_SetOpenSensor];

export type Pages_SettingsSensors_SettingsSensors_OpenSensor = string | null;

export type Pages_SettingsSensors_SettingsSensors_SetOpenSensor = React.Dispatch<React.SetStateAction<Pages_SettingsSensors_SettingsSensors_OpenSensor>>;

export type Pages_SettingsSensors_SettingsSensors_GetSensorHeader = (index: Pages_SettingsSensors_SettingsSensors_GetSensorHeader_Index) => Pages_SettingsSensors_SettingsSensors_GetSensorHeader_Returns;

/**
 * Pages - Settings Sensors - Settings Sensors - Get Sensor Header.
 *
 * @since 1.0.0
 */
export type Pages_SettingsSensors_SettingsSensors_GetSensorHeader_Index = number;

export type Pages_SettingsSensors_SettingsSensors_GetSensorHeader_Returns_Name = string | null;

export type Pages_SettingsSensors_SettingsSensors_GetSensorHeader_Returns_AdtName = string | null;

export type Pages_SettingsSensors_SettingsSensors_GetSensorHeader_Returns = {
  name: Pages_SettingsSensors_SettingsSensors_GetSensorHeader_Returns_Name;
  adtName: Pages_SettingsSensors_SettingsSensors_GetSensorHeader_Returns_AdtName;
};

export type Pages_SettingsSensors_SettingsSensors_GetSensorHeader_Sensor = NonNullable<z.input<typeof platformConfig>['sensors']>[number] | undefined;

export type Pages_SettingsSensors_SettingsSensors_GetSensorHeader_SensorName = NonNullable<Pages_SettingsSensors_SettingsSensors_GetSensorHeader_Sensor>['name'];

export type Pages_SettingsSensors_SettingsSensors_GetSensorHeader_SensorAdtName = NonNullable<Pages_SettingsSensors_SettingsSensors_GetSensorHeader_Sensor>['adtName'];
