/**
 * Event Dispatcher Module
 * Implements a neutral Publish/Subscribe event bus for the Ozone Flip Cards component.
 * Decouples UI interaction logic from LMS/LRS tracking adapters (FR-10, PRD Section 10).
 */

class EventDispatcher {
  constructor() {
    this.listeners = new Map();
  }

  /**
   * Subscribe a callback to an event
   * @param {string} eventName
   * @param {Function} callback
   */
  on(eventName, callback) {
    if (!this.listeners.has(eventName)) {
      this.listeners.set(eventName, new Set());
    }
    this.listeners.get(eventName).add(callback);
    return () => this.off(eventName, callback);
  }

  /**
   * Unsubscribe a callback
   * @param {string} eventName
   * @param {Function} callback
   */
  off(eventName, callback) {
    if (this.listeners.has(eventName)) {
      this.listeners.get(eventName).delete(callback);
    }
  }

  /**
   * Emit an event with a payload
   * @param {string} eventName
   * @param {object} payload
   */
  emit(eventName, payload = {}) {
    const timestamp = new Date().toISOString();
    const eventObject = {
      event: eventName,
      timestamp,
      ...payload
    };

    if (this.listeners.has(eventName)) {
      for (const callback of this.listeners.get(eventName)) {
        try {
          callback(eventObject);
        } catch (err) {
          console.error(`[EventDispatcher] Error executing listener for "${eventName}":`, err);
        }
      }
    }

    // Also notify wildcard listeners if any
    if (this.listeners.has('*')) {
      for (const callback of this.listeners.get('*')) {
        try {
          callback(eventObject);
        } catch (err) {
          console.error(`[EventDispatcher] Wildcard error for "${eventName}":`, err);
        }
      }
    }

    return eventObject;
  }
}

export const events = new EventDispatcher();
export default events;
