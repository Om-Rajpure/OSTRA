# OSTRA Design System — Design Tokens (v2 Refined Terminal Scale)

**Theme:** Amber Dark (`#0B0B0D` Nocturnal Cockpit)  
**Platform:** Android (Jetpack Compose / Material 3 compatible tokens, `4 dp` base grid)  
**Machine-readable source:** [`tokens.json`](tokens.json)

---

## 1. Color Tokens & Disciplined Terminal Rules

The established OSTRA Amber Dark palette is **preserved 100% unchanged** (`#0B0B0D`, `#141416`, `#1E1E21`, `#283447`, `#F5A623`, `#FFC45C`, `#C77D12`, `#22C98B`, `#F05B68`, `#929AAA`, `#F5F5F5`, `#A1A1AA`). Refinement strictly governs **surface restraint and selective Amber usage**:

1. **Hairline-First Hierarchy (Less Box Clutter):** Use `#0B0B0D` canvas + `1 dp` `#283447` (`45%` alpha) horizontal/vertical dividers for instrument lists and telemetry grids instead of wrapping every item in bordered `#141416` cards.
2. **Selective Amber (`#F5A623`):** Reserved exclusively for **active primary focus** (active Bottom Nav destination, active Chart timeframe border/text, active Draw tool, Crosshair cursor pill, Price Alerts, and primary neutral CTAs). Secondary filter tabs (`All`, `FX & Gold`, `Positions`) use crisp `#F5F5F5` ink on `#1E1E21` with `#283447` borders instead of competing amber fills.
3. **Directional Discipline:** `#22C98B` (Bullish/Buy) and `#F05B68` (Bearish/Sell) only — never muddied gradients.

---

## 2. Refined Typography Scale (Whole-Integer `sp` Only)

| Token | Font Family | Weight | Size (`sp`) | Line Height (`sp`) | Tracking | v1 → v2 Change & Usage |
|---|---|---|---|---|---|---|
| `displayPrice` | `Roboto Mono` | `600` | `24 sp` | `30 sp` | `-0.02 em` | *28→24 sp.* Details hero price, Portfolio equity hero |
| `headlineLarge` | `Rajdhani` | `700` | `20 sp` | `24 sp` | `+0.02 em` | *26→20 sp.* Top App Bar titles (`MARKETS`, `PORTFOLIO`) |
| `headlineMedium` | `Rajdhani` | `700` | `18 sp` | `22 sp` | `+0.02 em` | *20→18 sp.* Sheet titles (`PAPER ORDER`), Chart Header ticker |
| `titleMedium` | `Inter` | `600` | `14 sp` | `20 sp` | `0 em` | *16→14 sp.* Watchlist & Search ticker symbols (`XAUUSD`) |
| `priceRow` | `Roboto Mono` | `500` | `14 sp` | `18 sp` | `-0.01 em` | *15→14 sp.* Watchlist/Search prices (`10 sp` superscript FX pipette) |
| `bodyLarge` | `Inter` | `400` | `14 sp` | `20 sp` | `0 em` | *15→14 sp.* Settings rows, Dialog copy |
| `bodyMedium` | `Inter` | `400` | `12 sp` | `16 sp` | `0 em` | *13→12 sp.* Instrument names, venue labels, captions |
| `deltaMono` | `Roboto Mono` | `500` | `12 sp` | `16 sp` | `0 em` | *12.5→12 sp.* `%` change, OHLC readout, margin metrics, PnL |
| `buttonLabel` | `Inter` | `600` | `14 sp` | `18 sp` | `+0.01 em` | Primary CTAs (`Buy`, `Sell`, `Create Alert`) |
| `navLabel` | `Rajdhani` | `600` | `11 sp` | `14 sp` | `+0.02 em` | *11.5→11 sp.* Bottom Nav labels, Timeframe pills |
| `overline` | `Rajdhani` | `700` | `11 sp` | `14 sp` | `+0.08 em` | Uppercase section headers (`FOREX & GOLD`), column headers |
| `axisMono` | `Roboto Mono` | `400` | `10 sp` | `14 sp` | `0 em` | *11→10 sp.* Chart Y/X axis ticks, `LIVE`/`CLOSED`/`OTC` badges |

---

## 3. Refined Component Dimensions & Radii

| Component | v1 | v2 Refined | Rationale |
|---|---|---|---|
| **Top App Bar** | `52 dp` | **`48 dp`** | Compact terminal header matching `20 sp` Rajdhani title |
| **Watchlist Row** | `64 dp` | **`56 dp`** | Fits 8+ rows comfortably on `360×793 dp` with `32 dp` icons & `52×20 dp` sparklines |
| **Search Input** | `48 dp` (`24 dp` rad) | **`44 dp`** (`8 dp` rad) | Crisp terminal input vs. consumer bubble pill |
| **Filter Chips** | `34 dp` (`999 dp` rad) | **`28 dp` visual** (`6 dp` rad, `44 dp` touch box) | Tighter horizontal density on `360 dp` |
| **Chart Quick-Interval Bar** | `44 dp` | **`36 dp`** | Recovers vertical chart real estate (`~80%` portrait canvas) |
| **Chart Action Toolbar** | `48 dp` | **`44 dp`** | Clean icon/label balance with `44 dp` hit height |
| **Chart Y-Axis Width** | `70 dp` | **`64 dp`** | Optimized `10 sp` `Roboto Mono` leaves wider horizontal candle runway |
| **Primary / Order CTA** | `48 / 52 dp` (`12 dp` rad) | **`44 / 48 dp`** (`8 dp` rad) | Sharp, disciplined button geometry |
| **Sheet Top Radius** | `20 dp` | **`16 dp`** | Cleaner architectural cornering |

---

## 4. Validated Android Widths

| Profile | Width × Height (`dp`) | Horizontal Margin | Content Width | Chart Canvas Height (Portrait) |
|---|---|---|---|---|
| **Compact Android** | `360 × 793 dp` | `16 dp` | `328 dp` | `~629 dp` (`79.3%`) |
| **Standard Android (Pixel)** | `393 × 852 dp` | `16 dp` | `361 dp` | `~688 dp` (`80.8%`) |
| **Large Android (Ultra)** | `412 × 915 dp` | `16 dp` | `380 dp` | `~751 dp` (`82.1%`) |
| **Landscape Charting** | `793 × 360 dp` | `16 dp` | `761 dp` | `~292 dp` (`81.1%`) |
