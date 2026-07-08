import type { TranslationResult } from '../shared/types';
import type { TranslationProvider } from './TranslationProvider';

export class MockTranslationProvider implements TranslationProvider {
  readonly name = 'mock';

  async translateBatch(
    input: Parameters<TranslationProvider['translateBatch']>[0],
  ): Promise<readonly TranslationResult[]> {
    return input.records.map((record) => ({
      requestId: input.requestId,
      recordId: record.id,
      originalText: record.originalText,
      translatedText: `[${input.targetLanguage}] ${record.originalText}`,
      targetLanguage: input.targetLanguage,
      fromCache: false,
    }));
  }
}
