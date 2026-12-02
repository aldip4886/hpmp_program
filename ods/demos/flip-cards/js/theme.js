/**
 * Theme Management Module
 * Manages Dark (Atmospheric Cosmos) and Light modes.
 * Supports system preference detection, localStorage persistence, and event notification.
 */

import events from './events.js';

export class ThemeManager {
  constructor(defaultTheme = 'dark') {
    this.currentTheme = defaultTheme;
    this.storageKey = 'ozone_flip_cards_user_theme';
    this.persist = true;
  }

  init(config) {
    const defaultTheme = config?.appearance?.defaultTheme || 'light';
    this.persist = config?.appearance?.persistPreference !== false;
    this.storageKey = (config?.app?.id || 'ozone_cards') + '_user_theme_override';
    
    let savedTheme = null;
    if (this.persist) {
      try {
        savedTheme = localStorage.getItem(this.storageKey);
      } catch (e) {}
    }

    if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
      this.currentTheme = savedTheme;
    } else {
      this.currentTheme = defaultTheme;
    }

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

    if (notify) {
      events.emit('theme.changed', { theme });
    }
  }

  toggle() {
    const nextTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
    this.applyTheme(nextTheme, true, true);
    return this.currentTheme;
  }

  getTheme() {
    return this.currentTheme;
  }
}

export const themeManager = new ThemeManager();
export default themeManager;
