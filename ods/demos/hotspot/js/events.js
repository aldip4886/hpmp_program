/**
 * Event Dispatcher / Event Bus
 * Provides platform-neutral event pub/sub for decoupling UI and tracking adapters.
 */

class EventDispatcher {
  constructor() {
    this.listeners = new Map();
  }

  on(eventName, callback) {
    if (!this.listeners.has(eventName)) {
      this.listeners.set(eventName, new Set());
    }
    this.listeners.get(eventName).add(callback);
    return () => this.off(eventName, callback);
  }

  off(eventName, callback) {
    if (this.listeners.has(eventName)) {
      this.listeners.get(eventName).delete(callback);
    }
  }

  emit(eventName, payload = {}) {
    if (this.listeners.has(eventName)) {
      this.listeners.get(eventName).forEach(callback => {
        try {
          callback(payload);
        } catch (err) {
          console.error(`Error in event handler for "${eventName}":`, err);
        }
      });
    }

    // Also dispatch to standard DOM CustomEvent on window for host page integration (Storyline/Rise/LMS)
    try {
      const domEvent = new CustomEvent(`bpo:${eventName}`, {
        bubbles: true,
        composed: true,
        detail: payload
      });
      window.dispatchEvent(domEvent);
    } catch (e) {}
  }
}

export const events = new EventDispatcher();
