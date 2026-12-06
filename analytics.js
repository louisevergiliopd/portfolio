/* Portfolio analytics: no local collection; session attribution; explicit QA. */
(function () {
  'use strict';
  var host = location.hostname.toLowerCase();
  if (location.protocol === 'file:' || host === 'localhost' || host.endsWith('.localhost') || host === '127.0.0.1' || host === '[::1]') return;
  var params = new URLSearchParams(location.search);
  var memory = {};
  function read(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (_) { return memory[key]; } }
  function write(key, value) { memory[key] = value; try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {} }
  // Explicit opt-in, retained across navigation/reloads. No IP-based assumptions.
  if (params.get('analytics_test') === '1') write('portfolio.analytics.test', true);
  if (params.get('analytics_test') === '0') write('portfolio.analytics.test', false);
  var utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id'];
  var landing = {};
  utmKeys.forEach(function (key) { if (params.get(key)) landing[key] = params.get(key); });
  var hasLandingCampaign = Object.keys(landing).length > 0;
  var landingApplied = false;
  function amend(event) {
    if (!event) return null;
    var props = event.properties || (event.properties = {});
    var sid = props.$session_id;
    var state = read('portfolio.analytics.attribution');
    if (!state || !sid || state.session_id !== sid) state = { session_id: sid, utms: {} };
    // The first tagged landing in a PostHog session wins. Untagged pages retain it.
    if (hasLandingCampaign && !landingApplied) {
      if (!Object.keys(state.utms).length) state.utms = landing;
      landingApplied = true;
    }
    if (sid) write('portfolio.analytics.attribution', state);
    utmKeys.forEach(function (key) {
      delete props[key]; // Never carry a previous session's persistent campaign forward.
      delete props['session_' + key];
      if (state.utms[key]) props[key] = props['session_' + key] = state.utms[key];
    });
    props.analytics_test = read('portfolio.analytics.test') === true;
    props.traffic_environment = host === 'louisevergilio.netlify.app' ? 'production' : 'preview';
    props.analytics_version = '2026-10-21.1';
    props.automation_webdriver = navigator.webdriver === true;
    return event;
  }
!function(t,e){var o,n,p,r;e.__SV||(window.posthog && window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}p||((p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",p.onerror=function(){p=null},(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r));var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="Bl Hl zl Ul Gl init fu pu du vu bu Ta cu wu lu Cu Tu Mu capture getExtension gu ql Ru calculateEventProperties Eu register register_once register_for_session unregister unregister_for_session Ou hu Au getFeatureFlag getFeatureFlagPayload getFeatureFlagResult getAllFeatureFlags isFeatureEnabled reloadFeatureFlags updateFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSurveysLoaded onSessionId getSurveys getActiveMatchingSurveys renderSurvey displaySurvey cancelPendingSurvey canRenderSurvey canRenderSurveyAsync $u identify setPersonProperties unsetPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset Du shutdown setIdentity clearIdentity get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException addExceptionStep captureLog startExceptionAutocapture stopExceptionAutocapture loadToolbar get_property getSessionProperty Pu xu createPersonProfile setInternalOrTestUser Fu Zl Jl opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing get_explicit_consent_status is_capturing clear_opt_in_out_capturing ku debug Ma ds getPageViewId captureTraceFeedback captureTraceMetric nu".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

  posthog.init('phc_tYMsfAJRHf9zhfuaFx46SZdVsborSMKSNPMxSe2LLWjD', {
    api_host: 'https://us.i.posthog.com',
    defaults: '2026-05-30',
    person_profiles: 'identified_only',
    before_send: amend
  });
})();
