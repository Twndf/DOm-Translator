# MVP

## Goal

Build a Chrome Manifest V3 extension that translates visible text on mostly static web pages and can restore the original text.

## Included

- Popup
- Translate Page button
- Restore Original button
- Source language set to Auto Detect
- Target language selector
- Background Service Worker
- Content Script
- Translation Queue
- Translation Cache
- Mock Translation Provider
- `chrome.storage`
- DOM text collection
- DOM text replacement boundary

## Translatable Text

- Text nodes
- `placeholder`
- `title`
- `alt`
- `aria-label`

## Skipped Text

- Empty text
- Numbers
- URLs
- Text inside `script`, `style`, `code`, `pre`, `noscript`, `textarea`
- Elements under `.notranslate`
- Elements under `[translate="no"]`

## Not Included

- Real translation API
- Firefox
- Safari
- OCR
- AI models
- LLMs
- Backend
- Telemetry
- Analytics
- Cloud sync
- Glossary
- User dictionaries
- Complex plugin systems

## First Implementation Order

1. Finish DOM replacement and original restore.
2. Wire popup status and settings saving.
3. Improve collection to keep stable node references.
4. Add unit tests for text filtering, cache keys and queue behavior.
5. Add a real provider after the mock flow works.
