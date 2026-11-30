// Build an inline SVG shield crest data URL for a team icon without extra image files.
function createTeamIcon(tag) {
    const svg =
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">' +
        '<path d="M40 6 L70 18 V42 C70 59 56 70 40 75 C24 70 10 59 10 42 V18 Z" fill="#1a1a24" stroke="#e11d2e" stroke-width="4"/>' +
        '<path d="M40 14 L62 23 V41 C62 53 51 62 40 66 C29 62 18 53 18 41 V23 Z" fill="#e11d2e" fill-opacity="0.18"/>' +
        '<text x="40" y="47" text-anchor="middle" fill="#ffffff" font-family="Segoe UI, sans-serif" font-size="20" font-weight="800">' +
        tag +
        "</text>" +
        "</svg>";

    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

// University esports teams list (14 teams across the 5 allowed games).
const TEAMS = [
    {
        id: "nust-titans",
        name: "NUST Titans",
        game: "Fortnite",
        icon: createTeamIcon("NT"),
        wins: 19
    },
    {
        id: "comsats-wolves",
        name: "COMSATS Wolves",
        game: "Fortnite",
        icon: createTeamIcon("CW"),
        wins: 16
    },
    {
        id: "ned-cobras",
        name: "NED Cobras",
        game: "BGMI",
        icon: createTeamIcon("NC"),
        wins: 15
    },
    {
        id: "air-hawks",
        name: "AIR Hawks",
        game: "BGMI",
        icon: createTeamIcon("AH"),
        wins: 14
    },
    {
        id: "lums-strikers",
        name: "LUMS Strikers",
        game: "Valorant",
        icon: createTeamIcon("LS"),
        wins: 21
    },
    {
        id: "giki-phantoms",
        name: "GIKI Phantoms",
        game: "Valorant",
        icon: createTeamIcon("GP"),
        wins: 17
    },
    {
        id: "nuces-raptors",
        name: "NUCES Raptors",
        game: "CS2",
        icon: createTeamIcon("NR"),
        wins: 20
    },
    {
        id: "iba-falcons",
        name: "IBA Falcons",
        game: "COD",
        icon: createTeamIcon("IF"),
        wins: 13
    },
    {
        id: "uet-blazers",
        name: "UET Blazers",
        game: "COD",
        icon: createTeamIcon("UB"),
        wins: 12
    },
    {
        id: "bahria-knights",
        name: "Bahria Knights",
        game: "BGMI",
        icon: createTeamIcon("BK"),
        wins: 11
    },
    {
        id: "fast-legends",
        name: "Fast Legends",
        game: "Valorant",
        icon: createTeamIcon("FL"),
        wins: 22
    },
    {
        id: "campus-dragons",
        name: "Campus Dragons",
        game: "COD",
        icon: createTeamIcon("CD"),
        wins: 10
    },
    {
        id: "redline-stars",
        name: "Redline Stars",
        game: "COD",
        icon: createTeamIcon("RS"),
        wins: 18
    },
    {
        id: "fast-phoenix",
        name: "FAST Phoenix",
        game: "Valorant",
        icon: createTeamIcon("FP"),
        wins: 24
    }
];

let showAllTeams = false;
let teamModalInstance = null;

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

// Create a clickable team card column with an icon image, dashed divider, team name, and game badge.
function createTeamCard(team) {
    const col = document.createElement("div");
    col.className = "col-12 col-md-4";

    const cardBtn = document.createElement("button");
    cardBtn.type = "button";
    cardBtn.className = "team-card";
    cardBtn.setAttribute("aria-label", "View details for " + team.name);

    const iconImg = document.createElement("img");
    iconImg.className = "team-icon";
    iconImg.src = team.icon;
    iconImg.alt = team.name + " logo";

    const divider = document.createElement("hr");
    divider.className = "team-divider";
    divider.setAttribute("aria-hidden", "true");

    const infoEl = document.createElement("div");
    infoEl.className = "team-card-info";

    const nameEl = document.createElement("h2");
    nameEl.className = "team-name";
    nameEl.textContent = team.name;

    const gameBadgeEl = document.createElement("span");
    gameBadgeEl.className = "game-badge " + getGameBadgeClass(team.game);
    gameBadgeEl.textContent = team.game;

    infoEl.appendChild(nameEl);
    infoEl.appendChild(gameBadgeEl);

    const actionEl = document.createElement("span");
    actionEl.className = "team-card-action";
    actionEl.setAttribute("aria-hidden", "true");
    actionEl.textContent = "View";

    cardBtn.appendChild(iconImg);
    cardBtn.appendChild(divider);
    cardBtn.appendChild(infoEl);
    cardBtn.appendChild(actionEl);

    cardBtn.addEventListener("click", function () {
        openTeamModal(team);
    });

    col.appendChild(cardBtn);
    return col;
}

// Render the initial 3 teams or all teams and update the toggle button label.
function renderTeams() {
    const grid = document.getElementById("teamsGrid");
    const emptyEl = document.getElementById("teamsEmpty");
    const toggleBtn = document.getElementById("toggleTeamsBtn");

    if (!grid || !emptyEl || !toggleBtn) {
        return;
    }

    grid.textContent = "";

    if (!Array.isArray(TEAMS) || TEAMS.length === 0) {
        emptyEl.classList.remove("d-none");
        toggleBtn.classList.add("d-none");
        return;
    }

    emptyEl.classList.add("d-none");
    const visibleTeams = showAllTeams ? TEAMS : TEAMS.slice(0, 3);

    visibleTeams.forEach(function (team) {
        grid.appendChild(createTeamCard(team));
    });

    if (TEAMS.length > 3) {
        toggleBtn.classList.remove("d-none");
        toggleBtn.textContent = showAllTeams ? "Show Fewer Teams" : "View All Teams \u2192";
    } else {
        toggleBtn.classList.add("d-none");
    }
}

// Populate and open the Bootstrap modal with the selected team's details.
function openTeamModal(team) {
    const modalEl = document.getElementById("teamModal");
    const iconEl = document.getElementById("teamModalIcon");
    const nameEl = document.getElementById("teamModalName");
    const gameEl = document.getElementById("teamModalGame");
    const winsEl = document.getElementById("teamModalWins");

    if (!modalEl || !iconEl || !nameEl || !gameEl || !winsEl) {
        return;
    }

    iconEl.src = team.icon;
    iconEl.alt = team.name + " logo";
    nameEl.textContent = team.name;
    gameEl.textContent = "Primary Game: " + team.game;
    winsEl.textContent = "Tournament Wins: " + team.wins;

    teamModalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
    teamModalInstance.show();
}

// Initialize the teams page and wire up the View All Teams toggle button.
function initTeamsPage() {
    renderTeams();

    const toggleBtn = document.getElementById("toggleTeamsBtn");
    if (toggleBtn) {
        toggleBtn.addEventListener("click", function () {
            showAllTeams = !showAllTeams;
            renderTeams();
        });
    }
}

document.addEventListener("DOMContentLoaded", initTeamsPage);
