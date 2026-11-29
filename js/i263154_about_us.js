/* ==========================================================================
   REDLINE ESPORTS | FAST NUCES - About Us JavaScript
   Simple, readable vanilla JS for:
   Stats Counter Animation (numbers count up when section enters view)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  // ------------------------------------------------------------------------
  // Stats Counter Animation (counts up when the stats bar scrolls into view)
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
