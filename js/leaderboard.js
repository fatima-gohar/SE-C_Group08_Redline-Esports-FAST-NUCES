/* ==========================================================================
   Redline Esports - Leaderboard JS (I263121 - Fatma Gohar)
   ========================================================================== */

// Extended leaderboard with per-game data
const LEADERBOARD_BY_GAME = {
    All: [
        { rank: 1,  team: "NUCES Raptors",   wins: 20, losses: 7,  points: 3130, games: ["Valorant","BGMI"] },
        { rank: 2,  team: "FAST Legends",    wins: 18, losses: 8,  points: 2960, games: ["Valorant","BGMI"] },
        { rank: 3,  team: "Campus Dragons",  wins: 17, losses: 10, points: 2840, games: ["Valorant","BGMI","CS2","COD"] },
        { rank: 4,  team: "Redline Stars",   wins: 16, losses: 10, points: 2740, games: ["Valorant","CS2","COD","Fortnite"] },
        { rank: 5,  team: "NUST Titans",     wins: 15, losses: 10, points: 2620, games: ["Valorant","Fortnite"] },
        { rank: 6,  team: "GIKI Phantoms",   wins: 14, losses: 10, points: 2550, games: ["CS2","Fortnite"] },
        { rank: 7,  team: "AIR Hawks",       wins: 13, losses: 9,  points: 2490, games: ["BGMI","COD"] },
        { rank: 8,  team: "LUMS Strikers",   wins: 12, losses: 9,  points: 2360, games: ["Valorant","Fortnite"] },
        { rank: 9,  team: "COMSATS Wolves",  wins: 11, losses: 14, points: 2200, games: ["BGMI","CS2","COD","Fortnite"] },
        { rank: 10, team: "NED Cobras",      wins: 10, losses: 11, points: 2010, games: ["BGMI","COD"] },
        { rank: 11, team: "IBA Falcons",     wins: 8,  losses: 12, points: 1850, games: ["CS2","COD","Fortnite"] },
        { rank: 12, team: "UET Blazers",     wins: 7,  losses: 13, points: 1680, games: ["BGMI","CS2"] },
        { rank: 13, team: "Bahria Knights",  wins: 6,  losses: 16, points: 1530, games: ["CS2","COD","Fortnite"] },
        { rank: 14, team: "FAST Phoenix",    wins: 4,  losses: 17, points: 1270, games: ["Valorant","COD","Fortnite"] }
    ],
    Valorant: [
        { rank: 1, team: "NUCES Raptors",  wins: 8, losses: 1, points: 1200 },
        { rank: 2, team: "FAST Legends",   wins: 7, losses: 2, points: 1100 },
        { rank: 3, team: "Campus Dragons", wins: 6, losses: 3, points: 980 },
        { rank: 4, team: "Redline Stars",  wins: 5, losses: 4, points: 860 },
        { rank: 5, team: "NUST Titans",    wins: 5, losses: 4, points: 820 },
        { rank: 6, team: "LUMS Strikers",  wins: 4, losses: 5, points: 760 },
        { rank: 7, team: "FAST Phoenix",   wins: 4, losses: 5, points: 720 }
    ],
    BGMI: [
        { rank: 1, team: "FAST Legends",   wins: 9, losses: 2, points: 1240 },
        { rank: 2, team: "AIR Hawks",      wins: 7, losses: 3, points: 1090 },
        { rank: 3, team: "COMSATS Wolves", wins: 7, losses: 4, points: 1080 },
        { rank: 4, team: "NUCES Raptors",  wins: 6, losses: 5, points: 940 },
        { rank: 5, team: "Campus Dragons", wins: 5, losses: 6, points: 860 },
        { rank: 6, team: "NED Cobras",     wins: 4, losses: 6, points: 740 },
        { rank: 7, team: "UET Blazers",    wins: 3, losses: 8, points: 580 }
    ],
    CS2: [
        { rank: 1, team: "Redline Stars",  wins: 8, losses: 2, points: 1180 },
        { rank: 2, team: "GIKI Phantoms",  wins: 7, losses: 3, points: 1090 },
        { rank: 3, team: "Campus Dragons", wins: 6, losses: 4, points: 1020 },
        { rank: 4, team: "Bahria Knights", wins: 5, losses: 5, points: 890 },
        { rank: 5, team: "COMSATS Wolves", wins: 4, losses: 5, points: 760 },
        { rank: 6, team: "IBA Falcons",    wins: 3, losses: 7, points: 630 },
        { rank: 7, team: "UET Blazers",    wins: 4, losses: 6, points: 830 }
    ],
    COD: [
        { rank: 1, team: "AIR Hawks",       wins: 8, losses: 1, points: 1190 },
        { rank: 2, team: "Campus Dragons",  wins: 6, losses: 3, points: 1040 },
        { rank: 3, team: "COMSATS Wolves",  wins: 5, losses: 3, points: 950 },
        { rank: 4, team: "NED Cobras",      wins: 6, losses: 3, points: 1010 },
        { rank: 5, team: "Bahria Knights",  wins: 5, losses: 4, points: 890 },
        { rank: 6, team: "IBA Falcons",     wins: 3, losses: 6, points: 670 },
        { rank: 7, team: "Redline Stars",   wins: 3, losses: 5, points: 640 },
        { rank: 8, team: "FAST Phoenix",    wins: 2, losses: 7, points: 490 }
    ],
    Fortnite: [
        { rank: 1, team: "LUMS Strikers",  wins: 7, losses: 2, points: 1120 },
        { rank: 2, team: "NUST Titans",    wins: 6, losses: 3, points: 1000 },
        { rank: 3, team: "Redline Stars",  wins: 5, losses: 3, points: 950 },
        { rank: 4, team: "Bahria Knights", wins: 4, losses: 5, points: 740 },
        { rank: 5, team: "GIKI Phantoms",  wins: 4, losses: 5, points: 720 },
        { rank: 6, team: "COMSATS Wolves", wins: 3, losses: 6, points: 590 },
        { rank: 7, team: "IBA Falcons",    wins: 2, losses: 7, points: 460 },
        { rank: 8, team: "FAST Phoenix",   wins: 2, losses: 7, points: 440 }
    ]
};

let currentGameFilter = "All";

// ============================================================
// PODIUM
// ============================================================
function renderPodium(entries) {
    const row = document.getElementById("podiumRow");
    row.innerHTML = "";
    if (!entries || entries.length < 3) return;

    // Order: 2nd, 1st, 3rd
    const podiumOrder = [
        { entry: entries[1], place: 2, medal: "🥈" },
        { entry: entries[0], place: 1, medal: "🥇" },
        { entry: entries[2], place: 3, medal: "🥉" }
    ];

    podiumOrder.forEach(({ entry, place, medal }) => {
        const slot = document.createElement("div");
        slot.className = `podium-slot place-${place}`;
        slot.innerHTML = `
            <span class="podium-medal">${medal}</span>
            <div class="podium-team-name">${entry.team}</div>
            <div class="podium-points">${entry.points} pts</div>
            <div class="podium-block">${place}</div>`;
        row.appendChild(slot);
    });
}

// ============================================================
// LEADERBOARD TABLE
// ============================================================
function getRankBadgeClass(rank) {
    if (rank === 1) return "lb-rank-badge gold";
    if (rank === 2) return "lb-rank-badge silver";
    if (rank === 3) return "lb-rank-badge bronze";
    return "lb-rank-badge";
}

function renderLeaderboardTable(entries) {
    const tbody = document.getElementById("lbTableBody");
    tbody.innerHTML = "";

    entries.forEach(entry => {
        const tr = document.createElement("tr");
        if (entry.rank <= 3) tr.classList.add("top-team");

        // Build rank cell
        const rankTd = document.createElement("td");
        rankTd.setAttribute("data-label", "#");
        rankTd.innerHTML = `<span class="${getRankBadgeClass(entry.rank)}">${entry.rank}</span>`;

        const teamTd = document.createElement("td");
        teamTd.setAttribute("data-label", "Team");
        teamTd.className = "lb-team-name";
        teamTd.textContent = entry.team;

        const winsTd = document.createElement("td");
        winsTd.setAttribute("data-label", "Wins");
        winsTd.className = "lb-wins-cell";
        winsTd.textContent = entry.wins;

        const lossTd = document.createElement("td");
        lossTd.setAttribute("data-label", "Losses");
        lossTd.className = "lb-losses-cell";
        lossTd.textContent = entry.losses;

        const ptsTd = document.createElement("td");
        ptsTd.setAttribute("data-label", "Points");
        ptsTd.className = "lb-points-cell";
        ptsTd.textContent = entry.points;

        tr.append(rankTd, teamTd, winsTd, lossTd, ptsTd);
        tbody.appendChild(tr);
    });
}

// ============================================================
// STATS STRIP
// ============================================================
function renderStats(entries, game) {
    const strip = document.getElementById("lbStatsStrip");
    const totalMatches = Math.round(entries.reduce((s, e) => s + e.wins + e.losses, 0) / 2);
    const totalPoints = entries.reduce((s, e) => s + e.points, 0);
    const topTeam = entries[0] ? entries[0].team : "—";
    const label = game === "All" ? "All Games" : game;

    strip.innerHTML = `
        <div class="lb-stat-card">
            <span class="lb-stat-value">${entries.length}</span>
            <span class="lb-stat-label">Teams</span>
        </div>
        <div class="lb-stat-card">
            <span class="lb-stat-value">${totalMatches}</span>
            <span class="lb-stat-label">Matches Played</span>
        </div>
        <div class="lb-stat-card">
            <span class="lb-stat-value">${totalPoints.toLocaleString()}</span>
            <span class="lb-stat-label">Total Points</span>
        </div>
        <div class="lb-stat-card">
            <span class="lb-stat-value" style="font-size:0.95rem">${topTeam}</span>
            <span class="lb-stat-label">Current Leader</span>
        </div>
    `;

    // Update page subtitle
    const subtitleEl = document.getElementById("lbPageSubtitle");
    if (subtitleEl) {
        subtitleEl.textContent = `Top performers this season — ${label}.`;
    }

    // Update trophy sidebar top-team name
    const topTeamEl = document.getElementById("lbTopTeamName");
    if (topTeamEl) topTeamEl.textContent = topTeam;
}

// ============================================================
// RENDER LEADERBOARD (table + podium + stats)
// ============================================================
function renderLeaderboard(game) {
    currentGameFilter = game;
    const entries = LEADERBOARD_BY_GAME[game] || LEADERBOARD_BY_GAME["All"];
    renderPodium(entries);
    renderLeaderboardTable(entries);
    renderStats(entries, game);
}

function setActiveFilterBtn(clickedBtn) {
    document.querySelectorAll(".lb-filter-btn").forEach(btn => {
        const active = btn === clickedBtn;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", String(active));
    });
}

// ============================================================
// INIT
// ============================================================
function initLeaderboard() {
    // Filter buttons
    document.querySelectorAll(".lb-filter-btn").forEach(btn => {
        btn.addEventListener("click", function () {
            setActiveFilterBtn(this);
            renderLeaderboard(this.dataset.game);
        });
    });

    // Check URL param (from match results "See Leaderboard")
    const params = new URLSearchParams(window.location.search);
    const gameParam = params.get("game");

    let startGame = "All";
    if (gameParam && LEADERBOARD_BY_GAME[gameParam]) {
        startGame = gameParam;
        // Activate matching button
        const matchingBtn = document.querySelector(`.lb-filter-btn[data-game="${gameParam}"]`);
        if (matchingBtn) {
            document.querySelectorAll(".lb-filter-btn").forEach(b => {
                b.classList.remove("active");
                b.setAttribute("aria-pressed", "false");
            });
            matchingBtn.classList.add("active");
            matchingBtn.setAttribute("aria-pressed", "true");
        }
    }

    renderLeaderboard(startGame);
}

document.addEventListener("DOMContentLoaded", initLeaderboard);
