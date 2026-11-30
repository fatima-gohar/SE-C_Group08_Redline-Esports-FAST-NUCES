/* ==========================================================================
   Redline Esports - Game Categories JS (I263121 - Fatma Gohar)
   Vertical Prototype 4-State Navigation Flow:
   State 1: #viewCategories (Game Categories)
     -> Click "View Game" -> State 2: #viewHub ([Game] Hub: Matches, Teams, Rankings)
     -> Click "View Details" -> State 3: #viewMatchDetails (Match Details)
     -> Click "See [Game] Leaderboard" -> State 4: #viewGameLeaderboard ([Game] Leaderboard)
     -> Click "Back to Matches" -> State 2: #viewHub (Matches tab)
   ========================================================================== */

const GAMES_EXTENDED = [
    {
        id: "Valorant",
        name: "Valorant",
        description: "Tactical 5v5 Shooter — agents, abilities and precise gunplay.",
        image: "../images/game-valorant.jpg",
        fallbackImage: "../images/matches/valorant-match.jpg",
        matches: [
            { teamA: "NUCES Raptors",  teamB: "FAST Legends",   date: "22 Nov 2026", score: "2-0", winner: "NUCES Raptors",  topPlayer: "Ayan Khan (NUCES Raptors)",   map: "Ascent" },
            { teamA: "Campus Dragons", teamB: "Redline Stars",  date: "21 Nov 2026", score: "1-2", winner: "Redline Stars",  topPlayer: "Omar Raza (Redline Stars)",   map: "Bind" },
            { teamA: "FAST Legends",   teamB: "FAST Phoenix",   date: "20 Nov 2026", score: "2-1", winner: "FAST Legends",   topPlayer: "Bilal Ahmed (FAST Legends)",  map: "Split" },
            { teamA: "LUMS Strikers",  teamB: "NUST Titans",    date: "18 Nov 2026", score: "2-0", winner: "LUMS Strikers",  topPlayer: "Zara Ahmed (LUMS Strikers)",  map: "Icebox" },
            { teamA: "NUST Titans",    teamB: "Campus Dragons", date: "15 Nov 2026", score: "0-2", winner: "Campus Dragons", topPlayer: "Saad Malik (Campus Dragons)", map: "Haven" }
        ]
    },
    {
        id: "BGMI",
        name: "BGMI",
        description: "Battle Royale Squads — survive and outlast 99 other players.",
        image: "../images/game-bgmi.jpg",
        fallbackImage: "../images/matches/bgmi-match.jpg",
        matches: [
            { teamA: "FAST Legends",   teamB: "Campus Dragons", date: "20 Nov 2026", score: "2-1", winner: "FAST Legends",   topPlayer: "Hamza Tariq (FAST Legends)",    map: "Erangel" },
            { teamA: "COMSATS Wolves", teamB: "NUCES Raptors",  date: "17 Nov 2026", score: "1-2", winner: "NUCES Raptors",  topPlayer: "Daniyal Mirza (NUCES Raptors)", map: "Miramar" },
            { teamA: "NED Cobras",     teamB: "AIR Hawks",      date: "14 Nov 2026", score: "0-2", winner: "AIR Hawks",      topPlayer: "Bilal Nawaz (AIR Hawks)",       map: "Sanhok" },
            { teamA: "Campus Dragons", teamB: "UET Blazers",    date: "11 Nov 2026", score: "2-0", winner: "Campus Dragons", topPlayer: "Fahad Noor (Campus Dragons)",   map: "Livik" }
        ]
    },
    {
        id: "CS2",
        name: "CS2",
        description: "Classic Bomb Defusal — Counter-Terrorist vs Terrorist in tactical rounds.",
        image: "../images/game-cs2.jpg",
        fallbackImage: "../images/matches/cs2-match.jpg",
        matches: [
            { teamA: "Redline Stars",  teamB: "GIKI Phantoms",  date: "19 Nov 2026", score: "16-12", winner: "Redline Stars",  topPlayer: "Zain Ali (Redline Stars)",       map: "Mirage" },
            { teamA: "COMSATS Wolves", teamB: "Campus Dragons", date: "16 Nov 2026", score: "10-16", winner: "Campus Dragons", topPlayer: "Taha Siddiqui (Campus Dragons)", map: "Dust2" },
            { teamA: "UET Blazers",    teamB: "Bahria Knights", date: "13 Nov 2026", score: "14-16", winner: "Bahria Knights", topPlayer: "Arsalan Tariq (Bahria Knights)", map: "Inferno" },
            { teamA: "GIKI Phantoms",  teamB: "IBA Falcons",    date: "10 Nov 2026", score: "16-8",  winner: "GIKI Phantoms",  topPlayer: "Saad Tariq (GIKI Phantoms)",     map: "Nuke" }
        ]
    },
    {
        id: "COD",
        name: "Call of Duty",
        description: "Tactical Arena Shooter — fast-paced, team-based combat excellence.",
        image: "../images/game-cod.jpg",
        fallbackImage: "../images/matches/cs2-match.jpg",
        matches: [
            { teamA: "Campus Dragons", teamB: "Redline Stars",  date: "18 Nov 2026", score: "3-2", winner: "Campus Dragons", topPlayer: "Omar Siddiqui (Campus Dragons)", map: "Shipment" },
            { teamA: "AIR Hawks",      teamB: "NED Cobras",     date: "15 Nov 2026", score: "3-1", winner: "AIR Hawks",      topPlayer: "Bilal Nawaz (AIR Hawks)",        map: "Rust" },
            { teamA: "IBA Falcons",    teamB: "Bahria Knights", date: "12 Nov 2026", score: "2-3", winner: "Bahria Knights", topPlayer: "Shahzaib Khan (Bahria Knights)", map: "Dome" },
            { teamA: "COMSATS Wolves", teamB: "FAST Phoenix",   date: "09 Nov 2026", score: "3-0", winner: "COMSATS Wolves", topPlayer: "Zeeshan Malik (COMSATS Wolves)", map: "Skidrow" }
        ]
    },
    {
        id: "Fortnite",
        name: "Fortnite",
        description: "Battle Royale Building — build, battle and be the last squad standing.",
        image: "../images/game-fortnite.jpg",
        fallbackImage: "../images/matches/bgmi-match.jpg",
        matches: [
            { teamA: "LUMS Strikers",  teamB: "IBA Falcons",    date: "17 Nov 2026", score: "1st-3rd", winner: "LUMS Strikers",  topPlayer: "Omar Siddiqui (LUMS Strikers)",  map: "Island" },
            { teamA: "NUST Titans",    teamB: "COMSATS Wolves", date: "14 Nov 2026", score: "2nd-5th", winner: "NUST Titans",    topPlayer: "Hassan Raza (NUST Titans)",      map: "Island" },
            { teamA: "Redline Stars",  teamB: "GIKI Phantoms",  date: "11 Nov 2026", score: "1st-4th", winner: "Redline Stars",  topPlayer: "Omar Raza (Redline Stars)",      map: "Zero Build" },
            { teamA: "Bahria Knights", teamB: "FAST Phoenix",   date: "08 Nov 2026", score: "2nd-6th", winner: "Bahria Knights", topPlayer: "Arsalan Tariq (Bahria Knights)", map: "Island" }
        ]
    }
];

const SCREEN_IDS = ["viewCategories", "viewHub", "viewMatchDetails", "viewGameLeaderboard"];
let currentGame = null;
let currentMatch = null;

/**
 * Show one of the 4 vertical prototype screens and hide the others.
 * @param {string} activeId
 */
function showScreen(activeId) {
    SCREEN_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
            el.classList.toggle("d-none", id !== activeId);
        }
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
}

/**
 * Resolve a game object by id or name (case-insensitive).
 * @param {string} gameKey
 * @returns {object}
 */
function findGame(gameKey) {
    if (!gameKey) return GAMES_EXTENDED[0];
    const normalized = gameKey.trim().toLowerCase();
    return (
        GAMES_EXTENDED.find(
            (g) => g.id.toLowerCase() === normalized || g.name.toLowerCase() === normalized
        ) || GAMES_EXTENDED[0]
    );
}

/**
 * Get rankings array for a game from shared GAME_CATEGORIES data.
 * @param {string} gameId
 * @returns {Array<object>}
 */
function getGameRankings(gameId) {
    if (typeof GAME_CATEGORIES === "undefined") return [];
    const cat = GAME_CATEGORIES.find((c) => c.id.toLowerCase() === gameId.toLowerCase());
    return cat ? cat.rankings : [];
}

/**
 * Get teams array for a game from shared GAME_CATEGORIES data.
 * @param {string} gameId
 * @returns {Array<object>}
 */
function getGameTeams(gameId) {
    if (typeof GAME_CATEGORIES === "undefined") return [];
    const cat = GAME_CATEGORIES.find((c) => c.id.toLowerCase() === gameId.toLowerCase());
    return cat ? cat.teams : [];
}

// ============================================================
// STATE 1: GAME CATEGORIES
// ============================================================

function buildGameCard(game) {
    const card = document.createElement("article");
    card.className = "game-card";
    card.dataset.gameid = game.id;

    const media = document.createElement("div");
    media.className = "game-card-media";

    const img = document.createElement("img");
    img.className = "game-card-img";
    img.src = game.image;
    img.alt = `${game.name} artwork`;
    img.loading = "lazy";
    img.onerror = function () {
        this.onerror = null;
        this.src = game.fallbackImage;
    };
    media.appendChild(img);

    const body = document.createElement("div");
    body.className = "game-card-body";

    const textWrap = document.createElement("div");
    textWrap.className = "game-card-text";

    const title = document.createElement("h2");
    title.className = "game-card-name";
    title.textContent = game.name;

    const desc = document.createElement("p");
    desc.className = "game-card-desc";
    desc.textContent = game.description;

    textWrap.append(title, desc);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-view-game";
    btn.textContent = "View Game";
    btn.setAttribute("aria-label", `View ${game.name} hub`);
    btn.addEventListener("click", function (e) {
        e.stopPropagation();
        openHub(game.id);
    });

    body.append(textWrap, btn);
    card.append(media, body);

    card.addEventListener("click", function () {
        openHub(game.id);
    });

    return card;
}

function renderGameCards(filter) {
    const grid = document.getElementById("gamesGrid");
    const noMsg = document.getElementById("gcNoResults");
    const q = (filter || "").trim().toLowerCase();

    const filtered = q
        ? GAMES_EXTENDED.filter(
              (g) =>
                  g.name.toLowerCase().includes(q) ||
                  g.id.toLowerCase().includes(q) ||
                  g.description.toLowerCase().includes(q)
          )
        : GAMES_EXTENDED;

    grid.innerHTML = "";
    if (filtered.length === 0) {
        noMsg.classList.remove("d-none");
    } else {
        noMsg.classList.add("d-none");
        filtered.forEach((g) => grid.appendChild(buildGameCard(g)));
    }
}

// ============================================================
// STATE 2: [GAME] HUB
// ============================================================

function openHub(gameKey, initialTab) {
    currentGame = findGame(gameKey);

    document.getElementById("hubTitle").textContent = `${currentGame.name} Hub`;

    const hubImg = document.getElementById("hubGameImg");
    hubImg.src = currentGame.image;
    hubImg.alt = `${currentGame.name} Banner`;
    hubImg.onerror = function () {
        this.onerror = null;
        this.src = currentGame.fallbackImage;
    };

    switchHubTab(initialTab || "panelMatches");
    renderHubMatches();
    renderHubTeams();
    renderHubRankings();

    showScreen("viewHub");
}

function switchHubTab(panelId) {
    document.querySelectorAll(".hub-tab").forEach((tab) => {
        const active = tab.dataset.panel === panelId;
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".hub-panel").forEach((panel) => {
        panel.classList.toggle("active", panel.id === panelId);
    });
}

function renderHubMatches() {
    const list = document.getElementById("hubMatchesList");
    list.innerHTML = "";
    if (!currentGame) return;

    currentGame.matches.forEach((match) => {
        const row = document.createElement("article");
        row.className = "hub-match-row";

        const teamsWrap = document.createElement("div");
        teamsWrap.className = "hub-match-teams";

        const teamAEl = document.createElement("span");
        teamAEl.className = "hub-team-name";
        teamAEl.textContent = match.teamA;

        const vsEl = document.createElement("span");
        vsEl.className = "hub-vs";
        vsEl.textContent = "VS";

        const teamBEl = document.createElement("span");
        teamBEl.className = "hub-team-name";
        teamBEl.textContent = match.teamB;

        teamsWrap.append(teamAEl, vsEl, teamBEl);

        const metaWrap = document.createElement("div");
        metaWrap.className = "hub-match-meta";

        const scoreEl = document.createElement("span");
        scoreEl.className = "hub-match-score";
        scoreEl.textContent = match.score;

        const dateEl = document.createElement("span");
        dateEl.className = "hub-match-date";
        dateEl.textContent = match.date;

        metaWrap.append(scoreEl, dateEl);

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn-hub-details";
        btn.textContent = "View Details";
        btn.addEventListener("click", function () {
            openMatchDetails(match);
        });

        row.append(teamsWrap, metaWrap, btn);
        list.appendChild(row);
    });
}

function renderHubTeams() {
    const grid = document.getElementById("hubTeamsGrid");
    grid.innerHTML = "";
    if (!currentGame) return;

    const teams = getGameTeams(currentGame.id);
    if (teams.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-msg";
        empty.textContent = "No teams data available for this game.";
        grid.appendChild(empty);
        return;
    }

    teams.forEach((team) => {
        const card = document.createElement("article");
        card.className = "hub-team-card";

        const nameEl = document.createElement("h3");
        nameEl.className = "hub-team-card-name";
        nameEl.textContent = team.name;

        const capEl = document.createElement("p");
        capEl.className = "hub-team-captain";
        capEl.textContent = `Captain: ${team.captain}`;

        const recEl = document.createElement("span");
        recEl.className = "hub-team-record";
        recEl.textContent = team.record;

        card.append(nameEl, capEl, recEl);
        grid.appendChild(card);
    });
}

/**
 * Build a reusable Rankings Table + Trophy Card layout for Hub Rankings & State 4 Leaderboard.
 * @param {string} gameName
 * @param {Array<object>} rankings
 * @param {string} trophyHeading
 * @returns {DocumentFragment}
 */
function buildRankingsContent(gameName, rankings, trophyHeading) {
    const frag = document.createDocumentFragment();

    const tableCard = document.createElement("div");
    tableCard.className = "hub-table-card";

    const table = document.createElement("table");
    table.className = "hub-table";

    const thead = document.createElement("thead");
    const headRow = document.createElement("tr");
    ["#", "Teams", "Wins", "Losses", "Points"].forEach((label) => {
        const th = document.createElement("th");
        th.scope = "col";
        th.textContent = label;
        headRow.appendChild(th);
    });
    thead.appendChild(headRow);

    const tbody = document.createElement("tbody");
    rankings.forEach((r) => {
        const tr = document.createElement("tr");

        const tdRank = document.createElement("td");
        tdRank.setAttribute("data-label", "#");
        const badge = document.createElement("span");
        badge.className = r.rank === 1 ? "rank-badge rank-top" : "rank-badge";
        badge.textContent = r.rank;
        tdRank.appendChild(badge);

        const tdTeam = document.createElement("td");
        tdTeam.className = "team-name-cell";
        tdTeam.setAttribute("data-label", "Teams");
        tdTeam.textContent = r.team;

        const tdWins = document.createElement("td");
        tdWins.setAttribute("data-label", "Wins");
        tdWins.textContent = r.wins;

        const tdLosses = document.createElement("td");
        tdLosses.setAttribute("data-label", "Losses");
        tdLosses.textContent = r.losses;

        const tdPts = document.createElement("td");
        tdPts.className = "points-cell";
        tdPts.setAttribute("data-label", "Points");
        tdPts.textContent = r.points;

        tr.append(tdRank, tdTeam, tdWins, tdLosses, tdPts);
        tbody.appendChild(tr);
    });

    table.append(thead, tbody);
    tableCard.appendChild(table);

    const trophy = document.createElement("aside");
    trophy.className = "hub-trophy-panel";
    trophy.setAttribute("aria-label", `${gameName} Trophy`);

    const img = document.createElement("img");
    img.src = "../images/i263121/trophy.jpg";
    img.alt = "Redline Esports Championship Trophy";

    const lbl = document.createElement("span");
    lbl.className = "hub-trophy-label";
    lbl.textContent = trophyHeading;

    const head = document.createElement("span");
    head.className = "hub-trophy-heading";
    head.textContent = rankings.length > 0 ? `#1 ${rankings[0].team}` : gameName;

    trophy.append(img, lbl, head);
    frag.append(tableCard, trophy);
    return frag;
}

function renderHubRankings() {
    const layout = document.getElementById("hubRankingsLayout");
    layout.innerHTML = "";
    if (!currentGame) return;

    const rankings = getGameRankings(currentGame.id);
    layout.appendChild(buildRankingsContent(currentGame.name, rankings, `${currentGame.name} Trophy`));
}

// ============================================================
// STATE 3: MATCH DETAILS (Full Screen)
// ============================================================

function openMatchDetails(match) {
    if (!currentGame) return;
    currentMatch = match;

    const detailImg = document.getElementById("detailGameImg");
    detailImg.src = currentGame.image;
    detailImg.alt = `${currentGame.name} Match Artwork`;
    detailImg.onerror = function () {
        this.onerror = null;
        this.src = currentGame.fallbackImage;
    };

    document.getElementById("detailGameBadge").textContent = currentGame.name;
    document.getElementById("detailTeamA").textContent = match.teamA;
    document.getElementById("detailTeamB").textContent = match.teamB;
    document.getElementById("detailScore").textContent = match.score;
    document.getElementById("detailDate").textContent = match.date;
    document.getElementById("detailMap").textContent = match.map;
    document.getElementById("detailWinner").textContent = match.winner;
    document.getElementById("detailTopPlayer").textContent = match.topPlayer;

    const lbBtn = document.getElementById("btnSeeGameLeaderboard");
    lbBtn.textContent = `See ${currentGame.name} Leaderboard`;

    showScreen("viewMatchDetails");
}

// ============================================================
// STATE 4: [GAME] LEADERBOARD (Full Screen)
// ============================================================

function openGameLeaderboard() {
    if (!currentGame) return;

    document.getElementById("gameLbTitle").textContent = `${currentGame.name} Leaderboard`;
    document.getElementById("gameLbSubtitle").textContent = `Top teams in ${currentGame.name}.`;

    const layout = document.getElementById("gameLbLayout");
    layout.innerHTML = "";
    const rankings = getGameRankings(currentGame.id);
    layout.appendChild(buildRankingsContent(currentGame.name, rankings, "Top Team Trophy"));

    showScreen("viewGameLeaderboard");
}

// ============================================================
// INIT
// ============================================================

function initGameCategories() {
    renderGameCards("");

    const searchInput = document.getElementById("gcSearch");
    if (searchInput) {
        searchInput.addEventListener("input", function () {
            renderGameCards(this.value);
        });
    }

    // State 2 -> State 1
    document.getElementById("btnBackToCategories").addEventListener("click", function () {
        currentGame = null;
        showScreen("viewCategories");
    });

    // State 2 Tabs
    document.querySelectorAll(".hub-tab").forEach((tab) => {
        tab.addEventListener("click", function () {
            switchHubTab(this.dataset.panel);
        });
    });

    // State 3 -> State 2 (Matches)
    document.getElementById("btnDetailsBackToMatches").addEventListener("click", function () {
        switchHubTab("panelMatches");
        showScreen("viewHub");
    });

    // State 3 -> State 4
    document.getElementById("btnSeeGameLeaderboard").addEventListener("click", openGameLeaderboard);

    // State 4 -> State 2 (Matches)
    document.getElementById("btnLbBackToMatches").addEventListener("click", function () {
        switchHubTab("panelMatches");
        showScreen("viewHub");
    });

    // Deep link support (?game=Valorant)
    const params = new URLSearchParams(window.location.search);
    const gameParam = params.get("game");
    if (gameParam) {
        openHub(gameParam);
    } else {
        showScreen("viewCategories");
    }
}

document.addEventListener("DOMContentLoaded", initGameCategories);
