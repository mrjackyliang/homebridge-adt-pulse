import { zodResolver } from '@hookform/resolvers/zod';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { platformConfig } from '../../../../packages/homebridge-adt-pulse/src/lib/schema';
import SettingsFingerprint from './settings-fingerprint';
import SettingsGeneral from './settings-general';
import SettingsLogin from './settings-login';
import SettingsPlugin from './settings-plugin';
import SettingsSensors from './settings-sensors';

import type {
  Pages_Settings_Settings_Config,
  Pages_Settings_Settings_Configs,
  Pages_Settings_Settings_Control,
  Pages_Settings_Settings_Form,
  Pages_Settings_Settings_FormChanges,
  Pages_Settings_Settings_GetValues,
  Pages_Settings_Settings_ParsedChanges,
  Pages_Settings_Settings_Props,
  Pages_Settings_Settings_Props_Homebridge,
  Pages_Settings_Settings_Props_SetView,
  Pages_Settings_Settings_Ready,
  Pages_Settings_Settings_ReadyState,
  Pages_Settings_Settings_Reset,
  Pages_Settings_Settings_Returns,
  Pages_Settings_Settings_SetReady,
  Pages_Settings_Settings_SetTab,
  Pages_Settings_Settings_SetValue,
  Pages_Settings_Settings_Tab,
  Pages_Settings_Settings_TabState,
  Pages_Settings_Settings_Watch,
} from '../types/pages/settings.d.ts';

/**
 * Pages - Settings - Settings.
 *
 * Renders the tabbed settings editor for the plugin config UI and keeps the
 * Homebridge plugin config synchronized with the form as users make changes.
 *
 * @constructor
 *
 * @returns {Pages_Settings_Settings_Returns}
 *
 * @since 1.0.0
 */
function Settings(props: Pages_Settings_Settings_Props): Pages_Settings_Settings_Returns {
  const homebridge: Pages_Settings_Settings_Props_Homebridge = props['homebridge'];
  const setView: Pages_Settings_Settings_Props_SetView = props['setView'];

  const form: Pages_Settings_Settings_Form = useForm<z.input<typeof platformConfig>, unknown, z.output<typeof platformConfig>>({
    mode: 'onTouched',
    defaultValues: {
      platform: 'ADTPulse',
      name: 'ADT Pulse',
      subdomain: 'portal',
      username: '',
      password: '',
      fingerprint: '',
      mode: 'normal',
      speed: 1,
      options: [],
      sensors: [],
    },

    resolver: zodResolver(platformConfig),
  });
  const control: Pages_Settings_Settings_Control = form.control;
  const getValues: Pages_Settings_Settings_GetValues = form.getValues;
  const reset: Pages_Settings_Settings_Reset = form.reset;
  const setValue: Pages_Settings_Settings_SetValue = form.setValue;
  const watch: Pages_Settings_Settings_Watch = form.watch;
  const readyState: Pages_Settings_Settings_ReadyState = useState<Pages_Settings_Settings_Ready>(false);
  const ready: Pages_Settings_Settings_Ready = readyState[0];
  const setReady: Pages_Settings_Settings_SetReady = readyState[1];
  const tabState: Pages_Settings_Settings_TabState = useState<Pages_Settings_Settings_Tab>('general');
  const tab: Pages_Settings_Settings_Tab = tabState[0];
  const setTab: Pages_Settings_Settings_SetTab = tabState[1];

  const formChanges: Pages_Settings_Settings_FormChanges = watch();

  useEffect(() => {
    (async () => {
      if (homebridge === undefined) {
        setReady(true);

        return;
      }

      homebridge.showSpinner();

      const configs: Pages_Settings_Settings_Configs = await homebridge.getPluginConfig();
      const config: Pages_Settings_Settings_Config = configs[0] ?? {};

      // Set the most up-to-date config.
      reset(_.merge({
        platform: 'ADTPulse' as const,
        name: 'ADT Pulse',
        subdomain: 'portal' as const,
        username: '',
        password: '',
        fingerprint: '',
        mode: 'normal' as const,
        speed: 1 as const,
        options: [],
        sensors: [],
      }, config));

      // In case the previous view was classic settings.
      homebridge.hideSchemaForm();

      // Making sure the UI does not randomly flash.
      await new Promise((resolve) => {
        setTimeout(resolve, 500);

        return;
      });

      // Once the schema form hides, set the view to "ready".
      setReady(true);

      homebridge.hideSpinner();

      return;
    })();

    return;
  }, [
    homebridge,
    reset,
    setReady,
  ]);

  useEffect(() => {
    (async () => {
      if (homebridge === undefined) {
        return;
      }

      const parsedChanges: Pages_Settings_Settings_ParsedChanges = platformConfig.safeParse(formChanges);

      if (parsedChanges.success === true) {
        await homebridge.updatePluginConfig([parsedChanges.data]);
      }

      return;
    })();

    return;
  }, [
    formChanges,
    homebridge,
  ]);

  if (ready === true) {
    return (
      <>
        <ul className="nav nav-tabs nav-fill mb-3" id="settings-tab" role="tablist">
          <li className="nav-item" role="presentation">
            <button type="button" className={(tab === 'general') ? 'nav-link active' : 'nav-link'} id="settings-general-tab" role="tab" aria-controls="settings-general" aria-selected={tab === 'general'} onClick={() => setTab('general')}>General</button>
          </li>
          <li className="nav-item" role="presentation">
            <button type="button" className={(tab === 'login') ? 'nav-link active' : 'nav-link'} id="settings-login-tab" role="tab" aria-controls="settings-login" aria-selected={tab === 'login'} onClick={() => setTab('login')}>Login</button>
          </li>
          <li className="nav-item" role="presentation">
            <button type="button" className={(tab === 'fingerprint') ? 'nav-link active' : 'nav-link'} id="settings-fingerprint-tab" role="tab" aria-controls="settings-fingerprint" aria-selected={tab === 'fingerprint'} onClick={() => setTab('fingerprint')}>Fingerprint</button>
          </li>
          <li className="nav-item" role="presentation">
            <button type="button" className={(tab === 'sensors') ? 'nav-link active' : 'nav-link'} id="settings-sensors-tab" role="tab" aria-controls="settings-sensors" aria-selected={tab === 'sensors'} onClick={() => setTab('sensors')}>Sensors</button>
          </li>
          <li className="nav-item" role="presentation">
            <button type="button" className={(tab === 'plugin') ? 'nav-link active' : 'nav-link'} id="settings-plugin-tab" role="tab" aria-controls="settings-plugin" aria-selected={tab === 'plugin'} onClick={() => setTab('plugin')}>Plugin</button>
          </li>
        </ul>
        <div className="tab-content" id="settings-tab-content">
          <div className={(tab === 'general') ? 'tab-pane show active' : 'tab-pane'} id="settings-general" role="tabpanel" aria-labelledby="settings-general-tab" hidden={tab !== 'general'}>
            <SettingsGeneral control={control} getValues={getValues} setValue={setValue} />
          </div>
          <div className={(tab === 'login') ? 'tab-pane show active' : 'tab-pane'} id="settings-login" role="tabpanel" aria-labelledby="settings-login-tab" hidden={tab !== 'login'}>
            <SettingsLogin control={control} getValues={getValues} />
          </div>
          <div className={(tab === 'fingerprint') ? 'tab-pane show active' : 'tab-pane'} id="settings-fingerprint" role="tabpanel" aria-labelledby="settings-fingerprint-tab" hidden={tab !== 'fingerprint'}>
            <SettingsFingerprint fingerprint={getValues('fingerprint')} />
          </div>
          <div className={(tab === 'sensors') ? 'tab-pane show active' : 'tab-pane'} id="settings-sensors" role="tabpanel" aria-labelledby="settings-sensors-tab" hidden={tab !== 'sensors'}>
            <SettingsSensors control={control} />
          </div>
          <div className={(tab === 'plugin') ? 'tab-pane show active' : 'tab-pane'} id="settings-plugin" role="tabpanel" aria-labelledby="settings-plugin-tab" hidden={tab !== 'plugin'}>
            <SettingsPlugin homebridge={homebridge} setView={setView} />
          </div>
        </div>
      </>
    );
  }

  return null;
}

export default Settings;
