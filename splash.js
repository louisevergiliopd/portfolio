/* Splash de abertura da home.
 *
 * Carregado de forma síncrona no <head> da home; LVSplash.mount() roda logo no
 * início do <body>, antes de a home ser montada, para que a splash cubra a tela
 * desde o primeiro quadro enquanto a home carrega por baixo.
 */
(function () {
  "use strict";

  // Todos os tempos em milissegundos. Ajuste aqui.
  var CONFIG = {
    defaultVariant: "B", // escolhida: termina no fundo claro

    // Formação do nome no primeiro estado claro (substitui a espera inicial):
    formation: 1200,     // traços surgindo e se conectando até o nome completo (era 2000, acelerado a pedido)
    formationPause: 150, // nome completo parado antes da primeira passagem

    // Medidos no vídeo de referência (Flodesk / DIA, 30 fps):
    pass: 400,       // duração de cada passagem curva; referência: 750, encurtada para um ritmo "pa, pa, pa"
    hold: 100,       // pausa entre passagens (e antes da saída); referência: 300, reduzida a pedido

    // Forma da massa (ver blobShape). `pass` é o tempo para a frente cruzar
    // o lado maior da tela; nos dois sentidos a frente anda na mesma velocidade.
    // Ajustados quadro a quadro na referência:
    // Avanço da frente: nasce lenta, acelera, encosta macia. Referência: [0.6, 0, 0.75, 0.8];
    // ajustada a pedido para nascer ~20 % menor, mesma chegada.
    frontEase: [0.68, 0, 0.75, 0.8],
    settleRate: 3.58,               // achatamento dos cantos: raio cai 12 %/quadro (≈ e^-3,58 por passagem)

    // Saída (definida no briefing, não vem da referência):
    exit: 450,
    exitEase: "cubic-bezier(0.55, 0, 1, 0.45)", // ease-in: começa lenta e acelera

    // Limites de espera:
    readyTimeout: 2500, // foto + fonte, contados desde o início da página; passou disso, libera a home
    homeTimeout: 1500,  // espera extra pela home montada antes da saída

    // Movimento reduzido:
    reducedHold: 700,
    reducedFade: 250,
  };

  var VARIANTS = {
    A: ["light", "photo", "dark"],
    B: ["light", "photo", "dark", "light"],
  };

  // De onde cada passagem brota: a borda e o ponto ao longo dela
  // (0 = início, 0,5 = meio). Na borda de baixo, 0 é o canto esquerdo.
  var ORIGINS = [
    { edge: "bottom", at: 0 },   // canto inferior esquerdo
    { edge: "right", at: 0.5 },  // meio da direita, como na referência
    { edge: "bottom", at: 0.5 }, // meio de baixo, como na referência
  ];

  var PHOTOS = {
    mobileMedia: "(orientation: portrait)",
    mobile: {
      srcset: "uploads/imagens/splash-mobile-9eda217489-375.webp 375w, uploads/imagens/splash-mobile-9eda217489-750.webp 750w",
      // Foto 750×1600: em telas mais altas que ela, o recorte é pela altura.
      sizes: "(max-aspect-ratio: 750/1600) 46.875vh, 100vw",
    },
    desktop: {
      srcset: "uploads/imagens/splash-desktop-af96f516e4-1280.webp 1280w, uploads/imagens/splash-desktop-af96f516e4-1920.webp 1920w, uploads/imagens/splash-desktop-af96f516e4-2560.webp 2560w, uploads/imagens/splash-desktop-af96f516e4-3840.webp 3840w",
      src: "uploads/imagens/splash-desktop-af96f516e4-1920.webp",
      // Foto 16:9: em telas mais estreitas que ela, o recorte é pela altura.
      sizes: "(min-aspect-ratio: 16/9) 100vw, 177.78vh",
    },
  };

  var FONT_CSS = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap";
  var SEEN_KEY = "lv-splash-seen";
  var TEST_VARIANT_KEY = "lv-splash-test-variant";
  var NAME = "LOUISE VERGILIO";

  var root = document.documentElement;
  var isLocal = location.protocol === "file:"
    || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)
    || /^(10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+)$/.test(location.hostname);
  var testMode = isLocal && new URLSearchParams(location.search).has("splash-test");
  var testOptions = { reduced: false, failPhoto: false };

  function storage(action, key, value) {
    try {
      if (action === "get") return sessionStorage.getItem(key);
      if (action === "set") sessionStorage.setItem(key, value);
      if (action === "remove") sessionStorage.removeItem(key);
    } catch (e) {}
    return null;
  }

  function isHome() {
    var path = location.pathname.replace(/index\.html$/, "");
    return path === "/" || /^\/en\/?$/.test(path) || (location.protocol === "file:" && /\/$/.test(path));
  }

  function cameFromInside() {
    try { return !!document.referrer && new URL(document.referrer).origin === location.origin; }
    catch (e) { return false; }
  }

  function shouldAutoplay() {
    if (!isHome()) return false;
    // No modo de teste, toda carga da home mostra a splash.
    if (testMode) return true;
    if (storage("get", SEEN_KEY)) return false;
    // Voltar de um case ou trocar de idioma não abre a splash.
    if (cameFromInside()) { storage("set", SEEN_KEY, "1"); return false; }
    return true;
  }

  function currentVariant() {
    var v = testMode && storage("get", TEST_VARIANT_KEY);
    return VARIANTS[v] ? v : CONFIG.defaultVariant;
  }

  function prefersReducedMotion() {
    return testOptions.reduced || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function withTimeout(promise, ms) {
    return Promise.race([promise, wait(ms).then(function () { throw new Error("timeout"); })]);
  }

  // ---- Recursos ----------------------------------------------------------

  var fontPromise = null;
  function loadFont() {
    if (fontPromise) return fontPromise;
    fontPromise = new Promise(function (resolve, reject) {
      var link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = FONT_CSS;
      link.onload = resolve;
      link.onerror = reject;
      document.head.appendChild(link);
    }).then(function () {
      if (!document.fonts || !document.fonts.load) return;
      return document.fonts.load('700 40px "Plus Jakarta Sans"', NAME).then(function (faces) {
        if (!faces.length) throw new Error("font");
      });
    });
    return fontPromise;
  }

  function preloadPhotos() {
    [["mobile", PHOTOS.mobileMedia], ["desktop", "not all and " + PHOTOS.mobileMedia]].forEach(function (p) {
      var link = document.createElement("link");
      link.rel = "preload";
      link.as = "image";
      link.setAttribute("imagesrcset", PHOTOS[p[0]].srcset);
      link.setAttribute("imagesizes", PHOTOS[p[0]].sizes);
      link.media = p[1];
      link.setAttribute("fetchpriority", "high");
      document.head.appendChild(link);
    });
  }

  function photoReady(img) {
    if (testOptions.failPhoto) return Promise.reject(new Error("photo (simulada)"));
    var loaded = img.complete && img.naturalWidth
      ? Promise.resolve()
      : new Promise(function (resolve, reject) {
          img.addEventListener("load", resolve, { once: true });
          img.addEventListener("error", reject, { once: true });
        });
    return loaded.then(function () { return img.decode ? img.decode() : null; });
  }

  function homeReady() {
    return new Promise(function (resolve) {
      (function check() {
        if (document.querySelector('#dc-root [data-om-label="Main"]')) resolve();
        else requestAnimationFrame(check);
      })();
    });
  }

  // ---- DOM ---------------------------------------------------------------

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    for (var k in attrs || {}) node.setAttribute(k, attrs[k]);
    (children || []).forEach(function (c) { node.appendChild(c); });
    return node;
  }

  function buildLayer(state) {
    var layer = el("div", { class: "lv-splash__layer", "data-state": state, "aria-hidden": "true" });
    if (state === "photo") {
      layer.appendChild(el("picture", {}, [
        el("source", { media: PHOTOS.mobileMedia, srcset: PHOTOS.mobile.srcset, sizes: PHOTOS.mobile.sizes, type: "image/webp" }),
        el("img", { class: "lv-splash__photo", alt: "", srcset: PHOTOS.desktop.srcset, sizes: PHOTOS.desktop.sizes, src: PHOTOS.desktop.src, decoding: "async", fetchpriority: "high" }),
      ]));
    }
    var name = el("p", { class: "lv-splash__name" });
    name.textContent = NAME;
    layer.appendChild(name);
    return layer;
  }

  function buildSplash(variant) {
    var splash = el("div", { id: "lv-splash", class: "lv-splash", role: "img", "aria-label": "Louise Vergilio" });
    VARIANTS[variant].forEach(function (state) { splash.appendChild(buildLayer(state)); });
    return splash;
  }

  // Enquanto a splash cobre a tela, nada da home recebe foco.
  var inertObserver = null;
  var inertNodes = [];
  function makeHomeInert(splash) {
    function apply(node) {
      if (node.nodeType !== 1 || node === splash || node.classList.contains("lv-splash-test")) return;
      if (/^(SCRIPT|STYLE|TEMPLATE|LINK)$/.test(node.tagName) || node.inert) return;
      node.inert = true;
      inertNodes.push(node);
    }
    Array.prototype.forEach.call(document.body.children, apply);
    inertObserver = new MutationObserver(function (records) {
      records.forEach(function (r) { Array.prototype.forEach.call(r.addedNodes, apply); });
    });
    inertObserver.observe(document.body, { childList: true });
  }

  function releaseHome() {
    if (inertObserver) inertObserver.disconnect();
    inertObserver = null;
    inertNodes.forEach(function (n) { n.inert = false; });
    inertNodes = [];
    root.classList.remove("lv-splash-active");
  }

  // ---- Animação ----------------------------------------------------------

  function cubicBezier(p1x, p1y, p2x, p2y) {
    function at(a, b, t) { return 3 * a * (1 - t) * (1 - t) * t + 3 * b * (1 - t) * t * t + t * t * t; }
    return function (x) {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      var lo = 0, hi = 1, t = x;
      for (var i = 0; i < 24; i++) {
        t = (lo + hi) / 2;
        if (at(p1x, p2x, t) < x) lo = t; else hi = t;
      }
      return at(p1y, p2y, t);
    };
  }
  var frontEase = cubicBezier.apply(null, CONFIG.frontEase);

  // A massa observada na referência, em coordenadas locais: "a" corre ao longo
  // da borda de origem (comprimento C), "b" entra na tela (profundidade D).
  //   1. Brota como semicírculo (ou quarto de círculo, num canto), crescendo
  //      e acelerando.
  //   2. Ao encostar nas laterais, a largura trava e vira cápsula: a ponta
  //      continua redonda e avança; o centro chega antes dos cantos.
  //   3. Acomodação: quando a frente encosta na borda oposta, os "ombros"
  //      arredondados se achatam com queda exponencial até os cantos encherem.
  // u = tempo / pass; passa de 1 enquanto os cantos terminam de se acomodar.
  function blobShape(u, C, D, at) {
    var L = Math.max(C, D);
    var reach = L * frontEase(Math.min(1, u)); // avanço "livre", sem a borda oposta
    var center = at * C;
    var spread = Math.max(center, C - center);  // quanto precisa abrir para os lados
    var half = Math.min(reach, spread);
    var front = Math.min(D, reach);
    var radius = Math.min(half, front);
    var arrive = arrivalTime(Math.max(D, spread) / L);
    if (u > arrive) radius *= settle(u - arrive, settleEnd() - arrive);
    return { a0: center - half, a1: center + half, front: front, radius: radius };
  }

  // Queda exponencial no ritmo da referência, normalizada para chegar a zero
  // no fim da pausa: a tela está cheia quando a próxima etapa começa.
  function settle(s, span) {
    if (span <= 0 || s >= span) return 0;
    var k = CONFIG.settleRate, end = Math.exp(-k * span);
    return (Math.exp(-k * s) - end) / (1 - end);
  }

  function settleEnd() { return 1 + CONFIG.hold / CONFIG.pass; }

  // Instante (0–1) em que a frente alcança a fração f do lado maior.
  function arrivalTime(f) {
    var lo = 0, hi = 1;
    for (var i = 0; i < 20; i++) {
      var mid = (lo + hi) / 2;
      if (frontEase(mid) < f) lo = mid; else hi = mid;
    }
    return hi;
  }

  // Leva a forma local para a tela. Espelhar inverte o sentido dos arcos.
  var EDGES = {
    bottom: { C: "w", D: "h", map: function (a, b, w, h) { return [a, h - b]; }, mirror: true },
    top:    { C: "w", D: "h", map: function (a, b) { return [a, b]; }, mirror: false },
    right:  { C: "h", D: "w", map: function (a, b, w) { return [w - b, a]; }, mirror: false },
    left:   { C: "h", D: "w", map: function (a, b) { return [b, a]; }, mirror: true },
  };

  function blobPath(origin, u) {
    var w = innerWidth, h = innerHeight, e = EDGES[origin.edge];
    var C = e.C === "w" ? w : h, D = e.D === "w" ? w : h;
    var s = blobShape(u, C, D, origin.at), r = s.radius, back = -2; // base um pouco além da borda
    var sweep = e.mirror ? 1 : 0;
    function p(a, b) { var q = e.map(a, b, w, h); return q[0].toFixed(2) + " " + q[1].toFixed(2); }
    function arc(a, b) { return " A " + r.toFixed(2) + " " + r.toFixed(2) + " 0 0 " + sweep + " " + p(a, b); }
    return "path('M " + p(s.a0, back) +
      " L " + p(s.a0, s.front - r) + arc(s.a0 + r, s.front) +
      " L " + p(s.a1 - r, s.front) + arc(s.a1, s.front - r) +
      " L " + p(s.a1, back) + " Z')";
  }

  function setClip(layer, value) {
    layer.style.clipPath = value;
    layer.style.webkitClipPath = value;
  }

  // Resolve ao fim de `pass`, liberando a sequência; a acomodação dos cantos
  // continua por baixo da próxima passagem, como na referência.
  function reveal(layer, origin, id) {
    return new Promise(function (resolve) {
      var start = performance.now(), resolved = false;
      (function frame(now) {
        if (id !== runId) return resolve();
        var u = (now - start) / CONFIG.pass;
        if (u >= 1 && !resolved) { resolved = true; resolve(); }
        if (u >= settleEnd()) {
          setClip(layer, "none"); // segue cobrindo a tela mesmo se a janela mudar de tamanho
          return resolve();
        }
        setClip(layer, blobPath(origin, u));
        requestAnimationFrame(frame);
      })(start);
    });
  }

  // ---- Formação do nome --------------------------------------------------
  //
  // Como na referência (logo "Stemartica"): pedaços de traço surgem em pontos
  // diferentes das letras, crescem ao longo do próprio traço e se conectam.
  // As letras continuam sendo a fonte; uma máscara SVG com traços largos que
  // percorrem o miolo de cada haste/curva revela a tinta aos poucos.
  //
  // Miolos medidos nos contornos da Plus Jakarta Sans 700 (1000 unidades/em,
  // y para cima a partir da linha de base). Cada traço cresce no sentido do path.
  var GLYPH_STROKES = {
    L: ["M140 775 L140 60", "M40 60 L545 60"],
    O: ["M439.5 690 A321.5 316.5 0 0 1 118 372.5 A321.5 316.5 0 0 1 439.5 55",
        "M439.5 55 A321.5 316.5 0 0 1 761 372.5 A321.5 316.5 0 0 1 439.5 690"],
    U: ["M132 775 L132 270 A227 227 0 0 1 359 43", "M586 775 L586 270 A227 227 0 0 0 359 43"],
    I: ["M140 775 L140 -25"],
    S: ["M595 535 L560 590 C515 662 425 697 316 697 C210 697 134 640 134 545 C134 455 205 418 262 395 L350 368",
        "M55 250 L85 200 C140 105 230 48 340 48 C455 48 530 112 530 205 C530 285 470 325 402 350 L314 380"],
    E: ["M140 775 L140 -25", "M110 685 L570 685", "M110 374 L550 374", "M110 60 L570 60"],
    V: ["M85 775 L349 -20", "M612 775 L349 -20"],
    R: ["M140 775 L140 -25", "M110 685 L350 685 C480 685 540 610 540 510 C540 410 480 335 350 335 L110 335",
        "M385 330 L592 -55"],
    G: ["M700 520 C640 640 530 695 422 695 C245 695 118 560 118 373 C118 185 245 50 425 50 C590 50 704 160 704 300 L704 360",
        "M800 357 L422 357"],
  };
  var MASK_WIDTH = 215; // unidades da fonte; a haste tem 136, a folga cobre o contorno inteiro
  var SVG_NS = "http://www.w3.org/2000/svg";

  function svgEl(tag, attrs) {
    var node = document.createElementNS(SVG_NS, tag);
    for (var k in attrs) node.setAttribute(k, attrs[k]);
    return node;
  }

  // Ordem embaralhada (sempre a mesma) para os traços nascerem espalhados pela palavra.
  function scatter(n) {
    var order = [], seed = 7;
    for (var i = 0; i < n; i++) order.push(i);
    for (var j = n - 1; j > 0; j--) {
      seed = (seed * 16807) % 2147483647;
      var k = seed % (j + 1), t = order[j]; order[j] = order[k]; order[k] = t;
    }
    return order;
  }

  function buildFormation(layer) {
    var name = layer.querySelector(".lv-splash__name");
    var text = name.firstChild;
    var box = layer.getBoundingClientRect();
    var style = getComputedStyle(name);
    var size = parseFloat(style.fontSize), scale = size / 1000;

    // Posição de cada letra e da linha de base exatamente como o HTML desenhou.
    var marker = document.createElement("span");
    marker.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline";
    name.insertBefore(marker, text);
    var baseline = marker.getBoundingClientRect().bottom - box.top;
    name.removeChild(marker);
    var range = document.createRange();

    var svg = svgEl("svg", { class: "lv-splash__formation", "aria-hidden": "true", width: box.width, height: box.height });
    var maskId = "lv-form-" + runId;
    var mask = svgEl("mask", { id: maskId, maskUnits: "userSpaceOnUse", x: 0, y: 0, width: box.width, height: box.height });
    mask.appendChild(svgEl("rect", { width: box.width, height: box.height, fill: "black" }));
    var ink = svgEl("g", { mask: "url(#" + maskId + ")", fill: style.color });
    var strokes = [];

    for (var i = 0; i < text.length; i++) {
      var ch = text.data[i];
      if (!GLYPH_STROKES[ch]) continue;
      range.setStart(text, i); range.setEnd(text, i + 1);
      var x = range.getBoundingClientRect().left - box.left;
      var glyph = svgEl("text", { x: x, y: baseline, "font-family": style.fontFamily, "font-weight": style.fontWeight, "font-size": size });
      glyph.textContent = ch;
      ink.appendChild(glyph);
      var g = svgEl("g", { transform: "translate(" + x + " " + baseline + ") scale(" + scale + " " + -scale + ")" });
      GLYPH_STROKES[ch].forEach(function (d) {
        var path = svgEl("path", { d: d, fill: "none", stroke: "white", "stroke-width": MASK_WIDTH, "stroke-linecap": "butt", "stroke-linejoin": "round" });
        g.appendChild(path);
        strokes.push(path);
      });
      mask.appendChild(g);
    }
    var defs = svgEl("defs", {});
    defs.appendChild(mask);
    svg.appendChild(defs);
    svg.appendChild(ink);
    layer.appendChild(svg);

    // Tempos sobrepostos: começos espalhados, mais raros no início (como a
    // tinta da referência: ~15 % no primeiro quarto, ~95 % perto do fim).
    var order = scatter(strokes.length);
    var plan = strokes.map(function (path, k) {
      var len = path.getTotalLength();
      path.setAttribute("stroke-dasharray", len + " " + len);
      path.setAttribute("stroke-dashoffset", len);
      var rank = order[k] / (strokes.length - 1);
      var start = 0.64 * Math.pow(rank, 1.45);
      var dur = 0.36 + 0.12 * ((order[k] * 5) % 7) / 6;
      return { path: path, len: len, start: start, dur: Math.min(dur, 1 - start) };
    });
    name.style.visibility = "hidden";
    return { svg: svg, name: name, plan: plan };
  }

  function drawFormation(f, t) {
    f.plan.forEach(function (s) {
      var p = Math.max(0, Math.min(1, (t - s.start) / s.dur));
      p = 0.5 - 0.5 * Math.cos(Math.PI * p); // cada traço acelera e assenta
      s.path.setAttribute("stroke-dashoffset", s.len * (1 - p));
    });
  }

  function endFormation(f) {
    f.name.style.visibility = "";
    if (f.svg.parentNode) f.svg.parentNode.removeChild(f.svg);
  }

  function formName(layer, id) {
    var f = buildFormation(layer);
    return new Promise(function (resolve) {
      var start = performance.now();
      (function frame(now) {
        if (id !== runId) return resolve();
        var t = (now - start) / CONFIG.formation;
        if (t >= 1) { endFormation(f); return resolve(); }
        drawFormation(f, t);
        requestAnimationFrame(frame);
      })(start);
    });
  }

  function exitCurtain(splash) {
    // Borda reta que sobe: a parte de baixo da splash vai sendo recortada.
    return splash.animate(
      [{ clipPath: "inset(0px 0px 0% 0px)" }, { clipPath: "inset(0px 0px 100% 0px)" }],
      { duration: CONFIG.exit, easing: CONFIG.exitEase, fill: "forwards" }
    ).finished;
  }

  function exitFade(splash) {
    return splash.animate([{ opacity: 1 }, { opacity: 0 }], { duration: CONFIG.reducedFade, easing: "linear", fill: "forwards" }).finished;
  }

  var runId = 0;
  var current = null;

  function finish(splash, id) {
    if (id !== runId) return;
    if (splash.parentNode) splash.parentNode.removeChild(splash);
    current = null;
    releaseHome();
    log("Concluída.");
    document.dispatchEvent(new CustomEvent("lv-splash:done"));
  }

  function play(variant) {
    var id = ++runId;
    if (current && current.parentNode) current.parentNode.removeChild(current);
    releaseHome();

    var reduced = prefersReducedMotion();
    var splash = buildSplash(variant);
    current = splash;
    document.body.insertBefore(splash, document.body.firstChild);
    root.classList.add("lv-splash-active");
    makeHomeInert(splash);
    window.scrollTo(0, 0);

    var layers = splash.querySelectorAll(".lv-splash__layer");
    var img = splash.querySelector(".lv-splash__photo");
    var started = performance.now();
    log("Variante " + variant + (reduced ? " · movimento reduzido" : "") + " · carregando…");

    // Na entrada automática, foto e fonte começam a baixar já no <head>;
    // o limite conta desde ali, para não somar espera em redes lentas.
    var budget = id === 1 && autoplay ? CONFIG.readyTimeout - (started - bootTime) : CONFIG.readyTimeout;
    var ready = withTimeout(Promise.all([loadFont(), reduced ? null : photoReady(img)]), Math.max(300, budget));

    return ready.then(function () {
      if (id !== runId) return;
      log("Variante " + variant + " · pronta em " + Math.round(performance.now() - started) + " ms");

      if (reduced) {
        splash.classList.add("is-ready");
        return wait(CONFIG.reducedHold).then(function () { return id === runId && exitFade(splash); });
      }

      // Só a primeira camada clara forma o nome; na volta ao claro (B) ele já vem completo.
      var forming = formName(layers[0], id);
      splash.classList.add("is-ready");
      var chain = forming.then(function () { return id === runId && wait(CONFIG.formationPause); });
      for (var i = 1; i < layers.length; i++) {
        (function (layer, origin) {
          chain = chain.then(function () { return id === runId && reveal(layer, origin, id); })
                       .then(function () { return id === runId && wait(CONFIG.hold); });
        })(layers[i], ORIGINS[(i - 1) % ORIGINS.length]);
      }
      return chain
        .then(function () { return id === runId && withTimeout(homeReady(), CONFIG.homeTimeout).catch(function () {}); })
        .then(function () { return id === runId && exitCurtain(splash); });
    }, function (err) {
      // Foto ou fonte falhou/demorou: libera a home sem prender ninguém.
      if (id !== runId) return;
      log("Recurso não carregou (" + (err && err.message) + ") · liberando a home");
      return reduced ? exitFade(splash) : exitCurtain(splash);
    }).then(function () { finish(splash, id); }, function () { finish(splash, id); });
  }

  // ---- Controles de teste (somente localhost com ?splash-test) ------------

  var output = null;
  function log(msg) { if (output) output.value = msg; }

  function mountTestPanel() {
    var panel = el("div", { class: "lv-splash-test", role: "group", "aria-label": "Teste da splash" });
    var title = el("strong");
    title.textContent = "Splash";
    panel.appendChild(title);

    function setVariant(v) {
      storage("set", TEST_VARIANT_KEY, v);
      Array.prototype.forEach.call(panel.querySelectorAll("[data-variant]"), function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-variant") === v));
      });
    }

    Object.keys(VARIANTS).forEach(function (v) {
      var b = el("button", { type: "button", "data-variant": v, "aria-pressed": "false" });
      b.textContent = "Variante " + v;
      b.addEventListener("click", function () { setVariant(v); });
      panel.appendChild(b);
    });

    var replay = el("button", { type: "button" });
    replay.textContent = "Reproduzir";
    replay.addEventListener("click", function () { play(currentVariant()); });
    panel.appendChild(replay);

    var reset = el("button", { type: "button" });
    reset.textContent = "Limpar sessão";
    reset.addEventListener("click", function () {
      storage("remove", SEEN_KEY);
      log("Sessão limpa: a próxima entrada direta na home mostra a splash.");
    });
    panel.appendChild(reset);

    [["reduced", "Movimento reduzido"], ["failPhoto", "Simular falha da foto"]].forEach(function (opt) {
      var input = el("input", { type: "checkbox" });
      input.addEventListener("change", function () { testOptions[opt[0]] = input.checked; });
      var label = el("label", {}, [input]);
      label.appendChild(document.createTextNode(opt[1]));
      panel.appendChild(label);
    });

    output = el("output");
    panel.appendChild(output);
    setVariant(currentVariant());
    document.body.appendChild(panel);
    if (!current) log("Splash não exibida nesta carga (sessão já registrada ou navegação interna).");
  }

  // ---- Início ------------------------------------------------------------

  var bootTime = performance.now();
  var autoplay = shouldAutoplay();
  if (autoplay) {
    storage("set", SEEN_KEY, "1");
    root.classList.add("lv-splash-active");
    preloadPhotos();
    loadFont();
  }

  window.LVSplash = {
    config: CONFIG,
    mount: function () {
      if (autoplay) play(currentVariant());
      if (testMode) {
        if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountTestPanel);
        else mountTestPanel();
      }
    },
    play: function (variant) { return play(VARIANTS[variant] ? variant : currentVariant()); },
  };

  // Só no modo de teste: congela a passagem `pass` (0, 1, 2…) no instante u (0–1).
  if (testMode) {
    window.LVSplash.frame = function (variant, pass, u) {
      runId++;
      if (current && current.parentNode) current.parentNode.removeChild(current);
      var splash = buildSplash(VARIANTS[variant] ? variant : currentVariant());
      splash.classList.add("is-ready");
      current = splash;
      document.body.insertBefore(splash, document.body.firstChild);
      var layers = splash.querySelectorAll(".lv-splash__layer");
      for (var i = 1; i < layers.length; i++) {
        if (i - 1 < pass) setClip(layers[i], "none");
        else if (i - 1 === pass) setClip(layers[i], blobPath(ORIGINS[pass % ORIGINS.length], u));
      }
      var img = splash.querySelector(".lv-splash__photo");
      return loadFont().then(function () { return photoReady(img); });
    };

    // Congela a formação do nome no instante t (0–1); t ≥ 1 mostra o nome final.
    window.LVSplash.formFrame = function (t) {
      return window.LVSplash.frame(currentVariant(), -1, 0).then(function () {
        var f = buildFormation(current.querySelector(".lv-splash__layer"));
        if (t >= 1) endFormation(f); else drawFormation(f, t);
      });
    };
  }
})();
