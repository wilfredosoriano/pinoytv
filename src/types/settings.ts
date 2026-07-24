export interface Settings {
  playbackAutoplay: boolean;
  dataSaverEnabled: boolean;
  autoCheckStreamsEnabled: boolean;
  liveNotificationsEnabled: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  playbackAutoplay: true,
  dataSaverEnabled: false,
  autoCheckStreamsEnabled: true,
  liveNotificationsEnabled: false,
};

export type SettingsKey = keyof Settings;
