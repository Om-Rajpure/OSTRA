# TradingView Android — Charting Interface Study

**Reference Screenshots:**
- [02_chart_portrait.png](screenshots/02_chart_portrait.png)
- [15_chart_clean_portrait.png](screenshots/15_chart_clean_portrait.png)
- [16_chart_timeframes.png](screenshots/16_chart_timeframes.png)
- [17_chart_drawing_tools.png](screenshots/17_chart_drawing_tools.png)
- [21_chart_crosshair.png](screenshots/21_chart_crosshair.png)
- [22_chart_more_menu.png](screenshots/22_chart_more_menu.png)
- [23_chart_indicators.png](screenshots/23_chart_indicators.png)
- [24_indicators_editors_picks.png](screenshots/24_indicators_editors_picks.png)
- [25_indicator_detail.png](screenshots/25_indicator_detail.png)
- [26_indicators_landscape.png](screenshots/26_indicators_landscape.png)
- [28_chart_landscape_clean.png](screenshots/28_chart_landscape_clean.png)
- [29_chart_settings.png](screenshots/29_chart_settings.png)
- [30_chart_settings_categories.png](screenshots/30_chart_settings_categories.png)

---

## 1. Chart Layout & Usable Screen Area

- **Portrait (`1080 × 2378 px` / `360.0 × 792.7 dp`):**
  - Status bar: top `~40 dp` (`120 px`).
  - `WebView` chart canvas: **`360.0 × 631.7 dp`** (`~80%` of viewport height, or `~87%` of app area above the bottom nav).
  - Native Chart Bottom Toolbar: **`52.0 dp`** (`y = 2018–2174 px`).
  - Global Bottom Navigation Bar: **`68.0 dp`** (`52.0 dp` tabs + `16.0 dp` gesture area).
  - Right Price Axis width: **~`75–80 dp`** (approx. `22%` of width to accommodate 5-digit/decimal values like `28,750.00` and `1.09950`).
  - Bottom Time Axis strip inside WebView: **~`22–26 dp`**.
- **Landscape (`2378 × 1080 px` / `792.7 × 360.0 dp`):**
  - `WebView` chart canvas: **`752.7 × 271.0 dp`** (wide horizontal price runway, ~75% of height).
  - Native Chart Bottom Toolbar (`52.0 dp`) + Compact Horizontal Bottom Nav (`36.0 dp`, hideable via Settings).
- **Ad Intrusion on Free Tier:** An overlay ad card (`CoinDCX`, ~`328 × 150 dp`) periodically covers the lower ~25% of the portrait chart until manually dismissed (`14 × 14 dp` close `X` target — very small tap target).

---

## 2. Candlestick Presentation & Axes

- **Candles:** Pure `#000000` background with subtle dotted horizontal/vertical gridlines. Default palette uses **Teal-Green (`#089981` approx.)** for bullish candles and **Coral-Red (`#F23645` approx.)** for bearish candles, with crisp `1 px` wicks and optional separate Body/Border/Wick color overrides in Symbol Settings ([29_chart_settings.png](screenshots/29_chart_settings.png)).
- **Price Axis (Right):**
  - Major price labels bolded (`28,500.00`, `28,000.00`), intermediate ticks regular weight (`28,750.00`, `28,250.00`).
  - Live/last close price highlighted in a solid **colored rectangular price tag** (`#F23645` or `#089981`) aligned with a horizontal dotted price line across the chart.
  - Drawing/order levels (seen on `Gold` in `02_chart_portrait.png`) stack as additional colored tags on the right axis (`3,702.657`, `3,686.585`, `3,621.650`).
- **Time Axis (Bottom):** Clean UTC/local date/day markers (`16`, `18`, `20`, `24`, `27`, `Nov`, `4`, `6`...) switching dynamically to `HH:mm` on zoom-in.

---

## 3. Chart Header & Symbol Information

- **Portrait Header (Overlaid top-left inside WebView):**
  - Line 1: Circular symbol badge (`18 × 18 dp`) + `US 100 Index` (`~16 sp`) + status pill (`-` closed / `≈` continuous data).
  - Line 2: Live/close price + signed change (`26,726.38 +679.49 (+2.61%)`, `18.0 dp` height).
  - Line 3: Indicator legend collapse button (`[v]`, `32 × 27 dp`) + optional red `!` indicator error badge (`22 × 23 dp`).
- **Landscape Header:** Condenses Line 1 to `US 100 Index · 15 · TVC` inline (`[28_chart_landscape_clean.png](screenshots/28_chart_landscape_clean.png)`), saving vertical space.

---

## 4. Bottom Chart Toolbar & Floating Favorites Toolbar

### Native Bottom Chart Toolbar (`52.0 dp`)
- **Portrait:**
  1. **Symbol Scroll Wheel** (`~80 dp` wide): Shows 3 stacked items (`SPX` muted `14 dp` / `NDQ` bold `24 dp` / `DJI` muted `14 dp`) — vertically flickable with optional haptic feedback (`Picker vibrates`) and scroll magnifier (`Show picker scroll magnifiers`).
  2. **Timeframe Pill** (`52.0 × 52.0 dp`): Displays current interval (`15m`).
  3. **4 Action Icons** (`40.0 × 40.0 dp` each, evenly spaced):
     - Pencil (`Drawings`)
     - Zigzag/Order (`Quick Order Ticket`)
     - `TV` Square (`Paper Trading Portfolio / Broker Panel`)
     - `...` (`Analysis Hub`)
- **Landscape:** Expands from 4 icons to **12 icons** across the bottom (`Drawings`, `Indicators`, `Layouts`, `Compare/Line`, `TV Broker`, `+`, `Alerts`, `Chart Type`, `Bar Replay`, `Object Tree`, `...`, `Undo`).

### Floating Favorites Drawing Toolbar
- **Portrait:** Docked vertically on the left edge (`~42 dp` wide rounded dark surface `#1E222D` approx.) with a `:::` drag handle at top and 8 quick tools (`Measure/Ruler`, `Trendline`, `Horizontal Ray`, `Horizontal Line`, `Long Position`, `Short Position`, `Path`, `Rectangle`).
- **Landscape:** Automatically rotates into a **horizontal floating pill** (`~42 dp` tall) tucked under the top-left header, preventing collision with horizontal candle history.

---

## 5. Timeframe, Drawings, Indicators, & Settings Flows

1. **Date Range & Interval Sheet ([16_chart_timeframes.png](screenshots/16_chart_timeframes.png)):**
   - Top horizontal row: `Date range` presets (`1D`, `5D`, `1M`, `3M`, `6M`, `64 × 48 dp` rounded tiles).
   - `Interval` section with inline dismissible tip banner (*"Use a long tap to add the interval to your favorites"*), grouped by unit (`TICKS`: `1T`, `10T`, `100T`, `1000T`; `SECONDS`, `MINUTES`, `HOURS`, `DAYS+`) and a sticky white `Add custom interval` CTA (`48 dp` tall).
2. **Drawings Sheet ([17_chart_drawing_tools.png](screenshots/17_chart_drawing_tools.png)):**
   - Search bar + horizontal category pills (`Measurement`, `Geometric shapes`, `Annotation`, etc.).
   - 3-column grid of `104 × 72 dp` tiles with centered line icons, tool labels, and top-right gold star (`★`) indicators for favorites.
3. **Analysis Hub (`...`, [22_chart_more_menu.png](screenshots/22_chart_more_menu.png)):**
   - Clean modular hub grouping layout operations (`Layout setup`, `Manage Unnamed`, `Chart settings`, `New`, `Save`, `Open` as `104 × 58.7 dp` bordered cards), `Paper Trading` banner, and `TOOLS` (`Indicators`, `Compare`, `Alerts`, `Bar Replay` as `160 × 72 dp` cards).
4. **Indicators ([23_chart_indicators.png](screenshots/23_chart_indicators.png) & [26_indicators_landscape.png](screenshots/26_indicators_landscape.png)):**
   - Portrait: Search + categorized list (`BUILT-IN`: `Technicals`, `Fundamentals`; `COMMUNITY`: `Editors' picks`, `Top`, `Trending`).
   - Landscape: **Adaptive 2-pane split view** with a left icon rail and a right multi-column table (`SCRIPT NAME | AUTHOR | BOOSTS`).
5. **Chart Settings ([30_chart_settings_categories.png](screenshots/30_chart_settings_categories.png) & [29_chart_settings.png](screenshots/29_chart_settings.png)):**
   - 7 clean categories (`Symbol`, `Status line`, `Scales and lines`, `Canvas`, `Trading`, `Alerts`, `Events`), nested drill-down with color swatch pickers (`34 × 34 dp`), dropdown spinners (`Precision`, `Timezone`), and `...` (Theme templates) + `Cancel` / `Ok` footer.

---

## 6. Crosshair, Zoom, Pan, & Gesture Controls

- **Crosshair ([21_chart_crosshair.png](screenshots/21_chart_crosshair.png)):** Activated via **long-press** on the chart canvas.
  - Renders dashed vertical & horizontal hairlines.
  - **Dynamic OHLC Readout:** Replaces the single quote line in the top-left header with `O H L C` + candle delta/percent colored to the hovered bar.
  - **Axis Pills:** Renders a grey price pill (`26,531.84`) + adjacent circular **`+` action button** on the right axis (for instant price alert/limit order at cursor level) and a dark timestamp pill (`Mon 23 Nov '26 16:00`) on the bottom time axis.
- **Panning & Zooming:** Horizontal drag pans time; pinch-to-zoom scales time axis; vertical drag on the right price axis rescales price range independently (standard TradingView touch interaction).

---

## 7. Key Takeaways for OSTRA Chart Workspace

1. **Keep Portrait Toolbar Lean (4–5 Icons) and Expand in Landscape:** TradingView's portrait 4-icon bar + expandable `Analysis Hub` avoids crowding `360 dp` phone widths while unlocking 12 tools in `792 dp` landscape.
2. **Dynamic Crosshair OHLC + Price-Axis `+` Button:** Replacing the header quote with live `O / H / L / C` during crosshair scrub and pairing the price pill with a `+` quick-alert/order trigger is a huge mobile usability win.
3. **Auto-Rotating Favorites Bar:** Flipping the floating drawing toolbar from vertical (portrait) to horizontal (landscape) preserves horizontal chart width.
4. **Native Toolbars Around Chart Canvas:** Keeping symbol switcher, timeframe, and action triggers native (outside the chart render surface) ensures crisp touch targets (`40–52 dp`) and instant responsiveness.
5. **Avoid:** Hiding core actions like **Chart Type** and **Indicators** deep inside `...` in portrait—OSTRA should expose **Indicators** and **Chart Type** either on the primary portrait bar or one tap away without burying them behind promotional banners.
