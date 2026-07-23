import { create } from 'zustand';
import { DEFAULT_SETTINGS, type Settings, type SettingsKey } from '@/types/settings';
import { getAllSettings, setSetting } from '@/services/settingsRepository';

interface SettingsState {
  settings: Settings;
  isHydrated: boolean;
  hydrate: () => Promise<void>;
  update: <K extends SettingsKey>(key: K, value: Settings[K]) => Promise<void>;
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  settings: DEFAULT_SETTINGS,
  isHydrated: false,
  hydrate: async () => {
    const settings = await getAllSettings();
    set({ settings, isHydrated: true });
  },
  update: async (key, value) => {
    set({ settings: { ...get().settings, [key]: value } });
    await setSetting(key, value);
  },
}));
