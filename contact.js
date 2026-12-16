/* Copiar e-mail: usado no footer e na lateral "Navegue" do case. */
(function () {
  "use strict";
  var EMAIL = "louisevergilio@gmail.com";

  function capture(name, method, position, extra) {
    var i18n = window.PORTFOLIO_I18N;
    var slug = new URLSearchParams(window.location.search).get("case");
    try {
      window.posthog && window.posthog.capture(name, Object.assign({
        method: method, action: method === "email" ? "copy_email" : "open_linkedin", contact_position: position,
        page_type: slug ? "case" : i18n.isAbout ? "about" : "home", case: slug || null,
        language: i18n.language, contact_tracking_version: "2026-10-21.1",
      }, extra), { transport: "sendBeacon", send_instantly: true });
    } catch (e) {}
  }

  // `onCopied` só roda quando a cópia deu certo.
  function copyEmail(position, onCopied) {
    capture("contact_click", "email", position);
    function copied(copyMethod) {
      capture("contact_email_copied", "email", position, { copy_method: copyMethod });
      onCopied();
    }
    function fallbackCopy() {
      var focused = document.activeElement;
      var ta = document.createElement("textarea");
      ta.value = EMAIL;
      ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      var success = false;
      try { success = document.execCommand("copy"); } catch (e) {}
      ta.remove();
      if (focused && focused.focus) focused.focus({ preventScroll: true });
      if (success) copied("exec_command");
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(EMAIL).then(function () { copied("clipboard_api"); }, fallbackCopy);
    else fallbackCopy();
  }

  window.PORTFOLIO_CONTACT = { capture: capture, copyEmail: copyEmail };
})();
