import type { LanguageCode, TextRecord, TranslationResult } from '../shared/types';

export interface TranslationProvider {
  readonly name: string;

  translateBatch(input: {
    readonly requestId: string;
    readonly sourceLanguage: LanguageCode | 'auto';
    readonly targetLanguage: LanguageCode;
    readonly records: readonly TextRecord[];
  }): Promise<readonly TranslationResult[]>;
}
