/* Capas dos projetos principais crescem com a rolagem.
 *
 * A escala segue a posição da capa na tela, sem tempo próprio: parar de rolar
 * para o crescimento, rolar para cima desfaz. Só a parte visual da capa é
 * escalada (transform), então o espaço na grade, o texto e o clique ficam iguais.
 * Capas lado a lado têm o mesmo topo, por isso crescem juntas; numa coluna
 * (mobile), cada uma responde à própria posição.
 */
(function () {
  "use strict";

  // O progresso vem só da caixa que reserva a imagem no tamanho final:
  // 0 quando o topo dela cruza a borda inferior da tela, 1 quando a base cruza.
  // Depois disso a capa fica em 100 %; o texto do card não entra na conta.
  var CONFIG = {
    selector: ".primary-grid .project-cover",
    startScale: 0.52, // tamanho quando o topo da caixa cruza a borda inferior (medido na referência)
    ease: [0.8, 0.8, 0.75, 0.9], // quase linear, desacelera no fim (curva da referência)
  };

  var reduced = window.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : null;

  function cubicBezier(p1x, p1y, p2x, p2y) {
    function at(a, b, t) { return 3 * a * (1 - t) * (1 - t) * t + 3 * b * (1 - t) * t * t + t * t * t; }
    return function (x) {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      var lo = 0, hi = 1, t = x;
      for (var i = 0; i < 20; i++) {
        t = (lo + hi) / 2;
        if (at(p1x, p2x, t) < x) lo = t; else hi = t;
      }
      return at(p1y, p2y, t);
    };
  }
  var ease = cubicBezier.apply(null, CONFIG.ease);

  function scaleFor(boxTop, boxHeight, vh) {
    var p = (vh - boxTop) / boxHeight;
    p = Math.max(0, Math.min(1, p));
    return CONFIG.startScale + (1 - CONFIG.startScale) * ease(p);
  }

  // Topo da caixa na tela pelas medidas de layout (offsetTop), que ignoram a escala.
  function boxTopOf(el) {
    var top = 0;
    for (var node = el; node; node = node.offsetParent) top += node.offsetTop;
    return top - window.scrollY;
  }

  var frame = null;
  function update() {
    frame = null;
    var covers = document.querySelectorAll(CONFIG.selector);
    var off = reduced && reduced.matches;
    var vh = window.innerHeight;
    for (var i = 0; i < covers.length; i++) {
      var cover = covers[i];
      if (off) { cover.style.transform = ""; continue; }
      var s = scaleFor(boxTopOf(cover), cover.offsetHeight, vh);
      cover.style.transform = s >= 0.9995 ? "" : "scale(" + s.toFixed(4) + ")";
    }
  }

  function schedule() {
    if (frame == null) frame = requestAnimationFrame(update);
  }

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  if (reduced && reduced.addEventListener) reduced.addEventListener("change", schedule);
  // A home é montada depois do carregamento; aplica assim que as capas existirem.
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  schedule();

  window.LVCoverScroll = { config: CONFIG, update: update };
})();
