import { DEFAULT_TARGET_LANGUAGE } from '../shared/constants';
import type { UserSettings } from '../shared/types';

const SETTINGS_KEY = 'browserTranslator.settings';

const DEFAULT_SETTINGS: UserSettings = {
  sourceLanguage: 'auto',
  targetLanguage: DEFAULT_TARGET_LANGUAGE,
  enabledSites: [],
  disabledSites: [],
};

export class SettingsStorage {
  async get(): Promise<UserSettings> {
    const result = await chrome.storage.local.get(SETTINGS_KEY);
    const value = result[SETTINGS_KEY] as UserSettings | undefined;

    return value ?? DEFAULT_SETTINGS;
  }

  async save(settings: UserSettings): Promise<void> {
    await chrome.storage.local.set({
      [SETTINGS_KEY]: settings,
    });
  }
}
