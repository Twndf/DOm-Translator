import type {
  LanguageCode,
  PageStatus,
  TextRecord,
  TranslationRequest,
  TranslationResult,
  UserSettings,
} from './types';

export const MessageType = {
  GetSettings: 'settings:get',
  SaveSettings: 'settings:save',
  TranslatePage: 'page:translate',
  RestorePage: 'page:restore',
  CollectText: 'content:collect-text',
  ApplyTranslations: 'content:apply-translations',
  GetPageStatus: 'content:get-page-status',
} as const;

export type MessageType = (typeof MessageType)[keyof typeof MessageType];

export type AppMessage =
  | {
      readonly type: typeof MessageType.GetSettings;
    }
  | {
      readonly type: typeof MessageType.SaveSettings;
      readonly payload: {
        readonly targetLanguage: LanguageCode;
      };
    }
  | {
      readonly type: typeof MessageType.TranslatePage;
      readonly payload: {
        readonly targetLanguage: LanguageCode;
      };
    }
  | {
      readonly type: typeof MessageType.RestorePage;
    }
  | {
      readonly type: typeof MessageType.CollectText;
      readonly payload: {
        readonly request: TranslationRequest;
      };
    }
  | {
      readonly type: typeof MessageType.ApplyTranslations;
      readonly payload: {
        readonly results: readonly TranslationResult[];
      };
    }
  | {
      readonly type: typeof MessageType.GetPageStatus;
    };

export type AppMessageResponse =
  | {
      readonly ok: true;
      readonly data:
        | PageStatus
        | UserSettings
        | readonly TextRecord[]
        | readonly TranslationResult[]
        | { readonly saved: true }
        | { readonly restored: true }
        | { readonly queued: true; readonly requestId: string };
    }
  | {
      readonly ok: false;
      readonly error: {
        readonly message: string;
      };
    };

export function isAppMessage(value: unknown): value is AppMessage {
  if (typeof value !== 'object' || value === null || !('type' in value)) {
    return false;
  }

  return (Object.values(MessageType) as readonly string[]).includes(
    (value as { readonly type: string }).type,
  );
}
