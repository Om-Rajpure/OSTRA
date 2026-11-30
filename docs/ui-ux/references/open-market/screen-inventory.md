# Open Market Android — Screen Inventory

- **Application:** OpenMarket (`xyz.openmarket.app`)
- **Installed Version Inspected:** `1.0.41` (`versionCode: 2026112707`, `minSdk: 32`, `targetSdk: 36`)
- **Test Device:** OnePlus Nord 5 (`CPH2707`), Android 16, Effective UI Viewport `1080 × 2378 px` (`360.0 × 792.7 dp` @ `480 dpi` / `3.0x` scale).
- **Inspection Date:** November 28, 2026

> **Scope Verification:** Inspected as a guest user. Per OpenMarket's own Terms and Conditions (Section 1.3, observed directly in-app): *"OpenMarket provides market data, charting, analytics and community features. It is an information and analysis tool. It is not a broker, exchange, custodian, investment adviser or trading venue, and it does not execute, route or hold orders or funds."* Consequently, **Order Entry, Broker Trading, and Portfolio/Positions screens do not exist** in this application.

---

## Inventory of Inspected Screens

### 1. Chart Workspace (Default Launch / Home Screen)
- **Screenshots:** [01_launch_home.png](screenshots/01_launch_home.png), [10_chart_stepline_undo.png](screenshots/10_chart_stepline_undo.png), [14_chart_crosshair.png](screenshots/14_chart_crosshair.png), [15_chart_landscape.png](screenshots/15_chart_landscape.png)
- **Screen Purpose:** Chart-first landing workspace (`SPY`, `15m · NYSE`) with immediate access to price action, volume bars, quick intervals, drawing tools, indicators, and multi-chart grids.
- **Main Components:**
  - **Top Floating Header (`~54 dp`):** Left `SPY` + Moon closed-session icon + price (`731.00`) and Line 2 stats (`24h +14.26 (+1.99%) Vol $28.14B`); Right circular `40 × 40 dp` buttons (`Add to watchlist`, `Grid`, `Full screen`).
  - **Chart Canvas:** Clean `#FFFFFF` light canvas with candlesticks (or step line/bars), lower volume histogram, live price pill (`731.00` dark pill) + pulsing green end dot (on line/step modes).
  - **Bottom-Right Axis Controls:** `A` (Auto scale), `L` (Log scale), and Countdown timer toggles (`16 × 16 dp` each).
  - **Bottom-Left Floating Pill:** `Draw` (`44 × 44 dp` pencil button; expands dynamically to show `Undo` / `Redo` after chart mutations or full vertical drawing bar when tapped) + orange mascot/assistant button (`48 × 47 dp`).
  - **Quick Interval Strip (`48 dp`):** Clock/interval pager (`Intervals, quick switch, 1 of 3`), pills (`15m`, `1h`, `4h`, `1d`, `+`), and right-side `[v]` `Hide navigation bar` collapse tab (`44 × 28 dp`).
  - **Bottom Navigation Bar:** `Watchlist`, `Ask`, **Center Hero Instrument Pill** (`SPY 15m · NYSE`, `128 × 48 dp` with logo + exchange badge), `Indicators`, `More`.
- **What Works Well:** Eliminates splash/feed friction by opening straight onto a bright, uncluttered chart with 1-tap timeframe switching and a thumb-friendly bottom-center instrument switcher.
- **What OSTRA Can Learn:** The **Center Hero Instrument Pill** in the bottom dock and **paged quick-interval strip** (`1 of 3` presets) maximize chart height and thumb reachability.

---

### 2. Watchlist
- **Screenshot:** [02_watchlist.png](screenshots/02_watchlist.png)
- **Screen Purpose:** Real-time market watchlist with inline micro-trend sparklines and exchange venue badges.
- **Main Components:**
  - Top bar (`48 dp`): `+` (`Add markets`, `44 × 44 dp`), centered orange `openmarket` wordmark (`123 × 30 dp`), `All watchlists` icon (`44 × 44 dp`).
  - Category filter pills: `Overview` (solid dark `#131722` active pill), `US stocks`, `Indices & futures`, `...`.
  - Sortable 4-column table header: `Market | Trend | Price | 24h`.
  - Sign-in sync banner (`Sign in to sync your lists / Free, on every device.` + `Sign in` pill `79.7 × 32 dp`).
  - Instrument rows: Circular logo + overlapping venue badge (`Binance Futures` diamond, `NASDAQ` `N`), symbol + venue text (`Binance Futu...`), **inline sparkline with dashed baseline & terminal dot**, rolling/odometer animated price, and signed `%` change.
  - Persistent bottom bar keeping `SPY 15m · NYSE` pill anchored in the center.
- **What Works Well:** Inline `Trend` sparklines and explicit overlapping exchange badges let users scan momentum and data source at a glance.
- **What OSTRA Can Learn:** Placing a compact sparkline column and venue badge inside Watchlist rows adds high visual value without extra vertical height.

---

### 3. Ask (Universal Spotlight / Command Palette)
- **Screenshot:** [03_ask_ai.png](screenshots/03_ask_ai.png)
- **Screen Purpose:** Hybrid market search, quick tool launcher, and natural-language query entry.
- **Main Components:**
  - Rounded pill search bar (`Search markets, tool...`) + `Cancel` (`77.3 × 52 dp`).
  - `Jump to` 5-icon shortcut grid (`Tell us`, `Indicators`, `Draw`, `Alerts`, `Settings`, `~65 × 82 dp` each).
  - `Look at a market` curated rows (`Bitcoin`, `NVDA`, `NQ1!`, `344 × 54 dp`) showing session state, venue, and product capabilities (`Open · Binance Futures · perps, spot, every venue`).
  - `See the order flow` section below.
- **What Works Well:** Combines command jumping (`Settings`, `Alerts`, `Draw`, `Indicators`) with symbol lookup in one fast spotlight modal.
- **What OSTRA Can Learn:** A unified command/search palette reduces deep menu digging on mobile.

---

### 4. Market Search & Switcher
- **Screenshot:** [04_market_search.png](screenshots/04_market_search.png)
- **Screen Purpose:** Fast instrument switching and chart comparison triggered from the bottom-center instrument pill or chart header ticker.
- **Main Components:**
  - Drag-dismissible sheet with `Search, or type = for math` input (`328 × 52 dp`).
  - Hybrid filter bar: `All v` asset-type dropdown | `1 dp` vertical divider | circular venue quick-filter icons (`NASDAQ`, `NYSE`, `CBOE`, `CME`) | `Filters` | `Compare on chart` (`+` line icon).
  - Result rows (`64.0 dp` tall): Circular logo, Ticker + Name, **inline green/red sparkline**, Price + `↑ %`, and right-side `v` (`Show all exchanges`, `48 × 48 dp`) to expand multi-venue listings.
- **What Works Well:** Collapsing multiple exchanges for one ticker behind a `v` chevron prevents duplicate `BTC`/`AAPL` rows from flooding the results while still exposing exact venue selection.

---

### 5. Indicators Sheet
- **Screenshot:** [05_indicators.png](screenshots/05_indicators.png)
- **Screen Purpose:** Technical and order-flow indicator discovery with natural-language intent prompts and visual thumbnail previews.
- **Main Components:**
  - Header (`Indicators`) + `Sign in to add` outlined pill (`135.3 × 32 dp`).
  - `Search or ask a question` input (`271 × 48 dp`) + clickable `Suggestions` (`Is a reversal pattern forming?`, `Is price above the cloud?`, `Are buyers or sellers more aggressive?`).
  - `Official` horizontal carousel (`130 × 140.7 dp` cards) displaying **miniature chart preview images** (`Key Levels`, `Volume Footprint`, `EMA`) + category dot/label (`Trend`, `Order flow`).
  - `Community` vertical list (`66 dp` rows) with `48 × 48 dp` chart thumbnail, title, `@author · description`, and `+` button.
- **What Works Well:** Previewing what an indicator *actually looks like on a chart* and mapping plain-English trading questions to indicators is far friendlier for mobile users than bare technical acronyms.

---

### 6. More Menu (`Chart` | `Data` | `App`)
- **Screenshots:** [06_more_menu.png](screenshots/06_more_menu.png), [07_more_data_tab.png](screenshots/07_more_data_tab.png), [08_more_app_tab.png](screenshots/08_more_app_tab.png)
- **Screen Purpose:** Clean 3-tab bottom-sheet control center consolidating chart configuration, data diagnostics, and app settings.
- **Main Components:**
  - Top Search + Profile button + `Sign in` sync card (`68 dp` tall).
  - 3 underline tabs (`109.3 × 44 dp` each):
    - **Chart:** `Draw`, `Indicators >`, `Chart type (Candle) >`, `Chart colors >`, `Objects >`, `Grid (1 chart) >`, `Full screen`, `Chart view (Simple | Detailed inline segmented toggle)`, `Timezone (UTC) >`, `Alerts >`, `Chart settings`.
    - **Data:** `View as (Off) >`, `Latency >` (explicit data-feed latency check!).
    - **App:** `Layouts >`, `Settings >`, `Terminal >`, `Navigation bar >`, `Help & feedback >`.
- **What Works Well:** Grouping settings into 3 clear mental buckets (`Chart`, `Data`, `App`) with inline current-state labels (`Candle`, `1 chart`, `UTC`) and an inline `Simple | Detailed` segmented control eliminates extra drill-down taps.

---

### 7. Chart Sub-Sheets (Chart Type, Drawing Drawer, Multi-Chart Grid)
- **Screenshots:** [09_chart_types.png](screenshots/09_chart_types.png), [12_drawing_tools.png](screenshots/12_drawing_tools.png), [13_multi_chart_grid.png](screenshots/13_multi_chart_grid.png)
- **Chart Type (`09_chart_types.png`):** Categorized (`Candles`: Candle, Hollow candle, Heikin Ashi; `Bars`: Bars, Volume bars, Columns, High-Low; `Lines`: Line, Line with markers, Step line) with `~36 × 36 dp` custom chart thumbnails on `52 dp` rows.
- **Drawing Toolbar (`12_drawing_tools.png`):** Expands inline from the bottom-left floating `Draw` FAB into a draggable vertical tool pill (`Search`, `...`, `Path`, `H-Ray`, `Lines`, `Ruler`, `Redo`, `Undo`, `X` close) without covering the chart with a modal sheet!
- **Multi-Chart Grid (`13_multi_chart_grid.png`):** `Charts` count pills (`1, 2, 3, 4, 5, 6, 8, 9, 12, 16`), `Shape` preview, `Templates (Top coins >)`, `Sync (Crosshair >)`.

---

### 8. Authentication & Onboarding Tooltips
- **Screenshots:** [01_launch_home.png](screenshots/01_launch_home.png), [11_sign_in_sheet.png](screenshots/11_sign_in_sheet.png), [14_chart_crosshair.png](screenshots/14_chart_crosshair.png), [16_auth_fullscreen.png](screenshots/16_auth_fullscreen.png)
- **Onboarding:** Instead of blocking first launch with a multi-slide carousel or forced login, OpenMarket drops guests straight into the live chart with lightweight **contextual coachmark tooltips** (`"Up to 16 charts"`, `"Draw from here"`, `"A hold shows the crosshair. Tap the pen to draw by holding."`).
- **Authentication:** Frictionless passwordless-first flow (`Email me a code` / `Sign in with a password instead` / `Google` / `X`) shown in both a drag-sheet (adapts to 2-column in landscape) and full-screen modal when gating cloud sync (`Add to watchlist`, `Indicators` save, `Settings`).
