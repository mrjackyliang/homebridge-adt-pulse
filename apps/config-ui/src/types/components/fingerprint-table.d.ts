import type React from 'react';

/**
 * Components - Fingerprint Table - Fingerprint Table.
 *
 * @since 1.0.0
 */
export type Components_FingerprintTable_FingerprintTable_Props_Fingerprint = string;

export type Components_FingerprintTable_FingerprintTable_Props = {
  fingerprint: Components_FingerprintTable_FingerprintTable_Props_Fingerprint;
};

export type Components_FingerprintTable_FingerprintTable_Returns = React.JSX.Element;

export type Components_FingerprintTable_FingerprintTable_ParsedObjectState = [Components_FingerprintTable_FingerprintTable_ParsedObject, Components_FingerprintTable_FingerprintTable_SetParsedObject];

export type Components_FingerprintTable_FingerprintTable_ParsedObject = object;

export type Components_FingerprintTable_FingerprintTable_SetParsedObject = React.Dispatch<React.SetStateAction<Components_FingerprintTable_FingerprintTable_ParsedObject>>;

export type Components_FingerprintTable_FingerprintTable_StatusState = [Components_FingerprintTable_FingerprintTable_Status, Components_FingerprintTable_FingerprintTable_SetStatus];

export type Components_FingerprintTable_FingerprintTable_Status = 'failed' | 'loading' | 'success';

export type Components_FingerprintTable_FingerprintTable_SetStatus = React.Dispatch<React.SetStateAction<Components_FingerprintTable_FingerprintTable_Status>>;

export type Components_FingerprintTable_FingerprintTable_RenderTableProperty = (property: Components_FingerprintTable_FingerprintTable_RenderTableProperty_Property) => Components_FingerprintTable_FingerprintTable_RenderTableProperty_Returns;

export type Components_FingerprintTable_FingerprintTable_RenderTableValue = (property: Components_FingerprintTable_FingerprintTable_RenderTableValue_Property, value: Components_FingerprintTable_FingerprintTable_RenderTableValue_Value) => Components_FingerprintTable_FingerprintTable_RenderTableValue_Returns;

export type Components_FingerprintTable_FingerprintTable_RenderTable = (data: Components_FingerprintTable_FingerprintTable_RenderTable_Data) => Components_FingerprintTable_FingerprintTable_RenderTable_Returns;

/**
 * Components - Fingerprint Table - Fingerprint Table - Render Table.
 *
 * @since 1.0.0
 */
export type Components_FingerprintTable_FingerprintTable_RenderTable_Data = object;

export type Components_FingerprintTable_FingerprintTable_RenderTable_Returns = React.ReactNode;

/**
 * Components - Fingerprint Table - Fingerprint Table - Render Table Property.
 *
 * @since 1.0.0
 */
export type Components_FingerprintTable_FingerprintTable_RenderTableProperty_Property = string;

export type Components_FingerprintTable_FingerprintTable_RenderTableProperty_Returns = string;

export type Components_FingerprintTable_FingerprintTable_RenderTableProperty_Properties = Record<string, string>;

/**
 * Components - Fingerprint Table - Fingerprint Table - Render Table Value.
 *
 * @since 1.0.0
 */
export type Components_FingerprintTable_FingerprintTable_RenderTableValue_Property = string;

export type Components_FingerprintTable_FingerprintTable_RenderTableValue_Value = unknown;

export type Components_FingerprintTable_FingerprintTable_RenderTableValue_Returns = React.ReactNode;

export type Components_FingerprintTable_FingerprintTable_RenderTableValue_Items = string[];
