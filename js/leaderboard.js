/* ==========================================================================
   Redline Esports - Leaderboard JS (I263121 - Fatma Gohar)
   ========================================================================== */

// Extended leaderboard dataset with per-game team records
// Dynamically rendered into podium, table, and stats strip (Requirement: JS data array, not hardcoded HTML)
const LEADERBOARD_BY_GAME = {
    All: [
        { team: "NUCES Raptors",   wins: 20, losses: 7,  points: 3130, games: ["Valorant","BGMI"] },
        { team: "FAST Legends",    wins: 18, losses: 8,  points: 2960, games: ["Valorant","BGMI"] },
        { team: "Campus Dragons",  wins: 17, losses: 10, points: 2840, games: ["Valorant","BGMI","CS2","COD"] },
        { team: "Redline Stars",   wins: 16, losses: 10, points: 2740, games: ["Valorant","CS2","COD","Fortnite"] },
        { team: "NUST Titans",     wins: 15, losses: 10, points: 2620, games: ["Valorant","Fortnite"] },
        { team: "GIKI Phantoms",   wins: 14, losses: 10, points: 2550, games: ["CS2","Fortnite"] },
        { team: "AIR Hawks",       wins: 13, losses: 9,  points: 2490, games: ["BGMI","COD"] },
        { team: "LUMS Strikers",   wins: 12, losses: 9,  points: 2360, games: ["Valorant","Fortnite"] },
        { team: "COMSATS Wolves",  wins: 11, losses: 14, points: 2200, games: ["BGMI","CS2","COD","Fortnite"] },
        { team: "NED Cobras",      wins: 10, losses: 11, points: 2010, games: ["BGMI","COD"] },
        { team: "IBA Falcons",     wins: 8,  losses: 12, points: 1850, games: ["CS2","COD","Fortnite"] },
        { team: "UET Blazers",     wins: 7,  losses: 13, points: 1680, games: ["BGMI","CS2"] },
        { team: "Bahria Knights",  wins: 6,  losses: 16, points: 1530, games: ["CS2","COD","Fortnite"] },
        { team: "FAST Phoenix",    wins: 4,  losses: 17, points: 1270, games: ["Valorant","COD","Fortnite"] }
    ],
    Valorant: [
        { team: "NUCES Raptors",  wins: 8, losses: 1, points: 1200 },
        { team: "FAST Legends",   wins: 7, losses: 2, points: 1100 },
        { team: "Campus Dragons", wins: 6, losses: 3, points: 980 },
        { team: "Redline Stars",  wins: 5, losses: 4, points: 860 },
        { team: "NUST Titans",    wins: 5, losses: 4, points: 820 },
        { team: "LUMS Strikers",  wins: 4, losses: 5, points: 760 },
        { team: "FAST Phoenix",   wins: 4, losses: 5, points: 720 }
    ],
    BGMI: [
        { team: "FAST Legends",   wins: 9, losses: 2, points: 1240 },
        { team: "AIR Hawks",      wins: 7, losses: 3, points: 1090 },
        { team: "COMSATS Wolves", wins: 7, losses: 4, points: 1080 },
        { team: "NUCES Raptors",  wins: 6, losses: 5, points: 940 },
        { team: "Campus Dragons", wins: 5, losses: 6, points: 860 },
        { team: "NED Cobras",     wins: 4, losses: 6, points: 740 },
        { team: "UET Blazers",    wins: 3, losses: 8, points: 580 }
    ],
    CS2: [
        { team: "Redline Stars",  wins: 8, losses: 2, points: 1180 },
        { team: "GIKI Phantoms",  wins: 7, losses: 3, points: 1090 },
        { team: "Campus Dragons", wins: 6, losses: 4, points: 1020 },
        { team: "Bahria Knights", wins: 5, losses: 5, points: 890 },
        { team: "UET Blazers",    wins: 4, losses: 6, points: 830 },
        { team: "COMSATS Wolves", wins: 4, losses: 5, points: 760 },
        { team: "IBA Falcons",    wins: 3, losses: 7, points: 630 }
    ],
    COD: [
        { team: "AIR Hawks",       wins: 8, losses: 1, points: 1190 },
        { team: "Campus Dragons",  wins: 6, losses: 3, points: 1040 },
        { team: "NED Cobras",      wins: 6, losses: 3, points: 1010 },
        { team: "COMSATS Wolves",  wins: 5, losses: 3, points: 950 },
        { team: "Bahria Knights",  wins: 5, losses: 4, points: 890 },
        { team: "IBA Falcons",     wins: 3, losses: 6, points: 670 },
        { team: "Redline Stars",   wins: 3, losses: 5, points: 640 },
        { team: "FAST Phoenix",    wins: 2, losses: 7, points: 490 }
    ],
    Fortnite: [
        { team: "LUMS Strikers",  wins: 7, losses: 2, points: 1120 },
        { team: "NUST Titans",    wins: 6, losses: 3, points: 1000 },
        { team: "Redline Stars",  wins: 5, losses: 3, points: 950 },
        { team: "Bahria Knights", wins: 4, losses: 5, points: 740 },
        { team: "GIKI Phantoms",  wins: 4, losses: 5, points: 720 },
        { team: "COMSATS Wolves", wins: 3, losses: 6, points: 590 },
        { team: "IBA Falcons",    wins: 2, losses: 7, points: 460 },
        { team: "FAST Phoenix",   wins: 2, losses: 7, points: 440 }
    ]
};

// Storage key to persist active leaderboard filter
const STORAGE_KEY_LB_FILTER = "redline_leaderboard_filter";

let currentGameFilter = "All";

/**
 * Calculates correct rank order using explicit tie-break rule:
 * 1. Higher Points wins (b.points - a.points).
 * 2. Tie-break 1: Higher Wins wins (b.wins - a.wins).
 * 3. Tie-break 2: Fewer Losses wins (a.losses - b.losses).
 * 4. Tie-break 3: Alphabetical by team name (a.team.localeCompare(b.team)).
 */
function sortAndRankTeams(teamList) {
    if (!Array.isArray(teamList)) return [];

    const sorted = [...teamList].sort((a, b) => {
        if (b.points !== a.points) return b.points - a.points;
        if (b.wins !== a.wins) return b.wins - a.wins;
        if (a.losses !== b.losses) return a.losses - b.losses;
        return a.team.localeCompare(b.team);
    });

    return sorted.map((entry, index) => ({
        ...entry,
        rank: index + 1
    }));
}

// ============================================================
// PODIUM
// ============================================================
function renderPodium(entries) {
    const row = document.getElementById("podiumRow");
    if (!row) return;
    row.innerHTML = "";

    // Edge case: empty data or fewer than 3 teams
    if (!entries || entries.length === 0) {
        row.innerHTML = `<div class="text-center text-muted py-3" style="width:100%;">No podium standings available.</div>`;
        return;
    }

    // Prepare top 3 in podium display order: 2nd place (left), 1st place (center), 3rd place (right)
    const podiumOrder = [];
    if (entries[1]) podiumOrder.push({ entry: entries[1], place: 2, medal: "🥈" });
    if (entries[0]) podiumOrder.push({ entry: entries[0], place: 1, medal: "🥇" });
    if (entries[2]) podiumOrder.push({ entry: entries[2], place: 3, medal: "🥉" });

    podiumOrder.forEach(({ entry, place, medal }) => {
        const slot = document.createElement("div");
        slot.className = `podium-slot place-${place}`;
        slot.innerHTML = `
            <span class="podium-medal" aria-hidden="true">${medal}</span>
            <div class="podium-team-name">${entry.team}</div>
            <div class="podium-points">${entry.points} pts</div>
            <div class="podium-block" aria-label="Place ${place}">${place}</div>`;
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
    if (!tbody) return;
    tbody.innerHTML = "";

    // Edge case: empty data
    if (!entries || entries.length === 0) {
        const tr = document.createElement("tr");
        tr.innerHTML = `<td colspan="5" class="text-center py-4 text-muted">No team rankings found for this category.</td>`;
        tbody.appendChild(tr);
        return;
    }

    entries.forEach(entry => {
        const tr = document.createElement("tr");
        if (entry.rank <= 3) tr.classList.add("top-team");

        // Build rank cell
        const rankTd = document.createElement("td");
        rankTd.setAttribute("data-label", "#");
        rankTd.innerHTML = `<span class="${getRankBadgeClass(entry.rank)}">${entry.rank}</span>`;

        const teamTd = document.createElement("td");
        teamTd.setAttribute("data-label", "Teams");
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
    if (!strip) return;

    if (!entries || entries.length === 0) {
        strip.innerHTML = `
            <div class="lb-stat-card">
                <span class="lb-stat-value">0</span>
                <span class="lb-stat-label">Teams Competing</span>
            </div>
            <div class="lb-stat-card">
                <span class="lb-stat-value">0</span>
                <span class="lb-stat-label">Matches Played</span>
            </div>
            <div class="lb-stat-card">
                <span class="lb-stat-value">0</span>
                <span class="lb-stat-label">Total Points</span>
            </div>
            <div class="lb-stat-card">
                <span class="lb-stat-value">—</span>
                <span class="lb-stat-label">Current Leader</span>
            </div>`;
        return;
    }

    const totalMatches = Math.round(entries.reduce((s, e) => s + (e.wins || 0) + (e.losses || 0), 0) / 2);
    const totalPoints = entries.reduce((s, e) => s + (e.points || 0), 0);
    const topTeam = entries[0] ? entries[0].team : "—";
    const label = game === "All" ? "All Games" : game;

    strip.innerHTML = `
        <div class="lb-stat-card">
            <span class="lb-stat-value">${entries.length}</span>
            <span class="lb-stat-label">Teams Competing</span>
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
            <span class="lb-stat-value" style="font-size:0.95rem;">${topTeam}</span>
            <span class="lb-stat-label">Current Leader</span>
        </div>`;

    // Update page subtitle
    const subtitleEl = document.getElementById("lbPageSubtitle");
    if (subtitleEl) {
        subtitleEl.textContent = `Top performers this season — ${label}.`;
    }

    // Update trophy sidebar top-team name
    const topTeamEl = document.getElementById("lbTopTeamName");
    if (topTeamEl) {
        topTeamEl.textContent = topTeam;
    }
}

// ============================================================
// FILTER & RENDER
// ============================================================
function renderLeaderboard(game) {
    // Validate game key, fallback to "All"
    const validGame = LEADERBOARD_BY_GAME[game] ? game : "All";
    currentGameFilter = validGame;

    // Persist selected filter with try/catch
    try {
        localStorage.setItem(STORAGE_KEY_LB_FILTER, validGame);
    } catch (e) {
        // localStorage might be blocked or full
    }

    const rawData = LEADERBOARD_BY_GAME[validGame] || [];
    // Sort and calculate ranks based on tie-break rule
    const ranked = sortAndRankTeams(rawData);

    renderPodium(ranked);
    renderLeaderboardTable(ranked);
    renderStats(ranked, validGame);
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
    // Check URL param first (e.g., from match-results.html "See [Game] Leaderboard")
    const params = new URLSearchParams(window.location.search);
    const gameParam = params.get("game");

    let initialGame = "All";

    if (gameParam && LEADERBOARD_BY_GAME[gameParam]) {
        initialGame = gameParam;
    } else {
        // Retrieve saved filter from localStorage with try/catch
        try {
            const saved = localStorage.getItem(STORAGE_KEY_LB_FILTER);
            if (saved && LEADERBOARD_BY_GAME[saved]) {
                initialGame = saved;
            }
        } catch (e) {
            initialGame = "All";
        }
    }

    // Set active button style and aria attributes
    document.querySelectorAll(".lb-filter-btn").forEach(btn => {
        const isMatch = btn.dataset.game === initialGame;
        btn.classList.toggle("active", isMatch);
        btn.setAttribute("aria-pressed", String(isMatch));

        btn.addEventListener("click", function () {
            setActiveFilterBtn(this);
            renderLeaderboard(this.dataset.game);
        });
    });

    renderLeaderboard(initialGame);
}

document.addEventListener("DOMContentLoaded", initLeaderboard);
