# OSTRA — Screen Specifications: Paper Trading & Portfolio (Screens 13–16)

All monetary figures and executions are **simulated Paper Trading** (`DEMO` badge visible in account header). Supports **multi-asset rules** across Forex/Gold, Crypto, and Indian Equities.

---

## S13 — Paper Trading Order Entry (Chart-Backed Split Sheet, `64%` Height)

- **Top `36%` Chart Visibility:** Live chart remains active above the sheet (`XAUUSD` / `BTCUSDT` / `RELIANCE`), rendering preview horizontal lines for Entry, Stop Loss (`#F05B68`), and Take Profit (`#22C98B`) as the user types!
- **Sheet Header (`48 dp`):** `Paper Order · XAUUSD` (`Rajdhani` `20 sp`) + `DEMO` gold pill + `×` Close.
- **Bid / Ask Direction Toggle (`52 dp`):**
  - Left: `SELL BID` (`2,648.10`, `#F05B68` active fill when Sell selected).
  - Center Seam Pill: Spread (`0.25` / `2.5 pips`).
  - Right: `BUY ASK` (`2,648.35`, `#22C98B` active fill when Buy selected).
- **Order Type Segmented Bar (`38 dp`):** `Market` | `Limit` | `Stop` (Limit/Stop reveals `Trigger Price` stepper).
- **Asset-Adaptive Sizing Block:**
  - *Forex / Gold:* `Lots` stepper (`0.01` step, e.g., `0.10 Lots = 10 oz`) + `1:20` simulated leverage pill.
  - *Crypto:* `Qty (BTC)` ⇄ `Total (USDT)` quick swap button + percentage chips (`25%`, `50%`, `100%`).
  - *Indian Equities:* `Shares` stepper (`1` step, `₹` INR estimated value).
- **Collapsible `Risk & Exits (TP / SL)` Card:** Toggleable Stop Loss (`price` or `%` / `₹` risk) and Take Profit (`price` or `R:R` e.g. `1:2.0`).
- **Pre-Trade Summary Strip (`36 dp`):** `Margin Req: $1,324.18` · `Est. Pip/Point: $1.00` · `Avail: $94,210.00`.
- **Submit CTA (`52 dp`):** Full-width `#22C98B` `Confirm Paper Buy` or `#F05B68` `Confirm Paper Sell`.
- **Guardrail States:**
  - *Non-Tradable Spot Index (`NIFTY 50`):* Shows clear inline panel explaining spot index cannot be traded directly in Paper Mode.
  - *Closed Market (`NSE` after 15:30 IST):* Disables `Market` instant fill with amber guidance: *"NSE is closed. Switch to Limit Order for next open (09:15 IST)."*

---

## S14 — Open Positions (Portfolio Tab — Default Sub-Tab)

- **Top Portfolio Header (`S16` Summary Strip Shared Across Tab 4):**
  - Wallet Switcher Pill: `Paper USD ($)` | `Paper INR (₹)` *(flagship multi-currency option; flagged for approval in Design Review)*.
  - Hero Equity: `Roboto Mono` `28 sp` `$100,482.10` + Unrealized PnL pill (`+$482.10 +0.48%`).
  - Compact 2×3 Metric Grid (`#1E1E21` tiles): `Unrealized PnL`, `Available Margin`, `Used Margin`, `Realized PnL`, `Margin Level`, `Open Risk`.
- **Sub-Tab Navigation (`40 dp`):** `Positions (3)` | `Orders (2)` | `History` | `Analytics`.
- **Position Card (`96 dp`, `#141416`, `1 dp` `#283447`):**
  - `3 dp` vertical left bar (`#22C98B` Long / `#F05B68` Short).
  - Row 1: `XAUUSD` + `BUY 0.25 Lots` badge + right `+$312.50 (+1.18%)` in `Roboto Mono`.
  - Row 2: `Entry 2,635.85 → Last 2,648.35` + `SL 2,625.00 · TP 2,670.00`.
  - Row 3 (Quick Actions): `Chart` (jumps to `S08` with position line), `Modify SL/TP`, and `Close` (`#F05B68` ghost button with 1-tap confirm sheet).
- **Empty State:** Crisp briefcase line icon + *"No open paper positions"* + `Explore Markets` Amber CTA.

---

## S15 — Orders and Trade History

- **Pending Orders View (`Orders` sub-tab):**
  - Shows active `Limit` and `Stop` orders (`EURUSD Buy Limit @ 1.0890 · 0.50 Lots`, `RELIANCE Buy Limit @ ₹1,275.00 · 20 Shares`).
  - Inline actions: `Edit` (opens `S13` pre-filled) and `Cancel` (`#F05B68`).
- **Trade History View (`History` sub-tab):**
  - Filter chips: `All`, `Wins`, `Losses`, `FX/Gold`, `Crypto`, `India NSE`.
  - Chronological closed-trade rows showing Entry → Exit price, Hold duration, Realized PnL (`+$184.20` / `-$42.00`), and `R-Multiple` (`+2.1R`).

---

## S16 — Portfolio / Performance (Analytics Sub-Tab)

- **Equity Curve Chart (`180 dp` tall `#141416` card):** Area/line chart (`#22C98B` / `#F5A623` baseline) with timeframe selector (`1W`, `1M`, `3M`, `ALL`).
- **Performance Scorecard (2×2 Grid):**
  - `Win Rate`: `62.5%` (`15W / 9L`)
  - `Profit Factor`: `1.94`
  - `Best / Worst Trade`: `+$640.00` / `-$195.00`
  - `Max Drawdown`: `-2.84%`
- **Asset Allocation Breakdown:** Horizontal stacked bar showing capital/margin split across `Forex & Gold`, `Crypto`, and `Indian Equities`.
- **Footer Disclaimer:** Subtle `#A1A1AA` caption: *"Simulated paper performance using illustrative/indicative demo feeds. Not financial advice."*
