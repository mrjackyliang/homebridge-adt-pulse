import type { AxiosResponse } from 'axios';

import type { Shared_ReportSink } from '../shared.d.ts';

/**
 * Lib - Report Sink.
 *
 * @since 3.5.11
 */
export type Lib_ReportSink_DetectReportSink = Shared_ReportSink;

/**
 * Lib - Report Sink.
 *
 * @since 3.5.11
 */
export type Lib_ReportSink_Runner_ReportSink = Shared_ReportSink;

export type Lib_ReportSink_Runner_Url = `https://${string}`;

/**
 * Lib - Report Sink - Constructor.
 *
 * @since 3.5.11
 */
export type Lib_ReportSink_Runner_Constructor_Url = `https://${string}`;

/**
 * Lib - Report Sink - Get URL.
 *
 * @since 3.5.11
 */
export type Lib_ReportSink_Runner_GetUrl_Returns = `https://${string}`;

/**
 * Lib - Report Sink - Sanitize Request Error.
 *
 * @since 3.5.23
 */
export type Lib_ReportSink_Runner_SanitizeRequestError_Label = string;

export type Lib_ReportSink_Runner_SanitizeRequestError_Error = unknown;

export type Lib_ReportSink_Runner_SanitizeRequestError_Returns = Error;

export type Lib_ReportSink_Runner_SanitizeRequestError_Status = number | undefined;

export type Lib_ReportSink_Runner_SanitizeRequestError_Code = string | undefined;

/**
 * Lib - Report Sink - Send.
 *
 * @since 3.5.11
 */
export type Lib_ReportSink_Runner_Send_Title = string;

export type Lib_ReportSink_Runner_Send_Body = string;

export type Lib_ReportSink_Runner_Send_Returns = Promise<void>;

export type Lib_ReportSink_Runner_Send_SanitizedTitle = string;

export type Lib_ReportSink_Runner_Send_FilenameSlug = string;

export type Lib_ReportSink_Runner_Send_FilenameBase = string;

export type Lib_ReportSink_Runner_Send_Filename = string;

export type Lib_ReportSink_Runner_Send_Payload_Attachment = string;

export type Lib_ReportSink_Runner_Send_Payload_Filename = string;

export type Lib_ReportSink_Runner_Send_Payload_Title = string;

export type Lib_ReportSink_Runner_Send_Payload = {
  attachment: Lib_ReportSink_Runner_Send_Payload_Attachment;
  filename: Lib_ReportSink_Runner_Send_Payload_Filename;
  title?: Lib_ReportSink_Runner_Send_Payload_Title;
};

export type Lib_ReportSink_Runner_Send_SessionResponse = AxiosResponse | undefined;

export type Lib_ReportSink_Runner_Send_SessionDataToken = unknown;

export type Lib_ReportSink_Runner_Send_SessionData = {
  token?: Lib_ReportSink_Runner_Send_SessionDataToken;
} | null | undefined;

export type Lib_ReportSink_Runner_Send_Token = unknown;

export type Lib_ReportSink_Runner_Send_ReportResponse = AxiosResponse | undefined;

export type Lib_ReportSink_Runner_Send_ReportStatus = number | 'unknown';
