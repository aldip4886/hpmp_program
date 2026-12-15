/*
 * Site language (Bahasa Indonesia / English).
 *
 * Every text on the pages lives in i18n/<lang>.json (pages opened as files read the
 * i18n/<lang>.js copies; after editing a .json run: python i18n/build-offline.py).
 * Elements name their text by key:
 *   <h2 data-i18n="gc.course.h2"></h2>                         -> innerHTML from the key
 *   <img data-i18n-attr="alt:common.nav.alt;title:...">       -> attributes from keys
 * Buttons with data-lang="id" / data-lang="en" switch the language.
 *
 * Page scripts use the global I18N:
 *   I18N.ready.then(fn)        run once the first language has been applied
 *   I18N.t('key', {n: 2})      look up a key ({n} placeholders are filled in)
 *   I18N.onChange(fn)          re-render dynamic parts after a switch
 *   I18N.lang                  current language code
 *
 * Language choice: ?lang= in the URL, then the visitor's last choice, then DEFAULT_LANG.
 */
(function () {
  'use strict';

  var SUPPORTED = ['id', 'en'];
  var DEFAULT_LANG = 'id';
  var STORAGE_KEY = 'hpmp-lang';
  var REVEAL_FAILSAFE_MS = 3000;

  var html = document.documentElement;
  var script = document.currentScript;
  var siteRoot = script.src.replace(/shared\/i18n\.js(?:[?#].*)?$/, '');
  var cache = {};
  var listeners = [];
  var dict = null;

  function supported(lang) { return SUPPORTED.indexOf(lang) >= 0 ? lang : null; }
  function fromUrl() {
    try { return supported(new URLSearchParams(location.search).get('lang')); } catch (e) { return null; }
  }
  function fromStorage() {
    try { return supported(localStorage.getItem(STORAGE_KEY)); } catch (e) { return null; }
  }
  function remember(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode: the choice lasts for this page only */ }
  }

  /* keep the page hidden until its text arrives, so visitors never see empty headings */
  html.classList.add('i18n-wait');
  var failsafe = setTimeout(reveal, REVEAL_FAILSAFE_MS);
  function reveal() { clearTimeout(failsafe); html.classList.remove('i18n-wait'); }

  function fetchJson(lang) {
    return fetch(siteRoot + 'i18n/' + lang + '.json').then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status + ' for i18n/' + lang + '.json');
      return res.json();
    });
  }

  /* file:// pages may not fetch, so they read i18n/<lang>.js, made from the .json by i18n/build-offline.py */
  function loadOfflineCopy(lang) {
    return new Promise(function (resolve, reject) {
      var offline = window.I18N_OFFLINE || {};
      if (offline[lang]) { resolve(offline[lang]); return; }
      var tag = document.createElement('script');
      tag.src = siteRoot + 'i18n/' + lang + '.js';
      tag.onload = function () {
        var data = (window.I18N_OFFLINE || {})[lang];
        if (data) resolve(data); else reject(new Error('i18n/' + lang + '.js did not define the "' + lang + '" text'));
      };
      tag.onerror = function () { reject(new Error('could not load i18n/' + lang + '.js; run python i18n/build-offline.py')); };
      document.head.appendChild(tag);
    });
  }

  function load(lang) {
    if (!cache[lang]) {
      cache[lang] = location.protocol === 'file:' ? loadOfflineCopy(lang) : fetchJson(lang);
      cache[lang].catch(function () { delete cache[lang]; });
    }
    return cache[lang];
  }

  function lookup(key) {
    return key.split('.').reduce(function (node, part) { return node == null ? undefined : node[part]; }, dict);
  }

  function t(key, vars) {
    var value = lookup(key);
    if (value === undefined) {
      console.warn('[i18n] missing key "' + key + '" in ' + I18N.lang + '.json');
      return key;
    }
    if (typeof value === 'string' && vars) {
      value = value.replace(/\{(\w+)\}/g, function (match, name) { return name in vars ? vars[name] : match; });
    }
    return value;
  }

  function apply(scope) {
    var root = scope || document;
    Array.prototype.forEach.call(root.querySelectorAll('[data-i18n]'), function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n'));
    });
    Array.prototype.forEach.call(root.querySelectorAll('[data-i18n-attr]'), function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var cut = pair.indexOf(':');
        if (cut > 0) el.setAttribute(pair.slice(0, cut), t(pair.slice(cut + 1)));
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === I18N.lang));
    });
    html.lang = I18N.lang;
  }

  function syncUrl(lang) {
    try {
      var url = new URL(location.href);
      if (!url.searchParams.has('lang')) return;
      url.searchParams.set('lang', lang);
      history.replaceState(history.state, '', url);
    } catch (e) { /* older browsers keep the old URL; the stored choice still wins on reload */ }
  }

  function use(lang) {
    return load(lang).then(function (data) {
      dict = data;
      I18N.lang = lang;
      remember(lang);
      apply();
      reveal();
    });
  }

  function set(lang) {
    lang = supported(lang);
    if (!lang || (lang === I18N.lang && dict)) return Promise.resolve();
    return use(lang).then(function () {
      syncUrl(lang);
      listeners.forEach(function (fn) {
        try { fn(lang); } catch (err) { console.error('[i18n] language listener failed', err); }
      });
    }, function (err) {
      console.error('[i18n] could not switch to "' + lang + '"', err);
    });
  }

  var I18N = window.I18N = {
    lang: fromUrl() || fromStorage() || DEFAULT_LANG,
    supported: SUPPORTED.slice(),
    t: t,
    apply: apply,
    set: set,
    onChange: function (fn) { listeners.push(fn); }
  };

  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-lang]');
    if (btn) set(btn.getAttribute('data-lang'));
  });

  I18N.ready = use(I18N.lang).catch(function (err) {
    console.error('[i18n] could not load the page text from i18n/' + I18N.lang +
      (location.protocol === 'file:' ? '.js (run python i18n/build-offline.py)' : '.json'), err);
    var other = SUPPORTED.filter(function (l) { return l !== I18N.lang; })[0];
    return use(other).catch(reveal);
  });
})();
