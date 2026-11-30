# OSTRA — Paper Trading Simulation Engine, Financial Ledger & Execution Rules

**Document ID:** OSTRA-SPEC-PAPER-05  
**Target:** OSTRA Multi-Market Trading, Technical Analysis & Simulated Execution Platform  
**Date:** November 30, 2026  
**Status:** Comprehensive Paper Trading Simulation Engine Specification  
**Author:** Principal Trading Systems Architect, Risk Management Specialist & Financial Engineer  

---

## 1. Executive Summary & Educational Mission

Paper trading (simulated order execution) is a core user acquisition hook and risk-free testing playground for OSTRA. 

Many competing platforms offer simplistic "toy" simulators that fill orders at arbitrary prices without accounting for real-world market friction (spread, slippage, liquidity, fees, session boundaries). This gives retail beginners a false sense of profitability. OSTRA's Paper Trading Engine is engineered as an **institutional-grade market-aware simulation engine**:
- **Honest Market Friction:** Enforces realistic Bid/Ask spreads, volatility-based slippage, and asset-specific brokerage/statutory fee deductions.
- **Session-Aware Rejection:** Prevents executing market orders when exchanges are closed (or converts them to After-Market Orders - AMO).
- **Dual Virtual Wallets:** Employs an explicit **Paper INR (₹)** and **Paper USD ($)** multi-currency ledger, preventing confusing cross-currency forex conversions for domestic Indian traders.
- **Air-Gapped Safety:** 100% isolated from real broker routing; zero accidental execution liability.

---

## 2. Order Types & Execution Lifecycle

```
[ User Submits Order Ticket ] (Market / Limit / Stop / Bracket)
             │
             ▼
[ Order Validation Engine ]
 • Is market session open? (If closed: Reject or tag AMO)
 • Is instrument tradable? (Reject non-tradable spot indices: NIFTY 50)
 • Is paper margin sufficient? (Balance >= Margin Required)
             │
             ├──────────────────────────┐
             ▼ (Passes Validation)      ▼ (Fails Validation)
   [ Simulated Order State ]     [ REJECTED STATE ]
   Status: PENDING               Expose error: "Insufficient Margin"
             │
             ▼
   [ Matching Engine Evaluation Loop ]
   • Market Order ──► Fills immediately at current Bid/Ask + Slippage
   • Limit Order  ──► Evaluates ticks: Fills when Market reaches Limit Price
   • Stop Order   ──► Triggers when Market trades through Stop Price
             │
             ▼
   [ FILLED STATE ]
   • Update Position Quantity & Average Entry Price
   • Deduct Simulated Brokerage & Taxes
   • Lock Active Bracket SL / TP Triggers (OCO)
```

### 2.1 Order Type Execution Rules

| Order Type | Side | Trigger & Execution Condition | Fill Price Formula |
|---|:---:|---|---|
| **Market Order** | BUY | Immediate fill at current market price | $	ext{Fill Price} = 	ext{Current Ask} + 	ext{Simulated Slippage}$ |
| **Market Order** | SELL | Immediate fill at current market price | $	ext{Fill Price} = 	ext{Current Bid} - 	ext{Simulated Slippage}$ |
| **Limit Order** | BUY | Fills only when market offers at or below limit | Condition: $	ext{Current Ask} \le 	ext{Limit Price}$; Fills at $	ext{Limit Price}$ |
| **Limit Order** | SELL | Fills only when market bids at or above limit | Condition: $	ext{Current Bid} \ge 	ext{Limit Price}$; Fills at $	ext{Limit Price}$ |
| **Stop-Loss (SL)**| SELL | Protective stop to limit downside on Long | Triggers when $	ext{Market Last} \le 	ext{Stop Price}$; Executes as Market Order |
| **Stop-Loss (SL)**| BUY | Protective stop to limit upside on Short | Triggers when $	ext{Market Last} \ge 	ext{Stop Price}$; Executes as Market Order |
| **Take-Profit (TP)**| SELL/BUY | Closes position at favorable target | Operates as a resting Limit Order |
| **Bracket (OCO)**| BOTH | Parent Order + simultaneous TP and SL | **One-Cancels-Other (OCO):** When TP fills, SL is automatically cancelled, and vice versa. |

---

## 3. Realistic Market Friction: Spreads, Slippage & Fees

A simulation that ignores friction is dangerous. OSTRA injects realistic friction parameters based on asset class:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      REALISTIC MARKET FRICTION MATRIX                       │
├─────────────────┬────────────────────┬──────────────────┬───────────────────┤
│ ASSET CLASS     │ BID/ASK SPREAD     │ SLIPPAGE MODEL   │ STATUTORY / COMM. │
├─────────────────┼────────────────────┼──────────────────┼───────────────────┤
│ Indian Equities │ Real Quote Spread  │ 0.01% – 0.05% of │ 0.1% round-trip   │
│ (NSE / BSE)     │ (Min 1 tick ₹0.05) │ trade value      │ (STT, GST, Stamp) │
├─────────────────┼────────────────────┼──────────────────┼───────────────────┤
│ US Equities     │ Real Quote Spread  │ 0.01% – 0.03% of │ $0.005 / share    │
│ (NYSE / NASDAQ) │ (Min 1 cent $0.01) │ trade value      │ (Simulated retail)│
├─────────────────┼────────────────────┼──────────────────┼───────────────────┤
│ Crypto Spot     │ Exchange Spread    │ 0.05% – 0.15%    │ 0.10% Maker /     │
│ (BTC / ETH / SOL│ (From WS Orderbook)│ (Higher on alts) │ 0.10% Taker fee   │
├─────────────────┼────────────────────┼──────────────────┼───────────────────┤
│ Forex           │ Dynamic Spread     │ 0.2 – 0.8 pips   │ Zero commission   │
│ (EURUSD / GBPUSD│ (0.8 to 2.0 pips)  │ (Liquid majors)  │ (Spread markup)   │
├─────────────────┼────────────────────┼──────────────────┼───────────────────┤
│ Gold & Crude Oil│ 2 – 5 ticks        │ 0.02% – 0.08%    │ Standard exchange │
│ (Commodities)   │                    │                  │ turnover charges  │
└─────────────────┴────────────────────┴──────────────────┴───────────────────┘
```

### 3.1 Simulated Slippage Calculation
For market orders executed during regular trading hours, slippage is computed as a stochastic micro-adjustment:
$$	ext{Slippage} = 	ext{Current Price} 	imes 	ext{UniformRandom}(0.0001, 0.0005) 	imes 	ext{VolatilityMultiplier}$$
During high-impact news events (e.g. CPI announcements), `VolatilityMultiplier` scales to $3	imes$, modeling real-world order book thinning.

---

## 4. Position Ledger & Financial Calculations

The paper trading ledger tracks positions, margins, and P&L using double-entry accounting principles:

### 4.1 Average Entry Price Accumulation
When a trader adds to an existing position (averaging up or down), the new average entry price is calculated as:
$$	ext{AvgPrice}_{	ext{new}} = rac{(	ext{Qty}_{	ext{old}} 	imes 	ext{AvgPrice}_{	ext{old}}) + (	ext{Qty}_{	ext{added}} 	imes 	ext{FillPrice}_{	ext{added}})}{	ext{Qty}_{	ext{old}} + 	ext{Qty}_{	ext{added}}}$$

### 4.2 Real-Time Unrealized Profit & Loss (Unrealized PnL)
Evaluated dynamically on every incoming tick from the market data stream:
- **For Long Positions:**
  $$	ext{Unrealized PnL} = (	ext{Current Bid} - 	ext{AvgEntryPrice}) 	imes 	ext{Quantity} 	imes 	ext{ContractMultiplier}$$
- **For Short Positions:**
  $$	ext{Unrealized PnL} = (	ext{AvgEntryPrice} - 	ext{Current Ask}) 	imes 	ext{Quantity} 	imes 	ext{ContractMultiplier}$$

### 4.3 Realized Profit & Loss (Realized PnL)
When closing all or part of an open position:
$$	ext{Realized PnL} = (	ext{ExitFillPrice} - 	ext{AvgEntryPrice}) 	imes 	ext{ClosedQty} 	imes 	ext{ContractMultiplier} - 	ext{TotalFees}$$
The Realized PnL is immediately credited/debited to the user's cash balance.

### 4.4 Margin & Leverage Accounting
- **Cash Accounts (Equities):**
  $$	ext{Margin Required} = 	ext{Quantity} 	imes 	ext{Price} \quad (	ext{Leverage} = 1	imes)$$
- **Intraday Margin (Indian MIS / US Day Trading):**
  $$	ext{Margin Required} = rac{	ext{Quantity} 	imes 	ext{Price}}{	ext{Leverage}} \quad (	ext{e.g. } 5	imes 	ext{ leverage } \implies 20\% 	ext{ margin})$$
- **Total Account Equity:**
  $$	ext{Account Equity} = 	ext{Cash Balance} + \sum 	ext{Unrealized PnL}$$
- **Available Margin:**
  $$	ext{Available Margin} = 	ext{Account Equity} - \sum 	ext{Used Margin}$$
- **Margin Call / Simulated Liquidation:**
  If $	ext{Available Margin} \le 0$ (or Account Equity drops below Maintenance Margin), the simulation engine automatically closes open positions starting with the largest losing position.

---

## 5. Dual Virtual Wallet Architecture (INR vs. USD)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    OSTRA DUAL-WALLET ARCHITECTURE                           │
├──────────────────────────────────────┬──────────────────────────────────────┤
│ 1. PAPER INR WALLET (₹)              │ 2. PAPER USD WALLET ($)              │
│    Default Balance: ₹10,00,000 INR   │    Default Balance: $100,000 USD     │
├──────────────────────────────────────┼──────────────────────────────────────┤
│ • Indian Equities (NSE / BSE)        │ • US Equities (NYSE / NASDAQ)        │
│ • Indian Indices & F&O               │ • 24/7 Cryptocurrency Pairs          │
│ • MCX Commodities (INR contracts)    │ • Global Forex (EURUSD, GBPUSD)      │
│ • T+1 Indian Settlement              │ • Commodities (XAUUSD Gold, WTI)     │
└──────────────────────────────────────┴──────────────────────────────────────┘
```

### Why Separate Wallets Outperform Single-Currency Conversion
1. **Zero Currency Volatility Distortion:** If a trader has ₹10 Lakhs and buys Apple stock in a single INR wallet, their portfolio P&L would fluctuate based on the live USD/INR exchange rate even if Apple stock didn't move!
2. **Authentic Regional Sizing:** Indian traders think naturally in ₹ Lakhs for Reliance or Nifty; global traders think in $ Dollars for Bitcoin and S&P 500.
3. **Cockpit UI Integration:** A clean dual-wallet toggle (`[ ₹ INR | $ USD ]`) in the Paper Trading Cockpit switches ledgers instantly. Users can reset either balance independently (`Reset to Default`).

---

## 6. MVP Scope vs. Future Expansion Boundaries

| Feature | Phase 1 (MVP Scope) | Phase 2 (Deferred Post-Beta) |
|---|---|---|
| **Order Types** | • Market Orders<br>• Limit Orders<br>• Stop-Loss (Market)<br>• Take-Profit (Limit)<br>• Bracket OCO Orders | • Trailing Stop-Loss (% or tick based)<br>• Iceberg Orders (Hidden quantity)<br>• Time-In-Force: GTC vs Day vs IOC |
| **Asset Support** | • Indian Equities (Cash)<br>• US Equities (Cash)<br>• Crypto Spot<br>• Forex Majors (Standard Lots) | • Complex Multi-Leg Options Spreads<br>• Short Selling Equities across overnight sessions<br>• Futures Calendar Spreads |
| **Execution Reality** | • Volatility slippage model<br>• Realistic spread simulation<br>• Session hours rejection<br>• Asset statutory fees | • Order book Level 2 queue position matching (requires full DOM simulation) |
| **Ledger Management**| • Dual Wallets (INR & USD)<br>• Positions, Orders, History tabs<br>• Reset Virtual Balance trigger | • Export Trade Journal to CSV / PDF<br>• Tax report simulator |

---

## 7. Strict Air-Gap Architecture & Safety Isolation

To guarantee that simulated trading can never accidentally place live financial orders:

```
[ USER INTERFACE / ORDER TICKET ]
             │
             │ Simulated Order Request
             ▼
[ POST /v1/paper-trading/orders ]
             │
             ▼
[ Paper Trading Service Module ] ◄── (STRICT AIR-GAP: ZERO BROKER DEPENDENCIES)
 • Isolated Database Schema: `paper_orders`, `paper_positions`, `paper_wallets`
 • Uses Redis Market Data Ticks strictly as read-only pricing inputs
 • NO code imports, API keys, or network connections to Dhan, Zerodha, or IBKR!
```

**Non-Negotiable Safety Rule:**  
The Paper Trading domain code lives in a dedicated, isolated package (`services/platform-api/paper_trading`). It shares zero persistence tables or execution endpoints with any future broker integration module.
