# Browser Translator Architecture

Browser Translator uses a small modular structure for a one-person open-source Chrome extension.

It avoids monorepo layout, DDD, CQRS and unnecessary abstraction layers.

## Structure

```text
src/
  background/   queue, cache/provider orchestration, message handling
  content/      DOM collection, DOM replacement boundary, text filtering
  popup/        popup UI entrypoint
  providers/    TranslationProvider interface and MockTranslationProvider
  storage/      chrome.storage wrappers for settings and cache
  shared/       shared types, message contracts, constants, utilities
docs/           additional project notes
```

## Flow

```text
Popup
  -> Background
  -> Content collects TextRecord[]
  -> Background queue
  -> Cache
  -> TranslationProvider
  -> Content applies TranslationResult[]
```

## Responsibilities

| Module       | Responsibility                                                   |
| ------------ | ---------------------------------------------------------------- |
| `background` | Queue, cache checks, provider calls and message handling.        |
| `content`    | Collect text, filter unsupported text, replace/restore DOM text. |
| `popup`      | Language selection and user commands.                            |
| `providers`  | Replaceable translation provider interface and implementations.  |
| `storage`    | Simple `chrome.storage` wrappers.                                |
| `shared`     | Types, message contracts, constants and utilities.               |

## Main Boundaries

- Content script does not know which provider is used.
- Providers do not know anything about DOM.
- Popup communicates through typed messages only.
- Storage access is wrapped in small classes.
- Translation uses `originalText`, not already translated text.

## Extension Points

Only the useful MVP extension points are present:

- `TranslationProvider` for Mock, LibreTranslate, DeepL or another provider.
- `TranslationCache` for cache implementation changes.
- Typed message contracts for popup/background/content communication.
- DOM collector/replacer split for safer DOM work.

More details are in `docs/ARCHITECTURE.md`.
