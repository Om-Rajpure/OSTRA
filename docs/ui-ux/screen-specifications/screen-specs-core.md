# OSTRA — Screen Specifications: Entry, Markets, Discovery, Alerts & Profile

Covers Screens **1–7** and **17–18** (`360 × 800 dp` standard Android portrait reference; scales fluidly to `412 × 915 dp` and `360 × 793 dp`).

---

## S01 — Splash Screen
- **Dimensions:** `360 × 800 dp` edge-to-edge (`#0B0B0D` canvas).
- **Layout:** Centered hexagonal OSTRA emblem (`72 × 72 dp`, `#F5A623` stroke + `#22C98B` pulse vector), `Rajdhani` Bold `28 sp` wordmark (`OSTRA`), subtle `PRECISION MULTI-MARKET TERMINAL` overline (`#A1A1AA`), and bottom `120 × 2 dp` indeterminate `#F5A623` progress bar above `v1.0 · Amber Dark`.
- **Transitions:** Auto-advances within `800 ms` (returning/guest) or to `S02 Onboarding` on first launch.

## S02 — Onboarding (3-Slide Interactive Carousel)
- **Top Bar (`52 dp`):** Right-aligned `Skip` text button (`48 × 48 dp` hit, `#A1A1AA`).
- **Hero Visual (`328 × 300 dp`):** Vector cockpit card illustration (no cartoonish mascots):
  1. *Slide 1:* **Three Markets, One Cockpit** — Live NSE/BSE (IST), Forex & Gold (OTC), and 24/7 Crypto with honest session rules.
  2. *Slide 2:* **Zero-Obstruction Charting** — Thumb-zone intervals, inline Draw capsule, 1-tap indicators, and crosshair OHLC.
  3. *Slide 3:* **Risk-Free Paper Engine** — Practice with simulated USD/INR margin, live Bid/Ask spreads, and SL/TP tracking.
- **Footer (`156 dp`):** 3 pill dot indicators (`#F5A623` active `24 × 6 dp`, `#283447` inactive `6 × 6 dp`), `48 dp` Primary Amber CTA (`Continue` / `Start Exploring`), and secondary link (`Already have an account? Sign In`).

## S03 — Login / Registration (+ Guest Mode)
- **Header (`52 dp`):** Back chevron (`48 × 48 dp`) + `OSTRA` mini badge.
- **Segmented Mode Switch (`40 dp`):** `Sign In` | `Create Account`.
- **Form Area:** Email input (`48 dp`), Password / One-Time Code toggle (`48 dp`), `48 dp` Amber Primary CTA (`Continue`), divider (`OR`), `48 dp` Google OAuth outlined button (`#1E1E21` / `#283447`), and **`Continue as Guest (Paper Mode)`** ghost CTA (`48 dp`) so traders can test OSTRA without forced registration.

## S04 — Home / Market Overview
- **Top App Bar (`52 dp`):** Left `MARKETS` (`Rajdhani` `26 sp` Bold); Right `Search` (`48 dp`) + `Alerts Bell` (`48 dp` with active Amber count dot).
- **Session Intelligence Strip (`84 dp` horizontal 3-card row):**
  - `INDIA NSE` (`LIVE` or `CLOSED · Opens 09:15 IST`, `NIFTY 50 24,182.40 +0.64%`)
  - `FX & GOLD` (`LIVE · NY/LDN`, `XAUUSD 2,648.35 +0.54%`)
  - `CRYPTO` (`24/7 LIVE`, `BTCUSDT 96,420.50 +2.18%`)
- **Paper Account Mini-Banner (`52 dp`):** Compact `#141416` strip showing `Paper Equity $100,482.10` (`+0.48%`) + `Portfolio >` shortcut — **zero ad banners**.
- **Watchlist Workspace Preview (`S05` embedded directly below for 1-screen efficiency).**
- **States:** Structural skeleton loaders (`#141416`/`#1E1E21`) matching exact card & row geometry during hydration; offline/stale feed banner if socket drops.

## S05 — Watchlist (Integrated in Markets Tab + Manage Lists Sheet)
- **Watchlist Selector & Filter Strip (`44 dp`):** Horizontal pills (`Core Multi-Asset ▾`, `India Equities`, `FX & Gold`, `Crypto`) + right `+` Add Symbol & `⋮` List Options (`44 × 44 dp`).
- **Column Sub-Header (`28 dp`):** `INSTRUMENT` | `24H TREND` | `PRICE / CHG%` (`overline` `11 sp` `#A1A1AA`).
- **Collapsible Asset Sections (`40 dp` header):** `▾ FOREX & GOLD (3)`, `▾ CRYPTOCURRENCY (3)`, `▾ INDIA NSE (3)`.
- **Instrument Row (`64 dp` height):**
  - `36 dp` circular badge (overlapping dual flags for FX, geometric glyph for Gold/Crypto/NSE) + `14 dp` venue micro-tag.
  - Ticker (`Inter` `16 sp` SemiBold) + full name & session tag (`OTC` / `NSE` / `CLOSED`).
  - `56 × 24 dp` inline SVG sparkline (`#22C98B` or `#F05B68`, `#929AAA` when closed).
  - Right tabular `Roboto Mono` price (`15 sp`, with `11 sp` superscript pipette on FX e.g. `1.0932⁵`) + `%` delta (`12.5 sp`).
- **Swipe Left Action State:** Reveals 3 `64 × 64 dp` action tiles: `Chart` (`#1E1E21` Amber icon), `Alert` (`#1E1E21` Gold bell), `Remove` (`#F05B68` 18% fill).

## S06 — Instrument Search (Explore Tab & Global Search)
- **Sticky Search Pill (`48 dp`):** `#1E1E21`, `24 dp` radius, `Search ticker, company, or pair...` + trailing clear `×`.
- **Asset-Class Filter Chips (`36 dp`):** `All`, `India NSE`, `Forex & Gold`, `Crypto`, `Indices`.
- **States:**
  1. *Default / Explore:* `Recent Searches` chips + `Top Movers` horizontal cards + `Upcoming Market Events` (RBI Policy, US CPI, FOMC in user timezone).
  2. *Active Query + Multi-Venue Expand:* Matched substring highlighted in `#F5A623`. Primary row shows `56 dp` sparkline + chevron `v` to expand venues (e.g., `BTCUSDT` → `Binance Spot`, `Bybit Perp`, `Coinbase`) + trailing `+` / `✓` Watchlist toggle (`48 × 48 dp` hit target).

## S07 — Instrument Details (Drag-Dismissible Bottom Sheet, `72%`–`90%` height)
- **Header:** Asset badge + `Ticker` (`Rajdhani` `20 sp`) + `Venue & Session Pill` (`LIVE` / `CLOSED`) + `★` Watchlist + `×` Close.
- **Hero Price Block:** `Roboto Mono` `28 sp` SemiBold price + signed delta + `Indicative OTC` or `NSE Delayed/Live` provenance caption.
- **Mini Sparkline Preview (`120 dp` tall)** + range pills (`1D`, `1W`, `1M`, `3M`, `1Y`).
- **Contract / Market Rules Grid (2×2 `#1E1E21` tiles):** `Session Hours`, `Tick / Pip Size`, `Min Trade Size`, `Volume Type` (`Real Vol` vs `Tick Vol`).
- **Sticky Action Footer (`64 dp`):** Outlined `Alert` (`48 × 48 dp`), `Open Chart` (`#1E1E21` `#283447`-bordered `48 dp`), and Primary `Paper Trade` (`#22C98B`/`#F5A623` `48 dp`) — disabled with explanatory label if index is non-tradable (`NIFTY 50` Spot).

## S17 — Alerts Manager & Create Alert Sheet
- **Alerts Screen (`S17`):** Top App Bar (`ALERTS`, `+ New Alert`) + `Active (4)` | `Triggered (2)` segmented tabs. Each alert card (`76 dp`) shows `3 dp` Amber left stripe, symbol, condition (`Crosses Above 2,660.00`), current distance (`+0.44% away`), and `52 × 28 dp` toggle switch (`48 dp` hit box).
- **Create Alert Sheet (`S17b`):** Symbol pill, Trigger Condition (`Crossing`, `Crossing Up`, `Crossing Down`, `RSI Overbought/Oversold`), `Roboto Mono` target price stepper (pre-filled from Crosshair `+`!), Expiration (`Once`, `Every time`), Notification channel (`Push + In-App Sound`), and `48 dp` Amber `Create Alert` CTA.

## S18 — Profile & Settings (+ Data Sources `S18b`)
- **Profile Header Card:** Guest or Signed-in user avatar, Paper Mode badge (`DEMO ACCOUNT`), Sync status, and `Upgrade / Sign In` button if Guest.
- **Quick Hub Links (`56 dp` rows):** `Alerts Manager (4 active)`, `Data Sources & Feed Status` (`NSE`, `FX OTC`, `Crypto` latency + disclosure), `Paper Trading Reset ($100,000 / ₹10,00,000)`.
- **App Settings Groups:**
  - *Workspace:* `Default Launch Screen` (`Markets` vs `Last Active Chart`), `Session Timezone` (`IST UTC+5:30` / `UTC`).
  - *Device & Ergonomics:* `Keep Screen On while Charting` (`ON`), `Haptic Feedback on Crosshair & Pickers` (`ON`), `Hide Nav Bar in Landscape` (`ON`).
  - *About & Legal:* `Simulated Paper Trading Disclaimer`, `Version 1.0.0`.
