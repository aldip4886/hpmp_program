/**
 * SCORM Adapter supporting SCORM 1.2 and SCORM 2004
 * Discovers LMS runtime API in current window, parent, or top windows.
 */

export class ScormAdapter {
  constructor(config = {}) {
    this.config = config;
    this.api = null;
    this.version = null; // '1.2' or '2004'
    this.initialized = false;
  }

  findAPI(win) {
    let attempts = 0;
    let current = win;

    while (current && attempts < 10) {
      try {
        if (current.API_1484_11) {
          this.version = '2004';
          return current.API_1484_11;
        }
        if (current.API) {
          this.version = '1.2';
          return current.API;
        }
      } catch (err) {
        // Security block on cross-origin iframe access
        break;
      }

      try {
        if (current.parent && current.parent !== current) {
          current = current.parent;
        } else {
          break;
        }
      } catch (err) {
        // Security block on cross-origin parent access
        break;
      }

      attempts++;
    }

    if (win && win.opener) {
      try {
        if (win.opener.API_1484_11) {
          this.version = '2004';
          return win.opener.API_1484_11;
        }
        if (win.opener.API) {
          this.version = '1.2';
          return win.opener.API;
        }
      } catch (e) {}
    }

    return null;
  }

  init() {
    this.api = this.findAPI(window);
    if (!this.api) {
      console.info('[SCORM] No LMS runtime API detected. Operating in standalone mode.');
      return false;
    }

    try {
      let result = false;
      if (this.version === '2004') {
        result = this.api.Initialize('');
      } else {
        result = this.api.LMSInitialize('');
      }

      this.initialized = result === 'true' || result === true;
      if (this.initialized) {
        console.info(`[SCORM] Successfully connected to SCORM ${this.version} LMS runtime.`);
        this.setStatus('incomplete');
      }
      return this.initialized;
    } catch (e) {
      console.warn('[SCORM] Failed to initialize LMS runtime:', e);
      return false;
    }
  }

  setStatus(status) {
    if (!this.initialized || !this.api) return;

    try {
      if (this.version === '2004') {
        // SCORM 2004: cmi.completion_status = 'incomplete' | 'completed'
        this.api.SetValue('cmi.completion_status', status);
        if (status === 'completed') {
          this.api.SetValue('cmi.success_status', 'passed');
        }
        this.api.Commit('');
      } else {
        // SCORM 1.2: cmi.core.lesson_status = 'incomplete' | 'completed' | 'passed'
        this.api.LMSSetValue('cmi.core.lesson_status', status);
        this.api.LMSCommit('');
      }
      console.info(`[SCORM ${this.version}] Status updated to: ${status}`);
    } catch (e) {
      console.warn('[SCORM] SetStatus error:', e);
    }
  }

  terminate() {
    if (!this.initialized || !this.api) return;

    try {
      if (this.version === '2004') {
        this.api.Terminate('');
      } else {
        this.api.LMSFinish('');
      }
      this.initialized = false;
    } catch (e) {}
  }
}
