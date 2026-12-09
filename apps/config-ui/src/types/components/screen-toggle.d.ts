import type { IHomebridgePluginUi } from '@homebridge/plugin-ui-utils/dist/ui.interface';
import type React from 'react';

import type { Shared_CurrentView } from '../shared.d.ts';

/**
 * Components - Screen Toggle - Screen Toggle.
 *
 * @since 1.0.0
 */
export type Components_ScreenToggle_ScreenToggle_Props_Children = React.ReactNode;

export type Components_ScreenToggle_ScreenToggle_Props_Homebridge = IHomebridgePluginUi | undefined;

export type Components_ScreenToggle_ScreenToggle_Props_SetView = React.Dispatch<React.SetStateAction<Shared_CurrentView>>;

export type Components_ScreenToggle_ScreenToggle_Props_View = Shared_CurrentView;

export type Components_ScreenToggle_ScreenToggle_Props = {
  children: Components_ScreenToggle_ScreenToggle_Props_Children;
  homebridge: Components_ScreenToggle_ScreenToggle_Props_Homebridge;
  setView: Components_ScreenToggle_ScreenToggle_Props_SetView;
  view: Components_ScreenToggle_ScreenToggle_Props_View;
};

export type Components_ScreenToggle_ScreenToggle_Returns = React.ReactNode;

export type Components_ScreenToggle_ScreenToggle_ThemeState = [Components_ScreenToggle_ScreenToggle_Theme, Components_ScreenToggle_ScreenToggle_SetTheme];

export type Components_ScreenToggle_ScreenToggle_Theme = string;

export type Components_ScreenToggle_ScreenToggle_SetTheme = React.Dispatch<React.SetStateAction<Components_ScreenToggle_ScreenToggle_Theme>>;

export type Components_ScreenToggle_ScreenToggle_Root = HTMLElement | null;

export type Components_ScreenToggle_ScreenToggle_Mount = Element | null;

export type Components_ScreenToggle_ScreenToggle_Background = string;
