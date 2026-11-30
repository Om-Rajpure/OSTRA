# OSTRA — UI/UX Reference Comparison: TradingView vs. Open Market

**Compiled From:**
- Phase 1: [TradingView Reference Study](references/tradingview/screen-inventory.md) (`com.tradingview.tradingviewapp` v1.20.87.2.1002610)
- Phase 2: [Open Market Reference Study](references/open-market/screen-inventory.md) (`xyz.openmarket.app` v1.0.41)

---

## 1. Category-by-Category Comparison

| Category | TradingView Findings | Open Market Findings | OSTRA Opportunity |
|---|---|---|---|
| **Navigation** | Classic 5-tab bottom bar (`Watchlist`, `Chart`, `Explore`, `Community`, `Menu`, `52 dp` + `16 dp` gesture area). Nested modal stacks on Chart can linger across tab switches. Compacts to `36 dp` horizontal bar in landscape. | Chart-first entry with 5-slot bottom dock (`Watchlist`, `Ask`, **Center `SPY 15m · NYSE` Pill**, `Indicators`, `More`), `[v]` collapse button, and flat single-level bottom sheets. Consolidates to 1 single `48 dp` bar in landscape. | Adopt a **4–5 slot bottom bar with a Chart-adjacent Market Switcher** and **flat single-level bottom sheets**; keep **Watchlist / Markets as Home** or **Chart-first toggleable**, and prevent nested modal stack leaks. |
| **Home screen** | Opens on **Watchlist** (`Indices`, `Stocks`, `Futures`, `Forex` grouped lists) topped by a dismissible promotional Black Friday card (`136 dp` tall). | Opens **directly on the Chart Workspace** (`SPY 15m · NYSE`) with zero marketing banners and progressive guest onboarding tooltips. | Provide a focused **Market Overview / Watchlist Home** (for Indian equities, FX/Gold, and Crypto session awareness) with a **1-tap jump to the last active Chart** — completely free of promotional ad banners. |
| **Charting** | `WebView` canvas (`631.7 dp` portrait) with bottom symbol scroll wheel (`SPX/NDQ/DJI`), `15m` picker modal, 4 portrait actions (`Draw`, `Order`, `Paper Trading`, `...`), 12 landscape actions, draggable vertical/horizontal favorite drawings bar, and crosshair with OHLC header + price-axis `+`. Free tier overlays an in-chart ad. | Light-first canvas with permanent **quick-interval strip** (`15m`, `1h`, `4h`, `1d`, `+`, `1 of 3` pager), inline-expanding **Draw FAB** with contextual `Undo/Redo`, `1-tap` Indicators dock tab, `A/L/Timer` axis toggles, `Simple \| Detailed` toggle, 10 chart types, 16-chart grid, and crosshair with `Bell+`. | Combine **Open Market's thumb-zone quick-interval strip & inline expanding Draw drawer (+ Undo/Redo)** with **TradingView's crosshair OHLC header swap, portrait-to-landscape adaptive toolbar, and crisp Amber Dark candlesticks**. |
| **Typography** | Neo-grotesque sans-serif (`~16 sp` tickers/prices, `~13 sp` subtitles) with tabular numerals and **superscript pipettes** (`1.0932⁵`) on FX/metals. | Humanist sans-serif with **odometer digit-roll animations** on live prices and clear contrast between primary numbers and muted venue labels. | Use OSTRA's distinct tri-font system: **Rajdhani** (headings/nav/hero metrics), **Inter** (UI copy/metadata), and **Roboto Mono** (tabular prices, OHLC, axes, P&L, plus **superscript pipettes** for FX/Gold). |
| **Information hierarchy** | Very dense Watchlist & Portfolio metrics; occasional visual clutter from Black Friday promos, `D` / `-` / `≈` pill stacking, and coin/broker ads. | Very calm visual hierarchy using whitespace, single-line current-state hints in menus (`Chart type: Candle`), and `Simple \| Detailed` density control. | Maintain **high data density without marketing noise**: show explicit **Market Session status** (Open / Closed / Pre-Market) and **Volume type** (`Vol` vs. `Tick Vol` for FX/Gold) cleanly without ad cards. |
| **Watchlists** | Grouped collapsible sections (`Indices`, `Stocks`, `Futures`, `Forex`), overlapping dual-flag FX icons, `64.3 dp` rows, and **left-swipe quick actions** (Blue Chart, Amber Alert, Red Delete). | `Market \| Trend \| Price \| 24h` columns with **inline 24h sparklines**, overlapping asset + venue badges (`Binance Futures`, `NASDAQ`), and category filter chips. | Merge **TradingView's collapsible asset-class groups & left-swipe actions** (Chart / Alert / Trade / Remove) with **Open Market's inline micro-sparklines and clear source/session badges**. |
| **Instrument details** | Dedicated drag-dismissible **Instrument Details sheet** (`NDQ`, hero price, sparkline, `1D–All` ranges, `Alert` + `Candle` toggle, white `Trade` CTA, `Overview/News/Minds/Ideas` tabs) before entering Chart. | **No separate details sheet** — tapping a Watchlist row loads the market directly into the Chart Workspace (`More → Data → Latency` handles feed health). | Use a **fast Instrument Quick-View sheet OR direct-to-chart preference**: tapping a Watchlist item opens a lightweight sheet with **Open Chart** + **Paper Trade** + **Alert** + session/rule metadata (lot size, tick size), or 1-tap straight to Chart for power users. |
| **Trading experience** | Full **Paper Trading** simulation (`$100k` account, 6-metric margin summary, `Positions / Orders / History / Analytics` tabs, live Bid/Ask split Order Ticket with spread pill, Units/USD swap, leverage, pip value, collapsible `Exits` TP/SL, and `Non-tradable symbol` validation). | **Absent.** OpenMarket explicitly states in Terms 1.3 it is an analysis tool only and does not support orders, paper trading, or positions. | Follow **TradingView's Chart + Half-Sheet Order Ticket architecture** (keeping top ~36% of chart live while sizing orders), tailored specifically for OSTRA's Paper Trading rules across **Crypto, FX/Gold, and NSE/Indian equities**. |
| **Mobile usability** | Rich power features (`Picker vibrates`, `Keep Screen On`, landscape compact nav), but suffers from deep 2-tap menus (`... → Indicators`), modal-stack bugs, and a `14 × 14 dp` ad close button. | Best-in-class mobile ergonomics: 1-tap `Indicators`, spotlight `Ask` command palette, inline `Draw` expansion, `[v]` hide-chrome tab, expandable `v` exchange grouping in search, and `≥ 44–48 dp` touch targets (except `16 dp` axis corner toggles). | Enforce **minimum `44–48 dp` touch targets** everywhere (making `A / L / Timer` larger than Open Market's `16 dp`), adopt Open Market's **flat sheet model + inline quick controls**, and add TradingView's **haptic picker feedback & Keep Screen On**. |

---

## 2. Strategic Synthesis

### Patterns Worth Adopting Conceptually
1. **From TradingView:**
   - **Chart-visible Paper Order Ticket** (`36%` live chart above + Bid/Ask spread pill + Units/Margin dual input + collapsible TP/SL `Exits`).
   - **Portfolio Account Summary Grid** (`Unrealized PnL`, `Equity`, `Available Funds`, `Realized PnL`, `Margin`, `Margin Buffer`) + `Positions / Orders / History` tabs.
   - **Crosshair Header OHLC Swap + Price-Axis `+` Action** for zero-obstruction bar inspection and instant level alerts/orders.
   - **Superscript FX Pipettes** (`1.0932⁵`), **collapsible asset groups**, and **left-swipe row actions** on Watchlist.
   - **Landscape adaptive layout** + **Explore skeleton loading placeholders**.
2. **From Open Market:**
   - **Persistent Quick-Interval Pager Strip** (`15m | 1h | 4h | 1d | +` with preset cycler) directly in thumb reach.
   - **Inline-Expanding Draw Pill + Contextual `Undo / Redo`** (no modal blocking the chart).
   - **Visual Chart-Thumbnail Indicator Cards + Intent Prompts** (helps traders preview overlays before applying).
   - **Expandable Exchange Grouping (`v`) in Search** and **Explicit Venue Badges** on Watchlist rows.
   - **Single-Row Landscape Consolidation** and **`[v]` Hide Navigation** toggle.
   - **Spotlight Command Search (`Ask`)** jumping directly to tools (`Indicators`, `Draw`, `Alerts`, `Settings`) or markets.

### Patterns to Avoid
- **In-chart and home-screen promotional ad banners** (breaks trader focus and damages premium feel).
- **Burying `Indicators` or `Chart Type` inside `...` in portrait** (both must be 1 tap away).
- **Stacked nested full-screen sheets** on the Chart tab that persist across tab switches.
- **Tiny `< 44 dp` touch targets** (TradingView's `14 dp` ad close `X`; Open Market's `16 dp` `A / L / Timer` toggles).
- **Hardware Back exiting unexpectedly** from secondary tabs without returning to the workspace.

### Unique Visual Identity Opportunity for OSTRA
TradingView feels like an **enterprise web terminal adapted to OLED black (`#000000` + `#2962FF` blue)**, and Open Market feels like a **consumer daylight-white analytics notebook (`#FFFFFF` + coral accent)**. **OSTRA's Amber Dark (`#0B0B0D` obsidian + `#141416` slate + `#F5A623` precision amber + `Rajdhani` / `Inter` / `Roboto Mono`)** creates an unmistakable **precision instrument / nocturnal cockpit** identity: sharper and calmer than TradingView's ad-heavy dark mode, yet purpose-built for Paper Trading, multi-session awareness (India NSE/BSE + 24/5 FX/Gold + 24/7 Crypto), and rapid technical execution.
