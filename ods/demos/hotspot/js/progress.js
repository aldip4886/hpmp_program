/**
 * Progress Tracker Module
 * Tracks explored hotspots and checks completion status.
 */

import { events } from './events.js';
import { sound } from './sound.js';
import { i18n } from './i18n.js';

class ProgressTracker {
  constructor() {
    this.total = 8;
    this.visited = new Set();
    this.isCompleted = false;
    this.trackFillEl = null;
    this.counterEl = null;
    this.badgeEl = null;
    this.btnReset = null;
  }

  init(totalCount = 8) {
    this.total = totalCount;
    this.trackFillEl = document.getElementById('progress-fill');
    this.counterEl = document.getElementById('progress-counter');
    this.badgeEl = document.getElementById('completion-badge');
    this.btnReset = document.getElementById('btn-reset');

    // Restore from sessionStorage if exists
    try {
      const saved = sessionStorage.getItem('bpo_visited');
      if (saved) {
        const arr = JSON.parse(saved);
        arr.forEach(id => this.visited.add(id));
      }
    } catch (e) {}

    if (this.btnReset) {
      this.btnReset.addEventListener('click', () => this.reset());
    }

    events.on('hotspot.opened', payload => {
      this.markVisited(payload.id);
    });

    events.on('language.changed', () => {
      this.updateUI();
    });

    this.updateUI();
  }

  markVisited(id) {
    if (!id) return;
    const isNew = !this.visited.has(id);
    this.visited.add(id);

    try {
      sessionStorage.setItem('bpo_visited', JSON.stringify([...this.visited]));
    } catch (e) {}

    this.updateUI();

    if (isNew && this.visited.size === this.total && !this.isCompleted) {
      this.isCompleted = true;
      sound.playComplete();
      events.emit('all_hotspots_viewed', { totalExplored: this.total });
      events.emit('interaction.completed', {
        totalExplored: this.total,
        ruleId: 'all_visited',
        timestamp: new Date().toISOString()
      });
    }
  }

  reset() {
    this.visited.clear();
    this.isCompleted = false;
    try {
      sessionStorage.removeItem('bpo_visited');
    } catch (e) {}

    sound.playClick();
    this.updateUI();
    events.emit('interaction.reset');
  }

  hasVisited(id) {
    return this.visited.has(id);
  }

  updateUI() {
    const count = this.visited.size;
    const pct = Math.round((count / this.total) * 100);

    if (this.trackFillEl) {
      this.trackFillEl.style.width = `${pct}%`;
    }

    if (this.counterEl) {
      this.counterEl.textContent = `${count}/${this.total} (${pct}%)`;
    }

    if (this.badgeEl) {
      if (count === this.total) {
        this.badgeEl.classList.add('is-visible');
      } else {
        this.badgeEl.classList.remove('is-visible');
      }
    }
  }
}

export const progress = new ProgressTracker();
