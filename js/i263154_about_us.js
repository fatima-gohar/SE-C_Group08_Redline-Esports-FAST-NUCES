/* ==========================================================================
   REDLINE ESPORTS | FAST NUCES - About Us JavaScript
   Simple, readable vanilla JS for:
   1. 3-Bar All-Pages Menu Toggle (Top-Right Corner)
   2. Stats Counter Animation (numbers count up when section enters view)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  // ------------------------------------------------------------------------
  // 1. 3-Bar All-Pages Menu Toggle (Top-Right Corner)
  // ------------------------------------------------------------------------
  const menuBtn = document.getElementById("menuBtn");
  const allPagesMenu = document.getElementById("allPagesMenu");

  if (menuBtn && allPagesMenu) {
    menuBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      allPagesMenu.classList.toggle("open");
    });

    // Close menu when clicking outside
    document.addEventListener("click", function (event) {
      if (!allPagesMenu.contains(event.target) && event.target !== menuBtn) {
        allPagesMenu.classList.remove("open");
      }
    });

    // Close menu on Escape key
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        allPagesMenu.classList.remove("open");
      }
    });
  }

  // ------------------------------------------------------------------------
  // 2. Stats Counter Animation (counts up when the stats bar scrolls into view)
  // ------------------------------------------------------------------------
  const statNums = document.querySelectorAll(".stat-num[data-target]");

  if (statNums.length === 0) return;

  function countUp(element) {
    const target = parseInt(element.getAttribute("data-target"), 10);
    const suffix = element.getAttribute("data-suffix") || "";
    const duration = 1600; // ms
    const steps = 60;
    const stepValue = target / steps;
    let current = 0;
    let count = 0;

    const timer = setInterval(function () {
      count++;
      current = Math.min(Math.round(stepValue * count), target);
      element.textContent = current + suffix;

      if (count >= steps) {
        clearInterval(timer);
        element.textContent = target + suffix;
      }
    }, duration / steps);
  }

  // Use IntersectionObserver so the counter only plays once when visible
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          statNums.forEach(function (el) {
            countUp(el);
          });
          observer.disconnect();
        }
      });
    },
    { threshold: 0.3 }
  );

  const statsBar = document.querySelector(".stats-bar");
  if (statsBar) {
    observer.observe(statsBar);
  }
});
