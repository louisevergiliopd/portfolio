(function () {
  "use strict";

  function prepareTags(list, reduced) {
    if (!list?.children.length) return;

    const tags = Array.from(list.children);
    let animations = [];
    const finish = () => {
      list.removeAttribute("data-entering");
      animations.forEach(animation => animation.cancel());
      reduced.removeEventListener("change", finish);
    };
    list.setAttribute("data-entering", "");
    reduced.addEventListener("change", finish);

    const start = () => {
      if (!list.hasAttribute("data-entering")) return;
      const offsets = tags.map(tag => tag.offsetTop);
      const lines = [...new Set(offsets)];
      animations = tags.map((tag, index) => tag.animate(
        [{ opacity: 0, transform: "translateY(4px)" }, { opacity: 1, transform: "translateY(0)" }],
        { duration: 180, delay: lines.indexOf(offsets[index]) * 60, easing: "ease-out", fill: "both" }
      ));
      Promise.all(animations.map(animation => animation.finished)).then(finish, finish);
    };
    return { start, finish };
  }

  function revealText(selector, reduced, totalDuration, onStart, onComplete) {
    const blocks = Array.from(document.querySelectorAll(selector), source => ({
      block: source.parentElement,
      text: document.createTreeWalker(source, NodeFilter.SHOW_TEXT).nextNode(),
    }));
    if (!blocks.length) {
      onStart?.();
      onComplete?.();
      return;
    }

    const masks = [];
    let animations = [];
    let fontTimeout;
    let active = true;
    const startTogether = () => {
      onStart?.();
      onStart = undefined;
    };
    const finish = () => {
      active = false;
      clearTimeout(fontTimeout);
      masks.forEach(mask => mask.remove());
      blocks.forEach(({ block }) => block.removeAttribute("data-revealing"));
      animations.forEach(animation => animation.cancel());
      window.removeEventListener("resize", finish);
      reduced.removeEventListener("change", finish);
    };
    blocks.forEach(({ block }) => block.setAttribute("data-revealing", ""));
    reduced.addEventListener("change", finish);

    const prepareBlock = ({ block, text }) => {
      const mask = document.createElement("span");
      mask.className = "ds-text-reveal-mask";
      mask.setAttribute("aria-hidden", "true");
      masks.push(mask);
      // Leia as quebras do texto final, já com a fonte e a largura desta tela.
      const range = document.createRange();
      const lines = [];
      let lastTop;
      for (const word of (text?.data ?? "").matchAll(/\S+/g)) {
        range.setStart(text, word.index);
        range.setEnd(text, word.index + word[0].length);
        const top = range.getBoundingClientRect().top;
        if (top !== lastTop) lines.push([]);
        lines[lines.length - 1].push(word[0]);
        lastTop = top;
      }
      const words = [];
      lines.forEach((line, lineIndex) => {
        const clip = document.createElement("span");
        clip.className = "ds-text-reveal-line";
        line.forEach((word, wordIndex) => {
          if (wordIndex) clip.append(" ");
          const span = document.createElement("span");
          span.className = "ds-text-reveal-word";
          span.textContent = word;
          clip.append(span);
          words.push({ span, delay: lineIndex * 95 + wordIndex * 28 });
        });
        mask.append(clip);
      });
      return { block, mask, words, time: 530 + Math.max(0, ...words.map(word => word.delay)) };
    };

    const fallback = () => {
      if (!active) return;
      finish();
      startTogether();
      onComplete?.();
    };
    fontTimeout = setTimeout(fallback, 750);
    Promise.all(blocks.map(({ block, text }) => {
      const font = getComputedStyle(block);
      return document.fonts?.load(`${font.fontWeight} ${font.fontSize} ${font.fontFamily}`, text?.data);
    })).then(async () => {
      if (!active) return;
      clearTimeout(fontTimeout);
      if (document.visibilityState === "hidden" || blocks.some(({ block }) => !block.isConnected)) return fallback();
      const sequence = blocks.map(prepareBlock);
      const naturalDuration = sequence.reduce((sum, item) => sum + item.time, 0);
      const scale = totalDuration ? totalDuration / naturalDuration : 1;
      let elapsed = 0;
      window.addEventListener("resize", finish, { once: true });
      const completed = sequence.map(({ block, mask, words, time }) => {
        block.append(mask);
        const offset = elapsed;
        elapsed += time;
        const group = words.map(({ span, delay }) => span.animate(
          [{ transform: "translateY(110%)" }, { transform: "translateY(0)" }],
          { duration: 530 * scale, delay: (offset + delay) * scale,
            easing: "cubic-bezier(.22, 1, .36, 1)", fill: "both" }
        ));
        animations.push(...group);
        return Promise.all(group.map(animation => animation.finished)).then(() => {
          block.removeAttribute("data-revealing");
          mask.remove();
        });
      });
      startTogether();
      await Promise.all(completed);
      finish();
      onComplete?.();
    }).catch(fallback);
    return finish;
  }

  window.PORTFOLIO_REVEAL = { prepareTags, revealText };
})();
