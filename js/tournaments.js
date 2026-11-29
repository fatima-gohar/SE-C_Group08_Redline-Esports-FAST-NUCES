// Tournament entries for Redline Esports (5 allowed games, dates 2026-12-06 to 2027-01-31).
const TOURNAMENTS = [
    {
        id: "redline-valorant-cup",
        name: "Redline Valorant Cup",
        game: "Valorant",
        date: "2026-12-08",
        emoji: "\uD83C\uDFAF",
        spotsTotal: 16,
        spotsTaken: 11
    },
    {
        id: "fast-cs2-showdown",
        name: "FAST CS2 Showdown",
        game: "CS2",
        date: "2026-12-14",
        emoji: "\uD83D\uDCA3",
        spotsTotal: 12,
        spotsTaken: 12
    },
    {
        id: "nuces-bgmi-royale",
        name: "NUCES BGMI Battle Royale",
        game: "BGMI",
        date: "2026-12-20",
        emoji: "\uD83E\uDE82",
        spotsTotal: 20,
        spotsTaken: 14
    },
    {
        id: "redline-cod-ops",
        name: "Redline COD Winter Ops",
        game: "COD",
        date: "2026-12-28",
        emoji: "\u2694\uFE0F",
        spotsTotal: 16,
        spotsTaken: 10
    },
    {
        id: "fast-fortnite-arena",
        name: "FAST Fortnite Arena Cup",
        game: "Fortnite",
        date: "2027-01-05",
        emoji: "\uD83C\uDFC6",
        spotsTotal: 24,
        spotsTaken: 18
    },
    {
        id: "valorant-campus-masters",
        name: "Valorant Campus Masters",
        game: "Valorant",
        date: "2027-01-12",
        emoji: "\uD83C\uDFAF",
        spotsTotal: 16,
        spotsTaken: 9
    },
    {
        id: "cs2-islamabad-open",
        name: "CS2 Islamabad Open",
        game: "CS2",
        date: "2027-01-21",
        emoji: "\uD83D\uDCA3",
        spotsTotal: 16,
        spotsTaken: 11
    },
    {
        id: "bgmi-squad-series",
        name: "BGMI Squad Series",
        game: "BGMI",
        date: "2027-01-30",
        emoji: "\uD83E\uDE82",
        spotsTotal: 25,
        spotsTaken: 19
    }
];

const STORAGE_IDS_KEY = "redline_registered_tournaments";
const STORAGE_EMAIL_KEY = "redline_registered_email";

let showAllTournaments = false;
let activeTournamentId = null;
let registerModalInstance = null;

// Safely read and parse the list of registered tournament IDs from localStorage.
function loadRegisteredIds() {
    try {
        const raw = localStorage.getItem(STORAGE_IDS_KEY);
        if (!raw) {
            return [];
        }
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        return [];
    }
}

// Safely save the list of registered tournament IDs to localStorage.
function saveRegisteredIds(ids) {
    try {
        localStorage.setItem(STORAGE_IDS_KEY, JSON.stringify(ids));
    } catch (error) {
        // Ignore storage write errors in restricted environments.
    }
}

// Safely save the user's registered email address (never password) to localStorage.
function saveRegisteredEmail(email) {
    try {
        localStorage.setItem(STORAGE_EMAIL_KEY, email);
    } catch (error) {
        // Ignore storage write errors in restricted environments.
    }
}

// Safely read the saved email address from localStorage for pre-filling if desired.
function loadRegisteredEmail() {
    try {
        return localStorage.getItem(STORAGE_EMAIL_KEY) || "";
    } catch (error) {
        return "";
    }
}

// Increment spotsTaken on page load for tournaments already registered in localStorage.
function applySavedRegistrations(registeredIds) {
    TOURNAMENTS.forEach(function (tournament) {
        if (registeredIds.includes(tournament.id) && tournament.spotsTaken < tournament.spotsTotal) {
            tournament.spotsTaken += 1;
        }
    });
}

// Calculate whole calendar days remaining until a YYYY-MM-DD tournament date.
function calculateDaysLeft(dateString) {
    const parts = dateString.split("-");
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);

    const now = new Date();
    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const targetMidnight = new Date(year, month, day);
    const msPerDay = 1000 * 60 * 60 * 24;

    return Math.round((targetMidnight - todayMidnight) / msPerDay);
}

// Derive display status, remaining spots, and button state for a tournament.
function getTournamentStatus(tournament, registeredIds) {
    const daysLeft = calculateDaysLeft(tournament.date);
    const spotsLeft = Math.max(0, tournament.spotsTotal - tournament.spotsTaken);
    const isRegistered = registeredIds.includes(tournament.id);
    const isClosed = daysLeft < 0;
    const isFull = spotsLeft === 0;

    let badgeText = daysLeft === 1 ? "1 day left" : daysLeft + " days left";
    if (isClosed) {
        badgeText = "Registration closed";
    } else if (daysLeft === 0) {
        badgeText = "Today";
    }

    let spotsText = spotsLeft + " of " + tournament.spotsTotal + " spots left";
    if (isFull) {
        spotsText = "Full";
    }

    let buttonText = "Register Now";
    let buttonDisabled = false;

    if (isRegistered) {
        buttonText = "Registered";
        buttonDisabled = true;
    } else if (isClosed) {
        buttonText = "Registration closed";
        buttonDisabled = true;
    } else if (isFull) {
        buttonText = "Full";
        buttonDisabled = true;
    }

    return {
        badgeText: badgeText,
        spotsText: spotsText,
        buttonText: buttonText,
        buttonDisabled: buttonDisabled,
        isRegistered: isRegistered,
        isClosed: isClosed,
        isFull: isFull
    };
}

// Return the CSS modifier class for one of the 5 allowed game badges.
function getGameBadgeClass(gameName) {
    const classMap = {
        "Valorant": "game-valorant",
        "CS2": "game-cs2",
        "COD": "game-cod",
        "Fortnite": "game-fortnite",
        "BGMI": "game-bgmi"
    };
    return classMap[gameName] || "game-valorant";
}

// Build a single tournament card DOM column using textContent for all data.
function createTournamentCard(tournament, registeredIds) {
    const status = getTournamentStatus(tournament, registeredIds);

    const col = document.createElement("div");
    col.className = "col-12 col-md-4";

    const card = document.createElement("article");
    card.className = "tournament-card";

    const mainRow = document.createElement("div");
    mainRow.className = "tournament-card-main";

    const iconEl = document.createElement("span");
    iconEl.className = "tournament-icon";
    iconEl.setAttribute("role", "img");
    iconEl.setAttribute("aria-label", tournament.game + " icon");
    iconEl.textContent = tournament.emoji;

    const badgeEl = document.createElement("span");
    badgeEl.className = "days-badge" + (status.isClosed ? " status-closed" : "");
    badgeEl.textContent = status.badgeText;

    const contentEl = document.createElement("div");
    contentEl.className = "tournament-card-content";

    const titleEl = document.createElement("h2");
    titleEl.className = "tournament-name";
    titleEl.textContent = tournament.name;

    const detailsEl = document.createElement("div");
    detailsEl.className = "tournament-details";

    const gameBadgeEl = document.createElement("span");
    gameBadgeEl.className = "game-badge " + getGameBadgeClass(tournament.game);
    gameBadgeEl.textContent = tournament.game;

    const dateEl = document.createElement("p");
    dateEl.className = "tournament-meta";
    dateEl.textContent = "Date: " + tournament.date;

    const spotsEl = document.createElement("p");
    spotsEl.className = "tournament-spots" + (status.isFull ? " is-full" : "");
    spotsEl.textContent = "Spots: " + status.spotsText;

    detailsEl.appendChild(gameBadgeEl);
    detailsEl.appendChild(dateEl);
    detailsEl.appendChild(spotsEl);

    contentEl.appendChild(titleEl);
    contentEl.appendChild(detailsEl);

    mainRow.appendChild(iconEl);
    mainRow.appendChild(badgeEl);
    mainRow.appendChild(contentEl);

    const actionsEl = document.createElement("div");
    actionsEl.className = "tournament-actions";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-redline w-100" + (status.isRegistered ? " is-registered" : "");
    btn.textContent = status.buttonText;
    btn.disabled = status.buttonDisabled;

    if (!status.buttonDisabled) {
        btn.addEventListener("click", function () {
            openRegistrationModal(tournament);
        });
    }

    actionsEl.appendChild(btn);

    card.appendChild(mainRow);
    card.appendChild(actionsEl);

    col.appendChild(card);
    return col;
}

// Render either the first 3 or all tournaments and update the View All toggle button.
function renderTournaments() {
    const grid = document.getElementById("tournamentsGrid");
    const emptyEl = document.getElementById("tournamentsEmpty");
    const toggleBtn = document.getElementById("toggleTournamentsBtn");

    if (!grid || !emptyEl || !toggleBtn) {
        return;
    }

    grid.textContent = "";

    if (!Array.isArray(TOURNAMENTS) || TOURNAMENTS.length === 0) {
        emptyEl.classList.remove("d-none");
        toggleBtn.classList.add("d-none");
        return;
    }

    emptyEl.classList.add("d-none");
    const registeredIds = loadRegisteredIds();
    const visibleList = showAllTournaments ? TOURNAMENTS : TOURNAMENTS.slice(0, 3);

    visibleList.forEach(function (tournament) {
        grid.appendChild(createTournamentCard(tournament, registeredIds));
    });

    if (TOURNAMENTS.length > 3) {
        toggleBtn.classList.remove("d-none");
        toggleBtn.textContent = showAllTournaments ? "Show Less" : "View All";
    } else {
        toggleBtn.classList.add("d-none");
    }
}

// Show or clear an inline validation error message for a form input.
function setFieldError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) {
        return;
    }
    errorEl.textContent = message;
    if (message) {
        inputEl.classList.add("is-invalid");
        inputEl.setAttribute("aria-invalid", "true");
    } else {
        inputEl.classList.remove("is-invalid");
        inputEl.removeAttribute("aria-invalid");
    }
}

// Validate a single registration input field and return whether it is valid.
function validateField(fieldId) {
    const nameInput = document.getElementById("regName");
    const emailInput = document.getElementById("regEmail");
    const passwordInput = document.getElementById("regPassword");
    const confirmInput = document.getElementById("regConfirmPassword");

    const nameError = document.getElementById("regNameError");
    const emailError = document.getElementById("regEmailError");
    const passwordError = document.getElementById("regPasswordError");
    const confirmError = document.getElementById("regConfirmPasswordError");

    if (fieldId === "regName") {
        const value = nameInput.value.trim();
        if (value.length < 2) {
            setFieldError(nameInput, nameError, "Name is required (at least 2 characters).");
            return false;
        }
        setFieldError(nameInput, nameError, "");
        return true;
    }

    if (fieldId === "regEmail") {
        const value = emailInput.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(value)) {
            setFieldError(emailInput, emailError, "Please enter a valid email address.");
            return false;
        }
        setFieldError(emailInput, emailError, "");
        return true;
    }

    if (fieldId === "regPassword") {
        const value = passwordInput.value;
        if (value.length < 8) {
            setFieldError(passwordInput, passwordError, "Password must be at least 8 characters.");
            return false;
        }
        setFieldError(passwordInput, passwordError, "");
        return true;
    }

    if (fieldId === "regConfirmPassword") {
        const passwordVal = passwordInput.value;
        const confirmVal = confirmInput.value;
        if (!confirmVal) {
            setFieldError(confirmInput, confirmError, "Please re-write your password.");
            return false;
        }
        if (confirmVal !== passwordVal) {
            setFieldError(confirmInput, confirmError, "Passwords do not match.");
            return false;
        }
        setFieldError(confirmInput, confirmError, "");
        return true;
    }

    return true;
}

// Validate all four registration form fields and return true only if all pass.
function validateAllFields() {
    const nameValid = validateField("regName");
    const emailValid = validateField("regEmail");
    const passwordValid = validateField("regPassword");
    const confirmValid = validateField("regConfirmPassword");
    return nameValid && emailValid && passwordValid && confirmValid;
}

// Clear all registration inputs and error messages for a fresh modal state.
function resetRegistrationForm() {
    const form = document.getElementById("registrationForm");
    if (form) {
        form.reset();
    }

    const pairs = [
        ["regName", "regNameError"],
        ["regEmail", "regEmailError"],
        ["regPassword", "regPasswordError"],
        ["regConfirmPassword", "regConfirmPasswordError"]
    ];

    pairs.forEach(function (pair) {
        const inputEl = document.getElementById(pair[0]);
        const errorEl = document.getElementById(pair[1]);
        setFieldError(inputEl, errorEl, "");
    });
}

// Open the registration modal with a clean empty form for the chosen tournament.
function openRegistrationModal(tournament) {
    const modalEl = document.getElementById("registerModal");
    const modalTitle = document.getElementById("registerModalLabel");
    const modalMeta = document.getElementById("modalTournamentMeta");
    const formView = document.getElementById("registrationFormView");
    const successView = document.getElementById("registrationSuccessView");

    if (!modalEl || !modalTitle || !modalMeta || !formView || !successView) {
        return;
    }

    activeTournamentId = tournament.id;
    resetRegistrationForm();

    modalTitle.textContent = "Register for " + tournament.name;
    modalMeta.textContent = tournament.game + " | Date: " + tournament.date;

    formView.classList.remove("d-none");
    successView.classList.add("d-none");

    registerModalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
    registerModalInstance.show();
}

// Switch the modal to Screen 4 confirmation after a valid registration.
function showSuccessView(tournament) {
    const formView = document.getElementById("registrationFormView");
    const successView = document.getElementById("registrationSuccessView");
    const successMessage = document.getElementById("successMessage");

    if (!formView || !successView || !successMessage) {
        return;
    }

    successMessage.textContent =
        "Thank you for participating in " +
        tournament.name +
        " on " +
        tournament.date +
        ". We can't wait to see you in the arena!";

    formView.classList.add("d-none");
    successView.classList.remove("d-none");
}

// Handle registration form submission, persistence, and UI update.
function handleFormSubmit(event) {
    event.preventDefault();

    if (!validateAllFields() || !activeTournamentId) {
        return;
    }

    const tournament = TOURNAMENTS.find(function (item) {
        return item.id === activeTournamentId;
    });

    if (!tournament) {
        return;
    }

    const emailInput = document.getElementById("regEmail");
    const emailValue = emailInput.value.trim();

    const registeredIds = loadRegisteredIds();
    if (!registeredIds.includes(tournament.id)) {
        registeredIds.push(tournament.id);
        saveRegisteredIds(registeredIds);
        if (tournament.spotsTaken < tournament.spotsTotal) {
            tournament.spotsTaken += 1;
        }
    }

    // Store email only; never store the password.
    saveRegisteredEmail(emailValue);
    loadRegisteredEmail();

    renderTournaments();
    showSuccessView(tournament);
}

// Attach live validation listeners and initialize the tournaments page.
function initTournamentsPage() {
    const registeredIds = loadRegisteredIds();
    applySavedRegistrations(registeredIds);
    renderTournaments();

    const toggleBtn = document.getElementById("toggleTournamentsBtn");
    if (toggleBtn) {
        toggleBtn.addEventListener("click", function () {
            showAllTournaments = !showAllTournaments;
            renderTournaments();
        });
    }

    const form = document.getElementById("registrationForm");
    if (form) {
        form.addEventListener("submit", handleFormSubmit);
    }

    const nameInput = document.getElementById("regName");
    const emailInput = document.getElementById("regEmail");
    const passwordInput = document.getElementById("regPassword");
    const confirmInput = document.getElementById("regConfirmPassword");

    if (nameInput) {
        nameInput.addEventListener("input", function () {
            validateField("regName");
        });
    }

    if (emailInput) {
        emailInput.addEventListener("input", function () {
            validateField("regEmail");
        });
    }

    if (passwordInput) {
        passwordInput.addEventListener("input", function () {
            validateField("regPassword");
            if (confirmInput && confirmInput.value.length > 0) {
                validateField("regConfirmPassword");
            }
        });
    }

    if (confirmInput) {
        confirmInput.addEventListener("input", function () {
            validateField("regConfirmPassword");
        });
    }
}

document.addEventListener("DOMContentLoaded", initTournamentsPage);
