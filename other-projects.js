(function () {
  "use strict";
  var selector = "[data-other-project]";
  var attached = new WeakSet();
  var viewed = new Set();
  var timers = new Map();
  var observer;
  var dialog;
  var trigger;
  var english = window.PORTFOLIO_I18N && window.PORTFOLIO_I18N.isEnglish;
  var copy = english ? {
    title: "This case study is not published yet",
    body: "I’m preparing the details of this project. In the meantime, you can explore the available case studies.",
    close: "Back to projects"
  } : {
    title: "Este case ainda não está publicado",
    body: "Estou preparando o detalhamento deste projeto. Enquanto isso, você pode explorar os cases disponíveis.",
    close: "Voltar aos projetos"
  };

  // v2 (10/12): AllieHealth became a published link and moved to the top. Events keep the same names and
  // properties as v1 (position still counts every card in the block, 1 to 4), so v1 and v2 can be compared
  // by case_slug and position; test_version separates the two layouts and "published" tells links from dialogs.
  function capture(name, card, extra) {
    // The experiment only sends custom events from the production portfolio.
    // Local and deploy previews must not pollute the interest comparison.
    if (window.location.hostname !== "louisevergilio.netlify.app") return;
    if (!window.posthog || typeof window.posthog.capture !== "function") return;
    try {
      window.posthog.capture(name, Object.assign({
        case_slug: card.getAttribute("data-other-project"),
        case_title: card.getAttribute("data-project-title"),
        position: Array.from(document.querySelectorAll(selector)).indexOf(card) + 1,
        language: english ? "en" : "pt",
        test_version: "other-projects-v2",
        published: card.tagName === "A",
        block_name: "other_projects"
      }, extra));
    } catch (_) { /* Analytics must never block access to the message. */ }
  }
  function recordView(card, reason) {
    var slug = card.getAttribute("data-other-project");
    if (viewed.has(slug)) return;
    viewed.add(slug);
    capture("other_project_viewed", card, { exposure_trigger: reason });
  }
  function cancelTimer(card) {
    if (timers.has(card)) window.clearTimeout(timers.get(card));
    timers.delete(card);
  }
  function closeDialog() { dialog.close(); }
  function openDialog(card) {
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.className = "project-interest-dialog";
      dialog.setAttribute("aria-labelledby", "project-interest-title");
      dialog.setAttribute("aria-describedby", "project-interest-body");
      var title = document.createElement("h2");
      title.id = "project-interest-title";
      title.textContent = copy.title;
      var project = document.createElement("p");
      project.className = "project-interest-name";
      var body = document.createElement("p");
      body.id = "project-interest-body";
      body.textContent = copy.body;
      var close = document.createElement("button");
      close.type = "button";
      close.textContent = copy.close;
      var referenceArrow = document.querySelector && document.querySelector("button[data-other-project] svg");
      if (referenceArrow) close.appendChild(referenceArrow.cloneNode(true));
      close.autofocus = true;
      close.addEventListener("click", closeDialog);
      dialog.append(project, title, body, close);
      document.body.appendChild(dialog);
      dialog.addEventListener("close", function () {
        if (trigger && trigger.isConnected) trigger.focus();
      });
      dialog.addEventListener("click", function (event) {
        var bounds = dialog.getBoundingClientRect();
        if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) closeDialog();
      });
    }
    trigger = card;
    dialog.querySelector(".project-interest-name").textContent = card.getAttribute("data-project-title");
    if (!dialog.open) dialog.showModal();
  }
  function bindCards() {
    document.querySelectorAll(selector).forEach(function (card) {
      if (attached.has(card)) return;
      attached.add(card);
      card.addEventListener("click", function () {
        cancelTimer(card);
        // A click itself establishes exposure, even before the dwell threshold.
        recordView(card, "click");
        capture("other_project_clicked", card);
        // Published cards are real links: the browser navigates, there is no dialog.
        if (card.tagName !== "A") openDialog(card);
      });
      if (observer) observer.observe(card);
    });
  }
  function boot() {
    if (window.IntersectionObserver) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          cancelTimer(entry.target);
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5 && document.visibilityState === "visible") {
            timers.set(entry.target, window.setTimeout(function () {
              timers.delete(entry.target);
              if (entry.target.isConnected && document.visibilityState === "visible") recordView(entry.target, "visible_1s");
            }, 1000));
          }
        });
      }, { threshold: [0, 0.5] });
      document.addEventListener("visibilitychange", function () {
        timers.forEach(function (_, card) { cancelTimer(card); });
        if (document.visibilityState === "visible") document.querySelectorAll(selector).forEach(function (card) {
          observer.unobserve(card);
          observer.observe(card);
        });
      });
    }
    bindCards();
    new MutationObserver(bindCards).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
