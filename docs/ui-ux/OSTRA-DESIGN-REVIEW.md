# OSTRA — UI/UX Design Review & Pre-Implementation Sign-Off

**Document Status:** Ready for Visual Review & Approval (No Production UI Code Implemented)  
**Target Platform:** Android Mobile (Portrait primary `360 × 793–800 dp` & `412 × 900 dp`; Adaptive Landscape `793 × 360 dp`)  
**Brand Theme:** OSTRA Amber Dark (`#0B0B0D` Deep Black / `#F5A623` Primary Amber)  
**Date:** November 28, 2026

---

## 1. Deliverables Index (Under `docs/ui-ux/`)

| Stage | Artifact | Path |
|---|---|---|
| **Visual Gallery Hub** | Master Entry Hub | [`mockups/index.html`](mockups/index.html) |
| **Stage 1: Info Architecture** | Screen Hierarchy, Flows & Journeys | [`screen-specifications/information-architecture.md`](screen-specifications/information-architecture.md) |
| **Stage 2: Wireframes** | All 18 Screens + Interaction States (Specs & Visual Board) | [`wireframes/wireframes-all-screens.md`](wireframes/wireframes-all-screens.md) · [`wireframes/wireframes-gallery.html`](wireframes/wireframes-gallery.html) |
| **Stage 3: High-Fi Mockups** | All 18 Screens (`360×793` & `412×900` dp switcher) | [`mockups/screens-all-high-fidelity.html`](mockups/screens-all-high-fidelity.html) |
| **Stage 4: Chart Workspace** | Multi-Market Chart Mockups (FX/Gold, Crypto, India NSE, Order Split, Landscape) | [`mockups/chart-workspace-variations.html`](mockups/chart-workspace-variations.html) · [`screen-specifications/chart-workspace-spec.md`](screen-specifications/chart-workspace-spec.md) |
| **Stage 5: Prototype** | Clickable Android Prototype (Demo Data Only) | [`prototype/index.html`](prototype/index.html) (`styles.css`, `app.js`) |
| **Stage 6: Design System** | Tokens, Components & Visual UI Kit | [`design-system/tokens.json`](design-system/tokens.json) · [`design-system/design-tokens.md`](design-system/design-tokens.md) · [`design-system/components-spec.md`](design-system/components-spec.md) · [`design-system/design-system-showcase.html`](design-system/design-system-showcase.html) |
| **Screen Specs** | Core, Chart & Paper Trading Detail Specs | [`screen-specifications/screen-specs-core.md`](screen-specifications/screen-specs-core.md) · [`screen-specifications/paper-trading-specs.md`](screen-specifications/paper-trading-specs.md) |

---

## 2. Final Screen Hierarchy

1. **Entry & Auth (Pre-Shell):** `S01 Splash` → `S02 Onboarding (3 Slides)` → `S03 Login / Registration` (with frictionless `Continue as Guest` option).
2. **Primary 5-Tab Bottom Bar (`56 dp` + `16 dp` gesture inset):**
   - **Tab 1 — `Markets`** (`S04` Market Overview + `S05` Watchlist): Session status strip (`India NSE`, `FX & Gold`, `Crypto`), Paper Equity mini-bar, watchlist pills, collapsible asset groups, inline sparklines, and left-swipe row actions (`Chart`, `Alert`, `Remove`).
   - **Tab 2 — `Explore`** (`S06` Instrument Search): Sticky search pill, asset-class filters, expandable multi-venue rows (`v`), 1-tap `+`/`✓` Watchlist toggle, and Market Movers/Events.
   - **Tab 3 — `Chart`** (`S08`–`S12`): Flagship Chart Workspace, Quick-Interval Strip, Chart Type (`S08b`), Timeframes (`S09`), 1-tap Indicators (`S10`), Inline Expanding Draw Capsule + Catalog (`S11`), and 7-Category Chart Settings (`S12`).
   - **Tab 4 — `Portfolio`** (`S14`–`S16`): Paper Trading cockpit with Equity/Margin summary + `Positions` (`S14`), `Orders & History` (`S15`), and `Analytics` (`S16`).
   - **Tab 5 — `Profile`** (`S17`–`S18`): Alerts Manager (`S17`), Data Sources & Feed Latency (`S18b`), Paper Balance Reset, and App Settings (`S18`).
3. **Flat Single-Level Sheets:** `S07 Instrument Details` (`72%`–`90%`), `S13 Paper Order Entry` (`64%` over `36%` live chart), `S17b Create Alert` (pre-filled from Crosshair `+`).

---

## 3. Key Design & Navigation Decisions

- **5-Tab Bottom Bar with Isolated Back-Stacks:** Keeps bottom navigation uncluttered (`Markets | Explore | Chart | Portfolio | Profile`) while placing the active-instrument switcher (`< XAUUSD >`) directly in the Chart bottom bar.
- **Flat Sheet Policy:** Eliminates TradingView's nested modal stack trap (`Analysis Hub → Indicators → Editors' Picks → Detail`). Every Chart tool (`Timeframes`, `Indicators`, `Chart Types`, `Order Entry`) opens as a single dismissible sheet; switching bottom tabs dismisses transient sheets cleanly.
- **Strict Color Guardrails:** `#F5A623` Amber is reserved exclusively for brand focus, alerts, active tools, and neutral CTAs — **never** for Buy/Sell or P&L direction, which strictly use `#22C98B` (Bullish/Buy) and `#F05B68` (Bearish/Sell).
- **Zero Promotional Clutter:** No home-screen promo cards, broker upsells, or in-chart overlay ads.
- **Guest Demo Mode Included:** Users can explore charts and Paper Trading immediately (`Continue as Guest`), prompting Sign-In only when syncing cloud watchlists or alerts.

---

## 4. Typography & Font Sizes (v2 Refined Integer `sp` Scale)

| Role | Token | Font | Weight | Size / Line Height |
|---|---|---|---|---|
| Hero Quote / Equity | `displayPrice` | `Roboto Mono` | 600 | `24 sp / 30 sp` (`tnum`) |
| Screen Titles | `headlineLarge` | `Rajdhani` | 700 | `20 sp / 24 sp` |
| Sheet Headers / Chart Ticker | `headlineMedium` | `Rajdhani` | 700 | `18 sp / 22 sp` |
| Watchlist Ticker / Card Title | `titleMedium` | `Inter` | 600 | `14 sp / 20 sp` |
| Watchlist / Search Prices | `priceRow` | `Roboto Mono` | 500 | `14 sp / 18 sp` (`10 sp` FX pipette) |
| Settings / Body Copy | `bodyLarge` / `bodyMedium` | `Inter` | 400 | `14 sp / 20 sp` & `12 sp / 16 sp` |
| OHLC / Deltas / Margin | `deltaMono` | `Roboto Mono` | 500 | `12 sp / 16 sp` (`tnum`) |
| Buttons / Nav / Overlines | `buttonLabel` / `navLabel` / `overline` | `Inter` / `Rajdhani` | 600–700 | `14 sp` / `11 sp` / `11 sp` |
| Chart Axes & Badges | `axisMono` | `Roboto Mono` | 400 | `10 sp / 14 sp` |

---

## 5. Component Dimensions Summary (v2 Refined)

- **Top App Bar:** `48 dp` portrait (`44–48 dp` icon touch targets).
- **Bottom Nav Bar:** `56 dp` + `16 dp` gesture inset (`36 dp` in landscape; collapsible via `[v]` on Chart).
- **Watchlist Row / Swipe Actions:** `56 dp` full-bleed hairline row (`32 dp` icon, `52×20 dp` sparkline); `56 × 56 dp` swipe tile.
- **Chart Quick-Interval Strip & Action Bar:** `36 dp` + `44 dp` (merges into single `44 dp` row in landscape; `~79–82%` portrait canvas).
- **Axis Quick Toggles (`A` / `L` / `Timer`):** `24–28 dp` visual (`44 × 44 dp` Compose hit area).
- **Primary CTAs & Search Input:** `44 dp` height (`8 dp` radius; `48 dp` Order Ticket Submit & Bid/Ask tiles).
- **Bottom Sheet Drag Handle:** `32 × 4 dp`, `16 dp` top sheet corner radius.

---

## 6. Chart Workspace Decisions

- **Portrait Canvas Budget (`~78%`):** Compact floating top-left header + floating bottom-left `44 × 44 dp` Draw FAB keeps price action unobstructed.
- **1-Tap Core Analysis Tools:** Both **Indicators** and **Chart Type** are elevated to `1-tap` access on the portrait bars (fixing TradingView's 2-tap `... → Indicators` friction).
- **Inline Draw Capsule + Undo/Redo:** Tapping Draw expands tools smoothly along the left edge (portrait) or top-left horizontally (landscape) with contextual `Undo/Redo`, avoiding heavy modal cover.
- **Multi-Market Honesty:**
  - **Forex / Gold (`XAUUSD`, `EURUSD`):** Explicit `INDICATIVE OTC` tag, `TICK VOL (OTC)` pane label, 5-decimal pipette superscripts (`1.0932⁵`).
  - **Crypto (`BTCUSDT`):** `24/7 LIVE` badge, real `VOL (USDT)` exchange bars.
  - **Indian Equities (`RELIANCE`, `TCS`, `NIFTY 50`):** `NSE` venue tag, `₹` INR formatting, `09:15–15:30 IST` session rules (`CLOSED` muted state after hours disabling Market orders in favor of Limit), and explicit non-tradable index notice on `NIFTY 50` Spot.
- **Crosshair Mode:** Long-press swaps header line 2 to `O/H/L/C`, renders `#F5A623` Amber axis price pill + `+` quick-action trigger (creates pre-filled Alert or Limit Order).

---

## 7. Deviations from Original Research & Rationale

1. **Combined `Home / Market Overview` + `Watchlist` inside Tab 1 (`Markets`), and moved `Alerts Manager` into Header Bell + `Profile` Tab 5:**
   - *Research baseline:* Considered a separate Alerts tab or Watchlist-only home.
   - *Rationale:* Keeps Bottom Nav strictly at 5 uncluttered tabs (`Markets | Explore | Chart | Portfolio | Profile`) while preserving `1-tap` Alert creation on Chart Crosshair `+` and `1-tap` Alerts inbox via the Markets top-right bell.
2. **Chart Type Icon Placed Directly on Quick-Interval Strip:**
   - *Research baseline:* Open Market placed `Chart Type` inside `More`; TradingView hid it inside `...` in portrait.
   - *Rationale:* Putting Chart Type (`Candles | Hollow | Line | Area`) directly beside `+` on the `44 dp` Quick-Interval strip makes switching chart styles `1-tap` without crowding the `48 dp` Action Bar.
3. **Simulated Dual-Wallet Toggle (`Paper USD` / `Paper INR`) Visualized in Prototype & Portfolio:**
   - *Rationale:* Shows how Indian Equities (`₹`) and Global FX/Crypto (`$`) can coexist cleanly without confusing FX conversions—flagged below for final product sign-off.

---

## 8. Outstanding Questions (Require Your Approval Before Production Implementation)

No major product decision is locked silently. Please review the prototype/mockups and confirm these **6 items** before Android UI coding begins:

1. **Default Launch Screen:** Confirm **`Markets` (Market Overview + Watchlist)** as the default cold-start screen (with a Settings toggle *"Launch directly to last Chart"*), or prefer Open Market's Chart-first launch?
2. **Bottom Navigation Pattern:** Approve the **standard 5-tab bar** (`Markets | Explore | Chart | Portfolio | Profile`), or prefer Open Market's **Center Hero Market Pill** inside the bottom dock?
3. **Paper Trading Currency Architecture:** Approve **separate simulated wallets (`Paper USD $` for FX/Gold/Crypto and `Paper INR ₹` for Indian Equities)**, or prefer a **single unified USD (or INR) wallet** with automatic FX conversion?
4. **India NSE / BSE Scope for MVP:** Confirm whether Indian Equities & Indices (`RELIANCE`, `TCS`, `NIFTY 50`) will be **enabled in Paper Trading** at MVP (using delayed/authorized data) or **Watchlist/Chart-only** until vendor licensing is finalized?
5. **OTC Feed Disclosure Placement:** Approve showing **`INDICATIVE OTC`** and **`TICK VOL (OTC)`** directly in the Chart header/volume pane for Forex & Gold, or move provenance strictly into Instrument Details?
6. **Guest Mode vs. Mandatory Auth:** Approve **`Continue as Guest`** (local Paper Mode with progressive Sign-In prompt only for cloud sync/alerts backup), or require account creation upfront?

---

## 9. v2 Visual Refinement & Native Android Validation

- **Before vs. After Comparison:** [`mockups/before-after-comparison.html`](mockups/before-after-comparison.html) (original v1 baseline preserved intact in [`archive-v1/`](archive-v1/)).
- **Native Jetpack Compose Translation & Width Checks (`360 dp`, `393 dp`, `412 dp`):** [`NATIVE-ANDROID-VALIDATION.md`](NATIVE-ANDROID-VALIDATION.md).
- **Summary of Terminal Refinements:** Eliminated arbitrary/fractional font sizes, reduced screen titles (`26→20 sp`) and hero prices (`28→24 sp`), replaced stacked bordered boxes on Markets/Explore/Portfolio with crisp `1 dp` `#283447` hairline dividers and telemetry grids, removed the gradient from the Chart `SELL | BUY` split button, and reclaimed `+14 dp` vertical chart area (`~79%–82%` portrait canvas).
