import { CACHE_DEFAULTS } from '../shared/constants';
import { createCacheKey } from '../shared/hash';
import type { CacheEntry, LanguageCode } from '../shared/types';

const CACHE_PREFIX = 'browserTranslator.cache.';

export class TranslationCache {
  async get(originalText: string, targetLanguage: LanguageCode): Promise<CacheEntry | null> {
    const key = await createCacheKey(originalText, targetLanguage);
    const result = await chrome.storage.local.get(CACHE_PREFIX + key);
    const entry = result[CACHE_PREFIX + key] as CacheEntry | undefined;

    if (!entry) {
      return null;
    }

    if (entry.expiresAt <= Date.now()) {
      await chrome.storage.local.remove(CACHE_PREFIX + key);
      return null;
    }

    return entry;
  }

  async set(
    originalText: string,
    targetLanguage: LanguageCode,
    translatedText: string,
  ): Promise<void> {
    const key = await createCacheKey(originalText, targetLanguage);
    const now = Date.now();
    const entry: CacheEntry = {
      key,
      originalText,
      targetLanguage,
      translatedText,
      createdAt: now,
      expiresAt: now + CACHE_DEFAULTS.ttlMs,
    };

    await chrome.storage.local.set({
      [CACHE_PREFIX + key]: entry,
    });
  }
}
