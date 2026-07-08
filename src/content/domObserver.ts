export class DomObserver {
  private observer: MutationObserver | undefined;

  start(onChange: () => void): void {
    this.stop();
    this.observer = new MutationObserver(onChange);
    this.observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
    });
  }

  stop(): void {
    this.observer?.disconnect();
    this.observer = undefined;
  }
}
