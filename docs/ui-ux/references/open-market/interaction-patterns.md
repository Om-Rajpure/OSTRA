# Open Market Android — Interaction Patterns & Usability Study

## 1. Onboarding & First-Run Philosophy

- **Zero-Friction Chart Entry:** Opens immediately onto a live, interactive chart (`SPY 15m · NYSE`) as a guest — no mandatory login wall, no marketing banners, and no multi-screen onboarding carousel.
- **Progressive Auth Gate:** Sign-in is requested only when invoking cloud-persisted actions (`Add to watchlist`, `Indicators` save, `Edit lists`), via a clean bottom sheet offering passwordless email OTP (`Email me a code`), password fallback, Google, or X (`[11_sign_in_sheet.png](screenshots/11_sign_in_sheet.png)`).
- **Contextual Coachmarks:** Uses subtle anchored speech-bubble tooltips right on the UI controls (`"Up to 16 charts"`, `"Draw from here"`, `"A hold shows the crosshair. Tap the pen to draw by holding."`) to teach advanced gestures in place.

---

## 2. Notable Interaction Patterns

| Pattern | Where Observed | Why It Works on Mobile |
|---|---|---|
| **Bottom-Center Hero Market Pill** | Persistent Dock (`[01_launch_home.png](screenshots/01_launch_home.png)`, `[02_watchlist.png](screenshots/02_watchlist.png)`) | Keeps the active instrument & timeframe visible across Watchlist and Chart, and puts market switching right under the user's thumb. |
| **Quick-Interval Pager (`1 of 3`)** | Above Bottom Dock (`[01_launch_home.png](screenshots/01_launch_home.png)`) | Lets users tap `15m / 1h / 4h / 1d` directly on screen or cycle 3 preset interval sets without opening a full modal sheet. |
| **Inline Expanding Draw Capsule + Contextual Undo/Redo** | Bottom-Left Chart (`[10_chart_stepline_undo.png](screenshots/10_chart_stepline_undo.png)`, `[12_drawing_tools.png](screenshots/12_drawing_tools.png)`) | Expands the `Draw` FAB smoothly in place instead of covering the chart with a modal, and automatically surfaces `Undo / Redo` only after an edit occurs. |
| **Collapsible Bottom Chrome (`[v]`)** | Bottom-Right Tab (`[01_launch_home.png](screenshots/01_launch_home.png)`) | One tap hides the interval strip and navigation bar for distraction-free analysis. |
| **Spotlight `Ask` Command Palette** | Bottom Dock `Ask` (`[03_ask_ai.png](screenshots/03_ask_ai.png)`) | Unifies natural-language questions, tool navigation (`Draw`, `Indicators`, `Alerts`, `Settings`), and symbol search. |
| **Expandable Venue Chevron (`v`) in Search** | Market Search (`[04_market_search.png](screenshots/04_market_search.png)`) | Groups all exchanges for one ticker into one clean row with an inline sparkline, expanding venues on demand. |
| **Crosshair Price-Axis `Bell+` Trigger** | Crosshair (`[14_chart_crosshair.png](screenshots/14_chart_crosshair.png)`) | Attaches a quick price-alert bell icon directly to the hovered price tag on the Y-axis. |
| **Odometer Price Animation & Sparklines** | Watchlist (`[02_watchlist.png](screenshots/02_watchlist.png)`) | Vertical rolling digit transitions communicate live ticks visually; inline `Trend` sparklines show 24h shape without opening charts. |
| **Single-Row Landscape Toolbar** | Landscape (`[15_chart_landscape.png](screenshots/15_chart_landscape.png)`) | Merges intervals and navigation (`SPY` pill, Bookmark, Indicators, `...`) into a single bottom bar, maximizing vertical chart space. |

---

## 3. Navigation, Sheets, & Error/Empty Observations

- **Unified Bottom-Sheet Pattern:** `Market Search`, `Indicators`, `More`, `Grid`, and `Sign in` all use consistent top-rounded white sheets with a centered drag pill and clean backdrop tap-to-close (`Close sheet`).
- **Two-Column Landscape Sheets:** Modals like Sign-in (`[15_chart_landscape.png` / earlier landscape capture]) split cleanly into left title/summary and right form fields in landscape rather than clipping vertically.
- **Disabled / Unavailable States:** In `More → Data` (`[07_more_data_tab.png](screenshots/07_more_data_tab.png)`), unavailable features (`View as: Off`) remain visible in muted grey with accessible descriptions (`"Not available for this market"`), rather than disappearing unpredictably.
- **Limitation Observed (`KEYCODE_BACK`):** Pressing Android hardware/gesture Back on Watchlist exited the app instead of returning to the Chart tab.
