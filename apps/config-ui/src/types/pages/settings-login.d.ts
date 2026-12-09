import type React from 'react';
import type {
  Control,
  ControllerFieldState,
  ControllerRenderProps,
  UseFormGetValues,
} from 'react-hook-form';
import type { z } from 'zod';

import type { platformConfig } from '../../../../../packages/homebridge-adt-pulse/src/lib/schema';

/**
 * Pages - Settings Login - Settings Login.
 *
 * @since 1.0.0
 */
export type Pages_SettingsLogin_SettingsLogin_Props_Control = Control<z.input<typeof platformConfig>>;

export type Pages_SettingsLogin_SettingsLogin_Props_GetValues = UseFormGetValues<z.input<typeof platformConfig>>;

export type Pages_SettingsLogin_SettingsLogin_Props = {
  control: Pages_SettingsLogin_SettingsLogin_Props_Control;
  getValues: Pages_SettingsLogin_SettingsLogin_Props_GetValues;
};

export type Pages_SettingsLogin_SettingsLogin_Returns = React.JSX.Element;

export type Pages_SettingsLogin_SettingsLogin_RenderSubdomain_Field = ControllerRenderProps<z.input<typeof platformConfig>, 'subdomain'>;

export type Pages_SettingsLogin_SettingsLogin_RenderSubdomain_FieldState = ControllerFieldState;

export type Pages_SettingsLogin_SettingsLogin_RenderUsername_Field = ControllerRenderProps<z.input<typeof platformConfig>, 'username'>;

export type Pages_SettingsLogin_SettingsLogin_RenderUsername_FieldState = ControllerFieldState;

export type Pages_SettingsLogin_SettingsLogin_RenderPassword_Field = ControllerRenderProps<z.input<typeof platformConfig>, 'password'>;

export type Pages_SettingsLogin_SettingsLogin_RenderPassword_FieldState = ControllerFieldState;
