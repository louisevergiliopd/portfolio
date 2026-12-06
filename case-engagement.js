/* Section exposure: visible heading for 1s, not a claim of reading. */
(function () {
  'use strict';
  var host = location.hostname.toLowerCase();
  if (location.protocol === 'file:' || host === 'localhost' || host.endsWith('.localhost') || host === '127.0.0.1' || host === '[::1]') return;
  var slug = new URLSearchParams(location.search).get('case');
  if (!slug || !window.posthog || !window.IntersectionObserver) return;
  var definitions = [
    { label: 'Situacao', id: 'situacao', order: 1 },
    { label: 'Tarefa', id: 'tarefa', order: 2 },
    { label: 'Acao', id: 'acao', order: 3 },
    { label: 'Resultados', id: 'resultados', order: 4 }
  ];
  var candidates = new Map();
  var emitted = new Set();
  var memory = {};
  var activeSession;
  var sessionListenerAttached = false;
  var storageKey = 'portfolio.analytics.sections';
  function readState() { try { return JSON.parse(localStorage.getItem(storageKey)) || memory; } catch (_) { return memory; } }
  function writeState(value) { memory = value; try { localStorage.setItem(storageKey, JSON.stringify(value)); } catch (_) {} }
  function resetVisibility() { candidates.forEach(function (entry) { entry.since = null; }); }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (change) {
      var entry = candidates.get(change.target);
      if (entry) { entry.intersecting = change.isIntersecting; if (!change.isIntersecting) entry.since = null; }
    });
  }, { threshold: [0, 0.5, 1] });
  function bind() {
    candidates.forEach(function (_, node) { if (!node.isConnected) { observer.unobserve(node); candidates.delete(node); } });
    definitions.forEach(function (definition) {
      var section = document.querySelector('[data-om-label="' + definition.label + '"]');
      var heading = section && section.querySelector('h2');
      if (heading && !candidates.has(heading)) {
        candidates.set(heading, { definition: definition, since: null, intersecting: false });
        observer.observe(heading);
      }
    });
  }
  var mutations = new MutationObserver(bind);
  mutations.observe(document.documentElement, { childList: true, subtree: true });
  bind();
  document.addEventListener('visibilitychange', resetVisibility);
  var timer = setInterval(function () {
    // Só cases que existem na base vigente; um identificador inválido nunca gera exposição.
    var data = window.CASES_DATA;
    if (!data || !data.CASES) return;
    if (!Object.prototype.hasOwnProperty.call(data.CASES, slug)) {
      clearInterval(timer); observer.disconnect(); mutations.disconnect(); return;
    }
    if (document.visibilityState !== 'visible' || !posthog.__loaded) { resetVisibility(); return; }
    if (!sessionListenerAttached && typeof posthog.onSessionId === 'function') {
      sessionListenerAttached = true;
      posthog.onSessionId(function (sid) {
        if (activeSession !== sid) { activeSession = sid; emitted.clear(); resetVisibility(); }
      });
    }
    var header = document.querySelector('[data-om-label="Header"]');
    var top = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
    var bar = document.querySelector('[data-om-label="FooterActions"][data-floating]:not([data-hidden]):not([data-docked])');
    var bottom = bar ? Math.min(innerHeight, bar.getBoundingClientRect().top) : innerHeight;
    var now = performance.now();
    candidates.forEach(function (entry, node) {
      if (emitted.has(entry.definition.id)) return;
      var rect = node.getBoundingClientRect();
      var visibleHeight = Math.max(0, Math.min(rect.bottom, bottom) - Math.max(rect.top, top));
      var visibleWidth = Math.max(0, Math.min(rect.right, innerWidth) - Math.max(rect.left, 0));
      var style = getComputedStyle(node);
      var visible = entry.intersecting && rect.height > 0 && rect.width > 0 && visibleHeight * visibleWidth >= rect.height * rect.width * 0.5 && style.visibility !== 'hidden' && style.display !== 'none';
      if (!visible) { entry.since = null; return; }
      if (entry.since === null) { entry.since = now; return; }
      if (now - entry.since < 1000) return;
      var sid = posthog.get_session_id();
      if (typeof sid !== 'string' || !sid || entry.since === null) return;
      var state = readState();
      if (state.session_id !== sid) state = { session_id: sid, seen: {} };
      var key = slug + ':' + entry.definition.id;
      emitted.add(entry.definition.id);
      if (state.seen && state.seen[key]) return;
      var properties = {
        case: slug,
        section_id: entry.definition.id,
        section_order: entry.definition.order,
        language: window.PORTFOLIO_I18N ? PORTFOLIO_I18N.language : 'pt',
        exposure_rule: 'heading_50pct_visible_1000ms',
        exposure_ms: Math.round(now - entry.since),
        engagement_version: '2026-10-21.1'
      };
      posthog.capture('case_section_viewed', properties, { transport: 'sendBeacon', send_instantly: true });
      state.seen = state.seen || {};
      state.seen[key] = true;
      writeState(state);
    });
  }, 250);
  window.addEventListener('pagehide', function (event) {
    resetVisibility();
    if (!event.persisted) { clearInterval(timer); observer.disconnect(); mutations.disconnect(); }
  });
})();
