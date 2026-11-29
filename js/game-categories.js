/* ==========================================================================
   Redline Esports - Game Categories & Inline Game Hub (e.g. Valorant Hub)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const categoriesView = document.getElementById("categoriesView");
  const hubView = document.getElementById("hubView");
  const backToCategoriesBtn = document.getElementById("backToCategoriesBtn");

  const categoryGrid = document.getElementById("categoryGrid");
  const searchInput = document.getElementById("gameSearchInput");
  const emptySearchState = document.getElementById("emptySearchState");

  const hubTitle = document.getElementById("hubTitle");
  const hubSubtitle = document.getElementById("hubSubtitle");
  const hubLeaderboardLink = document.getElementById("hubLeaderboardLink");
  const hubRankingsTabLink = document.getElementById("hubRankingsTabLink");
  const tabs = document.querySelectorAll(".hub-tab[data-tab]");
  const panels = {
    matches: document.getElementById("tabMatches"),
    teams: document.getElementById("tabTeams"),
  };

  function showTab(tabId) {
    tabs.forEach((tab) => {
      const isActive = tab.dataset.tab === tabId;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });
    Object.entries(panels).forEach(([id, panel]) => {
      if (panel) panel.hidden = id !== tabId;
    });
  }

  function renderHubMatches(category) {
    const tbody = document.getElementById("hubMatchesBody");
    if (!tbody) return;

    const gameMatches = (typeof MATCHES !== "undefined" ? MATCHES : []).filter(
      (m) => m.game === category.id
    );

    if (gameMatches.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="padding:1.5rem;text-align:center;color:var(--text-muted)">No matches found for ${category.name}.</td></tr>`;
      return;
    }

    tbody.replaceChildren(
      ...gameMatches.map((match) => {
        const tr = document.createElement("tr");

        const dateTd = document.createElement("td");
        dateTd.setAttribute("data-label", "Date");
        dateTd.className = "date-cell";
        dateTd.textContent = match.date;

        const teamsTd = document.createElement("td");
        teamsTd.setAttribute("data-label", "Teams");
        teamsTd.innerHTML = `<span class="team-line">${match.teamA}</span><span class="vs-line">vs</span><span class="team-line">${match.teamB}</span>`;

        const scoreTd = document.createElement("td");
        scoreTd.setAttribute("data-label", "Score");
        scoreTd.className = "score-cell";
        scoreTd.textContent = match.score;

        const winnerTd = document.createElement("td");
        winnerTd.setAttribute("data-label", "Winner");
        winnerTd.className = "winner-cell";
        winnerTd.textContent = match.winner;

        const actionTd = document.createElement("td");
        actionTd.setAttribute("data-label", "Action");
        const btn = document.createElement("a");
        btn.href = `match-results.html?match=${match.id}&from=game-categories`;
        btn.className = "btn-row-action";
        btn.textContent = "View Details";
        actionTd.appendChild(btn);

        tr.append(dateTd, teamsTd, scoreTd, winnerTd, actionTd);
        return tr;
      })
    );
  }

  function renderHubTeams(category) {
    const tbody = document.getElementById("hubTeamsBody");
    if (!tbody) return;

    tbody.replaceChildren(
      ...category.teams.map((team) => {
        const tr = document.createElement("tr");

        const nameTd = document.createElement("td");
        nameTd.setAttribute("data-label", "Team");
        nameTd.className = "team-name-cell";
        nameTd.textContent = team.name;

        const captainTd = document.createElement("td");
        captainTd.setAttribute("data-label", "Captain");
        captainTd.textContent = team.captain;

        const recordTd = document.createElement("td");
        recordTd.setAttribute("data-label", "Record");
        recordTd.textContent = team.record;

        tr.append(nameTd, captainTd, recordTd);
        return tr;
      })
    );
  }

  function renderHubRankings(category) {
    const contentEl = document.getElementById("hubRankingsContent");
    if (!contentEl) return;
    contentEl.replaceChildren(buildRankingsLayout(category.rankings));
  }

  function openGameHub(categoryId, updateHistory = true) {
    const category = getGameCategory(categoryId);

    document.title = `${category.name} Hub | Redline Esports`;
    if (hubTitle) {
      hubTitle.innerHTML = `${category.name} <span>Hub</span>`;
    }
    if (hubSubtitle) {
      hubSubtitle.textContent = `Matches, teams and rankings for ${category.name}.`;
    }
    if (hubLeaderboardLink) {
      hubLeaderboardLink.href = `leaderboard.html?game=${encodeURIComponent(category.id)}`;
    }
    if (hubRankingsTabLink) {
      hubRankingsTabLink.href = `leaderboard.html?game=${encodeURIComponent(category.id)}`;
    }

    renderHubMatches(category);
    renderHubTeams(category);
    showTab("matches");

    categoriesView.hidden = true;
    hubView.hidden = false;

    if (updateHistory) {
      const url = new URL(window.location.href);
      url.searchParams.set("game", category.id);
      window.history.replaceState({}, "", url);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showCategories() {
    document.title = "Game Categories | Redline Esports";
    hubView.hidden = true;
    categoriesView.hidden = false;

    const url = new URL(window.location.href);
    url.searchParams.delete("game");
    window.history.replaceState({}, "", url);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderCategoryCards(filterText = "") {
    const query = filterText.trim().toLowerCase();
    const filtered = GAME_CATEGORIES.filter((category) => {
      if (!query) return true;
      return (
        category.name.toLowerCase().includes(query) ||
        category.description.toLowerCase().includes(query)
      );
    });

    const cards = filtered.map((category) => {
      const card = document.createElement("article");
      card.className = "category-card";

      const thumb = document.createElement("div");
      thumb.className = "category-thumb";

      const img = document.createElement("img");
      img.src = category.image;
      img.alt = `${category.name} Esports`;
      thumb.appendChild(img);

      const body = document.createElement("div");
      body.className = "category-body";

      const title = document.createElement("h2");
      title.className = "category-title";
      title.textContent = category.name;

      const desc = document.createElement("p");
      desc.className = "category-desc";
      desc.textContent = category.description;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-view-game";
      btn.textContent = "View Game";
      btn.addEventListener("click", () => openGameHub(category.id));

      body.append(title, desc, btn);
      card.append(thumb, body);
      return card;
    });

    categoryGrid.replaceChildren(...cards);
    emptySearchState.hidden = filtered.length > 0;
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => showTab(tab.dataset.tab));
  });

  if (backToCategoriesBtn) {
    backToCategoriesBtn.addEventListener("click", showCategories);
  }

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      renderCategoryCards(event.target.value);
    });
  }

  renderCategoryCards();

  const params = new URLSearchParams(window.location.search);
  const gameParam = params.get("game");
  if (gameParam) {
    openGameHub(gameParam, false);
  }
});
