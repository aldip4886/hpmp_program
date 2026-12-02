/**
 * Theme Manager Module
 * Manages Dark and Light theme toggles with localStorage persistence.
 */

import { events } from './events.js';

class ThemeManager {
  constructor() {
    this.currentTheme = 'light';
    this.btnToggle = null;
    this.iconEl = null;
  }

  init(defaultTheme = 'light') {
    this.defaultTheme = defaultTheme;
    const storageKey = `bpo_theme_${defaultTheme}`;
    let savedTheme = defaultTheme;
    try {
      savedTheme = localStorage.getItem(storageKey) || localStorage.getItem('bpo_theme') || defaultTheme;
    } catch (e) {
      console.info('[Theme] Storage restricted, using default theme:', defaultTheme);
    }
    this.btnToggle = document.getElementById('btn-theme-toggle');
    this.iconEl = document.getElementById('theme-icon');

    this.applyTheme(savedTheme, false);

    if (this.btnToggle) {
      this.btnToggle.addEventListener('click', () => this.toggleTheme());
    }
  }

  applyTheme(theme, emitEvent = true) {
    this.currentTheme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', this.currentTheme);

    try {
      if (this.defaultTheme) {
        localStorage.setItem(`bpo_theme_${this.defaultTheme}`, this.currentTheme);
      }
      localStorage.setItem('bpo_theme', this.currentTheme);
    } catch (e) {}

    this.updateUI();

    if (emitEvent) {
      events.emit('theme.changed', { theme: this.currentTheme });
    }
  }

  toggleTheme() {
    const nextTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
    this.applyTheme(nextTheme, true);
  }

  updateUI() {
    if (!this.iconEl) return;

    if (this.currentTheme === 'dark') {
      // Moon icon
      this.iconEl.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
      `;
      if (this.btnToggle) this.btnToggle.setAttribute('aria-label', 'Ganti ke Tema Terang');
    } else {
      // Sun icon
      this.iconEl.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line>
          <line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
      `;
      if (this.btnToggle) this.btnToggle.setAttribute('aria-label', 'Ganti ke Tema Gelap');
    }
  }
}

export const theme = new ThemeManager();
