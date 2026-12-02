/**
 * Master Tracking Adapter
 * Coordinates SCORM and xAPI adapters and attaches them to EventDispatcher.
 */

import { ScormAdapter } from './scorm-adapter.js';
import { XapiAdapter } from './xapi-adapter.js';
import { events } from '../events.js';

export class TrackingManager {
  constructor(config = {}) {
    this.config = config.tracking || {};
    this.scorm = new ScormAdapter(this.config);
    this.xapi = new XapiAdapter(this.config);
    this.enabled = this.config.enabled !== false;
  }

  init() {
    if (!this.enabled) {
      console.info('[Tracking] Tracking disabled by configuration.');
      return;
    }

    // Try initializing SCORM
    this.scorm.init();

    // Initialize xAPI
    this.xapi.onInitialized();

    // Bind to application events
    events.on('hotspot.opened', payload => {
      this.xapi.onHotspotOpened(payload.id, payload.title);
    });

    events.on('interaction.completed', payload => {
      this.scorm.setStatus('completed');
      this.xapi.onCompleted(payload.totalExplored || 8);
    });

    events.on('interaction.reset', () => {
      this.scorm.setStatus('incomplete');
    });

    // Handle unload / exit
    window.addEventListener('beforeunload', () => {
      this.scorm.terminate();
    });

    console.info('[Tracking] Tracking Manager initialized successfully.');
  }
}
