/**
 * Application Entry Point
 * Orchestrates modules, data loading, theme, sound, and LMS tracking.
 */

import { sound } from './sound.js';
import { voiceover } from './voiceover.js';
import { theme } from './theme.js';
import { i18n } from './i18n.js';
import { progress } from './progress.js';
import { modal } from './modal.js';
import { hotspotEngine } from './hotspot-engine.js';
import { TrackingManager } from './tracking/tracking-adapter.js';
import { events } from './events.js';

class App {
  constructor() {
    this.content = null;
    this.config = null;
    this.tracking = null;
  }

  async loadData() {
    let loaded = false;

    // Priority 1: Check embedded in-memory fallback dataset (from data/content.js & data/config.js or bundle)
    if (window.__BPO_CONTENT__ && window.__BPO_CONFIG__) {
      this.content = window.__BPO_CONTENT__;
      this.config = window.__BPO_CONFIG__;
      loaded = true;
      console.info('[App] Loaded data via in-memory dataset');
    }

    // Priority 2: If on HTTP(S) and online, attempt fetch() to permit external server overrides
    if (window.location && window.location.protocol && window.location.protocol.startsWith('http')) {
      try {
        const [contentRes, configRes] = await Promise.all([
          fetch('data/content.json', { cache: 'no-cache' }),
          fetch('data/config.json', { cache: 'no-cache' })
        ]);
        if (contentRes.ok && configRes.ok) {
          const cJson = await contentRes.json();
          const cfgJson = await configRes.json();
          if (cJson && cJson.scene && cfgJson && cfgJson.system) {
            this.content = cJson;
            this.config = cfgJson;
            loaded = true;
            console.info('[App] Loaded external data via HTTP fetch()');
          }
        }
      } catch (err) {
        console.warn('[App] External JSON fetch skipped or blocked, using embedded dataset:', err);
      }
    }

    // Priority 3: Fallback verification
    if (!loaded) {
      if (window.__BPO_CONTENT__ && window.__BPO_CONFIG__) {
        this.content = window.__BPO_CONTENT__;
        this.config = window.__BPO_CONFIG__;
        loaded = true;
      }
    }

    if (!loaded || !this.content || !this.config) {
      throw new Error('Gagal memuat dataset konten maupun konfigurasi aplikasi.');
    }
  }

  async init() {
    try {
      console.info('[App] Bootstrapping BPO Hotspot Interactive Module...');

      await this.loadData();

      // 2. Initialize sound engine safely
      try {
        const soundPref = this.config.preferences?.soundEnabled !== false;
        sound.setEnabled(soundPref);
        this.setupSoundButton();
      } catch (e) {
        console.warn('[App] Sound engine warning:', e);
      }

      // 3. Initialize Theme Manager safely
      try {
        const defaultTheme = this.config.preferences?.defaultTheme || 'light';
        theme.init(defaultTheme);
      } catch (e) {
        console.warn('[App] Theme manager warning:', e);
      }

      // 4. Initialize i18n safely
      try {
        const defaultLang = this.config.preferences?.defaultLanguage || 'id';
        i18n.init(this.content, defaultLang);
      } catch (e) {
        console.warn('[App] i18n warning:', e);
      }

      // 4b. Initialize Intro Voiceover safely
      try {
        const defaultLang = this.config.preferences?.defaultLanguage || 'id';
        const voiceAutoPlay = this.config.preferences?.voiceoverAutoPlay !== false;
        const soundPref = this.config.preferences?.soundEnabled !== false;
        voiceover.init(i18n.currentLang || defaultLang, voiceAutoPlay, soundPref);
      } catch (e) {
        console.warn('[App] Voiceover warning:', e);
      }

      // 5. Initialize Progress Tracker safely
      const hotspotsList = this.content.scene?.hotspots || [];
      try {
        progress.init(hotspotsList.length);
      } catch (e) {
        console.warn('[App] Progress tracker warning:', e);
      }

      // 6. Initialize Modal Dialog Manager safely
      try {
        modal.init(hotspotsList);
      } catch (e) {
        console.warn('[App] Modal manager warning:', e);
      }

      // 7. Initialize Hotspot Engine (pins & dock) safely
      try {
        hotspotEngine.init(hotspotsList);
      } catch (e) {
        console.warn('[App] Hotspot engine warning:', e);
      }

      // 8. Initialize Tracking System (SCORM & xAPI) defensively
      try {
        this.tracking = new TrackingManager(this.config);
        this.tracking.init();
      } catch (e) {
        console.warn('[App] Tracking manager warning:', e);
      }

      // 9. Emit initialized event
      events.emit('interaction.initialized', {
        appId: this.config.system?.appId || 'bpo-hotspot',
        version: this.config.system?.version || '1.0.0'
      });

      console.info('[App] Interactive application ready.');
    } catch (err) {
      console.error('[App] Initialization failed:', err);
      // Graceful error display with actual detail
      const container = document.querySelector('.scene-container');
      if (container) {
        container.innerHTML = `
          <div style="padding: 2.5rem 1.5rem; color: #ef4444; text-align: center; background: rgba(15, 23, 42, 0.85); border-radius: 12px; margin: 1rem;">
            <h3 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 0.5rem; color: #f87171;">Gagal memuat modul interaktif</h3>
            <p style="color: #cbd5e1; font-size: 0.9rem; max-width: 500px; margin: 0 auto;">
              ${err && err.message ? err.message : 'Pastikan file konten dan skrip pendukung dapat diakses oleh browser.'}
            </p>
          </div>
        `;
      }
    }
  }

  setupSoundButton() {
    const btnSound = document.getElementById('btn-sound-toggle');
    if (!btnSound) return;

    btnSound.addEventListener('click', () => {
      const nextState = !sound.enabled;
      sound.setEnabled(nextState);
      voiceover.setEnabled(nextState);
      events.emit('sound.toggled', { enabled: nextState });

      if (nextState) sound.playClick();

      btnSound.innerHTML = nextState
        ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>`
        : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>`;

      btnSound.setAttribute('aria-label', nextState ? i18n.getText('soundOn') : i18n.getText('soundOff'));
      btnSound.setAttribute('title', nextState ? i18n.getText('soundOn') : i18n.getText('soundOff'));
    });
  }
}

// Instantiate safely on DOM ready or immediately if already loaded
function startApp() {
  const app = new App();
  app.init();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startApp);
} else {
  startApp();
}
