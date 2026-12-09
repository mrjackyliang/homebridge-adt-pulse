import type React from 'react';

/**
 * Shared - Current View.
 *
 * @since 1.0.0
 */
export type Shared_CurrentView = 'settings' | 'settings-classic' | 'setup' | undefined;

/**
 * Shared - MFA Device.
 *
 * @since 1.0.0
 */
export type Shared_MfaDevice_Id = string;

export type Shared_MfaDevice_Type = 'EMAIL' | 'SMS';

export type Shared_MfaDevice_Label = string;

export type Shared_MfaDevice = {
  id: Shared_MfaDevice_Id;
  type: Shared_MfaDevice_Type;
  label: Shared_MfaDevice_Label;
};

/**
 * Shared - Plugin Setting Options.
 *
 * @since 1.0.0
 */
export type Shared_PluginSettingOptions =
  'disableAlarmRingingSwitch'
  | 'ignoreSensorProblemStatus';

/**
 * Shared - Styles.
 *
 * @since 1.0.0
 */
export type Shared_Styles = Record<string, React.CSSProperties>;
