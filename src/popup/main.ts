import { SUPPORTED_TARGET_LANGUAGES } from '../shared/constants';
import { MessageType, type AppMessage, type AppMessageResponse } from '../shared/messages';

const app = document.querySelector<HTMLElement>('#app');

if (!app) {
  throw new Error('Popup root element not found');
}

app.innerHTML = `
  <section>
    <h1>Browser Translator</h1>
    <label>
      Target language
      <select id="target-language">
        ${SUPPORTED_TARGET_LANGUAGES.map(
          (language) => `<option value="${language.code}">${language.label}</option>`,
        ).join('')}
      </select>
    </label>
    <button id="translate-page" type="button">Translate Page</button>
    <button id="restore-page" type="button">Restore Original</button>
    <p id="status" role="status"></p>
  </section>
`;

const languageSelect = document.querySelector<HTMLSelectElement>('#target-language');
const status = document.querySelector<HTMLParagraphElement>('#status');

document.querySelector<HTMLButtonElement>('#translate-page')?.addEventListener('click', () => {
  void sendPopupMessage({
    type: MessageType.TranslatePage,
    payload: {
      targetLanguage: languageSelect?.value ?? 'en',
    },
  });
});

document.querySelector<HTMLButtonElement>('#restore-page')?.addEventListener('click', () => {
  void sendPopupMessage({ type: MessageType.RestorePage });
});

async function sendPopupMessage(message: AppMessage): Promise<void> {
  const response = (await chrome.runtime.sendMessage(message)) as AppMessageResponse;

  if (status) {
    status.textContent = response.ok ? 'Done' : response.error.message;
  }
}
