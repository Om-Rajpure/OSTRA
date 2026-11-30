# OSTRA — Stage 4 & Screens 8–12: Chart Workspace Specification

The Chart Workspace is OSTRA's flagship surface. It adapts the best mobile ergonomics from the reference studies into an original **Amber Dark Cockpit** (`#0B0B0D` canvas, `~78%` usable portrait chart area, `>80%` landscape runway).

---

## 1. Portrait Layout Geometry (`360 × 800 dp` Reference)

| Zone | Height / Bounds (`dp`) | Contents & Purpose |
|---|---|---|
| **Status Bar Safe Area** | `28 dp` | Android system clock/battery (`WindowInsets.statusBars`) |
| **Chart Canvas (`#0B0B0D`)** | `~608 dp` (`76%`–`78%` viewport) | Candlesticks, subtle `40%` `#283447` grid, Volume / Tick Vol sub-pane (`18%` lower zone), optional RSI sub-pane, Right Price Axis (`70 dp`), Bottom Time Axis (`24 dp`), Floating Header (`top-left`), Floating Utility Icons (`top-right`), Inline Draw Capsule (`bottom-left`) |
| **Quick-Interval & Chart Type Strip** | `44 dp` | Preset pager (`1 of 2`), `1m` `5m` `15m` `1h` `4h` `1d` pills (`#F5A623` active), `+` Custom Interval, Chart Type icon (`Candles`, `Hollow`, `Heikin Ashi`, `Line`, `Area`), `[v]` Hide-Chrome tab |
| **Chart Action Toolbar** | `48 dp` | Symbol Switcher (`< XAUUSD >`), `Indicators` (`1-tap`), `Alert` (`1-tap`), `Trade` (Buy/Sell launcher), `...` (`Settings`, `Grid`, `Clear`) |
| **Global Bottom Nav + Inset** | `56 dp` + `16 dp` | Persistent 5-tab bar (collapses cleanly when `[v]` Hide-Chrome is active!) |

### Floating Top-Left Chart Header (Zero Box Bloat)
- **Line 1:** `20 dp` circular icon + `Rajdhani` `20 sp` Bold symbol (`XAUUSD`) + Session badge (`● LIVE` or `☾ CLOSED`) + Provenance micro-tag (`OTC` / `NSE`) when applicable.
- **Line 2 (Normal State):** `Roboto Mono` `14 sp` price (`2,648.35`) + signed delta (`+14.20 +0.54%`) + Volume label (`Tick Vol 18.4K` or `Vol 14.2M`).
- **Line 2 (Crosshair Active):** Dynamically swaps to `O 2,642.10  H 2,651.80  L 2,639.40  C 2,648.35` colored to the hovered bar!
- **Line 3:** Collapsible Indicator Legend `[v]` (`36 × 24 dp`, `44 dp` hit) showing compact pills (`EMA 20 2,634.12`, `RSI(14) 61.4`). Tapping an indicator pill opens quick Eye/Settings/Remove chips.

### Top-Right Floating Utility Cluster (`44 × 44 dp` touch targets)
- `★` Watchlist Bookmark toggle
- `Grid` Multi-chart comparison icon (1–4 split)
- `[ ]` Expand Fullscreen / Landscape rotation lock toggle

---

## 2. Screens 8–12 & Interactive States

### S08 — Full-Screen Chart Workspace States
1. **Default Portrait:** Full candlestick + Volume pane, right price tag (`#22C98B`/`#F05B68` or `#A1A1AA` at close), `A` (Auto), `L` (Log), `Timer` (`04:12` bar countdown) in `28 × 28 dp` pills (`44 dp` touch).
2. **Crosshair Mode (Long-Press Canvas):**
   - Dashed `#929AAA` vertical & horizontal lines with subtle haptic tick per candle snap.
   - Header swaps to live `O/H/L/C`.
   - Right Price Axis shows **`#F5A623` Amber cursor pill** (`2,654.20`) + adjacent **`+` quick-action circle** (`Set Alert at 2,654.20` or `Place Limit Order`).
   - Bottom Time Axis shows `#1E1E21` pill (`28 Nov 14:30 IST`).
3. **Collapsed Chrome Mode (`[v]` tapped):** Hides the `44 dp` Quick-Interval bar and `72 dp` Bottom Nav, leaving a floating `[^]` restore tab (`40 × 24 dp`) and boosting candle area to `~88%`.
4. **Landscape Fullscreen (`793 × 360 dp`):**
   - Header condenses to single line (`XAUUSD · 15m · OTC  2,648.35 +0.54%`).
   - Floating Draw Capsule rotates **horizontally** along top-left.
   - Bottom consolidates into **one single `48 dp` toolbar** (`15m 1h 4h 1d +` | `< XAUUSD >` | `Draw` | `Indicators` | `Chart Type` | `Trade` | `...` | `[^]` Nav toggle).

### S08b — Chart Type Selector Sheet (`42%` height)
- 2-row visual grid (`3` columns) with miniature vector previews: `Candles`, `Hollow Candles`, `Heikin Ashi`, `OHLC Bars`, `Line`, `Area / Baseline`.

### S09 — Chart Timeframe Selection (`62%` height Bottom Sheet)
- **Date Range Quick Jumps (`64 × 44 dp`):** `1D`, `5D`, `1M`, `3M`, `6M`, `YTD`, `1Y`.
- **Interval Groups:** `MINUTES` (`1m`, `3m`, `5m`, `15m`, `30m`), `HOURS` (`1h`, `2h`, `4h`), `DAYS+` (`1D`, `1W`, `1M`).
- **Favorites Interaction:** Inline tip *"Long-tap any interval to pin to Quick Strip"* — pinned items show `#FFC45C` Gold star.
- **Sticky CTA:** `48 dp` `#1E1E21` `Add Custom Interval` (`7m`, `12h`, etc.).

### S10 — Indicators Panel (`80%` height Bottom Sheet; 2-Pane in Landscape)
- **Search Pill (`48 dp`)** + Segmented tabs: `All` | `Overlays` | `Oscillators` | `Active (2)`.
- **Visual Preview Cards (`76 dp`):** Left `64 × 48 dp` mini SVG chart preview (showing e.g. EMA ribbon or Bollinger envelope on dark candles), Center name + plain-English summary (*"20-period exponential trend line"*), Right `★` + `+ Apply / ✓ Added` (`44 × 44 dp`).
- **Active Indicators Tab:** Shows applied indicators with quick `Eye` visibility toggle, `Gear` parameter editor (Period, Source, Color), and `Trash` remove.

### S11 — Drawing Tools (Inline Capsule + Full Catalog Sheet)
- **Inline Floating Draw Capsule (Primary):** Rests as a `44 × 44 dp` Pencil FAB at bottom-left. Tapping expands a vertical `#1E1E21` capsule (`44 dp` wide, `1 dp` `#283447` border) with `:::` drag grip, `Trendline`, `H-Line`, `Fib Retracement`, `Rectangle`, `Long/Short R:R`, `Measure Ruler`, `More ...`, and `× Close`.
- **Contextual Undo / Redo:** Appears automatically as a compact `2`-button pill beside the capsule whenever drawings exist (`Undo` / `Redo`).
- **Full Catalog Sheet (`More ...`):** Search + Category filter pills (`Lines`, `Fibonacci`, `Shapes`, `Risk & Measurement`, `Annotations`) + `3`-column `104 × 72 dp` icon grid with `★` favorite pinning.

### S12 — Chart Settings (`85%` height Bottom Sheet / Full Modal)
- **7 Structured Categories:** `Symbol` (candle colors, session breaks), `Status Line` (OHLC, volume, indicator values), `Scales & Lines` (price axis tags, countdown timer, currency), `Canvas` (gridlines, crosshair, watermark), `Trading` (position/order lines on chart, Bid/Ask lines), `Alerts` (alert lines on chart), `Events` (economic calendar markers).
- **Footer:** `Reset Defaults` (`#A1A1AA`) | `Apply` (`#F5A623`).

---

## 3. Multi-Market Chart Variations (Stage 4 Requirement)

| Dimension | Variation 1: Forex / Gold (`XAUUSD` & `EURUSD`) | Variation 2: Cryptocurrency (`BTCUSDT`) | Variation 3: Indian Equities (`RELIANCE` / `NIFTY 50`) |
|---|---|---|---|
| **Session Badge & Hours** | `● LIVE` (`Sun 22:00–Fri 22:00 UTC` · `LDN/NY Overlap`) or `☾ CLOSED` on weekends | `● LIVE 24/7` (Continuous, no weekend close) | `● LIVE` (`09:15–15:30 IST`) or `☾ CLOSED · Opens 09:15 IST` |
| **Price Precision** | `XAUUSD`: 2 decimals (`2,648.35`) · `EURUSD`: 5-decimal superscript pipette (`1.0932⁵`) | 2 decimals (`96,420.50` USDT) | 2 decimals with `₹` INR (`₹1,294.40`) |
| **Volume Section** | Labeled **`TICK VOL`** + subtle `INDICATIVE OTC` pill (prevents mistaking tick count for exchange volume) | Labeled **`VOL (USDT)`** with real 24h exchange bars + `BINANCE` venue tag | Labeled **`VOL (NSE)`** with real share volume bars + `NSE` tag |
| **Paper Trade Actions** | `Sell 2,648.10` / `Buy 2,648.35` (Bid/Ask spread `0.25`, Lot sizing `0.01–10.0`) | `Sell` / `Buy` (Base `BTC` ⇄ Quote `USDT` toggle, 24/7 instant fill) | `Sell` / `Buy` in **Shares** (`₹` INR), market-hours validation (`Limit` suggested when `CLOSED`), **Non-tradable Index guard** on `NIFTY 50` Spot |
| **Time Axis** | Toggleable `UTC` / `IST` (`14:30`) with optional subtle vertical session-open dividers | Continuous `UTC` / `IST` (`00:00`, `04:00`, `08:00`) | `09:15` to `15:30` IST intraday breaks (no overnight dead gaps on intraday charts) |
