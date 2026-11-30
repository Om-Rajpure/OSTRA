# TradingView Android — Navigation Map

## 1. Global Navigation Architecture

TradingView uses a **persistent 5-tab Bottom Navigation Bar** (`52.0 dp` height + `16.0 dp` system gesture inset = `68.0 dp` total) hosted inside a `ViewPager` (`main_tv`). In **landscape**, this bar compacts into a **`36.0 dp` horizontal icon+label bar** (and can optionally be auto-hidden on the Chart tab via `Settings → Chart → Hide the tab bar`).

```
+-------------------------------------------------------------------------+
|                       TRADINGVIEW ANDROID SHELL                         |
+-------------+-------------+---------------+---------------+-------------+
|  Watchlist  |    Chart    |    Explore    |   Community   |    Menu     |
|  @(108,2252)| @(324,2252) |  @(540,2252)  |  @(756,2252)  | @(972,2252) |
+-------------+-------------+---------------+---------------+-------------+
```

---

## 2. Screen-to-Screen Flow Map

```
[Watchlist Tab]
  ├── Tap Search icon (top-right) ──────────────► [Symbol Search (Full-screen)]
  │                                                  ├── Tap '+' ──► Adds to Watchlist (stays in Search)
  │                                                  └── Tap row ──► [Instrument Details Sheet]
  ├── Tap '...' (top-left) ─────────────────────► [Watchlist Dropdown Menu] (Alert / Edit / Sort / News)
  ├── Tap List Chip / Catalog icon ─────────────► [Watchlist Selector / Add List]
  ├── Swipe Left on Symbol Row ─────────────────► Reveals [Chart/Trade] [Alert] [Remove]
  └── Tap Symbol Row ───────────────────────────► [Instrument Details Bottom Sheet]
                                                     ├── Tap Alert pill ──► Create Alert flow
                                                     ├── Tap Expand [ ] ──► [Chart Tab] (loads symbol)
                                                     ├── Tap 'Trade' ────► [Chart Tab] + [Order Ticket / Error Dialog]
                                                     └── Tabs: Overview / News / Minds / Ideas

[Chart Tab] (WebView Canvas + Native Bottom Toolbar)
  ├── Drag/Scroll Bottom Symbol Wheel ──────────► Switches chart symbol across Watchlist items
  ├── Tap Interval ('15m') ─────────────────────► [Date Range & Interval Bottom Sheet]
  ├── Tap Pencil Icon ──────────────────────────► [Drawings Bottom Sheet] ──► Pins/Activates tool
  ├── Tap Order/Trade Icon ─────────────────────► [Order Ticket Sheet] (or Non-tradable dialog)
  ├── Tap 'TV' Square Icon ─────────────────────► [Paper Trading Portfolio Sheet] (Positions/Orders/History)
  ├── Tap '...' Icon ───────────────────────────► [Analysis Hub Bottom Sheet]
  │                                                  ├── Chart settings ──► [7-Category Chart Settings Modal]
  │                                                  ├── Indicators ──────► [Indicators Picker Sheet] ──► [Detail]
  │                                                  ├── Paper Trading ───► [Paper Trading Portfolio Sheet]
  │                                                  └── Layout / Compare / Alerts / Bar Replay
  └── Rotate Device to Landscape ───────────────► [Adaptive Landscape Chart] (12-icon toolbar + horizontal fav bar)

[Explore Tab]
  ├── Tap Search icon ──────────────────────────► [Symbol Search]
  ├── Tap 'News' / 'Top Stories' ───────────────► News Reader / Feed
  ├── Tap 'Calendar' ───────────────────────────► [Economic Calendar]
  ├── Tap 'Brokers' ────────────────────────────► Broker Directory / Connection
  ├── Filter Tabs (Overview / Stocks / Crypto / Futures) ──► Updates 2-row sparkline carousel
  └── Tap Sparkline Card ───────────────────────► [Instrument Details Sheet]

[Community Tab]
  ├── Tabs: For you / Editors' picks / Following
  ├── Tap Symbol Chip on Idea Card ─────────────► Opens Instrument / Chart
  └── Tap Idea Card ────────────────────────────► Full Idea Detail

[Menu Tab]
  ├── Tap Inbox Bell (top-left) ────────────────► [Inbox / Notifications]
  ├── Tap Settings Gear (top-right) ────────────► [App Settings]
  │                                                  ├── Theme / Keep Screen On
  │                                                  ├── Watchlist / Chart (landscape tab bar, haptics)
  │                                                  ├── Push-notifications / Language / Contact info
  │                                                  └── Delete account ──► [Confirmation Screen]
  └── Tap Subscription / Black Friday ──────────► [Paywall] ──► [Google Play Billing Sheet]
```

---

## 3. Navigation Patterns & Key Takeaways for OSTRA

1. **Two-Step vs. Direct Chart Entry:** Tapping a Watchlist row opens the **Instrument Details Sheet** first (with a dedicated `[ ]` Expand button to jump into the full Chart), whereas swiping left or tapping the **Chart tab** goes directly into the full canvas. This protects casual price-checkers from accidental chart-canvas panning while keeping traders 1 swipe/tap away.
2. **Chart-Adjacent Context Preservation:** Both **Order Ticket** and **Paper Trading Portfolio** open as bottom sheets *over* the live Chart WebView (`~36%` of the chart stays visible above the Order Ticket), so traders never lose price context when entering SL/TP or order size.
3. **Scroll-Wheel Symbol Switching on Chart:** Keeping a 3-line mini symbol wheel (`SPX` / `NDQ` / `DJI`) right inside the bottom chart toolbar lets users cycle through Watchlist charts without leaving the Chart tab.
4. **Watch-Out (Modal Stack Trap):** Opening nested full-height bottom sheets inside the Chart tab (`Analysis Hub` → `Indicators` → `Editors' picks` → `Indicator Detail`) can leave stacked modals behind even when switching bottom tabs, requiring explicit `X` close taps rather than `Back` or tab switching. OSTRA should use clean single-level sheets or explicit route management.
