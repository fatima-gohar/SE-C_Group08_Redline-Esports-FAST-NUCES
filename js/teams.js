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

// FAST NUCES esports teams list.
const TEAMS = [
    {
        id: "fast-falcons",
        name: "FAST Falcons",
        game: "Valorant",
        icon: createTeamIcon("FF"),
        wins: 18
    },
    {
        id: "nuces-phantoms",
        name: "NUCES Phantoms",
        game: "CS2",
        icon: createTeamIcon("NP"),
        wins: 15
    },
    {
        id: "redline-apex",
        name: "Redline Apex",
        game: "Rocket League",
        icon: createTeamIcon("RA"),
        wins: 14
    },
    {
        id: "margalla-vipers",
        name: "Margalla Vipers",
        game: "PUBG Mobile",
        icon: createTeamIcon("MV"),
        wins: 12
    },
    {
        id: "shaheen-strikers",
        name: "Shaheen Strikers",
        game: "FIFA",
        icon: createTeamIcon("SS"),
        wins: 11
    },
    {
        id: "islamabad-specters",
        name: "Islamabad Specters",
        game: "Tekken 8",
        icon: createTeamIcon("IS"),
        wins: 10
    },
    {
        id: "binary-blitz",
        name: "Binary Blitz",
        game: "League of Legends",
        icon: createTeamIcon("BB"),
        wins: 9
    },
    {
        id: "campus-titans",
        name: "Campus Titans",
        game: "Overwatch 2",
        icon: createTeamIcon("CT"),
        wins: 8
    }
];

let showAllTeams = false;
let teamModalInstance = null;

// Create a clickable team card column with an icon image, dashed divider, and team name.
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

    const nameEl = document.createElement("h2");
    nameEl.className = "team-name";
    nameEl.textContent = team.name;

    cardBtn.appendChild(iconImg);
    cardBtn.appendChild(divider);
    cardBtn.appendChild(nameEl);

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
