import type { IHomebridgePluginUi } from '@homebridge/plugin-ui-utils/dist/ui.interface';
import type React from 'react';
import type { UseFormReturn } from 'react-hook-form';
import type { z } from 'zod';

import type { configUiValidateCode } from '../../../../../packages/homebridge-adt-pulse/src/lib/schema';

/**
 * Pages - Setup Validate - Setup Validate.
 *
 * @since 1.0.0
 */
export type Pages_SetupValidate_SetupValidate_Props_Homebridge = IHomebridgePluginUi | undefined;

export type Pages_SetupValidate_SetupValidate_Props_SelectedMethod = string;

export type Pages_SetupValidate_SetupValidate_Props_SetCurrentPage = React.Dispatch<React.SetStateAction<number>>;

export type Pages_SetupValidate_SetupValidate_Props = {
  homebridge: Pages_SetupValidate_SetupValidate_Props_Homebridge;
  selectedMethod: Pages_SetupValidate_SetupValidate_Props_SelectedMethod;
  setCurrentPage: Pages_SetupValidate_SetupValidate_Props_SetCurrentPage;
};

export type Pages_SetupValidate_SetupValidate_Returns = React.JSX.Element;

export type Pages_SetupValidate_SetupValidate_Form = UseFormReturn<z.infer<typeof configUiValidateCode>>;

export type Pages_SetupValidate_SetupValidate_Control = Pages_SetupValidate_SetupValidate_Form['control'];

export type Pages_SetupValidate_SetupValidate_FormState = Pages_SetupValidate_SetupValidate_Form['formState'];

export type Pages_SetupValidate_SetupValidate_HandleSubmit = Pages_SetupValidate_SetupValidate_Form['handleSubmit'];

export type Pages_SetupValidate_SetupValidate_OnFormSubmit = (values: Pages_SetupValidate_SetupValidate_OnFormSubmit_Values) => Pages_SetupValidate_SetupValidate_OnFormSubmit_Returns;

/**
 * Pages - Setup Validate - Setup Validate - On Form Submit.
 *
 * @since 1.0.0
 */
export type Pages_SetupValidate_SetupValidate_OnFormSubmit_Values_OtpCode = string;

export type Pages_SetupValidate_SetupValidate_OnFormSubmit_Values = {
  otpCode: Pages_SetupValidate_SetupValidate_OnFormSubmit_Values_OtpCode;
};

export type Pages_SetupValidate_SetupValidate_OnFormSubmit_Returns = Promise<void>;

export type Pages_SetupValidate_SetupValidate_OnFormSubmit_ValidateResponse = Awaited<ReturnType<IHomebridgePluginUi['request']>>;
