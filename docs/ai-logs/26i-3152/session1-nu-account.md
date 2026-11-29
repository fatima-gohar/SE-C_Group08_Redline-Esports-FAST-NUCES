# AI Session Log — Roll No: 26I-3152
**Project:** Redline Esports | FAST NUCES  
**Branch:** `i263152`  
**Session Date:** 2026-11-28  
**Session Number:** 2  
**Pages Owned:** 10 (University Rankings), 11 (Hall of Fame), 12 (Gaming News)

---

## Session Overview

This session continued from Session 1 (where all three pages were initially built). The main work in this session was updating the visual design of all three pages to match the reference screenshots provided by the student.

---

## Work Done This Session

### Phase 1 — Design Reference Uploaded

The student uploaded 5 reference screenshots showing the target interface design for the Redline Esports portal. The key design specs extracted from these screenshots:

| Element | Spec |
|---------|------|
| Background | Near-black `#08090e` with red radial gradient glow at top |
| Font (headings) | `Montserrat` weight 700/800/900 |
| Font (body) | `Inter` weight 400/500/600/700 |
| Primary accent | `#e11d38` (deep red) |
| Navbar | Dark semi-transparent, logo left, nav links uppercase small, active = red text |
| Navbar button | "JOIN REDLINE" red pill + hamburger `≡` icon button at right |
| Cards | Dark `#0f111a` background, subtle gray border (`rgba(255,255,255,0.08)`) |
| Filter pills | Pill-shaped, red fill when active |
| Footer | `© 2026 Redline Esports | FAST NUCES`, social icons right (Instagram, YouTube, Discord, X) |
| Eyebrow | Short red horizontal line + small red uppercase label above each page title |
| Page title style | `WORD <RED-WORD>` — first word white, second word red |

---

### Phase 2 — All 3 CSS Files Rewritten (Session 2 start)

**Files modified:**
- `css/university-rankings.css` (588 lines)
- `css/hall-of-fame.css`
- `css/gaming-news.css`

**Changes made:**

#### Design System Variables (`:root`)
```css
--rl-bg-main: #08090e;
--rl-bg-card: #0f111a;
--rl-red: #e11d38;
--rl-font-heading: "Montserrat", system-ui, sans-serif;
--rl-font-body: "Inter", system-ui, sans-serif;
```

#### Navbar (`.rl-navbar`)
- Background: `rgba(8, 9, 14, 0.96)` with `backdrop-filter: blur(10px)`
- Border-bottom: `1px solid rgba(255,255,255,0.07)` (very subtle)
- Nav links: uppercase, small weight, red on `.active`

#### Logo Badge (`.rl-logo-badge`)
- 36×36px red square with rounded corners
- Italic bold white "R" in Montserrat 900 weight
- Red box-shadow glow

#### JOIN REDLINE Button (`.btn-redline`)
- Background `#e11d38`, uppercase Montserrat 800
- Glow `box-shadow: 0 4px 14px rgba(225,29,56,0.32)`

#### Hamburger Menu Button (`.rl-menu-btn`)
- 38×38px dark pill with white border
- Custom SVG lines icon (not Bootstrap default toggler)

#### Cards (`.rl-card`)
- Background `#0f111a`, border `rgba(255,255,255,0.08)`, border-radius 14px
- Shadow `0 12px 30px rgba(0,0,0,0.45)`

#### Eyebrow + Title
- `.rl-eyebrow`: small red uppercase Montserrat text
- `.rl-eyebrow-row`: red line (24×2px) + eyebrow text side-by-side
- `.rl-page-title`: clamp(2rem, 4.2vw, 3rem), weight 900, uppercase
- `.rl-page-title span`: red color for second word

#### Filter Pills (`.game-filter-btn` / `.news-cat-btn` / `.hof-tab-btn`)
- Pill-shaped (border-radius 999px)
- Default: dark background, subtle border
- Active: red fill with red box-shadow glow

#### Rankings Table (`.rankings-table`)
- Header row: dark `#131622`
- Rank #1: red rank number
- Gold/silver/bronze badges for top 3
- Row hover: subtle red-tinted background

#### Campus Image Frame (`.campus-image-frame`)
- Rounded image, aspect-ratio 4/3
- Dark caption bar below with red eyebrow + title

#### Hall of Fame Extras
- Gold variables: `--rl-gold: #ffd700`, gold glow, gold border
- Crown badge (`.crown-badge`): gold pill above avatar
- Legend card hover: gold border glow

#### Footer (`.rl-footer`)
- Background `#07080d`, border-top subtle
- Social icon buttons: 34×34px dark squares, hover = red border

#### Subnav Strip (`.rl-subnav` / `.rl-subnav-link`)
- Cross-page navigation bar between header and main
- Pill-shaped links, red fill on active/hover
- Added back to all 3 CSS files after being accidentally removed in CSS rewrite

---

### Phase 3 — All 3 HTML Files Updated (end of session)

**Files modified:**
- `pages/university-rankings.html`
- `pages/hall-of-fame.html`
- `pages/gaming-news.html`

**Changes made:**

#### 1. Google Fonts Link (line 10 in all 3 files)
```
OLD:  Orbitron:wght@600;700;800 + Rajdhani:wght@500;600;700
NEW:  Montserrat:wght@700;800;900 + Inter:wght@400;500;600;700
```

#### 2. Navbar Button — Login → JOIN REDLINE
```
OLD:  <a href="login.html" class="btn btn-redline ...">Login</a>
NEW:  <a href="login.html" class="btn btn-redline ...">JOIN REDLINE</a>
```

#### 3. Mobile Layout — JOIN REDLINE + Hamburger side by side
On mobile (`d-lg-none`): JOIN REDLINE pill + custom ≡ SVG icon button  
On desktop (`d-lg-flex`): JOIN REDLINE + ≡ icon always visible at right of navbar

---

## Files Created/Modified Summary

| File | Action | Notes |
|------|--------|-------|
| `css/university-rankings.css` | Rewritten | New design system, subnav styles appended |
| `css/hall-of-fame.css` | Rewritten | Same design + gold crown variables |
| `css/gaming-news.css` | Rewritten | Same design + news-specific styles |
| `pages/university-rankings.html` | Updated | Fonts, JOIN REDLINE, hamburger icon |
| `pages/hall-of-fame.html` | Updated | Fonts, JOIN REDLINE, hamburger icon |
| `pages/gaming-news.html` | Updated | Fonts, JOIN REDLINE, hamburger icon |
| `docs/rankings-data-format.md` | Existing | Unchanged, already complete |
| `js/university-rankings.js` | Existing | Unchanged, already complete (1063 lines) |
| `js/hall-of-fame.js` | Existing | Unchanged, already complete (946 lines) |
| `js/gaming-news.js` | Existing | Unchanged, already complete (860 lines) |

---

## Images Required (Placeholders in Code — Add These Files)

All images have SVG `onerror` fallbacks built into JavaScript. Pages work without them but look better with real images.

| Filename | Used On | Size Recommendation |
|----------|---------|---------------------|
| `images/fast-nuces-campus.jpg` | University Rankings (right column) | ~800×500px |
| `images/hof-ayaan-khan.jpg` | Hall of Fame inductee avatar | ~200×200px |
| `images/hof-sara-ahmed.jpg` | Hall of Fame inductee avatar | ~200×200px |
| `images/hof-zain-malik.jpg` | Hall of Fame inductee avatar | ~200×200px |
| `images/hof-ali-raza.jpg` | Hall of Fame inductee avatar | ~200×200px |
| `images/hof-fatima-noor.jpg` | Hall of Fame inductee avatar | ~200×200px |
| `images/hof-usman-tariq.jpg` | Hall of Fame inductee avatar | ~200×200px |
| `images/hof-maryam-shahid.jpg` | Hall of Fame inductee avatar | ~200×200px |
| `images/hof-bilal-ahmed.jpg` | Hall of Fame inductee avatar | ~200×200px |
| `images/news-championship-2026.jpg` | Gaming News featured article | ~1200×600px |
| `images/news-valorant-team.jpg` | Gaming News article | ~800×500px |
| `images/news-bgmi-tournament.jpg` | Gaming News article | ~800×500px |
| `images/news-cs2-showdown.jpg` | Gaming News article | ~800×500px |

---

## Pending Tasks

| Task | Status | Notes |
|------|--------|-------|
| Git commit (CSS + HTML fixes) | ⏳ Awaiting user approval | Command shown at end of session |
| Git push origin i263152 | ⏳ Awaiting user approval | Separate approval needed |
| Add real images to `images/` | ⏳ Student task | Placeholders exist via onerror |
| Browser test all 3 pages | ⏳ Student task | Test checklist from Session 1 applies |

### Git Commit Command (Pending Approval)
```powershell
Set-Location "c:\Users\zohad\OneDrive\Desktop\github_ICT\SE-C_Group08_Redline-Esports-FAST-NUCES"
git add pages/university-rankings.html pages/hall-of-fame.html pages/gaming-news.html css/university-rankings.css css/hall-of-fame.css css/gaming-news.css
git commit -m "Fix navbar: Montserrat/Inter fonts, JOIN REDLINE button, hamburger icon, subnav strip styles"
```

---

## localStorage Keys (Quick Reference for Viva)

| Key | Purpose |
|-----|---------|
| `redline_universities` | Shared — array of universities with per-game baseline points |
| `redline_match_records` | Shared — array of match records (pushed by Match Results page) |
| `redline_rankings_prefs` | Rankings — saves game filter, sort, search, favOnly state |
| `redline_rankings_favourites` | Rankings — array of starred university IDs |
| `redline_halloffame_nominees` | HOF — user-submitted nominee objects |
| `redline_halloffame_votes` | HOF — vote counts per nominee ID |
| `redline_halloffame_favs` | HOF — starred legend IDs |
| `redline_halloffame_prefs` | HOF — active tab, filter, sort state |
| `redline_news_articles` | News — seed + user-submitted articles |
| `redline_news_bookmarks` | News — bookmarked article IDs |
| `redline_news_recent` | News — recently viewed article IDs (last 5) |
| `redline_news_prefs` | News — active category, sort, search state |

---

## VIVA Constants (Quick Reference)

| Constant | Value | File | Purpose |
|----------|-------|------|---------|
| `POINTS_RULES.WIN` | 3 | university-rankings.js | Points per win |
| `POINTS_RULES.DRAW` | 1 | university-rankings.js | Points per draw |
| `TOURNAMENT_FINAL_WIN_BONUS` | 50 | university-rankings.js | Bonus for tournament final win |
| `SCORE_WEIGHTS.kills` | 1 | hall-of-fame.js | Legend score weight for kills |
| `SCORE_WEIGHTS.wins` | 5 | hall-of-fame.js | Legend score weight for wins |
| `SCORE_WEIGHTS.mvpAwards` | 25 | hall-of-fame.js | Legend score weight for MVP awards |
| `SCORE_WEIGHTS.championships` | 50 | hall-of-fame.js | Legend score weight for championships |
| `INDUCTION_THRESHOLD` | 10 | hall-of-fame.js | Votes needed to auto-induct a nominee |
| `LEGEND_ELIGIBLE_SCORE` | 500 | hall-of-fame.js | Minimum score to be "HOF eligible" |
| `WORDS_PER_MINUTE` | 200 | gaming-news.js | Used to calculate article reading time |
| `ARTICLES_PER_PAGE` | 6 | gaming-news.js | Articles loaded per "Load More" click |

---

## Errors Encountered & Fixed This Session

| Error | Root Cause | Fix Applied |
|-------|-----------|-------------|
| Pages used `Orbitron`/`Rajdhani` fonts but CSS referenced `Montserrat`/`Inter` | CSS rewrite in Session 2 changed font variables but HTML `<head>` wasn't updated | Updated all 3 HTML `<head>` font `<link>` tags |
| Navbar button said "Login" instead of "JOIN REDLINE" | HTML from Session 1 predated reference screenshot review | Updated all 3 HTML nav buttons |
| `.rl-subnav` / `.rl-subnav-link` had no styles | CSS rewrite removed subnav styles but HTML still uses those classes | Appended subnav CSS to all 3 CSS files |

---

*Log exported: 2026-11-28 | Conversation ID: 5db66f80-68e2-44aa-ba0e-9932275beff8*
