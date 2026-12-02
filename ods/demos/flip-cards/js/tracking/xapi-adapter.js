/**
 * xAPI (Tin Can) Tracking Adapter
 * Constructs standard ADL xAPI statements (Actor, Verb, Object, Result, Context).
 * Automatically extracts LRS endpoint, auth, and actor from URL query parameters (standard LMS launch).
 * Operates non-blockingly with queue and graceful error handling (FR-10, FR-11).
 */

import { BaseTrackingAdapter } from './tracking-adapter.js';

export class XApiTrackingAdapter extends BaseTrackingAdapter {
  constructor() {
    super('xAPIAdapter');
    this.endpoint = null;
    this.auth = null;
    this.actor = null;
    this.activityBaseId = null;
    this.statementQueue = [];
    this.isFlushing = false;
  }

  async initialize(config) {
    this.config = config;
    this.activityBaseId = config?.tracking?.activityId || 'https://kemenkeu.go.id/xapi/green-customs/ozone-depletion';

    // Parse URL launch parameters (Standard Tin Can / xAPI Launch)
    const urlParams = new URLSearchParams(window.location.search);
    const paramEndpoint = urlParams.get('endpoint');
    const paramAuth = urlParams.get('auth');
    const paramActor = urlParams.get('actor');

    this.endpoint = paramEndpoint || config?.tracking?.xapi?.endpoint || null;
    this.auth = paramAuth || config?.tracking?.xapi?.auth || null;

    if (paramActor) {
      try {
        this.actor = JSON.parse(paramActor);
      } catch (e) {
        console.warn('[xAPIAdapter] Could not parse actor param:', e);
      }
    }

    // Default anonymous actor if none provided
    if (!this.actor) {
      this.actor = {
        name: 'Learner',
        mbox: 'mailto:learner@kemenkeu.go.id',
        objectType: 'Agent'
      };
    }

    if (!this.endpoint) {
      if (this.config?.tracking?.debug) {
        console.info('[xAPIAdapter] No xAPI endpoint specified. Operating in passive mode.');
      }
      this.isInitialized = true;
      return true;
    }

    // Ensure endpoint ends with /
    if (!this.endpoint.endsWith('/')) {
      this.endpoint += '/';
    }

    this.isInitialized = true;
    if (this.config?.tracking?.debug) {
      console.info('[xAPIAdapter] Initialized with endpoint:', this.endpoint);
    }

    return true;
  }

  /**
   * Build standard statement
   */
  createStatement(verbId, verbDisplay, objectId, objectName, resultData = null) {
    const statement = {
      actor: this.actor,
      verb: {
        id: verbId,
        display: {
          'en-US': verbDisplay,
          'id-ID': verbDisplay
        }
      },
      object: {
        id: objectId,
        definition: {
          name: {
            'en-US': objectName,
            'id-ID': objectName
          },
          type: 'http://adlnet.gov/expapi/activities/interaction'
        },
        objectType: 'Activity'
      },
      timestamp: new Date().toISOString()
    };

    if (resultData) {
      statement.result = resultData;
    }

    return statement;
  }

  /**
   * Handle internal application events
   */
  async handleEvent(eventData) {
    if (!this.isInitialized) return;

    let statement = null;

    switch (eventData.event) {
      case 'interaction.initialized': {
        statement = this.createStatement(
          'http://adlnet.gov/expapi/verbs/launched',
          'launched',
          this.activityBaseId,
          'Interaksi Tahapan Penipisan Lapisan Ozon'
        );
        break;
      }

      case 'card.opened': {
        const stageObjId = `${this.activityBaseId}/stage-${eventData.order || '01'}`;
        const stageTitle = eventData.title || `Tahap ${eventData.order}`;
        statement = this.createStatement(
          'http://adlnet.gov/expapi/verbs/experienced',
          'experienced',
          stageObjId,
          stageTitle,
          {
            extensions: {
              'https://kemenkeu.go.id/xapi/ext/card-id': eventData.cardId,
              'https://kemenkeu.go.id/xapi/ext/language': eventData.language
            }
          }
        );
        break;
      }

      case 'interaction.completed':
      case 'cards.all_viewed': {
        statement = this.createStatement(
          'http://adlnet.gov/expapi/verbs/completed',
          'completed',
          this.activityBaseId,
          'Interaksi Tahapan Penipisan Lapisan Ozon',
          {
            completion: true,
            success: true,
            score: {
              raw: 100,
              min: 0,
              max: 100,
              scaled: 1.0
            }
          }
        );
        break;
      }
    }

    if (statement) {
      this.sendStatement(statement);
    }
  }

  /**
   * Send statement via HTTP POST
   */
  async sendStatement(statement) {
    if (!this.endpoint) {
      if (this.config?.tracking?.debug) {
        console.log('[xAPIAdapter Simulated Statement]:', statement);
      }
      return;
    }

    this.statementQueue.push(statement);
    this.flushQueue();
  }

  async flushQueue() {
    if (this.isFlushing || this.statementQueue.length === 0) return;
    this.isFlushing = true;

    const statement = this.statementQueue.shift();
    try {
      const headers = {
        'Content-Type': 'application/json',
        'X-Experience-API-Version': '1.0.3'
      };

      if (this.auth) {
        headers['Authorization'] = this.auth.startsWith('Basic ') || this.auth.startsWith('Bearer ')
          ? this.auth
          : `Basic ${this.auth}`;
      }

      const response = await fetch(`${this.endpoint}statements`, {
        method: 'POST',
        headers,
        body: JSON.stringify(statement)
      });

      if (!response.ok) {
        console.warn(`[xAPIAdapter] LRS returned status ${response.status}`);
      } else if (this.config?.tracking?.debug) {
        console.info('[xAPIAdapter] Statement successfully transmitted to LRS.');
      }
    } catch (err) {
      console.warn('[xAPIAdapter] Network error sending xAPI statement (graceful fallback):', err.message);
    } finally {
      this.isFlushing = false;
      if (this.statementQueue.length > 0) {
        this.flushQueue();
      }
    }
  }
}

export default XApiTrackingAdapter;
