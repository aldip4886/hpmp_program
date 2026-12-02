/**
 * Voiceover Audio Manager
 * Manages intro voiceover playback and language synchronization (ID/EN).
 * Plays automatically when user loads the page, handling modern browser autoplay restrictions seamlessly.
 */

import { events } from './events.js';

class VoiceoverEngine {
  constructor() {
    this.audio = null;
    this.currentLang = 'id';
    this.isPlaying = false;
    this.enabled = true;
    this.hasUserInteracted = false;
    this.files = {
      id: 'voice/pengantar_interactive_hotspot_ID.wav',
      en: 'voice/pengantar_interactive_hotspot_EN.wav'
    };
  }

  init(initialLang = 'id', autoPlay = true, initialEnabled = true) {
    this.currentLang = initialLang === 'en' ? 'en' : 'id';
    this.enabled = Boolean(initialEnabled);

    // Create native audio element
    this.audio = new Audio();
    this.audio.preload = 'auto';
    this.audio.src = this.files[this.currentLang];
    this.audio.muted = !this.enabled;

    // Audio lifecycle listeners
    this.audio.addEventListener('play', () => {
      this.isPlaying = true;
    });

    this.audio.addEventListener('pause', () => {
      this.isPlaying = false;
    });

    this.audio.addEventListener('ended', () => {
      this.isPlaying = false;
    });

    this.audio.addEventListener('error', (e) => {
      console.warn('[Voiceover] Audio playback error / not found:', e);
      this.isPlaying = false;
    });

    // Listen to global language change to keep narration synced
    events.on('language.changed', (data) => {
      const newLang = data.language === 'en' ? 'en' : 'id';
      if (newLang !== this.currentLang) {
        this.changeLanguage(newLang);
      }
    });

    // Listen to global sound toggle
    events.on('sound.toggled', (data) => {
      this.setEnabled(data.enabled);
    });

    // Global interaction listener: if browser blocks initial autoplay without gesture,
    // immediately trigger playback on the very first user click, tap, or keypress anywhere on the page
    const unlockAutoplay = () => {
      if (!this.isPlaying && this.audio && !this.audio.ended && this.audio.currentTime === 0) {
        this.play().catch(() => {});
      }
      this.hasUserInteracted = true;
      window.removeEventListener('click', unlockAutoplay);
      window.removeEventListener('keydown', unlockAutoplay);
      window.removeEventListener('touchstart', unlockAutoplay);
      window.removeEventListener('pointerdown', unlockAutoplay);
    };

    window.addEventListener('click', unlockAutoplay, { passive: true });
    window.addEventListener('keydown', unlockAutoplay, { passive: true });
    window.addEventListener('touchstart', unlockAutoplay, { passive: true });
    window.addEventListener('pointerdown', unlockAutoplay, { passive: true });

    if (autoPlay) {
      this.attemptAutoPlay();
    }
  }

  setEnabled(val) {
    this.enabled = Boolean(val);
    if (this.audio) {
      this.audio.muted = !this.enabled;
      if (!this.enabled) {
        // Pause audio immediately when sound is turned off
        this.pause();
      } else {
        // If sound was turned back on and user hasn't finished the intro, resume playing
        if (this.audio.currentTime > 0 && !this.audio.ended && !this.isPlaying) {
          this.play().catch(() => {});
        }
      }
    }
  }

  attemptAutoPlay() {
    if (!this.audio) return;
    if (!this.enabled) {
      this.audio.muted = true;
    }
    const playPromise = this.audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          this.isPlaying = true;
          console.info('[Voiceover] Autoplay started successfully upon page load.');
        })
        .catch((err) => {
          console.info('[Voiceover] Autoplay was prevented by browser security policy. Will play on first user interaction.', err);
          this.isPlaying = false;
        });
    }
  }

  async play() {
    if (!this.audio) return;
    try {
      this.audio.muted = !this.enabled;
      await this.audio.play();
      this.isPlaying = true;
    } catch (err) {
      console.warn('[Voiceover] Play failed:', err);
    }
  }

  pause() {
    if (!this.audio) return;
    this.audio.pause();
    this.isPlaying = false;
  }

  changeLanguage(newLang) {
    const wasPlaying = this.isPlaying;
    const prevTime = this.audio ? this.audio.currentTime : 0;

    this.currentLang = newLang;
    if (this.audio) {
      this.audio.pause();
      this.audio.src = this.files[this.currentLang];
      this.audio.muted = !this.enabled;
      this.audio.load();

      if (wasPlaying && this.enabled) {
        this.audio.currentTime = prevTime;
        this.play();
      }
    }
  }
}

export const voiceover = new VoiceoverEngine();
