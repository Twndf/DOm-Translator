const SKIPPED_TAGS = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE', 'NOSCRIPT', 'TEXTAREA']);
const URL_PATTERN = /^https?:\/\/|^www\./i;
const NUMBER_PATTERN = /^[\d\s.,:;()+-]+$/;

export function shouldTranslateText(text: string): boolean {
  const value = text.trim();

  if (value.length === 0) {
    return false;
  }

  if (NUMBER_PATTERN.test(value)) {
    return false;
  }

  return !URL_PATTERN.test(value);
}

export function shouldSkipElement(element: Element): boolean {
  if (SKIPPED_TAGS.has(element.tagName)) {
    return true;
  }

  if (element.closest('.notranslate,[translate="no"]')) {
    return true;
  }

  return false;
}
