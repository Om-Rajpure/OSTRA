# OSTRA — Multi-Market Trading Rules, Operational Constraints & Financial Mechanics

**Document ID:** OSTRA-RES-MARKETS-02  
**Target:** OSTRA Multi-Market Trading, Technical Analysis & Simulated Execution Platform  
**Date:** November 30, 2026  
**Status:** Comprehensive Market Rules & Financial Engineering Research  
**Author:** Principal Financial Market Architect, Trading Systems Engineer & Regulatory Lead  

---

## 1. Executive Summary

OSTRA is engineered as a multi-asset trading analysis platform spanning **Indian Equities & Derivatives (NSE/BSE), US Equities (NYSE/NASDAQ), 24/7 Cryptocurrency, Over-The-Counter Forex, and Global Commodities**. 

A fatal flaw in generic charting platforms is treating every financial asset as a simple uniform time-series of floating-point numbers. In reality, each financial market operates under distinct legal frameworks, session boundaries, trading calendars, precision rules, corporate actions, and margin mechanics. 

This research establishes the exhaustive operational and mathematical rules for each supported market family, determining how these constraints govern **chart construction, instrument metadata, paper-trading execution, and data licensing**.

---

## 2. Indian Financial Markets (NSE & BSE)

Indian markets represent OSTRA's primary geographic differentiator. The platform must reflect exact National Stock Exchange (NSE) and Bombay Stock Exchange (BSE) exchange mechanics.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          NSE / BSE TRADING DAY (IST)                        │
├──────────────┬──────────────┬──────────────┬──────────────┬─────────────────┤
│ 09:00–09:08  │ 09:08–09:12  │ 09:12–09:15  │ 09:15–15:30  │ 15:40–16:00     │
│ Pre-Open     │ Order        │ Transition   │ Regular      │ Post-Closing    │
│ Order Entry  │ Matching     │ Buffer       │ Continuous   │ Weighted Orders │
└──────────────┴──────────────┴──────────────┴──────────────┴─────────────────┘
```

### 2.1 Exchange Sessions & Trading Calendar
1. **Pre-Open Session (09:00 – 09:15 IST):**
   - `09:00 – 09:08`: Order entry, modification, and cancellation.
   - `09:08 – 09:12`: Order matching and equilibrium price discovery (single opening price determined via multilateral netting).
   - `09:12 – 09:15`: Buffer period to transition to normal continuous trading.
   - **Chart Impact:** Pre-open trades establish the official opening price of the daily candle. Intraday 1-minute charts should render pre-open volume separately or fold it into the 09:15 bar.
2. **Regular Continuous Trading (09:15 – 15:30 IST):**
   - Standard continuous matching engine for equities and derivatives.
3. **Closing & Post-Market Session (15:30 – 16:00 IST):**
   - `15:30`: Normal market closes. Official closing price is calculated as the **volume-weighted average price (VWAP) of the last 30 minutes (15:00 – 15:30 IST)**, not the last traded tick!
   - `15:40 – 16:00`: Post-market trading where orders are matched strictly at the official weighted closing price.
4. **Exchange Holidays & Muhurat Trading:**
   - Observes statutory Indian holidays (Republic Day, Independence Day, Gandhi Jayanti, Diwali, Holi, Eid, Christmas, etc.).
   - Special annual **Muhurat Trading** session on Diwali evening (typically 1 hour, e.g., 18:15 – 19:15 IST). OSTRA's market calendar engine must treat this as an active trading session.

### 2.2 Equity vs. Derivatives (Futures & Options) Mechanics

| Parameter | Indian Cash Equities (NSE/BSE) | Equity Derivatives (NSE F&O) |
|---|---|---|
| **Settlement Cycle** | $T+1$ Rolling Settlement (Optional $T+0$ pilot for top 25 scrips) | Daily cash mark-to-market; physical settlement on expiry for stock F&O |
| **Standard Tick Size** | `₹0.05` (Pilot allows `₹0.01` on stocks priced $< ₹250$ on BSE/NSE) | `₹0.05` standard across all index and stock derivatives |
| **Price Precision** | 2 decimal places (`₹1,268.40`) | 2 decimal places |
| **Lot Size** | 1 share (fractional shares are illegal in India) | Fixed lot multipliers (e.g. NIFTY = 25/75; BANKNIFTY = 15; RELIANCE = 250) |
| **Circuit Limits / Price Bands** | Dynamic bands (2%, 5%, 10%, 20%). Non-F&O stocks freeze completely at circuit. | No operating circuit limit, but dynamic dummy bands (10%) that cool off for 15 mins. |
| **Index Circuit Breakers** | Market-wide circuit breaker at 10%, 15%, 20% on NIFTY/SENSEX triggers nationwide halts (45m to rest of day). | Derives halt from cash market. |
| **Contract Expiration** | Perpetual ownership of equity shares | Weekly index options; Monthly futures & options (last Thursday of month). |

### 2.3 Regulatory Updates: SEBI Index Derivative Rationalization (2024–2026 Rules)
The Securities and Exchange Board of India (SEBI) introduced sweeping reforms to curb excessive retail speculative volume in index options:
1. **Single Benchmark Expiry per Exchange:** Exchanges are restricted to **only one index derivative contract with weekly expiry per exchange**. (NSE retains `NIFTY 50` on Thursdays; BSE retains `SENSEX` on Fridays). Midcap/BankNifty weekly expiries have been rationalized.
2. **Contract Size Upward Revision:** Minimum contract value increased from ₹5 Lakhs to ₹15–20 Lakhs, forcing lot size increases (e.g., NIFTY lot sizes increased to reduce retail contract counts).
3. **Upfront Option Premium Collection:** Mandatory upfront margin collection for option buyers; intraday margin peak reporting.

### 2.4 Corporate Actions & Chart Adjustment
- **Splits & Bonuses:** e.g., a 1:10 split or 1:1 bonus cuts the nominal share price.
- **Chart Impact:** Unadjusted historical charts display artificial 50%–90% price drops that destroy technical indicators (moving averages, RSI). OSTRA must provide an **Adjusted (`Adj`) vs. Unadjusted** chart toggle. Adjusted series recalculate past OHLC bars backward using corporate action factor ratios:
  $$	ext{Price}_{	ext{adj}} = 	ext{Price}_{	ext{orig}} 	imes rac{	ext{Post-Action Shares}}{	ext{Pre-Action Shares}}$$

---

## 3. United States Financial Markets (NYSE & NASDAQ)

### 3.1 Trading Sessions & Daylight Saving Time (DST) Transitions
1. **Trading Schedule (Eastern Time - US):**
   - **Pre-Market:** 04:00 – 09:30 EST (High spread, lower liquidity, institutional/retail ECNs).
   - **Regular Trading Hours (RTH):** 09:30 – 16:00 EST (Primary liquid auction).
   - **After-Hours:** 16:00 – 20:00 EST (Earnings releases, corporate announcements).
2. **The Daylight Saving Time (DST) Asymmetry:**
   - The US toggles between Eastern Standard Time (EST = UTC-5) and Eastern Daylight Time (EDT = UTC-4).
   - India (IST = UTC+5:30) does **not** observe DST.
   - **Crucial System Impact:** US market open in Indian Standard Time (IST) shifts dynamically by 1 full hour twice a year:
     - During US Summer (EDT): US Market opens at **19:00 IST** (07:00 PM) and closes at **02:30 IST**.
     - During US Winter (EST): US Market opens at **20:00 IST** (08:00 PM) and closes at **03:30 IST**.
   - OSTRA's market session service must calculate market open dynamically using IANA timezone databases (`America/New_York`), never hardcoding a static IST offset!

### 3.2 Market Data Architecture: Consolidated Tape (SIP) vs. Direct Feeds
- **The Securities Information Processor (SIP):** Under Regulation NMS, US market data is consolidated across all 16 US equity exchanges by two processors:
  - **CTA (Consolidated Tape Association):** Tape A (NYSE), Tape B (NYSE American, Regional).
  - **UTP (Unlisted Trading Privileges):** Tape C (NASDAQ).
  - The SIP calculates the official **NBBO (National Best Bid and Offer)**.
- **Direct Feeds vs. SIP:** Direct exchange feeds (NASDAQ TotalView, NYSE Integrated) bypass the SIP and arrive 5–15 milliseconds faster, but cost thousands of dollars per month. For OSTRA retail analysis, SIP-consolidated or licensed delayed feeds represent the industry standard.
- **Sub-Penny Rule (Reg NMS Rule 612):** Stocks priced $\ge \$1.00$ have a minimum tick size of `$0.01`. Stocks priced $< \$1.00$ trade in sub-penny increments (`$0.0001`).

---

## 4. Cryptocurrency Markets (Spot & Perpetuals)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       CRYPTO ASSET CLASS CHARACTERISTICS                    │
├──────────────────────┬────────────────────────┬─────────────────────────────┤
│ CHARACTERISTIC       │ CRYPTO SPOT            │ CRYPTO PERPETUAL FUTURES    │
├──────────────────────┼────────────────────────┼─────────────────────────────┤
│ Trading Window       │ 24/7/365 Non-stop      │ 24/7/365 Non-stop           │
│ Expiry Date          │ None (Asset Ownership) │ None (Perpetual rollover)   │
│ Pricing Anchor       │ Direct Cash Orderbook  │ Pegged via Funding Rate     │
│ Leverage             │ 1x (Cash)              │ Up to 20x–100x              │
│ Liquidation Risk     │ None                   │ Mark Price triggers liq     │
│ Settlement Asset     │ Base / Quote (BTC/USDT)│ USDT / USDC / Coin-Margined │
└──────────────────────┴────────────────────────┴─────────────────────────────┘
```

### 4.1 Perpetual Futures & The Funding Rate Mechanism
Cryptocurrency perpetual futures (`BTCUSDT-PERP`) do not expire. To prevent the perpetual contract price from diverging permanently from the underlying spot index, exchanges utilize the **Funding Rate**:
- Every 8 hours (00:00, 08:00, 16:00 UTC) or 1 hour (on high-volatility venues):
  - If Perpetual Price $>$ Spot Index Price (Bullish / Premium): Funding rate is positive; **Longs pay Shorts**.
  - If Perpetual Price $<$ Spot Index Price (Bearish / Discount): Funding rate is negative; **Shorts pay Longs**.
- **Chart & Simulation Requirement:** OSTRA's canonical model must support a `funding_rate` field. In paper trading, perpetual positions held across funding timestamps must debit or credit the user's paper balance:
  $$	ext{Funding Payment} = 	ext{Position Size} 	imes 	ext{Mark Price} 	imes 	ext{Funding Rate}$$

### 4.2 Precision, Decimals & Non-Standard Tick Sizes
- Unlike equity markets where tick sizes are standardized (e.g. ₹0.05 or $0.01), crypto tick sizes and step sizes vary by asset:
  - `BTCUSDT`: Price tick `$0.10`, Quantity step `0.001 BTC`.
  - `SOLUSDT`: Price tick `$0.01`, Quantity step `0.01 SOL`.
  - `PEPEUSDT` / `SHIBUSDT`: Price tick `$0.0000001`, Quantity step `1,000`.
- The chart coordinate system and order ticket must dynamically format decimal places based on instrument metadata. Hardcoding 2 decimal places breaks crypto charts.

### 4.3 Mark Price vs. Last Traded Price (Liquidation Mechanics)
To protect traders from "scam wicks" (brief price crashes caused by an illiquid market order eating the order book), perpetual exchanges decouple execution from liquidation:
- **Last Price:** The price of the most recent trade on that specific order book. Used for chart display.
- **Mark Price:** Calculated as:
  $$	ext{Mark Price} = 	ext{Spot Index Price} + 	ext{Moving Average of Basis (Perp - Spot)}$$
- **Simulation Rule:** In Paper Trading, stop-loss and liquidation triggers **must evaluate against the Mark Price**, preventing premature simulated liquidations during abnormal spread spikes.

---

## 5. Foreign Exchange (Forex) & Precious Metals

Forex is an Over-The-Counter (OTC) decentralized network without a central physical exchange.

```
                      [ GLOBAL FOREX 24/5 TRADING SESSIONS ]
┌────────────────────────┬────────────────────────┬───────────────────────────┐
│ TOKYO / ASIAN SESSION  │ LONDON / EUROPEAN      │ NEW YORK / US SESSION     │
│ 00:00 – 09:00 UTC      │ 07:00 – 16:00 UTC      │ 12:00 – 21:00 UTC         │
└────────────────────────┴────────────────────────┴───────────────────────────┘
                         ▲                        ▲
                         └────── HIGH OVERLAP ────┘
                             (12:00 – 16:00 UTC)
```

### 5.1 Trading Hours & Weekend Market Gaps
- **24/5 Trading Hours:** Forex opens Sunday at 17:00 EST (Sydney/Wellington open) and closes Friday at 17:00 EST (New York close).
- **Weekend Gap Risk:** Over the weekend, geopolitical events or economic summits cause currency values to gap significantly. The Monday open price is frequently disconnected from Friday's close, creating unfillable chart gaps that paper trading orders must handle realistically.

### 5.2 Pip, Pipette & Precision Nomenclature
- **Standard Pip:** 4th decimal place (`0.0001`) for major pairs (`EURUSD`, `GBPUSD`). For Japanese Yen pairs (`USDJPY`), a pip is the 2nd decimal place (`0.01`).
- **Pipette (Fractional Pip):** The 5th decimal place (`0.00001`) on majors and 3rd on Yen (`0.001`).
- **UI Requirement:** OSTRA renders pipettes as superscript numerals (`1.0542⁵`) to distinguish institutional micro-spreads from whole pips.

### 5.3 Lot Sizing & Notional Value
- In Forex, quantity is expressed in standardized lots:
  - **Standard Lot (1.0):** 100,000 units of the base currency.
  - **Mini Lot (0.1):** 10,000 units.
  - **Micro Lot (0.01):** 1,000 units.
- **Pip Value Formula:** For EURUSD with a 1.0 Standard Lot, 1 pip ($0.0001) is worth exactly **$10.00 USD**.

### 5.4 Swap / Rollover Interest & Wednesday Triple Swap
- Positions held overnight at 17:00 EST incur a **Swap Fee (Rollover)** based on the interest rate differential between the base and quote currency central banks.
- **Wednesday Triple Swap Rule:** Because spot forex trades settle $T+2$, holding a trade over Wednesday night covers the weekend rollover (Saturday and Sunday). **Wednesday swap is charged at 3x standard daily rate**.

### 5.5 Honest Volume Disclosure: Tick Volume vs. Exchange Traded Volume
- In equity markets, volume represents the literal number of shares legally transferred across the exchange clearinghouse.
- In Forex, because there is no central clearinghouse, **volume represents Tick Volume (the frequency of quote updates per unit of time)**.
- **Strict Compliance Rule:** OSTRA must never label Forex volume as traded dollar volume. The chart volume histogram must be labeled: **`TICK VOL (OTC)`**.

---

## 6. Commodities Markets

Commodities include energy (Crude Oil, Natural Gas) and metals (Gold, Silver, Copper).

### 6.1 Spot vs. CFD vs. Exchange Futures
1. **Spot / Bullion:** Immediate physical ownership or allocated bank holding (`XAUUSD`).
2. **CFD (Contract for Difference):** Cash-settled derivative tracking the spot/futures price, provided by retail brokers with overnight financing.
3. **Exchange Futures (MCX / CME / NYMEX):** Standardized exchange contracts with fixed expiry dates and formal physical delivery or cash settlement obligations.

### 6.2 Indian Commodity Mechanics (MCX — Multi Commodity Exchange)
- **Extended Evening Sessions:** MCX operates from **09:00 to 23:30 IST** (extended to 23:55 IST during US Daylight Saving Time). The evening session allows Indian traders to participate in volatile commodity swings driven by US inventory reports (EIA Crude Oil inventory, Fed announcements).
- **Contract Multipliers:**
  - `CRUDEOIL`: 100 barrels per lot; tick size ₹1.00.
  - `GOLD`: 1 kg (1000 grams); tick size ₹1.00 per 10g.
  - `GOLDM` (Gold Mini): 100 grams.

### 6.3 Continuous Futures Chart Construction
Futures contracts expire monthly or quarterly. A chart showing only the March contract would only contain 3 months of data. To perform multi-year technical analysis, charting platforms build **Continuous Futures Contracts** (`CRUDEOIL1!`, `GOLD1!`):
- **Roll Triggers:** Transitioning from the front-month contract to the next-month contract is triggered by:
  1. *Open Interest (OI) Roll:* Rolls when the next-month contract's OI exceeds front-month OI. (Most common for active traders).
  2. *Fixed Days Before Expiration:* Rolls exactly 3 or 5 days before expiration.
- **Back-Adjustment Methods:** Because the next contract price is almost never identical to the expiring contract (due to Contango or Backwardation), switching creates an artificial price jump on the chart:
  - *Unadjusted:* Preserves actual historic traded prices, but exhibits chart gaps at every contract roll.
  - *Back-Adjusted (Ratio / Difference):* Adjusts historic bars downward or upward to create smooth, gap-free continuous trendlines for moving averages and Fibonacci indicators.

---

## 7. Operational Feature Matrix: MVP vs. Deferred Scope

To prevent scope creep and ensure exceptional chart performance, features are categorized into **Phase 1 MVP Scope** and **Phase 2 Deferred Scope**:

| Market Family | Phase 1 (MVP Scope) | Phase 2 (Deferred Post-Validation) |
|---|---|---|
| **Indian Markets (NSE/BSE)** | • Cash Equities (`RELIANCE`, `TCS`, `INFY`)<br>• Major Spot Indices (`NIFTY 50`, `BANKNIFTY`, `SENSEX`)<br>• Real-time / Delayed session badges<br>• Adjusted vs Unadjusted daily charts<br>• Paper trading on Cash Equities | • Complex Multi-Leg Options Strategies (Iron Condor, Straddles)<br>• Live Options Greeks calculations (Delta, Theta, Gamma, Vega)<br>• F&O Ban Period alerts<br>• Real Broker execution integration |
| **US Markets (NYSE/NASDAQ)** | • Top 500 US Stocks (`AAPL`, `NVDA`, `MSFT`, `TSLA`)<br>• Major Index Tracking (`S&P 500`, `NASDAQ 100`)<br>• Dynamic DST-aware market session badges<br>• Regular trading hours (RTH) charting<br>• Paper trading on US Equities | • Pre-Market & After-Hours extended bar overlays<br>• Level 2 Market Depth / Order Book Ladder<br>• SEC EDGAR direct filings integration |
| **Cryptocurrency** | • Top 50 Spot Pairs (`BTCUSDT`, `ETHUSDT`, `SOLUSDT`)<br>• 24/7/365 uninterrupted charting<br>• Dynamic tick/quantity precision formatting<br>• Paper trading on Crypto Spot | • Perpetual Futures Funding Rate historical overlays<br>• Cross vs Isolated Margin paper simulation<br>• Liquidation heatmap analytics |
| **Forex & Metals** | • Major Currency Pairs (`EURUSD`, `GBPUSD`, `USDINR`)<br>• Gold Spot (`XAUUSD`) & Silver (`XAGUSD`)<br>• Superscript pipette rendering (`1.0542⁵`)<br>• Explicit `TICK VOL (OTC)` labeling<br>• Paper trading in Standard/Mini Lots | • Broker-to-Broker spread comparison matrices<br>• Overnight Swap interest calculation in paper ledger |
| **Commodities** | • Crude Oil (`CRUDEOIL`) & Gold (`GOLD`)<br>• Continuous futures chart display<br>• MCX session hours integration (09:00–23:30 IST) | • Multi-contract roll selector (OI vs Calendar)<br>• Physical delivery notice alerts |

---

## 8. Summary of Engineering Rules for OSTRA Platform

1. **Market-Aware Timezone Conversion:** All internal backend timestamps are stored strictly in UTC epoch milliseconds. Formatting for chart display is driven dynamically by the instrument's canonical timezone (`Asia/Kolkata`, `America/New_York`, `UTC`).
2. **Honest Volume Policy:** Volume bars on Forex must be explicitly labeled `TICK VOL (OTC)`. Equity volume must reflect cleared shares.
3. **Strict Precision Formatting:** Instrument metadata dictates decimal precision ($2, 3, 5, 	ext{or } 8$). Never format floating-point currency with generic `.toFixed(2)` routines.
4. **Non-Tradable Index Safeguard:** Spot indices (`NIFTY 50`, `SENSEX`, `SPX`) must clearly display a `NON-TRADABLE SPOT INDEX` badge in the order ticket, directing users to trade corresponding futures, ETFs, or constituent stocks.
