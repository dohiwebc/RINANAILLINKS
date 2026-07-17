/**
 * RINA NAIL LINKS
 * ページ全体の入場アニメーション
 */

(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.documentElement.classList.add("js-ready");

  function revealAll(items) {
    items.forEach(function (item) {
      item.el.classList.add("reveal");
      if (item.variant) {
        item.el.classList.add(item.variant);
      }
      if (typeof item.delay === "number") {
        item.el.style.setProperty("--delay", item.delay + "ms");
      }
    });

    if (reduce) {
      items.forEach(function (item) {
        item.el.classList.add("is-in");
      });
      return;
    }

    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        items.forEach(function (item) {
          item.el.classList.add("is-in");
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var items = [];
    var delay = 80;

    function push(el, options) {
      if (!el) return;
      options = options || {};
      items.push({
        el: el,
        delay: options.delay != null ? options.delay : delay,
        variant: options.variant || ""
      });
      if (options.delay == null) {
        delay += options.step != null ? options.step : 90;
      } else if (options.step != null) {
        delay = options.delay + options.step;
      }
    }

    push(document.querySelector(".identity__media"), {
      delay: 40,
      variant: "reveal--fade",
      step: 180
    });

    [
      ".identity__brand",
      ".identity__name",
      ".identity__role",
      ".identity__catch",
      ".identity__lead"
    ].forEach(function (sel) {
      push(document.querySelector(sel), { step: 100 });
    });

    push(document.querySelector(".nav__label"), { step: 80 });

    document.querySelectorAll(".nav__list > li").forEach(function (li) {
      push(li, { step: 70 });
    });

    push(document.querySelector(".about__heading"), { step: 80 });

    document.querySelectorAll(".about__list > li").forEach(function (li) {
      push(li, { step: 70 });
    });

    push(document.querySelector(".foot"));

    revealAll(items);

    document.querySelectorAll('a[href="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
      });
    });

    if (!reduce) {
      document.querySelectorAll(".nav__item").forEach(function (item) {
        item.addEventListener("pointerenter", function () {
          item.style.transform = "translateX(4px)";
        });
        item.addEventListener("pointerleave", function () {
          item.style.transform = "";
        });
      });
    }
  });
})();
