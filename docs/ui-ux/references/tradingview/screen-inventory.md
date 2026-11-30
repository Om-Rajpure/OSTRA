# TradingView Android — Screen Inventory

- **Application:** TradingView (`com.tradingview.tradingviewapp`)
- **Installed Version Inspected:** `1.20.87.2.1002610` (`versionCode: 1002610`, `minSdk: 26`, `targetSdk: 36`)
- **Test Device:** OnePlus Nord 5 (`CPH2707`), Android 16, Effective UI Viewport `1080 × 2378 px` (`360.0 × 792.7 dp` @ `480 dpi` / `3.0x` scale; physical `1272 × 2800 px` @ `560 dpi`).
- **Inspection Date:** November 28, 2026

> **Accessibility Note:** The app was inspected in an authenticated state (`omrajpure3`, `BASIC` free tier), so unauthenticated Splash, Login, and Registration screens were not triggered in this session. All other primary functional areas were directly launched, navigated, and captured.

---

## Inventory of Inspected Screens

### 1. Watchlist (Home Tab)
- **Screenshot:** [01_launch_home.png](screenshots/01_launch_home.png), [06_watchlist_swipe.png](screenshots/06_watchlist_swipe.png), [08_watchlist_menu.png](screenshots/08_watchlist_menu.png), [13_instrument_details_scrolled.png](screenshots/13_instrument_details_scrolled.png)
- **Screen Purpose:** Default landing hub for tracking custom symbol lists across asset classes (Indices, Stocks, Futures/CFDs, Forex) with live/closing prices and quick access to search, alerts, and charts.
- **Main Components:**
  - Top app bar (`48.0 dp` high): Overflow menu (`...`, `40 × 40 dp`), centered TradingView mark (`30 × 30 dp`), Search action (`40 × 40 dp`).
  - Watchlist switcher strip (`52.0 dp` high): List-catalog button (`36 × 36 dp`), `1 dp` vertical delimiter, active list pill (`Watchlist`, `117.7 × 36.0 dp`), and `+ Add list` pill (`121.7 × 36.0 dp`).
  - Dismissible promotional card (`328.0 × 136.0 dp`).
  - Collapsible asset-class section headers (`Indices`, `Stocks`, `Futures`, `Forex`, `40.0 dp` high) with chevron toggle.
  - Instrument rows (`64.3 dp` high): Circular asset/flag icon (`36 dp` approx), ticker + market status badge (`-` closed, `D` delayed), truncated instrument description, right-aligned tabular price (with superscript pipettes on 5-decimal FX / 4-decimal silver, e.g., `1.0932⁵`), and signed absolute + percentage change.
  - Bottom navigation bar (`52.0 dp` bar + `16.0 dp` gesture inset = `68.0 dp`).
- **Layout Structure:** Vertical scrolling `RecyclerView` under a collapsing top app bar (`appbar_with_border`).
- **Typography Hierarchy:** Section headers (medium, ~14 sp) → Ticker / Price (semibold, ~16 sp, tabular numerals) → Description / Change % (regular, ~13 sp).
- **Approximate Dimensions:** Row height `64.3 dp`; `1 dp` horizontal divider (`item_border`); swipe reveal buttons `65.0 × 64.3 dp` each.
- **Important Interactions:** Tap row → Instrument Details sheet; Swipe left → reveals 3 color-coded quick actions (Blue = Chart/Trade, Amber = Add Alert, Red = Remove); Tap `...` → dropdown (`Create alert on the list`, `Edit`, `Sort by`, `News by watchlist`).
- **What Works Well:** Extremely high information density without feeling cramped; dual overlapping circular flags for FX pairs (`EURUSD`, `GBPUSD`) and superscript pipette digits make quotes instantly scannable.
- **What OSTRA Can Learn:** Adopt collapsible asset-class groups, superscript pipette price formatting for FX/metals, and left-swipe row actions (Chart / Alert / Remove), while keeping promo banners off the primary watchlist canvas.

---

### 2. Symbol Search
- **Screenshot:** [07_symbol_search.png](screenshots/07_symbol_search.png), [32_search_eurusd.png](screenshots/32_search_eurusd.png)
- **Screen Purpose:** Global instrument discovery across exchanges and brokers, plus math expression support (`use = to do math`).
- **Main Components:**
  - Top search bar (`Back` icon `56 × 48 dp`, `AutoCompleteTextView`, clear `X` button when populated).
  - Horizontal asset-class filter chip bar (`All`, `Stocks`, `Funds`, `Futures`, etc., `38.3 dp` high).
  - Result list (`66.3 dp` row height): Symbol icon, bold ticker with blue substring match highlighting, exchange/broker name + small provider badge, description + asset-type tag (`forex`, `commodity cfd`, `futures`, `stock`), and right-side `+` / `✓` watchlist toggle (`56 × 56 dp` target).
- **Layout Structure:** Full-screen modal pushing up soft keyboard; single vertical list below sticky search & filter header.
- **What Works Well:** Highlighting the matched query substring in blue (`EURUSD`), showing the exact data source (`OANDA`, `FXCM`, `ICE`) per row, and allowing one-tap watchlist addition (`+` turning into `✓`) without leaving search.
- **What OSTRA Can Learn:** Clearly display the data venue/source on every search row (critical when OSTRA distinguishes crypto exchanges vs. OTC FX/Gold feeds) and provide instant `+` add-to-watchlist feedback.

---

### 3. Instrument Details (Overview Bottom Sheet)
- **Screenshot:** [11_instrument_details.png](screenshots/11_instrument_details.png)
- **Screen Purpose:** Lightweight pre-chart summary sheet bridging Watchlist rows and full Chart / Paper Trading.
- **Main Components:**
  - Top drag handle + header (`US 100 Index v`, `NDQ • TVC`, status badges, `...` menu `40 × 40 dp`).
  - Hero price (`26,726.39 USD`, `40.0 dp` height) + daily change (`+679.49 +2.61% at close`, `24.0 dp`).
  - Interactive area/line sparkline with left-aligned Y-axis labels (`26.2 K`–`26.8 K`), bottom X-axis timestamps, dotted previous-close line, Create Alert pill (`50 × 32 dp`), and Line/Candle toggle (`66 × 48 dp`).
  - Range selector strip (`1D`, `5D`, `1M`, `3M`, `YTD`, `1Y`, `5Y`, `All`, `48.0 dp` tap targets) + Expand Fullscreen Chart icon (`56 × 48 dp`).
  - High-contrast white `Trade` CTA button (`328.0 × 48.0 dp`).
  - Section pill tabs (`Overview`, `News`, `Minds`, `Ideas`, `38.3 dp` high).
- **What Works Well:** Gives casual checkers a fast sparkline + alert + trade launchpad without waiting for the heavy WebView chart engine.
- **What OSTRA Can Learn:** Provide a quick-glance instrument sheet for Watchlist taps, but make "Open Chart" equally prominent alongside "Paper Trade" since OSTRA is a technical-analysis-first app.

---

### 4. Chart Workspace (Portrait & Landscape)
- **Screenshot:** [02_chart_portrait.png](screenshots/02_chart_portrait.png), [15_chart_clean_portrait.png](screenshots/15_chart_clean_portrait.png), [21_chart_crosshair.png](screenshots/21_chart_crosshair.png), [28_chart_landscape_clean.png](screenshots/28_chart_landscape_clean.png)
- **Screen Purpose:** Core technical analysis canvas (rendered via embedded `WebView`, `360.0 × 631.7 dp` in portrait, `752.7 × 271.0 dp` in landscape) wrapped in native Android toolbars.
- **Main Components & Sub-Screens Captured:**
  - **Chart Header Overlay:** Symbol icon, name, market-state pill, live/close price + delta, collapsible indicator legend button (`[v]`).
  - **Floating Favorites Toolbar:** Draggable vertical pill (portrait) / horizontal pill (landscape) with quick drawing tools.
  - **Native Bottom Chart Toolbar (`52.0 dp`):** Vertical scroll-wheel symbol switcher (`SPX` / `NDQ` / `DJI`), Timeframe button (`15m`, `52 × 52 dp`), and 4 portrait action icons (`Drawings`, `Trade/Order`, `Paper Trading Portfolio`, `... Analysis Hub`), expanding to **12 icons** in landscape.
  - **Sub-Screens:**
    - *Date Range & Timeframe Picker:* [16_chart_timeframes.png](screenshots/16_chart_timeframes.png) (`1D–6M` ranges, `TICKS` `1T–1000T`, `SECONDS`, etc., long-tap to favorite, `Add custom interval` CTA).
    - *Drawings Picker:* [17_chart_drawing_tools.png](screenshots/17_chart_drawing_tools.png) (Search bar, horizontal category tabs `Geometric shapes`, `Annotation`, etc., 3-column icon tile grid `104 × 72 dp` with gold star badges).
    - *Analysis Hub (`...`):* [22_chart_more_menu.png](screenshots/22_chart_more_menu.png) (`3 × 2` layout/settings grid `104 × 58.7 dp`, `Paper Trading` card `328 × 72 dp`, `TOOLS` 2-column grid `160 × 72 dp` for `Indicators`, `Compare`, `Alerts`, `Bar Replay`).
    - *Indicators Picker:* [23_chart_indicators.png](screenshots/23_chart_indicators.png), [24_indicators_editors_picks.png](screenshots/24_indicators_editors_picks.png), [25_indicator_detail.png](screenshots/25_indicator_detail.png), [26_indicators_landscape.png](screenshots/26_indicators_landscape.png) (Portrait list vs. adaptive Landscape 2-pane sidebar + multi-column script table).
    - *Chart Settings:* [30_chart_settings_categories.png](screenshots/30_chart_settings_categories.png), [29_chart_settings.png](screenshots/29_chart_settings.png) (7 top-level categories; nested `Symbol` form with color swatches, `Precision`, `Timezone`, `Cancel` / `Ok`).

---

### 5. Paper Trading & Portfolio
- **Screenshot:** [12_trade_brokers_sheet.png](screenshots/12_trade_brokers_sheet.png), [20_chart_tv_btn.png](screenshots/20_chart_tv_btn.png), [33_paper_order_ticket.png](screenshots/33_paper_order_ticket.png)
- **Screen Purpose:** Simulated order execution and account/position management overlaid on the live chart.
- **Main Components:**
  - *Account & Portfolio Sheet (`TV` button):* Account selector + hide-balance toggle (`220 × 34 dp`), 6-metric 3×2 summary grid (`Unrealized PnL`, `Equity`, `Available funds`, `Realized PnL`, `Account margin`, `Margin buffer`), horizontal pill tabs (`Positions`, `Orders`, `Order history`, `Balance history`, `Activity log`, `Trade history`, `Analytics`), and centered empty state (`Nothing to show yet`).
  - *Order Ticket (`EURUSD`):* Split Bid/Ask Sell/Buy tiles (`105 × 48 dp` each) with live spread pill (`5.3`) + `Market v` selector (`108 × 48 dp`), dual synchronized Units/USD inputs (`148 × 48 dp` each) + swap button, 3-row Margin/Pip summary card, collapsible `Exits` (TP/SL) accordion, and full-width contextual `Buy / 1,000 EURUSD MARKET` CTA (`328 × 48 dp`).
  - *Error Dialog:* `Non-tradable symbol` card (`340 × 248 dp`) shown when attempting Paper Trading on `TVC:NDQ`.

---

### 6. Explore & Economic Calendar
- **Screenshot:** [03_explore.png](screenshots/03_explore.png) (loading skeleton), [27_explore_loaded.png](screenshots/27_explore_loaded.png), [31_economic_calendar.png](screenshots/31_economic_calendar.png)
- **Screen Purpose:** Market discovery dashboard, quick tools (`News`, `Calendar`, `Brokers`), asset-class sparkline overview cards, and top market news.
- **Main Components:** 3 equal quick-action tiles (`104 × 72 dp`), horizontal category tabs (`Overview`, `Stocks v`, `Crypto`, `Futures`), 2-row horizontal carousel of `140 × 128 dp` bordered sparkline cards, and `Top Stories >` feed.
- **Economic Calendar:** Filter pills (`Important`, `Upcoming v`, `All countries`), sticky date headers (`Monday, November 30`), color-coded time badges (`04:30 AM` red vs. grey), flag + 3-bar impact indicator, and 3-column `Actual | Forecast | Prior` grid.

---

### 7. Community
- **Screenshot:** [04_community.png](screenshots/04_community.png)
- **Screen Purpose:** Social trading ideas stream (`For you`, `Editors' picks`, `Following`).
- **Main Components:** Top title + Search + User Avatar (`O`), pill tabs, full-width idea cards with author avatar/pro badge, timestamp, embedded chart snapshot with overlaid symbol + direction chip (`GOLD ↗`), title (`XAUUSD`), and engagement bar (`64` rocket boosts, `14` comments, `...`).

---

### 8. Menu, Inbox (Notifications), & App Settings
- **Screenshot:** [05_menu.png](screenshots/05_menu.png), [09_alerts_inbox.png](screenshots/09_alerts_inbox.png), [10_settings.png](screenshots/10_settings.png), [19_settings_chart.png](screenshots/19_settings_chart.png)
- **Screen Purpose:** Account hub, notification inbox, subscription upsells, and native app preferences.
- **Main Components:**
  - *Menu:* Top-left `Inbox` bell (with red unread dot), top-right `Settings` gear, profile summary card (`328 × 133 dp` showing username, `BASIC` dashed badge, `Ideas / Followers / Following`), 2-up promo cards (`Subscription`, `Refer a friend`, `160 × 117 dp`), Black Friday banner, and list links (`Rate us`, `Help Center`, `About`, `Sign Out`).
  - *App Settings:* `Theme` (`System`), `Keep Screen On` switch, `Watchlist`, `Chart`, `Push-notifications`, `Language`, `Contact information`, `Delete account` (red).
  - *Settings → Chart:* Toggles for `Remember the last opened chart on this device`, `Hide the tab bar` (landscape), `Picker vibrates`, and `Show picker scroll magnifiers`.
