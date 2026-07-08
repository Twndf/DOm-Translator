import { TranslationQueue } from './TranslationQueue';
import { MockTranslationProvider } from '../providers/MockTranslationProvider';
import { MessageType, type AppMessage, type AppMessageResponse } from '../shared/messages';
import type { TextRecord, TranslationRequest } from '../shared/types';
import { SettingsStorage } from '../storage/SettingsStorage';
import { TranslationCache } from '../storage/TranslationCache';

const settingsStorage = new SettingsStorage();
const queue = new TranslationQueue(new MockTranslationProvider(), new TranslationCache());

chrome.runtime.onInstalled.addListener(() => {
  void settingsStorage.get();
});

chrome.runtime.onMessage.addListener(
  (message: AppMessage, sender, sendResponse: (response: AppMessageResponse) => void) => {
    void handleMessage(message, sender).then(sendResponse);
    return true;
  },
);

async function handleMessage(
  message: AppMessage,
  sender: chrome.runtime.MessageSender,
): Promise<AppMessageResponse> {
  try {
    if (message.type === MessageType.GetSettings) {
      return { ok: true, data: await settingsStorage.get() };
    }

    if (message.type === MessageType.SaveSettings) {
      const current = await settingsStorage.get();
      await settingsStorage.save({
        ...current,
        targetLanguage: message.payload.targetLanguage,
      });
      return { ok: true, data: { saved: true } };
    }

    if (message.type === MessageType.TranslatePage) {
      const tabId = sender.tab?.id ?? (await getActiveTabId());
      const settings = await settingsStorage.get();
      const request = createRequest(message.payload.targetLanguage, settings.sourceLanguage);
      const records = await sendToTab<readonly TextRecord[]>(tabId, {
        type: MessageType.CollectText,
        payload: { request },
      });
      const results = await queue.enqueue({ ...request, records });

      if (results.length > 0) {
        await sendToTab(tabId, {
          type: MessageType.ApplyTranslations,
          payload: { results },
        });
      }

      return { ok: true, data: { queued: true, requestId: request.requestId } };
    }

    if (message.type === MessageType.RestorePage) {
      const tabId = sender.tab?.id ?? (await getActiveTabId());
      await sendToTab(tabId, { type: MessageType.RestorePage });
      return { ok: true, data: { restored: true } };
    }

    return { ok: false, error: { message: `Unsupported message: ${message.type}` } };
  } catch (error) {
    return {
      ok: false,
      error: {
        message: error instanceof Error ? error.message : 'Unknown error',
      },
    };
  }
}

function createRequest(
  targetLanguage: string,
  sourceLanguage: TranslationRequest['sourceLanguage'],
): TranslationRequest {
  return {
    requestId: crypto.randomUUID(),
    sourceLanguage,
    targetLanguage,
    records: [],
    createdAt: Date.now(),
  };
}

async function getActiveTabId(): Promise<number> {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (typeof tab?.id !== 'number') {
    throw new Error('No active tab found');
  }

  return tab.id;
}

async function sendToTab<T>(tabId: number, message: AppMessage): Promise<T> {
  const response = (await chrome.tabs.sendMessage(tabId, message)) as AppMessageResponse;

  if (!response.ok) {
    throw new Error(response.error.message);
  }

  return response.data as T;
}
