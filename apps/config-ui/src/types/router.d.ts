import type { IHomebridgePluginUi, PluginConfig } from '@homebridge/plugin-ui-utils/dist/ui.interface';
import type React from 'react';

import type { Shared_CurrentView } from './shared.d.ts';

/**
 * Router - Router.
 *
 * @since 1.0.0
 */
export type Router_Router_Props_Homebridge = IHomebridgePluginUi | undefined;

export type Router_Router_Props = {
  homebridge: Router_Router_Props_Homebridge;
};

export type Router_Router_Returns = React.JSX.Element;

export type Router_Router_View = Shared_CurrentView;

export type Router_Router_ViewState = [Router_Router_View, Router_Router_SetView];

export type Router_Router_SetView = React.Dispatch<React.SetStateAction<Router_Router_View>>;

export type Router_Router_Configs = PluginConfig[];
