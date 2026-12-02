/**
 * Internationalization (i18n) Module
 * Manages multilingual state (Bahasa Indonesia & English).
 * Synchronizes UI labels and emits language.changed events (FR-03).
 */

import events from './events.js';

export class I18nManager {
  constructor() {
    this.currentLanguage = 'id';
    this.content = null;
    this.storageKey = 'ozone_flip_cards_user_lang';
    this.persist = true;
  }

  init(contentData, configData) {
    this.content = contentData;
    const defaultLang = configData?.i18n?.defaultLanguage || 'id';
    this.persist = configData?.i18n?.persistPreference !== false;
    this.storageKey = (configData?.app?.id || 'ozone_cards') + '_user_lang_override';

    let savedLang = null;
    if (this.persist) {
      try {
        savedLang = localStorage.getItem(this.storageKey);
      } catch (e) {}
    }

    if (savedLang && (savedLang === 'id' || savedLang === 'en')) {
      this.currentLanguage = savedLang;
    } else {
      this.currentLanguage = defaultLang;
    }

    this.applyLanguage(this.currentLanguage, false, false);
  }

  applyLanguage(lang, notify = true, saveToStorage = false) {
    const prevLang = this.currentLanguage;
    this.currentLanguage = lang;
    if (saveToStorage && this.persist) {
      try {
        localStorage.setItem(this.storageKey, lang);
      } catch (e) {}
    }
    document.documentElement.setAttribute('lang', lang);

    this.updateStaticElements();

    if (notify) {
      events.emit('language.changed', {
        from: prevLang,
        to: lang
      });
    }
  }

  toggle() {
    const nextLang = this.currentLanguage === 'id' ? 'en' : 'id';
    this.applyLanguage(nextLang, true, true);
    return this.currentLanguage;
  }

  getLanguage() {
    return this.currentLanguage;
  }

  getUiString(keyPath) {
    if (!this.content || !this.content.ui) return keyPath;
    const langDict = this.content.ui[this.currentLanguage] || this.content.ui['id'];

    const keys = keyPath.split('.');
    let result = langDict;
    for (const key of keys) {
      if (result && result[key] !== undefined) {
        result = result[key];
      } else {
        return keyPath;
      }
    }
    return result;
  }

  /**
   * Update all elements containing [data-i18n]
   */
  updateStaticElements() {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = this.getUiString(key);
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });

    // Update attributes like title and aria-label
    const attrElements = document.querySelectorAll('[data-i18n-attr]');
    attrElements.forEach(el => {
      const mapping = el.getAttribute('data-i18n-attr').split(':');
      if (mapping.length === 2) {
        const attr = mapping[0];
        const key = mapping[1];
        el.setAttribute(attr, this.getUiString(key));
      }
    });
  }
}

export const i18nManager = new I18nManager();
export default i18nManager;
