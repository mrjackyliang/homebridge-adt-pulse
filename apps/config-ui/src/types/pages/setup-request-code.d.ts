import type { IHomebridgePluginUi } from '@homebridge/plugin-ui-utils/dist/ui.interface';
import type React from 'react';
import type { UseFormReturn } from 'react-hook-form';
import type { z } from 'zod';

import type { configUiRequestCode } from '../../../../../packages/homebridge-adt-pulse/src/lib/schema';
import type { Shared_MfaDevice } from '../shared.d.ts';

/**
 * Pages - Setup Request Code - Setup Request Code.
 *
 * @since 1.0.0
 */
export type Pages_SetupRequestCode_SetupRequestCode_Props_AvailableMethods = Shared_MfaDevice[];

export type Pages_SetupRequestCode_SetupRequestCode_Props_Homebridge = IHomebridgePluginUi | undefined;

export type Pages_SetupRequestCode_SetupRequestCode_Props_SetCurrentPage = React.Dispatch<React.SetStateAction<number>>;

export type Pages_SetupRequestCode_SetupRequestCode_Props_SetSelectedMethod = React.Dispatch<React.SetStateAction<string>>;

export type Pages_SetupRequestCode_SetupRequestCode_Props = {
  availableMethods: Pages_SetupRequestCode_SetupRequestCode_Props_AvailableMethods;
  homebridge: Pages_SetupRequestCode_SetupRequestCode_Props_Homebridge;
  setCurrentPage: Pages_SetupRequestCode_SetupRequestCode_Props_SetCurrentPage;
  setSelectedMethod: Pages_SetupRequestCode_SetupRequestCode_Props_SetSelectedMethod;
};

export type Pages_SetupRequestCode_SetupRequestCode_Returns = React.JSX.Element;

export type Pages_SetupRequestCode_SetupRequestCode_Form = UseFormReturn<z.infer<typeof configUiRequestCode>>;

export type Pages_SetupRequestCode_SetupRequestCode_Control = Pages_SetupRequestCode_SetupRequestCode_Form['control'];

export type Pages_SetupRequestCode_SetupRequestCode_FormState = Pages_SetupRequestCode_SetupRequestCode_Form['formState'];

export type Pages_SetupRequestCode_SetupRequestCode_HandleSubmit = Pages_SetupRequestCode_SetupRequestCode_Form['handleSubmit'];

export type Pages_SetupRequestCode_SetupRequestCode_OnFormSubmit = (values: Pages_SetupRequestCode_SetupRequestCode_OnFormSubmit_Values) => Pages_SetupRequestCode_SetupRequestCode_OnFormSubmit_Returns;

/**
 * Pages - Setup Request Code - Setup Request Code - On Form Submit.
 *
 * @since 1.0.0
 */
export type Pages_SetupRequestCode_SetupRequestCode_OnFormSubmit_Values_MethodId = string;

export type Pages_SetupRequestCode_SetupRequestCode_OnFormSubmit_Values = {
  methodId: Pages_SetupRequestCode_SetupRequestCode_OnFormSubmit_Values_MethodId;
};

export type Pages_SetupRequestCode_SetupRequestCode_OnFormSubmit_Returns = Promise<void>;

export type Pages_SetupRequestCode_SetupRequestCode_OnFormSubmit_RequestCodeResponse = Awaited<ReturnType<IHomebridgePluginUi['request']>>;

export type Pages_SetupRequestCode_SetupRequestCode_OnFormSubmit_SelectedMethod = Shared_MfaDevice | undefined;
