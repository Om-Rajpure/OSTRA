# Open Market Android — Typography, Colors, and Spacing Measurements

- **Device Baseline:** OnePlus Nord 5 (`CPH2707`), effective resolution `1080 × 2378 px` @ `480 dpi` (`3.0 px = 1.0 dp`), viewport **`360.0 × 792.7 dp`**.
- **Measurement Method:** Element widths, heights, and bounds are measured directly from `uiautomator` XML (`px / 3.0 = dp`). Font family names and raw `sp` sizes are **visual / bounding-box estimates**.

---

## 1. Typography Observations (Approximate)

- **Font Family (Visual Observation):** Clean geometric/humanist sans-serif (Inter / SF Pro / Roboto-like) with crisp medium/semibold weights for headers and **tabular numerals + odometer digit-roll animations** on Watchlist prices (`02_watchlist.png`).

| UI Element | Measured Text Box Height | Approx. Font Size | Weight (Visual) | Notes |
|---|---|---|---|---|
| **Sheet / Auth Headline** (`Sign in or create an account`, `Indicators`) | `32.7 dp` | ~22–24 sp (approx) | Bold (700) | High-contrast dark ink `#131722` |
| **Chart Header Ticker & Price** (`SPY`, `731.00`) | `22.0 dp` (ticker) | ~18–20 sp (approx) | Semibold / Medium | Price uses tabular numerals |
| **Search / Spotlight Row Title** (`Bitcoin`, `Candle`, `Indicators`) | `25.7 dp` | ~16 sp (approx) | Medium/Semibold (500–600) | Clear primary label |
| **Watchlist Ticker & Price** (`BTC`, `59,892.4`) | `~24 dp` (approx) | ~15–16 sp (approx) | Semibold (600) | Animated vertical digit transitions |
| **Sheet Body / Auth Subtitle / Suggestions** | `21.0–24.7 dp` | ~14–15 sp (approx) | Regular (400) | Generous line spacing |
| **Secondary Metadata / Venue Subtitles** (`Binance Futu...`, `Trend`) | `21.0–23.7 dp` | ~12–13 sp (approx) | Regular (400) | Muted slate grey `#6B7280` approx. |
| **Bottom Pill Symbol & Sublabel** (`SPY` / `15m · NYSE`) | `18.3 dp` / `13.3 dp` | ~14 sp / ~11 sp (approx) | Bold / Regular | Compact 2-line center dock pill |
| **Bottom Nav Labels** (`Watchlist`, `Ask`, `Indicators`, `More`) | `16.0 dp` | ~11 sp (approx) | Medium (500) | Centered below clean outline icons |
| **Chart Axis Labels** (`736.00`, `18:00`) | Canvas rendered | ~11 sp (approx) | Regular (400) | Clean, understated light-grey/slate |

---

## 2. Spacing & Component Dimensions

| Component / Metric | Measured Dimension (from UI XML) | Visual / Structural Notes |
|---|---|---|
| **Viewport Width** | `360.0 dp` (portrait) / `792.7 dp` (landscape) | Standard `360 dp` phone width |
| **Outer Horizontal Gutter** | `16.0 dp` (`328.0 dp` content width inside `360.0 dp`) | Clean breathing room around inputs & CTAs |
| **Top Bar Height (Watchlist)** | `~48.0 dp` | `44 × 44 dp` action icons (`+`, list menu) |
| **Chart Header Circular Action Buttons** | `40.0 × 40.0 dp` (visual circles inside `48 dp` touch box) | Bookmark+, Grid, Fullscreen |
| **Bottom Navigation Bar Height** | `~64.0 dp` (`56 × 64 dp` tab targets) | Single-row `48 dp` consolidated bar in landscape |
| **Center Hero Instrument Pill** (`SPY 15m · NYSE`) | `128.0 × 44–48 dp` | Full pill radius (`~24 dp`), `1 dp` subtle border |
| **Quick-Interval Strip Height** | `48.0 dp` | `45–51 × 30 dp` pills inside `48 dp` tall hit boxes |
| **Collapse Nav Tab (`[v]`)** | `44.0 × 28.0 dp` | Anchored right above `More` |
| **Floating Draw FAB & Expanded Tool Pill** | `44.0 × 44.0 dp` buttons (`48 dp` hit area) | Pure pill capsule with subtle drop shadow |
| **Market Search Pill Input** | `328.0 × 52.0 dp` | Full pill shape (`#F1F3F6` fill) |
| **Market Search Filter Icons** (`NASDAQ`, `NYSE`...) | `44.0 × 44.0 dp` circles (`48 dp` touch height) | Venue logos replace text-only dropdown clutter |
| **Market Search Result Row** | `360.0 × 64.0 dp` | Includes inline sparkline + expand chevron |
| **Official Indicator Preview Card** | `130.0 × 140.7 dp` | Horizontal carousel with chart thumbnail |
| **Community Indicator Row** | `360.0 × 66.0 dp` | `48 dp` square rounded thumbnail + `30 dp` `+` button |
| **More Menu List Row** (`Chart` / `Data` / `App`) | `360.0 × 52.0 dp` | Clean borderless rows with right-aligned current state |
| **More Menu 3-Tab Segment** (`Chart` / `Data` / `App`) | `109.3 × 44.0 dp` per tab | Crisp `2 dp` dark bottom indicator bar |
| **Auth Primary CTA** (`Email me a code`) | `328.0 × 56.0 dp` | Large rounded pill (`56 dp` tall!) |
| **Auth OAuth Buttons** (`Google`, `X`) | `160.0 × 56.0 dp` each | 2-column pill buttons with `1 dp` `#E5E7EB` border |
| **Axis Quick Toggles** (`A`, `L`, Timer) | `16.0 × 16.0 dp` | Very compact corner icons |

---

## 3. Color Palette & Iconography Observed (Approximate)

- **Theme:** Bright **Light Mode** (`#FFFFFF` pure white canvas, `#F2F4F7` / `#F1F3F6` soft cool-grey surfaces, `#E5E7EB` subtle borders).
- **Primary Ink:** Deep Slate-Black (`#131722` / `#111827` approx.) for primary text, active pills, and live price tags.
- **Brand Accent:** Warm Coral / Terracotta (`#E06D53` approx. mascot & wordmark; soft `#E8B4A6` disabled/warm CTA tint on Auth).
- **Semantic Market Colors:** Emerald-Teal (`#0D9488` / `#10B981` approx.) for bullish/positive %; Coral-Red (`#EF4444` / `#F05252` approx.) for bearish/negative %.
- **Iconography:** Soft, rounded, consistent `1.5–2 dp` stroke geometric line icons (`Bookmark`, `Grid`, `Pencil`, `Indicators` 3-bar icon, `Clock` timer, `Bell+`) paired with real circular asset/exchange logos.
