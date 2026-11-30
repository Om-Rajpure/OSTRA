# Open Market Android — Charting Interface Study

**Reference Screenshots:**
- [01_launch_home.png](screenshots/01_launch_home.png)
- [09_chart_types.png](screenshots/09_chart_types.png)
- [10_chart_stepline_undo.png](screenshots/10_chart_stepline_undo.png)
- [12_drawing_tools.png](screenshots/12_drawing_tools.png)
- [13_multi_chart_grid.png](screenshots/13_multi_chart_grid.png)
- [14_chart_crosshair.png](screenshots/14_chart_crosshair.png)
- [15_chart_landscape.png](screenshots/15_chart_landscape.png)

---

## 1. Layout & Usable Screen Area

- **Light-First Canvas:** `#FFFFFF` chart background with subtle `#F1F3F6` circular/pill controls and `#131722` high-contrast dark ink for active states and price tags.
- **Usable Chart Area (Portrait `360.0 × 792.7 dp`):**
  - Top safe/status inset + floating header: `~72 dp`.
  - Quick Interval Bar (`~48 dp`) + Bottom Navigation Bar (`~64 dp`) + gesture inset (`~16 dp`): `~128 dp`.
  - **Net Chart Canvas:** `~590 dp` vertical height (`~74%` of viewport) — collapsible further via the `[v]` `Hide navigation bar` tab!
- **Landscape (`792.7 × 360.0 dp`):**
  - Top bar collapses into corner-pinned floating buttons (`Share`, `Rotate`, `Exit Fullscreen` top-right) + OHLC readout top-left.
  - Bottom collapses into **one single `~48 dp` bar** combining intervals on the left and `SPY` pill + Bookmark + Indicators + `...` on the right (`>80%` vertical height for price action!).

---

## 2. Chart Types, Candles, Volume, & Axes

- **10+ Chart Types (`[09_chart_types.png](screenshots/09_chart_types.png)`):** Grouped cleanly into `Candles` (`Candle`, `Hollow candle`, `Heikin Ashi`), `Bars` (`Bars`, `Volume bars`, `Columns`, `High-Low`), and `Lines` (`Line`, `Line with markers`, `Step line`).
- **Candlestick & Volume Styling (`[01_launch_home.png](screenshots/01_launch_home.png)`):**
  - Clean gridless look (no heavy dashed grid lines cluttering the light background).
  - Emerald-teal bullish (`#0D9488` / `#089981` approx.) and soft coral-red bearish (`#F05252` approx.) candles + translucent matching **volume bars** integrated seamlessly along the bottom ~22% of the chart pane.
  - **Step Line & Live Pulse (`[10_chart_stepline_undo.png](screenshots/10_chart_stepline_undo.png)`):** Renders a crisp stepped line with a soft concentric glowing halo around the live price dot.
- **Price & Time Axes:**
  - Right Y-axis (`~56 dp` wide) with clean tabular prices (`736.00`, `734.00`, `732.00`), dark `#131722` current-price pill (`731.00`), and subtle dashed horizontal price guide.
  - Bottom-right axis corner packs three **`16 × 16 dp` quick toggles**: **`A`** (Auto scale), **`L`** (Logarithmic scale), and **Timer** (bar-close countdown).

---

## 3. Chart Header & Density Toggle (`Simple | Detailed`)

- **Top Header (`[01_launch_home.png](screenshots/01_launch_home.png)`):**
  - Line 1: Ticker (`SPY`), market-session Moon icon (`Closed`), current price (`731.00`), plus 3 circular `40 × 40 dp` utility icons (`Add to watchlist`, `Grid`, `Full screen`).
  - Line 2: `24h +14.26 (+1.99%)  Vol $28.14B`.
- **`Chart view: Simple | Detailed` (`[06_more_menu.png](screenshots/06_more_menu.png)`):** Offers a one-tap segmented toggle inside the `More` sheet to strip down or expand chart overlays/header metadata.

---

## 4. Drawing Tools, Crosshair, & Quick-Interval Ergonomics

- **Inline Expandable Drawing Drawer (`[12_drawing_tools.png](screenshots/12_drawing_tools.png)`):**
  - At rest: just a single `44 × 44 dp` circular Pencil button (`Draw`) floating in the bottom-left above the mascot button.
  - On tap: expands smoothly into a self-contained vertical capsule with `:::` drag handle, `Search`, `...` (all tools), favorite drawing tools, **`Redo` / `Undo`** history buttons, and `X` close — **zero modal sheet obscuring the candles!**
  - Contextual `Undo` / `Redo` also appears automatically above the Draw button whenever a chart setting or drawing changes (`[10_chart_stepline_undo.png](screenshots/10_chart_stepline_undo.png)`).
- **Quick-Interval Pager (`[01_launch_home.png](screenshots/01_launch_home.png)`):**
  - Instead of forcing users into a modal every time they switch timeframes, 4 pills (`15m`, `1h`, `4h`, `1d`) + `+` sit permanently in a thumb-reachable strip right above the bottom dock, and tapping the left clock-dots icon (`Intervals, quick switch, 1 of 3`) cycles through 3 preset groups (e.g., seconds/low-TF, intraday, swing).
- **Crosshair (`[14_chart_crosshair.png](screenshots/14_chart_crosshair.png)`):**
  - Long-press activates dashed crosshairs.
  - Header dynamically updates to `C 726.88 +0.83 (+0.11%) Vol 1.35M`.
  - Right price axis shows a dark price pill (`720.27`) paired with an adjacent **`Bell+` icon** (instant price-alert creation at cursor height).
  - Bottom time axis shows relative age (`10h 24m ago`), accompanied by a helpful inline onboarding toast (*"A hold shows the crosshair. Tap the pen to draw by holding."*).
- **Multi-Chart Grid (`[13_multi_chart_grid.png](screenshots/13_multi_chart_grid.png)`):** Supports `1, 2, 3, 4, 5, 6, 8, 9, 12, 16` charts with `Shape`, `Templates` (`Top coins`), and `Sync` (`Crosshair`).

---

## 5. Limitations Observed

- No paper trading / order execution UI on the chart (per Terms 1.3).
- When `Draw` drawer is open in portrait, its bottom `X` button sits slightly close to the orange mascot button (`~8 dp` clearance).
- Some axis toggles (`A`, `L`, Timer) have `16 × 16 dp` reported bounds—visually compact, slightly small for thick-thumb taps without generous invisible hit-slop.
