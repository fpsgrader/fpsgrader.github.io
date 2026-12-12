(function () {
  "use strict";

  var SHOW_TO_TOP_AFTER_PX = 600;
  var MAX_TILT_X_DEG = 5;
  var MAX_TILT_Y_DEG = 7;
  var STAGGER_STEP_SECONDS = 0.08;
  var MAX_STAGGER_SECONDS = 0.4;

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Header state, reading progress and back-to-top share one scroll listener. */

  var header = document.querySelector(".site-header");
  var progressBar = document.getElementById("scrollProgress");
  var toTopButton = document.getElementById("toTop");

  function updateScrollChrome() {
    var scrollY = window.scrollY;

    if (header) {
      header.classList.toggle("scrolled", scrollY > 4);
    }

    if (progressBar) {
      var scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      var progress = scrollableHeight > 0 ? scrollY / scrollableHeight : 0;
      progressBar.style.transform = "scaleX(" + progress + ")";
    }

    if (toTopButton) {
      toTopButton.hidden = false;
      toTopButton.classList.toggle("visible", scrollY > SHOW_TO_TOP_AFTER_PX);
    }
  }

  updateScrollChrome();
  window.addEventListener("scroll", updateScrollChrome, { passive: true });

  if (toTopButton) {
    toTopButton.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });
  }

  /* Subtle 3D tilt + cursor glow on the hero screenshot (fine pointers only). */

  var heroShot = document.getElementById("heroShot");
  var canTilt =
    !reducedMotion &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (heroShot && canTilt) {
    var shotRect = null;

    heroShot.addEventListener("pointerenter", function () {
      shotRect = heroShot.getBoundingClientRect();
      heroShot.classList.add("tilt-ready");
    });

    heroShot.addEventListener("pointermove", function (event) {
      if (!shotRect) {
        return;
      }
      var relativeX = (event.clientX - shotRect.left) / shotRect.width;
      var relativeY = (event.clientY - shotRect.top) / shotRect.height;
      relativeX = Math.min(1, Math.max(0, relativeX));
      relativeY = Math.min(1, Math.max(0, relativeY));

      heroShot.style.setProperty("--tilt-y", ((relativeX - 0.5) * MAX_TILT_Y_DEG).toFixed(2) + "deg");
      heroShot.style.setProperty("--tilt-x", ((0.5 - relativeY) * MAX_TILT_X_DEG).toFixed(2) + "deg");
      heroShot.style.setProperty("--glow-x", relativeX * 100 + "%");
      heroShot.style.setProperty("--glow-y", relativeY * 100 + "%");
    });

    heroShot.addEventListener("pointerleave", function () {
      shotRect = null;
      heroShot.style.setProperty("--tilt-x", "0deg");
      heroShot.style.setProperty("--tilt-y", "0deg");
    });
  }

  /* Reveal on scroll, staggered within each parent group. */

  var targets = document.querySelectorAll(
    ".section-head, .card, .media, .wide-shot, .result-card, .result-copy, " +
    ".price-card, .notice, .reverse-note, .license-row, .changelog > *"
  );

  if (reducedMotion || !("IntersectionObserver" in window)) {
    return;
  }

  var indexByParent = new Map();
  targets.forEach(function (element) {
    var siblingIndex = indexByParent.get(element.parentElement) || 0;
    indexByParent.set(element.parentElement, siblingIndex + 1);

    var delay = Math.min(siblingIndex * STAGGER_STEP_SECONDS, MAX_STAGGER_SECONDS);
    element.style.setProperty("--reveal-delay", delay + "s");
    element.classList.add("reveal");
  });

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }
        var element = entry.target;
        element.classList.add("visible");
        observer.unobserve(element);

        // Drop the reveal classes once the entrance finishes, so the stagger
        // delay does not slow down hover transitions afterwards.
        var delayMs = parseFloat(element.style.getPropertyValue("--reveal-delay")) * 1000 || 0;
        window.setTimeout(function () {
          element.classList.remove("reveal", "visible");
          element.style.removeProperty("--reveal-delay");
        }, delayMs + 750);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );

  targets.forEach(function (element) {
    observer.observe(element);
  });
})();
