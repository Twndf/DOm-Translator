# Browser Translator MVP

## Included

- Popup
- Translate Page button
- Restore Original button
- Source language: Auto Detect
- Target language selector
- Background Service Worker
- Content Script
- Translation Queue
- Translation Cache
- Mock Translation Provider
- `chrome.storage`
- DOM text collection and replacement boundary

## Text Sources

- Text nodes
- `placeholder`
- `title`
- `alt`
- `aria-label`

## Text Filter

Skip:

- `script`
- `style`
- `code`
- `pre`
- empty strings
- numbers
- URLs
- `.notranslate`
- `[translate="no"]`

## Not In MVP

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

## Next Implementation Steps

1. Implement stable DOM replacement and restore.
2. Save popup language selection through settings storage.
3. Add tests for text filter, cache key and queue stale-response behavior.
4. Add the first real provider only after the mock flow is stable.
