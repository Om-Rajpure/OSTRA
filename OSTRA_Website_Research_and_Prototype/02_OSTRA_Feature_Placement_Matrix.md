# OSTRA Feature Placement Matrix & Information Architecture

**Document Reference:** OSTRA-FPM-02  
**Target:** OSTRA Multi-Market Trading & Technical Analysis Platform  
**Date:** November 30, 2026

---

## 1. Feature Placement Matrix

This matrix maps every major TradingView feature, its operational reality, and its strategic placement within the OSTRA platform architecture.

| # | Feature Name | Purpose | Target Persona | TradingView Location | TV Navigation Path | Entry Link/Button | Expected Interaction | Auth Req. | OSTRA Importance | Recommended OSTRA Location |
|---|---|---|---|---|---|---|---|---|---|---|
| **1** | **Advanced Candlestick Chart** | Core technical price action visualization | Technical analysts, swing traders, scalpers | Standalone app `/chart/` | Main Nav → Products → Supercharts | `Launch chart` | Full-screen interactive canvas; zoom, scroll, hover crosshair, interval switch | None for guest view; Auth for saving | **Critical** | Main Workspace View (`/chart/` & Hero preview) |
| **2** | **Multi-Timeframe Engine** | Switch from intraday (1m-15m) to swing (1D-1W) | All traders | Chart top toolbar & bottom quick bar | Chart → Top Toolbar → Interval | `15m`, `1h`, `1D` pill | Click opens dropdown with categorized intervals + custom interval builder | None | **Critical** | Chart Top Toolbar & Quick Interval Strip |
| **3** | **Left Drawing Toolbar** | Trendlines, Fibonacci, geometric zones, annotations | Chartists & technical traders | Chart left sidebar (14 categories) | Chart → Left Dock | Icon buttons (Line, Fib, Text, Ruler) | Click tool, cursor enters drawing mode; click & drag on canvas to plot shapes | None (local cache); Auth to cloud-sync | **Critical** | Chart Left Vertical Dock (`48px` wide) |
| **4** | **Technical Indicators (Built-ins)** | Mathematical price analysis (RSI, MACD, EMA, BB) | Technical analysts, quantitative traders | Chart top toolbar modal | Chart → Top Toolbar → Indicators | `Indicators` (ƒx icon) | Modal search list; clicking applies indicator as an overlay or separate lower pane | None for up to 3; Auth/Paid for >3 | **Critical** | Chart Top Toolbar Modal + Quick Indicator bar |
| **5** | **Multi-Chart Grid Layouts** | View 2 to 8 symbols/timeframes simultaneously | Pro traders & multi-asset analysts | Chart top toolbar | Chart → Top Toolbar → Layout | `Layout` (grid icon) | Grid picker (1x2, 2x2, 3x2); synchronizes crosshair, symbol, and interval | Paid in TV; Auth in OSTRA | **High** | Chart Top Toolbar Layout Picker |
| **6** | **Global Multi-Asset Symbol Search** | Search tickers across NSE, BSE, US, Crypto, FX | All users | Top header & Chart top toolbar | Header / Chart → Search | `Search (Ctrl+K)` | Pop-up modal with asset tabs, query highlighting, and 1-tap watchlist toggle | None | **Critical** | Global Header + Chart Top Left Pill |
| **7** | **Multi-Asset Watchlists** | Track favorite tickers with live prices & deltas | All users | Chart right sidebar & mobile Home | Chart → Right Dock → Watchlist | `Watchlist` icon | Collapsible sections by asset class; live bid/ask, % change, swipe/click actions | None for demo list; Auth for custom | **Critical** | Chart Right Dock + Homepage Ticker strip |
| **8** | **Symbol Fundamentals & Quotes** | High-level market metrics, EPS, P/E, 52W range | Investors & fundamental analysts | Chart right dock lower half & `/symbols/` | Watchlist → Symbol row click | Symbol row / Details drawer | Expanding bottom sheet / side drawer showing live quotes, stats, and mini-chart | None | **High** | Chart Right Drawer / Market Details sheet |
| **9** | **Real-Time Price & Indicator Alerts** | Notify when technical or price levels are breached | Busy traders & active investors | Chart top bar & right dock | Chart → Top Bar → Alert | `Alert` (alarm clock icon) | Modal with condition builder (Symbol, Crossing, Value, Frequency, Webhook/SMS) | Sign-up Required | **Critical** | Chart Top Bar + Right Dock Alert Center |
| **10** | **Stock Screener (NSE, BSE, US)** | Filter thousands of stocks by technical & fundamental metrics | Stock pickers & swing traders | Standalone page `/screener/` | Main Nav → Products → Screeners | `Screeners` dropdown | Full-page responsive sortable table with preset filters (Top Gainers, Oversold RSI) | None for basic; Auth for custom filters | **Critical** | Dedicated Page (`/screener/`) & Chart split |
| **11** | **Crypto & Forex Screener** | Scan crypto coins and FX currency pairs | Crypto & FX traders | `/crypto-screener/`, `/forex-screener/` | Main Nav → Products → Screeners | `Crypto / Forex Screener` | Sortable multi-column table with 24h volume, volatility, technical rating | None | **High** | Screener Page Asset Tabs |
| **12** | **Market Heatmaps (Treemaps)** | Visual sector performance at a glance | Investors & macro analysts | `/heatmap/stock/` | Main Nav → Products → Heatmaps | `Heatmaps` dropdown | S&P 500 / Nifty 50 treemap sized by market cap, colored green/red by daily change | None | **High** | Markets Overview Hub (`/markets/`) |
| **13** | **Economic & Earnings Calendar** | Track high-impact macro events & company reports | Event-driven & macro traders | Chart right dock & `/economic-calendar/` | Main Nav → Products → Calendars | `Calendars` icon | Interactive schedule with country flags, volatility stars (1-3), consensus/actual | None | **High** | Right Dock Drawer & Markets Hub |
| **14** | **Paper Trading Engine** | 0-risk simulated trading with virtual balance | Beginners & strategy testers | Chart bottom panel & modal | Chart → Bottom Bar / `Trade` | `Paper Trading` / `Buy/Sell` | Floating order ticket (Market, Limit, Stop); real-time PnL & margin ledger | Sign-up required | **Critical** | Chart Bottom Panel & Order Sheet |
| **15** | **Direct Broker Connectivity** | Live execution via verified broker accounts | Live active traders | Chart bottom panel | Chart → Bottom Bar → Trading Panel | `Connect Broker` | OAuth / API key connection sheet to Dhan, Upstox, Interactive Brokers | Account + Broker auth | **High (Stage 2)** | Trading Panel Broker Tab |
| **16** | **Trading Ideas & Community Stream** | Share chart analysis, forecasts, and setups | Community learners & social traders | Standalone `/ideas/` & Chart dock | Main Nav → Community → Ideas | `Community` | Feed of cards with interactive chart snapshots, Long/Short tags, author badges | None to read; Auth to publish | **Medium** | Community Page (`/community/`) |
| **17** | **Pine Script / Custom Indicators** | Code algorithmic indicators and backtests | Pro coders & quant traders | Chart bottom drawer (Pine Editor) | Chart → Bottom Panel → Pine Editor | `Pine Editor` | In-browser code editor with syntax highlighting, compiler, and "Add to chart" | None for public; Auth to save | **Medium (Stage 2)** | Tools Hub / Chart Script Console |
| **18** | **Theme System (Dark ⇄ Light)** | Adapt display ergonomics to day/night environments | All users | User profile menu & Chart menu | User Menu → Dark Theme Toggle | Theme Switcher | Instant swap between Amber Dark and Warm Light without page reload | None | **Critical** | Main Header Pill + Chart Settings Menu |
| **19** | **Market Session Intelligence** | Indicate whether market is Open, Closed, or OTC | Multi-market traders | Chart header & Watchlist badges | Automatic indicator on symbol | `LIVE` / `CLOSED` / `OTC` | Color-coded status badge (`#22C98B` dot for LIVE, `#929AAA` moon for CLOSED) | None | **Critical** | Chart Header & Watchlist Rows |
| **20** | **Learning Academy & Tutorials** | Educational guides on technical analysis and tools | Beginners & intermediate traders | Help Center & `/learn/` | Main Nav → More → Knowledge Base | `Learn` / `Guides` | Filterable article catalog, video tutorials, and interactive tool walkthroughs | None | **Medium** | Learning Hub (`/learn/`) |

---

## 2. Feature Hierarchy & Architectural Separation

A fundamental design decision is establishing a clean distinction between the **Public Marketing Website** and the **Interactive Trading Application Workspace**.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           OSTRA ARCHITECTURE SEPARATION                     │
├──────────────────────────────────────┬──────────────────────────────────────┤
│    PUBLIC WEBSITE (MARKETING & DISCOVERY)    │      TRADING APPLICATION (WORKSPACE) │
├──────────────────────────────────────┼──────────────────────────────────────┤
│ • Full Marketing Header & Mega-Menus │ • Zero Marketing Header / Distractions│
│ • High-Conversion Hero & CTAs        │ • 100% Viewport-Filling Terminal     │
│ • Multi-Market Educational Overviews │ • Real-Time Candlestick Canvas       │
│ • Standalone Screener & Heatmap Hubs │ • 14 Drawing Toolsets (Left Bar)     │
│ • Community Ideas & Trading Academy  │ • Multi-Timeframe Quick Strip        │
│ • Global Marketing 4-Column Footer   │ • Watchlists & Alert Manager (Right) │
│ • SEO-Optimized Semantic Markup      │ • Paper Order Ticket & Ledger (Bottom)│
└──────────────────────────────────────┴──────────────────────────────────────┘
```

### A. Primary Navigation (Public Website Header)
1. **OSTRA Brand Lockup:** Geometric Hexagon Monogram + Rajdhani Wordmark.
2. **Markets (`/markets/`):** Indian Equities (NSE/BSE), US Stocks, Crypto 24/7, Forex & Gold, Commodities.
3. **Products (`/products/`):** Supercharts Terminal, Multi-Market Screeners, Heatmaps, Economic Calendars.
4. **Tools (`/tools/`):** Paper Trading Engine, Technical Alert Hub, Strategy Tester.
5. **Community (`/community/`):** Trading Ideas, Top Analysts, Script Marketplace.
6. **Learn (`/learn/`):** Chart School, Technical Analysis Guides, Platform Walkthroughs.
7. **Search (`Ctrl+K`):** Global symbol search pill.
8. **Theme Toggle:** Amber Dark ⇄ Warm Light icon toggle.
9. **Sign In / Launch Terminal (CTA):** Primary Amber CTA button leading into the trading workspace.

### B. Trading Workspace Navigation (`/chart/` Terminal Layout)
- **Top App Bar (`48px`):** Symbol selector with session badge (`NIFTY 50 • LIVE`), Timeframe selector (`1m` to `1W`), Chart Style (`Candles`, `Line`, `Heikin Ashi`), Indicators button (`ƒx`), Compare button, Undo/Redo, Save layout, Layout grid, Fullscreen, and Theme Toggle.
- **Left Vertical Toolbar (`48px`):** 14 grouped technical drawing categories with icon flyouts.
- **Center Canvas (`Flexible`):** Candlestick charting engine with crosshair, dynamic OHLC readout, inline Buy/Sell quick buttons, and volume bars.
- **Bottom Bar (`36px` to `200px` collapsible):** Timeframe range presets (`1D`, `5D`, `1M`, `1Y`, `ALL`) + collapsible Paper Trading Terminal (`Positions`, `Orders`, `History`).
- **Right Dock (`48px` icon bar expanding to `320px` drawer):** Multi-Asset Watchlist, Quote & Fundamentals summary, Alerts Manager, Economic Calendar, and Object Tree.
