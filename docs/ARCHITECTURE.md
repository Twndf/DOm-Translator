# Architecture

Browser Translator uses a simple modular architecture. It is not a monorepo and does not use enterprise patterns.

The goal is to keep the project understandable for one developer while still avoiding tight coupling between DOM code, provider code, storage and UI.

## Module Responsibilities

| Module           | Responsibility                                                                                           |
| ---------------- | -------------------------------------------------------------------------------------------------------- |
| `src/background` | Owns the translation queue, talks to providers, checks cache, handles popup/content messages.            |
| `src/content`    | Collects text from the current page, filters unsupported text, applies translations, restores originals. |
| `src/popup`      | Lets the user choose target language and send translate/restore commands.                                |
| `src/providers`  | Defines `TranslationProvider` and provider implementations.                                              |
| `src/storage`    | Wraps `chrome.storage` for settings and cache.                                                           |
| `src/shared`     | Shared types, message contracts, constants and small utilities.                                          |

## Data Flow

```text
Popup
  -> Background
  -> Content Script collects TextRecord[]
  -> Background Queue
  -> Cache lookup
  -> TranslationProvider
  -> Cache write
  -> Content Script applies TranslationResult[]
```

## Key Decisions

### Provider Boundary

The content script never imports a translation provider. It only collects DOM text and applies results.

Real providers should implement:

```ts
interface TranslationProvider {
  readonly name: string;
  translateBatch(input: {
    readonly requestId: string;
    readonly sourceLanguage: string | 'auto';
    readonly targetLanguage: string;
    readonly records: readonly TextRecord[];
  }): Promise<readonly TranslationResult[]>;
}
```

### TextRecord

`TextRecord` keeps both `originalText` and `currentText`. Translation must always be based on `originalText`, not translated text.

This prevents accidental double translation.

### Messages

Runtime messages are centralized in `src/shared/messages.ts`.

Use `MessageType` constants instead of string literals spread across the codebase.

### Queue

The queue currently supports:

- debounce
- request id
- stale response detection
- batch size limit
- cache lookup before provider calls

This is enough for the MVP without introducing a complex job system.

### Cache

The cache key is:

```text
hash(originalText + targetLanguage)
```

Cache entries include expiration time. The first implementation uses `chrome.storage.local`.

### DOM Modules

`DomCollector` only collects text.

`DomReplacer` is a separate boundary and will own replacement/restore logic when implementation starts.

`textFilter` skips:

- `script`
- `style`
- `code`
- `pre`
- empty strings
- numbers
- URLs
- `.notranslate`
- `[translate="no"]`

## Not Designed Yet

The MVP intentionally does not include Firefox, Safari, OCR, AI models, backend, telemetry, cloud sync, glossary or plugin systems.

Extension points exist only where they are immediately useful: provider, storage wrapper, message contracts and DOM boundaries.
