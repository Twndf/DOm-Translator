export const APP_NAME = 'Browser Translator';

export const DEFAULT_TARGET_LANGUAGE = 'en';

export const SUPPORTED_TARGET_LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Spanish' },
  { code: 'de', label: 'German' },
  { code: 'fr', label: 'French' },
  { code: 'it', label: 'Italian' },
  { code: 'pt', label: 'Portuguese' },
  { code: 'ru', label: 'Russian' },
] as const;

export const TRANSLATABLE_ATTRIBUTES = ['placeholder', 'title', 'alt', 'aria-label'] as const;

export const QUEUE_DEFAULTS = {
  debounceMs: 150,
  maxBatchSize: 40,
} as const;

export const CACHE_DEFAULTS = {
  ttlMs: 1000 * 60 * 60 * 24 * 30,
} as const;
