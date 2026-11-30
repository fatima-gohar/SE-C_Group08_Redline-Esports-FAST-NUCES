(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var menuToggle = document.getElementById("allPagesToggle");
    var menuPanel = document.getElementById("allPagesMenu");

    function setMenuOpen(isOpen) {
      if (!menuToggle || !menuPanel) {
        return;
      }
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuPanel.hidden = !isOpen;
    }

    if (menuToggle && menuPanel) {
      menuToggle.addEventListener("click", function (event) {
        event.stopPropagation();
        setMenuOpen(menuPanel.hidden);
      });

      document.addEventListener("click", function (event) {
        if (!menuPanel.hidden && !menuPanel.contains(event.target) && !menuToggle.contains(event.target)) {
          setMenuOpen(false);
        }
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !menuPanel.hidden) {
          setMenuOpen(false);
          menuToggle.focus();
        }
      });
    }

    var statsSection = document.getElementById("about-stats");
    if (!statsSection) {
      return;
    }

    var statElements = statsSection.querySelectorAll(".stat-number[data-target]");
    if (!statElements.length) {
      return;
    }

    var hasAnimated = false;
    var prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function formatStatValue(value, suffix) {
      return String(value) + (suffix || "");
    }

    function animateStat(el) {
      var target = parseInt(el.getAttribute("data-target"), 10);
      var suffix = el.getAttribute("data-suffix") || "";

      if (isNaN(target)) {
        return;
      }

      if (prefersReducedMotion) {
        el.textContent = formatStatValue(target, suffix);
        return;
      }

      var duration = 1200;
      var startTime = null;

      function step(timestamp) {
        if (startTime === null) {
          startTime = timestamp;
        }
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = Math.round(target * eased);

        el.textContent = formatStatValue(current, suffix);

        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = formatStatValue(target, suffix);
        }
      }

      window.requestAnimationFrame(step);
    }

    function triggerStatsAnimation() {
      if (hasAnimated) {
        return;
      }
      hasAnimated = true;

      statElements.forEach(function (el) {
        animateStat(el);
      });
    }

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              triggerStatsAnimation();
              observer.disconnect();
            }
          });
        },
        { threshold: 0.25 }
      );

      observer.observe(statsSection);
    } else {
      triggerStatsAnimation();
    }
  });
})();
