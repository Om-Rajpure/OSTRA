# OSTRA Chart Workspace — TradingView-Inspired UI Revision Report

**Document Reference:** OSTRA-REV-08  
**Target:** `OSTRA_Website_Research_and_Prototype/05_OSTRA_Website_Visual_Demo.html`  
**Revision Date:** November 30, 2026  
**Status:** Visual Prototype Revision Completed & Verified

---

## 1. Executive Summary & Objectives Achieved

Following in-depth visual comparison against the provided reference screenshots (TradingView desktop chart workspace and selected instrument details panel), we executed a comprehensive overhaul of the OSTRA Chart Workspace (`/chart/` view). 

The revision transforms the prototype into an institutional-grade technical analysis terminal while strictly preserving OSTRA's established **Amber Dark** brand identity and ensuring 100% seamless responsiveness across our complementary **Warm Light** day-trading theme.

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        REVISED OSTRA CHART WORKSPACE ARCHITECTURE                      │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ [Top Toolbar: Symbol XAUUSD | Timeframe 1m-W | Candles | Indicators fx | Alert | Trade]│
├──────────────┬──────────────────────────────────────────┬──────────────────────────────┤
│ LEFT TOOLBAR │ CENTRAL CHART WORKSPACE                  │ RIGHT-SIDE ANALYTICAL SUITE  │
│ (46px)       │ (Flexible Viewport Canvas)               │                              │
├──────────────┼──────────────────────────────────────────┼──────────────────────────────┤
│ • Crosshair  │ • Upper-Left Overlay Telemetry Header    │ A. WATCHLIST PANE (Top)      │
│ • Trendlines │   (XAUUSD · 1D · OANDA · ● Market open)  │   • Multi-Market Symbols     │
│ • Fib & Gann │ • Inline OHLC + % Change Real-Time Bar   │   • Last / Chg / Chg%        │
│ • Geometry   │ • One-Click BUY/SELL Dual Pill Bar       │   • 1-Click Synchronizer     │
│ • Annotation │ • Floating Favorite Tools Capsule        ├──────────────────────────────┤
│ • Position   │ • High-Precision Candlestick & Wick Grid │ B. INSTRUMENT DETAILS (Btm)  │
│ • Utilities  │ • Lower Dedicated Volume Histogram Pane  │   • Full Name & Provider     │
│   (Measure,  │ • Right Price Scale (3 Decimals: 3,652)  │   • Hero Price: 3,652.325 USD│
│    Magnet,   │ • Bottom Date Axis & Range Shortcut Strip│   • Volume vs 30D Ratio Bar  │
│    Lock)     │ • Collapsible Paper Trading Cockpit      │   • Real-Time News Headline  │
├──────────────┴──────────────────────────────────────────┴──────────────────────────────┤
│ [Far-Right Icon Rail (44px): Watchlist | Alerts | Object Tree | News | Calendar | Help]│
└────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Key Components Added & Layout Overhauls

### 2.1 Critical Addition: Dedicated Selected Instrument Details Panel
Immediately below the multi-market watchlist in the right analytical panel, we engineered the **Selected Instrument Details Panel**, modeled directly after the TradingView reference:
1. **Instrument Identity Header:** Ticker avatar icon (`Au` gold badge), Ticker code (`XAUUSD`), and quick utility actions (Compare, Set Alert, Pop out, More options).
2. **Descriptive Classification:** Full instrument name (`Gold Spot / U.S. Dollar`), exchange venue/data provider (`OANDA`), and asset category / instrument type (`Commodity · CFD`).
3. **Hero Price & Delta Telemetry:** Large high-contrast price display (`3,652.325 USD`), accompanied by absolute change (`+86.025`) and percentage change (`+2.41%`).
4. **Market Session Indicator:** Dynamic live dot status (`● Market open` / `● Market closed` / `● Market open (IST)` / `● Market open 24/7`).
5. **Volume Metrics & Visual Comparison Bar:** Side-by-side readout of current trading volume (`783.28K`) vs. 30-day average volume (`782.09K`), anchored by a proportional blue visual volume ratio bar (`78%`).
6. **Related Financial News Stream:** Curated news card displaying publication latency (`12 hours ago`), high-impact headline (*"Gold, Bonds, Toothpaste-Everything Is an AI Trade Now-Streetwise - WSJ"*), and a link to view expanded market events.

### 2.2 Left-Side Vertical Drawing Toolbar (~46px)
Replaced the basic placeholder toolbar with a categorized, compact toolset featuring custom professional SVG icons (eliminating all emoji placeholders) with corner flyout indicators:
- **Group 1 (Cursor & Selection):** Crosshair cursor, Pointer arrow.
- **Group 2 (Trend Lines):** Trend line (`/`), Horizontal line (`—`), Vertical line, Ray (`↗`), Extended line, Info line.
- **Group 3 (Fibonacci & Measurement):** Fibonacci retracement (`≡`), Fib extension, Price range, Date range.
- **Group 4 (Geometric & Patterns):** Rectangle / support-resistance box (`□`), Circle, Triangle, Parallel channel, Pitchfork.
- **Group 5 (Annotation & Brush):** Freehand brush (`✎`), Highlighter, Text annotation (`T`), Callout balloon.
- **Group 6 (Position Forecasting):** Long Position risk-reward calculator (`⇧`), Short Position calculator (`⇩`).
- **Group 7 (Utility Controls):** Measurement ruler (`📏`), Zoom in (`🔍+`), Magnet mode (`🧲`), Stay in drawing mode, Lock all drawings, Hide all drawings, Trash can (remove overlays).

### 2.3 Far-Right Vertical Icon Rail (~44px)
Engineered an independent fixed-width icon rail on the far-right border, separating panel navigation from data presentation:
- **Icons Included:** Watchlist, Alerts log, Object tree / Data window, Market Hotlists / News flow, Economic Calendar, Community Ideas, Public Chat, Notifications, and Help.
- **Panel Collapse Control:** Clicking the active Watchlist rail button instantly collapses the ~320px analytical panel to give 100% horizontal real estate to the chart canvas; clicking again restores the panel with smooth CSS transitions.

### 2.4 Top Chart Toolbar
Streamlined horizontal alignment with compact padding to remain fully functional across 1440px laptop and 1600px desktop viewports:
- Active symbol trigger with icon and status dot.
- Quick timeframe pills: `1m`, `5m`, `15m`, `1h`, `4h`, `D`, `W`.
- Chart style cycler (Candles, Line, Heikin Ashi).
- Indicators modal (`ƒx`), Price Alert launcher, Bar Replay simulator.
- History undo / redo controls.
- Unnamed layout cloud sync indicator, Search, Settings gear, Fullscreen, and Snapshot camera.
- Primary amber `Trade` CTA and collapsible `Cockpit` drawer toggle.

### 2.5 Chart Canvas & Market Telemetry Header
- **Upper-Left Canvas Header:** Dynamic full name (`Gold Spot / U.S. Dollar · 1D · OANDA`), status badges, real-time OHLC readout line (`O 3,640.200  H 3,665.100  L 3,630.500  C 3,652.325  +86.025 (+2.41%)`), and tick volume.
- **One-Click Instant Order Box:** Inline SELL (`3,652.150`), spread indicator (`35.0`), and BUY (`3,652.500`) dual buttons.
- **Floating Favorite Tools Capsule:** Draggable/clickable favorite capsule directly on the chart canvas (Trendline, Horiz line, Fib, Channel, Rectangle, Brush, Text, Clear).
- **Lower Volume Histogram Pane:** Dedicated lower canvas volume bars color-coordinated with candle direction, toggled via a quick-action eye icon.
- **High-DPI Price & Time Scales:** Right price axis with appropriate tick intervals formatted to sensible tick decimals (e.g. 3 decimal places for XAUUSD, 5 for EURUSD, 2 for BTC/NIFTY) and high-contrast current price marker badge.

---

## 3. Dynamic Synchronized Behavior

Selecting any symbol in the Watchlist (or via global `Ctrl+K` search or the top ticker strip) updates the entire platform state in real time:

| Watchlist Symbol | Category | Currency | Price Display | Decimals | Market Status | Dynamic News Headline |
|---|---|---|---|---|---|---|
| **XAUUSD** *(Default)* | Commodity CFD | USD | `3,652.325` | 3 | Market open | *"Gold, Bonds, Toothpaste-Everything Is an AI Trade Now-Streetwise - WSJ"* |
| **BTCUSD** | Crypto Spot | USD | `59,321.43` | 2 | Market open 24/7 | *"Bitcoin Consolidates Near Institutional Support as Global ETF Inflows Rebound"* |
| **ETHUSD** | Crypto Spot | USD | `1,635.45` | 2 | Market open 24/7 | *"Ethereum Gas Fees Drop to Multi-Month Low Amid Rapid Layer-2 Adoption"* |
| **SOLUSD** | Crypto Spot | USD | `70.293` | 3 | Market open 24/7 | *"Solana DeFi Velocity Surges as Decentralized Exchange Volumes Expand"* |
| **NIFTY 50** | Indian Index | INR | `24,150.50` | 2 | Market open (IST) | *"Nifty Climbs Toward 24,500 on Heavy Foreign Institutional Inflows in IT & Banks"* |
| **BANKNIFTY** | Indian Index | INR | `51,840.90` | 2 | Market open (IST) | *"Private Banking Giants See Mild Profit Booking Following Strong Earnings Run"* |
| **RELIANCE** | Indian Equities | INR | `₹1,268.40` | 2 | Market open (IST) | *"Reliance Green Energy Expansion Gains Traction with New Global Technology Partnership"* |
| **AAPL** | US Equities | USD | `234.90` | 2 | Market closed | *"Apple Previews Silicon Architecture Innovations Ahead of Worldwide Developer Keynote"* |
| **NVDA** | US Equities | USD | `142.20` | 2 | Market closed | *"Accelerated AI Server Shipments Push Semiconductor Index to Fresh Record Highs"* |
| **EURUSD** | Forex Pair | USD | `1.05425` | 5 | Market open (OTC) | *"European Central Bank Reaffirms Data-Dependent Stance as Inflation Normalizes"* |
| **CRUDEOIL** | Commodity Futures| USD | `68.90` | 2 | Market open | *"Energy Traders Weigh Global Inventory Builds Ahead of Monthly OPEC Production Review"* |

---

## 4. Theme Consistency & Visual Validation

- **Amber Dark (`#0B0B0D`):** Preserved 100% of the approved nocturne cockpit tokens, making bullish jade green (`#22C98B`) and bearish red (`#F05B68`) stand out crisply with high contrast.
- **Warm Light (`#F5F6F8`):** All new components (Selected Instrument Details, Floating Favorite Capsule, Volume Histogram, Far-Right Rail) adapt instantaneously without page reloads or layout shift.
- **Multi-Viewport Captures Completed:**
  - `workspace_1600x900_dark.png` (Desktop 1600×900 Amber Dark)
  - `workspace_1600x900_light.png` (Desktop 1600×900 Warm Light)
  - `workspace_1440x900_dark.png` (Laptop 1440×900 Amber Dark)
  - `workspace_1440x900_light.png` (Laptop 1440×900 Warm Light)
  - `workspace_768px_tablet.png` (Tablet 768×1024)
  - `workspace_390px_mobile_dark.png` (Mobile 390×844 Dark)
  - `workspace_390px_mobile_light.png` (Mobile 390×844 Light)

---

## 5. Demonstration Scope & Next Steps

- **Demonstration Data:** All quotes, volumes, news headlines, and order fills are illustrative demo data engineered for visual and interaction approval.
- **Production Gate:** All prototype code remains self-contained inside `05_OSTRA_Website_Visual_Demo.html`. No production backend or live broker APIs have been initialized, awaiting explicit user design sign-off.
