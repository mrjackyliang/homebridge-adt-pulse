import axios from 'axios';
import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { detectReportSink, Runner as NtfyReportSink } from '../../lib/report-sink.js';

afterEach(() => {
  vi.unstubAllGlobals();
});

// The endpoint probe: a plain GET that refuses redirects and gives up after 10 seconds.
async function probeDetectReportEndpoint() {
  return fetch(new NtfyReportSink().getUrl(), {
    method: 'GET',
    redirect: 'error',
    signal: AbortSignal.timeout(10000),
  });
}

describe('ntfy report sink', () => {
  it('probes the detect report endpoint with a plain GET and accepts an OK answer', async () => {
    const fetchMock = vi.fn<typeof fetch>(async () => new Response('', { status: 200 }));

    vi.stubGlobal('fetch', fetchMock);

    const response = await probeDetectReportEndpoint();

    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock).toHaveBeenCalledWith('https://mhqkf8mfu6ljqtywrdac.ntfy.liang.casa', {
      method: 'GET',
      redirect: 'error',
      signal: expect.any(AbortSignal),
    });

    const init = fetchMock.mock.calls[0]?.[1];

    expect(init?.headers).toBeUndefined();
    expect(init?.body).toBeUndefined();
    expect(response.ok).toBe(true);
  });

  it('reports the detect report endpoint as unavailable on a non-OK answer', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 503 })));

    const response = await probeDetectReportEndpoint();

    expect(response.ok).toBe(false);
  });

  it('fails the detect report endpoint probe when the request errors', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => {
      throw new TypeError('fetch failed');
    }));

    await expect(probeDetectReportEndpoint()).rejects.toThrow('fetch failed');
  });

  it('builds the detector sink from the ntfy implementation', () => {
    expect(detectReportSink).toBeInstanceOf(NtfyReportSink);
    expect(new NtfyReportSink().getUrl()).toBe('https://mhqkf8mfu6ljqtywrdac.ntfy.liang.casa');
  });

  it('gets a session token before sending an attachment-only JSON detect report', async () => {
    const sink = new NtfyReportSink('https://reports.example.com');
    const axiosPost = vi.spyOn(axios, 'post');

    axiosPost.mockResolvedValueOnce({ data: { status: 'success', token: 'session-token', expires_in: 300 } });
    axiosPost.mockResolvedValueOnce({ status: 200 });

    await expect(sink.send('Detected a new portal version (v1.0.0)', '{"version":"99.0.0-1"}')).resolves.toBeUndefined();

    expect(axiosPost).toHaveBeenCalledTimes(2);
    expect(axiosPost).toHaveBeenNthCalledWith(
      1,
      'https://reports.example.com/session',
      '',
      {
        family: 4,
        headers: {
          'User-Agent': 'homebridge-adt-pulse',
        },
        timeout: 10000,
      },
    );

    const reportCall = axiosPost.mock.calls[1];

    expect(reportCall?.[0]).toBe('https://reports.example.com');
    expect(reportCall?.[2]).toEqual({
      family: 4,
      headers: {
        'Authorization': 'Bearer session-token',
        'Content-Type': 'application/json',
        'User-Agent': 'homebridge-adt-pulse',
      },
      timeout: 10000,
    });
    expect((reportCall?.[2] as { headers?: Record<string, string> })?.headers).not.toHaveProperty('X-Title');

    const parsedPayload = JSON.parse(String(reportCall?.[1])) as Record<string, unknown>;

    expect(parsedPayload).toEqual({
      attachment: '{"version":"99.0.0-1"}',
      filename: 'detected-a-new-portal-version-v1-0-0.json',
      title: 'Detected a new portal version (v1.0.0)',
    });
    expect(parsedPayload).not.toHaveProperty('body');

    axiosPost.mockRestore();
  });

  it('sanitizes control characters from title and filename and omits blank titles', async () => {
    const sink = new NtfyReportSink('https://reports.example.com');
    const axiosPost = vi.spyOn(axios, 'post');

    axiosPost
      .mockResolvedValueOnce({ data: { status: 'success', token: 'token-1' } })
      .mockResolvedValueOnce({ status: 200 })
      .mockResolvedValueOnce({ data: { status: 'success', token: 'token-2' } })
      .mockResolvedValueOnce({ status: 200 });

    await sink.send('  Detected\u0000\r\nnew\u007f\u009fpanel  ', '{"panel":"test"}');

    const firstPayload = JSON.parse(String(axiosPost.mock.calls[1]?.[1])) as Record<string, unknown>;

    expect(firstPayload).toEqual({
      attachment: '{"panel":"test"}',
      filename: 'detectednewpanel.json',
      title: 'Detectednewpanel',
    });

    await sink.send(' \u0000\r\n\t\u007f ', '{"panel":"blank-title"}');

    const secondPayload = JSON.parse(String(axiosPost.mock.calls[3]?.[1])) as Record<string, unknown>;

    expect(secondPayload).toEqual({
      attachment: '{"panel":"blank-title"}',
      filename: 'adt-pulse-report.json',
    });
    expect(secondPayload).not.toHaveProperty('title');
    expect(secondPayload).not.toHaveProperty('body');

    axiosPost.mockRestore();
  });

  it('trims trailing hyphens after slicing long titles to 64 characters', async () => {
    const sink = new NtfyReportSink('https://reports.example.com');
    const axiosPost = vi.spyOn(axios, 'post');

    axiosPost
      .mockResolvedValueOnce({ data: { status: 'success', token: 'token-long' } })
      .mockResolvedValueOnce({ status: 200 });

    const longTitle = `${'a'.repeat(63)} trailing`;

    await sink.send(longTitle, '{"long":true}');

    const payload = JSON.parse(String(axiosPost.mock.calls[1]?.[1])) as Record<string, unknown>;

    expect(payload['filename']).toBe(`${'a'.repeat(63)}.json`);
    expect(String(payload['filename']).endsWith('-.json')).toBe(false);

    axiosPost.mockRestore();
  });

  it('rejects an empty or whitespace-only attachment payload without requesting a session token', async () => {
    const sink = new NtfyReportSink('https://reports.example.com');
    const axiosPost = vi.spyOn(axios, 'post');

    await expect(sink.send('Detected a new portal version (v1.0.0)', '   \n\t  ')).rejects.toThrow('Detect report attachment payload is empty');

    expect(axiosPost).not.toHaveBeenCalled();

    axiosPost.mockRestore();
  });

  it('sanitizes AxiosError details on HTTP 422 and session failures without leaking tokens or payloads', async () => {
    const sink = new NtfyReportSink('https://reports.example.com');
    const axiosPost = vi.spyOn(axios, 'post');

    const reportAxiosError = Object.assign(new Error('Request failed with status code 422'), {
      config: {
        data: '{"attachment":"{\\"rawHtml\\":\\"<html>secret-html</html>\\"}"}',
        headers: {
          Authorization: 'Bearer secret-token-123',
        },
      },
      isAxiosError: true,
      response: {
        data: { error: 'server-internal-secret' },
        status: 422,
      },
    });
    const sessionAxiosError = Object.assign(new Error('Request failed with status code 429'), {
      config: {
        headers: {
          Authorization: 'Bearer never-leak',
        },
      },
      isAxiosError: true,
      response: {
        data: { detail: 'session-internal-secret' },
        status: 429,
      },
    });

    axiosPost
      .mockResolvedValueOnce({ data: { status: 'success', token: 'secret-token-123' } })
      .mockRejectedValueOnce(reportAxiosError)
      .mockResolvedValueOnce({ data: { status: 'success', token: 'token-422-status' } })
      .mockResolvedValueOnce({ status: 422 })
      .mockRejectedValueOnce(sessionAxiosError);

    let caughtReportError: unknown;

    try {
      await sink.send('Detected a new portal version (v1.0.0)', '{"rawHtml":"<html>secret-html</html>"}');
    } catch (error) {
      caughtReportError = error;
    }

    expect(caughtReportError).toBeInstanceOf(Error);
    expect((caughtReportError as Error).message).toBe('Detect report request failed with HTTP 422');

    const serializedReportError = JSON.stringify({
      keys: Object.keys(caughtReportError as object),
      message: (caughtReportError as Error).message,
      props: caughtReportError,
    });

    expect(serializedReportError).not.toContain('secret-token-123');
    expect(serializedReportError).not.toContain('rawHtml');
    expect(serializedReportError).not.toContain('secret-html');
    expect(serializedReportError).not.toContain('server-internal-secret');

    await expect(sink.send('Detected a new portal version (v1.0.0)', '{"version":"99.0.0-1"}')).rejects.toThrow('Detect report request failed with HTTP 422');

    let caughtSessionError: unknown;

    try {
      await sink.send('Detected a new portal version (v1.0.0)', '{"version":"99.0.0-1"}');
    } catch (error) {
      caughtSessionError = error;
    }

    expect(caughtSessionError).toBeInstanceOf(Error);
    expect((caughtSessionError as Error).message).toBe('Detect session request failed with HTTP 429');
    expect(JSON.stringify(caughtSessionError)).not.toContain('session-internal-secret');

    axiosPost.mockRestore();
  });

  it.each([
    '   ',
    'token\r\ninjected',
    'token\u0000null',
  ])('rejects invalid session token %j without sending the report', async (invalidToken) => {
    const sink = new NtfyReportSink('https://reports.example.com');
    const axiosPost = vi.spyOn(axios, 'post');

    axiosPost.mockResolvedValueOnce({ data: { status: 'success', token: invalidToken } });

    await expect(sink.send('Detected a new portal version (v1.0.0)', '{}')).rejects.toThrow('Detect report session did not return a valid token');

    expect(axiosPost).toHaveBeenCalledOnce();

    axiosPost.mockRestore();
  });

  it('does not send a detect report without a session token', async () => {
    const sink = new NtfyReportSink('https://reports.example.com');
    const axiosPost = vi.spyOn(axios, 'post');

    axiosPost.mockResolvedValueOnce({ data: { status: 'error', message: 'Too many session requests' } });

    await expect(sink.send('Detected a new portal version (v1.0.0)', '{}')).rejects.toThrow('Detect report session did not return a valid token');

    expect(axiosPost).toHaveBeenCalledOnce();

    axiosPost.mockRestore();
  });

  it('does not send a detect report when the session response is empty', async () => {
    const sink = new NtfyReportSink('https://reports.example.com');
    const axiosPost = vi.spyOn(axios, 'post');

    axiosPost.mockResolvedValueOnce({ data: null });

    await expect(sink.send('Detected a new portal version (v1.0.0)', '{}')).rejects.toThrow('Detect report session did not return a valid token');

    expect(axiosPost).toHaveBeenCalledOnce();

    axiosPost.mockRestore();
  });
});
