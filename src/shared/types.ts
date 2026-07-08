import type { TRANSLATABLE_ATTRIBUTES } from './constants';

export type LanguageCode = string;
export type RequestId = string;
export type TextRecordId = string;
export type CacheKey = string;

export type TextRecordKind = 'text-node' | 'attribute';

export type TranslatableAttribute = (typeof TRANSLATABLE_ATTRIBUTES)[number];

export interface TextRecord {
  readonly id: TextRecordId;
  readonly kind: TextRecordKind;
  readonly originalText: string;
  readonly currentText: string;
  readonly targetLanguage: LanguageCode;
  readonly nodePath: string;
  readonly attributeName?: TranslatableAttribute;
  readonly translated: boolean;
}

export interface TranslationRequest {
  readonly requestId: RequestId;
  readonly sourceLanguage: LanguageCode | 'auto';
  readonly targetLanguage: LanguageCode;
  readonly records: readonly TextRecord[];
  readonly createdAt: number;
}

export interface TranslationResult {
  readonly requestId: RequestId;
  readonly recordId: TextRecordId;
  readonly originalText: string;
  readonly translatedText: string;
  readonly targetLanguage: LanguageCode;
  readonly fromCache: boolean;
}

export interface UserSettings {
  readonly sourceLanguage: LanguageCode | 'auto';
  readonly targetLanguage: LanguageCode;
  readonly enabledSites: readonly string[];
  readonly disabledSites: readonly string[];
}

export interface CacheEntry {
  readonly key: CacheKey;
  readonly originalText: string;
  readonly targetLanguage: LanguageCode;
  readonly translatedText: string;
  readonly createdAt: number;
  readonly expiresAt: number;
}

export interface PageStatus {
  readonly translated: boolean;
  readonly sourceLanguage: LanguageCode | 'auto';
  readonly targetLanguage: LanguageCode;
  readonly recordCount: number;
}
