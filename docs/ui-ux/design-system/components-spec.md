# OSTRA Design System — Component Specifications

All components conform to the **4 dp spatial grid**, **Amber Dark** token palette ([`design-tokens.md`](design-tokens.md)), and **`≥ 44–48 dp` Android touch target minimum**.

---

## 1. Component Dimensions Summary

| Component | Width × Height (`dp`) | Radius | Surface / Border |
|---|---|---|---|
| Top App Bar (Portrait) | `100% × 52 dp` | `0 dp` | `#0B0B0D` (or `#141416` scrolled) / `1 dp` bottom `#283447` |
| Bottom Navigation Bar | `100% × 56 dp` (+ `16 dp` inset) | `0 dp` | `#141416` / `1 dp` top `#283447` |
| Bottom Nav (Landscape) | `100% × 36 dp` | `0 dp` | `#141416` / `1 dp` top `#283447` |
| Primary CTA Button | `100% × 48 dp` (Order: `52 dp`) | `12 dp` | `#F5A623` (Neutral) / `#22C98B` (Buy) / `#F05B68` (Sell) |
| Secondary / Outlined Button | `auto / 100% × 44–48 dp` | `12 dp` | `#1E1E21` / `1 dp` `#283447` |
| Icon Action Button | `48 × 48 dp` hit (`22–24 dp` glyph) | `12 dp` / `999 dp` | Transparent or `#1E1E21` |
| Search Pill Input | `100% × 48 dp` | `24 dp` | `#1E1E21` / `1 dp` `#283447` (`#F5A623` on focus) |
| Form Text / Numeric Input | `100% × 48–52 dp` | `10 dp` | `#1E1E21` / `1 dp` `#283447` (`#F5A623` focus, `#F05B68` error) |
| Filter Chip / Timeframe Pill | `minW 48 dp × 34 dp` (`48 dp` touch) | `8–17 dp` | Active `#F5A623` (`#0B0B0D` ink) / Inactive `#1E1E21` |
| Watchlist Instrument Row | `100% × 64 dp` | `0 dp` | `#0B0B0D` / `1 dp` bottom `#283447` (55% alpha) |
| Watchlist Swipe Action Tile | `64 × 64 dp` per action | `0 dp` | `#1E1E21` (Chart/Alert), `#F05B68` 18% (Remove) |
| KPI Metric Card | `flex × 68 dp` | `10 dp` | `#1E1E21` / `1 dp` `#283447` |
| Segmented Tab Bar | `100% × 40 dp` | `10 dp` | `#141416` track, `#1E1E21` active thumb + `#283447` |
| Modal Bottom Sheet | `100%` wide, `max 88%` height | `20 dp` top | `#141416` / `36 × 4 dp` `#283447` drag handle |
| Alert / Confirm Dialog | `312–328 dp` wide | `16 dp` | `#141416` / `1 dp` `#283447` |
| Order Ticket Bid/Ask Buttons | `flex (min 108) × 52 dp` | `10 dp` | `#22C98B` / `#F05B68` tinted or solid active |
| Draw Floating FAB / Capsule | `44 × 44 dp` items (`48 dp` hit) | `22 dp` | `#1E1E21` / `1 dp` `#283447` |
| Axis Quick Toggles (`A`/`L`/`Timer`) | `28 × 28 dp` visual (`44 dp` hit) | `6 dp` | `#1E1E21` / `#F5A623` active border |

---

## 2. Detailed Component Specifications

### A. Buttons
1. **Primary Neutral CTA:** Height `48 dp`, radius `12 dp`, `#F5A623` fill, `#0B0B0D` `buttonLabel` (`14 sp` Inter SemiBold). Pressed: `#C77D12`. Disabled: `#1E1E21` fill, `#71717A` text.
2. **Directional Trade CTAs:**
   - **Buy / Long:** `#22C98B` fill, `#0B0B0D` text (`52 dp` height in Order Ticket).
   - **Sell / Short:** `#F05B68` fill, `#0B0B0D` text (`52 dp` height in Order Ticket).
3. **Secondary Outlined CTA:** Height `44–48 dp`, `#1E1E21` fill, `1 dp` `#283447` border, `#F5F5F5` text.
4. **Destructive Ghost / Confirm:** `#F05B68` text on `rgba(240,91,104,0.15)` fill with `1 dp` `#F05B68` (40% alpha) border.
5. **Icon-Only Action:** Visual `20–24 dp` rounded geometric stroke (`1.75 dp`), mandatory `48 × 48 dp` tap area.

### B. Input Fields
1. **Search Pill (`Search` / `Explore` / `Indicators`):** `48 dp` height, `24 dp` radius, `#1E1E21` fill, leading `18 dp` magnifying glass (`#A1A1AA`), optional trailing clear `×` (`44 dp` hit) or filter button. Focus border: `1.5 dp` `#F5A623`.
2. **Numeric Stepper Input (Order Qty / Lots / Price / SL / TP):** `52 dp` height, `10 dp` radius, `#1E1E21` fill, `Roboto Mono` `16 sp` centered/left value, `-` and `+` `44 × 44 dp` step buttons flanking or trailing, unit suffix (`Lots`, `BTC`, `Shares`, `INR`) in `#A1A1AA`.
3. **Standard Text / Auth Input:** `48 dp` height, `10 dp` radius, floating or `12 sp` top label (`#A1A1AA`), `#F05B68` inline validation message below (`12 sp`).

### C. Cards
1. **Market Session Strip Card:** Horizontal scrollable or 3-column mini status card (`India NSE`, `FX / Gold`, `Crypto`), `10 dp` radius, `#141416` fill, `1 dp` `#283447` border, `LIVE`/`CLOSED` dot + session countdown.
2. **KPI Summary Tile (Portfolio):** `68 dp` height, `10 dp` radius, `#1E1E21` fill, `12 dp` padding, `overline` (`11 sp` Rajdhani) top label + `priceRow` (`15–18 sp` Roboto Mono) value.
3. **Indicator Preview Card (Indicators Panel):** `100% × 76 dp`, `12 dp` radius, `#1E1E21` fill, `64 × 48 dp` mini SVG sparkline/candle thumbnail on left, title + plain-English purpose in center, `★` favorite + `+` apply button (`44 × 44 dp`) on right.
4. **Position / Alert Row Card:** `12 dp` radius, `#141416` fill, `1 dp` `#283447` border, directional `3 dp` left accent stripe (`#22C98B` Buy / `#F05B68` Sell / `#F5A623` Alert).

### D. Tabs & Segmented Controls
1. **Underline / Pill Sub-Tabs (`Positions | Orders | History | Analytics`):** `40 dp` height, `Rajdhani` `14 sp` SemiBold, active indicator `2 dp` `#F5A623` bar or `#1E1E21` capsule with `#F5F5F5` text.
2. **Segmented Toggle (`Market | Limit | Stop`, `USD | INR`, `Lots | Units`):** `36–40 dp` height, `#141416` container (`10 dp` radius, `1 dp` `#283447`), active segment `#1E1E21` (`#F5A623` text or `#F5F5F5` bold).

### E. Navigation
1. **Primary Bottom Navigation (5 Destinations):** `56 dp` bar + `16 dp` gesture inset (`72 dp` total).
   - Slots: `Markets` | `Explore` | `Chart` | `Portfolio` | `Profile`
   - Active state: `#F5A623` icon (`22 dp`) + subtle `24 × 3 dp` top Amber pill indicator + `#F5A623` `navLabel` (`11.5 sp` Rajdhani SemiBold).
   - Inactive state: `#A1A1AA` icon & label.
   - **Chart Focus Mode:** In Chart workspace, user can tap `[v]` collapse tab (`44 × 24 dp`) to hide the Bottom Nav & Quick Interval bar, leaving a single `40 × 24 dp` `[^]` pill to restore.
2. **Top App Bar (`52 dp`):** Left `headlineLarge` (`26 sp` Rajdhani Bold) title; right utility icons (`Search`, `Alerts`, `Add`) each in `48 × 48 dp` hit zones.

### F. Bottom Sheets
- Single-level flat modal sheet (`#141416`), `20 dp` top-left/top-right radius, `1 dp` top `#283447` hairline, centered `36 × 4 dp` `#283447` drag handle (`10 dp` top margin).
- Header row (`48 dp`): `headlineMedium` (`20 sp` Rajdhani Bold) on left, optional action + `44 × 44 dp` close `×` on right.
- **Exception Rule:** Never stack >1 modal sheet over the Chart without an explicit back chevron (`←`); switching bottom nav tabs always dismisses transient sheets.

### G. Dialogs
- Centered modal (`312–328 dp` max width), `#141416` fill, `1 dp` `#283447` border, `16 dp` radius, `20 dp` internal padding.
- Used for: Non-tradable symbol notice (`NIFTY 50` spot), Market Closed order safeguard, Reset Paper Account confirmation, Clear All Drawings confirmation.
- Footer: Right-aligned or 50/50 split `44 dp` action buttons (`Cancel` `#1E1E21` + `Confirm` `#F5A623` or `#F05B68`).

### H. Badges & Session Pills
- **`LIVE`:** `rgba(34,201,139,0.15)` fill, `6 dp` `#22C98B` dot + `#22C98B` `axisMono` `10.5 sp` bold text, `4 dp` radius.
- **`CLOSED`:** `rgba(146,154,170,0.15)` fill, `10 dp` moon icon + `#929AAA` text.
- **`INDICATIVE OTC` / `TICK VOL` / `DEMO`:** `rgba(245,166,35,0.14)` fill, `1 dp` `rgba(245,166,35,0.35)` border, `#FFC45C` `10 sp` `Roboto Mono`.
- **Venue Pill (`NSE`, `BINANCE`, `OANDA`, `FXCM`):** `#1E1E21` fill, `1 dp` `#283447` border, `#A1A1AA` `10 sp` `Roboto Mono`.

### I. Chart Controls
1. **Quick-Interval Strip (`44 dp`):** Preset group cycler (`1 of 2` icon `44 × 34 dp`) + horizontal scrollable pills (`1m`, `5m`, `15m`, `1h`, `4h`, `1d`) + `+` custom picker + **Chart Type** button (`Candles`, `Hollow`, `Heikin Ashi`, `Line`, `Area`) directly on the strip!
2. **Chart Action Toolbar (`48 dp`):**
   - Symbol Switcher Pill (`< XAUUSD >` or tap-to-switch)
   - `Indicators` (1-tap icon + label)
   - `Alert` (1-tap bell icon)
   - `Trade` (Split `Sell | Buy` compact pill or `Paper Trade` Amber/Green trigger)
   - `More ...` (Chart Settings, Multi-Chart Grid, Compare, Clear Drawings)
3. **Inline Floating Draw Capsule (`44 dp` wide vertical in portrait; horizontal in landscape):**
   - Collapsed: single `44 × 44 dp` Pencil FAB (`#1E1E21`, `#283447` border).
   - Expanded: `:::` drag handle + `Trendline`, `H-Line`, `Fib`, `Rect`, `Long/Short`, `Measure`, `More`, `Close ×`.
   - Contextual `Undo` / `Redo` pills appear immediately beside/above whenever a drawing or layout edit exists.
4. **Right Price Axis (`70 dp` wide) & Toggles:**
   - Live price pill (`#22C98B` or `#F05B68`, `#0B0B0D` bold mono text); Crosshair cursor pill (`#F5A623` + circular `+` action button `32 dp` visual / `44 dp` hit).
   - Bottom-right `A` (Auto), `L` (Log), `Timer` (Bar countdown) toggles: `28 × 28 dp` visual (`6 dp` radius) with `44 × 44 dp` touch hit area.

### J. Empty, Loading, & Error States
1. **Empty States:** Centered vertical stack (`space-3xl` padding), single crisp `44 dp` `1.5 dp`-stroke rounded icon in `#929AAA`, `titleMedium` (`16 sp`) heading, `bodyMedium` (`13 sp` `#A1A1AA`) 1–2 line explanation, and optional `44 dp` `#F5A623` or `#1E1E21` CTA (e.g., *"No open paper positions"* → `Explore Markets`).
2. **Loading States:** Structural dark skeletons (`#141416` cards with `#1E1E21` shimmer bars) matching exact `64 dp` Watchlist rows (circle + 2 text bars + sparkline path + price bar) and `128 dp` Market Overview cards — never blocking spinners.
3. **Error / Guardrail States:**
   - **Inline Banner (Non-blocking):** `#F05B68` `12%` tint background, `1 dp` `#F05B68` (40% alpha) border, warning icon + concise message + `Retry` link (e.g., *"Indicative feed reconnecting — showing last close"*).
   - **Chart Indicator Warning Badge:** Compact `24 × 24 dp` (`44 dp` hit) `#F05B68` `!` badge next to the Indicator Legend `[v]` toggle.
   - **Non-Tradable / Market Closed Dialog:** Clear explanation why execution is disabled (e.g., *"NIFTY 50 is a spot index and cannot be traded directly in Paper Trading"* or *"NSE is currently closed (09:15–15:30 IST). Place a Limit order for next open or switch to 24/7 Crypto."*).
