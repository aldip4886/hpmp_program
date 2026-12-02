/**
 * Internationalization (i18n) Module
 * Handles dynamic language switching between ID and EN.
 */

import { events } from './events.js';

class I18nManager {
  constructor() {
    this.currentLang = 'id';
    this.uiData = {};
    this.btnToggle = null;
    this.langLabel = null;
  }

  init(contentData, defaultLang = 'id') {
    this.uiData = contentData.ui || {};
    this.defaultLang = defaultLang;
    const storageKey = `bpo_lang_${defaultLang}`;
    let savedLang = defaultLang;
    try {
      savedLang = localStorage.getItem(storageKey) || localStorage.getItem('bpo_lang') || defaultLang;
    } catch (e) {
      console.info('[I18n] Storage restricted, using default language:', defaultLang);
    }
    this.btnToggle = document.getElementById('btn-lang-toggle');
    this.langLabel = document.getElementById('lang-label');

    this.setLanguage(savedLang, false);

    if (this.btnToggle) {
      this.btnToggle.addEventListener('click', () => this.toggleLanguage());
    }
  }

  setLanguage(lang, emitEvent = true) {
    this.currentLang = lang === 'en' ? 'en' : 'id';
    document.documentElement.setAttribute('lang', this.currentLang);

    try {
      if (this.defaultLang) {
        localStorage.setItem(`bpo_lang_${this.defaultLang}`, this.currentLang);
      }
      localStorage.setItem('bpo_lang', this.currentLang);
    } catch (e) {}

    this.updateUI();

    if (emitEvent) {
      events.emit('language.changed', { language: this.currentLang });
    }
  }

  toggleLanguage() {
    const nextLang = this.currentLang === 'id' ? 'en' : 'id';
    this.setLanguage(nextLang, true);
  }

  getText(key) {
    const langStrings = this.uiData[this.currentLang] || this.uiData.id || {};
    return langStrings[key] || key;
  }

  updateUI() {
    // Update button text
    if (this.langLabel) {
      this.langLabel.textContent = this.currentLang.toUpperCase();
    }
    if (this.btnToggle) {
      this.btnToggle.setAttribute('aria-label', this.getText('langSwitch'));
    }

    // Update all elements with data-i18n
    const translatableElements = document.querySelectorAll('[data-i18n]');
    translatableElements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = this.getText(key);
      if (val) {
        if (el.hasAttribute('data-i18n-html')) {
          el.innerHTML = val;
        } else {
          el.textContent = val;
        }
      }
    });

    // Update instruction text
    const instructionEl = document.getElementById('instruction-text');
    if (instructionEl) {
      instructionEl.textContent = this.getText('instruction');
    }

    // Update subtitle
    const subtitleEl = document.getElementById('main-subtitle');
    if (subtitleEl) {
      subtitleEl.textContent = this.getText('subtitle');
    }

    // Update main title
    const mainTitleEl = document.getElementById('main-title');
    if (mainTitleEl) {
      const title = this.getText('title');
      const highlight = this.getText('titleHighlight');
      if (highlight && title.includes(highlight)) {
        const base = title.replace(highlight, '').trim();
        mainTitleEl.innerHTML = `${base} <span class="title-highlight">${highlight}</span>`;
      } else {
        mainTitleEl.textContent = title;
      }
    }
  }
}

export const i18n = new I18nManager();
