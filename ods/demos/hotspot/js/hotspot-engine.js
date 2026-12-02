/**
 * Hotspot Interaction Engine (House Systems & Refrigerants)
 * Manages equipment pins, floating callout cards, dynamic SVG leader lines, and dock navigation.
 */

import { events } from './events.js';
import { sound } from './sound.js';
import { i18n } from './i18n.js';
import { progress } from './progress.js';
import { modal } from './modal.js';

class HotspotEngine {
  constructor() {
    this.hotspots = [];
    this.pinsLayerEl = null;
    this.calloutsLayerEl = null;
    this.linesSvgEl = null;
    this.dockTrackEl = null;
    this.sceneContainerEl = null;
    this.activeId = null;
  }

  init(hotspotsData) {
    this.hotspots = hotspotsData || [];
    this.pinsLayerEl = document.getElementById('hotspot-pins-layer');
    this.calloutsLayerEl = document.getElementById('callouts-layer');
    this.linesSvgEl = document.getElementById('leader-lines-svg');
    this.sceneContainerEl = document.querySelector('.scene-aspect-ratio');

    this.renderPins();
    this.renderCallouts();
    this.renderLeaderLines();

    // Re-draw lines on window resize
    window.addEventListener('resize', () => {
      this.renderLeaderLines();
    });

    events.on('language.changed', () => {
      this.updateLabels();
    });

    events.on('hotspot.opened', payload => {
      this.setActive(payload.id);
    });

    events.on('hotspot.closed', () => {
      this.clearActive();
    });

    events.on('interaction.reset', () => {
      this.clearActive();
      this.refreshStates();
    });
  }

  renderPins() {
    if (!this.pinsLayerEl) return;
    this.pinsLayerEl.innerHTML = '';

    const lang = i18n.currentLang;

    this.hotspots.forEach(hotspot => {
      const pinBtn = document.createElement('button');
      pinBtn.type = 'button';
      pinBtn.className = `equipment-pin ${progress.hasVisited(hotspot.id) ? 'is-visited' : ''}`;
      pinBtn.id = `pin-${hotspot.id}`;
      pinBtn.setAttribute('data-hotspot-id', hotspot.id);
      pinBtn.style.left = `${hotspot.pin.x}%`;
      pinBtn.style.top = `${hotspot.pin.y}%`;

      const labelText = hotspot.label[lang] || hotspot.label.id;
      pinBtn.setAttribute('aria-label', `Titik ${labelText}`);
      pinBtn.setAttribute('aria-haspopup', 'dialog');

      pinBtn.innerHTML = `
        <span class="equipment-pin-pulse" aria-hidden="true"></span>
        <span class="pin-center-dot" aria-hidden="true"></span>
      `;

      pinBtn.addEventListener('mouseenter', () => {
        sound.playClick();
        this.highlightPair(hotspot.id, true);
      });

      pinBtn.addEventListener('mouseleave', () => {
        if (this.activeId !== hotspot.id) {
          this.highlightPair(hotspot.id, false);
        }
      });

      pinBtn.addEventListener('click', () => {
        modal.open(hotspot, pinBtn);
      });

      this.pinsLayerEl.appendChild(pinBtn);
    });
  }

  renderCallouts() {
    if (!this.calloutsLayerEl) return;
    this.calloutsLayerEl.innerHTML = '';

    const lang = i18n.currentLang;

    this.hotspots.forEach(hotspot => {
      const calloutEl = document.createElement('div');
      calloutEl.className = `floating-callout align-${hotspot.callout.align || 'left'}`;
      calloutEl.id = `callout-${hotspot.id}`;
      calloutEl.setAttribute('data-hotspot-id', hotspot.id);
      calloutEl.setAttribute('tabindex', '0');
      calloutEl.setAttribute('role', 'button');
      calloutEl.style.left = `${hotspot.callout.x}%`;
      calloutEl.style.top = `${hotspot.callout.y}%`;

      const labelText = hotspot.label[lang] || hotspot.label.id;
      const subText = hotspot.quickSub[lang] || hotspot.quickSub.id;
      calloutEl.setAttribute('aria-label', `${labelText} - ${subText}`);

      calloutEl.innerHTML = `
        <div class="callout-lens">
          <picture>
            <source srcset="${hotspot.thumbnail}" type="image/webp">
            <img src="${hotspot.thumbnailPng}" alt="${labelText}">
          </picture>
        </div>
        <div class="callout-card-body">
          <div class="callout-header">
            <div class="callout-header-icon">
              <img src="assets/icons/${hotspot.icon}.svg" width="16" height="16" alt="" aria-hidden="true" style="filter: brightness(0) invert(1);">
            </div>
            <span class="callout-header-title" id="callout-title-${hotspot.id}">${labelText}</span>
          </div>
          <div class="callout-content">
            <span class="callout-sub" id="callout-sub-${hotspot.id}">${subText}</span>
            <span class="callout-tags">${hotspot.quickTags}</span>
            <span class="callout-learn-btn">
              <span class="callout-learn-text">${i18n.getText('learnMore')}</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </span>
          </div>
        </div>
      `;

      calloutEl.addEventListener('mouseenter', () => {
        sound.playClick();
        this.highlightPair(hotspot.id, true);
      });

      calloutEl.addEventListener('mouseleave', () => {
        if (this.activeId !== hotspot.id) {
          this.highlightPair(hotspot.id, false);
        }
      });

      calloutEl.addEventListener('click', () => {
        modal.open(hotspot, calloutEl);
      });

      calloutEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          modal.open(hotspot, calloutEl);
        }
      });

      this.calloutsLayerEl.appendChild(calloutEl);
    });
  }

  renderLeaderLines() {
    if (!this.linesSvgEl || !this.sceneContainerEl) return;
    this.linesSvgEl.innerHTML = '';

    const sceneRect = this.sceneContainerEl.getBoundingClientRect();
    if (sceneRect.width === 0 || sceneRect.height === 0) return;

    this.linesSvgEl.setAttribute('viewBox', `0 0 ${sceneRect.width} ${sceneRect.height}`);

    this.hotspots.forEach(hotspot => {
      const pinEl = document.getElementById(`pin-${hotspot.id}`);
      const calloutEl = document.getElementById(`callout-${hotspot.id}`);
      if (!pinEl || !calloutEl) return;

      const pinRect = pinEl.getBoundingClientRect();
      const calloutRect = calloutEl.getBoundingClientRect();

      // Start line at center of pin
      const x1 = pinRect.left + pinRect.width / 2 - sceneRect.left;
      const y1 = pinRect.top + pinRect.height / 2 - sceneRect.top;

      // End line at closest edge/center of callout lens
      const lensEl = calloutEl.querySelector('.callout-lens');
      const lensRect = lensEl ? lensEl.getBoundingClientRect() : calloutRect;
      
      const x2 = lensRect.left + lensRect.width / 2 - sceneRect.left;
      const y2 = lensRect.top + lensRect.height / 2 - sceneRect.top;

      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', x1);
      line.setAttribute('y1', y1);
      line.setAttribute('x2', x2);
      line.setAttribute('y2', y2);
      line.setAttribute('class', 'leader-line');
      line.setAttribute('id', `line-${hotspot.id}`);

      this.linesSvgEl.appendChild(line);
    });
  }

  highlightPair(id, state) {
    const pinEl = document.getElementById(`pin-${id}`);
    const calloutEl = document.getElementById(`callout-${id}`);
    const lineEl = document.getElementById(`line-${id}`);

    if (lineEl) lineEl.classList.toggle('is-active', state);
    if (calloutEl) calloutEl.classList.toggle('is-active', state);
    if (pinEl) pinEl.classList.toggle('is-active', state);
  }

  setActive(id) {
    this.activeId = id;

    this.hotspots.forEach(h => {
      const isActive = h.id === id;
      const isVisited = progress.hasVisited(h.id);

      const pinEl = document.getElementById(`pin-${h.id}`);
      const calloutEl = document.getElementById(`callout-${h.id}`);
      const lineEl = document.getElementById(`line-${h.id}`);

      if (pinEl) {
        pinEl.classList.toggle('is-active', isActive);
        pinEl.classList.toggle('is-visited', isVisited);
      }
      if (calloutEl) {
        calloutEl.classList.toggle('is-active', isActive);
      }
      if (lineEl) {
        lineEl.classList.toggle('is-active', isActive);
      }
    });
  }

  clearActive() {
    this.activeId = null;

    this.hotspots.forEach(h => {
      const isVisited = progress.hasVisited(h.id);

      const pinEl = document.getElementById(`pin-${h.id}`);
      const calloutEl = document.getElementById(`callout-${h.id}`);
      const lineEl = document.getElementById(`line-${h.id}`);

      if (pinEl) {
        pinEl.classList.remove('is-active');
        pinEl.classList.toggle('is-visited', isVisited);
      }
      if (calloutEl) {
        calloutEl.classList.remove('is-active');
      }
      if (lineEl) {
        lineEl.classList.remove('is-active');
      }
    });
  }

  refreshStates() {
    this.hotspots.forEach(h => {
      const isVisited = progress.hasVisited(h.id);
      const pinEl = document.getElementById(`pin-${h.id}`);
      if (pinEl) pinEl.classList.toggle('is-visited', isVisited);
    });
  }

  updateLabels() {
    const lang = i18n.currentLang;

    this.hotspots.forEach(hotspot => {
      const labelText = hotspot.label[lang] || hotspot.label.id;
      const subText = hotspot.quickSub[lang] || hotspot.quickSub.id;

      const titleEl = document.getElementById(`callout-title-${hotspot.id}`);
      if (titleEl) titleEl.textContent = labelText;

      const subEl = document.getElementById(`callout-sub-${hotspot.id}`);
      if (subEl) subEl.textContent = subText;

      const pinEl = document.getElementById(`pin-${hotspot.id}`);
      if (pinEl) pinEl.setAttribute('aria-label', `Titik ${labelText}`);
    });

    const learnMoreTexts = document.querySelectorAll('.callout-learn-text');
    learnMoreTexts.forEach(el => {
      el.textContent = i18n.getText('learnMore');
    });

    // Re-draw SVG lines in case element text changed slightly
    setTimeout(() => this.renderLeaderLines(), 50);
  }
}

export const hotspotEngine = new HotspotEngine();
