# OSTRA — UI/UX Research and Design Direction

**Document Status:** Research & Design Direction Blueprint (Pre-Implementation Approval Gate)  
**Target Platform:** Mobile-First Android (Portrait-primary, Landscape-adaptive Charting)  
**Brand Theme:** Amber Dark  
**Date:** November 28, 2026

---

## 1. Research Methodology

1. **Live Device Inspection:** Conducted hands-on exploratory testing via Android Debug Bridge (`adb`) and UI hierarchy inspection (`uiautomator`) on a physical **OnePlus Nord 5 (`CPH2707`, Android 16)** running at an effective UI viewport of `1080 × 2378 px` (`360.0 × 792.7 dp` @ `480 dpi` / `3.0x` scale).
2. **Phase 1 — TradingView (`com.tradingview.tradingviewapp`, v1.20.87.2.1002610):** Captured **30+ screens & states** across Watchlist, Symbol Search, Instrument Details, Chart (portrait & landscape), Crosshair, Timeframes, Drawing Tools, Analysis Hub, Indicators, Chart Settings, Paper Trading Portfolio, Paper Order Ticket (`EURUSD` & non-tradable `TVC:NDQ`), Explore (loading skeleton & loaded), Economic Calendar, Community, Menu, Inbox, and App Settings. Saved in [`docs/ui-ux/references/tradingview/`](references/tradingview/screen-inventory.md).
3. **Phase 2 — Open Market (`xyz.openmarket.app`, v1.0.41):** Studied independently across **16 screens & states** including Chart Launch, Watchlist, Spotlight `Ask` Command Palette, Market Search, Indicators, 3-Tab `More` Menu (`Chart | Data | App`), Chart Types, Step Line + contextual `Undo/Redo`, Expandable Draw Capsule, Multi-Chart Grid, Crosshair, Landscape Chart, and Auth/Terms flows. Saved in [`docs/ui-ux/references/open-market/`](references/open-market/screen-inventory.md).
4. **Phase 3 — Synthesis:** Built an objective cross-app matrix in [`docs/ui-ux/reference-comparison.md`](reference-comparison.md) to isolate mobile-first ergonomic wins, anti-patterns to avoid, and differentiation opportunities for OSTRA.

---

## 2. TradingView Findings (Summary)

- **Strengths:** Industry-benchmark Chart + Paper Order Ticket split sheet (`36%` chart visibility while sizing trades); clear Bid/Ask/Spread ticket with Leverage, Margin, Pip value, and collapsible TP/SL `Exits`; crosshair dynamic `O/H/L/C` header + right-axis `+` level trigger; superscript FX pipettes (`1.0932⁵`); collapsible Watchlist asset sections & left-swipe actions; granular 7-category Chart Settings; adaptive landscape toolbar expansion (4 → 12 icons).
- **Weaknesses:** Heavy Black Friday promotional banners and in-chart overlay ads (`14 × 14 dp` close target); Indicators and Chart Type buried two taps deep in portrait (`... → Indicators`); multi-level modal stacks that persist across bottom-tab switches.

---

## 3. Open Market Findings (Summary)

- **Strengths:** Zero-friction guest launch straight to live charts; bottom-center **Hero Market Pill** keeping active symbol/timeframe anchored across screens; permanent **quick-interval strip** (`15m | 1h | 4h | 1d | +`) with `1 of 3` preset cycler; **inline expanding Draw capsule** with automatic `Undo / Redo`; visual chart-thumbnail Indicator cards + plain-English intent suggestions; inline `Trend` sparklines & venue badges on Watchlist; expandable `v` multi-exchange rows in Search; single-row landscape bar + `[v]` hide-navigation toggle.
- **Weaknesses / Gaps:** **Zero trading, paper trading, or portfolio features** (explicitly excluded by Terms 1.3); tiny `16 × 16 dp` `A / L / Timer` axis toggles; hardware Back exits Watchlist directly instead of stepping back cleanly.

---

## 4. Comparative Analysis Highlights

- **Adopt TradingView's Trading & Analytical Depth:** Paper Trading portfolio summary, live-chart-backed Order Ticket, crosshair OHLC header swap, FX pipette formatting, and explicit non-tradable/closed-market safeguards.
- **Adopt Open Market's Mobile Ergonomics:** Bottom-center active market pill (or direct chart-dock shortcut), thumb-zone quick-interval bar, inline expanding Draw pill with Undo/Redo, visual indicator previews, Watchlist sparklines, and clean single-level sheets.
- **Differentiate OSTRA:** Pair **precision dark-cockpit Amber Dark aesthetics** with **multi-market session intelligence** (Indian NSE/BSE IST market hours, 24/5 Forex/Gold OTC sessions with `Tick Vol` transparency, and 24/7 Crypto) — without ads, upsell clutter, or hidden nested menus.

---

## 5. Proposed OSTRA Screen Architecture

OSTRA is a **multi-asset technical-analysis and paper-trading app** supporting **Forex & Gold**, **Cryptocurrency**, and **Indian Equities & Indices**. To balance market-scanning with deep charting and simulated execution, OSTRA should use a **4-Tab Primary Bottom Bar + Central Chart / Paper Trade Dock** (or clean **5-Tab Bottom Bar** with a persistent active-instrument mini-bar):

### Recommended Primary Navigation (5-Tab Architecture)

| Tab | Screen | Primary Role |
|---|---|---|
| **1. Markets** (Home) | **Home / Market Overview & Watchlists** | Default entry. Top session status strip (India NSE/BSE • FX/Gold • Crypto 24/7), custom Watchlist switcher pills, collapsible asset groups with inline micro-sparklines, price/pipettes, and swipe actions (`Chart`, `Alert`, `Paper Trade`, `Remove`). Quick-access cards to **Explore** & **Calendar/News**. |
| **2. Explore** | **Instrument Search & Discovery** | Global search (`= math` optional later), asset-class pills (`All`, `India NSE`, `Forex & Gold`, `Crypto`, `Indices`), venue badges, expandable multi-venue chevron (`v`), and 1-tap `+` Watchlist toggle. Also hosts Market Movers & Economic Calendar / Market Info. |
| **3. Chart** *(Hero Center or Tab 3)* | **Chart Workspace** | Full-precision candlestick/analysis workspace with quick-interval strip, inline Draw capsule, 1-tap Indicators & Chart Type, Crosshair OHLC + `+` alert/order, and direct **Buy / Sell Paper Trade** launcher. |
| **4. Portfolio** | **Paper Trading & Positions** | Simulated account selector (`Paper INR` / `Paper USD` or unified paper equity), 6-metric account strip (`Unrealized PnL`, `Equity`, `Available Margin`, `Realized PnL`, `Used Margin`, `Margin Buffer`), and `Positions / Orders / History / Analytics` tabs. |
| **5. Profile** | **User Profile, Alerts & Settings** | Account sync, **Alerts Manager** (active/triggered price & indicator alerts), **Data Sources & Feed Status** (latency + indicative vs. exchange disclosure), App Settings (Keep Screen On, Haptics, Session Timezone `IST`/`UTC`), and Help. |

### Accommodating Multi-Asset Rules & Sessions
- **Session Badges (Every Header & Row):**
  - `LIVE` (`#22C98B` dot): Active streaming session (Crypto 24/7; FX Sun 22:00–Fri 22:00 UTC; NSE 09:15–15:30 IST).
  - `CLOSED` (`#929AAA` moon/pill): Market closed — show last close price muted, hide misleading live delta arrows, and prevent market-order submission if market-hours simulation is enabled.
  - `INDICATIVE OTC` tag (subtle caption on FX/Gold from OTC/MT5 feeds) & `TICK VOL` badge on volume pane so traders never mistake FX tick count for consolidated exchange volume.
- **Asset-Specific Order Ticket Rules (Inside Paper Trading Sheet):**
  - **Forex & Gold:** Lot / Unit sizing (`0.01` lots / `1,000` units), `5`-decimal pipette pricing (`1.0932⁵`), Bid/Ask spread badge, Pip value, Margin/Leverage selector.
  - **Crypto:** Base/Quote quantity toggle (`BTC` ⇄ `USDT`), `24/7` execution, real traded volume & funding/fee estimate.
  - **Indian Equities & Indices:** Quantity in shares/lots, `₹` INR formatting (`₹2,450.50`), NSE/BSE market-hours validation, and index non-tradability warning (similar to TradingView's `Non-tradable symbol` dialog if viewing spot `NIFTY50` without F&O).

---

## 6. Typography Scale

### Font Family Suitability for Android
All three chosen Google Fonts are **100% suitable for Android** (available natively via Google Fonts / Downloadable Fonts / bundled `.ttf` resources in Jetpack Compose `FontFamily` or Android `res/font`):

1. **`Rajdhani`** (SemiBold `600`, Bold `700`) — Geometric, slightly condensed tech-inspired display face. Excellent for **Screen Titles, Top/Bottom Navigation labels, Hero Ticker Codes, and Summary KPIs** where compact horizontal width matters on `360 dp` screens.
   - *Caution:* Keep `Rajdhani` **away from dense body paragraphs and multi-row price tables** (its squared counters lose legibility below `13 sp`).
2. **`Inter`** (Regular `400`, Medium `500`, SemiBold `600`) — Industry-standard UI sans-serif with exceptional x-height and legibility at `11–16 sp`. Use for **Instrument names, Settings lists, News, Tooltips, Buttons, Chips, and Form labels**.
3. **`Roboto Mono`** (Regular `400`, Medium `500`, SemiBold `600`) — Fixed-width tabular monospace engineered for Android. Eliminates horizontal digit jitter on live WebSocket price ticks. Use for **All Watchlist Prices, Chart Price/Time Axes, Crosshair OHLC Readout, Order Ticket Inputs, Spreads, and P&L**.
   - *Tip:* Enable `fontFeatureSettings = "tnum"` on `Inter` as well wherever percentages or counts align in columns.

### OSTRA Type Scale Table

| Token | Font Family | Weight | Size (`sp`) | Line Height (`sp`) | Letter Spacing (`em` / `sp`) | Usage |
|---|---|---|---|---|---|---|
| `displayPrice` | `Roboto Mono` | SemiBold (`600`) | `28 sp` | `34 sp` | `-0.02 em` | Instrument Detail hero price |
| `headlineLarge` | `Rajdhani` | Bold (`700`) | `26 sp` | `30 sp` | `0.01 em` | Top-level Screen Titles (`Markets`, `Portfolio`) |
| `headlineMedium` | `Rajdhani` | Bold (`700`) | `20 sp` | `24 sp` | `0.01 em` | Bottom-Sheet headers (`Order Ticket`, `Indicators`), Chart Header Ticker |
| `titleMedium` | `Inter` | SemiBold (`600`) | `16 sp` | `22 sp` | `0 em` | Watchlist Ticker (`EURUSD`), Search Results, Card Titles |
| `priceRow` | `Roboto Mono` | Medium (`500`) | `15 sp` | `20 sp` | `-0.01 em` | Watchlist & Search live prices (with `11 sp` superscript pipette) |
| `bodyLarge` | `Inter` | Regular (`400`) | `15 sp` | `22 sp` | `0 em` | Settings rows, News summaries, Dialog body |
| `bodyMedium` | `Inter` | Regular (`400`) | `13 sp` | `18 sp` | `0.005 em` | Watchlist company/pair subtitle, Indicator descriptions |
| `deltaMono` | `Roboto Mono` | Medium (`500`) | `12.5 sp` | `16 sp` | `0 em` | `+1.97%`, P&L, Order Ticket margin metrics, OHLC bar readout |
| `buttonLabel` | `Inter` | SemiBold (`600`) | `14 sp` | `18 sp` | `0.01 em` | Primary CTAs (`Buy`, `Sell`, `Create Alert`), Filter Pills |
| `navLabel` | `Rajdhani` | SemiBold (`600`) | `11.5 sp` | `14 sp` | `0.02 em` | Bottom Navigation labels & Timeframe pills (`15m`, `1h`) |
| `overline` | `Rajdhani` | Bold (`700`) | `11 sp` | `14 sp` | `0.08 em` | Uppercase section dividers (`FOREX & GOLD`, `CANDLES`, `TOOLS`) |
| `axisMono` | `Roboto Mono` | Regular (`400`) | `11 sp` | `14 sp` | `0 em` | Chart Y-axis price ticks, X-axis timestamps, badge tags |

---

## 7. Spacing Scale (`4 dp` Grid System)

| Token | Value | Usage |
|---|---|---|
| `space-xxs` | `2 dp` | Tight inline icon-to-badge gap, hairline spacing |
| `space-xs` | `4 dp` | Stacked title-to-subtitle vertical gap inside rows |
| `space-sm` | `8 dp` | Inner card gaps, chip-to-chip horizontal spacing, icon-to-text gap |
| `space-md` | `12 dp` | Card internal padding (compact), grid tile spacing, form field spacing |
| `space-lg` | `16 dp` | Standard screen horizontal outer margin (`328 dp` content on `360 dp` phone), sheet padding |
| `space-xl` | `20 dp` | Section separation inside sheets & settings |
| `space-2xl` | `24 dp` | Major vertical section blocks, modal top/bottom breathing room |
| `space-3xl` | `32 dp` | Empty-state vertical spacing |

---

## 8. Component Dimensions

| Component | Target Dimensions | Corner Radius | Notes |
|---|---|---|---|
| **Top App Bar** | `360 × 52 dp` (portrait) | `0 dp` | `48 × 48 dp` minimum icon touch targets |
| **Bottom Navigation Bar** | `360 × 56 dp` (+ gesture inset) | `0 dp` | `36–44 dp` single-row height in landscape |
| **Center Hero Market Pill** *(if used)* | `132 × 44 dp` | `22 dp` (full pill) | `1 dp` `#283447` border, 2-line ticker + timeframe/venue |
| **Watchlist Row** | `360 × 64 dp` | `0 dp` (`1 dp` divider) | `36 dp` icon/flags, `~56 dp` sparkline, right tabular price + `%` |
| **Swipe Quick Action** | `64 × 64 dp` per action | `0 dp` | Chart, Alert, Trade, Remove |
| **Section Header Row** | `360 × 40 dp` | `0 dp` | Chevron + uppercase `Rajdhani` overline |
| **Search Pill Input** | `328 × 48 dp` | `24 dp` | `#1E1E21` fill, `#283447` `1 dp` border on focus |
| **Filter Chip / Timeframe Pill** | `minWidth 48 dp × 34 dp` (touch `48 dp`) | `10 dp` or `17 dp` pill | Active state filled `#F5A623` (or `#F5F5F5`) with `#0B0B0D` ink |
| **Primary CTA Button** (`Buy`/`Sell`/`Confirm`) | `328 × 48 dp` (or `52 dp` order submit) | `12 dp` | High-contrast fill, `48 dp` minimum height |
| **Chart Quick-Interval Strip** | `360 × 44 dp` | `8 dp` pills | `15m`, `1h`, `4h`, `1d`, `+`, `1 of 3` preset toggle |
| **Chart Axis Quick Toggles (`A / L / Timer`)** | `28 × 28 dp` visual (`44 × 44 dp` hit area) | `6 dp` | Significantly more tappable than Open Market's `16 dp` bounds |
| **Floating Draw FAB & Expanded Capsule** | `44 × 44 dp` buttons (`48 dp` hit area) | `22 dp` capsule | `#1E1E21` elevated surface + `#283447` `1 dp` border |
| **Bottom Sheet Container** | `360 dp` wide, max `88%` height | `20 dp` top corners | `#141416` fill, `36 × 4 dp` `#283447` drag handle |
| **Order Ticket Bid/Ask Buttons** | `108 × 52 dp` each | `10 dp` | Centered spread pill (`24 × 18 dp`) straddling seam |
| **Settings / Menu Row** | `360 × 56 dp` | `0 dp` | `24 dp` icon + label + right state value / switch (`52 × 28 dp`) |

---

## 9. Color Usage Guidelines (Amber Dark Theme)

Strict adherence to OSTRA's established palette — **no rainbow gradients, no neon drop-shadow glows, no decorative clutter**:

| Token | Hex | Strict Functional Role |
|---|---|---|
| **Deep Black** | `#0B0B0D` | Primary app background, Watchlist canvas, and **Chart Canvas background** (reduces OLED harshness vs. `#000000` while maintaining maximum contrast). |
| **Surface** | `#141416` | Bottom navigation bar, Bottom Sheets, Top App Bar (when scrolled), Instrument Detail sheet, Settings list background. |
| **Elevated Surface** | `#1E1E21` | Search inputs, Floating Draw capsule, Filter pills (inactive), Summary metric cards, Order Ticket input fields, Dropdown menus. |
| **Border** | `#283447` | Subtle `1 dp` structural hairlines, card outlines, input borders, chart axis separators, and grid lines (at ~`35–45%` opacity on chart canvas). |
| **Primary Amber** | `#F5A623` | Primary brand accent: active navigation indicator, active chart interval outline/dot, Price Alert triggers/icons, active chart crosshair highlight, primary non-directional CTAs (e.g. `Confirm`, `Create Alert`, `Apply`). |
| **Light Gold** | `#FFC45C` | Hover/pressed states for Primary Amber, favorite indicator stars (`★`), subtle Pro/Paper badge text, active session highlight. |
| **Deep Amber** | `#C77D12` | Pressed button fill, subtle tinted badge backgrounds (at `12–18%` opacity behind `#F5A623` text for `DELAYED` / `INDICATIVE` badges). |
| **Bullish Green** | `#22C98B` | Bullish candle bodies/borders/wicks, positive price delta (`+`), positive Unrealized/Realized PnL, **Buy** button & active Buy side in Order Ticket, `LIVE` session dot. |
| **Bearish Red** | `#F05B68` | Bearish candle bodies/borders/wicks, negative price delta (`−`), negative PnL, **Sell** button & active Sell side in Order Ticket, destructive actions (`Remove`, `Cancel Order`, `Error` badges). |
| **Neutral** | `#929AAA` | Closed-market moon/status icons, inactive axis toggles (`A`, `L`), chart crosshair lines (`#929AAA` dashed), disabled states. |
| **Primary Text** | `#F5F5F5` | Ticker symbols, current prices, screen headings, active tab labels, primary list titles. |
| **Secondary Text** | `#A1A1AA` | Instrument full names, exchange/venue subtitles, axis timestamps, section overlines, helper captions. |

### Critical Color Guardrails
- **Never use `#F5A623` (Amber) for P&L or Buy/Sell direction:** Directional market sentiment is strictly `#22C98B` (Bullish/Buy) and `#F05B68` (Bearish/Sell). Amber is reserved exclusively for **brand focus, alerts, active tools, and neutral primary actions**.
- **Closed-Market State Rule:** When an asset is `CLOSED`, render its price in `#A1A1AA` (or muted `#F5F5F5` at `75%` opacity) and mute/label the daily delta as `at close` (learned from TradingView) rather than pulsing live indicators.

---

## 10. Icon Guidelines

- **Style:** **Soft Rounded Geometric Line Icons** (e.g., Lucide / Tabler / Solar Rounded Linear custom-harmonized at **`1.75 dp` or `2.0 dp` consistent stroke weight** with rounded caps and joins).
- **Sizes:**
  - Standard Navigation & Toolbar icons: **`22–24 dp`** inside `48 × 48 dp` touch containers.
  - Inline row/button icons (alert bell, chevron, swap `⇄`): **`18–20 dp`**.
  - Compact axis/badge icons (session moon, lock, info): **`14–16 dp`**.
- **Instrument & Venue Icons:** Circular `36 dp` asset badges (dual-overlapping `22 dp` flags for FX pairs like `EURUSD`; clean geometric symbol marks for Gold `XAUUSD`, Crypto, and NSE equities) + `14 dp` bottom-right venue/session micro-badge where applicable.
- **No Decorative Illustrations:** Avoid 3D mascots, glossy stickers, or oversized marketing graphics; empty states use a single crisp `40–48 dp` `1.5 dp`-stroke line icon in `#929AAA`.

---

## 11. Chart Workspace Design Recommendations

The Chart Workspace is OSTRA's flagship surface. Combine the best patterns from both references into an original **Amber Dark Cockpit**:

1. **Zero-Obstruction Portrait Layout (`~78%` Chart Area):**
   - **Floating Compact Header (Top-Left):**
     - Line 1: Circular Asset Icon + `Rajdhani` Bold Ticker (`XAUUSD`) + Session Pill (`● LIVE` / `☾ CLOSED`) + `INDICATIVE` tag (when OTC) + `1-tap` Watchlist Bookmark & Expand Fullscreen icons on top-right.
     - Line 2: `Roboto Mono` Live/Close Price (`3,625.71`) + Delta (`+14.20 +0.39%`) + `Vol` / `Tick Vol` readout.
     - Line 3: Collapsible Indicator Legend `[v]` chip (`32 × 24 dp`) showing active indicator pills (e.g., `EMA 20`, `RSI 14`) with quick eye-hide/settings tap.
   - **Chart Canvas (`#0B0B0D`):**
     - Candles in `#22C98B` / `#F05B68` with `#283447` (`40%` alpha) subtle dotted gridlines.
     - Bottom Volume sub-pane clearly titled `Volume` (Crypto/NSE) or `Tick Volume` (Forex/Gold) so `volume = 0` OTC feeds are never misrepresented.
     - Right Price Axis (`Roboto Mono`, `~68–76 dp` wide) with highlighted current-price tag (`#22C98B`/`#F05B68` when live, `#1E1E21` `#283447`-bordered when closed) + `A` (Auto), `L` (Log), and Countdown bar-timer toggles (`28 × 28 dp` visual inside `44 dp` touch zones).
   - **Inline Floating Draw Capsule (Bottom-Left):**
     - Single `44 × 44 dp` Pencil FAB at rest (`#1E1E21`, `#283447` border).
     - Tapping expands a vertical favorite-tools pill (`Trendline`, `H-Line`, `Fib`, `Rect`, `Long/Short Risk Tool`, `Measure`, `More...`, `Close X`) — **without throwing a heavy modal over the candles**.
     - Automatically appends `Undo` / `Redo` icons whenever a drawing or layout edit occurs.
   - **Quick-Interval Strip (`44 dp`, Directly Above Bottom Bar):**
     - `1m` `5m` `15m` `30m` `1h` `4h` `1d` (scrollable or `1 of 2` preset cycler with active pill highlighted in `#F5A623` / `#1E1E21` border) + `+` / Chart Type icon (`Candles`, `Hollow`, `Heikin Ashi`, `Line`, `Area`) right beside it!
   - **Chart Action Bar (`48 dp`):**
     - Quick Symbol Switcher (`< XAUUSD >` or `SPY`-style pill), **`Indicators` (1-tap!)**, **`Alert` (1-tap!)**, **`Trade` (Paper Buy/Sell Split CTA)**, and `...` (`Chart Settings`, `Layouts`, `Compare`, `Clear Drawings`).
2. **Crosshair Mode (Long Press):**
   - Dashed `#929AAA` crosshairs.
   - Top-left header dynamically swaps to `O  H  L  C` + bar change in `Roboto Mono`.
   - Right price axis renders `#F5A623` Amber cursor price pill + adjacent circular **`+` Quick Action** (`Set Alert at Price` / `Place Limit Order at Price`).
   - Bottom time axis renders `#1E1E21` pill with exact UTC/IST timestamp.
3. **Landscape Mode (`792.7 × 360.0 dp`):**
   - Single consolidated bottom toolbar (`48 dp`) combining Quick Intervals + Symbol Pill + Draw + Indicators + Chart Type + Paper Trade + Settings.
   - Floating favorite drawings flip **horizontally** along top-left.
   - Optional auto-hide bottom global nav bar (enabled by default in Chart Landscape, with `1-tap` reveal pill).

---

## 12. Mobile Interaction Guidelines

- **48 dp Minimum Hit Targets:** Every clickable icon, axis toggle, close button, and list action must have `≥ 44–48 dp` touch bounds (even if the visible icon is `18–24 dp`).
- **Predictable Sheet Stack Rules:** Never stack >1 modal bottom sheet over the Chart without an explicit back chevron; tapping a bottom navigation tab must cleanly dismiss transient sheets or keep per-tab navigation stacks isolated.
- **Skeleton Loaders Matching Real Geometry:** Market Overview and News feeds must render `#141416` / `#1E1E21` structural skeletons matching exact card/sparkline dimensions (like TradingView's Explore skeletons) — no blocking full-screen spinners.
- **Haptic Micro-Feedback:** Subtle `HapticFeedbackType.TextHandleMove` / tick vibration on crosshair candle snap, interval picker scroll, and paper-order execution (toggleable in Settings).
- **Screen-On & Battery Care:** Provide `Keep Screen On while Charting` toggle (default `ON` only while Chart tab is active) and pause WebSocket streams cleanly when app backgrounds.
- **Back Navigation Hygiene:** Android Back dismisses active Crosshair → active Sheet → returns to `Markets` Home tab → confirms exit on double-back.

---

## 13. Originality and Differentiation Strategy

OSTRA will **not** copy TradingView's OLED-blue clutter or Open Market's daylight-white analytics-only shell. Instead, OSTRA differentiates through:
1. **Unified Multi-Market Cockpit for Indian & Global Traders:** Native first-class handling of **India (NSE/BSE in IST)**, **Forex & Gold (OTC sessions + `Tick Vol` honesty + pipette precision)**, and **Crypto (24/7 + real volume)** in one coherent dark workspace.
2. **Chart-Integrated Paper Trading Without Broker Confusion:** Unlike Open Market (no trading) and TradingView (complex multi-broker upsells + non-tradable confusion), OSTRA ships a clean, transparent **Paper Trading Engine** directly docked to the chart (`Sell Bid | Spread | Buy Ask`, instant risk/SL/TP preview, and clear asset-specific lot/share rules).
3. **Visual & Ergonomic Clarity ("Amber Dark"):** Precision `Roboto Mono` numerals + `Rajdhani` instrumentation headers + `#0B0B0D` / `#F5A623` aesthetic — zero ads, zero Black Friday banners, zero visual fatigue during long mobile chart sessions.

---

## 14. Unresolved Design Decisions (Require Approval Before UI Implementation)

1. **Default Launch Screen:** Should OSTRA open on **`Markets` (Watchlist & Session Overview)** (like TradingView) or **directly on the last active `Chart Workspace`** (like Open Market), with a user toggle in Settings?
   - *Recommendation:* Default to **`Markets` (Watchlist + Session Overview)** for multi-asset orientation, with an optional *"Launch directly to last Chart"* setting for active traders.
2. **Bottom Navigation Slot Count & Center Pill:** Should OSTRA use a **standard 5-tab bar** (`Markets`, `Explore`, `Chart`, `Portfolio`, `Profile`) or Open Market's **Center Hero Market Pill** pattern?
   - *Recommendation:* Standard **5-tab bar** (`Markets | Explore | Chart | Portfolio | Alerts/Menu`) for predictable navigation when Paper Trading (`Portfolio`) is a core pillar, while placing the active-instrument quick switcher directly inside the Chart bottom toolbar.
3. **Paper Trading Base Currency:** Should Paper Trading maintain **one unified USD account** (converting INR equities or FX/Crypto), or **separate Paper Wallets (`₹ INR` for Indian Equities, `$ USD` for Forex/Gold/Crypto)**?
4. **Data Transparency Placement:** Where should OSTRA show feed provenance/status (e.g., `Indicative OTC Feed · Tick Volume` for FX/Gold vs. `Exchange Spot` for Crypto) — subtle header pill on Chart, or inside Instrument Details only?
5. **India Market Scope for MVP:** Confirm whether **Indian Equities & Indices** at MVP are watchlist/chart-only (pending an authorized Indian market-data vendor) or active in Paper Trading alongside Crypto/FX.

---

**Next Step:** Review this document and confirm your preferences on the **5 Unresolved Design Decisions** above. No UI screens or application code will be implemented until you approve.
