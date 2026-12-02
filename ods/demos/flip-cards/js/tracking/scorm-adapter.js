/**
 * SCORM Tracking Adapter
 * Supports SCORM 1.2 and SCORM 2004 (2nd, 3rd, 4th Edition).
 * Auto-detects LMS API in window, parent frames, and opener up to 10 levels deep.
 * Handles lesson status, suspend_data, score, session time, and graceful termination.
 */

import { BaseTrackingAdapter } from './tracking-adapter.js';

export class ScormTrackingAdapter extends BaseTrackingAdapter {
  constructor() {
    super('SCORMAdapter');
    this.api = null;
    this.version = null; // '1.2' or '2004'
    this.startTime = null;
    this.hasCompleted = false;
  }

  async initialize(config) {
    this.config = config;
    this.startTime = new Date();

    const detection = this.findScormAPI(window);
    if (!detection) {
      if (this.config?.tracking?.debug) {
        console.info('[SCORMAdapter] No SCORM runtime API found in window hierarchy. Running in standalone mode.');
      }
      this.isInitialized = false;
      return false;
    }

    this.api = detection.api;
    this.version = detection.version;

    // Initialize SCORM session
    let success = false;
    if (this.version === '1.2') {
      const res = this.api.LMSInitialize('');
      success = res === 'true' || res === true;
    } else {
      const res = this.api.Initialize('');
      success = res === 'true' || res === true;
    }

    if (!success) {
      console.warn('[SCORMAdapter] LMS initialization returned false.');
      return false;
    }

    this.isInitialized = true;
    if (this.config?.tracking?.debug) {
      console.info(`[SCORMAdapter] Initialized successfully with SCORM ${this.version}`);
    }

    // Set initial status to incomplete if not already completed
    const currentStatus = this.getValue(this.version === '1.2' ? 'cmi.core.lesson_status' : 'cmi.completion_status');
    if (currentStatus !== 'completed' && currentStatus !== 'passed') {
      this.setValue(this.version === '1.2' ? 'cmi.core.lesson_status' : 'cmi.completion_status', 'incomplete');
      this.commit();
    } else {
      this.hasCompleted = true;
    }

    // Attach unload handler
    window.addEventListener('beforeunload', () => {
      this.terminate();
    });

    return true;
  }

  /**
   * Search for SCORM API recursively
   */
  findScormAPI(win) {
    let attempts = 0;
    const maxAttempts = 10;
    let currentWin = win;

    while (currentWin && attempts < maxAttempts) {
      // Check SCORM 2004 first
      if (currentWin.API_1484_11) {
        return { api: currentWin.API_1484_11, version: '2004' };
      }
      // Check SCORM 1.2
      if (currentWin.API) {
        return { api: currentWin.API, version: '1.2' };
      }

      if (currentWin.parent && currentWin.parent !== currentWin) {
        currentWin = currentWin.parent;
      } else if (currentWin.opener) {
        currentWin = currentWin.opener;
      } else {
        break;
      }
      attempts++;
    }

    return null;
  }

  getValue(key) {
    if (!this.api || !this.isInitialized) return null;
    try {
      return this.version === '1.2' ? this.api.LMSGetValue(key) : this.api.GetValue(key);
    } catch (e) {
      console.warn(`[SCORMAdapter] Error getting ${key}:`, e);
      return null;
    }
  }

  setValue(key, value) {
    if (!this.api || !this.isInitialized) return false;
    try {
      const res = this.version === '1.2' ? this.api.LMSSetValue(key, value) : this.api.SetValue(key, value);
      return res === 'true' || res === true;
    } catch (e) {
      console.warn(`[SCORMAdapter] Error setting ${key} = ${value}:`, e);
      return false;
    }
  }

  commit() {
    if (!this.api || !this.isInitialized) return false;
    try {
      const res = this.version === '1.2' ? this.api.LMSCommit('') : this.api.Commit('');
      return res === 'true' || res === true;
    } catch (e) {
      return false;
    }
  }

  /**
   * Respond to internal events
   */
  async handleEvent(eventData) {
    if (!this.isInitialized) return;

    switch (eventData.event) {
      case 'card.opened': {
        // Save viewed cards state in suspend_data
        if (eventData.viewedCardIds) {
          const suspendString = JSON.stringify(eventData.viewedCardIds);
          this.setValue(this.version === '1.2' ? 'cmi.suspend_data' : 'cmi.suspend_data', suspendString);
          this.commit();
        }
        break;
      }

      case 'interaction.completed':
      case 'cards.all_viewed': {
        if (!this.hasCompleted) {
          this.hasCompleted = true;
          const score = this.config?.tracking?.scorm?.scoreOnCompletion || 100;

          if (this.version === '1.2') {
            this.setValue('cmi.core.lesson_status', 'completed');
            this.setValue('cmi.core.score.raw', String(score));
            this.setValue('cmi.core.score.min', '0');
            this.setValue('cmi.core.score.max', '100');
          } else {
            this.setValue('cmi.completion_status', 'completed');
            this.setValue('cmi.success_status', 'passed');
            this.setValue('cmi.score.raw', String(score));
            this.setValue('cmi.score.scaled', '1.0');
          }
          this.commit();

          if (this.config?.tracking?.debug) {
            console.info('[SCORMAdapter] Completed status committed to LMS.');
          }
        }
        break;
      }
    }
  }

  /**
   * Calculate session duration
   */
  formatSessionTime() {
    if (!this.startTime) return '00:00:00';
    const elapsedSecs = Math.floor((new Date() - this.startTime) / 1000);
    const hours = Math.floor(elapsedSecs / 3600);
    const mins = Math.floor((elapsedSecs % 3600) / 60);
    const secs = elapsedSecs % 60;

    if (this.version === '1.2') {
      const pad = (n) => String(n).padStart(2, '0');
      return `${pad(hours)}:${pad(mins)}:${pad(secs)}`;
    } else {
      // ISO 8601 Duration for SCORM 2004: PT[H]H[M]M[S]S
      return `PT${hours}H${mins}M${secs}S`;
    }
  }

  async terminate() {
    if (!this.isInitialized || !this.api) return;

    try {
      // Set final session time
      const sessionTime = this.formatSessionTime();
      this.setValue(this.version === '1.2' ? 'cmi.core.session_time' : 'cmi.session_time', sessionTime);
      this.commit();

      if (this.version === '1.2') {
        this.api.LMSFinish('');
      } else {
        this.api.Terminate('');
      }
      this.isInitialized = false;
      if (this.config?.tracking?.debug) {
        console.info('[SCORMAdapter] Terminated SCORM session.');
      }
    } catch (e) {
      console.warn('[SCORMAdapter] Error terminating SCORM:', e);
    }
  }
}

export default ScormTrackingAdapter;
