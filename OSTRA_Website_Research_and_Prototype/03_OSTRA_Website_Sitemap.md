# OSTRA Complete Website Sitemap & Information Architecture

**Document Reference:** OSTRA-SITEMAP-03  
**Target:** OSTRA Multi-Market Trading & Technical Analysis Platform  
**Date:** November 30, 2026

---

## 1. Global Sitemap Overview

```
OSTRA PLATFORM
├── 1. PUBLIC MARKETING & DISCOVERY WEBSITE (Global Header + Marketing Nav + Footer)
│   ├── 1.1 Homepage (/)
│   │   ├── Hero Section (Value proposition, primary CTA, secondary CTA)
│   │   ├── Real-Time Streaming Ticker Strip (NSE/BSE, US, Crypto, FX, Commodities)
│   │   ├── Interactive Terminal Preview (Live demo chart with timeframes & indicators)
│   │   ├── Bento Grid Feature Discovery (Precision charting, alerts, multi-market)
│   │   ├── Multi-Market Coverage Hub (Indian Stocks, US, Crypto, Forex, Metals)
│   │   ├── Screener & Heatmap Teaser (Top movers & visual sector breakdown)
│   │   ├── Zero-Risk Paper Trading Showcase (Simulated execution engine)
│   │   ├── Community Analysis & Ideas Stream (Top trader setups & insights)
│   │   ├── Trust, Speed & Data Credibility Metrics (Sub-millisecond execution, feeds)
│   │   ├── High-Conversion Final CTA Banner
│   │   └── Global 4-Column Directory Footer
│   │
│   ├── 1.2 Markets Hub (/markets/)
│   │   ├── Overview (/markets/)
│   │   ├── Indian Equities (/markets/india/) [NSE NIFTY 50, BSE SENSEX, F&O]
│   │   ├── US Equities (/markets/us/) [S&P 500, NASDAQ 100, NYSE]
│   │   ├── Cryptocurrency (/markets/crypto/) [BTC, ETH, Altcoins, 24/7]
│   │   ├── Forex & Currencies (/markets/forex/) [EURUSD, GBPUSD, USDINR]
│   │   ├── Commodities & Metals (/markets/commodities/) [Gold XAUUSD, Crude Oil, Silver]
│   │   └── Sector Heatmaps (/markets/heatmaps/)
│   │
│   ├── 1.3 Products Hub (/products/)
│   │   ├── Supercharts (/products/supercharts/) [Core web charting suite]
│   │   ├── Multi-Market Screeners (/products/screeners/) [Stock, Crypto, FX]
│   │   ├── Economic & Earnings Calendars (/products/calendars/)
│   │   └── Desktop & Mobile Apps (/products/apps/) [Android, iOS, Windows, macOS]
│   │
│   ├── 1.4 Tools Hub (/tools/)
│   │   ├── Paper Trading Simulator (/tools/paper-trading/)
│   │   ├── Real-Time Alert Engine (/tools/alerts/)
│   │   ├── Strategy Backtester (/tools/backtester/)
│   │   └── Custom Script Console (/tools/scripting/)
│   │
│   ├── 1.5 Community Hub (/community/)
│   │   ├── Trading Ideas Feed (/community/ideas/)
│   │   ├── Top Analysts & Rankings (/community/analysts/)
│   │   └── Indicator & Script Repository (/community/scripts/)
│   │
│   ├── 1.6 Learning Academy (/learn/)
│   │   ├── Getting Started Guide (/learn/getting-started/)
│   │   ├── Technical Analysis School (/learn/technical-analysis/)
│   │   ├── Multi-Market Trading Guides (/learn/market-guides/)
│   │   └── Platform Video Tutorials (/learn/tutorials/)
│   │
│   └── 1.7 Account & Legal Gateways
│       ├── Sign In Modal / Page (/auth/login/)
│       ├── Create Free Account (/auth/register/)
│       ├── Terms of Service (/legal/terms/)
│       ├── Privacy Policy (/legal/privacy/)
│       └── Market Data Disclaimers (/legal/disclaimers/)
│
└── 2. TRADING APPLICATION WORKSPACE (/chart/ or /app/) [100vh Full-Bleed Terminal]
    ├── 2.1 Terminal Header Bar (48px)
    │   ├── OSTRA Monogram + Back to Portal link
    │   ├── Symbol Selector Pill (NIFTY 50 / AAPL / BTCUSDT + Session Status Badge)
    │   ├── Timeframe Quick Strip (1m, 5m, 15m, 1h, 4h, 1D, 1W)
    │   ├── Chart Style Selector (Candlestick, Line, Area, Heikin Ashi)
    │   ├── Technical Indicators Modal Launcher (ƒx button)
    │   ├── Symbol Comparison Overlay Modal (+)
    │   ├── Undo / Redo History Controls
    │   ├── Layout Template & Multi-Chart Grid Switcher
    │   ├── Fullscreen Toggle
    │   └── Ambient Theme Switcher (Amber Dark ⇄ Warm Light)
    │
    ├── 2.2 Left Drawing Tools Toolbar (48px)
    │   ├── Cursor Selection (Crosshair, Dot, Arrow)
    │   ├── Trend Lines & Rays (Trendline, Horizontal Line, Vertical Line)
    │   ├── Fibonacci & Gann Retracements
    │   ├── Geometric Shapes & Zones (Rectangle, Brush, Circle)
    │   ├── Text & Price Labels (Annotation, Balloon, Callout)
    │   ├── Position Prediction Calculators (Long Position, Short Position)
    │   ├── Measurement Ruler & Bar Counter
    │   ├── Magnet Mode & Drawing Lock
    │   └── Delete & Trash Controls
    │
    ├── 2.3 Interactive Candlestick Canvas (Central Viewport)
    │   ├── High-DPI Candlestick & Volume Renderer
    │   ├── Dynamic Cursor Crosshair & OHLC Header Telemetry
    │   ├── Inline One-Click Trading Action Pills (Buy / Sell)
    │   └── Time & Price Axis Scaling with Zoom & Drag
    │
    ├── 2.4 Bottom Telemetry & Paper Trading Drawer (Collapsible 36px–240px)
    │   ├── Range Presets (1D, 5D, 1M, 3M, 1Y, 5Y, ALL)
    │   ├── Timezone Selector (IST / UTC / EST)
    │   └── Collapsible Paper Trading Cockpit
    │       ├── Summary KPIs (Unrealized PnL, Realized PnL, Equity, Available Margin)
    │       ├── Positions Tab (Open trades, Entry, Current, PnL %, Close action)
    │       ├── Orders Tab (Limit, Stop, Pending triggers)
    │       └── Order History & Execution Log
    │
    └── 2.5 Right Analytical Dock & Flyout Drawers (48px icon bar → 320px drawer)
        ├── Multi-Asset Watchlist Drawer (Collapsible asset groups & live quotes)
        ├── Symbol Details & Fundamentals Sheet (Market stats, P/E, 52W range)
        ├── Real-Time Alert Manager Drawer (Active alerts & triggered log)
        ├── Live Macro Economic Calendar Drawer
        └── Order Ticket Modal (Market/Limit/Stop, Units/Lots sizing, TP/SL brackets)
```

---

## 2. Public Marketing Website Navigation & Page Hierarchy

### Primary Navigation Architecture
- **Logo / Home:** OSTRA Hexagon Brandmark + Rajdhani Wordmark.
- **Markets:** Mega-menu displaying:
  - *Indian Equities:* NIFTY 50, BSE SENSEX, Sector Indices, Bank NIFTY.
  - *US Markets:* S&P 500, NASDAQ, Dow Jones, Magnificent 7.
  - *Crypto:* Bitcoin, Ethereum, Solana, DeFi, 24/7 perpetuals.
  - *Forex & Metals:* EUR/USD, GBP/USD, USD/INR, Gold (XAU/USD), Silver.
  - *Commodities:* Crude Oil (Brent/WTI), Natural Gas, Copper.
- **Products:** Direct links to Supercharts Terminal, Stock & Crypto Screeners, Heatmaps, and Economic Calendar.
- **Tools:** Paper Trading Simulator, Technical Alert System, and Backtester.
- **Community:** Trading Ideas, Public Chart Setups, and Top Rated Indicators.
- **Learn:** Beginner Guides, Technical Analysis Modules, and Video Tutorials.
- **Utility Actions (Header Right):**
  - Search Icon / Pill (`Ctrl+K`).
  - Theme Toggle Switch (`Amber Dark` ⇄ `Warm Light`).
  - `Sign In` text link.
  - `Launch Terminal` (Primary Amber CTA button).

---

## 3. User Conversion Journeys & Funnels

```
Visitor Entry (Search, Ad, Social)
       │
       ▼
OSTRA Homepage (/)
  ├── Path A: Direct Engagement ──► Instant Live Demo Chart ──► "Launch Terminal" CTA ──► /chart/ Workspace
  ├── Path B: Market Explorer   ──► Clicks NIFTY 50 / AAPL  ──► Symbol Details Sheet  ──► /chart/?symbol=...
  ├── Path C: Tool Seeker       ──► Screener / Heatmap      ──► Sorts Top Gainers     ──► /chart/?symbol=...
  └── Path D: Learner           ──► Community Ideas / Academy──► Reads Setup          ──► Copy to My Chart
```

1. **The Instant-Chart Funnel:** Visitors clicking "Launch Terminal" or any chart preview bypass marketing friction and enter the `/chart/` workspace immediately in guest mode with realistic streaming data.
2. **The Discovery-to-Analysis Funnel:** A user browsing the Stock Screener or Markets Overview clicks any ticker row (e.g., `RELIANCE` or `NVDA`), which launches the full charting terminal with that exact symbol pre-loaded and indicators intact.
3. **The Paper-Trading Conversion Hook:** When a user clicks `Buy` or `Sell` in the terminal, an interactive Order Ticket opens. Executing a simulated order creates an active guest session; a lightweight non-blocking sign-up modal offers to save portfolio history to a free cloud account.
