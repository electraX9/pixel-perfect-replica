export type NavigationIntent = { id: string; history: "push" | "none" };

/** A single running transition; only the most recent waiting destination survives. */
export class LiquidNavigationQueue {
  private running = false;
  private pending: NavigationIntent | null = null;
  request(intent: NavigationIntent): NavigationIntent | null {
    if (this.running) {
      this.pending = intent;
      return null;
    }
    this.running = true;
    return intent;
  }
  complete(): NavigationIntent | null {
    const next = this.pending;
    this.pending = null;
    if (!next) this.running = false;
    return next;
  }
  reset() {
    this.running = false;
    this.pending = null;
  }
}
