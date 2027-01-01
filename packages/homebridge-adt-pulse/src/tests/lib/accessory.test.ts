import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { Runner as ADTPulseAccessory } from '../../lib/accessory.js';

import type { CharacteristicValue } from 'homebridge';
import type {
  Lib_Accessory_Runner_Constructor_Accessory,
  Lib_Accessory_Runner_Constructor_Api,
  Lib_Accessory_Runner_Constructor_Characteristic,
  Lib_Accessory_Runner_Constructor_Instance,
  Lib_Accessory_Runner_Constructor_Log,
  Lib_Accessory_Runner_Constructor_Service,
  Lib_Accessory_Runner_Constructor_State,
} from '../../types/lib/accessory.d.ts';
import type {
  Shared_ArmActions,
  Shared_Device_Type,
} from '../../types/shared.d.ts';
import type {
  Constant_PortalPanelState,
  Constant_PortalPanelStatus,
  Constant_PortalSensorStatusIcon,
  Constant_PortalSensorStatusText,
} from '../../types/constant.d.ts';

class MockHapStatusError extends Error {
  public readonly hapStatus: number;

  public constructor(hapStatus: number) {
    super(`HAP status ${hapStatus}`);
    this.hapStatus = hapStatus;
  }
}

const hapStatus = {
  INVALID_VALUE_IN_REQUEST: -70410,
  NOT_ALLOWED_IN_CURRENT_STATE: -70412,
  OPERATION_TIMED_OUT: -70408,
  RESOURCE_BUSY: -70403,
  RESOURCE_DOES_NOT_EXIST: -70409,
  SERVICE_COMMUNICATION_FAILURE: -70402,
  SUCCESS: 0,
};

const characteristic = {
  CarbonMonoxideDetected: {
    CO_LEVELS_ABNORMAL: 1,
    CO_LEVELS_NORMAL: 0,
  },
  ContactSensorState: {
    CONTACT_DETECTED: 0,
    CONTACT_NOT_DETECTED: 1,
  },
  CurrentTemperature: 'CurrentTemperature',
  FirmwareRevision: 'FirmwareRevision',
  HardwareRevision: 'HardwareRevision',
  Identify: 'Identify',
  LeakDetected: {
    LEAK_DETECTED: 1,
    LEAK_NOT_DETECTED: 0,
  },
  Manufacturer: 'Manufacturer',
  Model: 'Model',
  MotionDetected: 'MotionDetected',
  Name: 'Name',
  OccupancyDetected: {
    OCCUPANCY_DETECTED: 1,
    OCCUPANCY_NOT_DETECTED: 0,
  },
  On: 'On',
  SecuritySystemAlarmType: 'SecuritySystemAlarmType',
  SecuritySystemCurrentState: {
    ALARM_TRIGGERED: 4,
    AWAY_ARM: 1,
    DISARMED: 3,
    NIGHT_ARM: 2,
    STAY_ARM: 0,
  },
  SecuritySystemTargetState: {
    AWAY_ARM: 1,
    DISARM: 3,
    NIGHT_ARM: 2,
    STAY_ARM: 0,
  },
  SerialNumber: 'SerialNumber',
  SmokeDetected: {
    SMOKE_DETECTED: 1,
    SMOKE_NOT_DETECTED: 0,
  },
  SoftwareRevision: 'SoftwareRevision',
  StatusActive: 'StatusActive',
  StatusFault: {
    GENERAL_FAULT: 1,
    NO_FAULT: 0,
  },
  StatusLowBattery: {
    BATTERY_LEVEL_LOW: 1,
    BATTERY_LEVEL_NORMAL: 0,
  },
  StatusTampered: {
    NOT_TAMPERED: 0,
    TAMPERED: 1,
  },
};

const service = {
  AccessoryInformation: 'AccessoryInformation',
  CarbonMonoxideSensor: 'CarbonMonoxideSensor',
  ContactSensor: 'ContactSensor',
  LeakSensor: 'LeakSensor',
  MotionSensor: 'MotionSensor',
  OccupancySensor: 'OccupancySensor',
  SecuritySystem: 'SecuritySystem',
  SmokeSensor: 'SmokeSensor',
  Switch: 'Switch',
  TemperatureSensor: 'TemperatureSensor',
};

type Tests_Lib_Accessory_CreateHarness_GetRecord_Setter = (value: CharacteristicValue) => Promise<void>;

type Tests_Lib_Accessory_CreateHarness_GetRecord_Record = {
  onSet: ReturnType<typeof vi.fn>;
  setter: Tests_Lib_Accessory_CreateHarness_GetRecord_Setter | undefined;
  updateValue: ReturnType<typeof vi.fn>;
};

type Tests_Lib_Accessory_CreateHarness_GetRecord_Returns = Tests_Lib_Accessory_CreateHarness_GetRecord_Record;

type Tests_Lib_Accessory_CreateHarness_GetRecord_CaptureSetter = (setter: Tests_Lib_Accessory_CreateHarness_GetRecord_Setter) => Tests_Lib_Accessory_CreateHarness_GetRecord_Record;

type Tests_Lib_Accessory_CreateHarness_RecordFor_Returns = Tests_Lib_Accessory_CreateHarness_GetRecord_Record;

type Tests_Lib_Accessory_CreateHarness_Type = Shared_Device_Type;

type Tests_Lib_Accessory_CreateHarness_Options = {
  armActions?: Shared_ArmActions;
  icon?: Constant_PortalSensorStatusIcon;
  panelStates?: Constant_PortalPanelState[];
  panelStatuses?: Constant_PortalPanelStatus[];
  sensorStatuses?: Constant_PortalSensorStatusText[];
  state?: Lib_Accessory_Runner_Constructor_State;
};

function createHarness(type: Tests_Lib_Accessory_CreateHarness_Type, options: Tests_Lib_Accessory_CreateHarness_Options = {}) {
  const records = new Map<unknown, Tests_Lib_Accessory_CreateHarness_GetRecord_Record>();

  const getRecord = (key: unknown): Tests_Lib_Accessory_CreateHarness_GetRecord_Returns => {
    const existing = records.get(key);

    if (existing !== undefined) {
      return existing;
    }

    const record: Tests_Lib_Accessory_CreateHarness_GetRecord_Record = {
      onSet: vi.fn(),
      setter: undefined,
      updateValue: vi.fn(),
    };

    const captureSetter: Tests_Lib_Accessory_CreateHarness_GetRecord_CaptureSetter = (setter) => {
      record.setter = setter;

      return record;
    };

    record.onSet.mockImplementation(captureSetter);
    record.updateValue.mockReturnValue(record);
    records.set(key, record);

    return record;
  };

  const serviceMock = {
    getCharacteristic: vi.fn((key: unknown) => getRecord(key)),
    setCharacteristic: vi.fn(),
  };
  serviceMock.setCharacteristic.mockReturnValue(serviceMock);

  const accessory = {
    addService: vi.fn(() => serviceMock),
    context: {
      category: 'Sensor',
      firmware: '1.2.3',
      hardware: '4.5.6',
      id: 'fixture-device',
      manufacturer: 'ADT',
      model: 'Fixture',
      name: 'Fixture Device',
      originalName: 'Portal Fixture',
      serial: 'fixture-serial',
      software: '7.8.9',
      type,
      uuid: 'fixture-uuid',
      zone: type === 'panel' || type === 'panelSwitch' || type === 'gateway' ? null : 1,
    },
    getService: vi.fn(() => undefined),
  } as unknown as Lib_Accessory_Runner_Constructor_Accessory;
  const state = options.state ?? ({
    activity: {
      isAdtKeepingAlive: false,
      isAdtSyncChecking: false,
      isLoggingIn: false,
      isPanelDisarming: false,
      isSyncing: false,
    },
    data: {
      armActions: options.armActions ?? [],
      gatewayInfo: null,
      panelInfo: null,
      panelStatus: {
        panelNotes: [],
        panelStates: options.panelStates ?? ['Disarmed'],
        panelStatuses: options.panelStatuses ?? ['All Quiet'],
        rawData: {
          node: '',
          unknownPieces: [],
        },
      },
      sensorsInfo: [],
      sensorsStatus: type === 'panel' || type === 'panelSwitch' || type === 'gateway'
        ? []
        : [{
            icon: options.icon ?? 'devStatOK',
            name: 'Portal Fixture',
            statuses: options.sensorStatuses ?? ['Okay'],
            zone: 1,
          }],
      syncCode: null,
    },
    eventCounters: {
      failedLogins: 0,
    },
    intervals: {
      synchronize: undefined,
    },
    lastRunOn: {
      adtKeepAlive: 0,
      adtLastLogin: 0,
      adtSyncCheck: 0,
    },
    reportedHashes: [],
  } as unknown as Lib_Accessory_Runner_Constructor_State);
  const instanceMethods = {
    setPanelStatus: vi.fn().mockImplementation((_armFrom, armTo) => Promise.resolve({
      info: {
        confirmedArmValue: armTo,
      },
      success: true,
    })),
  };
  const loggerMethods = {
    debug: vi.fn(),
    error: vi.fn(),
    info: vi.fn(),
    log: vi.fn(),
    success: vi.fn(),
    warn: vi.fn(),
  };
  const handler = new ADTPulseAccessory(
    accessory,
    state,
    instanceMethods as unknown as Lib_Accessory_Runner_Constructor_Instance,
    service as unknown as Lib_Accessory_Runner_Constructor_Service,
    characteristic as unknown as Lib_Accessory_Runner_Constructor_Characteristic,
    {
      hap: {
        HAPStatus: hapStatus,
        HapStatusError: MockHapStatusError,
      },
    } as unknown as Lib_Accessory_Runner_Constructor_Api,
    loggerMethods as unknown as Lib_Accessory_Runner_Constructor_Log,
  );

  const recordFor = (key: unknown): Tests_Lib_Accessory_CreateHarness_RecordFor_Returns => {
    const record = records.get(key);

    if (record === undefined) {
      throw new Error('Expected characteristic to have been initialized.');
    }

    return record;
  };

  return {
    accessory,
    handler,
    instanceMethods,
    loggerMethods,
    recordFor,
    state,
  };
}

afterEach(() => {
  vi.useRealTimers();
});

describe('ADTPulseAccessory', () => {
  it.each([
    ['co', ['Okay'], characteristic.CarbonMonoxideDetected, characteristic.CarbonMonoxideDetected.CO_LEVELS_NORMAL],
    ['co', ['Tripped'], characteristic.CarbonMonoxideDetected, characteristic.CarbonMonoxideDetected.CO_LEVELS_ABNORMAL],
    ['doorWindow', ['Closed'], characteristic.ContactSensorState, characteristic.ContactSensorState.CONTACT_DETECTED],
    ['doorWindow', ['Open'], characteristic.ContactSensorState, characteristic.ContactSensorState.CONTACT_NOT_DETECTED],
    ['fire', ['Okay'], characteristic.SmokeDetected, characteristic.SmokeDetected.SMOKE_NOT_DETECTED],
    ['fire', ['Tripped'], characteristic.SmokeDetected, characteristic.SmokeDetected.SMOKE_DETECTED],
    ['flood', ['Okay'], characteristic.LeakDetected, characteristic.LeakDetected.LEAK_NOT_DETECTED],
    ['flood', ['Tripped'], characteristic.LeakDetected, characteristic.LeakDetected.LEAK_DETECTED],
    ['glass', ['Okay'], characteristic.OccupancyDetected, characteristic.OccupancyDetected.OCCUPANCY_NOT_DETECTED],
    ['glass', ['Tripped'], characteristic.OccupancyDetected, characteristic.OccupancyDetected.OCCUPANCY_DETECTED],
    ['heat', ['Okay'], characteristic.OccupancyDetected, characteristic.OccupancyDetected.OCCUPANCY_NOT_DETECTED],
    ['heat', ['Tripped'], characteristic.OccupancyDetected, characteristic.OccupancyDetected.OCCUPANCY_DETECTED],
    ['motion', ['No Motion'], characteristic.MotionDetected, false],
    ['motion', ['Motion'], characteristic.MotionDetected, true],
    ['shock', ['Okay'], characteristic.OccupancyDetected, characteristic.OccupancyDetected.OCCUPANCY_NOT_DETECTED],
    ['shock', ['Tripped'], characteristic.OccupancyDetected, characteristic.OccupancyDetected.OCCUPANCY_DETECTED],
    ['temperature', ['Okay'], characteristic.CurrentTemperature, 0],
    ['temperature', ['Tripped'], characteristic.CurrentTemperature, 100],
  ] as const)('maps %s sensor state %s to its required HomeKit value', (type, sensorStatuses, key, expected) => {
    const harness = createHarness(type, {
      sensorStatuses: [...sensorStatuses],
    });

    harness.handler.updater();

    expect(harness.recordFor(key).updateValue).toHaveBeenCalledWith(expected);
    expect(harness.recordFor(characteristic.StatusActive).updateValue).toHaveBeenCalledWith(true);
  });

  it('maps sensor fault, battery, and tamper status to optional characteristics', () => {
    const harness = createHarness('doorWindow', {
      sensorStatuses: ['ALARM', 'Low Battery', 'Tampered', 'Open'],
    });

    harness.handler.updater();

    expect(harness.recordFor(characteristic.StatusFault).updateValue).toHaveBeenCalledWith(
      characteristic.StatusFault.GENERAL_FAULT,
    );
    expect(harness.recordFor(characteristic.StatusLowBattery).updateValue).toHaveBeenCalledWith(
      characteristic.StatusLowBattery.BATTERY_LEVEL_LOW,
    );
    expect(harness.recordFor(characteristic.StatusTampered).updateValue).toHaveBeenCalledWith(
      characteristic.StatusTampered.TAMPERED,
    );
  });

  it.each([
    ['devStatAlarm', characteristic.StatusFault, characteristic.StatusFault.GENERAL_FAULT],
    ['devStatLowBatt', characteristic.StatusLowBattery, characteristic.StatusLowBattery.BATTERY_LEVEL_LOW],
    ['devStatTamper', characteristic.StatusTampered, characteristic.StatusTampered.TAMPERED],
  ] as const)('uses the %s icon as a health signal', (icon, key, expected) => {
    const harness = createHarness('co', {
      icon,
      sensorStatuses: ['Okay'],
    });

    harness.handler.updater();

    expect(harness.recordFor(key).updateValue).toHaveBeenCalledWith(expected);
  });

  it('returns HAP status errors for offline and unrecognized sensor states', () => {
    const offline = createHarness('co', {
      sensorStatuses: ['Offline'],
    });
    const unrecognized = createHarness('co', {
      sensorStatuses: ['Installing'],
    });

    offline.handler.updater();
    unrecognized.handler.updater();

    const offlineValue = offline.recordFor(characteristic.CarbonMonoxideDetected).updateValue.mock.calls[0]?.[0];
    const unrecognizedValue = unrecognized.recordFor(characteristic.CarbonMonoxideDetected).updateValue.mock.calls[0]?.[0];

    expect(offlineValue).toBeInstanceOf(MockHapStatusError);
    expect(offlineValue).toMatchObject({
      hapStatus: hapStatus.NOT_ALLOWED_IN_CURRENT_STATE,
    });
    expect(offline.recordFor(characteristic.StatusActive).updateValue).toHaveBeenCalledWith(false);
    expect(unrecognizedValue).toMatchObject({
      hapStatus: hapStatus.INVALID_VALUE_IN_REQUEST,
    });
  });

  it.each([
    ['doorWindow', characteristic.ContactSensorState],
    ['fire', characteristic.SmokeDetected],
    ['flood', characteristic.LeakDetected],
    ['glass', characteristic.OccupancyDetected],
    ['heat', characteristic.OccupancyDetected],
    ['motion', characteristic.MotionDetected],
    ['shock', characteristic.OccupancyDetected],
    ['temperature', characteristic.CurrentTemperature],
  ] as const)('returns an invalid-value status for an unimplemented %s sensor action', (type, key) => {
    const harness = createHarness(type, {
      sensorStatuses: ['Installing'],
    });

    harness.handler.updater();

    expect(harness.recordFor(key).updateValue.mock.calls[0]?.[0]).toMatchObject({
      hapStatus: hapStatus.INVALID_VALUE_IN_REQUEST,
    });
  });

  it('returns a missing-resource status when the configured sensor cannot be found', () => {
    const harness = createHarness('co');
    harness.state.data.sensorsStatus = [];

    harness.handler.updater();

    expect(harness.recordFor(characteristic.CarbonMonoxideDetected).updateValue.mock.calls[0]?.[0]).toMatchObject({
      hapStatus: hapStatus.RESOURCE_DOES_NOT_EXIST,
    });
    expect(harness.loggerMethods.error).toHaveBeenCalled();
  });

  it('maps a quiet armed panel to current, target, and health characteristics', () => {
    const harness = createHarness('panel', {
      panelStates: ['Armed Away'],
      panelStatuses: ['All Quiet'],
    });

    harness.handler.updater();

    expect(harness.recordFor(characteristic.SecuritySystemCurrentState).updateValue).toHaveBeenCalledWith(
      characteristic.SecuritySystemCurrentState.AWAY_ARM,
    );
    expect(harness.recordFor(characteristic.SecuritySystemTargetState).updateValue).toHaveBeenCalledWith(
      characteristic.SecuritySystemTargetState.AWAY_ARM,
    );
    expect(harness.recordFor(characteristic.SecuritySystemAlarmType).updateValue).toHaveBeenCalledWith(0);
    expect(harness.recordFor(characteristic.StatusFault).updateValue).toHaveBeenCalledWith(
      characteristic.StatusFault.NO_FAULT,
    );
    expect(harness.recordFor(characteristic.StatusTampered).updateValue).toHaveBeenCalledWith(
      characteristic.StatusTampered.NOT_TAMPERED,
    );
  });

  it('reports an active alarm, fault, and tamper condition on the panel', () => {
    const harness = createHarness('panel', {
      panelStates: ['Disarmed'],
      panelStatuses: ['BURGLARY ALARM', 'Sensor Problem'],
    });

    harness.handler.updater();

    expect(harness.recordFor(characteristic.SecuritySystemCurrentState).updateValue).toHaveBeenCalledWith(
      characteristic.SecuritySystemCurrentState.ALARM_TRIGGERED,
    );
    expect(harness.recordFor(characteristic.SecuritySystemAlarmType).updateValue).toHaveBeenCalledWith(1);
    expect(harness.recordFor(characteristic.StatusFault).updateValue).toHaveBeenCalledWith(
      characteristic.StatusFault.GENERAL_FAULT,
    );
    expect(harness.recordFor(characteristic.StatusTampered).updateValue).toHaveBeenCalledWith(
      characteristic.StatusTampered.TAMPERED,
    );
  });

  it.each([
    [
      'Armed Stay',
      characteristic.SecuritySystemCurrentState.STAY_ARM,
      characteristic.SecuritySystemTargetState.STAY_ARM,
    ],
    [
      'Armed Night',
      characteristic.SecuritySystemCurrentState.NIGHT_ARM,
      characteristic.SecuritySystemTargetState.NIGHT_ARM,
    ],
  ] as const)('maps %s to matching current and target states', (panelState, current, target) => {
    const harness = createHarness('panel', {
      panelStates: [panelState],
    });

    harness.handler.updater();

    expect(harness.recordFor(characteristic.SecuritySystemCurrentState).updateValue).toHaveBeenCalledWith(current);
    expect(harness.recordFor(characteristic.SecuritySystemTargetState).updateValue).toHaveBeenCalledWith(target);
  });

  it.each([
    [null, hapStatus.RESOURCE_BUSY],
    [{
      panelNotes: [],
      panelStates: ['Status Unavailable'],
      panelStatuses: ['All Quiet'],
      rawData: { node: 'Status Unavailable.', unknownPieces: [] },
    }, hapStatus.RESOURCE_BUSY],
    [{
      panelNotes: [],
      panelStates: ['Armed Custom'],
      panelStatuses: ['All Quiet'],
      rawData: { node: 'Armed Custom.', unknownPieces: [] },
    }, hapStatus.SERVICE_COMMUNICATION_FAILURE],
  ] as const)('surfaces unavailable and unimplemented panel states as HAP errors', (panelStatus, expectedStatus) => {
    const harness = createHarness('panel');
    harness.state.data.panelStatus = panelStatus as typeof harness.state.data.panelStatus;

    harness.handler.updater();

    expect(harness.recordFor(characteristic.SecuritySystemCurrentState).updateValue.mock.calls.at(-1)?.[0]).toMatchObject({
      hapStatus: expectedStatus,
    });
    expect(harness.recordFor(characteristic.SecuritySystemTargetState).updateValue.mock.calls.at(-1)?.[0]).toMatchObject({
      hapStatus: expectedStatus,
    });
  });

  it('rejects panel writes until status exists and while status is unavailable', async () => {
    const missing = createHarness('panel');
    missing.state.data.panelStatus = null;
    missing.handler.updater();

    await expect(missing.recordFor(characteristic.SecuritySystemTargetState).setter?.(
      characteristic.SecuritySystemTargetState.AWAY_ARM,
    )).rejects.toMatchObject({ hapStatus: hapStatus.RESOURCE_BUSY });

    const unavailable = createHarness('panel', {
      panelStates: ['Status Unavailable'],
    });
    unavailable.handler.updater();

    await expect(unavailable.recordFor(characteristic.SecuritySystemTargetState).setter?.(
      characteristic.SecuritySystemTargetState.AWAY_ARM,
    )).rejects.toMatchObject({ hapStatus: hapStatus.RESOURCE_BUSY });
  });

  it.each([
    ['Disarmed', characteristic.SecuritySystemTargetState.STAY_ARM, 'stay'],
    ['Disarmed', characteristic.SecuritySystemTargetState.AWAY_ARM, 'away'],
    ['Disarmed', characteristic.SecuritySystemTargetState.NIGHT_ARM, 'night'],
    ['Armed Away', characteristic.SecuritySystemTargetState.DISARM, 'off'],
  ] as const)('sends a %s panel transition to the portal as %s', async (initialState, target, portalArm) => {
    const harness = createHarness('panel', {
      panelStates: [initialState],
    });
    harness.handler.updater();

    const setter = harness.recordFor(characteristic.SecuritySystemTargetState).setter;

    expect(setter).toBeTypeOf('function');
    await setter?.(target);

    await vi.waitFor(() => {
      expect(harness.instanceMethods.setPanelStatus).toHaveBeenCalledWith(
        initialState === 'Disarmed' ? 'off' : 'away',
        portalArm,
        false,
      );
    });
  });

  it('acknowledges a target promptly and applies delayed ADT confirmation', async () => {
    vi.useFakeTimers();

    const harness = createHarness('panel', {
      panelStates: ['Disarmed'],
    });
    harness.instanceMethods.setPanelStatus.mockImplementationOnce(() => new Promise((resolve) => {
      setTimeout(() => resolve({
        info: {
          confirmedArmValue: 'away',
        },
        success: true,
      }), 5000);
    }));
    harness.handler.updater();

    const setter = harness.recordFor(characteristic.SecuritySystemTargetState).setter;
    const write = setter?.(characteristic.SecuritySystemTargetState.AWAY_ARM);

    await expect(write).resolves.toBeUndefined();
    expect(harness.instanceMethods.setPanelStatus).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(0);

    expect(harness.instanceMethods.setPanelStatus).toHaveBeenCalledOnce();

    harness.handler.updater();

    expect(harness.recordFor(characteristic.SecuritySystemCurrentState).updateValue.mock.calls.at(-1)?.[0]).toBe(
      characteristic.SecuritySystemCurrentState.DISARMED,
    );
    expect(harness.recordFor(characteristic.SecuritySystemTargetState).updateValue.mock.calls.at(-1)?.[0]).toBe(
      characteristic.SecuritySystemTargetState.AWAY_ARM,
    );

    await vi.advanceTimersByTimeAsync(4999);

    expect(harness.recordFor(characteristic.SecuritySystemCurrentState).updateValue.mock.calls.at(-1)?.[0]).toBe(
      characteristic.SecuritySystemCurrentState.DISARMED,
    );

    await vi.advanceTimersByTimeAsync(1);

    expect(harness.recordFor(characteristic.SecuritySystemCurrentState).updateValue.mock.calls.at(-1)?.[0]).toBe(
      characteristic.SecuritySystemCurrentState.AWAY_ARM,
    );
    expect(harness.recordFor(characteristic.SecuritySystemTargetState).updateValue.mock.calls.at(-1)?.[0]).toBe(
      characteristic.SecuritySystemTargetState.AWAY_ARM,
    );
    expect(harness.state.data.panelStatus?.panelStates).toEqual(['Armed Away']);
  });

  it('coalesces repeated targets while a panel request is in flight', async () => {
    vi.useFakeTimers();

    const harness = createHarness('panel', {
      panelStates: ['Disarmed'],
    });
    harness.instanceMethods.setPanelStatus.mockImplementationOnce(() => new Promise((resolve) => {
      setTimeout(() => resolve({
        info: {
          confirmedArmValue: 'away',
        },
        success: true,
      }), 5000);
    }));
    harness.handler.updater();

    const setter = harness.recordFor(characteristic.SecuritySystemTargetState).setter;

    await expect(setter?.(characteristic.SecuritySystemTargetState.AWAY_ARM)).resolves.toBeUndefined();
    await expect(setter?.(characteristic.SecuritySystemTargetState.AWAY_ARM)).resolves.toBeUndefined();

    expect(harness.instanceMethods.setPanelStatus).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(0);

    expect(harness.instanceMethods.setPanelStatus).toHaveBeenCalledOnce();

    await vi.advanceTimersByTimeAsync(5000);
  });

  it('serializes conflicting targets without allowing a stale completion to replace the latest target', async () => {
    vi.useFakeTimers();

    const harness = createHarness('panel', {
      panelStates: ['Disarmed'],
    });
    harness.instanceMethods.setPanelStatus
      .mockImplementationOnce(() => new Promise((resolve) => {
        setTimeout(() => resolve({
          info: {
            confirmedArmValue: 'away',
          },
          success: true,
        }), 5000);
      }))
      .mockImplementationOnce(() => new Promise((resolve) => {
        setTimeout(() => resolve({
          info: {
            confirmedArmValue: 'off',
          },
          success: true,
        }), 1000);
      }));
    harness.handler.updater();

    const setter = harness.recordFor(characteristic.SecuritySystemTargetState).setter;

    await expect(setter?.(characteristic.SecuritySystemTargetState.AWAY_ARM)).resolves.toBeUndefined();
    await vi.advanceTimersByTimeAsync(0);
    await expect(setter?.(characteristic.SecuritySystemTargetState.DISARM)).resolves.toBeUndefined();

    harness.handler.updater();

    expect(harness.instanceMethods.setPanelStatus).toHaveBeenCalledOnce();

    await vi.advanceTimersByTimeAsync(5000);

    expect(harness.instanceMethods.setPanelStatus).toHaveBeenCalledTimes(2);
    expect(harness.instanceMethods.setPanelStatus).toHaveBeenLastCalledWith('away', 'off', false);
    expect(harness.recordFor(characteristic.SecuritySystemCurrentState).updateValue.mock.calls.at(-1)?.[0]).toBe(
      characteristic.SecuritySystemCurrentState.AWAY_ARM,
    );
    expect(harness.recordFor(characteristic.SecuritySystemTargetState).updateValue.mock.calls.at(-1)?.[0]).toBe(
      characteristic.SecuritySystemTargetState.DISARM,
    );

    await vi.advanceTimersByTimeAsync(1000);

    expect(harness.recordFor(characteristic.SecuritySystemCurrentState).updateValue.mock.calls.at(-1)?.[0]).toBe(
      characteristic.SecuritySystemCurrentState.DISARMED,
    );
    expect(harness.recordFor(characteristic.SecuritySystemTargetState).updateValue.mock.calls.at(-1)?.[0]).toBe(
      characteristic.SecuritySystemTargetState.DISARM,
    );
  });

  it('surfaces background rejection, clears activity, and accepts a retry', async () => {
    vi.useFakeTimers();

    const harness = createHarness('panel', {
      panelStates: ['Disarmed'],
    });
    harness.instanceMethods.setPanelStatus
      .mockImplementationOnce(() => new Promise((_resolve, reject) => {
        setTimeout(() => reject(new Error('Portal unavailable')), 1000);
      }))
      .mockImplementationOnce((_armFrom, armTo) => Promise.resolve({
        info: {
          confirmedArmValue: armTo,
        },
        success: true,
      }));
    harness.handler.updater();

    const setter = harness.recordFor(characteristic.SecuritySystemTargetState).setter;

    await expect(setter?.(characteristic.SecuritySystemTargetState.AWAY_ARM)).resolves.toBeUndefined();

    await vi.advanceTimersByTimeAsync(1000);

    expect(harness.loggerMethods.error).toHaveBeenCalledWith(expect.stringContaining('Portal unavailable'));
    expect(harness.recordFor(characteristic.SecuritySystemCurrentState).updateValue.mock.calls.at(-1)?.[0]).toMatchObject({
      hapStatus: hapStatus.SERVICE_COMMUNICATION_FAILURE,
    });
    expect(harness.recordFor(characteristic.SecuritySystemTargetState).updateValue.mock.calls.at(-1)?.[0]).toMatchObject({
      hapStatus: hapStatus.SERVICE_COMMUNICATION_FAILURE,
    });

    await expect(setter?.(characteristic.SecuritySystemTargetState.STAY_ARM)).resolves.toBeUndefined();
    await vi.advanceTimersByTimeAsync(0);

    await vi.waitFor(() => {
      expect(harness.instanceMethods.setPanelStatus).toHaveBeenCalledTimes(2);
    });
    expect(harness.instanceMethods.setPanelStatus).toHaveBeenLastCalledWith('off', 'stay', false);
  });

  it('cancels a queued target after failure and restores the last confirmed state', async () => {
    vi.useFakeTimers();

    const harness = createHarness('panel', {
      panelStates: ['Disarmed'],
    });
    harness.instanceMethods.setPanelStatus
      .mockImplementationOnce(() => new Promise((resolve) => {
        setTimeout(() => resolve({
          info: {
            message: 'ADT did not settle',
          },
          success: false,
        }), 1000);
      }))
      .mockImplementationOnce((_armFrom, armTo) => Promise.resolve({
        info: {
          confirmedArmValue: armTo,
        },
        success: true,
      }));
    harness.handler.updater();

    const setter = harness.recordFor(characteristic.SecuritySystemTargetState).setter;

    await expect(setter?.(characteristic.SecuritySystemTargetState.AWAY_ARM)).resolves.toBeUndefined();
    await vi.advanceTimersByTimeAsync(0);
    await expect(setter?.(characteristic.SecuritySystemTargetState.STAY_ARM)).resolves.toBeUndefined();

    await vi.advanceTimersByTimeAsync(1000);

    expect(harness.instanceMethods.setPanelStatus).toHaveBeenCalledOnce();
    expect(harness.loggerMethods.error).toHaveBeenCalledWith(expect.stringContaining('ADT did not settle'));
    expect(harness.recordFor(characteristic.SecuritySystemCurrentState).updateValue).toHaveBeenCalledWith(
      characteristic.SecuritySystemCurrentState.DISARMED,
    );
    expect(harness.recordFor(characteristic.SecuritySystemTargetState).updateValue).toHaveBeenCalledWith(
      characteristic.SecuritySystemTargetState.DISARM,
    );

    await expect(setter?.(characteristic.SecuritySystemTargetState.NIGHT_ARM)).resolves.toBeUndefined();
    await vi.advanceTimersByTimeAsync(0);

    await vi.waitFor(() => {
      expect(harness.instanceMethods.setPanelStatus).toHaveBeenCalledTimes(2);
    });
    expect(harness.instanceMethods.setPanelStatus).toHaveBeenLastCalledWith('off', 'night', false);
  });

  it('uses the confirmed panel state for a rapid follow-up request', async () => {
    vi.useFakeTimers();

    const harness = createHarness('panel', {
      panelStates: ['Disarmed'],
    });
    harness.instanceMethods.setPanelStatus
      .mockImplementationOnce(() => new Promise((resolve) => {
        setTimeout(() => resolve({
          info: {
            confirmedArmValue: 'away',
          },
          success: true,
        }), 1000);
      }))
      .mockImplementationOnce((_armFrom, armTo) => Promise.resolve({
        info: {
          confirmedArmValue: armTo,
        },
        success: true,
      }));
    harness.handler.updater();

    const setter = harness.recordFor(characteristic.SecuritySystemTargetState).setter;

    await expect(setter?.(characteristic.SecuritySystemTargetState.AWAY_ARM)).resolves.toBeUndefined();
    await vi.advanceTimersByTimeAsync(1000);
    await expect(setter?.(characteristic.SecuritySystemTargetState.DISARM)).resolves.toBeUndefined();
    await vi.advanceTimersByTimeAsync(0);

    await vi.waitFor(() => {
      expect(harness.instanceMethods.setPanelStatus).toHaveBeenCalledTimes(2);
    });
    expect(harness.instanceMethods.setPanelStatus).toHaveBeenLastCalledWith('away', 'off', false);
  });

  it('reconciles a failed request to a different ADT-confirmed physical state', async () => {
    const harness = createHarness('panel', {
      panelStates: ['Disarmed'],
    });
    harness.instanceMethods.setPanelStatus.mockResolvedValueOnce({
      info: {
        confirmedArmValue: 'stay',
        message: 'ADT confirmed stay instead of away',
      },
      success: false,
    });
    harness.handler.updater();
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    await expect(harness.recordFor(characteristic.SecuritySystemTargetState).setter?.(
      characteristic.SecuritySystemTargetState.AWAY_ARM,
    )).resolves.toBeUndefined();

    await vi.waitFor(() => {
      expect(harness.recordFor(characteristic.SecuritySystemTargetState).updateValue.mock.calls.at(-1)?.[0]).toMatchObject({
        hapStatus: hapStatus.OPERATION_TIMED_OUT,
      });
    });

    expect(harness.state.data.panelStatus?.panelStates).toEqual(['Armed Stay']);
    expect(harness.recordFor(characteristic.SecuritySystemCurrentState).updateValue).toHaveBeenCalledWith(
      characteristic.SecuritySystemCurrentState.STAY_ARM,
    );
    expect(harness.recordFor(characteristic.SecuritySystemTargetState).updateValue).toHaveBeenCalledWith(
      characteristic.SecuritySystemTargetState.STAY_ARM,
    );

    consoleError.mockRestore();
  });

  it('does not send a request when HomeKit selects the current panel state', async () => {
    const harness = createHarness('panel', {
      panelStates: ['Disarmed'],
    });
    harness.handler.updater();

    await harness.recordFor(characteristic.SecuritySystemTargetState).setter?.(
      characteristic.SecuritySystemTargetState.DISARM,
    );

    expect(harness.instanceMethods.setPanelStatus).not.toHaveBeenCalled();
  });

  it('surfaces invalid targets and unsuccessful panel requests as HAP errors', async () => {
    const invalidTarget = createHarness('panel');
    invalidTarget.handler.updater();
    const failedRequest = createHarness('panel');
    failedRequest.instanceMethods.setPanelStatus.mockResolvedValue({
      success: false,
    });
    failedRequest.handler.updater();
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    await expect(invalidTarget.recordFor(characteristic.SecuritySystemTargetState).setter?.(99)).rejects.toMatchObject({
      hapStatus: hapStatus.INVALID_VALUE_IN_REQUEST,
    });
    await expect(failedRequest.recordFor(characteristic.SecuritySystemTargetState).setter?.(
      characteristic.SecuritySystemTargetState.AWAY_ARM,
    )).resolves.toBeUndefined();

    await vi.waitFor(() => {
      expect(failedRequest.recordFor(characteristic.SecuritySystemTargetState).updateValue.mock.calls.at(-1)?.[0]).toMatchObject({
        hapStatus: hapStatus.OPERATION_TIMED_OUT,
      });
    });

    consoleError.mockRestore();
  });

  it('uses the panel switch to report and clear a ringing alarm', async () => {
    const harness = createHarness('panelSwitch', {
      panelStates: ['Armed Away'],
      panelStatuses: ['BURGLARY ALARM'],
    });
    harness.handler.updater();

    expect(harness.recordFor(characteristic.On).updateValue).toHaveBeenCalledWith(true);

    await harness.recordFor(characteristic.On).setter?.(false);

    expect(harness.instanceMethods.setPanelStatus).toHaveBeenCalledWith('away', 'off', true);
    await expect(harness.recordFor(characteristic.On).setter?.(true)).rejects.toMatchObject({
      hapStatus: hapStatus.SUCCESS,
    });
  });

  it('reports unavailable panel-switch state and failed alarm-clearing requests', async () => {
    const unavailable = createHarness('panelSwitch');
    unavailable.state.data.panelStatus = null;
    unavailable.handler.updater();

    expect(unavailable.recordFor(characteristic.On).updateValue.mock.calls.at(-1)?.[0]).toMatchObject({
      hapStatus: hapStatus.RESOURCE_BUSY,
    });
    await expect(unavailable.recordFor(characteristic.On).setter?.(false)).rejects.toMatchObject({
      hapStatus: hapStatus.RESOURCE_BUSY,
    });

    const failed = createHarness('panelSwitch', {
      panelStates: ['Armed Away'],
      panelStatuses: ['BURGLARY ALARM'],
    });
    failed.instanceMethods.setPanelStatus.mockResolvedValue({ success: false });
    failed.handler.updater();

    await expect(failed.recordFor(characteristic.On).setter?.(false)).rejects.toMatchObject({
      hapStatus: hapStatus.OPERATION_TIMED_OUT,
    });
  });

  it('clears the panel-switch busy state after a portal error', async () => {
    const harness = createHarness('panelSwitch', {
      panelStates: ['Armed Away'],
      panelStatuses: ['BURGLARY ALARM'],
    });
    harness.instanceMethods.setPanelStatus.mockRejectedValueOnce(new Error('Portal unavailable'));
    harness.handler.updater();

    const setter = harness.recordFor(characteristic.On).setter;

    await expect(setter?.(false)).rejects.toThrow('Portal unavailable');
    await expect(setter?.(false)).resolves.toBeUndefined();

    expect(harness.instanceMethods.setPanelStatus).toHaveBeenCalledTimes(2);
  });

  it('leaves the gateway service-free without logging an update error', () => {
    const harness = createHarness('gateway');

    harness.handler.updater();

    expect(harness.loggerMethods.error).not.toHaveBeenCalled();
  });

  it.each([
    'Sensor Problem',
    'Sensor Problems',
  ] as const)('does not trigger an active alarm when disarmed with %s and trouble buttons', (problemStatus) => {
    const panel = createHarness('panel', {
      armActions: ['disarm', 'arm-away', 'arm-stay'],
      panelStates: ['Disarmed'],
      panelStatuses: [problemStatus],
    });
    const panelSwitch = createHarness('panelSwitch', {
      state: panel.state,
    });

    panel.handler.updater();
    panelSwitch.handler.updater();

    expect(panel.recordFor(characteristic.SecuritySystemCurrentState).updateValue).toHaveBeenCalledWith(
      characteristic.SecuritySystemCurrentState.DISARMED,
    );
    expect(panel.recordFor(characteristic.SecuritySystemAlarmType).updateValue).toHaveBeenCalledWith(0);
    expect(panel.recordFor(characteristic.StatusFault).updateValue).toHaveBeenCalledWith(
      characteristic.StatusFault.GENERAL_FAULT,
    );
    expect(panel.recordFor(characteristic.StatusTampered).updateValue).toHaveBeenCalledWith(
      characteristic.StatusTampered.TAMPERED,
    );
    expect(panelSwitch.recordFor(characteristic.On).updateValue).toHaveBeenCalledWith(false);
  });

  it('does not trigger alarm ringing on a disarmed Uncleared Alarm while still allowing Clear Alarm', async () => {
    const panel = createHarness('panel', {
      armActions: ['clear-alarm'],
      panelStates: ['Disarmed'],
      panelStatuses: ['Uncleared Alarm'],
    });
    const panelSwitch = createHarness('panelSwitch', {
      state: panel.state,
    });

    panel.handler.updater();
    panelSwitch.handler.updater();

    expect(panel.recordFor(characteristic.SecuritySystemCurrentState).updateValue).toHaveBeenCalledWith(
      characteristic.SecuritySystemCurrentState.DISARMED,
    );
    expect(panel.recordFor(characteristic.SecuritySystemAlarmType).updateValue).toHaveBeenCalledWith(0);
    expect(panel.recordFor(characteristic.StatusFault).updateValue).toHaveBeenCalledWith(
      characteristic.StatusFault.GENERAL_FAULT,
    );
    expect(panelSwitch.recordFor(characteristic.On).updateValue).toHaveBeenCalledWith(false);

    await panelSwitch.recordFor(characteristic.On).setter?.(false);

    expect(panelSwitch.instanceMethods.setPanelStatus).toHaveBeenCalledWith('off', 'off', true);
  });

  it('clears stale alarm panelStatuses and armActions after disarming before the next sync poll', async () => {
    vi.useFakeTimers();

    const panel = createHarness('panel', {
      armActions: ['disarm'],
      panelStates: ['Armed Away'],
      panelStatuses: ['BURGLARY ALARM'],
    });
    const panelSwitch = createHarness('panelSwitch', {
      state: panel.state,
    });

    panel.handler.updater();
    panelSwitch.handler.updater();

    await expect(panel.recordFor(characteristic.SecuritySystemTargetState).setter?.(
      characteristic.SecuritySystemTargetState.DISARM,
    )).resolves.toBeUndefined();
    await vi.advanceTimersByTimeAsync(0);

    // Simulate an updater poll before the next syncCode refresh arrives.
    panel.handler.updater();
    panelSwitch.handler.updater();

    expect(panel.state.data.panelStatus?.panelStates).toEqual(['Disarmed']);
    expect(panel.state.data.panelStatus?.panelStatuses).toEqual(['All Quiet']);
    expect(panel.state.data.armActions).toEqual([]);
    expect(panel.recordFor(characteristic.SecuritySystemCurrentState).updateValue.mock.calls.at(-1)?.[0]).toBe(
      characteristic.SecuritySystemCurrentState.DISARMED,
    );
    expect(panel.recordFor(characteristic.SecuritySystemAlarmType).updateValue.mock.calls.at(-1)?.[0]).toBe(0);
    expect(panelSwitch.recordFor(characteristic.On).updateValue.mock.calls.at(-1)?.[0]).toBe(false);
  });

  it('keeps alarmType and Alarm Ringing off while a HomeKit panel disarm transition is in flight', async () => {
    vi.useFakeTimers();

    const panel = createHarness('panel', {
      armActions: ['disarm'],
      panelStates: ['Armed Away'],
      panelStatuses: ['All Quiet'],
    });
    const panelSwitch = createHarness('panelSwitch', {
      state: panel.state,
    });

    panel.instanceMethods.setPanelStatus.mockImplementationOnce(() => new Promise((resolve) => {
      setTimeout(() => resolve({
        info: {
          confirmedArmValue: 'off',
        },
        success: true,
      }), 5000);
    }));
    panel.handler.updater();
    panelSwitch.handler.updater();

    await expect(panel.recordFor(characteristic.SecuritySystemTargetState).setter?.(
      characteristic.SecuritySystemTargetState.DISARM,
    )).resolves.toBeUndefined();
    await vi.advanceTimersByTimeAsync(0);

    // Simulate a transitional portal poll arriving while disarm is still in flight.
    panel.state.data.panelStatus = {
      panelNotes: [],
      panelStates: ['Armed Away'],
      panelStatuses: ['BURGLARY ALARM'],
      rawData: { node: 'Armed Away. BURGLARY ALARM.', unknownPieces: [] },
    };

    panel.handler.updater();
    panelSwitch.handler.updater();

    expect(panel.recordFor(characteristic.SecuritySystemCurrentState).updateValue.mock.calls.at(-1)?.[0]).toBe(
      characteristic.SecuritySystemCurrentState.AWAY_ARM,
    );
    expect(panel.recordFor(characteristic.SecuritySystemAlarmType).updateValue.mock.calls.at(-1)?.[0]).toBe(0);
    expect(panelSwitch.recordFor(characteristic.On).updateValue.mock.calls.at(-1)?.[0]).toBe(false);

    await vi.advanceTimersByTimeAsync(5000);
  });

  it('clears stale alarm state after silencing an alarm via the panel switch', async () => {
    const panelSwitch = createHarness('panelSwitch', {
      armActions: ['disarm'],
      panelStates: ['Armed Away'],
      panelStatuses: ['BURGLARY ALARM'],
    });

    panelSwitch.handler.updater();
    expect(panelSwitch.recordFor(characteristic.On).updateValue).toHaveBeenCalledWith(true);

    await panelSwitch.recordFor(characteristic.On).setter?.(false);

    panelSwitch.handler.updater();

    expect(panelSwitch.state.data.panelStatus?.panelStates).toEqual(['Disarmed']);
    expect(panelSwitch.state.data.panelStatus?.panelStatuses).toEqual(['All Quiet']);
    expect(panelSwitch.state.data.armActions).toEqual([]);
    expect(panelSwitch.recordFor(characteristic.On).updateValue.mock.calls.at(-1)?.[0]).toBe(false);
  });

  it('preserves non-alarm panel statuses when clearing stale alarms on disarm', async () => {
    vi.useFakeTimers();

    const panel = createHarness('panel', {
      armActions: ['disarm'],
      panelStates: ['Armed Away'],
      panelStatuses: ['BURGLARY ALARM', 'Sensor Problem'],
    });
    const panelSwitch = createHarness('panelSwitch', {
      state: panel.state,
    });

    panel.handler.updater();
    panelSwitch.handler.updater();

    await expect(panel.recordFor(characteristic.SecuritySystemTargetState).setter?.(
      characteristic.SecuritySystemTargetState.DISARM,
    )).resolves.toBeUndefined();
    await vi.advanceTimersByTimeAsync(0);

    panel.handler.updater();
    panelSwitch.handler.updater();

    expect(panel.state.data.panelStatus?.panelStates).toEqual(['Disarmed']);
    expect(panel.state.data.panelStatus?.panelStatuses).toEqual(['Sensor Problem']);
    expect(panel.state.data.armActions).toEqual([]);
    expect(panel.recordFor(characteristic.SecuritySystemCurrentState).updateValue.mock.calls.at(-1)?.[0]).toBe(
      characteristic.SecuritySystemCurrentState.DISARMED,
    );
    expect(panel.recordFor(characteristic.SecuritySystemAlarmType).updateValue.mock.calls.at(-1)?.[0]).toBe(0);
    expect(panel.recordFor(characteristic.StatusFault).updateValue.mock.calls.at(-1)?.[0]).toBe(
      characteristic.StatusFault.GENERAL_FAULT,
    );
    expect(panel.recordFor(characteristic.StatusTampered).updateValue.mock.calls.at(-1)?.[0]).toBe(
      characteristic.StatusTampered.TAMPERED,
    );
    expect(panelSwitch.recordFor(characteristic.On).updateValue.mock.calls.at(-1)?.[0]).toBe(false);
  });

  it('does not wipe active alarms on successful or failed arming requests', async () => {
    vi.useFakeTimers();

    const successfulArm = createHarness('panel', {
      armActions: ['disarm'],
      panelStates: ['Disarmed'],
      panelStatuses: ['BURGLARY ALARM'],
    });
    successfulArm.state.data.syncCode = '2-0-0';
    successfulArm.handler.updater();

    await expect(successfulArm.recordFor(characteristic.SecuritySystemTargetState).setter?.(
      characteristic.SecuritySystemTargetState.AWAY_ARM,
    )).resolves.toBeUndefined();
    await vi.advanceTimersByTimeAsync(0);

    expect(successfulArm.state.data.panelStatus?.panelStatuses).toEqual(['BURGLARY ALARM']);
    expect(successfulArm.state.data.syncCode).toBe('2-0-0');

    const failedArm = createHarness('panel', {
      armActions: ['disarm'],
      panelStates: ['Disarmed'],
      panelStatuses: ['BURGLARY ALARM'],
    });
    failedArm.state.data.syncCode = '3-0-0';
    failedArm.instanceMethods.setPanelStatus.mockResolvedValueOnce({
      info: {
        confirmedArmValue: 'off',
        message: 'ADT rejected arming',
      },
      success: false,
    });
    failedArm.handler.updater();
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    await expect(failedArm.recordFor(characteristic.SecuritySystemTargetState).setter?.(
      characteristic.SecuritySystemTargetState.AWAY_ARM,
    )).resolves.toBeUndefined();
    await vi.advanceTimersByTimeAsync(0);

    expect(failedArm.state.data.panelStatus?.panelStatuses).toEqual(['BURGLARY ALARM']);
    expect(failedArm.state.data.syncCode).toBe('3-0-0');

    consoleError.mockRestore();
  });

  it('does not wipe a newer active alarm polled mid-flight during disarm and invalidates syncCode on optimistic clear', async () => {
    vi.useFakeTimers();

    // Case 1: No newer poll arrives -> optimistic clear runs and invalidates syncCode.
    const cleanDisarm = createHarness('panel', {
      armActions: ['disarm'],
      panelStates: ['Armed Away'],
      panelStatuses: ['BURGLARY ALARM'],
    });
    cleanDisarm.state.data.syncCode = '2-0-0';
    cleanDisarm.handler.updater();

    await expect(cleanDisarm.recordFor(characteristic.SecuritySystemTargetState).setter?.(
      characteristic.SecuritySystemTargetState.DISARM,
    )).resolves.toBeUndefined();
    await vi.advanceTimersByTimeAsync(0);

    expect(cleanDisarm.state.data.panelStatus?.panelStatuses).toEqual(['All Quiet']);
    expect(cleanDisarm.state.data.syncCode).toBeNull();

    // Case 2: Newer poll replaces panelStatus mid-flight with a fresh FIRE ALARM -> must NOT be wiped.
    const racedDisarm = createHarness('panel', {
      armActions: ['disarm'],
      panelStates: ['Armed Away'],
      panelStatuses: ['BURGLARY ALARM'],
    });
    racedDisarm.state.data.syncCode = '4-0-0';
    racedDisarm.instanceMethods.setPanelStatus.mockImplementationOnce(() => new Promise((resolve) => {
      setTimeout(() => resolve({
        info: {
          confirmedArmValue: 'off',
        },
        success: true,
      }), 1000);
    }));
    racedDisarm.handler.updater();

    await expect(racedDisarm.recordFor(characteristic.SecuritySystemTargetState).setter?.(
      characteristic.SecuritySystemTargetState.DISARM,
    )).resolves.toBeUndefined();
    await vi.advanceTimersByTimeAsync(0);

    // A newer sync poll replaces panelStatus while disarm is in flight.
    racedDisarm.state.data.panelStatus = {
      panelNotes: [],
      panelStates: ['Disarmed'],
      panelStatuses: ['FIRE ALARM'],
      rawData: { node: 'Disarmed. FIRE ALARM.', unknownPieces: [] },
    };

    await vi.advanceTimersByTimeAsync(1000);

    expect(racedDisarm.state.data.panelStatus?.panelStatuses).toEqual(['FIRE ALARM']);
    expect(racedDisarm.recordFor(characteristic.SecuritySystemAlarmType).updateValue.mock.calls.at(-1)?.[0]).toBe(1);
  });

  it('restores SecuritySystemAlarmType and invalidates syncCode when a disarm fails', async () => {
    vi.useFakeTimers();

    const panel = createHarness('panel', {
      armActions: ['disarm'],
      panelStates: ['Armed Away'],
      panelStatuses: ['BURGLARY ALARM'],
    });
    panel.state.data.syncCode = '5-0-0';
    panel.instanceMethods.setPanelStatus.mockResolvedValueOnce({
      info: {
        message: 'ADT disarm timed out',
      },
      success: false,
    });
    panel.handler.updater();
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    await expect(panel.recordFor(characteristic.SecuritySystemTargetState).setter?.(
      characteristic.SecuritySystemTargetState.DISARM,
    )).resolves.toBeUndefined();
    await vi.advanceTimersByTimeAsync(0);

    expect(panel.state.data.syncCode).toBeNull();
    expect(panel.recordFor(characteristic.SecuritySystemAlarmType).updateValue.mock.calls.at(-1)?.[0]).toBe(1);

    consoleError.mockRestore();
  });
});
