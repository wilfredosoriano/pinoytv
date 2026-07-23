export type Appearance = 'dark';

export interface Settings {
  appearance: Appearance;
  playbackAutoplay: boolean;
  dataSaverEnabled: boolean;
  parentalControlEnabled: boolean;
  autoCheckStreamsEnabled: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  appearance: 'dark',
  playbackAutoplay: true,
  dataSaverEnabled: false,
  parentalControlEnabled: false,
  autoCheckStreamsEnabled: true,
};

export type SettingsKey = keyof Settings;
