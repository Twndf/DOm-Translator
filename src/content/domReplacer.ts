import type { TranslationResult } from '../shared/types';

export class DomReplacer {
  apply(_results: readonly TranslationResult[]): number {
    return 0;
  }

  restoreOriginals(): number {
    return 0;
  }
}
