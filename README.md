# Browser Translator

Browser Translator is a small Chrome Manifest V3 extension foundation for translating visible text on web pages.

The project is intentionally lightweight. It is designed for one maintainer, with clear modules and only the interfaces needed to keep the content script independent from translation providers.

## MVP Scope

- Popup with language selection
- Translate Page button
- Restore Original button
- Background Service Worker
- Content Script
- Translation queue
- Translation cache
- Mock translation provider
- Settings stored in `chrome.storage`
- DOM text collection for text nodes and common text attributes

## Project Structure

```text
src/
  background/   queue, cache/provider orchestration, message handling
  content/      DOM collection, DOM replacement boundary, text filtering
  popup/        popup UI entrypoint
  providers/    TranslationProvider interface and MockTranslationProvider
  storage/      chrome.storage wrappers for settings and cache
  shared/       shared types, message contracts, constants, utilities
docs/           architecture and MVP notes
manifest.json   Chrome MV3 manifest
```

## Commands

```bash
npm install
npm run build
npm run lint
npm run format
```

## Development

Build the extension:

```bash
npm run build
```

Then load the `dist/` directory in Chrome:

1. Open `chrome://extensions`
2. Enable Developer mode
3. Click Load unpacked
4. Select `dist/`

## Current Provider

The repository starts with `MockTranslationProvider`. It returns deterministic mock output and keeps the rest of the extension independent from real translation APIs.

Future providers such as LibreTranslate or DeepL should implement `TranslationProvider` in `src/providers/` without changing the content script.

## License

MIT
