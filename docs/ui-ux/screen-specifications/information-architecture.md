# OSTRA — Stage 1: Information Architecture & Navigation Structure

**Platform Target:** Android Phones (Portrait primary `360 × 800 dp` / `360 × 793 dp`, Large `412 × 915 dp`, Adaptive Landscape `793 × 360 dp`)  
**Navigation Philosophy:** Clean 5-destination bottom navigation with isolated tab back-stacks, flat single-level modal bottom sheets (no nested stack traps), and a collapsible chrome mode inside the Chart Workspace.

---

## 1. Screen Hierarchy

### Entry & Auth Flow (Pre-App Shell)
1. **Splash Screen** (`S01`) — Brand mark + cold-start session hydration (`< 800 ms` warm / `1.5 s` cold).
2. **Onboarding Carousel** (`S02`) — 3 concise value-proposition slides (Multi-Market Cockpit, Zero-Clutter Charting, Paper Trading Engine) with `Skip to Guest` or `Get Started`.
3. **Login / Registration** (`S03`) — Unified Auth screen + progressive Guest Sign-in Bottom Sheet (Email OTP / Password / Google) triggered only when saving cloud watchlists, alerts, or cross-device paper sync.

### Main Navigation Destinations (5-Tab Bottom Bar — `56 dp` + `16 dp` gesture inset)
| Slot | Tab | Purpose |
|---|---|---|
| **1** | **Markets** (`S04`, `S05`) | Default launch hub *(configurable in Settings)*. Combines **Market Overview** (session status strip: India NSE/BSE, Forex/Gold, Crypto 24/7) + **Watchlist** (custom lists, collapsible groups, inline sparklines, swipe actions). |
| **2** | **Explore** (`S06` + Movers/Calendar) | Global **Instrument Search**, asset-class discovery (`All`, `India NSE`, `Forex & Gold`, `Crypto`, `Indices`), multi-venue chevron (`v`), Market Movers, and Economic Calendar. |
| **3** | **Chart** (`S08`–`S12`) | Flagship **Full-Screen Chart Workspace** with quick-interval strip, inline floating Draw capsule, 1-tap Indicators & Chart Type, Crosshair OHLC, Paper Trade launcher, and Landscape adaptive mode. |
| **4** | **Portfolio** (`S14`–`S16`) | Paper Trading Cockpit: 6-metric account header + sub-tabs for **Open Positions** (`S14`), **Orders & Trade History** (`S15`), and **Portfolio Performance / Analytics** (`S16`). |
| **5** | **Profile** (`S17`–`S18`) | **Alerts Manager** (`S17`) quick-access + **Profile & Settings** (`S18`), Data Feeds & Latency Transparency, Paper Account Reset, and Help. |

*(Note: Why `Profile` + `Alerts` in Tab 5 instead of a dedicated `Alerts` tab? Keeping Bottom Nav at 5 clean tabs prevents overcrowding `360 dp` phone widths while giving Alerts a top-level header bell shortcut from both `Markets` and `Chart` (`1-tap` Alert creation) plus a dedicated Alerts hub card in Tab 5.)*

### Secondary & Nested Screens / Flat Sheets
- **Secondary Full Screens:**
  - **Instrument Search** (`S06`) — Dedicated full-screen search with live filtering, recent symbols, and expandable multi-venue rows (also reachable from `Markets` top bar & `Chart` symbol pill).
  - **Chart Settings** (`S12`) — 7-category configuration (`Symbol`, `Status Line`, `Scales & Lines`, `Canvas`, `Trading`, `Alerts`, `Events`) with single drill-down level.
  - **Alerts Manager** (`S17`) — Full-screen list (`Active` | `Triggered`) reachable from Bell icon on Markets/Profile.
  - **Data Sources & Feed Status** (`S18b`) — Nested under Profile showing `NSE`, `OTC FX/Gold`, and `Crypto` latency & provenance.
- **Single-Level Bottom Sheets (Max 1 Sheet Deep Over Parent):**
  - **Instrument Details Quick-Sheet** (`S07`) — Opens from Watchlist/Search tap (`68%` or expandable `90%` sheet): sparkline, session status, market rules (lot/tick/hours), `Open Chart` + `Paper Trade` + `Alert`.
  - **Chart Timeframe & Date Range Sheet** (`S09`) — Triggered by `+` on quick-interval strip.
  - **Indicators Panel** (`S10`) — 1-tap from Chart Action Bar; visual preview thumbnails + active indicator parameters.
  - **Drawing Tools Catalog** (`S11`) — Expanded from inline Draw Capsule `More` button.
  - **Chart Type Selector** (`S08b`) — Compact sheet from quick-interval strip (`Candles`, `Hollow`, `Heikin Ashi`, `Line`, `Area`).
  - **Paper Trading Order Entry** (`S13`) — Opens at `64%` height over the Chart (`36%` live candles remain visible above).
  - **Create / Edit Alert Sheet** (`S17b`) — Pre-filled price when triggered from Crosshair `+` or Watchlist swipe.

---

## 2. Screen-to-Screen Navigation Map

```
[S01 Splash] ──► (First run?) ──► [S02 Onboarding] ──► [S03 Login / Continue as Guest]
      │                                                            │
      └──────────────► (Returning / Guest) ────────────────────────▼
+=================================================================================+
|                       OSTRA 5-TAB ANDROID SHELL                                 |
+--------------+--------------+--------------+-----------------+------------------+
| 1. Markets   | 2. Explore   | 3. Chart     | 4. Portfolio    | 5. Profile       |
+--------------+--------------+--------------+-----------------+------------------+
       │              │              │                 │                 │
       ├─ Tap Search ─┴─► [S06 Search]                 │                 ├─► [S17 Alerts]
       │                     │                         │                 ├─► [S18 Settings]
       ├─ Tap Row ──► [S07 Instrument Details Sheet]   │                 └─► [S18b Feeds]
       │                 ├─► "Chart" ──► [S08 Chart]   │
       │                 └─► "Trade" ──► [S08 + S13]   ├─► [S14 Open Positions]
       │                                               ├─► [S15 Orders & History]
       └─ Swipe Row (Chart / Alert / Trade) ──────────►└─► [S16 Performance]
                             │
                             ▼
[S08 Full-Screen Chart Workspace]
  ├── Tap Quick Interval / '+' ───► [S09 Timeframe Sheet]
  ├── Tap Chart Type icon ────────► [S08b Chart Type Sheet]
  ├── Tap 'Indicators' ───────────► [S10 Indicators Sheet]
  ├── Tap Draw FAB ───────────────► [Inline Draw Capsule] ──► 'More' ──► [S11 Drawings Sheet]
  ├── Long Press Canvas ──────────► [Crosshair Mode] ──► '+' ──► [S17b Alert / S13 Limit Order]
  ├── Tap 'Trade' / Bid-Ask ──────► [S13 Paper Order Entry (64% height, 36% chart visible)]
  └── Tap '...' ──► 'Settings' ───► [S12 Chart Settings]
```

---

## 3. Key User Journeys

1. **Journey A — Morning Market Scan to Paper Trade (< 4 taps):**
   - Open app → `Markets` (`S04/S05`) shows India NSE (`LIVE` or `CLOSED`), Gold/FX (`LIVE`), Crypto (`LIVE`).
   - Tap `XAUUSD` → `Instrument Details` (`S07`) or swipe left → tap `Chart` → enters `Chart Workspace` (`S08`).
   - Tap `Trade` → `Paper Order Entry` (`S13`) slides up keeping live price action visible → adjust `0.10` Lots, toggle `SL/TP` → tap `Buy Ask`.
   - Toast confirms simulated fill; tapping `View` jumps directly to `Portfolio > Open Positions` (`S14`).

2. **Journey B — Technical Charting & Crosshair Alert (< 3 taps):**
   - In `Chart Workspace` (`S08`), tap `15m` or `4h` on thumb-zone quick-interval strip.
   - Tap `Indicators` (`1-tap`) → add `EMA 20` & `RSI 14` → tap Draw FAB → draw `Trendline` (with instant `Undo` available).
   - Long-press candle → inspect `O/H/L/C` in top-left header → tap `+` next to Amber crosshair price pill → `Create Alert` (`S17b`) pre-filled at exact level.

3. **Journey C — Multi-Market Discovery (Crypto vs. NSE Equity):**
   - Switch to `Explore` (`S06`) → filter `India NSE` → expand `RELIANCE` → open `Instrument Details` (`S07`) → notice `NSE · 09:15–15:30 IST` session badge and `₹` INR quote rules → open Chart (`S08`).
   - Or search `NIFTY 50` → tap `Trade` → OSTRA displays clear non-tradable spot-index notice instead of silently failing.

4. **Android Back Button Hygiene:**
   - Priority order: `Dismiss active Crosshair` → `Close active Bottom Sheet / Draw Capsule` → `Pop nested Settings screen` → `Return to Markets Home tab` → `Double-tap Back toast to exit`.
