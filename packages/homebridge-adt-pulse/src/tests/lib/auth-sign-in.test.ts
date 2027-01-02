import { AxiosError, AxiosHeaders } from 'axios';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { Runner as ADTPulseAuth } from '../../lib/auth.js';

const httpMocks = vi.hoisted(() => ({
  create: vi.fn(() => ({})),
  get: vi.fn(),
  post: vi.fn(),
}));

vi.mock('axios', async (importOriginal) => ({
  ...await importOriginal<typeof import('axios')>(),
  default: {
    create: httpMocks.create,
  },
}));

vi.mock('axios-cookiejar-support', () => ({
  wrapper: vi.fn(() => ({
    get: httpMocks.get,
    post: httpMocks.post,
  })),
}));

vi.mock('../../lib/detect.js', () => ({
  detectGlobalDebugParser: vi.fn().mockResolvedValue(false),
  detectGlobalPortalVersion: vi.fn().mockResolvedValue(false),
}));

const portalPath = '/myhome/30.0.0-61';

const signInPage = {
  config: {
    headers: {},
    url: `https://fixture.invalid${portalPath}/access/signin.jsp`,
  },
  data: '',
  request: {
    path: `${portalPath}/access/signin.jsp`,
  },
  status: 200,
};

const challengePage = {
  data: [
    "xClientType: 'browser',",
    "locale: 'en_US',",
    "xLogin: 'fixture-user',",
    "xPreAuthToken: 'fixture-token',",
    "sat: 'fixture-sat',",
  ].join('\n'),
  request: {
    path: `${portalPath}/mfa/mfaSignIn.jsp?workflow=challenge`,
  },
  status: 200,
};

const methodsPath = `${portalPath}/nga/serv/RunRRAProxy?href=rest/icontrol/ui/client/multiFactorAuth&sat=fixture-sat`;

const requestCodePath = `${portalPath}/nga/serv/RunRRAProxy?href=rest/adt/ui/client/multiFactorAuth/requestOtpForRegisteredProperty&sat=fixture-sat`;

const validateCodePath = `${portalPath}/nga/serv/RunRRAProxy?href=rest/adt/ui/client/multiFactorAuth/validateOtp&sat=fixture-sat`;

function queueVerificationMethods() {
  httpMocks.get.mockResolvedValueOnce(signInPage);
  httpMocks.post.mockResolvedValueOnce(challengePage);
  httpMocks.get.mockResolvedValueOnce({
    data: {
      commands: {
        requestCode: {
          action: 'rest/adt/ui/client/multiFactorAuth/requestCode',
          label: 'Request code',
          method: 'POST',
          params: {
            method: {
              options: [{
                caption: 'Text message',
                label: 'SMS',
                type: 'SMS',
                value: 'sms-1',
              }],
              type: 'select',
            },
          },
        },
      },
      state: {
        label: 'Verify identity',
        mfaEnabled: true,
        mfaProperties: [{
          caption: 'Text message',
          id: 'sms-1',
          label: 'SMS',
          type: 'SMS',
        }],
        numTrustedDevices: 0,
        trustedDevices: [],
      },
    },
    request: {
      path: methodsPath,
    },
    status: 200,
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function createAuth(debug: boolean) {
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Release feed unavailable in portal tests')));

  return new ADTPulseAuth({
    password: 'fixture-password',
    subdomain: 'portal',
    username: 'fixture-user',
  }, {
    baseUrl: 'https://fixture.invalid',
    debug,
    logger: null,
  });
}

function silenceConsole() {
  return {
    error: vi.spyOn(console, 'error').mockImplementation(() => undefined),
    info: vi.spyOn(console, 'info').mockImplementation(() => undefined),
    warn: vi.spyOn(console, 'warn').mockImplementation(() => undefined),
  };
}

describe('ADTPulseAuth sign-in failures', () => {
  beforeEach(() => {
    httpMocks.create.mockClear();
    httpMocks.get.mockReset();
    httpMocks.post.mockReset();
  });

  const cases = [
    {
      name: 'the homepage answers with a server error',
      expected: 'The remote server responded with a HTTP 500 status code',
      queue: () => {
        httpMocks.get.mockResolvedValueOnce({ status: 500 });
      },
    },
    {
      name: 'the homepage has no request object',
      expected: 'The HTTP client responded without the "request" object',
      queue: () => {
        httpMocks.get.mockResolvedValueOnce({ status: 200 });
      },
    },
    {
      name: 'the homepage does not land on the sign-in page',
      expected: `"${portalPath}/summary/summary.jsp is not the sign-in page`,
      queue: () => {
        httpMocks.get.mockResolvedValueOnce({
          request: {
            path: `${portalPath}/summary/summary.jsp`,
          },
          status: 200,
        });
      },
    },
    {
      name: 'the sign-in form answers with a server error',
      expected: 'The remote server responded with a HTTP 503 status code',
      queue: () => {
        httpMocks.get.mockResolvedValueOnce(signInPage);
        httpMocks.post.mockResolvedValueOnce({ status: 503 });
      },
    },
    {
      name: 'the sign-in form has no request object',
      expected: 'The HTTP client responded without the "request" object',
      queue: () => {
        httpMocks.get.mockResolvedValueOnce(signInPage);
        httpMocks.post.mockResolvedValueOnce({ status: 200 });
      },
    },
    {
      name: 'the portal rejects the password with a message',
      expected: 'Invalid username or password.',
      queue: () => {
        httpMocks.get.mockResolvedValueOnce(signInPage);
        httpMocks.post.mockResolvedValueOnce({
          ...signInPage,
          data: '<div id="warnMsgContents">Invalid username or password.</div>',
          request: {
            path: `${portalPath}/access/signin.jsp?e=un&partner=adt`,
          },
        });
      },
    },
    {
      name: 'the portal rejects the password without a message',
      expected: 'Unknown error',
      queue: () => {
        httpMocks.get.mockResolvedValueOnce(signInPage);
        httpMocks.post.mockResolvedValueOnce({
          ...signInPage,
          data: {},
        });
      },
    },
    {
      name: 'the sign-in form lands somewhere unexpected',
      expected: `"${portalPath}/access/maintenance.jsp" is not the workflow challenge page`,
      queue: () => {
        httpMocks.get.mockResolvedValueOnce(signInPage);
        httpMocks.post.mockResolvedValueOnce({
          data: '',
          request: {
            path: `${portalPath}/access/maintenance.jsp`,
          },
          status: 200,
        });
      },
    },
    {
      name: 'the challenge page is not text',
      expected: 'The response body of the workflow challenge page is not of type "string"',
      queue: () => {
        httpMocks.get.mockResolvedValueOnce(signInPage);
        httpMocks.post.mockResolvedValueOnce({
          ...challengePage,
          data: {},
        });
      },
    },
    {
      name: 'the challenge page is missing its mfa details',
      expected: 'Failed to retrieve required MFA details from the workflow challenge page',
      queue: () => {
        httpMocks.get.mockResolvedValueOnce(signInPage);
        httpMocks.post.mockResolvedValueOnce({
          ...challengePage,
          data: "xClientType: 'browser',",
        });
      },
    },
    {
      name: 'the methods request answers with a server error',
      expected: 'The remote server responded with a HTTP 502 status code',
      queue: () => {
        httpMocks.get.mockResolvedValueOnce(signInPage);
        httpMocks.post.mockResolvedValueOnce(challengePage);
        httpMocks.get.mockResolvedValueOnce({ status: 502 });
      },
    },
    {
      name: 'the methods request has no request object',
      expected: 'The HTTP client responded without the "request" object',
      queue: () => {
        httpMocks.get.mockResolvedValueOnce(signInPage);
        httpMocks.post.mockResolvedValueOnce(challengePage);
        httpMocks.get.mockResolvedValueOnce({ status: 200 });
      },
    },
    {
      name: 'the methods request is sent back to the sign-in page',
      expected: `"${portalPath}/access/signin.jsp" is not the MFA auth page`,
      queue: () => {
        httpMocks.get.mockResolvedValueOnce(signInPage);
        httpMocks.post.mockResolvedValueOnce(challengePage);
        httpMocks.get.mockResolvedValueOnce({
          ...signInPage,
          data: '<div id="warnMsgContents">Signed out due to inactivity.</div>',
        });
      },
    },
    {
      name: 'the methods response does not match the schema',
      expected: 'The response body of the MFA auth page is invalid',
      queue: () => {
        httpMocks.get.mockResolvedValueOnce(signInPage);
        httpMocks.post.mockResolvedValueOnce(challengePage);
        httpMocks.get.mockResolvedValueOnce({
          data: {
            state: 'broken',
          },
          request: {
            path: methodsPath,
          },
          status: 200,
        });
      },
    },
  ];

  for (const debug of [
    false,
    true,
  ]) {
    for (const testCase of cases) {
      it(`fails when ${testCase.name} (debug ${String(debug)})`, async () => {
        const consoleSpies = silenceConsole();

        testCase.queue();

        expect(await createAuth(debug).getVerificationMethods()).toEqual({
          action: 'GET_VERIFICATION_METHODS',
          success: false,
          info: {
            message: testCase.expected,
          },
        });

        expect(consoleSpies.error.mock.calls.length > 0).toBe(debug);
      });
    }
  }

  it('skips verification when the portal signs in straight to the summary page', async () => {
    const consoleSpies = silenceConsole();

    httpMocks.get.mockResolvedValueOnce(signInPage);
    httpMocks.post.mockResolvedValueOnce({
      data: '',
      request: {
        path: `${portalPath}/summary/summary.jsp`,
      },
      status: 200,
    });

    const auth = createAuth(true);
    const expected = {
      action: 'GET_VERIFICATION_METHODS',
      success: true,
      info: {
        methods: [],
        status: 'not-required',
      },
    };

    expect(await auth.getVerificationMethods()).toEqual(expected);

    expect(await auth.getVerificationMethods()).toEqual(expected);

    expect(httpMocks.get).toHaveBeenCalledOnce();

    expect(consoleSpies.info).toHaveBeenCalled();
  });

  it('fails when the methods response lists no usable methods', async () => {
    silenceConsole();

    for (const debug of [
      false,
      true,
    ]) {
      httpMocks.get.mockResolvedValueOnce(signInPage);
      httpMocks.post.mockResolvedValueOnce(challengePage);
      httpMocks.get.mockResolvedValueOnce({
        data: {
          commands: {},
          state: {
            label: 'Verify identity',
            mfaEnabled: true,
            mfaProperties: [],
            numTrustedDevices: 0,
            trustedDevices: [],
          },
        },
        request: {
          path: methodsPath,
        },
        status: 200,
      });

      const result = await createAuth(debug).getVerificationMethods();

      expect(result.success).toBe(false);
    }
  });

  it('reports a thrown network error as a serialized error', async () => {
    silenceConsole();

    for (const debug of [
      false,
      true,
    ]) {
      httpMocks.get.mockRejectedValueOnce(new Error('socket hang up'));

      const result = await createAuth(debug).getVerificationMethods();

      expect(result.success).toBe(false);

      expect(result.info).toEqual({
        error: expect.objectContaining({
          message: 'socket hang up',
        }),
      });
    }
  });

  it.each([false, true])('keeps portal sign-in credentials out of errors and logs (debug %s)', async (debug) => {
    const consoleSpies = silenceConsole();

    httpMocks.get.mockResolvedValueOnce(signInPage);
    httpMocks.post.mockImplementationOnce((_url, form) => {
      throw new AxiosError('socket hang up', 'ECONNRESET', {
        data: String(form),
        headers: new AxiosHeaders({ Cookie: 'fixture-session' }),
      });
    });

    const result = await createAuth(debug).getVerificationMethods();

    expect(JSON.stringify(result)).not.toContain('fixture-password');
    expect(result).toEqual({
      action: 'GET_VERIFICATION_METHODS',
      success: false,
      info: {
        error: {
          message: 'Portal sign-in request failed (ECONNRESET)',
          name: 'AxiosError',
          code: 'ECONNRESET',
        },
      },
    });
    expect(JSON.stringify(consoleSpies.error.mock.calls)).not.toMatch(/passwordForm|fingerprint=|fixture-session/);
    expect(consoleSpies.error.mock.calls.flat().some((entry) => String(entry).includes('Portal sign-in request failed (ECONNRESET)'))).toBe(debug);
  });
});

describe('ADTPulseAuth verification codes', () => {
  beforeEach(() => {
    httpMocks.create.mockClear();
    httpMocks.get.mockReset();
    httpMocks.post.mockReset();
  });

  const requestCodeCases = [
    {
      name: 'has no request object',
      expected: {
        message: 'The HTTP client responded without the "request" object',
      },
      response: { status: 200 },
    },
    {
      name: 'is sent back to the sign-in page',
      expected: {
        message: `"${portalPath}/access/signin.jsp" is not the request code page`,
      },
      response: signInPage,
    },
    {
      name: 'does not match the schema',
      expected: {
        message: 'The response body of the request code page is invalid',
      },
      response: {
        data: {
          detail: 7,
        },
        request: {
          path: requestCodePath,
        },
        status: 200,
      },
    },
    {
      name: 'is refused by the portal',
      expected: {
        message: 'Unable to get a verification code ➜ "INVALID_METHOD"',
      },
      response: {
        data: {
          code: 1,
          detail: 'INVALID_METHOD',
        },
        request: {
          path: requestCodePath,
        },
        status: 200,
      },
    },
  ];

  it.each([false, true])('keeps verification details out of failed code submissions (debug %s)', async (debug) => {
    const consoleSpies = silenceConsole();
    queueVerificationMethods();

    const auth = createAuth(debug);

    expect((await auth.getVerificationMethods()).success).toBe(true);

    httpMocks.post.mockImplementationOnce((_url, form) => {
      throw new AxiosError('socket hang up', 'ECONNRESET', {
        data: String(form),
        headers: new AxiosHeaders({ 'X-preAuthToken': 'fixture-token' }),
      });
    });

    expect(await auth.validateCode('123456')).toEqual({
      action: 'VALIDATE_CODE',
      success: false,
      info: {
        error: {
          message: 'Portal sign-in request failed (ECONNRESET)',
          name: 'AxiosError',
          code: 'ECONNRESET',
        },
      },
    });
    expect(JSON.stringify([consoleSpies.info.mock.calls, consoleSpies.error.mock.calls])).not.toMatch(/fixture-sat|fixture-token|123456/);
  });

  for (const debug of [
    false,
    true,
  ]) {
    for (const testCase of requestCodeCases) {
      it(`fails to request a code when the response ${testCase.name} (debug ${String(debug)})`, async () => {
        silenceConsole();
        queueVerificationMethods();

        const auth = createAuth(debug);

        expect((await auth.getVerificationMethods()).success).toBe(true);

        httpMocks.post.mockResolvedValueOnce(testCase.response);

        expect(await auth.requestCode('sms-1')).toEqual({
          action: 'REQUEST_CODE',
          success: false,
          info: testCase.expected,
        });
      });
    }
  }

  it('requests a code through a method it already knows', async () => {
    silenceConsole();

    for (const debug of [
      false,
      true,
    ]) {
      queueVerificationMethods();

      const auth = createAuth(debug);

      expect(await auth.requestCode('email-9')).toEqual({
        action: 'REQUEST_CODE',
        success: false,
        info: {
          message: 'The "email-9" verification method does not exist. Did you run the "getVerificationMethods()" yet?',
        },
      });

      expect((await auth.getVerificationMethods()).success).toBe(true);

      httpMocks.post.mockResolvedValueOnce({
        data: {
          code: 0,
          detail: 'OK',
        },
        request: {
          path: requestCodePath,
        },
        status: 200,
      });

      expect(await auth.requestCode('sms-1')).toEqual({
        action: 'REQUEST_CODE',
        success: true,
        info: null,
      });

      httpMocks.post.mockRejectedValueOnce(new Error('socket hang up'));

      expect((await auth.requestCode('sms-1')).success).toBe(false);
    }
  });

  const validateCodeCases = [
    {
      name: 'has no request object',
      expected: {
        message: 'The HTTP client responded without the "request" object',
      },
      response: { status: 200 },
    },
    {
      name: 'is sent back to the sign-in page',
      expected: {
        message: `"${portalPath}/access/signin.jsp" is not the validate code page`,
      },
      response: signInPage,
    },
    {
      name: 'does not match the schema',
      expected: {
        message: 'The response body of the validate code page is invalid',
      },
      response: {
        data: {
          code: 'zero',
        },
        request: {
          path: validateCodePath,
        },
        status: 200,
      },
    },
    {
      name: 'says the code expired',
      expected: {
        message: 'The verification code submitted is either invalidated or expired',
      },
      response: {
        data: {
          code: 1,
          detail: 'EXPIRED',
        },
        request: {
          path: validateCodePath,
        },
        status: 200,
      },
    },
  ];

  for (const debug of [
    false,
    true,
  ]) {
    for (const testCase of validateCodeCases) {
      it(`fails to validate a code when the response ${testCase.name} (debug ${String(debug)})`, async () => {
        silenceConsole();

        httpMocks.post.mockResolvedValueOnce(testCase.response);

        expect(await createAuth(debug).validateCode('123456')).toEqual({
          action: 'VALIDATE_CODE',
          success: false,
          info: testCase.expected,
        });
      });
    }
  }

  it('validates a well formed code and accepts an already verified session', async () => {
    silenceConsole();

    for (const debug of [
      false,
      true,
    ]) {
      const auth = createAuth(debug);

      expect(await auth.validateCode('12345')).toEqual({
        action: 'VALIDATE_CODE',
        success: false,
        info: {
          message: 'The verification code format is invalid',
        },
      });

      httpMocks.post.mockResolvedValueOnce({
        data: {
          code: 0,
          detail: 'u=fixture-token',
        },
        request: {
          path: validateCodePath,
        },
        status: 200,
      });

      expect(await auth.validateCode('123456')).toEqual({
        action: 'VALIDATE_CODE',
        success: true,
        info: null,
      });

      httpMocks.post.mockResolvedValueOnce({
        data: '',
        request: {
          path: validateCodePath,
        },
        status: 200,
      });

      expect(await auth.validateCode('654321')).toEqual({
        action: 'VALIDATE_CODE',
        success: true,
        info: null,
      });

      httpMocks.post.mockRejectedValueOnce('not an error');

      expect((await auth.validateCode('111111')).success).toBe(false);
    }
  });
});

describe('ADTPulseAuth trusted devices', () => {
  beforeEach(() => {
    httpMocks.create.mockClear();
    httpMocks.get.mockReset();
    httpMocks.post.mockReset();
  });

  const devicePollPath = `${portalPath}/nga/serv/RunRRAProxy?only=client.multiFactorAuth&exclude=&sat=fixture-sat&href=rest/adt/ui/updates&sat=fixture-sat&`;

  const trustedDeviceCases = [
    {
      name: 'has no request object',
      expected: {
        message: 'The HTTP client responded without the "request" object',
      },
      response: { status: 200 },
    },
    {
      name: 'is sent back to the sign-in page',
      expected: {
        message: `"${portalPath}/access/signin.jsp" is not the device polling page`,
      },
      response: signInPage,
    },
    {
      name: 'does not match the schema',
      expected: {
        message: 'The response body of the device polling page is invalid',
      },
      response: {
        data: {
          update: [],
        },
        request: {
          path: devicePollPath,
        },
        status: 200,
      },
    },
  ];

  for (const debug of [
    false,
    true,
  ]) {
    for (const testCase of trustedDeviceCases) {
      it(`fails to list trusted devices when the response ${testCase.name} (debug ${String(debug)})`, async () => {
        silenceConsole();

        httpMocks.get.mockResolvedValueOnce(testCase.response);

        expect(await createAuth(debug).getTrustedDevices()).toEqual({
          action: 'GET_TRUSTED_DEVICES',
          success: false,
          info: testCase.expected,
        });
      });
    }
  }

  it('lists trusted devices and refuses names that are blank or too long', async () => {
    silenceConsole();

    for (const debug of [
      false,
      true,
    ]) {
      const auth = createAuth(debug);

      httpMocks.get.mockResolvedValueOnce({
        data: {
          update: [{
            data: {
              client: {
                multiFactorAuth: {
                  commands: {},
                  state: {
                    label: 'Verify identity',
                    mfaEnabled: true,
                    mfaProperties: [],
                    numTrustedDevices: 0,
                    trustedDevices: [],
                  },
                },
              },
            },
          }],
        },
        request: {
          path: devicePollPath,
        },
        status: 200,
      });

      expect(await auth.getTrustedDevices()).toEqual({
        action: 'GET_TRUSTED_DEVICES',
        success: true,
        info: {
          trustedDevices: [],
        },
      });

      for (const deviceName of [
        '',
        'x'.repeat(101),
      ]) {
        expect(await auth.addTrustedDevice(deviceName)).toEqual({
          action: 'ADD_TRUSTED_DEVICE',
          success: false,
          info: {
            message: 'The name for the trusted device must be between 1 to 100 characters',
          },
        });
      }

      httpMocks.get.mockRejectedValueOnce(new Error('socket hang up'));

      expect((await auth.getTrustedDevices()).success).toBe(false);
    }
  });
});
