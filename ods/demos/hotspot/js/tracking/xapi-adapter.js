/**
 * xAPI (Experience API / Tin Can) Adapter
 * Formats standard ADL/xAPI statements for learning analytics.
 */

export class XapiAdapter {
  constructor(config = {}) {
    this.config = config.xapi || {};
    this.activityId = config.activityId || 'https://elearning.kemenkeu.go.id/activities/green-customs/bpo-ada-di-mana';
    this.activityName = config.activityName || {
      id: 'BPO Ada di Mana? — Hotspot Interaktif',
      en: 'Where Can ODS Be Found? — Interactive Hotspot'
    };
    this.endpoint = this.config.endpoint || '';
    this.auth = this.config.auth || '';
    this.actor = this.getActor();
  }

  getActor() {
    // Attempt to extract actor from URL parameters (e.g., LMS launch link)
    try {
      const params = new URLSearchParams(window.location.search);
      const actorParam = params.get('actor');
      if (actorParam) {
        return JSON.parse(actorParam);
      }
    } catch (e) {}

    // Fallback default anonymous participant
    return {
      objectType: 'Agent',
      name: 'Peserta Pelatihan Green Customs',
      mbox: 'mailto:anonymous.learner@kemenkeu.go.id'
    };
  }

  createStatement(verbId, verbDisplay, objectSuffix = '', objectName = '') {
    const lang = document.documentElement.lang || 'id';

    return {
      actor: this.actor,
      verb: {
        id: verbId,
        display: {
          [lang]: verbDisplay,
          'en-US': verbDisplay
        }
      },
      object: {
        id: `${this.activityId}${objectSuffix ? '/' + objectSuffix : ''}`,
        definition: {
          name: {
            [lang]: objectName || (this.activityName[lang] || this.activityName.id)
          },
          type: 'http://adlnet.gov/expapi/activities/interaction'
        }
      },
      context: {
        contextActivities: {
          parent: [{ id: this.activityId }]
        }
      },
      timestamp: new Date().toISOString()
    };
  }

  sendStatement(statement) {
    console.info('[xAPI Statement Generated]:', statement);

    // If host has configured an endpoint with auth
    if (this.endpoint && this.auth) {
      try {
        fetch(this.endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': this.auth,
            'X-Experience-API-Version': '1.0.3'
          },
          body: JSON.stringify(statement)
        }).catch(err => {
          console.warn('[xAPI] Delivery error:', err);
        });
      } catch (e) {
        console.warn('[xAPI] Fetch error:', e);
      }
    }
  }

  onInitialized() {
    const stmt = this.createStatement(
      'http://adlnet.gov/expapi/verbs/initialized',
      'memulai aktivitas interaktif'
    );
    this.sendStatement(stmt);
  }

  onHotspotOpened(hotspotId, hotspotTitle) {
    const stmt = this.createStatement(
      'http://adlnet.gov/expapi/verbs/interacted',
      'mengeksplorasi objek',
      hotspotId,
      hotspotTitle
    );
    this.sendStatement(stmt);
  }

  onCompleted(totalExplored) {
    const stmt = this.createStatement(
      'http://adlnet.gov/expapi/verbs/completed',
      'menyelesaikan seluruh eksplorasi hotspot'
    );
    stmt.result = {
      completion: true,
      success: true,
      score: { raw: totalExplored, max: totalExplored, scaled: 1.0 }
    };
    this.sendStatement(stmt);
  }
}
