// Home page statistics array.
const STATS_DATA = [
    { value: "15+", label: "Tournaments" },
    { value: "5k+", label: "Players" },
    { value: "20+", label: "Universities" }
];

// Split a stat value string into its numeric target and trailing suffix.
function parseStatValue(valueText) {
    const match = String(valueText).trim().match(/^(\d+)(.*)$/);
    if (!match) {
        return { target: 0, suffix: String(valueText) };
    }
    return {
        target: parseInt(match[1], 10),
        suffix: match[2]
    };
}

// Render stat cards into the stats grid or show an unavailable message if data is missing.
function renderStats(statsList, container, stripEl, emptyEl) {
    if (!Array.isArray(statsList) || statsList.length === 0) {
        stripEl.classList.add("d-none");
        emptyEl.classList.remove("d-none");
        return [];
    }

    const targets = [];

    statsList.forEach(function (stat) {
        const col = document.createElement("div");
        col.className = "col-12 col-md-4";

        const item = document.createElement("div");
        item.className = "stat-item";

        const valueEl = document.createElement("span");
        valueEl.className = "stat-value";

        const parsed = parseStatValue(stat.value);
        valueEl.textContent = "0" + parsed.suffix;

        const labelEl = document.createElement("span");
        labelEl.className = "stat-label";
        labelEl.textContent = stat.label;

        item.appendChild(valueEl);
        item.appendChild(labelEl);
        col.appendChild(item);
        container.appendChild(col);

        targets.push({
            element: valueEl,
            target: parsed.target,
            suffix: parsed.suffix
        });
    });

    return targets;
}

// Animate a single stat number counting up from 0 to its target value.
function animateStatNumber(statTarget) {
    const duration = 900;
    const startTime = performance.now();

    function updateFrame(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const currentValue = Math.round(progress * statTarget.target);
        statTarget.element.textContent = currentValue + statTarget.suffix;

        if (progress < 1) {
            requestAnimationFrame(updateFrame);
        }
    }

    requestAnimationFrame(updateFrame);
}

// Trigger the stat count-up animation once when the stats strip enters the viewport.
function observeStatsStrip(stripEl, statTargets) {
    if (statTargets.length === 0) {
        return;
    }

    let hasAnimated = false;

    function runCountUp() {
        if (hasAnimated) {
            return;
        }
        hasAnimated = true;
        statTargets.forEach(animateStatNumber);
    }

    if (!("IntersectionObserver" in window)) {
        runCountUp();
        return;
    }

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                runCountUp();
                observer.disconnect();
            }
        });
    }, { threshold: 0.25 });

    observer.observe(stripEl);
}

// Initialize the home page stats strip once the DOM is ready.
function initHomePage() {
    const statsStrip = document.getElementById("statsStrip");
    const statsGrid = document.getElementById("statsGrid");
    const statsEmpty = document.getElementById("statsEmpty");

    if (!statsStrip || !statsGrid || !statsEmpty) {
        return;
    }

    const targets = renderStats(STATS_DATA, statsGrid, statsStrip, statsEmpty);
    observeStatsStrip(statsStrip, targets);
}

document.addEventListener("DOMContentLoaded", initHomePage);
