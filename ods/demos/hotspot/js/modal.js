/**
 * Modal Manager Module
 * Manages the detailed card modal, animations, keyboard trapping, and navigation.
 */

import { events } from './events.js';
import { sound } from './sound.js';
import { i18n } from './i18n.js';

class ModalManager {
  constructor() {
    this.backdropEl = null;
    this.cardEl = null;
    this.closeBtnEl = null;
    this.activeHotspot = null;
    this.allHotspots = [];
    this.triggerEl = null;
    this.isOpen = false;
  }

  init(hotspotsList) {
    this.allHotspots = hotspotsList || [];
    this.backdropEl = document.getElementById('modal-backdrop');
    this.cardEl = document.getElementById('modal-card');
    this.closeBtnEl = document.getElementById('modal-close-btn');

    if (this.closeBtnEl) {
      this.closeBtnEl.addEventListener('click', () => this.close());
    }

    if (this.backdropEl) {
      this.backdropEl.addEventListener('click', (e) => {
        if (e.target === this.backdropEl) {
          this.close();
        }
      });
    }

    // Keyboard handlers (Escape & Tab trapping)
    window.addEventListener('keydown', (e) => {
      if (!this.isOpen) return;

      if (e.key === 'Escape') {
        this.close();
      } else if (e.key === 'Tab') {
        this.handleFocusTrap(e);
      } else if (e.key === 'ArrowRight') {
        this.navigate(1);
      } else if (e.key === 'ArrowLeft') {
        this.navigate(-1);
      }
    });

    events.on('language.changed', () => {
      if (this.isOpen && this.activeHotspot) {
        this.render(this.activeHotspot);
      }
    });
  }

  open(hotspot, triggerElement = null) {
    if (!hotspot) return;
    this.activeHotspot = hotspot;
    this.triggerEl = triggerElement;
    this.isOpen = true;

    this.render(hotspot);

    if (this.backdropEl) {
      this.backdropEl.classList.add('is-active');
      this.backdropEl.setAttribute('aria-hidden', 'false');
    }

    sound.playOpen();

    // Trap focus to close button
    setTimeout(() => {
      if (this.closeBtnEl) {
        this.closeBtnEl.focus();
      }
    }, 50);

    const lang = i18n.currentLang;
    const content = hotspot.content[lang] || hotspot.content.id;
    events.emit('hotspot.opened', {
      id: hotspot.id,
      title: content.title,
      language: lang
    });
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;

    if (this.backdropEl) {
      this.backdropEl.classList.remove('is-active');
      this.backdropEl.setAttribute('aria-hidden', 'true');
    }

    sound.playClose();

    if (this.activeHotspot) {
      events.emit('hotspot.closed', { id: this.activeHotspot.id });
    }

    // Return focus to triggering hotspot element
    if (this.triggerEl) {
      this.triggerEl.focus();
    }
  }

  navigate(dir) {
    if (!this.activeHotspot) return;
    const currentIndex = this.allHotspots.findIndex(h => h.id === this.activeHotspot.id);
    if (currentIndex === -1) return;

    const nextIndex = currentIndex + dir;
    if (nextIndex >= 0 && nextIndex < this.allHotspots.length) {
      const nextHotspot = this.allHotspots[nextIndex];
      // Find corresponding button in DOM to update trigger
      const newTrigger = document.querySelector(`[data-hotspot-id="${nextHotspot.id}"]`);
      this.open(nextHotspot, newTrigger);
    }
  }

  render(hotspot) {
    const lang = i18n.currentLang;
    const data = hotspot.content[lang] || hotspot.content.id;
    const ui = (key) => i18n.getText(key);

    // 1. Thumbnail Image
    const thumbImg = document.getElementById('modal-thumb-img');
    if (thumbImg) {
      thumbImg.src = hotspot.thumbnail;
      thumbImg.alt = data.title;
      thumbImg.onerror = () => {
        thumbImg.src = hotspot.thumbnailPng;
      };
    }

    // 2. Icon Badge
    const iconBadge = document.getElementById('modal-icon-badge');
    if (iconBadge) {
      iconBadge.innerHTML = `<img src="assets/icons/${hotspot.icon}.svg" width="26" height="26" alt="" aria-hidden="true" style="filter: brightness(0) invert(1);">`;
    }

    // 3. Title & Subtitle
    const titleEl = document.getElementById('modal-title');
    if (titleEl) titleEl.textContent = data.title;

    const subtitleEl = document.getElementById('modal-subtitle');
    if (subtitleEl) {
      const roomName = hotspot.room ? (hotspot.room[lang] || hotspot.room.id) : '';
      subtitleEl.textContent = roomName ? `${roomName} • ${data.subtitle}` : data.subtitle;
    }

    // 4. Description
    const descEl = document.getElementById('modal-desc');
    if (descEl) descEl.textContent = data.description;

    // 5. Substance Examples Card
    const substanceBox = document.getElementById('modal-substance-box');
    if (substanceBox) {
      let html = `<div class="substance-title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
        ${ui('examplesLabel')}
      </div>
      <ul class="substance-list">`;

      if (data.examples.bpo && data.examples.bpo.length) {
        html += `<li class="substance-item">
          <span class="substance-bullet bullet-bpo" aria-hidden="true"></span>
          <div><strong class="substance-strong">${ui('bpoLabel')}:</strong> ${data.examples.bpo.join(', ')}</div>
        </li>`;
      }

      if (data.examples.hfc && data.examples.hfc.length) {
        html += `<li class="substance-item">
          <span class="substance-bullet bullet-hfc" aria-hidden="true"></span>
          <div><strong class="substance-strong">${ui('hfcLabel')}:</strong> ${data.examples.hfc.join(', ')}</div>
        </li>`;
      }

      if (data.examples.alt && data.examples.alt.length) {
        html += `<li class="substance-item">
          <span class="substance-bullet bullet-alt" aria-hidden="true"></span>
          <div><strong class="substance-strong">${ui('altLabel')}:</strong> ${data.examples.alt.join(', ')}</div>
        </li>`;
      }

      html += `</ul>`;
      substanceBox.innerHTML = html;
    }

    // 6. Environmental Impact
    const impactEl = document.getElementById('modal-impact-desc');
    if (impactEl) impactEl.textContent = data.environmentalImpact;

    // 7. Technical Caution
    const cautionEl = document.getElementById('modal-caution-desc');
    if (cautionEl) cautionEl.textContent = data.caution;

    // 8. Navigation Buttons & Counter
    const currentIndex = this.allHotspots.findIndex(h => h.id === hotspot.id);
    const prevBtn = document.getElementById('modal-prev-btn');
    const nextBtn = document.getElementById('modal-next-btn');
    const counterEl = document.getElementById('modal-nav-counter');

    if (prevBtn) {
      prevBtn.disabled = currentIndex <= 0;
      prevBtn.innerHTML = `&larr; ${ui('prev')}`;
      prevBtn.onclick = () => this.navigate(-1);
    }

    if (nextBtn) {
      nextBtn.disabled = currentIndex >= this.allHotspots.length - 1;
      nextBtn.innerHTML = `${ui('next')} &rarr;`;
      nextBtn.onclick = () => this.navigate(1);
    }

    if (counterEl) {
      counterEl.textContent = `${currentIndex + 1} / ${this.allHotspots.length}`;
    }
  }

  handleFocusTrap(e) {
    if (!this.cardEl) return;
    const focusable = this.cardEl.querySelectorAll('button:not([disabled]), [tabindex]:not([tabindex="-1"])');
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
}

export const modal = new ModalManager();
