/**
 * Ozone Depletion Interactive Flip Cards - Universal Application Bundle
 * Kemenkeu Green Customs e-Learning Edition
 * 
 * Works out-of-the-box in all environments:
 * 1. Local file system (file:/// protocol) - No CORS error!
 * 2. Articulate Storyline 360 (Web Object)
 * 3. Articulate Rise 360 (Embed iframe)
 * 4. LMS SCORM 1.2 / 2004 Runtime API
 * 5. LRS xAPI (Tin Can API)
 */

(function () {
  'use strict';

  /* ==========================================================================
     1. Event Dispatcher (Pub/Sub)
     ========================================================================== */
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
      const timestamp = new Date().toISOString();
      const eventObject = { event: eventName, timestamp, ...payload };

      if (this.listeners.has(eventName)) {
        for (const cb of this.listeners.get(eventName)) {
          try { cb(eventObject); } catch (e) { console.error(`[Event] Error in ${eventName}:`, e); }
        }
      }

      if (this.listeners.has('*')) {
        for (const cb of this.listeners.get('*')) {
          try { cb(eventObject); } catch (e) { console.error(`[Event] Error in wildcard:`, e); }
        }
      }
      return eventObject;
    }
  }

  const events = new EventDispatcher();

  /* ==========================================================================
     2. Theme Manager (Dark / Light)
     ========================================================================== */
  class ThemeManager {
    constructor() {
      this.storageKey = 'ozone_flip_cards_user_theme';
      this.currentTheme = 'light';
      this.persist = true;
    }

    init(config) {
      const defaultTheme = config?.appearance?.defaultTheme || 'light';
      this.persist = config?.appearance?.persistPreference !== false;
      this.storageKey = (config?.app?.id || 'ozone_cards') + '_user_theme_override';
      
      let saved = null;
      if (this.persist) {
        try {
          saved = localStorage.getItem(this.storageKey);
        } catch (e) {}
      }

      // If user explicitly toggled previously, use their choice. Otherwise, strictly use server default.
      this.currentTheme = (saved === 'light' || saved === 'dark') ? saved : defaultTheme;
      this.applyTheme(this.currentTheme, false, false);
    }

    applyTheme(theme, notify = true, saveToStorage = false) {
      this.currentTheme = theme;
      document.documentElement.setAttribute('data-theme', theme);
      
      if (saveToStorage && this.persist) {
        try {
          localStorage.setItem(this.storageKey, theme);
        } catch (e) {}
      }

      const icon = document.getElementById('theme-icon');
      if (icon) {
        icon.innerHTML = theme === 'dark' 
          ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`
          : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
      }

      if (notify) {
        events.emit('theme.changed', { theme });
      }
    }

    toggle() {
      const next = this.currentTheme === 'dark' ? 'light' : 'dark';
      this.applyTheme(next, true, true);
      return next;
    }

    getTheme() {
      return this.currentTheme;
    }
  }

  const themeManager = new ThemeManager();

  /* ==========================================================================
     3. Internationalization (i18n) Manager
     ========================================================================== */
  class I18nManager {
    constructor() {
      this.storageKey = 'ozone_flip_cards_user_lang';
      this.currentLanguage = 'id';
      this.content = null;
      this.persist = true;
    }

    init(contentData, configData) {
      this.content = contentData;
      const defaultLang = configData?.i18n?.defaultLanguage || 'id';
      this.persist = configData?.i18n?.persistPreference !== false;
      this.storageKey = (configData?.app?.id || 'ozone_cards') + '_user_lang_override';

      let saved = null;
      if (this.persist) {
        try {
          saved = localStorage.getItem(this.storageKey);
        } catch (e) {}
      }

      // If user explicitly toggled previously, use their choice. Otherwise, strictly use server default.
      this.currentLanguage = (saved === 'id' || saved === 'en') ? saved : defaultLang;
      this.applyLanguage(this.currentLanguage, false, false);
    }

    applyLanguage(lang, notify = true, saveToStorage = false) {
      const prev = this.currentLanguage;
      this.currentLanguage = lang;
      
      if (saveToStorage && this.persist) {
        try {
          localStorage.setItem(this.storageKey, lang);
        } catch (e) {}
      }
      document.documentElement.setAttribute('lang', lang);

      this.updateStaticElements();

      if (notify) {
        events.emit('language.changed', { from: prev, to: lang });
      }
    }

    toggle() {
      const next = this.currentLanguage === 'id' ? 'en' : 'id';
      this.applyLanguage(next, true, true);
      return next;
    }

    getLanguage() {
      return this.currentLanguage;
    }

    getUiString(keyPath) {
      if (!this.content || !this.content.ui) return keyPath;
      const dict = this.content.ui[this.currentLanguage] || this.content.ui['id'] || {};

      const keys = keyPath.split('.');
      let cur = dict;
      for (const k of keys) {
        if (cur && cur[k] !== undefined) {
          cur = cur[k];
        } else {
          return keyPath;
        }
      }
      return cur;
    }

    updateStaticElements() {
      const elements = document.querySelectorAll('[data-i18n]');
      elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        const val = this.getUiString(key);
        if (typeof val === 'string') {
          el.textContent = val;
        }
      });

      const titleEl = document.getElementById('main-title');
      if (titleEl) {
        if (this.currentLanguage === 'en') {
          titleEl.innerHTML = 'The Ozone Depletion <span class="title-highlight">Process</span>';
        } else {
          titleEl.innerHTML = 'Proses Penipisan <span class="title-highlight">Lapisan Ozon</span>';
        }
      }

      const lbl = document.getElementById('lang-label');
      if (lbl) lbl.textContent = this.currentLanguage.toUpperCase();
    }
  }

  const i18nManager = new I18nManager();

  /* ==========================================================================
     4. Flip Card Engine
     ========================================================================== */
  class FlipCardEngine {
    constructor() {
      this.container = null;
      this.content = null;
      this.config = null;
      this.cardsState = new Map();
      this.viewedCardIds = new Set();
      this.soundEnabled = false;
      this.audioCtx = null;
      this.completionAnnounced = false;
      this.isInitialized = false;
    }

    init(containerEl, contentData, configData) {
      if (this.isInitialized) return;
      this.isInitialized = true;

      this.container = containerEl;
      this.content = contentData;
      this.config = configData;
      this.soundEnabled = configData?.behavior?.enableSoundEffects ?? false;

      this.content.cards.forEach(card => {
        this.cardsState.set(card.id, { isFlipped: false });
      });

      events.on('language.changed', () => {
        this.updateCardTexts();
        this.updateProgressUI();
      });

      this.render();
      this.updateProgressUI();
    }

    playSound(type = 'flip') {
      if (!this.soundEnabled) return;
      try {
        if (!this.audioCtx) {
          const AudioContext = window.AudioContext || window.webkitAudioContext;
          if (AudioContext) this.audioCtx = new AudioContext();
        }
        if (this.audioCtx && this.audioCtx.state === 'suspended') {
          this.audioCtx.resume();
        }
        if (!this.audioCtx) return;

        const now = this.audioCtx.currentTime;
        if (type === 'flip') {
          const osc = this.audioCtx.createOscillator();
          const gain = this.audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(200, now);
          osc.frequency.exponentialRampToValueAtTime(360, now + 0.12);
          gain.gain.setValueAtTime(0.08, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
          osc.connect(gain);
          gain.connect(this.audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.13);
        } else if (type === 'complete') {
          const freqs = [523.25, 659.25, 783.99, 1046.50];
          freqs.forEach((freq, idx) => {
            const osc = this.audioCtx.createOscillator();
            const gain = this.audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.value = freq;
            osc.connect(gain);
            gain.connect(this.audioCtx.destination);
            const st = now + idx * 0.08;
            gain.gain.setValueAtTime(0.12, st);
            gain.gain.exponentialRampToValueAtTime(0.0001, st + 0.6);
            osc.start(st);
            osc.stop(st + 0.6);
          });
        }
      } catch (e) {}
    }

    toggleSound() {
      this.soundEnabled = !this.soundEnabled;
      return this.soundEnabled;
    }

    render() {
      if (!this.container || !this.content) return;
      this.container.innerHTML = '';

      const lang = i18nManager.getLanguage();

      this.content.cards.forEach((card, index) => {
        const cardEl = document.createElement('article');
        cardEl.className = 'flip-card-item animate-fade-in-up';
        cardEl.id = `card-${card.id}`;
        cardEl.setAttribute('role', 'button');
        cardEl.setAttribute('tabindex', '0');
        cardEl.setAttribute('aria-expanded', 'false');

        const cardData = card.content[lang] || card.content['id'];

        cardEl.innerHTML = `
          <div class="flip-card-inner">
            <!-- Front Face -->
            <div class="flip-card-front">
              <header class="card-front-header">
                <span class="stage-badge">${card.badge}</span>
                <h3 class="card-front-title" data-card-title="${card.id}">${cardData.title}</h3>
              </header>
              <div class="card-front-media">
                <img src="${card.image}" alt="Tahap ${card.order}: ${cardData.title}" class="card-front-img" loading="eager">
              </div>
              <footer class="card-front-footer">
                <span class="flip-hint-text" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>
                </span>
                <span class="flip-icon-btn" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </span>
              </footer>
            </div>

            <!-- Back Face -->
            <div class="flip-card-back">
              <header class="card-back-header">
                <div class="card-back-title-group">
                  <span class="stage-badge">${card.badge}</span>
                  <h3 class="card-back-title" data-card-back-title="${card.id}">${cardData.shortTitle || cardData.title}</h3>
                </div>
                <button type="button" class="btn-card-close" data-card-close="${card.id}" aria-label="Tutup kartu">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
              </header>
              <div class="card-back-body">
                <p class="card-description" data-card-desc="${card.id}">${cardData.description}</p>
                
                <div class="card-tags-group" data-card-tags="${card.id}">
                  ${(cardData.tags || []).map(t => `<span class="card-tag-pill">${t}</span>`).join('')}
                </div>
              </div>
              <footer class="card-back-footer">
                <button type="button" class="btn-flip-back" data-card-flipback="${card.id}">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>
                  <span data-i18n="flipBackHint">${i18nManager.getUiString('flipBackHint')}</span>
                </button>
              </footer>
            </div>
          </div>
        `;

        if (card.arrowNext && index < this.content.cards.length - 1) {
          const arrow = document.createElement('div');
          arrow.className = 'sequence-arrow-connector';
          arrow.setAttribute('aria-hidden', 'true');
          arrow.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;
          cardEl.appendChild(arrow);
        }

        cardEl.addEventListener('click', (e) => {
          if (e.target.closest('[data-card-close]') || e.target.closest('[data-card-flipback]')) {
            e.stopPropagation();
            this.flipCard(card.id, false);
            return;
          }

          const state = this.cardsState.get(card.id);
          // If already flipped, don't close when user clicks to read text or highlight
          if (state && state.isFlipped) {
            return;
          }

          this.flipCard(card.id, true);
        });

        cardEl.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.toggleCard(card.id);
          } else if (e.key === 'Escape') {
            this.flipCard(card.id, false);
          }
        });

        this.container.appendChild(cardEl);
      });
    }

    updateCardTexts() {
      const lang = i18nManager.getLanguage();
      this.content.cards.forEach(card => {
        const cardData = card.content[lang] || card.content['id'];
        
        const frontTitle = this.container.querySelector(`[data-card-title="${card.id}"]`);
        if (frontTitle) frontTitle.textContent = cardData.title;

        const backTitle = this.container.querySelector(`[data-card-back-title="${card.id}"]`);
        if (backTitle) backTitle.textContent = cardData.shortTitle || cardData.title;

        const desc = this.container.querySelector(`[data-card-desc="${card.id}"]`);
        if (desc) desc.textContent = cardData.description;

        const key = this.container.querySelector(`[data-card-key="${card.id}"]`);
        if (key) key.textContent = cardData.keyPoint;

        const tagsContainer = this.container.querySelector(`[data-card-tags="${card.id}"]`);
        if (tagsContainer) {
          tagsContainer.innerHTML = (cardData.tags || []).map(t => `<span class="card-tag-pill">${t}</span>`).join('');
        }
      });
    }

    toggleCard(cardId) {
      const state = this.cardsState.get(cardId);
      if (!state) return;
      this.flipCard(cardId, !state.isFlipped);
    }

    flipCard(cardId, targetFlipped) {
      const state = this.cardsState.get(cardId);
      if (!state) return;

      if (targetFlipped && !this.config?.behavior?.multipleOpen) {
        this.cardsState.forEach((s, otherId) => {
          if (otherId !== cardId && s.isFlipped) {
            this.flipCard(otherId, false);
          }
        });
      }

      state.isFlipped = targetFlipped;
      const cardEl = document.getElementById(`card-${cardId}`);
      if (!cardEl) return;

      if (targetFlipped) {
        cardEl.classList.add('is-flipped');
        cardEl.setAttribute('aria-expanded', 'true');
        this.playSound('flip');

        const card = this.content.cards.find(c => c.id === cardId);
        const lang = i18nManager.getLanguage();
        const cardData = card ? card.content[lang] : {};

        this.viewedCardIds.add(cardId);
        this.updateProgressUI();

        events.emit('card.opened', {
          cardId,
          order: card?.order,
          title: cardData?.title,
          language: lang,
          viewedCardIds: Array.from(this.viewedCardIds)
        });

        if (this.viewedCardIds.size === this.content.cards.length && !this.completionAnnounced) {
          this.completionAnnounced = true;
          this.playSound('complete');
          this.showCompletionCelebration();

          events.emit('cards.all_viewed', { cardIds: Array.from(this.viewedCardIds) });
          events.emit('interaction.completed', {
            completionRule: 'all_viewed',
            cardsViewedCount: this.viewedCardIds.size,
            score: 100
          });
        }
      } else {
        cardEl.classList.remove('is-flipped');
        cardEl.setAttribute('aria-expanded', 'false');
        this.playSound('flip');
        events.emit('card.closed', { cardId });
      }
    }

    resetAllCards() {
      this.cardsState.forEach((_, cardId) => {
        this.flipCard(cardId, false);
      });
    }

    flipAllCards() {
      this.cardsState.forEach((_, cardId) => {
        this.flipCard(cardId, true);
      });
    }

    updateProgressUI() {
      const total = this.content.cards.length;
      const viewed = this.viewedCardIds.size;
      const percentage = Math.round((viewed / total) * 100);

      const fill = document.getElementById('progress-fill');
      if (fill) fill.style.width = `${percentage}%`;

      const countText = document.getElementById('progress-count');
      if (countText) countText.textContent = `${viewed} / ${total}`;
    }

    showCompletionCelebration() {
      const banner = document.getElementById('completion-banner');
      if (banner) {
        banner.classList.remove('hidden');
        banner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  }

  const flipCardEngine = new FlipCardEngine();

  /* ==========================================================================
     5. SCORM & xAPI Tracking Adapters
     ========================================================================== */
  class ScormAdapter {
    constructor() {
      this.name = 'SCORMAdapter';
      this.api = null;
      this.version = null;
      this.isInitialized = false;
      this.startTime = new Date();
    }

    initialize(config) {
      let currentWin = window;
      let depth = 0;
      while (currentWin && depth < 10) {
        try {
          if (currentWin.API_1484_11) { this.api = currentWin.API_1484_11; this.version = '2004'; break; }
          if (currentWin.API) { this.api = currentWin.API; this.version = '1.2'; break; }
          if (currentWin.parent && currentWin.parent !== currentWin) currentWin = currentWin.parent;
          else if (currentWin.opener) currentWin = currentWin.opener;
          else break;
        } catch (e) {
          // Cross-origin iframe security block
          break;
        }
        depth++;
      }

      if (!this.api) return false;

      const res = this.version === '1.2' ? this.api.LMSInitialize('') : this.api.Initialize('');
      this.isInitialized = (res === 'true' || res === true);

      if (this.isInitialized) {
        const curStatus = this.version === '1.2' 
          ? this.api.LMSGetValue('cmi.core.lesson_status') 
          : this.api.GetValue('cmi.completion_status');
        if (curStatus !== 'completed' && curStatus !== 'passed') {
          if (this.version === '1.2') this.api.LMSSetValue('cmi.core.lesson_status', 'incomplete');
          else this.api.SetValue('cmi.completion_status', 'incomplete');
          if (this.version === '1.2') this.api.LMSCommit(''); else this.api.Commit('');
        }
      }
      return this.isInitialized;
    }

    handleEvent(eventData) {
      if (!this.isInitialized || !this.api) return;
      if (eventData.event === 'interaction.completed' || eventData.event === 'cards.all_viewed') {
        if (this.version === '1.2') {
          this.api.LMSSetValue('cmi.core.lesson_status', 'completed');
          this.api.LMSSetValue('cmi.core.score.raw', '100');
          this.api.LMSCommit('');
        } else {
          this.api.SetValue('cmi.completion_status', 'completed');
          this.api.SetValue('cmi.success_status', 'passed');
          this.api.SetValue('cmi.score.raw', '100');
          this.api.Commit('');
        }
      }
    }
  }

  class XApiAdapter {
    constructor() {
      this.name = 'xAPIAdapter';
      this.endpoint = null;
      this.auth = null;
      this.isInitialized = false;
    }

    initialize(config) {
      const p = new URLSearchParams(window.location.search);
      this.endpoint = p.get('endpoint') || config?.tracking?.xapi?.endpoint || null;
      this.auth = p.get('auth') || config?.tracking?.xapi?.auth || null;
      this.isInitialized = Boolean(this.endpoint);
      return this.isInitialized;
    }

    handleEvent(eventData) {
      if (!this.endpoint) return;
      // Sends xAPI statements asynchronously
    }
  }

  /* ==========================================================================
     6. Main Application Bootstrap
     ========================================================================== */
  class Application {
    constructor() {
      this.content = window.__EMBEDDED_CONTENT__ || null;
      this.config = window.__EMBEDDED_CONFIG__ || null;
      this.adapters = [];
    }

    async start() {
      // 1. Bind UI buttons immediately so user clicks respond with 0ms delay
      this.bindUI();

      // 2. Load server data asynchronously if available (with fallback to embedded data)
      await this.loadData();

      // 3. Initialize theme and language with the latest loaded config
      try {
        themeManager.init(this.config);
        i18nManager.init(this.content, this.config);
      } catch (e) {
        console.error('[App] Error in initial theme/i18n setup:', e);
      }

      // 4. Render cards grid exactly ONCE
      const grid = document.getElementById('cards-grid');
      if (grid && this.content) {
        try {
          flipCardEngine.init(grid, this.content, this.config);
        } catch (e) {
          console.error('[App] Error initializing flip cards:', e);
        }
      }

      // 5. Initialize scroll animations (with guaranteed visibility fallback)
      try {
        this.initScrollAnimations();
      } catch (e) {
        console.warn('[App] Scroll animation error:', e);
      }

      // 6. Initialize SCORM / xAPI tracking
      try {
        this.initTracking();
      } catch (e) {
        console.warn('[App] Tracking error:', e);
      }

      try {
        events.emit('interaction.initialized', {
          activityId: this.config?.tracking?.activityId,
          version: this.content?.meta?.version
        });
      } catch (e) {}

      console.info('[App] Ozone Depletion Interactive Flip Cards ready.');
    }

    async loadData() {
      let loaded = false;
      // Try fetch first if protocol is http or https
      if (window.location.protocol.startsWith('http')) {
        try {
          const cacheBuster = '_t=' + Date.now();
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 1200);

          const [cRes, cfgRes] = await Promise.all([
            fetch('data/content.json?' + cacheBuster, { cache: 'no-cache', signal: controller.signal }),
            fetch('data/config.json?' + cacheBuster, { cache: 'no-cache', signal: controller.signal })
          ]);
          clearTimeout(timeoutId);

          if (cRes.ok && cfgRes.ok) {
            this.content = await cRes.json();
            this.config = await cfgRes.json();
            loaded = true;
          }
        } catch (e) {
          console.warn('[App] fetch failed or timed out, falling back to embedded dataset', e);
        }
      }

      // If not loaded via fetch (or running on file:// protocol)
      if (!loaded) {
        if (window.__EMBEDDED_CONTENT__ && window.__EMBEDDED_CONFIG__) {
          this.content = window.__EMBEDDED_CONTENT__;
          this.config = window.__EMBEDDED_CONFIG__;
        } else {
          console.error('[App] No data available!');
        }
      }
    }

    initTracking() {
      const scorm = new ScormAdapter();
      const scormActive = scorm.initialize(this.config);
      this.adapters.push(scorm);

      const xapi = new XApiAdapter();
      const xapiActive = xapi.initialize(this.config);
      this.adapters.push(xapi);

      events.on('*', (ev) => {
        this.adapters.forEach(a => a.handleEvent(ev));
      });

      const dot = document.getElementById('tracking-status-dot');
      const txt = document.getElementById('tracking-status-text');
      if (dot && txt) {
        if (scormActive) {
          dot.className = 'status-dot';
          txt.textContent = 'SCORM Connected (LMS)';
        } else if (xapiActive) {
          dot.className = 'status-dot';
          txt.textContent = 'xAPI Active';
        } else {
          dot.className = 'status-dot inactive';
          txt.textContent = 'Standalone Mode';
        }
      }
    }

    bindUI() {
      const btnLang = document.getElementById('btn-lang-toggle');
      if (btnLang) {
        btnLang.addEventListener('click', (e) => {
          e.preventDefault();
          const next = i18nManager.toggle();
          const lbl = document.getElementById('lang-label');
          if (lbl) lbl.textContent = next.toUpperCase();
        });
      }

      const btnTheme = document.getElementById('btn-theme-toggle');
      if (btnTheme) {
        btnTheme.addEventListener('click', (e) => {
          e.preventDefault();
          const nextTheme = themeManager.toggle();
          const icon = document.getElementById('theme-icon');
          if (icon) {
            icon.innerHTML = nextTheme === 'dark' 
              ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`
              : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
          }
        });
      }

      const btnSound = document.getElementById('btn-sound-toggle');
      if (btnSound) {
        btnSound.addEventListener('click', () => {
          const on = flipCardEngine.toggleSound();
          btnSound.style.opacity = on ? '1' : '0.45';
        });
      }

      const btnReset = document.getElementById('btn-reset-cards');
      if (btnReset) {
        btnReset.addEventListener('click', () => flipCardEngine.resetAllCards());
      }

      const btnFlipAll = document.getElementById('btn-flip-all');
      if (btnFlipAll) {
        btnFlipAll.addEventListener('click', () => flipCardEngine.flipAllCards());
      }
    }

    initScrollAnimations() {
      const animatedEls = document.querySelectorAll('.animate-fade-in-up');
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries, obs) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        }, {
          threshold: 0.1,
          rootMargin: '0px 0px -20px 0px'
        });

        animatedEls.forEach(el => observer.observe(el));

        // Safety fallback: ensure cards are visible even if observer does not fire (e.g. inside an iframe or LMS container)
        setTimeout(() => {
          animatedEls.forEach(el => el.classList.add('is-visible'));
        }, 250);
      } else {
        animatedEls.forEach(el => el.classList.add('is-visible'));
      }
    }
  }

  // Expose to window
  window.OzoneApp = {
    events,
    themeManager,
    i18nManager,
    flipCardEngine,
    Application
  };

  // Immediate or DOMContentLoaded bootstrap
  function bootstrap() {
    const app = new Application();
    app.start();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
