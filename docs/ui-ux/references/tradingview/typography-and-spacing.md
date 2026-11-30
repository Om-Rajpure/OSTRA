# TradingView Android — Typography and Spacing Measurements

- **Device Baseline:** OnePlus Nord 5 (`CPH2707`), effective resolution `1080 × 2378 px` @ `480 dpi` (`3.0 px = 1.0 dp`), so the viewport is **`360.0 × 792.7 dp`**.
- **Measurement Method:** Container heights, widths, and paddings are derived directly from `uiautomator` XML bounds (`px / 3.0 = dp`). Font families and `sp` text sizes are **visual / bounding-box estimates** because Android `uiautomator` dumps bounding boxes rather than raw `sp` values or font asset names.

---

## 1. Typography Observations (Approximate)

- **Font Family (Visual Observation):** Clean neo-grotesque sans-serif across UI, headings, and numerals (looks like system Roboto / Inter-style sans-serif with `tabular-nums` alignment on Watchlist prices and Chart right-axis ticks). No decorative or serif fonts are used anywhere.

| UI Element | Measured Text Box Height | Approx. Font Size | Weight (Visual) | Alignment / Style Notes |
|---|---|---|---|---|
| **Modal / Paywall Hero Heading** (`Premium`) | `58.0 dp` | ~36–40 sp (approx) | Bold (700) | Centered display headline |
| **Screen Title** (`Settings`, `Economic Calendar`) | `46.0 dp` | ~26–28 sp (approx) | Bold (700) | Left-aligned below back arrow (`16 dp` margin) |
| **Hero Instrument Price** (`26,726.39`) | `40.0 dp` | ~30–32 sp (approx) | Bold (700) | Tabular numerals + `18.7 dp` box for `USD` unit |
| **Sub-Screen / Sheet Header** (`Analysis hub`, `Drawings`, `Symbol`) | `25.7–29.0 dp` | ~20–22 sp (approx) | Semibold (600) | Left-aligned inside bottom sheets |
| **Watchlist Ticker & Price** (`SPX`, `7,297.49`) | `24.3 dp` | ~16 sp (approx) | Medium/Semibold (500–600) | Right-aligned price; superscript pipette on FX |
| **Settings / Menu Row Label** (`Theme`, `Rate us`) | `21.0–26.3 dp` | ~15–16 sp (approx) | Regular/Medium (400–500) | Single-line high-contrast `#F5F5F5` |
| **Watchlist Description & Change %** | `22.0 dp` | ~13–14 sp (approx) | Regular (400) | Secondary `#8E94A0` (approx) for desc; Green/Red for % |
| **Card Subtitle / News Metadata / Portfolio Metrics** | `16.0–19.7 dp` | ~12–13 sp (approx) | Regular/Medium | `16.0 dp` label above `18.0 dp` value on Portfolio |
| **Section Overlines** (`CANDLES`, `TOOLS`, `BUILT-IN`) | `14.0–26.0 dp` | ~11–12 sp (approx) | Medium/Semibold | All-caps muted grey with slight positive tracking |
| **Bottom Navigation Labels** (`Watchlist`, `Chart`...) | `18.0 dp` (P) / `15.7 dp` (L) | ~11 sp (approx) | Medium (500) | Centered under `36 × 36 dp` icon container |
| **Chart Axis Labels** (Right price / Bottom time) | N/A (WebView canvas) | ~11–12 sp (approx) | Regular / Bold on majors | Right-aligned price ticks, monospace/tabular feel |

---

## 2. Spacing, Component Dimensions, & Layout Grid

| Component / Metric | Measured Dimension (from UI XML) | Visual / Structural Notes |
|---|---|---|
| **Viewport Width** | `360.0 dp` (portrait) / `792.7 dp` (landscape) | Standard `360 dp` phone baseline |
| **Screen Horizontal Margin (Cards & CTAs)** | `16.0 dp` (`328.0 dp` content width inside `360.0 dp`) | Consistent `16 dp` left/right outer gutter |
| **Top App Bar Height** | `48.0 dp` | Action icon hit targets `40.0 × 40.0 dp` to `56.0 × 48.0 dp` |
| **Watchlist Chip Bar Height** | `52.0 dp` | Pills `36.0 dp` high, `1.0 dp` vertical hairline separator |
| **Bottom Navigation Bar Height** | `52.0 dp` (+ `16.0 dp` gesture area = `68.0 dp`) | 5 equal tabs (`72.0 dp` wide each); `36.0 dp` tall in landscape |
| **Chart Bottom Toolbar Height** | `52.0 dp` | Timeframe hit target `52.0 × 52.0 dp`; action icons `40.0 × 40.0 dp` |
| **Watchlist Row Height** | `64.3 dp` (`40.0 dp` for section headers) | Separated by `1.0 dp` divider (`item_border`) |
| **Watchlist Swipe Action Width** | `65.0 dp` per button (`195.0 dp` total for 3 buttons) | Blue (Chart), Amber (Alert), Red (Delete) |
| **Symbol Search Result Row Height** | `66.3 dp` | Right `+` button hit area `56.0 × 56.0 dp` |
| **Primary Full-Width Pill CTA** (`Trade`, `Upgrade`, `Buy`) | `328.0 × 48.0 dp` | Full `48 dp` height, `~12 dp` or pill corner radius |
| **Settings Row Height** | `56.0 dp` | Toggle switch `54.0 × 24.0 dp` |
| **Explore Sparkline Carousel Card** | `140.0 × 128.0 dp` | `~8–12 dp` corner radius, `1 dp` subtle border |
| **Explore Quick Action Tiles** (`News`, `Calendar`, `Brokers`) | `104.0 × 72.0 dp` | 3-column equal grid with `8 dp` approx gap |
| **Drawing Tool Grid Tiles** | `104.0 × 72.0 dp` | 3-column grid inside bottom sheet |
| **Analysis Hub Top Grid Tiles** (`Layout setup`, etc.) | `104.0–105.3 × 58.7 dp` | 3-column grid, `1 dp` border |
| **Analysis Hub Tools Tiles** (`Indicators`, `Compare`) | `160.0 × 72.0 dp` | 2-column grid |
| **Paper Order Ticket Bid/Ask Buttons** | `105.0 × 48.0 dp` each (`Market` `108.0 × 48.0 dp`) | Spread badge (`20.3 × 18.7 dp`) centered on seam |
| **Paper Order Ticket Input Fields** | `148.0 × 48.0 dp` | Paired with `48.0 × 48.0 dp` `⇄` swap icon |
| **Chart Settings Color Swatches** | `34.0 × 34.0 dp` | Rounded square swatches with `1 dp` border |
| **Alert / Error Modal Card** (`Non-tradable symbol`) | `340.0 × 248.0 dp` | Centered modal with `300.0 × 48.0 dp` CTA |

---

## 3. Color Palette Observed (Approximate Visual Values)

- **Canvas / Base Background:** `#000000` (Pure OLED Black on Watchlist, Chart, Explore, Community, Settings).
- **Elevated Surfaces / Bottom Sheets / Cards:** Dark charcoal (`#131722` to `#1E222D` approx. for sheets/cards, `#2A2E39` approx. for dropdowns/pills).
- **Primary CTA / Active Accent:** High-contrast White (`#FFFFFF`) pills with `#000000` text for neutral actions (`Trade`, `Positions`, `Ok`); **TradingView Blue (`#2962FF` approx.)** for Buy/primary trading & search match highlights.
- **Semantic Bullish / Bearish:** Teal-Green (`#089981` / `#22AB94` approx.) and Coral-Red (`#F23645` approx.).
- **Warning / Alert Accent:** Amber/Orange (`#FF9800` approx. for delayed `D` badge, swipe alert button, favorite stars).
