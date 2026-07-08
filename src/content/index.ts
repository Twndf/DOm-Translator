import { DomCollector } from './domCollector';
import { DomReplacer } from './domReplacer';
import { MessageType, type AppMessage, type AppMessageResponse } from '../shared/messages';
import type { PageStatus } from '../shared/types';

const collector = new DomCollector();
const replacer = new DomReplacer();

let pageStatus: PageStatus = {
  translated: false,
  sourceLanguage: 'auto',
  targetLanguage: 'en',
  recordCount: 0,
};

chrome.runtime.onMessage.addListener(
  (message: AppMessage, _sender, sendResponse: (response: AppMessageResponse) => void) => {
    if (message.type === MessageType.CollectText) {
      const records = collector.collect(document.body, message.payload.request.targetLanguage);
      pageStatus = {
        translated: false,
        sourceLanguage: message.payload.request.sourceLanguage,
        targetLanguage: message.payload.request.targetLanguage,
        recordCount: records.length,
      };
      sendResponse({ ok: true, data: records });
      return;
    }

    if (message.type === MessageType.ApplyTranslations) {
      replacer.apply(message.payload.results);
      pageStatus = { ...pageStatus, translated: true };
      sendResponse({ ok: true, data: message.payload.results });
      return;
    }

    if (message.type === MessageType.RestorePage) {
      replacer.restoreOriginals();
      pageStatus = { ...pageStatus, translated: false };
      sendResponse({ ok: true, data: { restored: true } });
      return;
    }

    if (message.type === MessageType.GetPageStatus) {
      sendResponse({ ok: true, data: pageStatus });
    }
  },
);
