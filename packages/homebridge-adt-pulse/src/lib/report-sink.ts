import axios from 'axios';

import {
  LIB_REGEX_PATTERN_CHARACTER_CONTROL,
  LIB_REGEX_PATTERN_CHARACTER_EDGE_HYPHENS,
  LIB_REGEX_PATTERN_CHARACTER_NON_ALPHANUMERIC,
} from './regex.js';

import type {
  Lib_ReportSink_DetectReportSink,
  Lib_ReportSink_Runner_Constructor_Url,
  Lib_ReportSink_Runner_GetUrl_Returns,
  Lib_ReportSink_Runner_ReportSink,
  Lib_ReportSink_Runner_SanitizeRequestError_Code,
  Lib_ReportSink_Runner_SanitizeRequestError_Error,
  Lib_ReportSink_Runner_SanitizeRequestError_Label,
  Lib_ReportSink_Runner_SanitizeRequestError_Returns,
  Lib_ReportSink_Runner_SanitizeRequestError_Status,
  Lib_ReportSink_Runner_Send_Body,
  Lib_ReportSink_Runner_Send_Filename,
  Lib_ReportSink_Runner_Send_FilenameBase,
  Lib_ReportSink_Runner_Send_FilenameSlug,
  Lib_ReportSink_Runner_Send_Payload,
  Lib_ReportSink_Runner_Send_ReportResponse,
  Lib_ReportSink_Runner_Send_ReportStatus,
  Lib_ReportSink_Runner_Send_Returns,
  Lib_ReportSink_Runner_Send_SanitizedTitle,
  Lib_ReportSink_Runner_Send_SessionData,
  Lib_ReportSink_Runner_Send_SessionResponse,
  Lib_ReportSink_Runner_Send_Title,
  Lib_ReportSink_Runner_Send_Token,
  Lib_ReportSink_Runner_Url,
} from '../types/lib/report-sink.d.ts';

/**
 * Lib - Report Sink.
 *
 * Delivers detection reports through the ntfy service the plugin author reads.
 * It owns the endpoint and both HTTP calls, so the detector never sees them.
 *
 * @since 3.5.11
 */
export class Runner implements Lib_ReportSink_Runner_ReportSink {
  /**
   * Ntfy Report Sink - Url.
   *
   * Stores the ntfy topic endpoint that receives detection reports, so the
   * session request and the report itself always target the same topic.
   *
   * @private
   *
   * @since 3.5.11
   */
  readonly #url: Lib_ReportSink_Runner_Url;

  /**
   * Lib - Report Sink - Constructor.
   *
   * Keeps the ntfy topic endpoint for later sends. Callers normally use the
   * default endpoint, while tests can point the sink at a fake address.
   *
   * @param {Lib_ReportSink_Runner_Constructor_Url} url - Url.
   *
   * @since 3.5.11
   */
  public constructor(url: Lib_ReportSink_Runner_Constructor_Url = 'https://mhqkf8mfu6ljqtywrdac.ntfy.liang.casa') {
    this.#url = url;

    return;
  }

  /**
   * Lib - Report Sink - Get URL.
   *
   * Provides the endpoint where detection reports for unknown devices and
   * statuses are sent so the plugin author can add support for them.
   *
   * @returns {Lib_ReportSink_Runner_GetUrl_Returns}
   *
   * @since 3.5.11
   */
  public getUrl(): Lib_ReportSink_Runner_GetUrl_Returns {
    return this.#url;
  }

  /**
   * Lib - Report Sink - Sanitize Request Error.
   *
   * Converts an Axios or network failure into a plain Error containing only
   * the HTTP status or network error code so Bearer tokens, report payloads,
   * and server response bodies never leak into logs.
   *
   * @param {Lib_ReportSink_Runner_SanitizeRequestError_Label} label - Label.
   * @param {Lib_ReportSink_Runner_SanitizeRequestError_Error} error - Error.
   *
   * @private
   *
   * @returns {Lib_ReportSink_Runner_SanitizeRequestError_Returns}
   *
   * @since 3.5.23
   */
  private sanitizeRequestError(label: Lib_ReportSink_Runner_SanitizeRequestError_Label, error: Lib_ReportSink_Runner_SanitizeRequestError_Error): Lib_ReportSink_Runner_SanitizeRequestError_Returns {
    let status: Lib_ReportSink_Runner_SanitizeRequestError_Status = undefined;

    if (
      axios.isAxiosError(error) === true
      && error.response !== undefined
      && typeof error.response.status === 'number'
    ) {
      status = error.response.status;
    }

    if (status !== undefined) {
      return new Error(`${label} failed with HTTP ${status}`);
    }

    let code: Lib_ReportSink_Runner_SanitizeRequestError_Code = undefined;

    if (
      axios.isAxiosError(error) === true
      && typeof error.code === 'string'
      && error.code.trim() !== ''
    ) {
      code = error.code.trim();
    }

    if (code !== undefined) {
      return new Error(`${label} failed (${code})`);
    }

    return new Error(`${label} failed`);
  }

  /**
   * Lib - Report Sink - Send.
   *
   * Gets a one-use session token from the report endpoint, then sends the
   * report with it, so posts that skip the token never reach the author.
   *
   * @param {Lib_ReportSink_Runner_Send_Title} title - Title.
   * @param {Lib_ReportSink_Runner_Send_Body}  body  - Body.
   *
   * @returns {Lib_ReportSink_Runner_Send_Returns}
   *
   * @since 3.5.11
   */
  public async send(title: Lib_ReportSink_Runner_Send_Title, body: Lib_ReportSink_Runner_Send_Body): Lib_ReportSink_Runner_Send_Returns {
    if (body.trim().length === 0) {
      throw new Error('Detect report attachment payload is empty');
    }

    const sanitizedTitle: Lib_ReportSink_Runner_Send_SanitizedTitle = title.replace(new RegExp(LIB_REGEX_PATTERN_CHARACTER_CONTROL, 'gu'), '').trim();
    const filenameSlug: Lib_ReportSink_Runner_Send_FilenameSlug = sanitizedTitle
      .toLowerCase()
      .replace(new RegExp(LIB_REGEX_PATTERN_CHARACTER_NON_ALPHANUMERIC, 'g'), '-')
      .replace(new RegExp(LIB_REGEX_PATTERN_CHARACTER_EDGE_HYPHENS, 'g'), '')
      .slice(0, 64)
      .replace(new RegExp(LIB_REGEX_PATTERN_CHARACTER_EDGE_HYPHENS, 'g'), '');
    const filenameBase: Lib_ReportSink_Runner_Send_FilenameBase = (filenameSlug !== '') ? filenameSlug : 'adt-pulse-report';
    const filename: Lib_ReportSink_Runner_Send_Filename = `${filenameBase}.json`;
    const payload: Lib_ReportSink_Runner_Send_Payload = {
      attachment: body,
      filename,
    };

    if (sanitizedTitle !== '') {
      payload.title = sanitizedTitle;
    }

    // Both requests stay on IPv4, because a session token only works from the address that asked for it.
    let sessionResponse: Lib_ReportSink_Runner_Send_SessionResponse = undefined;

    try {
      sessionResponse = await axios.post(
        `${this.#url}/session`,
        '',
        {
          family: 4,
          headers: {
            'User-Agent': 'homebridge-adt-pulse',
          },
          timeout: 10000,
        },
      );
    } catch (error) {
      throw this.sanitizeRequestError('Detect session request', error);
    }

    const sessionData: Lib_ReportSink_Runner_Send_SessionData = (sessionResponse !== undefined) ? sessionResponse.data : undefined;
    const token: Lib_ReportSink_Runner_Send_Token = (sessionData !== undefined && sessionData !== null) ? sessionData['token'] : undefined;

    if (
      typeof token !== 'string'
      || token.trim() === ''
      || new RegExp(LIB_REGEX_PATTERN_CHARACTER_CONTROL, 'u').test(token) === true
    ) {
      throw new Error('Detect report session did not return a valid token');
    }

    let reportResponse: Lib_ReportSink_Runner_Send_ReportResponse = undefined;

    try {
      reportResponse = await axios.post(
        this.#url,
        JSON.stringify(payload),
        {
          family: 4,
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
            'User-Agent': 'homebridge-adt-pulse',
          },
          timeout: 10000,
        },
      );
    } catch (error) {
      throw this.sanitizeRequestError('Detect report request', error);
    }

    if (
      reportResponse === undefined
      || reportResponse.status < 200
      || reportResponse.status >= 300
    ) {
      const reportStatus: Lib_ReportSink_Runner_Send_ReportStatus = (reportResponse !== undefined) ? reportResponse.status : 'unknown';

      throw new Error(`Detect report request failed with HTTP ${reportStatus}`);
    }

    return;
  }
}

/**
 * Lib - Report Sink - Detect Report Sink.
 *
 * The one place the detector's report destination is constructed. Detectors
 * depend on the report sink contract, not on the ntfy implementation.
 *
 * @since 3.5.11
 */
export const detectReportSink: Lib_ReportSink_DetectReportSink = new Runner();
