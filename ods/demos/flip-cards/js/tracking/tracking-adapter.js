/**
 * Tracking Adapter Base Class
 * Defines the contract and common lifecycle for LMS/LRS tracking integrations.
 */

export class BaseTrackingAdapter {
  constructor(name = 'base-adapter') {
    this.name = name;
    this.isInitialized = false;
    this.config = null;
  }

  /**
   * Initialize adapter with configuration
   * @param {object} config
   */
  async initialize(config) {
    this.config = config;
    this.isInitialized = true;
    return true;
  }

  /**
   * Handle incoming event from event bus
   * @param {object} eventData
   */
  async handleEvent(eventData) {
    if (!this.isInitialized) return;
    // To be overridden by subclasses
  }

  /**
   * Clean up on window unload
   */
  async terminate() {
    this.isInitialized = false;
  }

  /**
   * Status check
   */
  getStatus() {
    return {
      name: this.name,
      active: this.isInitialized
    };
  }
}

/**
 * Console / Debug Tracking Adapter (Default fallback for testing & local development)
 */
export class ConsoleTrackingAdapter extends BaseTrackingAdapter {
  constructor() {
    super('ConsoleAdapter');
  }

  async handleEvent(eventData) {
    if (this.config && this.config.tracking && this.config.tracking.debug) {
      console.log(
        `%c[Tracking - ${eventData.event}]%c at ${eventData.timestamp}:`,
        'background: #0284c7; color: #fff; font-weight: bold; padding: 2px 6px; border-radius: 4px;',
        'color: inherit;',
        eventData
      );
    }
  }
}

export default BaseTrackingAdapter;
