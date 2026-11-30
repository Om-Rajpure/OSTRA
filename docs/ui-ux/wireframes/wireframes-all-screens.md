# OSTRA — Stage 2: Low-Fidelity Wireframes (All 18 Screens + Interaction States)

**Reference Viewport:** `360 × 800 dp` Portrait (`28 dp` Status Bar, `16 dp` Outer Margins, `56 dp` + `16 dp` Bottom Nav) and `793 × 360 dp` Landscape.  
**Visual Gallery:** Open [`wireframes-gallery.html`](wireframes-gallery.html) for side-by-side architectural wireframe plates.

---

## Group A — Entry & Authentication (Screens 1–3)

### WF-01: Splash Screen (`360 × 800 dp`)
```
+------------------------------------------+
| [Status Bar: 28 dp]                      |
|                                          |
|              (72 x 72 dp)                |
|             [ OSTRA MARK ]               |
|             O S T R A (28sp)             |
|       MULTI-MARKET TRADING COCKPIT       |
|                                          |
|         [===--------] (120x2 dp)         |
|           v1.0 · Amber Dark              |
+------------------------------------------+
```
- **Component Placement & Dimensions:** Centered emblem (`72 × 72 dp`), wordmark (`28 sp`), tagline (`11 sp`), bottom-anchored progress line (`120 × 2 dp`, `48 dp` above bottom inset).
- **Information Hierarchy:** Brand identity first → cold-start hydration indicator.
- **Navigation Controls:** Automatic redirect (`800 ms`) to `Onboarding` (first launch) or `Markets` / `Chart` (returning user).
- **Section Purpose:** Reassure launch readiness without heavy splash artwork.

### WF-02: Onboarding (`360 × 800 dp` — States: Slide 1, Slide 2, Slide 3)
```
+------------------------------------------+
| [Status: 28 dp]                          |
| [Top Bar: 52 dp]           [Skip (48dp)] |
|                                          |
| +--------------------------------------+ |
| |  Hero Wireframe Card (328 x 300 dp)  | |
| |  [Vector Diagram: 3 Market Sessions] | |
| +--------------------------------------+ |
|                                          |
|   Headline (26sp, 2 lines max)           |
|   Supporting concise copy (14sp, 2-3 ln) |
|                                          |
|   [====] [o] [o]  (Pager Dots: 24 dp)    |
|   [   Continue / Start Exploring (48dp)] |
|   [   Already have an account? Sign In ] |
+------------------------------------------+
```
- **Navigation Controls:** Swipeable pager + `Skip` (top-right `48 × 48 dp` hit) + `Continue` primary CTA (`328 × 48 dp`) + `Sign In` link (`44 dp` hit).
- **Section Purpose:** Educate on OSTRA's 3-market scope, zero-clutter charts, and simulated paper engine before entering the shell.

### WF-03: Login / Registration & Progressive Guest Gate (`360 × 800 dp`)
```
+------------------------------------------+
| [<- Back (48dp)]   OSTRA   [Guest Mode]  |
| +--------------------------------------+ |
| | [ Sign In ]      |  Create Account   | | (40 dp segmented)
| +--------------------------------------+ |
| [ Email Input (328 x 48 dp)            ] |
| [ Password / OTP Input (328 x 48 dp)   ] |
| [ Forgot password? ]     [Use Email OTP] |
| [        Continue (328 x 48 dp)        ] |
| ------------ OR CONTINUE WITH ---------- |
| [   Continue with Google (328 x 48dp)  ] |
| [   Continue as Guest (Demo Mode) 48dp ] |
+------------------------------------------+
```
- **Interaction States:** `Sign In` vs `Create Account` mode; inline `#F05B68` validation error state under inputs; Guest Bottom Sheet variant (`58%` height) triggered only if guest user taps Cloud Sync / Watchlist Backup.
- **Purpose:** Frictionless entry for evaluation while supporting cloud persistence.

---

## Group B — Markets, Watchlist, Search & Details (Screens 4–7)

### WF-04: Home / Market Overview (`360 × 800 dp` — States: Live, Loading Skeleton, Offline Banner)
```
+------------------------------------------+
| MARKETS (26sp)      [Search 48] [Bell 48]| (52 dp Top Bar)
| [India NSE ] [FX & Gold ] [Crypto 24/7 ] | (84 dp Session Strip)
| [Paper Equity: $100,482 (+0.48%)  View >]| (52 dp Account Bar)
|------------------------------------------|
| [Core List v] [FX] [Crypto] [+] [More]   | (44 dp List Controls)
| INSTRUMENT       24H TREND    PRICE/CHG% | (28 dp Table Header)
| v FOREX & GOLD (3)                       | (40 dp Section)
| [EU] EURUSD   /\/\/\    1.09325  +0.42%  | (64 dp Row)
| [AU] XAUUSD   /\/\/\   2,648.35  +0.54%  | (64 dp Row)
| v CRYPTOCURRENCY (2)                     |
| [BT] BTCUSDT  /\/\/\  96,420.50  +2.18%  | (64 dp Row)
| v INDIA NSE (2)  [CLOSED · 15:30 IST]    |
| [RE] RELIANCE ------  ₹1,294.40  -0.31%  | (64 dp Row)
+------------------------------------------+
| [Markets] [Explore] [Chart] [Port] [Prof]| (56+16 dp Bottom Nav)
+------------------------------------------+
```
- **States:**
  - *Skeleton State:* Replaces session cards and 64 dp rows with matched placeholder silhouettes.
  - *Stale/Offline State:* `40 dp` inline non-blocking reconnect banner beneath Top Bar.
- **Purpose:** Instant multi-session orientation + zero-ad Watchlist scanning.

### WF-05: Watchlist — Swipe Actions & Manage Lists Sheet
```
[Swipe Left State on 64 dp Row]
| [AU] XAUUSD   2,648.35 | [Chart 64] [Alert 64] [Del 64] |

[Manage Watchlists Bottom Sheet (60% height)]
| === (Drag Handle 36x4 dp) ===            |
| Manage Watchlists              [+ New]   |
| (*) Core Multi-Asset (9)       [Edit]    |
| ( ) India NSE & Indices (6)    [Edit]    |
| ( ) Scalp FX & Gold (4)        [Edit]    |
```
- **Interaction:** Left swipe exposes 3 × `64 × 64 dp` action squares; tapping `List Selector` opens single-level list manager sheet.

### WF-06: Instrument Search (`360 × 800 dp` — States: Empty/Explore, Active Query + Multi-Venue Expand)
```
+------------------------------------------+
| [Search ticker, pair, company... (48dp)] | (Sticky Pill)
| [All] [India NSE] [FX & Gold] [Crypto]   | (36 dp Chips)
|------------------------------------------|
| RECENT: [XAUUSD] [BTCUSDT] [RELIANCE]    |
|------------------------------------------|
| [BT] BTCUSDT  Tether/BTC  96,420  [v][+] | (64 dp Row)
|   ├── BINANCE Spot   96,420.50    [+]    | (48 dp Expanded)
|   └── BYBIT Perp     96,431.00    [+]    | (48 dp Expanded)
| [NI] NIFTY 50 NSE Index   24,182  [ ]    | (Non-tradable tag)
+------------------------------------------+
```
- **Purpose:** Unified discovery across venues with expandable chevron (`v`) and inline 1-tap `+`/`✓` watchlist toggle without leaving search.

### WF-07: Instrument Details (`72%`–`90%` Bottom Sheet over Markets/Search)
```
+------------------------------------------+
| === (36x4 dp) ===                        |
| [AU] XAUUSD · OTC  [LIVE]      [★] [×]   | (48 dp Header)
| 2,648.35  +14.20 (+0.54%)                | (28 sp Hero Price)
| Indicative OTC · Tick Volume             |
| +--------------------------------------+ |
| |   Mini Sparkline Preview (120 dp)    | |
| +--------------------------------------+ |
| [1D] [1W] [1M] [3M] [1Y]                 | (34 dp Ranges)
| [Hours: Sun-Fri] [Min Size: 0.01 Lot]    | (2x2 Rule Grid)
| [Tick: 0.01    ] [Volume: Tick Vol  ]    |
|------------------------------------------|
| [Alert 48] [Open Chart 48] [Paper Trade] | (64 dp Sticky Footer)
+------------------------------------------+
```
- **Purpose:** Verify contract/session rules and sparkline trend before committing to Chart or Paper Trade.

---

## Group C — Chart Workspace & Tools (Screens 8–12, Highest Priority)

### WF-08: Full-Screen Chart Workspace (Portrait Default, Crosshair, Collapsed Chrome, Landscape)
```
PORTRAIT DEFAULT (360 x 800 dp)
+------------------------------------------+
| [Status: 28 dp]                          |
| [AU] XAUUSD [LIVE] [OTC]    [★] [⊞] [⛶] | (Floating Header)
| 2,648.35  +14.20 +0.54%   Tick Vol 18.4K |
| [v] EMA 20 2,634.12 · RSI(14) 61.4       |
|                                  | 2660  |
|        CANDLESTICK CANVAS        | 2650  |
|        (~608 dp / ~78% height)   |[2648] | (Live Price Tag)
|                                  | 2640  |
| [✎] (44dp Draw)   [Volume Bars]  | 2630  |
|                   [A][L][04:12]  |       | (44dp Hit Toggles)
|--- 14:00 --- 14:30 --- 15:00 ------------| (24 dp Time Axis)
| [1/2] [1m][5m][15m*][1h][4h][+][🕯][v]  | (44 dp Quick Strip)
| [< XAUUSD >] [Ind] [Bell] [Trade] [...]  | (48 dp Action Bar)
| [Markets][Explore][Chart*][Port][Profile]| (56+16 dp Nav)
+------------------------------------------+

CROSSHAIR MODE OVERLAY
| Line 2 swaps -> O 2642.1  H 2651.8  L 2639.4  C 2648.3 |
| Dashed X/Y crosshair lines + Right-axis [2654.20][+]   | (Amber pill + Alert/Limit '+')

LANDSCAPE MODE (793 x 360 dp)
+-----------------------------------------------------------------------+
| XAUUSD · 15m · OTC  2,648.35 +0.54%         [O/H/L/C]    [★] [⊞] [⛶] |
| [✎][╱][─][◫][📏][×] (Horizontal Fav Draw Bar)                  | 2660 |
|                       WIDE CANDLE RUNWAY (>80% height)         |[2648]|
|                                                                |[A][L]|
| [15m*][1h][4h][1d][+] | [< XAUUSD >] [Ind] [🕯] [Trade] [...] [Nav v] | (48 dp Single Bar)
+-----------------------------------------------------------------------+
```
- **Purpose:** Maximize clean candle real estate (`~78%` portrait, `>80%` landscape) with zero modal blocking for timeframe/draw switching.

### WF-09: Chart Timeframe Selection (`62%` Bottom Sheet)
- Top `Date Range` strip (`1D`–`1Y`, `64 × 44 dp` tiles), `MINUTES` / `HOURS` / `DAYS+` grid (`56 × 44 dp`), long-press favorite star tip, and sticky `48 dp` `Add Custom Interval` button.

### WF-10: Indicators Panel (`80%` Bottom Sheet; 2-Pane in Landscape)
- `48 dp` Search Pill + `All | Overlays | Oscillators | Active (2)` tabs + `76 dp` visual thumbnail cards (`64 × 48 dp` preview + description + `★` + `+ Apply`).

### WF-11: Drawing Tools (Inline Expanding Capsule + Full Catalog Sheet)
- **Inline Capsule:** Expands vertically from `44 × 44 dp` Draw FAB (`:::`, `Trendline`, `H-Line`, `Fib`, `Rect`, `Long/Short`, `Ruler`, `More`, `×`) with floating `Undo / Redo` pill alongside.
- **Full Catalog (`More`):** `75%` sheet with category chips + 3-column `104 × 72 dp` grid.

### WF-12: Chart Settings (`85%` Modal Sheet)
- 7 category rows (`56 dp` each: `Symbol`, `Status Line`, `Scales & Lines`, `Canvas`, `Trading`, `Alerts`, `Events`) → single drill-down panel with color swatches (`34 × 34 dp`) & dropdowns + `Reset` / `Apply` footer.

---

## Group D — Paper Trading & Portfolio (Screens 13–16)

### WF-13: Paper Trading Order Entry (`64%` Sheet over `36%` Live Chart)
```
+------------------------------------------+
| [Top 36% Live Chart w/ SL/Entry/TP lines]|
+==========================================+
| === Paper Order · XAUUSD  [DEMO]     [×] | (48 dp)
| [SELL BID 2,648.10] (0.25) [BUY ASK .35] | (52 dp)
| [  Market  |   Limit   |   Stop   ]      | (38 dp)
| [ - ]       0.10 Lots (10 oz)      [ + ] | (52 dp)
| [v] Exits: SL 2,638.00  |  TP 2,668.00   | (Collapsible)
| Margin: $1,324  Pip: $1.00  Avail: $94k  | (36 dp)
| [        Confirm Paper Buy (52dp)      ] |
+------------------------------------------+
```
- **Error States:** Inline `Market Closed (NSE)` warning forcing Limit mode; Non-tradable dialog for spot indices (`NIFTY 50`).

### WF-14: Open Positions (`Portfolio` Tab)
- Shared top summary (`Paper USD | INR` pill, `$100,482.10` equity, 2×3 KPI grid) + `Positions | Orders | History | Analytics` tabs + `96 dp` Position Cards (`Entry → Last`, `PnL`, `Chart`, `Modify`, `Close`) + Empty state (`Explore Markets`).

### WF-15: Orders and Trade History (`Portfolio` Tab)
- `Orders` sub-tab: Pending Limit/Stop cards (`Edit` / `Cancel`).
- `History` sub-tab: Filter chips (`All | Wins | Losses | Asset Class`) + realized trade log (`Entry → Exit`, `Realized PnL`, `R-Multiple`).

### WF-16: Portfolio / Performance (`Portfolio > Analytics` Tab)
- `180 dp` Equity Curve SVG + `1W/1M/3M/ALL` pills + 2×2 Scorecard (`Win Rate`, `Profit Factor`, `Best/Worst`, `Max Drawdown`) + Asset Allocation bar + Demo Disclaimer.

---

## Group E — Alerts, Profile & Settings (Screens 17–18)

### WF-17: Alerts Manager & Create Alert Sheet
- `Active | Triggered` tabs + `76 dp` alert cards (Condition, Price distance, `52 × 28 dp` Switch) + `Create Alert` sheet pre-filled from Crosshair `+`.

### WF-18: Profile & Settings (+ Data Sources `S18b`)
- Guest/User card + Quick Hub (`Alerts`, `Data Sources & Feed Status`, `Reset Paper Balance`) + Settings toggles (`Default Launch Screen`, `Session Timezone IST/UTC`, `Keep Screen On`, `Haptics`, `Landscape Hide Nav`).
