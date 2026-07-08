import { QUEUE_DEFAULTS } from '../shared/constants';
import type { TranslationProvider } from '../providers/TranslationProvider';
import type { TranslationCache } from '../storage/TranslationCache';
import type { TranslationRequest, TranslationResult } from '../shared/types';

type QueueState = 'idle' | 'waiting' | 'running';

export class TranslationQueue {
  private state: QueueState = 'idle';
  private debounceTimer: ReturnType<typeof setTimeout> | undefined;
  private latestRequestId: string | undefined;

  constructor(
    private readonly provider: TranslationProvider,
    private readonly cache: TranslationCache,
  ) {}

  enqueue(request: TranslationRequest): Promise<readonly TranslationResult[]> {
    this.latestRequestId = request.requestId;
    this.state = 'waiting';

    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }

    return new Promise((resolve) => {
      this.debounceTimer = setTimeout(() => {
        void this.run(request).then(resolve);
      }, QUEUE_DEFAULTS.debounceMs);
    });
  }

  isStale(requestId: string): boolean {
    return this.latestRequestId !== requestId;
  }

  private async run(request: TranslationRequest): Promise<readonly TranslationResult[]> {
    this.state = 'running';

    const cachedResults: TranslationResult[] = [];
    const missingRecords = [];

    for (const record of request.records) {
      const cached = await this.cache.get(record.originalText, request.targetLanguage);

      if (cached) {
        cachedResults.push({
          requestId: request.requestId,
          recordId: record.id,
          originalText: record.originalText,
          translatedText: cached.translatedText,
          targetLanguage: request.targetLanguage,
          fromCache: true,
        });
      } else {
        missingRecords.push(record);
      }
    }

    const providerResults = await this.provider.translateBatch({
      requestId: request.requestId,
      sourceLanguage: request.sourceLanguage,
      targetLanguage: request.targetLanguage,
      records: missingRecords.slice(0, QUEUE_DEFAULTS.maxBatchSize),
    });

    await Promise.all(
      providerResults.map((result) =>
        this.cache.set(result.originalText, result.targetLanguage, result.translatedText),
      ),
    );

    this.state = 'idle';

    if (this.isStale(request.requestId)) {
      return [];
    }

    return [...cachedResults, ...providerResults];
  }

  getState(): QueueState {
    return this.state;
  }
}
