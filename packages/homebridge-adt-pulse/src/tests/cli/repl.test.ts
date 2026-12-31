import {
  describe,
  expect,
  it,
  vi,
} from 'vitest';

const replMocks = vi.hoisted(() => ({
  apiConstructor: vi.fn(),
  authConstructor: vi.fn(),
  context: {} as Record<string, unknown>,
  defineCommand: vi.fn(),
  start: vi.fn(),
}));

vi.mock('node:repl', () => ({
  default: {
    start: replMocks.start.mockImplementation(() => ({
      context: replMocks.context,
      defineCommand: replMocks.defineCommand,
    })),
  },
}));

vi.mock('../../cli/identity.js', () => ({
  resolveCliIdentity: vi.fn(() => ({
    repository: 'https://example.test/homebridge-adt-pulse',
    copyright: 'Copyright © 2026 Example Author. Released under MIT.',
  })),
}));

vi.mock('../../lib/api.js', () => ({
  Runner: function MockApi(...args: unknown[]) {
    replMocks.apiConstructor(...args);

    return { kind: 'api' };
  },
}));

vi.mock('../../lib/auth.js', () => ({
  Runner: function MockAuth(...args: unknown[]) {
    replMocks.authConstructor(...args);

    return { kind: 'auth' };
  },
}));

describe('REPL startup notice', () => {
  it('prints an accurate diagnostic-report privacy notice in the startup header and validates helpers', async () => {
    const consoleInfo = vi.spyOn(console, 'info').mockImplementation(() => undefined);
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    const { default: adtPulseRepl } = await import('../../cli/repl.js');

    expect(replMocks.start).toHaveBeenCalledOnce();
    expect(consoleInfo).toHaveBeenCalledWith(expect.stringContaining('The API sends automatic diagnostic reports when it detects undocumented'));
    expect(consoleInfo).toHaveBeenCalledWith(expect.stringContaining('Known sensitive fields are redacted,'));
    expect(consoleInfo).toHaveBeenCalledWith(expect.stringContaining('parser-anomaly reports may include unfiltered portal HTML and'));
    expect(consoleInfo).toHaveBeenCalledWith(expect.stringContaining('incidental identifying details, and HTTP requests expose your IP address.'));
    expect(consoleInfo).toHaveBeenCalledWith(expect.stringContaining('Privacy Policy: https://mrjackyliang.github.io/homebridge-adt-pulse/privacy/'));
    expect(consoleInfo).not.toHaveBeenCalledWith(expect.stringContaining('anonymous analytics'));
    expect(consoleInfo).not.toHaveBeenCalledWith(expect.stringContaining('All personally identifiable information will be redacted'));

    // Exercise setApiInstance validation branches and valid setup.
    adtPulseRepl.setApiInstance('invalid' as 'portal', 'user', 'pass', 'fp');
    adtPulseRepl.setApiInstance('portal', '', 'pass', 'fp');
    adtPulseRepl.setApiInstance('portal', 'user', '', 'fp');
    adtPulseRepl.setApiInstance('portal', 'user', 'pass', '');
    expect(replMocks.apiConstructor).not.toHaveBeenCalled();

    adtPulseRepl.setApiInstance('portal', 'user', 'pass', 'fp');
    expect(replMocks.apiConstructor).toHaveBeenCalledOnce();
    expect(replMocks.context['api']).toEqual({ kind: 'api' });

    // Exercise setAuthInstance validation branches and valid setup.
    adtPulseRepl.setAuthInstance('invalid' as 'portal', 'user', 'pass');
    adtPulseRepl.setAuthInstance('portal-ca', '', 'pass');
    adtPulseRepl.setAuthInstance('portal-ca', 'user', '');
    expect(replMocks.authConstructor).not.toHaveBeenCalled();

    adtPulseRepl.setAuthInstance('portal-ca', 'user', 'pass');
    expect(replMocks.authConstructor).toHaveBeenCalledOnce();
    expect(replMocks.context['auth']).toEqual({ kind: 'auth' });

    consoleInfo.mockRestore();
    consoleError.mockRestore();
  });
});
