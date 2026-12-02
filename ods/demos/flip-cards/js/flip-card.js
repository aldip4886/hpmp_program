/**
 * Flip Card Engine Module
 * Manages rendering, 3D flip states, progress calculation, Web Audio sound effects,
 * keyboard accessibility, and tracking event emission (FR-01, FR-02, FR-08, FR-09).
 */

import events from './events.js';
import i18n from './i18n.js';

export class FlipCardEngine {
  constructor() {
    this.container = null;
    this.content = null;
    this.config = null;
    this.cardsState = new Map(); // cardId -> { isFlipped: boolean }
    this.viewedCardIds = new Set();
    this.soundEnabled = false;
    this.audioCtx = null;
    this.completionAnnounced = false;
  }

  init(containerElement, contentData, configData) {
    if (this.isInitialized) return;
    this.isInitialized = true;

    this.container = containerElement;
    this.content = contentData;
    this.config = configData;
    this.soundEnabled = configData?.behavior?.enableSoundEffects ?? false;

    // Initialize state map for each card
    this.content.cards.forEach(card => {
      this.cardsState.set(card.id, { isFlipped: false });
    });

    // Listen for language changes to update card text dynamically
    events.on('language.changed', () => {
      this.updateCardTexts();
      this.updateProgressUI();
    });

    this.render();
    this.updateProgressUI();
  }

  /**
   * Synthesize audio feedback via Web Audio API (No external sound files required)
   */
  playSound(type = 'flip') {
    if (!this.soundEnabled) return;
    try {
      if (!this.audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        this.audioCtx = new AudioContext();
      }
      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }

      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      const now = this.audioCtx.currentTime;

      if (type === 'flip') {
        // Soft smooth paper/card whoosh swoosh sound
        osc.type = 'sine';
        osc.frequency.setValueAtTime(180, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.12);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.start(now);
        osc.stop(now + 0.14);
      } else if (type === 'complete') {
        // Celestial achievement chime
        const frequencies = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        frequencies.forEach((freq, index) => {
          const chimeOsc = this.audioCtx.createOscillator();
          const chimeGain = this.audioCtx.createGain();
          chimeOsc.type = 'triangle';
          chimeOsc.frequency.value = freq;
          chimeOsc.connect(chimeGain);
          chimeGain.connect(this.audioCtx.destination);

          const startTime = now + index * 0.08;
          chimeGain.gain.setValueAtTime(0.12, startTime);
          chimeGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.6);
          chimeOsc.start(startTime);
          chimeOsc.stop(startTime + 0.6);
        });
      }
    } catch (e) {
      // AudioContext unavailable or blocked by autoplay policy
    }
  }

  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
    return this.soundEnabled;
  }

  /**
   * Initial DOM rendering
   */
  render() {
    if (!this.container || !this.content) return;
    this.container.innerHTML = '';

    const lang = i18n.getLanguage();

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
              <img src="${card.image}" alt="Tahap ${card.order}: ${cardData.title}" class="card-front-img" loading="lazy">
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
                <span data-i18n="flipBackHint">${i18n.getUiString('flipBackHint')}</span>
              </button>
            </footer>
          </div>
        </div>
      `;

      // Sequence connecting arrow for desktop
      if (card.arrowNext && index < this.content.cards.length - 1) {
        const arrow = document.createElement('div');
        arrow.className = 'sequence-arrow-connector';
        arrow.setAttribute('aria-hidden', 'true');
        arrow.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;
        cardEl.appendChild(arrow);
      }

      // Event listeners for interaction
      cardEl.addEventListener('click', (e) => {
        // If clicking on close or flip-back buttons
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

  /**
   * Update texts without losing flip states
   */
  updateCardTexts() {
    const lang = i18n.getLanguage();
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

    // Check multiple-open behavior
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
      const lang = i18n.getLanguage();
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

      // Check if all cards viewed
      if (this.viewedCardIds.size === this.content.cards.length && !this.completionAnnounced) {
        this.completionAnnounced = true;
        this.playSound('complete');
        this.showCompletionCelebration();

        events.emit('cards.all_viewed', {
          cardIds: Array.from(this.viewedCardIds)
        });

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
    if (fill) {
      fill.style.width = `${percentage}%`;
    }

    const countText = document.getElementById('progress-count');
    if (countText) {
      countText.textContent = `${viewed} / ${total}`;
    }
  }

  showCompletionCelebration() {
    const banner = document.getElementById('completion-banner');
    if (banner) {
      banner.classList.remove('hidden');
      banner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }
}

export const flipCardEngine = new FlipCardEngine();
export default flipCardEngine;
