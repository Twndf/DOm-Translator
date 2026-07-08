import { TRANSLATABLE_ATTRIBUTES } from '../shared/constants';
import type { LanguageCode, TextRecord } from '../shared/types';
import { shouldSkipElement, shouldTranslateText } from './textFilter';

export class DomCollector {
  collect(root: ParentNode, targetLanguage: LanguageCode): readonly TextRecord[] {
    const records: TextRecord[] = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);

    while (walker.nextNode()) {
      const node = walker.currentNode;
      const parent = node.parentElement;

      if (!parent || shouldSkipElement(parent) || !shouldTranslateText(node.textContent ?? '')) {
        continue;
      }

      records.push({
        id: `text-${records.length}`,
        kind: 'text-node',
        originalText: node.textContent ?? '',
        currentText: node.textContent ?? '',
        targetLanguage,
        nodePath: this.getNodePath(parent),
        translated: false,
      });
    }

    for (const element of Array.from(document.querySelectorAll<HTMLElement>('*'))) {
      if (shouldSkipElement(element)) {
        continue;
      }

      for (const attributeName of TRANSLATABLE_ATTRIBUTES) {
        const value = element.getAttribute(attributeName);

        if (!value || !shouldTranslateText(value)) {
          continue;
        }

        records.push({
          id: `attr-${records.length}`,
          kind: 'attribute',
          originalText: value,
          currentText: value,
          targetLanguage,
          nodePath: this.getNodePath(element),
          attributeName,
          translated: false,
        });
      }
    }

    return records;
  }

  private getNodePath(element: Element): string {
    const parts: string[] = [];
    let current: Element | null = element;

    while (current && current !== document.documentElement) {
      const parent: Element | null = current.parentElement;
      const index = parent ? Array.from(parent.children).indexOf(current) : 0;
      parts.unshift(`${current.tagName.toLowerCase()}:nth-child(${index + 1})`);
      current = parent;
    }

    return parts.join(' > ');
  }
}
