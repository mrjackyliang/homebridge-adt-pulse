import type { IHomebridgePluginUi } from '@homebridge/plugin-ui-utils/dist/ui.interface';
import type React from 'react';
import type { UseFormReturn } from 'react-hook-form';
import type { z } from 'zod';

import type { configUiLogin, configUiLoginResponse } from '../../../../../packages/homebridge-adt-pulse/src/lib/schema';
import type { Shared_MfaDevice } from '../shared.d.ts';

/**
 * Pages - Setup Login - Setup Login.
 *
 * @since 1.0.0
 */
export type Pages_SetupLogin_SetupLogin_Props_Homebridge = IHomebridgePluginUi | undefined;

export type Pages_SetupLogin_SetupLogin_Props_SetAvailableMethods = React.Dispatch<React.SetStateAction<Shared_MfaDevice[]>>;

export type Pages_SetupLogin_SetupLogin_Props_SetCurrentPage = React.Dispatch<React.SetStateAction<number>>;

export type Pages_SetupLogin_SetupLogin_Props = {
  homebridge: Pages_SetupLogin_SetupLogin_Props_Homebridge;
  setAvailableMethods: Pages_SetupLogin_SetupLogin_Props_SetAvailableMethods;
  setCurrentPage: Pages_SetupLogin_SetupLogin_Props_SetCurrentPage;
};

export type Pages_SetupLogin_SetupLogin_Returns = React.JSX.Element;

export type Pages_SetupLogin_SetupLogin_Form = UseFormReturn<z.infer<typeof configUiLogin>>;

export type Pages_SetupLogin_SetupLogin_Control = Pages_SetupLogin_SetupLogin_Form['control'];

export type Pages_SetupLogin_SetupLogin_FormState = Pages_SetupLogin_SetupLogin_Form['formState'];

export type Pages_SetupLogin_SetupLogin_HandleSubmit = Pages_SetupLogin_SetupLogin_Form['handleSubmit'];

export type Pages_SetupLogin_SetupLogin_OnFormSubmit = (values: Pages_SetupLogin_SetupLogin_OnFormSubmit_Values) => Pages_SetupLogin_SetupLogin_OnFormSubmit_Returns;

/**
 * Pages - Setup Login - Setup Login - On Form Submit.
 *
 * @since 1.0.0
 */
export type Pages_SetupLogin_SetupLogin_OnFormSubmit_Values_Password = string;

export type Pages_SetupLogin_SetupLogin_OnFormSubmit_Values_Subdomain = string;

export type Pages_SetupLogin_SetupLogin_OnFormSubmit_Values_Username = string;

export type Pages_SetupLogin_SetupLogin_OnFormSubmit_Values = {
  password: Pages_SetupLogin_SetupLogin_OnFormSubmit_Values_Password;
  subdomain: Pages_SetupLogin_SetupLogin_OnFormSubmit_Values_Subdomain;
  username: Pages_SetupLogin_SetupLogin_OnFormSubmit_Values_Username;
};

export type Pages_SetupLogin_SetupLogin_OnFormSubmit_Returns = Promise<void>;

export type Pages_SetupLogin_SetupLogin_OnFormSubmit_InitializeResponse = Awaited<ReturnType<IHomebridgePluginUi['request']>>;

export type Pages_SetupLogin_SetupLogin_OnFormSubmit_MethodsResponse = Awaited<ReturnType<IHomebridgePluginUi['request']>>;

export type Pages_SetupLogin_SetupLogin_OnFormSubmit_ParsedMethodsResponse = z.ZodSafeParseResult<z.infer<typeof configUiLoginResponse>>;
