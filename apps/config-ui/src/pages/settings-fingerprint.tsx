import React from 'react';

import FingerprintTable from '../components/fingerprint-table';

import type {
  Pages_SettingsFingerprint_SettingsFingerprint_Props,
  Pages_SettingsFingerprint_SettingsFingerprint_Props_Fingerprint,
  Pages_SettingsFingerprint_SettingsFingerprint_Returns,
} from '../types/pages/settings-fingerprint.d.ts';

/**
 * Pages - Settings Fingerprint - Settings Fingerprint.
 *
 * Renders the settings page section that lets users inspect the browser
 * fingerprint tied to their account, delegating the display of its
 * contents to the fingerprint table component.
 *
 * @constructor
 *
 * @returns {Pages_SettingsFingerprint_SettingsFingerprint_Returns}
 *
 * @since 1.0.0
 */
function SettingsFingerprint(props: Pages_SettingsFingerprint_SettingsFingerprint_Props): Pages_SettingsFingerprint_SettingsFingerprint_Returns {
  const fingerprint: Pages_SettingsFingerprint_SettingsFingerprint_Props_Fingerprint = props['fingerprint'];

  if (fingerprint !== '' || import.meta.env.DEV === true) {
    return (
      <>
        <p className="help-block">This section allows you to explore the contents of the randomly generated browser fingerprint used with your account. If you would like to refresh your fingerprint, re-run the setup wizard located in the &quot;System&quot; tab.</p>
        <FingerprintTable fingerprint={fingerprint} />
      </>
    );
  }

  return null;
}

export default SettingsFingerprint;
