/* ==========================================================================
   Redline Esports - Match Results JS (I263121 - Fatma Gohar)
   Two-screen navigation:
   View 1: #viewResultsList (Filterable Match Results Table + Trophy Sidebar)
     -> Click "View Details" -> View 2: #viewResultDetails (Full-screen Match Report)
     -> Click "See [Game] Leaderboard" -> leaderboard.html?game=[Game]
     -> Click "Back to Match Results" -> View 1: #viewResultsList
   ========================================================================== */

const GAME_ARTWORK = {
    Valorant: { image: "../images/i263121/game-valorant.jpg", fallback: "../images/matches/valorant-match.jpg" },
    BGMI:     { image: "../images/i263121/game-bgmi.jpg",     fallback: "../images/matches/bgmi-match.jpg" },
    CS2:      { image: "../images/i263121/game-cs2.jpg",      fallback: "../images/matches/cs2-match.jpg" },
    COD:      { image: "../images/i263121/game-cod.jpg",      fallback: "../images/matches/cs2-match.jpg" },
    Fortnite: { image: "../images/i263121/game-fortnite.jpg", fallback: "../images/matches/bgmi-match.jpg" }
};

// All completed match results - official 14 teams, all 5 games
// Dynamically rendered into table rows (Requirement: generated from JS data array)
const MATCH_RESULTS = [
    // Valorant
    { date: "2026-11-22", teamA: "NUCES Raptors",   teamB: "FAST Legends",    game: "Valorant", score: "2-0", winner: "NUCES Raptors",   topPlayer: "Ayan Khan (NUCES Raptors)",     map: "Ascent" },
    { date: "2026-11-21", teamA: "Campus Dragons",  teamB: "Redline Stars",   game: "Valorant", score: "1-2", winner: "Redline Stars",   topPlayer: "Omar Raza (Redline Stars)",     map: "Bind" },
    { date: "2026-11-20", teamA: "FAST Legends",    teamB: "FAST Phoenix",    game: "Valorant", score: "2-1", winner: "FAST Legends",    topPlayer: "Bilal Ahmed (FAST Legends)",    map: "Split" },
    { date: "2026-11-18", teamA: "LUMS Strikers",   teamB: "NUST Titans",     game: "Valorant", score: "2-0", winner: "LUMS Strikers",   topPlayer: "Zara Ahmed (LUMS Strikers)",    map: "Icebox" },
    { date: "2026-11-15", teamA: "NUST Titans",     teamB: "Campus Dragons",  game: "Valorant", score: "0-2", winner: "Campus Dragons",  topPlayer: "Saad Malik (Campus Dragons)",   map: "Haven" },
    // BGMI
    { date: "2026-11-20", teamA: "FAST Legends",    teamB: "NED Cobras",      game: "BGMI",     score: "2-1", winner: "FAST Legends",    topPlayer: "Hamza Tariq (FAST Legends)",    map: "Erangel" },
    { date: "2026-11-17", teamA: "COMSATS Wolves",  teamB: "NUCES Raptors",   game: "BGMI",     score: "1-2", winner: "NUCES Raptors",   topPlayer: "Daniyal Mirza (NUCES Raptors)", map: "Miramar" },
    { date: "2026-11-14", teamA: "NED Cobras",      teamB: "AIR Hawks",       game: "BGMI",     score: "0-2", winner: "AIR Hawks",       topPlayer: "Bilal Nawaz (AIR Hawks)",       map: "Sanhok" },
    { date: "2026-11-11", teamA: "Campus Dragons",  teamB: "UET Blazers",     game: "BGMI",     score: "2-0", winner: "Campus Dragons",  topPlayer: "Fahad Noor (Campus Dragons)",   map: "Livik" },
    // CS2
    { date: "2026-11-19", teamA: "Redline Stars",   teamB: "GIKI Phantoms",   game: "CS2",      score: "16-12", winner: "Redline Stars",  topPlayer: "Zain Ali (Redline Stars)",       map: "Mirage" },
    { date: "2026-11-16", teamA: "COMSATS Wolves",  teamB: "Campus Dragons",  game: "CS2",      score: "10-16", winner: "Campus Dragons", topPlayer: "Taha Siddiqui (Campus Dragons)", map: "Dust2" },
    { date: "2026-11-13", teamA: "UET Blazers",     teamB: "Bahria Knights",  game: "CS2",      score: "14-16", winner: "Bahria Knights", topPlayer: "Arsalan Tariq (Bahria Knights)", map: "Inferno" },
    { date: "2026-11-10", teamA: "GIKI Phantoms",   teamB: "IBA Falcons",     game: "CS2",      score: "16-8",  winner: "GIKI Phantoms",  topPlayer: "Saad Tariq (GIKI Phantoms)",     map: "Nuke" },
    // COD
    { date: "2026-11-18", teamA: "Campus Dragons",  teamB: "Redline Stars",   game: "COD",      score: "3-2", winner: "Campus Dragons",  topPlayer: "Omar Siddiqui (Campus Dragons)", map: "Shipment" },
    { date: "2026-11-15", teamA: "AIR Hawks",       teamB: "NED Cobras",      game: "COD",      score: "3-1", winner: "AIR Hawks",       topPlayer: "Bilal Nawaz (AIR Hawks)",        map: "Rust" },
    { date: "2026-11-12", teamA: "IBA Falcons",     teamB: "Bahria Knights",  game: "COD",      score: "2-3", winner: "Bahria Knights",  topPlayer: "Shahzaib Khan (Bahria Knights)", map: "Dome" },
    { date: "2026-11-09", teamA: "COMSATS Wolves",  teamB: "FAST Phoenix",    game: "COD",      score: "3-0", winner: "COMSATS Wolves",  topPlayer: "Zeeshan Malik (COMSATS Wolves)", map: "Skidrow" },
    // Fortnite
    { date: "2026-11-17", teamA: "LUMS Strikers",   teamB: "IBA Falcons",     game: "Fortnite", score: "1st-3rd", winner: "LUMS Strikers",  topPlayer: "Omar Siddiqui (LUMS Strikers)",  map: "Island" },
    { date: "2026-11-14", teamA: "NUST Titans",     teamB: "COMSATS Wolves",  game: "Fortnite", score: "2nd-5th", winner: "NUST Titans",    topPlayer: "Hassan Raza (NUST Titans)",      map: "Island" },
    { date: "2026-11-11", teamA: "Redline Stars",   teamB: "GIKI Phantoms",   game: "Fortnite", score: "1st-4th", winner: "Redline Stars",  topPlayer: "Omar Raza (Redline Stars)",      map: "Zero Build" },
    { date: "2026-11-08", teamA: "Bahria Knights",  teamB: "FAST Phoenix",    game: "Fortnite", score: "2nd-6th", winner: "Bahria Knights", topPlayer: "Arsalan Tariq (Bahria Knights)", map: "Island" }
];

const VALID_GAMES = ["All", "Valorant", "BGMI", "CS2", "COD", "Fortnite"];
let selectedMatchGame = "All";

// Key for persisting filter state in localStorage
const STORAGE_KEY_MATCH_FILTER = "redline_match_filter";

/**
 * Format ISO date string (YYYY-MM-DD) to friendly format "DD Mon"
 */
function formatResultDate(dateStr) {
    if (!dateStr || typeof dateStr !== "string") return "—";
    const parts = dateStr.split("-");
    if (parts.length !== 3) return dateStr;
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthIndex = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);
    return `${day} ${months[monthIndex] || ""}`;
}

/**
 * CSS modifier class for game tag badges
 */
function getGameTagClass(game) {
    const map = {
        Valorant: "game-tag--valorant",
        BGMI:     "game-tag--bgmi",
        CS2:      "game-tag--cs2",
        COD:      "game-tag--cod",
        Fortnite: "game-tag--fortnite"
    };
    return map[game] || "";
}

/**
 * Switch between Table List view and full Match Details view
 */
function showResultsView(viewId) {
    const listView = document.getElementById("viewResultsList");
    const detailView = document.getElementById("viewResultDetails");
    if (listView) listView.classList.toggle("d-none", viewId !== "viewResultsList");
    if (detailView) detailView.classList.toggle("d-none", viewId !== "viewResultDetails");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

/**
 * Construct semantic HTML row for a match item
 */
function buildResultRow(match) {
    const tr = document.createElement("tr");
    tr.dataset.game = match.game;

    const tdDate = document.createElement("td");
    tdDate.setAttribute("data-label", "Date");
    tdDate.textContent = formatResultDate(match.date);

    const tdTeams = document.createElement("td");
    tdTeams.setAttribute("data-label", "Teams");
    const teamsCell = document.createElement("div");
    teamsCell.className = "teams-cell";
    const vsRow = document.createElement("div");
    vsRow.className = "team-vs-row";

    const spanA = document.createElement("span");
    spanA.textContent = match.teamA;
    const spanVs = document.createElement("span");
    spanVs.className = "vs-pill";
    spanVs.textContent = "VS";
    const spanB = document.createElement("span");
    spanB.textContent = match.teamB;

    vsRow.append(spanA, spanVs, spanB);
    teamsCell.appendChild(vsRow);
    tdTeams.appendChild(teamsCell);

    const tdGame = document.createElement("td");
    tdGame.setAttribute("data-label", "Game");
    const gameTag = document.createElement("span");
    gameTag.className = `game-tag ${getGameTagClass(match.game)}`;
    gameTag.textContent = match.game;
    tdGame.appendChild(gameTag);

    const tdScore = document.createElement("td");
    tdScore.setAttribute("data-label", "Score");
    const scoreBadge = document.createElement("span");
    scoreBadge.className = "score-badge";
    scoreBadge.textContent = match.score;
    tdScore.appendChild(scoreBadge);

    const tdWinner = document.createElement("td");
    tdWinner.setAttribute("data-label", "Winner");
    const winnerSpan = document.createElement("span");
    winnerSpan.className = "winner-name";
    winnerSpan.textContent = match.winner;
    tdWinner.appendChild(winnerSpan);

    const tdAction = document.createElement("td");
    tdAction.setAttribute("data-label", "Action");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-view-details";
    btn.textContent = "View Details";
    btn.setAttribute("aria-label", `View details for ${match.teamA} vs ${match.teamB}`);
    btn.addEventListener("click", function () {
        openMatchDetails(match);
    });
    tdAction.appendChild(btn);

    tr.append(tdDate, tdTeams, tdGame, tdScore, tdWinner, tdAction);
    return tr;
}

/**
 * Filter match results and render table rows
 * Edge cases: Empty results show #noResultsMsg
 */
function renderResults(gameFilter) {
    const tbody = document.getElementById("resultsBody");
    const noMsg = document.getElementById("noResultsMsg");
    if (!tbody) return;

    // Validate filter, default to All
    const activeFilter = VALID_GAMES.includes(gameFilter) ? gameFilter : "All";
    selectedMatchGame = activeFilter;

    // Save active filter with try-catch
    try {
        localStorage.setItem(STORAGE_KEY_MATCH_FILTER, activeFilter);
    } catch (e) {
        // localStorage might be unavailable or disabled
    }

    const filtered = activeFilter === "All"
        ? MATCH_RESULTS
        : MATCH_RESULTS.filter((m) => m.game === activeFilter);

    tbody.innerHTML = "";
    if (filtered.length === 0) {
        if (noMsg) noMsg.classList.remove("d-none");
        return;
    }
    if (noMsg) noMsg.classList.add("d-none");
    filtered.forEach((m) => tbody.appendChild(buildResultRow(m)));
}

/**
 * Update UI state of filter buttons
 */
function setActiveFilter(clickedBtn) {
    document.querySelectorAll(".filter-btn").forEach((btn) => {
        const active = btn === clickedBtn;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", String(active));
    });
}

/**
 * Populate View 2 (Match Details) screen
 */
function openMatchDetails(match) {
    selectedMatchGame = match.game || "All";
    const art = GAME_ARTWORK[match.game] || GAME_ARTWORK.Valorant;

    const imgEl = document.getElementById("detailGameImg");
    if (imgEl) {
        imgEl.src = art.image;
        imgEl.alt = `${match.game} Match Artwork`;
        imgEl.onerror = function () {
            this.onerror = null;
            this.src = art.fallback;
        };
    }

    const setTxt = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
    };

    setTxt("detailGameBadge", match.game);
    setTxt("detailTeamA", match.teamA);
    setTxt("detailTeamB", match.teamB);
    setTxt("detailScore", match.score);
    setTxt("detailDate", `${formatResultDate(match.date)} 2026`);
    setTxt("detailMap", match.map || "Standard");
    setTxt("detailWinner", match.winner);
    setTxt("detailTopPlayer", match.topPlayer || "N/A");

    const seeLbBtn = document.getElementById("seeLbBtn");
    if (seeLbBtn) {
        seeLbBtn.textContent = `See ${match.game} Leaderboard`;
    }

    showResultsView("viewResultDetails");
}

/**
 * Initialize match results page
 */
function initMatchResults() {
    // Determine initial filter: retrieve from localStorage with try/catch, fallback to "All"
    let initialFilter = "All";
    try {
        const saved = localStorage.getItem(STORAGE_KEY_MATCH_FILTER);
        if (saved && VALID_GAMES.includes(saved)) {
            initialFilter = saved;
        }
    } catch (e) {
        initialFilter = "All";
    }

    // Bind filter buttons
    document.querySelectorAll(".filter-bar .filter-btn").forEach((btn) => {
        if (btn.dataset.game === initialFilter) {
            btn.classList.add("active");
            btn.setAttribute("aria-pressed", "true");
        } else {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        }

        btn.addEventListener("click", function () {
            setActiveFilter(this);
            renderResults(this.dataset.game);
        });
    });

    // Back button in View 2
    const btnBack = document.getElementById("btnBackToResults");
    if (btnBack) {
        btnBack.addEventListener("click", function () {
            showResultsView("viewResultsList");
        });
    }

    // Navigate to Leaderboard passing active game as query parameter
    const seeLbBtn = document.getElementById("seeLbBtn");
    if (seeLbBtn) {
        seeLbBtn.addEventListener("click", function () {
            window.location.href = `leaderboard.html?game=${encodeURIComponent(selectedMatchGame)}`;
        });
    }

    renderResults(initialFilter);

    // Update Trophy sidebar top team dynamically from GENERAL_LEADERBOARD or MATCH_RESULTS
    const topTeamEl = document.getElementById("topTeamName");
    if (topTeamEl) {
        if (typeof GENERAL_LEADERBOARD !== "undefined" && GENERAL_LEADERBOARD.length > 0) {
            topTeamEl.textContent = GENERAL_LEADERBOARD[0].team;
        } else if (MATCH_RESULTS.length > 0) {
            topTeamEl.textContent = MATCH_RESULTS[0].winner;
        }
    }
}

document.addEventListener("DOMContentLoaded", initMatchResults);
